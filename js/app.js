(()=>{var Gc=0,$o=1,Wc=2;var Fs=1,Xc=2,ts=3,ri=0,Xt=1,Cn=2,_i=0,ns=1,el=2,tl=3,nl=4,qc=5;var Mi=100,Zc=101,Yc=102,Kc=103,Jc=104,jc=200,Qc=201,$c=202,eh=203,il=204,sl=205,th=206,nh=207,ih=208,sh=209,rh=210,ah=211,oh=212,lh=213,ch=214,Nr=0,Ur=1,Dr=2,Zi=3,Or=4,Fr=5,zr=6,Br=7,rl=0,hh=1,uh=2,Pn=0,al=1,ol=2,ll=3,cl=4,hl=5,ul=6,dl=7;var fl=300,Gn=301,ai=302,zs=303,Bs=304,kr=1e3,Tn=1001,Vr=1002,yt=1003,fa=1004;var pl=1005;var Gt=1006,dh=1007;var Si=1008;var en=1009,ml=1010,gl=1011,is=1012,pa=1013,pn=1014,rn=1015,mn=1016,ma=1017,ga=1018,bi=1020,vl=35902,xl=35899,yl=1021,_l=1022,gn=1023,En=1026,In=1027,Ml=1028,va=1029,oi=1030,xa=1031;var ya=1033,ks=33776,Vs=33777,Hs=33778,Gs=33779,_a=35840,Ma=35841,Sa=35842,ba=35843,Ta=36196,wa=37492,Ea=37496,Aa=37488,Ra=37489,Ws=37490,Ca=37491,Pa=37808,Ia=37809,La=37810,Na=37811,Ua=37812,Da=37813,Oa=37814,Fa=37815,za=37816,Ba=37817,ka=37818,Va=37819,Ha=37820,Ga=37821,Wa=36492,Xa=36494,qa=36495,Za=36283,Ya=36284,Xs=36285,Ka=36286;var vs=2300,Hr=2301,Ir=2302,Xo=2303,qo=2400,Zo=2401,Yo=2402;var fh=3200;var Sl=0,ph=1,Wn="",Jt="srgb",xs="srgb-linear",ys="linear",st="srgb";var Lr=7680;var mh=519,gh=512,vh=513,xh=514,bl=515,yh=516,_h=517,Tl=518,wl=519,Mh=35044;var El="300 es",sn=2e3,_s=2001;function Lu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Nu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nu.Float16Array=Float16Array);function Uu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sh(){let i=Ms("canvas");return i.style.display="block",i}var fc={},Yi=null;function Al(...i){let e="THREE."+i.shift();Yi?Yi("log",e,...i):console.log(e,...i)}function bh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=bh(i);let e="THREE."+i.shift();if(Yi)Yi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function De(...i){i=bh(i);let e="THREE."+i.shift();if(Yi)Yi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wn(...i){let e=i.join(" ");e in fc||(fc[e]=!0,Fe(...i))}function Th(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var wh={[Nr]:Nr,[Dr]:zr,[Or]:Or,[Zi]:Fr,[Ur]:Ur,[zr]:Dr,[Br]:Br,[Fr]:Zi},An=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yo=Math.PI/180,Gr=180/Math.PI;function qs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function Du(i,e){return(i%e+e)%e}function _o(i,e,t){return(1-t)*i+t*e}function Ja(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ou(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],v=r[a+2],S=r[a+3];if(d!==S||c!==u||l!==p||h!==v){let g=c*u+l*p+h*v+d*S;g<0&&(u=-u,p=-p,v=-v,S=-S,g=-g);let f=1-o;if(g<.9995){let _=Math.acos(g),E=Math.sin(_);f=Math.sin(f*_)/E,o=Math.sin(o*_)/E,c=c*f+u*o,l=l*f+p*o,h=h*f+v*o,d=d*f+S*o}else{c=c*f+u*o,l=l*f+p*o,h=h*f+v*o,d=d*f+S*o;let _=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=_,l*=_,h*=_,d*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],v=r[a+3];return e[t]=o*v+h*d+c*p-l*u,e[t+1]=c*v+h*u+l*d-o*p,e[t+2]=l*v+h*p+o*u-c*d,e[t+3]=h*v-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),p=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*p*v,this._y=l*p*d-u*h*v,this._z=l*h*v+u*p*d,this._w=l*h*d-u*p*v;break;case"YXZ":this._x=u*h*d+l*p*v,this._y=l*p*d-u*h*v,this._z=l*h*v-u*p*d,this._w=l*h*d+u*p*v;break;case"ZXY":this._x=u*h*d-l*p*v,this._y=l*p*d+u*h*v,this._z=l*h*v+u*p*d,this._w=l*h*d-u*p*v;break;case"ZYX":this._x=u*h*d-l*p*v,this._y=l*p*d+u*h*v,this._z=l*h*v-u*p*d,this._w=l*h*d+u*p*v;break;case"YZX":this._x=u*h*d+l*p*v,this._y=l*p*d+u*h*v,this._z=l*h*v-u*p*d,this._w=l*h*d-u*p*v;break;case"XZY":this._x=u*h*d-l*p*v,this._y=l*p*d-u*h*v,this._z=l*h*v+u*p*d,this._w=l*h*d+u*p*v;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mo.copy(this).projectOnVector(e),this.sub(Mo)}reflect(e){return this.sub(Mo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mo=new q,pc=new Rn,Be=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],v=n[8],S=s[0],g=s[3],f=s[6],_=s[1],E=s[4],w=s[7],A=s[2],T=s[5],m=s[8];return r[0]=a*S+o*_+c*A,r[3]=a*g+o*E+c*T,r[6]=a*f+o*w+c*m,r[1]=l*S+h*_+d*A,r[4]=l*g+h*E+d*T,r[7]=l*f+h*w+d*m,r[2]=u*S+p*_+v*A,r[5]=u*g+p*E+v*T,r[8]=u*f+p*w+v*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,p=l*r-a*c,v=t*d+n*u+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return e[0]=d*S,e[1]=(s*l-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=u*S,e[4]=(h*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=p*S,e[7]=(n*c-l*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(So.makeScale(e,t)),this}rotate(e){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(So.makeRotation(-e)),this}translate(e,t){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(So.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},So=new Be,mc=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zu(){let i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===st&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?ys:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:e,whitePoint:n,transfer:ys,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:st,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}var je=zu();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ni,Wr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ni===void 0&&(Ni=Ms("canvas")),Ni.width=e.width,Ni.height=e.height;let s=Ni.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ni}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bu=0,Ki=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bo(s[a].image)):r.push(bo(s[a]))}else r=bo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var ku=0,To=new q,qt=class i extends An{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=Gt,a=Si,o=gn,c=en,l=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=qs(),this.name="",this.source=new Ki(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(To).x}get height(){return this.source.getSize(To).y}get depth(){return this.source.getSize(To).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kr:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Vr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kr:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Vr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=fl;qt.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ye(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],v=c[9],S=c[2],g=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(v+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,w=(p+1)/2,A=(f+1)/2,T=(h+u)/4,m=(d+S)/4,M=(v+g)/4;return E>w&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=m/n):w>A?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=T/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=m/r,s=M/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-v)*(g-v)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-v)/_,this.y=(d-S)/_,this.z=(u-h)/_,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xr=class extends An{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ki(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qt=class extends Xr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ss=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qr=class extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,d,u,p,v,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,p,v,S,g)}set(e,t,n,s,r,a,o,c,l,h,d,u,p,v,S,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=v,f[11]=S,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ui.setFromMatrixColumn(e,0).length(),r=1/Ui.setFromMatrixColumn(e,1).length(),a=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,v=o*h,S=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+v*l,t[5]=u-S*l,t[9]=-o*c,t[2]=S-u*l,t[6]=v+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,v=l*h,S=l*d;t[0]=u+S*o,t[4]=v*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-v,t[6]=S+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,v=l*h,S=l*d;t[0]=u-S*o,t[4]=-a*d,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*d,v=o*h,S=o*d;t[0]=c*h,t[4]=v*l-p,t[8]=u*l+S,t[1]=c*d,t[5]=S*l+u,t[9]=p*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,v=o*c,S=o*l;t[0]=c*h,t[4]=S-u*d,t[8]=v*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+v,t[10]=u-S*d}else if(e.order==="XZY"){let u=a*c,p=a*l,v=o*c,S=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+S,t[5]=a*h,t[9]=p*d-v,t[2]=v*d-p,t[6]=o*h,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vu,e,Hu)}lookAt(e,t,n){let s=this.elements;return Yt.subVectors(e,t),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),Zn.crossVectors(n,Yt),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),Zn.crossVectors(n,Yt)),Zn.normalize(),sr.crossVectors(Yt,Zn),s[0]=Zn.x,s[4]=sr.x,s[8]=Yt.x,s[1]=Zn.y,s[5]=sr.y,s[9]=Yt.y,s[2]=Zn.z,s[6]=sr.z,s[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],v=n[2],S=n[6],g=n[10],f=n[14],_=n[3],E=n[7],w=n[11],A=n[15],T=s[0],m=s[4],M=s[8],L=s[12],R=s[1],N=s[5],k=s[9],I=s[13],V=s[2],W=s[6],$=s[10],z=s[14],J=s[3],G=s[7],se=s[11],pe=s[15];return r[0]=a*T+o*R+c*V+l*J,r[4]=a*m+o*N+c*W+l*G,r[8]=a*M+o*k+c*$+l*se,r[12]=a*L+o*I+c*z+l*pe,r[1]=h*T+d*R+u*V+p*J,r[5]=h*m+d*N+u*W+p*G,r[9]=h*M+d*k+u*$+p*se,r[13]=h*L+d*I+u*z+p*pe,r[2]=v*T+S*R+g*V+f*J,r[6]=v*m+S*N+g*W+f*G,r[10]=v*M+S*k+g*$+f*se,r[14]=v*L+S*I+g*z+f*pe,r[3]=_*T+E*R+w*V+A*J,r[7]=_*m+E*N+w*W+A*G,r[11]=_*M+E*k+w*$+A*se,r[15]=_*L+E*I+w*z+A*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14],v=e[3],S=e[7],g=e[11],f=e[15],_=c*p-l*u,E=o*p-l*d,w=o*u-c*d,A=a*p-l*h,T=a*u-c*h,m=a*d-o*h;return t*(S*_-g*E+f*w)-n*(v*_-g*A+f*T)+s*(v*E-S*A+f*m)-r*(v*w-S*T+g*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],v=e[12],S=e[13],g=e[14],f=e[15],_=t*o-n*a,E=t*c-s*a,w=t*l-r*a,A=n*c-s*o,T=n*l-r*o,m=s*l-r*c,M=h*S-d*v,L=h*g-u*v,R=h*f-p*v,N=d*g-u*S,k=d*f-p*S,I=u*f-p*g,V=_*I-E*k+w*N+A*R-T*L+m*M;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/V;return e[0]=(o*I-c*k+l*N)*W,e[1]=(s*k-n*I-r*N)*W,e[2]=(S*m-g*T+f*A)*W,e[3]=(u*T-d*m-p*A)*W,e[4]=(c*R-a*I-l*L)*W,e[5]=(t*I-s*R+r*L)*W,e[6]=(g*w-v*m-f*E)*W,e[7]=(h*m-u*w+p*E)*W,e[8]=(a*k-o*R+l*M)*W,e[9]=(n*R-t*k-r*M)*W,e[10]=(v*T-S*w+f*_)*W,e[11]=(d*w-h*T-p*_)*W,e[12]=(o*L-a*N-c*M)*W,e[13]=(t*N-n*L+s*M)*W,e[14]=(S*E-v*A-g*_)*W,e[15]=(h*A-d*E+u*_)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,p=r*h,v=r*d,S=a*h,g=a*d,f=o*d,_=c*l,E=c*h,w=c*d,A=n.x,T=n.y,m=n.z;return s[0]=(1-(S+f))*A,s[1]=(p+w)*A,s[2]=(v-E)*A,s[3]=0,s[4]=(p-w)*T,s[5]=(1-(u+f))*T,s[6]=(g+_)*T,s[7]=0,s[8]=(v+E)*m,s[9]=(g-_)*m,s[10]=(1-(u+S))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ui.set(s[0],s[1],s[2]).length(),o=Ui.set(s[4],s[5],s[6]).length(),c=Ui.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);let l=1/a,h=1/o,d=1/c;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=d,cn.elements[9]*=d,cn.elements[10]*=d,t.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=sn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),v,S;if(c)v=r/(a-r),S=a*r/(a-r);else if(o===sn)v=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===_s)v=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=sn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),v,S;if(c)v=1/(a-r),S=a/(a-r);else if(o===sn)v=-2/(a-r),S=-(a+r)/(a-r);else if(o===_s)v=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ui=new q,cn=new mt,Vu=new q(0,0,0),Hu=new q(1,1,1),Zn=new q,sr=new q,Yt=new q,vc=new mt,xc=new Rn,jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xc.setFromEuler(this),this.setFromQuaternion(xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Ji=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gu=0,yc=new q,Di=new Rn,On=new mt,rr=new q,fs=new q,Wu=new q,Xu=new Rn,_c=new q(1,0,0),Mc=new q(0,1,0),Sc=new q(0,0,1),bc={type:"added"},qu={type:"removed"},Oi={type:"childadded",child:null},wo={type:"childremoved",child:null},Eo=!0,Ao=!0,fn=class i extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new jn,n=new Rn,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new Be}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Eo,this.matrixWorldAutoUpdate=Ao,this.matrixWorldNeedsUpdate=!1,this.layers=new Ji,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.multiply(Di),this}rotateOnWorldAxis(e,t){return Di.setFromAxisAngle(e,t),this.quaternion.premultiply(Di),this}rotateX(e){return this.rotateOnAxis(_c,e)}rotateY(e){return this.rotateOnAxis(Mc,e)}rotateZ(e){return this.rotateOnAxis(Sc,e)}translateOnAxis(e,t){return yc.copy(e).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_c,e)}translateY(e){return this.translateOnAxis(Mc,e)}translateZ(e){return this.translateOnAxis(Sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rr.copy(e):rr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(fs,rr,this.up):On.lookAt(rr,fs,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Di.setFromRotationMatrix(On),this.quaternion.premultiply(Di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(De("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bc),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qu),wo.child=e,this.dispatchEvent(wo),wo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bc),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,e,Wu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fs,Xu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ao}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ao=e}};fn.DEFAULT_UP=new q(0,1,0);var vi=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zu={type:"move"},ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let S of e.hand.values()){let g=t.getJointPose(S,n),f=this._getHandJoint(l,S);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,v=.005;l.inputState.pinching&&u>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},di={h:0,s:0,l:0};function Ro(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=Du(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ro(a,r,e+1/3),this.g=Ro(a,r,e),this.b=Ro(a,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=Eh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return je.workingToColorSpace(Dt.copy(this),e),Math.round(Ye(Dt.r*255,0,255))*65536+Math.round(Ye(Dt.g*255,0,255))*256+Math.round(Ye(Dt.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Dt.copy(this),t);let n=Dt.r,s=Dt.g,r=Dt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Jt){je.workingToColorSpace(Dt.copy(this),e);let t=Dt.r,n=Dt.g,s=Dt.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hn),this.setHSL(hn.h+e,hn.s+t,hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hn),e.getHSL(di),hn.s===0&&(hn.h=di.h),di.s===0&&(di.h=hn.h);let n=_o(hn.h,di.h,t),s=_o(hn.s,di.s,t),r=_o(hn.l,di.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new $e;$e.NAMES=Eh;var bs=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},un=new q,Fn=new q,Co=new q,zn=new q,Fi=new q,zi=new q,Tc=new q,Po=new q,Io=new q,Lo=new q,No=new gt,Uo=new gt,Do=new gt,Ts=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),un.subVectors(e,t),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){un.subVectors(s,t),Fn.subVectors(n,t),Co.subVectors(e,t);let a=un.dot(un),o=un.dot(Fn),c=un.dot(Co),l=Fn.dot(Fn),h=Fn.dot(Co),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,v=(a*h-o*c)*u;return r.set(1-p-v,v,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(a,zn.y),c.addScaledVector(o,zn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return No.setScalar(0),Uo.setScalar(0),Do.setScalar(0),No.fromBufferAttribute(e,t),Uo.fromBufferAttribute(e,n),Do.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(No,r.x),a.addScaledVector(Uo,r.y),a.addScaledVector(Do,r.z),a}static isFrontFacing(e,t,n,s){return un.subVectors(n,t),Fn.subVectors(e,t),un.cross(Fn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),un.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Fi.subVectors(s,n),zi.subVectors(r,n),Po.subVectors(e,n);let c=Fi.dot(Po),l=zi.dot(Po);if(c<=0&&l<=0)return t.copy(n);Io.subVectors(e,s);let h=Fi.dot(Io),d=zi.dot(Io);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Fi,a);Lo.subVectors(e,r);let p=Fi.dot(Lo),v=zi.dot(Lo);if(v>=0&&p<=v)return t.copy(r);let S=p*l-c*v;if(S<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(zi,o);let g=h*v-p*d;if(g<=0&&d-h>=0&&p-v>=0)return Tc.subVectors(r,s),o=(d-h)/(d-h+(p-v)),t.copy(s).addScaledVector(Tc,o);let f=1/(g+S+u);return a=S*f,o=u*f,t.copy(n).addScaledVector(Fi,a).addScaledVector(zi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ar.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)),ar.applyMatrix4(e.matrixWorld),this.union(ar)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ps),or.subVectors(this.max,ps),Bi.subVectors(e.a,ps),ki.subVectors(e.b,ps),Vi.subVectors(e.c,ps),!Oo(Yu,Bi,ki,Vi,or)))return!1;Yn.subVectors(ki,Bi),Kn.subVectors(Vi,ki),fi.subVectors(Bi,Vi);let t=[0,-Yn.z,Yn.y,0,-Kn.z,Kn.y,0,-fi.z,fi.y,Yn.z,0,-Yn.x,Kn.z,0,-Kn.x,fi.z,0,-fi.x,-Yn.y,Yn.x,0,-Kn.y,Kn.x,0,-fi.y,fi.x,0];return Oo(t,Bi,ki,Vi,or)?(lr.crossVectors(Yn,Kn),t=[lr.x,lr.y,lr.z],Oo(t,Bi,ki,Vi,or)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bn=[new q,new q,new q,new q,new q,new q,new q,new q],dn=new q,ar=new Qn,Bi=new q,ki=new q,Vi=new q,Yn=new q,Kn=new q,fi=new q,ps=new q,or=new q,lr=new q,pi=new q,Yu=[1,0,0,0,1,0,0,0,1];function Oo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pi.fromArray(i,r);let o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),c=e.dot(pi),l=t.dot(pi),h=n.dot(pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Tt=new q,cr=new Xe,Ku=0,At=class extends An{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ku++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e!==void 0?Rl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXY(t,cr.x,cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ou(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.array)}};var ws=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Es=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ju=new Qn,ms=new q,Fo=new q,xi=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ju.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ms.subVectors(e,this.center);let t=ms.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ms,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ms.copy(e.center).add(Fo)),this.expandByPoint(ms.copy(e.center).sub(Fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ju=0,nn=new mt,zo=new fn,Hi=new q,Kt=new Qn,gs=new Qn,Sn=new q,hr=new q,ur=new q,Wt=class i extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lu(e)?Es:ws)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return zo.lookAt(e),zo.updateMatrix(),this.applyMatrix4(zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(hr.addVectors(this.boundingBox.min,Kt.min),ur.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(hr),this.boundingBox.expandByPoint(ur)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];gs.setFromBufferAttribute(o),this.morphTargetsRelative?(hr.addVectors(Kt.min,gs.min),ur.addVectors(Kt.max,gs.max),Kt.expandByPoint(hr),Kt.expandByPoint(ur)):(Kt.expandByPoint(gs.min),Kt.expandByPoint(gs.max))}Kt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Sn.fromBufferAttribute(o,l),c&&(Hi.fromBufferAttribute(e,l),Sn.add(Hi)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new q,c[L]=new q;let h=new q,d=new q,u=new q,p=new Xe,v=new Xe,S=new Xe,g=new q,f=new q;function _(L,R,N){l[L]=l[R]=l[N]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,N),p.fromBufferAttribute(r,L),v.fromBufferAttribute(r,R),S.fromBufferAttribute(r,N),d.sub(h),u.sub(h),v.sub(p),S.sub(p);let k=1/(v.x*S.y-S.x*v.y);isFinite(k)&&(g.copy(d).multiplyScalar(S.y).addScaledVector(u,-v.y).multiplyScalar(k),f.copy(u).multiplyScalar(v.x).addScaledVector(d,-S.x).multiplyScalar(k),o[L].add(g),o[R].add(g),o[N].add(g),c[L].add(f),c[R].add(f),c[N].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,R=E.length;L<R;++L){let N=E[L],k=N.start,I=N.count;for(let V=k,W=Math.min(e.count,k+I);V<W;V+=3)_(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let w=new q,A=new q,T=new q,m=new q;function M(L){T.fromBufferAttribute(s,L),m.copy(T);let R=o[L];w.copy(R),w.sub(T.multiplyScalar(T.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(m.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(m,w).normalize()),A.crossVectors(m,R);let k=A.dot(c[L])<0?-1:1;a.setXYZW(L,w.x,w.y,w.z,k)}for(let L=0,R=n.count;L<R;++L)l[L]&&M(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new q,r=new q,a=new q,o=new q,c=new q,l=new q,h=new q,d=new q;if(e)for(let u=0,p=e.count;u<p;u+=3){let v=e.getX(u+0),S=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,v=0;for(let S=0,g=c.length;S<g;S++){o.isInterleavedBufferAttribute?p=c[S]*o.data.stride+o.offset:p=c[S]*h;for(let f=0;f<h;f++)u[v++]=l[p++]}return new At(u,h,d)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bo=new q,Qu=new q,$u=new Be,jt=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bo.subVectors(n,t).cross(Qu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Bo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$u.getNormalMatrix(e),s=this.coplanarPoint(Bo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ed=0,$n=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=ns,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=sl,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new jt().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var kn=new q,ko=new q,dr=new q,fr=new q,Qi=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ko.copy(e).add(t).multiplyScalar(.5),dr.copy(t).sub(e).normalize(),fr.copy(this.origin).sub(ko);let r=e.distanceTo(t)*.5,a=-this.direction.dot(dr),o=fr.dot(this.direction),c=-fr.dot(dr),l=fr.lengthSq(),h=Math.abs(1-a*a),d,u,p,v;if(h>0)if(d=a*c-o,u=a*o-c,v=r*h,d>=0)if(u>=-v)if(u<=v){let S=1/h;d*=S,u*=S,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-v?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=v?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ko).addScaledVector(dr,u),p}intersectSphere(e,t){if(e.radius<0)return null;kn.subVectors(e.center,this.origin);let n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,v=t.x-a.x,S=t.y-a.y,g=t.z-a.z,f=n.x-a.x,_=n.y-a.y,E=n.z-a.z,w=Math.abs(c),A=Math.abs(l),T=Math.abs(h),m,M,L,R,N,k,I,V,W,$,z,J;if(w>=A&&w>=T?(L=c,k=d,W=v,J=f,c>=0?(m=l,M=h,R=u,N=p,I=S,V=g,$=_,z=E):(m=h,M=l,R=p,N=u,I=g,V=S,$=E,z=_)):A>=T?(L=l,k=u,W=S,J=_,l>=0?(m=h,M=c,R=p,N=d,I=g,V=v,$=E,z=f):(m=c,M=h,R=d,N=p,I=v,V=g,$=f,z=E)):(L=h,k=p,W=g,J=E,h>=0?(m=c,M=l,R=d,N=u,I=v,V=S,$=f,z=_):(m=l,M=c,R=u,N=d,I=S,V=v,$=_,z=f)),L===0)return null;let G=m/L,se=M/L,pe=1/L,ve=R-G*k,ne=N-se*k,D=I-G*W,ee=V-se*W,re=$-G*J,ue=z-se*J,B=re*ee-ue*D,Se=ve*ue-ne*re,Le=D*ne-ee*ve;if(s){if(B<0||Se<0||Le<0)return null}else if((B<0||Se<0||Le<0)&&(B>0||Se>0||Le>0))return null;let be=B+Se+Le;if(be===0)return null;let me=pe*(B*k+Se*W+Le*J);return(be>0?me<0:me>0)?null:this.at(me/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zr=class extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wc=new mt,mi=new Qi,pr=new xi,Ec=new q,mr=new q,gr=new q,vr=new q,Ac=new q,Rc=new q,Cc=new q,xr=new Xe,yr=new Xe,_r=new Xe,Vo=new gt,Mr=new gt,Pc=new q,Sr=new q,Zt=class extends fn{constructor(e=new Wt,t=new Zr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Mr.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(Vo.fromBufferAttribute(a[l],t),o?Mr.addScaledVector(Vo,d):Mr.addScaledVector(Vo.sub(n),d))}n.add(Mr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pr.copy(n.boundingSphere),pr.applyMatrix4(r),mi.copy(e.ray).recast(e.near),!(pr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(pr,Ec)===null||mi.origin.distanceToSquared(Ec)>(e.far-e.near)**2))&&(wc.copy(r).invert(),mi.copy(e.ray).applyMatrix4(wc),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,S=u.length;v<S;v++){let g=u[v],f=a[g.materialIndex],_=Math.max(g.start,p.start),E=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let w=_,A=E;w<A;w+=3){let T=o.getX(w),m=o.getX(w+1),M=o.getX(w+2);s=br(this,f,e,n,l,h,d,T,m,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let g=v,f=S;g<f;g+=3){let _=o.getX(g),E=o.getX(g+1),w=o.getX(g+2);s=br(this,a,e,n,l,h,d,_,E,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,S=u.length;v<S;v++){let g=u[v],f=a[g.materialIndex],_=Math.max(g.start,p.start),E=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let w=_,A=E;w<A;w+=3){let T=w,m=w+1,M=w+2;s=br(this,f,e,n,l,h,d,T,m,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let g=v,f=S;g<f;g+=3){let _=g,E=g+1,w=g+2;s=br(this,a,e,n,l,h,d,_,E,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function td(i,e,t,n,s,r,a,o){let c;if(e.side===Xt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ri,o),c===null)return null;Sr.copy(o),Sr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Sr);return l<t.near||l>t.far?null:{distance:l,point:Sr.clone(),object:i}}function br(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,mr),i.getVertexAttribute("position",c,gr),i.getVertexAttribute("position",l,vr);let h=td(i,e,t,n,mr,gr,vr,Pc);if(h){let d=new q;Ts.getBarycoord(Pc,mr,gr,vr,d),s&&(i.getVertexAttribute("uv",o,xr),i.getVertexAttribute("uv",c,yr),i.getVertexAttribute("uv",l,_r),h.uv=new Xe().addScaledVector(xr,d.x).addScaledVector(yr,d.y).addScaledVector(_r,d.z)),r&&(i.getVertexAttribute("uv1",o,xr),i.getVertexAttribute("uv1",c,yr),i.getVertexAttribute("uv1",l,_r),h.uv1=new Xe().addScaledVector(xr,d.x).addScaledVector(yr,d.y).addScaledVector(_r,d.z)),a&&(i.getVertexAttribute("normal",o,Ac),i.getVertexAttribute("normal",c,Rc),i.getVertexAttribute("normal",l,Cc),h.normal=new q().addScaledVector(Ac,d.x).addScaledVector(Rc,d.y).addScaledVector(Cc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new q,materialIndex:0};Ts.getNormal(mr,gr,vr,u.normal),h.face=u,h.barycoord=d}return h}var Yr=class extends qt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=yt,h=yt,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var gi=new xi,nd=new Xe(.5,.5),Tr=new q,yi=class{constructor(e=new jt,t=new jt,n=new jt,s=new jt,r=new jt,a=new jt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],p=r[7],v=r[8],S=r[9],g=r[10],f=r[11],_=r[12],E=r[13],w=r[14],A=r[15];if(s[0].setComponents(l-a,p-h,f-v,A-_).normalize(),s[1].setComponents(l+a,p+h,f+v,A+_).normalize(),s[2].setComponents(l+o,p+d,f+S,A+E).normalize(),s[3].setComponents(l-o,p-d,f-S,A-E).normalize(),n)s[4].setComponents(c,u,g,w).normalize(),s[5].setComponents(l-c,p-u,f-g,A-w).normalize();else if(s[4].setComponents(l-c,p-u,f-g,A-w).normalize(),t===sn)s[5].setComponents(l+c,p+u,f+g,A+w).normalize();else if(t===_s)s[5].setComponents(c,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){gi.center.set(0,0,0);let t=nd.distanceTo(e.center);return gi.radius=.7071067811865476+t,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Tr.x=s.normal.x>0?e.max.x:e.min.x,Tr.y=s.normal.y>0?e.max.y:e.min.y,Tr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ic=new mt,Kr=class i{constructor(){this.coordinateSystem=sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ic.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new yi),n[s].setFromProjectionMatrix(Ic,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new yi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Jr=class extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lc=new mt,Ko=new Qi,wr=new xi,Er=new q,ti=class extends fn{constructor(e=new Wt,t=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(s),wr.radius+=r,e.ray.intersectsSphere(wr)===!1)return;Lc.copy(s).invert(),Ko.copy(e.ray).applyMatrix4(Lc);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let v=u,S=p;v<S;v++){let g=l.getX(v);Er.fromBufferAttribute(d,g),Nc(Er,g,c,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=u,S=p;v<S;v++)Er.fromBufferAttribute(d,v),Nc(Er,v,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nc(i,e,t,n,s,r,a){let o=Ko.distanceSqToPoint(i);if(o<t){let c=new q;Ko.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var As=class extends qt{constructor(e=[],t=Gn,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Hn=class extends qt{constructor(e,t,n=pn,s,r,a,o=yt,c=yt,l,h=En,d=1){if(h!==En&&h!==In)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ki(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rs=class extends Hn{constructor(e,t=pn,n=Gn,s,r,a=yt,o=yt,c,l=En){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cs=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$i=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2));function v(S,g,f,_,E,w,A,T,m,M,L){let R=w/m,N=A/M,k=w/2,I=A/2,V=T/2,W=m+1,$=M+1,z=0,J=0,G=new q;for(let se=0;se<$;se++){let pe=se*N-I;for(let ve=0;ve<W;ve++){let ne=ve*R-k;G[S]=ne*_,G[g]=pe*E,G[f]=V,l.push(G.x,G.y,G.z),G[S]=0,G[g]=0,G[f]=T>0?1:-1,h.push(G.x,G.y,G.z),d.push(ve/m),d.push(1-se/M),z+=1}}for(let se=0;se<M;se++)for(let pe=0;pe<m;pe++){let ve=u+pe+W*se,ne=u+pe+W*(se+1),D=u+(pe+1)+W*(se+1),ee=u+(pe+1)+W*se;c.push(ve,ne,ee),c.push(ne,D,ee),J+=6}o.addGroup(p,J,L),p+=J,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ps=class i extends Wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new q,h=new Xe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(o,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var jr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Xe:new q);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,s=[],r=[],a=[],o=new q,c=new mt;for(let p=0;p<=e;p++){let v=p/e;s[p]=this.getTangentAt(v,new q)}r[0]=new q,a[0]=new q;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Ye(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,v))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ye(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let v=1;v<=e;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],p*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Cl(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Uc=new q,Dc=new q,Ho=new Cl,Go=new Cl,Wo=new Cl,Is=class extends jr{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new q){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Dc.subVectors(s[0],s[1]).add(s[0]),l=Dc);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Uc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Uc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(d),p),S=Math.pow(d.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);S<1e-4&&(S=1),v<1e-4&&(v=S),g<1e-4&&(g=S),Ho.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,v,S,g),Go.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,v,S,g),Wo.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,v,S,g)}else this.curveType==="catmullrom"&&(Ho.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Go.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Wo.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Ho.calc(c),Go.calc(c),Wo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ls=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,p=[],v=[],S=[],g=[];for(let f=0;f<h;f++){let _=f*u-a;for(let E=0;E<l;E++){let w=E*d-r;v.push(w,-_,0),S.push(0,0,1),g.push(E/o),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<o;_++){let E=_+l*f,w=_+l*(f+1),A=_+1+l*(f+1),T=_+1+l*f;p.push(E,w,T),p.push(w,A,T)}this.setIndex(p),this.setAttribute("position",new Mt(v,3)),this.setAttribute("normal",new Mt(S,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ti(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Oc(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Oc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ft(i){let e={};for(let t=0;t<i.length;t++){let n=Ti(i[t]);for(let s in n)e[s]=n[s]}return e}function Oc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function id(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Pl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var Ah={clone:Ti,merge:Ft},sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ot=class extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ti(e.uniforms),this.uniformsGroups=id(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(s.value);break;case"v2":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qr=class extends Ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $r=class extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ea=class extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ar(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ta=class extends ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qo,endingEnd:qo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zo:r=e,o=2*t-n;break;case Yo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zo:a=e,c=2*n-t;break;case Yo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,v=(n-t)/(s-t),S=v*v,g=S*v,f=-u*g+2*u*S-u*v,_=(1+u)*g+(-1.5-2*u)*S+(-.5+u)*v+1,E=(-1-p)*g+(1.5+p)*S+.5*v,w=p*g-p*S;for(let A=0;A!==o;++A)r[A]=f*a[h+A]+_*a[l+A]+E*a[c+A]+w*a[d+A];return r}},na=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},ia=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},sa=class extends ni{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let v=(n-t)/(s-t),S=1-v;for(let g=0;g!==o;++g)r[g]=a[l+g]*S+a[c+g]*v;return r}let u=o*2,p=e-1;for(let v=0;v!==o;++v){let S=a[l+v],g=a[c+v],f=p*u+v*2,_=d[f],E=d[f+1],w=e*u+v*2,A=h[w],T=h[w+1],m=od(n,t,_,A,s);r[v]=Rh(m,S,E,T,g)}return r}};function Rh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ad(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function od(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Rh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=ad(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var $t=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gi(t,this.TimeBufferType),this.values=Gi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gi(e.times,Array),values:Gi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ar(e.settings)&&(n.settings={inTangents:Gi(e.settings.inTangents,Array),outTangents:Gi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new sa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vs:t=this.InterpolantFactoryMethodDiscrete;break;case Hr:t=this.InterpolantFactoryMethodLinear;break;case Ir:t=this.InterpolantFactoryMethodSmooth;break;case Xo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return Ir;case this.InterpolantFactoryMethodBezier:return Xo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ar(this.settings)&&(Fc(this.settings.inTangents,e),Fc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ar(this.settings)&&(zc(this.settings.inTangents,e),zc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(De("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(De("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){De("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){De("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Uu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){De("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ir,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,p=d+n;for(let v=0;v!==n;++v){let S=t[d+v];if(S!==t[u+v]||S!==t[p+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ar(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function zc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}$t.prototype.ValueTypeName="";$t.prototype.TimeBufferType=Float32Array;$t.prototype.ValueBufferType=Float32Array;$t.prototype.DefaultInterpolation=Hr;var ii=class extends $t{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="bool";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=vs;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends $t{constructor(e,t,n,s){super(e,t,n,s)}};ra.prototype.ValueTypeName="color";var aa=class extends $t{constructor(e,t,n,s){super(e,t,n,s)}};aa.prototype.ValueTypeName="number";var oa=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Rn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ns=class extends $t{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new oa(this.times,this.values,this.getValueSize(),e)}};Ns.prototype.ValueTypeName="quaternion";Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends $t{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="string";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=vs;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var la=class extends $t{constructor(e,t,n,s){super(e,t,n,s)}};la.prototype.ValueTypeName="vector";var ca=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],v=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ch=new ca,ha=class{constructor(e){this.manager=e!==void 0?e:Ch,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=new q,Cr=new Rn,bn=new q,Us=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Rr,Cr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Rr,Cr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Jn=new q,Bc=new Xe,kc=new Xe,Ht=class extends Us{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,Bc,kc),t.subVectors(kc,Bc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ua=class extends Us{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ds=class extends Wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Wi=-90,Xi=1,es=class extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(Wi,Xi,e,t);s.layers=this.layers,this.add(s);let r=new Ht(Wi,Xi,e,t);r.layers=this.layers,this.add(r);let a=new Ht(Wi,Xi,e,t);a.layers=this.layers,this.add(a);let o=new Ht(Wi,Xi,e,t);o.layers=this.layers,this.add(o);let c=new Ht(Wi,Xi,e,t);c.layers=this.layers,this.add(c);let l=new Ht(Wi,Xi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},da=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Il="\\[\\]\\.:\\/",ld=new RegExp("["+Il+"]","g"),Ll="[^"+Il+"]",cd="[^"+Il.replace("\\.","")+"]",hd=/((?:WC+[\/:])*)/.source.replace("WC",Ll),ud=/(WCOD+)?/.source.replace("WCOD",cd),dd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ll),fd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ll),pd=new RegExp("^"+hd+ud+dd+fd+"$"),md=["material","materials","bones","map"],Pr=["__proto__","constructor","prototype"],Jo=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ld,"")}static parseTrackName(e){let t=pd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);md.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pr.includes(n)||Pr.includes(t.objectIndex)||Pr.includes(s)||Pr.includes(r)){De("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){De("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;De("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){De("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Jo;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M0=new Float32Array(1);var Vc=new mt,Os=class{constructor(e,t,n=0,s=1/0){this.ray=new Qi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ji,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):De("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vc),this}intersectObject(e,t=!0,n=[]){return jo(e,this,n,t),n.sort(Hc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)jo(e[s],this,n,t);return n.sort(Hc),n}};function Hc(i,e){return i.distance-e.distance}function jo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)jo(r[a],e,t,!0)}}var Qo=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Nl(i,e,t,n){let s=gd(n);switch(t){case yl:return i*e;case Ml:return i*e/s.components*s.byteLength;case va:return i*e/s.components*s.byteLength;case oi:return i*e*2/s.components*s.byteLength;case xa:return i*e*2/s.components*s.byteLength;case _l:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case ya:return i*e*4/s.components*s.byteLength;case ks:case Vs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hs:case Gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ma:case ba:return Math.max(i,16)*Math.max(e,8)/4;case _a:case Sa:return Math.max(i,8)*Math.max(e,8)/2;case Ta:case wa:case Aa:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:case Ws:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wa:case Xa:case qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Za:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xs:case Ka:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gd(i){switch(i){case en:case ml:return{byteLength:1,components:1};case is:case gl:case mn:return{byteLength:2,components:1};case ma:case ga:return{byteLength:2,components:4};case pn:case pa:case rn:return{byteLength:4,components:1};case vl:case xl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function xd(i){let e=new WeakMap;function t(c,l){let h=c.array,d=c.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,d),c.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let v=1;v<u.length;v++){let S=u[p],g=u[v];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++p,u[p]=g)}u.length=p+1;for(let v=0,S=u.length;v<S;v++){let g=u[v];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_d=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Td=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
#endif`,Rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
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
#endif`,Nd=`#ifdef USE_BUMPMAP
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hd=`#define PI 3.141592653589793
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
} // validated`,Gd=`vec3 transformedNormal = objectNormal;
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
#endif`,Wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,$d=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,tf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,af=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,uf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,df=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gf=`PhysicalMaterial material;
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
#endif`,vf=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,xf=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,_f=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Sf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ef=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Af=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cf=`#if defined( USE_POINTS_UV )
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
#endif`,Pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,If=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Uf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Df=`#ifdef USE_MORPHTARGETS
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
#endif`,Of=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ff=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hf=`#ifdef USE_NORMALMAP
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
#endif`,Gf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$f=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ip=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sp=`float getShadowMask() {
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
}`,rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ap=`#ifdef USE_SKINNING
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
#endif`,op=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lp=`#ifdef USE_SKINNING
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
#endif`,cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fp=`#ifdef USE_TRANSMISSION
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
#endif`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_p=`uniform sampler2D t2D;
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`#include <common>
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
}`,Ep=`#if DEPTH_PACKING == 3200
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
}`,Ap=`#define DISTANCE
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
}`,Rp=`#define DISTANCE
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ip=`uniform float scale;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Np=`#include <common>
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
}`,Up=`uniform vec3 diffuse;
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
}`,Dp=`#define LAMBERT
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
}`,Op=`#define LAMBERT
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
}`,Fp=`#define MATCAP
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
}`,zp=`#define MATCAP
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
}`,Bp=`#define NORMAL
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
}`,kp=`#define NORMAL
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
}`,Vp=`#define PHONG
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
}`,Hp=`#define PHONG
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
}`,Gp=`#define STANDARD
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
}`,Wp=`#define STANDARD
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
}`,Xp=`#define TOON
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
}`,qp=`#define TOON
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
}`,Zp=`uniform float size;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,Jp=`uniform vec3 color;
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
}`,jp=`uniform float rotation;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:yd,alphahash_pars_fragment:_d,alphamap_fragment:Md,alphamap_pars_fragment:Sd,alphatest_fragment:bd,alphatest_pars_fragment:Td,aomap_fragment:wd,aomap_pars_fragment:Ed,batching_pars_vertex:Ad,batching_vertex:Rd,begin_vertex:Cd,beginnormal_vertex:Pd,bsdfs:Id,iridescence_fragment:Ld,bumpmap_pars_fragment:Nd,clipping_planes_fragment:Ud,clipping_planes_pars_fragment:Dd,clipping_planes_pars_vertex:Od,clipping_planes_vertex:Fd,color_fragment:zd,color_pars_fragment:Bd,color_pars_vertex:kd,color_vertex:Vd,common:Hd,defaultnormal_vertex:Gd,displacementmap_pars_vertex:Wd,displacementmap_vertex:Xd,emissivemap_fragment:qd,emissivemap_pars_fragment:Zd,colorspace_fragment:Yd,colorspace_pars_fragment:Kd,envmap_fragment:Jd,envmap_common_pars_fragment:jd,envmap_pars_fragment:Qd,envmap_pars_vertex:$d,envmap_physical_pars_fragment:uf,envmap_vertex:ef,fog_vertex:tf,fog_pars_vertex:nf,fog_fragment:sf,fog_pars_fragment:rf,gradientmap_pars_fragment:af,lightmap_pars_fragment:of,lights_lambert_fragment:lf,lights_lambert_pars_fragment:cf,lights_pars_begin:hf,lights_toon_fragment:df,lights_toon_pars_fragment:ff,lights_phong_fragment:pf,lights_phong_pars_fragment:mf,lights_physical_fragment:gf,lights_physical_pars_fragment:vf,lights_fragment_begin:xf,lights_fragment_maps:yf,lights_fragment_end:_f,lightprobes_pars_fragment:Mf,logdepthbuf_fragment:Sf,logdepthbuf_pars_fragment:bf,logdepthbuf_pars_vertex:Tf,logdepthbuf_vertex:wf,map_fragment:Ef,map_pars_fragment:Af,map_particle_fragment:Rf,map_particle_pars_fragment:Cf,metalnessmap_fragment:Pf,metalnessmap_pars_fragment:If,morphinstance_vertex:Lf,morphcolor_vertex:Nf,morphnormal_vertex:Uf,morphtarget_pars_vertex:Df,morphtarget_vertex:Of,normal_fragment_begin:Ff,normal_fragment_maps:zf,normal_pars_fragment:Bf,normal_pars_vertex:kf,normal_vertex:Vf,normalmap_pars_fragment:Hf,clearcoat_normal_fragment_begin:Gf,clearcoat_normal_fragment_maps:Wf,clearcoat_pars_fragment:Xf,iridescence_pars_fragment:qf,opaque_fragment:Zf,packing:Yf,premultiplied_alpha_fragment:Kf,project_vertex:Jf,dithering_fragment:jf,dithering_pars_fragment:Qf,roughnessmap_fragment:$f,roughnessmap_pars_fragment:ep,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:np,shadowmap_vertex:ip,shadowmask_pars_fragment:sp,skinbase_vertex:rp,skinning_pars_vertex:ap,skinning_vertex:op,skinnormal_vertex:lp,specularmap_fragment:cp,specularmap_pars_fragment:hp,tonemapping_fragment:up,tonemapping_pars_fragment:dp,transmission_fragment:fp,transmission_pars_fragment:pp,uv_pars_fragment:mp,uv_pars_vertex:gp,uv_vertex:vp,worldpos_vertex:xp,background_vert:yp,background_frag:_p,backgroundCube_vert:Mp,backgroundCube_frag:Sp,cube_vert:bp,cube_frag:Tp,depth_vert:wp,depth_frag:Ep,distance_vert:Ap,distance_frag:Rp,equirect_vert:Cp,equirect_frag:Pp,linedashed_vert:Ip,linedashed_frag:Lp,meshbasic_vert:Np,meshbasic_frag:Up,meshlambert_vert:Dp,meshlambert_frag:Op,meshmatcap_vert:Fp,meshmatcap_frag:zp,meshnormal_vert:Bp,meshnormal_frag:kp,meshphong_vert:Vp,meshphong_frag:Hp,meshphysical_vert:Gp,meshphysical_frag:Wp,meshtoon_vert:Xp,meshtoon_frag:qp,points_vert:Zp,points_frag:Yp,shadow_vert:Kp,shadow_frag:Jp,sprite_vert:jp,sprite_frag:Qp},Ks=class extends Qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new As(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $i(5,5,5),r=new Ot({name:"CubemapFromEquirect",uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:_i});r.uniforms.tEquirect.value=t;let a=new Zt(s,r),o=t.minFilter;return t.minFilter===Si&&(t.minFilter=Gt),new es(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$a=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new es(1,10,null),this._boxMesh=new Zt(new $i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Gn||e.mapping===ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ph(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function eo(i,e,t){return new Ks(i,{minFilter:Si,generateMipmaps:e,type:mn,colorSpace:xs,depthBuffer:t})}function rs(i,e,t){return new Ot({name:i,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Xt,blending:_i,depthTest:!1,depthWrite:!1})}function Ph(i){return rs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ih(i){return rs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $p=256,Lh=256,em=512,Ol=class{constructor(e){this._cubeMapGenerator=new $a(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ja(6/r),16),$p),o=Math.min(2*a,Lh),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=eo(a,!1,!1),n.texture.minFilter=Gt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=tm());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Gn||e.mapping===ai?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ja(s),Lh),em);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=eo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function tm(){return rs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var we={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Nn={basic:{uniforms:Ft([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Ft([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Ft([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Ft([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Ft([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new $e(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Ft([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Ft([we.points,we.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Ft([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Ft([we.common,we.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Ft([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Ft([we.sprite,we.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Ft([we.common,we.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Ft([we.lights,we.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Nn.physical={uniforms:Ft([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var ja={r:0,b:0,g:0},nm=new mt,Qh=new Be;Qh.set(-1,0,0,0,1,0,0,0,1);function im(i,e,t,n,s,r){let a=new $e(0),o=s===!0?0:1,c,l,h=null,d=0,u=null,p=new WeakMap,v=null;function S(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){let m=T.mapping;(m===Gn||m===ai||m===zs||m===Bs)&&A.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(A):T=e.get(T)}return T}function g(A){let T=A.background,m=p.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(A,m));let M=A.backgroundBlurriness;if(m.texture!==T||m.version!==T.pmremVersion||m.blurriness!==M){let L=T.image;if(!(L&&(T.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;v===null&&(v=new Ol(i)),m.renderTarget=v.fromTexture(T,M,m.renderTarget),m.texture!==T&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),T.addEventListener("dispose",m.onTextureDispose),m.texture=T),m.version=T.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function f(A){let T=!1,m=S(A);m===null?E(a,o):m&&m.isColor&&(E(m,1),T=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,T){let m=S(T);m&&m.isCubeTexture?(l===void 0&&(l=new Zt(new $i(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:Ti(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nm.makeRotationFromEuler(T.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qh),l.material.toneMapped=je.getTransfer(m.colorSpace)!==st,(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new Zt(new Ls(2,2),new Ot({name:"BackgroundMaterial",uniforms:Ti(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=je.getTransfer(m.colorSpace)!==st,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function E(A,T){A.getRGB(ja,Pl(i)),t.buffers.color.setClear(ja.r,ja.g,ja.b,T,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(A,T=1){a.set(A),o=T,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:f,addToRenderList:_,dispose:w}}function sm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(N,k,I,V,W){let $=!1,z=d(N,V,I,k);r!==z&&(r=z,l(r.object)),$=p(N,V,I,W),$&&v(N,V,I,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,w(N,k,I,V),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function d(N,k,I,V){let W=V.wireframe===!0,$=n[k.id];$===void 0&&($={},n[k.id]=$);let z=N.isInstancedMesh===!0?N.id:0,J=$[z];J===void 0&&(J={},$[z]=J);let G=J[I.id];G===void 0&&(G={},J[I.id]=G);let se=G[W];return se===void 0&&(se=u(c()),G[W]=se),se}function u(N){let k=[],I=[],V=[];for(let W=0;W<t;W++)k[W]=0,I[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:I,attributeDivisors:V,object:N,attributes:{},index:null}}function p(N,k,I,V){let W=r.attributes,$=k.attributes,z=0,J=I.getAttributes();for(let G in J)if(J[G].location>=0){let pe=W[G],ve=$[G];if(ve===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(ve=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(ve=N.instanceColor)),pe===void 0||pe.attribute!==ve||ve&&pe.data!==ve.data)return!0;z++}return r.attributesNum!==z||r.index!==V}function v(N,k,I,V){let W={},$=k.attributes,z=0,J=I.getAttributes();for(let G in J)if(J[G].location>=0){let pe=$[G];pe===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(pe=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(pe=N.instanceColor));let ve={};ve.attribute=pe,pe&&pe.data&&(ve.data=pe.data),W[G]=ve,z++}r.attributes=W,r.attributesNum=z,r.index=V}function S(){let N=r.newAttributes;for(let k=0,I=N.length;k<I;k++)N[k]=0}function g(N){f(N,0)}function f(N,k){let I=r.newAttributes,V=r.enabledAttributes,W=r.attributeDivisors;I[N]=1,V[N]===0&&(i.enableVertexAttribArray(N),V[N]=1),W[N]!==k&&(i.vertexAttribDivisor(N,k),W[N]=k)}function _(){let N=r.newAttributes,k=r.enabledAttributes;for(let I=0,V=k.length;I<V;I++)k[I]!==N[I]&&(i.disableVertexAttribArray(I),k[I]=0)}function E(N,k,I,V,W,$,z){z===!0?i.vertexAttribIPointer(N,k,I,W,$):i.vertexAttribPointer(N,k,I,V,W,$)}function w(N,k,I,V){S();let W=V.attributes,$=I.getAttributes(),z=k.defaultAttributeValues;for(let J in $){let G=$[J];if(G.location>=0){let se=W[J];if(se===void 0&&(J==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),J==="instanceColor"&&N.instanceColor&&(se=N.instanceColor)),se!==void 0){let pe=se.normalized,ve=se.itemSize,ne=e.get(se);if(ne===void 0)continue;let D=ne.buffer,ee=ne.type,re=ne.bytesPerElement,ue=ee===i.INT||ee===i.UNSIGNED_INT||se.gpuType===pa;if(se.isInterleavedBufferAttribute){let B=se.data,Se=B.isInterleavedBuffer===!0?B.stride:B.itemSize,Le=se.offset;if(B.isInstancedInterleavedBuffer||B.isInstancedBufferAttribute){for(let be=0;be<G.locationSize;be++)f(G.location+be,B.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let be=0;be<G.locationSize;be++)g(G.location+be);i.bindBuffer(i.ARRAY_BUFFER,D);for(let be=0;be<G.locationSize;be++)E(G.location+be,ve/G.locationSize,ee,pe,Se*re,(Le+ve/G.locationSize*be)*re,ue)}else{if(se.isInstancedBufferAttribute){for(let B=0;B<G.locationSize;B++)f(G.location+B,se.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let B=0;B<G.locationSize;B++)g(G.location+B);i.bindBuffer(i.ARRAY_BUFFER,D);for(let B=0;B<G.locationSize;B++)E(G.location+B,ve/G.locationSize,ee,pe,ve*re,ve/G.locationSize*B*re,ue)}}else if(z!==void 0){let pe=z[J];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(G.location,pe);break;case 3:i.vertexAttrib3fv(G.location,pe);break;case 4:i.vertexAttrib4fv(G.location,pe);break;default:i.vertexAttrib1fv(G.location,pe)}}}}_()}function A(){L();for(let N in n){let k=n[N];for(let I in k){let V=k[I];for(let W in V){let $=V[W];for(let z in $)h($[z].object),delete $[z];delete V[W]}}delete n[N]}}function T(N){if(n[N.id]===void 0)return;let k=n[N.id];for(let I in k){let V=k[I];for(let W in V){let $=V[W];for(let z in $)h($[z].object),delete $[z];delete V[W]}}delete n[N.id]}function m(N){for(let k in n){let I=n[k];for(let V in I){let W=I[V];if(W[N.id]===void 0)continue;let $=W[N.id];for(let z in $)h($[z].object),delete $[z];delete W[N.id]}}}function M(N){for(let k in n){let I=n[k],V=N.isInstancedMesh===!0?N.id:0,W=I[V];if(W!==void 0){for(let $ in W){let z=W[$];for(let J in z)h(z[J].object),delete z[J];delete W[$]}delete I[V],Object.keys(I).length===0&&delete n[k]}}}function L(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:g,disableUnusedAttributes:_}}function rm(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function am(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==gn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let M=m===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==en&&m!==rn&&!M&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Fe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:w,maxSamples:A,samples:T}}function om(i){let e=this,t=null,n=0,s=!1,r=!1,a=new jt,o=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let v=d.clippingPlanes,S=d.clipIntersection,g=d.clipShadows,f=i.get(d);if(!s||v===null||v.length===0||r&&!g)r?h(null):l();else{let _=r?0:n,E=_*4,w=f.clippingState||null;c.value=w,w=h(v,u,E,p);for(let A=0;A!==E;++A)w[A]=t[A];f.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,v){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=c.value,v!==!0||g===null){let f=p+S*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<f)&&(g=new Float32Array(f));for(let E=0,w=p;E!==S;++E,w+=4)a.copy(d[E]).applyMatrix4(_,o),a.normal.toArray(g,w),g[w+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}var Nh=256,lm=3,cm=20,$h=256,eu=16,hm=3,um=new q,dm=new $e,to=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $a(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=um}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,v=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(dm));let g=new es(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=v,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nh,Ja(e))}_fromTexture(e,t){e.mapping===Gn||e.mapping===ai?this._setSize(e.image.length===0?Nh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=eo(e,!1,!1),n=Math.log2(e)-lm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=eo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fm(),this._integrationMaterial=pm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/eu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-hm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/($h*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function fm(){return rs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$h}u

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
	`)}function pm(){return rs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eu}},`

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
	`)}function mm(){return rs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cm}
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
	`)}function gm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===zs||p===Bs)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let S=new Ks(v.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",l),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,v=p===zs||p===Bs,S=p===Gn||p===ai;if(v||S){let g=t.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new to(i)),g=v?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return v&&_&&_.height>0||S&&_&&c(_)?(n===null&&(n=new to(i)),g=v?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===zs?u.mapping=Gn:p===Bs&&(u.mapping=ai),u}function c(u){let p=0,v=6;for(let S=0;S<v;S++)u[S]!==void 0&&p++;return p===v}function l(u){let p=u.target;p.removeEventListener("dispose",l);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function vm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wn("WebGLRenderer: "+n+" extension not supported."),s}}}function xm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let S=r.get(v);S&&(e.remove(S),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(v){let S=v.attributes;for(let g in S)e.update(S[g],i.ARRAY_BUFFER)}function d(v){let S=v.index,g=v.attributes.position,f=0;if(g===void 0)return;let _=S!==null?S.count:g.count-1,E=g.count>=65535?Es:ws,w=new E(Math.ceil(_/3)*6,1),A=w.array;if(S!==null){let m=S.array;f=S.version;for(let M=0,L=0;M<_;M+=3){let R=m[M+0],N=m[M+1],k=m[M+2];A[L++]=R,A[L++]=N,A[L++]=N,A[L++]=k,A[L++]=k,A[L++]=R}}else{f=g.version;for(let m=0,M=0;m<_;m+=3){let L=m+0,R=m+1,N=m+2;A[M++]=L,A[M++]=R,A[M++]=R,A[M++]=N,A[M++]=N,A[M++]=L}}w.version=f;let T=r.get(v);T&&e.remove(T),r.set(v,w)}function u(v){let S=r.get(v);if(S){let g=v.index;g!==null&&S.version<g.version&&d(v)}else d(v);return r.get(v)}function p(){for(let v in s){let S=s[v].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:u,dispose:p}}function ym(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let S=0;for(let g=0;g<p;g++)S+=u[g];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function _m(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:De("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Mm(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let L=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],E=0;p===!0&&(E=1),v===!0&&(E=2),S===!0&&(E=3);let w=o.attributes.position.count*E,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let T=new Float32Array(w*A*4*d),m=new Ss(T,w,A,d);m.type=rn,m.needsUpdate=!0;let M=E*4;for(let R=0;R<d;R++){let N=g[R],k=f[R],I=_[R],V=w*A*4*R;for(let W=0;W<N.count;W++){let $=W*M;p===!0&&(s.fromBufferAttribute(N,W),T[V+$+0]=s.x,T[V+$+1]=s.y,T[V+$+2]=s.z,T[V+$+3]=0),v===!0&&(s.fromBufferAttribute(k,W),T[V+$+4]=s.x,T[V+$+5]=s.y,T[V+$+6]=s.z,T[V+$+7]=0),S===!0&&(s.fromBufferAttribute(I,W),T[V+$+8]=s.x,T[V+$+9]=s.y,T[V+$+10]=s.z,T[V+$+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new Xe(w,A)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let S=0;S<l.length;S++)p+=l[S];let v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Sm(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var bm={[al]:"LINEAR_TONE_MAPPING",[ol]:"REINHARD_TONE_MAPPING",[ll]:"CINEON_TONE_MAPPING",[cl]:"ACES_FILMIC_TONE_MAPPING",[ul]:"AGX_TONE_MAPPING",[dl]:"NEUTRAL_TONE_MAPPING",[hl]:"CUSTOM_TONE_MAPPING"};function Tm(i,e,t,n,s,r){let a=new Qt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Wt;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let d=new Qr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Zt(h,d),p=new ua(-1,1,1,-1,0,1),v=null,S=null,g=!1,f,_=null,E=[],w=!1,A=performance.now();this.setSize=function(T,m){a.setSize(T,m),o!==null&&o.setSize(T,m),c!==null&&c.setSize(T,m);for(let M=0;M<E.length;M++){let L=E[M];L.setSize&&L.setSize(T,m)}},this.setEffects=function(T){E=T,w=E.length>0&&E[0].isRenderPass===!0;let m=a.width,M=a.height;E.length>0&&o===null&&(o=new Qt(m,M,{type:mn,depthBuffer:!1,stencilBuffer:!1}),c=new Qt(m,M,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&E.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new Hn(m,M),r===!0&&(l.format=In,l.type=bi)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<E.length;R++){let N=E[R];N.setSize&&N.setSize(m,M),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(T,m){if(g||T.toneMapping===Pn&&E.length===0)return!1;if(_=m,m!==null){let M=m.width,L=m.height;(a.width!==M||a.height!==L)&&this.setSize(M,L)}return w===!1&&T.setRenderTarget(a),f=T.toneMapping,T.toneMapping=Pn,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=f,g=!0;let m=performance.now(),M=(m-A)/1e3;A=m;let L=a,R=o;for(let N=0;N<E.length;N++){let k=E[N];k.enabled!==!1&&(k.render(T,R,L,M),k.needsSwap!==!1&&(L=R,R=R===o?c:o))}if(v!==T.outputColorSpace||S!==T.toneMapping){v=T.outputColorSpace,S=T.toneMapping,d.defines={},je.getTransfer(v)===st&&(d.defines.SRGB_TRANSFER="");let N=bm[S];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,T.setRenderTarget(_),T.render(u,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var tu=new qt,nu=new Hn(1,1),iu=new Rs(1),su=new Ss,ru=new qr,au=new As,Uh=[],Dh=[],Oh=new Float32Array(16),Fh=new Float32Array(9),zh=new Float32Array(4);function as(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Uh[s];if(r===void 0&&(r=new Float32Array(s),Uh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function io(i,e){let t=Dh[e];t===void 0&&(t=new Int32Array(e),Dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function Am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function Rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function Cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),Ct(t,n)}}function Pm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Fh.set(n),i.uniformMatrix3fv(this.addr,!1,Fh),Ct(t,n)}}function Im(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Oh.set(n),i.uniformMatrix4fv(this.addr,!1,Oh),Ct(t,n)}}function Lm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function Om(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function so(i){return i.version===0&&(i.compareFunction=wl,i.needsUpdate=!0),i}function km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=so(nu):r=tu,t.setTexture2D(e||r,s)}function Vm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ru,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=so(iu):r=au,t.setTextureCube(e||r,s)}function Gm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||su,s)}function Wm(i){switch(i){case 5126:return wm;case 35664:return Em;case 35665:return Am;case 35666:return Rm;case 35674:return Cm;case 35675:return Pm;case 35676:return Im;case 5124:case 35670:return Lm;case 35667:case 35671:return Nm;case 35668:case 35672:return Um;case 35669:case 35673:return Dm;case 5125:return Om;case 36294:return Fm;case 36295:return zm;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Gm}}function Xm(i,e){i.uniform1fv(this.addr,e)}function qm(i,e){let t=as(e,this.size,2);i.uniform2fv(this.addr,t)}function Zm(i,e){let t=as(e,this.size,3);i.uniform3fv(this.addr,t)}function Ym(i,e){let t=as(e,this.size,4);i.uniform4fv(this.addr,t)}function Km(i,e){let t=as(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jm(i,e){let t=as(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jm(i,e){let t=as(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qm(i,e){i.uniform1iv(this.addr,e)}function $m(i,e){i.uniform2iv(this.addr,e)}function eg(i,e){i.uniform3iv(this.addr,e)}function tg(i,e){i.uniform4iv(this.addr,e)}function ng(i,e){i.uniform1uiv(this.addr,e)}function ig(i,e){i.uniform2uiv(this.addr,e)}function sg(i,e){i.uniform3uiv(this.addr,e)}function rg(i,e){i.uniform4uiv(this.addr,e)}function ag(i,e,t){let n=this.cache,s=e.length,r=io(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=so(nu):a=tu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function og(i,e,t){let n=this.cache,s=e.length,r=io(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ru,r[a])}function lg(i,e,t){let n=this.cache,s=e.length,r=io(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=so(iu):a=au;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function cg(i,e,t){let n=this.cache,s=e.length,r=io(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||su,r[a])}function hg(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return Zm;case 35666:return Ym;case 35674:return Km;case 35675:return Jm;case 35676:return jm;case 5124:case 35670:return Qm;case 35667:case 35671:return $m;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}var Fl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wm(t.type)}},zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hg(t.type)}},Bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ul=/(\w+)(\])?(\[|\.)?/g;function Bh(i,e){i.seq.push(e),i.map[e.id]=e}function ug(i,e,t){let n=i.name,s=n.length;for(Ul.lastIndex=0;;){let r=Ul.exec(n),a=Ul.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Bh(t,l===void 0?new Fl(o,i,e):new zl(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Bl(o),Bh(t,d)),t=d}}}var ss=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);ug(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function kh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var dg=37297,fg=0;function pg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Vh=new Be;function mg(i){je._getMatrix(Vh,je.workingColorSpace,i);let e=`mat3( ${Vh.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case ys:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+pg(i.getShaderSource(e),o)}else return r}function gg(i,e){let t=mg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vg={[al]:"Linear",[ol]:"Reinhard",[ll]:"Cineon",[cl]:"ACESFilmic",[ul]:"AgX",[dl]:"Neutral",[hl]:"Custom"};function xg(i,e){let t=vg[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qa=new q;function yg(){je.getLuminanceCoefficients(Qa);let i=Qa.x.toFixed(4),e=Qa.y.toFixed(4),t=Qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function Mg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Sg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ys(i){return i!==""}function Gh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(bg,Tg)}function Tg(i,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kl(t)}var wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(i){return i.replace(wg,Eg)}function Eg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ag={[Fs]:"SHADOWMAP_TYPE_PCF",[ts]:"SHADOWMAP_TYPE_VSM"};function Rg(i){return Ag[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cg={[ai]:"ENVMAP_MODE_REFRACTION"};function Pg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ig={[rl]:"ENVMAP_BLENDING_MULTIPLY",[hh]:"ENVMAP_BLENDING_MIX",[uh]:"ENVMAP_BLENDING_ADD"};function Lg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ig[i.combine]||"ENVMAP_BLENDING_NONE"}function Ng(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Rg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Pg(t),d=Lg(t),u=_g(t),p=Mg(r),v=s.createProgram(),S,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ys).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ys).join(`
`),g.length>0&&(g+=`
`)):(S=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),g=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Pn?xg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,gg("linearToOutputTexel",t.outputColorSpace),yg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ys).join(`
`)),a=kl(a),a=Gh(a,t),a=Wh(a,t),o=kl(o),o=Gh(o,t),o=Wh(o,t),a=Xh(a),o=Xh(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=f+S+a,E=f+g+o,w=kh(s,s.VERTEX_SHADER,_),A=kh(s,s.FRAGMENT_SHADER,E);s.attachShader(v,w),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",k=s.getShaderInfoLog(w)||"",I=s.getShaderInfoLog(A)||"",V=N.trim(),W=k.trim(),$=I.trim(),z=!0,J=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,A);else{let G=Hh(s,w,"vertex"),se=Hh(s,A,"fragment");De("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+G+`
`+se)}else V!==""?Fe("WebGLProgram: Program Info Log:",V):(W===""||$==="")&&(J=!1);J&&(R.diagnostics={runnable:z,programLog:V,vertexShader:{log:W,prefix:S},fragmentShader:{log:$,prefix:g}})}s.deleteShader(w),s.deleteShader(A),m=new ss(s,v),M=Sg(s,v)}let m;this.getUniforms=function(){return m===void 0&&T(this),m};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(v,dg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=fg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=A,this}var Ug=0,Vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hl(e),t.set(e,n)),n}},Hl=class{constructor(e){this.id=Ug++,this.code=e,this.usedTimes=0}};function Dg(i){return i===oi||i===Ws||i===Xs}function Og(i,e,t,n,s,r){let a=new Ji,o=new Vl,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return c.add(m),m===0?"uv":`uv${m}`}function v(m,M,L,R,N,k){let I=R.fog,V=N.geometry,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,$=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=e.get(m.envMap||W,$),J=u[m.type],G=n.precision;m.precision!==null&&(G=n.getMaxPrecision(m.precision),G!==m.precision&&Fe("WebGLProgram.getParameters:",m.precision,"not supported, using",G,"instead."));let se=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,pe=se!==void 0?se.length:0,ve=0;V.morphAttributes.position!==void 0&&(ve=1),V.morphAttributes.normal!==void 0&&(ve=2),V.morphAttributes.color!==void 0&&(ve=3);let ne,D,ee,re;if(J){let Te=Nn[J];ne=Te.vertexShader,D=Te.fragmentShader}else{ne=m.vertexShader,D=m.fragmentShader;let Te=o.getVertexShaderStage(m),We=o.getFragmentShaderStage(m);o.update(m,Te,We),ee=Te.id,re=We.id}let ue=i.getRenderTarget(),B=i.state.buffers.depth.getReversed(),Se=N.isInstancedMesh===!0,Le=N.isBatchedMesh===!0,be=!!m.map,me=!!m.matcap,Ke=!!z,He=Ke&&z.isPMREMTexture===!0,ht=!!m.aoMap,at=!!m.lightMap,zt=!!m.bumpMap&&m.wireframe===!1,ot=!!m.normalMap,wt=!!m.displacementMap,ut=!!m.emissiveMap,vt=!!m.metalnessMap,Bt=!!m.roughnessMap,kt=m.anisotropy>0,O=m.clearcoat>0,It=m.diffuseRoughness>0,lt=m.dispersion>0,Qe=m.retroreflectivity>0,ge=m.iridescence>0,xt=m.sheen>0,F=m.transmission>0,ie=kt&&!!m.anisotropyMap,b=O&&!!m.clearcoatMap,x=O&&!!m.clearcoatNormalMap,P=O&&!!m.clearcoatRoughnessMap,Y=It&&!!m.diffuseRoughnessMap,K=ge&&!!m.iridescenceMap,oe=ge&&!!m.iridescenceThicknessMap,he=xt&&!!m.sheenColorMap,Z=xt&&!!m.sheenRoughnessMap,j=!!m.specularMap,fe=!!m.specularColorMap,Ae=!!m.specularIntensityMap,C=F&&!!m.transmissionMap,te=F&&!!m.thicknessMap,le=!!m.gradientMap,de=!!m.alphaMap,xe=m.alphaTest>0,ye=!!m.alphaHash,Oe=!!m.extensions,ce=Pn;m.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(ce=i.toneMapping);let Ge=He?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ie={shaderID:J,shaderType:m.type,shaderName:m.name,vertexShader:ne,fragmentShader:D,defines:m.defines,customVertexShaderID:ee,customFragmentShaderID:re,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:G,batching:Le,batchingColor:Le&&N._colorsTexture!==null,instancing:Se,instancingColor:Se&&N.instanceColor!==null,instancingMorph:Se&&N.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:be,matcap:me,envMap:Ke,envMapMode:Ke&&z.mapping,envMapPMREM:He,envMapMaxLod:He?Ge.length-1:null,envMapSize:He?Ge[0].width:null,aoMap:ht,lightMap:at,bumpMap:zt,normalMap:ot,displacementMap:wt,emissiveMap:ut,normalMapObjectSpace:ot&&m.normalMapType===ph,normalMapTangentSpace:ot&&m.normalMapType===Sl,packedNormalMap:ot&&m.normalMapType===Sl&&Dg(m.normalMap.format),metalnessMap:vt,roughnessMap:Bt,anisotropy:kt,anisotropyMap:ie,clearcoat:O,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:P,diffuseRoughness:It,diffuseRoughnessMap:Y,dispersion:lt,retroreflection:Qe,iridescence:ge,iridescenceMap:K,iridescenceThicknessMap:oe,sheen:xt,sheenColorMap:he,sheenRoughnessMap:Z,specularMap:j,specularColorMap:fe,specularIntensityMap:Ae,transmission:F,transmissionMap:C,thicknessMap:te,gradientMap:le,opaque:m.transparent===!1&&m.blending===ns&&m.alphaToCoverage===!1,alphaMap:de,alphaTest:xe,alphaHash:ye,combine:m.combine,mapUv:be&&p(m.map.channel),aoMapUv:ht&&p(m.aoMap.channel),lightMapUv:at&&p(m.lightMap.channel),bumpMapUv:zt&&p(m.bumpMap.channel),normalMapUv:ot&&p(m.normalMap.channel),displacementMapUv:wt&&p(m.displacementMap.channel),emissiveMapUv:ut&&p(m.emissiveMap.channel),metalnessMapUv:vt&&p(m.metalnessMap.channel),roughnessMapUv:Bt&&p(m.roughnessMap.channel),anisotropyMapUv:ie&&p(m.anisotropyMap.channel),clearcoatMapUv:b&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:K&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:he&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(m.sheenRoughnessMap.channel),specularMapUv:j&&p(m.specularMap.channel),specularColorMapUv:fe&&p(m.specularColorMap.channel),specularIntensityMapUv:Ae&&p(m.specularIntensityMap.channel),transmissionMapUv:C&&p(m.transmissionMap.channel),thicknessMapUv:te&&p(m.thicknessMap.channel),alphaMapUv:de&&p(m.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ot||kt),vertexNormals:!!V.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(be||de),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||V.attributes.normal===void 0&&ot===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:B,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ve,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:be&&m.map.isVideoTexture===!0&&je.getTransfer(m.map.colorSpace)===st,decodeVideoTextureEmissive:ut&&m.emissiveMap.isVideoTexture===!0&&je.getTransfer(m.emissiveMap.colorSpace)===st,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Cn,flipSided:m.side===Xt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Oe&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&m.extensions.multiDraw===!0||Le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function S(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let L in m.defines)M.push(L),M.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(g(M,m),f(M,m)),M.push(m.customProgramCacheKey),M.join()}function g(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function f(m,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function _(m){let M=u[m.type],L;if(M){let R=Nn[M];L=Ah.clone(R.uniforms)}else L=m.uniforms;return L}function E(m,M){let L=h.get(M);return L!==void 0?++L.usedTimes:(L=new Ng(i,M,m,s),l.push(L),h.set(M,L)),L}function w(m){if(--m.usedTimes===0){let M=l.indexOf(m);l[M]=l[l.length-1],l.pop(),h.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:_,acquireProgram:E,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:T}}function Fg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,v,S,g,f){let _=i[e];return _===void 0?(_={id:u.id,object:u,geometry:p,material:v,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:g,group:f},i[e]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=v,_.materialVariant=a(u),_.groupOrder=S,_.renderOrder=u.renderOrder,_.z=g,_.group=f),e++,_}function c(u,p,v,S,g,f,_){_.reversedDepth===!0&&(g=-g);let E=o(u,p,v,S,g,f);v.transmission>0?n.push(E):v.transparent===!0?s.push(E):t.push(E)}function l(u,p,v,S,g,f){let _=o(u,p,v,S,g,f);v.transmission>0?n.unshift(_):v.transparent===!0?s.unshift(_):t.unshift(_)}function h(u,p){t.length>1&&t.sort(u||zg),n.length>1&&n.sort(p||Zh),s.length>1&&s.sort(p||Zh)}function d(){for(let u=e,p=i.length;u<p;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Bg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Yh,i.set(n,[a])):s>=r.length?(a=new Yh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function kg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new $e};break;case"SpotLight":t={position:new q,direction:new q,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function Vg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Hg=0;function Gg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Wg(i){let e=new kg,t=Vg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new mt,a=new mt;function o(l){let h=0,d=0,u=0,p=0,v=0,S=0,g=0,f=0,_=0,E=0,w=0,A=0,T=0,m=0,M=0,L=0;l.sort(Gg);for(let N=0,k=l.length;N<k;N++){let I=l[N],V=I.color,W=I.intensity,$=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===oi?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=V.r*W,d+=V.g*W,u+=V.b*W;else if(I.isSunLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,se=t.get(I);se.shadowIntensity=G.intensity,se.shadowBias=G.bias,se.shadowNormalBias=G.normalBias,se.shadowRadius=G.radius,se.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[v]=se,n.sunShadowMap[v]=z;let pe=G.getViewportCount();for(let ve=0;ve<pe;ve++)n.sunShadowMatrix[S+ve]=G.getMatrix(ve),n.sunShadowCascade[S+ve]=G._cascadeData[ve];S+=pe,v++}n.sun[p]=J,p++}else if(I.isDirectionalLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,se=t.get(I);se.shadowIntensity=G.intensity,se.shadowBias=G.bias,se.shadowNormalBias=G.normalBias,se.shadowRadius=G.radius,se.shadowMapSize=G.mapSize,n.directionalShadow[g]=se,n.directionalShadowMap[g]=z,n.directionalShadowMatrix[g]=I.shadow.matrix,A++}n.directional[g]=J,g++}else if(I.isSpotLight){let J=e.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(V).multiplyScalar(W),J.distance=$,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[_]=J;let G=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,G.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[_]=G.matrix,I.castShadow){let se=t.get(I);se.shadowIntensity=G.intensity,se.shadowBias=G.bias,se.shadowNormalBias=G.normalBias,se.shadowRadius=G.radius,se.shadowMapSize=G.mapSize,n.spotShadow[_]=se,n.spotShadowMap[_]=z,m++}_++}else if(I.isRectAreaLight){let J=e.get(I);J.color.copy(V).multiplyScalar(W),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[E]=J,E++}else if(I.isPointLight){let J=e.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let G=I.shadow,se=t.get(I);se.shadowIntensity=G.intensity,se.shadowBias=G.bias,se.shadowNormalBias=G.normalBias,se.shadowRadius=G.radius,se.shadowMapSize=G.mapSize,se.shadowCameraNear=G.camera.near,se.shadowCameraFar=G.camera.far,n.pointShadow[f]=se,n.pointShadowMap[f]=z,n.pointShadowMatrix[f]=I.shadow.matrix,T++}n.point[f]=J,f++}else if(I.isHemisphereLight){let J=e.get(I);J.skyColor.copy(I.color).multiplyScalar(W),J.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[w]=J,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==f||R.spotLength!==_||R.rectAreaLength!==E||R.hemiLength!==w||R.numSunShadows!==v||R.numDirectionalShadows!==A||R.numPointShadows!==T||R.numSpotShadows!==m||R.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=g,n.spot.length=_,n.rectArea.length=E,n.point.length=f,n.hemi.length=w,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,R.sunLength=p,R.directionalLength=g,R.pointLength=f,R.spotLength=_,R.rectAreaLength=E,R.hemiLength=w,R.numSunShadows=v,R.numDirectionalShadows=A,R.numPointShadows=T,R.numSpotShadows=m,R.numSpotMaps=M,n.version=Hg++)}function c(l,h){let d=0,u=0,p=0,v=0,S=0,g=0,f=h.matrixWorldInverse;for(let _=0,E=l.length;_<E;_++){let w=l[_];if(w.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(f),d++}else if(w.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),u++}else if(w.isSpotLight){let A=n.spot[v];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),v++}else if(w.isRectAreaLight){let A=n.rectArea[S];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(f),a.identity(),r.copy(w.matrixWorld),r.premultiply(f),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),S++}else if(w.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(f),p++}else if(w.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(f),g++}}}return{setup:o,setupView:c,state:n}}function Kh(i){let e=new Wg(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Xg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Kh(i),e.set(s,[o])):r>=a.length?(o=new Kh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zg=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Yg=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],Kg=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Jh=new mt,Zs=new q,Dl=new q;function Jg(i,e,t){let n=new yi,s=new Xe,r=new Xe,a=new gt,o=new $r,c=new ea,l={},h=t.maxTextureSize,d={[ri]:Xt,[Xt]:ri,[Cn]:Cn},u=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:qg,fragmentShader:Zg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new Wt;v.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Zt(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fs;let f=this.type;this.render=function(T,m,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Xc&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fs);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(_i),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let I=f!==this.type;I&&m.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(W=>W.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,W=T.length;V<W;V++){let $=T[V],z=$.shadow;if(z===void 0){Fe("WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=G,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ts){if($.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Qt(s.x,s.y,{format:oi,type:mn,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),z.map.texture.name=$.name+".shadowMap",z.map.depthTexture=new Hn(s.x,s.y,rn),z.map.depthTexture.name=$.name+".shadowMapDepth",z.map.depthTexture.format=En,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt}else $.isPointLight?(z.map=new Ks(s.x),z.map.depthTexture=new Rs(s.x,pn)):(z.map=new Qt(s.x,s.y),z.map.depthTexture=new Hn(s.x,s.y,pn)),z.map.depthTexture.name=$.name+".shadowMap",z.map.depthTexture.format=En,this.type===Fs?(z.map.depthTexture.compareFunction=G?Tl:bl,z.map.depthTexture.minFilter=Gt,z.map.depthTexture.magFilter=Gt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let se=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();$.isPointLight!==!0&&z.updateMatrices($,M);let pe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let ve=0;ve<se;ve++){let ne=z.getCamera(ve);if($.isPointLight){let D=z.camera,ee=z.matrix,re=$.distance||D.far;re!==D.far&&(D.far=re,D.updateProjectionMatrix()),Zs.setFromMatrixPosition($.matrixWorld),D.position.copy(Zs),Dl.copy(D.position),Dl.add(Yg[ve]),D.up.copy(Kg[ve]),D.lookAt(Dl),D.updateMatrixWorld(),ee.makeTranslation(-Zs.x,-Zs.y,-Zs.z),Jh.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Jh,D.coordinateSystem,D.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(z.map),i.clear());let D=z.getViewport(ve);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),k.viewport(a)}n=z.getFrustum(ve),w(m,M,ne,$,pe,this.type)}z.isPointLightShadow!==!0&&this.type===ts&&_(z,M),z.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(L,R,N)};function _(T,m){let M=e.update(S);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Qt(s.x,s.y,{format:oi,type:mn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(m,null,M,u,S,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(m,null,M,p,S,null)}function E(T,m,M,L){let R=null,N=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)R=N;else if(R=M.isPointLight===!0?c:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let k=R.uuid,I=m.uuid,V=l[k];V===void 0&&(V={},l[k]=V);let W=V[I];W===void 0&&(W=R.clone(),V[I]=W,m.addEventListener("dispose",A)),R=W}if(R.visible=m.visible,R.wireframe=m.wireframe,L===ts?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:d[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=i.properties.get(R);k.light=M}return R}function w(T,m,M,L,R,N){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===ts)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let V=e.update(T),W=T.material;if(Array.isArray(W)){let $=V.groups;for(let z=0,J=$.length;z<J;z++){let G=$[z],se=W[G.materialIndex];if(se&&se.visible){let pe=E(T,se,L,N);T.onBeforeShadow(i,T,m,M,V,pe,G),i.renderBufferDirect(M,null,V,pe,T,G),T.onAfterShadow(i,T,m,M,V,pe,G)}}}else if(W.visible){let $=E(T,W,L,N);T.onBeforeShadow(i,T,m,M,V,$,null),i.renderBufferDirect(M,null,V,$,T,null),T.onAfterShadow(i,T,m,M,V,$,null)}}let I=T.children;for(let V=0,W=I.length;V<W;V++)w(I[V],m,M,L,R,N)}function A(T){T.target.removeEventListener("dispose",A);for(let M in l){let L=l[M],R=T.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function jg(i,e){function t(){let C=!1,te=new gt,le=null,de=new gt(0,0,0,0);return{setMask:function(xe){le!==xe&&!C&&(i.colorMask(xe,xe,xe,xe),le=xe)},setLocked:function(xe){C=xe},setClear:function(xe,ye,Oe,ce,Ge){Ge===!0&&(xe*=ce,ye*=ce,Oe*=ce),te.set(xe,ye,Oe,ce),de.equals(te)===!1&&(i.clearColor(xe,ye,Oe,ce),de.copy(te))},reset:function(){C=!1,le=null,de.set(-1,0,0,0)}}}function n(){let C=!1,te=!1,le=null,de=null,xe=null;return{setReversed:function(ye){if(te!==ye){let Oe=e.get("EXT_clip_control");ye?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),te=ye;let ce=xe;xe=null,this.setClear(ce)}},getReversed:function(){return te},setTest:function(ye){ye?B(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(ye){le!==ye&&!C&&(i.depthMask(ye),le=ye)},setFunc:function(ye){if(te&&(ye=wh[ye]),de!==ye){switch(ye){case Nr:i.depthFunc(i.NEVER);break;case Ur:i.depthFunc(i.ALWAYS);break;case Dr:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case Or:i.depthFunc(i.EQUAL);break;case Fr:i.depthFunc(i.GEQUAL);break;case zr:i.depthFunc(i.GREATER);break;case Br:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=ye}},setLocked:function(ye){C=ye},setClear:function(ye){xe!==ye&&(xe=ye,te&&(ye=1-ye),i.clearDepth(ye))},reset:function(){C=!1,le=null,de=null,xe=null,te=!1}}}function s(){let C=!1,te=null,le=null,de=null,xe=null,ye=null,Oe=null,ce=null,Ge=null;return{setTest:function(Ie){C||(Ie?B(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(Ie){te!==Ie&&!C&&(i.stencilMask(Ie),te=Ie)},setFunc:function(Ie,Te,We){(le!==Ie||de!==Te||xe!==We)&&(i.stencilFunc(Ie,Te,We),le=Ie,de=Te,xe=We)},setOp:function(Ie,Te,We){(ye!==Ie||Oe!==Te||ce!==We)&&(i.stencilOp(Ie,Te,We),ye=Ie,Oe=Te,ce=We)},setLocked:function(Ie){C=Ie},setClear:function(Ie){Ge!==Ie&&(i.clearStencil(Ie),Ge=Ie)},reset:function(){C=!1,te=null,le=null,de=null,xe=null,ye=null,Oe=null,ce=null,Ge=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},p=new WeakMap,v=[],S=null,g=!1,f=null,_=null,E=null,w=null,A=null,T=null,m=null,M=new $e(0,0,0),L=0,R=!1,N=null,k=null,I=null,V=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=J>=1):G.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=J>=2);let se=null,pe={},ve=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),D=new gt().fromArray(ve),ee=new gt().fromArray(ne);function re(C,te,le,de){let xe=new Uint8Array(4),ye=i.createTexture();i.bindTexture(C,ye),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<le;Oe++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(te+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ye}let ue={};ue[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),B(i.DEPTH_TEST),a.setFunc(Zi),ot(!1),wt($o),B(i.CULL_FACE),at(_i);function B(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Se(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Le(C,te){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===te&&u[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),u[i.DRAW_FRAMEBUFFER]=te,u[i.READ_FRAMEBUFFER]=te,!0):u[C]===te?!1:(i.bindFramebuffer(C,te),u[C]=te,!0)}function be(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function me(C,te){let le=v,de=!1;if(C){le=p.get(te),le===void 0&&(le=[],p.set(te,le));let xe=C.textures;if(le.length!==xe.length||le[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Oe=xe.length;ye<Oe;ye++)le[ye]=i.COLOR_ATTACHMENT0+ye;le.length=xe.length,de=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,de=!0);de&&i.drawBuffers(le)}function Ke(C){return S!==C?(i.useProgram(C),S=C,!0):!1}let He={[Mi]:i.FUNC_ADD,[Zc]:i.FUNC_SUBTRACT,[Yc]:i.FUNC_REVERSE_SUBTRACT};He[Kc]=i.MIN,He[Jc]=i.MAX;let ht={[jc]:i.ZERO,[Qc]:i.ONE,[$c]:i.SRC_COLOR,[il]:i.SRC_ALPHA,[rh]:i.SRC_ALPHA_SATURATE,[ih]:i.DST_COLOR,[th]:i.DST_ALPHA,[eh]:i.ONE_MINUS_SRC_COLOR,[sl]:i.ONE_MINUS_SRC_ALPHA,[sh]:i.ONE_MINUS_DST_COLOR,[nh]:i.ONE_MINUS_DST_ALPHA,[ah]:i.CONSTANT_COLOR,[oh]:i.ONE_MINUS_CONSTANT_COLOR,[lh]:i.CONSTANT_ALPHA,[ch]:i.ONE_MINUS_CONSTANT_ALPHA};function at(C,te,le,de,xe,ye,Oe,ce,Ge,Ie){if(C===_i){g===!0&&(Se(i.BLEND),g=!1);return}if(g===!1&&(B(i.BLEND),g=!0),C!==qc){if(C!==f||Ie!==R){if((_!==Mi||A!==Mi)&&(i.blendEquation(i.FUNC_ADD),_=Mi,A=Mi),Ie)switch(C){case ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFunc(i.ONE,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:De("WebGLState: Invalid blending: ",C);break}else switch(C){case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tl:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nl:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",C);break}E=null,w=null,T=null,m=null,M.set(0,0,0),L=0,f=C,R=Ie}return}xe=xe||te,ye=ye||le,Oe=Oe||de,(te!==_||xe!==A)&&(i.blendEquationSeparate(He[te],He[xe]),_=te,A=xe),(le!==E||de!==w||ye!==T||Oe!==m)&&(i.blendFuncSeparate(ht[le],ht[de],ht[ye],ht[Oe]),E=le,w=de,T=ye,m=Oe),(ce.equals(M)===!1||Ge!==L)&&(i.blendColor(ce.r,ce.g,ce.b,Ge),M.copy(ce),L=Ge),f=C,R=!1}function zt(C,te){C.side===Cn?Se(i.CULL_FACE):B(i.CULL_FACE);let le=C.side===Xt;te&&(le=!le),ot(le),C.blending===ns&&C.transparent===!1?at(_i):at(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let de=C.stencilWrite;o.setTest(de),de&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),vt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function wt(C){C!==Gc?(B(i.CULL_FACE),C!==k&&(C===$o?i.cullFace(i.BACK):C===Wc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),k=C}function ut(C){C!==I&&(z&&i.lineWidth(C),I=C)}function vt(C,te,le){C?(B(i.POLYGON_OFFSET_FILL),(V!==te||W!==le)&&(V=te,W=le,a.getReversed()&&(te=-te,le=-le),i.polygonOffset(te,le))):Se(i.POLYGON_OFFSET_FILL)}function Bt(C){C?B(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function kt(C){C===void 0&&(C=i.TEXTURE0+$-1),se!==C&&(i.activeTexture(C),se=C)}function O(C,te,le){le===void 0&&(se===null?le=i.TEXTURE0+$-1:le=se);let de=pe[le];de===void 0&&(de={type:void 0,texture:void 0},pe[le]=de),(de.type!==C||de.texture!==te)&&(se!==le&&(i.activeTexture(le),se=le),i.bindTexture(C,te||ue[C]),de.type=C,de.texture=te)}function It(){let C=pe[se];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function Qe(){try{i.compressedTexImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function ge(){try{i.texSubImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function xt(){try{i.texSubImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function F(){try{i.compressedTexSubImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function b(){try{i.texStorage2D(...arguments)}catch(C){De("WebGLState:",C)}}function x(){try{i.texStorage3D(...arguments)}catch(C){De("WebGLState:",C)}}function P(){try{i.texImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function Y(){try{i.texImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function K(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function oe(C,te){d[C]!==te&&(i.pixelStorei(C,te),d[C]=te)}function he(C){D.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),D.copy(C))}function Z(C){ee.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ee.copy(C))}function j(C,te){let le=l.get(te);le===void 0&&(le=new WeakMap,l.set(te,le));let de=le.get(C);de===void 0&&(de=i.getUniformBlockIndex(te,C.name),i.uniformBlockBinding(te,de,de),le.set(C,de))}function fe(C,te,le){let xe=l.get(te).get(C);c[xe]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,le),c[xe]=le)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},se=null,pe={},u={},c={},p=new WeakMap,v=[],S=null,g=!1,f=null,_=null,E=null,w=null,A=null,T=null,m=null,M=new $e(0,0,0),L=0,R=!1,N=null,k=null,I=null,V=null,W=null,D.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:B,disable:Se,bindFramebuffer:Le,getBoundFramebuffer:be,drawBuffers:me,useProgram:Ke,setBlending:at,setMaterial:zt,setFlipSided:ot,setCullFace:wt,setLineWidth:ut,setPolygonOffset:vt,setScissorTest:Bt,activeTexture:kt,bindTexture:O,unbindTexture:It,compressedTexImage2D:lt,compressedTexImage3D:Qe,texImage2D:P,texImage3D:Y,pixelStorei:oe,getParameter:K,updateUBOMapping:j,uniformBlockBinding:fe,texStorage2D:b,texStorage3D:x,texSubImage2D:ge,texSubImage3D:xt,compressedTexSubImage2D:F,compressedTexSubImage3D:ie,scissor:he,viewport:Z,reset:Ae}}function Qg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xe,h=new WeakMap,d=new Set,u,p=new WeakMap,v=new Set,S=new FinalizationRegistry(b=>v.delete(b)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(b,x){return g?new OffscreenCanvas(b,x):Ms("canvas")}function _(b,x,P){let Y=1,K=ie(b);if((K.width>P||K.height>P)&&(Y=P/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let oe=Math.floor(Y*K.width),he=Math.floor(Y*K.height);u===void 0&&(u=f(oe,he));let Z=x?f(oe,he):u;return Z.width=oe,Z.height=he,Z.getContext("2d").drawImage(b,0,0,oe,he),Fe("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+oe+"x"+he+")."),Z}else return"data"in b&&Fe("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),b;return b}function E(b){return b.type===rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function w(b){i.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(b,x,P,Y,K,oe=!1){if(b!==null){if(i[b]!==void 0)return i[b];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let he;Y&&(he=e.get("EXT_texture_norm16"),he||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=x;if(x===i.RED&&(P===i.FLOAT&&(Z=i.R32F),P===i.HALF_FLOAT&&(Z=i.R16F),P===i.UNSIGNED_BYTE&&(Z=i.R8),P===i.UNSIGNED_SHORT&&he&&(Z=he.R16_EXT),P===i.SHORT&&he&&(Z=he.R16_SNORM_EXT)),x===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(Z=i.R8UI),P===i.UNSIGNED_SHORT&&(Z=i.R16UI),P===i.UNSIGNED_INT&&(Z=i.R32UI),P===i.BYTE&&(Z=i.R8I),P===i.SHORT&&(Z=i.R16I),P===i.INT&&(Z=i.R32I)),x===i.RG&&(P===i.FLOAT&&(Z=i.RG32F),P===i.HALF_FLOAT&&(Z=i.RG16F),P===i.UNSIGNED_BYTE&&(Z=i.RG8),P===i.UNSIGNED_SHORT&&he&&(Z=he.RG16_EXT),P===i.SHORT&&he&&(Z=he.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(Z=i.RG8UI),P===i.UNSIGNED_SHORT&&(Z=i.RG16UI),P===i.UNSIGNED_INT&&(Z=i.RG32UI),P===i.BYTE&&(Z=i.RG8I),P===i.SHORT&&(Z=i.RG16I),P===i.INT&&(Z=i.RG32I)),x===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),P===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),P===i.UNSIGNED_INT&&(Z=i.RGB32UI),P===i.BYTE&&(Z=i.RGB8I),P===i.SHORT&&(Z=i.RGB16I),P===i.INT&&(Z=i.RGB32I)),x===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),P===i.UNSIGNED_INT&&(Z=i.RGBA32UI),P===i.BYTE&&(Z=i.RGBA8I),P===i.SHORT&&(Z=i.RGBA16I),P===i.INT&&(Z=i.RGBA32I)),x===i.RGB&&(P===i.UNSIGNED_SHORT&&he&&(Z=he.RGB16_EXT),P===i.SHORT&&he&&(Z=he.RGB16_SNORM_EXT),P===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),x===i.RGBA){let j=oe?ys:je.getTransfer(K);P===i.FLOAT&&(Z=i.RGBA32F),P===i.HALF_FLOAT&&(Z=i.RGBA16F),P===i.UNSIGNED_BYTE&&(Z=j===st?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT&&he&&(Z=he.RGBA16_EXT),P===i.SHORT&&he&&(Z=he.RGBA16_SNORM_EXT),P===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function m(b,x){let P;return b?x===null||x===pn||x===bi?P=i.DEPTH24_STENCIL8:x===rn?P=i.DEPTH32F_STENCIL8:x===is&&(P=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===pn||x===bi?P=i.DEPTH_COMPONENT24:x===rn?P=i.DEPTH_COMPONENT32F:x===is&&(P=i.DEPTH_COMPONENT16),P}function M(b,x){return E(b)===!0||b.isFramebufferTexture&&b.minFilter!==yt&&b.minFilter!==Gt?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function L(b){let x=new WeakRef(b);n.get(b).__ref=x,v.add(x),S.register(b,x,x)}function R(b){let x=n.get(b).__ref;x!==void 0&&(v.delete(x),S.unregister(x))}function N(b){I(b.target)}function k(b){V(b.target)}function I(b){b.removeEventListener("dispose",N),R(b),$(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&d.delete(b)}function V(b){b.removeEventListener("dispose",k),R(b),J(b)}function W(){for(let b of v){let x=b.deref();x!==void 0&&(x.isRenderTarget===!0?V(x):I(x))}v.clear(),d.clear()}function $(b){let x=n.get(b);if(x.__webglInit===void 0)return;let P=b.source,Y=p.get(P);if(Y){let K=Y[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&z(b),Object.keys(Y).length===0&&p.delete(P)}n.remove(b)}function z(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let P=b.source,Y=p.get(P);delete Y[x.__cacheKey],a.memory.textures--}function J(b){let x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();let P=b.depthTexture;if(P&&P.renderTarget===b&&I(P),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let oe=0;oe<x.__webglFramebuffer[K].length;oe++)i.deleteFramebuffer(x.__webglFramebuffer[K][oe]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let Y=b.textures;for(let K=0,oe=Y.length;K<oe;K++){let he=n.get(Y[K]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(Y[K])}n.remove(b)}let G=0;function se(){G=0}function pe(){return G}function ve(b){G=b}function ne(){let b=G;return b>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,b}function D(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function ee(b,x){let P=n.get(b);if(b.isVideoTexture&&xt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&P.__version!==b.version){let Y=b.image;if(Y===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{at(P,b,x);return}}else b.isExternalTexture&&(P.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+x)}function re(b,x){let P=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&P.__version!==b.version){at(P,b,x);return}else b.isExternalTexture&&(P.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+x)}function ue(b,x){let P=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&P.__version!==b.version){at(P,b,x);return}t.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+x)}function B(b,x){let P=n.get(b);if(b.version>0&&P.__version!==b.version){zt(P,b,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+x)}let Se={[kr]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Vr]:i.MIRRORED_REPEAT},Le={[yt]:i.NEAREST,[fa]:i.NEAREST_MIPMAP_NEAREST,[pl]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[dh]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},be={[gh]:i.NEVER,[wl]:i.ALWAYS,[vh]:i.LESS,[bl]:i.LEQUAL,[xh]:i.EQUAL,[Tl]:i.GEQUAL,[yh]:i.GREATER,[_h]:i.NOTEQUAL};function me(b,x){let P=x.magFilter,Y=x.minFilter;if(x.type===rn&&x.format!==En&&x.format!==In&&e.has("OES_texture_float_linear")===!1&&((P!==yt||Y!==yt&&Y!==fa)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),P=yt,Y=Y!==yt&&Y!==Gt&&x.mipmaps.length>0?fa:yt),i.texParameteri(b,i.TEXTURE_WRAP_S,Se[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Se[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Se[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Le[P]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Le[Y]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,be[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===yt||x.minFilter!==pl&&x.minFilter!==Si||x.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ke(b,x){let P=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",N),L(x));let Y=x.source,K=p.get(Y);K===void 0&&(K={},p.set(Y,K));let oe=D(x);if(oe!==b.__cacheKey){K[oe]===void 0&&(K[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,P=!0),K[oe].usedTimes++;let he=K[b.__cacheKey];he!==void 0&&(K[b.__cacheKey].usedTimes--,he.usedTimes===0&&z(x)),b.__cacheKey=oe,b.__webglTexture=K[oe].texture}return P}function He(b,x,P){return Math.floor(Math.floor(b/P)/x)}function ht(b,x,P,Y){let oe=b.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,P,Y,x.data);else{oe.sort((Ae,C)=>Ae.start-C.start);let he=0;for(let Ae=1;Ae<oe.length;Ae++){let C=oe[he],te=oe[Ae],le=C.start+C.count,de=He(te.start,x.width,4),xe=He(C.start,x.width,4);te.start<=le+1&&de===xe&&He(te.start+te.count-1,x.width,4)===de?C.count=Math.max(C.count,te.start+te.count-C.start):(++he,oe[he]=te)}oe.length=he+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Ae=0,C=oe.length;Ae<C;Ae++){let te=oe[Ae],le=Math.floor(te.start/4),de=Math.ceil(te.count/4),xe=le%x.width,ye=Math.floor(le/x.width),Oe=de,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(i.TEXTURE_2D,0,xe,ye,Oe,ce,P,Y,x.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function at(b,x,P){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);let K=Ke(b,x),oe=x.source;t.bindTexture(Y,b.__webglTexture,i.TEXTURE0+P);let he=n.get(oe);if(oe.version!==he.__version||K===!0){if(t.activeTexture(i.TEXTURE0+P),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ce=je.getPrimaries(je.workingColorSpace),Ge=x.colorSpace===Wn?null:je.getPrimaries(x.colorSpace),Ie=x.colorSpace===Wn||ce===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let j=_(x.image,!1,s.maxTextureSize);j=F(x,j);let fe=r.convert(x.format,x.colorSpace),Ae=r.convert(x.type),C=T(x.internalFormat,fe,Ae,x.normalized,x.colorSpace,x.isVideoTexture);me(Y,x);let te,le=x.mipmaps,de=x.isVideoTexture!==!0,xe=he.__version===void 0||K===!0,ye=oe.dataReady,Oe=M(x,j);if(x.isDepthTexture)C=m(x.format===In,x.type),xe&&(de?t.texStorage2D(i.TEXTURE_2D,1,C,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,C,j.width,j.height,0,fe,Ae,null));else if(x.isDataTexture)if(le.length>0){de&&xe&&t.texStorage2D(i.TEXTURE_2D,Oe,C,le[0].width,le[0].height);for(let ce=0,Ge=le.length;ce<Ge;ce++)te=le[ce],de?ye&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,te.width,te.height,fe,Ae,te.data):t.texImage2D(i.TEXTURE_2D,ce,C,te.width,te.height,0,fe,Ae,te.data);x.generateMipmaps=!1}else de?(xe&&t.texStorage2D(i.TEXTURE_2D,Oe,C,j.width,j.height),ye&&ht(x,j,fe,Ae)):t.texImage2D(i.TEXTURE_2D,0,C,j.width,j.height,0,fe,Ae,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){de&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,C,le[0].width,le[0].height,j.depth);for(let ce=0,Ge=le.length;ce<Ge;ce++)if(te=le[ce],x.format!==gn)if(fe!==null)if(de){if(ye)if(x.layerUpdates.size>0){let Ie=Nl(te.width,te.height,x.format,x.type);for(let Te of x.layerUpdates){let We=te.data.subarray(Te*Ie/te.data.BYTES_PER_ELEMENT,(Te+1)*Ie/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Te,te.width,te.height,1,fe,We)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,te.width,te.height,j.depth,fe,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,C,te.width,te.height,j.depth,0,te.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,te.width,te.height,j.depth,fe,Ae,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,C,te.width,te.height,j.depth,0,fe,Ae,te.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{de&&xe&&t.texStorage2D(i.TEXTURE_2D,Oe,C,le[0].width,le[0].height);for(let ce=0,Ge=le.length;ce<Ge;ce++)te=le[ce],x.format!==gn?fe!==null?de?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,te.width,te.height,fe,te.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,C,te.width,te.height,0,te.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?ye&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,te.width,te.height,fe,Ae,te.data):t.texImage2D(i.TEXTURE_2D,ce,C,te.width,te.height,0,fe,Ae,te.data)}else if(x.isDataArrayTexture)if(de){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,C,j.width,j.height,j.depth),ye)if(x.layerUpdates.size>0){let ce=Nl(j.width,j.height,x.format,x.type);for(let Ge of x.layerUpdates){let Ie=j.data.subarray(Ge*ce/j.data.BYTES_PER_ELEMENT,(Ge+1)*ce/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,j.width,j.height,1,fe,Ae,Ie)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,fe,Ae,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,j.width,j.height,j.depth,0,fe,Ae,j.data);else if(x.isData3DTexture)de?(xe&&t.texStorage3D(i.TEXTURE_3D,Oe,C,j.width,j.height,j.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,fe,Ae,j.data)):t.texImage3D(i.TEXTURE_3D,0,C,j.width,j.height,j.depth,0,fe,Ae,j.data);else if(x.isFramebufferTexture){if(xe)if(de)t.texStorage2D(i.TEXTURE_2D,Oe,C,j.width,j.height);else{let ce=j.width,Ge=j.height;for(let Ie=0;Ie<Oe;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,C,ce,Ge,0,fe,Ae,null),ce>>=1,Ge>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==ce){ce.appendChild(j),d.add(x),ce.onpaint=We=>{let bt=We.changedElements;for(let on of d)bt.includes(on.image)&&(on.needsUpdate=!0)},ce.requestPaint();return}let Ge;try{Ge=ce.getElementImageDefaultSize(j)}catch(We){if(We.name!=="InvalidStateError")throw We;ce.requestPaint();return}let Ie=Math.ceil(Ge.width),Te=Math.ceil(Ge.height);if(Ie===0||Te===0)return;(xe||b.__width!==Ie||b.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ie,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Ie,b.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ie,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(le.length>0){if(de&&xe){let ce=ie(le[0]);t.texStorage2D(i.TEXTURE_2D,Oe,C,ce.width,ce.height)}for(let ce=0,Ge=le.length;ce<Ge;ce++)te=le[ce],de?ye&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,fe,Ae,te):t.texImage2D(i.TEXTURE_2D,ce,C,fe,Ae,te);x.generateMipmaps=!1}else if(de){if(xe){let ce=ie(j);t.texStorage2D(i.TEXTURE_2D,Oe,C,ce.width,ce.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Ae,j)}else t.texImage2D(i.TEXTURE_2D,0,C,fe,Ae,j);E(x)&&x.mipmapsAutoUpdate===!0&&w(Y),he.__version=oe.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function zt(b,x,P){if(x.image.length!==6)return;let Y=Ke(b,x),K=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+P);let oe=n.get(K);if(K.version!==oe.__version||Y===!0){t.activeTexture(i.TEXTURE0+P);let he=je.getPrimaries(je.workingColorSpace),Z=x.colorSpace===Wn?null:je.getPrimaries(x.colorSpace),j=x.colorSpace===Wn||he===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let fe=x.isCompressedTexture||x.image[0].isCompressedTexture,Ae=x.image[0]&&x.image[0].isDataTexture,C=[];for(let Te=0;Te<6;Te++)!fe&&!Ae?C[Te]=_(x.image[Te],!0,s.maxCubemapSize):C[Te]=Ae?x.image[Te].image:x.image[Te],C[Te]=F(x,C[Te]);let te=C[0],le=r.convert(x.format,x.colorSpace),de=r.convert(x.type),xe=T(x.internalFormat,le,de,x.normalized,x.colorSpace),ye=x.isVideoTexture!==!0,Oe=oe.__version===void 0||Y===!0,ce=K.dataReady,Ge=M(x,te);me(i.TEXTURE_CUBE_MAP,x);let Ie;if(x.isDepthTexture){if(xe=m(x.format===In,x.type),Oe)if(ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,te.width,te.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,te.width,te.height,0,le,de,null)}else if(fe){ye&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,xe,te.width,te.height);for(let Te=0;Te<6;Te++){Ie=C[Te].mipmaps;for(let We=0;We<Ie.length;We++){let bt=Ie[We];x.format!==gn?le!==null?ye?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We,0,0,bt.width,bt.height,le,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We,xe,bt.width,bt.height,0,bt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We,0,0,bt.width,bt.height,le,de,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We,xe,bt.width,bt.height,0,le,de,bt.data)}}}else{if(Ie=x.mipmaps,ye&&Oe){Ie.length>0&&Ge++;let Te=ie(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,xe,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ae){ye?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,C[Te].width,C[Te].height,le,de,C[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,C[Te].width,C[Te].height,0,le,de,C[Te].data);for(let We=0;We<Ie.length;We++){let on=Ie[We].image[Te].image;ye?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We+1,0,0,on.width,on.height,le,de,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We+1,xe,on.width,on.height,0,le,de,on.data)}}else{ye?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,le,de,C[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,le,de,C[Te]);for(let We=0;We<Ie.length;We++){let bt=Ie[We];ye?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We+1,0,0,le,de,bt.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We+1,xe,le,de,bt.image[Te])}}}E(x)&&x.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),oe.__version=K.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function ot(b,x,P,Y,K,oe){let he=r.convert(P.format,P.colorSpace),Z=r.convert(P.type),j=T(P.internalFormat,he,Z,P.normalized,P.colorSpace),fe=n.get(x),Ae=n.get(P);if(Ae.__renderTarget=x,!fe.__hasExternalTextures){let C=Math.max(1,x.width>>oe),te=Math.max(1,x.height>>oe);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,oe,j,C,te,x.depth,0,he,Z,null):t.texImage2D(K,oe,j,C,te,0,he,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,K,Ae.__webglTexture,0,Qe(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,K,Ae.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(b,x,P){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let Y=x.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,oe=m(x.stencilBuffer,K),he=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(x),oe,x.width,x.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(x),oe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,oe,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,b)}else{let Y=x.textures;for(let K=0;K<Y.length;K++){let oe=Y[K],he=r.convert(oe.format,oe.colorSpace),Z=r.convert(oe.type),j=T(oe.internalFormat,he,Z,oe.normalized,oe.colorSpace);ge(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe(x),j,x.width,x.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe(x),j,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,j,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(b,x,P){let Y=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(x.depthTexture);K.__renderTarget=x;let oe=Y?x.depthTexture.image[0]:x.depthTexture.image;(!K.__webglTexture||oe.width!==x.width||oe.height!==x.height)&&(oe.width=x.width,oe.height=x.height,x.depthTexture.needsUpdate=!0),Y?B(x.depthTexture,0):ee(x.depthTexture,0);let he=K.__webglTexture,Z=Qe(x),j=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,fe=x.depthTexture.format===In?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===En)ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,j,he,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,fe,j,he,0);else if(x.depthTexture.format===In)ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,j,he,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,fe,j,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(b){let x=n.get(b),P=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let Y=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=Y}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(P)for(let Y=0;Y<6;Y++)ut(x.__webglFramebuffer[Y],b,Y);else b.texture.mipmaps.length>0?ut(x.__webglFramebuffer[0],b,0):ut(x.__webglFramebuffer,b,0);else if(P){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),wt(x.__webglDepthbuffer[Y],b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,oe)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),wt(x.__webglDepthbuffer,b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(b,x,P){let Y=n.get(b);x!==void 0&&ot(Y.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&vt(b)}function kt(b){let x=b.texture,P=n.get(b),Y=n.get(x);b.addEventListener("dispose",k),L(b);let K=b.textures,oe=b.isWebGLCubeRenderTarget===!0,he=K.length>1;if(he||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,a.memory.textures++),oe){P.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){P.__webglFramebuffer[Z]=[];for(let j=0;j<x.mipmaps.length;j++)P.__webglFramebuffer[Z][j]=i.createFramebuffer()}else P.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(x.mipmaps.length>0){P.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)P.__webglFramebuffer[Z]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(he)for(let Z=0,j=K.length;Z<j;Z++){let fe=n.get(K[Z]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&ge(b)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let Z=0;Z<K.length;Z++){let j=K[Z];P.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[Z]);let fe=r.convert(j.format,j.colorSpace),Ae=r.convert(j.type),C=T(j.internalFormat,fe,Ae,j.normalized,j.colorSpace,b.isXRRenderTarget===!0),te=Qe(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,C,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,P.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(P.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),me(i.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)ot(P.__webglFramebuffer[Z][j],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else ot(P.__webglFramebuffer[Z],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(x)?w(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Z=0,j=K.length;Z<j;Z++){let fe=K[Z],Ae=n.get(fe),C=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(C=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,Ae.__webglTexture),me(C,fe),ot(P.__webglFramebuffer,b,fe,i.COLOR_ATTACHMENT0+Z,C,0),E(fe)&&w(C)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Z=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,Y.__webglTexture),me(Z,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)ot(P.__webglFramebuffer[j],b,x,i.COLOR_ATTACHMENT0,Z,j);else ot(P.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,Z,0);E(x)?w(Z):x.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&vt(b)}function O(b){let x=b.textures;for(let P=0,Y=x.length;P<Y;P++){let K=x[P];if(E(K)&&K.mipmapsAutoUpdate===!0){let oe=A(b),he=n.get(K).__webglTexture;t.bindTexture(oe,he),w(oe),t.unbindTexture()}}}let It=[];function lt(b){if(b.samples>0){if(ge(b)===!1){let x=b.textures,P=b.width,Y=b.height,K=i.COLOR_BUFFER_BIT,oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(b),Z=x.length>1;if(Z)for(let fe=0;fe<x.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let fe=0;fe<x.length;fe++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[fe]);let Ae=n.get(x[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,P,Y,0,0,P,Y,K,i.NEAREST),c===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+fe),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&It.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let fe=0;fe<x.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,he.__webglColorRenderbuffer[fe]);let Ae=n.get(x[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Qe(b){return Math.min(s.maxSamples,b.samples)}function ge(b){let x=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function xt(b){let x=a.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function F(b,x){let P=b.colorSpace,Y=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||P!==xs&&P!==Wn&&(je.getTransfer(P)===st?(Y!==gn||K!==en)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",P)),x}function ie(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=ne,this.resetTextureUnits=se,this.getTextureUnits=pe,this.setTextureUnits=ve,this.setTexture2D=ee,this.setTexture2DArray=re,this.setTexture3D=ue,this.setTextureCube=B,this.rebindTextures=Bt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=ge,this.dispose=W}function $g(i,e){function t(n,s=Wn){let r,a=je.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ml)return i.BYTE;if(n===gl)return i.SHORT;if(n===is)return i.UNSIGNED_SHORT;if(n===pa)return i.INT;if(n===pn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===yl)return i.ALPHA;if(n===_l)return i.RGB;if(n===gn)return i.RGBA;if(n===En)return i.DEPTH_COMPONENT;if(n===In)return i.DEPTH_STENCIL;if(n===Ml)return i.RED;if(n===va)return i.RED_INTEGER;if(n===oi)return i.RG;if(n===xa)return i.RG_INTEGER;if(n===ya)return i.RGBA_INTEGER;if(n===ks||n===Vs||n===Hs||n===Gs)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_a||n===Ma||n===Sa||n===ba)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ta||n===wa||n===Ea||n===Aa||n===Ra||n===Ws||n===Ca)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ta||n===wa)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ea)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Aa)return r.COMPRESSED_R11_EAC;if(n===Ra)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ws)return r.COMPRESSED_RG11_EAC;if(n===Ca)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pa||n===Ia||n===La||n===Na||n===Ua||n===Da||n===Oa||n===Fa||n===za||n===Ba||n===ka||n===Va||n===Ha||n===Ga)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ia)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Na)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ua)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Da)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===za)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ba)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ka)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ha)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ga)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wa||n===Xa||n===qa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wa)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Za||n===Ya||n===Xs||n===Ka)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Za)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var e0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t0=`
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

}`,Gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ot({vertexShader:e0,fragmentShader:t0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Zt(new Ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wl=class extends An{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,v=null,S=typeof XRWebGLBinding<"u",g=new Gl,f={},_=t.getContextAttributes(),E=null,w=null,A=[],T=[],m=new Xe,M=null,L=null,R=new Ht;R.viewport=new gt;let N=new Ht;N.viewport=new gt;let k=[R,N],I=new da,V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let ee=A[D];return ee===void 0&&(ee=new ji,A[D]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(D){let ee=A[D];return ee===void 0&&(ee=new ji,A[D]=ee),ee.getGripSpace()},this.getHand=function(D){let ee=A[D];return ee===void 0&&(ee=new ji,A[D]=ee),ee.getHandSpace()};function $(D){let ee=T.indexOf(D.inputSource);if(ee===-1)return;let re=A[ee];re!==void 0&&(re.update(D.inputSource,D.frame,l||a),re.dispatchEvent({type:D.type,data:D.inputSource}))}function z(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let D=0;D<A.length;D++){let ee=T[D];ee!==null&&(T[D]=null,A[D].disconnect(ee))}V=null,W=null,g.reset();for(let D in f)delete f[D];if(e.setRenderTarget(E),p=null,u=null,d=null,s=null,w=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(m.width,m.height,!1),L!==null){let D=L.camera;D.fov=L.fov,D.zoom=L.zoom,D.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ue=null,B=null;_.depth&&(B=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=_.stencil?In:En,ue=_.stencil?bi:pn);let Se={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Se),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Qt(u.textureWidth,u.textureHeight,{format:gn,type:en,depthTexture:new Hn(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let re={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Qt(p.framebufferWidth,p.framebufferHeight,{format:gn,type:en,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(D){for(let ee=0;ee<D.removed.length;ee++){let re=D.removed[ee],ue=T.indexOf(re);ue>=0&&(T[ue]=null,A[ue].disconnect(re))}for(let ee=0;ee<D.added.length;ee++){let re=D.added[ee],ue=T.indexOf(re);if(ue===-1){for(let Se=0;Se<A.length;Se++)if(Se>=T.length){T.push(re),ue=Se;break}else if(T[Se]===null){T[Se]=re,ue=Se;break}if(ue===-1)break}let B=A[ue];B&&B.connect(re)}}function G(D,ee){ee===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(ee.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let ee=D.near,re=D.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(re=g.depthFar)),I.near=N.near=R.near=ee,I.far=N.far=R.far=re,(V!==I.near||W!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),V=I.near,W=I.far),I.layers.mask=D.layers.mask|6,R.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let ue=D.parent,B=I.cameras;G(I,ue);for(let Se=0;Se<B.length;Se++)G(B[Se],ue);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&D.isPerspectiveCamera&&(L={camera:D,fov:D.fov,zoom:D.zoom}),se(D,I,ue)};function se(D,ee,re){re===null?D.matrix.copy(ee.matrixWorld):(D.matrix.copy(re.matrixWorld),D.matrix.invert(),D.matrix.multiply(ee.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(ee.projectionMatrix),D.projectionMatrixInverse.copy(ee.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Gr*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(D){c=D,u!==null&&(u.fixedFoveation=D),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=D)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(D){return f[D]};let pe=null;function ve(D,ee){if(h=ee.getViewerPose(l||a),v=ee,h!==null){let re=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let ue=!1;re.length!==I.cameras.length&&(I.cameras.length=0,ue=!0);for(let be=0;be<re.length;be++){let me=re[be],Ke=null;if(p!==null)Ke=p.getViewport(me);else{let ht=d.getViewSubImage(u,me);Ke=ht.viewport,be===0&&(e.setRenderTargetTextures(w,ht.colorTexture,ht.depthStencilTexture),e.setRenderTarget(w))}let He=k[be];He===void 0&&(He=new Ht,He.layers.enable(be),He.viewport=new gt,k[be]=He),He.matrix.fromArray(me.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(me.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),be===0&&(I.matrix.copy(He.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ue===!0&&I.cameras.push(He)}let B=s.enabledFeatures;if(B&&B.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let be=d.getDepthInformation(re[0]);be&&be.isValid&&be.texture&&g.init(be,s.renderState)}if(B&&B.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let be=0;be<re.length;be++){let me=re[be].camera;if(me){let Ke=f[me];Ke||(Ke=new Cs,f[me]=Ke);let He=d.getCameraImage(me);Ke.sourceTexture=He}}}}for(let re=0;re<A.length;re++){let ue=T[re],B=A[re];ue!==null&&B!==void 0&&B.update(ue,ee,l||a)}pe&&pe(D,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),v=null}let ne=new jh;ne.setAnimationLoop(ve),this.setAnimationLoop=function(D){pe=D},this.dispose=function(){}}},n0=new mt,ou=new Be;ou.set(-1,0,0,0,1,0,0,0,1);function i0(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Pl(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,_,E,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,w)):f.isMeshMatcapMaterial?(r(g,f),v(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),S(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?c(g,f,_,E):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Xt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Xt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let _=e.get(f),E=_.envMap,w=_.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(n0.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ou),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,_,E){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*_,g.scale.value=E*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,_){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Xt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function S(g,f){let _=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s0(i,e,t,n){let s={},r={};function a(_,E){let w=E.program;n.uniformBlockBinding(_,w,s[_.id])}function o(_,E){let w=s[_.id];w===void 0&&(v(_),w=c(_),s[_.id]=w,_.addEventListener("dispose",g));let A=E.program;n.updateUBOMapping(_,A);let T=e.render.frame;r[_.id]!==T&&(l(_),r[_.id]=T)}function c(_){let E=i.createBuffer(),w=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(_){let E=s[_.id],w=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,m=w.length;T<m;T++){let M=w[T];if(Array.isArray(M))for(let L=0,R=M.length;L<R;L++)h(M[L],T,L,A);else h(M,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,E,w,A){if(u(_,E,w,A)===!0){let T=_.__offset,m=_.value;if(Array.isArray(m)){let M=0;for(let L=0;L<m.length;L++){let R=m[L],N=S(R,!0);d(R,_.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function d(_,E,w){typeof _=="number"||typeof _=="boolean"?E[w]=_:_.isMatrix3?(E[w]=_.elements[0],E[w+1]=_.elements[1],E[w+2]=_.elements[2],E[w+3]=0,E[w+4]=_.elements[3],E[w+5]=_.elements[4],E[w+6]=_.elements[5],E[w+7]=0,E[w+8]=_.elements[6],E[w+9]=_.elements[7],E[w+10]=_.elements[8],E[w+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-w),w):_.toArray(E,w)}function u(_,E,w,A){let T=_.value,m=E+"_"+w;if(Array.isArray(T)){A[m]===void 0&&(A[m]=[]);let M=A[m],L=!1;for(let R=0;R<T.length;R++)p(T[R],M,R)===!0&&(L=!0);return L}return p(T,A,m)}function p(_,E,w){if(E[w]===void 0)return typeof _=="number"||typeof _=="boolean"?E[w]=_:ArrayBuffer.isView(_)?E[w]=_.slice():E[w]=_.clone(),!0;{let A=E[w];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return E[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function v(_){let E=_.uniforms,w=0,A=16;for(let m=0,M=E.length;m<M;m++){let L=Array.isArray(E[m])?E[m]:[E[m]];for(let R=0,N=L.length;R<N;R++){let k=L[R],I=Array.isArray(k.value)?k.value:[k.value],V=Array.isArray(E[m])||Array.isArray(k.value),W=w;for(let z=0,J=I.length;z<J;z++){let G=I[z],se=S(G,V),pe=w%A,ve=pe%se.boundary,ne=pe+ve;w+=ve,ne!==0&&A-ne<se.storage&&(w+=A-ne),z===0&&(W=w),w+=se.storage}let $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((w-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let T=w%A;return T>0&&(w+=A-T),_.__size=w,_.__cache={},this}function S(_,E){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(_){let E=_.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:f}}var r0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ln=null;function a0(){return Ln===null&&(Ln=new Yr(r0,16,16,oi,mn),Ln.name="DFG_LUT",Ln.minFilter=Gt,Ln.magFilter=Gt,Ln.wrapS=Tn,Ln.wrapT=Tn,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}var no=class{constructor(e={}){let{canvas:t=Sh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=en}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let S=p,g=new Set([ya,xa,va]),f=new Set([en,pn,is,bi,ma,ga]),_=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,T=null,m=[],M=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,k=null,I=null,V=null,W=null;this._outputColorSpace=Jt;let $=0,z=0,J=null,G=-1,se=null,pe=new gt,ve=new gt,ne=null,D=new $e(0),ee=0,re=t.width,ue=t.height,B=1,Se=null,Le=null,be=new gt(0,0,re,ue),me=new gt(0,0,re,ue),Ke=!1,He=new yi,ht=new Kr,at=!1,zt=!1,ot=new mt,wt=new q,ut=new gt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function kt(){return J===null?B:1}let O=n;function It(y,U){return t.getContext(y,U)}let lt,Qe,ge,xt,F,ie,b,x,P,Y,K,oe,he,Z,j,fe,Ae,C,te,le,de,xe,ye;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Te,!1),O===null){let U="webgl2";if(O=It(U,y),O===null)throw It(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(y){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),De("WebGLRenderer: "+y.message),y}function Oe(){lt=new vm(O),lt.init(),de=new $g(O,lt),Qe=new am(O,lt,e,de),ge=new jg(O,lt),Qe.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),I=O.createFramebuffer(),V=O.createFramebuffer(),W=O.createFramebuffer(),xt=new _m(O),F=new Fg,ie=new Qg(O,lt,ge,F,Qe,de,xt),b=new gm(R),x=new xd(O),xe=new sm(O,x),P=new xm(O,x,xt,xe),Y=new Sm(O,P,x,xe,xt),C=new Mm(O,Qe,ie),j=new om(F),K=new Og(R,b,lt,Qe,xe,j),oe=new i0(R,F),he=new Bg,Z=new Xg(lt),Ae=new im(R,b,ge,Y,v,c),fe=new Jg(R,Y,Qe),ye=new s0(O,xt,Qe,ge),te=new rm(O,lt,xt),le=new ym(O,lt,xt),xt.programs=K.programs,R.capabilities=Qe,R.extensions=lt,R.properties=F,R.renderLists=he,R.shadowMap=fe,R.state=ge,R.info=xt}S!==en&&(L=new Tm(S,t.width,t.height,o,s,r));let ce=new Wl(R,O);this.xr=ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let y=lt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=lt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(y){y===void 0||y===B||(B=y,this.setSize(re,ue,!1))},this.getSize=function(y){return y.set(re,ue)},this.setSize=function(y,U,Q=!0){if(ce.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}re=y,ue=U,t.width=Math.floor(y*B),t.height=Math.floor(U*B),Q===!0&&(t.style.width=y+"px",t.style.height=U+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,y,U)},this.getDrawingBufferSize=function(y){return y.set(re*B,ue*B).floor()},this.setDrawingBufferSize=function(y,U,Q){re=y,ue=U,B=Q,t.width=Math.floor(y*Q),t.height=Math.floor(U*Q),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,y,U)},this.setEffects=function(y){if(S===en){De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let U=0;U<y.length;U++)if(y[U].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(pe)},this.getViewport=function(y){return y.copy(be)},this.setViewport=function(y,U,Q,H){y.isVector4?be.set(y.x,y.y,y.z,y.w):be.set(y,U,Q,H),ge.viewport(pe.copy(be).multiplyScalar(kt()).round())},this.getScissor=function(y){return y.copy(me)},this.setScissor=function(y,U,Q,H){y.isVector4?me.set(y.x,y.y,y.z,y.w):me.set(y,U,Q,H),ge.scissor(ve.copy(me).multiplyScalar(kt()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(y){ge.setScissorTest(Ke=y)},this.setOpaqueSort=function(y){Se=y},this.setTransparentSort=function(y){Le=y},this.getClearColor=function(y){return y.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(y=!0,U=!0,Q=!0){let H=0;if(y){let X=!1;if(J!==null){let _e=J.texture.format;X=g.has(_e)}if(X){let _e=J.texture.type,Re=f.has(_e),Me=Ae.getClearColor(),Ee=Ae.getClearAlpha(),Ne=Me.r,ze=Me.g,Je=Me.b;Re?(_[0]=Ne,_[1]=ze,_[2]=Je,_[3]=Ee,O.clearBufferuiv(O.COLOR,0,_)):(E[0]=Ne,E[1]=ze,E[2]=Je,E[3]=Ee,O.clearBufferiv(O.COLOR,0,E))}else H|=O.COLOR_BUFFER_BIT}U&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),k=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),L!==null&&L.dispose(),Ae.dispose(),he.dispose(),Z.dispose(),ie.dispose(),F.dispose(),b.dispose(),Y.dispose(),P.dispose(),xe.dispose(),ye.dispose(),K.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",ic),ce.removeEventListener("sessionend",sc),ci.stop()};function Ge(y){y.preventDefault(),Al("WebGLRenderer: Context Lost."),N=!0}function Ie(){Al("WebGLRenderer: Context Restored."),N=!1;let y=xt.autoReset,U=fe.enabled,Q=fe.autoUpdate,H=fe.needsUpdate,X=fe.type;Oe(),xt.autoReset=y,fe.enabled=U,fe.autoUpdate=Q,fe.needsUpdate=H,fe.type=X}function Te(y){De("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function We(y){let U=y.target;U.removeEventListener("dispose",We),bt(U)}function bt(y){on(y),F.remove(y)}function on(y){let U=F.get(y).programs;U!==void 0&&(U.forEach(function(Q){K.releaseProgram(Q)}),(y.isShaderMaterial||y.isNodeMaterial)&&K.releaseShaderCache(y))}this.renderBufferDirect=function(y,U,Q,H,X,_e){U===null&&(U=vt);let Re=X.isMesh&&X.matrixWorld.determinantAffine()<0,Me=Cu(y,U,Q,H,X);ge.setMaterial(H,Re);let Ee=Q.index,Ne=1;if(H.wireframe===!0){if(Ee=P.getWireframeAttribute(Q),Ee===void 0)return;Ne=2}let ze=Q.drawRange,Je=Q.attributes.position,Pe=ze.start*Ne,Ze=(ze.start+ze.count)*Ne;_e!==null&&(Pe=Math.max(Pe,_e.start*Ne),Ze=Math.min(Ze,(_e.start+_e.count)*Ne)),Ee!==null?(Pe=Math.max(Pe,0),Ze=Math.min(Ze,Ee.count)):Je!=null&&(Pe=Math.max(Pe,0),Ze=Math.min(Ze,Je.count));let _t=Ze-Pe;if(_t<0||_t===1/0)return;xe.setup(X,H,Me,Q,Ee);let dt,ct=te;if(Ee!==null&&(dt=x.get(Ee),ct=le,ct.setIndex(dt)),X.isMesh)H.wireframe===!0?(ge.setLineWidth(H.wireframeLinewidth*kt()),ct.setMode(O.LINES)):ct.setMode(O.TRIANGLES);else if(X.isLine){let Lt=H.linewidth;Lt===void 0&&(Lt=1),ge.setLineWidth(Lt*kt()),X.isLineSegments?ct.setMode(O.LINES):X.isLineLoop?ct.setMode(O.LINE_LOOP):ct.setMode(O.LINE_STRIP)}else X.isPoints?ct.setMode(O.POINTS):X.isSprite&&ct.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))ct.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Lt=X._multiDrawStarts,Ce=X._multiDrawCounts,Vt=X._multiDrawCount,nt=Ee?x.get(Ee).bytesPerElement:1,hi=F.get(H).currentProgram.getUniforms();for(let Nt=0;Nt<Vt;Nt++)hi.setValue(O,"_gl_DrawID",Nt),ct.render(Lt[Nt]/nt,Ce[Nt])}else if(X.isInstancedMesh)ct.renderInstances(Pe,_t,X.count);else if(Q.isInstancedBufferGeometry){let Lt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ce=Math.min(Q.instanceCount,Lt);ct.renderInstances(Pe,_t,Ce)}else ct.render(Pe,_t)};function nc(y,U,Q,H){k!==null&&y.isNodeMaterial&&k.setObject(H,y),at===!0&&j.setState(y,Q,!1),y.transparent===!0&&y.side===Cn&&y.forceSinglePass===!1?(y.side=Xt,y.needsUpdate=!0,ds(y,U,H),y.side=ri,y.needsUpdate=!0,ds(y,U,H),y.side=Cn):ds(y,U,H)}this.compile=function(y,U,Q=null){Q===null&&(Q=y),k!==null&&k.renderStart(y,U,Q),T=Z.get(Q),T.init(U),M.push(T),Q.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),y!==Q&&y.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),zt=this.localClippingEnabled,at=j.init(this.clippingPlanes,zt),at===!0&&j.setGlobalState(this.clippingPlanes,U),k!==null&&fe.render(T.state.shadowsArray,Q,U);let H=new Set;return y.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _e=X.material;if(_e)if(Array.isArray(_e))for(let Re=0;Re<_e.length;Re++){let Me=_e[Re];nc(Me,Q,U,X),H.add(Me)}else nc(_e,Q,U,X),H.add(_e)}),T=M.pop(),k!==null&&k.renderEnd(),H},this.compileAsync=function(y,U,Q=null){let H=this.compile(y,U,Q);return new Promise(X=>{function _e(){if(H.forEach(function(Re){let Ee=F.get(Re).currentProgram;(Ee===void 0||Ee.isReady())&&H.delete(Re)}),H.size===0){X(y);return}setTimeout(_e,10)}lt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let vo=null;function Au(y){vo&&vo(y)}function ic(){ci.stop()}function sc(){ci.start()}let ci=new jh;ci.setAnimationLoop(Au),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(y){vo=y,ce.setAnimationLoop(y),y===null?ci.stop():ci.start()},ce.addEventListener("sessionstart",ic),ce.addEventListener("sessionend",sc),this.render=function(y,U){if(U!==void 0&&U.isCamera!==!0){De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(y,U);let Q=ce.enabled===!0&&ce.isPresenting===!0,H=L!==null&&(J===null||Q)&&L.begin(R,J);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(U),U=ce.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,U,J),T=Z.get(y,M.length),T.init(U),T.state.textureUnits=ie.getTextureUnits(),M.push(T),ot.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ht.setFromArrayCamera(U):He.setFromProjectionMatrix(ot,sn,U.reversedDepth),zt=this.localClippingEnabled,at=j.init(this.clippingPlanes,zt),A=he.get(y,m.length),A.init(),m.push(A),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Re=R.xr.getDepthSensingMesh();Re!==null&&xo(Re,U,-1/0,R.sortObjects)}xo(y,U,0,R.sortObjects),A.finish(),k!==null&&k.updateLights(T.state.lightsArray),R.sortObjects===!0&&A.sort(Se,Le),Bt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Bt&&Ae.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),at===!0&&j.beginShadows();let X=T.state.shadowsArray;if(fe.render(X,y,U),at===!0&&j.endShadows(),(H&&L.hasRenderPass())===!1){let Re=A.opaque,Me=A.transmissive;if(T.setupLights(),U.isArrayCamera){let Ee=U.cameras;if(Me.length>0)for(let Ne=0,ze=Ee.length;Ne<ze;Ne++){let Je=Ee[Ne];ac(Re,Me,y,Je)}Bt&&Ae.render(y);for(let Ne=0,ze=Ee.length;Ne<ze;Ne++){let Je=Ee[Ne];rc(A,y,Je,Je.viewport)}}else Me.length>0&&ac(Re,Me,y,U),Bt&&Ae.render(y),rc(A,y,U)}J!==null&&z===0&&(ie.updateMultisampleRenderTarget(J),ie.updateRenderTargetMipmap(J)),H&&L.end(R),y.isScene===!0&&y.onAfterRender(R,y,U),xe.resetDefaultState(),G=-1,se=null,M.pop(),M.length>0?(T=M[M.length-1],ie.setTextureUnits(T.state.textureUnits),at===!0&&j.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,k!==null&&k.renderEnd()};function xo(y,U,Q,H){if(y.visible===!1)return;if(y.layers.test(U.layers)){if(y.isGroup)Q=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(U);else if(y.isLight)T.pushLight(y),y.castShadow&&T.pushShadow(y);else if(y.isSprite){let Re=U.isArrayCamera?ht:He;if(!y.frustumCulled||y.intersectsFrustum(Re)){H&&ut.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ot);let Me=Y.update(y),Ee=y.material;Ee.visible&&A.push(y,Me,Ee,Q,ut.z,null,U)}}else if(y.isMesh||y.isLine||y.isPoints){let Re=U.isArrayCamera?ht:He;if(!y.frustumCulled||y.intersectsFrustum(Re)){let Me=Y.update(y),Ee=y.material;if(H&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ut.copy(y.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ut.copy(Me.boundingSphere.center)),ut.applyMatrix4(y.matrixWorld).applyMatrix4(ot)),Array.isArray(Ee)){let Ne=Me.groups;for(let ze=0,Je=Ne.length;ze<Je;ze++){let Pe=Ne[ze],Ze=Ee[Pe.materialIndex];Ze&&Ze.visible&&A.push(y,Me,Ze,Q,ut.z,Pe,U)}}else Ee.visible&&A.push(y,Me,Ee,Q,ut.z,null,U)}}}let _e=y.children;for(let Re=0,Me=_e.length;Re<Me;Re++)xo(_e[Re],U,Q,H)}function rc(y,U,Q,H){let{opaque:X,transmissive:_e,transparent:Re}=y;T.setupLightsView(Q),at===!0&&j.setGlobalState(R.clippingPlanes,Q),H&&ge.viewport(pe.copy(H)),X.length>0&&nr(X,U,Q),_e.length>0&&nr(_e,U,Q),Re.length>0&&nr(Re,U,Q),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ac(y,U,Q,H){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let Pe=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new Qt(1,1,{generateMipmaps:!0,type:Pe?mn:en,minFilter:Si,samples:Math.max(4,Qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let _e=T.state.transmissionRenderTarget[H.id],Re=H.viewport||pe;_e.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);let Me=R.getRenderTarget(),Ee=R.getActiveCubeFace(),Ne=R.getActiveMipmapLevel();R.setRenderTarget(_e),R.getClearColor(D),ee=R.getClearAlpha(),ee<1&&R.setClearColor(16777215,.5),R.clear(),Bt&&Ae.render(Q);let ze=R.toneMapping;R.toneMapping=Pn;let Je=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),at===!0&&j.setGlobalState(R.clippingPlanes,H),nr(y,Q,H),ie.updateMultisampleRenderTarget(_e),ie.updateRenderTargetMipmap(_e),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Ze=0,_t=U.length;Ze<_t;Ze++){let dt=U[Ze],{object:ct,geometry:Lt,material:Ce,group:Vt}=dt;if(Ce.side===Cn&&ct.layers.test(H.layers)){let nt=Ce.side;Ce.side=Xt,Ce.needsUpdate=!0,oc(ct,Q,H,Lt,Ce,Vt),Ce.side=nt,Ce.needsUpdate=!0,Pe=!0}}Pe===!0&&(ie.updateMultisampleRenderTarget(_e),ie.updateRenderTargetMipmap(_e))}R.setRenderTarget(Me,Ee,Ne),R.setClearColor(D,ee),Je!==void 0&&(H.viewport=Je),R.toneMapping=ze}function nr(y,U,Q){let H=U.isScene===!0?U.overrideMaterial:null;for(let X=0,_e=y.length;X<_e;X++){let Re=y[X],{object:Me,geometry:Ee,group:Ne}=Re,ze=Re.material;ze.allowOverride===!0&&H!==null&&(ze=H),Me.layers.test(Q.layers)&&oc(Me,U,Q,Ee,ze,Ne)}}function oc(y,U,Q,H,X,_e){k!==null&&X.isNodeMaterial&&k.setObject(y,X),y.onBeforeRender(R,U,Q,H,X,_e),y.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(R,U,Q,H,y,_e),X.transparent===!0&&X.side===Cn&&X.forceSinglePass===!1?(X.side=Xt,X.needsUpdate=!0,R.renderBufferDirect(Q,U,H,X,y,_e),X.side=ri,X.needsUpdate=!0,R.renderBufferDirect(Q,U,H,X,y,_e),X.side=Cn):R.renderBufferDirect(Q,U,H,X,y,_e),y.onAfterRender(R,U,Q,H,X,_e)}function lc(y){let U=0;for(let Q of y)Q.texture!==null&&U++;return U}function ds(y,U,Q){U.isScene!==!0&&(U=vt);let H=F.get(y),X=T.state.lights,_e=T.state.shadowsArray,Re=X.state.version,Me=K.getParameters(y,X.state,_e,U,Q,T.state.lightProbeGridArray),Ee=K.getProgramCacheKey(Me),Ne=H.programs;H.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let ze=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;H.envMap=b.get(y.envMap||H.environment,ze),H.envMapRotation=H.environment!==null&&y.envMap===null?U.environmentRotation:y.envMapRotation,Ne===void 0&&(y.addEventListener("dispose",We),Ne=new Map,H.programs=Ne,H.programVariants=new Map);let Je=Ne.get(Ee);if(Je!==void 0){if(H.currentProgram===Je&&H.lightsStateVersion===Re)return hc(y,Me),Je}else Me.uniforms=K.getUniforms(y),k!==null&&y.isNodeMaterial&&k.build(y,Q,Me),y.onBeforeCompile(Me,R),Je=K.acquireProgram(Me,Ee),Ne.set(Ee,Je),H.uniforms=Me.uniforms;let Pe=H.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Pe.clippingPlanes=j.uniform),hc(y,Me),H.needsLights=Iu(y),H.lightsStateVersion=Re,H.needsLights&&(Pe.ambientLightColor.value=X.state.ambient,Pe.sunLights.value=X.state.sun,Pe.sunLightShadows.value=X.state.sunShadow,Pe.directionalLights.value=X.state.directional,Pe.directionalLightShadows.value=X.state.directionalShadow,Pe.spotLights.value=X.state.spot,Pe.spotLightShadows.value=X.state.spotShadow,Pe.rectAreaLights.value=X.state.rectArea,Pe.ltc_1.value=X.state.rectAreaLTC1,Pe.ltc_2.value=X.state.rectAreaLTC2,Pe.pointLights.value=X.state.point,Pe.pointLightShadows.value=X.state.pointShadow,Pe.hemisphereLights.value=X.state.hemi,Pe.sunShadowMatrix.value=X.state.sunShadowMatrix,Pe.sunShadowCascade.value=X.state.sunShadowCascade,Pe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Pe.spotLightMatrix.value=X.state.spotLightMatrix,Pe.spotLightMap.value=X.state.spotLightMap,Pe.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=lc(T.state.lightProbeGridArray),H.currentProgram=Je,H.uniformsList=null,Je}function Ru(y,U,Q,H,X){let _e=F.get(y),Re=_e.currentProgram.id+","+H+","+X,Me=_e.programVariants.get(Re);return Me===void 0?(Me=ds(y,U,Q),_e.programVariants.set(Re,Me)):(_e.currentProgram=Me,_e.uniformsList=null,_e.outputColorSpace=H,_e.toneMapping=X),Me}function cc(y){if(y.uniformsList===null){let U=y.currentProgram.getUniforms();y.uniformsList=ss.seqWithValue(U.seq,y.uniforms)}return y.uniformsList}function hc(y,U){let Q=F.get(y);Q.outputColorSpace=U.outputColorSpace,Q.batching=U.batching,Q.batchingColor=U.batchingColor,Q.instancing=U.instancing,Q.instancingColor=U.instancingColor,Q.instancingMorph=U.instancingMorph,Q.skinning=U.skinning,Q.morphTargets=U.morphTargets,Q.morphNormals=U.morphNormals,Q.morphColors=U.morphColors,Q.morphTargetsCount=U.morphTargetsCount,Q.numClippingPlanes=U.numClippingPlanes,Q.numIntersection=U.numClipIntersection,Q.vertexAlphas=U.vertexAlphas,Q.vertexTangents=U.vertexTangents,Q.toneMapping=U.toneMapping}function Cu(y,U,Q,H,X){U.isScene!==!0&&(U=vt),ie.resetTextureUnits();let _e=U.fog,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,Me=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:je.workingColorSpace,Ee=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ne=b.get(H.envMap||Re,Ee),ze=H.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Je=!!Q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pe=!!Q.morphAttributes.position,Ze=!!Q.morphAttributes.normal,_t=!!Q.morphAttributes.color,dt=Pn;H.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(dt=R.toneMapping);let ct=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Lt=ct!==void 0?ct.length:0,Ce=F.get(H),Vt=T.state.lights;if(at===!0&&(zt===!0||y!==se)){let ft=y===se&&H.id===G;j.setState(H,y,ft)}let nt=!1,hi=!1;H.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Vt.state.version||X.isBatchedMesh&&Ce.batching===!1||!X.isBatchedMesh&&Ce.batching===!0||X.isBatchedMesh&&Ce.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ce.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ce.instancing===!1||!X.isInstancedMesh&&Ce.instancing===!0||X.isSkinnedMesh&&Ce.skinning===!1||!X.isSkinnedMesh&&Ce.skinning===!0||X.isInstancedMesh&&Ce.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ce.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ce.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ce.instancingMorph===!1&&X.morphTexture!==null||Ce.envMap!==Ne||H.fog===!0&&Ce.fog!==_e||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==j.numPlanes||Ce.numIntersection!==j.numIntersection)||Ce.vertexAlphas!==ze||Ce.vertexTangents!==Je||Ce.morphTargets!==Pe||Ce.morphNormals!==Ze||Ce.morphColors!==_t||Ce.morphTargetsCount!==Lt||Ce.numLightProbeGrids!==lc(T.state.lightProbeGridArray)?nt=!0:(Ce.outputColorSpace!==Me||Ce.toneMapping!==dt)&&(hi=!0):(nt=!0,Ce.__version=H.version);let Nt=Ce.currentProgram;(nt===!0||hi===!0)&&(Nt=hi===!0?Ru(H,U,X,Me,dt):ds(H,U,X),k&&H.isNodeMaterial&&k.onUpdateProgram(H,Nt,Ce));let ir=!1,qn=!1,ui=!1,tt=Nt.getUniforms(),Pt=Ce.uniforms;if(ge.useProgram(Nt.program)&&(ir=!0,qn=!0,ui=!0),H.id!==G&&(G=H.id,qn=!0),ir||se!==y){ge.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),tt.setValue(O,"projectionMatrix",y.projectionMatrix),tt.setValue(O,"viewMatrix",y.matrixWorldInverse);let Et=tt.map.cameraPosition;Et!==void 0&&Et.setValue(O,wt.setFromMatrixPosition(y.matrixWorld)),Qe.logarithmicDepthBuffer&&tt.setValue(O,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&tt.setValue(O,"isOrthographic",y.isOrthographicCamera===!0),se!==y&&(se=y,qn=!0,ui=!0)}if(Ce.needsLights&&(Vt.state.sunShadowMap.length>0&&tt.setValue(O,"sunShadowMap",Vt.state.sunShadowMap,ie),Vt.state.directionalShadowMap.length>0&&tt.setValue(O,"directionalShadowMap",Vt.state.directionalShadowMap,ie),Vt.state.spotShadowMap.length>0&&tt.setValue(O,"spotShadowMap",Vt.state.spotShadowMap,ie),Vt.state.pointShadowMap.length>0&&tt.setValue(O,"pointShadowMap",Vt.state.pointShadowMap,ie)),X.isSkinnedMesh){tt.setOptional(O,X,"bindMatrix"),tt.setOptional(O,X,"bindMatrixInverse");let ft=X.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),tt.setValue(O,"boneTexture",ft.boneTexture,ie))}X.isBatchedMesh&&(tt.setOptional(O,X,"batchingTexture"),tt.setValue(O,"batchingTexture",X._matricesTexture,ie),tt.setOptional(O,X,"batchingIdTexture"),tt.setValue(O,"batchingIdTexture",X._indirectTexture,ie),tt.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&tt.setValue(O,"batchingColorTexture",X._colorsTexture,ie));let ln=Q.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&C.update(X,Q,Nt),(qn||Ce.receiveShadow!==X.receiveShadow)&&(Ce.receiveShadow=X.receiveShadow,tt.setValue(O,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(Pt.envMapIntensity.value=U.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=a0()),qn){if(tt.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&Pu(Pt,ui),_e&&H.fog===!0&&oe.refreshFogUniforms(Pt,_e),oe.refreshMaterialUniforms(Pt,H,B,ue,T.state.transmissionRenderTarget[y.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let ft=w,Et=0;for(let Mn of T.state.lightProbeGridArray)Mn.texture!==null&&(ft.textures[Et]=Mn.texture,ft.min[Et]=Mn.boundingBox.min,ft.max[Et]=Mn.boundingBox.max,ft.resolution[Et]=Mn.resolution,ft.intensity[Et]=Mn.intensity,Et++);for(let Mn in ft)ft[Mn].length=Et;Pt.probesSH.value=ft.textures,Pt.probesMin.value=ft.min,Pt.probesMax.value=ft.max,Pt.probesResolution.value=ft.resolution,Pt.probesIntensity.value=ft.intensity}ss.upload(O,cc(Ce),Pt,ie)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ss.upload(O,cc(Ce),Pt,ie),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&tt.setValue(O,"center",X.center),tt.setValue(O,"modelViewMatrix",X.modelViewMatrix),tt.setValue(O,"normalMatrix",X.normalMatrix),tt.setValue(O,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let ft=H.uniformsGroups;for(let Et=0,Mn=ft.length;Et<Mn;Et++){let dc=ft[Et];ye.update(dc,Nt),ye.bind(dc,Nt)}}return Nt}function Pu(y,U){y.ambientLightColor.needsUpdate=U,y.sunLights.needsUpdate=U,y.sunLightShadows.needsUpdate=U,y.directionalLights.needsUpdate=U,y.directionalLightShadows.needsUpdate=U,y.pointLights.needsUpdate=U,y.pointLightShadows.needsUpdate=U,y.spotLights.needsUpdate=U,y.spotLightShadows.needsUpdate=U,y.rectAreaLights.needsUpdate=U,y.hemisphereLights.needsUpdate=U}function Iu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(y,U,Q){let H=F.get(y);H.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),F.get(y.texture).__webglTexture=U,F.get(y.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,U){let Q=F.get(y);Q.__webglFramebuffer=U,Q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(y,U=0,Q=0){J=y,$=U,z=Q;let H=null,X=!1,_e=!1;if(y){let Me=F.get(y);if(Me.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(O.FRAMEBUFFER,Me.__webglFramebuffer),pe.copy(y.viewport),ve.copy(y.scissor),ne=y.scissorTest,ge.viewport(pe),ge.scissor(ve),ge.setScissorTest(ne),G=-1;return}else if(Me.__webglFramebuffer===void 0)ie.setupRenderTarget(y);else if(Me.__hasExternalTextures)ie.rebindTextures(y,F.get(y.texture).__webglTexture,F.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let ze=y.depthTexture;if(Me.__boundDepthTexture!==ze){if(ze!==null&&F.has(ze)&&(y.width!==ze.image.width||y.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(y)}}let Ee=y.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(_e=!0);let Ne=F.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?H=Ne[U][Q]:H=Ne[U],X=!0):y.samples>0&&ie.useMultisampledRTT(y)===!1?H=F.get(y).__webglMultisampledFramebuffer:Array.isArray(Ne)?H=Ne[Q]:H=Ne,pe.copy(y.viewport),ve.copy(y.scissor),ne=y.scissorTest}else pe.copy(be).multiplyScalar(B).round(),ve.copy(me).multiplyScalar(B).round(),ne=Ke;if(Q!==0&&(H=I),ge.bindFramebuffer(O.FRAMEBUFFER,H)&&ge.drawBuffers(y,H),ge.viewport(pe),ge.scissor(ve),ge.setScissorTest(ne),X){let Me=F.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,Q)}else if(_e){let Me=U;for(let Ee=0;Ee<y.textures.length;Ee++){let Ne=F.get(y.textures[Ee]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ee,Ne.__webglTexture,Q,Me)}}else if(y!==null&&Q!==0){let Me=F.get(y.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Me.__webglTexture,Q)}G=-1};function uc(y){let U=F.get(y);return(U.__readFormat!==y.format||U.__readType!==y.type)&&(U.__readFormat=y.format,U.__readType=y.type,U.__formatReadable=Qe.textureFormatReadable(y.format),U.__typeReadable=Qe.textureTypeReadable(y.type)),U}this.readRenderTargetPixels=function(y,U,Q,H,X,_e,Re,Me=0){if(!(y&&y.isWebGLRenderTarget)){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=F.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Ne=ge.getBoundFramebuffer(O.READ_FRAMEBUFFER);ge.bindFramebuffer(O.READ_FRAMEBUFFER,Ee);try{let ze=y.textures[Me],Je=ze.format,Pe=ze.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Me);let Ze=uc(ze);if(Ze.__formatReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=y.width-H&&Q>=0&&Q<=y.height-X&&O.readPixels(U,Q,H,X,de.convert(Je),de.convert(Pe),_e)}finally{ge.bindFramebuffer(O.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(y,U,Q,H,X,_e,Re,Me=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=F.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(U>=0&&U<=y.width-H&&Q>=0&&Q<=y.height-X){let Ne=ge.getBoundFramebuffer(O.READ_FRAMEBUFFER);ge.bindFramebuffer(O.READ_FRAMEBUFFER,Ee);let ze=y.textures[Me],Je=ze.format,Pe=ze.type;y.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Me);let Ze=uc(ze);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,_t),O.bufferData(O.PIXEL_PACK_BUFFER,_e.byteLength,O.STREAM_READ),O.readPixels(U,Q,H,X,de.convert(Je),de.convert(Pe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(O.READ_FRAMEBUFFER,Ne);let dt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Th(O,dt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,_t),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_e),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(_t),O.deleteSync(dt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,U=null,Q=0){let H=Math.pow(2,-Q),X=Math.floor(y.image.width*H),_e=Math.floor(y.image.height*H),Re=U!==null?U.x:0,Me=U!==null?U.y:0;ie.setTexture2D(y,0),ge.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Re,Me,X,_e),ge.unbindTexture()},this.copyTextureToTexture=function(y,U,Q=null,H=null,X=0,_e=0){let Re,Me,Ee,Ne,ze,Je,Pe,Ze,_t,dt=y.isCompressedTexture?y.mipmaps[_e]:y.image;if(Q!==null)Re=Q.max.x-Q.min.x,Me=Q.max.y-Q.min.y,Ee=Q.isBox3?Q.max.z-Q.min.z:1,Ne=Q.min.x,ze=Q.min.y,Je=Q.isBox3?Q.min.z:0;else{let tt=Math.pow(2,-X);Re=Math.floor(y.width*tt),Me=Math.floor(y.height*tt),y.isDataArrayTexture?Ee=dt.depth:y.isData3DTexture?Ee=Math.floor(dt.depth*tt):Ee=1,Ne=0,ze=0,Je=0}H!==null?(Pe=H.x,Ze=H.y,_t=H.z):(Pe=0,Ze=0,_t=0);let ct=de.convert(U.format),Lt=de.convert(U.type),Ce;U.isData3DTexture?(ie.setTexture3D(U,0),Ce=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ie.setTexture2DArray(U,0),Ce=O.TEXTURE_2D_ARRAY):(ie.setTexture2D(U,0),Ce=O.TEXTURE_2D),ge.activeTexture(O.TEXTURE0),ge.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ge.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ge.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Vt=ge.getParameter(O.UNPACK_ROW_LENGTH),nt=ge.getParameter(O.UNPACK_IMAGE_HEIGHT),hi=ge.getParameter(O.UNPACK_SKIP_PIXELS),Nt=ge.getParameter(O.UNPACK_SKIP_ROWS),ir=ge.getParameter(O.UNPACK_SKIP_IMAGES);ge.pixelStorei(O.UNPACK_ROW_LENGTH,dt.width),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,dt.height),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,Ne),ge.pixelStorei(O.UNPACK_SKIP_ROWS,ze),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,Je);let qn=y.isDataArrayTexture||y.isData3DTexture,ui=U.isDataArrayTexture||U.isData3DTexture;if(y.isDepthTexture){let tt=F.get(y),Pt=F.get(U),ln=F.get(tt.__renderTarget),ft=F.get(Pt.__renderTarget);ge.bindFramebuffer(O.READ_FRAMEBUFFER,ln.__webglFramebuffer),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Et=0;Et<Ee;Et++)qn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,F.get(y).__webglTexture,X,Je+Et),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,F.get(U).__webglTexture,_e,_t+Et)),O.blitFramebuffer(Ne,ze,Ne+Re,ze+Me,Pe,Ze,Pe+Re,Ze+Me,O.DEPTH_BUFFER_BIT,O.NEAREST);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||y.isRenderTargetTexture||F.has(y)){let tt=F.get(y),Pt=F.get(U);ge.bindFramebuffer(O.READ_FRAMEBUFFER,V),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,W);for(let ln=0;ln<Ee;ln++)qn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,tt.__webglTexture,X,Je+ln):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,tt.__webglTexture,X),ui?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.__webglTexture,_e,_t+ln):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Pt.__webglTexture,_e),X!==0?O.blitFramebuffer(Ne,ze,Ne+Re,ze+Me,Pe,Ze,Pe+Re,Ze+Me,O.COLOR_BUFFER_BIT,O.NEAREST):ui?O.copyTexSubImage3D(Ce,_e,Pe,Ze,_t+ln,Ne,ze,Re,Me):O.copyTexSubImage2D(Ce,_e,Pe,Ze,Ne,ze,Re,Me);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ui?y.isDataTexture||y.isData3DTexture?O.texSubImage3D(Ce,_e,Pe,Ze,_t,Re,Me,Ee,ct,Lt,dt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ce,_e,Pe,Ze,_t,dt.width,dt.height,Ee,ct,dt.data):O.texSubImage3D(Ce,_e,Pe,Ze,_t,Re,Me,Ee,ct,Lt,dt):y.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_e,Pe,Ze,Re,Me,ct,Lt,dt.data):y.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_e,Pe,Ze,dt.width,dt.height,ct,dt.data):O.texSubImage2D(O.TEXTURE_2D,_e,Pe,Ze,Re,Me,ct,Lt,dt);ge.pixelStorei(O.UNPACK_ROW_LENGTH,Vt),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,nt),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,hi),ge.pixelStorei(O.UNPACK_SKIP_ROWS,Nt),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,ir),_e===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Ce),ge.unbindTexture()},this.initRenderTarget=function(y){F.get(y).__webglFramebuffer===void 0&&ie.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?ie.setTextureCube(y,0):y.isData3DTexture?ie.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?ie.setTexture2DArray(y,0):ie.setTexture2D(y,0),ge.unbindTexture()},this.resetState=function(){$=0,z=0,J=null,ge.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var os=2e4,ro=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Un=(i,e,t)=>i+(e-i)*t,Xl=(i,e,t)=>{let n=ro((t-i)/(e-i));return n*n*(3-2*n)},ql=7,Ue=()=>(ql=ql*16807%2147483647,(ql-1)/2147483646),ke=(i,e,t)=>new q(i,e,t),l0=[2.55,1.95,1.4,.85,.3],Zl=l0.map((i,e)=>ke(Math.cos(i)*[7.6,6.2,5.4,6.4,7.8][e],0,Math.sin(i)*[4.6,5.4,5.8,5.2,4.4][e]));function Js(i,e,t,n,s,r,a=7,o=14,c=0,l=null){let h=new Is(e),d=h.computeFrenetFrames(o,!1),u=i.pos.length/3;for(let p=0;p<=o;p++){let v=p/o,S=h.getPointAt(v),g=l?l(v):Un(t,n,Math.pow(v,.8));c&&(g+=c*Math.pow(Math.max(0,c>0?1-v*4:0),2));for(let f=0;f<a;f++){let _=f/a*Math.PI*2,E=1+.16*Math.sin(_*3+v*9+t*40),w=ke(0,0,0).addScaledVector(d.normals[p],Math.cos(_)).addScaledVector(d.binormals[p],Math.sin(_));if(i.pos.push(S.x+w.x*g*E,S.y+w.y*g*E,S.z+w.z*g*E),i.nor.push(w.x,w.y,w.z),i.cen.push(S.x,S.y,S.z),i.g.push(Un(s,r,v)),p<o){let A=u+p*a+f,T=u+p*a+(f+1)%a;i.idx.push(A,T,A+a,T,T+a,A+a)}}}}var lu=()=>({pos:[],nor:[],cen:[],g:[],idx:[]});function cu(i){let e=new Wt;return e.setAttribute("position",new Mt(i.pos,3)),e.setAttribute("normal",new Mt(i.nor,3)),e.setAttribute("aCen",new Mt(i.cen,3)),e.setAttribute("aG",new Mt(i.g,1)),e.setIndex(i.idx),e}function hu(i,e){let t=i.idx.length/3,n=new Float32Array(t),s=0,r=(u,p,v)=>u[i.idx[p]*3+v];for(let u=0;u<t;u++){let p=u*3,v=r(i.pos,p+1,0)-r(i.pos,p,0),S=r(i.pos,p+1,1)-r(i.pos,p,1),g=r(i.pos,p+1,2)-r(i.pos,p,2),f=r(i.pos,p+2,0)-r(i.pos,p,0),_=r(i.pos,p+2,1)-r(i.pos,p,1),E=r(i.pos,p+2,2)-r(i.pos,p,2);s+=Math.pow(Math.hypot(S*E-g*_,g*f-v*E,v*_-S*f),.8),n[u]=s}let a=new Float32Array(e*3),o=new Float32Array(e*3),c=new Float32Array(e*3),l=new Float32Array(e),h=new Float32Array(e*2);for(let u=0;u<e;u++){let p=Ue()*s,v=0,S=t-1;for(;v<S;){let w=v+S>>1;n[w]<p?v=w+1:S=w}let g=Ue(),f=Ue();g+f>1&&(g=1-g,f=1-f);let _=1-g-f,E=v*3;for(let w=0;w<3;w++)a[u*3+w]=r(i.pos,E,w)*_+r(i.pos,E+1,w)*g+r(i.pos,E+2,w)*f,o[u*3+w]=r(i.nor,E,w)*_+r(i.nor,E+1,w)*g+r(i.nor,E+2,w)*f,c[u*3+w]=r(i.cen,E,w)*_+r(i.cen,E+1,w)*g+r(i.cen,E+2,w)*f;l[u]=i.g[i.idx[E]]*_+i.g[i.idx[E+1]]*g+i.g[i.idx[E+2]]*f,h[u*2]=Ue(),h[u*2+1]=Ue()}let d=new Wt;return d.setAttribute("position",new At(a,3)),d.setAttribute("normal",new At(o,3)),d.setAttribute("aCen",new At(c,3)),d.setAttribute("aG",new At(l,1)),d.setAttribute("aQ",new At(h,2)),d}function uu(i,{map:e,reduced:t}){let n=Math.min(innerWidth,innerHeight)<600,s=new no({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,1.75));let r=new bs,a=new Ht(38,1,.1,200),o={uT:{value:0},uGrow:{value:0},uMap:{value:0},uDist:{value:-1},uDistMix:{value:0},uPtr:{value:ke(0,-99,0)},uPush:{value:0},uBeat:{value:0},uNight:{value:0},uDay:{value:0},uGust:{value:0},uSize:{value:1},uPx:{value:1}},c=(F={})=>new Ot({uniforms:{...o,uGlow:{value:0},uHang:{value:0},...F},vertexShader:`attribute vec3 aCen; attribute float aG; uniform float uHang,uGrow,uT,uMap,uGlow; varying vec3 vN; varying float vY; varying float vG;
      void main(){ float s=smoothstep(aG-.02,aG+.12,uGrow*1.14)*(1.-smoothstep(0.,.45,uMap)); vec3 p=mix(aCen,mix(aCen,position,.9),s);
      p.x+=sin(uT*.6+p.y*.2)*.02*p.y; float hs=step(.5,uHang)*pow(max(0.,8.3-p.y),2.)*.0055; p.x+=hs*sin(uT*.75+uHang*1.9-p.y*.12); p.z+=hs*.6*sin(uT*.55+uHang*2.7); vN=normalize(normalMatrix*normal); vY=position.y; vG=aG; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); if(s<.004) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`varying vec3 vN; varying float vY; uniform float uGlow,uNight,uDay; void main(){ float l=.35+.65*max(0.,dot(vN,normalize(vec3(.5,.7,.6))));
      vec3 c=mix(vec3(.07,.045,.045),vec3(.20,.125,.09),l); c=mix(c,c*vec3(.5,.6,1.),uNight*.7); c+=uDay*vec3(.10,.065,.04)*l;
      c=mix(c,vec3(.80,.50,.10)*(.45+.45*l),uGlow); gl_FragColor=vec4(c,1.); }`}),l=(F={})=>new Ot({uniforms:{...o,uGlow:{value:0},uHang:{value:0},...F},vertexShader:`attribute vec3 aCen; attribute float aG; attribute vec2 aQ; uniform float uHang,uGrow,uT,uMap,uGlow,uPx,uPush; uniform vec3 uPtr; varying float vL; varying float vR; varying float vF;
      void main(){ float s=smoothstep(aG-.02,aG+.12,uGrow*1.14)*(1.-smoothstep(0.,.45,uMap)); vec3 p=mix(aCen,position+normal*(aQ.x*aQ.x*.07+uGlow*.03),s);
      p.x+=sin(uT*.6+p.y*.2)*.02*p.y; float hs=step(.5,uHang)*pow(max(0.,8.3-p.y),2.)*.0055; p.x+=hs*sin(uT*.75+uHang*1.9-p.y*.12); p.z+=hs*.6*sin(uT*.55+uHang*2.7); vec3 d=p-uPtr; float q=exp(-dot(d,d)*.8)*uPush; p+=normalize(d+normal+.001)*q*aQ.y*.9;
      p+=normal*(1.-s)*aQ.y*2.;
      vec3 n=normalize(normalMatrix*normal); vL=.5+.5*dot(n,normalize(vec3(-.55,.6,.55))); vF=pow(1.-abs(n.z),3.); vR=aQ.y; vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m;
      gl_PointSize=uPx*(.018+.022*aQ.x*aQ.x)*s/-m.z; if(s<.02) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`varying float vL,vR,vF; uniform float uGlow,uNight,uDay; void main(){ vec2 c0=gl_PointCoord-.5; if(dot(c0,c0)>.25) discard;
      float l=vL*vL; vec3 c=mix(vec3(.15,.09,.07),vec3(.62,.43,.28),l); c*=.55+.75*vR; c+=vF*vec3(.55,.34,.12)*.55; c=mix(c,c*vec3(.62,.70,1.05),uNight*.6);
      c=mix(c,mix(vec3(.86,.52,.09),vec3(1.,.86,.50),l*vR+.25*vR),uGlow); gl_FragColor=vec4(c,1.); }`}),h=lu(),d=[];for(let F=0;F<46;F++){let ie=(F+.5)/46,b=F*2.39996+Ue()*.5,x=Math.pow(ie,.9),P=Math.sqrt(1-Math.pow(1-x,2));d.push({c:ke(Math.cos(b)*P*(8.3+Ue()*1.3),7.7+(1-x)*5.6+(Ue()-.5)*1.1,Math.sin(b)*P*6.7),r:1.65+Ue()*.85})}for(let F=0;F<12;F++){let ie=F*2.39996,b=1.5+Ue()*3.6;d.push({c:ke(Math.cos(ie)*b,8.9+Ue()*1.8,Math.sin(ie)*b*.8),r:1.8})}let u=[];d.forEach(F=>{for(let ie=0;ie<13;ie++)u.push(ke(F.c.x+(Ue()-.5)*F.r*1.3,F.c.y-.15+(Ue()-.5)*F.r*.6,F.c.z+(Ue()-.5)*F.r*1.3))});let p=[];for(let F=0;F<=11;F++)p.push({p:ke(Math.sin(F*.33)*.28,F*.42,Math.sin(F*.2)*.15),up:F-1,kids:[]});for(let F=0;F<7;F++){let ie=F/7*6.283+.3+Ue()*.4,b=.34+Ue()*.3,x=8+F%3,P=p[x].p.clone();for(let Y=0;Y<9;Y++)P=P.clone().add(ke(Math.cos(ie+Math.sin(Y*.8+F)*.22)*.42,b*(1-Y*.05)*.8,Math.sin(ie+Math.sin(Y*.8+F)*.22)*.36)),p.push({p:P,up:x,kids:[]}),x=p.length-1}let v=u.map(()=>[1e9,0]),S=F=>u.forEach((ie,b)=>{let x=ie.distanceToSquared(p[F].p);x<v[b][0]&&(v[b]=[x,F])});for(let F=8;F<p.length;F++)S(F);for(let F=0;F<90&&u.length;F++){let ie=new Map;u.forEach((x,P)=>{let Y=v[P][1];ie.has(Y)||ie.set(Y,ke(0,0,0)),ie.get(Y).add(x.clone().sub(p[Y].p).normalize())});let b=p.length;ie.forEach((x,P)=>{x.normalize();let Y=p[P],K=Y.up>=0?Y.p.clone().sub(p[Y.up].p).normalize():ke(0,1,0);x.addScaledVector(K,.55).add(ke((Ue()-.5)*.45,(Ue()-.5)*.3+.05,(Ue()-.5)*.45)).normalize(),p.push({p:Y.p.clone().addScaledVector(x,.42),up:P,kids:[]})});for(let x=b;x<p.length;x++)S(x);for(let x=u.length-1;x>=0;x--)v[x][0]<.5&&(u.splice(x,1),v.splice(x,1))}p.forEach((F,ie)=>{F.len=F.up<0?0:p[F.up].len+F.p.distanceTo(p[F.up].p),F.up>=0&&p[F.up].kids.push(ie)});for(let F=p.length-1;F>=0;F--){let ie=p[F];ie.r=ie.kids.length?Math.pow(ie.kids.reduce((b,x)=>b+Math.pow(p[x].r,2.05),0),1/2.05)+.0035:.026}let g=Math.max(...p.map(F=>F.len)),f=[[0,-1]];for(;f.length;){let[F,ie]=f.pop(),b=ie>=0?[ie]:[],x=F;for(;x!==void 0;){b.push(x);let Z=p[x].kids.slice().sort((j,fe)=>p[fe].r-p[j].r);Z.slice(1).forEach(j=>f.push([j,x])),x=Z[0]}if(b.length<2)continue;let P=b.map(Z=>p[Z]),Y=P.filter((Z,j)=>j%2===0||j===P.length-1),K=Y.map(Z=>Z.p),oe=Z=>{let j=Z*(P.length-1),fe=Math.floor(j),Ae=Math.min(P.length-1,fe+1);return Math.min(ie>=0?P[1].r*1.12:9,Un(P[fe].r,P[Ae].r,j-fe))},he=P[Math.min(1,P.length-1)].r;Js(h,K,0,0,P[0].len/g*.62,P[P.length-1].len/g*.62+.04,he>.2?9:he>.07?6:4,Math.max(2,Math.round(P.length*(he>.1?1:.6))),0,oe)}for(let F=0;F<11;F++){let ie=F/11*6.283+Ue()*.3,b=2.7+Ue()*2.6,x=.24+Ue()*.13,P=ie+(Ue()-.5)*.7,Y=.55+Ue()*.3,K=(oe,he,Z)=>ke(Math.cos(oe)*he,Z,Math.sin(oe)*he*.92);Js(h,[K(P,b,-.12),K(Un(ie,P,.5),b*.58,.08),K(ie,1.42,.52),K(ie+Y*.3,.92,1.7),K(ie+Y*.7,.68,3.1),K(ie+Y,.62,4.4),K(ie+Y*1.15,.4,5.5),K(ie+Y*1.3,.14,7.6),K(ie+Y*1.5,.5,9.6)],0,0,0,.24,8,22,0,oe=>oe<.3?Un(.05,x*1.15,Xl(0,.3,oe)):Un(x*1.15,x*.12,(oe-.3)/.7))}Js(h,[ke(0,-.3,0),ke(.08,2.2,0),ke(.12,4.6,.05),ke(-.1,7,0),ke(.35,9.8,.1)],1.05,.07,0,.3,12,16,.55);let _=d.filter(F=>F.c.y<9.3&&Math.hypot(F.c.x,F.c.z)>3.4);for(let F=0;F<36;F++){let ie=_[Math.floor(F/3)%_.length],b=ie.c.x*.86+(Ue()-.5)*1.3,x=ie.c.z*.86+(Ue()-.5)*1.1,P=ie.c.y-.5,Y=1.4+Ue()*2.6;Js(h,[ke(b,P,x),ke(b+(Ue()-.5)*.22,P-Y*.5,x),ke(b+(Ue()-.5)*.3,P-Y,x+.05)],.022,.008,.6,.85,4,6)}r.add(new Zt(cu(h),c()));let E=new ti(hu(h,n?6e4:15e4),l());E.frustumCulled=!1,r.add(E);let w=Zl.map((F,ie)=>{let b=lu(),x=ke(F.x*.95,8.3,F.z*.95),P=[1.05,1.35,1.15,1.45,1.1][ie],Y=(Ue()-.5)*.35,K=(Ue()-.5)*.25;for(let Z=0;Z<9;Z++){let j=Z*2.4+Ue()*.5,fe=.05+.02*Z,Ae=P+(Z<3?Z*.3:.5+Ue()*2.8),C=de=>Un(x.y,Ae,de),te=(de,xe,ye)=>ke(Un(x.x,F.x,ye)+Y*Math.sin(ye*3.1)+Math.cos(de)*xe,C(ye),Un(x.z,F.z,ye)+K*Math.sin(ye*3.1)+Math.sin(de)*xe),le=Z<3?.1:.055;Js(b,[te(j,fe*2.4,0),te(j+.9,fe,.25),te(j+1.9,fe*.8,.5),te(j+2.7,fe*.95,.76),te(j+3.1,fe*1.25,1)],0,0,.55,.98,7,24,0,de=>Un(le,.01,Math.pow(de,1.35)))}let oe=new Zt(cu(b),c({uGlow:{value:0},uHang:{value:ie+1}})),he=new ti(hu(b,n?9e3:2e4),l({uGlow:oe.material.uniforms.uGlow,uHang:{value:ie+1}}));return he.frustumCulled=!1,r.add(oe,he),oe}),A=[],T=["Palghar","Thane","Raigad","Ratnagiri","Sindhudurg"],m=(F,ie,b)=>{let x=!1;for(let P=0,Y=F.length-1;P<F.length;Y=P++){let[K,oe]=F[P],[he,Z]=F[Y];oe>b!=Z>b&&ie<(he-K)*(b-oe)/(Z-oe)+K&&(x=!x)}return x},M=73.35,L=17.95,R=3.5,N=R*Math.cos(18*Math.PI/180),k=(F,ie)=>ke((F-M)*N,7.2+(ie-L)*R,0),I=.0105;T.forEach((F,ie)=>e[F].forEach(b=>{let x=b.map(Y=>Y[0]),P=b.map(Y=>Y[1]);for(let Y=Math.min(...x);Y<Math.max(...x);Y+=I)for(let K=Math.min(...P);K<Math.max(...P);K+=I)m(b,Y,K)&&A.push([Y,K,ie])}));for(let F=A.length-1;F>0;F--){let ie=Math.floor(Ue()*(F+1));[A[F],A[ie]]=[A[ie],A[F]]}let V=T.map((F,ie)=>{let b=A.filter(x=>x[2]===ie);return k(b.reduce((x,P)=>x+P[0],0)/b.length,b.reduce((x,P)=>x+P[1],0)/b.length)}),W=new Ds,$=n?6:11,z=[];for(let F=0;F<$;F++){let ie=(F+.5)/$,b=Math.sin(Math.PI*Math.pow(ie,.8))*.42;z.push((F*.618%1*2-1)*b,ie*1.2,(F*.37%1-.5)*.35)}W.setAttribute("position",new Mt(z,3)),W.setAttribute("aI",new Mt(Array.from({length:$},(F,ie)=>ie*.754877%1),1));let J=new Float32Array(os*3),G=new Float32Array(os*4),se=new Float32Array(os*4),pe=new Float32Array(os),ve=[];d.reduce((F,ie,b)=>ve[b]=F+Math.pow(ie.r,2.2),0);let ne=ve[ve.length-1];for(let F=0;F<os;F++){let ie=Ue()*ne,b=d[ve.findIndex(j=>j>=ie)],x=ke(Ue()-.5,Ue()-.5,Ue()-.5).normalize(),P=Math.pow(Ue(),.34),Y=x.y>0?.74:.42,K=1+.16*Math.sin(x.x*7+b.c.x)+.13*Math.sin(x.z*9+b.c.z*2),oe=ke(b.c.x+x.x*b.r*P*1.18*K,b.c.y+x.y*b.r*P*Y,b.c.z+x.z*b.r*P*1.05*K);oe.y-=.16*Math.pow(P*Math.hypot(x.x,x.z),2)*b.r,J.set([oe.x,oe.y,oe.z],F*3);let he=A[F%A.length],Z=k(he[0]+(Ue()-.5)*I,he[1]+(Ue()-.5)*I);G.set([Z.x,Z.y,(Ue()-.5)*.35,he[2]],F*4),se.set([Ue(),Ue(),Ue(),Ue()],F*4),pe[F]=ro(.4+.42*x.y*P-.06*x.x*P+.3*Xl(7,13.4,oe.y)-.16*(1-P))}W.setAttribute("aP",new ei(J,3)),W.setAttribute("aM",new ei(G,4)),W.setAttribute("aR",new ei(se,4)),W.setAttribute("aO",new ei(pe,1)),W.instanceCount=os;let D=new Ot({uniforms:o,vertexShader:`attribute vec3 aP; attribute vec4 aM; attribute vec4 aR; attribute float aO,aI; uniform float uPx;
      uniform float uT,uGrow,uMap,uDist,uDistMix,uPush,uBeat,uGust,uSize; uniform vec3 uPtr; varying float vO; varying float vR; varying float vL; varying float vD;
      mat3 rot(vec3 a){ vec3 s=sin(a),c=cos(a); return mat3(c.y*c.z,c.y*s.z,-s.y, s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y, c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y); }
      void main(){
        float g=smoothstep(.0,.16,uGrow*1.2-.60-aR.x*.3-length(aP.xz)*.012);
        float m=smoothstep(0.,1.,clamp(uMap*1.7-aR.y*.7,0.,1.));
        vec3 p=aP; float w=sin(uT*1.3+aP.x*.6+aR.x*6.)*.06+sin(uT*2.1+aP.z)*.04; p+=vec3(w,w*.5,w*.7)*(1.+uGust*4.);
        p+=normalize(aP-vec3(0.,7.5,0.))*uBeat*(.2+.55*aR.z);
        vec3 t=aM.xyz; float sel=1.-step(.5,abs(aM.w-uDist)); t.z+=sel*uDistMix*(.7+.3*sin(uT*2.+aR.x*6.));
        vec3 path=vec3(sin(aR.z*6.28+uMap*7.)*5.,sin(aR.w*6.28+uMap*5.)*3.,cos(aR.z*6.28+uMap*6.)*5.)*sin(m*3.1416);
        p=mix(p,t,m)+path;
        vec3 d=p-uPtr; float q=exp(-dot(d,d)*.42)*uPush; p+=normalize(d+vec3(.001,.12,.0))*q*1.9;
        vec3 a=vec3(aR.x*6.28,aR.y*6.28,aR.z*6.28)+vec3(q*3.,w*3.,q*2.)+sin(uT*1.7+aR.w*9.)*.18;
        a=mix(a,vec3(-.3+.25*sin(uT+aR.x*9.),.25*sin(uT*.8+aR.z*9.),aR.w*6.28),m);
        float s=mix(.36,.115,m)*(.7+.6*aR.w)*g*uSize; mat3 R=rot(a); vec3 n=R*vec3(0.,0.,1.);
        vL=abs(dot(n,normalize(vec3(.4,.8,.5)))); vO=mix(aO,.75,m); vR=fract(aR.z+aI); vD=mix(1.,mix(.34,1.12,sel),uDistMix*m);
        vec4 mv=modelViewMatrix*vec4(p+R*position*s,1.); gl_Position=projectionMatrix*mv; gl_PointSize=uPx*mix(.030+.034*vR*vR,.040,m)*g*uSize/-mv.z; if(g<.02) gl_Position=vec4(2.,2.,2.,1.); }`,fragmentShader:`varying float vO,vR,vL,vD; uniform float uNight,uBeat,uDay; void main(){ vec2 c0=gl_PointCoord-.5; if(dot(c0,c0)>.25) discard;
      vec3 deep=vec3(.36,.17,.05), mid=vec3(.80,.49,.08), gold=vec3(.98,.73,.20), light=vec3(1.,.93,.70);
      float v=clamp(vO+.26*(vR-.5)+.16*(vL-.5),0.,1.); vec3 c=mix(deep,mid,smoothstep(.12,.42,v)); c=mix(c,gold,smoothstep(.38,.70,v)); c=mix(c,light,smoothstep(.74,1.05,v)*.85);
      c=mix(vec3(dot(c,vec3(.3,.5,.2)))*vec3(.55,.68,.95),c,smoothstep(.3,.9,vD))*mix(.8,1.,smoothstep(.3,.9,vD));
      c=mix(c,c*vec3(.92,.84,.78)+vec3(.10,.06,.01)*vR,uNight); c=mix(c,c*vec3(.98,.88,.72),uDay); c+=uBeat*.12; gl_FragColor=vec4(c,1.); }`}),ee=new ti(W,D);ee.frustumCulled=!1,r.add(ee);let re=new Zt(new Ps(60,64),new Ot({transparent:!0,uniforms:o,vertexShader:"varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);} ",fragmentShader:`varying vec2 vP; uniform float uNight,uMap,uGrow,uDay; void main(){ float r=length(vP); float sh=smoothstep(12.,2.,r)*.55*uGrow; vec3 c=mix(vec3(.070,.125,.225),vec3(.030,.060,.125),sh); c=mix(c,vec3(.022,.042,.095),uNight); c=mix(c,mix(vec3(.84,.79,.62),vec3(.58,.52,.36),sh),uDay);
      gl_FragColor=vec4(c,(1.-smoothstep(16.,46.,r))*(1.-uMap)); }`}));re.rotation.x=-Math.PI/2,re.position.y=-.02,re.renderOrder=-1,r.add(re);let ue=n?5e3:16e3,B=new Float32Array(ue*3),Se=new Float32Array(ue*3);for(let F=0;F<ue;F++){let ie=F<ue*.06,b=Ue()*6.283,x=ie?Ue()*11:Math.pow(Ue(),.75)*17;B.set([Math.cos(b)*x,ie?1:0,Math.sin(b)*x*.85],F*3),Se.set([Ue(),Ue(),Ue()],F*3)}let Le=new Wt;Le.setAttribute("position",new At(B,3)),Le.setAttribute("aQ",new At(Se,3));let be=new ti(Le,new Ot({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aQ; uniform float uT,uGrow,uMap,uPx,uGust; varying float vA,vR; void main(){ vec3 p=position; vR=aQ.z; float r=length(p.xz); vA=(1.-smoothstep(7.,17.,r))*.75;
      if(p.y>.5){ float k=fract(aQ.x+uT*(.018+.02*aQ.y)); p.y=9.5*(1.-k); p.x+=sin(uT*.5+aQ.y*20.)*.6+k*1.4*(1.+uGust*3.); p.z+=cos(uT*.4+aQ.z*20.)*.5; vA=smoothstep(0.,.1,k)*smoothstep(1.,.85,k); }
      vA*=smoothstep(.75,1.,uGrow)*(1.-smoothstep(0.,.6,uMap)); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=uPx*(.03+.03*aQ.y)/-m.z; }`,fragmentShader:"varying float vA,vR; void main(){ vec2 c=gl_PointCoord-.5; if(dot(c,c)>.25) discard; gl_FragColor=vec4(mix(vec3(.60,.36,.10),vec3(1.,.82,.42),vR),vA); }"}));be.frustumCulled=!1,r.add(be);let me={grow:t?1:0,map:0,stage:0,night:0,root:-1,day:0,dayNow:0,dist:-1,distMix:0,push:0,beat:0,gust:0},Ke=new Xe(9,9),He=ke(0,-99,0),ht=new Os,at=new jt,zt=ke(0,6,0),ot=ke(0,6,30),wt=1,ut=1,vt=!1,Bt=performance.now(),kt=Bt,O=!0;function It(){wt=innerWidth,ut=innerHeight,vt=wt/ut<.9,s.setSize(wt,ut,!1),a.aspect=wt/ut,a.updateProjectionMatrix(),o.uSize.value=vt?1.1:1,o.uPx.value=s.getPixelRatio()*ut/Math.tan(19*Math.PI/180)/2*(vt?1.45:1)}function lt(F){if(F===0)return vt?[ke(0,5,48),ke(0,.9,0)]:[ke(-1,4.6,34),ke(-7.6*Math.min(1,a.aspect/1.7),6.3,0)];if(F>=1&&F<=5){let ie=Zl[F-1],b=ke(ie.x*.55,0,ie.z).normalize(),x=ke(b.z,0,-b.x),P=ie.clone().addScaledVector(b,vt?15:10.5);P.y=vt?3.4:2.6;let Y=ie.clone().addScaledVector(x,vt?0:-2.7*Math.min(1.2,a.aspect/1.6));return Y.y=vt?1.1:3.7,[P,Y]}return F===6?vt?[ke(0,.9,55),ke(0,.9,0)]:[ke(-4.9,7.75,30.5),ke(-4.9,7.75,0)]:vt?[ke(0,3,44),ke(0,13,0)]:[ke(0,2.4,30),ke(0,8.4,0)]}let Qe=ke(0,0,0);function ge(F){requestAnimationFrame(ge);let ie=Math.min(.25,(F-kt)/1e3);if(kt=F,!O)return;me.grow<1&&(me.grow=Math.min(1,me.grow+ie/(me.stage>.4?.9:3.2)));let b=Math.floor(me.stage),x=Xl(.12,.88,me.stage-b),[P,Y]=lt(b),[K,oe]=lt(Math.min(7,b+1));Qe.copy(P).lerp(K,x),ot.lerp(Qe,t?1:1-Math.exp(-ie*5)),Qe.copy(Y).lerp(oe,x),zt.lerp(Qe,t?1:1-Math.exp(-ie*5)),a.position.copy(ot),t||(a.position.x+=ro(Ke.x,-1,1)*.5,a.position.y+=ro(Ke.y,-1,1)*.25),a.lookAt(zt),at.setFromNormalAndCoplanarPoint(a.getWorldDirection(Qe).negate(),ke(0,8,me.stage>.5&&me.stage<5.6?2:3*(1-me.map))),ht.setFromCamera(Ke,a),ht.ray.intersectPlane(at,Qe)&&He.lerp(Qe,.22),me.push*=Math.exp(-ie*1.6),me.gust*=Math.exp(-ie*.9),o.uT.value=t?0:(F-Bt)/1e3,o.uGrow.value=me.grow,o.uMap.value=me.map,o.uNight.value=me.night,o.uPtr.value.copy(He),o.uPush.value=t?0:me.push,o.uBeat.value+=(me.beat-o.uBeat.value)*.35,o.uGust.value=me.gust,me.dayNow+=(me.day-me.dayNow)*(t?1:.06),o.uDay.value=me.dayNow,me.distMix+=((me.dist>=0?1:0)-me.distMix)*.12,me.dist>=0&&(o.uDist.value=me.dist),o.uDistMix.value=me.distMix,w.forEach((he,Z)=>{let j=he.material.uniforms.uGlow;j.value+=((me.root===Z?1:0)-j.value)*.1}),s.render(r,a),xt.onframe&&xt.onframe()}let xt={S:me,resize:It,names:T,rootAt:F=>Zl[F],setVisible:F=>{O=F},pointer(F,ie,b){Ke.set(F/wt*2-1,-(ie/ut)*2+1),me.push=Math.min(1.25,me.push+b*.012)},burst(){me.push=2.2,me.gust=1},hit(F,ie){let b=new Xe(F/wt*2-1,-(ie/ut)*2+1);ht.setFromCamera(b,a);let x=ht.ray.origin,P=ht.ray.direction,Y=-x.z/P.z,K=(x.x+P.x*Y)/N+M,oe=(x.y+P.y*Y-7.2)/R+L;return T.findIndex(he=>e[he].some(Z=>m(Z,K,oe)))},project(F){return Qe.copy(F).project(a),[(Qe.x*.5+.5)*wt,(-Qe.y*.5+.5)*ut]},centers:V};return It(),addEventListener("resize",It),requestAnimationFrame(ge),xt}var vn={sheets:{healthcare:{en:{t:"Healthcare",s:[{h:"Healthcare Without Financial Barriers",p:["Every life matters. No one should have to choose between getting treatment and making ends meet.","For families in remote areas, illness can bring not only health concerns but also the burden of treatment costs, medicines, and long journeys to a hospital. We work to ease these challenges through our free hospitals, clinics, and ambulance services, with medicines provided at no cost.","Our free healthcare services operate 24 hours a day, 365 days a year, helping communities access medical care when they need it most.","We operate three free multispecialty hospitals named in honour of Shri Bhagwan Mahadev Sambare, the father of our Founder, Shri Nilesh Bhagwan Sambare. Located in Zadpoli (Palghar), Shahapur (Thane), and Ratnagiri city, each hospital has more than 130 beds and provides round-the-clock medical services, including treatment, surgeries, diagnostic tests, and medicines, free of charge."]},{h:"Free Jijau Zadpoli Hospital, Palghar",p:["Serving a predominantly tribal region for more than a decade, our free Zadpoli hospital works to make essential healthcare accessible to communities that may otherwise face barriers to treatment. More than 50 lakh people have received free medical care here.","The hospital typically provides the following services each day:"],l:["100+ X-ray examinations","100+ sonography examinations","100+ dental check-ups","25+ cataract surgeries","10+ other operations"],p2:["The hospital’s approach focuses on making essential medical services accessible to people from economically disadvantaged and underserved communities. By providing diagnostic examinations, dental care and surgical services, it addresses different aspects of healthcare under one roof.","Timely medical attention and access to appropriate diagnostic facilities play an important role in identifying health concerns and ensuring patients receive necessary treatment. For people living in remote tribal areas, access to such facilities can help reduce the challenges associated with seeking medical care.","Through its continued healthcare initiatives, Jijau aims to promote better health awareness, encourage timely treatment and support the well-being of individuals and families.","For hospital enquiries, call: 9921892219"]},{h:"Free Infant Care Centre",p:["Its facilities also include an infant care centre that has supported more than 10,000 births, a dialysis centre, and a modern operation theatre.","The infant care centre reflects the institution’s commitment to supporting mothers and newborns during the crucial stages of childbirth and early infancy. Access to appropriate care during this period plays an important role in maternal and child well-being.","By extending healthcare support to families who may face financial challenges, the centre contributes to making essential maternal and infant care more accessible. The availability of a dialysis centre and a modern operation theatre further strengthens the range of medical facilities offered at the hospital.","Together, these facilities represent an effort to address diverse healthcare needs through accessible medical infrastructure and patient-centred services."]},{h:"Free Jijau Shahapur Hospital, Thane",p:["Our free Shahapur Crystal Care hospital provides specialised medical services, including cancer surgery, angiography, angioplasty, and spine surgery.","It also has a free dialysis centre to support patients requiring ongoing treatment.","On a typical day, the hospital performs:"],l:["100+ sonography examinations","25+ cataract surgeries","20+ surgeries"],p2:["The hospital aims to make specialised medical care accessible to individuals and families who may otherwise face financial barriers to advanced treatment. Its range of medical and surgical services addresses diverse healthcare requirements, from diagnostic examinations to specialised surgical procedures.","The availability of dialysis facilities also provides important support to patients who require regular and continuous treatment. Access to such medical services within a healthcare facility can help patients receive appropriate care and manage their treatment needs.","Through these facilities, Jijau seeks to strengthen healthcare accessibility and extend medical support to communities across the region, with a focus on patient well-being and inclusive healthcare.","For hospital enquiries, call: 9921892219"]},{h:"Free Jijau Ratnagiri Hospital, Ratnagiri",p:["Our free Ratnagiri hospital provides specialised care, including cancer surgery, angiography, angioplasty, spine surgery, and dialysis services.","On a typical day, the hospital performs:"],l:["50+ sonography examinations","25+ cataract surgeries","20+ surgeries"],p2:["The hospital is committed to making specialised healthcare services accessible to individuals and families across Ratnagiri and the surrounding areas. By offering diagnostic facilities, advanced surgical procedures and dialysis services, it addresses a range of medical requirements under one roof.","Access to timely diagnosis and appropriate treatment is essential for managing health conditions and improving patients’ quality of life. These facilities also aim to reduce the difficulties faced by families seeking specialised medical care, particularly when financial constraints limit their treatment options.","Through its healthcare initiatives, Jijau works towards strengthening access to essential and specialised medical services while keeping patient needs and community well-being at the centre of its efforts.","For hospital enquiries, call: 7208612222"]},{h:"Free Cataract Care",p:["We also support cataract patients by providing medicines, surgeries and spectacles free of charge, helping them access essential care and visual support without the added financial burden.","Cataracts can significantly affect a person’s vision, independence and ability to carry out everyday activities. Timely medical attention and appropriate surgical treatment can help restore vision and improve quality of life. Through this initiative, Jijau aims to make essential cataract treatment accessible to individuals who may otherwise struggle with the associated expenses.","Providing medicines and spectacles alongside surgical support helps address important aspects of the treatment and recovery process. This initiative reflects the importance of accessible eye care, particularly for economically disadvantaged individuals and communities where access to specialised medical services may be limited.","By reducing financial barriers to treatment, Jijau continues to support better vision, greater independence and improved well-being among those in need."]},{h:"Free Jijau Health Clinics",p:["In places where families cannot afford a private doctor or public hospitals have no doctor, many patients put off treatment until an illness becomes serious. We run 50+ free Jijau clinics, staffed by 100+ doctors, where patients are treated without paying a rupee. To date, 25,000+ patients have received treatment and 50,000+ health check-ups have been carried out. Call 8805200520.","Access to timely medical attention is essential for preventing health conditions from becoming more serious. Through its network of free health clinics, Jijau aims to bring basic medical care closer to communities, particularly those facing financial and geographical barriers to healthcare.","These clinics provide patients with an opportunity to seek medical advice, undergo health check-ups and receive appropriate treatment without worrying about consultation expenses. The initiative also highlights the importance of regular health monitoring and early identification of medical concerns."]},{h:"Free Jijau Ambulance Services",p:["In a medical emergency, timely assistance can make all the difference. With a network of 35 free ambulances operating 24 hours a day, Jijau Sanstha strives to ensure that emergency transportation is accessible to those who need it, regardless of their financial circumstances.","Having already assisted more than 30,000 patients, our ambulance services extend across key locations in the Konkan and surrounding regions, helping patients reach medical facilities when every moment counts.","Our ambulances are stationed across:","Titwala, Thane (2), Kalyan, Badlapur, Boisar, Jawhar, Rajapur, Ambadi, Vikramgad, Wada, Ratnagiri (4), Palghar (2), Lanja, Dahanu, Kasara, Sindhudurg (2), Raigad (2), Nalasopara, Bhiwandi, Shahapur (3), Zadpoli (3), Safale, Murbad and Mokhada.","9689148614"]},{h:"Looking ahead",p:["Our stated aim is to open a free clinic in every remote taluka in Konkan."]}]},mr:{t:"आरोग्यसेवा",s:[{h:"आर्थिक अडचणींशिवाय आरोग्यसेवा",p:["प्रत्येक जीव महत्त्वाचा आहे. उपचार घेणे आणि दैनंदिन गरजा भागवणे यापैकी कोणतीही एक गोष्ट निवडण्याची वेळ कोणावरही येऊ नये.","दुर्गम भागातील कुटुंबांसाठी आजारपणामुळे केवळ आरोग्यविषयक समस्याच निर्माण होत नाहीत, तर उपचारांचा खर्च, औषधांचा खर्च आणि रुग्णालयापर्यंत पोहोचण्यासाठी करावा लागणारा लांबचा प्रवास यांचाही आर्थिक व मानसिक भार सहन करावा लागतो. आमच्या मोफत रुग्णालये, दवाखाने आणि रुग्णवाहिका सेवांच्या माध्यमातून तसेच विनामूल्य औषधोपचार उपलब्ध करून देत या अडचणी कमी करण्यासाठी आम्ही प्रयत्नशील आहोत.","आमच्या मोफत आरोग्यसेवा वर्षातील ३६५ दिवस, चोवीस तास सुरू असतात, ज्यामुळे नागरिकांना गरजेच्या वेळी वैद्यकीय सेवा उपलब्ध होण्यास मदत होते.","आम्ही आमच्या संस्थापक श्री. निलेश भगवान सांबरे यांचे वडील श्री. भगवान महादेव सांबरे यांच्या सन्मानार्थ नामकरण केलेली तीन मोफत मल्टिस्पेशालिटी रुग्णालये चालवतो. झडपोली (पालघर), शहापूर (ठाणे) आणि रत्नागिरी शहर येथे स्थित या प्रत्येक रुग्णालयात १३० हून अधिक खाटा असून, उपचार, शस्त्रक्रिया, निदान चाचण्या आणि औषधांसह चोवीस तास वैद्यकीय सेवा विनामूल्य उपलब्ध आहेत."]},{h:"मोफत झडपोली रुग्णालय, पालघर",p:["दहा वर्षांहून अधिक काळ प्रामुख्याने आदिवासी भागाची सेवा करणारे आमचे मोफत झडपोली रुग्णालय, अन्यथा उपचारांपासून वंचित राहू शकणाऱ्या समाजघटकांपर्यंत आवश्यक आरोग्यसेवा पोहोचवते. येथे 50 लाखांहून अधिक लोकांनी मोफत वैद्यकीय सेवा घेतली आहे.","रुग्णालयात दररोज साधारणपणे पुढील सेवा दिल्या जातात:"],l:["100+ एक्स-रे तपासण्या","100+ सोनोग्राफी तपासण्या","100+ दंत तपासण्या","25+ मोतीबिंदू शस्त्रक्रिया","10+ इतर शस्त्रक्रिया"],p2:["आर्थिकदृष्ट्या दुर्बल आणि दुर्लक्षित घटकांना आवश्यक वैद्यकीय सेवा उपलब्ध करून देण्यावर रुग्णालयाचा भर आहे. निदान तपासण्या, दंतसेवा आणि शस्त्रक्रिया एकाच छताखाली देऊन ते आरोग्यसेवेच्या विविध पैलूंना स्पर्श करते.","वेळेवर वैद्यकीय लक्ष आणि योग्य निदान सुविधा आजार ओळखण्यात व रुग्णांना आवश्यक उपचार मिळवून देण्यात महत्त्वाची भूमिका बजावतात. दुर्गम आदिवासी भागातील लोकांसाठी अशा सुविधा उपचार घेण्यातील अडचणी कमी करू शकतात.","सातत्यपूर्ण आरोग्य उपक्रमांद्वारे जिजाऊ आरोग्य जागरूकता वाढवणे, वेळेवर उपचारांना प्रोत्साहन देणे आणि व्यक्ती-कुटुंबांच्या कल्याणाला साहाय्य करणे हे उद्दिष्ट ठेवते.","रुग्णालयीन चौकशीसाठी कॉल करा: 9921892219"]},{h:"मोफत शहापूर क्रिस्टल केअर रुग्णालय, ठाणे",p:["आमचे मोफत शहापूर क्रिस्टल केअर रुग्णालय कर्करोग शस्त्रक्रिया, अँजिओग्राफी, अँजिओप्लास्टी आणि मणक्याच्या शस्त्रक्रियेसह विशेष वैद्यकीय सेवा देते.","सततच्या उपचारांची गरज असलेल्या रुग्णांसाठी मोफत डायलिसिस केंद्रही आहे.","सामान्य दिवशी रुग्णालयात पुढील गोष्टी केल्या जातात:"],l:["100+ सोनोग्राफी तपासण्या","25+ मोतीबिंदू शस्त्रक्रिया","20+ शस्त्रक्रिया"],p2:["आर्थिक अडचणींमुळे प्रगत उपचारांपासून वंचित राहू शकणाऱ्या व्यक्ती आणि कुटुंबांना विशेष वैद्यकीय सेवा सुलभ करणे हे रुग्णालयाचे ध्येय आहे. निदानापासून विशेष शस्त्रक्रियांपर्यंतच्या सेवा विविध आरोग्य गरजा भागवतात.","डायलिसिस सुविधा नियमित व सततचे उपचार घेणाऱ्या रुग्णांना महत्त्वाचा आधार देते. आरोग्य केंद्रातच अशा सेवा मिळाल्याने रुग्णांना योग्य काळजी घेणे आणि उपचारांच्या गरजा सांभाळणे सोपे होते.","या सुविधांमधून जिजाऊ रुग्णांचे कल्याण आणि सर्वसमावेशक आरोग्यसेवेवर भर देत, परिसरातील नांगरिकांपर्यंत वैद्यकीय साहाय्य पोहोचवते."]},{h:"मोफत रत्नागिरी रुग्णालय",p:["आमचे मोफत रत्नागिरी रुग्णालय कर्करोग शस्त्रक्रिया, अँजिओग्राफी, अँजिओप्लास्टी, मणक्याची शस्त्रक्रिया आणि डायलिसिससह विशेष सेवा देते.","सामान्य दिवशी रुग्णालयात पुढील गोष्टी केल्या जातात:"],l:["50+ सोनोग्राफी तपासण्या","25+ मोतीबिंदू शस्त्रक्रिया","20+ शस्त्रक्रिया"],p2:["रत्नागिरी आणि परिसरातील व्यक्ती व कुटुंबांना विशेष आरोग्य सेवा सुलभ करण्यास रुग्णालय बांधील आहे. निदान सुविधा, प्रगत शस्त्रक्रिया आणि डायलिसिस एकाच छताखाली देऊन ते विविध वैद्यकीय गरजा भागवते.","वेळेवर निदान आणि योग्य उपचार आजार नियंत्रणात ठेवण्यासाठी व रुग्णांचे जीवनमान सुधारण्यासाठी आवश्यक आहेत. विशेष उपचार शोधणाऱ्या कुटुंबांच्या अडचणी, विशेषतः आर्थिक मर्यादांमुळे पर्याय कमी असताना, आर्थिक भार व अडचणी कमी करणे हा या सुविधांचा उद्देश आहे.","आपल्या मोफत आरोग्य उपक्रमांद्वारे जिजाऊ रुग्णांच्या गरजा आणि समाजाचे कल्याण केंद्रस्थानी ठेवून आवश्यक व विशेष वैद्यकीय सेवांची उपलब्धता वाढवण्यासाठी कार्यरत आहे.","रुग्णालयीन चौकशीसाठी कॉल करा: 7208612222"]},{h:"मोफत मोतीबिंदू उपचार",p:["आम्ही मोतीबिंदूच्या रुग्णांना औषधे, शस्त्रक्रिया आणि चष्मे मोफत उपलब्ध करून देतो. त्यामुळे त्यांच्यावर कोणताही अतिरिक्त आर्थिक भार न पडता त्यांना आवश्यक उपचारांसह पुन्हा स्पष्ट दृष्टी मिळते.","मोतीबिंदूमुळे व्यक्तीची दृष्टी, स्वावलंबन आणि दैनंदिन कामे करण्याची क्षमता लक्षणीयरित्या प्रभावित होऊ शकते. वेळेवर वैद्यकीय लक्ष आणि योग्य शस्त्रक्रियेने दृष्टी परत मिळून जीवनमान सुधारू शकते. खर्चामुळे अडचणीत असणाऱ्यांना आवश्यक उपचार सुलभ करणे हा जिजाऊचाच्या या उपक्रमाचा उद्देश आहे.","शस्त्रक्रियेसोबत औषधे आणि चष्मे दिल्याने उपचार रुग्णांच्या आरोग्याच्या महत्त्वाच्या बाबी सांभाळल्या जातात. विशेष वैद्यकीय सेवा मर्यादित असलेल्या दुर्बल व्यक्ती आणि समुदायांसाठी सुलभ नेत्रसेवेचे महत्त्व हा उपक्रम दर्शवतो.","उपचारातील आर्थिक अडथळे कमी करून जिजाऊ गरजूंना उत्तम दृष्टी, अधिक स्वावलंबन आणि चांगल्या आरोग्यासाठी साहाय्य करत आहे"]},{h:"मोफत जिजाऊ आरोग्य दवाखाने",p:["ज्या ठिकाणी कुटुंबांना खासगी डॉक्टरचा खर्च परवडत नाही किंवा सरकारी रुग्णालयांत डॉक्टरच नसतात, तिथे अनेक रुग्ण आजार गंभीर होईपर्यंत उपचार टाळतात. आम्ही 100+ डॉक्टरांसह 50+ मोफत जिजाऊ दवाखाने चालवतो, जिथे रुग्णांवर एक रुपयाही न घेता उपचार होतात. आतापर्यंत 25,000+ रुग्णांवर उपचार झाले असून 50,000+ आरोग्य तपासण्या झाल्या आहेत.","वेळेवर वैद्यकीय मदत मिळणे आजार गंभीर होण्यापासून रोखण्यासाठी आवश्यक आहे. मोफत आरोग्य दवाखान्यांच्या जाळ्यातून जिजाऊ मूलभूत वैद्यकीय सेवा समाजाच्या जवळ आणते, विशेषतः आर्थिक व भौगोलिक अडथळे असलेल्या भागांत.","या दवाखान्यांत रुग्णांना सल्ला शुल्काची चिंता न करता वैद्यकीय सल्ला, आरोग्य तपासणी आणि योग्य उपचार मिळतात. नियमित आरोग्य निरीक्षण आणि आजारांचे लवकर निदान यांचे महत्त्वही हा उपक्रम अधोरेखित करतो.","समाजस्तरावर आरोग्यसेवा अधिक सुलभ करून जिजाऊ आरोग्य सेवांतील विषमता कमी करण्यासाठी आणि ग्रामीण व वंचित लोकांचे आरोग्य सुधारण्यासाठी कार्यरत आहे.","कॉल करा 8805200520."]},{h:"जिजाऊची मोफत रुग्णवाहिका सेवा",p:["वैद्यकीय आपत्कालीन परिस्थितीत वेळेवर मिळणारी मदत निर्णायक ठरू शकते. चोवीस तास कार्यरत असलेल्या ३५ मोफत रुग्णवाहिकांच्या माध्यमातून जिजाऊ संस्था आर्थिक परिस्थितीचा विचार न करता गरजूंपर्यंत आपत्कालीन रुग्णवाहिका सेवा पोहोचवण्याचा प्रयत्न करते.","आतापर्यंत ३०,००० हून अधिक रुग्णांना मदत करणारी आमची रुग्णवाहिका सेवा कोकण आणि आसपासच्या भागांतील प्रमुख ठिकाणी कार्यरत आहे. जिजाऊची मोफत रुग्णवाहिका सेवा प्रत्येक क्षण महत्त्वाचा असताना रुग्णांना वैद्यकीय सुविधांपर्यंत पोहोचण्यास मदत करते.","आमच्या रुग्णवाहिका खालील ठिकाणी तैनात आहेत:","टिटवाळा, ठाणे (२), कल्याण, बदलापूर, बोईसर, जव्हार, राजापूर, अंबाडी, विक्रमगड, वाडा, रत्नागिरी (४), पालघर (२), लांजा, डहाणू, कसारा, सिंधुदुर्ग (२), रायगड (२), नालासोपारा, भिवंडी, शहापूर (३), झडपोली (३), सफाळे, मुरबाड आणि मोखाडा.","9689148614"]},{h:"भविष्यातील वाटचाल",p:["कोकणातील प्रत्येक दुर्गम तालुक्यात मोफत दवाखाना सुरू करण्याचे आमचे ध्येय आहे."]}]}},education:{en:{t:"Education",s:[{h:"Sheltering Dreams, Opening Doors!",p:["In many remote villages, CBSE and English-medium education has remained out of reach for low-income families. We run 10 free CBSE English-medium schools to ensure that a child’s educational opportunities are not limited by their family’s financial circumstances.","Education is free; dreams are limitless."]},{h:"Free CBSE English-medium schools",p:["We operate 10 free CBSE English-medium schools named ‘Sou. Bhavnadevi Bhagwan Sambare CBSE International School’ across Brahmanpada, Gothghar, Dolkhamb, Zadpoli, Khodala, Chalatvad, Ambadi, Zap, Mokhada, and Kasara in Palghar District. More than 20,000 students have benefited from our educational initiatives.","For children who have lost their parents or come from families facing severe financial hardship, our schools offer more than education. Through residential facilities and a supportive learning environment, they provide a place to live, learn, and grow, much like a gurukul.","Students have access to a range of facilities and services free of charge, including:"],l:["School bus transportation","Notebooks and textbooks","Modern science laboratories","Well-equipped computer rooms","Residential facilities & more"]},{h:"35 Lakhs+ Free Notebooks Distribution",p:["We also support students’ learning needs through free notebook distribution initiatives, with more than 35 lakh notebooks distributed every year in all 5 districts of the Konkan region.","From Class 9 onwards, students can also prepare for JEE and NEET entrance examinations with guidance from teachers with IIT backgrounds, helping them work towards future opportunities in higher education, completely free.","Access to essential educational resources plays an important role in ensuring that students can continue their studies without unnecessary financial difficulties. Through its notebook distribution initiative, Jijau aims to reduce the burden of educational expenses on families and help students participate more actively in their academic activities.","Alongside this support, the provision of free JEE and NEET preparation creates opportunities for students to strengthen their academic foundations and prepare for competitive entrance examinations. Guidance from teachers with IIT backgrounds helps students gain exposure to the preparation process and understand the academic requirements of these examinations.","These initiatives reflect Jijau’s commitment to making quality educational support accessible to students, irrespective of their economic background, and encouraging them to pursue higher education with confidence."]},{h:"Free coaching classes",p:["We provide free coaching classes for students in Classes 5 to 10, helping them strengthen their academic foundations and build confidence in their studies. More than 15,000 students have benefited from this initiative.","These coaching classes aim to provide students with additional academic guidance and support beyond their regular classroom learning. By focusing on strengthening subject knowledge, improving conceptual understanding and addressing individual learning difficulties, the initiative helps students approach their studies with greater clarity.","Access to supplementary education can be particularly valuable for students whose families may not be able to afford private tuition. Through this initiative, Jijau seeks to create a supportive learning environment where students can improve their academic performance, develop effective study habits and build the confidence needed to progress in their educational journey.","The programme reflects the institution’s continued commitment to making educational opportunities more accessible and supporting students in achieving their academic goals."]},{h:"Free Residential school for children with disabilities",p:["Located in Zadpoli, Palghar district, our free residential school provides more than 405 children with disabilities access to education, healthcare, and accommodation at no cost.","Beyond education, we strive to create a supportive environment where students can develop essential skills, build confidence, and prepare for greater independence and future opportunities. The school’s alumni include 11 individuals who have secured administrative positions and five who have joined IDBI Bank, reflecting the opportunities that education can help unlock.","Through individual attention, inclusive education and continuous encouragement, the school aims to recognise every child’s potential. It seeks to equip students with the knowledge, life skills and confidence needed to participate meaningfully in society and pursue independent futures.","Residential school enquiries: 8390310710"]},{h:"Free Career Guidance Camps",p:["We organise free career guidance camps for more than 50,000 students every year, helping them understand career options, explore higher education pathways, learn about competitive examinations, and make informed decisions about their futures.","These camps aim to bridge the information gap that often prevents students from identifying suitable educational and professional opportunities. Through career-oriented guidance, students gain a better understanding of different academic streams, professional courses and the skills required for various career paths.","The initiative also encourages students to explore opportunities beyond conventional career choices and make decisions based on their interests, abilities and aspirations. By providing access to relevant career information and guidance at an important stage of their education, Jijau seeks to help students plan their futures with greater clarity and confidence."]},{h:"50+ New CBSE Schools.",p:["A Brighter Future for Every Child.","We aspire to expand access to quality education by establishing 50+ new CBSE schools in Maharashtra, bringing more children within reach of free, English-medium international education and opening doors to greater opportunities for the future.","Education enquiries: 9921892219"]}]},mr:{t:"शिक्षण",s:[{h:"स्वप्नांना आधार, संधींना नवी दिशा!",p:["कोकणातील अनेक दुर्गम गावांमध्ये आर्थिकदृष्ट्या दुर्बल कुटुंबांतील मुलांसाठी सीबीएसई आणि इंग्रजी माध्यमातील शिक्षण आजही आवाक्याबाहेर आहे. मुलांच्या शिक्षणाच्या संधी त्यांच्या कुटुंबाच्या आर्थिक परिस्थितीमुळे मर्यादित राहू नयेत, यासाठी आम्ही 10 मोफत सीबीएसई इंग्रजी माध्यमाच्या शाळा चालवतो.","शिक्षण मोफत, स्वप्नांना मात्र मर्यादा नाहीत!"]},{h:"मोफत सीबीएसई इंग्रजी माध्यमाच्या शाळा",p:["पालघर जिल्ह्यातील ब्राह्मणपाडा, गोठेघर, डोळखांब, झडपोली, खोडाळा, चालतवड, आंबाडी, झाप, मोखाडा आणि कसारा येथे आम्ही ‘सौ. भावनादेवी भगवान सांबरे सीबीएसई इंटरनॅशनल स्कूल’ या नावाने 10 मोफत सीबीएसई इंग्रजी माध्यमाच्या शाळा चालवतो. आमच्या शैक्षणिक उपक्रमांचा आजवर 20,000 हून अधिक विद्यार्थ्यांना लाभ झाला आहे.","ज्या मुलांनी आपले आई-वडील गमावले आहेत किंवा ज्यांची कुटुंबे अत्यंत हलाखीच्या आर्थिक परिस्थितीतून जात आहेत, अशा मुलांसाठी आमच्या शाळा केवळ शिक्षणाचे केंद्र नाहीत, तर त्यापलीकडे जाऊन आधार देणारे व्यासपीठ आहेत. निवासी सुविधा आणि पोषक शैक्षणिक वातावरणाच्या माध्यमातून गुरुकुलाप्रमाणेच मुलांना राहण्यासाठी, शिकण्यासाठी आणि सर्वांगीण विकासासाठी अनुकूल वातावरण उपलब्ध करून दिले जाते.","विद्यार्थ्यांना खालील सुविधा व सेवा पूर्णपणे मोफत उपलब्ध करून दिल्या जातात:"],l:["शालेय बस वाहतूक सुविधा","वह्या आणि पाठ्यपुस्तके","आधुनिक विज्ञान प्रयोगशाळा","सुसज्ज संगणक कक्ष","निवासी सुविधा आणि इतर आवश्यक सोयी"]},{h:"35 लाख+ मोफत वह्या वाटप",p:["मोफत वह्या वाटप उपक्रमातून आम्ही विद्यार्थ्यांच्या शिक्षणाच्या गरजांना हातभार लावतो; कोकणातील सर्व 5 जिल्ह्यांत दरवर्षी 35 लाखांहून अधिक वह्या वाटल्या जातात.","इयत्ता 9 वीपासून आयआयटी पार्श्वभूमीच्या शिक्षकांच्या मार्गदर्शनाखाली विद्यार्थी JEE व NEET प्रवेश परीक्षांची तयारी पूर्णपणे मोफत करू शकतात, उच्च शिक्षणाच्या भावी संधींसाठी.","आवश्यक शैक्षणिक साधने मिळाल्यास विद्यार्थी अनावश्यक आर्थिक अडचणींविना शिक्षण सुरू ठेवू शकतात. वह्या वाटप उपक्रमातून जिजाऊ कुटुंबांवरील शैक्षणिक खर्चाचा भार कमी करून विद्यार्थ्यांना शैक्षणिक उपक्रमांत अधिक सक्रिय सहभागी होण्यास मदत करते.","या मदतीसोबत मोफत JEE व NEET तयारीमुळे विद्यार्थ्यांना शैक्षणिक पाया मजबूत करून स्पर्धात्मक प्रवेश परीक्षांची तयारी करण्याची संधी मिळते. IIT पार्श्वभूमीच्या शिक्षकांच्या मार्गदर्शनाने त्यांना तयारी प्रक्रियेची ओळख होते आणि परीक्षांच्या शैक्षणिक आवश्यकता समजतात.","आर्थिक पार्श्वभूमी कोणतीही असो, विद्यार्थ्यांना दर्जेदार शैक्षणिक मदत सुलभ करण्याची आणि त्यांना आत्मविश्वासाने उच्च शिक्षण घेण्यास प्रेरित करण्याची जिजाऊची बांधिलकी या उपक्रमांतून आहे."]},{h:"मोफत शिकवणी वर्ग",p:["आम्ही इयत्ता 5 ते 10 च्या विद्यार्थ्यांसाठी मोफत शिकवणी वर्ग घेतो, ज्यामुळे त्यांचा शैक्षणिक पाया मजबूत होतो आणि अभ्यासातला आत्मविश्वास वाढतो. 15,000 हून अधिक विद्यार्थ्यांना याचा लाभ झाला आहे.","या शिकवणी वर्गांचा उद्देश नियमित वर्गाबाहेर विद्यार्थ्यांना अतिरिक्त शैक्षणिक मार्गदर्शन व आधार देणे आहे. विषयज्ञान बळकट करणे, संकल्पना समजावणे आणि वैयक्तिक शैक्षणिक अडचणी सोडवणे यावर भर देऊन उपक्रम विद्यार्थ्यांना अधिक प्रभावीपणे अभ्यास करण्यास मदत करतो.","खासगी शिकवणी परवडत नसलेल्या कुटुंबांतील विद्यार्थ्यांसाठी पूरक शिक्षण विशेष उपयुक्त ठरते. या उपक्रमातून जिजाऊ असे पोषक शैक्षणिक वातावरण निर्माण करू इच्छिते, जिथे विद्यार्थी गुणवत्ता सुधारू शकतात, अभ्यासाच्या चांगल्या सवयी लावू शकतात आणि शैक्षणिक प्रवासात पुढे जाण्याचा आत्मविश्वास मिळवू शकतात.","शैक्षणिक संधी अधिक सुलभ करण्याची आणि विद्यार्थ्यांना त्यांची शैक्षणिक ध्येये गाठण्यात साथ देण्याची जिजाऊ संस्थेची सातत्यपूर्ण बांधिलकी आहे."]},{h:"दिव्यांग मुलांसाठी मोफत निवासी शाळा",p:["पालघर जिल्ह्यातील झडपोली येथील आमची दिव्यांग मुलांसाठी कार्यरत असलेली मोफत निवासी शाळा 405 हून अधिक दिव्यांग मुलांना शिक्षण, आरोग्यसेवा आणि निवास विनामूल्य उपलब्ध करून देते.","शिक्षणापलीकडे, विद्यार्थ्यांना आवश्यक कौशल्ये, आत्मविश्वास आणि स्वावलंबन व भावी संधींसाठी तयारी करता येईल, असे पोषक वातावरण देण्याचा आमचा प्रयत्न आहे. शाळेच्या माजी विद्यार्थ्यांपैकी 11 जण प्रशासकीय पदांवर, तर पाच जण IDBI बँकेत रुजू झाले आहेत; शिक्षणातून संधी खुल्या होतात, हे यातून आम्ही सिद्ध केले आहे.","वैयक्तिक लक्ष, सर्वसमावेशक शिक्षण आणि सततच्या प्रोत्साहनातून शाळा प्रत्येक दिव्यांग मुलातील क्षमता ओळखू पाहते. समाजात अर्थपूर्ण सहभाग आणि स्वतंत्र भविष्य घडविण्यासाठी लागणारे ज्ञान, जीवनकौशल्ये व आत्मविश्वास विद्यार्थ्यांमध्ये रुजविणे हे आमचे ध्येय आहे.","Residential school enquiries: 8390310710"]},{h:"मोफत करिअर मार्गदर्शन शिबिरे",p:["आम्ही दरवर्षी 50,000 हून अधिक विद्यार्थ्यांसाठी मोफत करिअर मार्गदर्शन शिबिरे राबवितो, ज्यातून त्यांना करिअरचे पर्याय, उच्च शिक्षणाच्या वाटा आणि स्पर्धा परीक्षांची माहिती मिळून भविष्यासाठी सुयोग्य निर्णय घेता येतात.","योग्य शैक्षणिक व व्यावसायिक संधी ओळखण्यापासून विद्यार्थ्यांना रोखणारी माहितीची दरी भरून काढणे हा या शिबिरांचा उद्देश आहे. करिअरकेंद्री मार्गदर्शनातून विद्यार्थ्यांना विविध शाखा, व्यावसायिक अभ्यासक्रम आणि निरनिराळ्या करिअरसाठीची कौशल्ये समजतात.","पारंपरिक करिअर निवडींपलीकडील संधी शोधण्यास आणि आवड, क्षमता व आकांक्षांनुसार निर्णय घेण्यास हा उपक्रम प्रोत्साहन देतो. शिक्षणाच्या महत्त्वाच्या टप्प्यावर योग्य माहिती व मार्गदर्शन देऊन जिजाऊ विद्यार्थ्यांना अधिक स्पष्टतेने आणि आत्मविश्वासाने भविष्य आखण्यास मदत करते."]},{h:"५० हून अधिक नवीन CBSE शाळा",p:["प्रत्येक मुलासाठी उज्ज्वल भविष्य!","महाराष्ट्रात ५० हून अधिक नवीन CBSE शाळा सुरू करून अधिकाधिक विद्यार्थ्यांपर्यंत दर्जेदार शिक्षण पोहोचवण्याचे आमचे ध्येय आहे. यामुळे अधिकाधिक मुलांना मोफत, इंग्रजी माध्यमातील आंतरराष्ट्रीय दर्जाचे शिक्षण मिळेल आणि त्यांच्या उज्ज्वल भविष्यासाठी नव्या संधींची दारे खुली होतील.","Education enquiries: 9921892219"]}]}},careers:{en:{t:"Careers and Competitive Exams",s:[{h:"Let poverty never limit your ambition. Fight for your dreams, Jijau stands with you.",p:["Talent and ambition are found everywhere, but access to the right guidance, resources and learning spaces is not. For many young people, financial constraints stand between their aspirations and a promising future.","At Jijau Sanstha, we are working to bridge this gap through free libraries, competitive examination preparation centres, and police and army recruitment training academies. These initiatives provide aspiring candidates with the space, guidance and support they need to prepare for opportunities in public service."]},{h:"Free Jijau libraries",p:["Every child deserves a quiet, supportive space to study and grow. Yet, for many students, limited space at home and distracting surroundings can make focused learning difficult.","To bridge this gap, Jijau Sanstha operates 54 free libraries across Palghar, Thane, Ratnagiri and Raigad districts. These libraries provide students with a dedicated learning environment where they can study, prepare for competitive examinations and work towards their aspirations, without the burden of library fees."]},{h:"Free Jijau UPSC-MPSC Training Centres",p:["For many aspiring candidates, the dream of joining the civil services is often held back by the cost of quality coaching and access to proper guidance. Jijau Sanstha aims to bridge this gap through 54 free UPSC-MPSC training centres across Palghar, Thane and Ratnagiri.","These centres provide aspiring candidates with guidance and preparation support to help them pursue careers in public service and contribute to society.","Through these centres, Jijau seeks to make competitive examination preparation more accessible to students from economically disadvantaged backgrounds. The initiative focuses on creating opportunities for deserving aspirants who have the determination to pursue civil services but may lack access to organised coaching facilities.","With appropriate academic guidance and preparation support, candidates can develop a better understanding of the examination process and its requirements. The centres encourage disciplined study habits, consistent preparation and a deeper awareness of public administration and governance.","They also aim to build confidence among aspirants and motivate them to pursue their ambitions. By extending free UPSC and MPSC coaching support, Jijau works towards reducing educational barriers and encouraging greater participation in public service."]},{h:"Government Officers Created",p:["More than 4,000 dedicated students from Jijau’s free training academies have successfully cracked competitive exams and secured prestigious government positions.","This milestone reflects the opportunities created through sustained guidance, preparation, and support.","Call us: 9325877687","Beyond these achievements, the success of these candidates serves as an inspiration for other students aspiring to enter government services. Their journeys demonstrate the importance of consistent preparation, access to proper guidance and determination towards achieving academic and professional goals.","Through its free competitive examination training initiatives, Jijau seeks to make civil service preparation accessible to students from diverse economic backgrounds. The institution aims to encourage more young aspirants to explore opportunities in government administration and public service. Each successful candidate represents an opportunity to contribute to society through responsible public service and administration."]},{h:"Free Police and Army Pre-Recruitment Academies",p:["For many young aspirants, joining the police or armed forces is more than a career goal, it is an opportunity to serve the nation. However, access to proper training and guidance can often be a challenge.","To make these opportunities more accessible, Jijau Sanstha operates 36 free pre-recruitment training academies for aspiring police and army personnel.","With centres across locations including Zadpoli, Wada, Mokhada, Jawhar, Kasara, Murbad, Shahapur, Thane, Ratnagiri and Lanja, Jijau provides young candidates with the training and preparation support needed to pursue careers in uniformed services.","These academies aim to help candidates prepare for the physical fitness requirements, discipline and selection processes associated with police and military recruitment.","Through structured preparation and regular practice, aspiring candidates get an opportunity to develop their physical capabilities, confidence and readiness for recruitment examinations.","By providing free pre-recruitment training, Jijau encourages young people to pursue their aspirations of serving the nation and contributing to public safety and national security."]},{h:"Empowering Aspirants. Strengthening the Nation.",p:["8,000+ candidates have secured positions in the Maharashtra Police, Forest Department, Fire Service and Army.","150+ candidates have been selected for the Indian Army, Border Security Force (BSF) and Central Reserve Police Force (CRPF).","Call us: 70834 54777","Through its recruitment training initiatives, Jijau aims to help young aspirants turn their ambition of serving the nation into reality. These opportunities encourage youth to pursue careers in uniformed services with dedication, discipline and confidence.","The initiative seeks to make preparation support accessible to candidates who may face financial challenges in accessing private training. It also highlights the importance of physical fitness, perseverance and commitment throughout the recruitment journey.","Successful candidates become an inspiration for other young people from their communities. Their achievements reflect the value of consistent effort and access to the right guidance. By supporting aspiring candidates, Jijau continues to encourage youth participation in public service and national security."]},{h:"Free Jijau Computer classes and skills centres",p:["Access to education and practical skills can open doors to better opportunities. With this belief, Jijau Sanstha provides free computer education, MPSC examination guidance and library facilities in Konkan region.","At Wada, Jijau’s Industrial Training Institute (ITI) extends these opportunities further, offering computer education, MPSC training and library facilities, along with a range of vocational and skill-development courses.","Through these initiatives, Jijau aims to equip students and young people with essential knowledge, practical skills and learning resources to pursue their educational and career aspirations.","Learn today. Build skills. Shape a better Maharashtra.","These centres aim to make digital literacy and skill-based learning accessible to students and youth across the Konkan region.","By combining computer education with competitive examination guidance and vocational training, Jijau encourages learners to develop skills relevant to education and employment.","The initiative seeks to build confidence, promote self-reliance and help young people prepare for emerging opportunities."]}]},mr:{t:"करिअर आणि स्पर्धा परीक्षा",s:[{h:"गरिबीला तुमच्या महत्त्वाकांक्षेच्या आड कधीही येऊ देऊ नका. तुमच्या स्वप्नांसाठी संघर्ष करा, जिजाऊ तुमच्या पाठीशी आहे.",p:["प्रतिभा आणि महत्त्वाकांक्षा सर्वत्र असतात; मात्र योग्य मार्गदर्शन, संसाधने आणि अभ्यासासाठी आवश्यक सुविधा सर्वांनाच उपलब्ध होतात असे नाही. अनेक तरुणांसाठी आर्थिक अडचणी त्यांच्या आकांक्षा आणि उज्ज्वल भविष्याच्या वाटेत अडथळा ठरतात.","जिजाऊ संस्थेच्या माध्यमातून आम्ही मोफत अभ्यासिका, स्पर्धा परीक्षा पूर्वतयारी केंद्रे तसेच पोलीस व सैन्य भरतीपूर्व प्रशिक्षण अकॅडमी यांच्या माध्यमातून ही दरी भरून काढण्याचा प्रयत्न करत आहोत. या उपक्रमांमुळे सार्वजनिक सेवेत संधी मिळवू इच्छिणाऱ्या उमेदवारांना तयारीसाठी आवश्यक जागा, मार्गदर्शन आणि पाठबळ उपलब्ध होते."]},{h:"जिजाऊच्या मोफत अभ्यासिका",p:["प्रत्येक विद्यार्थ्याला अभ्यास आणि प्रगतीसाठी शांत व पोषक वातावरण मिळायला हवे. मात्र, अनेक विद्यार्थ्यांसाठी घरातील मर्यादित जागा आणि आजूबाजूचे विचलित करणारे वातावरण यामुळे एकाग्रतेने अभ्यास करणे कठीण होते.","ही उणीव भरून काढण्यासाठी जिजाऊ संस्था पालघर, ठाणे, रत्नागिरी आणि रायगड जिल्ह्यांमध्ये ५४ मोफत अभ्यासिका चालवते. या अभ्यासिकांमध्ये विद्यार्थ्यांना समर्पित अभ्यासाचे वातावरण उपलब्ध करून दिले जाते, जिथे ते ग्रंथालय शुल्काचा कोणताही भार न घेता अभ्यास करू शकतात, स्पर्धा परीक्षांची तयारी करू शकतात आणि आपल्या ध्येयपूर्तीसाठी प्रयत्न करू शकतात."]},{h:"मोफत जिजाऊ UPSC-MPSC प्रशिक्षण केंद्रे",p:["अनेक इच्छुक उमेदवारांचे नागरी सेवेत जाण्याचे स्वप्न दर्जेदार कोचिंगचा खर्च आणि योग्य मार्गदर्शनाअभावी अडते. पालघर, ठाणे आणि रत्नागिरीतील 54 मोफत UPSC-MPSC प्रशिक्षण केंद्रांद्वारे जिजाऊ संस्था ही दरी भरून काढू पाहते.","ही केंद्रे इच्छुक उमेदवारांना मार्गदर्शन व तयारीसाठी साहाय्य देतात, जेणेकरून ते लोकसेवेत करिअर करून समाजासाठी योगदान देऊ शकतील.","या केंद्रांतून जिजाऊ आर्थिकदृष्ट्या दुर्बल घटकांतील विद्यार्थ्यांना स्पर्धा परीक्षांची तयारी सुलभ करू इच्छिते. नागरी सेवेसाठी जिद्द असूनही उत्कृष्ट कोचिंग न मिळणाऱ्या पात्र उमेदवारांसाठी संधी निर्माण करण्यावर उपक्रमाचा भर आहे.","योग्य शैक्षणिक मार्गदर्शन व तयारीच्या साहाय्याने उमेदवारांना परीक्षा प्रक्रिया आणि तिच्या गरजा अधिक चांगल्या समजतात. केंद्रे शिस्तबद्ध अभ्यास, सातत्यपूर्ण तयारी आणि सार्वजनिक प्रशासन व शासनाची सखोल जाणीव वाढवतात.","उमेदवारांमध्ये आत्मविश्वास निर्माण करून त्यांना ध्येयपूर्तीसाठी प्रेरित करणे हाही उद्देश आहे. मोफत UPSC व MPSC कोचिंगद्वारे जिजाऊ विद्यार्थ्यांचे शैक्षणिक अडथळे कमी करून लोकसेवेतील सहभाग वाढवण्यासाठी कार्यरत आहे."]},{h:"घडलेले शासकीय अधिकारी",p:["जिजाऊच्या मोफत प्रशिक्षण अकादमींमधील 4,000 हून अधिक जिद्दी विद्यार्थ्यांनी स्पर्धा परीक्षा उत्तीर्ण करून प्रतिष्ठित सरकारी पदे मिळवली आहेत.","सततच्या मार्गदर्शन, तयारी आणि साहाय्यातून निर्माण झालेल्या संधी या टप्प्यातून दिसतात.","कॉल करा: 9325877687","या यशापलीकडे, या उमेदवारांचे यश सरकारी सेवेत जाऊ इच्छिणाऱ्या इतर विद्यार्थ्यांना प्रेरणा देते. त्यांचा प्रवास सातत्यपूर्ण तयारी, योग्य मार्गदर्शन आणि शैक्षणिक व व्यावसायिक ध्येयांसाठीच्या जिद्दीचे महत्त्व दाखवतो.","मोफत स्पर्धा परीक्षा प्रशिक्षणातून जिजाऊ विविध आर्थिक स्तरांतील विद्यार्थ्यांसाठी नागरी सेवा तयारी सुलभ करू इच्छिते. अधिकाधिक तरुणांनी शासकीय प्रशासन व लोकसेवेतील संधी शोधाव्यात, हा संस्थेचा हेतू आहे. प्रत्येक यशस्वी उमेदवाराने प्रामाणिक लोकसेवेतून समाजासाठी योगदान द्यावे, हे जिजाऊचे स्वप्न आहे."]},{h:"मोफत पोलीस व सैन्य भरतीपूर्व प्रशिक्षण अकादमी",p:["अनेक युवक-युवतींसाठी पोलीस किंवा सशस्त्र दलात भरती होणे हे केवळ करिअरचे ध्येय नाही, तर देशसेवेची संधी आहे. मात्र योग्य प्रशिक्षण व मार्गदर्शन मिळणे अनेकदा आव्हान ठरते.","या संधी सुलभ करण्यासाठी जिजाऊ संस्था पोलीस व सैन्यभरतीच्या उमेदवारांसाठी 36 मोफत भरतीपूर्व प्रशिक्षण अकादमी चालवते.","झडपोली, वाडा, मोखाडा, जव्हार, कसारा, मुरबाड, शहापूर, ठाणे, रत्नागिरी आणि लांजा यांसह विविध ठिकाणच्या केंद्रांतून जिजाऊ तरुणांना गणवेशधारी सेवांतील करिअरसाठी आवश्यक प्रशिक्षण व तयारीचसाठी साहाय्य करते.","पोलीस व सैन्य भरतीशी निगडित शारीरिक क्षमता, शिस्त आणि निवड प्रक्रियेची तयारी करण्यास उमेदवारांना मदत करणे हा या अकादमींचा उद्देश आहे.","नियोजित तयारी आणि नियमित सरावातून उमेदवारांना शारीरिक क्षमता, आत्मविश्वास आणि भरती परीक्षांसाठी सज्ज होण्याची संधी मिळते.","मोफत भरतीपूर्व प्रशिक्षण देऊन जिजाऊ तरुणांना देशसेवा तसेच सार्वजनिक सुरक्षा व राष्ट्रीय सुरक्षेत योगदान देण्याच्या आकांक्षा पूर्ण करण्यास प्रोत्साहन देते."]},{h:"उमेदवार सक्षम. राष्ट्र बळकट.",p:["8,000+ उमेदवार महाराष्ट्र पोलीस, वन विभाग, अग्निशमन सेवा आणि सैन्यात दाखल झाले आहेत.","150+ उमेदवारांची भारतीय सैन्य, सीमा सुरक्षा दल (BSF) आणि केंद्रीय राखीव पोलीस दल (CRPF) मध्ये निवड झाली आहे.","कॉल करा: 70834 54777","भरती प्रशिक्षण उपक्रमांतून जिजाऊ तरुणांना देशसेवेची महत्त्वाकांक्षा प्रत्यक्षात आणण्यास मदत करते. या संधी युवकांना निष्ठा, शिस्त आणि आत्मविश्वासाने गणवेशधारी सेवांत करिअर करण्यास प्रोत्साहित करतात.","खासगी प्रशिक्षण घेताना आर्थिक अडचणी येणाऱ्या उमेदवारांना तयारीचे साहाय्य सुलभ करणे हा उपक्रमाचा हेतू आहे. भरतीच्या प्रवासात शारीरिक तंदुरुस्ती, चिकाटी आणि देशाप्रती बांधिलकीचे महत्त्वही अधोरेखित होण्यास मदत होते.","यशस्वी उमेदवार समाजातील इतर तरुणांसाठी प्रेरणा ठरतात. त्यांना यश हे सातत्यपूर्ण प्रयत्न आणि योग्य मार्गदर्शनामुळेच मिळालेले असते. इच्छुकांना साहाय्य करून जिजाऊ तरुणांचा लोकसेवा व राष्ट्रीय सुरक्षेतील सहभाग वाढवत आहे."]},{h:"मोफत जिजाऊ कॉम्प्युटर वर्ग व कौशल्य केंद्रे",p:["शिक्षण आणि व्यावहारिक कौशल्यांमुळे चांगल्या संधींची दारे उघडतात. याच विश्वासाने जिजाऊ संस्था कोकणात मोफत कॉम्प्युटर शिक्षण, MPSC परीक्षा मार्गदर्शन आणि ग्रंथालय सुविधा मोफत पुरविते.","वाडा येथील जिजाऊच्या औद्योगिक प्रशिक्षण संस्थेत (ITI) कॉम्प्युटर शिक्षण, MPSC प्रशिक्षण, ग्रंथालय तसेच विविध व्यावसायिक व कौशल्य विकास अभ्यासक्रमांद्वारे या संधी आणखी विस्तारल्या आहेत.","या उपक्रमांतून जिजाऊ विद्यार्थी व तरुणांना शैक्षणिक व करिअर घडविण्यासाठी आवश्यक ज्ञान, व्यावहारिक कौशल्ये आणि शिक्षण साधने मोफत उपलब्ध करून देत आहे.","आज शिका. कौशल्ये घडवा. उत्तम महाराष्ट्र घडवा.","कोकण विभागातील विद्यार्थी व तरुणांपर्यंत डिजिटल साक्षरता आणि कौशल्याधारित शिक्षण पोहोचवणे हा या केंद्रांचा उद्देश आहे.","कॉम्प्युटर शिक्षण, स्पर्धा परीक्षा मार्गदर्शन आणि व्यावसायिक प्रशिक्षण एकत्र देऊन जिजाऊ शिक्षार्थ्यांना शिक्षण व रोजगाराशी संबंधित कौशल्ये विकसित करण्यास प्रोत्साहन देते.","आत्मविश्वास वाढवणे, स्वावलंबनाला चालना देणे आणि तरुणांना उदयोन्मुख संधींसाठी तयार करणे हा उपक्रमाचा हेतू आहे."]}]}},women:{en:{t:"Women Empowerment",s:[{h:"Empowered Women. Stronger Families. A Progressive Maharashtra.",p:["When women have access to the right skills, resources and opportunities, they can transform not only their own lives but also the future of their families and communities.","Jijau Sanstha works to strengthen women’s economic independence by providing free skill-development training, livelihood tools and support for self-employment. Through these initiatives, women are encouraged to turn their abilities into sustainable sources of income and build a future on their own terms."]},{h:"Turning Potential into Opportunity!",p:["Jijau has provided free employment-oriented training to more than 1 lakh women, helping them develop practical skills and explore avenues for self-employment.","More than 80,000 women are associated with self-help groups (SHGs), creating opportunities for collective participation, skill development and economic independence.","Free training programmes include:"],l:["Mehendi application","Beauty parlour skills","Personality development","Cake making","Aari Work","Cloth Sewing & more"]},{h:"Free Tools for Livelihood",p:["To help women put their skills into practice and establish independent livelihoods, Jijau has distributed essential equipment for free, including:"],l:["2,900+ sewing machines to women in need","2,700+ flour mills (Gharghantis) to women in need","16+ leaf-plate (Patravali) making machines"],p2:["These resources help women explore home-based enterprises and income-generating activities.","By providing these livelihood tools, Jijau aims to reduce the initial financial barriers faced by women who wish to become self-reliant. The initiative encourages entrepreneurship, economic independence and greater financial stability for women and their families."]},{h:"Honouring Women Who Serve!",p:["The dedication of women working at the grassroots deserves recognition and appreciation. Every year, Jijau honours 10,000+ ASHA workers, healthcare workers and women police personnel by presenting them with Paithani sarees as a token of gratitude for their service to society.","Recognising their contribution. Respecting their dedication. Celebrating their service.","Through this initiative, Jijau seeks to acknowledge the important role women play in strengthening community welfare and public services. Their commitment, hard work and dedication make a meaningful difference in the lives of countless people. This gesture of appreciation reflects the institution’s respect for their contribution and the valuable responsibilities they carry out every day."]},{h:"Looking ahead",p:["Discover Jijau’s women empowerment initiatives and opportunities.","Call us on: 9046635111"]}]},mr:{t:"महिला सक्षमीकरण",s:[{h:"सक्षम महिला. सशक्त कुटुंबे. प्रगत महाराष्ट्र.",p:["महिलांना योग्य कौशल्ये, संसाधने आणि संधी उपलब्ध झाल्यास त्या केवळ स्वतःचे जीवनच नव्हे, तर आपल्या कुटुंबाचे आणि समाजाचे भविष्यही बदलू शकतात.","जिजाऊ संस्था महिलांना मोफत कौशल्य विकास प्रशिक्षण, उपजीविकेसाठी आवश्यक साधने आणि स्वयंरोजगारासाठी सहाय्य उपलब्ध करून देत त्यांचे आर्थिक स्वावलंबन बळकट करण्यासाठी कार्यरत आहे. या उपक्रमांद्वारे महिलांना आपल्या कौशल्यांचे शाश्वत उत्पन्नाच्या साधनांमध्ये रूपांतर करण्यासाठी आणि स्वतःच्या अटींवर भविष्य घडविण्यासाठी प्रोत्साहित केले जाते."]},{h:"क्षमतेचे संधीत रूपांतर!",p:["जिजाऊने १ लाखांहून अधिक महिलांना मोफत रोजगाराभिमुख प्रशिक्षण दिले आहे. यामुळे त्यांना व्यावहारिक कौशल्ये विकसित करण्यास आणि स्वयंरोजगाराच्या संधी शोधण्यास मदत झाली आहे.","८०,००० हून अधिक महिला बचत गटांशी (SHGs) जोडल्या गेल्या आहेत. यामुळे सामूहिक सहभाग, कौशल्य विकास आणि आर्थिक स्वावलंबनाच्या संधी निर्माण होत आहेत.","मोफत प्रशिक्षण कार्यक्रमांमध्ये समाविष्ट आहेत:"],l:["मेहंदी काढणे","ब्युटी पार्लर कौशल्ये","व्यक्तिमत्त्व विकास","केक बनविणे","आरी वर्क","शिवणकाम आणि इतर कौशल्ये"]},{h:"उपजीविकेसाठी मोफत साधने",p:["महिलांना कौशल्ये प्रत्यक्षात आणता यावीत आणि स्वतंत्र उपजीविका उभी करता यावी, यासाठी जिजाऊने आवश्यक साधने मोफत वाटली आहेत, जसे की:"],l:["2,900+ गरजू महिलांना शिलाई मशीन","2,700+ गरजू महिलांना घरघंटी","16+ पत्रावळी बनवण्याची यंत्रे"],p2:["महिलांना घरगुती उद्योग व उत्पन्न मिळवून देणारे अन्य उद्योग शोधण्यास ही साधने मदत करतात.","ही उपजीविका मिळवून देणारी साधने देऊन आत्मनिर्भर होऊ इच्छिणाऱ्या महिलांच्या सुरुवातीच्या आर्थिक अडचणी कमी करणे हे जिजाऊचे ध्येय आहे. हे उपक्रम उद्योजकता, आर्थिक स्वावलंबन आणि महिला व कुटुंबांच्या आर्थिक स्थैर्याला चालना देत आहेत."]},{h:"सेवा करणाऱ्या महिलांचा सन्मान",p:["तळागाळात काम करणाऱ्या महिलांचे समर्पण कौतुकास पात्र आहे. जिजाऊ दरवर्षी 10,000+ आशा सेविका, आरोग्य कर्मचारी आणि महिला पोलिसांना समाजसेवेबद्दल कृतज्ञता म्हणून पैठणी साडी देऊन सन्मानित करते.","महिलांच्या योगदानाचा गौरव. समर्पणाचा आदर. सेवेचा उत्सव.","या उपक्रमातून समाजकल्याण आणि सार्वजनिक सेवा बळकट करण्यात महिलांच्या महत्त्वाच्या भूमिकेची जिजाऊ दखल घेते. त्यांची निष्ठा, कष्ट आणि समर्पण असंख्य लोकांच्या आयुष्यात फरक घडवतात. या कौतुक सोहळ्याच्या मध्यमातून महिलांच्या योगदानाबद्दल आणि त्या रोज पार पाडत असलेल्या मौल्यवान जबाबदाऱ्यांबद्दल जिजाऊ संस्था त्यांना सलाम करते!"]},{h:"भविष्यातील वाटचाल",p:["जिजाऊतर्फे महिला सक्षमीकरणासाठी राबविण्यात येणाऱ्या उपक्रमांची आणि उपलब्ध संधींची माहिती जाणून घ्या.","Call us on: 9046635111"]}]}},farming:{en:{t:"Agriculture",s:[{h:"Supporting Farmers, Strengthening Rural Livelihoods",p:["For farming families in remote regions, uncertain rainfall, limited market access and seasonal income can make agriculture challenging. Jijau Sanstha works to support farmers through free guidance on agricultural practices and allied activities, helping them explore additional sources of income, make better use of available resources and strengthen their livelihoods.","Stronger Farms. Sustainable Livelihoods. A Prosperous Rural Maharashtra."]},{h:"Areas of Guidance",p:["Jijau provides free guidance across various agricultural and allied sectors, including:"],l:["Dairy Farming: Exploring opportunities to generate supplementary income through dairy activities.","Vegetable Cultivation: Encouraging vegetable cultivation and better utilisation of available farmland.","Animal Husbandry: Guidance on livestock care and allied farming activities.","Year-Round Farming: Exploring cultivation practices that can support agricultural activity across different seasons.","Poultry Farming: Promoting poultry as an additional livelihood opportunity.","Agricultural Development: Guidance on improving farming practices and making productive use of available agricultural resources."]},{h:"Looking ahead",p:["Looking to explore new opportunities for your farm or farming family?","Call us on: 9921892219"]}]},mr:{t:"कृषी",s:[{h:"शेतकऱ्यांना पाठबळ, ग्रामीण उपजीविका अधिक सक्षम",p:["दुर्गम भागांतील शेतकरी कुटुंबांसाठी अनिश्चित पाऊस, बाजारपेठेपर्यंत मर्यादित पोहोच आणि हंगामी उत्पन्न यांमुळे शेती करणे आव्हानात्मक ठरू शकते. जिजाऊ संस्था शेतीविषयक पद्धती आणि संलग्न उपक्रमांबाबत मोफत मार्गदर्शन करून शेतकऱ्यांना सहकार्य करते. यामुळे त्यांना उत्पन्नाचे अतिरिक्त स्रोत शोधण्यास, उपलब्ध संसाधनांचा अधिक चांगल्या प्रकारे वापर करण्यास आणि आपली उपजीविका अधिक सक्षम करण्यास मदत होते.","सक्षम शेती. शाश्वत उपजीविका. समृद्ध ग्रामीण महाराष्ट्र"]},{h:"मोफत मार्गदर्शनाची क्षेत्रे",p:["जिजाऊ शेती व संलग्न क्षेत्रांत मोफत मार्गदर्शन देते, ज्यामुळे शेतकरी उपजीविका बळकट करण्याच्या आणि उपलब्ध संसाधनांचा चांगला वापर करून संधी शोधू शकतात. मुख्य क्षेत्रे:"],l:["दुग्धव्यवसाय: दुग्ध उपक्रमांतून पूरक उत्पन्नाच्या संधींबद्दल मार्गदर्शन.","भाजीपाला लागवड: भाजीपाला लागवड आणि उपलब्ध जमिनीचा चांगला वापर करण्यासाठी प्रोत्साहन.","पशुपालन: पशुधनाची काळजी आणि संलग्न शेती उपक्रमांचे मार्गदर्शन.","बारमाही शेती: विविध हंगामांत शेती चालू ठेवणाऱ्या लागवड पद्धतींबद्दल मार्गदर्शन.","कुक्कुटपालन: कुक्कुटपालनाला अतिरिक्त उपजीविकेची संधी म्हणून चालना.","कृषी विकास: शेती पद्धती सुधारणे आणि उपलब्ध कृषी संसाधनांचा उत्पादक वापर यावर मार्गदर्शन."],p2:["या उपक्रमांतून जिजाऊ शेतकऱ्यांना, विशेषतः अतिरिक्त उत्पन्न शोधणाऱ्यांना, शेतीविषयक ज्ञान आणि व्यावहारिक मार्गदर्शन सुलभ करू इच्छिते. पारंपरिक शेतीला पूरक व उपजीविकेत विविधता आणणारे जोडव्यवसाय शोधण्यास उपक्रम प्रोत्साहन देतो.","विविध शेती पद्धती समजल्यास शेतकऱ्यांना आपली जमीन, संसाधने आणि स्थानिक परिस्थितीला साजेशा संधी ओळखता येतात. दुग्धव्यवसाय, कुक्कुटपालन, भाजीपाला आणि पशुपालनातील मार्गदर्शन ग्रामीण विकासाला चालना देत आहे. उपलब्ध संधींबाबत जागरूकता वाढवून जिजाऊ सुजाण शेतीनिर्णयांना साहाय्य करू इच्छिते.","या प्रयत्नांचा उद्देश शेतकऱ्यांचा आत्मविश्वास वाढवणे, स्वावलंबनाला प्रोत्साहन देणे आणि शाश्वत उपजीविकेच्या संधी निर्माण करणे आहे. शेतकरी कुटुंबांना साहाय्य आणि ग्रामीण समाजाच्या आर्थिक विकासात योगदान देण्यावर जिजाऊ संस्थेचा भर आहे."]},{h:"भविष्यातील वाटचाल",p:["आपल्या शेतीसाठी किंवा शेतकरी कुटुंबासाठी नव्या संधींचा शोध घेत आहात का?","Call us on: 9921892219"]}]}},about:{en:{t:"Who We Are",s:[{h:"An ‘aadharvad’ for the downtrodden community",p:["We are an educational, public health care, and social welfare organisation working in the Palghar, Raigad, Thane, Ratnagiri & Sindhudurg districts of Maharashtra. Our work covers education, healthcare, careers and competitive-exam preparation, women’s empowerment, and agriculture guidance.","In Marathi, an aadharvad is a banyan tree: a place of shelter and support. It is how we think of our role. Our free schools, hospitals, clinics, libraries and academies are built to be places where families can turn when cost or distance would otherwise keep help out of reach."]},{h:"What Anchors Our Mission",p:["Education for every child. Healthcare for every life. Opportunities for every individual."]},{h:"What Makes Jijau Sanstha Different?",p:["At Jijau Shaikshanik & Samajik Sanstha, we believe that financial hardship or geographical barriers should never stand in the way of education, healthcare or livelihood opportunities. Our integrated approach brings essential services closer to underserved, rural and tribal communities across the Konkan region. By connecting education, healthcare, career development and livelihood support, we work to help individuals and families build healthier, more secure and self-reliant futures."]},{h:"An Aadharvad of Support",p:["In many remote communities, access to essential services can be limited by distance and financial constraints. Jijau strives to bridge this gap through free schools, hospitals, clinics, libraries and training centres. Like an aadharvad, a banyan tree that offers shelter and support, we aim to provide individuals and families with a dependable place to turn when they need education, medical care or guidance."]},{h:"Progress That Reaches Generations",p:["Meaningful social change goes beyond helping individuals in the present; it creates opportunities for families and communities to move forward. A child's education can open doors to a better future, a woman's skills can strengthen household income, and access to healthcare can bring greater security to families. Through its initiatives, Jijau works to create opportunities that contribute to long-term community development and self-reliance."]},{h:"Connected Programmes. Comprehensive Support.",p:["Every community has different needs, and lasting development requires more than a single intervention. Jijau brings together free education, medical care, competitive-exam preparation, women's skill development and agricultural guidance through interconnected initiatives. This approach supports people at different stages of life - from children and young aspirants to women and farming families, helping them access the resources and opportunities they need to progress."]}]},mr:{t:"आम्ही कोण आहोत",s:[{h:"वंचित समुदायांसाठी एक आधारवड",p:["आम्ही महाराष्ट्रातील पालघर, रायगड, ठाणे, रत्नागिरी आणि सिंधुदुर्ग या जिल्ह्यांमध्ये कार्यरत असलेली शैक्षणिक, सार्वजनिक आरोग्यसेवा आणि सामाजिक कल्याण क्षेत्रातील संस्था आहोत. आमच्या कार्यामध्ये मोफत शिक्षण, आरोग्यसेवा, करिअर व स्पर्धा परीक्षा पूर्वतयारी, महिला सक्षमीकरण आणि कृषीविषयक मार्गदर्शन यांचा समावेश आहे.","मराठीमध्ये ‘आधारवड’ म्हणजे सावली आणि आधार देणारा वटवृक्ष. आम्ही आमच्या भूमिकेकडे याच दृष्टिकोनातून पाहतो. आमच्या मोफत शाळा, रुग्णालये, दवाखाने, अभ्यासिका आणि प्रशिक्षण अकॅडमी अशा स्वरूपात उभारण्यात आल्या आहेत, जिथे आर्थिक अडचणी किंवा लांबचे अंतर यांमुळे मदत मिळणे कठीण ठरणाऱ्या कुटुंबांना आधार मिळतो."]},{h:"आमच्या ध्येयाचा आधार",p:["प्रत्येक बालकाला शिक्षण. प्रत्येक जीवाला आरोग्यसेवा. प्रत्येक व्यक्तीला संधी.","ही जिजाऊ शैक्षणिक व सामाजिक संस्थेच्या कार्याच्या केंद्रस्थानी असलेल्या तीन प्रमुख बांधिलकी आहेत. मोफत सेवा आणि दुर्गम व आदिवासी समुदायांपर्यंत पोहोचणाऱ्या उपक्रमांच्या माध्यमातून आर्थिक अडचणी किंवा भौगोलिक मर्यादा प्रगतीच्या आड येऊ नयेत, यासाठी आम्ही प्रयत्नशील आहोत."]},{h:"जिजाऊ संस्थेचे वेगळेपण काय?",p:["जिजाऊ शैक्षणिक व सामाजिक संस्थेला असा विश्वास आहे की आर्थिक अडचणी किंवा भौगोलिक मर्यादांमुळे शिक्षण, आरोग्यसेवा किंवा उपजीविकेच्या संधींपासून कोणीही वंचित राहू नये. आमचा एकात्मिक दृष्टिकोन कोकणातील वंचित, ग्रामीण आणि आदिवासी समुदायांपर्यंत अत्यावश्यक सेवा पोहोचवतो. शिक्षण, आरोग्यसेवा, करिअर विकास आणि उपजीविकेसाठीच्या सहाय्याची सांगड घालून व्यक्ती आणि कुटुंबांना अधिक निरोगी, सुरक्षित आणि स्वावलंबी भविष्य घडविण्यासाठी आम्ही प्रयत्न करतो."]},{h:"आधार आणि सहकार्याचा आधारवड",p:["अनेक दुर्गम समुदायांमध्ये अंतर आणि आर्थिक मर्यादांमुळे अत्यावश्यक सेवांपर्यंत पोहोचणे कठीण असते. मोफत शाळा, रुग्णालये, दवाखाने, अभ्यासिका आणि प्रशिक्षण केंद्रांच्या माध्यमातून जिजाऊ ही दरी कमी करण्याचा प्रयत्न करते. सावली आणि आधार देणाऱ्या वटवृक्षाप्रमाणे, शिक्षण, वैद्यकीय सेवा किंवा मार्गदर्शनाची गरज असताना व्यक्ती आणि कुटुंबांना विश्वासाने आधार घेता येईल असे ठिकाण उपलब्ध करून देणे हे आमचे उद्दिष्ट आहे."]},{h:"पिढ्यान्‌पिढ्यांपर्यंत पोहोचणारी प्रगती",p:["अर्थपूर्ण सामाजिक परिवर्तन म्हणजे केवळ वर्तमानात व्यक्तींना मदत करणे नव्हे, तर कुटुंबे आणि समुदायांना पुढे जाण्यासाठी संधी निर्माण करणे होय. मुलाचे शिक्षण उज्ज्वल भविष्याची दारे उघडू शकते, महिलेची कौशल्ये कुटुंबाच्या उत्पन्नाला बळ देऊ शकतात आणि आरोग्यसेवेची उपलब्धता कुटुंबांना अधिक सुरक्षितता देऊ शकते. आपल्या उपक्रमांच्या माध्यमातून दीर्घकालीन सामुदायिक विकास आणि स्वावलंबनाला हातभार लावणाऱ्या संधी निर्माण करण्यासाठी जिजाऊ कार्यरत आहे."]},{h:"परस्परपूरक उपक्रम. सर्वांगीण सहकार्य.",p:["प्रत्येक समुदायाच्या गरजा वेगवेगळ्या असतात आणि शाश्वत विकासासाठी केवळ एका उपक्रमापेक्षा अधिक व्यापक प्रयत्नांची आवश्यकता असते. जिजाऊ मोफत शिक्षण, वैद्यकीय सेवा, स्पर्धा परीक्षा पूर्वतयारी, महिला कौशल्य विकास आणि कृषीविषयक मार्गदर्शन अशा परस्परपूरक उपक्रमांची सांगड घालते. या दृष्टिकोनातून बालकांपासून ते स्पर्धा परीक्षांची तयारी करणाऱ्या तरुणांपर्यंत, महिला आणि शेतकरी कुटुंबांपर्यंत जीवनाच्या विविध टप्प्यांवर आवश्यक संसाधने आणि प्रगतीच्या संधी पोहोचविण्यास मदत होते."]}]}}},photos:[["heal3","health",1.5],["heal4","health",1.5],["heal7","health",1.5],["heal8","health",1.5],["heal9","health",1.5],["heal10","health",1.5],["heal11","health",1.5],["heal12","health",1.5],["heal13","health",1.5],["heal14","health",1.5],["heal15","health",1.5],["heal16","health",1.5],["heal17","health",1.5],["heal19","health",1.5],["heal20","health",1.5],["heal21","health",1.5],["heal22","health",1.33],["heal23","health",1.78],["heal24","health",1.78],["heal25","health",1.78],["heal26","health",1.78],["heal27","health",1.78],["heal28","health",.75],["heal29","health",.75],["heal30","health",.75],["heal31","health",.75],["heal32","health",1.33],["heal33","health",.75],["heal34","health",.75],["heal35","health",1.78],["heal36","health",.75],["heal37","health",.75],["heal38","health",.75],["heal39","health",1.78],["heal40","health",.75],["heal41","health",.75],["heal42","health",1.78],["heal43","health",1.78],["heal44","health",1.78],["heal45","health",1.78],["heal46","health",.75],["heal47","health",.75],["heal48","health",1.78],["heal49","health",1.78],["heal50","health",1.78],["heal51","health",.75],["heal52","health",1.78],["heal53","health",.75],["heal54","health",1.33],["heal55","health",1.78],["heal58","health",1.78],["heal59","health",1.78],["heal61","health",1.78],["heal62","health",1.33],["heal63","health",1.78],["heal65","health",.75],["heal66","health",1.78],["heal67","health",.75],["heal69","health",.75],["heal70","health",1.78],["heal71","health",.75],["heal72","health",.75],["heal73","health",1.78],["heal74","health",1.78],["heal75","health",1.78],["heal76","health",1.78],["heal80","health",1.78],["heal81","health",1.78],["heal82","health",1.78],["heal86","health",1.78],["educ0","education",1.5],["educ1","education",1.5],["educ2","education",1.5],["educ3","education",1.78],["educ4","education",1.78],["educ5","education",1.78],["educ6","education",1.78],["educ7","education",1.78],["educ8","education",1.78],["educ9","education",1.78],["educ10","education",1.78],["educ11","education",1.78],["educ12","education",1.78],["educ13","education",1.78],["educ14","education",1.78],["educ15","education",1.5],["educ16","education",1.5],["educ17","education",1.5],["educ18","education",1.5],["educ19","education",1.5],["educ20","education",1.5],["educ21","education",1.5],["educ22","education",1.5],["educ23","education",1.5],["educ24","education",1.5],["educ25","education",1.5],["educ26","education",1.27],["educ27","education",1.33],["educ28","education",1.33],["educ29","education",1.33],["educ30","education",1.78],["educ31","education",1.78],["educ32","education",2.23],["educ33","education",2.23],["educ34","education",2.21],["educ35","education",1.78],["educ36","education",1.78],["educ37","education",1.78],["educ38","education",1.78],["educ39","education",1.78],["educ40","education",1.78],["educ41","education",1.78],["educ42","education",1.78],["educ43","education",1.78],["educ44","education",1.78],["educ45","education",1.78],["educ46","education",1.78],["educ47","education",1.78],["educ48","education",1.78],["wome0","women",1.33],["wome1","women",1.33],["wome2","women",1.33],["wome3","women",1.33],["wome4","women",1.33],["wome5","women",1.78],["wome6","women",1.51],["wome7","women",1.5],["wome8","women",1.51],["wome9","women",1.33],["wome10","women",1.67],["wome11","women",1.67],["wome12","women",2.06],["wome13","women",1.5],["wome14","women",1.5],["wome16","women",2.16],["wome17","women",2.06],["wome18","women",1.78],["wome19","women",1.78],["wome20","women",1.78],["wome21","women",1.78],["wome22","women",1.78],["wome23","women",1.78],["wome24","women",1.77],["wome26","women",1.33],["wome28","women",1.33],["wome29","women",1.33],["wome30","women",.75],["wome31","women",2.23],["wome32","women",2.23],["wome33","women",1.33],["wome34","women",2.23],["care0","careers",1.5],["care1","careers",1.5],["care2","careers",1.5],["care3","careers",1.5],["care4","careers",1.5],["care5","careers",1.5],["care6","careers",1.5],["care7","careers",1.5],["care8","careers",1.5],["care9","careers",1.5],["care10","careers",1.5],["care11","careers",1.5],["care12","careers",1.5],["care13","careers",1.5],["care14","careers",1.5],["care15","careers",1.5],["care16","careers",1.5],["care17","careers",1.33],["care18","careers",1.33],["care19","careers",1.33],["care20","careers",1.78],["care21","careers",1.78],["care22","careers",1.33],["care23","careers",1.78],["care24","careers",1.78],["care25","careers",1.5],["care26","careers",1.33],["agri0","farming",2.22],["agri1","farming",2.22],["agri2","farming",2.22],["agri3","farming",2.22],["agri4","farming",2.22],["agri5","farming",2.22],["agri6","farming",2.22],["agri7","farming",2.22],["agri8","farming",2.22],["agri9","farming",2.22],["agri10","farming",2.22],["agri11","farming",2.22],["agri12","farming",1.33],["agri13","farming",1.33],["agri14","farming",2.22],["agri15","farming",1.33],["misc12","community",1.33],["misc13","community",1.33],["misc14","community",1.33],["gal0","community",1.5],["gal1","community",1.5],["gal2","community",1.5],["gal3","community",1.5],["gal4","community",1.5],["gal5","community",1.5],["gal6","community",1.5],["gal7","community",1.5],["gal8","community",1.5],["gal9","community",1.5],["gal10","community",1.5],["gal11","community",1.5],["gal12","community",1.33],["gal13","community",1.33],["gal14","community",1.33],["gal16","community",1.51],["gal17","community",1.51],["gal18","community",1.51],["gal19","community",1.5],["gal20","community",2.11],["gal21","community",1.41],["gal22","community",1.5],["gal23","community",1.66],["gal24","community",1.5],["gal25","community",1.5],["gal26","community",1.33],["gal27","community",1.33],["gal28","community",2.11],["gal29","community",2.23],["gal30","community",1.78],["gal31","community",.56],["gal32","community",1.33],["gal34","community",2.23],["gal35","community",2.22],["gal36","community",2.22],["gal37","community",2.4],["gal38","community",1.33],["gal39","community",1.33],["gal40","community",1.5],["gal41","community",1.33],["gal42","community",1.33],["gal43","community",2.22],["gal44","community",2.22],["gal45","community",1.33],["gal46","community",2.22],["gal47","community",1.5],["gal48","community",1.33],["gal49","community",1.5],["gal50","community",2.22],["gal52","community",1.78],["gal53","community",2.22],["gal54","community",1],["gal55","community",2.22],["gal56","community",.75],["gal57","community",1.33],["gal58","community",1.78],["gal59","community",2.22],["gal60","community",.45],["gal61","community",1.33],["gal62","community",1.33],["gal63","community",1.33],["gal64","community",1.33],["gal65","community",.76],["gal66","community",.75],["gal67","community",1.33],["gal68","community",1.33],["gal70","community",1.33],["gal71","community",1.33],["gal72","community",1.33],["gal73","community",1.33],["gal74","community",1.33],["gal75","community",1.33],["gal76","community",1.33],["gal77","community",1.33],["gal78","community",1.5],["gal79","community",1.33],["gal80","community",1.33],["gal81","community",1.5],["gal82","community",1.5],["gal83","community",1.33],["gal84","community",1.33],["gal85","community",1],["gal86","community",1.33],["gal87","community",2.22],["gal88","community",1.33],["gal89","community",.75],["gal90","community",1.5],["gal91","community",1.78],["gal92","community",1.33],["gal93","community",1],["gal94","community",1.33],["gal95","community",1.78],["gal96","community",1.78],["gal97","community",1.33],["gal98","community",1.78],["gal99","community",2.17],["gal100","community",1.33],["gal101","community",.75],["gal102","community",.75],["gal103","community",.75],["gal104","community",.75],["gal105","community",.75],["gal106","community",1.33],["gal107","community",1.33],["gal108","community",1.78],["gal109","community",1.78],["gal110","community",1.33],["gal111","community",1.33],["gal112","community",1.33],["gal113","community",1.33],["gal114","community",1.33],["gal115","community",1.33],["gal116","community",1.33],["gal117","community",1.33],["gal118","community",.46],["gal119","community",.75],["gal120","community",2.2],["gal121","community",.45],["gal122","community",1.78],["gal123","community",1.33],["gal124","community",1.78],["gal125","community",1.33],["gal126","community",1.33],["gal127","community",1.33],["gal128","community",1.33],["gal129","community",1.33],["gal130","community",1.33],["gal131","community",1.33],["gal132","community",1.33],["gal133","community",1.33],["gal134","community",1.33],["gal135","community",1.33],["gal136","community",1.33],["gal137","community",1.33],["gal138","community",1.78],["gal139","community",1.78],["gal140","community",1.78],["gal141","community",1.78],["gal142","community",1.78],["gal143","community",1.78],["gal144","community",1.41],["gal145","community",1.33],["gal147","community",1.23],["gal148","community",1.33],["gal149","community",1.9],["gal150","community",1.33],["gal152","community",1.33],["gal153","community",2.23],["gal154","community",2.22],["gal155","community",1.33],["gal156","community",1.33],["gal157","community",1.33],["gal158","community",1.33],["gal159","community",1.33],["gal160","community",1.33],["gal161","community",1.33],["gal162","community",1.33],["gal163","community",1.33],["gal164","community",1.33],["gal165","community",1.33],["gal166","community",1.33],["gal167","community",1.33],["gal168","community",1.33],["gal169","community",2.17],["gal170","community",2.17],["gal171","community",1.78],["gal172","community",1.78],["gal173","community",1.78],["gal174","community",1.78],["gal175","community",1.33],["gal176","community",1.33],["gal177","community",1.33],["gal178","community",1.33],["gal179","community",2.44],["gal180","community",2.45],["gal181","community",1.33],["gal182","community",1.33],["gal183","community",1.33],["gal184","community",1.33],["gal185","community",1.78],["gal186","community",1.33],["gal187","community",.75],["gal188","community",1.33],["gal189","community",2.22],["gal190","community",.75],["gal191","community",2.22],["gal192","community",.75],["gal193","community",1.78],["gal194","community",2.22],["gal195","community",1.33],["gal196","community",2.22],["gal197","community",.75],["gal198","community",1.33],["gal199","community",1.5],["gal200","community",1],["gal201","community",2.22],["gal202","community",1.33],["gal203","community",2.22],["gal204","community",1.33],["gal205","community",.45],["gal206","community",1.33],["gal208","community",1.33],["gal209","community",1.33],["gal210","community",.75],["gal211","community",1.33],["gal212","community",1.33],["gal213","community",1.33]],yt:[["9gSsNReZaes","healing","After visiting many hospitals, her daughter received successful treatment at SMBS Hospital.",""],["Oy5PSmJQ_QU","healing","How did a 65-year-old grandmother receive free surgery?",""],["8asVyToJUC4","healing","JIJAU hospital treated 60-year-old Bharat Chowdhury's waist tumor for free!",""],["bjo4c5rGwDI","healing","मुलीच्या मोफत उपचारांसाठी मिळाला जिजाऊचा आधार!",""],["W9QGnjT0aj4","healing","जिजाऊच्या मोफत रुग्णालयातील उपचारांनी मिळाले नवे आयुष्य! सौ. सुनेत्रा पवार आजींचे अनुभवकथन.",""],["cN8pFjMeQjE","healing","जिजाऊच्या मोफत आरोग्यसेवेबद्दल नागरिकांनी व्यक्त केला विश्वास!",""],["0swP3MqSLOA","healing","या शिबिराच्या माध्यमातून तब्बल ३४ रुग्णांच्या डोळ्यांवरील मोतीबिंदू शस्त्रक्रिया करण्यात आल्या.",""],["RQeUL6gaZLY","learning","Jijau's unique initiative provides employment opportunities to local youth",""],["sjx5A2-BOVs","learning","जिजाऊच्या मोफत अभ्यासिकेमुळे विद्यार्थ्यांच्या स्वप्नांना नवी दिशा!",""],["HPxPEFakRSY","learning","येऊर (जि. ठाणे)आदिवासी मुलांच्या शिक्षणाची ज्योत, जिजाऊच्या साथीने पेटली नवी आशा!",""],["1xr6tdy2jYo","learning","विद्यार्थ्यांच्या स्वप्नांना नवी दिशा, उज्ज्वल भविष्याला नवी प्रेरणा.!",""],["RQh2FNeGxQE","learning","Annual Day 2026 | Mrs. Bhavnadevi Bhagwan Sambre International School, Zadpoli",""],["TnQ76Zsl7bI","learning","Mrs.BHAVNADEVI B. SAMBARE INTERNATIONAL SCHOOL SHAHAPUR || ANNUAL DAY 2026",""],["IYsBsyynHeE","learning","Mrs.BHAVNADEVI B. SAMBARE INTERNATIONAL SCHOOL AMBADI || ANNUAL DAY 2026",""],["w8zblOXfv8k","learning","एका छोट्याशा मदतीतून शिक्षणाच्या स्वप्नांना नवी उमेद.!",""],["5AgKB0f4V-s","learning","जिजाऊ मोफत डेमो पोलीस भरती २०२६ | निलेश सांबरे साहेब व नितेश राणे साहेब यांची विशेष उपस्थिती",""],["FnLbF-TtZuQ","learning","आपल्या गावची लेकरं शिकून मोठी व्हावीत, त्यांच्या स्वप्नांना शिक्षणाची नवी दिशा.",""],["T93oh0gk4y0","learning","जिल्हास्तरीय विज्ञान व शैक्षणिक प्रदर्शन २०२६ | खासदार डॉ. श्रीकांत शिंदे यांची विशेष उपस्थिती...",""],["5jVi7XXcJEo","women","JIJAU Sanstha Aims To Empower Rural Womens Through Handloom Sales",""],["Ic9QAcbz9eU","women","Navratri Day - 1 | जिजाऊच्या नवदुर्गा | भिवंडीच्या गीता केणे यांचा प्रेरणादायी प्रवास !",""],["t3-mg6uEqWQ","women","Navratri Day-2 | जिजाऊच्या नवदुर्गा | मुंबई पोलीस पदी नियुक्ती झालेल्या संजना हडळ हिचा खडतर प्रवास!",""],["hFE8dQa--vU","songs","Jay Jijau Official Song | Jijau Sanstha | Adarsh Shinde | Nilesh Sambare",""],["mZJVP6GhjqE","songs","निलेश सांबरे सरकार | Official Video Song | Nilesh Sambare Saheb | Jijau",""],["zMLA6s67_5E","songs","जिजाऊ संस्था | Gaav Sutana Official Song | Ganesh Shinde sir Kavita | Marathi Motivational",""],["CqBNnCpV898","songs","लहानांपासून ते वयोवृद्धांपर्यंत प्रत्येकजण गात आहेत जिजाऊची यशोगाथा !",""],["SYS9rZoBdR4","songs","लाखो लोकांच्या अपेक्षा व स्वप्न असे पूर्ण केले | Nilesh Sambare | Social Change | Josh Talks Marathi","Josh Talks Marathi"],["O2upJPY2oyc","songs","नितीन बानुगडे पाटील Latest Full Speech 2024 | Nitin Banugade Patil",""],["UKR1wmnePqM","songs","शिक्षण-आरोग्य सेवा… व्यवसाय नव्हे! - भाग- ०४ | NileshSambare | Jijausanstha",""],["nMKpuxFbzmM","shorts","सेवेचा मान मोफत रुगणालय महान.!",""],["EwRE0RxzITU","shorts","'जिजाऊ' मुळे प्रत्येकाला मिळतोय मोफत आरोग्यसेवेचा हक्क!",""],["30OJAM9a0WI","shorts","जिथे उपचार पैशांवर नाही, तर माणुसकीवर होतात!",""],["vwptaQ9PD0o","shorts","रत्नागिरीस्पर्धा परीक्षांची मोफत तयारी, जिजाऊच्या माध्यमातून यशाची संधी!",""],["DztjHooa6Y4","shorts","१२ रुग्णांच्या मोफत शस्त्रक्रियेची 'जिजाऊ'तर्फे व्यवस्था!",""],["UQG4Ug5tyHc","shorts","स्वप्नं मोठी असतील, तर भरारीही मोठीच असली पाहिजे!",""],["4cOcR-tsrLI","shorts","जिजाऊच्या मोतीबिंदूमुक्त भिवंडी अभियानाला यशस्वी प्रतिसाद!",""],["ENRA7-tWntg","shorts","औषध, उपचार आणि आधार, जिजाऊ मोफत रुग्णालय सदैव तयार..!",""],["XiVutC1ctKw","shorts","विद्यार्थ्यांच्या शैक्षणिक व करिअरविषयक मोफत मार्गदर्शनासाठी जिजाऊचा पुढाकार!",""],["HbUV29bM3zo","shorts","मोफत उपचार ​मनापासून सेवा, जनसेवेसाठी सदैव समर्पित...!",""],["dxndBTi3bbc","shorts","आरोग्यसेवा आता आपल्या दारी, निरोगी समाज घडविण्याच्या दिशेने जिजाऊची ठाम वाटचाल!",""],["H_of1ymvQtA","shorts","आपल रुग्णालय जनतेसाठी, मोफत सेवा.",""]],map:{Ratnagiri:[[[73.572,17.875],[73.579,17.862],[73.596,17.851],[73.584,17.829],[73.603,17.795],[73.582,17.789],[73.592,17.777],[73.569,17.724],[73.59,17.703],[73.614,17.714],[73.634,17.697],[73.651,17.709],[73.687,17.687],[73.681,17.678],[73.7,17.658],[73.69,17.628],[73.72,17.621],[73.713,17.608],[73.726,17.59],[73.715,17.574],[73.745,17.556],[73.74,17.533],[73.721,17.527],[73.702,17.506],[73.707,17.494],[73.694,17.487],[73.706,17.465],[73.703,17.424],[73.69,17.423],[73.666,17.392],[73.641,17.391],[73.677,17.368],[73.684,17.352],[73.678,17.295],[73.694,17.262],[73.693,17.231],[73.715,17.207],[73.693,17.18],[73.707,17.171],[73.686,17.158],[73.688,17.141],[73.71,17.143],[73.737,17.121],[73.748,17.128],[73.806,17.084],[73.803,17.061],[73.83,17.058],[73.821,17.038],[73.832,17.025],[73.831,16.99],[73.786,16.993],[73.763,16.96],[73.796,16.929],[73.788,16.907],[73.765,16.91],[73.761,16.902],[73.74,16.912],[73.738,16.907],[73.749,16.901],[73.747,16.885],[73.768,16.868],[73.765,16.849],[73.752,16.835],[73.737,16.845],[73.71,16.829],[73.761,16.802],[73.754,16.785],[73.761,16.771],[73.782,16.779],[73.792,16.763],[73.812,16.769],[73.829,16.754],[73.836,16.734],[73.811,16.708],[73.859,16.682],[73.85,16.674],[73.863,16.67],[73.852,16.648],[73.772,16.665],[73.764,16.644],[73.753,16.641],[73.769,16.625],[73.767,16.602],[73.709,16.602],[73.7,16.625],[73.691,16.625],[73.67,16.584],[73.661,16.589],[73.665,16.581],[73.648,16.575],[73.645,16.562],[73.621,16.582],[73.599,16.544],[73.579,16.545],[73.544,16.515],[73.52,16.524],[73.513,16.514],[73.497,16.52],[73.468,16.494],[73.417,16.515],[73.365,16.513],[73.346,16.53],[73.318,16.594],[73.32,16.608],[73.339,16.604],[73.352,16.615],[73.349,16.623],[73.33,16.62],[73.342,16.638],[73.323,16.636],[73.322,16.644],[73.333,16.65],[73.329,16.685],[73.341,16.68],[73.345,16.691],[73.341,16.697],[73.33,16.687],[73.318,16.697],[73.305,16.73],[73.318,16.806],[73.296,16.817],[73.288,16.857],[73.3,16.861],[73.286,16.88],[73.303,16.891],[73.294,16.899],[73.277,16.892],[73.287,16.917],[73.282,16.95],[73.292,16.956],[73.296,16.984],[73.279,16.993],[73.272,16.986],[73.269,16.998],[73.281,16.998],[73.283,17.013],[73.255,17.027],[73.258,17.048],[73.277,17.036],[73.288,17.053],[73.289,17.115],[73.285,17.101],[73.278,17.113],[73.268,17.112],[73.266,17.155],[73.252,17.19],[73.231,17.198],[73.244,17.2],[73.245,17.222],[73.224,17.248],[73.223,17.266],[73.207,17.282],[73.205,17.27],[73.204,17.289],[73.19,17.299],[73.197,17.307],[73.223,17.302],[73.227,17.282],[73.25,17.281],[73.24,17.303],[73.244,17.322],[73.219,17.329],[73.231,17.335],[73.215,17.346],[73.226,17.354],[73.207,17.386],[73.184,17.385],[73.168,17.404],[73.187,17.414],[73.188,17.431],[73.212,17.438],[73.187,17.442],[73.184,17.456],[73.194,17.465],[73.179,17.507],[73.155,17.529],[73.138,17.557],[73.144,17.571],[73.156,17.566],[73.168,17.577],[73.17,17.57],[73.177,17.583],[73.138,17.611],[73.127,17.638],[73.145,17.639],[73.115,17.684],[73.117,17.698],[73.14,17.703],[73.135,17.715],[73.145,17.722],[73.134,17.718],[73.112,17.789],[73.096,17.811],[73.089,17.808],[73.094,17.841],[73.072,17.894],[73.053,17.905],[73.056,17.932],[73.038,17.935],[73.029,17.95],[73.031,17.969],[73.046,17.983],[73.086,17.99],[73.115,17.98],[73.173,18.059],[73.192,18.058],[73.205,18.069],[73.226,18.056],[73.288,18.071],[73.295,18.058],[73.29,18.036],[73.3,18.024],[73.328,18.025],[73.334,18.011],[73.346,18.026],[73.359,18.005],[73.342,17.972],[73.374,17.926],[73.371,17.888],[73.406,17.884],[73.426,17.909],[73.437,17.904],[73.445,17.851],[73.461,17.867],[73.489,17.867],[73.506,17.851],[73.534,17.883],[73.553,17.866],[73.572,17.875]]],Sindhudurg:[[[73.346,16.53],[73.365,16.513],[73.417,16.515],[73.468,16.494],[73.497,16.52],[73.513,16.514],[73.52,16.524],[73.544,16.515],[73.579,16.545],[73.599,16.544],[73.621,16.582],[73.645,16.562],[73.648,16.575],[73.665,16.581],[73.661,16.589],[73.67,16.584],[73.691,16.625],[73.7,16.625],[73.709,16.602],[73.767,16.602],[73.769,16.625],[73.753,16.641],[73.764,16.644],[73.772,16.665],[73.831,16.648],[73.851,16.649],[73.848,16.642],[73.861,16.613],[73.841,16.586],[73.846,16.574],[73.831,16.549],[73.815,16.544],[73.845,16.527],[73.839,16.508],[73.863,16.474],[73.884,16.476],[73.887,16.449],[73.834,16.402],[73.864,16.37],[73.832,16.345],[73.846,16.326],[73.838,16.316],[73.847,16.312],[73.845,16.3],[73.855,16.316],[73.863,16.309],[73.886,16.329],[73.904,16.327],[73.901,16.306],[73.879,16.279],[73.891,16.256],[73.917,16.245],[73.889,16.229],[73.941,16.243],[73.919,16.218],[73.922,16.202],[73.951,16.202],[73.937,16.186],[73.943,16.174],[73.916,16.172],[73.908,16.137],[73.866,16.147],[73.863,16.139],[73.844,16.152],[73.852,16.137],[73.833,16.094],[73.86,16.069],[73.842,16.091],[73.861,16.106],[73.873,16.106],[73.863,16.095],[73.898,16.088],[73.905,16.1],[73.992,16.093],[73.99,16.08],[74.008,16.071],[73.995,16.061],[73.999,16.039],[74.044,16.031],[74.06,16.051],[74.073,16.024],[74.094,16.007],[74.045,15.957],[74.062,15.942],[74.073,15.948],[74.094,15.898],[74.093,15.872],[74.031,15.834],[74.034,15.803],[74.067,15.815],[74.072,15.83],[74.082,15.836],[74.103,15.841],[74.108,15.822],[74.146,15.832],[74.143,15.822],[74.159,15.822],[74.154,15.787],[74.173,15.773],[74.209,15.781],[74.202,15.759],[74.162,15.751],[74.122,15.721],[74.132,15.702],[74.126,15.681],[74.088,15.672],[74.118,15.652],[74.113,15.646],[74.031,15.622],[74.021,15.606],[73.991,15.612],[73.967,15.63],[73.964,15.691],[73.944,15.698],[73.952,15.716],[73.939,15.743],[73.875,15.751],[73.879,15.774],[73.863,15.798],[73.855,15.8],[73.851,15.781],[73.83,15.764],[73.825,15.741],[73.793,15.736],[73.785,15.725],[73.743,15.736],[73.728,15.72],[73.694,15.723],[73.654,15.744],[73.666,15.755],[73.627,15.852],[73.614,15.855],[73.589,15.91],[73.57,15.913],[73.54,15.937],[73.51,15.937],[73.49,15.988],[73.483,16.036],[73.457,16.054],[73.466,16.072],[73.458,16.08],[73.457,16.129],[73.412,16.273],[73.415,16.285],[73.434,16.284],[73.449,16.309],[73.434,16.285],[73.417,16.293],[73.41,16.274],[73.386,16.337],[73.389,16.361],[73.398,16.355],[73.439,16.372],[73.403,16.359],[73.393,16.361],[73.395,16.368],[73.384,16.359],[73.368,16.364],[73.372,16.389],[73.373,16.376],[73.387,16.394],[73.4,16.389],[73.408,16.407],[73.482,16.409],[73.499,16.418],[73.465,16.416],[73.474,16.439],[73.463,16.416],[73.427,16.41],[73.414,16.413],[73.416,16.42],[73.399,16.403],[73.366,16.397],[73.356,16.442],[73.367,16.437],[73.386,16.449],[73.352,16.444],[73.325,16.513],[73.316,16.513],[73.31,16.541],[73.332,16.562],[73.346,16.53]]],Thane:[[[73.485,19.725],[73.52,19.707],[73.516,19.697],[73.529,19.697],[73.544,19.659],[73.559,19.645],[73.563,19.619],[73.585,19.611],[73.576,19.602],[73.588,19.607],[73.614,19.595],[73.628,19.569],[73.623,19.542],[73.633,19.532],[73.658,19.537],[73.664,19.512],[73.675,19.509],[73.68,19.519],[73.686,19.5],[73.709,19.495],[73.714,19.484],[73.674,19.461],[73.693,19.434],[73.73,19.431],[73.727,19.417],[73.77,19.385],[73.779,19.386],[73.794,19.36],[73.795,19.33],[73.773,19.342],[73.774,19.331],[73.743,19.323],[73.742,19.335],[73.671,19.301],[73.668,19.291],[73.692,19.263],[73.69,19.251],[73.661,19.24],[73.63,19.204],[73.623,19.216],[73.612,19.21],[73.606,19.193],[73.534,19.178],[73.54,19.159],[73.53,19.156],[73.545,19.141],[73.542,19.118],[73.525,19.129],[73.354,19.13],[73.307,19.106],[73.319,19.08],[73.297,19.072],[73.298,19.083],[73.279,19.086],[73.251,19.061],[73.195,19.127],[73.176,19.109],[73.153,19.113],[73.144,19.126],[73.13,19.109],[73.078,19.114],[73.048,19.098],[73.044,19.018],[73.035,19.004],[72.999,18.987],[72.956,18.987],[72.977,19.039],[72.966,19.094],[72.98,19.155],[72.967,19.177],[72.935,19.192],[72.905,19.247],[72.86,19.269],[72.839,19.266],[72.824,19.245],[72.784,19.264],[72.787,19.307],[72.799,19.304],[72.855,19.319],[72.898,19.288],[72.936,19.288],[72.96,19.3],[72.942,19.332],[72.958,19.4],[72.977,19.398],[72.975,19.41],[73.001,19.423],[73.017,19.446],[72.992,19.468],[72.99,19.49],[73.003,19.503],[73.017,19.506],[73.029,19.491],[73.039,19.497],[73.057,19.479],[73.133,19.5],[73.134,19.516],[73.166,19.522],[73.211,19.561],[73.194,19.599],[73.229,19.603],[73.235,19.617],[73.249,19.61],[73.257,19.629],[73.285,19.625],[73.27,19.658],[73.285,19.692],[73.321,19.674],[73.329,19.692],[73.347,19.694],[73.36,19.673],[73.382,19.699],[73.415,19.698],[73.413,19.708],[73.43,19.702],[73.448,19.719],[73.474,19.721],[73.477,19.732],[73.485,19.725]]],Palghar:[[[73.27,20.109],[73.271,20.096],[73.314,20.091],[73.308,20.056],[73.316,20.048],[73.358,20.041],[73.366,20.02],[73.406,20.019],[73.426,19.985],[73.451,19.982],[73.455,19.959],[73.44,19.956],[73.439,19.934],[73.421,19.916],[73.437,19.874],[73.414,19.858],[73.42,19.835],[73.442,19.826],[73.445,19.774],[73.451,19.765],[73.496,19.76],[73.503,19.734],[73.483,19.724],[73.477,19.732],[73.474,19.721],[73.448,19.719],[73.43,19.702],[73.413,19.708],[73.415,19.698],[73.382,19.699],[73.36,19.673],[73.347,19.694],[73.329,19.692],[73.321,19.674],[73.285,19.692],[73.27,19.658],[73.285,19.625],[73.257,19.629],[73.249,19.61],[73.235,19.617],[73.229,19.603],[73.194,19.599],[73.211,19.561],[73.166,19.522],[73.134,19.516],[73.133,19.5],[73.057,19.479],[73.039,19.497],[73.029,19.491],[73.017,19.506],[73.003,19.503],[72.99,19.49],[72.992,19.468],[73.017,19.446],[73.001,19.423],[72.975,19.41],[72.977,19.398],[72.958,19.4],[72.942,19.332],[72.96,19.3],[72.936,19.288],[72.898,19.288],[72.855,19.319],[72.798,19.304],[72.8,19.33],[72.769,19.375],[72.775,19.357],[72.758,19.374],[72.775,19.413],[72.762,19.397],[72.744,19.462],[72.773,19.488],[72.768,19.508],[72.719,19.54],[72.727,19.567],[72.717,19.573],[72.716,19.592],[72.747,19.598],[72.742,19.59],[72.76,19.601],[72.768,19.586],[72.772,19.6],[72.789,19.597],[72.786,19.608],[72.772,19.608],[72.78,19.617],[72.772,19.636],[72.758,19.608],[72.751,19.617],[72.739,19.599],[72.729,19.602],[72.726,19.629],[72.75,19.619],[72.748,19.647],[72.732,19.649],[72.734,19.629],[72.716,19.646],[72.718,19.635],[72.707,19.68],[72.714,19.695],[72.695,19.727],[72.704,19.727],[72.704,19.736],[72.691,19.738],[72.685,19.758],[72.691,19.796],[72.676,19.816],[72.68,19.824],[72.667,19.821],[72.655,19.836],[72.658,19.848],[72.683,19.852],[72.672,19.855],[72.684,19.868],[72.686,19.859],[72.7,19.859],[72.702,19.881],[72.695,19.865],[72.688,19.875],[72.68,19.866],[72.686,19.91],[72.678,19.901],[72.664,19.934],[72.686,19.942],[72.69,19.959],[72.721,19.968],[72.711,19.96],[72.726,19.954],[72.718,19.946],[72.729,19.921],[72.739,19.924],[72.734,19.91],[72.744,19.902],[72.751,19.917],[72.758,19.882],[72.766,19.901],[72.775,19.9],[72.762,19.936],[72.775,19.944],[72.771,19.954],[72.747,19.952],[72.753,19.962],[72.777,19.961],[72.766,19.982],[72.746,19.98],[72.742,19.969],[72.74,19.989],[72.733,19.972],[72.726,19.989],[72.717,19.973],[72.723,19.995],[72.709,20.074],[72.735,20.092],[72.738,20.128],[72.775,20.132],[72.794,20.123],[72.785,20.145],[72.806,20.154],[72.825,20.142],[72.816,20.184],[72.837,20.188],[72.831,20.196],[72.839,20.209],[72.862,20.207],[72.859,20.225],[72.873,20.227],[72.963,20.21],[72.962,20.184],[72.978,20.18],[72.964,20.126],[72.978,20.113],[72.993,20.118],[72.998,20.143],[73.012,20.135],[73.002,20.112],[73.045,20.065],[73.053,20.065],[73.056,20.099],[73.065,20.099],[73.104,20.09],[73.112,20.074],[73.137,20.086],[73.166,20.055],[73.192,20.05],[73.189,20.077],[73.211,20.086],[73.211,20.121],[73.225,20.14],[73.225,20.123],[73.245,20.128],[73.254,20.113],[73.27,20.109]]],Raigad:[[[73.525,19.129],[73.512,19.095],[73.515,19.083],[73.528,19.084],[73.526,19.054],[73.518,19.058],[73.515,19.046],[73.54,19.048],[73.533,19.031],[73.551,19.01],[73.51,18.966],[73.481,18.98],[73.479,18.967],[73.46,18.965],[73.458,18.93],[73.441,18.929],[73.431,18.916],[73.44,18.899],[73.43,18.874],[73.401,18.843],[73.389,18.853],[73.378,18.793],[73.368,18.795],[73.349,18.757],[73.358,18.756],[73.355,18.721],[73.332,18.701],[73.344,18.696],[73.353,18.709],[73.362,18.711],[73.361,18.701],[73.375,18.709],[73.387,18.689],[73.389,18.655],[73.361,18.637],[73.342,18.604],[73.334,18.609],[73.323,18.558],[73.334,18.55],[73.359,18.558],[73.343,18.531],[73.356,18.533],[73.385,18.503],[73.397,18.505],[73.375,18.493],[73.379,18.482],[73.361,18.484],[73.365,18.47],[73.373,18.464],[73.389,18.492],[73.408,18.5],[73.402,18.444],[73.393,18.444],[73.399,18.401],[73.42,18.404],[73.423,18.373],[73.441,18.358],[73.422,18.33],[73.42,18.304],[73.476,18.3],[73.478,18.267],[73.5,18.282],[73.515,18.272],[73.505,18.256],[73.537,18.243],[73.523,18.232],[73.536,18.227],[73.521,18.211],[73.535,18.205],[73.521,18.187],[73.537,18.189],[73.541,18.208],[73.557,18.196],[73.559,18.214],[73.567,18.188],[73.582,18.179],[73.594,18.178],[73.598,18.19],[73.653,18.173],[73.666,18.16],[73.661,18.152],[73.648,18.159],[73.642,18.142],[73.634,18.146],[73.619,18.127],[73.628,18.123],[73.603,18.118],[73.607,18.14],[73.594,18.109],[73.609,18.098],[73.602,18.081],[73.62,18.076],[73.613,18.059],[73.657,18.03],[73.649,18.023],[73.656,18.012],[73.628,17.99],[73.638,17.972],[73.598,17.939],[73.579,17.946],[73.564,17.917],[73.534,17.898],[73.563,17.894],[73.572,17.875],[73.553,17.866],[73.534,17.883],[73.506,17.851],[73.489,17.867],[73.461,17.867],[73.445,17.851],[73.437,17.904],[73.426,17.909],[73.406,17.884],[73.371,17.888],[73.374,17.926],[73.342,17.972],[73.359,18.005],[73.346,18.026],[73.334,18.011],[73.328,18.025],[73.3,18.024],[73.29,18.036],[73.295,18.058],[73.288,18.071],[73.226,18.056],[73.205,18.069],[73.192,18.058],[73.173,18.059],[73.115,17.98],[73.086,17.99],[73.034,17.98],[73.003,18.021],[73.019,18.03],[73.008,18.05],[72.99,18.054],[72.999,18.075],[72.973,18.124],[72.99,18.157],[72.984,18.195],[72.957,18.218],[72.932,18.218],[72.943,18.246],[72.936,18.281],[72.964,18.28],[72.974,18.263],[72.969,18.243],[73.017,18.245],[73.068,18.213],[73.052,18.201],[73.051,18.182],[73.072,18.15],[73.105,18.14],[73.077,18.189],[73.077,18.209],[73.092,18.219],[73.08,18.223],[73.062,18.252],[73.072,18.263],[73.068,18.279],[73.052,18.281],[73.05,18.297],[73.082,18.293],[73.103,18.265],[73.083,18.312],[73.091,18.326],[73.113,18.329],[73.088,18.336],[73.071,18.308],[73.045,18.313],[73.037,18.293],[73.053,18.27],[73.029,18.264],[73.015,18.285],[72.998,18.285],[72.993,18.274],[72.982,18.3],[72.955,18.316],[72.953,18.335],[72.914,18.355],[72.912,18.368],[72.926,18.373],[72.926,18.387],[72.906,18.403],[72.906,18.439],[72.895,18.463],[72.911,18.508],[72.906,18.54],[72.914,18.531],[72.933,18.54],[72.884,18.638],[72.865,18.652],[72.856,18.699],[72.868,18.8],[72.832,18.858],[72.867,18.911],[72.912,18.947],[72.91,18.969],[72.894,18.981],[72.999,18.987],[73.035,19.004],[73.044,19.018],[73.048,19.098],[73.078,19.114],[73.13,19.109],[73.144,19.126],[73.153,19.113],[73.176,19.109],[73.195,19.127],[73.251,19.061],[73.279,19.086],[73.298,19.083],[73.297,19.072],[73.319,19.08],[73.307,19.106],[73.354,19.13],[73.525,19.129]]]},pair:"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zMn//6pW9jZYGbMpGIWOPbmV///V1da9iLb986p///9Bda7fR4+vHgnYfPgYpbWWMnnHXjPJ/ZFPHEjCDdLN2T+htx6jc/ZXoj/uNodo///BkP//wcz3v5ao136Ietd/HW/fn1NC0219tP5V1Xn//0C//bK+vu72jLPki1Klnt8vXK7/pSubrh5r359BUburnsX+2J6s/zhUrJ0Wxav3ny/Ya2+0YswthZmGPyaq/nXzx94bZpx9e+h2//+xnv//Lq7+tcK197+D2O0PYHuN/as9kqiJs/3Titrs77lbu+09ahmJJpWe/lSClr+ZO1pJ6H///+/FzPafLClGuav2uh15nn6vp/98DNd0uDuV55/Lcf//Ss31D1cMSelc254dkdX1cVJi/VBFOv1xcjL90zDO08koic79qyMpytZ///+Pf45+h3/PnznUeuvPb///XwRaSwzShNiwJmsOKpHffzo51G2a0P30am6F3CR5578quf9a8672nea3zJFgBjFoMWOWv7WE//9bqGQUgo+F3nHh1rpTYv1QHIuF/HqL115kS/42mJm/P4TolTtAGxiiw6v3v+Wg979Q1q14PUW7iga0IONZmLcewDJBhl2i559ab/4zWiT+VsyG//8fw/2RtT56JlQ5gkcgiLcfJsP982HdfXqoOJtrnCUIgxGfzz8+JGHEYGX+VWuC7980p3R1Ss/UTRnHu2jSj///SzrLi6dz7jebKQAAvrTNtaOG7nMKnq49Ps307hyH339cKppmSSacEJbG/pbWv+8+27P33zosKOIYtv5UD7zUTEpl/ZG8l+4SrpT//xmS139hECEFML//GFebpv5cPmIo4MWKiEpn9TALk66+Zxz99bmI//9Mq516Nsj90/p+5txLJ3rq1qH3n6Zt5O41oIZ/YFTUbcPB999x0u0QSzrLi3DcjBAmqP4Uo2vtcFUCSgpJKeSNZ7r1s+3PkwuRf/ffSxoYgRJrnj3If///XVfkjbN///81b2Oyos7/Ohxwpr9Wfvf/VgZKCq+29v09kqa+XDyLTKlp9bCru/7aXcL90+aR//+Zj54+UC/9cidfvx4QyZy2WmX+E3Kb79/Arfefub3mEGNj/jSjld9+35r33xKklfydJBCk3pr3342eU9Nna5U5RU27q3KP336gVPXSjLLcaizRWgeW1u0QSpC/HjHI/S6t0f+/mKi23Kqf9vJ2nu/fMbn+99t9//9bZP4TA62dvGvdpjyqa/VuI89CCb1xg2wErK48s4///4ikQu89M8PLmr7/OW85/hXqf///HKj+VC2s/lWnJRFIGc6D0X5u7783sP6WFJ3PXmcqiiUHtEGGKX9C7zpslJVHfbdfFcXDaCZ0hNalYu2QWFnUC0RVs2ll0v2RTCiKqEaBvz8geO+/qClarDpqIaijT+1RZFPc0PHM5ZpHbXRVKrL+tlBTq2tILLvtEairRz0oq0m+vfecnisIQkVylbubwv74k32efui8xHHLaP//xJ//3/aC/7/Sn///RoG/P+Gb/99lQTlDKs7LiKF17pnNj///nomN/y3L9M3Ykv/fnprPflcUUgl3vUDhukf105PA/zkYkp8fOcP9sWzfll+ln7beTLv+FGW69fSUsf40lsb+lguNjj7ptsTTE3bffhZmx3+qlu4VQ8v9smY/Wijeu6rGeIue30Jb5O4nYqb+z7HvXouAtx9KKKMJwMjmMlPG/hTck/ffnHrOWumX979N0EFEPdiUtSvUUqzTuuc+SquNOyu5/1lBRNxMvLXmEmDA/fN5mr7+Vx//vTseCEEsnd+fNLL+lZZj1TFNx/51vUjtcmhjQOFmrPYWZNaSqJeQx1/cuYnkrVntshe6/bIiac79PWWvP5tn7bMldaa+etrMDC2elp6wgv//443//yKx/pWwr7RMg9Ts8BfLfDMz1VrMQs7szu1+//+ziP//im/fn76LpFPvqu26Kbv/evel9z4Vqv3SpHf//+qM/99aPDkjM67+tllL/laddZQtTiP+ttKR//++oOVuVcb989qn7z59g9+/i5KM2aqI//8ytP72BbAIQHaAt1/nkv//H3T33z2//fMwhtdfcI3enYuNjRlSsf63OzO7zPB5//9OYOytapGOXgmildyUlff/UQ05qChfvz+La+//PUHMDGc2/tgVj+/fUAVB6W3V3Ewim89f9czunUOdjh1YHP73ncH/GN6D//9bNf9cIrX+1k7SKQJZr+308Jr2POLQzNJif46fO9DT6riV//9ywcPJsUD3PFt6dNYXaKb+6ZD3v5iw/tY9VbwMGL/tL4Bztz+7KFoISjXDSlOhrx41vv51Pouu/oHW9VA8JyjhY3db9TkREIJGJO2TO7b+142ymmS+z/e/aIvnv+ev7z5Pyv2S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"};var du=i=>`<g transform="translate(${i} 232)"><circle r="39" fill="#1b1d21"/><circle r="39" fill="none" stroke="#2f3237" stroke-width="3"/><g class="wh"><circle r="25" fill="#c3c8ce"/><circle r="25" fill="none" stroke="#8b9198" stroke-width="2.5"/>${[0,60,120,180,240,300].map(e=>`<path d="M-4-7L-6.500-22H6.500L4-7Z" fill="#7a8087" transform="rotate(${e})"/>`).join("")}<circle r="7.500" fill="#e6e9ec"/><circle r="3" fill="#8b9198"/></g></g>`,h0=0;function Yl(){let i="am"+ ++h0,e=[];for(let t=0;t<9;t++)for(let n=0;n<3;n++)(t>2||(t+n)%2===0||t===2)&&e.push(`<path d="M${322+t*15} ${152+n*14}h15v14h-15z" fill="${(t+n)%2?"#f2a32c":"#c8202a"}"/>`);return`<defs><linearGradient id="${i}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".52" stop-color="#f4f6f8"/><stop offset="1" stop-color="#cfd6dd"/></linearGradient><linearGradient id="${i}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4b5b6b"/><stop offset=".5" stop-color="#26313c"/><stop offset="1" stop-color="#182028"/></linearGradient></defs>
  <ellipse cx="322" cy="272" rx="292" ry="7" fill="#000" opacity=".35"/>
  <path d="M34 214C28 190 28 150 34 122L52 66Q57 50 74 48L356 42Q376 42 390 52L452 112L566 124Q596 129 602 148L608 200Q609 222 598 228H40Q35 226 34 214Z" fill="url(#${i}b)"/>
  <path d="M36 206H606L606 220Q604 229 596 229H42Q36 226 36 206Z" fill="#2a2e33"/>
  <path d="M76 45H352" stroke="#e8b23a" stroke-width="4" stroke-linecap="round"/>
  <path d="M64 108L74 68Q76 62 84 61L156 59V108Z" fill="#f3f0e4"/><path d="M166 59L262 57V110H166Z" fill="#e9eef2"/><path d="M274 57L352 55Q368 55 378 64L424 111H274Z" fill="url(#${i}g)"/><path d="M390 58L448 112H434L380 59Z" fill="url(#${i}g)"/>
  <path d="M64 108L74 68Q76 62 84 61L156 59V108ZM166 59L262 57V110H166Z" fill="none" stroke="#59636d" stroke-width="2.500"/>
  <path d="M300 58L330 57L318 110H286Z" fill="#fff" opacity=".13"/>
  <image href="img/logo.webp" x="93" y="63" width="32" height="43"/>
  <path d="M34 138H466" stroke="#2f3338" stroke-width="6"/>
  <path d="M268 54V206M162 54V200M440 116V200" stroke="#a9b2ba" stroke-width="1.800" fill="none"/>
  <path d="M284 146h22M178 146h22" stroke="#555d65" stroke-width="5" stroke-linecap="round"/>
  ${e.join("")}
  <g class="tx"><text x="224" y="131" text-anchor="middle" font-size="17" font-weight="700" fill="#1d3f94" textLength="350" lengthAdjust="spacingAndGlyphs">जिजाऊ शैक्षणिक व सामाजिक संस्था, महाराष्ट्र</text></g>
  <g class="tx"><text x="252" y="180" text-anchor="middle" font-size="25" font-weight="800" fill="#c8202a" textLength="126" lengthAdjust="spacingAndGlyphs">AMBULANCE</text><text x="252" y="195" text-anchor="middle" font-size="11.500" font-weight="700" fill="#c8202a" textLength="112">PATIENT TRANSPORT</text></g>
  <path d="M412 112l22-1q6 0 6 7v8q0 6-7 6h-14q-7 0-8-8z" fill="#23272c"/>
  <path d="M552 134L596 141Q600 150 600 160L560 157Q550 146 552 134Z" fill="#dfe8ef" stroke="#69737c" stroke-width="2"/><circle cx="582" cy="150" r="5.500" fill="#fff"/>
  <path d="M600 160H605L608 188H594Z" fill="#23272c"/><rect x="566" y="190" width="27" height="9" rx="4" fill="#23272c"/>
  <path d="M33 128h8v34h-9z" fill="#b71e27"/>
  <path d="M98 232a50 50 0 0 1 100 0zM458 232a50 50 0 0 1 100 0z" fill="#1a1c20"/>${du(148)}${du(508)}
  <rect x="338" y="36" width="34" height="8" rx="2" fill="#2b3036"/><path d="M343 37V22Q343 14 355 14T367 22V37Z" fill="#2458e6"/><path class="bl" d="M343 37V22Q343 14 355 14T367 22V37Z" fill="#8fc0ff"/>`}var ae=(i,e=document)=>e.querySelector(i),Ve=(i,e=document)=>[...e.querySelectorAll(i)],rt=matchMedia("(prefers-reduced-motion: reduce)").matches,St=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ai=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),fu=i=>Ai(i).replace(/(\d{5} ?\d{5})/g,e=>`<a href="tel:${e.replace(/\s/g,"")}">${e}</a>`),er={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,e)=>{try{localStorage.setItem(i,e)}catch{}}},Li=(i,e="f")=>`img/${e}/${i}.webp`,an=0,et=i=>i[an],tn=[],u0=Ve("[data-mr]").map(i=>[i,i.innerHTML,i.dataset.mr]);function xu(i){an=i,document.documentElement.lang=i?"mr":"en",u0.forEach(([e,t,n])=>{e.innerHTML=i?n:t}),ae("#lang").textContent=i?"English":"मराठी",ae("#lang").setAttribute("aria-label",i?"Switch language to English":"Switch language to Marathi"),er.set("jijau-lang",i),tn.forEach(e=>e())}ae("#lang").onclick=()=>xu(1-an);var yu=document.documentElement,hs=yu.classList.contains("day");function d0(i){hs=i,yu.classList.toggle("day",i),er.set("jijau-theme",i?"day":"night"),ae("meta[name=theme-color]").content=i?"#fbf8f1":"#0c1424",it&&(it.S.day=i?1:0,po()),tc()}var tc=()=>Ve("[data-theme-btn]").forEach(i=>{let e=et(hs?["Switch to night","रात्रीचे रूप"]:["Switch to day","दिवसाचे रूप"]);i.setAttribute("aria-label",e),i.title=e;let t=ae("span",i);t&&(t.textContent=e)});Ve("[data-theme-btn]").forEach(i=>{i.onclick=()=>d0(!hs)});tn.push(tc);function _u(i){if(rt)return;let e=i.dataset.full||i.textContent,t=e.match(/\d[\d,]*/);if(!t)return;let n=+t[0].replace(/,/g,"");if(n<2)return;i.dataset.full=e;let s=i._r=(i._r||0)+1,r=performance.now(),a=n<10?700:1500,o=c=>{if(i._r!==s)return;let l=St((c-r)/a),h=Math.round(n*(1-Math.pow(1-l,4)));i.textContent=l<1?e.replace(t[0],t[0].includes(",")?h.toLocaleString("en-IN"):h):e,l<1&&requestAnimationFrame(o)};o(r)}var it=null;try{it=uu(ae("#tree"),{map:vn.map,reduced:rt})}catch{document.documentElement.classList.add("no3d")}var pu=[{k:"healthcare",to:"#health",n:["Healthcare","आरोग्यसेवा"],p:["No one should have to choose between getting treatment and making ends meet.","उपचार घेणे आणि दैनंदिन गरजा भागवणे यापैकी एक निवडण्याची वेळ कोणावरही येऊ नये."],s:[["3","free multispeciality hospitals","मोफत मल्टिस्पेशालिटी रुग्णालये"],["50+","free clinics","मोफत दवाखाने"],["35","free ambulances","मोफत रुग्णवाहिका"]]},{k:"education",to:"#education",n:["Education","शिक्षण"],p:["CBSE and English-medium schooling for children in remote villages, at no cost to the family.","दुर्गम गावांतील मुलांसाठी CBSE इंग्रजी माध्यमाचे शिक्षण, पूर्णपणे मोफत."],s:[["10","free CBSE schools","मोफत CBSE शाळा"],["20,000+","students benefited","विद्यार्थ्यांना लाभ"],["405+","children with disabilities in our residential school","दिव्यांग मुले निवासी शाळेत"]]},{k:"careers",to:"#careers",n:["Careers","करिअर"],p:["Libraries, coaching and physical training for young people aiming at public service.","शासकीय सेवेचे ध्येय असणाऱ्या युवकांसाठी अभ्यासिका, मार्गदर्शन आणि मैदानी प्रशिक्षण."],s:[["54","free UPSC-MPSC coaching academies","मोफत UPSC-MPSC प्रशिक्षण केंद्रे"],["36","free police and army academies","मोफत पोलीस व सैन्य अकादमी"],["4,000+","government officers created","घडलेले शासकीय अधिकारी"]]},{k:"women",to:"#women",n:["Women","महिला"],p:["Free training, tools and self-help groups, so a skill becomes an income.","मोफत प्रशिक्षण, साधने आणि बचत गट, म्हणजे कौशल्यातून उत्पन्न."],s:[["1 lakh+","women trained for employment","महिलांना रोजगार प्रशिक्षण"],["80,000+","in self-help groups","बचत गटांशी जोडलेल्या"],["2,900+","sewing machines given","शिलाई मशीनचे वाटप"]]},{k:"farming",to:"#farming",n:["Farming","शेती"],p:["Free guidance that helps farming families earn in every season.","शेतकरी कुटुंबांना प्रत्येक हंगामात उत्पन्न मिळावे यासाठी मोफत मार्गदर्शन."],s:[["6","areas of guidance, from dairy to vegetables","मार्गदर्शनाची क्षेत्रे, दुग्धव्यवसाय ते भाजीपाला"]]}],lo=[{n:["Palghar","पालघर"],i:"heal3",f:[["130+","bed free hospital at Zadpoli; 50 lakh+ people treated","खाटांचे मोफत रुग्णालय, झडपोली. ५० लाखांहून अधिक रुग्णांवर उपचार"],["13","free ambulances, from Dahanu to Nalasopara","मोफत रुग्णवाहिका, डहाणू ते नालासोपारा"],["405+","children with disabilities in a free residential school","दिव्यांग मुले मोफत निवासी शाळेत"],["CBSE","free schools, including Zadpoli, Khodala and Mokhada","मोफत शाळा: झडपोली, खोडाळा, मोखाडा व इतर"]]},{n:["Thane","ठाणे"],i:"heal22",f:[["130+","bed free hospital at Shahapur, with heart, cancer and dialysis care","खाटांचे मोफत रुग्णालय, शहापूर. हृदय, कर्करोग व डायलिसिस सेवा"],["12","free ambulances, from Kasara to Badlapur","मोफत रुग्णवाहिका, कसारा ते बदलापूर"],["CBSE","free schools, including Dolkhamb, Ambadi and Kasara","मोफत शाळा: डोळखांब, आंबाडी, कसारा व इतर"],["Jobs","free police and army training at Shahapur, Murbad and Thane","पोलीस व सैन्य भरतीचे मोफत प्रशिक्षण: शहापूर, मुरबाड, ठाणे"]]},{n:["Raigad","रायगड"],i:"gal162",f:[["2","free ambulances on call, day and night","मोफत रुग्णवाहिका, २४ तास"],["Study","free libraries for students preparing for exams","स्पर्धा परीक्षांच्या विद्यार्थ्यांसाठी मोफत अभ्यासिका"],["Books","free notebooks for schoolchildren every year","शालेय विद्यार्थ्यांना दरवर्षी मोफत वह्या"]]},{n:["Ratnagiri","रत्नागिरी"],i:"heal21",f:[["130+","bed free hospital in Ratnagiri city, with cancer and heart care","खाटांचे मोफत रुग्णालय, रत्नागिरी शहर. कर्करोग व हृदय उपचार"],["6","free ambulances at Ratnagiri, Lanja and Rajapur","मोफत रुग्णवाहिका: रत्नागिरी, लांजा, राजापूर"],["Jobs","free police and army training at Ratnagiri and Lanja","पोलीस व सैन्य भरतीचे मोफत प्रशिक्षण: रत्नागिरी, लांजा"],["Study","free libraries and UPSC-MPSC coaching","मोफत अभ्यासिका व UPSC-MPSC मार्गदर्शन"]]},{n:["Sindhudurg","सिंधुदुर्ग"],i:"gal140",f:[["2","free ambulances on call, day and night","मोफत रुग्णवाहिका, २४ तास"],["Books","free notebooks for schoolchildren every year","शालेय विद्यार्थ्यांना दरवर्षी मोफत वह्या"]]}],f0={CBSE:"CBSE",Jobs:"भरती",Study:"अभ्यास",Books:"वह्या"},Dn=-1,Pi=-1,Ql=ae("#roots"),p0=i=>{let e=Ql.getBoundingClientRect(),t=e.top+scrollY,n=e.height-innerHeight;scrollTo({top:t+n*(i+.5)/6,behavior:rt?"auto":"smooth"})};tn.push(()=>{ae("#rootnav").innerHTML=pu.map((i,e)=>`<li><button type="button" data-i="${e}" aria-current="${Dn===e}">${et(i.n)}</button></li>`).join(""),ae("#rootpanels").innerHTML=pu.map((i,e)=>`<article class="rp${Dn===e?" on":""}"><h2>${et(i.n)}</h2><p>${et(i.p)}</p><ul>${i.s.map(t=>`<li><b>${an?t[0].replace("1 lakh+","१ लाख+"):t[0]}</b>${t[1+an]}</li>`).join("")}</ul><a class="btn gold" href="${i.to}">${et(["Step inside","आत या"])}</a></article>`).join(""),ae("#dists").innerHTML=lo.map((i,e)=>`<button type="button" data-d="${e}" aria-pressed="${Pi===e}">${et(i.n)}</button>`).join(""),ae("#pins").innerHTML=lo.map(i=>`<span>${et(i.n)}</span>`).join(""),us(Math.max(0,Pi))});var tr=-1e9,mu=0;function us(i){Pi=i;let e=lo[i];Ve("#dists button").forEach((t,n)=>t.setAttribute("aria-pressed",n===i)),Ve("#pins span").forEach((t,n)=>t.classList.toggle("at",n===i)),ae("#glimpse").innerHTML=`<figure><img src="${Li(e.i)}" alt="">${e.i[0]==="g"?`<figcaption>${et(["Notebook distribution, all five districts","वही वाटप, पाचही जिल्हे"])}</figcaption>`:""}</figure><div><ul>${e.f.map(t=>`<li><b>${an&&f0[t[0]]||t[0]}</b><span>${t[1+an]}</span></li>`).join("")}</ul></div>`,Dn===5&&Ve("#glimpse b").forEach(_u),it&&(it.S.dist=Dn===5?i:-1)}ae("#rootnav").onclick=i=>{let e=i.target.closest("button");e&&p0(+e.dataset.i)};ae("#dists").addEventListener("pointerover",i=>{let e=i.target.closest("button");e&&i.pointerType==="mouse"&&(tr=performance.now(),+e.dataset.d!==Pi&&us(+e.dataset.d))});ae(".stick").addEventListener("pointermove",i=>{if(Dn!==5||!it||i.pointerType!=="mouse"||it.S.map<.9||i.target.closest("#mapstep"))return;let e=it.hit(i.clientX,i.clientY);ae(".stick").style.cursor=e<0?"":"pointer",e>=0&&(tr=performance.now(),e!==Pi&&us(e))});ae(".stick").addEventListener("click",i=>{if(Dn!==5||!it||i.target.closest("#mapstep"))return;let e=it.hit(i.clientX,i.clientY);e>=0&&(tr=performance.now(),us(e))});ae("#dists").onclick=i=>{let e=i.target.closest("button");e&&(tr=performance.now(),us(+e.dataset.d),e.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"}))};setInterval(()=>{Dn===5&&performance.now()-tr>9e3&&!rt&&!ae("#mapstep").matches(":hover,:focus-within")?++mu%5===0&&us((Pi+1)%5):mu=0},1e3);var Kl=scrollY;function po(){let i=scrollY,e=innerHeight,t=Ql.getBoundingClientRect(),n=t.height-e,s=-t.top/n*6,r=ae("#join").getBoundingClientRect(),a=ae(".solid").getBoundingClientRect(),o=s<0?-1:Math.min(5,Math.floor(s));if(o!==Dn&&(Dn=o,Ve(".rp").forEach((c,l)=>c.classList.toggle("on",l===o)),Ve("#rootnav button").forEach((c,l)=>c.setAttribute("aria-current",l===o)),o>=0&&o<5&&Ve(".rp")[o].querySelectorAll("li b").forEach(_u),ae("#rootnav").style.visibility=o<0||o===5?"hidden":"visible",ae("#mapstep").classList.toggle("on",o===5),it&&(it.S.dist=o===5?Pi:-1)),Ql.classList.toggle("in",s>-.12),it){let c=r.top<e*1.2,l=s<0?St(1+t.top/-e,0,1):St(s+.5,1,6);if(s>=0){let h=s-Math.floor(s),d=Math.min(5,Math.floor(s));l=d+1+(d<5?St((h-.72)/.28):0)}it.S.stage=c?7:l,it.S.root=!c&&s>-.25&&s<5?Math.max(0,Math.floor(s)):-1,it.S.map=c?0:St((s-4.6)/.48),it.S.night=c&&!hs?1:0,document.documentElement.style.setProperty("--night-on",c?1:Dn===5?.85:0),it.setVisible(a.top>0||a.bottom<e),ae("#pins").classList.toggle("on",s>5.08&&!c)}ae("#nav").classList.toggle("on",i>e*.45),ae("#nav").classList.toggle("hide",i>Kl+4&&a.top<0&&!ae("#nav").classList.contains("open")),Math.abs(i-Kl)>4&&(Kl=i)}addEventListener("scroll",po,{passive:!0});addEventListener("resize",po);if(it){it.onframe=()=>{ae("#pins").classList.contains("on")&&Ve("#pins span").forEach((t,n)=>{let[s,r]=it.project(it.centers[n]);t.style.transform=`translate(${s}px,${r}px) translate(-50%,-50%)`})};let i=0,e=0;addEventListener("pointermove",t=>{it.pointer(t.clientX,t.clientY,Math.hypot(t.clientX-i,t.clientY-e)),i=t.clientX,e=t.clientY},{passive:!0}),Ve(".hero,.fin,.roots").forEach(t=>t.addEventListener("click",n=>{n.target.closest("a,button")||it.burst()}))}ae("#burger").onclick=()=>{let i=ae("#nav").classList.toggle("open");ae("#nav").classList.remove("hide"),ae("#burger").setAttribute("aria-expanded",i)};ae("#menu").onclick=i=>{i.target.closest("a")&&(ae("#nav").classList.remove("open"),ae("#burger").setAttribute("aria-expanded",!1))};var yn=ae("#audio"),li=null,$l,wi;ae("#song").onclick=async()=>{if(!yn.paused)return yn.pause();if(!wi&&location.protocol!=="file:")try{wi=new AudioContext,li=wi.createAnalyser(),li.fftSize=256,$l=new Uint8Array(li.frequencyBinCount),wi.createMediaElementSource(yn).connect(li),li.connect(wi.destination)}catch{li=null}wi&&wi.resume();try{await yn.play()}catch{}Su()};["play","pause","ended"].forEach(i=>yn.addEventListener(i,()=>ae("#song").setAttribute("aria-pressed",!yn.paused)));var xn=ae("#hope"),ls=ae("#snd"),Xn=er.get("jijau-snd")!=="0",co=!1,Jl=0;xn.volume=0;function m0(i){cancelAnimationFrame(Jl);let e=xn.volume,t=performance.now();i&&xn.paused&&xn.play().catch(()=>{});let n=s=>{let r=St((s-t)/(i?3500:700));xn.volume=St(e+(i-e)*r),r<1?Jl=requestAnimationFrame(n):i||xn.pause()};Jl=requestAnimationFrame(n)}var mo=()=>{ls.setAttribute("aria-pressed",Xn),m0(Xn&&!co&&!document.hidden?.4:0)};ls.setAttribute("aria-pressed",Xn);["play","pause"].forEach(i=>xn.addEventListener(i,()=>ls.classList.toggle("live",!xn.paused)));ls.onclick=()=>{Xn=xn.paused||!Xn,er.set("jijau-snd",Xn?1:0),mo()};var Mu=i=>{["pointerup","keydown"].forEach(e=>removeEventListener(e,Mu)),Xn&&!i.target.closest?.("#snd,#song,[data-play],#screen,#reel")&&mo()};["pointerup","keydown"].forEach(i=>addEventListener(i,Mu));document.addEventListener("visibilitychange",()=>{(!xn.paused||document.visibilityState==="visible"&&ls.dataset.on)&&mo(),ls.dataset.on=Xn&&!co?1:""});var go=i=>{i!==co&&(co=i,(i?!xn.paused:Xn)&&mo())};["play","pause","ended"].forEach(i=>yn.addEventListener(i,()=>go(!yn.paused)));var jl=0;function Su(){if(yn.paused||!it){it&&(it.S.beat=0);return}let i;if(li){li.getByteFrequencyData($l),i=0;for(let e=1;e<7;e++)i+=$l[e];i/=1530,jl+=(i-jl)*.04,i=St((i-jl)*5+i*.22)}else i=Math.pow(Math.abs(Math.sin(yn.currentTime*3.1)),8)*.7;it.S.beat=rt?0:i,requestAnimationFrame(Su)}var _n=(i,e,t={})=>new IntersectionObserver((n,s)=>n.forEach(r=>{r.isIntersecting?(e(!0),t.once&&s.disconnect()):t.once||e(!1)}),{threshold:t.th||0}).observe(i);function Ii(i){let e=i.getBoundingClientRect(),t=Math.min(devicePixelRatio,2);i.width=e.width*t,i.height=e.height*t;let n=i.getContext("2d");return n.setTransform(t,0,0,t,0,0),[n,e.width,e.height]}var cs=(i,e)=>{let t=e.getBoundingClientRect();return[i.clientX-t.left,i.clientY-t.top]},ho=ae("#vow");tn.push(()=>{ho.innerHTML=ho.textContent.split(" ").map(i=>`<span>${Ai(i)}</span>`).join(" "),bu()});var bu=()=>{let i=ho.getBoundingClientRect(),e=St((innerHeight*.88-i.top)/(innerHeight*.6)),t=Ve("span",ho);t.forEach((n,s)=>n.classList.toggle("lit",rt||s/t.length<e))};addEventListener("scroll",bu,{passive:!0});{let S=function(g){if(!l)return;let f=e.getBoundingClientRect(),_=St(-f.top/(f.height-innerHeight)),E=rt?1:St((-f.top+innerHeight*.75)/(innerHeight*1.15));if(Math.abs(_-h)>4e-4||E<1){h=_;let w=_<.3?0:_<.6?1:2;Ve(".chap").forEach((T,m)=>T.classList.toggle("on",m===w));let A=St((_-.1)/.12);if(t.style.opacity=A,n.style.opacity=1-St((_-.16)/.1),A<1||_<.27){a.clearRect(0,0,o,c);let T=Math.max(1.5,o/190);for(let m of u){let M=St(E*1.6-m[5]*.6),L=1-M*M*(3-2*M);a.fillStyle=m[2],a.globalAlpha=1-L*.7,a.fillRect((m[0]+m[3]*L)*o,(m[1]+m[4]*L+(L?Math.sin(g/900+m[5]*9)*.01:0))*c,T,T)}}Ve("#rings path").forEach((T,m)=>{let M=St((_-.32-m*.085)/.13);T.style.strokeDashoffset=1-M,T.style.opacity=M?1-m*.06:0}),Ve("#rings text").forEach((T,m)=>{T.style.opacity=_>.4+m*.085?1:0})}requestAnimationFrame(S)},i=[[265,"1",["village","गाव"],-80],[290,"3",["free hospitals","मोफत रुग्णालये"],-153],[315,"10",["free CBSE schools","मोफत CBSE शाळा"],-36],[340,"35",["free ambulances","मोफत रुग्णवाहिका"],-141],[363,"54",["free libraries","मोफत अभ्यासिका"],-55],[387,"5",["districts of Konkan","कोकणातील जिल्हे"],-100]],e=ae("#story"),t=ae("#pair"),n=ae("#grainp"),s=Uint8Array.from(atob(vn.pair),g=>g.charCodeAt(0)),r=s.length/4,a,o,c,l=!1,h=-1,d=0,u=Array.from({length:r},(g,f)=>{let _=s[f*4+2]<<8|s[f*4+3],E=Math.random()*6.283,w=.5+Math.random()*.9;return[s[f*4]/256,s[f*4+1]/256,`rgb(${(_>>11)*8},${(_>>5&63)*4},${(_&31)*8})`,Math.cos(E)*w,Math.sin(E)*w,Math.random()]}),p=g=>{let f="";for(let _=0;_<=90;_++){let E=_/90*6.2832-1.57,w=g*(1+.012*Math.sin(E*3+g)+.009*Math.sin(E*5+g*2));f+=(_?"L":"M")+(400+Math.cos(E)*w).toFixed(1)+" "+(400+Math.sin(E)*w).toFixed(1)}return f};tn.push(()=>{ae("#rings").innerHTML=i.map(([g,f,_,E])=>{let w=400+Math.cos(E*Math.PI/180)*g,A=400+Math.sin(E*Math.PI/180)*g;return`<path d="${p(g)}" pathLength="1" stroke-dasharray="1 1"/><text x="${w}" y="${A+6}" text-anchor="middle"><tspan>${f}</tspan> ${et(_)}</text>`}).join(""),h=-1});let v=()=>{[a,o,c]=Ii(n),h=-1};v(),addEventListener("resize",v),_n(e,g=>{g&&!l?(l=!0,requestAnimationFrame(S)):g||(l=!1)})}{let i=ae("#fog"),e=ae(".sight"),t=ae(".sight-img"),n,s,r,a=0,o=()=>{[n,s,r]=Ii(i),n.globalCompositeOperation="source-over",n.clearRect(0,0,s,r);let d=t.naturalWidth||4,u=t.naturalHeight||3,p=Math.max(s/d,r/u)*1.06,v=document.createElement("canvas");v.width=60,v.height=Math.max(8,Math.round(36*r/s));let S=v.width/s,g=t,f=d,_=u;for(;f>d*p*S*2;){let E=document.createElement("canvas");E.width=Math.ceil(f/2),E.height=Math.ceil(_/2),E.getContext("2d").drawImage(g,0,0,E.width,E.height),g=E,f=E.width,_=E.height}v.getContext("2d").drawImage(g,(s-d*p)/2*S,(r-u*p)*.3*S,d*p*S,u*p*S),n.imageSmoothingEnabled=!0,n.imageSmoothingQuality="high",n.drawImage(v,0,0,s,r),n.fillStyle="rgba(226,222,205,.56)",n.fillRect(0,0,s,r)},c=(d,u,p)=>{n.globalCompositeOperation="destination-out";let v=n.createRadialGradient(d,u,p*.25,d,u,p);v.addColorStop(0,"rgba(0,0,0,.9)"),v.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=v,n.beginPath(),n.arc(d,u,p,0,7),n.fill()},l=()=>{o(),addEventListener("resize",()=>{e.classList.contains("clear")?[n,s,r]=Ii(i):o()})};t.complete?l():t.addEventListener("load",l);let h=(d,u)=>{if(!n||a||e.classList.contains("clear"))return;let p=performance.now(),v=rt?1:2600,S=Math.hypot(Math.max(d,s-d),Math.max(u,r-u))*1.5,g=f=>{let _=St((f-p)/v),E=30+S*_*_*(3-2*_);c(d,u,E),c(d,u,E*.9),_<1?a=requestAnimationFrame(g):(n.clearRect(0,0,s,r),a=0)};a=requestAnimationFrame(g),setTimeout(()=>e.classList.add("clear"),rt?0:1100)};ae("#clearfog").onclick=d=>{h(s*.62,r*.42)},e.addEventListener("click",d=>{d.target.closest(".sight-txt")||h(...cs(d,e))}),ae("#refog").onclick=()=>{a||(e.classList.remove("clear"),i.style.transition="none",i.style.opacity=0,o(),i.offsetWidth,i.style.transition="opacity .9s",i.style.opacity=1,ae("#clearfog").focus({preventScroll:!0}))}}var g0={x:["X-rays","एक्स-रे"],s:["sonographies","सोनोग्राफी"],d:["dental check-ups","दंत तपासण्या"],c:["cataract surgeries","मोतीबिंदू शस्त्रक्रिया"],o:["surgeries","शस्त्रक्रिया"],oo:["other operations","इतर शस्त्रक्रिया"]},gu=[{n:["Zadpoli","झडपोली"],i:"heal3",tel:"9921892219",p:["More than 50 lakh people have received free care here, in a mostly tribal region, over more than a decade. The infant care centre has supported more than 10,000 births.","दहा वर्षांहून अधिक काळ प्रामुख्याने आदिवासी भागात सेवा. ५० लाखांहून अधिक लोकांना येथे मोफत उपचार मिळाले आहेत."],v:[[100,"x"],[100,"s"],[100,"d"],[25,"c"],[10,"oo"]]},{n:["Shahapur","शहापूर"],i:"heal22",tel:"9921892219",p:["Crystal Care hospital: cancer surgery, angiography, angioplasty and spine surgery, with a free dialysis centre.","क्रिस्टल केअर रुग्णालय: कर्करोग शस्त्रक्रिया, अँजिओग्राफी, अँजिओप्लास्टी, मणक्याच्या शस्त्रक्रिया आणि मोफत डायलिसिस केंद्र."],v:[[100,"s"],[25,"c"],[20,"o"]]},{n:["Ratnagiri","रत्नागिरी"],i:"heal21",tel:"7208612222",p:["Specialised care for the south of Konkan: cancer surgery, angiography, angioplasty, spine surgery and dialysis.","कर्करोग शस्त्रक्रिया, अँजिओग्राफी, अँजिओप्लास्टी, मणक्याच्या शस्त्रक्रिया आणि डायलिसिससह विशेष सेवा."],v:[[50,"s"],[25,"c"],[20,"o"]]}],Ri=1,oo=0,Ei=!1,ao=!1;function v0(){ae("#htabs").innerHTML=gu.map((i,e)=>`<button role="tab" type="button" id="ht${e}" aria-controls="hp${e}" data-i="${e}">${et(i.n)}<i></i></button>`).join(""),ae("#hbody").innerHTML=gu.map((i,e)=>`<div class="hp" id="hp${e}" role="tabpanel" aria-labelledby="ht${e}"><div class="hpic"><img src="${Li(i.i)}" alt="${et(i.n)}"></div><div class="hinfo"><p>${et(i.p)}</p>${i.v.map(([t,n])=>`<div class="svc"><b>${t}+</b><span>${et(g0[n])}</span><div class="dots" aria-hidden="true">${Array.from({length:t},(s,r)=>`<i style="--i:${r}"></i>`).join("")}</div></div>`).join("")}<div class="row"><a class="btn gold" href="tel:${i.tel}">${et(["Call","कॉल करा"])} ${i.tel}</a><button class="btn line" type="button" data-sheet="healthcare">${et(["Full details","सविस्तर माहिती"])}</button></div></div></div>`).join(""),Qs(Ri)}function Qs(i){Ri=i,oo=0,Ve("#htabs button").forEach((e,t)=>{e.setAttribute("aria-selected",t===i),e.tabIndex=t===i?0:-1,e.lastElementChild.style.transform=""}),Ve(".hp").forEach((e,t)=>e.classList.toggle("on",t===i)),ae("#hhold").textContent=et(Ei?["Resume slideshow","पुन्हा सुरू करा"]:["Pause slideshow","स्लाइड थांबवा"]),ae("#hhold").setAttribute("aria-pressed",Ei)}{let i=ae("#hospitals"),e=0;rt&&(Ei=!0);let t=()=>Ei||document.hidden||ae("#hbody").matches(":hover")||ae("#htabs").matches(":hover")||ae("#hbody").matches(":focus-within")||Ve("dialog").some(s=>s.open),n=s=>{if(!ao)return;let r=Math.min(1500,s-e);e=s,t()||(oo+=r,oo>=4e3&&Qs((Ri+1)%3));let a=Ve("#htabs i")[Ri];a&&(a.style.transform=`scaleX(${Ei?1:oo/4e3})`),requestAnimationFrame(n)};_n(ae("#hbody"),s=>{s&&!ao?(ao=!0,e=performance.now(),requestAnimationFrame(n)):s||(ao=!1)},{th:.15}),ae("#hhold").onclick=()=>{Ei=!Ei,Qs(Ri)}}ae("#htabs").onclick=i=>{let e=i.target.closest("button");e&&Qs(+e.dataset.i)};ae("#htabs").onkeydown=i=>{let e={ArrowRight:1,ArrowLeft:2}[i.key];e&&(Qs((Ri+e)%3),ae("#ht"+Ri).focus())};tn.push(v0,()=>{ae("#trio").innerHTML=[["50+",["free clinics with 100+ doctors, where patients are treated without paying a rupee","मोफत दवाखाने, १०० हून अधिक डॉक्टर. एक रुपयाही न घेता उपचार."]],["25,000+",["patients treated at the clinics so far","रुग्णांवर दवाखान्यांत उपचार"]],["50,000+",["health check-ups carried out","आरोग्य तपासण्या पूर्ण"]]].map(i=>`<div><b>${i[0]}</b><p>${et(i[1])}</p></div>`).join("")});{let S=function(){let ne=l[2]/t.getBoundingClientRect().width;t.setAttribute("viewBox",l.join(" "));let D=[],ee=new Set;i.map((re,ue)=>ue).sort((re,ue)=>(ue===d)-(re===d)||i[ue][4]-i[re][4]).forEach(re=>{let ue=i[re],B=(ue[an].length*4.4+5)*ne,Se=s(ue[2]),Le=r(ue[3])-16*ne;D.every(be=>Math.abs(be[0]-Se)>be[2]+B||Math.abs(be[1]-Le)>17*ne)&&(D.push([Se,Le,B]),ee.add(re))}),p("#m-st").innerHTML=i.map((re,ue)=>{let B=s(re[2]),Se=r(re[3]);return`<g>${Array.from({length:re[4]},(Le,be)=>`<circle cx="${B+(be-(re[4]-1)/2)*9*ne}" cy="${Se}" r="${(d===ue?7.5:5.2)*ne}" fill="#ffc51f" stroke="#0d2467" stroke-width="${1.6*ne}"/>`).join("")}${c===3&&re[3]>19||!ee.has(ue)?"":`<text x="${B}" y="${Se-11*ne}" text-anchor="middle" font-size="${15*ne}">${re[an]}</text>`}</g>`}).join(""),p("#m-dn").innerHTML=c===3?lo.map((re,ue)=>[re,[[73.55,20.12],[73.75,19.28],[73.6,18.62],[73.95,17.35],[74.1,15.95]][ue]]).map(([re,ue])=>`<text class="dn" x="${s(ue[0])}" y="${r(ue[1])}" font-size="${17*ne}" text-anchor="start">${et(re.n)}</text>`).join(""):"",u=ne},g=function(ne){c=ne,Ve("#zoom button").forEach((B,Se)=>B.setAttribute("aria-pressed",Se===ne));let D=l||v(),ee=v(),re=performance.now();cancelAnimationFrame(h);let ue=B=>{let Se=rt?1:St((B-re)/700),Le=1-Math.pow(1-Se,3);l=D.map((be,me)=>be+(ee[me]-be)*Le),S(),Se<1&&(h=requestAnimationFrame(ue))};ue(re)},W=function(ne){if(!_)return;let D=Math.min(60,ne-E);E=ne;let ee=u*(t.clientWidth<500?.088:.105),re=p("#m-l"),ue=p("#m-t");if(f.forEach((B,Se)=>{if(B.s==="idle"){if(B.w-=D,B.w<=0&&Se&&!rt){let Le=i.map((be,me)=>me).filter(be=>V(i[be])&&!f.some(me=>me!==B&&me.s!=="idle"&&a([s(i[me.h][2]),r(i[me.h][3])],[s(i[be][2]),r(i[be][3])])<75*u));if(B.w=700,Le.length){let be=Le[Math.floor(Math.random()*Le.length)],me=i[be];for(let Ke=0;Ke<12;Ke++){let He=Math.random()*6.28,ht=(75+Math.random()*45)*u,at=[s(me[2])+Math.cos(He)*ht,r(me[3])+Math.sin(He)*ht*.7];if(M(at)){k(B,be,at);break}}}}}else if(B.s==="stay")B.w-=D,B.w<=0&&(B.s="back",B.goal=[s(i[B.h][2]),r(i[B.h][3])],Math.abs(B.goal[0]-B.x)>2*u&&(B.f=B.goal[0]<B.x?-1:1),B===T&&(w=null,R(null)));else{let Le=B.goal[0]-B.x,be=B.goal[1]-B.y,me=Math.hypot(Le,be),Ke=(B===T?.075:.034)*u*D;me<=Ke||me<.01?([B.x,B.y]=B.goal,B.s==="go"?(B.s="stay",B.w=B===T?3500:1300,B===T&&(B.f=B.x<B.pin[0]?1:-1)):(B.s="idle",B.w=900+Math.random()*2600)):(B.x+=Le/me*Ke,B.y+=be/me*Ke)}B.g.setAttribute("visibility",B.s==="idle"?"hidden":"visible"),B.s!=="idle"&&(B.g.setAttribute("transform",`translate(${B.x},${B.y}) scale(${B.f*ee},${ee}) translate(-320,-160)`),B.pf!==B.f&&(B.pf=B.f,B.tx.forEach((Le,be)=>Le.setAttribute("transform",B.f<0?`translate(${[448,504][be]},0) scale(-1,1)`:""))),B.bl.setAttribute("opacity",Math.floor(ne/220+Se)%2?1:0))}),p("#m-calls").innerHTML=f.filter(B=>B!==T&&(B.s==="go"||B.s==="stay")).map(B=>[0,.5].map(Se=>{let Le=(ne/1500+Se)%1;return`<circle class="pulse" cx="${B.pin[0]}" cy="${B.pin[1]}" r="${(4+Le*16)*u}" opacity="${1-Le}"/>`}).join("")+`<circle cx="${B.pin[0]}" cy="${B.pin[1]}" r="${3.5*u}" fill="#fff"/>`).join(""),w){let B=i[T.h];[re,ue].forEach(Se=>Se.setAttribute("visibility","visible")),re.setAttribute("x1",s(B[2])),re.setAttribute("y1",r(B[3])),re.setAttribute("x2",w[0]),re.setAttribute("y2",w[1]),ue.setAttribute("transform",`translate(${w}) scale(${u*9})`)}else[re,ue].forEach(B=>B.setAttribute("visibility","hidden"));rt||requestAnimationFrame(W)},i=[["Titwala","टिटवाळा",73.203,19.297,1],["Thane","ठाणे",72.978,19.218,2],["Kalyan","कल्याण",73.135,19.243,1],["Badlapur","बदलापूर",73.265,19.155,1],["Boisar","बोईसर",72.756,19.8,1],["Jawhar","जव्हार",73.228,19.913,1],["Rajapur","राजापूर",73.518,16.657,1],["Ambadi","अंबाडी",73.06,19.44,1],["Vikramgad","विक्रमगड",73.09,19.82,1],["Wada","वाडा",73.135,19.655,1],["Ratnagiri","रत्नागिरी",73.33,16.99,4],["Palghar","पालघर",72.775,19.697,2],["Lanja","लांजा",73.548,16.855,1],["Dahanu","डहाणू",72.75,19.97,1],["Kasara","कसारा",73.475,19.645,1],["Sindhudurg","सिंधुदुर्ग",73.69,16.11,2],["Raigad","रायगड",73.18,18.52,2],["Nalasopara","नालासोपारा",72.83,19.418,1],["Bhiwandi","भिवंडी",73.063,19.296,1],["Shahapur","शहापूर",73.33,19.452,3],["Zadpoli","झडपोली",73.045,19.752,3],["Safale","सफाळे",72.835,19.577,1],["Murbad","मुरबाड",73.39,19.257,1],["Mokhada","मोखाडा",73.34,19.93,1]],e="http://www.w3.org/2000/svg",t=ae("#ambmap"),n=Math.cos(18.3*Math.PI/180)*100,s=ne=>(ne-72.5)*n,r=ne=>(20.4-ne)*100,a=(ne,D)=>Math.hypot(ne[0]-D[0],ne[1]-D[1])*1.112,o=[[["Palghar & Thane","पालघर, ठाणे"],72.6,73.85,19,20.25],[["Raigad","रायगड"],72.75,73.75,17.85,19.1],[["Ratnagiri & Sindhudurg","रत्नागिरी, सिंधुदुर्ग"],72.95,74.3,15.65,18],[["All Konkan","संपूर्ण कोकण"],72.4,74.4,15.65,20.3]],c=0,l=null,h=0,d=null,u=1;t.innerHTML=`<g>${Object.values(vn.map).flat().map(ne=>`<path class="d" d="M${ne.map(D=>s(D[0]).toFixed(1)+" "+r(D[1]).toFixed(1)).join("L")}Z"/>`).join("")}</g><g id="m-dn"></g><line id="m-l" stroke="#ffc51f" stroke-dasharray="6 6" stroke-width="3" vector-effect="non-scaling-stroke" visibility="hidden"/><g id="m-st"></g><g id="m-t" visibility="hidden"><circle r="1.6" fill="none" stroke="#fff" stroke-width="3" vector-effect="non-scaling-stroke"/><circle r=".6" fill="#fff"/></g><g id="m-calls"></g><g id="m-vans"></g>`;let p=ne=>t.querySelector(ne),v=()=>{let ne=o[c],D=t.getBoundingClientRect(),ee=D.width/D.height,re=s(ne[1]),ue=r(ne[4]),B=s(ne[2])-re,Se=r(ne[3])-ue;if(B/Se<ee){let Le=Se*ee;re-=(Le-B)/2,B=Le}else{let Le=B/ee;ue-=(Le-Se)/2,Se=Le}return[re,ue,B,Se]},f=Array.from({length:5},(ne,D)=>{let ee=document.createElementNS(e,"g");return ee.setAttribute("class","van-s"),ee.innerHTML=Yl(),p("#m-vans").append(ee),{g:ee,x:0,y:0,h:null,s:"idle",w:D*1100,f:1,tx:[...ee.querySelectorAll(".tx")],bl:ee.querySelector(".bl")}}),_=!1,E=0,w=null,A=Ve("path.d",t),T=f[0],m=ne=>{let D=0,ee=1e9;return i.forEach((re,ue)=>{let B=a(ne,[s(re[2]),r(re[3])]);B<ee&&(ee=B,D=ue)}),[D,ee]},M=ne=>{let D=t.createSVGPoint();return D.x=ne[0],D.y=ne[1],A.some(ee=>ee.isPointInFill(D))},L=(ne,D)=>{let ee=i[ne],re=Math.max(1,Math.round(D));ae("#dispatch").textContent=an?`सर्वात जवळचे ठिकाण: ${ee[1]}, सरळ रेषेत सुमारे ${re} किमी. येथे ${ee[4]} रुग्णवाहिका.`:`Closest station: ${ee[0]}, about ${re} km in a straight line. ${ee[4]>1?ee[4]+" ambulances are":"One ambulance is"} based there.`},R=ne=>{ne!==d&&(d=ne,S())},N=ne=>{let D=new DOMPoint(ne.clientX,ne.clientY).matrixTransform(t.getScreenCTM().inverse());return[D.x,D.y]},k=(ne,D,ee)=>{let re=i[D];ne.h=D,ne.x=s(re[2]),ne.y=r(re[3]),ne.pin=ee,ne.f=ee[0]<ne.x?-1:1,ne.goal=[ee[0]-ne.f*38*u,ee[1]-6*u],ne.f=ne.goal[0]<ne.x?-1:1,ne.s="go"},I=()=>{f.forEach((ne,D)=>{ne.s="idle",ne.w=500+D*900}),w=null};t.addEventListener("pointermove",ne=>{!w&&ne.pointerType==="mouse"&&R(m(N(ne))[0])}),t.addEventListener("pointerleave",()=>{w||R(null)}),t.addEventListener("click",ne=>{let D=N(ne),[ee,re]=m(D),ue=i[ee],B=[s(ue[2]),r(ue[3])];if(!M(D))for(let Se=.04;Se<1;Se+=.04){let Le=[D[0]+(B[0]-D[0])*Se,D[1]+(B[1]-D[1])*Se];if(M(Le)){D=Le;break}}w=D,R(ee),L(ee,a(D,B)),k(T,ee,D),rt&&(T.x=T.goal[0],T.y=T.goal[1]),(!_||rt)&&(_=!0,E=performance.now(),requestAnimationFrame(W))});let V=ne=>{let D=s(ne[2]),ee=r(ne[3]),re=l[2]*.06,ue=l[3]*.06;return D>l[0]+re&&D<l[0]+l[2]-re&&ee>l[1]+ue&&ee<l[1]+l[3]-ue};_n(t,ne=>{ne&&!_?(_=!0,E=performance.now(),requestAnimationFrame(W)):ne||(_=!1)},{th:.1}),tn.push(()=>{ae("#zoom").innerHTML=o.map((ne,D)=>`<button type="button" data-i="${D}" aria-pressed="${D===c}">${et(ne[0])}</button>`).join(""),ae("#dispatch").textContent="",l=v(),S()}),ae("#zoom").onclick=ne=>{let D=ne.target.closest("button");D&&(I(),d=null,ae("#dispatch").textContent="",g(+D.dataset.i))},addEventListener("resize",()=>{l=v(),S()}),ae("#van").innerHTML=`<svg viewBox="0 0 640 286">${Yl()}</svg>`;let $=ae("#van"),z=Ve(".wh",$),J=ae(".bl",$),G=0,se=0,pe=!1,ve=ne=>{if(!pe)return;let D=ae("#drive").getBoundingClientRect(),ee=innerWidth,re=St((innerHeight-D.top)/(innerHeight+D.height));se=-$.clientWidth*.6+re*(ee*.95),G+=(se-G)*.07,$.style.transform=`translateX(${G}px)`,z.forEach(ue=>ue.setAttribute("transform",`rotate(${G*1.7})`)),J.setAttribute("opacity",Math.floor(ne/240)%2?1:0),requestAnimationFrame(ve)};_n(ae("#drive"),ne=>{ne&&!pe?(pe=!0,requestAnimationFrame(ve)):ne||(pe=!1)})}{let i=[["10",["free CBSE schools","मोफत CBSE शाळा"],["English-medium schools with buses, science labs, computer rooms, books and residential places, all free of charge.","स्कूल बस, विज्ञान प्रयोगशाळा, संगणक कक्ष, पुस्तके आणि निवास, सर्व काही मोफत."],"educ17"],["35 lakh+",["notebooks every year","वह्या दरवर्षी"],["Handed out free to students in all five districts of Konkan.","कोकणातील पाचही जिल्ह्यांतील विद्यार्थ्यांना मोफत वाटप."],"educ45","३५ लाख+"],["15,000+",["students in free coaching","विद्यार्थी मोफत शिकवणीत"],["Extra classes for standards 5 to 10. From standard 9, free JEE and NEET preparation with teachers from IIT backgrounds.","इयत्ता ५ ते १० साठी शिकवणी. नववीपासून IIT पार्श्वभूमीच्या शिक्षकांकडून JEE व NEET ची मोफत तयारी."],"educ16"],["405+",["children, one home","मुले, एक घर"],["A free residential school in Zadpoli for children with disabilities. Five alumni work at IDBI Bank; 11 hold administrative posts.","झडपोली येथील दिव्यांग मुलांसाठी मोफत निवासी शाळा. ५ माजी विद्यार्थी IDBI बँकेत, ११ प्रशासकीय पदांवर."],"educ0"],["50,000+",["at career camps each year","विद्यार्थी दरवर्षी करिअर शिबिरांत"],["Free guidance on careers, higher education and competitive exams.","करिअर, उच्च शिक्षण आणि स्पर्धा परीक्षांविषयी मोफत मार्गदर्शन."],"educ34"],["50+",["new schools ahead","नवीन शाळांचे ध्येय"],["We aspire to establish 50+ new CBSE schools in Maharashtra.","महाराष्ट्रात ५० हून अधिक नवीन CBSE शाळा उभारण्याचे आमचे ध्येय."],"educ27"]],e=0,t=ae("#pad"),n=()=>Ve(".pg",t).forEach((h,d)=>{h.classList.toggle("gone",d<e),h.tabIndex=d===e?0:-1,h.setAttribute("aria-hidden",d!==e)});tn.push(()=>{t.innerHTML=i.map((h,d)=>`<button type="button" class="pg" style="z-index:${i.length-d}"><span class="in"><span><b>${an&&h[4]?h[4]:h[0]}</b><h3>${et(h[1])}</h3><p>${et(h[2])}</p></span><img src="${Li(h[3])}" alt="" loading="lazy"></span><small>${d<i.length-1?et(["Lift to turn","पान उचला"]):et(["Start again","पुन्हा सुरुवातीपासून"])}</small></button>`).join(""),n()});let s=null,r=0,a=()=>t.clientHeight,o=(h,d)=>{h.style.setProperty("--a",d+"deg"),h.style.setProperty("--sh",Math.min(.9,Math.abs(d)/90))},c=h=>{let d=e+h;Ve(".pg",t).forEach(u=>{u.classList.remove("held"),u.style.removeProperty("--a"),u.style.removeProperty("--sh")}),e=d>=i.length?0:Math.max(0,d),n()};t.addEventListener("pointerdown",h=>{let d=Ve(".pg",t)[e];s={x:h.clientX,y:h.clientY,p:d,back:null,a:0,touch:h.pointerType==="touch"},r=0}),t.addEventListener("pointermove",h=>{if(!s){if(h.pointerType==="mouse"&&!rt){let v=Ve(".pg",t)[e],S=cs(h,t)[1]/a();o(v,Math.max(0,S-.35)*26)}return}let d=h.clientX-s.x,u=s.y-h.clientY,p=s.touch?Math.abs(d)>Math.abs(u)?-d:0:u;if(r=Math.max(r,Math.abs(p)),r>6&&t.setPointerCapture(h.pointerId),p>=0)s.back&&(s.back.classList.remove("held"),s.back.style.removeProperty("--a"),s.back=null),s.p.classList.add("held"),s.a=Math.min(178,p/a()*(s.touch?260:200)),o(s.p,s.a),s.p.style.visibility=s.a>90?"hidden":"";else if(e>0){let v=Ve(".pg",t)[e-1];o(s.p,0),s.back=v,v.classList.remove("gone"),v.classList.add("held"),s.a=Math.max(0,90+p/a()*170),o(v,s.a)}});let l=()=>{if(!s)return;let h=s;if(s=null,h.p.style.visibility="",r<6)return c(1);if(h.back)return h.a<62?c(-1):c(0);c(h.a>50?1:0)};t.addEventListener("pointerup",l),t.addEventListener("pointercancel",()=>{s&&(s=null,Ve(".pg",t).forEach(h=>{h.style.visibility=""}),c(0))}),t.addEventListener("pointerleave",()=>{s||o(Ve(".pg",t)[e],0)}),t.onkeydown=h=>{let d={ArrowLeft:-1,ArrowRight:1," ":1,Enter:1}[h.key];d&&(h.preventDefault(),c(d),Ve(".pg",t)[e].focus({preventScroll:!0}))}}{let w=function(){[r,a,o]=Ii(e);let T=E("4,000+",t),m=E("8,000+",n);for(let M=0;M<s;M++){let L=f[M]*6.283*7,R=Math.sqrt(M*.618034%1);v[M*2]=a/2+Math.cos(L)*R*a*.8,v[M*2+1]=o/2+Math.sin(L)*R*o*.8;let N=I=>{S[M*2]=g[M*2]=0},k=I=>{let V=f[M]<.5?f[(M+7)%s]*o*.1:o*(.9+f[(M+7)%s]*.1);I[M*2]=f[(M+3)%s]*a,I[M*2+1]=V};if(N(),M<t){let I=T[M%T.length];S[M*2]=I[0],S[M*2+1]=I[1],k(g)}else{let I=m[(M-t)%m.length];g[M*2]=I[0],g[M*2+1]=I[1],k(S)}}l<0&&p.set(v)},A=function(T){if(!c)return;let m=Math.min(3,(T-u)/16.7||1);u=T;let M=i.getBoundingClientRect(),L=St(-M.top/(M.height-innerHeight)),R=L<.24?0:L<.62?1:2;R!==l&&(l=R,_=[v,S,g][R],Ve(".cw").forEach((I,V)=>I.classList.toggle("on",V===R))),r.clearRect(0,0,a,o);let N=Math.max(1.25,Math.min(2.3,a/640)),k=T/1e3;for(let I=0;I<2;I++){let V=I?t:0,W=I?s:t,$=l===0||l===I+1;r.globalAlpha=l===0?.8:$?1:.28,r.fillStyle=hs?I?"#1c3a6e":"#a8690c":I?"#f4eddc":"#f0b63a";for(let z=V;z<W;z++){let J=z*2,G=1-Math.pow(1-(.035+.06*f[z]),m),se=l===0||!$?9:.5,pe=p[J],ve=p[J+1];pe+=(_[J]+Math.sin(k*.5+f[z]*40)*se-pe)*(rt?1:G),ve+=(_[J+1]+Math.cos(k*.4+f[z]*70)*se-ve)*(rt?1:G);let ne=pe-h,D=ve-d,ee=ne*ne+D*D;if(ee<5200){let ue=(1-ee/5200)*7/(Math.sqrt(ee)+1);pe+=ne*ue,ve+=D*ue}p[J]=pe,p[J+1]=ve;let re=N*(.75+f[z]*.5)*($&&l?1.55:1);r.fillRect(pe,ve,re,re)}}r.globalAlpha=1,requestAnimationFrame(A)},i=ae("#crowd"),e=ae("#people"),t=4e3,n=8e3,s=t+n,r,a,o,c=!1,l=-1,h=-999,d=-999,u=0,p=new Float32Array(s*2),v=new Float32Array(s*2),S=new Float32Array(s*2),g=new Float32Array(s*2),f=Float32Array.from({length:s},Math.random),_=v,E=(T,m)=>{let M=document.createElement("canvas"),L=M.width=Math.round(a),R=M.height=Math.round(o),N=M.getContext("2d",{willReadFrequently:!0}),k=Math.min(a*.3,o*.46);N.font=`800 ${k}px Anek`;let I=N.measureText(T).width;I>a*.86&&(k*=a*.86/I),N.font=`800 ${k}px Anek`,N.textAlign="center",N.fillText(T,L/2,R*.44+k*.3);let V=N.getImageData(0,0,L,R).data,W=0;for(let J=3;J<V.length;J+=4)V[J]>128&&W++;let $=Math.sqrt(W/m)*.985,z=[];for(let J=0;J<R;J+=$)for(let G=0;G<L;G+=$)V[(Math.floor(J)*L+Math.floor(G))*4+3]>128&&z.push([G+(Math.random()-.5)*$*.5,J+(Math.random()-.5)*$*.5]);for(let J=z.length-1;J>0;J--){let G=Math.floor(Math.random()*(J+1));[z[J],z[G]]=[z[G],z[J]]}return z};i.addEventListener("pointermove",T=>{[h,d]=cs(T,e)}),i.addEventListener("pointerleave",()=>{h=-999}),document.fonts.ready.then(()=>document.fonts.load("800 100px Anek","4,000+")).then(()=>{w(),addEventListener("resize",w),_n(i,T=>{T&&!c?(c=!0,requestAnimationFrame(A)):T||(c=!1)})})}{let f=function(){[n,r,a]=Ii(e),[s]=Ii(t),o=[];let w=a*.92,A=document.createElement("canvas"),T=A.width=Math.round(r),m=A.height=Math.round(a),M=A.getContext("2d",{willReadFrequently:!0});M.font=`800 ${w}px Anek`;let L=M.measureText("1,00,000+").width;L>r*.94&&(w*=r*.94/L,M.font=`800 ${w}px Anek`),M.textBaseline="alphabetic";let R=M.measureText("1,00,000+").width,N=(r-R)/2,k=a/2+w*.34;M.fillText("1,00,000+",N,k),n.font=M.font,n.setLineDash([5,5]),n.lineWidth=1.2,n.strokeStyle="#8a7a5a90",n.strokeText("1,00,000+",N,k),n.setLineDash([]);let I=M.getImageData(0,0,T,m).data,V=(G,se)=>G>=0&&se>=0&&G<T&&se<m&&I[(Math.floor(se)*T+Math.floor(G))*4+3]>120,W=Math.max(1.7,w/118),$=-.32,z=w*.125,J=N;"1,00,000+".split("").forEach((G,se)=>{let pe=N+M.measureText("1,00,000+".slice(0,se+1)).width,ve=[];for(let ne=k-w;ne<k+w*.35;ne+=W){let D=null;for(let ee=J-2;ee<=pe+2;ee+=1){let re=ne+(ee-J)*$,ue=ee>=J&&ee<pe&&V(ee,re);if(ue&&D===null&&(D=ee),!ue&&D!==null){let B=Math.max(1,Math.round((ee-D)/z)),Se=B>1?(Math.round(ne/W)%3/3-.33)*z*.5:0;for(let Le=0;Le<B;Le++){let be=Le?D+(ee-D)*Le/B+Se:D-.8,me=Le<B-1?D+(ee-D)*(Le+1)/B+Se:ee+.8;me>be&&ve.push([be,ne+(be-J)*$,me,ne+(me-J)*$,W,ve.length])}D=null}}}o.push(...ve),J=pe}),c=o.map((G,se)=>se),S=null,rt&&(o.forEach(_),c=[]),h=o[0]?[o[0][0],o[0][1]]:[0,0],d=[...h]},_=function(w){let[A,T,m,M,L]=w,R=Math.random();n.lineCap="round",n.strokeStyle="#4a320c66",n.lineWidth=L*1.25,n.beginPath(),n.moveTo(A+.6,T+L*.75),n.lineTo(m+.6,M+L*.75),n.stroke();let N=n.createLinearGradient(A,T,m,M);N.addColorStop(0,"#8a5a10"),N.addColorStop(.22,"#cf9526"),N.addColorStop(.42+R*.16,R>.5?"#ffe3a0":"#f7cf74"),N.addColorStop(.8,"#c98e22"),N.addColorStop(1,"#80530e"),n.strokeStyle=N,n.lineWidth=L*1.08,n.beginPath(),n.moveTo(A,T),n.lineTo(m,M),n.stroke(),n.strokeStyle="#fff3cf59",n.lineWidth=L*.28,n.beginPath(),n.moveTo(A+(m-A)*.25,T+(M-T)*.25-L*.25),n.lineTo(A+(m-A)*.72,T+(M-T)*.72-L*.25),n.stroke()},E=function(w){if(!l)return;let A=Math.min(200,w-v);v=w;let T=h;if(c.length)if(u){let I=Math.pow(Math.max(26,a*.15),2),V=[],W=0;for(let $ of c){let z=o[$],J=(z[0]+z[2])/2-u[0],G=(z[1]+z[3])/2-u[1];W<26&&J*J+G*G<I?(_(z),W++,S=z):V.push($)}c=V,T=u}else{for(g+=A*o.length/11e3;g>=1&&c.length;)g--,S=o[c.shift()],_(S);S&&(T=c.length%2?[S[0],S[1]]:[S[2],S[3]])}else u?T=u:T=[r*.96,a*.2];let m=1-Math.exp(-A/(u?40:90));h[0]+=(T[0]-h[0])*m,h[1]+=(T[1]-h[1])*m,s.clearRect(0,0,r,a);let M=Math.max(44,a*.24),L=-.62+(u?0:Math.sin(w/130)*.05),R=h[0]+Math.cos(L)*M,N=h[1]+Math.sin(L)*M;if(S){s.strokeStyle="#4a320c40",s.lineWidth=2;let I=14+10*Math.sin(w/500);s.beginPath(),s.moveTo(S[2]+2,S[3]+4),s.quadraticCurveTo((S[2]+R)/2+2,Math.max(S[3],N)+I+30,R+2,N+4),s.stroke(),s.strokeStyle="#d9a137",s.lineWidth=1.8,s.beginPath(),s.moveTo(S[2],S[3]),s.quadraticCurveTo((S[2]+R)/2,Math.max(S[3],N)+I+24,R,N),s.stroke()}s.save(),s.translate(h[0],h[1]),s.rotate(L),s.fillStyle="#0003",s.beginPath(),s.moveTo(2,5),s.lineTo(M,2.5+5),s.lineTo(M,7.5),s.fill();let k=s.createLinearGradient(0,-2.6,0,2.6);k.addColorStop(0,"#f6f8fa"),k.addColorStop(.45,"#aeb6be"),k.addColorStop(1,"#5e666e"),s.fillStyle=k,s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(M*.3,-2.4,M*.94,-2.7),s.quadraticCurveTo(M+5,0,M*.94,2.7),s.quadraticCurveTo(M*.3,2.4,0,0),s.fill(),s.fillStyle="#5a4a2a",s.beginPath(),s.ellipse(M*.93,0,5,1,0,0,7),s.fill(),s.restore(),rt||requestAnimationFrame(E)},i=ae("#hoop"),e=ae("#cloth"),t=ae("#needle"),n,s,r,a,o=[],c=[],l=!1,h=[0,0],d=[0,0],u=null,p=0,v=0,S=null,g=0;i.addEventListener("pointermove",w=>{u=cs(w,i)}),i.addEventListener("pointerdown",w=>{u=cs(w,i)}),["pointerleave","pointercancel"].forEach(w=>i.addEventListener(w,()=>{u=null})),document.fonts.ready.then(()=>document.fonts.load("800 100px Anek","1,0+")).then(()=>{f();let w=innerWidth;addEventListener("resize",()=>{innerWidth!==w&&(w=innerWidth,f())}),_n(i,A=>{A&&!l?(l=!0,v=performance.now(),requestAnimationFrame(E)):A||(l=!1)},{th:.2})}),tn.push(()=>{ae("#tools").innerHTML=[["2,900+",["sewing machines given to women in need","गरजू महिलांना शिलाई मशीन"]],["2,700+",["flour mills (gharghanti) for home businesses","गरजू महिलांना घरघंटी"]],["16+",["leaf-plate (patravali) making machines","पत्रावळी बनवण्याची यंत्रे"]],["10,000+",["ASHA workers, health workers and policewomen honoured with a Paithani every year","आशा सेविका, आरोग्य कर्मचारी व महिला पोलिसांचा दरवर्षी पैठणी देऊन सन्मान"]]].map(w=>`<li><b>${w[0]}</b>${et(w[1])}</li>`).join(""),ae("#learn").textContent=et(["Free courses include mehendi, beauty parlour skills, personality development, cake making, aari work and sewing.","मोफत प्रशिक्षण: मेहंदी, ब्युटी पार्लर, व्यक्तिमत्त्व विकास, केक बनविणे, आरी वर्क आणि शिवणकाम."])})}{let u=function(v){if(!c)return;let S=Math.min(200,v-l)/1e3;h+=S,l=v;let g=v/1e3,f=h*.3*s,_=n.createLinearGradient(0,0,0,r);_.addColorStop(0,"#e9ecdf"),_.addColorStop(.26,"#dfe0c4"),_.addColorStop(.27,"#6d5135"),_.addColorStop(1,"#2a2118"),n.fillStyle=_,n.fillRect(0,0,s,r);for(let E of a){let w=Math.abs(E.x-o);o>=0&&w<40+E.s*E.s*130?E.v=1:E.v<.5&&E.x<f&&(E.v=.55),E.g<E.v&&(E.g=Math.min(E.v,E.g+S*(.5+E.s*.5)));let A=62*E.z*E.h*E.g;if(n.fillStyle="#1f170f",n.fillRect(E.x-2*E.z,E.y,5*E.z,1.6*E.z),A<1)continue;let T=Math.sin(g*1.1+E.x*.012+E.s)*.1+(o>=0&&w<90?(E.x<o?-1:1)*(1-w/90)*.28:0),m=9,M=St((E.g-.55)/.45);n.fillStyle=`rgb(${Math.round(70+60*M+26*E.s)},${Math.round(104+26*E.s)},${Math.round(56-10*M)})`;for(let L=0;L<m;L++){let R=L/m,N=Math.max(1,1.7*E.z);n.fillRect(E.x+T*A*R*R+(L%2?1:-1)*E.z*(L%3)*1.4,E.y-A*R,N,N*1.8)}if(M>0){n.fillStyle=E.s>.5?"#efc25c":"#d19a33";let L=E.x+T*A,R=E.y-A;for(let N=0;N<7;N++){let k=2*E.z*M;n.fillRect(L+(N%2*2-1)*E.z*1.7+T*N*2,R-N*2.1*E.z+6*E.z,k,k*1.3)}}}rt||requestAnimationFrame(u)},i=[[["Dairy","दुग्धव्यवसाय"],["extra income through dairy activities","दुग्ध उपक्रमांतून पूरक उत्पन्न"]],[["Vegetables","भाजीपाला लागवड"],["making better use of available farmland","उपलब्ध जमिनीचा चांगला वापर"]],[["Animal husbandry","पशुपालन"],["livestock care and allied activities","पशुधनाची काळजी आणि संलग्न उपक्रम"]],[["Year-round crops","बारमाही शेती"],["keeping the land working in every season","प्रत्येक हंगामात सुरू राहणारी लागवड"]],[["Poultry","कुक्कुटपालन"],["an additional livelihood for the family","कुटुंबासाठी अतिरिक्त उपजीविका"]],[["Better methods","कृषी विकास"],["improving practice and using resources well","सुधारित पद्धती आणि संसाधनांचा उत्पादक वापर"]]];tn.push(()=>{ae("#areas").innerHTML=i.map(v=>`<li><b>${et(v[0])}</b><span>${et(v[1])}</span></li>`).join("")});let e=ae("#field"),t=ae("#crop"),n,s,r,a=[],o=-1,c=!1,l=0,h=0,d=()=>{[n,s,r]=Ii(t),a=[];let v=11;for(let S=0;S<v;S++){let g=S/(v-1),f=r*(.3+.72*Math.pow(g,1.35)),_=.34+g*.95,E=13*_;for(let w=-E;w<s+E;w+=E)a.push({x:w+(Math.random()-.5)*E*.6,y:f+(Math.random()-.5)*5*_,z:_,g:rt?1:0,v:0,h:.7+Math.random()*.6,s:Math.random()})}};d();let p=innerWidth;addEventListener("resize",()=>{innerWidth!==p&&(p=innerWidth,d())}),e.addEventListener("pointermove",v=>{o=cs(v,e)[0]}),e.addEventListener("pointerleave",()=>{o=-1}),_n(e,v=>{v&&!c?(c=!0,l=performance.now(),requestAnimationFrame(u)):v||(c=!1)})}var js=vn.photos,Ci=0,Tu=ae("#light"),$s=i=>{Ci=(i+js.length)%js.length,ae("#light-i").src=Li(js[Ci][0]),ae("#light-i").alt=fo[js[Ci][1]][0]},uo=(i,e)=>{js=i,$s(e),Tu.showModal()};ae("#lp").onclick=()=>$s(Ci-1);ae("#ln").onclick=()=>$s(Ci+1);Tu.addEventListener("keydown",i=>{i.key==="ArrowLeft"&&$s(Ci-1),i.key==="ArrowRight"&&$s(Ci+1)});var fo={all:["Everything","सर्व"],community:["Schools & community","शाळा व समाज"],health:["Healthcare","आरोग्य"],education:["Education","शिक्षण"],women:["Women","महिला"],careers:["Careers","करिअर"],farming:["Farming","शेती"]};Ve("[data-strip]").forEach(i=>{let e=vn.photos.filter(l=>l[1]===i.dataset.strip),t=l=>e.map((h,d)=>`<button type="button" data-i="${d}"${l} aria-label="${fo[h[1]][0]} photo ${d+1}"><img src="${Li(h[0],"t")}" alt="" loading="lazy" width="${Math.round(210*h[2])}" height="210"></button>`).join("");if(i.innerHTML=t("")+(rt?"":t(' tabindex="-1" aria-hidden="true"')),i.onclick=l=>{let h=l.target.closest("button");h&&uo(e,+h.dataset.i)},rt)return;let n=!1,s=0,r=0,a=0,o=()=>i.children[e.length].offsetLeft-i.children[0].offsetLeft,c=l=>{if(!n)return;let h=Math.min(60,l-r);if(r=l,Math.abs(i.scrollLeft-s)>2&&(s=i.scrollLeft),l>a&&!i.matches(":hover")&&!i.contains(document.activeElement)&&!Ve("dialog").some(d=>d.open)){s+=h*.045;let d=o();d>0&&s>=d&&(s-=d),i.scrollLeft=s}requestAnimationFrame(c)};["touchstart","touchmove","touchend","wheel"].forEach(l=>i.addEventListener(l,()=>{a=performance.now()+1800},{passive:!0})),_n(i,l=>{l&&!n?(n=!0,r=performance.now(),requestAnimationFrame(c)):l||(n=!1)})});Ve("[data-n]").forEach(i=>{if(rt)return;let e=+i.dataset.n;_n(i,t=>{if(!t)return;let n=performance.now(),s=r=>{let a=St((r-n)/1500);i.textContent=Math.round(e*(1-Math.pow(1-a,3))),a<1&&requestAnimationFrame(s)};requestAnimationFrame(s)},{th:.4,once:!0})});{let S=function(){let f=i.clientWidth,_=i.clientHeight;d=f<700?190:300,u=f<700?150:220;let E=10,w=new Set,A=Math.ceil(_/u)+1;for(let T=Math.floor(-n/d)-1;T<=Math.ceil((f-n)/d);T++){let m=p(T,2)*u*.5;for(let M=Math.floor((-s-m)/u)-1;M<=Math.floor((-s-m)/u)+A;M++){let L=T+","+M;w.add(L);let R=h.get(L);if(!R){R=document.createElement("button"),R.type="button",R.tabIndex=-1;let N=p(T*37+M*23,t.length);R.dataset.i=N,R.style.width=d-E+"px",R.style.height=u-E+"px",R.innerHTML=`<img src="${Li(t[N][0],"t")}" alt="" draggable="false">`,i.append(R),h.set(L,R)}R.style.transform=`translate(${T*d+n}px,${M*u+m+s}px)`}}h.forEach((T,m)=>{w.has(m)||(T.remove(),h.delete(m))})},g=function(){l&&(o||(n+=r,s+=a,r+=((rt?0:-.35)-r)*.03,a+=((rt?0:-.12)-a)*.03),(!rt||Math.abs(r)+Math.abs(a)>.01)&&S(),requestAnimationFrame(g))},i=ae("#wall"),e="all",t=[],n=0,s=0,r=-.35,a=-.12,o=null,c=0,l=!1,h=new Map,d,u,p=(f,_)=>(f%_+_)%_,v=f=>{e=f,t=vn.photos.filter(_=>f==="all"||_[1]===f),f==="all"&&(t=t.map((_,E)=>[_,E*7919%401]).sort((_,E)=>_[1]-E[1]).map(_=>_[0])),h.forEach(_=>_.remove()),h.clear(),S()};tn.push(()=>{ae("#gchips").innerHTML=Object.keys(fo).map(f=>`<button type="button" data-c="${f}" aria-pressed="${f===e}">${et(fo[f])}</button>`).join("")}),ae("#gchips").onclick=f=>{let _=f.target.closest("button");_&&(v(_.dataset.c),Ve("#gchips button").forEach(E=>E.setAttribute("aria-pressed",E===_)))},i.addEventListener("pointerdown",f=>{o=[f.clientX,f.clientY],c=0,i.classList.add("drag")}),addEventListener("pointermove",f=>{if(!o)return;let _=f.clientX-o[0],E=f.clientY-o[1];c+=Math.abs(_)+Math.abs(E),n+=_,s+=E,r=_,a=E,o=[f.clientX,f.clientY],S()}),["pointerup","pointercancel"].forEach(f=>addEventListener(f,()=>{o=null,i.classList.remove("drag")})),i.addEventListener("click",f=>{let _=f.target.closest("button");_&&c<8&&uo(t,+_.dataset.i)}),i.addEventListener("keydown",f=>{let _={ArrowLeft:[22,0],ArrowRight:[-22,0],ArrowUp:[0,22],ArrowDown:[0,-22]}[f.key];_&&(f.preventDefault(),[r,a]=_),f.key==="Enter"&&f.target===i&&uo(t,0)}),_n(i,f=>{f&&!l?(l=!0,t.length||v("all"),g()):f||(l=!1)}),addEventListener("resize",()=>t.length&&S())}var x0=i=>`<iframe src="https://www.youtube-nocookie.com/embed/${i}?autoplay=1&rel=0&playsinline=1" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`,y0=location.protocol==="file:",ec=(i,e)=>(yn.pause(),go(!0),y0?window.open("https://www.youtube.com/watch?v="+e,"_blank","noopener"):(i.innerHTML=x0(e),!0)),wu=ae("#vdlg");wu.addEventListener("close",()=>{ae("#vbox").innerHTML="",go(!1)});var Eu=(i,e)=>{ae("#vbox").classList.toggle("v",!!e),ec(ae("#vbox"),i)===!0&&wu.showModal()};{let i={healing:["Patients","रुग्णांचे अनुभव"],learning:["Students","विद्यार्थी"],women:["Women","महिला"],songs:["Songs & talks","गाणी व भाषणे"],shorts:["Shorts","शॉर्ट्स"]},e="healing",t="Oy5PSmJQ_QU",n=()=>{let r=vn.yt.find(a=>a[0]===t);ae("#screen").innerHTML=`<button type="button" aria-label="${Ai(r[2])}"><img src="img/yt/${t}.jpg" alt="" loading="lazy"><i class="play"></i><strong>${Ai(r[2])}</strong></button>`},s=()=>{ae("#vchips").innerHTML=Object.keys(i).map(r=>`<button type="button" data-c="${r}" aria-pressed="${r===e}">${et(i[r])}</button>`).join(""),ae("#reel").innerHTML=vn.yt.filter(r=>r[1]===e).map(r=>`<button type="button" data-v="${r[0]}" class="${e==="shorts"?"v":""}" aria-current="${r[0]===t}"><img src="img/yt/${r[0]}.jpg" alt="" loading="lazy"><span>${Ai(r[2])}</span></button>`).join("")};ae("#screen").onclick=r=>{r.target.closest("button")&&ec(ae("#screen"),t)},ae("#vchips").onclick=r=>{let a=r.target.closest("button");a&&(e=a.dataset.c,s(),ae("#reel").scrollLeft=0)},ae("#reel").onclick=r=>{let a=r.target.closest("button");if(a){if(e==="shorts")return Eu(a.dataset.v,1);t=a.dataset.v,n(),Ve("#reel button").forEach(o=>o.setAttribute("aria-current",o===a)),ec(ae("#screen"),t),ae("#screen").scrollIntoView({block:"center",behavior:rt?"auto":"smooth"})}},tn.push(s),n(),_n(ae("#videos"),r=>{!r&&ae("#screen iframe")&&(n(),go(!1))})}{let i=[[["a free ambulance","मोफत रुग्णवाहिका"],"9689148614",["Open 24 hours, across Konkan.","२४ तास, संपूर्ण कोकणात."]],[["the Zadpoli or Shahapur hospital","झडपोली किंवा शहापूर रुग्णालय"],"9921892219",["Free treatment, surgery, tests and medicines.","मोफत उपचार, शस्त्रक्रिया, तपासण्या व औषधे."]],[["the Ratnagiri hospital","रत्नागिरी रुग्णालय"],"7208612222",["Free treatment, surgery, tests and medicines.","मोफत उपचार, शस्त्रक्रिया, तपासण्या व औषधे."]],[["another hospital enquiry","इतर रुग्णालयीन चौकशी"],"9046635111",["Hospital enquiries.","रुग्णालयीन चौकशी."]],[["a free clinic","मोफत दवाखाना"],"8805200520",["50+ clinics, 100+ doctors.","५०+ दवाखाने, १००+ डॉक्टर."]],[["a school place","शाळेत प्रवेश"],"9921892219",["General and education enquiries.","सामान्य व शैक्षणिक चौकशी."]],[["the school for children with disabilities","दिव्यांग मुलांची निवासी शाळा"],"8390310710",["Free residential school in Zadpoli.","झडपोली येथील मोफत निवासी शाळा."]],[["a library or exam coaching","अभ्यासिका किंवा स्पर्धा परीक्षा मार्गदर्शन"],"9325877687",["Free libraries and UPSC-MPSC centres.","मोफत अभ्यासिका व UPSC-MPSC केंद्रे."]],[["police or army training","पोलीस किंवा सैन्य भरती प्रशिक्षण"],"7083454777",["36 free pre-recruitment academies.","३६ मोफत भरतीपूर्व अकादमी."]],[["training for women","महिलांसाठी प्रशिक्षण"],"9046635111",["Women’s empowerment programmes.","महिला सक्षमीकरण उपक्रम."]],[["farming guidance","शेतीविषयक मार्गदर्शन"],"9921892219",["Free guidance for farming families.","शेतकरी कुटुंबांसाठी मोफत मार्गदर्शन."]],[["something else","इतर काही"],"7798856788",["Our main office.","आमचे मुख्य कार्यालय."]]],e=ae("#need"),t=ae("#needs"),n=0,s=0,r=()=>{let l=i[n];e.textContent=et(l[0]),ae("#answer").innerHTML=`<a href="tel:${l[1]}">${l[1]}</a><p>${et(l[2])}</p>`},a=l=>{s=(l+i.length)%i.length,Ve("li",t).forEach((h,d)=>h.classList.toggle("hi",d===s)),t.setAttribute("aria-activedescendant","nd"+s),Ve("li",t)[s].scrollIntoView({block:"nearest"})},o=l=>{t.hidden=!l,e.setAttribute("aria-expanded",l),l&&(a(n),t.focus({preventScroll:!0}))},c=l=>{n=l,Ve("li",t).forEach((h,d)=>h.setAttribute("aria-selected",d===l)),r(),o(!1),e.focus({preventScroll:!0})};tn.push(()=>{t.innerHTML=i.map((l,h)=>`<li role="option" id="nd${h}" aria-selected="${h===n}">${et(l[0])}</li>`).join(""),r()}),e.onclick=()=>o(t.hidden),t.onclick=l=>{let h=l.target.closest("li");h&&c(Ve("li",t).indexOf(h))},t.onpointermove=l=>{let h=l.target.closest("li");if(h){let d=Ve("li",t).indexOf(h);d!==s&&a(d)}},t.onkeydown=l=>{let h={ArrowDown:1,ArrowUp:-1}[l.key];h?(l.preventDefault(),a(s+h)):l.key==="Enter"||l.key===" "?(l.preventDefault(),c(s)):l.key==="Escape"?(o(!1),e.focus()):l.key==="Tab"&&o(!1)},e.onkeydown=l=>{l.key==="ArrowDown"&&(l.preventDefault(),o(!0))},addEventListener("pointerdown",l=>{l.target.closest(".pick")||o(!1)}),ae("#vol").onsubmit=l=>{l.preventDefault();let h=new FormData(l.target);location.href=`mailto:jijaucsr.com@gmail.com?subject=${encodeURIComponent("Volunteer: "+h.get("name"))}&body=${encodeURIComponent(`Name: ${h.get("name")}
Phone: ${h.get("phone")}
How I would like to help: ${h.get("how")||"-"}`)}`}}var vu=ae("#sheet"),_0={healthcare:"health",education:"education",careers:"careers",women:"women",farming:"farming"};document.addEventListener("click",i=>{let e=i.target.closest("[data-sheet]"),t=i.target.closest("[data-play]"),n=i.target.closest("[data-close]");if(t&&Eu(t.dataset.play,"tall"in t.dataset),n&&n.closest("dialog").close(),e){let s=e.dataset.sheet,r=vn.sheets[s][an?"mr":"en"],a=vn.photos.filter(o=>o[1]===_0[s]);ae("#sheet-t").textContent=r.t,ae("#sheet-b").innerHTML=r.s.map(o=>`<h3>${Ai(o.h)}</h3>${o.p.map(c=>`<p>${fu(c)}</p>`).join("")}${o.l?`<ul>${o.l.map(c=>`<li>${Ai(c)}</li>`).join("")}</ul>`:""}${(o.p2||[]).map(c=>`<p>${fu(c)}</p>`).join("")}`).join("")+(a.length?`<div class="sheet-pics">${a.map((o,c)=>`<button type="button" data-i="${c}" aria-label="Open photo ${c+1}"><img src="${Li(o[0],"t")}" alt="" loading="lazy"></button>`).join("")}</div>`:""),ae("#sheet-b").onclick=o=>{let c=o.target.closest(".sheet-pics button");c&&uo(a,+c.dataset.i)},vu.showModal(),vu.scrollTop=0}});Ve("dialog").forEach(i=>i.addEventListener("click",e=>{e.target===i&&i.close()}));Ve("#menu a").forEach(i=>{let e=ae(i.getAttribute("href"));new IntersectionObserver(t=>t.forEach(n=>i.classList.toggle("cur",n.isIntersecting)),{rootMargin:"-45% 0px -50%"}).observe(e)});xu(er.get("jijau-lang")==="1"?1:0);po();it&&(it.S.day=it.S.dayNow=hs?1:0);tc();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
