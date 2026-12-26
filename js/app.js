(()=>{var Yc=0,sl=1,Kc=2;var zs=1,Jc=2,ns=3,ri=0,Xt=1,Cn=2,bi=0,is=1,rl=2,al=3,ol=4,jc=5;var Ti=100,Qc=101,$c=102,eh=103,th=104,nh=200,ih=201,sh=202,rh=203,ll=204,cl=205,ah=206,oh=207,lh=208,ch=209,hh=210,uh=211,dh=212,fh=213,ph=214,Fr=0,zr=1,Br=2,Yi=3,kr=4,Vr=5,Hr=6,Gr=7,hl=0,mh=1,gh=2,Pn=0,ul=1,dl=2,fl=3,pl=4,ml=5,gl=6,vl=7;var xl=300,Gn=301,ai=302,Bs=303,ks=304,Wr=1e3,Tn=1001,Xr=1002,yt=1003,va=1004;var yl=1005;var Gt=1006,vh=1007;var wi=1008;var tn=1009,_l=1010,Ml=1011,ss=1012,xa=1013,pn=1014,rn=1015,mn=1016,ya=1017,_a=1018,Ei=1020,Sl=35902,bl=35899,Tl=1021,wl=1022,gn=1023,En=1026,In=1027,El=1028,Ma=1029,oi=1030,Sa=1031;var ba=1033,Vs=33776,Hs=33777,Gs=33778,Ws=33779,Ta=35840,wa=35841,Ea=35842,Aa=35843,Ra=36196,Ca=37492,Pa=37496,Ia=37488,La=37489,Xs=37490,Na=37491,Ua=37808,Da=37809,Oa=37810,Fa=37811,za=37812,Ba=37813,ka=37814,Va=37815,Ha=37816,Ga=37817,Wa=37818,Xa=37819,qa=37820,Za=37821,Ya=36492,Ka=36494,Ja=36495,ja=36283,Qa=36284,qs=36285,$a=36286;var xs=2300,qr=2301,Dr=2302,Jo=2303,jo=2400,Qo=2401,$o=2402;var xh=3200;var Al=0,yh=1,Wn="",jt="srgb",ys="srgb-linear",_s="linear",st="srgb";var Or=7680;var _h=519,Mh=512,Sh=513,bh=514,Rl=515,Th=516,wh=517,Cl=518,Pl=519,Eh=35044;var Il="300 es",sn=2e3,Ms=2001;function Fu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var zu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zu.Float16Array=Float16Array);function Bu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ah(){let i=Ss("canvas");return i.style.display="block",i}var xc={},Ki=null;function Ll(...i){let e="THREE."+i.shift();Ki?Ki("log",e,...i):console.log(e,...i)}function Rh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=Rh(i);let e="THREE."+i.shift();if(Ki)Ki("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function De(...i){i=Rh(i);let e="THREE."+i.shift();if(Ki)Ki("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wn(...i){let e=i.join(" ");e in xc||(xc[e]=!0,Fe(...i))}function Ch(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ph={[Fr]:Fr,[Br]:Hr,[kr]:kr,[Yi]:Vr,[zr]:zr,[Hr]:Br,[Gr]:Gr,[Vr]:Yi},An=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var To=Math.PI/180,Zr=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function ku(i,e){return(i%e+e)%e}function wo(i,e,t){return(1-t)*i+t*e}function eo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Hu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],v=r[a+2],S=r[a+3];if(d!==S||c!==u||l!==f||h!==v){let m=c*u+l*f+h*v+d*S;m<0&&(u=-u,f=-f,v=-v,S=-S,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),E=Math.sin(y);g=Math.sin(g*y)/E,o=Math.sin(o*y)/E,c=c*g+u*o,l=l*g+f*o,h=h*g+v*o,d=d*g+S*o}else{c=c*g+u*o,l=l*g+f*o,h=h*g+v*o,d=d*g+S*o;let y=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=y,l*=y,h*=y,d*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],v=r[a+3];return e[t]=o*v+h*d+c*f-l*u,e[t+1]=c*v+h*u+l*d-o*f,e[t+2]=l*v+h*f+o*u-c*d,e[t+3]=h*v-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*v,this._y=l*f*d-u*h*v,this._z=l*h*v+u*f*d,this._w=l*h*d-u*f*v;break;case"YXZ":this._x=u*h*d+l*f*v,this._y=l*f*d-u*h*v,this._z=l*h*v-u*f*d,this._w=l*h*d+u*f*v;break;case"ZXY":this._x=u*h*d-l*f*v,this._y=l*f*d+u*h*v,this._z=l*h*v+u*f*d,this._w=l*h*d-u*f*v;break;case"ZYX":this._x=u*h*d-l*f*v,this._y=l*f*d+u*h*v,this._z=l*h*v-u*f*d,this._w=l*h*d+u*f*v;break;case"YZX":this._x=u*h*d+l*f*v,this._y=l*f*d+u*h*v,this._z=l*h*v-u*f*d,this._w=l*h*d-u*f*v;break;case"XZY":this._x=u*h*d-l*f*v,this._y=l*f*d-u*h*v,this._z=l*h*v+u*f*d,this._w=l*h*d+u*f*v;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Eo.copy(this).projectOnVector(e),this.sub(Eo)}reflect(e){return this.sub(Eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eo=new Z,yc=new Rn,ke=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],v=n[8],S=s[0],m=s[3],g=s[6],y=s[1],E=s[4],w=s[7],A=s[2],T=s[5],p=s[8];return r[0]=a*S+o*y+c*A,r[3]=a*m+o*E+c*T,r[6]=a*g+o*w+c*p,r[1]=l*S+h*y+d*A,r[4]=l*m+h*E+d*T,r[7]=l*g+h*w+d*p,r[2]=u*S+f*y+v*A,r[5]=u*m+f*E+v*T,r[8]=u*g+f*w+v*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,v=t*d+n*u+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return e[0]=d*S,e[1]=(s*l-h*n)*S,e[2]=(o*n-s*a)*S,e[3]=u*S,e[4]=(h*t-s*c)*S,e[5]=(s*r-o*t)*S,e[6]=f*S,e[7]=(n*c-l*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ao.makeScale(e,t)),this}rotate(e){return wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ao.makeRotation(-e)),this}translate(e,t){return wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ao.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ao=new ke,_c=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gu(){let i={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===st&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?_s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ys]:{primaries:e,whitePoint:n,transfer:_s,toXYZ:_c,fromXYZ:Mc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:st,toXYZ:_c,fromXYZ:Mc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),i}var Qe=Gu();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ui,Yr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ui===void 0&&(Ui=Ss("canvas")),Ui.width=e.width,Ui.height=e.height;let s=Ui.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ui}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ss("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vn(t[n]/255)*255):t[n]=Vn(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wu=0,Ji=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var Xu=0,Co=new Z,Zt=class i extends An{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=Gt,a=wi,o=gn,c=tn,l=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=Zs(),this.name="",this.source=new Ji(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Co).x}get height(){return this.source.getSize(Co).y}get depth(){return this.source.getSize(Co).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wr:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wr:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=xl;Zt.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ye(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],v=c[9],S=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(v+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,w=(f+1)/2,A=(g+1)/2,T=(h+u)/4,p=(d+S)/4,M=(v+m)/4;return E>w&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=p/n):w>A?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=T/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=M/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-v)*(m-v)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(d-S)/y,this.z=(u-h)/y,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kr=class extends An{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ji(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$t=class extends Kr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bs=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jr=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yt,this.minFilter=yt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,d,u,f,v,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,f,v,S,m)}set(e,t,n,s,r,a,o,c,l,h,d,u,f,v,S,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=v,g[11]=S,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Di.setFromMatrixColumn(e,0).length(),r=1/Di.setFromMatrixColumn(e,1).length(),a=1/Di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,v=o*h,S=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+v*l,t[5]=u-S*l,t[9]=-o*c,t[2]=S-u*l,t[6]=v+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,v=l*h,S=l*d;t[0]=u+S*o,t[4]=v*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-v,t[6]=S+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,v=l*h,S=l*d;t[0]=u-S*o,t[4]=-a*d,t[8]=v+f*o,t[1]=f+v*o,t[5]=a*h,t[9]=S-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*d,v=o*h,S=o*d;t[0]=c*h,t[4]=v*l-f,t[8]=u*l+S,t[1]=c*d,t[5]=S*l+u,t[9]=f*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,v=o*c,S=o*l;t[0]=c*h,t[4]=S-u*d,t[8]=v*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+v,t[10]=u-S*d}else if(e.order==="XZY"){let u=a*c,f=a*l,v=o*c,S=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+S,t[5]=a*h,t[9]=f*d-v,t[2]=v*d-f,t[6]=o*h,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qu,e,Zu)}lookAt(e,t,n){let s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Zn.crossVectors(n,Kt),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Zn.crossVectors(n,Kt)),Zn.normalize(),lr.crossVectors(Kt,Zn),s[0]=Zn.x,s[4]=lr.x,s[8]=Kt.x,s[1]=Zn.y,s[5]=lr.y,s[9]=Kt.y,s[2]=Zn.z,s[6]=lr.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],v=n[2],S=n[6],m=n[10],g=n[14],y=n[3],E=n[7],w=n[11],A=n[15],T=s[0],p=s[4],M=s[8],N=s[12],R=s[1],I=s[5],k=s[9],L=s[13],V=s[2],X=s[6],$=s[10],z=s[14],j=s[3],W=s[7],se=s[11],pe=s[15];return r[0]=a*T+o*R+c*V+l*j,r[4]=a*p+o*I+c*X+l*W,r[8]=a*M+o*k+c*$+l*se,r[12]=a*N+o*L+c*z+l*pe,r[1]=h*T+d*R+u*V+f*j,r[5]=h*p+d*I+u*X+f*W,r[9]=h*M+d*k+u*$+f*se,r[13]=h*N+d*L+u*z+f*pe,r[2]=v*T+S*R+m*V+g*j,r[6]=v*p+S*I+m*X+g*W,r[10]=v*M+S*k+m*$+g*se,r[14]=v*N+S*L+m*z+g*pe,r[3]=y*T+E*R+w*V+A*j,r[7]=y*p+E*I+w*X+A*W,r[11]=y*M+E*k+w*$+A*se,r[15]=y*N+E*L+w*z+A*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],v=e[3],S=e[7],m=e[11],g=e[15],y=c*f-l*u,E=o*f-l*d,w=o*u-c*d,A=a*f-l*h,T=a*u-c*h,p=a*d-o*h;return t*(S*y-m*E+g*w)-n*(v*y-m*A+g*T)+s*(v*E-S*A+g*p)-r*(v*w-S*T+m*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],v=e[12],S=e[13],m=e[14],g=e[15],y=t*o-n*a,E=t*c-s*a,w=t*l-r*a,A=n*c-s*o,T=n*l-r*o,p=s*l-r*c,M=h*S-d*v,N=h*m-u*v,R=h*g-f*v,I=d*m-u*S,k=d*g-f*S,L=u*g-f*m,V=y*L-E*k+w*I+A*R-T*N+p*M;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/V;return e[0]=(o*L-c*k+l*I)*X,e[1]=(s*k-n*L-r*I)*X,e[2]=(S*p-m*T+g*A)*X,e[3]=(u*T-d*p-f*A)*X,e[4]=(c*R-a*L-l*N)*X,e[5]=(t*L-s*R+r*N)*X,e[6]=(m*w-v*p-g*E)*X,e[7]=(h*p-u*w+f*E)*X,e[8]=(a*k-o*R+l*M)*X,e[9]=(n*R-t*k-r*M)*X,e[10]=(v*T-S*w+g*y)*X,e[11]=(d*w-h*T-f*y)*X,e[12]=(o*N-a*I-c*M)*X,e[13]=(t*I-n*N+s*M)*X,e[14]=(S*E-v*A-m*y)*X,e[15]=(h*A-d*E+u*y)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,v=r*d,S=a*h,m=a*d,g=o*d,y=c*l,E=c*h,w=c*d,A=n.x,T=n.y,p=n.z;return s[0]=(1-(S+g))*A,s[1]=(f+w)*A,s[2]=(v-E)*A,s[3]=0,s[4]=(f-w)*T,s[5]=(1-(u+g))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(v+E)*p,s[9]=(m-y)*p,s[10]=(1-(u+S))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Di.set(s[0],s[1],s[2]).length(),o=Di.set(s[4],s[5],s[6]).length(),c=Di.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);let l=1/a,h=1/o,d=1/c;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=d,cn.elements[9]*=d,cn.elements[10]*=d,t.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=sn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),v,S;if(c)v=r/(a-r),S=a*r/(a-r);else if(o===sn)v=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Ms)v=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=sn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),v,S;if(c)v=1/(a-r),S=a/(a-r);else if(o===sn)v=-2/(a-r),S=-(a+r)/(a-r);else if(o===Ms)v=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=v,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Di=new Z,cn=new mt,qu=new Z(0,0,0),Zu=new Z(1,1,1),Zn=new Z,lr=new Z,Kt=new Z,Sc=new mt,bc=new Rn,jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bc.setFromEuler(this),this.setFromQuaternion(bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var ji=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yu=0,Tc=new Z,Oi=new Rn,On=new mt,cr=new Z,ps=new Z,Ku=new Z,Ju=new Rn,wc=new Z(1,0,0),Ec=new Z(0,1,0),Ac=new Z(0,0,1),Rc={type:"added"},ju={type:"removed"},Fi={type:"childadded",child:null},Po={type:"childremoved",child:null},Io=!0,Lo=!0,fn=class i extends An{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Z,t=new jn,n=new Rn,s=new Z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new ke}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Io,this.matrixWorldAutoUpdate=Lo,this.matrixWorldNeedsUpdate=!1,this.layers=new ji,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(wc,e)}rotateY(e){return this.rotateOnAxis(Ec,e)}rotateZ(e){return this.rotateOnAxis(Ac,e)}translateOnAxis(e,t){return Tc.copy(e).applyQuaternion(this.quaternion),this.position.add(Tc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wc,e)}translateY(e){return this.translateOnAxis(Ec,e)}translateZ(e){return this.translateOnAxis(Ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cr.copy(e):cr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(ps,cr,this.up):On.lookAt(cr,ps,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(On),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(De("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rc),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ju),Po.child=e,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),On.multiply(e.parent.matrixWorld)),e.applyMatrix4(On),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rc),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,Ku),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,Ju,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Io}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Io=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo=e}};fn.DEFAULT_UP=new Z(0,1,0);var _i=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qu={type:"move"},Qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let S of e.hand.values()){let m=t.getJointPose(S,n),g=this._getHandJoint(l,S);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,v=.005;l.inputState.pinching&&u>f+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},mi={h:0,s:0,l:0};function No(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=ku(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=No(a,r,e+1/3),this.g=No(a,r,e),this.b=No(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=Ih[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return Qe.workingToColorSpace(Dt.copy(this),e),Math.round(Ye(Dt.r*255,0,255))*65536+Math.round(Ye(Dt.g*255,0,255))*256+Math.round(Ye(Dt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Dt.copy(this),t);let n=Dt.r,s=Dt.g,r=Dt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=jt){Qe.workingToColorSpace(Dt.copy(this),e);let t=Dt.r,n=Dt.g,s=Dt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hn),this.setHSL(hn.h+e,hn.s+t,hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hn),e.getHSL(mi),hn.s===0&&(hn.h=mi.h),mi.s===0&&(mi.h=hn.h);let n=wo(hn.h,mi.h,t),s=wo(hn.s,mi.s,t),r=wo(hn.l,mi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new et;et.NAMES=Ih;var Ts=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},un=new Z,Fn=new Z,Uo=new Z,zn=new Z,zi=new Z,Bi=new Z,Cc=new Z,Do=new Z,Oo=new Z,Fo=new Z,zo=new gt,Bo=new gt,ko=new gt,ws=class i{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),un.subVectors(e,t),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){un.subVectors(s,t),Fn.subVectors(n,t),Uo.subVectors(e,t);let a=un.dot(un),o=un.dot(Fn),c=un.dot(Uo),l=Fn.dot(Fn),h=Fn.dot(Uo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,v=(a*h-o*c)*u;return r.set(1-f-v,v,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(a,zn.y),c.addScaledVector(o,zn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return zo.setScalar(0),Bo.setScalar(0),ko.setScalar(0),zo.fromBufferAttribute(e,t),Bo.fromBufferAttribute(e,n),ko.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(zo,r.x),a.addScaledVector(Bo,r.y),a.addScaledVector(ko,r.z),a}static isFrontFacing(e,t,n,s){return un.subVectors(n,t),Fn.subVectors(e,t),un.cross(Fn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),un.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;zi.subVectors(s,n),Bi.subVectors(r,n),Do.subVectors(e,n);let c=zi.dot(Do),l=Bi.dot(Do);if(c<=0&&l<=0)return t.copy(n);Oo.subVectors(e,s);let h=zi.dot(Oo),d=Bi.dot(Oo);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(zi,a);Fo.subVectors(e,r);let f=zi.dot(Fo),v=Bi.dot(Fo);if(v>=0&&f<=v)return t.copy(r);let S=f*l-c*v;if(S<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(Bi,o);let m=h*v-f*d;if(m<=0&&d-h>=0&&f-v>=0)return Cc.subVectors(r,s),o=(d-h)/(d-h+(f-v)),t.copy(s).addScaledVector(Cc,o);let g=1/(m+S+u);return a=S*g,o=u*g,t.copy(n).addScaledVector(zi,a).addScaledVector(Bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)),hr.applyMatrix4(e.matrixWorld),this.union(hr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ms),ur.subVectors(this.max,ms),ki.subVectors(e.a,ms),Vi.subVectors(e.b,ms),Hi.subVectors(e.c,ms),!Vo($u,ki,Vi,Hi,ur)))return!1;Yn.subVectors(Vi,ki),Kn.subVectors(Hi,Vi),gi.subVectors(ki,Hi);let t=[0,-Yn.z,Yn.y,0,-Kn.z,Kn.y,0,-gi.z,gi.y,Yn.z,0,-Yn.x,Kn.z,0,-Kn.x,gi.z,0,-gi.x,-Yn.y,Yn.x,0,-Kn.y,Kn.x,0,-gi.y,gi.x,0];return Vo(t,ki,Vi,Hi,ur)?(dr.crossVectors(Yn,Kn),t=[dr.x,dr.y,dr.z],Vo(t,ki,Vi,Hi,ur)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Bn=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],dn=new Z,hr=new Qn,ki=new Z,Vi=new Z,Hi=new Z,Yn=new Z,Kn=new Z,gi=new Z,ms=new Z,ur=new Z,dr=new Z,vi=new Z,$u=[1,0,0,0,1,0,0,0,1];function Vo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vi.fromArray(i,r);let o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),c=e.dot(vi),l=t.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Tt=new Z,fr=new Xe,ed=0,At=class extends An{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ed++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e!==void 0?Nl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix3(e),this.setXY(t,fr.x,fr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hu(e,this.array)}};var Es=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var As=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},td=new Qn,gs=new Z,Ho=new Z,Mi=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):td.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);let t=gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(Ho)),this.expandByPoint(gs.copy(e.center).sub(Ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nd=0,nn=new mt,Go=new fn,Gi=new Z,Jt=new Qn,vs=new Qn,Sn=new Z,pr=new Z,mr=new Z,Wt=class i extends An{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fu(e)?As:Es)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return Go.lookAt(e),Go.updateMatrix(),this.applyMatrix4(Go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(pr.addVectors(this.boundingBox.min,Jt.min),mr.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(pr),this.boundingBox.expandByPoint(mr)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];vs.setFromBufferAttribute(o),this.morphTargetsRelative?(pr.addVectors(Jt.min,vs.min),mr.addVectors(Jt.max,vs.max),Jt.expandByPoint(pr),Jt.expandByPoint(mr)):(Jt.expandByPoint(vs.min),Jt.expandByPoint(vs.max))}Jt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Sn.fromBufferAttribute(o,l),c&&(Gi.fromBufferAttribute(e,l),Sn.add(Gi)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new Z,c[N]=new Z;let h=new Z,d=new Z,u=new Z,f=new Xe,v=new Xe,S=new Xe,m=new Z,g=new Z;function y(N,R,I){l[N]=l[R]=l[I]=1,h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,I),f.fromBufferAttribute(r,N),v.fromBufferAttribute(r,R),S.fromBufferAttribute(r,I),d.sub(h),u.sub(h),v.sub(f),S.sub(f);let k=1/(v.x*S.y-S.x*v.y);isFinite(k)&&(m.copy(d).multiplyScalar(S.y).addScaledVector(u,-v.y).multiplyScalar(k),g.copy(u).multiplyScalar(v.x).addScaledVector(d,-S.x).multiplyScalar(k),o[N].add(m),o[R].add(m),o[I].add(m),c[N].add(g),c[R].add(g),c[I].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let N=0,R=E.length;N<R;++N){let I=E[N],k=I.start,L=I.count;for(let V=k,X=Math.min(e.count,k+L);V<X;V+=3)y(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let w=new Z,A=new Z,T=new Z,p=new Z;function M(N){T.fromBufferAttribute(s,N),p.copy(T);let R=o[N];w.copy(R),w.sub(T.multiplyScalar(T.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(p.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(p,w).normalize()),A.crossVectors(p,R);let k=A.dot(c[N])<0?-1:1;a.setXYZW(N,w.x,w.y,w.z,k)}for(let N=0,R=n.count;N<R;++N)l[N]&&M(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,c=new Z,l=new Z,h=new Z,d=new Z;if(e)for(let u=0,f=e.count;u<f;u+=3){let v=e.getX(u+0),S=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,v=0;for(let S=0,m=c.length;S<m;S++){o.isInterleavedBufferAttribute?f=c[S]*o.data.stride+o.offset:f=c[S]*h;for(let g=0;g<h;g++)u[v++]=l[f++]}return new At(u,h,d)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wo=new Z,id=new Z,sd=new ke,Qt=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wo.subVectors(n,t).cross(id.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Wo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sd.getNormalMatrix(e),s=this.coplanarPoint(Wo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rd=0,$n=class extends An{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=is,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_h,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Qt().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var kn=new Z,Xo=new Z,gr=new Z,vr=new Z,$i=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xo.copy(e).add(t).multiplyScalar(.5),gr.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(Xo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(gr),o=vr.dot(this.direction),c=-vr.dot(gr),l=vr.lengthSq(),h=Math.abs(1-a*a),d,u,f,v;if(h>0)if(d=a*c-o,u=a*o-c,v=r*h,d>=0)if(u>=-v)if(u<=v){let S=1/h;d*=S,u*=S,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-v?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=v?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Xo).addScaledVector(gr,u),f}intersectSphere(e,t){if(e.radius<0)return null;kn.subVectors(e.center,this.origin);let n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,v=t.x-a.x,S=t.y-a.y,m=t.z-a.z,g=n.x-a.x,y=n.y-a.y,E=n.z-a.z,w=Math.abs(c),A=Math.abs(l),T=Math.abs(h),p,M,N,R,I,k,L,V,X,$,z,j;if(w>=A&&w>=T?(N=c,k=d,X=v,j=g,c>=0?(p=l,M=h,R=u,I=f,L=S,V=m,$=y,z=E):(p=h,M=l,R=f,I=u,L=m,V=S,$=E,z=y)):A>=T?(N=l,k=u,X=S,j=y,l>=0?(p=h,M=c,R=f,I=d,L=m,V=v,$=E,z=g):(p=c,M=h,R=d,I=f,L=v,V=m,$=g,z=E)):(N=h,k=f,X=m,j=E,h>=0?(p=c,M=l,R=d,I=u,L=v,V=S,$=g,z=y):(p=l,M=c,R=u,I=d,L=S,V=v,$=y,z=g)),N===0)return null;let W=p/N,se=M/N,pe=1/N,ve=R-W*k,ne=I-se*k,D=L-W*X,ee=V-se*X,ae=$-W*j,ue=z-se*j,B=ae*ee-ue*D,Se=ve*ue-ne*ae,Le=D*ne-ee*ve;if(s){if(B<0||Se<0||Le<0)return null}else if((B<0||Se<0||Le<0)&&(B>0||Se>0||Le>0))return null;let be=B+Se+Le;if(be===0)return null;let me=pe*(B*k+Se*X+Le*j);return(be>0?me<0:me>0)?null:this.at(me/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jr=class extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pc=new mt,xi=new $i,xr=new Mi,Ic=new Z,yr=new Z,_r=new Z,Mr=new Z,Lc=new Z,Nc=new Z,Uc=new Z,Sr=new Xe,br=new Xe,Tr=new Xe,qo=new gt,wr=new gt,Dc=new Z,Er=new Z,Yt=class extends fn{constructor(e=new Wt,t=new jr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){wr.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(qo.fromBufferAttribute(a[l],t),o?wr.addScaledVector(qo,d):wr.addScaledVector(qo.sub(n),d))}n.add(wr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(xr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(xr,Ic)===null||xi.origin.distanceToSquared(Ic)>(e.far-e.near)**2))&&(Pc.copy(r).invert(),xi.copy(e.ray).applyMatrix4(Pc),!(n.boundingBox!==null&&xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,S=u.length;v<S;v++){let m=u[v],g=a[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=y,A=E;w<A;w+=3){let T=o.getX(w),p=o.getX(w+1),M=o.getX(w+2);s=Ar(this,g,e,n,l,h,d,T,p,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let m=v,g=S;m<g;m+=3){let y=o.getX(m),E=o.getX(m+1),w=o.getX(m+2);s=Ar(this,a,e,n,l,h,d,y,E,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,S=u.length;v<S;v++){let m=u[v],g=a[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let w=y,A=E;w<A;w+=3){let T=w,p=w+1,M=w+2;s=Ar(this,g,e,n,l,h,d,T,p,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,f.start),S=Math.min(c.count,f.start+f.count);for(let m=v,g=S;m<g;m+=3){let y=m,E=m+1,w=m+2;s=Ar(this,a,e,n,l,h,d,y,E,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ad(i,e,t,n,s,r,a,o){let c;if(e.side===Xt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===ri,o),c===null)return null;Er.copy(o),Er.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Er);return l<t.near||l>t.far?null:{distance:l,point:Er.clone(),object:i}}function Ar(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,yr),i.getVertexAttribute("position",c,_r),i.getVertexAttribute("position",l,Mr);let h=ad(i,e,t,n,yr,_r,Mr,Dc);if(h){let d=new Z;ws.getBarycoord(Dc,yr,_r,Mr,d),s&&(i.getVertexAttribute("uv",o,Sr),i.getVertexAttribute("uv",c,br),i.getVertexAttribute("uv",l,Tr),h.uv=new Xe().addScaledVector(Sr,d.x).addScaledVector(br,d.y).addScaledVector(Tr,d.z)),r&&(i.getVertexAttribute("uv1",o,Sr),i.getVertexAttribute("uv1",c,br),i.getVertexAttribute("uv1",l,Tr),h.uv1=new Xe().addScaledVector(Sr,d.x).addScaledVector(br,d.y).addScaledVector(Tr,d.z)),a&&(i.getVertexAttribute("normal",o,Lc),i.getVertexAttribute("normal",c,Nc),i.getVertexAttribute("normal",l,Uc),h.normal=new Z().addScaledVector(Lc,d.x).addScaledVector(Nc,d.y).addScaledVector(Uc,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new Z,materialIndex:0};ws.getNormal(yr,_r,Mr,u.normal),h.face=u,h.barycoord=d}return h}var Qr=class extends Zt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=yt,h=yt,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var yi=new Mi,od=new Xe(.5,.5),Rr=new Z,Si=class{constructor(e=new Qt,t=new Qt,n=new Qt,s=new Qt,r=new Qt,a=new Qt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=sn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],v=r[8],S=r[9],m=r[10],g=r[11],y=r[12],E=r[13],w=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,g-v,A-y).normalize(),s[1].setComponents(l+a,f+h,g+v,A+y).normalize(),s[2].setComponents(l+o,f+d,g+S,A+E).normalize(),s[3].setComponents(l-o,f-d,g-S,A-E).normalize(),n)s[4].setComponents(c,u,m,w).normalize(),s[5].setComponents(l-c,f-u,g-m,A-w).normalize();else if(s[4].setComponents(l-c,f-u,g-m,A-w).normalize(),t===sn)s[5].setComponents(l+c,f+u,g+m,A+w).normalize();else if(t===Ms)s[5].setComponents(c,u,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);let t=od.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Rr.x=s.normal.x>0?e.max.x:e.min.x,Rr.y=s.normal.y>0?e.max.y:e.min.y,Rr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Oc=new mt,$r=class i{constructor(){this.coordinateSystem=sn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Oc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(Oc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Si),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ea=class extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fc=new mt,el=new $i,Cr=new Mi,Pr=new Z,ti=class extends fn{constructor(e=new Wt,t=new ea){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(s),Cr.radius+=r,e.ray.intersectsSphere(Cr)===!1)return;Fc.copy(s).invert(),el.copy(e.ray).applyMatrix4(Fc);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let v=u,S=f;v<S;v++){let m=l.getX(v);Pr.fromBufferAttribute(d,m),zc(Pr,m,c,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let v=u,S=f;v<S;v++)Pr.fromBufferAttribute(d,v),zc(Pr,v,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zc(i,e,t,n,s,r,a){let o=el.distanceSqToPoint(i);if(o<t){let c=new Z;el.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Rs=class extends Zt{constructor(e=[],t=Gn,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Hn=class extends Zt{constructor(e,t,n=pn,s,r,a,o=yt,c=yt,l,h=En,d=1){if(h!==En&&h!==In)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ji(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cs=class extends Hn{constructor(e,t=pn,n=Gn,s,r,a=yt,o=yt,c,l=En){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ps=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},es=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2));function v(S,m,g,y,E,w,A,T,p,M,N){let R=w/p,I=A/M,k=w/2,L=A/2,V=T/2,X=p+1,$=M+1,z=0,j=0,W=new Z;for(let se=0;se<$;se++){let pe=se*I-L;for(let ve=0;ve<X;ve++){let ne=ve*R-k;W[S]=ne*y,W[m]=pe*E,W[g]=V,l.push(W.x,W.y,W.z),W[S]=0,W[m]=0,W[g]=T>0?1:-1,h.push(W.x,W.y,W.z),d.push(ve/p),d.push(1-se/M),z+=1}}for(let se=0;se<M;se++)for(let pe=0;pe<p;pe++){let ve=u+pe+X*se,ne=u+pe+X*(se+1),D=u+(pe+1)+X*(se+1),ee=u+(pe+1)+X*se;c.push(ve,ne,ee),c.push(ne,D,ee),j+=6}o.addGroup(f,j,N),f+=j,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Is=class i extends Wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new Z,h=new Xe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(o,3)),this.setAttribute("uv",new Mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var ta=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Xe:new Z);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Z,s=[],r=[],a=[],o=new Z,c=new mt;for(let f=0;f<=e;f++){let v=f/e;s[f]=this.getTangentAt(v,new Z)}r[0]=new Z,a[0]=new Z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,v))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ye(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let v=1;v<=e;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],f*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Ul(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Bc=new Z,kc=new Z,Zo=new Ul,Yo=new Ul,Ko=new Ul,Ls=class extends ta{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Z){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(kc.subVectors(s[0],s[1]).add(s[0]),l=kc);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Bc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(d),f),S=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);S<1e-4&&(S=1),v<1e-4&&(v=S),m<1e-4&&(m=S),Zo.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,v,S,m),Yo.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,v,S,m),Ko.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,v,S,m)}else this.curveType==="catmullrom"&&(Zo.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Yo.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Ko.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Zo.calc(c),Yo.calc(c),Ko.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ns=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],v=[],S=[],m=[];for(let g=0;g<h;g++){let y=g*u-a;for(let E=0;E<l;E++){let w=E*d-r;v.push(w,-y,0),S.push(0,0,1),m.push(E/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){let E=y+l*g,w=y+l*(g+1),A=y+1+l*(g+1),T=y+1+l*g;f.push(E,w,T),f.push(w,A,T)}this.setIndex(f),this.setAttribute("position",new Mt(v,3)),this.setAttribute("normal",new Mt(S,3)),this.setAttribute("uv",new Mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ai(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Vc(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Vc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Ft(i){let e={};for(let t=0;t<i.length;t++){let n=Ai(i[t]);for(let s in n)e[s]=n[s]}return e}function Vc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ld(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var Lh={clone:Ai,merge:Ft},cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ot=class extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cd,this.fragmentShader=hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ai(e.uniforms),this.uniformsGroups=ld(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new Xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},na=class extends Ot{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ia=class extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sa=class extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ir(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ra=class extends ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jo,endingEnd:jo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qo:r=e,o=2*t-n;break;case $o:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qo:a=e,c=2*n-t;break;case $o:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,v=(n-t)/(s-t),S=v*v,m=S*v,g=-u*m+2*u*S-u*v,y=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*v+1,E=(-1-f)*m+(1.5+f)*S+.5*v,w=f*m-f*S;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+y*a[l+A]+E*a[c+A]+w*a[d+A];return r}},aa=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},oa=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},la=class extends ni{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let v=(n-t)/(s-t),S=1-v;for(let m=0;m!==o;++m)r[m]=a[l+m]*S+a[c+m]*v;return r}let u=o*2,f=e-1;for(let v=0;v!==o;++v){let S=a[l+v],m=a[c+v],g=f*u+v*2,y=d[g],E=d[g+1],w=e*u+v*2,A=h[w],T=h[w+1],p=dd(n,t,y,A,s);r[v]=Nh(p,S,E,T,m)}return r}};function Nh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ud(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function dd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Nh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=ud(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var en=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wi(t,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wi(e.times,Array),values:Wi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ir(e.settings)&&(n.settings={inTangents:Wi(e.settings.inTangents,Array),outTangents:Wi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new la(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xs:t=this.InterpolantFactoryMethodDiscrete;break;case qr:t=this.InterpolantFactoryMethodLinear;break;case Dr:t=this.InterpolantFactoryMethodSmooth;break;case Jo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return qr;case this.InterpolantFactoryMethodSmooth:return Dr;case this.InterpolantFactoryMethodBezier:return Jo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ir(this.settings)&&(Hc(this.settings.inTangents,e),Hc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ir(this.settings)&&(Gc(this.settings.inTangents,e),Gc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(De("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(De("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){De("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){De("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Bu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){De("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Dr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let v=0;v!==n;++v){let S=t[d+v];if(S!==t[u+v]||S!==t[f+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ir(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}en.prototype.ValueTypeName="";en.prototype.TimeBufferType=Float32Array;en.prototype.ValueBufferType=Float32Array;en.prototype.DefaultInterpolation=qr;var ii=class extends en{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="bool";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=xs;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};ca.prototype.ValueTypeName="color";var ha=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};ha.prototype.ValueTypeName="number";var ua=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Rn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Us=class extends en{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ua(this.times,this.values,this.getValueSize(),e)}};Us.prototype.ValueTypeName="quaternion";Us.prototype.InterpolantFactoryMethodSmooth=void 0;var si=class extends en{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="string";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=xs;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends en{constructor(e,t,n,s){super(e,t,n,s)}};da.prototype.ValueTypeName="vector";var fa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],v=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uh=new fa,pa=class{constructor(e){this.manager=e!==void 0?e:Uh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=new Z,Nr=new Rn,bn=new Z,Ds=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lr,Nr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Nr,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Lr,Nr,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Nr,bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Jn=new Z,Wc=new Xe,Xc=new Xe,Ht=class extends Ds{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,Wc,Xc),t.subVectors(Xc,Wc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(To*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ma=class extends Ds{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Os=class extends Wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Xi=-90,qi=1,ts=class extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ht(Xi,qi,e,t);s.layers=this.layers,this.add(s);let r=new Ht(Xi,qi,e,t);r.layers=this.layers,this.add(r);let a=new Ht(Xi,qi,e,t);a.layers=this.layers,this.add(a);let o=new Ht(Xi,qi,e,t);o.layers=this.layers,this.add(o);let c=new Ht(Xi,qi,e,t);c.layers=this.layers,this.add(c);let l=new Ht(Xi,qi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ga=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ol="\\[\\]\\.:\\/",fd=new RegExp("["+Ol+"]","g"),Fl="[^"+Ol+"]",pd="[^"+Ol.replace("\\.","")+"]",md=/((?:WC+[\/:])*)/.source.replace("WC",Fl),gd=/(WCOD+)?/.source.replace("WCOD",pd),vd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fl),xd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fl),yd=new RegExp("^"+md+gd+vd+xd+"$"),_d=["material","materials","bones","map"],Ur=["__proto__","constructor","prototype"],tl=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fd,"")}static parseTrackName(e){let t=yd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_d.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ur.includes(n)||Ur.includes(t.objectIndex)||Ur.includes(s)||Ur.includes(r)){De("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){De("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;De("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){De("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=tl;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A0=new Float32Array(1);var qc=new mt,Fs=class{constructor(e,t,n=0,s=1/0){this.ray=new $i(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ji,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):De("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qc),this}intersectObject(e,t=!0,n=[]){return nl(e,this,n,t),n.sort(Zc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)nl(e[s],this,n,t);return n.sort(Zc),n}};function Zc(i,e){return i.distance-e.distance}function nl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)nl(r[a],e,t,!0)}}var il=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function zl(i,e,t,n){let s=Md(n);switch(t){case Tl:return i*e;case El:return i*e/s.components*s.byteLength;case Ma:return i*e/s.components*s.byteLength;case oi:return i*e*2/s.components*s.byteLength;case Sa:return i*e*2/s.components*s.byteLength;case wl:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case ba:return i*e*4/s.components*s.byteLength;case Vs:case Hs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gs:case Ws:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wa:case Aa:return Math.max(i,16)*Math.max(e,8)/4;case Ta:case Ea:return Math.max(i,8)*Math.max(e,8)/2;case Ra:case Ca:case Ia:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pa:case Xs:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case za:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case qa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ya:case Ka:case Ja:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ja:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qs:case $a:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Md(i){switch(i){case tn:case _l:return{byteLength:1,components:1};case ss:case Ml:case mn:return{byteLength:2,components:1};case ya:case _a:return{byteLength:2,components:4};case pn:case xa:case rn:return{byteLength:4,components:1};case Sl:case bl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bd(i){let e=new WeakMap;function t(c,l){let h=c.array,d=c.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,d),c.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let v=1;v<u.length;v++){let S=u[f],m=u[v];m.start<=S.start+S.count+1?S.count=Math.max(S.count,m.start+m.count-S.start):(++f,u[f]=m)}u.length=f+1;for(let v=0,S=u.length;v<S;v++){let m=u[v];i.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wd=`#ifdef USE_ALPHAHASH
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
#endif`,Ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pd=`#ifdef USE_AOMAP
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
#endif`,Id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ld=`#ifdef USE_BATCHING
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
#endif`,Nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fd=`#ifdef USE_IRIDESCENCE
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
#endif`,zd=`#ifdef USE_BUMPMAP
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zd=`#define PI 3.141592653589793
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
} // validated`,Yd=`vec3 transformedNormal = objectNormal;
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
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",ef=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tf=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uf=`#ifdef USE_GRADIENTMAP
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
}`,df=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gf=`#ifdef USE_ANISOTROPY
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
#endif`,vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mf=`PhysicalMaterial material;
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
#endif`,Sf=`uniform sampler2D dfgLUT;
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
}`,bf=`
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
#endif`,Tf=`#if defined( RE_IndirectDiffuse )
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
#endif`,wf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ef=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Af=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,If=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uf=`#if defined( USE_POINTS_UV )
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
#endif`,Df=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ff=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kf=`#ifdef USE_MORPHTARGETS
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
#endif`,Vf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zf=`#ifdef USE_NORMALMAP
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
#endif`,Yf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$f=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cp=`float getShadowMask() {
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
}`,hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wp=`uniform sampler2D t2D;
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`uniform float backgroundBlurriness;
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`#include <common>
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
}`,Ip=`#if DEPTH_PACKING == 3200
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
}`,Lp=`#define DISTANCE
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
}`,Np=`#define DISTANCE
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`uniform float scale;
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
}`,Fp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Bp=`uniform vec3 diffuse;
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
}`,kp=`#define LAMBERT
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
}`,Vp=`#define LAMBERT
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
}`,Hp=`#define MATCAP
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
}`,Gp=`#define MATCAP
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
}`,Wp=`#define NORMAL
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
}`,Xp=`#define NORMAL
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
}`,qp=`#define PHONG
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
}`,Zp=`#define PHONG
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
}`,Yp=`#define STANDARD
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
}`,Kp=`#define STANDARD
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
}`,Jp=`#define TOON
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
}`,jp=`#define TOON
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
}`,Qp=`uniform float size;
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
}`,$p=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,tm=`uniform vec3 color;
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
}`,nm=`uniform float rotation;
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
}`,im=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Td,alphahash_pars_fragment:wd,alphamap_fragment:Ed,alphamap_pars_fragment:Ad,alphatest_fragment:Rd,alphatest_pars_fragment:Cd,aomap_fragment:Pd,aomap_pars_fragment:Id,batching_pars_vertex:Ld,batching_vertex:Nd,begin_vertex:Ud,beginnormal_vertex:Dd,bsdfs:Od,iridescence_fragment:Fd,bumpmap_pars_fragment:zd,clipping_planes_fragment:Bd,clipping_planes_pars_fragment:kd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Hd,color_fragment:Gd,color_pars_fragment:Wd,color_pars_vertex:Xd,color_vertex:qd,common:Zd,defaultnormal_vertex:Yd,displacementmap_pars_vertex:Kd,displacementmap_vertex:Jd,emissivemap_fragment:jd,emissivemap_pars_fragment:Qd,colorspace_fragment:$d,colorspace_pars_fragment:ef,envmap_fragment:tf,envmap_common_pars_fragment:nf,envmap_pars_fragment:sf,envmap_pars_vertex:rf,envmap_physical_pars_fragment:gf,envmap_vertex:af,fog_vertex:of,fog_pars_vertex:lf,fog_fragment:cf,fog_pars_fragment:hf,gradientmap_pars_fragment:uf,lightmap_pars_fragment:df,lights_lambert_fragment:ff,lights_lambert_pars_fragment:pf,lights_pars_begin:mf,lights_toon_fragment:vf,lights_toon_pars_fragment:xf,lights_phong_fragment:yf,lights_phong_pars_fragment:_f,lights_physical_fragment:Mf,lights_physical_pars_fragment:Sf,lights_fragment_begin:bf,lights_fragment_maps:Tf,lights_fragment_end:wf,lightprobes_pars_fragment:Ef,logdepthbuf_fragment:Af,logdepthbuf_pars_fragment:Rf,logdepthbuf_pars_vertex:Cf,logdepthbuf_vertex:Pf,map_fragment:If,map_pars_fragment:Lf,map_particle_fragment:Nf,map_particle_pars_fragment:Uf,metalnessmap_fragment:Df,metalnessmap_pars_fragment:Of,morphinstance_vertex:Ff,morphcolor_vertex:zf,morphnormal_vertex:Bf,morphtarget_pars_vertex:kf,morphtarget_vertex:Vf,normal_fragment_begin:Hf,normal_fragment_maps:Gf,normal_pars_fragment:Wf,normal_pars_vertex:Xf,normal_vertex:qf,normalmap_pars_fragment:Zf,clearcoat_normal_fragment_begin:Yf,clearcoat_normal_fragment_maps:Kf,clearcoat_pars_fragment:Jf,iridescence_pars_fragment:jf,opaque_fragment:Qf,packing:$f,premultiplied_alpha_fragment:ep,project_vertex:tp,dithering_fragment:np,dithering_pars_fragment:ip,roughnessmap_fragment:sp,roughnessmap_pars_fragment:rp,shadowmap_pars_fragment:ap,shadowmap_pars_vertex:op,shadowmap_vertex:lp,shadowmask_pars_fragment:cp,skinbase_vertex:hp,skinning_pars_vertex:up,skinning_vertex:dp,skinnormal_vertex:fp,specularmap_fragment:pp,specularmap_pars_fragment:mp,tonemapping_fragment:gp,tonemapping_pars_fragment:vp,transmission_fragment:xp,transmission_pars_fragment:yp,uv_pars_fragment:_p,uv_pars_vertex:Mp,uv_vertex:Sp,worldpos_vertex:bp,background_vert:Tp,background_frag:wp,backgroundCube_vert:Ep,backgroundCube_frag:Ap,cube_vert:Rp,cube_frag:Cp,depth_vert:Pp,depth_frag:Ip,distance_vert:Lp,distance_frag:Np,equirect_vert:Up,equirect_frag:Dp,linedashed_vert:Op,linedashed_frag:Fp,meshbasic_vert:zp,meshbasic_frag:Bp,meshlambert_vert:kp,meshlambert_frag:Vp,meshmatcap_vert:Hp,meshmatcap_frag:Gp,meshnormal_vert:Wp,meshnormal_frag:Xp,meshphong_vert:qp,meshphong_frag:Zp,meshphysical_vert:Yp,meshphysical_frag:Kp,meshtoon_vert:Jp,meshtoon_frag:jp,points_vert:Qp,points_frag:$p,shadow_vert:em,shadow_frag:tm,sprite_vert:nm,sprite_frag:im},Js=class extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Rs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new es(5,5,5),r=new Ot({name:"CubemapFromEquirect",uniforms:Ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:bi});r.uniforms.tEquirect.value=t;let a=new Yt(s,r),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=Gt),new ts(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},io=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ts(1,10,null),this._boxMesh=new Yt(new es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Gn||e.mapping===ai?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function so(i,e,t){return new Js(i,{minFilter:wi,generateMipmaps:e,type:mn,colorSpace:ys,depthBuffer:t})}function as(i,e,t){return new Ot({name:i,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Xt,blending:bi,depthTest:!1,depthWrite:!1})}function Dh(i){return as(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Oh(i){return as(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var sm=256,Fh=256,rm=512,Vl=class{constructor(e){this._cubeMapGenerator=new io(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(eo(6/r),16),sm),o=Math.min(2*a,Fh),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=so(a,!1,!1),n.texture.minFilter=Gt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=am());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Gn||e.mapping===ai?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(eo(s),Fh),rm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=so(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function am(){return as("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var we={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Nn={basic:{uniforms:Ft([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Ft([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Ft([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Ft([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Ft([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new et(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Ft([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Ft([we.points,we.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Ft([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Ft([we.common,we.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Ft([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Ft([we.sprite,we.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Ft([we.common,we.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Ft([we.lights,we.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Nn.physical={uniforms:Ft([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var to={r:0,b:0,g:0},om=new mt,iu=new ke;iu.set(-1,0,0,0,1,0,0,0,1);function lm(i,e,t,n,s,r){let a=new et(0),o=s===!0?0:1,c,l,h=null,d=0,u=null,f=new WeakMap,v=null;function S(A){let T=A.isScene===!0?A.background:null;if(T&&T.isTexture){let p=T.mapping;(p===Gn||p===ai||p===Bs||p===ks)&&A.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(A):T=e.get(T)}return T}function m(A){let T=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let M=A.backgroundBlurriness;if(p.texture!==T||p.version!==T.pmremVersion||p.blurriness!==M){let N=T.image;if(!(N&&(T.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;v===null&&(v=new Vl(i)),p.renderTarget=v.fromTexture(T,M,p.renderTarget),p.texture!==T&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),T.addEventListener("dispose",p.onTextureDispose),p.texture=T),p.version=T.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function g(A){let T=!1,p=S(A);p===null?E(a,o):p&&p.isColor&&(E(p,1),T=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,T){let p=S(T);p&&p.isCubeTexture?(l===void 0&&(l=new Yt(new es(1,1,1),new Ot({name:"BackgroundCubeMaterial",uniforms:Ai(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(T.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(iu),l.material.toneMapped=Qe.getTransfer(p.colorSpace)!==st,(h!==p||d!==p.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(c===void 0&&(c=new Yt(new Ns(2,2),new Ot({name:"BackgroundMaterial",uniforms:Ai(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=p,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(p.colorSpace)!==st,p.matrixAutoUpdate===!0&&p.updateMatrix(),c.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function E(A,T){A.getRGB(to,Dl(i)),t.buffers.color.setClear(to.r,to.g,to.b,T,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(A,T=1){a.set(A),o=T,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:g,addToRenderList:y,dispose:w}}function cm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,k,L,V,X){let $=!1,z=d(I,V,L,k);r!==z&&(r=z,l(r.object)),$=f(I,V,L,X),$&&v(I,V,L,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,w(I,k,L,V),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,k,L,V){let X=V.wireframe===!0,$=n[k.id];$===void 0&&($={},n[k.id]=$);let z=I.isInstancedMesh===!0?I.id:0,j=$[z];j===void 0&&(j={},$[z]=j);let W=j[L.id];W===void 0&&(W={},j[L.id]=W);let se=W[X];return se===void 0&&(se=u(c()),W[X]=se),se}function u(I){let k=[],L=[],V=[];for(let X=0;X<t;X++)k[X]=0,L[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:L,attributeDivisors:V,object:I,attributes:{},index:null}}function f(I,k,L,V){let X=r.attributes,$=k.attributes,z=0,j=L.getAttributes();for(let W in j)if(j[W].location>=0){let pe=X[W],ve=$[W];if(ve===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(ve=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(ve=I.instanceColor)),pe===void 0||pe.attribute!==ve||ve&&pe.data!==ve.data)return!0;z++}return r.attributesNum!==z||r.index!==V}function v(I,k,L,V){let X={},$=k.attributes,z=0,j=L.getAttributes();for(let W in j)if(j[W].location>=0){let pe=$[W];pe===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(pe=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(pe=I.instanceColor));let ve={};ve.attribute=pe,pe&&pe.data&&(ve.data=pe.data),X[W]=ve,z++}r.attributes=X,r.attributesNum=z,r.index=V}function S(){let I=r.newAttributes;for(let k=0,L=I.length;k<L;k++)I[k]=0}function m(I){g(I,0)}function g(I,k){let L=r.newAttributes,V=r.enabledAttributes,X=r.attributeDivisors;L[I]=1,V[I]===0&&(i.enableVertexAttribArray(I),V[I]=1),X[I]!==k&&(i.vertexAttribDivisor(I,k),X[I]=k)}function y(){let I=r.newAttributes,k=r.enabledAttributes;for(let L=0,V=k.length;L<V;L++)k[L]!==I[L]&&(i.disableVertexAttribArray(L),k[L]=0)}function E(I,k,L,V,X,$,z){z===!0?i.vertexAttribIPointer(I,k,L,X,$):i.vertexAttribPointer(I,k,L,V,X,$)}function w(I,k,L,V){S();let X=V.attributes,$=L.getAttributes(),z=k.defaultAttributeValues;for(let j in $){let W=$[j];if(W.location>=0){let se=X[j];if(se===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(se=I.instanceColor)),se!==void 0){let pe=se.normalized,ve=se.itemSize,ne=e.get(se);if(ne===void 0)continue;let D=ne.buffer,ee=ne.type,ae=ne.bytesPerElement,ue=ee===i.INT||ee===i.UNSIGNED_INT||se.gpuType===xa;if(se.isInterleavedBufferAttribute){let B=se.data,Se=B.isInterleavedBuffer===!0?B.stride:B.itemSize,Le=se.offset;if(B.isInstancedInterleavedBuffer||B.isInstancedBufferAttribute){for(let be=0;be<W.locationSize;be++)g(W.location+be,B.meshPerAttribute);I.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let be=0;be<W.locationSize;be++)m(W.location+be);i.bindBuffer(i.ARRAY_BUFFER,D);for(let be=0;be<W.locationSize;be++)E(W.location+be,ve/W.locationSize,ee,pe,Se*ae,(Le+ve/W.locationSize*be)*ae,ue)}else{if(se.isInstancedBufferAttribute){for(let B=0;B<W.locationSize;B++)g(W.location+B,se.meshPerAttribute);I.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let B=0;B<W.locationSize;B++)m(W.location+B);i.bindBuffer(i.ARRAY_BUFFER,D);for(let B=0;B<W.locationSize;B++)E(W.location+B,ve/W.locationSize,ee,pe,ve*ae,ve/W.locationSize*B*ae,ue)}}else if(z!==void 0){let pe=z[j];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(W.location,pe);break;case 3:i.vertexAttrib3fv(W.location,pe);break;case 4:i.vertexAttrib4fv(W.location,pe);break;default:i.vertexAttrib1fv(W.location,pe)}}}}y()}function A(){N();for(let I in n){let k=n[I];for(let L in k){let V=k[L];for(let X in V){let $=V[X];for(let z in $)h($[z].object),delete $[z];delete V[X]}}delete n[I]}}function T(I){if(n[I.id]===void 0)return;let k=n[I.id];for(let L in k){let V=k[L];for(let X in V){let $=V[X];for(let z in $)h($[z].object),delete $[z];delete V[X]}}delete n[I.id]}function p(I){for(let k in n){let L=n[k];for(let V in L){let X=L[V];if(X[I.id]===void 0)continue;let $=X[I.id];for(let z in $)h($[z].object),delete $[z];delete X[I.id]}}}function M(I){for(let k in n){let L=n[k],V=I.isInstancedMesh===!0?I.id:0,X=L[V];if(X!==void 0){for(let $ in X){let z=X[$];for(let j in z)h(z[j].object),delete z[j];delete X[$]}delete L[V],Object.keys(L).length===0&&delete n[k]}}}function N(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:S,enableAttribute:m,disableUnusedAttributes:y}}function hm(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function um(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==gn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let M=p===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==tn&&p!==rn&&!M&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Fe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:w,maxSamples:A,samples:T}}function dm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Qt,o=new ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let v=d.clippingPlanes,S=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||v===null||v.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,E=y*4,w=g.clippingState||null;c.value=w,w=h(v,u,E,f);for(let A=0;A!==E;++A)w[A]=t[A];g.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,v){let S=d!==null?d.length:0,m=null;if(S!==0){if(m=c.value,v!==!0||m===null){let g=f+S*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,w=f;E!==S;++E,w+=4)a.copy(d[E]).applyMatrix4(y,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}var zh=256,fm=3,pm=20,su=256,ru=16,mm=3,gm=new Z,vm=new et,ro=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new io(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=gm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,v=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(vm));let m=new ts(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=v,e.background=S,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zh,eo(e))}_fromTexture(e,t){e.mapping===Gn||e.mapping===ai?this._setSize(e.image.length===0?zh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=so(e,!1,!1),n=Math.log2(e)-fm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=so(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xm(),this._integrationMaterial=ym());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ru);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-mm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(su*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_m());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function xm(){return as("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${su}u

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
	`)}function ym(){return as("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ru}},`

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
	`)}function _m(){return as("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pm}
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
	`)}function Mm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Bs||f===ks)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let S=new Js(v.height);return S.fromEquirectangularTexture(i,u),e.set(u,S),u.addEventListener("dispose",l),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,v=f===Bs||f===ks,S=f===Gn||f===ai;if(v||S){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new ro(i)),m=v?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return v&&y&&y.height>0||S&&y&&c(y)?(n===null&&(n=new ro(i)),m=v?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Bs?u.mapping=Gn:f===ks&&(u.mapping=ai),u}function c(u){let f=0,v=6;for(let S=0;S<v;S++)u[S]!==void 0&&f++;return f===v}function l(u){let f=u.target;f.removeEventListener("dispose",l);let v=e.get(f);v!==void 0&&(e.delete(f),v.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let v=t.get(f);v!==void 0&&(t.delete(f),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Sm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wn("WebGLRenderer: "+n+" extension not supported."),s}}}function bm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let S=r.get(v);S&&(e.remove(S),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function h(v){let S=v.attributes;for(let m in S)e.update(S[m],i.ARRAY_BUFFER)}function d(v){let S=v.index,m=v.attributes.position,g=0;if(m===void 0)return;let y=S!==null?S.count:m.count-1,E=m.count>=65535?As:Es,w=new E(Math.ceil(y/3)*6,1),A=w.array;if(S!==null){let p=S.array;g=S.version;for(let M=0,N=0;M<y;M+=3){let R=p[M+0],I=p[M+1],k=p[M+2];A[N++]=R,A[N++]=I,A[N++]=I,A[N++]=k,A[N++]=k,A[N++]=R}}else{g=m.version;for(let p=0,M=0;p<y;p+=3){let N=p+0,R=p+1,I=p+2;A[M++]=N,A[M++]=R,A[M++]=R,A[M++]=I,A[M++]=I,A[M++]=N}}w.version=g;let T=r.get(v);T&&e.remove(T),r.set(v,w)}function u(v){let S=r.get(v);if(S){let m=v.index;m!==null&&S.version<m.version&&d(v)}else d(v);return r.get(v)}function f(){for(let v in s){let S=s[v].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function Tm(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let S=0;for(let m=0;m<f;m++)S+=u[m];t.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function wm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:De("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Em(i,e,t){let n=new WeakMap,s=new gt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let N=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;f===!0&&(E=1),v===!0&&(E=2),S===!0&&(E=3);let w=o.attributes.position.count*E,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let T=new Float32Array(w*A*4*d),p=new bs(T,w,A,d);p.type=rn,p.needsUpdate=!0;let M=E*4;for(let R=0;R<d;R++){let I=m[R],k=g[R],L=y[R],V=w*A*4*R;for(let X=0;X<I.count;X++){let $=X*M;f===!0&&(s.fromBufferAttribute(I,X),T[V+$+0]=s.x,T[V+$+1]=s.y,T[V+$+2]=s.z,T[V+$+3]=0),v===!0&&(s.fromBufferAttribute(k,X),T[V+$+4]=s.x,T[V+$+5]=s.y,T[V+$+6]=s.z,T[V+$+7]=0),S===!0&&(s.fromBufferAttribute(L,X),T[V+$+8]=s.x,T[V+$+9]=s.y,T[V+$+10]=s.z,T[V+$+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:p,size:new Xe(w,A)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let S=0;S<l.length;S++)f+=l[S];let v=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Am(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Rm={[ul]:"LINEAR_TONE_MAPPING",[dl]:"REINHARD_TONE_MAPPING",[fl]:"CINEON_TONE_MAPPING",[pl]:"ACES_FILMIC_TONE_MAPPING",[gl]:"AGX_TONE_MAPPING",[vl]:"NEUTRAL_TONE_MAPPING",[ml]:"CUSTOM_TONE_MAPPING"};function Cm(i,e,t,n,s,r){let a=new $t(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Wt;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let d=new na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Yt(h,d),f=new ma(-1,1,1,-1,0,1),v=null,S=null,m=!1,g,y=null,E=[],w=!1,A=performance.now();this.setSize=function(T,p){a.setSize(T,p),o!==null&&o.setSize(T,p),c!==null&&c.setSize(T,p);for(let M=0;M<E.length;M++){let N=E[M];N.setSize&&N.setSize(T,p)}},this.setEffects=function(T){E=T,w=E.length>0&&E[0].isRenderPass===!0;let p=a.width,M=a.height;E.length>0&&o===null&&(o=new $t(p,M,{type:mn,depthBuffer:!1,stencilBuffer:!1}),c=new $t(p,M,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&E.some(R=>R.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&l===null&&(l=new Hn(p,M),r===!0&&(l.format=In,l.type=Ei)),a.dispose(),a.depthTexture=N?l:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let R=0;R<E.length;R++){let I=E[R];I.setSize&&I.setSize(p,M),N&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(T,p){if(m||T.toneMapping===Pn&&E.length===0)return!1;if(y=p,p!==null){let M=p.width,N=p.height;(a.width!==M||a.height!==N)&&this.setSize(M,N)}return w===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Pn,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=g,m=!0;let p=performance.now(),M=(p-A)/1e3;A=p;let N=a,R=o;for(let I=0;I<E.length;I++){let k=E[I];k.enabled!==!1&&(k.render(T,R,N,M),k.needsSwap!==!1&&(N=R,R=R===o?c:o))}if(v!==T.outputColorSpace||S!==T.toneMapping){v=T.outputColorSpace,S=T.toneMapping,d.defines={},Qe.getTransfer(v)===st&&(d.defines.SRGB_TRANSFER="");let I=Rm[S];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,T.setRenderTarget(y),T.render(u,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var au=new Zt,ou=new Hn(1,1),lu=new Cs(1),cu=new bs,hu=new Jr,uu=new Rs,Bh=[],kh=[],Vh=new Float32Array(16),Hh=new Float32Array(9),Gh=new Float32Array(4);function os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bh[s];if(r===void 0&&(r=new Float32Array(s),Bh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oo(i,e){let t=kh[e];t===void 0&&(t=new Int32Array(e),kh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function Um(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Gh.set(n),i.uniformMatrix2fv(this.addr,!1,Gh),Ct(t,n)}}function Dm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Hh.set(n),i.uniformMatrix3fv(this.addr,!1,Hh),Ct(t,n)}}function Om(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Vh.set(n),i.uniformMatrix4fv(this.addr,!1,Vh),Ct(t,n)}}function Fm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function Vm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function lo(i){return i.version===0&&(i.compareFunction=Pl,i.needsUpdate=!0),i}function Xm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lo(ou):r=au,t.setTexture2D(e||r,s)}function qm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hu,s)}function Zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lo(lu):r=uu,t.setTextureCube(e||r,s)}function Ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cu,s)}function Km(i){switch(i){case 5126:return Pm;case 35664:return Im;case 35665:return Lm;case 35666:return Nm;case 35674:return Um;case 35675:return Dm;case 35676:return Om;case 5124:case 35670:return Fm;case 35667:case 35671:return zm;case 35668:case 35672:return Bm;case 35669:case 35673:return km;case 5125:return Vm;case 36294:return Hm;case 36295:return Gm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return Ym}}function Jm(i,e){i.uniform1fv(this.addr,e)}function jm(i,e){let t=os(e,this.size,2);i.uniform2fv(this.addr,t)}function Qm(i,e){let t=os(e,this.size,3);i.uniform3fv(this.addr,t)}function $m(i,e){let t=os(e,this.size,4);i.uniform4fv(this.addr,t)}function eg(i,e){let t=os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function tg(i,e){let t=os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ng(i,e){let t=os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ig(i,e){i.uniform1iv(this.addr,e)}function sg(i,e){i.uniform2iv(this.addr,e)}function rg(i,e){i.uniform3iv(this.addr,e)}function ag(i,e){i.uniform4iv(this.addr,e)}function og(i,e){i.uniform1uiv(this.addr,e)}function lg(i,e){i.uniform2uiv(this.addr,e)}function cg(i,e){i.uniform3uiv(this.addr,e)}function hg(i,e){i.uniform4uiv(this.addr,e)}function ug(i,e,t){let n=this.cache,s=e.length,r=oo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=lo(ou):a=au;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function dg(i,e,t){let n=this.cache,s=e.length,r=oo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hu,r[a])}function fg(i,e,t){let n=this.cache,s=e.length,r=oo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=lo(lu):a=uu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function pg(i,e,t){let n=this.cache,s=e.length,r=oo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||cu,r[a])}function mg(i){switch(i){case 5126:return Jm;case 35664:return jm;case 35665:return Qm;case 35666:return $m;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return ag;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}var Hl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Km(t.type)}},Gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mg(t.type)}},Wl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Bl=/(\w+)(\])?(\[|\.)?/g;function Wh(i,e){i.seq.push(e),i.map[e.id]=e}function gg(i,e,t){let n=i.name,s=n.length;for(Bl.lastIndex=0;;){let r=Bl.exec(n),a=Bl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Wh(t,l===void 0?new Hl(o,i,e):new Gl(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Wl(o),Wh(t,d)),t=d}}}var rs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);gg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Xh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vg=37297,xg=0;function yg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var qh=new ke;function _g(i){Qe._getMatrix(qh,Qe.workingColorSpace,i);let e=`mat3( ${qh.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case _s:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Zh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+yg(i.getShaderSource(e),o)}else return r}function Mg(i,e){let t=_g(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sg={[ul]:"Linear",[dl]:"Reinhard",[fl]:"Cineon",[pl]:"ACESFilmic",[gl]:"AgX",[vl]:"Neutral",[ml]:"Custom"};function bg(i,e){let t=Sg[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var no=new Z;function Tg(){Qe.getLuminanceCoefficients(no);let i=no.x.toFixed(4),e=no.y.toFixed(4),t=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function Eg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ag(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ks(i){return i!==""}function Yh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(i){return i.replace(Rg,Cg)}function Cg(i,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xl(t)}var Pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jh(i){return i.replace(Pg,Ig)}function Ig(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Lg={[zs]:"SHADOWMAP_TYPE_PCF",[ns]:"SHADOWMAP_TYPE_VSM"};function Ng(i){return Lg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ug={[ai]:"ENVMAP_MODE_REFRACTION"};function Dg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ug[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Og={[hl]:"ENVMAP_BLENDING_MULTIPLY",[mh]:"ENVMAP_BLENDING_MIX",[gh]:"ENVMAP_BLENDING_ADD"};function Fg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Og[i.combine]||"ENVMAP_BLENDING_NONE"}function zg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Ng(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Dg(t),d=Fg(t),u=wg(t),f=Eg(r),v=s.createProgram(),S,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ks).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ks).join(`
`),m.length>0&&(m+=`
`)):(S=[jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),m=[jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Pn?bg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Mg("linearToOutputTexel",t.outputColorSpace),Tg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ks).join(`
`)),a=Xl(a),a=Yh(a,t),a=Kh(a,t),o=Xl(o),o=Yh(o,t),o=Kh(o,t),a=Jh(a),o=Jh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",t.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+S+a,E=g+m+o,w=Xh(s,s.VERTEX_SHADER,y),A=Xh(s,s.FRAGMENT_SHADER,E);s.attachShader(v,w),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(R){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(v)||"",k=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(A)||"",V=I.trim(),X=k.trim(),$=L.trim(),z=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,A);else{let W=Zh(s,w,"vertex"),se=Zh(s,A,"fragment");De("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+W+`
`+se)}else V!==""?Fe("WebGLProgram: Program Info Log:",V):(X===""||$==="")&&(j=!1);j&&(R.diagnostics={runnable:z,programLog:V,vertexShader:{log:X,prefix:S},fragmentShader:{log:$,prefix:m}})}s.deleteShader(w),s.deleteShader(A),p=new rs(s,v),M=Ag(s,v)}let p;this.getUniforms=function(){return p===void 0&&T(this),p};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(v,vg)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=A,this}var Bg=0,ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zl(e),t.set(e,n)),n}},Zl=class{constructor(e){this.id=Bg++,this.code=e,this.usedTimes=0}};function kg(i){return i===oi||i===Xs||i===qs}function Vg(i,e,t,n,s,r){let a=new ji,o=new ql,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return c.add(p),p===0?"uv":`uv${p}`}function v(p,M,N,R,I,k){let L=R.fog,V=I.geometry,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,$=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,z=e.get(p.envMap||X,$),j=u[p.type],W=n.precision;p.precision!==null&&(W=n.getMaxPrecision(p.precision),W!==p.precision&&Fe("WebGLProgram.getParameters:",p.precision,"not supported, using",W,"instead."));let se=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,pe=se!==void 0?se.length:0,ve=0;V.morphAttributes.position!==void 0&&(ve=1),V.morphAttributes.normal!==void 0&&(ve=2),V.morphAttributes.color!==void 0&&(ve=3);let ne,D,ee,ae;if(j){let Te=Nn[j];ne=Te.vertexShader,D=Te.fragmentShader}else{ne=p.vertexShader,D=p.fragmentShader;let Te=o.getVertexShaderStage(p),We=o.getFragmentShaderStage(p);o.update(p,Te,We),ee=Te.id,ae=We.id}let ue=i.getRenderTarget(),B=i.state.buffers.depth.getReversed(),Se=I.isInstancedMesh===!0,Le=I.isBatchedMesh===!0,be=!!p.map,me=!!p.matcap,Je=!!z,He=Je&&z.isPMREMTexture===!0,ut=!!p.aoMap,rt=!!p.lightMap,zt=!!p.bumpMap&&p.wireframe===!1,at=!!p.normalMap,St=!!p.displacementMap,ot=!!p.emissiveMap,vt=!!p.metalnessMap,Bt=!!p.roughnessMap,kt=p.anisotropy>0,O=p.clearcoat>0,It=p.diffuseRoughness>0,lt=p.dispersion>0,$e=p.retroreflectivity>0,ge=p.iridescence>0,xt=p.sheen>0,F=p.transmission>0,ie=kt&&!!p.anisotropyMap,b=O&&!!p.clearcoatMap,x=O&&!!p.clearcoatNormalMap,P=O&&!!p.clearcoatRoughnessMap,Y=It&&!!p.diffuseRoughnessMap,K=ge&&!!p.iridescenceMap,oe=ge&&!!p.iridescenceThicknessMap,le=xt&&!!p.sheenColorMap,G=xt&&!!p.sheenRoughnessMap,J=!!p.specularMap,fe=!!p.specularColorMap,Ae=!!p.specularIntensityMap,C=F&&!!p.transmissionMap,te=F&&!!p.thicknessMap,ce=!!p.gradientMap,de=!!p.alphaMap,xe=p.alphaTest>0,ye=!!p.alphaHash,Oe=!!p.extensions,he=Pn;p.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(he=i.toneMapping);let Ge=He?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ie={shaderID:j,shaderType:p.type,shaderName:p.name,vertexShader:ne,fragmentShader:D,defines:p.defines,customVertexShaderID:ee,customFragmentShaderID:ae,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:W,batching:Le,batchingColor:Le&&I._colorsTexture!==null,instancing:Se,instancingColor:Se&&I.instanceColor!==null,instancingMorph:Se&&I.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:be,matcap:me,envMap:Je,envMapMode:Je&&z.mapping,envMapPMREM:He,envMapMaxLod:He?Ge.length-1:null,envMapSize:He?Ge[0].width:null,aoMap:ut,lightMap:rt,bumpMap:zt,normalMap:at,displacementMap:St,emissiveMap:ot,normalMapObjectSpace:at&&p.normalMapType===yh,normalMapTangentSpace:at&&p.normalMapType===Al,packedNormalMap:at&&p.normalMapType===Al&&kg(p.normalMap.format),metalnessMap:vt,roughnessMap:Bt,anisotropy:kt,anisotropyMap:ie,clearcoat:O,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:P,diffuseRoughness:It,diffuseRoughnessMap:Y,dispersion:lt,retroreflection:$e,iridescence:ge,iridescenceMap:K,iridescenceThicknessMap:oe,sheen:xt,sheenColorMap:le,sheenRoughnessMap:G,specularMap:J,specularColorMap:fe,specularIntensityMap:Ae,transmission:F,transmissionMap:C,thicknessMap:te,gradientMap:ce,opaque:p.transparent===!1&&p.blending===is&&p.alphaToCoverage===!1,alphaMap:de,alphaTest:xe,alphaHash:ye,combine:p.combine,mapUv:be&&f(p.map.channel),aoMapUv:ut&&f(p.aoMap.channel),lightMapUv:rt&&f(p.lightMap.channel),bumpMapUv:zt&&f(p.bumpMap.channel),normalMapUv:at&&f(p.normalMap.channel),displacementMapUv:St&&f(p.displacementMap.channel),emissiveMapUv:ot&&f(p.emissiveMap.channel),metalnessMapUv:vt&&f(p.metalnessMap.channel),roughnessMapUv:Bt&&f(p.roughnessMap.channel),anisotropyMapUv:ie&&f(p.anisotropyMap.channel),clearcoatMapUv:b&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:le&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:G&&f(p.sheenRoughnessMap.channel),specularMapUv:J&&f(p.specularMap.channel),specularColorMapUv:fe&&f(p.specularColorMap.channel),specularIntensityMapUv:Ae&&f(p.specularIntensityMap.channel),transmissionMapUv:C&&f(p.transmissionMap.channel),thicknessMapUv:te&&f(p.thicknessMap.channel),alphaMapUv:de&&f(p.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(at||kt),vertexNormals:!!V.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!V.attributes.uv&&(be||de),fog:!!L,useFog:p.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||V.attributes.normal===void 0&&at===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:B,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ve,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:be&&p.map.isVideoTexture===!0&&Qe.getTransfer(p.map.colorSpace)===st,decodeVideoTextureEmissive:ot&&p.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(p.emissiveMap.colorSpace)===st,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Cn,flipSided:p.side===Xt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Oe&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&p.extensions.multiDraw===!0||Le)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function S(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let N in p.defines)M.push(N),M.push(p.defines[N]);return p.isRawShaderMaterial===!1&&(m(M,p),g(M,p)),M.push(p.customProgramCacheKey),M.join()}function m(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function g(p,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function y(p){let M=u[p.type],N;if(M){let R=Nn[M];N=Lh.clone(R.uniforms)}else N=p.uniforms;return N}function E(p,M){let N=h.get(M);return N!==void 0?++N.usedTimes:(N=new zg(i,M,p,s),l.push(N),h.set(M,N)),N}function w(p){if(--p.usedTimes===0){let M=l.indexOf(p);l[M]=l[l.length-1],l.pop(),h.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:y,acquireProgram:E,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:T}}function Hg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Gg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Qh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $h(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,v,S,m,g){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:v,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:g},i[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=v,y.materialVariant=a(u),y.groupOrder=S,y.renderOrder=u.renderOrder,y.z=m,y.group=g),e++,y}function c(u,f,v,S,m,g,y){y.reversedDepth===!0&&(m=-m);let E=o(u,f,v,S,m,g);v.transmission>0?n.push(E):v.transparent===!0?s.push(E):t.push(E)}function l(u,f,v,S,m,g){let y=o(u,f,v,S,m,g);v.transmission>0?n.unshift(y):v.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||Gg),n.length>1&&n.sort(f||Qh),s.length>1&&s.sort(f||Qh)}function d(){for(let u=e,f=i.length;u<f;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Wg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new $h,i.set(n,[a])):s>=r.length?(a=new $h,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new et};break;case"SpotLight":t={position:new Z,direction:new Z,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function qg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zg=0;function Yg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kg(i){let e=new Xg,t=qg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new mt,a=new mt;function o(l){let h=0,d=0,u=0,f=0,v=0,S=0,m=0,g=0,y=0,E=0,w=0,A=0,T=0,p=0,M=0,N=0;l.sort(Yg);for(let I=0,k=l.length;I<k;I++){let L=l[I],V=L.color,X=L.intensity,$=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===oi?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*X,d+=V.g*X,u+=V.b*X;else if(L.isSunLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,se=t.get(L);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[v]=se,n.sunShadowMap[v]=z;let pe=W.getViewportCount();for(let ve=0;ve<pe;ve++)n.sunShadowMatrix[S+ve]=W.getMatrix(ve),n.sunShadowCascade[S+ve]=W._cascadeData[ve];S+=pe,v++}n.sun[f]=j,f++}else if(L.isDirectionalLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,se=t.get(L);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize=W.mapSize,n.directionalShadow[m]=se,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=L.shadow.matrix,A++}n.directional[m]=j,m++}else if(L.isSpotLight){let j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(V).multiplyScalar(X),j.distance=$,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,n.spot[y]=j;let W=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,W.updateMatrices(L),L.castShadow&&N++),n.spotLightMatrix[y]=W.matrix,L.castShadow){let se=t.get(L);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize=W.mapSize,n.spotShadow[y]=se,n.spotShadowMap[y]=z,p++}y++}else if(L.isRectAreaLight){let j=e.get(L);j.color.copy(V).multiplyScalar(X),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=j,E++}else if(L.isPointLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let W=L.shadow,se=t.get(L);se.shadowIntensity=W.intensity,se.shadowBias=W.bias,se.shadowNormalBias=W.normalBias,se.shadowRadius=W.radius,se.shadowMapSize=W.mapSize,se.shadowCameraNear=W.camera.near,se.shadowCameraFar=W.camera.far,n.pointShadow[g]=se,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=L.shadow.matrix,T++}n.point[g]=j,g++}else if(L.isHemisphereLight){let j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(X),j.groundColor.copy(L.groundColor).multiplyScalar(X),n.hemi[w]=j,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==E||R.hemiLength!==w||R.numSunShadows!==v||R.numDirectionalShadows!==A||R.numPointShadows!==T||R.numSpotShadows!==p||R.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=E,n.point.length=g,n.hemi.length=w,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+M-N,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=N,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=y,R.rectAreaLength=E,R.hemiLength=w,R.numSunShadows=v,R.numDirectionalShadows=A,R.numPointShadows=T,R.numSpotShadows=p,R.numSpotMaps=M,n.version=Zg++)}function c(l,h){let d=0,u=0,f=0,v=0,S=0,m=0,g=h.matrixWorldInverse;for(let y=0,E=l.length;y<E;y++){let w=l[y];if(w.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(w.isSpotLight){let A=n.spot[v];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),v++}else if(w.isRectAreaLight){let A=n.rectArea[S];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),S++}else if(w.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function eu(i){let e=new Kg(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Jg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new eu(i),e.set(s,[o])):r>=a.length?(o=new eu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qg=`uniform sampler2D shadow_pass;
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
}`,$g=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],e0=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],tu=new mt,Ys=new Z,kl=new Z;function t0(i,e,t){let n=new Si,s=new Xe,r=new Xe,a=new gt,o=new ia,c=new sa,l={},h=t.maxTextureSize,d={[ri]:Xt,[Xt]:ri,[Cn]:Cn},u=new Ot({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:jg,fragmentShader:Qg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let v=new Wt;v.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Yt(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let g=this.type;this.render=function(T,p,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Jc&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);let N=i.getRenderTarget(),R=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(bi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let L=g!==this.type;L&&p.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(X=>X.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,X=T.length;V<X;V++){let $=T[V],z=$.shadow;if(z===void 0){Fe("WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let j=z.getFrameExtents();s.multiply(j),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,z.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ns){if($.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new $t(s.x,s.y,{format:oi,type:mn,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),z.map.texture.name=$.name+".shadowMap",z.map.depthTexture=new Hn(s.x,s.y,rn),z.map.depthTexture.name=$.name+".shadowMapDepth",z.map.depthTexture.format=En,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt}else $.isPointLight?(z.map=new Js(s.x),z.map.depthTexture=new Cs(s.x,pn)):(z.map=new $t(s.x,s.y),z.map.depthTexture=new Hn(s.x,s.y,pn)),z.map.depthTexture.name=$.name+".shadowMap",z.map.depthTexture.format=En,this.type===zs?(z.map.depthTexture.compareFunction=W?Cl:Rl,z.map.depthTexture.minFilter=Gt,z.map.depthTexture.magFilter=Gt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=yt,z.map.depthTexture.magFilter=yt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let se=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();$.isPointLight!==!0&&z.updateMatrices($,M);let pe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let ve=0;ve<se;ve++){let ne=z.getCamera(ve);if($.isPointLight){let D=z.camera,ee=z.matrix,ae=$.distance||D.far;ae!==D.far&&(D.far=ae,D.updateProjectionMatrix()),Ys.setFromMatrixPosition($.matrixWorld),D.position.copy(Ys),kl.copy(D.position),kl.add($g[ve]),D.up.copy(e0[ve]),D.lookAt(kl),D.updateMatrixWorld(),ee.makeTranslation(-Ys.x,-Ys.y,-Ys.z),tu.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),z._frustum.setFromProjectionMatrix(tu,D.coordinateSystem,D.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ve),i.clear();else{ve===0&&(i.setRenderTarget(z.map),i.clear());let D=z.getViewport(ve);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),k.viewport(a)}n=z.getFrustum(ve),w(p,M,ne,$,pe,this.type)}z.isPointLightShadow!==!0&&this.type===ns&&y(z,M),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(N,R,I)};function y(T,p){let M=e.update(S);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new $t(s.x,s.y,{format:oi,type:mn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(p,null,M,u,S,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(p,null,M,f,S,null)}function E(T,p,M,N){let R=null,I=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?c:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let k=R.uuid,L=p.uuid,V=l[k];V===void 0&&(V={},l[k]=V);let X=V[L];X===void 0&&(X=R.clone(),V[L]=X,p.addEventListener("dispose",A)),R=X}if(R.visible=p.visible,R.wireframe=p.wireframe,N===ns?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:d[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=i.properties.get(R);k.light=M}return R}function w(T,p,M,N,R,I){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===ns)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let V=e.update(T),X=T.material;if(Array.isArray(X)){let $=V.groups;for(let z=0,j=$.length;z<j;z++){let W=$[z],se=X[W.materialIndex];if(se&&se.visible){let pe=E(T,se,N,I);T.onBeforeShadow(i,T,p,M,V,pe,W),i.renderBufferDirect(M,null,V,pe,T,W),T.onAfterShadow(i,T,p,M,V,pe,W)}}}else if(X.visible){let $=E(T,X,N,I);T.onBeforeShadow(i,T,p,M,V,$,null),i.renderBufferDirect(M,null,V,$,T,null),T.onAfterShadow(i,T,p,M,V,$,null)}}let L=T.children;for(let V=0,X=L.length;V<X;V++)w(L[V],p,M,N,R,I)}function A(T){T.target.removeEventListener("dispose",A);for(let M in l){let N=l[M],R=T.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function n0(i,e){function t(){let C=!1,te=new gt,ce=null,de=new gt(0,0,0,0);return{setMask:function(xe){ce!==xe&&!C&&(i.colorMask(xe,xe,xe,xe),ce=xe)},setLocked:function(xe){C=xe},setClear:function(xe,ye,Oe,he,Ge){Ge===!0&&(xe*=he,ye*=he,Oe*=he),te.set(xe,ye,Oe,he),de.equals(te)===!1&&(i.clearColor(xe,ye,Oe,he),de.copy(te))},reset:function(){C=!1,ce=null,de.set(-1,0,0,0)}}}function n(){let C=!1,te=!1,ce=null,de=null,xe=null;return{setReversed:function(ye){if(te!==ye){let Oe=e.get("EXT_clip_control");ye?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),te=ye;let he=xe;xe=null,this.setClear(he)}},getReversed:function(){return te},setTest:function(ye){ye?B(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(ye){ce!==ye&&!C&&(i.depthMask(ye),ce=ye)},setFunc:function(ye){if(te&&(ye=Ph[ye]),de!==ye){switch(ye){case Fr:i.depthFunc(i.NEVER);break;case zr:i.depthFunc(i.ALWAYS);break;case Br:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case kr:i.depthFunc(i.EQUAL);break;case Vr:i.depthFunc(i.GEQUAL);break;case Hr:i.depthFunc(i.GREATER);break;case Gr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=ye}},setLocked:function(ye){C=ye},setClear:function(ye){xe!==ye&&(xe=ye,te&&(ye=1-ye),i.clearDepth(ye))},reset:function(){C=!1,ce=null,de=null,xe=null,te=!1}}}function s(){let C=!1,te=null,ce=null,de=null,xe=null,ye=null,Oe=null,he=null,Ge=null;return{setTest:function(Ie){C||(Ie?B(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(Ie){te!==Ie&&!C&&(i.stencilMask(Ie),te=Ie)},setFunc:function(Ie,Te,We){(ce!==Ie||de!==Te||xe!==We)&&(i.stencilFunc(Ie,Te,We),ce=Ie,de=Te,xe=We)},setOp:function(Ie,Te,We){(ye!==Ie||Oe!==Te||he!==We)&&(i.stencilOp(Ie,Te,We),ye=Ie,Oe=Te,he=We)},setLocked:function(Ie){C=Ie},setClear:function(Ie){Ge!==Ie&&(i.clearStencil(Ie),Ge=Ie)},reset:function(){C=!1,te=null,ce=null,de=null,xe=null,ye=null,Oe=null,he=null,Ge=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,v=[],S=null,m=!1,g=null,y=null,E=null,w=null,A=null,T=null,p=null,M=new et(0,0,0),N=0,R=!1,I=null,k=null,L=null,V=null,X=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=j>=2);let se=null,pe={},ve=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),D=new gt().fromArray(ve),ee=new gt().fromArray(ne);function ae(C,te,ce,de){let xe=new Uint8Array(4),ye=i.createTexture();i.bindTexture(C,ye),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<ce;Oe++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(te+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ye}let ue={};ue[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),B(i.DEPTH_TEST),a.setFunc(Yi),at(!1),St(sl),B(i.CULL_FACE),rt(bi);function B(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Se(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Le(C,te){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===te&&u[i.READ_FRAMEBUFFER]===te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,te),u[i.DRAW_FRAMEBUFFER]=te,u[i.READ_FRAMEBUFFER]=te,!0):u[C]===te?!1:(i.bindFramebuffer(C,te),u[C]=te,!0)}function be(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function me(C,te){let ce=v,de=!1;if(C){ce=f.get(te),ce===void 0&&(ce=[],f.set(te,ce));let xe=C.textures;if(ce.length!==xe.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Oe=xe.length;ye<Oe;ye++)ce[ye]=i.COLOR_ATTACHMENT0+ye;ce.length=xe.length,de=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,de=!0);de&&i.drawBuffers(ce)}function Je(C){return S!==C?(i.useProgram(C),S=C,!0):!1}let He={[Ti]:i.FUNC_ADD,[Qc]:i.FUNC_SUBTRACT,[$c]:i.FUNC_REVERSE_SUBTRACT};He[eh]=i.MIN,He[th]=i.MAX;let ut={[nh]:i.ZERO,[ih]:i.ONE,[sh]:i.SRC_COLOR,[ll]:i.SRC_ALPHA,[hh]:i.SRC_ALPHA_SATURATE,[lh]:i.DST_COLOR,[ah]:i.DST_ALPHA,[rh]:i.ONE_MINUS_SRC_COLOR,[cl]:i.ONE_MINUS_SRC_ALPHA,[ch]:i.ONE_MINUS_DST_COLOR,[oh]:i.ONE_MINUS_DST_ALPHA,[uh]:i.CONSTANT_COLOR,[dh]:i.ONE_MINUS_CONSTANT_COLOR,[fh]:i.CONSTANT_ALPHA,[ph]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(C,te,ce,de,xe,ye,Oe,he,Ge,Ie){if(C===bi){m===!0&&(Se(i.BLEND),m=!1);return}if(m===!1&&(B(i.BLEND),m=!0),C!==jc){if(C!==g||Ie!==R){if((y!==Ti||A!==Ti)&&(i.blendEquation(i.FUNC_ADD),y=Ti,A=Ti),Ie)switch(C){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFunc(i.ONE,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ol:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:De("WebGLState: Invalid blending: ",C);break}else switch(C){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case al:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ol:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",C);break}E=null,w=null,T=null,p=null,M.set(0,0,0),N=0,g=C,R=Ie}return}xe=xe||te,ye=ye||ce,Oe=Oe||de,(te!==y||xe!==A)&&(i.blendEquationSeparate(He[te],He[xe]),y=te,A=xe),(ce!==E||de!==w||ye!==T||Oe!==p)&&(i.blendFuncSeparate(ut[ce],ut[de],ut[ye],ut[Oe]),E=ce,w=de,T=ye,p=Oe),(he.equals(M)===!1||Ge!==N)&&(i.blendColor(he.r,he.g,he.b,Ge),M.copy(he),N=Ge),g=C,R=!1}function zt(C,te){C.side===Cn?Se(i.CULL_FACE):B(i.CULL_FACE);let ce=C.side===Xt;te&&(ce=!ce),at(ce),C.blending===is&&C.transparent===!1?rt(bi):rt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let de=C.stencilWrite;o.setTest(de),de&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),vt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(C){I!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),I=C)}function St(C){C!==Yc?(B(i.CULL_FACE),C!==k&&(C===sl?i.cullFace(i.BACK):C===Kc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),k=C}function ot(C){C!==L&&(z&&i.lineWidth(C),L=C)}function vt(C,te,ce){C?(B(i.POLYGON_OFFSET_FILL),(V!==te||X!==ce)&&(V=te,X=ce,a.getReversed()&&(te=-te,ce=-ce),i.polygonOffset(te,ce))):Se(i.POLYGON_OFFSET_FILL)}function Bt(C){C?B(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function kt(C){C===void 0&&(C=i.TEXTURE0+$-1),se!==C&&(i.activeTexture(C),se=C)}function O(C,te,ce){ce===void 0&&(se===null?ce=i.TEXTURE0+$-1:ce=se);let de=pe[ce];de===void 0&&(de={type:void 0,texture:void 0},pe[ce]=de),(de.type!==C||de.texture!==te)&&(se!==ce&&(i.activeTexture(ce),se=ce),i.bindTexture(C,te||ue[C]),de.type=C,de.texture=te)}function It(){let C=pe[se];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function $e(){try{i.compressedTexImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function ge(){try{i.texSubImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function xt(){try{i.texSubImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function F(){try{i.compressedTexSubImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function b(){try{i.texStorage2D(...arguments)}catch(C){De("WebGLState:",C)}}function x(){try{i.texStorage3D(...arguments)}catch(C){De("WebGLState:",C)}}function P(){try{i.texImage2D(...arguments)}catch(C){De("WebGLState:",C)}}function Y(){try{i.texImage3D(...arguments)}catch(C){De("WebGLState:",C)}}function K(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function oe(C,te){d[C]!==te&&(i.pixelStorei(C,te),d[C]=te)}function le(C){D.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),D.copy(C))}function G(C){ee.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ee.copy(C))}function J(C,te){let ce=l.get(te);ce===void 0&&(ce=new WeakMap,l.set(te,ce));let de=ce.get(C);de===void 0&&(de=i.getUniformBlockIndex(te,C.name),i.uniformBlockBinding(te,de,de),ce.set(C,de))}function fe(C,te,ce){let xe=l.get(te).get(C);c[xe]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,ce),c[xe]=ce)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},se=null,pe={},u={},c={},f=new WeakMap,v=[],S=null,m=!1,g=null,y=null,E=null,w=null,A=null,T=null,p=null,M=new et(0,0,0),N=0,R=!1,I=null,k=null,L=null,V=null,X=null,D.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:B,disable:Se,bindFramebuffer:Le,getBoundFramebuffer:be,drawBuffers:me,useProgram:Je,setBlending:rt,setMaterial:zt,setFlipSided:at,setCullFace:St,setLineWidth:ot,setPolygonOffset:vt,setScissorTest:Bt,activeTexture:kt,bindTexture:O,unbindTexture:It,compressedTexImage2D:lt,compressedTexImage3D:$e,texImage2D:P,texImage3D:Y,pixelStorei:oe,getParameter:K,updateUBOMapping:J,uniformBlockBinding:fe,texStorage2D:b,texStorage3D:x,texSubImage2D:ge,texSubImage3D:xt,compressedTexSubImage2D:F,compressedTexSubImage3D:ie,scissor:le,viewport:G,reset:Ae}}function i0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xe,h=new WeakMap,d=new Set,u,f=new WeakMap,v=new Set,S=new FinalizationRegistry(b=>v.delete(b)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,x){return m?new OffscreenCanvas(b,x):Ss("canvas")}function y(b,x,P){let Y=1,K=ie(b);if((K.width>P||K.height>P)&&(Y=P/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let oe=Math.floor(Y*K.width),le=Math.floor(Y*K.height);u===void 0&&(u=g(oe,le));let G=x?g(oe,le):u;return G.width=oe,G.height=le,G.getContext("2d").drawImage(b,0,0,oe,le),Fe("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+oe+"x"+le+")."),G}else return"data"in b&&Fe("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),b;return b}function E(b){return b.type===rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function w(b){i.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(b,x,P,Y,K,oe=!1){if(b!==null){if(i[b]!==void 0)return i[b];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let le;Y&&(le=e.get("EXT_texture_norm16"),le||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=x;if(x===i.RED&&(P===i.FLOAT&&(G=i.R32F),P===i.HALF_FLOAT&&(G=i.R16F),P===i.UNSIGNED_BYTE&&(G=i.R8),P===i.UNSIGNED_SHORT&&le&&(G=le.R16_EXT),P===i.SHORT&&le&&(G=le.R16_SNORM_EXT)),x===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(G=i.R8UI),P===i.UNSIGNED_SHORT&&(G=i.R16UI),P===i.UNSIGNED_INT&&(G=i.R32UI),P===i.BYTE&&(G=i.R8I),P===i.SHORT&&(G=i.R16I),P===i.INT&&(G=i.R32I)),x===i.RG&&(P===i.FLOAT&&(G=i.RG32F),P===i.HALF_FLOAT&&(G=i.RG16F),P===i.UNSIGNED_BYTE&&(G=i.RG8),P===i.UNSIGNED_SHORT&&le&&(G=le.RG16_EXT),P===i.SHORT&&le&&(G=le.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(G=i.RG8UI),P===i.UNSIGNED_SHORT&&(G=i.RG16UI),P===i.UNSIGNED_INT&&(G=i.RG32UI),P===i.BYTE&&(G=i.RG8I),P===i.SHORT&&(G=i.RG16I),P===i.INT&&(G=i.RG32I)),x===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(G=i.RGB8UI),P===i.UNSIGNED_SHORT&&(G=i.RGB16UI),P===i.UNSIGNED_INT&&(G=i.RGB32UI),P===i.BYTE&&(G=i.RGB8I),P===i.SHORT&&(G=i.RGB16I),P===i.INT&&(G=i.RGB32I)),x===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),P===i.UNSIGNED_INT&&(G=i.RGBA32UI),P===i.BYTE&&(G=i.RGBA8I),P===i.SHORT&&(G=i.RGBA16I),P===i.INT&&(G=i.RGBA32I)),x===i.RGB&&(P===i.UNSIGNED_SHORT&&le&&(G=le.RGB16_EXT),P===i.SHORT&&le&&(G=le.RGB16_SNORM_EXT),P===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),x===i.RGBA){let J=oe?_s:Qe.getTransfer(K);P===i.FLOAT&&(G=i.RGBA32F),P===i.HALF_FLOAT&&(G=i.RGBA16F),P===i.UNSIGNED_BYTE&&(G=J===st?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT&&le&&(G=le.RGBA16_EXT),P===i.SHORT&&le&&(G=le.RGBA16_SNORM_EXT),P===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function p(b,x){let P;return b?x===null||x===pn||x===Ei?P=i.DEPTH24_STENCIL8:x===rn?P=i.DEPTH32F_STENCIL8:x===ss&&(P=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===pn||x===Ei?P=i.DEPTH_COMPONENT24:x===rn?P=i.DEPTH_COMPONENT32F:x===ss&&(P=i.DEPTH_COMPONENT16),P}function M(b,x){return E(b)===!0||b.isFramebufferTexture&&b.minFilter!==yt&&b.minFilter!==Gt?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function N(b){let x=new WeakRef(b);n.get(b).__ref=x,v.add(x),S.register(b,x,x)}function R(b){let x=n.get(b).__ref;x!==void 0&&(v.delete(x),S.unregister(x))}function I(b){L(b.target)}function k(b){V(b.target)}function L(b){b.removeEventListener("dispose",I),R(b),$(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&d.delete(b)}function V(b){b.removeEventListener("dispose",k),R(b),j(b)}function X(){for(let b of v){let x=b.deref();x!==void 0&&(x.isRenderTarget===!0?V(x):L(x))}v.clear(),d.clear()}function $(b){let x=n.get(b);if(x.__webglInit===void 0)return;let P=b.source,Y=f.get(P);if(Y){let K=Y[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&z(b),Object.keys(Y).length===0&&f.delete(P)}n.remove(b)}function z(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let P=b.source,Y=f.get(P);delete Y[x.__cacheKey],a.memory.textures--}function j(b){let x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();let P=b.depthTexture;if(P&&P.renderTarget===b&&L(P),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(x.__webglFramebuffer[K]))for(let oe=0;oe<x.__webglFramebuffer[K].length;oe++)i.deleteFramebuffer(x.__webglFramebuffer[K][oe]);else i.deleteFramebuffer(x.__webglFramebuffer[K]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[K])}else{if(Array.isArray(x.__webglFramebuffer))for(let K=0;K<x.__webglFramebuffer.length;K++)i.deleteFramebuffer(x.__webglFramebuffer[K]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let K=0;K<x.__webglColorRenderbuffer.length;K++)x.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[K]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let Y=b.textures;for(let K=0,oe=Y.length;K<oe;K++){let le=n.get(Y[K]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(Y[K])}n.remove(b)}let W=0;function se(){W=0}function pe(){return W}function ve(b){W=b}function ne(){let b=W;return b>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,b}function D(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function ee(b,x){let P=n.get(b);if(b.isVideoTexture&&xt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&P.__version!==b.version){let Y=b.image;if(Y===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(P,b,x);return}}else b.isExternalTexture&&(P.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+x)}function ae(b,x){let P=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&P.__version!==b.version){rt(P,b,x);return}else b.isExternalTexture&&(P.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+x)}function ue(b,x){let P=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&P.__version!==b.version){rt(P,b,x);return}t.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+x)}function B(b,x){let P=n.get(b);if(b.version>0&&P.__version!==b.version){zt(P,b,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+x)}let Se={[Wr]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Xr]:i.MIRRORED_REPEAT},Le={[yt]:i.NEAREST,[va]:i.NEAREST_MIPMAP_NEAREST,[yl]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[vh]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},be={[Mh]:i.NEVER,[Pl]:i.ALWAYS,[Sh]:i.LESS,[Rl]:i.LEQUAL,[bh]:i.EQUAL,[Cl]:i.GEQUAL,[Th]:i.GREATER,[wh]:i.NOTEQUAL};function me(b,x){let P=x.magFilter,Y=x.minFilter;if(x.type===rn&&x.format!==En&&x.format!==In&&e.has("OES_texture_float_linear")===!1&&((P!==yt||Y!==yt&&Y!==va)&&wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),P=yt,Y=Y!==yt&&Y!==Gt&&x.mipmaps.length>0?va:yt),i.texParameteri(b,i.TEXTURE_WRAP_S,Se[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Se[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Se[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Le[P]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Le[Y]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,be[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===yt||x.minFilter!==yl&&x.minFilter!==wi||x.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Je(b,x){let P=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",I),N(x));let Y=x.source,K=f.get(Y);K===void 0&&(K={},f.set(Y,K));let oe=D(x);if(oe!==b.__cacheKey){K[oe]===void 0&&(K[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,P=!0),K[oe].usedTimes++;let le=K[b.__cacheKey];le!==void 0&&(K[b.__cacheKey].usedTimes--,le.usedTimes===0&&z(x)),b.__cacheKey=oe,b.__webglTexture=K[oe].texture}return P}function He(b,x,P){return Math.floor(Math.floor(b/P)/x)}function ut(b,x,P,Y){let oe=b.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,P,Y,x.data);else{oe.sort((Ae,C)=>Ae.start-C.start);let le=0;for(let Ae=1;Ae<oe.length;Ae++){let C=oe[le],te=oe[Ae],ce=C.start+C.count,de=He(te.start,x.width,4),xe=He(C.start,x.width,4);te.start<=ce+1&&de===xe&&He(te.start+te.count-1,x.width,4)===de?C.count=Math.max(C.count,te.start+te.count-C.start):(++le,oe[le]=te)}oe.length=le+1;let G=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Ae=0,C=oe.length;Ae<C;Ae++){let te=oe[Ae],ce=Math.floor(te.start/4),de=Math.ceil(te.count/4),xe=ce%x.width,ye=Math.floor(ce/x.width),Oe=de,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(i.TEXTURE_2D,0,xe,ye,Oe,he,P,Y,x.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,G),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function rt(b,x,P){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);let K=Je(b,x),oe=x.source;t.bindTexture(Y,b.__webglTexture,i.TEXTURE0+P);let le=n.get(oe);if(oe.version!==le.__version||K===!0){if(t.activeTexture(i.TEXTURE0+P),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let he=Qe.getPrimaries(Qe.workingColorSpace),Ge=x.colorSpace===Wn?null:Qe.getPrimaries(x.colorSpace),Ie=x.colorSpace===Wn||he===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let J=y(x.image,!1,s.maxTextureSize);J=F(x,J);let fe=r.convert(x.format,x.colorSpace),Ae=r.convert(x.type),C=T(x.internalFormat,fe,Ae,x.normalized,x.colorSpace,x.isVideoTexture);me(Y,x);let te,ce=x.mipmaps,de=x.isVideoTexture!==!0,xe=le.__version===void 0||K===!0,ye=oe.dataReady,Oe=M(x,J);if(x.isDepthTexture)C=p(x.format===In,x.type),xe&&(de?t.texStorage2D(i.TEXTURE_2D,1,C,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,fe,Ae,null));else if(x.isDataTexture)if(ce.length>0){de&&xe&&t.texStorage2D(i.TEXTURE_2D,Oe,C,ce[0].width,ce[0].height);for(let he=0,Ge=ce.length;he<Ge;he++)te=ce[he],de?ye&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,te.width,te.height,fe,Ae,te.data):t.texImage2D(i.TEXTURE_2D,he,C,te.width,te.height,0,fe,Ae,te.data);x.generateMipmaps=!1}else de?(xe&&t.texStorage2D(i.TEXTURE_2D,Oe,C,J.width,J.height),ye&&ut(x,J,fe,Ae)):t.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,fe,Ae,J.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){de&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,C,ce[0].width,ce[0].height,J.depth);for(let he=0,Ge=ce.length;he<Ge;he++)if(te=ce[he],x.format!==gn)if(fe!==null)if(de){if(ye)if(x.layerUpdates.size>0){let Ie=zl(te.width,te.height,x.format,x.type);for(let Te of x.layerUpdates){let We=te.data.subarray(Te*Ie/te.data.BYTES_PER_ELEMENT,(Te+1)*Ie/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Te,te.width,te.height,1,fe,We)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,te.width,te.height,J.depth,fe,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,C,te.width,te.height,J.depth,0,te.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,te.width,te.height,J.depth,fe,Ae,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,C,te.width,te.height,J.depth,0,fe,Ae,te.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{de&&xe&&t.texStorage2D(i.TEXTURE_2D,Oe,C,ce[0].width,ce[0].height);for(let he=0,Ge=ce.length;he<Ge;he++)te=ce[he],x.format!==gn?fe!==null?de?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,te.width,te.height,fe,te.data):t.compressedTexImage2D(i.TEXTURE_2D,he,C,te.width,te.height,0,te.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?ye&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,te.width,te.height,fe,Ae,te.data):t.texImage2D(i.TEXTURE_2D,he,C,te.width,te.height,0,fe,Ae,te.data)}else if(x.isDataArrayTexture)if(de){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,C,J.width,J.height,J.depth),ye)if(x.layerUpdates.size>0){let he=zl(J.width,J.height,x.format,x.type);for(let Ge of x.layerUpdates){let Ie=J.data.subarray(Ge*he/J.data.BYTES_PER_ELEMENT,(Ge+1)*he/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,J.width,J.height,1,fe,Ae,Ie)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,fe,Ae,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,J.width,J.height,J.depth,0,fe,Ae,J.data);else if(x.isData3DTexture)de?(xe&&t.texStorage3D(i.TEXTURE_3D,Oe,C,J.width,J.height,J.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,fe,Ae,J.data)):t.texImage3D(i.TEXTURE_3D,0,C,J.width,J.height,J.depth,0,fe,Ae,J.data);else if(x.isFramebufferTexture){if(xe)if(de)t.texStorage2D(i.TEXTURE_2D,Oe,C,J.width,J.height);else{let he=J.width,Ge=J.height;for(let Ie=0;Ie<Oe;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,C,he,Ge,0,fe,Ae,null),he>>=1,Ge>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==he){he.appendChild(J),d.add(x),he.onpaint=We=>{let bt=We.changedElements;for(let on of d)bt.includes(on.image)&&(on.needsUpdate=!0)},he.requestPaint();return}let Ge;try{Ge=he.getElementImageDefaultSize(J)}catch(We){if(We.name!=="InvalidStateError")throw We;he.requestPaint();return}let Ie=Math.ceil(Ge.width),Te=Math.ceil(Ge.height);if(Ie===0||Te===0)return;(xe||b.__width!==Ie||b.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ie,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Ie,b.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Ie,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(de&&xe){let he=ie(ce[0]);t.texStorage2D(i.TEXTURE_2D,Oe,C,he.width,he.height)}for(let he=0,Ge=ce.length;he<Ge;he++)te=ce[he],de?ye&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,fe,Ae,te):t.texImage2D(i.TEXTURE_2D,he,C,fe,Ae,te);x.generateMipmaps=!1}else if(de){if(xe){let he=ie(J);t.texStorage2D(i.TEXTURE_2D,Oe,C,he.width,he.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Ae,J)}else t.texImage2D(i.TEXTURE_2D,0,C,fe,Ae,J);E(x)&&x.mipmapsAutoUpdate===!0&&w(Y),le.__version=oe.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function zt(b,x,P){if(x.image.length!==6)return;let Y=Je(b,x),K=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+P);let oe=n.get(K);if(K.version!==oe.__version||Y===!0){t.activeTexture(i.TEXTURE0+P);let le=Qe.getPrimaries(Qe.workingColorSpace),G=x.colorSpace===Wn?null:Qe.getPrimaries(x.colorSpace),J=x.colorSpace===Wn||le===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let fe=x.isCompressedTexture||x.image[0].isCompressedTexture,Ae=x.image[0]&&x.image[0].isDataTexture,C=[];for(let Te=0;Te<6;Te++)!fe&&!Ae?C[Te]=y(x.image[Te],!0,s.maxCubemapSize):C[Te]=Ae?x.image[Te].image:x.image[Te],C[Te]=F(x,C[Te]);let te=C[0],ce=r.convert(x.format,x.colorSpace),de=r.convert(x.type),xe=T(x.internalFormat,ce,de,x.normalized,x.colorSpace),ye=x.isVideoTexture!==!0,Oe=oe.__version===void 0||Y===!0,he=K.dataReady,Ge=M(x,te);me(i.TEXTURE_CUBE_MAP,x);let Ie;if(x.isDepthTexture){if(xe=p(x.format===In,x.type),Oe)if(ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,te.width,te.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,te.width,te.height,0,ce,de,null)}else if(fe){ye&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,xe,te.width,te.height);for(let Te=0;Te<6;Te++){Ie=C[Te].mipmaps;for(let We=0;We<Ie.length;We++){let bt=Ie[We];x.format!==gn?ce!==null?ye?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We,0,0,bt.width,bt.height,ce,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We,xe,bt.width,bt.height,0,bt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We,0,0,bt.width,bt.height,ce,de,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We,xe,bt.width,bt.height,0,ce,de,bt.data)}}}else{if(Ie=x.mipmaps,ye&&Oe){Ie.length>0&&Ge++;let Te=ie(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,xe,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Ae){ye?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,C[Te].width,C[Te].height,ce,de,C[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,C[Te].width,C[Te].height,0,ce,de,C[Te].data);for(let We=0;We<Ie.length;We++){let on=Ie[We].image[Te].image;ye?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We+1,0,0,on.width,on.height,ce,de,on.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We+1,xe,on.width,on.height,0,ce,de,on.data)}}else{ye?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,ce,de,C[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,xe,ce,de,C[Te]);for(let We=0;We<Ie.length;We++){let bt=Ie[We];ye?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We+1,0,0,ce,de,bt.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,We+1,xe,ce,de,bt.image[Te])}}}E(x)&&x.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),oe.__version=K.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function at(b,x,P,Y,K,oe){let le=r.convert(P.format,P.colorSpace),G=r.convert(P.type),J=T(P.internalFormat,le,G,P.normalized,P.colorSpace),fe=n.get(x),Ae=n.get(P);if(Ae.__renderTarget=x,!fe.__hasExternalTextures){let C=Math.max(1,x.width>>oe),te=Math.max(1,x.height>>oe);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,oe,J,C,te,x.depth,0,le,G,null):t.texImage2D(K,oe,J,C,te,0,le,G,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,K,Ae.__webglTexture,0,$e(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,K,Ae.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(b,x,P){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let Y=x.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,oe=p(x.stencilBuffer,K),le=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e(x),oe,x.width,x.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e(x),oe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,oe,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,b)}else{let Y=x.textures;for(let K=0;K<Y.length;K++){let oe=Y[K],le=r.convert(oe.format,oe.colorSpace),G=r.convert(oe.type),J=T(oe.internalFormat,le,G,oe.normalized,oe.colorSpace);ge(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$e(x),J,x.width,x.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,$e(x),J,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,J,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ot(b,x,P){let Y=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(x.depthTexture);K.__renderTarget=x;let oe=Y?x.depthTexture.image[0]:x.depthTexture.image;(!K.__webglTexture||oe.width!==x.width||oe.height!==x.height)&&(oe.width=x.width,oe.height=x.height,x.depthTexture.needsUpdate=!0),Y?B(x.depthTexture,0):ee(x.depthTexture,0);let le=K.__webglTexture,G=$e(x),J=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,fe=x.depthTexture.format===In?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===En)ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,J,le,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,fe,J,le,0);else if(x.depthTexture.format===In)ge(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,J,le,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,fe,J,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(b){let x=n.get(b),P=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let Y=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=Y}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(P)for(let Y=0;Y<6;Y++)ot(x.__webglFramebuffer[Y],b,Y);else b.texture.mipmaps.length>0?ot(x.__webglFramebuffer[0],b,0):ot(x.__webglFramebuffer,b,0);else if(P){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),St(x.__webglDepthbuffer[Y],b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,oe)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),St(x.__webglDepthbuffer,b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(b,x,P){let Y=n.get(b);x!==void 0&&at(Y.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&vt(b)}function kt(b){let x=b.texture,P=n.get(b),Y=n.get(x);b.addEventListener("dispose",k),N(b);let K=b.textures,oe=b.isWebGLCubeRenderTarget===!0,le=K.length>1;if(le||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,a.memory.textures++),oe){P.__webglFramebuffer=[];for(let G=0;G<6;G++)if(x.mipmaps.length>0){P.__webglFramebuffer[G]=[];for(let J=0;J<x.mipmaps.length;J++)P.__webglFramebuffer[G][J]=i.createFramebuffer()}else P.__webglFramebuffer[G]=i.createFramebuffer()}else{if(x.mipmaps.length>0){P.__webglFramebuffer=[];for(let G=0;G<x.mipmaps.length;G++)P.__webglFramebuffer[G]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(le)for(let G=0,J=K.length;G<J;G++){let fe=n.get(K[G]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&ge(b)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let G=0;G<K.length;G++){let J=K[G];P.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[G]);let fe=r.convert(J.format,J.colorSpace),Ae=r.convert(J.type),C=T(J.internalFormat,fe,Ae,J.normalized,J.colorSpace,b.isXRRenderTarget===!0),te=$e(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,C,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,P.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),St(P.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),me(i.TEXTURE_CUBE_MAP,x);for(let G=0;G<6;G++)if(x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)at(P.__webglFramebuffer[G][J],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,J);else at(P.__webglFramebuffer[G],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);E(x)?w(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(le){for(let G=0,J=K.length;G<J;G++){let fe=K[G],Ae=n.get(fe),C=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(C=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,Ae.__webglTexture),me(C,fe),at(P.__webglFramebuffer,b,fe,i.COLOR_ATTACHMENT0+G,C,0),E(fe)&&w(C)}t.unbindTexture()}else{let G=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(G=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,Y.__webglTexture),me(G,x),x.mipmaps.length>0)for(let J=0;J<x.mipmaps.length;J++)at(P.__webglFramebuffer[J],b,x,i.COLOR_ATTACHMENT0,G,J);else at(P.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,G,0);E(x)?w(G):x.mipmaps.length>0&&i.texParameteri(G,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&vt(b)}function O(b){let x=b.textures;for(let P=0,Y=x.length;P<Y;P++){let K=x[P];if(E(K)&&K.mipmapsAutoUpdate===!0){let oe=A(b),le=n.get(K).__webglTexture;t.bindTexture(oe,le),w(oe),t.unbindTexture()}}}let It=[];function lt(b){if(b.samples>0){if(ge(b)===!1){let x=b.textures,P=b.width,Y=b.height,K=i.COLOR_BUFFER_BIT,oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(b),G=x.length>1;if(G)for(let fe=0;fe<x.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let fe=0;fe<x.length;fe++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[fe]);let Ae=n.get(x[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ae,0)}i.blitFramebuffer(0,0,P,Y,0,0,P,Y,K,i.NEAREST),c===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+fe),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&It.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let fe=0;fe<x.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,le.__webglColorRenderbuffer[fe]);let Ae=n.get(x[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Ae,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function $e(b){return Math.min(s.maxSamples,b.samples)}function ge(b){let x=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function xt(b){let x=a.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function F(b,x){let P=b.colorSpace,Y=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||P!==ys&&P!==Wn&&(Qe.getTransfer(P)===st?(Y!==gn||K!==tn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",P)),x}function ie(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=ne,this.resetTextureUnits=se,this.getTextureUnits=pe,this.setTextureUnits=ve,this.setTexture2D=ee,this.setTexture2DArray=ae,this.setTexture3D=ue,this.setTextureCube=B,this.rebindTextures=Bt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=ge,this.dispose=X}function s0(i,e){function t(n,s=Wn){let r,a=Qe.getTransfer(s);if(n===tn)return i.UNSIGNED_BYTE;if(n===ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_l)return i.BYTE;if(n===Ml)return i.SHORT;if(n===ss)return i.UNSIGNED_SHORT;if(n===xa)return i.INT;if(n===pn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===Tl)return i.ALPHA;if(n===wl)return i.RGB;if(n===gn)return i.RGBA;if(n===En)return i.DEPTH_COMPONENT;if(n===In)return i.DEPTH_STENCIL;if(n===El)return i.RED;if(n===Ma)return i.RED_INTEGER;if(n===oi)return i.RG;if(n===Sa)return i.RG_INTEGER;if(n===ba)return i.RGBA_INTEGER;if(n===Vs||n===Hs||n===Gs||n===Ws)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===wa||n===Ea||n===Aa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ra||n===Ca||n===Pa||n===Ia||n===La||n===Xs||n===Na)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ra||n===Ca)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ia)return r.COMPRESSED_R11_EAC;if(n===La)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xs)return r.COMPRESSED_RG11_EAC;if(n===Na)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ua||n===Da||n===Oa||n===Fa||n===za||n===Ba||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Za)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ua)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===za)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ba)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ka)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Va)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ha)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ga)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qa)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Za)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ya||n===Ka||n===Ja)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ya)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===Qa||n===qs||n===$a)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ei?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var r0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a0=`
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

}`,Yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ps(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ot({vertexShader:r0,fragmentShader:a0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yt(new Ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kl=class extends An{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,v=null,S=typeof XRWebGLBinding<"u",m=new Yl,g={},y=t.getContextAttributes(),E=null,w=null,A=[],T=[],p=new Xe,M=null,N=null,R=new Ht;R.viewport=new gt;let I=new Ht;I.viewport=new gt;let k=[R,I],L=new ga,V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let ee=A[D];return ee===void 0&&(ee=new Qi,A[D]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(D){let ee=A[D];return ee===void 0&&(ee=new Qi,A[D]=ee),ee.getGripSpace()},this.getHand=function(D){let ee=A[D];return ee===void 0&&(ee=new Qi,A[D]=ee),ee.getHandSpace()};function $(D){let ee=T.indexOf(D.inputSource);if(ee===-1)return;let ae=A[ee];ae!==void 0&&(ae.update(D.inputSource,D.frame,l||a),ae.dispatchEvent({type:D.type,data:D.inputSource}))}function z(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let D=0;D<A.length;D++){let ee=T[D];ee!==null&&(T[D]=null,A[D].disconnect(ee))}V=null,X=null,m.reset();for(let D in g)delete g[D];if(e.setRenderTarget(E),f=null,u=null,d=null,s=null,w=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(p.width,p.height,!1),N!==null){let D=N.camera;D.fov=N.fov,D.zoom=N.zoom,D.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(p),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ue=null,B=null;y.depth&&(B=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?In:En,ue=y.stencil?Ei:pn);let Se={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Se),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new $t(u.textureWidth,u.textureHeight,{format:gn,type:tn,depthTexture:new Hn(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new $t(f.framebufferWidth,f.framebufferHeight,{format:gn,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(D){for(let ee=0;ee<D.removed.length;ee++){let ae=D.removed[ee],ue=T.indexOf(ae);ue>=0&&(T[ue]=null,A[ue].disconnect(ae))}for(let ee=0;ee<D.added.length;ee++){let ae=D.added[ee],ue=T.indexOf(ae);if(ue===-1){for(let Se=0;Se<A.length;Se++)if(Se>=T.length){T.push(ae),ue=Se;break}else if(T[Se]===null){T[Se]=ae,ue=Se;break}if(ue===-1)break}let B=A[ue];B&&B.connect(ae)}}function W(D,ee){ee===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(ee.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let ee=D.near,ae=D.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),L.near=I.near=R.near=ee,L.far=I.far=R.far=ae,(V!==L.near||X!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,X=L.far),L.layers.mask=D.layers.mask|6,R.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let ue=D.parent,B=L.cameras;W(L,ue);for(let Se=0;Se<B.length;Se++)W(B[Se],ue);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&D.isPerspectiveCamera&&(N={camera:D,fov:D.fov,zoom:D.zoom}),se(D,L,ue)};function se(D,ee,ae){ae===null?D.matrix.copy(ee.matrixWorld):(D.matrix.copy(ae.matrixWorld),D.matrix.invert(),D.matrix.multiply(ee.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(ee.projectionMatrix),D.projectionMatrixInverse.copy(ee.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Zr*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(D){c=D,u!==null&&(u.fixedFoveation=D),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=D)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(D){return g[D]};let pe=null;function ve(D,ee){if(h=ee.getViewerPose(l||a),v=ee,h!==null){let ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let ue=!1;ae.length!==L.cameras.length&&(L.cameras.length=0,ue=!0);for(let be=0;be<ae.length;be++){let me=ae[be],Je=null;if(f!==null)Je=f.getViewport(me);else{let ut=d.getViewSubImage(u,me);Je=ut.viewport,be===0&&(e.setRenderTargetTextures(w,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(w))}let He=k[be];He===void 0&&(He=new Ht,He.layers.enable(be),He.viewport=new gt,k[be]=He),He.matrix.fromArray(me.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(me.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(Je.x,Je.y,Je.width,Je.height),be===0&&(L.matrix.copy(He.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ue===!0&&L.cameras.push(He)}let B=s.enabledFeatures;if(B&&B.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let be=d.getDepthInformation(ae[0]);be&&be.isValid&&be.texture&&m.init(be,s.renderState)}if(B&&B.includes("camera-access")&&S){e.state.unbindTexture(),d=n.getBinding();for(let be=0;be<ae.length;be++){let me=ae[be].camera;if(me){let Je=g[me];Je||(Je=new Ps,g[me]=Je);let He=d.getCameraImage(me);Je.sourceTexture=He}}}}for(let ae=0;ae<A.length;ae++){let ue=T[ae],B=A[ae];ue!==null&&B!==void 0&&B.update(ue,ee,l||a)}pe&&pe(D,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),v=null}let ne=new nu;ne.setAnimationLoop(ve),this.setAnimationLoop=function(D){pe=D},this.dispose=function(){}}},o0=new mt,du=new ke;du.set(-1,0,0,0,1,0,0,0,1);function l0(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Dl(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,E,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,w)):g.isMeshMatcapMaterial?(r(m,g),v(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),S(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,y,E):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Xt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Xt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),E=y.envMap,w=y.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(o0.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(du),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=E*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,g){g.matcap&&(m.matcap.value=g.matcap)}function S(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c0(i,e,t,n){let s={},r={};function a(y,E){let w=E.program;n.uniformBlockBinding(y,w,s[y.id])}function o(y,E){let w=s[y.id];w===void 0&&(v(y),w=c(y),s[y.id]=w,y.addEventListener("dispose",m));let A=E.program;n.updateUBOMapping(y,A);let T=e.render.frame;r[y.id]!==T&&(l(y),r[y.id]=T)}function c(y){let E=i.createBuffer(),w=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(y){let E=s[y.id],w=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,p=w.length;T<p;T++){let M=w[T];if(Array.isArray(M))for(let N=0,R=M.length;N<R;N++)h(M[N],T,N,A);else h(M,T,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,w,A){if(u(y,E,w,A)===!0){let T=y.__offset,p=y.value;if(Array.isArray(p)){let M=0;for(let N=0;N<p.length;N++){let R=p[N],I=S(R,!0);d(R,y.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function d(y,E,w){typeof y=="number"||typeof y=="boolean"?E[w]=y:y.isMatrix3?(E[w]=y.elements[0],E[w+1]=y.elements[1],E[w+2]=y.elements[2],E[w+3]=0,E[w+4]=y.elements[3],E[w+5]=y.elements[4],E[w+6]=y.elements[5],E[w+7]=0,E[w+8]=y.elements[6],E[w+9]=y.elements[7],E[w+10]=y.elements[8],E[w+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-w),w):y.toArray(E,w)}function u(y,E,w,A){let T=y.value,p=E+"_"+w;if(Array.isArray(T)){A[p]===void 0&&(A[p]=[]);let M=A[p],N=!1;for(let R=0;R<T.length;R++)f(T[R],M,R)===!0&&(N=!0);return N}return f(T,A,p)}function f(y,E,w){if(E[w]===void 0)return typeof y=="number"||typeof y=="boolean"?E[w]=y:ArrayBuffer.isView(y)?E[w]=y.slice():E[w]=y.clone(),!0;{let A=E[w];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return E[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function v(y){let E=y.uniforms,w=0,A=16;for(let p=0,M=E.length;p<M;p++){let N=Array.isArray(E[p])?E[p]:[E[p]];for(let R=0,I=N.length;R<I;R++){let k=N[R],L=Array.isArray(k.value)?k.value:[k.value],V=Array.isArray(E[p])||Array.isArray(k.value),X=w;for(let z=0,j=L.length;z<j;z++){let W=L[z],se=S(W,V),pe=w%A,ve=pe%se.boundary,ne=pe+ve;w+=ve,ne!==0&&A-ne<se.storage&&(w+=A-ne),z===0&&(X=w),w+=se.storage}let $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((w-X)/Float32Array.BYTES_PER_ELEMENT),k.__offset=X}}let T=w%A;return T>0&&(w+=A-T),y.__size=w,y.__cache={},this}function S(y,E){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(y){let E=y.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var h0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ln=null;function u0(){return Ln===null&&(Ln=new Qr(h0,16,16,oi,mn),Ln.name="DFG_LUT",Ln.minFilter=Gt,Ln.magFilter=Gt,Ln.wrapS=Tn,Ln.wrapT=Tn,Ln.generateMipmaps=!1,Ln.needsUpdate=!0),Ln}var ao=class{constructor(e={}){let{canvas:t=Ah(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=tn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let S=f,m=new Set([ba,Sa,Ma]),g=new Set([tn,pn,ss,Ei,ya,_a]),y=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,T=null,p=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,k=null,L=null,V=null,X=null;this._outputColorSpace=jt;let $=0,z=0,j=null,W=-1,se=null,pe=new gt,ve=new gt,ne=null,D=new et(0),ee=0,ae=t.width,ue=t.height,B=1,Se=null,Le=null,be=new gt(0,0,ae,ue),me=new gt(0,0,ae,ue),Je=!1,He=new Si,ut=new $r,rt=!1,zt=!1,at=new mt,St=new Z,ot=new gt,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function kt(){return j===null?B:1}let O=n;function It(_,U){return t.getContext(_,U)}let lt,$e,ge,xt,F,ie,b,x,P,Y,K,oe,le,G,J,fe,Ae,C,te,ce,de,xe,ye;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Te,!1),O===null){let U="webgl2";if(O=It(U,_),O===null)throw It(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(_){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),De("WebGLRenderer: "+_.message),_}function Oe(){lt=new Sm(O),lt.init(),de=new s0(O,lt),$e=new um(O,lt,e,de),ge=new n0(O,lt),$e.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),L=O.createFramebuffer(),V=O.createFramebuffer(),X=O.createFramebuffer(),xt=new wm(O),F=new Hg,ie=new i0(O,lt,ge,F,$e,de,xt),b=new Mm(R),x=new bd(O),xe=new cm(O,x),P=new bm(O,x,xt,xe),Y=new Am(O,P,x,xe,xt),C=new Em(O,$e,ie),J=new dm(F),K=new Vg(R,b,lt,$e,xe,J),oe=new l0(R,F),le=new Wg,G=new Jg(lt),Ae=new lm(R,b,ge,Y,v,c),fe=new t0(R,Y,$e),ye=new c0(O,xt,$e,ge),te=new hm(O,lt,xt),ce=new Tm(O,lt,xt),xt.programs=K.programs,R.capabilities=$e,R.extensions=lt,R.properties=F,R.renderLists=le,R.shadowMap=fe,R.state=ge,R.info=xt}S!==tn&&(N=new Cm(S,t.width,t.height,o,s,r));let he=new Kl(R,O);this.xr=he,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let _=lt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=lt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(_){_===void 0||_===B||(B=_,this.setSize(ae,ue,!1))},this.getSize=function(_){return _.set(ae,ue)},this.setSize=function(_,U,Q=!0){if(he.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=_,ue=U,t.width=Math.floor(_*B),t.height=Math.floor(U*B),Q===!0&&(t.style.width=_+"px",t.style.height=U+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,_,U)},this.getDrawingBufferSize=function(_){return _.set(ae*B,ue*B).floor()},this.setDrawingBufferSize=function(_,U,Q){ae=_,ue=U,B=Q,t.width=Math.floor(_*Q),t.height=Math.floor(U*Q),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,_,U)},this.setEffects=function(_){if(S===tn){De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let U=0;U<_.length;U++)if(_[U].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(pe)},this.getViewport=function(_){return _.copy(be)},this.setViewport=function(_,U,Q,H){_.isVector4?be.set(_.x,_.y,_.z,_.w):be.set(_,U,Q,H),ge.viewport(pe.copy(be).multiplyScalar(kt()).round())},this.getScissor=function(_){return _.copy(me)},this.setScissor=function(_,U,Q,H){_.isVector4?me.set(_.x,_.y,_.z,_.w):me.set(_,U,Q,H),ge.scissor(ve.copy(me).multiplyScalar(kt()).round())},this.getScissorTest=function(){return Je},this.setScissorTest=function(_){ge.setScissorTest(Je=_)},this.setOpaqueSort=function(_){Se=_},this.setTransparentSort=function(_){Le=_},this.getClearColor=function(_){return _.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(_=!0,U=!0,Q=!0){let H=0;if(_){let q=!1;if(j!==null){let _e=j.texture.format;q=m.has(_e)}if(q){let _e=j.texture.type,Re=g.has(_e),Me=Ae.getClearColor(),Ee=Ae.getClearAlpha(),Ne=Me.r,ze=Me.g,je=Me.b;Re?(y[0]=Ne,y[1]=ze,y[2]=je,y[3]=Ee,O.clearBufferuiv(O.COLOR,0,y)):(E[0]=Ne,E[1]=ze,E[2]=je,E[3]=Ee,O.clearBufferiv(O.COLOR,0,E))}else H|=O.COLOR_BUFFER_BIT}U&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),k=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),N!==null&&N.dispose(),Ae.dispose(),le.dispose(),G.dispose(),ie.dispose(),F.dispose(),b.dispose(),Y.dispose(),P.dispose(),xe.dispose(),ye.dispose(),K.dispose(),he.dispose(),he.removeEventListener("sessionstart",lc),he.removeEventListener("sessionend",cc),di.stop()};function Ge(_){_.preventDefault(),Ll("WebGLRenderer: Context Lost."),I=!0}function Ie(){Ll("WebGLRenderer: Context Restored."),I=!1;let _=xt.autoReset,U=fe.enabled,Q=fe.autoUpdate,H=fe.needsUpdate,q=fe.type;Oe(),xt.autoReset=_,fe.enabled=U,fe.autoUpdate=Q,fe.needsUpdate=H,fe.type=q}function Te(_){De("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function We(_){let U=_.target;U.removeEventListener("dispose",We),bt(U)}function bt(_){on(_),F.remove(_)}function on(_){let U=F.get(_).programs;U!==void 0&&(U.forEach(function(Q){K.releaseProgram(Q)}),(_.isShaderMaterial||_.isNodeMaterial)&&K.releaseShaderCache(_))}this.renderBufferDirect=function(_,U,Q,H,q,_e){U===null&&(U=vt);let Re=q.isMesh&&q.matrixWorld.determinantAffine()<0,Me=Uu(_,U,Q,H,q);ge.setMaterial(H,Re);let Ee=Q.index,Ne=1;if(H.wireframe===!0){if(Ee=P.getWireframeAttribute(Q),Ee===void 0)return;Ne=2}let ze=Q.drawRange,je=Q.attributes.position,Pe=ze.start*Ne,Ze=(ze.start+ze.count)*Ne;_e!==null&&(Pe=Math.max(Pe,_e.start*Ne),Ze=Math.min(Ze,(_e.start+_e.count)*Ne)),Ee!==null?(Pe=Math.max(Pe,0),Ze=Math.min(Ze,Ee.count)):je!=null&&(Pe=Math.max(Pe,0),Ze=Math.min(Ze,je.count));let _t=Ze-Pe;if(_t<0||_t===1/0)return;xe.setup(q,H,Me,Q,Ee);let dt,ct=te;if(Ee!==null&&(dt=x.get(Ee),ct=ce,ct.setIndex(dt)),q.isMesh)H.wireframe===!0?(ge.setLineWidth(H.wireframeLinewidth*kt()),ct.setMode(O.LINES)):ct.setMode(O.TRIANGLES);else if(q.isLine){let Lt=H.linewidth;Lt===void 0&&(Lt=1),ge.setLineWidth(Lt*kt()),q.isLineSegments?ct.setMode(O.LINES):q.isLineLoop?ct.setMode(O.LINE_LOOP):ct.setMode(O.LINE_STRIP)}else q.isPoints?ct.setMode(O.POINTS):q.isSprite&&ct.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))ct.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Lt=q._multiDrawStarts,Ce=q._multiDrawCounts,Vt=q._multiDrawCount,nt=Ee?x.get(Ee).bytesPerElement:1,fi=F.get(H).currentProgram.getUniforms();for(let Nt=0;Nt<Vt;Nt++)fi.setValue(O,"_gl_DrawID",Nt),ct.render(Lt[Nt]/nt,Ce[Nt])}else if(q.isInstancedMesh)ct.renderInstances(Pe,_t,q.count);else if(Q.isInstancedBufferGeometry){let Lt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ce=Math.min(Q.instanceCount,Lt);ct.renderInstances(Pe,_t,Ce)}else ct.render(Pe,_t)};function oc(_,U,Q,H){k!==null&&_.isNodeMaterial&&k.setObject(H,_),rt===!0&&J.setState(_,Q,!1),_.transparent===!0&&_.side===Cn&&_.forceSinglePass===!1?(_.side=Xt,_.needsUpdate=!0,fs(_,U,H),_.side=ri,_.needsUpdate=!0,fs(_,U,H),_.side=Cn):fs(_,U,H)}this.compile=function(_,U,Q=null){Q===null&&(Q=_),k!==null&&k.renderStart(_,U,Q),T=G.get(Q),T.init(U),M.push(T),Q.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),_!==Q&&_.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),zt=this.localClippingEnabled,rt=J.init(this.clippingPlanes,zt),rt===!0&&J.setGlobalState(this.clippingPlanes,U),k!==null&&fe.render(T.state.shadowsArray,Q,U);let H=new Set;return _.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let _e=q.material;if(_e)if(Array.isArray(_e))for(let Re=0;Re<_e.length;Re++){let Me=_e[Re];oc(Me,Q,U,q),H.add(Me)}else oc(_e,Q,U,q),H.add(_e)}),T=M.pop(),k!==null&&k.renderEnd(),H},this.compileAsync=function(_,U,Q=null){let H=this.compile(_,U,Q);return new Promise(q=>{function _e(){if(H.forEach(function(Re){let Ee=F.get(Re).currentProgram;(Ee===void 0||Ee.isReady())&&H.delete(Re)}),H.size===0){q(_);return}setTimeout(_e,10)}lt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let So=null;function Lu(_){So&&So(_)}function lc(){di.stop()}function cc(){di.start()}let di=new nu;di.setAnimationLoop(Lu),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(_){So=_,he.setAnimationLoop(_),_===null?di.stop():di.start()},he.addEventListener("sessionstart",lc),he.addEventListener("sessionend",cc),this.render=function(_,U){if(U!==void 0&&U.isCamera!==!0){De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;k!==null&&k.renderStart(_,U);let Q=he.enabled===!0&&he.isPresenting===!0,H=N!==null&&(j===null||Q)&&N.begin(R,j);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(U),U=he.getCamera()),_.isScene===!0&&_.onBeforeRender(R,_,U,j),T=G.get(_,M.length),T.init(U),T.state.textureUnits=ie.getTextureUnits(),M.push(T),at.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ut.setFromArrayCamera(U):He.setFromProjectionMatrix(at,sn,U.reversedDepth),zt=this.localClippingEnabled,rt=J.init(this.clippingPlanes,zt),A=le.get(_,p.length),A.init(),p.push(A),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Re=R.xr.getDepthSensingMesh();Re!==null&&bo(Re,U,-1/0,R.sortObjects)}bo(_,U,0,R.sortObjects),A.finish(),k!==null&&k.updateLights(T.state.lightsArray),R.sortObjects===!0&&A.sort(Se,Le),Bt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Bt&&Ae.addToRenderList(A,_),this.info.autoReset===!0&&this.info.reset(),rt===!0&&J.beginShadows();let q=T.state.shadowsArray;if(fe.render(q,_,U),rt===!0&&J.endShadows(),(H&&N.hasRenderPass())===!1){let Re=A.opaque,Me=A.transmissive;if(T.setupLights(),U.isArrayCamera){let Ee=U.cameras;if(Me.length>0)for(let Ne=0,ze=Ee.length;Ne<ze;Ne++){let je=Ee[Ne];uc(Re,Me,_,je)}Bt&&Ae.render(_);for(let Ne=0,ze=Ee.length;Ne<ze;Ne++){let je=Ee[Ne];hc(A,_,je,je.viewport)}}else Me.length>0&&uc(Re,Me,_,U),Bt&&Ae.render(_),hc(A,_,U)}j!==null&&z===0&&(ie.updateMultisampleRenderTarget(j),ie.updateRenderTargetMipmap(j)),H&&N.end(R),_.isScene===!0&&_.onAfterRender(R,_,U),xe.resetDefaultState(),W=-1,se=null,M.pop(),M.length>0?(T=M[M.length-1],ie.setTextureUnits(T.state.textureUnits),rt===!0&&J.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,k!==null&&k.renderEnd()};function bo(_,U,Q,H){if(_.visible===!1)return;if(_.layers.test(U.layers)){if(_.isGroup)Q=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(U);else if(_.isLight)T.pushLight(_),_.castShadow&&T.pushShadow(_);else if(_.isSprite){let Re=U.isArrayCamera?ut:He;if(!_.frustumCulled||_.intersectsFrustum(Re)){H&&ot.setFromMatrixPosition(_.matrixWorld).applyMatrix4(at);let Me=Y.update(_),Ee=_.material;Ee.visible&&A.push(_,Me,Ee,Q,ot.z,null,U)}}else if(_.isMesh||_.isLine||_.isPoints){let Re=U.isArrayCamera?ut:He;if(!_.frustumCulled||_.intersectsFrustum(Re)){let Me=Y.update(_),Ee=_.material;if(H&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ot.copy(_.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ot.copy(Me.boundingSphere.center)),ot.applyMatrix4(_.matrixWorld).applyMatrix4(at)),Array.isArray(Ee)){let Ne=Me.groups;for(let ze=0,je=Ne.length;ze<je;ze++){let Pe=Ne[ze],Ze=Ee[Pe.materialIndex];Ze&&Ze.visible&&A.push(_,Me,Ze,Q,ot.z,Pe,U)}}else Ee.visible&&A.push(_,Me,Ee,Q,ot.z,null,U)}}}let _e=_.children;for(let Re=0,Me=_e.length;Re<Me;Re++)bo(_e[Re],U,Q,H)}function hc(_,U,Q,H){let{opaque:q,transmissive:_e,transparent:Re}=_;T.setupLightsView(Q),rt===!0&&J.setGlobalState(R.clippingPlanes,Q),H&&ge.viewport(pe.copy(H)),q.length>0&&ar(q,U,Q),_e.length>0&&ar(_e,U,Q),Re.length>0&&ar(Re,U,Q),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function uc(_,U,Q,H){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let Pe=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new $t(1,1,{generateMipmaps:!0,type:Pe?mn:tn,minFilter:wi,samples:Math.max(4,$e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let _e=T.state.transmissionRenderTarget[H.id],Re=H.viewport||pe;_e.setSize(Re.z*R.transmissionResolutionScale,Re.w*R.transmissionResolutionScale);let Me=R.getRenderTarget(),Ee=R.getActiveCubeFace(),Ne=R.getActiveMipmapLevel();R.setRenderTarget(_e),R.getClearColor(D),ee=R.getClearAlpha(),ee<1&&R.setClearColor(16777215,.5),R.clear(),Bt&&Ae.render(Q);let ze=R.toneMapping;R.toneMapping=Pn;let je=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),rt===!0&&J.setGlobalState(R.clippingPlanes,H),ar(_,Q,H),ie.updateMultisampleRenderTarget(_e),ie.updateRenderTargetMipmap(_e),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Ze=0,_t=U.length;Ze<_t;Ze++){let dt=U[Ze],{object:ct,geometry:Lt,material:Ce,group:Vt}=dt;if(Ce.side===Cn&&ct.layers.test(H.layers)){let nt=Ce.side;Ce.side=Xt,Ce.needsUpdate=!0,dc(ct,Q,H,Lt,Ce,Vt),Ce.side=nt,Ce.needsUpdate=!0,Pe=!0}}Pe===!0&&(ie.updateMultisampleRenderTarget(_e),ie.updateRenderTargetMipmap(_e))}R.setRenderTarget(Me,Ee,Ne),R.setClearColor(D,ee),je!==void 0&&(H.viewport=je),R.toneMapping=ze}function ar(_,U,Q){let H=U.isScene===!0?U.overrideMaterial:null;for(let q=0,_e=_.length;q<_e;q++){let Re=_[q],{object:Me,geometry:Ee,group:Ne}=Re,ze=Re.material;ze.allowOverride===!0&&H!==null&&(ze=H),Me.layers.test(Q.layers)&&dc(Me,U,Q,Ee,ze,Ne)}}function dc(_,U,Q,H,q,_e){k!==null&&q.isNodeMaterial&&k.setObject(_,q),_.onBeforeRender(R,U,Q,H,q,_e),_.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),q.onBeforeRender(R,U,Q,H,_,_e),q.transparent===!0&&q.side===Cn&&q.forceSinglePass===!1?(q.side=Xt,q.needsUpdate=!0,R.renderBufferDirect(Q,U,H,q,_,_e),q.side=ri,q.needsUpdate=!0,R.renderBufferDirect(Q,U,H,q,_,_e),q.side=Cn):R.renderBufferDirect(Q,U,H,q,_,_e),_.onAfterRender(R,U,Q,H,q,_e)}function fc(_){let U=0;for(let Q of _)Q.texture!==null&&U++;return U}function fs(_,U,Q){U.isScene!==!0&&(U=vt);let H=F.get(_),q=T.state.lights,_e=T.state.shadowsArray,Re=q.state.version,Me=K.getParameters(_,q.state,_e,U,Q,T.state.lightProbeGridArray),Ee=K.getProgramCacheKey(Me),Ne=H.programs;H.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let ze=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;H.envMap=b.get(_.envMap||H.environment,ze),H.envMapRotation=H.environment!==null&&_.envMap===null?U.environmentRotation:_.envMapRotation,Ne===void 0&&(_.addEventListener("dispose",We),Ne=new Map,H.programs=Ne,H.programVariants=new Map);let je=Ne.get(Ee);if(je!==void 0){if(H.currentProgram===je&&H.lightsStateVersion===Re)return mc(_,Me),je}else Me.uniforms=K.getUniforms(_),k!==null&&_.isNodeMaterial&&k.build(_,Q,Me),_.onBeforeCompile(Me,R),je=K.acquireProgram(Me,Ee),Ne.set(Ee,je),H.uniforms=Me.uniforms;let Pe=H.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Pe.clippingPlanes=J.uniform),mc(_,Me),H.needsLights=Ou(_),H.lightsStateVersion=Re,H.needsLights&&(Pe.ambientLightColor.value=q.state.ambient,Pe.sunLights.value=q.state.sun,Pe.sunLightShadows.value=q.state.sunShadow,Pe.directionalLights.value=q.state.directional,Pe.directionalLightShadows.value=q.state.directionalShadow,Pe.spotLights.value=q.state.spot,Pe.spotLightShadows.value=q.state.spotShadow,Pe.rectAreaLights.value=q.state.rectArea,Pe.ltc_1.value=q.state.rectAreaLTC1,Pe.ltc_2.value=q.state.rectAreaLTC2,Pe.pointLights.value=q.state.point,Pe.pointLightShadows.value=q.state.pointShadow,Pe.hemisphereLights.value=q.state.hemi,Pe.sunShadowMatrix.value=q.state.sunShadowMatrix,Pe.sunShadowCascade.value=q.state.sunShadowCascade,Pe.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Pe.spotLightMatrix.value=q.state.spotLightMatrix,Pe.spotLightMap.value=q.state.spotLightMap,Pe.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=fc(T.state.lightProbeGridArray),H.currentProgram=je,H.uniformsList=null,je}function Nu(_,U,Q,H,q){let _e=F.get(_),Re=_e.currentProgram.id+","+H+","+q,Me=_e.programVariants.get(Re);return Me===void 0?(Me=fs(_,U,Q),_e.programVariants.set(Re,Me)):(_e.currentProgram=Me,_e.uniformsList=null,_e.outputColorSpace=H,_e.toneMapping=q),Me}function pc(_){if(_.uniformsList===null){let U=_.currentProgram.getUniforms();_.uniformsList=rs.seqWithValue(U.seq,_.uniforms)}return _.uniformsList}function mc(_,U){let Q=F.get(_);Q.outputColorSpace=U.outputColorSpace,Q.batching=U.batching,Q.batchingColor=U.batchingColor,Q.instancing=U.instancing,Q.instancingColor=U.instancingColor,Q.instancingMorph=U.instancingMorph,Q.skinning=U.skinning,Q.morphTargets=U.morphTargets,Q.morphNormals=U.morphNormals,Q.morphColors=U.morphColors,Q.morphTargetsCount=U.morphTargetsCount,Q.numClippingPlanes=U.numClippingPlanes,Q.numIntersection=U.numClipIntersection,Q.vertexAlphas=U.vertexAlphas,Q.vertexTangents=U.vertexTangents,Q.toneMapping=U.toneMapping}function Uu(_,U,Q,H,q){U.isScene!==!0&&(U=vt),ie.resetTextureUnits();let _e=U.fog,Re=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,Me=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Qe.workingColorSpace,Ee=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ne=b.get(H.envMap||Re,Ee),ze=H.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,je=!!Q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pe=!!Q.morphAttributes.position,Ze=!!Q.morphAttributes.normal,_t=!!Q.morphAttributes.color,dt=Pn;H.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=R.toneMapping);let ct=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Lt=ct!==void 0?ct.length:0,Ce=F.get(H),Vt=T.state.lights;if(rt===!0&&(zt===!0||_!==se)){let ft=_===se&&H.id===W;J.setState(H,_,ft)}let nt=!1,fi=!1;H.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Vt.state.version||q.isBatchedMesh&&Ce.batching===!1||!q.isBatchedMesh&&Ce.batching===!0||q.isBatchedMesh&&Ce.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ce.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ce.instancing===!1||!q.isInstancedMesh&&Ce.instancing===!0||q.isSkinnedMesh&&Ce.skinning===!1||!q.isSkinnedMesh&&Ce.skinning===!0||q.isInstancedMesh&&Ce.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ce.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ce.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ce.instancingMorph===!1&&q.morphTexture!==null||Ce.envMap!==Ne||H.fog===!0&&Ce.fog!==_e||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==J.numPlanes||Ce.numIntersection!==J.numIntersection)||Ce.vertexAlphas!==ze||Ce.vertexTangents!==je||Ce.morphTargets!==Pe||Ce.morphNormals!==Ze||Ce.morphColors!==_t||Ce.morphTargetsCount!==Lt||Ce.numLightProbeGrids!==fc(T.state.lightProbeGridArray)?nt=!0:(Ce.outputColorSpace!==Me||Ce.toneMapping!==dt)&&(fi=!0):(nt=!0,Ce.__version=H.version);let Nt=Ce.currentProgram;(nt===!0||fi===!0)&&(Nt=fi===!0?Nu(H,U,q,Me,dt):fs(H,U,q),k&&H.isNodeMaterial&&k.onUpdateProgram(H,Nt,Ce));let or=!1,qn=!1,pi=!1,tt=Nt.getUniforms(),Pt=Ce.uniforms;if(ge.useProgram(Nt.program)&&(or=!0,qn=!0,pi=!0),H.id!==W&&(W=H.id,qn=!0),or||se!==_){ge.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),tt.setValue(O,"projectionMatrix",_.projectionMatrix),tt.setValue(O,"viewMatrix",_.matrixWorldInverse);let Et=tt.map.cameraPosition;Et!==void 0&&Et.setValue(O,St.setFromMatrixPosition(_.matrixWorld)),$e.logarithmicDepthBuffer&&tt.setValue(O,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&tt.setValue(O,"isOrthographic",_.isOrthographicCamera===!0),se!==_&&(se=_,qn=!0,pi=!0)}if(Ce.needsLights&&(Vt.state.sunShadowMap.length>0&&tt.setValue(O,"sunShadowMap",Vt.state.sunShadowMap,ie),Vt.state.directionalShadowMap.length>0&&tt.setValue(O,"directionalShadowMap",Vt.state.directionalShadowMap,ie),Vt.state.spotShadowMap.length>0&&tt.setValue(O,"spotShadowMap",Vt.state.spotShadowMap,ie),Vt.state.pointShadowMap.length>0&&tt.setValue(O,"pointShadowMap",Vt.state.pointShadowMap,ie)),q.isSkinnedMesh){tt.setOptional(O,q,"bindMatrix"),tt.setOptional(O,q,"bindMatrixInverse");let ft=q.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),tt.setValue(O,"boneTexture",ft.boneTexture,ie))}q.isBatchedMesh&&(tt.setOptional(O,q,"batchingTexture"),tt.setValue(O,"batchingTexture",q._matricesTexture,ie),tt.setOptional(O,q,"batchingIdTexture"),tt.setValue(O,"batchingIdTexture",q._indirectTexture,ie),tt.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&tt.setValue(O,"batchingColorTexture",q._colorsTexture,ie));let ln=Q.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&C.update(q,Q,Nt),(qn||Ce.receiveShadow!==q.receiveShadow)&&(Ce.receiveShadow=q.receiveShadow,tt.setValue(O,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(Pt.envMapIntensity.value=U.environmentIntensity),Pt.dfgLUT!==void 0&&(Pt.dfgLUT.value=u0()),qn){if(tt.setValue(O,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&Du(Pt,pi),_e&&H.fog===!0&&oe.refreshFogUniforms(Pt,_e),oe.refreshMaterialUniforms(Pt,H,B,ue,T.state.transmissionRenderTarget[_.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let ft=w,Et=0;for(let Mn of T.state.lightProbeGridArray)Mn.texture!==null&&(ft.textures[Et]=Mn.texture,ft.min[Et]=Mn.boundingBox.min,ft.max[Et]=Mn.boundingBox.max,ft.resolution[Et]=Mn.resolution,ft.intensity[Et]=Mn.intensity,Et++);for(let Mn in ft)ft[Mn].length=Et;Pt.probesSH.value=ft.textures,Pt.probesMin.value=ft.min,Pt.probesMax.value=ft.max,Pt.probesResolution.value=ft.resolution,Pt.probesIntensity.value=ft.intensity}rs.upload(O,pc(Ce),Pt,ie)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(rs.upload(O,pc(Ce),Pt,ie),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&tt.setValue(O,"center",q.center),tt.setValue(O,"modelViewMatrix",q.modelViewMatrix),tt.setValue(O,"normalMatrix",q.normalMatrix),tt.setValue(O,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let ft=H.uniformsGroups;for(let Et=0,Mn=ft.length;Et<Mn;Et++){let vc=ft[Et];ye.update(vc,Nt),ye.bind(vc,Nt)}}return Nt}function Du(_,U){_.ambientLightColor.needsUpdate=U,_.sunLights.needsUpdate=U,_.sunLightShadows.needsUpdate=U,_.directionalLights.needsUpdate=U,_.directionalLightShadows.needsUpdate=U,_.pointLights.needsUpdate=U,_.pointLightShadows.needsUpdate=U,_.spotLights.needsUpdate=U,_.spotLightShadows.needsUpdate=U,_.rectAreaLights.needsUpdate=U,_.hemisphereLights.needsUpdate=U}function Ou(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(_,U,Q){let H=F.get(_);H.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),F.get(_.texture).__webglTexture=U,F.get(_.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,U){let Q=F.get(_);Q.__webglFramebuffer=U,Q.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(_,U=0,Q=0){j=_,$=U,z=Q;let H=null,q=!1,_e=!1;if(_){let Me=F.get(_);if(Me.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(O.FRAMEBUFFER,Me.__webglFramebuffer),pe.copy(_.viewport),ve.copy(_.scissor),ne=_.scissorTest,ge.viewport(pe),ge.scissor(ve),ge.setScissorTest(ne),W=-1;return}else if(Me.__webglFramebuffer===void 0)ie.setupRenderTarget(_);else if(Me.__hasExternalTextures)ie.rebindTextures(_,F.get(_.texture).__webglTexture,F.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let ze=_.depthTexture;if(Me.__boundDepthTexture!==ze){if(ze!==null&&F.has(ze)&&(_.width!==ze.image.width||_.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(_)}}let Ee=_.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(_e=!0);let Ne=F.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ne[U])?H=Ne[U][Q]:H=Ne[U],q=!0):_.samples>0&&ie.useMultisampledRTT(_)===!1?H=F.get(_).__webglMultisampledFramebuffer:Array.isArray(Ne)?H=Ne[Q]:H=Ne,pe.copy(_.viewport),ve.copy(_.scissor),ne=_.scissorTest}else pe.copy(be).multiplyScalar(B).round(),ve.copy(me).multiplyScalar(B).round(),ne=Je;if(Q!==0&&(H=L),ge.bindFramebuffer(O.FRAMEBUFFER,H)&&ge.drawBuffers(_,H),ge.viewport(pe),ge.scissor(ve),ge.setScissorTest(ne),q){let Me=F.get(_.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,Q)}else if(_e){let Me=U;for(let Ee=0;Ee<_.textures.length;Ee++){let Ne=F.get(_.textures[Ee]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ee,Ne.__webglTexture,Q,Me)}}else if(_!==null&&Q!==0){let Me=F.get(_.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Me.__webglTexture,Q)}W=-1};function gc(_){let U=F.get(_);return(U.__readFormat!==_.format||U.__readType!==_.type)&&(U.__readFormat=_.format,U.__readType=_.type,U.__formatReadable=$e.textureFormatReadable(_.format),U.__typeReadable=$e.textureTypeReadable(_.type)),U}this.readRenderTargetPixels=function(_,U,Q,H,q,_e,Re,Me=0){if(!(_&&_.isWebGLRenderTarget)){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=F.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee){let Ne=ge.getBoundFramebuffer(O.READ_FRAMEBUFFER);ge.bindFramebuffer(O.READ_FRAMEBUFFER,Ee);try{let ze=_.textures[Me],je=ze.format,Pe=ze.type;_.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Me);let Ze=gc(ze);if(Ze.__formatReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=_.width-H&&Q>=0&&Q<=_.height-q&&O.readPixels(U,Q,H,q,de.convert(je),de.convert(Pe),_e)}finally{ge.bindFramebuffer(O.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(_,U,Q,H,q,_e,Re,Me=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=F.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Re!==void 0&&(Ee=Ee[Re]),Array.isArray(Ee)&&(Ee=Ee[0]),Ee)if(U>=0&&U<=_.width-H&&Q>=0&&Q<=_.height-q){let Ne=ge.getBoundFramebuffer(O.READ_FRAMEBUFFER);ge.bindFramebuffer(O.READ_FRAMEBUFFER,Ee);let ze=_.textures[Me],je=ze.format,Pe=ze.type;_.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Me);let Ze=gc(ze);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,_t),O.bufferData(O.PIXEL_PACK_BUFFER,_e.byteLength,O.STREAM_READ),O.readPixels(U,Q,H,q,de.convert(je),de.convert(Pe),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(O.READ_FRAMEBUFFER,Ne);let dt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ch(O,dt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,_t),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_e),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(_t),O.deleteSync(dt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,U=null,Q=0){let H=Math.pow(2,-Q),q=Math.floor(_.image.width*H),_e=Math.floor(_.image.height*H),Re=U!==null?U.x:0,Me=U!==null?U.y:0;ie.setTexture2D(_,0),ge.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Re,Me,q,_e),ge.unbindTexture()},this.copyTextureToTexture=function(_,U,Q=null,H=null,q=0,_e=0){let Re,Me,Ee,Ne,ze,je,Pe,Ze,_t,dt=_.isCompressedTexture?_.mipmaps[_e]:_.image;if(Q!==null)Re=Q.max.x-Q.min.x,Me=Q.max.y-Q.min.y,Ee=Q.isBox3?Q.max.z-Q.min.z:1,Ne=Q.min.x,ze=Q.min.y,je=Q.isBox3?Q.min.z:0;else{let tt=Math.pow(2,-q);Re=Math.floor(_.width*tt),Me=Math.floor(_.height*tt),_.isDataArrayTexture?Ee=dt.depth:_.isData3DTexture?Ee=Math.floor(dt.depth*tt):Ee=1,Ne=0,ze=0,je=0}H!==null?(Pe=H.x,Ze=H.y,_t=H.z):(Pe=0,Ze=0,_t=0);let ct=de.convert(U.format),Lt=de.convert(U.type),Ce;U.isData3DTexture?(ie.setTexture3D(U,0),Ce=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ie.setTexture2DArray(U,0),Ce=O.TEXTURE_2D_ARRAY):(ie.setTexture2D(U,0),Ce=O.TEXTURE_2D),ge.activeTexture(O.TEXTURE0),ge.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ge.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ge.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let Vt=ge.getParameter(O.UNPACK_ROW_LENGTH),nt=ge.getParameter(O.UNPACK_IMAGE_HEIGHT),fi=ge.getParameter(O.UNPACK_SKIP_PIXELS),Nt=ge.getParameter(O.UNPACK_SKIP_ROWS),or=ge.getParameter(O.UNPACK_SKIP_IMAGES);ge.pixelStorei(O.UNPACK_ROW_LENGTH,dt.width),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,dt.height),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,Ne),ge.pixelStorei(O.UNPACK_SKIP_ROWS,ze),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,je);let qn=_.isDataArrayTexture||_.isData3DTexture,pi=U.isDataArrayTexture||U.isData3DTexture;if(_.isDepthTexture){let tt=F.get(_),Pt=F.get(U),ln=F.get(tt.__renderTarget),ft=F.get(Pt.__renderTarget);ge.bindFramebuffer(O.READ_FRAMEBUFFER,ln.__webglFramebuffer),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Et=0;Et<Ee;Et++)qn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,F.get(_).__webglTexture,q,je+Et),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,F.get(U).__webglTexture,_e,_t+Et)),O.blitFramebuffer(Ne,ze,Ne+Re,ze+Me,Pe,Ze,Pe+Re,Ze+Me,O.DEPTH_BUFFER_BIT,O.NEAREST);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||_.isRenderTargetTexture||F.has(_)){let tt=F.get(_),Pt=F.get(U);ge.bindFramebuffer(O.READ_FRAMEBUFFER,V),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,X);for(let ln=0;ln<Ee;ln++)qn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,tt.__webglTexture,q,je+ln):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,tt.__webglTexture,q),pi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.__webglTexture,_e,_t+ln):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Pt.__webglTexture,_e),q!==0?O.blitFramebuffer(Ne,ze,Ne+Re,ze+Me,Pe,Ze,Pe+Re,Ze+Me,O.COLOR_BUFFER_BIT,O.NEAREST):pi?O.copyTexSubImage3D(Ce,_e,Pe,Ze,_t+ln,Ne,ze,Re,Me):O.copyTexSubImage2D(Ce,_e,Pe,Ze,Ne,ze,Re,Me);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else pi?_.isDataTexture||_.isData3DTexture?O.texSubImage3D(Ce,_e,Pe,Ze,_t,Re,Me,Ee,ct,Lt,dt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Ce,_e,Pe,Ze,_t,dt.width,dt.height,Ee,ct,dt.data):O.texSubImage3D(Ce,_e,Pe,Ze,_t,Re,Me,Ee,ct,Lt,dt):_.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_e,Pe,Ze,Re,Me,ct,Lt,dt.data):_.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_e,Pe,Ze,dt.width,dt.height,ct,dt.data):O.texSubImage2D(O.TEXTURE_2D,_e,Pe,Ze,Re,Me,ct,Lt,dt);ge.pixelStorei(O.UNPACK_ROW_LENGTH,Vt),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,nt),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,fi),ge.pixelStorei(O.UNPACK_SKIP_ROWS,Nt),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,or),_e===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Ce),ge.unbindTexture()},this.initRenderTarget=function(_){F.get(_).__webglFramebuffer===void 0&&ie.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?ie.setTextureCube(_,0):_.isData3DTexture?ie.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?ie.setTexture2DArray(_,0):ie.setTexture2D(_,0),ge.unbindTexture()},this.resetState=function(){$=0,z=0,j=null,ge.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var ls=2e4,co=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Un=(i,e,t)=>i+(e-i)*t,Jl=(i,e,t)=>{let n=co((t-i)/(e-i));return n*n*(3-2*n)},jl=7,Ue=()=>(jl=jl*16807%2147483647,(jl-1)/2147483646),Ve=(i,e,t)=>new Z(i,e,t),f0=[2.55,1.95,1.4,.85,.3],Ql=f0.map((i,e)=>Ve(Math.cos(i)*[7.6,6.2,5.4,6.4,7.8][e],0,Math.sin(i)*[4.6,5.4,5.8,5.2,4.4][e]));function js(i,e,t,n,s,r,a=7,o=14,c=0,l=null){let h=new Ls(e),d=h.computeFrenetFrames(o,!1),u=i.pos.length/3;for(let f=0;f<=o;f++){let v=f/o,S=h.getPointAt(v),m=l?l(v):Un(t,n,Math.pow(v,.8));c&&(m+=c*Math.pow(Math.max(0,c>0?1-v*4:0),2));for(let g=0;g<a;g++){let y=g/a*Math.PI*2,E=1+.16*Math.sin(y*3+v*9+t*40),w=Ve(0,0,0).addScaledVector(d.normals[f],Math.cos(y)).addScaledVector(d.binormals[f],Math.sin(y));if(i.pos.push(S.x+w.x*m*E,S.y+w.y*m*E,S.z+w.z*m*E),i.nor.push(w.x,w.y,w.z),i.cen.push(S.x,S.y,S.z),i.g.push(Un(s,r,v)),f<o){let A=u+f*a+g,T=u+f*a+(g+1)%a;i.idx.push(A,T,A+a,T,T+a,A+a)}}}}var fu=()=>({pos:[],nor:[],cen:[],g:[],idx:[]});function pu(i){let e=new Wt;return e.setAttribute("position",new Mt(i.pos,3)),e.setAttribute("normal",new Mt(i.nor,3)),e.setAttribute("aCen",new Mt(i.cen,3)),e.setAttribute("aG",new Mt(i.g,1)),e.setIndex(i.idx),e}function mu(i,e){let t=i.idx.length/3,n=new Float32Array(t),s=0,r=(u,f,v)=>u[i.idx[f]*3+v];for(let u=0;u<t;u++){let f=u*3,v=r(i.pos,f+1,0)-r(i.pos,f,0),S=r(i.pos,f+1,1)-r(i.pos,f,1),m=r(i.pos,f+1,2)-r(i.pos,f,2),g=r(i.pos,f+2,0)-r(i.pos,f,0),y=r(i.pos,f+2,1)-r(i.pos,f,1),E=r(i.pos,f+2,2)-r(i.pos,f,2);s+=Math.pow(Math.hypot(S*E-m*y,m*g-v*E,v*y-S*g),.8),n[u]=s}let a=new Float32Array(e*3),o=new Float32Array(e*3),c=new Float32Array(e*3),l=new Float32Array(e),h=new Float32Array(e*2);for(let u=0;u<e;u++){let f=Ue()*s,v=0,S=t-1;for(;v<S;){let w=v+S>>1;n[w]<f?v=w+1:S=w}let m=Ue(),g=Ue();m+g>1&&(m=1-m,g=1-g);let y=1-m-g,E=v*3;for(let w=0;w<3;w++)a[u*3+w]=r(i.pos,E,w)*y+r(i.pos,E+1,w)*m+r(i.pos,E+2,w)*g,o[u*3+w]=r(i.nor,E,w)*y+r(i.nor,E+1,w)*m+r(i.nor,E+2,w)*g,c[u*3+w]=r(i.cen,E,w)*y+r(i.cen,E+1,w)*m+r(i.cen,E+2,w)*g;l[u]=i.g[i.idx[E]]*y+i.g[i.idx[E+1]]*m+i.g[i.idx[E+2]]*g,h[u*2]=Ue(),h[u*2+1]=Ue()}let d=new Wt;return d.setAttribute("position",new At(a,3)),d.setAttribute("normal",new At(o,3)),d.setAttribute("aCen",new At(c,3)),d.setAttribute("aG",new At(l,1)),d.setAttribute("aQ",new At(h,2)),d}function gu(i,{map:e,reduced:t}){let n=Math.min(innerWidth,innerHeight)<600,s=new ao({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});s.setPixelRatio(Math.min(devicePixelRatio,1.75));let r=new Ts,a=new Ht(38,1,.1,200),o={uT:{value:0},uGrow:{value:0},uMap:{value:0},uSel:{value:[0,0,0,0,0]},uDistMix:{value:0},uPtr:{value:Ve(0,-99,0)},uPush:{value:0},uBeat:{value:0},uNight:{value:0},uDay:{value:0},uGust:{value:0},uSize:{value:1},uPx:{value:1}},c=(F={})=>new Ot({uniforms:{...o,uGlow:{value:0},uHang:{value:0},...F},vertexShader:`attribute vec3 aCen; attribute float aG; uniform float uHang,uGrow,uT,uMap,uGlow; varying vec3 vN; varying float vY; varying float vG;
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
      c=mix(c,mix(vec3(.86,.52,.09),vec3(1.,.86,.50),l*vR+.25*vR),uGlow); gl_FragColor=vec4(c,1.); }`}),h=fu(),d=[];for(let F=0;F<46;F++){let ie=(F+.5)/46,b=F*2.39996+Ue()*.5,x=Math.pow(ie,.9),P=Math.sqrt(1-Math.pow(1-x,2));d.push({c:Ve(Math.cos(b)*P*(8.3+Ue()*1.3),7.7+(1-x)*5.6+(Ue()-.5)*1.1,Math.sin(b)*P*6.7),r:1.65+Ue()*.85})}for(let F=0;F<12;F++){let ie=F*2.39996,b=1.5+Ue()*3.6;d.push({c:Ve(Math.cos(ie)*b,8.9+Ue()*1.8,Math.sin(ie)*b*.8),r:1.8})}let u=[];d.forEach(F=>{for(let ie=0;ie<13;ie++)u.push(Ve(F.c.x+(Ue()-.5)*F.r*1.3,F.c.y-.15+(Ue()-.5)*F.r*.6,F.c.z+(Ue()-.5)*F.r*1.3))});let f=[];for(let F=0;F<=11;F++)f.push({p:Ve(Math.sin(F*.33)*.28,F*.42,Math.sin(F*.2)*.15),up:F-1,kids:[]});for(let F=0;F<7;F++){let ie=F/7*6.283+.3+Ue()*.4,b=.34+Ue()*.3,x=8+F%3,P=f[x].p.clone();for(let Y=0;Y<9;Y++)P=P.clone().add(Ve(Math.cos(ie+Math.sin(Y*.8+F)*.22)*.42,b*(1-Y*.05)*.8,Math.sin(ie+Math.sin(Y*.8+F)*.22)*.36)),f.push({p:P,up:x,kids:[]}),x=f.length-1}let v=u.map(()=>[1e9,0]),S=F=>u.forEach((ie,b)=>{let x=ie.distanceToSquared(f[F].p);x<v[b][0]&&(v[b]=[x,F])});for(let F=8;F<f.length;F++)S(F);for(let F=0;F<90&&u.length;F++){let ie=new Map;u.forEach((x,P)=>{let Y=v[P][1];ie.has(Y)||ie.set(Y,Ve(0,0,0)),ie.get(Y).add(x.clone().sub(f[Y].p).normalize())});let b=f.length;ie.forEach((x,P)=>{x.normalize();let Y=f[P],K=Y.up>=0?Y.p.clone().sub(f[Y.up].p).normalize():Ve(0,1,0);x.addScaledVector(K,.55).add(Ve((Ue()-.5)*.45,(Ue()-.5)*.3+.05,(Ue()-.5)*.45)).normalize(),f.push({p:Y.p.clone().addScaledVector(x,.42),up:P,kids:[]})});for(let x=b;x<f.length;x++)S(x);for(let x=u.length-1;x>=0;x--)v[x][0]<.5&&(u.splice(x,1),v.splice(x,1))}f.forEach((F,ie)=>{F.len=F.up<0?0:f[F.up].len+F.p.distanceTo(f[F.up].p),F.up>=0&&f[F.up].kids.push(ie)});for(let F=f.length-1;F>=0;F--){let ie=f[F];ie.r=ie.kids.length?Math.pow(ie.kids.reduce((b,x)=>b+Math.pow(f[x].r,2.05),0),1/2.05)+.0035:.026}let m=Math.max(...f.map(F=>F.len)),g=[[0,-1]];for(;g.length;){let[F,ie]=g.pop(),b=ie>=0?[ie]:[],x=F;for(;x!==void 0;){b.push(x);let G=f[x].kids.slice().sort((J,fe)=>f[fe].r-f[J].r);G.slice(1).forEach(J=>g.push([J,x])),x=G[0]}if(b.length<2)continue;let P=b.map(G=>f[G]),Y=P.filter((G,J)=>J%2===0||J===P.length-1),K=Y.map(G=>G.p),oe=G=>{let J=G*(P.length-1),fe=Math.floor(J),Ae=Math.min(P.length-1,fe+1);return Math.min(ie>=0?P[1].r*1.12:9,Un(P[fe].r,P[Ae].r,J-fe))},le=P[Math.min(1,P.length-1)].r;js(h,K,0,0,P[0].len/m*.62,P[P.length-1].len/m*.62+.04,le>.2?9:le>.07?6:4,Math.max(2,Math.round(P.length*(le>.1?1:.6))),0,oe)}for(let F=0;F<11;F++){let ie=F/11*6.283+Ue()*.3,b=2.7+Ue()*2.6,x=.24+Ue()*.13,P=ie+(Ue()-.5)*.7,Y=.55+Ue()*.3,K=(oe,le,G)=>Ve(Math.cos(oe)*le,G,Math.sin(oe)*le*.92);js(h,[K(P,b,-.12),K(Un(ie,P,.5),b*.58,.08),K(ie,1.42,.52),K(ie+Y*.3,.92,1.7),K(ie+Y*.7,.68,3.1),K(ie+Y,.62,4.4),K(ie+Y*1.15,.4,5.5),K(ie+Y*1.3,.14,7.6),K(ie+Y*1.5,.5,9.6)],0,0,0,.24,8,22,0,oe=>oe<.3?Un(.05,x*1.15,Jl(0,.3,oe)):Un(x*1.15,x*.12,(oe-.3)/.7))}js(h,[Ve(0,-.3,0),Ve(.08,2.2,0),Ve(.12,4.6,.05),Ve(-.1,7,0),Ve(.35,9.8,.1)],1.05,.07,0,.3,12,16,.55);let y=d.filter(F=>F.c.y<9.3&&Math.hypot(F.c.x,F.c.z)>3.4);for(let F=0;F<36;F++){let ie=y[Math.floor(F/3)%y.length],b=ie.c.x*.86+(Ue()-.5)*1.3,x=ie.c.z*.86+(Ue()-.5)*1.1,P=ie.c.y-.5,Y=1.4+Ue()*2.6;js(h,[Ve(b,P,x),Ve(b+(Ue()-.5)*.22,P-Y*.5,x),Ve(b+(Ue()-.5)*.3,P-Y,x+.05)],.022,.008,.6,.85,4,6)}r.add(new Yt(pu(h),c()));let E=new ti(mu(h,n?6e4:15e4),l());E.frustumCulled=!1,r.add(E);let w=Ql.map((F,ie)=>{let b=fu(),x=Ve(F.x*.95,8.3,F.z*.95),P=[1.05,1.35,1.15,1.45,1.1][ie],Y=(Ue()-.5)*.35,K=(Ue()-.5)*.25;for(let G=0;G<9;G++){let J=G*2.4+Ue()*.5,fe=.05+.02*G,Ae=P+(G<3?G*.3:.5+Ue()*2.8),C=de=>Un(x.y,Ae,de),te=(de,xe,ye)=>Ve(Un(x.x,F.x,ye)+Y*Math.sin(ye*3.1)+Math.cos(de)*xe,C(ye),Un(x.z,F.z,ye)+K*Math.sin(ye*3.1)+Math.sin(de)*xe),ce=G<3?.1:.055;js(b,[te(J,fe*2.4,0),te(J+.9,fe,.25),te(J+1.9,fe*.8,.5),te(J+2.7,fe*.95,.76),te(J+3.1,fe*1.25,1)],0,0,.55,.98,7,24,0,de=>Un(ce,.01,Math.pow(de,1.35)))}let oe=new Yt(pu(b),c({uGlow:{value:0},uHang:{value:ie+1}})),le=new ti(mu(b,n?9e3:2e4),l({uGlow:oe.material.uniforms.uGlow,uHang:{value:ie+1}}));return le.frustumCulled=!1,r.add(oe,le),oe}),A=[],T=["Palghar","Thane","Raigad","Ratnagiri","Sindhudurg"],p=(F,ie,b)=>{let x=!1;for(let P=0,Y=F.length-1;P<F.length;Y=P++){let[K,oe]=F[P],[le,G]=F[Y];oe>b!=G>b&&ie<(le-K)*(b-oe)/(G-oe)+K&&(x=!x)}return x},M=73.35,N=17.95,R=3.5,I=R*Math.cos(18*Math.PI/180),k=(F,ie)=>Ve((F-M)*I,7.2+(ie-N)*R,0),L=.0105;T.forEach((F,ie)=>e[F].forEach(b=>{let x=b.map(Y=>Y[0]),P=b.map(Y=>Y[1]);for(let Y=Math.min(...x);Y<Math.max(...x);Y+=L)for(let K=Math.min(...P);K<Math.max(...P);K+=L)p(b,Y,K)&&A.push([Y,K,ie])}));for(let F=A.length-1;F>0;F--){let ie=Math.floor(Ue()*(F+1));[A[F],A[ie]]=[A[ie],A[F]]}let V=T.map((F,ie)=>{let b=A.filter(x=>x[2]===ie);return k(b.reduce((x,P)=>x+P[0],0)/b.length,b.reduce((x,P)=>x+P[1],0)/b.length)}),X=new Os,$=n?6:11,z=[];for(let F=0;F<$;F++){let ie=(F+.5)/$,b=Math.sin(Math.PI*Math.pow(ie,.8))*.42;z.push((F*.618%1*2-1)*b,ie*1.2,(F*.37%1-.5)*.35)}X.setAttribute("position",new Mt(z,3)),X.setAttribute("aI",new Mt(Array.from({length:$},(F,ie)=>ie*.754877%1),1));let j=new Float32Array(ls*3),W=new Float32Array(ls*4),se=new Float32Array(ls*4),pe=new Float32Array(ls),ve=[];d.reduce((F,ie,b)=>ve[b]=F+Math.pow(ie.r,2.2),0);let ne=ve[ve.length-1];for(let F=0;F<ls;F++){let ie=Ue()*ne,b=d[ve.findIndex(J=>J>=ie)],x=Ve(Ue()-.5,Ue()-.5,Ue()-.5).normalize(),P=Math.pow(Ue(),.34),Y=x.y>0?.74:.42,K=1+.16*Math.sin(x.x*7+b.c.x)+.13*Math.sin(x.z*9+b.c.z*2),oe=Ve(b.c.x+x.x*b.r*P*1.18*K,b.c.y+x.y*b.r*P*Y,b.c.z+x.z*b.r*P*1.05*K);oe.y-=.16*Math.pow(P*Math.hypot(x.x,x.z),2)*b.r,j.set([oe.x,oe.y,oe.z],F*3);let le=A[F%A.length],G=k(le[0]+(Ue()-.5)*L,le[1]+(Ue()-.5)*L);W.set([G.x,G.y,(Ue()-.5)*.35,le[2]],F*4),se.set([Ue(),Ue(),Ue(),Ue()],F*4),pe[F]=co(.4+.42*x.y*P-.06*x.x*P+.3*Jl(7,13.4,oe.y)-.16*(1-P))}X.setAttribute("aP",new ei(j,3)),X.setAttribute("aM",new ei(W,4)),X.setAttribute("aR",new ei(se,4)),X.setAttribute("aO",new ei(pe,1)),X.instanceCount=ls;let D=new Ot({uniforms:o,vertexShader:`attribute vec3 aP; attribute vec4 aM; attribute vec4 aR; attribute float aO,aI; uniform float uPx;
      uniform float uT,uGrow,uMap,uSel[5],uDistMix,uPush,uBeat,uGust,uSize; uniform vec3 uPtr; varying float vO; varying float vR; varying float vL; varying float vD;
      mat3 rot(vec3 a){ vec3 s=sin(a),c=cos(a); return mat3(c.y*c.z,c.y*s.z,-s.y, s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y, c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y); }
      void main(){
        float g=smoothstep(.0,.16,uGrow*1.2-.60-aR.x*.3-length(aP.xz)*.012);
        float m=smoothstep(0.,1.,clamp(uMap*1.7-aR.y*.7,0.,1.));
        vec3 p=aP; float w=sin(uT*1.3+aP.x*.6+aR.x*6.)*.06+sin(uT*2.1+aP.z)*.04; p+=vec3(w,w*.5,w*.7)*(1.+uGust*4.);
        p+=normalize(aP-vec3(0.,7.5,0.))*uBeat*(.2+.55*aR.z);
        vec3 t=aM.xyz; float sel=smoothstep(0.,1.,uSel[int(clamp(aM.w+.5,0.,4.))]); t.z+=sel*uDistMix*(.7+.3*sin(uT*2.+aR.x*6.));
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
      c=mix(c,c*vec3(.92,.84,.78)+vec3(.10,.06,.01)*vR,uNight); c=mix(c,c*vec3(.98,.88,.72),uDay); c+=uBeat*.12; gl_FragColor=vec4(c,1.); }`}),ee=new ti(X,D);ee.frustumCulled=!1,r.add(ee);let ae=new Yt(new Is(60,64),new Ot({transparent:!0,uniforms:o,vertexShader:"varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);} ",fragmentShader:`varying vec2 vP; uniform float uNight,uMap,uGrow,uDay; void main(){ float r=length(vP); float sh=smoothstep(12.,2.,r)*.55*uGrow; vec3 c=mix(vec3(.070,.125,.225),vec3(.030,.060,.125),sh); c=mix(c,vec3(.022,.042,.095),uNight); c=mix(c,mix(vec3(.84,.79,.62),vec3(.58,.52,.36),sh),uDay);
      gl_FragColor=vec4(c,(1.-smoothstep(16.,46.,r))*(1.-uMap)); }`}));ae.rotation.x=-Math.PI/2,ae.position.y=-.02,ae.renderOrder=-1,r.add(ae);let ue=n?5e3:16e3,B=new Float32Array(ue*3),Se=new Float32Array(ue*3);for(let F=0;F<ue;F++){let ie=F<ue*.06,b=Ue()*6.283,x=ie?Ue()*11:Math.pow(Ue(),.75)*17;B.set([Math.cos(b)*x,ie?1:0,Math.sin(b)*x*.85],F*3),Se.set([Ue(),Ue(),Ue()],F*3)}let Le=new Wt;Le.setAttribute("position",new At(B,3)),Le.setAttribute("aQ",new At(Se,3));let be=new ti(Le,new Ot({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:`attribute vec3 aQ; uniform float uT,uGrow,uMap,uPx,uGust; varying float vA,vR; void main(){ vec3 p=position; vR=aQ.z; float r=length(p.xz); vA=(1.-smoothstep(7.,17.,r))*.75;
      if(p.y>.5){ float k=fract(aQ.x+uT*(.018+.02*aQ.y)); p.y=9.5*(1.-k); p.x+=sin(uT*.5+aQ.y*20.)*.6+k*1.4*(1.+uGust*3.); p.z+=cos(uT*.4+aQ.z*20.)*.5; vA=smoothstep(0.,.1,k)*smoothstep(1.,.85,k); }
      vA*=smoothstep(.75,1.,uGrow)*(1.-smoothstep(0.,.6,uMap)); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=uPx*(.03+.03*aQ.y)/-m.z; }`,fragmentShader:"varying float vA,vR; void main(){ vec2 c=gl_PointCoord-.5; if(dot(c,c)>.25) discard; gl_FragColor=vec4(mix(vec3(.60,.36,.10),vec3(1.,.82,.42),vR),vA); }"}));be.frustumCulled=!1,r.add(be);let me={grow:t?1:0,map:0,stage:0,night:0,root:-1,day:0,dayNow:0,dist:-1,distMix:0,push:0,beat:0,gust:0},Je=new Xe(9,9),He=Ve(0,-99,0),ut=new Fs,rt=new Qt,zt=Ve(0,6,0),at=Ve(0,6,30),St=1,ot=1,vt=!1,Bt=performance.now(),kt=Bt,O=!0;function It(){let F=i.clientWidth||innerWidth,ie=i.clientHeight||innerHeight;F===St&&ie===ot||(St=F,ot=ie,vt=St/ot<.9,s.setSize(St,ot,!1),a.aspect=St/ot,a.updateProjectionMatrix(),o.uSize.value=vt?1.1:1,o.uPx.value=s.getPixelRatio()*ot/Math.tan(19*Math.PI/180)/2*(vt?1.45:1))}function lt(F){if(F===0)return vt?[Ve(0,5,48),Ve(0,.9,0)]:[Ve(-1,4.6,34),Ve(-7.6*Math.min(1,a.aspect/1.7),6.3,0)];if(F>=1&&F<=5){let ie=Ql[F-1],b=Ve(ie.x*.55,0,ie.z).normalize(),x=Ve(b.z,0,-b.x),P=ie.clone().addScaledVector(b,vt?15:10.5);P.y=vt?3.4:2.6;let Y=ie.clone().addScaledVector(x,vt?0:-2.7*Math.min(1.2,a.aspect/1.6));return Y.y=vt?1.1:3.7,[P,Y]}return F===6?vt?[Ve(0,.9,55),Ve(0,.9,0)]:[Ve(-4.9,7.75,30.5),Ve(-4.9,7.75,0)]:vt?[Ve(0,3,44),Ve(0,13,0)]:[Ve(0,3,38),Ve(0,11.6,0)]}let $e=Ve(0,0,0);function ge(F){requestAnimationFrame(ge);let ie=Math.min(.25,(F-kt)/1e3);if(kt=F,!O)return;me.grow<1&&(me.grow=Math.min(1,me.grow+ie/(me.stage>.4?.9:3.2)));let b=Math.floor(me.stage),x=Jl(.12,.88,me.stage-b),[P,Y]=lt(b),[K,oe]=lt(Math.min(7,b+1));if($e.copy(P).lerp(K,x),at.lerp($e,t?1:1-Math.exp(-ie*5)),$e.copy(Y).lerp(oe,x),zt.lerp($e,t?1:1-Math.exp(-ie*5)),a.position.copy(at),t||(a.position.x+=co(Je.x,-1,1)*.5,a.position.y+=co(Je.y,-1,1)*.25),a.lookAt(zt),rt.setFromNormalAndCoplanarPoint(a.getWorldDirection($e).negate(),Ve(0,8,me.stage>.5&&me.stage<5.6?2:3*(1-me.map))),ut.setFromCamera(Je,a),ut.ray.intersectPlane(rt,$e)&&He.lerp($e,.22),me.push*=Math.exp(-ie*1.6),me.gust*=Math.exp(-ie*.9),o.uT.value=t?0:(F-Bt)/1e3,o.uGrow.value=me.grow,o.uMap.value=me.map,o.uNight.value=me.night,o.uPtr.value.copy(He),o.uPush.value=t?0:me.push,o.uBeat.value+=(me.beat-o.uBeat.value)*.35,o.uGust.value=me.gust,me.dayNow+=(me.day-me.dayNow)*(t?1:.06),o.uDay.value=me.dayNow,me.distMix+=((me.dist>=0?1:0)-me.distMix)*.12,me.dist>=0)for(let le=0;le<5;le++){let G=o.uSel.value,J=le===me.dist?1:0;G[le]=t?J:G[le]+Math.max(-ie/.4,Math.min(ie/.4,J-G[le]))}o.uDistMix.value=me.distMix,w.forEach((le,G)=>{let J=le.material.uniforms.uGlow;J.value+=((me.root===G?1:0)-J.value)*.1}),s.render(r,a),xt.onframe&&xt.onframe()}let xt={S:me,resize:It,names:T,rootAt:F=>Ql[F],setVisible:F=>{O=F},pointer(F,ie,b){Je.set(F/St*2-1,-(ie/ot)*2+1),me.push=Math.min(1.25,me.push+b*.012)},burst(){me.push=2.2,me.gust=1},hit(F,ie){let b=new Xe(F/St*2-1,-(ie/ot)*2+1);ut.setFromCamera(b,a);let x=ut.ray.origin,P=ut.ray.direction,Y=-x.z/P.z,K=(x.x+P.x*Y)/I+M,oe=(x.y+P.y*Y-7.2)/R+N;return T.findIndex(le=>e[le].some(G=>p(G,K,oe)))},project(F){return $e.copy(F).project(a),[($e.x*.5+.5)*St,(-$e.y*.5+.5)*ot]},centers:V};return It(),addEventListener("resize",It),requestAnimationFrame(ge),xt}var vn={sheets:{healthcare:{en:{t:"Healthcare",s:[{h:"Healthcare Without Financial Barriers",p:["Every life matters. No one should have to choose between getting treatment and making ends meet.","For families in remote areas, illness can bring not only health concerns but also the burden of treatment costs, medicines, and long journeys to a hospital. We work to ease these challenges through our free hospitals, clinics, and ambulance services, with medicines provided at no cost.","Our free healthcare services operate 24 hours a day, 365 days a year, helping communities access medical care when they need it most.","We operate three free multispecialty hospitals named in honour of Shri Bhagwan Mahadev Sambare, the father of our Founder, Shri Nilesh Bhagwan Sambare. Located in Zadpoli (Palghar), Shahapur (Thane), and Ratnagiri city, each hospital has more than 130 beds and provides round-the-clock medical services, including treatment, surgeries, diagnostic tests, and medicines, free of charge."]},{h:"Free Jijau Zadpoli Hospital, Palghar",p:["Serving a predominantly tribal region for more than a decade, our free Zadpoli hospital works to make essential healthcare accessible to communities that may otherwise face barriers to treatment. More than 50 lakh people have received free medical care here.","The hospital typically provides the following services each day:"],l:["100+ X-ray examinations","100+ sonography examinations","100+ dental check-ups","25+ cataract surgeries","10+ other operations"],p2:["The hospital’s approach focuses on making essential medical services accessible to people from economically disadvantaged and underserved communities. By providing diagnostic examinations, dental care and surgical services, it addresses different aspects of healthcare under one roof.","Timely medical attention and access to appropriate diagnostic facilities play an important role in identifying health concerns and ensuring patients receive necessary treatment. For people living in remote tribal areas, access to such facilities can help reduce the challenges associated with seeking medical care.","Through its continued healthcare initiatives, Jijau aims to promote better health awareness, encourage timely treatment and support the well-being of individuals and families.","For hospital enquiries, call: 9921892219"]},{h:"Free Infant Care Centre",p:["Its facilities also include an infant care centre that has supported more than 10,000 births, a dialysis centre, and a modern operation theatre.","The infant care centre reflects the institution’s commitment to supporting mothers and newborns during the crucial stages of childbirth and early infancy. Access to appropriate care during this period plays an important role in maternal and child well-being.","By extending healthcare support to families who may face financial challenges, the centre contributes to making essential maternal and infant care more accessible. The availability of a dialysis centre and a modern operation theatre further strengthens the range of medical facilities offered at the hospital.","Together, these facilities represent an effort to address diverse healthcare needs through accessible medical infrastructure and patient-centred services."]},{h:"Free Jijau Shahapur Hospital, Thane",p:["Our free Shahapur Crystal Care hospital provides specialised medical services, including cancer surgery, angiography, angioplasty, and spine surgery.","It also has a free dialysis centre to support patients requiring ongoing treatment.","On a typical day, the hospital performs:"],l:["100+ sonography examinations","25+ cataract surgeries","20+ surgeries"],p2:["The hospital aims to make specialised medical care accessible to individuals and families who may otherwise face financial barriers to advanced treatment. Its range of medical and surgical services addresses diverse healthcare requirements, from diagnostic examinations to specialised surgical procedures.","The availability of dialysis facilities also provides important support to patients who require regular and continuous treatment. Access to such medical services within a healthcare facility can help patients receive appropriate care and manage their treatment needs.","Through these facilities, Jijau seeks to strengthen healthcare accessibility and extend medical support to communities across the region, with a focus on patient well-being and inclusive healthcare.","For hospital enquiries, call: 9921892219"]},{h:"Free Jijau Ratnagiri Hospital, Ratnagiri",p:["Our free Ratnagiri hospital provides specialised care, including cancer surgery, angiography, angioplasty, spine surgery, and dialysis services.","On a typical day, the hospital performs:"],l:["50+ sonography examinations","25+ cataract surgeries","20+ surgeries"],p2:["The hospital is committed to making specialised healthcare services accessible to individuals and families across Ratnagiri and the surrounding areas. By offering diagnostic facilities, advanced surgical procedures and dialysis services, it addresses a range of medical requirements under one roof.","Access to timely diagnosis and appropriate treatment is essential for managing health conditions and improving patients’ quality of life. These facilities also aim to reduce the difficulties faced by families seeking specialised medical care, particularly when financial constraints limit their treatment options.","Through its healthcare initiatives, Jijau works towards strengthening access to essential and specialised medical services while keeping patient needs and community well-being at the centre of its efforts.","For hospital enquiries, call: 7208612222"]},{h:"Free Cataract Care",p:["We also support cataract patients by providing medicines, surgeries and spectacles free of charge, helping them access essential care and visual support without the added financial burden.","Cataracts can significantly affect a person’s vision, independence and ability to carry out everyday activities. Timely medical attention and appropriate surgical treatment can help restore vision and improve quality of life. Through this initiative, Jijau aims to make essential cataract treatment accessible to individuals who may otherwise struggle with the associated expenses.","Providing medicines and spectacles alongside surgical support helps address important aspects of the treatment and recovery process. This initiative reflects the importance of accessible eye care, particularly for economically disadvantaged individuals and communities where access to specialised medical services may be limited.","By reducing financial barriers to treatment, Jijau continues to support better vision, greater independence and improved well-being among those in need."]},{h:"Free Jijau Health Clinics",p:["In places where families cannot afford a private doctor or public hospitals have no doctor, many patients put off treatment until an illness becomes serious. We run 50+ free Jijau clinics, staffed by 100+ doctors, where patients are treated without paying a rupee. To date, 25,000+ patients have received treatment and 50,000+ health check-ups have been carried out. Call 8805200520.","Access to timely medical attention is essential for preventing health conditions from becoming more serious. Through its network of free health clinics, Jijau aims to bring basic medical care closer to communities, particularly those facing financial and geographical barriers to healthcare.","These clinics provide patients with an opportunity to seek medical advice, undergo health check-ups and receive appropriate treatment without worrying about consultation expenses. The initiative also highlights the importance of regular health monitoring and early identification of medical concerns."]},{h:"Free Jijau Ambulance Services",p:["In a medical emergency, timely assistance can make all the difference. With a network of 35 free ambulances operating 24 hours a day, Jijau Sanstha strives to ensure that emergency transportation is accessible to those who need it, regardless of their financial circumstances.","Having already assisted more than 30,000 patients, our ambulance services extend across key locations in the Konkan and surrounding regions, helping patients reach medical facilities when every moment counts.","Our ambulances are stationed across:","Titwala, Thane (2), Kalyan, Badlapur, Boisar, Jawhar, Rajapur, Ambadi, Vikramgad, Wada, Ratnagiri (4), Palghar (2), Lanja, Dahanu, Kasara, Sindhudurg (2), Raigad (2), Nalasopara, Bhiwandi, Shahapur (3), Zadpoli (3), Safale, Murbad and Mokhada.","9689148614"]},{h:"Looking ahead",p:["Our stated aim is to open a free clinic in every remote taluka in Konkan."]}]},mr:{t:"आरोग्यसेवा",s:[{h:"आर्थिक अडचणींशिवाय आरोग्यसेवा",p:["प्रत्येक जीव महत्त्वाचा आहे. उपचार घेणे आणि दैनंदिन गरजा भागवणे यापैकी कोणतीही एक गोष्ट निवडण्याची वेळ कोणावरही येऊ नये.","दुर्गम भागातील कुटुंबांसाठी आजारपणामुळे केवळ आरोग्यविषयक समस्याच निर्माण होत नाहीत, तर उपचारांचा खर्च, औषधांचा खर्च आणि रुग्णालयापर्यंत पोहोचण्यासाठी करावा लागणारा लांबचा प्रवास यांचाही आर्थिक व मानसिक भार सहन करावा लागतो. आमच्या मोफत रुग्णालये, दवाखाने आणि रुग्णवाहिका सेवांच्या माध्यमातून तसेच विनामूल्य औषधोपचार उपलब्ध करून देत या अडचणी कमी करण्यासाठी आम्ही प्रयत्नशील आहोत.","आमच्या मोफत आरोग्यसेवा वर्षातील ३६५ दिवस, चोवीस तास सुरू असतात, ज्यामुळे नागरिकांना गरजेच्या वेळी वैद्यकीय सेवा उपलब्ध होण्यास मदत होते.","आम्ही आमच्या संस्थापक श्री. निलेश भगवान सांबरे यांचे वडील श्री. भगवान महादेव सांबरे यांच्या सन्मानार्थ नामकरण केलेली तीन मोफत मल्टिस्पेशालिटी रुग्णालये चालवतो. झडपोली (पालघर), शहापूर (ठाणे) आणि रत्नागिरी शहर येथे स्थित या प्रत्येक रुग्णालयात १३० हून अधिक खाटा असून, उपचार, शस्त्रक्रिया, निदान चाचण्या आणि औषधांसह चोवीस तास वैद्यकीय सेवा विनामूल्य उपलब्ध आहेत."]},{h:"मोफत झडपोली रुग्णालय, पालघर",p:["दहा वर्षांहून अधिक काळ प्रामुख्याने आदिवासी भागाची सेवा करणारे आमचे मोफत झडपोली रुग्णालय, अन्यथा उपचारांपासून वंचित राहू शकणाऱ्या समाजघटकांपर्यंत आवश्यक आरोग्यसेवा पोहोचवते. येथे 50 लाखांहून अधिक लोकांनी मोफत वैद्यकीय सेवा घेतली आहे.","रुग्णालयात दररोज साधारणपणे पुढील सेवा दिल्या जातात:"],l:["100+ एक्स-रे तपासण्या","100+ सोनोग्राफी तपासण्या","100+ दंत तपासण्या","25+ मोतीबिंदू शस्त्रक्रिया","10+ इतर शस्त्रक्रिया"],p2:["आर्थिकदृष्ट्या दुर्बल आणि दुर्लक्षित घटकांना आवश्यक वैद्यकीय सेवा उपलब्ध करून देण्यावर रुग्णालयाचा भर आहे. निदान तपासण्या, दंतसेवा आणि शस्त्रक्रिया एकाच छताखाली देऊन ते आरोग्यसेवेच्या विविध पैलूंना स्पर्श करते.","वेळेवर वैद्यकीय लक्ष आणि योग्य निदान सुविधा आजार ओळखण्यात व रुग्णांना आवश्यक उपचार मिळवून देण्यात महत्त्वाची भूमिका बजावतात. दुर्गम आदिवासी भागातील लोकांसाठी अशा सुविधा उपचार घेण्यातील अडचणी कमी करू शकतात.","सातत्यपूर्ण आरोग्य उपक्रमांद्वारे जिजाऊ आरोग्य जागरूकता वाढवणे, वेळेवर उपचारांना प्रोत्साहन देणे आणि व्यक्ती-कुटुंबांच्या कल्याणाला साहाय्य करणे हे उद्दिष्ट ठेवते.","रुग्णालयीन चौकशीसाठी कॉल करा: 9921892219"]},{h:"मोफत शहापूर क्रिस्टल केअर रुग्णालय, ठाणे",p:["आमचे मोफत शहापूर क्रिस्टल केअर रुग्णालय कर्करोग शस्त्रक्रिया, अँजिओग्राफी, अँजिओप्लास्टी आणि मणक्याच्या शस्त्रक्रियेसह विशेष वैद्यकीय सेवा देते.","सततच्या उपचारांची गरज असलेल्या रुग्णांसाठी मोफत डायलिसिस केंद्रही आहे.","सामान्य दिवशी रुग्णालयात पुढील गोष्टी केल्या जातात:"],l:["100+ सोनोग्राफी तपासण्या","25+ मोतीबिंदू शस्त्रक्रिया","20+ शस्त्रक्रिया"],p2:["आर्थिक अडचणींमुळे प्रगत उपचारांपासून वंचित राहू शकणाऱ्या व्यक्ती आणि कुटुंबांना विशेष वैद्यकीय सेवा सुलभ करणे हे रुग्णालयाचे ध्येय आहे. निदानापासून विशेष शस्त्रक्रियांपर्यंतच्या सेवा विविध आरोग्य गरजा भागवतात.","डायलिसिस सुविधा नियमित व सततचे उपचार घेणाऱ्या रुग्णांना महत्त्वाचा आधार देते. आरोग्य केंद्रातच अशा सेवा मिळाल्याने रुग्णांना योग्य काळजी घेणे आणि उपचारांच्या गरजा सांभाळणे सोपे होते.","या सुविधांमधून जिजाऊ रुग्णांचे कल्याण आणि सर्वसमावेशक आरोग्यसेवेवर भर देत, परिसरातील नांगरिकांपर्यंत वैद्यकीय साहाय्य पोहोचवते."]},{h:"मोफत रत्नागिरी रुग्णालय",p:["आमचे मोफत रत्नागिरी रुग्णालय कर्करोग शस्त्रक्रिया, अँजिओग्राफी, अँजिओप्लास्टी, मणक्याची शस्त्रक्रिया आणि डायलिसिससह विशेष सेवा देते.","सामान्य दिवशी रुग्णालयात पुढील गोष्टी केल्या जातात:"],l:["50+ सोनोग्राफी तपासण्या","25+ मोतीबिंदू शस्त्रक्रिया","20+ शस्त्रक्रिया"],p2:["रत्नागिरी आणि परिसरातील व्यक्ती व कुटुंबांना विशेष आरोग्य सेवा सुलभ करण्यास रुग्णालय बांधील आहे. निदान सुविधा, प्रगत शस्त्रक्रिया आणि डायलिसिस एकाच छताखाली देऊन ते विविध वैद्यकीय गरजा भागवते.","वेळेवर निदान आणि योग्य उपचार आजार नियंत्रणात ठेवण्यासाठी व रुग्णांचे जीवनमान सुधारण्यासाठी आवश्यक आहेत. विशेष उपचार शोधणाऱ्या कुटुंबांच्या अडचणी, विशेषतः आर्थिक मर्यादांमुळे पर्याय कमी असताना, आर्थिक भार व अडचणी कमी करणे हा या सुविधांचा उद्देश आहे.","आपल्या मोफत आरोग्य उपक्रमांद्वारे जिजाऊ रुग्णांच्या गरजा आणि समाजाचे कल्याण केंद्रस्थानी ठेवून आवश्यक व विशेष वैद्यकीय सेवांची उपलब्धता वाढवण्यासाठी कार्यरत आहे.","रुग्णालयीन चौकशीसाठी कॉल करा: 7208612222"]},{h:"मोफत मोतीबिंदू उपचार",p:["आम्ही मोतीबिंदूच्या रुग्णांना औषधे, शस्त्रक्रिया आणि चष्मे मोफत उपलब्ध करून देतो. त्यामुळे त्यांच्यावर कोणताही अतिरिक्त आर्थिक भार न पडता त्यांना आवश्यक उपचारांसह पुन्हा स्पष्ट दृष्टी मिळते.","मोतीबिंदूमुळे व्यक्तीची दृष्टी, स्वावलंबन आणि दैनंदिन कामे करण्याची क्षमता लक्षणीयरित्या प्रभावित होऊ शकते. वेळेवर वैद्यकीय लक्ष आणि योग्य शस्त्रक्रियेने दृष्टी परत मिळून जीवनमान सुधारू शकते. खर्चामुळे अडचणीत असणाऱ्यांना आवश्यक उपचार सुलभ करणे हा जिजाऊचाच्या या उपक्रमाचा उद्देश आहे.","शस्त्रक्रियेसोबत औषधे आणि चष्मे दिल्याने उपचार रुग्णांच्या आरोग्याच्या महत्त्वाच्या बाबी सांभाळल्या जातात. विशेष वैद्यकीय सेवा मर्यादित असलेल्या दुर्बल व्यक्ती आणि समुदायांसाठी सुलभ नेत्रसेवेचे महत्त्व हा उपक्रम दर्शवतो.","उपचारातील आर्थिक अडथळे कमी करून जिजाऊ गरजूंना उत्तम दृष्टी, अधिक स्वावलंबन आणि चांगल्या आरोग्यासाठी साहाय्य करत आहे"]},{h:"मोफत जिजाऊ आरोग्य दवाखाने",p:["ज्या ठिकाणी कुटुंबांना खासगी डॉक्टरचा खर्च परवडत नाही किंवा सरकारी रुग्णालयांत डॉक्टरच नसतात, तिथे अनेक रुग्ण आजार गंभीर होईपर्यंत उपचार टाळतात. आम्ही 100+ डॉक्टरांसह 50+ मोफत जिजाऊ दवाखाने चालवतो, जिथे रुग्णांवर एक रुपयाही न घेता उपचार होतात. आतापर्यंत 25,000+ रुग्णांवर उपचार झाले असून 50,000+ आरोग्य तपासण्या झाल्या आहेत.","वेळेवर वैद्यकीय मदत मिळणे आजार गंभीर होण्यापासून रोखण्यासाठी आवश्यक आहे. मोफत आरोग्य दवाखान्यांच्या जाळ्यातून जिजाऊ मूलभूत वैद्यकीय सेवा समाजाच्या जवळ आणते, विशेषतः आर्थिक व भौगोलिक अडथळे असलेल्या भागांत.","या दवाखान्यांत रुग्णांना सल्ला शुल्काची चिंता न करता वैद्यकीय सल्ला, आरोग्य तपासणी आणि योग्य उपचार मिळतात. नियमित आरोग्य निरीक्षण आणि आजारांचे लवकर निदान यांचे महत्त्वही हा उपक्रम अधोरेखित करतो.","समाजस्तरावर आरोग्यसेवा अधिक सुलभ करून जिजाऊ आरोग्य सेवांतील विषमता कमी करण्यासाठी आणि ग्रामीण व वंचित लोकांचे आरोग्य सुधारण्यासाठी कार्यरत आहे.","कॉल करा 8805200520."]},{h:"जिजाऊची मोफत रुग्णवाहिका सेवा",p:["वैद्यकीय आपत्कालीन परिस्थितीत वेळेवर मिळणारी मदत निर्णायक ठरू शकते. चोवीस तास कार्यरत असलेल्या ३५ मोफत रुग्णवाहिकांच्या माध्यमातून जिजाऊ संस्था आर्थिक परिस्थितीचा विचार न करता गरजूंपर्यंत आपत्कालीन रुग्णवाहिका सेवा पोहोचवण्याचा प्रयत्न करते.","आतापर्यंत ३०,००० हून अधिक रुग्णांना मदत करणारी आमची रुग्णवाहिका सेवा कोकण आणि आसपासच्या भागांतील प्रमुख ठिकाणी कार्यरत आहे. जिजाऊची मोफत रुग्णवाहिका सेवा प्रत्येक क्षण महत्त्वाचा असताना रुग्णांना वैद्यकीय सुविधांपर्यंत पोहोचण्यास मदत करते.","आमच्या रुग्णवाहिका खालील ठिकाणी तैनात आहेत:","टिटवाळा, ठाणे (२), कल्याण, बदलापूर, बोईसर, जव्हार, राजापूर, अंबाडी, विक्रमगड, वाडा, रत्नागिरी (४), पालघर (२), लांजा, डहाणू, कसारा, सिंधुदुर्ग (२), रायगड (२), नालासोपारा, भिवंडी, शहापूर (३), झडपोली (३), सफाळे, मुरबाड आणि मोखाडा.","9689148614"]},{h:"भविष्यातील वाटचाल",p:["कोकणातील प्रत्येक दुर्गम तालुक्यात मोफत दवाखाना सुरू करण्याचे आमचे ध्येय आहे."]}]}},education:{en:{t:"Education",s:[{h:"Sheltering Dreams, Opening Doors!",p:["In many remote villages, CBSE and English-medium education has remained out of reach for low-income families. We run 10 free CBSE English-medium schools to ensure that a child’s educational opportunities are not limited by their family’s financial circumstances.","Education is free; dreams are limitless."]},{h:"Free CBSE English-medium schools",p:["We operate 10 free CBSE English-medium schools named ‘Sou. Bhavnadevi Bhagwan Sambare CBSE International School’ across Brahmanpada, Gothghar, Dolkhamb, Zadpoli, Khodala, Chalatvad, Ambadi, Zap, Mokhada, and Kasara in Palghar District. More than 20,000 students have benefited from our educational initiatives.","For children who have lost their parents or come from families facing severe financial hardship, our schools offer more than education. Through residential facilities and a supportive learning environment, they provide a place to live, learn, and grow, much like a gurukul.","Students have access to a range of facilities and services free of charge, including:"],l:["School bus transportation","Notebooks and textbooks","Modern science laboratories","Well-equipped computer rooms","Residential facilities & more"]},{h:"35 Lakhs+ Free Notebooks Distribution",p:["We also support students’ learning needs through free notebook distribution initiatives, with more than 35 lakh notebooks distributed every year in all 5 districts of the Konkan region.","From Class 9 onwards, students can also prepare for JEE and NEET entrance examinations with guidance from teachers with IIT backgrounds, helping them work towards future opportunities in higher education, completely free.","Access to essential educational resources plays an important role in ensuring that students can continue their studies without unnecessary financial difficulties. Through its notebook distribution initiative, Jijau aims to reduce the burden of educational expenses on families and help students participate more actively in their academic activities.","Alongside this support, the provision of free JEE and NEET preparation creates opportunities for students to strengthen their academic foundations and prepare for competitive entrance examinations. Guidance from teachers with IIT backgrounds helps students gain exposure to the preparation process and understand the academic requirements of these examinations.","These initiatives reflect Jijau’s commitment to making quality educational support accessible to students, irrespective of their economic background, and encouraging them to pursue higher education with confidence."]},{h:"Free coaching classes",p:["We provide free coaching classes for students in Classes 5 to 10, helping them strengthen their academic foundations and build confidence in their studies. More than 15,000 students have benefited from this initiative.","These coaching classes aim to provide students with additional academic guidance and support beyond their regular classroom learning. By focusing on strengthening subject knowledge, improving conceptual understanding and addressing individual learning difficulties, the initiative helps students approach their studies with greater clarity.","Access to supplementary education can be particularly valuable for students whose families may not be able to afford private tuition. Through this initiative, Jijau seeks to create a supportive learning environment where students can improve their academic performance, develop effective study habits and build the confidence needed to progress in their educational journey.","The programme reflects the institution’s continued commitment to making educational opportunities more accessible and supporting students in achieving their academic goals."]},{h:"Free Residential school for children with disabilities",p:["Located in Zadpoli, Palghar district, our free residential school provides more than 405 children with disabilities access to education, healthcare, and accommodation at no cost.","Beyond education, we strive to create a supportive environment where students can develop essential skills, build confidence, and prepare for greater independence and future opportunities. The school’s alumni include 11 individuals who have secured administrative positions and five who have joined IDBI Bank, reflecting the opportunities that education can help unlock.","Through individual attention, inclusive education and continuous encouragement, the school aims to recognise every child’s potential. It seeks to equip students with the knowledge, life skills and confidence needed to participate meaningfully in society and pursue independent futures.","Residential school enquiries: 8390310710"]},{h:"Free Career Guidance Camps",p:["We organise free career guidance camps for more than 50,000 students every year, helping them understand career options, explore higher education pathways, learn about competitive examinations, and make informed decisions about their futures.","These camps aim to bridge the information gap that often prevents students from identifying suitable educational and professional opportunities. Through career-oriented guidance, students gain a better understanding of different academic streams, professional courses and the skills required for various career paths.","The initiative also encourages students to explore opportunities beyond conventional career choices and make decisions based on their interests, abilities and aspirations. By providing access to relevant career information and guidance at an important stage of their education, Jijau seeks to help students plan their futures with greater clarity and confidence."]},{h:"50+ New CBSE Schools.",p:["A Brighter Future for Every Child.","We aspire to expand access to quality education by establishing 50+ new CBSE schools in Maharashtra, bringing more children within reach of free, English-medium international education and opening doors to greater opportunities for the future.","Education enquiries: 9921892219"]}]},mr:{t:"शिक्षण",s:[{h:"स्वप्नांना आधार, संधींना नवी दिशा!",p:["कोकणातील अनेक दुर्गम गावांमध्ये आर्थिकदृष्ट्या दुर्बल कुटुंबांतील मुलांसाठी सीबीएसई आणि इंग्रजी माध्यमातील शिक्षण आजही आवाक्याबाहेर आहे. मुलांच्या शिक्षणाच्या संधी त्यांच्या कुटुंबाच्या आर्थिक परिस्थितीमुळे मर्यादित राहू नयेत, यासाठी आम्ही 10 मोफत सीबीएसई इंग्रजी माध्यमाच्या शाळा चालवतो.","शिक्षण मोफत, स्वप्नांना मात्र मर्यादा नाहीत!"]},{h:"मोफत सीबीएसई इंग्रजी माध्यमाच्या शाळा",p:["पालघर जिल्ह्यातील ब्राह्मणपाडा, गोठेघर, डोळखांब, झडपोली, खोडाळा, चालतवड, आंबाडी, झाप, मोखाडा आणि कसारा येथे आम्ही ‘सौ. भावनादेवी भगवान सांबरे सीबीएसई इंटरनॅशनल स्कूल’ या नावाने 10 मोफत सीबीएसई इंग्रजी माध्यमाच्या शाळा चालवतो. आमच्या शैक्षणिक उपक्रमांचा आजवर 20,000 हून अधिक विद्यार्थ्यांना लाभ झाला आहे.","ज्या मुलांनी आपले आई-वडील गमावले आहेत किंवा ज्यांची कुटुंबे अत्यंत हलाखीच्या आर्थिक परिस्थितीतून जात आहेत, अशा मुलांसाठी आमच्या शाळा केवळ शिक्षणाचे केंद्र नाहीत, तर त्यापलीकडे जाऊन आधार देणारे व्यासपीठ आहेत. निवासी सुविधा आणि पोषक शैक्षणिक वातावरणाच्या माध्यमातून गुरुकुलाप्रमाणेच मुलांना राहण्यासाठी, शिकण्यासाठी आणि सर्वांगीण विकासासाठी अनुकूल वातावरण उपलब्ध करून दिले जाते.","विद्यार्थ्यांना खालील सुविधा व सेवा पूर्णपणे मोफत उपलब्ध करून दिल्या जातात:"],l:["शालेय बस वाहतूक सुविधा","वह्या आणि पाठ्यपुस्तके","आधुनिक विज्ञान प्रयोगशाळा","सुसज्ज संगणक कक्ष","निवासी सुविधा आणि इतर आवश्यक सोयी"]},{h:"35 लाख+ मोफत वह्या वाटप",p:["मोफत वह्या वाटप उपक्रमातून आम्ही विद्यार्थ्यांच्या शिक्षणाच्या गरजांना हातभार लावतो; कोकणातील सर्व 5 जिल्ह्यांत दरवर्षी 35 लाखांहून अधिक वह्या वाटल्या जातात.","इयत्ता 9 वीपासून आयआयटी पार्श्वभूमीच्या शिक्षकांच्या मार्गदर्शनाखाली विद्यार्थी JEE व NEET प्रवेश परीक्षांची तयारी पूर्णपणे मोफत करू शकतात, उच्च शिक्षणाच्या भावी संधींसाठी.","आवश्यक शैक्षणिक साधने मिळाल्यास विद्यार्थी अनावश्यक आर्थिक अडचणींविना शिक्षण सुरू ठेवू शकतात. वह्या वाटप उपक्रमातून जिजाऊ कुटुंबांवरील शैक्षणिक खर्चाचा भार कमी करून विद्यार्थ्यांना शैक्षणिक उपक्रमांत अधिक सक्रिय सहभागी होण्यास मदत करते.","या मदतीसोबत मोफत JEE व NEET तयारीमुळे विद्यार्थ्यांना शैक्षणिक पाया मजबूत करून स्पर्धात्मक प्रवेश परीक्षांची तयारी करण्याची संधी मिळते. IIT पार्श्वभूमीच्या शिक्षकांच्या मार्गदर्शनाने त्यांना तयारी प्रक्रियेची ओळख होते आणि परीक्षांच्या शैक्षणिक आवश्यकता समजतात.","आर्थिक पार्श्वभूमी कोणतीही असो, विद्यार्थ्यांना दर्जेदार शैक्षणिक मदत सुलभ करण्याची आणि त्यांना आत्मविश्वासाने उच्च शिक्षण घेण्यास प्रेरित करण्याची जिजाऊची बांधिलकी या उपक्रमांतून आहे."]},{h:"मोफत शिकवणी वर्ग",p:["आम्ही इयत्ता 5 ते 10 च्या विद्यार्थ्यांसाठी मोफत शिकवणी वर्ग घेतो, ज्यामुळे त्यांचा शैक्षणिक पाया मजबूत होतो आणि अभ्यासातला आत्मविश्वास वाढतो. 15,000 हून अधिक विद्यार्थ्यांना याचा लाभ झाला आहे.","या शिकवणी वर्गांचा उद्देश नियमित वर्गाबाहेर विद्यार्थ्यांना अतिरिक्त शैक्षणिक मार्गदर्शन व आधार देणे आहे. विषयज्ञान बळकट करणे, संकल्पना समजावणे आणि वैयक्तिक शैक्षणिक अडचणी सोडवणे यावर भर देऊन उपक्रम विद्यार्थ्यांना अधिक प्रभावीपणे अभ्यास करण्यास मदत करतो.","खासगी शिकवणी परवडत नसलेल्या कुटुंबांतील विद्यार्थ्यांसाठी पूरक शिक्षण विशेष उपयुक्त ठरते. या उपक्रमातून जिजाऊ असे पोषक शैक्षणिक वातावरण निर्माण करू इच्छिते, जिथे विद्यार्थी गुणवत्ता सुधारू शकतात, अभ्यासाच्या चांगल्या सवयी लावू शकतात आणि शैक्षणिक प्रवासात पुढे जाण्याचा आत्मविश्वास मिळवू शकतात.","शैक्षणिक संधी अधिक सुलभ करण्याची आणि विद्यार्थ्यांना त्यांची शैक्षणिक ध्येये गाठण्यात साथ देण्याची जिजाऊ संस्थेची सातत्यपूर्ण बांधिलकी आहे."]},{h:"दिव्यांग मुलांसाठी मोफत निवासी शाळा",p:["पालघर जिल्ह्यातील झडपोली येथील आमची दिव्यांग मुलांसाठी कार्यरत असलेली मोफत निवासी शाळा 405 हून अधिक दिव्यांग मुलांना शिक्षण, आरोग्यसेवा आणि निवास विनामूल्य उपलब्ध करून देते.","शिक्षणापलीकडे, विद्यार्थ्यांना आवश्यक कौशल्ये, आत्मविश्वास आणि स्वावलंबन व भावी संधींसाठी तयारी करता येईल, असे पोषक वातावरण देण्याचा आमचा प्रयत्न आहे. शाळेच्या माजी विद्यार्थ्यांपैकी 11 जण प्रशासकीय पदांवर, तर पाच जण IDBI बँकेत रुजू झाले आहेत; शिक्षणातून संधी खुल्या होतात, हे यातून आम्ही सिद्ध केले आहे.","वैयक्तिक लक्ष, सर्वसमावेशक शिक्षण आणि सततच्या प्रोत्साहनातून शाळा प्रत्येक दिव्यांग मुलातील क्षमता ओळखू पाहते. समाजात अर्थपूर्ण सहभाग आणि स्वतंत्र भविष्य घडविण्यासाठी लागणारे ज्ञान, जीवनकौशल्ये व आत्मविश्वास विद्यार्थ्यांमध्ये रुजविणे हे आमचे ध्येय आहे.","Residential school enquiries: 8390310710"]},{h:"मोफत करिअर मार्गदर्शन शिबिरे",p:["आम्ही दरवर्षी 50,000 हून अधिक विद्यार्थ्यांसाठी मोफत करिअर मार्गदर्शन शिबिरे राबवितो, ज्यातून त्यांना करिअरचे पर्याय, उच्च शिक्षणाच्या वाटा आणि स्पर्धा परीक्षांची माहिती मिळून भविष्यासाठी सुयोग्य निर्णय घेता येतात.","योग्य शैक्षणिक व व्यावसायिक संधी ओळखण्यापासून विद्यार्थ्यांना रोखणारी माहितीची दरी भरून काढणे हा या शिबिरांचा उद्देश आहे. करिअरकेंद्री मार्गदर्शनातून विद्यार्थ्यांना विविध शाखा, व्यावसायिक अभ्यासक्रम आणि निरनिराळ्या करिअरसाठीची कौशल्ये समजतात.","पारंपरिक करिअर निवडींपलीकडील संधी शोधण्यास आणि आवड, क्षमता व आकांक्षांनुसार निर्णय घेण्यास हा उपक्रम प्रोत्साहन देतो. शिक्षणाच्या महत्त्वाच्या टप्प्यावर योग्य माहिती व मार्गदर्शन देऊन जिजाऊ विद्यार्थ्यांना अधिक स्पष्टतेने आणि आत्मविश्वासाने भविष्य आखण्यास मदत करते."]},{h:"५० हून अधिक नवीन CBSE शाळा",p:["प्रत्येक मुलासाठी उज्ज्वल भविष्य!","महाराष्ट्रात ५० हून अधिक नवीन CBSE शाळा सुरू करून अधिकाधिक विद्यार्थ्यांपर्यंत दर्जेदार शिक्षण पोहोचवण्याचे आमचे ध्येय आहे. यामुळे अधिकाधिक मुलांना मोफत, इंग्रजी माध्यमातील आंतरराष्ट्रीय दर्जाचे शिक्षण मिळेल आणि त्यांच्या उज्ज्वल भविष्यासाठी नव्या संधींची दारे खुली होतील.","Education enquiries: 9921892219"]}]}},careers:{en:{t:"Careers and Competitive Exams",s:[{h:"Let poverty never limit your ambition. Fight for your dreams, Jijau stands with you.",p:["Talent and ambition are found everywhere, but access to the right guidance, resources and learning spaces is not. For many young people, financial constraints stand between their aspirations and a promising future.","At Jijau Sanstha, we are working to bridge this gap through free libraries, competitive examination preparation centres, and police and army recruitment training academies. These initiatives provide aspiring candidates with the space, guidance and support they need to prepare for opportunities in public service."]},{h:"Free Jijau libraries",p:["Every child deserves a quiet, supportive space to study and grow. Yet, for many students, limited space at home and distracting surroundings can make focused learning difficult.","To bridge this gap, Jijau Sanstha operates 54 free libraries across Palghar, Thane, Ratnagiri and Raigad districts. These libraries provide students with a dedicated learning environment where they can study, prepare for competitive examinations and work towards their aspirations, without the burden of library fees."]},{h:"Free Jijau UPSC-MPSC Training Centres",p:["For many aspiring candidates, the dream of joining the civil services is often held back by the cost of quality coaching and access to proper guidance. Jijau Sanstha aims to bridge this gap through 54 free UPSC-MPSC training centres across Palghar, Thane and Ratnagiri.","These centres provide aspiring candidates with guidance and preparation support to help them pursue careers in public service and contribute to society.","Through these centres, Jijau seeks to make competitive examination preparation more accessible to students from economically disadvantaged backgrounds. The initiative focuses on creating opportunities for deserving aspirants who have the determination to pursue civil services but may lack access to organised coaching facilities.","With appropriate academic guidance and preparation support, candidates can develop a better understanding of the examination process and its requirements. The centres encourage disciplined study habits, consistent preparation and a deeper awareness of public administration and governance.","They also aim to build confidence among aspirants and motivate them to pursue their ambitions. By extending free UPSC and MPSC coaching support, Jijau works towards reducing educational barriers and encouraging greater participation in public service."]},{h:"Government Officers Created",p:["More than 4,000 dedicated students from Jijau’s free training academies have successfully cracked competitive exams and secured prestigious government positions.","This milestone reflects the opportunities created through sustained guidance, preparation, and support.","Call us: 9325877687","Beyond these achievements, the success of these candidates serves as an inspiration for other students aspiring to enter government services. Their journeys demonstrate the importance of consistent preparation, access to proper guidance and determination towards achieving academic and professional goals.","Through its free competitive examination training initiatives, Jijau seeks to make civil service preparation accessible to students from diverse economic backgrounds. The institution aims to encourage more young aspirants to explore opportunities in government administration and public service. Each successful candidate represents an opportunity to contribute to society through responsible public service and administration."]},{h:"Free Police and Army Pre-Recruitment Academies",p:["For many young aspirants, joining the police or armed forces is more than a career goal, it is an opportunity to serve the nation. However, access to proper training and guidance can often be a challenge.","To make these opportunities more accessible, Jijau Sanstha operates 36 free pre-recruitment training academies for aspiring police and army personnel.","With centres across locations including Zadpoli, Wada, Mokhada, Jawhar, Kasara, Murbad, Shahapur, Thane, Ratnagiri and Lanja, Jijau provides young candidates with the training and preparation support needed to pursue careers in uniformed services.","These academies aim to help candidates prepare for the physical fitness requirements, discipline and selection processes associated with police and military recruitment.","Through structured preparation and regular practice, aspiring candidates get an opportunity to develop their physical capabilities, confidence and readiness for recruitment examinations.","By providing free pre-recruitment training, Jijau encourages young people to pursue their aspirations of serving the nation and contributing to public safety and national security."]},{h:"Empowering Aspirants. Strengthening the Nation.",p:["8,000+ candidates have secured positions in the Maharashtra Police, Forest Department, Fire Service and Army.","150+ candidates have been selected for the Indian Army, Border Security Force (BSF) and Central Reserve Police Force (CRPF).","Call us: 70834 54777","Through its recruitment training initiatives, Jijau aims to help young aspirants turn their ambition of serving the nation into reality. These opportunities encourage youth to pursue careers in uniformed services with dedication, discipline and confidence.","The initiative seeks to make preparation support accessible to candidates who may face financial challenges in accessing private training. It also highlights the importance of physical fitness, perseverance and commitment throughout the recruitment journey.","Successful candidates become an inspiration for other young people from their communities. Their achievements reflect the value of consistent effort and access to the right guidance. By supporting aspiring candidates, Jijau continues to encourage youth participation in public service and national security."]},{h:"Free Jijau Computer classes and skills centres",p:["Access to education and practical skills can open doors to better opportunities. With this belief, Jijau Sanstha provides free computer education, MPSC examination guidance and library facilities in Konkan region.","At Wada, Jijau’s Industrial Training Institute (ITI) extends these opportunities further, offering computer education, MPSC training and library facilities, along with a range of vocational and skill-development courses.","Through these initiatives, Jijau aims to equip students and young people with essential knowledge, practical skills and learning resources to pursue their educational and career aspirations.","Learn today. Build skills. Shape a better Maharashtra.","These centres aim to make digital literacy and skill-based learning accessible to students and youth across the Konkan region.","By combining computer education with competitive examination guidance and vocational training, Jijau encourages learners to develop skills relevant to education and employment.","The initiative seeks to build confidence, promote self-reliance and help young people prepare for emerging opportunities."]}]},mr:{t:"करिअर आणि स्पर्धा परीक्षा",s:[{h:"गरिबीला तुमच्या महत्त्वाकांक्षेच्या आड कधीही येऊ देऊ नका. तुमच्या स्वप्नांसाठी संघर्ष करा, जिजाऊ तुमच्या पाठीशी आहे.",p:["प्रतिभा आणि महत्त्वाकांक्षा सर्वत्र असतात; मात्र योग्य मार्गदर्शन, संसाधने आणि अभ्यासासाठी आवश्यक सुविधा सर्वांनाच उपलब्ध होतात असे नाही. अनेक तरुणांसाठी आर्थिक अडचणी त्यांच्या आकांक्षा आणि उज्ज्वल भविष्याच्या वाटेत अडथळा ठरतात.","जिजाऊ संस्थेच्या माध्यमातून आम्ही मोफत अभ्यासिका, स्पर्धा परीक्षा पूर्वतयारी केंद्रे तसेच पोलीस व सैन्य भरतीपूर्व प्रशिक्षण अकॅडमी यांच्या माध्यमातून ही दरी भरून काढण्याचा प्रयत्न करत आहोत. या उपक्रमांमुळे सार्वजनिक सेवेत संधी मिळवू इच्छिणाऱ्या उमेदवारांना तयारीसाठी आवश्यक जागा, मार्गदर्शन आणि पाठबळ उपलब्ध होते."]},{h:"जिजाऊच्या मोफत अभ्यासिका",p:["प्रत्येक विद्यार्थ्याला अभ्यास आणि प्रगतीसाठी शांत व पोषक वातावरण मिळायला हवे. मात्र, अनेक विद्यार्थ्यांसाठी घरातील मर्यादित जागा आणि आजूबाजूचे विचलित करणारे वातावरण यामुळे एकाग्रतेने अभ्यास करणे कठीण होते.","ही उणीव भरून काढण्यासाठी जिजाऊ संस्था पालघर, ठाणे, रत्नागिरी आणि रायगड जिल्ह्यांमध्ये ५४ मोफत अभ्यासिका चालवते. या अभ्यासिकांमध्ये विद्यार्थ्यांना समर्पित अभ्यासाचे वातावरण उपलब्ध करून दिले जाते, जिथे ते ग्रंथालय शुल्काचा कोणताही भार न घेता अभ्यास करू शकतात, स्पर्धा परीक्षांची तयारी करू शकतात आणि आपल्या ध्येयपूर्तीसाठी प्रयत्न करू शकतात."]},{h:"मोफत जिजाऊ UPSC-MPSC प्रशिक्षण केंद्रे",p:["अनेक इच्छुक उमेदवारांचे नागरी सेवेत जाण्याचे स्वप्न दर्जेदार कोचिंगचा खर्च आणि योग्य मार्गदर्शनाअभावी अडते. पालघर, ठाणे आणि रत्नागिरीतील 54 मोफत UPSC-MPSC प्रशिक्षण केंद्रांद्वारे जिजाऊ संस्था ही दरी भरून काढू पाहते.","ही केंद्रे इच्छुक उमेदवारांना मार्गदर्शन व तयारीसाठी साहाय्य देतात, जेणेकरून ते लोकसेवेत करिअर करून समाजासाठी योगदान देऊ शकतील.","या केंद्रांतून जिजाऊ आर्थिकदृष्ट्या दुर्बल घटकांतील विद्यार्थ्यांना स्पर्धा परीक्षांची तयारी सुलभ करू इच्छिते. नागरी सेवेसाठी जिद्द असूनही उत्कृष्ट कोचिंग न मिळणाऱ्या पात्र उमेदवारांसाठी संधी निर्माण करण्यावर उपक्रमाचा भर आहे.","योग्य शैक्षणिक मार्गदर्शन व तयारीच्या साहाय्याने उमेदवारांना परीक्षा प्रक्रिया आणि तिच्या गरजा अधिक चांगल्या समजतात. केंद्रे शिस्तबद्ध अभ्यास, सातत्यपूर्ण तयारी आणि सार्वजनिक प्रशासन व शासनाची सखोल जाणीव वाढवतात.","उमेदवारांमध्ये आत्मविश्वास निर्माण करून त्यांना ध्येयपूर्तीसाठी प्रेरित करणे हाही उद्देश आहे. मोफत UPSC व MPSC कोचिंगद्वारे जिजाऊ विद्यार्थ्यांचे शैक्षणिक अडथळे कमी करून लोकसेवेतील सहभाग वाढवण्यासाठी कार्यरत आहे."]},{h:"घडलेले शासकीय अधिकारी",p:["जिजाऊच्या मोफत प्रशिक्षण अकादमींमधील 4,000 हून अधिक जिद्दी विद्यार्थ्यांनी स्पर्धा परीक्षा उत्तीर्ण करून प्रतिष्ठित सरकारी पदे मिळवली आहेत.","सततच्या मार्गदर्शन, तयारी आणि साहाय्यातून निर्माण झालेल्या संधी या टप्प्यातून दिसतात.","कॉल करा: 9325877687","या यशापलीकडे, या उमेदवारांचे यश सरकारी सेवेत जाऊ इच्छिणाऱ्या इतर विद्यार्थ्यांना प्रेरणा देते. त्यांचा प्रवास सातत्यपूर्ण तयारी, योग्य मार्गदर्शन आणि शैक्षणिक व व्यावसायिक ध्येयांसाठीच्या जिद्दीचे महत्त्व दाखवतो.","मोफत स्पर्धा परीक्षा प्रशिक्षणातून जिजाऊ विविध आर्थिक स्तरांतील विद्यार्थ्यांसाठी नागरी सेवा तयारी सुलभ करू इच्छिते. अधिकाधिक तरुणांनी शासकीय प्रशासन व लोकसेवेतील संधी शोधाव्यात, हा संस्थेचा हेतू आहे. प्रत्येक यशस्वी उमेदवाराने प्रामाणिक लोकसेवेतून समाजासाठी योगदान द्यावे, हे जिजाऊचे स्वप्न आहे."]},{h:"मोफत पोलीस व सैन्य भरतीपूर्व प्रशिक्षण अकादमी",p:["अनेक युवक-युवतींसाठी पोलीस किंवा सशस्त्र दलात भरती होणे हे केवळ करिअरचे ध्येय नाही, तर देशसेवेची संधी आहे. मात्र योग्य प्रशिक्षण व मार्गदर्शन मिळणे अनेकदा आव्हान ठरते.","या संधी सुलभ करण्यासाठी जिजाऊ संस्था पोलीस व सैन्यभरतीच्या उमेदवारांसाठी 36 मोफत भरतीपूर्व प्रशिक्षण अकादमी चालवते.","झडपोली, वाडा, मोखाडा, जव्हार, कसारा, मुरबाड, शहापूर, ठाणे, रत्नागिरी आणि लांजा यांसह विविध ठिकाणच्या केंद्रांतून जिजाऊ तरुणांना गणवेशधारी सेवांतील करिअरसाठी आवश्यक प्रशिक्षण व तयारीचसाठी साहाय्य करते.","पोलीस व सैन्य भरतीशी निगडित शारीरिक क्षमता, शिस्त आणि निवड प्रक्रियेची तयारी करण्यास उमेदवारांना मदत करणे हा या अकादमींचा उद्देश आहे.","नियोजित तयारी आणि नियमित सरावातून उमेदवारांना शारीरिक क्षमता, आत्मविश्वास आणि भरती परीक्षांसाठी सज्ज होण्याची संधी मिळते.","मोफत भरतीपूर्व प्रशिक्षण देऊन जिजाऊ तरुणांना देशसेवा तसेच सार्वजनिक सुरक्षा व राष्ट्रीय सुरक्षेत योगदान देण्याच्या आकांक्षा पूर्ण करण्यास प्रोत्साहन देते."]},{h:"उमेदवार सक्षम. राष्ट्र बळकट.",p:["8,000+ उमेदवार महाराष्ट्र पोलीस, वन विभाग, अग्निशमन सेवा आणि सैन्यात दाखल झाले आहेत.","150+ उमेदवारांची भारतीय सैन्य, सीमा सुरक्षा दल (BSF) आणि केंद्रीय राखीव पोलीस दल (CRPF) मध्ये निवड झाली आहे.","कॉल करा: 70834 54777","भरती प्रशिक्षण उपक्रमांतून जिजाऊ तरुणांना देशसेवेची महत्त्वाकांक्षा प्रत्यक्षात आणण्यास मदत करते. या संधी युवकांना निष्ठा, शिस्त आणि आत्मविश्वासाने गणवेशधारी सेवांत करिअर करण्यास प्रोत्साहित करतात.","खासगी प्रशिक्षण घेताना आर्थिक अडचणी येणाऱ्या उमेदवारांना तयारीचे साहाय्य सुलभ करणे हा उपक्रमाचा हेतू आहे. भरतीच्या प्रवासात शारीरिक तंदुरुस्ती, चिकाटी आणि देशाप्रती बांधिलकीचे महत्त्वही अधोरेखित होण्यास मदत होते.","यशस्वी उमेदवार समाजातील इतर तरुणांसाठी प्रेरणा ठरतात. त्यांना यश हे सातत्यपूर्ण प्रयत्न आणि योग्य मार्गदर्शनामुळेच मिळालेले असते. इच्छुकांना साहाय्य करून जिजाऊ तरुणांचा लोकसेवा व राष्ट्रीय सुरक्षेतील सहभाग वाढवत आहे."]},{h:"मोफत जिजाऊ कॉम्प्युटर वर्ग व कौशल्य केंद्रे",p:["शिक्षण आणि व्यावहारिक कौशल्यांमुळे चांगल्या संधींची दारे उघडतात. याच विश्वासाने जिजाऊ संस्था कोकणात मोफत कॉम्प्युटर शिक्षण, MPSC परीक्षा मार्गदर्शन आणि ग्रंथालय सुविधा मोफत पुरविते.","वाडा येथील जिजाऊच्या औद्योगिक प्रशिक्षण संस्थेत (ITI) कॉम्प्युटर शिक्षण, MPSC प्रशिक्षण, ग्रंथालय तसेच विविध व्यावसायिक व कौशल्य विकास अभ्यासक्रमांद्वारे या संधी आणखी विस्तारल्या आहेत.","या उपक्रमांतून जिजाऊ विद्यार्थी व तरुणांना शैक्षणिक व करिअर घडविण्यासाठी आवश्यक ज्ञान, व्यावहारिक कौशल्ये आणि शिक्षण साधने मोफत उपलब्ध करून देत आहे.","आज शिका. कौशल्ये घडवा. उत्तम महाराष्ट्र घडवा.","कोकण विभागातील विद्यार्थी व तरुणांपर्यंत डिजिटल साक्षरता आणि कौशल्याधारित शिक्षण पोहोचवणे हा या केंद्रांचा उद्देश आहे.","कॉम्प्युटर शिक्षण, स्पर्धा परीक्षा मार्गदर्शन आणि व्यावसायिक प्रशिक्षण एकत्र देऊन जिजाऊ शिक्षार्थ्यांना शिक्षण व रोजगाराशी संबंधित कौशल्ये विकसित करण्यास प्रोत्साहन देते.","आत्मविश्वास वाढवणे, स्वावलंबनाला चालना देणे आणि तरुणांना उदयोन्मुख संधींसाठी तयार करणे हा उपक्रमाचा हेतू आहे."]}]}},women:{en:{t:"Women Empowerment",s:[{h:"Empowered Women. Stronger Families. A Progressive Maharashtra.",p:["When women have access to the right skills, resources and opportunities, they can transform not only their own lives but also the future of their families and communities.","Jijau Sanstha works to strengthen women’s economic independence by providing free skill-development training, livelihood tools and support for self-employment. Through these initiatives, women are encouraged to turn their abilities into sustainable sources of income and build a future on their own terms."]},{h:"Turning Potential into Opportunity!",p:["Jijau has provided free employment-oriented training to more than 1 lakh women, helping them develop practical skills and explore avenues for self-employment.","More than 80,000 women are associated with self-help groups (SHGs), creating opportunities for collective participation, skill development and economic independence.","Free training programmes include:"],l:["Mehendi application","Beauty parlour skills","Personality development","Cake making","Aari Work","Cloth Sewing & more"]},{h:"Free Tools for Livelihood",p:["To help women put their skills into practice and establish independent livelihoods, Jijau has distributed essential equipment for free, including:"],l:["2,900+ sewing machines to women in need","2,700+ flour mills (Gharghantis) to women in need","16+ leaf-plate (Patravali) making machines"],p2:["These resources help women explore home-based enterprises and income-generating activities.","By providing these livelihood tools, Jijau aims to reduce the initial financial barriers faced by women who wish to become self-reliant. The initiative encourages entrepreneurship, economic independence and greater financial stability for women and their families."]},{h:"Honouring Women Who Serve!",p:["The dedication of women working at the grassroots deserves recognition and appreciation. Every year, Jijau honours 10,000+ ASHA workers, healthcare workers and women police personnel by presenting them with Paithani sarees as a token of gratitude for their service to society.","Recognising their contribution. Respecting their dedication. Celebrating their service.","Through this initiative, Jijau seeks to acknowledge the important role women play in strengthening community welfare and public services. Their commitment, hard work and dedication make a meaningful difference in the lives of countless people. This gesture of appreciation reflects the institution’s respect for their contribution and the valuable responsibilities they carry out every day."]},{h:"Looking ahead",p:["Discover Jijau’s women empowerment initiatives and opportunities.","Call us on: 9046635111"]}]},mr:{t:"महिला सक्षमीकरण",s:[{h:"सक्षम महिला. सशक्त कुटुंबे. प्रगत महाराष्ट्र.",p:["महिलांना योग्य कौशल्ये, संसाधने आणि संधी उपलब्ध झाल्यास त्या केवळ स्वतःचे जीवनच नव्हे, तर आपल्या कुटुंबाचे आणि समाजाचे भविष्यही बदलू शकतात.","जिजाऊ संस्था महिलांना मोफत कौशल्य विकास प्रशिक्षण, उपजीविकेसाठी आवश्यक साधने आणि स्वयंरोजगारासाठी सहाय्य उपलब्ध करून देत त्यांचे आर्थिक स्वावलंबन बळकट करण्यासाठी कार्यरत आहे. या उपक्रमांद्वारे महिलांना आपल्या कौशल्यांचे शाश्वत उत्पन्नाच्या साधनांमध्ये रूपांतर करण्यासाठी आणि स्वतःच्या अटींवर भविष्य घडविण्यासाठी प्रोत्साहित केले जाते."]},{h:"क्षमतेचे संधीत रूपांतर!",p:["जिजाऊने १ लाखांहून अधिक महिलांना मोफत रोजगाराभिमुख प्रशिक्षण दिले आहे. यामुळे त्यांना व्यावहारिक कौशल्ये विकसित करण्यास आणि स्वयंरोजगाराच्या संधी शोधण्यास मदत झाली आहे.","८०,००० हून अधिक महिला बचत गटांशी (SHGs) जोडल्या गेल्या आहेत. यामुळे सामूहिक सहभाग, कौशल्य विकास आणि आर्थिक स्वावलंबनाच्या संधी निर्माण होत आहेत.","मोफत प्रशिक्षण कार्यक्रमांमध्ये समाविष्ट आहेत:"],l:["मेहंदी काढणे","ब्युटी पार्लर कौशल्ये","व्यक्तिमत्त्व विकास","केक बनविणे","आरी वर्क","शिवणकाम आणि इतर कौशल्ये"]},{h:"उपजीविकेसाठी मोफत साधने",p:["महिलांना कौशल्ये प्रत्यक्षात आणता यावीत आणि स्वतंत्र उपजीविका उभी करता यावी, यासाठी जिजाऊने आवश्यक साधने मोफत वाटली आहेत, जसे की:"],l:["2,900+ गरजू महिलांना शिलाई मशीन","2,700+ गरजू महिलांना घरघंटी","16+ पत्रावळी बनवण्याची यंत्रे"],p2:["महिलांना घरगुती उद्योग व उत्पन्न मिळवून देणारे अन्य उद्योग शोधण्यास ही साधने मदत करतात.","ही उपजीविका मिळवून देणारी साधने देऊन आत्मनिर्भर होऊ इच्छिणाऱ्या महिलांच्या सुरुवातीच्या आर्थिक अडचणी कमी करणे हे जिजाऊचे ध्येय आहे. हे उपक्रम उद्योजकता, आर्थिक स्वावलंबन आणि महिला व कुटुंबांच्या आर्थिक स्थैर्याला चालना देत आहेत."]},{h:"सेवा करणाऱ्या महिलांचा सन्मान",p:["तळागाळात काम करणाऱ्या महिलांचे समर्पण कौतुकास पात्र आहे. जिजाऊ दरवर्षी 10,000+ आशा सेविका, आरोग्य कर्मचारी आणि महिला पोलिसांना समाजसेवेबद्दल कृतज्ञता म्हणून पैठणी साडी देऊन सन्मानित करते.","महिलांच्या योगदानाचा गौरव. समर्पणाचा आदर. सेवेचा उत्सव.","या उपक्रमातून समाजकल्याण आणि सार्वजनिक सेवा बळकट करण्यात महिलांच्या महत्त्वाच्या भूमिकेची जिजाऊ दखल घेते. त्यांची निष्ठा, कष्ट आणि समर्पण असंख्य लोकांच्या आयुष्यात फरक घडवतात. या कौतुक सोहळ्याच्या मध्यमातून महिलांच्या योगदानाबद्दल आणि त्या रोज पार पाडत असलेल्या मौल्यवान जबाबदाऱ्यांबद्दल जिजाऊ संस्था त्यांना सलाम करते!"]},{h:"भविष्यातील वाटचाल",p:["जिजाऊतर्फे महिला सक्षमीकरणासाठी राबविण्यात येणाऱ्या उपक्रमांची आणि उपलब्ध संधींची माहिती जाणून घ्या.","Call us on: 9046635111"]}]}},farming:{en:{t:"Agriculture",s:[{h:"Supporting Farmers, Strengthening Rural Livelihoods",p:["For farming families in remote regions, uncertain rainfall, limited market access and seasonal income can make agriculture challenging. Jijau Sanstha works to support farmers through free guidance on agricultural practices and allied activities, helping them explore additional sources of income, make better use of available resources and strengthen their livelihoods.","Stronger Farms. Sustainable Livelihoods. A Prosperous Rural Maharashtra."]},{h:"Areas of Guidance",p:["Jijau provides free guidance across various agricultural and allied sectors, including:"],l:["Dairy Farming: Exploring opportunities to generate supplementary income through dairy activities.","Vegetable Cultivation: Encouraging vegetable cultivation and better utilisation of available farmland.","Animal Husbandry: Guidance on livestock care and allied farming activities.","Year-Round Farming: Exploring cultivation practices that can support agricultural activity across different seasons.","Poultry Farming: Promoting poultry as an additional livelihood opportunity.","Agricultural Development: Guidance on improving farming practices and making productive use of available agricultural resources."]},{h:"Looking ahead",p:["Looking to explore new opportunities for your farm or farming family?","Call us on: 9921892219"]}]},mr:{t:"कृषी",s:[{h:"शेतकऱ्यांना पाठबळ, ग्रामीण उपजीविका अधिक सक्षम",p:["दुर्गम भागांतील शेतकरी कुटुंबांसाठी अनिश्चित पाऊस, बाजारपेठेपर्यंत मर्यादित पोहोच आणि हंगामी उत्पन्न यांमुळे शेती करणे आव्हानात्मक ठरू शकते. जिजाऊ संस्था शेतीविषयक पद्धती आणि संलग्न उपक्रमांबाबत मोफत मार्गदर्शन करून शेतकऱ्यांना सहकार्य करते. यामुळे त्यांना उत्पन्नाचे अतिरिक्त स्रोत शोधण्यास, उपलब्ध संसाधनांचा अधिक चांगल्या प्रकारे वापर करण्यास आणि आपली उपजीविका अधिक सक्षम करण्यास मदत होते.","सक्षम शेती. शाश्वत उपजीविका. समृद्ध ग्रामीण महाराष्ट्र"]},{h:"मोफत मार्गदर्शनाची क्षेत्रे",p:["जिजाऊ शेती व संलग्न क्षेत्रांत मोफत मार्गदर्शन देते, ज्यामुळे शेतकरी उपजीविका बळकट करण्याच्या आणि उपलब्ध संसाधनांचा चांगला वापर करून संधी शोधू शकतात. मुख्य क्षेत्रे:"],l:["दुग्धव्यवसाय: दुग्ध उपक्रमांतून पूरक उत्पन्नाच्या संधींबद्दल मार्गदर्शन.","भाजीपाला लागवड: भाजीपाला लागवड आणि उपलब्ध जमिनीचा चांगला वापर करण्यासाठी प्रोत्साहन.","पशुपालन: पशुधनाची काळजी आणि संलग्न शेती उपक्रमांचे मार्गदर्शन.","बारमाही शेती: विविध हंगामांत शेती चालू ठेवणाऱ्या लागवड पद्धतींबद्दल मार्गदर्शन.","कुक्कुटपालन: कुक्कुटपालनाला अतिरिक्त उपजीविकेची संधी म्हणून चालना.","कृषी विकास: शेती पद्धती सुधारणे आणि उपलब्ध कृषी संसाधनांचा उत्पादक वापर यावर मार्गदर्शन."],p2:["या उपक्रमांतून जिजाऊ शेतकऱ्यांना, विशेषतः अतिरिक्त उत्पन्न शोधणाऱ्यांना, शेतीविषयक ज्ञान आणि व्यावहारिक मार्गदर्शन सुलभ करू इच्छिते. पारंपरिक शेतीला पूरक व उपजीविकेत विविधता आणणारे जोडव्यवसाय शोधण्यास उपक्रम प्रोत्साहन देतो.","विविध शेती पद्धती समजल्यास शेतकऱ्यांना आपली जमीन, संसाधने आणि स्थानिक परिस्थितीला साजेशा संधी ओळखता येतात. दुग्धव्यवसाय, कुक्कुटपालन, भाजीपाला आणि पशुपालनातील मार्गदर्शन ग्रामीण विकासाला चालना देत आहे. उपलब्ध संधींबाबत जागरूकता वाढवून जिजाऊ सुजाण शेतीनिर्णयांना साहाय्य करू इच्छिते.","या प्रयत्नांचा उद्देश शेतकऱ्यांचा आत्मविश्वास वाढवणे, स्वावलंबनाला प्रोत्साहन देणे आणि शाश्वत उपजीविकेच्या संधी निर्माण करणे आहे. शेतकरी कुटुंबांना साहाय्य आणि ग्रामीण समाजाच्या आर्थिक विकासात योगदान देण्यावर जिजाऊ संस्थेचा भर आहे."]},{h:"भविष्यातील वाटचाल",p:["आपल्या शेतीसाठी किंवा शेतकरी कुटुंबासाठी नव्या संधींचा शोध घेत आहात का?","Call us on: 9921892219"]}]}},about:{en:{t:"Who We Are",s:[{h:"An ‘aadharvad’ for the downtrodden community",p:["We are an educational, public health care, and social welfare organisation working in the Palghar, Raigad, Thane, Ratnagiri & Sindhudurg districts of Maharashtra. Our work covers education, healthcare, careers and competitive-exam preparation, women’s empowerment, and agriculture guidance.","In Marathi, an aadharvad is a banyan tree: a place of shelter and support. It is how we think of our role. Our free schools, hospitals, clinics, libraries and academies are built to be places where families can turn when cost or distance would otherwise keep help out of reach."]},{h:"What Anchors Our Mission",p:["Education for every child. Healthcare for every life. Opportunities for every individual."]},{h:"What Makes Jijau Sanstha Different?",p:["At Jijau Shaikshanik & Samajik Sanstha, we believe that financial hardship or geographical barriers should never stand in the way of education, healthcare or livelihood opportunities. Our integrated approach brings essential services closer to underserved, rural and tribal communities across the Konkan region. By connecting education, healthcare, career development and livelihood support, we work to help individuals and families build healthier, more secure and self-reliant futures."]},{h:"An Aadharvad of Support",p:["In many remote communities, access to essential services can be limited by distance and financial constraints. Jijau strives to bridge this gap through free schools, hospitals, clinics, libraries and training centres. Like an aadharvad, a banyan tree that offers shelter and support, we aim to provide individuals and families with a dependable place to turn when they need education, medical care or guidance."]},{h:"Progress That Reaches Generations",p:["Meaningful social change goes beyond helping individuals in the present; it creates opportunities for families and communities to move forward. A child's education can open doors to a better future, a woman's skills can strengthen household income, and access to healthcare can bring greater security to families. Through its initiatives, Jijau works to create opportunities that contribute to long-term community development and self-reliance."]},{h:"Connected Programmes. Comprehensive Support.",p:["Every community has different needs, and lasting development requires more than a single intervention. Jijau brings together free education, medical care, competitive-exam preparation, women's skill development and agricultural guidance through interconnected initiatives. This approach supports people at different stages of life - from children and young aspirants to women and farming families, helping them access the resources and opportunities they need to progress."]}]},mr:{t:"आम्ही कोण आहोत",s:[{h:"वंचित समुदायांसाठी एक आधारवड",p:["आम्ही महाराष्ट्रातील पालघर, रायगड, ठाणे, रत्नागिरी आणि सिंधुदुर्ग या जिल्ह्यांमध्ये कार्यरत असलेली शैक्षणिक, सार्वजनिक आरोग्यसेवा आणि सामाजिक कल्याण क्षेत्रातील संस्था आहोत. आमच्या कार्यामध्ये मोफत शिक्षण, आरोग्यसेवा, करिअर व स्पर्धा परीक्षा पूर्वतयारी, महिला सक्षमीकरण आणि कृषीविषयक मार्गदर्शन यांचा समावेश आहे.","मराठीमध्ये ‘आधारवड’ म्हणजे सावली आणि आधार देणारा वटवृक्ष. आम्ही आमच्या भूमिकेकडे याच दृष्टिकोनातून पाहतो. आमच्या मोफत शाळा, रुग्णालये, दवाखाने, अभ्यासिका आणि प्रशिक्षण अकॅडमी अशा स्वरूपात उभारण्यात आल्या आहेत, जिथे आर्थिक अडचणी किंवा लांबचे अंतर यांमुळे मदत मिळणे कठीण ठरणाऱ्या कुटुंबांना आधार मिळतो."]},{h:"आमच्या ध्येयाचा आधार",p:["प्रत्येक बालकाला शिक्षण. प्रत्येक जीवाला आरोग्यसेवा. प्रत्येक व्यक्तीला संधी.","ही जिजाऊ शैक्षणिक व सामाजिक संस्थेच्या कार्याच्या केंद्रस्थानी असलेल्या तीन प्रमुख बांधिलकी आहेत. मोफत सेवा आणि दुर्गम व आदिवासी समुदायांपर्यंत पोहोचणाऱ्या उपक्रमांच्या माध्यमातून आर्थिक अडचणी किंवा भौगोलिक मर्यादा प्रगतीच्या आड येऊ नयेत, यासाठी आम्ही प्रयत्नशील आहोत."]},{h:"जिजाऊ संस्थेचे वेगळेपण काय?",p:["जिजाऊ शैक्षणिक व सामाजिक संस्थेला असा विश्वास आहे की आर्थिक अडचणी किंवा भौगोलिक मर्यादांमुळे शिक्षण, आरोग्यसेवा किंवा उपजीविकेच्या संधींपासून कोणीही वंचित राहू नये. आमचा एकात्मिक दृष्टिकोन कोकणातील वंचित, ग्रामीण आणि आदिवासी समुदायांपर्यंत अत्यावश्यक सेवा पोहोचवतो. शिक्षण, आरोग्यसेवा, करिअर विकास आणि उपजीविकेसाठीच्या सहाय्याची सांगड घालून व्यक्ती आणि कुटुंबांना अधिक निरोगी, सुरक्षित आणि स्वावलंबी भविष्य घडविण्यासाठी आम्ही प्रयत्न करतो."]},{h:"आधार आणि सहकार्याचा आधारवड",p:["अनेक दुर्गम समुदायांमध्ये अंतर आणि आर्थिक मर्यादांमुळे अत्यावश्यक सेवांपर्यंत पोहोचणे कठीण असते. मोफत शाळा, रुग्णालये, दवाखाने, अभ्यासिका आणि प्रशिक्षण केंद्रांच्या माध्यमातून जिजाऊ ही दरी कमी करण्याचा प्रयत्न करते. सावली आणि आधार देणाऱ्या वटवृक्षाप्रमाणे, शिक्षण, वैद्यकीय सेवा किंवा मार्गदर्शनाची गरज असताना व्यक्ती आणि कुटुंबांना विश्वासाने आधार घेता येईल असे ठिकाण उपलब्ध करून देणे हे आमचे उद्दिष्ट आहे."]},{h:"पिढ्यान्‌पिढ्यांपर्यंत पोहोचणारी प्रगती",p:["अर्थपूर्ण सामाजिक परिवर्तन म्हणजे केवळ वर्तमानात व्यक्तींना मदत करणे नव्हे, तर कुटुंबे आणि समुदायांना पुढे जाण्यासाठी संधी निर्माण करणे होय. मुलाचे शिक्षण उज्ज्वल भविष्याची दारे उघडू शकते, महिलेची कौशल्ये कुटुंबाच्या उत्पन्नाला बळ देऊ शकतात आणि आरोग्यसेवेची उपलब्धता कुटुंबांना अधिक सुरक्षितता देऊ शकते. आपल्या उपक्रमांच्या माध्यमातून दीर्घकालीन सामुदायिक विकास आणि स्वावलंबनाला हातभार लावणाऱ्या संधी निर्माण करण्यासाठी जिजाऊ कार्यरत आहे."]},{h:"परस्परपूरक उपक्रम. सर्वांगीण सहकार्य.",p:["प्रत्येक समुदायाच्या गरजा वेगवेगळ्या असतात आणि शाश्वत विकासासाठी केवळ एका उपक्रमापेक्षा अधिक व्यापक प्रयत्नांची आवश्यकता असते. जिजाऊ मोफत शिक्षण, वैद्यकीय सेवा, स्पर्धा परीक्षा पूर्वतयारी, महिला कौशल्य विकास आणि कृषीविषयक मार्गदर्शन अशा परस्परपूरक उपक्रमांची सांगड घालते. या दृष्टिकोनातून बालकांपासून ते स्पर्धा परीक्षांची तयारी करणाऱ्या तरुणांपर्यंत, महिला आणि शेतकरी कुटुंबांपर्यंत जीवनाच्या विविध टप्प्यांवर आवश्यक संसाधने आणि प्रगतीच्या संधी पोहोचविण्यास मदत होते."]}]}}},photos:[["heal3","health",1.5],["heal4","health",1.5],["heal7","health",1.5],["heal8","health",1.5],["heal9","health",1.5],["heal10","health",1.5],["heal11","health",1.5],["heal12","health",1.5],["heal13","health",1.5],["heal14","health",1.5],["heal15","health",1.5],["heal16","health",1.5],["heal17","health",1.5],["heal19","health",1.5],["heal20","health",1.5],["heal21","health",1.5],["heal22","health",1.33],["heal23","health",1.78],["heal24","health",1.78],["heal25","health",1.78],["heal26","health",1.78],["heal27","health",1.78],["heal28","health",.75],["heal29","health",.75],["heal30","health",.75],["heal31","health",.75],["heal32","health",1.33],["heal33","health",.75],["heal34","health",.75],["heal35","health",1.78],["heal36","health",.75],["heal37","health",.75],["heal38","health",.75],["heal39","health",1.78],["heal40","health",.75],["heal41","health",.75],["heal42","health",1.78],["heal43","health",1.78],["heal44","health",1.78],["heal45","health",1.78],["heal46","health",.75],["heal47","health",.75],["heal48","health",1.78],["heal49","health",1.78],["heal50","health",1.78],["heal51","health",.75],["heal52","health",1.78],["heal53","health",.75],["heal54","health",1.33],["heal55","health",1.78],["heal58","health",1.78],["heal59","health",1.78],["heal61","health",1.78],["heal62","health",1.33],["heal63","health",1.78],["heal65","health",.75],["heal66","health",1.78],["heal67","health",.75],["heal69","health",.75],["heal70","health",1.78],["heal71","health",.75],["heal72","health",.75],["heal73","health",1.78],["heal74","health",1.78],["heal75","health",1.78],["heal76","health",1.78],["heal80","health",1.78],["heal81","health",1.78],["heal82","health",1.78],["heal86","health",1.78],["educ0","education",1.5],["educ1","education",1.5],["educ2","education",1.5],["educ3","education",1.78],["educ4","education",1.78],["educ5","education",1.78],["educ6","education",1.78],["educ7","education",1.78],["educ8","education",1.78],["educ9","education",1.78],["educ10","education",1.78],["educ11","education",1.78],["educ12","education",1.78],["educ13","education",1.78],["educ14","education",1.78],["educ15","education",1.5],["educ16","education",1.5],["educ17","education",1.5],["educ18","education",1.5],["educ19","education",1.5],["educ20","education",1.5],["educ21","education",1.5],["educ22","education",1.5],["educ23","education",1.5],["educ24","education",1.5],["educ25","education",1.5],["educ26","education",1.27],["educ27","education",1.33],["educ28","education",1.33],["educ29","education",1.33],["educ30","education",1.78],["educ31","education",1.78],["educ32","education",2.23],["educ33","education",2.23],["educ34","education",2.21],["educ35","education",1.78],["educ36","education",1.78],["educ37","education",1.78],["educ38","education",1.78],["educ39","education",1.78],["educ40","education",1.78],["educ41","education",1.78],["educ42","education",1.78],["educ43","education",1.78],["educ44","education",1.78],["educ45","education",1.78],["educ46","education",1.78],["educ47","education",1.78],["educ48","education",1.78],["wome0","women",1.33],["wome1","women",1.33],["wome2","women",1.33],["wome3","women",1.33],["wome4","women",1.33],["wome5","women",1.78],["wome6","women",1.51],["wome7","women",1.5],["wome8","women",1.51],["wome9","women",1.33],["wome10","women",1.67],["wome11","women",1.67],["wome12","women",2.06],["wome13","women",1.5],["wome14","women",1.5],["wome16","women",2.16],["wome17","women",2.06],["wome18","women",1.78],["wome19","women",1.78],["wome20","women",1.78],["wome21","women",1.78],["wome22","women",1.78],["wome23","women",1.78],["wome24","women",1.77],["wome26","women",1.33],["wome28","women",1.33],["wome29","women",1.33],["wome30","women",.75],["wome31","women",2.23],["wome32","women",2.23],["wome33","women",1.33],["wome34","women",2.23],["care0","careers",1.5],["care1","careers",1.5],["care2","careers",1.5],["care3","careers",1.5],["care4","careers",1.5],["care5","careers",1.5],["care6","careers",1.5],["care7","careers",1.5],["care8","careers",1.5],["care9","careers",1.5],["care10","careers",1.5],["care11","careers",1.5],["care12","careers",1.5],["care13","careers",1.5],["care14","careers",1.5],["care15","careers",1.5],["care16","careers",1.5],["care17","careers",1.33],["care18","careers",1.33],["care19","careers",1.33],["care20","careers",1.78],["care21","careers",1.78],["care22","careers",1.33],["care23","careers",1.78],["care24","careers",1.78],["care25","careers",1.5],["care26","careers",1.33],["agri0","farming",2.22],["agri1","farming",2.22],["agri2","farming",2.22],["agri3","farming",2.22],["agri4","farming",2.22],["agri5","farming",2.22],["agri6","farming",2.22],["agri7","farming",2.22],["agri8","farming",2.22],["agri9","farming",2.22],["agri10","farming",2.22],["agri11","farming",2.22],["agri12","farming",1.33],["agri13","farming",1.33],["agri14","farming",2.22],["agri15","farming",1.33],["misc12","community",1.33],["misc13","community",1.33],["misc14","community",1.33],["gal0","community",1.5],["gal1","community",1.5],["gal2","community",1.5],["gal3","community",1.5],["gal4","community",1.5],["gal5","community",1.5],["gal6","community",1.5],["gal7","community",1.5],["gal8","community",1.5],["gal9","community",1.5],["gal10","community",1.5],["gal11","community",1.5],["gal12","community",1.33],["gal13","community",1.33],["gal14","community",1.33],["gal16","community",1.51],["gal17","community",1.51],["gal18","community",1.51],["gal19","community",1.5],["gal20","community",2.11],["gal21","community",1.41],["gal22","community",1.5],["gal23","community",1.66],["gal24","community",1.5],["gal25","community",1.5],["gal26","community",1.33],["gal27","community",1.33],["gal28","community",2.11],["gal29","community",2.23],["gal30","community",1.78],["gal31","community",.56],["gal32","community",1.33],["gal34","community",2.23],["gal35","community",2.22],["gal36","community",2.22],["gal37","community",2.4],["gal38","community",1.33],["gal39","community",1.33],["gal40","community",1.5],["gal41","community",1.33],["gal42","community",1.33],["gal43","community",2.22],["gal44","community",2.22],["gal45","community",1.33],["gal46","community",2.22],["gal47","community",1.5],["gal48","community",1.33],["gal49","community",1.5],["gal50","community",2.22],["gal52","community",1.78],["gal53","community",2.22],["gal54","community",1],["gal55","community",2.22],["gal56","community",.75],["gal57","community",1.33],["gal58","community",1.78],["gal59","community",2.22],["gal60","community",.45],["gal61","community",1.33],["gal62","community",1.33],["gal63","community",1.33],["gal64","community",1.33],["gal65","community",.76],["gal66","community",.75],["gal67","community",1.33],["gal68","community",1.33],["gal70","community",1.33],["gal71","community",1.33],["gal72","community",1.33],["gal73","community",1.33],["gal74","community",1.33],["gal75","community",1.33],["gal76","community",1.33],["gal77","community",1.33],["gal78","community",1.5],["gal79","community",1.33],["gal80","community",1.33],["gal81","community",1.5],["gal82","community",1.5],["gal83","community",1.33],["gal84","community",1.33],["gal85","community",1],["gal86","community",1.33],["gal87","community",2.22],["gal88","community",1.33],["gal89","community",.75],["gal90","community",1.5],["gal91","community",1.78],["gal92","community",1.33],["gal93","community",1],["gal94","community",1.33],["gal95","community",1.78],["gal96","community",1.78],["gal97","community",1.33],["gal98","community",1.78],["gal99","community",2.17],["gal100","community",1.33],["gal101","community",.75],["gal102","community",.75],["gal103","community",.75],["gal104","community",.75],["gal105","community",.75],["gal106","community",1.33],["gal107","community",1.33],["gal108","community",1.78],["gal109","community",1.78],["gal110","community",1.33],["gal111","community",1.33],["gal112","community",1.33],["gal113","community",1.33],["gal114","community",1.33],["gal115","community",1.33],["gal116","community",1.33],["gal117","community",1.33],["gal118","community",.46],["gal119","community",.75],["gal120","community",2.2],["gal121","community",.45],["gal122","community",1.78],["gal123","community",1.33],["gal124","community",1.78],["gal125","community",1.33],["gal126","community",1.33],["gal127","community",1.33],["gal128","community",1.33],["gal129","community",1.33],["gal130","community",1.33],["gal131","community",1.33],["gal132","community",1.33],["gal133","community",1.33],["gal134","community",1.33],["gal135","community",1.33],["gal136","community",1.33],["gal137","community",1.33],["gal138","community",1.78],["gal139","community",1.78],["gal140","community",1.78],["gal141","community",1.78],["gal142","community",1.78],["gal143","community",1.78],["gal144","community",1.41],["gal145","community",1.33],["gal147","community",1.23],["gal148","community",1.33],["gal149","community",1.9],["gal150","community",1.33],["gal152","community",1.33],["gal153","community",2.23],["gal154","community",2.22],["gal155","community",1.33],["gal156","community",1.33],["gal157","community",1.33],["gal158","community",1.33],["gal159","community",1.33],["gal160","community",1.33],["gal161","community",1.33],["gal162","community",1.33],["gal163","community",1.33],["gal164","community",1.33],["gal165","community",1.33],["gal166","community",1.33],["gal167","community",1.33],["gal168","community",1.33],["gal169","community",2.17],["gal170","community",2.17],["gal171","community",1.78],["gal172","community",1.78],["gal173","community",1.78],["gal174","community",1.78],["gal175","community",1.33],["gal176","community",1.33],["gal177","community",1.33],["gal178","community",1.33],["gal179","community",2.44],["gal180","community",2.45],["gal181","community",1.33],["gal182","community",1.33],["gal183","community",1.33],["gal184","community",1.33],["gal185","community",1.78],["gal186","community",1.33],["gal187","community",.75],["gal188","community",1.33],["gal189","community",2.22],["gal190","community",.75],["gal191","community",2.22],["gal192","community",.75],["gal193","community",1.78],["gal194","community",2.22],["gal195","community",1.33],["gal196","community",2.22],["gal197","community",.75],["gal198","community",1.33],["gal199","community",1.5],["gal200","community",1],["gal201","community",2.22],["gal202","community",1.33],["gal203","community",2.22],["gal204","community",1.33],["gal205","community",.45],["gal206","community",1.33],["gal208","community",1.33],["gal209","community",1.33],["gal210","community",.75],["gal211","community",1.33],["gal212","community",1.33],["gal213","community",1.33]],yt:[["9gSsNReZaes","healing","After visiting many hospitals, her daughter received successful treatment at SMBS Hospital.",""],["Oy5PSmJQ_QU","healing","How did a 65-year-old grandmother receive free surgery?",""],["8asVyToJUC4","healing","JIJAU hospital treated 60-year-old Bharat Chowdhury's waist tumor for free!",""],["bjo4c5rGwDI","healing","मुलीच्या मोफत उपचारांसाठी मिळाला जिजाऊचा आधार!",""],["W9QGnjT0aj4","healing","जिजाऊच्या मोफत रुग्णालयातील उपचारांनी मिळाले नवे आयुष्य! सौ. सुनेत्रा पवार आजींचे अनुभवकथन.",""],["cN8pFjMeQjE","healing","जिजाऊच्या मोफत आरोग्यसेवेबद्दल नागरिकांनी व्यक्त केला विश्वास!",""],["0swP3MqSLOA","healing","या शिबिराच्या माध्यमातून तब्बल ३४ रुग्णांच्या डोळ्यांवरील मोतीबिंदू शस्त्रक्रिया करण्यात आल्या.",""],["RQeUL6gaZLY","learning","Jijau's unique initiative provides employment opportunities to local youth",""],["sjx5A2-BOVs","learning","जिजाऊच्या मोफत अभ्यासिकेमुळे विद्यार्थ्यांच्या स्वप्नांना नवी दिशा!",""],["HPxPEFakRSY","learning","येऊर (जि. ठाणे)आदिवासी मुलांच्या शिक्षणाची ज्योत, जिजाऊच्या साथीने पेटली नवी आशा!",""],["1xr6tdy2jYo","learning","विद्यार्थ्यांच्या स्वप्नांना नवी दिशा, उज्ज्वल भविष्याला नवी प्रेरणा.!",""],["RQh2FNeGxQE","learning","Annual Day 2026 | Mrs. Bhavnadevi Bhagwan Sambre International School, Zadpoli",""],["TnQ76Zsl7bI","learning","Mrs.BHAVNADEVI B. SAMBARE INTERNATIONAL SCHOOL SHAHAPUR || ANNUAL DAY 2026",""],["IYsBsyynHeE","learning","Mrs.BHAVNADEVI B. SAMBARE INTERNATIONAL SCHOOL AMBADI || ANNUAL DAY 2026",""],["w8zblOXfv8k","learning","एका छोट्याशा मदतीतून शिक्षणाच्या स्वप्नांना नवी उमेद.!",""],["5AgKB0f4V-s","learning","जिजाऊ मोफत डेमो पोलीस भरती २०२६ | निलेश सांबरे साहेब व नितेश राणे साहेब यांची विशेष उपस्थिती",""],["FnLbF-TtZuQ","learning","आपल्या गावची लेकरं शिकून मोठी व्हावीत, त्यांच्या स्वप्नांना शिक्षणाची नवी दिशा.",""],["T93oh0gk4y0","learning","जिल्हास्तरीय विज्ञान व शैक्षणिक प्रदर्शन २०२६ | खासदार डॉ. श्रीकांत शिंदे यांची विशेष उपस्थिती...",""],["5jVi7XXcJEo","women","JIJAU Sanstha Aims To Empower Rural Womens Through Handloom Sales",""],["Ic9QAcbz9eU","women","Navratri Day - 1 | जिजाऊच्या नवदुर्गा | भिवंडीच्या गीता केणे यांचा प्रेरणादायी प्रवास !",""],["t3-mg6uEqWQ","women","Navratri Day-2 | जिजाऊच्या नवदुर्गा | मुंबई पोलीस पदी नियुक्ती झालेल्या संजना हडळ हिचा खडतर प्रवास!",""],["hFE8dQa--vU","songs","Jay Jijau Official Song | Jijau Sanstha | Adarsh Shinde | Nilesh Sambare",""],["mZJVP6GhjqE","songs","निलेश सांबरे सरकार | Official Video Song | Nilesh Sambare Saheb | Jijau",""],["zMLA6s67_5E","songs","जिजाऊ संस्था | Gaav Sutana Official Song | Ganesh Shinde sir Kavita | Marathi Motivational",""],["CqBNnCpV898","songs","लहानांपासून ते वयोवृद्धांपर्यंत प्रत्येकजण गात आहेत जिजाऊची यशोगाथा !",""],["SYS9rZoBdR4","songs","लाखो लोकांच्या अपेक्षा व स्वप्न असे पूर्ण केले | Nilesh Sambare | Social Change | Josh Talks Marathi","Josh Talks Marathi"],["O2upJPY2oyc","songs","नितीन बानुगडे पाटील Latest Full Speech 2024 | Nitin Banugade Patil",""],["UKR1wmnePqM","songs","शिक्षण-आरोग्य सेवा… व्यवसाय नव्हे! - भाग- ०४ | NileshSambare | Jijausanstha",""],["nMKpuxFbzmM","shorts","सेवेचा मान मोफत रुगणालय महान.!",""],["EwRE0RxzITU","shorts","'जिजाऊ' मुळे प्रत्येकाला मिळतोय मोफत आरोग्यसेवेचा हक्क!",""],["30OJAM9a0WI","shorts","जिथे उपचार पैशांवर नाही, तर माणुसकीवर होतात!",""],["vwptaQ9PD0o","shorts","रत्नागिरीस्पर्धा परीक्षांची मोफत तयारी, जिजाऊच्या माध्यमातून यशाची संधी!",""],["DztjHooa6Y4","shorts","१२ रुग्णांच्या मोफत शस्त्रक्रियेची 'जिजाऊ'तर्फे व्यवस्था!",""],["UQG4Ug5tyHc","shorts","स्वप्नं मोठी असतील, तर भरारीही मोठीच असली पाहिजे!",""],["4cOcR-tsrLI","shorts","जिजाऊच्या मोतीबिंदूमुक्त भिवंडी अभियानाला यशस्वी प्रतिसाद!",""],["ENRA7-tWntg","shorts","औषध, उपचार आणि आधार, जिजाऊ मोफत रुग्णालय सदैव तयार..!",""],["XiVutC1ctKw","shorts","विद्यार्थ्यांच्या शैक्षणिक व करिअरविषयक मोफत मार्गदर्शनासाठी जिजाऊचा पुढाकार!",""],["HbUV29bM3zo","shorts","मोफत उपचार ​मनापासून सेवा, जनसेवेसाठी सदैव समर्पित...!",""],["dxndBTi3bbc","shorts","आरोग्यसेवा आता आपल्या दारी, निरोगी समाज घडविण्याच्या दिशेने जिजाऊची ठाम वाटचाल!",""],["H_of1ymvQtA","shorts","आपल रुग्णालय जनतेसाठी, मोफत सेवा.",""]],map:{Ratnagiri:[[[73.572,17.875],[73.579,17.862],[73.596,17.851],[73.584,17.829],[73.603,17.795],[73.582,17.789],[73.592,17.777],[73.569,17.724],[73.59,17.703],[73.614,17.714],[73.634,17.697],[73.651,17.709],[73.687,17.687],[73.681,17.678],[73.7,17.658],[73.69,17.628],[73.72,17.621],[73.713,17.608],[73.726,17.59],[73.715,17.574],[73.745,17.556],[73.74,17.533],[73.721,17.527],[73.702,17.506],[73.707,17.494],[73.694,17.487],[73.706,17.465],[73.703,17.424],[73.69,17.423],[73.666,17.392],[73.641,17.391],[73.677,17.368],[73.684,17.352],[73.678,17.295],[73.694,17.262],[73.693,17.231],[73.715,17.207],[73.693,17.18],[73.707,17.171],[73.686,17.158],[73.688,17.141],[73.71,17.143],[73.737,17.121],[73.748,17.128],[73.806,17.084],[73.803,17.061],[73.83,17.058],[73.821,17.038],[73.832,17.025],[73.831,16.99],[73.786,16.993],[73.763,16.96],[73.796,16.929],[73.788,16.907],[73.765,16.91],[73.761,16.902],[73.74,16.912],[73.738,16.907],[73.749,16.901],[73.747,16.885],[73.768,16.868],[73.765,16.849],[73.752,16.835],[73.737,16.845],[73.71,16.829],[73.761,16.802],[73.754,16.785],[73.761,16.771],[73.782,16.779],[73.792,16.763],[73.812,16.769],[73.829,16.754],[73.836,16.734],[73.811,16.708],[73.859,16.682],[73.85,16.674],[73.863,16.67],[73.852,16.648],[73.772,16.665],[73.764,16.644],[73.753,16.641],[73.769,16.625],[73.767,16.602],[73.709,16.602],[73.7,16.625],[73.691,16.625],[73.67,16.584],[73.661,16.589],[73.665,16.581],[73.648,16.575],[73.645,16.562],[73.621,16.582],[73.599,16.544],[73.579,16.545],[73.544,16.515],[73.52,16.524],[73.513,16.514],[73.497,16.52],[73.468,16.494],[73.417,16.515],[73.365,16.513],[73.346,16.53],[73.318,16.594],[73.32,16.608],[73.339,16.604],[73.352,16.615],[73.349,16.623],[73.33,16.62],[73.342,16.638],[73.323,16.636],[73.322,16.644],[73.333,16.65],[73.329,16.685],[73.341,16.68],[73.345,16.691],[73.341,16.697],[73.33,16.687],[73.318,16.697],[73.305,16.73],[73.318,16.806],[73.296,16.817],[73.288,16.857],[73.3,16.861],[73.286,16.88],[73.303,16.891],[73.294,16.899],[73.277,16.892],[73.287,16.917],[73.282,16.95],[73.292,16.956],[73.296,16.984],[73.279,16.993],[73.272,16.986],[73.269,16.998],[73.281,16.998],[73.283,17.013],[73.255,17.027],[73.258,17.048],[73.277,17.036],[73.288,17.053],[73.289,17.115],[73.285,17.101],[73.278,17.113],[73.268,17.112],[73.266,17.155],[73.252,17.19],[73.231,17.198],[73.244,17.2],[73.245,17.222],[73.224,17.248],[73.223,17.266],[73.207,17.282],[73.205,17.27],[73.204,17.289],[73.19,17.299],[73.197,17.307],[73.223,17.302],[73.227,17.282],[73.25,17.281],[73.24,17.303],[73.244,17.322],[73.219,17.329],[73.231,17.335],[73.215,17.346],[73.226,17.354],[73.207,17.386],[73.184,17.385],[73.168,17.404],[73.187,17.414],[73.188,17.431],[73.212,17.438],[73.187,17.442],[73.184,17.456],[73.194,17.465],[73.179,17.507],[73.155,17.529],[73.138,17.557],[73.144,17.571],[73.156,17.566],[73.168,17.577],[73.17,17.57],[73.177,17.583],[73.138,17.611],[73.127,17.638],[73.145,17.639],[73.115,17.684],[73.117,17.698],[73.14,17.703],[73.135,17.715],[73.145,17.722],[73.134,17.718],[73.112,17.789],[73.096,17.811],[73.089,17.808],[73.094,17.841],[73.072,17.894],[73.053,17.905],[73.056,17.932],[73.038,17.935],[73.029,17.95],[73.031,17.969],[73.046,17.983],[73.086,17.99],[73.115,17.98],[73.173,18.059],[73.192,18.058],[73.205,18.069],[73.226,18.056],[73.288,18.071],[73.295,18.058],[73.29,18.036],[73.3,18.024],[73.328,18.025],[73.334,18.011],[73.346,18.026],[73.359,18.005],[73.342,17.972],[73.374,17.926],[73.371,17.888],[73.406,17.884],[73.426,17.909],[73.437,17.904],[73.445,17.851],[73.461,17.867],[73.489,17.867],[73.506,17.851],[73.534,17.883],[73.553,17.866],[73.572,17.875]]],Sindhudurg:[[[73.346,16.53],[73.365,16.513],[73.417,16.515],[73.468,16.494],[73.497,16.52],[73.513,16.514],[73.52,16.524],[73.544,16.515],[73.579,16.545],[73.599,16.544],[73.621,16.582],[73.645,16.562],[73.648,16.575],[73.665,16.581],[73.661,16.589],[73.67,16.584],[73.691,16.625],[73.7,16.625],[73.709,16.602],[73.767,16.602],[73.769,16.625],[73.753,16.641],[73.764,16.644],[73.772,16.665],[73.831,16.648],[73.851,16.649],[73.848,16.642],[73.861,16.613],[73.841,16.586],[73.846,16.574],[73.831,16.549],[73.815,16.544],[73.845,16.527],[73.839,16.508],[73.863,16.474],[73.884,16.476],[73.887,16.449],[73.834,16.402],[73.864,16.37],[73.832,16.345],[73.846,16.326],[73.838,16.316],[73.847,16.312],[73.845,16.3],[73.855,16.316],[73.863,16.309],[73.886,16.329],[73.904,16.327],[73.901,16.306],[73.879,16.279],[73.891,16.256],[73.917,16.245],[73.889,16.229],[73.941,16.243],[73.919,16.218],[73.922,16.202],[73.951,16.202],[73.937,16.186],[73.943,16.174],[73.916,16.172],[73.908,16.137],[73.866,16.147],[73.863,16.139],[73.844,16.152],[73.852,16.137],[73.833,16.094],[73.86,16.069],[73.842,16.091],[73.861,16.106],[73.873,16.106],[73.863,16.095],[73.898,16.088],[73.905,16.1],[73.992,16.093],[73.99,16.08],[74.008,16.071],[73.995,16.061],[73.999,16.039],[74.044,16.031],[74.06,16.051],[74.073,16.024],[74.094,16.007],[74.045,15.957],[74.062,15.942],[74.073,15.948],[74.094,15.898],[74.093,15.872],[74.031,15.834],[74.034,15.803],[74.067,15.815],[74.072,15.83],[74.082,15.836],[74.103,15.841],[74.108,15.822],[74.146,15.832],[74.143,15.822],[74.159,15.822],[74.154,15.787],[74.173,15.773],[74.209,15.781],[74.202,15.759],[74.162,15.751],[74.122,15.721],[74.132,15.702],[74.126,15.681],[74.088,15.672],[74.118,15.652],[74.113,15.646],[74.031,15.622],[74.021,15.606],[73.991,15.612],[73.967,15.63],[73.964,15.691],[73.944,15.698],[73.952,15.716],[73.939,15.743],[73.875,15.751],[73.879,15.774],[73.863,15.798],[73.855,15.8],[73.851,15.781],[73.83,15.764],[73.825,15.741],[73.793,15.736],[73.785,15.725],[73.743,15.736],[73.728,15.72],[73.694,15.723],[73.654,15.744],[73.666,15.755],[73.627,15.852],[73.614,15.855],[73.589,15.91],[73.57,15.913],[73.54,15.937],[73.51,15.937],[73.49,15.988],[73.483,16.036],[73.457,16.054],[73.466,16.072],[73.458,16.08],[73.457,16.129],[73.412,16.273],[73.415,16.285],[73.434,16.284],[73.449,16.309],[73.434,16.285],[73.417,16.293],[73.41,16.274],[73.386,16.337],[73.389,16.361],[73.398,16.355],[73.439,16.372],[73.403,16.359],[73.393,16.361],[73.395,16.368],[73.384,16.359],[73.368,16.364],[73.372,16.389],[73.373,16.376],[73.387,16.394],[73.4,16.389],[73.408,16.407],[73.482,16.409],[73.499,16.418],[73.465,16.416],[73.474,16.439],[73.463,16.416],[73.427,16.41],[73.414,16.413],[73.416,16.42],[73.399,16.403],[73.366,16.397],[73.356,16.442],[73.367,16.437],[73.386,16.449],[73.352,16.444],[73.325,16.513],[73.316,16.513],[73.31,16.541],[73.332,16.562],[73.346,16.53]]],Thane:[[[73.485,19.725],[73.52,19.707],[73.516,19.697],[73.529,19.697],[73.544,19.659],[73.559,19.645],[73.563,19.619],[73.585,19.611],[73.576,19.602],[73.588,19.607],[73.614,19.595],[73.628,19.569],[73.623,19.542],[73.633,19.532],[73.658,19.537],[73.664,19.512],[73.675,19.509],[73.68,19.519],[73.686,19.5],[73.709,19.495],[73.714,19.484],[73.674,19.461],[73.693,19.434],[73.73,19.431],[73.727,19.417],[73.77,19.385],[73.779,19.386],[73.794,19.36],[73.795,19.33],[73.773,19.342],[73.774,19.331],[73.743,19.323],[73.742,19.335],[73.671,19.301],[73.668,19.291],[73.692,19.263],[73.69,19.251],[73.661,19.24],[73.63,19.204],[73.623,19.216],[73.612,19.21],[73.606,19.193],[73.534,19.178],[73.54,19.159],[73.53,19.156],[73.545,19.141],[73.542,19.118],[73.525,19.129],[73.354,19.13],[73.307,19.106],[73.319,19.08],[73.297,19.072],[73.298,19.083],[73.279,19.086],[73.251,19.061],[73.195,19.127],[73.176,19.109],[73.153,19.113],[73.144,19.126],[73.13,19.109],[73.078,19.114],[73.048,19.098],[73.044,19.018],[73.035,19.004],[72.999,18.987],[72.956,18.987],[72.977,19.039],[72.966,19.094],[72.98,19.155],[72.967,19.177],[72.935,19.192],[72.905,19.247],[72.86,19.269],[72.839,19.266],[72.824,19.245],[72.784,19.264],[72.787,19.307],[72.799,19.304],[72.855,19.319],[72.898,19.288],[72.936,19.288],[72.96,19.3],[72.942,19.332],[72.958,19.4],[72.977,19.398],[72.975,19.41],[73.001,19.423],[73.017,19.446],[72.992,19.468],[72.99,19.49],[73.003,19.503],[73.017,19.506],[73.029,19.491],[73.039,19.497],[73.057,19.479],[73.133,19.5],[73.134,19.516],[73.166,19.522],[73.211,19.561],[73.194,19.599],[73.229,19.603],[73.235,19.617],[73.249,19.61],[73.257,19.629],[73.285,19.625],[73.27,19.658],[73.285,19.692],[73.321,19.674],[73.329,19.692],[73.347,19.694],[73.36,19.673],[73.382,19.699],[73.415,19.698],[73.413,19.708],[73.43,19.702],[73.448,19.719],[73.474,19.721],[73.477,19.732],[73.485,19.725]]],Palghar:[[[73.27,20.109],[73.271,20.096],[73.314,20.091],[73.308,20.056],[73.316,20.048],[73.358,20.041],[73.366,20.02],[73.406,20.019],[73.426,19.985],[73.451,19.982],[73.455,19.959],[73.44,19.956],[73.439,19.934],[73.421,19.916],[73.437,19.874],[73.414,19.858],[73.42,19.835],[73.442,19.826],[73.445,19.774],[73.451,19.765],[73.496,19.76],[73.503,19.734],[73.483,19.724],[73.477,19.732],[73.474,19.721],[73.448,19.719],[73.43,19.702],[73.413,19.708],[73.415,19.698],[73.382,19.699],[73.36,19.673],[73.347,19.694],[73.329,19.692],[73.321,19.674],[73.285,19.692],[73.27,19.658],[73.285,19.625],[73.257,19.629],[73.249,19.61],[73.235,19.617],[73.229,19.603],[73.194,19.599],[73.211,19.561],[73.166,19.522],[73.134,19.516],[73.133,19.5],[73.057,19.479],[73.039,19.497],[73.029,19.491],[73.017,19.506],[73.003,19.503],[72.99,19.49],[72.992,19.468],[73.017,19.446],[73.001,19.423],[72.975,19.41],[72.977,19.398],[72.958,19.4],[72.942,19.332],[72.96,19.3],[72.936,19.288],[72.898,19.288],[72.855,19.319],[72.798,19.304],[72.8,19.33],[72.769,19.375],[72.775,19.357],[72.758,19.374],[72.775,19.413],[72.762,19.397],[72.744,19.462],[72.773,19.488],[72.768,19.508],[72.719,19.54],[72.727,19.567],[72.717,19.573],[72.716,19.592],[72.747,19.598],[72.742,19.59],[72.76,19.601],[72.768,19.586],[72.772,19.6],[72.789,19.597],[72.786,19.608],[72.772,19.608],[72.78,19.617],[72.772,19.636],[72.758,19.608],[72.751,19.617],[72.739,19.599],[72.729,19.602],[72.726,19.629],[72.75,19.619],[72.748,19.647],[72.732,19.649],[72.734,19.629],[72.716,19.646],[72.718,19.635],[72.707,19.68],[72.714,19.695],[72.695,19.727],[72.704,19.727],[72.704,19.736],[72.691,19.738],[72.685,19.758],[72.691,19.796],[72.676,19.816],[72.68,19.824],[72.667,19.821],[72.655,19.836],[72.658,19.848],[72.683,19.852],[72.672,19.855],[72.684,19.868],[72.686,19.859],[72.7,19.859],[72.702,19.881],[72.695,19.865],[72.688,19.875],[72.68,19.866],[72.686,19.91],[72.678,19.901],[72.664,19.934],[72.686,19.942],[72.69,19.959],[72.721,19.968],[72.711,19.96],[72.726,19.954],[72.718,19.946],[72.729,19.921],[72.739,19.924],[72.734,19.91],[72.744,19.902],[72.751,19.917],[72.758,19.882],[72.766,19.901],[72.775,19.9],[72.762,19.936],[72.775,19.944],[72.771,19.954],[72.747,19.952],[72.753,19.962],[72.777,19.961],[72.766,19.982],[72.746,19.98],[72.742,19.969],[72.74,19.989],[72.733,19.972],[72.726,19.989],[72.717,19.973],[72.723,19.995],[72.709,20.074],[72.735,20.092],[72.738,20.128],[72.775,20.132],[72.794,20.123],[72.785,20.145],[72.806,20.154],[72.825,20.142],[72.816,20.184],[72.837,20.188],[72.831,20.196],[72.839,20.209],[72.862,20.207],[72.859,20.225],[72.873,20.227],[72.963,20.21],[72.962,20.184],[72.978,20.18],[72.964,20.126],[72.978,20.113],[72.993,20.118],[72.998,20.143],[73.012,20.135],[73.002,20.112],[73.045,20.065],[73.053,20.065],[73.056,20.099],[73.065,20.099],[73.104,20.09],[73.112,20.074],[73.137,20.086],[73.166,20.055],[73.192,20.05],[73.189,20.077],[73.211,20.086],[73.211,20.121],[73.225,20.14],[73.225,20.123],[73.245,20.128],[73.254,20.113],[73.27,20.109]]],Raigad:[[[73.525,19.129],[73.512,19.095],[73.515,19.083],[73.528,19.084],[73.526,19.054],[73.518,19.058],[73.515,19.046],[73.54,19.048],[73.533,19.031],[73.551,19.01],[73.51,18.966],[73.481,18.98],[73.479,18.967],[73.46,18.965],[73.458,18.93],[73.441,18.929],[73.431,18.916],[73.44,18.899],[73.43,18.874],[73.401,18.843],[73.389,18.853],[73.378,18.793],[73.368,18.795],[73.349,18.757],[73.358,18.756],[73.355,18.721],[73.332,18.701],[73.344,18.696],[73.353,18.709],[73.362,18.711],[73.361,18.701],[73.375,18.709],[73.387,18.689],[73.389,18.655],[73.361,18.637],[73.342,18.604],[73.334,18.609],[73.323,18.558],[73.334,18.55],[73.359,18.558],[73.343,18.531],[73.356,18.533],[73.385,18.503],[73.397,18.505],[73.375,18.493],[73.379,18.482],[73.361,18.484],[73.365,18.47],[73.373,18.464],[73.389,18.492],[73.408,18.5],[73.402,18.444],[73.393,18.444],[73.399,18.401],[73.42,18.404],[73.423,18.373],[73.441,18.358],[73.422,18.33],[73.42,18.304],[73.476,18.3],[73.478,18.267],[73.5,18.282],[73.515,18.272],[73.505,18.256],[73.537,18.243],[73.523,18.232],[73.536,18.227],[73.521,18.211],[73.535,18.205],[73.521,18.187],[73.537,18.189],[73.541,18.208],[73.557,18.196],[73.559,18.214],[73.567,18.188],[73.582,18.179],[73.594,18.178],[73.598,18.19],[73.653,18.173],[73.666,18.16],[73.661,18.152],[73.648,18.159],[73.642,18.142],[73.634,18.146],[73.619,18.127],[73.628,18.123],[73.603,18.118],[73.607,18.14],[73.594,18.109],[73.609,18.098],[73.602,18.081],[73.62,18.076],[73.613,18.059],[73.657,18.03],[73.649,18.023],[73.656,18.012],[73.628,17.99],[73.638,17.972],[73.598,17.939],[73.579,17.946],[73.564,17.917],[73.534,17.898],[73.563,17.894],[73.572,17.875],[73.553,17.866],[73.534,17.883],[73.506,17.851],[73.489,17.867],[73.461,17.867],[73.445,17.851],[73.437,17.904],[73.426,17.909],[73.406,17.884],[73.371,17.888],[73.374,17.926],[73.342,17.972],[73.359,18.005],[73.346,18.026],[73.334,18.011],[73.328,18.025],[73.3,18.024],[73.29,18.036],[73.295,18.058],[73.288,18.071],[73.226,18.056],[73.205,18.069],[73.192,18.058],[73.173,18.059],[73.115,17.98],[73.086,17.99],[73.034,17.98],[73.003,18.021],[73.019,18.03],[73.008,18.05],[72.99,18.054],[72.999,18.075],[72.973,18.124],[72.99,18.157],[72.984,18.195],[72.957,18.218],[72.932,18.218],[72.943,18.246],[72.936,18.281],[72.964,18.28],[72.974,18.263],[72.969,18.243],[73.017,18.245],[73.068,18.213],[73.052,18.201],[73.051,18.182],[73.072,18.15],[73.105,18.14],[73.077,18.189],[73.077,18.209],[73.092,18.219],[73.08,18.223],[73.062,18.252],[73.072,18.263],[73.068,18.279],[73.052,18.281],[73.05,18.297],[73.082,18.293],[73.103,18.265],[73.083,18.312],[73.091,18.326],[73.113,18.329],[73.088,18.336],[73.071,18.308],[73.045,18.313],[73.037,18.293],[73.053,18.27],[73.029,18.264],[73.015,18.285],[72.998,18.285],[72.993,18.274],[72.982,18.3],[72.955,18.316],[72.953,18.335],[72.914,18.355],[72.912,18.368],[72.926,18.373],[72.926,18.387],[72.906,18.403],[72.906,18.439],[72.895,18.463],[72.911,18.508],[72.906,18.54],[72.914,18.531],[72.933,18.54],[72.884,18.638],[72.865,18.652],[72.856,18.699],[72.868,18.8],[72.832,18.858],[72.867,18.911],[72.912,18.947],[72.91,18.969],[72.894,18.981],[72.999,18.987],[73.035,19.004],[73.044,19.018],[73.048,19.098],[73.078,19.114],[73.13,19.109],[73.144,19.126],[73.153,19.113],[73.176,19.109],[73.195,19.127],[73.251,19.061],[73.279,19.086],[73.298,19.083],[73.297,19.072],[73.319,19.08],[73.307,19.106],[73.354,19.13],[73.525,19.129]]]},pair:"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zMn//6pW9jZYGbMpGIWOPbmV///V1da9iLb986p///9Bda7fR4+vHgnYfPgYpbWWMnnHXjPJ/ZFPHEjCDdLN2T+htx6jc/ZXoj/uNodo///BkP//wcz3v5ao136Ietd/HW/fn1NC0219tP5V1Xn//0C//bK+vu72jLPki1Klnt8vXK7/pSubrh5r359BUburnsX+2J6s/zhUrJ0Wxav3ny/Ya2+0YswthZmGPyaq/nXzx94bZpx9e+h2//+xnv//Lq7+tcK197+D2O0PYHuN/as9kqiJs/3Titrs77lbu+09ahmJJpWe/lSClr+ZO1pJ6H///+/FzPafLClGuav2uh15nn6vp/98DNd0uDuV55/Lcf//Ss31D1cMSelc254dkdX1cVJi/VBFOv1xcjL90zDO08koic79qyMpytZ///+Pf45+h3/PnznUeuvPb///XwRaSwzShNiwJmsOKpHffzo51G2a0P30am6F3CR5578quf9a8672nea3zJFgBjFoMWOWv7WE//9bqGQUgo+F3nHh1rpTYv1QHIuF/HqL115kS/42mJm/P4TolTtAGxiiw6v3v+Wg979Q1q14PUW7iga0IONZmLcewDJBhl2i559ab/4zWiT+VsyG//8fw/2RtT56JlQ5gkcgiLcfJsP982HdfXqoOJtrnCUIgxGfzz8+JGHEYGX+VWuC7980p3R1Ss/UTRnHu2jSj///SzrLi6dz7jebKQAAvrTNtaOG7nMKnq49Ps307hyH339cKppmSSacEJbG/pbWv+8+27P33zosKOIYtv5UD7zUTEpl/ZG8l+4SrpT//xmS139hECEFML//GFebpv5cPmIo4MWKiEpn9TALk66+Zxz99bmI//9Mq516Nsj90/p+5txLJ3rq1qH3n6Zt5O41oIZ/YFTUbcPB999x0u0QSzrLi3DcjBAmqP4Uo2vtcFUCSgpJKeSNZ7r1s+3PkwuRf/ffSxoYgRJrnj3If///XVfkjbN///81b2Oyos7/Ohxwpr9Wfvf/VgZKCq+29v09kqa+XDyLTKlp9bCru/7aXcL90+aR//+Zj54+UC/9cidfvx4QyZy2WmX+E3Kb79/Arfefub3mEGNj/jSjld9+35r33xKklfydJBCk3pr3342eU9Nna5U5RU27q3KP336gVPXSjLLcaizRWgeW1u0QSpC/HjHI/S6t0f+/mKi23Kqf9vJ2nu/fMbn+99t9//9bZP4TA62dvGvdpjyqa/VuI89CCb1xg2wErK48s4///4ikQu89M8PLmr7/OW85/hXqf///HKj+VC2s/lWnJRFIGc6D0X5u7783sP6WFJ3PXmcqiiUHtEGGKX9C7zpslJVHfbdfFcXDaCZ0hNalYu2QWFnUC0RVs2ll0v2RTCiKqEaBvz8geO+/qClarDpqIaijT+1RZFPc0PHM5ZpHbXRVKrL+tlBTq2tILLvtEairRz0oq0m+vfecnisIQkVylbubwv74k32efui8xHHLaP//xJ//3/aC/7/Sn///RoG/P+Gb/99lQTlDKs7LiKF17pnNj///nomN/y3L9M3Ykv/fnprPflcUUgl3vUDhukf105PA/zkYkp8fOcP9sWzfll+ln7beTLv+FGW69fSUsf40lsb+lguNjj7ptsTTE3bffhZmx3+qlu4VQ8v9smY/Wijeu6rGeIue30Jb5O4nYqb+z7HvXouAtx9KKKMJwMjmMlPG/hTck/ffnHrOWumX979N0EFEPdiUtSvUUqzTuuc+SquNOyu5/1lBRNxMvLXmEmDA/fN5mr7+Vx//vTseCEEsnd+fNLL+lZZj1TFNx/51vUjtcmhjQOFmrPYWZNaSqJeQx1/cuYnkrVntshe6/bIiac79PWWvP5tn7bMldaa+etrMDC2elp6wgv//443//yKx/pWwr7RMg9Ts8BfLfDMz1VrMQs7szu1+//+ziP//im/fn76LpFPvqu26Kbv/evel9z4Vqv3SpHf//+qM/99aPDkjM67+tllL/laddZQtTiP+ttKR//++oOVuVcb989qn7z59g9+/i5KM2aqI//8ytP72BbAIQHaAt1/nkv//H3T33z2//fMwhtdfcI3enYuNjRlSsf63OzO7zPB5//9OYOytapGOXgmildyUlff/UQ05qChfvz+La+//PUHMDGc2/tgVj+/fUAVB6W3V3Ewim89f9czunUOdjh1YHP73ncH/GN6D//9bNf9cIrX+1k7SKQJZr+308Jr2POLQzNJif46fO9DT6riV//9ywcPJsUD3PFt6dNYXaKb+6ZD3v5iw/tY9VbwMGL/tL4Bztz+7KFoISjXDSlOhrx41vv51Pouu/oHW9VA8JyjhY3db9TkREIJGJO2TO7b+142ymmS+z/e/aIvnv+ev7z5Pyv2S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"};var vu=i=>`<g transform="translate(${i} 232)"><circle r="39" fill="#1b1d21"/><circle r="39" fill="none" stroke="#2f3237" stroke-width="3"/><g class="wh"><circle r="25" fill="#c3c8ce"/><circle r="25" fill="none" stroke="#8b9198" stroke-width="2.5"/>${[0,60,120,180,240,300].map(e=>`<path d="M-4-7L-6.500-22H6.500L4-7Z" fill="#7a8087" transform="rotate(${e})"/>`).join("")}<circle r="7.500" fill="#e6e9ec"/><circle r="3" fill="#8b9198"/></g></g>`,m0=0;function $l(){let i="am"+ ++m0,e=[];for(let t=0;t<9;t++)for(let n=0;n<3;n++)(t>2||(t+n)%2===0||t===2)&&e.push(`<path d="M${322+t*15} ${152+n*14}h15v14h-15z" fill="${(t+n)%2?"#f2a32c":"#c8202a"}"/>`);return`<defs><linearGradient id="${i}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".52" stop-color="#f4f6f8"/><stop offset="1" stop-color="#cfd6dd"/></linearGradient><linearGradient id="${i}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4b5b6b"/><stop offset=".5" stop-color="#26313c"/><stop offset="1" stop-color="#182028"/></linearGradient></defs>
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
  <path d="M98 232a50 50 0 0 1 100 0zM458 232a50 50 0 0 1 100 0z" fill="#1a1c20"/>${vu(148)}${vu(508)}
  <rect x="338" y="36" width="34" height="8" rx="2" fill="#2b3036"/><path d="M343 37V22Q343 14 355 14T367 22V37Z" fill="#2458e6"/><path class="bl" d="M343 37V22Q343 14 355 14T367 22V37Z" fill="#8fc0ff"/>`}var re=(i,e=document)=>e.querySelector(i),Be=(i,e=document)=>[...e.querySelectorAll(i)],ht=matchMedia("(prefers-reduced-motion: reduce)").matches,wt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Pi=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),xu=i=>Pi(i).replace(/(\d{5} ?\d{5})/g,e=>`<a href="tel:${e.replace(/\s/g,"")}">${e}</a>`),ir={get:i=>{try{return localStorage.getItem(i)}catch{return null}},set:(i,e)=>{try{localStorage.setItem(i,e)}catch{}}},Ni=(i,e="f")=>`img/${e}/${i}.webp`,an=0,Ke=i=>i[an],qt=[],g0=Be("[data-mr]").map(i=>[i,i.innerHTML,i.dataset.mr]);function bu(i){an=i,document.documentElement.lang=i?"mr":"en",g0.forEach(([e,t,n])=>{e.innerHTML=i?n:t}),re("#lang").textContent=i?"English":"मराठी",re("#lang").setAttribute("aria-label",i?"English, switch language":"मराठी, switch language to Marathi"),ir.set("jijau-lang",i),qt.forEach(e=>e())}re("#lang").onclick=()=>bu(1-an);var Tu=document.documentElement,us=Tu.classList.contains("day");function v0(i){us=i,Tu.classList.toggle("day",i),ir.set("jijau-theme",i?"day":"night"),re("meta[name=theme-color]").content=i?"#fbf8f1":"#0c1424",it&&(it.S.day=i?1:0,xo()),ac()}var ac=()=>Be("[data-theme-btn]").forEach(i=>{let e=Ke(us?["Switch to night","रात्रीचे रूप"]:["Switch to day","दिवसाचे रूप"]);i.setAttribute("aria-label",e),i.title=e;let t=re("span",i);t&&(t.textContent=e)});Be("[data-theme-btn]").forEach(i=>{i.onclick=()=>v0(!us)});qt.push(ac);function vo(i){if(ht)return;let e=i.dataset.full||i.textContent,t=e.match(/\d[\d,]*/);if(!t)return;let n=+t[0].replace(/,/g,"");if(n<2)return;i.dataset.full=e;let s=i._r=(i._r||0)+1,r=performance.now(),a=n<10?700:1500,o=c=>{if(i._r!==s)return;let l=wt((c-r)/a),h=Math.round(n*(1-Math.pow(1-l,4)));i.textContent=l<1?e.replace(t[0],t[0].includes(",")?h.toLocaleString("en-IN"):h):e,l<1&&requestAnimationFrame(o)};o(r)}var er=new WeakSet,sr=i=>Be("b",i).forEach(e=>{er.has(e)||(er.add(e),vo(e))}),wu=new IntersectionObserver(i=>i.forEach(e=>{e.isIntersecting&&(wu.unobserve(e.target),er.has(e.target)||(er.add(e.target),vo(e.target)))}),{threshold:.6}),x0=()=>Be(".base b,.year b,.mini b,.trio b,.trio3 b,.tools b").forEach(i=>{er.has(i)||wu.observe(i)}),it=null;try{it=gu(re("#tree"),{map:vn.map,reduced:ht})}catch{document.documentElement.classList.add("no3d")}var yu=[{k:"healthcare",to:"#health",n:["Healthcare","आरोग्यसेवा"],p:["No one should have to choose between getting treatment and making ends meet.","उपचार घेणे आणि दैनंदिन गरजा भागवणे यापैकी एक निवडण्याची वेळ कोणावरही येऊ नये."],s:[["3","free multispeciality hospitals","मोफत मल्टिस्पेशालिटी रुग्णालये"],["50+","free clinics","मोफत दवाखाने"],["35","free ambulances","मोफत रुग्णवाहिका"]]},{k:"education",to:"#education",n:["Education","शिक्षण"],p:["CBSE and English-medium schooling for children in remote villages, at no cost to the family.","दुर्गम गावांतील मुलांसाठी CBSE इंग्रजी माध्यमाचे शिक्षण, पूर्णपणे मोफत."],s:[["10","free CBSE schools","मोफत CBSE शाळा"],["20,000+","students benefited","विद्यार्थ्यांना लाभ"],["405+","children with disabilities in our residential school","दिव्यांग मुले निवासी शाळेत"]]},{k:"careers",to:"#careers",n:["Careers","करिअर"],p:["Libraries, coaching and physical training for young people aiming at public service.","शासकीय सेवेचे ध्येय असणाऱ्या युवकांसाठी अभ्यासिका, मार्गदर्शन आणि मैदानी प्रशिक्षण."],s:[["54","free UPSC-MPSC coaching academies","मोफत UPSC-MPSC प्रशिक्षण केंद्रे"],["36","free police and army academies","मोफत पोलीस व सैन्य अकादमी"],["4,000+","government officers created","घडलेले शासकीय अधिकारी"]]},{k:"women",to:"#women",n:["Women","महिला"],p:["Free training, tools and self-help groups, so a skill becomes an income.","मोफत प्रशिक्षण, साधने आणि बचत गट, म्हणजे कौशल्यातून उत्पन्न."],s:[["1 lakh+","women trained for employment","महिलांना रोजगार प्रशिक्षण"],["80,000+","in self-help groups","बचत गटांशी जोडलेल्या"],["2,900+","sewing machines given","शिलाई मशीनचे वाटप"]]},{k:"farming",to:"#farming",n:["Farming","शेती"],p:["Free guidance that helps farming families earn in every season.","शेतकरी कुटुंबांना प्रत्येक हंगामात उत्पन्न मिळावे यासाठी मोफत मार्गदर्शन."],s:[["6","areas of guidance, from dairy to vegetables","मार्गदर्शनाची क्षेत्रे, दुग्धव्यवसाय ते भाजीपाला"]]}],ho=[{n:["Palghar","पालघर"],i:"heal3",f:[["130+","bed free hospital at Zadpoli; 50 lakh+ people treated","खाटांचे मोफत रुग्णालय, झडपोली. ५० लाखांहून अधिक रुग्णांवर उपचार"],["13","free ambulances, from Dahanu to Nalasopara","मोफत रुग्णवाहिका, डहाणू ते नालासोपारा"],["405+","children with disabilities in a free residential school","दिव्यांग मुले मोफत निवासी शाळेत"],["CBSE","free schools, including Zadpoli, Khodala and Mokhada","मोफत शाळा: झडपोली, खोडाळा, मोखाडा व इतर"]]},{n:["Thane","ठाणे"],i:"heal22",f:[["130+","bed free hospital at Shahapur, with heart, cancer and dialysis care","खाटांचे मोफत रुग्णालय, शहापूर. हृदय, कर्करोग व डायलिसिस सेवा"],["12","free ambulances, from Kasara to Badlapur","मोफत रुग्णवाहिका, कसारा ते बदलापूर"],["CBSE","free schools, including Dolkhamb, Ambadi and Kasara","मोफत शाळा: डोळखांब, आंबाडी, कसारा व इतर"],["Jobs","free police and army training at Shahapur, Murbad and Thane","पोलीस व सैन्य भरतीचे मोफत प्रशिक्षण: शहापूर, मुरबाड, ठाणे"]]},{n:["Raigad","रायगड"],i:"gal162",f:[["2","free ambulances on call, day and night","मोफत रुग्णवाहिका, २४ तास"],["Study","free libraries for students preparing for exams","स्पर्धा परीक्षांच्या विद्यार्थ्यांसाठी मोफत अभ्यासिका"],["Books","free notebooks for schoolchildren every year","शालेय विद्यार्थ्यांना दरवर्षी मोफत वह्या"]]},{n:["Ratnagiri","रत्नागिरी"],i:"heal21",f:[["130+","bed free hospital in Ratnagiri city, with cancer and heart care","खाटांचे मोफत रुग्णालय, रत्नागिरी शहर. कर्करोग व हृदय उपचार"],["6","free ambulances at Ratnagiri, Lanja and Rajapur","मोफत रुग्णवाहिका: रत्नागिरी, लांजा, राजापूर"],["Jobs","free police and army training at Ratnagiri and Lanja","पोलीस व सैन्य भरतीचे मोफत प्रशिक्षण: रत्नागिरी, लांजा"],["Study","free libraries and UPSC-MPSC coaching","मोफत अभ्यासिका व UPSC-MPSC मार्गदर्शन"]]},{n:["Sindhudurg","सिंधुदुर्ग"],i:"gal140",f:[["2","free ambulances on call, day and night","मोफत रुग्णवाहिका, २४ तास"],["Books","free notebooks for schoolchildren every year","शालेय विद्यार्थ्यांना दरवर्षी मोफत वह्या"]]}],y0={CBSE:"CBSE",Jobs:"भरती",Study:"अभ्यास",Books:"वह्या"},Dn=-1,ui=-1,ic=re("#roots"),_0=i=>{let e=ic.getBoundingClientRect(),t=e.top+scrollY,n=e.height-innerHeight;scrollTo({top:t+n*(i+.5)/6,behavior:ht?"auto":"smooth"})};qt.push(()=>{re("#rootnav").innerHTML=yu.map((i,e)=>`<li><button type="button" data-i="${e}" aria-current="${Dn===e}">${Ke(i.n)}</button></li>`).join(""),re("#rootpanels").innerHTML=yu.map((i,e)=>`<article class="rp${Dn===e?" on":""}"><h2>${Ke(i.n)}</h2><p>${Ke(i.p)}</p><ul>${i.s.map(t=>`<li><b>${an?t[0].replace("1 lakh+","१ लाख+"):t[0]}</b>${t[1+an]}</li>`).join("")}</ul><a class="btn gold" href="${i.to}">${Ke(["See this work","हे कार्य पाहा"])}</a></article>`).join(""),re("#dists").innerHTML=ho.map((i,e)=>`<button type="button" data-d="${e}" aria-pressed="${ui===e}">${Ke(i.n)}</button>`).join(""),re("#pins").innerHTML=ho.map(i=>`<span>${Ke(i.n)}</span>`).join(""),re("#glimpse").innerHTML=ho.map(i=>`<div class="gc"><figure><img src="${Ni(i.i)}" alt="" decoding="async">${i.i[0]==="g"?`<figcaption>${Ke(["Notebook distribution, all five districts","वही वाटप, पाचही जिल्हे"])}</figcaption>`:""}</figure><ul>${i.f.map(e=>`<li><b>${an&&y0[e[0]]||e[0]}</b><span>${e[1+an]}</span></li>`).join("")}</ul></div>`).join(""),ds(Math.max(0,ui))});var rr=-1e9,_u=0;function ds(i){ui=i,Be("#dists button").forEach((e,t)=>e.setAttribute("aria-pressed",t===i)),Be("#pins span").forEach((e,t)=>e.classList.toggle("at",t===i)),Be(".gc").forEach((e,t)=>{e.classList.toggle("on",t===i),e.setAttribute("aria-hidden",t!==i),t===i&&Dn===5&&sr(e)}),it&&(it.S.dist=Dn===5?i:-1)}re("#rootnav").onclick=i=>{let e=i.target.closest("button");e&&_0(+e.dataset.i)};re("#dists").addEventListener("pointerover",i=>{let e=i.target.closest("button");e&&i.pointerType==="mouse"&&(rr=performance.now(),+e.dataset.d!==ui&&ds(+e.dataset.d))});re(".stick").addEventListener("pointermove",i=>{if(Dn!==5||!it||i.pointerType!=="mouse"||it.S.map<.9||i.target.closest("#mapstep"))return;let e=it.hit(i.clientX,i.clientY);re(".stick").style.cursor=e<0?"":"pointer",e>=0&&(rr=performance.now(),e!==ui&&ds(e))});re(".stick").addEventListener("click",i=>{if(Dn!==5||!it||i.target.closest("#mapstep"))return;let e=it.hit(i.clientX,i.clientY);e>=0&&(rr=performance.now(),ds(e))});re("#dists").onclick=i=>{let e=i.target.closest("button");e&&(rr=performance.now(),ds(+e.dataset.d),e.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"}))};setInterval(()=>{Dn===5&&performance.now()-rr>9e3&&!ht&&!re("#mapstep").matches(":hover,:focus-within")?++_u%5===0&&ds((ui+1)%5):_u=0},1e3);var ec=scrollY;function xo(){let i=scrollY,e=innerHeight,t=ic.getBoundingClientRect(),n=t.height-e,s=-t.top/n*6,r=re("#join").getBoundingClientRect(),a=re(".solid").getBoundingClientRect(),o=s<0?-1:Math.min(5,Math.floor(s));if(o!==Dn&&(Dn=o,Be(".rp").forEach((c,l)=>c.classList.toggle("on",l===o)),Be("#rootnav button").forEach((c,l)=>{if(c.setAttribute("aria-current",l===o),l===o){let h=re("#rootnav");h.scrollTo({left:c.offsetLeft-(h.clientWidth-c.offsetWidth)/2,behavior:ht?"auto":"smooth"})}}),o>=0&&o<5&&Be(".rp")[o].querySelectorAll("li b").forEach(vo),re("#rootnav").style.visibility=o<0||o===5?"hidden":"visible",re("#mapstep").classList.toggle("on",o===5),o===5&&sr(Be(".gc")[ui]),it&&(it.S.dist=o===5?ui:-1)),ic.classList.toggle("in",s>-.12),it){let c=r.top<e*1.2,l=s<0?wt(1+t.top/-e,0,1):wt(s+.5,1,6);if(s>=0){let h=s-Math.floor(s),d=Math.min(5,Math.floor(s));l=d+1+(d<5?wt((h-.72)/.28):0)}it.S.stage=c?7:l,it.S.root=!c&&s>-.25&&s<5?Math.max(0,Math.floor(s)):-1,it.S.map=c?0:wt((s-4.6)/.48),it.S.night=c&&!us?1:0,document.documentElement.style.setProperty("--night-on",c?1:Dn===5?.85:0),it.setVisible(a.top>0||a.bottom<e),re("#pins").classList.toggle("on",s>5.08&&!c)}re("#nav").classList.toggle("on",i>e*.45),re("#nav").classList.toggle("hide",i>ec+4&&a.top<0&&!re("#nav").classList.contains("open")),Math.abs(i-ec)>4&&(ec=i)}addEventListener("scroll",xo,{passive:!0});addEventListener("resize",xo);if(it){it.onframe=()=>{re("#pins").classList.contains("on")&&Be("#pins span").forEach((t,n)=>{let[s,r]=it.project(it.centers[n]);t.style.transform=`translate(${s}px,${r}px) translate(-50%,-50%)`})};let i=0,e=0;addEventListener("pointermove",t=>{it.pointer(t.clientX,t.clientY,Math.hypot(t.clientX-i,t.clientY-e)),i=t.clientX,e=t.clientY},{passive:!0}),Be(".hero,.fin,.roots").forEach(t=>t.addEventListener("click",n=>{n.target.closest("a,button")||it.burst()}))}re("#burger").onclick=()=>{let i=re("#nav").classList.toggle("open");re("#nav").classList.remove("hide"),re("#burger").setAttribute("aria-expanded",i)};re("#menu").onclick=i=>{i.target.closest("a")&&(re("#nav").classList.remove("open"),re("#burger").setAttribute("aria-expanded",!1))};var yn=re("#audio"),ci=null,sc,Ri;re("#song").onclick=async()=>{if(!yn.paused)return yn.pause();if(!Ri&&location.protocol!=="file:")try{Ri=new AudioContext,ci=Ri.createAnalyser(),ci.fftSize=256,sc=new Uint8Array(ci.frequencyBinCount),Ri.createMediaElementSource(yn).connect(ci),ci.connect(Ri.destination)}catch{ci=null}Ri&&Ri.resume();try{await yn.play()}catch{}Au()};["play","pause","ended"].forEach(i=>yn.addEventListener(i,()=>re("#song").setAttribute("aria-pressed",!yn.paused)));var xn=re("#hope"),cs=re("#snd"),Xn=ir.get("jijau-snd")!=="0",fo=!1,tc=0;xn.volume=0;function M0(i){cancelAnimationFrame(tc);let e=xn.volume,t=performance.now();i&&xn.paused&&xn.play().catch(()=>{});let n=s=>{let r=wt((s-t)/(i?3500:700));xn.volume=wt(e+(i-e)*r),r<1?tc=requestAnimationFrame(n):i||xn.pause()};tc=requestAnimationFrame(n)}var yo=()=>{cs.setAttribute("aria-pressed",Xn),M0(Xn&&!fo&&!document.hidden?.4:0)};cs.setAttribute("aria-pressed",Xn);["play","pause"].forEach(i=>xn.addEventListener(i,()=>cs.classList.toggle("live",!xn.paused)));cs.onclick=()=>{Xn=xn.paused||!Xn,ir.set("jijau-snd",Xn?1:0),yo()};var Eu=i=>{["pointerup","keydown"].forEach(e=>removeEventListener(e,Eu)),Xn&&!i.target.closest?.("#snd,#song,[data-play],#screen,#reel")&&yo()};["pointerup","keydown"].forEach(i=>addEventListener(i,Eu));document.addEventListener("visibilitychange",()=>{(!xn.paused||document.visibilityState==="visible"&&cs.dataset.on)&&yo(),cs.dataset.on=Xn&&!fo?1:""});var _o=i=>{i!==fo&&(fo=i,(i?!xn.paused:Xn)&&yo())};["play","pause","ended"].forEach(i=>yn.addEventListener(i,()=>_o(!yn.paused)));var nc=0;function Au(){if(yn.paused||!it){it&&(it.S.beat=0);return}let i;if(ci){ci.getByteFrequencyData(sc),i=0;for(let e=1;e<7;e++)i+=sc[e];i/=1530,nc+=(i-nc)*.04,i=wt((i-nc)*5+i*.22)}else i=Math.pow(Math.abs(Math.sin(yn.currentTime*3.1)),8)*.7;it.S.beat=ht?0:i,requestAnimationFrame(Au)}var _n=(i,e,t={})=>new IntersectionObserver((n,s)=>n.forEach(r=>{r.isIntersecting?(e(!0),t.once&&s.disconnect()):t.once||e(!1)}),{threshold:t.th||0}).observe(i);function Li(i){let e=i.getBoundingClientRect(),t=Math.min(devicePixelRatio,2);i.width=e.width*t,i.height=e.height*t;let n=i.getContext("2d");return n.setTransform(t,0,0,t,0,0),[n,e.width,e.height]}var Mo=(i,e)=>{let t=i.clientWidth,n=i.clientHeight,s=0;new ResizeObserver(()=>{i.clientWidth===t&&i.clientHeight===n||(t=i.clientWidth,n=i.clientHeight,clearTimeout(s),s=setTimeout(e,120))}).observe(i)},hs=(i,e)=>{let t=e.getBoundingClientRect();return[i.clientX-t.left,i.clientY-t.top]},po=re("#vow");qt.push(()=>{po.innerHTML=po.textContent.split(" ").map(i=>`<span>${Pi(i)}</span>`).join(" "),Ru()});var Ru=()=>{let i=po.getBoundingClientRect(),e=wt((innerHeight*.88-i.top)/(innerHeight*.6)),t=Be("span",po);t.forEach((n,s)=>n.classList.toggle("lit",ht||s/t.length<e))};addEventListener("scroll",Ru,{passive:!0});{let S=function(m){if(!l)return;let g=e.getBoundingClientRect(),y=wt(-g.top/(g.height-innerHeight)),E=ht?1:wt((-g.top+innerHeight*.75)/(innerHeight*1.15));if(Math.abs(y-h)>4e-4||E<1){h=y;let w=y<.3?0:y<.6?1:2;Be(".chap").forEach((T,p)=>T.classList.toggle("on",p===w));let A=wt((y-.1)/.12);if(t.style.opacity=A,n.style.opacity=1-wt((y-.16)/.1),A<1||y<.27){a.clearRect(0,0,o,c);let T=Math.max(1.5,o/190);for(let p of u){let M=wt(E*1.6-p[5]*.6),N=1-M*M*(3-2*M);a.fillStyle=p[2],a.globalAlpha=1-N*.7,a.fillRect((p[0]+p[3]*N)*o,(p[1]+p[4]*N+(N?Math.sin(m/900+p[5]*9)*.01:0))*c,T,T)}}Be("#rings path").forEach((T,p)=>{let M=wt((y-.32-p*.085)/.13);T.style.strokeDashoffset=1-M,T.style.opacity=M?1-p*.06:0}),Be("#rings text").forEach((T,p)=>{let M=y>.4+p*.085;M&&T.style.opacity!=="1"&&vo(T.firstElementChild),T.style.opacity=M?1:0})}requestAnimationFrame(S)},i=[[265,"1",["village","गाव"],-80],[290,"3",["free hospitals","मोफत रुग्णालये"],-153],[315,"10",["free CBSE schools","मोफत CBSE शाळा"],-36],[340,"35",["free ambulances","मोफत रुग्णवाहिका"],-141],[363,"54",["free libraries","मोफत अभ्यासिका"],-55],[387,"5",["districts of Konkan","कोकणातील जिल्हे"],-100]],e=re("#story"),t=re("#pair"),n=re("#grainp"),s=Uint8Array.from(atob(vn.pair),m=>m.charCodeAt(0)),r=s.length/4,a,o,c,l=!1,h=-1,d=0,u=Array.from({length:r},(m,g)=>{let y=s[g*4+2]<<8|s[g*4+3],E=Math.random()*6.283,w=.5+Math.random()*.9;return[s[g*4]/256,s[g*4+1]/256,`rgb(${(y>>11)*8},${(y>>5&63)*4},${(y&31)*8})`,Math.cos(E)*w,Math.sin(E)*w,Math.random()]}),f=m=>{let g="";for(let y=0;y<=90;y++){let E=y/90*6.2832-1.57,w=m*(1+.012*Math.sin(E*3+m)+.009*Math.sin(E*5+m*2));g+=(y?"L":"M")+(400+Math.cos(E)*w).toFixed(1)+" "+(400+Math.sin(E)*w).toFixed(1)}return g};qt.push(()=>{re("#rings").innerHTML=i.map(([m,g,y,E])=>{let w=400+Math.cos(E*Math.PI/180)*m,A=400+Math.sin(E*Math.PI/180)*m;return`<path d="${f(m)}" pathLength="1" stroke-dasharray="1 1"/><text x="${w}" y="${A+6}" text-anchor="middle"><tspan>${g}</tspan> ${Ke(y)}</text>`}).join(""),h=-1});let v=()=>{[a,o,c]=Li(n),h=-1};v(),Mo(e.firstElementChild,v),_n(e,m=>{m&&!l?(l=!0,requestAnimationFrame(S)):m||(l=!1)})}{let i=re("#fog"),e=re(".sight"),t=re(".sight-img"),n,s,r,a=0,o=()=>{[n,s,r]=Li(i),n.globalCompositeOperation="source-over",n.clearRect(0,0,s,r);let d=t.naturalWidth||4,u=t.naturalHeight||3,f=Math.max(s/d,r/u)*1.06,v=document.createElement("canvas");v.width=60,v.height=Math.max(8,Math.round(36*r/s));let S=v.width/s,m=t,g=d,y=u;for(;g>d*f*S*2;){let E=document.createElement("canvas");E.width=Math.ceil(g/2),E.height=Math.ceil(y/2),E.getContext("2d").drawImage(m,0,0,E.width,E.height),m=E,g=E.width,y=E.height}v.getContext("2d").drawImage(m,(s-d*f)/2*S,(r-u*f)*.3*S,d*f*S,u*f*S),n.imageSmoothingEnabled=!0,n.imageSmoothingQuality="high",n.drawImage(v,0,0,s,r),n.fillStyle="rgba(226,222,205,.56)",n.fillRect(0,0,s,r)},c=(d,u,f)=>{n.globalCompositeOperation="destination-out";let v=n.createRadialGradient(d,u,f*.25,d,u,f);v.addColorStop(0,"rgba(0,0,0,.9)"),v.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=v,n.beginPath(),n.arc(d,u,f,0,7),n.fill()},l=()=>{o(),Mo(e,()=>{e.classList.contains("clear")?[n,s,r]=Li(i):o()})};t.complete&&t.naturalWidth?l():t.addEventListener("load",l);let h=(d,u)=>{if(!n||a||e.classList.contains("clear"))return;let f=performance.now(),v=ht?1:2600,S=Math.hypot(Math.max(d,s-d),Math.max(u,r-u))*1.5,m=g=>{let y=wt((g-f)/v),E=30+S*y*y*(3-2*y);c(d,u,E),c(d,u,E*.9),y<1?a=requestAnimationFrame(m):(n.clearRect(0,0,s,r),a=0)};a=requestAnimationFrame(m),setTimeout(()=>e.classList.add("clear"),ht?0:1100)};re("#clearfog").onclick=d=>{h(s*.62,r*.42)},e.addEventListener("click",d=>{d.target.closest(".sight-txt")||h(...hs(d,e))}),re("#refog").onclick=()=>{a||(e.classList.remove("clear"),i.style.transition="none",i.style.opacity=0,o(),i.offsetWidth,i.style.transition="opacity .9s",i.style.opacity=1,re("#clearfog").focus({preventScroll:!0}))}}var S0={x:["X-rays","एक्स-रे"],s:["sonographies","सोनोग्राफी"],d:["dental check-ups","दंत तपासण्या"],c:["cataract surgeries","मोतीबिंदू शस्त्रक्रिया"],o:["surgeries","शस्त्रक्रिया"],oo:["other operations","इतर शस्त्रक्रिया"]},Mu=[{n:["Zadpoli","झडपोली"],i:"heal3",tel:"9921892219",p:["More than 50 lakh people have received free care here, in a mostly tribal region, over more than a decade. The infant care centre has supported more than 10,000 births.","दहा वर्षांहून अधिक काळ प्रामुख्याने आदिवासी भागात सेवा. ५० लाखांहून अधिक लोकांना येथे मोफत उपचार मिळाले आहेत."],v:[[100,"x"],[100,"s"],[100,"d"],[25,"c"],[10,"oo"]]},{n:["Shahapur","शहापूर"],i:"heal22",tel:"9921892219",p:["Crystal Care hospital: cancer surgery, angiography, angioplasty and spine surgery, with a free dialysis centre.","क्रिस्टल केअर रुग्णालय: कर्करोग शस्त्रक्रिया, अँजिओग्राफी, अँजिओप्लास्टी, मणक्याच्या शस्त्रक्रिया आणि मोफत डायलिसिस केंद्र."],v:[[100,"s"],[25,"c"],[20,"o"]]},{n:["Ratnagiri","रत्नागिरी"],i:"heal21",tel:"7208612222",p:["Specialised care for the south of Konkan: cancer surgery, angiography, angioplasty, spine surgery and dialysis.","कर्करोग शस्त्रक्रिया, अँजिओग्राफी, अँजिओप्लास्टी, मणक्याच्या शस्त्रक्रिया आणि डायलिसिससह विशेष सेवा."],v:[[50,"s"],[25,"c"],[20,"o"]]}],hi=1,uo=0,Ci=!1,Qs=!1;function b0(){re("#htabs").innerHTML=Mu.map((i,e)=>`<button role="tab" type="button" id="ht${e}" aria-controls="hp${e}" data-i="${e}">${Ke(i.n)}<i></i></button>`).join(""),re("#hbody").innerHTML=Mu.map((i,e)=>`<div class="hp" id="hp${e}" role="tabpanel" aria-labelledby="ht${e}"><div class="hpic"><img src="${Ni(i.i)}" alt="${Ke(["Jijau hospital, ","जिजाऊ रुग्णालय, "])}${Ke(i.n)}" loading="lazy"></div><div class="hinfo"><p>${Ke(i.p)}</p>${i.v.map(([t,n])=>`<div class="svc"><b>${t}+</b><span>${Ke(S0[n])}</span><div class="dots" aria-hidden="true">${Array.from({length:t},(s,r)=>`<i style="--i:${r}"></i>`).join("")}</div></div>`).join("")}<div class="row"><a class="btn gold" href="tel:${i.tel}">${Ke(["Call","कॉल करा"])} ${i.tel}</a><button class="btn line" type="button" data-sheet="healthcare">${Ke(["Full details","सविस्तर माहिती"])}</button></div></div></div>`).join(""),tr(hi)}function tr(i){hi=i,uo=0,Be("#htabs button").forEach((e,t)=>{e.setAttribute("aria-selected",t===i),e.tabIndex=t===i?0:-1,e.lastElementChild.style.transform=""}),Be(".hp").forEach((e,t)=>e.classList.toggle("on",t===i)),Qs&&sr(Be(".hp")[i]),re("#hhold").textContent=Ke(Ci?["Resume slideshow","पुन्हा सुरू करा"]:["Pause slideshow","स्लाइड थांबवा"]),re("#hhold").setAttribute("aria-pressed",Ci)}{let i=re("#hospitals"),e=0;ht&&(Ci=!0);let t=()=>Ci||document.hidden||re("#hbody").matches(":hover")||re("#htabs").matches(":hover")||re("#hbody").matches(":focus-within")||Be("dialog").some(s=>s.open),n=s=>{if(!Qs)return;let r=Math.min(1500,s-e);e=s,t()||(uo+=r,uo>=4e3&&tr((hi+1)%3));let a=Be("#htabs i")[hi];a&&(a.style.transform=`scaleX(${Ci?1:uo/4e3})`),requestAnimationFrame(n)};_n(re("#hbody"),s=>{s&&!Qs?(Qs=!0,sr(Be(".hp")[hi]),e=performance.now(),requestAnimationFrame(n)):s||(Qs=!1)},{th:.15}),re("#hhold").onclick=()=>{Ci=!Ci,tr(hi)}}re("#htabs").onclick=i=>{let e=i.target.closest("button");e&&tr(+e.dataset.i)};re("#htabs").onkeydown=i=>{let e={ArrowRight:1,ArrowLeft:2}[i.key];e&&(tr((hi+e)%3),re("#ht"+hi).focus())};qt.push(b0,()=>{re("#trio").innerHTML=[["50+",["free clinics with 100+ doctors, where patients are treated without paying a rupee","मोफत दवाखाने, १०० हून अधिक डॉक्टर. एक रुपयाही न घेता उपचार."]],["25,000+",["patients treated at the clinics so far","रुग्णांवर दवाखान्यांत उपचार"]],["50,000+",["health check-ups carried out","आरोग्य तपासण्या पूर्ण"]]].map(i=>`<div><b>${i[0]}</b><p>${Ke(i[1])}</p></div>`).join("")});{let S=function(){let ne=l[2]/t.getBoundingClientRect().width;t.setAttribute("viewBox",l.join(" "));let D=[],ee=new Set;i.map((ae,ue)=>ue).sort((ae,ue)=>(ue===d)-(ae===d)||i[ue][4]-i[ae][4]).forEach(ae=>{let ue=i[ae],B=(ue[an].length*4.4+5)*ne,Se=s(ue[2]),Le=r(ue[3])-16*ne;D.every(be=>Math.abs(be[0]-Se)>be[2]+B||Math.abs(be[1]-Le)>17*ne)&&(D.push([Se,Le,B]),ee.add(ae))}),f("#m-st").innerHTML=i.map((ae,ue)=>{let B=s(ae[2]),Se=r(ae[3]);return`<g>${Array.from({length:ae[4]},(Le,be)=>`<circle cx="${B+(be-(ae[4]-1)/2)*9*ne}" cy="${Se}" r="${(d===ue?7.5:5.2)*ne}" fill="#ffc51f" stroke="#0d2467" stroke-width="${1.6*ne}"/>`).join("")}${c===3&&ae[3]>19||!ee.has(ue)?"":`<text x="${B}" y="${Se-11*ne}" text-anchor="middle" font-size="${15*ne}">${ae[an]}</text>`}</g>`}).join(""),f("#m-dn").innerHTML=c===3?ho.map((ae,ue)=>[ae,[[73.55,20.12],[73.75,19.28],[73.6,18.62],[73.95,17.35],[74.1,15.95]][ue]]).map(([ae,ue])=>`<text class="dn" x="${s(ue[0])}" y="${r(ue[1])}" font-size="${17*ne}" text-anchor="start">${Ke(ae.n)}</text>`).join(""):"",u=ne},m=function(ne){c=ne,Be("#zoom button").forEach((B,Se)=>B.setAttribute("aria-pressed",Se===ne));let D=l||v(),ee=v(),ae=performance.now();cancelAnimationFrame(h);let ue=B=>{let Se=ht?1:wt((B-ae)/700),Le=1-Math.pow(1-Se,3);l=D.map((be,me)=>be+(ee[me]-be)*Le),S(),Se<1&&(h=requestAnimationFrame(ue))};ue(ae)},X=function(ne){if(!y)return;let D=Math.min(60,ne-E);E=ne;let ee=u*(t.clientWidth<500?.088:.105),ae=f("#m-l"),ue=f("#m-t");if(g.forEach((B,Se)=>{if(B.s==="idle"){if(B.w-=D,B.w<=0&&Se&&!ht){let Le=i.map((be,me)=>me).filter(be=>V(i[be])&&!g.some(me=>me!==B&&me.s!=="idle"&&a([s(i[me.h][2]),r(i[me.h][3])],[s(i[be][2]),r(i[be][3])])<75*u));if(B.w=700,Le.length){let be=Le[Math.floor(Math.random()*Le.length)],me=i[be];for(let Je=0;Je<12;Je++){let He=Math.random()*6.28,ut=(75+Math.random()*45)*u,rt=[s(me[2])+Math.cos(He)*ut,r(me[3])+Math.sin(He)*ut*.7];if(M(rt)){k(B,be,rt);break}}}}}else if(B.s==="stay")B.w-=D,B.w<=0&&(B.s="back",B.goal=[s(i[B.h][2]),r(i[B.h][3])],Math.abs(B.goal[0]-B.x)>2*u&&(B.f=B.goal[0]<B.x?-1:1),B===T&&(w=null,R(null)));else{let Le=B.goal[0]-B.x,be=B.goal[1]-B.y,me=Math.hypot(Le,be),Je=(B===T?.075:.034)*u*D;me<=Je||me<.01?([B.x,B.y]=B.goal,B.s==="go"?(B.s="stay",B.w=B===T?3500:1300,B===T&&(B.f=B.x<B.pin[0]?1:-1)):(B.s="idle",B.w=900+Math.random()*2600)):(B.x+=Le/me*Je,B.y+=be/me*Je)}B.g.setAttribute("visibility",B.s==="idle"?"hidden":"visible"),B.s!=="idle"&&(B.g.setAttribute("transform",`translate(${B.x},${B.y}) scale(${B.f*ee},${ee}) translate(-320,-160)`),B.pf!==B.f&&(B.pf=B.f,B.tx.forEach((Le,be)=>Le.setAttribute("transform",B.f<0?`translate(${[448,504][be]},0) scale(-1,1)`:""))),B.bl.setAttribute("opacity",Math.floor(ne/220+Se)%2?1:0))}),f("#m-calls").innerHTML=g.filter(B=>B!==T&&(B.s==="go"||B.s==="stay")).map(B=>[0,.5].map(Se=>{let Le=(ne/1500+Se)%1;return`<circle class="pulse" cx="${B.pin[0]}" cy="${B.pin[1]}" r="${(4+Le*16)*u}" opacity="${1-Le}"/>`}).join("")+`<circle cx="${B.pin[0]}" cy="${B.pin[1]}" r="${3.5*u}" fill="#fff"/>`).join(""),w){let B=i[T.h];[ae,ue].forEach(Se=>Se.setAttribute("visibility","visible")),ae.setAttribute("x1",s(B[2])),ae.setAttribute("y1",r(B[3])),ae.setAttribute("x2",w[0]),ae.setAttribute("y2",w[1]),ue.setAttribute("transform",`translate(${w}) scale(${u*9})`)}else[ae,ue].forEach(B=>B.setAttribute("visibility","hidden"));ht||requestAnimationFrame(X)},i=[["Titwala","टिटवाळा",73.203,19.297,1],["Thane","ठाणे",72.978,19.218,2],["Kalyan","कल्याण",73.135,19.243,1],["Badlapur","बदलापूर",73.265,19.155,1],["Boisar","बोईसर",72.756,19.8,1],["Jawhar","जव्हार",73.228,19.913,1],["Rajapur","राजापूर",73.518,16.657,1],["Ambadi","अंबाडी",73.06,19.44,1],["Vikramgad","विक्रमगड",73.09,19.82,1],["Wada","वाडा",73.135,19.655,1],["Ratnagiri","रत्नागिरी",73.33,16.99,4],["Palghar","पालघर",72.775,19.697,2],["Lanja","लांजा",73.548,16.855,1],["Dahanu","डहाणू",72.75,19.97,1],["Kasara","कसारा",73.475,19.645,1],["Sindhudurg","सिंधुदुर्ग",73.69,16.11,2],["Raigad","रायगड",73.18,18.52,2],["Nalasopara","नालासोपारा",72.83,19.418,1],["Bhiwandi","भिवंडी",73.063,19.296,1],["Shahapur","शहापूर",73.33,19.452,3],["Zadpoli","झडपोली",73.045,19.752,3],["Safale","सफाळे",72.835,19.577,1],["Murbad","मुरबाड",73.39,19.257,1],["Mokhada","मोखाडा",73.34,19.93,1]],e="http://www.w3.org/2000/svg",t=re("#ambmap"),n=Math.cos(18.3*Math.PI/180)*100,s=ne=>(ne-72.5)*n,r=ne=>(20.4-ne)*100,a=(ne,D)=>Math.hypot(ne[0]-D[0],ne[1]-D[1])*1.112,o=[[["Palghar & Thane","पालघर, ठाणे"],72.6,73.85,19,20.25],[["Raigad","रायगड"],72.75,73.75,17.85,19.1],[["Ratnagiri & Sindhudurg","रत्नागिरी, सिंधुदुर्ग"],72.95,74.3,15.65,18],[["All Konkan","संपूर्ण कोकण"],72.4,74.4,15.65,20.3]],c=0,l=null,h=0,d=null,u=1;t.innerHTML=`<g>${Object.values(vn.map).flat().map(ne=>`<path class="d" d="M${ne.map(D=>s(D[0]).toFixed(1)+" "+r(D[1]).toFixed(1)).join("L")}Z"/>`).join("")}</g><g id="m-dn"></g><line id="m-l" stroke="#ffc51f" stroke-dasharray="6 6" stroke-width="3" vector-effect="non-scaling-stroke" visibility="hidden"/><g id="m-st"></g><g id="m-t" visibility="hidden"><circle r="1.6" fill="none" stroke="#fff" stroke-width="3" vector-effect="non-scaling-stroke"/><circle r=".6" fill="#fff"/></g><g id="m-calls"></g><g id="m-vans"></g>`;let f=ne=>t.querySelector(ne),v=()=>{let ne=o[c],D=t.getBoundingClientRect(),ee=D.width/D.height,ae=s(ne[1]),ue=r(ne[4]),B=s(ne[2])-ae,Se=r(ne[3])-ue;if(B/Se<ee){let Le=Se*ee;ae-=(Le-B)/2,B=Le}else{let Le=B/ee;ue-=(Le-Se)/2,Se=Le}return[ae,ue,B,Se]},g=Array.from({length:5},(ne,D)=>{let ee=document.createElementNS(e,"g");return ee.setAttribute("class","van-s"),ee.innerHTML=$l(),f("#m-vans").append(ee),{g:ee,x:0,y:0,h:null,s:"idle",w:D*1100,f:1,tx:[...ee.querySelectorAll(".tx")],bl:ee.querySelector(".bl")}}),y=!1,E=0,w=null,A=Be("path.d",t),T=g[0],p=ne=>{let D=0,ee=1e9;return i.forEach((ae,ue)=>{let B=a(ne,[s(ae[2]),r(ae[3])]);B<ee&&(ee=B,D=ue)}),[D,ee]},M=ne=>{let D=t.createSVGPoint();return D.x=ne[0],D.y=ne[1],A.some(ee=>ee.isPointInFill(D))},N=(ne,D)=>{let ee=i[ne],ae=Math.max(1,Math.round(D));re("#dispatch").textContent=an?`सर्वात जवळचे ठिकाण: ${ee[1]}, सरळ रेषेत सुमारे ${ae} किमी. येथे ${ee[4]} रुग्णवाहिका.`:`Closest station: ${ee[0]}, about ${ae} km in a straight line. ${ee[4]>1?ee[4]+" ambulances are":"One ambulance is"} based there.`},R=ne=>{ne!==d&&(d=ne,S())},I=ne=>{let D=new DOMPoint(ne.clientX,ne.clientY).matrixTransform(t.getScreenCTM().inverse());return[D.x,D.y]},k=(ne,D,ee)=>{let ae=i[D];ne.h=D,ne.x=s(ae[2]),ne.y=r(ae[3]),ne.pin=ee,ne.f=ee[0]<ne.x?-1:1,ne.goal=[ee[0]-ne.f*38*u,ee[1]-6*u],ne.f=ne.goal[0]<ne.x?-1:1,ne.s="go"},L=()=>{g.forEach((ne,D)=>{ne.s="idle",ne.w=500+D*900}),w=null};t.addEventListener("pointermove",ne=>{!w&&ne.pointerType==="mouse"&&R(p(I(ne))[0])}),t.addEventListener("pointerleave",()=>{w||R(null)}),t.addEventListener("click",ne=>{let D=I(ne),[ee,ae]=p(D),ue=i[ee],B=[s(ue[2]),r(ue[3])];if(!M(D))for(let Se=.04;Se<1;Se+=.04){let Le=[D[0]+(B[0]-D[0])*Se,D[1]+(B[1]-D[1])*Se];if(M(Le)){D=Le;break}}w=D,R(ee),N(ee,a(D,B)),k(T,ee,D),ht&&(T.x=T.goal[0],T.y=T.goal[1]),(!y||ht)&&(y=!0,E=performance.now(),requestAnimationFrame(X))});let V=ne=>{let D=s(ne[2]),ee=r(ne[3]),ae=l[2]*.06,ue=l[3]*.06;return D>l[0]+ae&&D<l[0]+l[2]-ae&&ee>l[1]+ue&&ee<l[1]+l[3]-ue};_n(t,ne=>{ne&&!y?(y=!0,E=performance.now(),requestAnimationFrame(X)):ne||(y=!1)},{th:.1}),qt.push(()=>{re("#zoom").innerHTML=o.map((ne,D)=>`<button type="button" data-i="${D}" aria-pressed="${D===c}">${Ke(ne[0])}</button>`).join(""),re("#dispatch").textContent="",l=v(),S()}),re("#zoom").onclick=ne=>{let D=ne.target.closest("button");D&&(L(),d=null,re("#dispatch").textContent="",m(+D.dataset.i))},Mo(t,()=>{l=v(),S()}),re("#van").innerHTML=`<svg viewBox="0 0 640 286">${$l()}</svg>`;let $=re("#van"),z=Be(".wh",$),j=re(".bl",$),W=0,se=0,pe=!1,ve=ne=>{if(!pe)return;let D=re("#drive").getBoundingClientRect(),ee=innerWidth,ae=wt((innerHeight-D.top)/(innerHeight+D.height));se=-$.clientWidth*.6+ae*(ee*.95),W+=(se-W)*.07,$.style.transform=`translateX(${W}px)`,z.forEach(ue=>ue.setAttribute("transform",`rotate(${W*1.7})`)),j.setAttribute("opacity",Math.floor(ne/240)%2?1:0),requestAnimationFrame(ve)};_n(re("#drive"),ne=>{ne&&!pe?(pe=!0,requestAnimationFrame(ve)):ne||(pe=!1)})}{let i=[["10",["free CBSE schools","मोफत CBSE शाळा"],["English-medium schools with buses, science labs, computer rooms, books and residential places, all free of charge.","स्कूल बस, विज्ञान प्रयोगशाळा, संगणक कक्ष, पुस्तके आणि निवास, सर्व काही मोफत."],"educ17"],["35 lakh+",["notebooks every year","वह्या दरवर्षी"],["Handed out free to students in all five districts of Konkan.","कोकणातील पाचही जिल्ह्यांतील विद्यार्थ्यांना मोफत वाटप."],"educ45","३५ लाख+"],["15,000+",["students in free coaching","विद्यार्थी मोफत शिकवणीत"],["Extra classes for standards 5 to 10. From standard 9, free JEE and NEET preparation with teachers from IIT backgrounds.","इयत्ता ५ ते १० साठी शिकवणी. नववीपासून IIT पार्श्वभूमीच्या शिक्षकांकडून JEE व NEET ची मोफत तयारी."],"educ16"],["405+",["children, one home","मुले, एक घर"],["A free residential school in Zadpoli for children with disabilities. Five alumni work at IDBI Bank; 11 hold administrative posts.","झडपोली येथील दिव्यांग मुलांसाठी मोफत निवासी शाळा. ५ माजी विद्यार्थी IDBI बँकेत, ११ प्रशासकीय पदांवर."],"educ0"],["50,000+",["at career camps each year","विद्यार्थी दरवर्षी करिअर शिबिरांत"],["Free guidance on careers, higher education and competitive exams.","करिअर, उच्च शिक्षण आणि स्पर्धा परीक्षांविषयी मोफत मार्गदर्शन."],"educ34"],["50+",["new schools ahead","नवीन शाळांचे ध्येय"],["We aspire to establish 50+ new CBSE schools in Maharashtra.","महाराष्ट्रात ५० हून अधिक नवीन CBSE शाळा उभारण्याचे आमचे ध्येय."],"educ27"]],e=0,t=re("#pad"),n=!1;_n(t,()=>{n=!0,s()},{th:.5,once:!0});let s=()=>Be(".pg",t).forEach((d,u)=>{d.classList.toggle("gone",u<e),d.tabIndex=u===e?0:-1,d.setAttribute("aria-hidden",u!==e),u===e&&n&&sr(d)});qt.push(()=>{t.innerHTML=i.map((d,u)=>`<button type="button" class="pg" style="z-index:${i.length-u}"><span class="in"><span><b>${an&&d[4]?d[4]:d[0]}</b><h3>${Ke(d[1])}</h3><p>${Ke(d[2])}</p></span><img src="${Ni(d[3])}" alt="" loading="lazy"></span><small>${u<i.length-1?Ke(["Lift to turn","पान उचला"]):Ke(["Start again","पुन्हा सुरुवातीपासून"])}</small></button>`).join(""),s()});let r=null,a=0,o=()=>t.clientHeight,c=(d,u)=>{d.style.setProperty("--a",u+"deg"),d.style.setProperty("--sh",Math.min(.9,Math.abs(u)/90))},l=d=>{let u=e+d;Be(".pg",t).forEach(f=>{f.classList.remove("held"),f.style.removeProperty("--a"),f.style.removeProperty("--sh")}),e=u>=i.length?0:Math.max(0,u),s()};t.addEventListener("pointerdown",d=>{let u=Be(".pg",t)[e];r={x:d.clientX,y:d.clientY,p:u,back:null,a:0,touch:d.pointerType==="touch"},a=0}),t.addEventListener("pointermove",d=>{if(!r){if(d.pointerType==="mouse"&&!ht){let S=Be(".pg",t)[e],m=hs(d,t)[1]/o();c(S,Math.max(0,m-.35)*26)}return}let u=d.clientX-r.x,f=r.y-d.clientY,v=r.touch?Math.abs(u)>Math.abs(f)?-u:0:f;if(a=Math.max(a,Math.abs(v)),a>6&&t.setPointerCapture(d.pointerId),v>=0)r.back&&(r.back.classList.remove("held"),r.back.style.removeProperty("--a"),r.back=null),r.p.classList.add("held"),r.a=Math.min(178,v/o()*(r.touch?260:200)),c(r.p,r.a),r.p.style.visibility=r.a>90?"hidden":"";else if(e>0){let S=Be(".pg",t)[e-1];c(r.p,0),r.back=S,S.classList.remove("gone"),S.classList.add("held"),r.a=Math.max(0,90+v/o()*170),c(S,r.a)}});let h=()=>{if(!r)return;let d=r;if(r=null,d.p.style.visibility="",a<6)return l(1);if(d.back)return d.a<62?l(-1):l(0);l(d.a>50?1:0)};t.addEventListener("pointerup",h),t.addEventListener("pointercancel",()=>{r&&(r=null,Be(".pg",t).forEach(d=>{d.style.visibility=""}),l(0))}),t.addEventListener("pointerleave",()=>{r||c(Be(".pg",t)[e],0)}),t.onkeydown=d=>{let u={ArrowLeft:-1,ArrowRight:1," ":1,Enter:1}[d.key];u&&(d.preventDefault(),l(u),Be(".pg",t)[e].focus({preventScroll:!0}))}}{let w=function(){[r,a,o]=Li(e);let T=E("4,000+",t),p=E("8,000+",n);for(let M=0;M<s;M++){let N=g[M]*6.283*7,R=Math.sqrt(M*.618034%1);v[M*2]=a/2+Math.cos(N)*R*a*.8,v[M*2+1]=o/2+Math.sin(N)*R*o*.8;let I=L=>{S[M*2]=m[M*2]=0},k=L=>{let V=g[M]<.5?g[(M+7)%s]*o*.1:o*(.9+g[(M+7)%s]*.1);L[M*2]=g[(M+3)%s]*a,L[M*2+1]=V};if(I(),M<t){let L=T[M%T.length];S[M*2]=L[0],S[M*2+1]=L[1],k(m)}else{let L=p[(M-t)%p.length];m[M*2]=L[0],m[M*2+1]=L[1],k(S)}}l<0&&f.set(v)},A=function(T){if(!c)return;let p=Math.min(3,(T-u)/16.7||1);u=T;let M=i.getBoundingClientRect(),N=wt(-M.top/(M.height-innerHeight)),R=N<.24?0:N<.62?1:2;R!==l&&(l=R,y=[v,S,m][R],Be(".cw").forEach((L,V)=>L.classList.toggle("on",V===R))),r.clearRect(0,0,a,o);let I=Math.max(1.25,Math.min(2.3,a/640)),k=T/1e3;for(let L=0;L<2;L++){let V=L?t:0,X=L?s:t,$=l===0||l===L+1;r.globalAlpha=l===0?.8:$?1:.28,r.fillStyle=us?L?"#1c3a6e":"#a8690c":L?"#f4eddc":"#f0b63a";for(let z=V;z<X;z++){let j=z*2,W=1-Math.pow(1-(.035+.06*g[z]),p),se=l===0||!$?9:.5,pe=f[j],ve=f[j+1];pe+=(y[j]+Math.sin(k*.5+g[z]*40)*se-pe)*(ht?1:W),ve+=(y[j+1]+Math.cos(k*.4+g[z]*70)*se-ve)*(ht?1:W);let ne=pe-h,D=ve-d,ee=ne*ne+D*D;if(ee<5200){let ue=(1-ee/5200)*7/(Math.sqrt(ee)+1);pe+=ne*ue,ve+=D*ue}f[j]=pe,f[j+1]=ve;let ae=I*(.75+g[z]*.5)*($&&l?1.55:1);r.fillRect(pe,ve,ae,ae)}}r.globalAlpha=1,requestAnimationFrame(A)},i=re("#crowd"),e=re("#people"),t=4e3,n=8e3,s=t+n,r,a,o,c=!1,l=-1,h=-999,d=-999,u=0,f=new Float32Array(s*2),v=new Float32Array(s*2),S=new Float32Array(s*2),m=new Float32Array(s*2),g=Float32Array.from({length:s},Math.random),y=v,E=(T,p)=>{let M=document.createElement("canvas"),N=M.width=Math.round(a),R=M.height=Math.round(o),I=M.getContext("2d",{willReadFrequently:!0}),k=Math.min(a*.3,o*.46);I.font=`750 ${k}px Anek`;let L=I.measureText(T).width;L>a*.86&&(k*=a*.86/L),I.font=`750 ${k}px Anek`,I.textAlign="center",I.fillText(T,N/2,R*.44+k*.3);let V=I.getImageData(0,0,N,R).data,X=0;for(let j=3;j<V.length;j+=4)V[j]>128&&X++;let $=Math.sqrt(X/p)*.985,z=[];for(let j=0;j<R;j+=$)for(let W=0;W<N;W+=$)V[(Math.floor(j)*N+Math.floor(W))*4+3]>128&&z.push([W+(Math.random()-.5)*$*.5,j+(Math.random()-.5)*$*.5]);for(let j=z.length-1;j>0;j--){let W=Math.floor(Math.random()*(j+1));[z[j],z[W]]=[z[W],z[j]]}return z};i.addEventListener("pointermove",T=>{[h,d]=hs(T,e)}),i.addEventListener("pointerleave",()=>{h=-999}),document.fonts.ready.then(()=>document.fonts.load("750 100px Anek","4,000+")).then(()=>{w(),Mo(i.firstElementChild,w),_n(i,T=>{T&&!c?(c=!0,requestAnimationFrame(A)):T||(c=!1)})})}{let g=function(){[n,r,a]=Li(e),[s]=Li(t),o=[];let w=a*.92,A=document.createElement("canvas"),T=A.width=Math.round(r),p=A.height=Math.round(a),M=A.getContext("2d",{willReadFrequently:!0});M.font=`750 ${w}px Anek`;let N=M.measureText("1,00,000+").width;N>r*.94&&(w*=r*.94/N,M.font=`750 ${w}px Anek`),M.textBaseline="alphabetic";let R=M.measureText("1,00,000+").width,I=(r-R)/2,k=a/2+w*.34;M.fillText("1,00,000+",I,k),n.font=M.font,n.setLineDash([5,5]),n.lineWidth=1.2,n.strokeStyle="#8a7a5a90",n.strokeText("1,00,000+",I,k),n.setLineDash([]);let L=M.getImageData(0,0,T,p).data,V=(W,se)=>W>=0&&se>=0&&W<T&&se<p&&L[(Math.floor(se)*T+Math.floor(W))*4+3]>120,X=Math.max(1.7,w/118),$=-.32,z=w*.125,j=I;"1,00,000+".split("").forEach((W,se)=>{let pe=I+M.measureText("1,00,000+".slice(0,se+1)).width,ve=[];for(let ne=k-w;ne<k+w*.35;ne+=X){let D=null;for(let ee=j-2;ee<=pe+2;ee+=1){let ae=ne+(ee-j)*$,ue=ee>=j&&ee<pe&&V(ee,ae);if(ue&&D===null&&(D=ee),!ue&&D!==null){let B=Math.max(1,Math.round((ee-D)/z)),Se=B>1?(Math.round(ne/X)%3/3-.33)*z*.5:0;for(let Le=0;Le<B;Le++){let be=Le?D+(ee-D)*Le/B+Se:D-.8,me=Le<B-1?D+(ee-D)*(Le+1)/B+Se:ee+.8;me>be&&ve.push([be,ne+(be-j)*$,me,ne+(me-j)*$,X,ve.length])}D=null}}}o.push(...ve),j=pe}),c=o.map((W,se)=>se),S=null,ht&&(o.forEach(y),c=[]),h=o[0]?[o[0][0],o[0][1]]:[0,0],d=[...h]},y=function(w){let[A,T,p,M,N]=w,R=Math.random();n.lineCap="round",n.strokeStyle="#4a320c66",n.lineWidth=N*1.25,n.beginPath(),n.moveTo(A+.6,T+N*.75),n.lineTo(p+.6,M+N*.75),n.stroke();let I=n.createLinearGradient(A,T,p,M);I.addColorStop(0,"#8a5a10"),I.addColorStop(.22,"#cf9526"),I.addColorStop(.42+R*.16,R>.5?"#ffe3a0":"#f7cf74"),I.addColorStop(.8,"#c98e22"),I.addColorStop(1,"#80530e"),n.strokeStyle=I,n.lineWidth=N*1.08,n.beginPath(),n.moveTo(A,T),n.lineTo(p,M),n.stroke(),n.strokeStyle="#fff3cf59",n.lineWidth=N*.28,n.beginPath(),n.moveTo(A+(p-A)*.25,T+(M-T)*.25-N*.25),n.lineTo(A+(p-A)*.72,T+(M-T)*.72-N*.25),n.stroke()},E=function(w){if(!l)return;let A=Math.min(200,w-v);v=w;let T=h;if(c.length)if(u){let L=Math.pow(Math.max(26,a*.15),2),V=[],X=0;for(let $ of c){let z=o[$],j=(z[0]+z[2])/2-u[0],W=(z[1]+z[3])/2-u[1];X<26&&j*j+W*W<L?(y(z),X++,S=z):V.push($)}c=V,T=u}else{for(m+=A*o.length/11e3;m>=1&&c.length;)m--,S=o[c.shift()],y(S);S&&(T=c.length%2?[S[0],S[1]]:[S[2],S[3]])}else u?T=u:T=[r*.96,a*.2];let p=1-Math.exp(-A/(u?40:90));h[0]+=(T[0]-h[0])*p,h[1]+=(T[1]-h[1])*p,s.clearRect(0,0,r,a);let M=Math.max(44,a*.24),N=-.62+(u?0:Math.sin(w/130)*.05),R=h[0]+Math.cos(N)*M,I=h[1]+Math.sin(N)*M;if(S){s.strokeStyle="#4a320c40",s.lineWidth=2;let L=14+10*Math.sin(w/500);s.beginPath(),s.moveTo(S[2]+2,S[3]+4),s.quadraticCurveTo((S[2]+R)/2+2,Math.max(S[3],I)+L+30,R+2,I+4),s.stroke(),s.strokeStyle="#d9a137",s.lineWidth=1.8,s.beginPath(),s.moveTo(S[2],S[3]),s.quadraticCurveTo((S[2]+R)/2,Math.max(S[3],I)+L+24,R,I),s.stroke()}s.save(),s.translate(h[0],h[1]),s.rotate(N),s.fillStyle="#0003",s.beginPath(),s.moveTo(2,5),s.lineTo(M,2.5+5),s.lineTo(M,7.5),s.fill();let k=s.createLinearGradient(0,-2.6,0,2.6);k.addColorStop(0,"#f6f8fa"),k.addColorStop(.45,"#aeb6be"),k.addColorStop(1,"#5e666e"),s.fillStyle=k,s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(M*.3,-2.4,M*.94,-2.7),s.quadraticCurveTo(M+5,0,M*.94,2.7),s.quadraticCurveTo(M*.3,2.4,0,0),s.fill(),s.fillStyle="#5a4a2a",s.beginPath(),s.ellipse(M*.93,0,5,1,0,0,7),s.fill(),s.restore(),ht||requestAnimationFrame(E)},i=re("#hoop"),e=re("#cloth"),t=re("#needle"),n,s,r,a,o=[],c=[],l=!1,h=[0,0],d=[0,0],u=null,f=0,v=0,S=null,m=0;i.addEventListener("pointermove",w=>{u=hs(w,i)}),i.addEventListener("pointerdown",w=>{u=hs(w,i)}),["pointerleave","pointercancel"].forEach(w=>i.addEventListener(w,()=>{u=null})),document.fonts.ready.then(()=>document.fonts.load("750 100px Anek","1,0+")).then(()=>{g();let w=innerWidth;addEventListener("resize",()=>{innerWidth!==w&&(w=innerWidth,g())}),_n(i,A=>{A&&!l?(l=!0,v=performance.now(),requestAnimationFrame(E)):A||(l=!1)},{th:.2})}),qt.push(()=>{re("#tools").innerHTML=[["2,900+",["sewing machines given to women in need","गरजू महिलांना शिलाई मशीन"]],["2,700+",["flour mills (gharghanti) for home businesses","गरजू महिलांना घरघंटी"]],["16+",["leaf-plate (patravali) making machines","पत्रावळी बनवण्याची यंत्रे"]],["10,000+",["ASHA workers, health workers and policewomen honoured with a Paithani every year","आशा सेविका, आरोग्य कर्मचारी व महिला पोलिसांचा दरवर्षी पैठणी देऊन सन्मान"]]].map(w=>`<li><b>${w[0]}</b>${Ke(w[1])}</li>`).join(""),re("#learn").textContent=Ke(["Free courses include mehendi, beauty parlour skills, personality development, cake making, aari work and sewing.","मोफत प्रशिक्षण: मेहंदी, ब्युटी पार्लर, व्यक्तिमत्त्व विकास, केक बनविणे, आरी वर्क आणि शिवणकाम."])})}{let u=function(v){if(!c)return;let S=Math.min(200,v-l)/1e3;h+=S,l=v;let m=v/1e3,g=h*.3*s,y=n.createLinearGradient(0,0,0,r);y.addColorStop(0,"#e9ecdf"),y.addColorStop(.26,"#dfe0c4"),y.addColorStop(.27,"#6d5135"),y.addColorStop(1,"#2a2118"),n.fillStyle=y,n.fillRect(0,0,s,r);for(let E of a){let w=Math.abs(E.x-o);o>=0&&w<40+E.s*E.s*130?E.v=1:E.v<.5&&E.x<g&&(E.v=.55),E.g<E.v&&(E.g=Math.min(E.v,E.g+S*(.5+E.s*.5)));let A=62*E.z*E.h*E.g;if(n.fillStyle="#1f170f",n.fillRect(E.x-2*E.z,E.y,5*E.z,1.6*E.z),A<1)continue;let T=Math.sin(m*1.1+E.x*.012+E.s)*.1+(o>=0&&w<90?(E.x<o?-1:1)*(1-w/90)*.28:0),p=9,M=wt((E.g-.55)/.45);n.fillStyle=`rgb(${Math.round(70+60*M+26*E.s)},${Math.round(104+26*E.s)},${Math.round(56-10*M)})`;for(let N=0;N<p;N++){let R=N/p,I=Math.max(1,1.7*E.z);n.fillRect(E.x+T*A*R*R+(N%2?1:-1)*E.z*(N%3)*1.4,E.y-A*R,I,I*1.8)}if(M>0){n.fillStyle=E.s>.5?"#efc25c":"#d19a33";let N=E.x+T*A,R=E.y-A;for(let I=0;I<7;I++){let k=2*E.z*M;n.fillRect(N+(I%2*2-1)*E.z*1.7+T*I*2,R-I*2.1*E.z+6*E.z,k,k*1.3)}}}ht||requestAnimationFrame(u)},i=[[["Dairy","दुग्धव्यवसाय"],["extra income through dairy activities","दुग्ध उपक्रमांतून पूरक उत्पन्न"]],[["Vegetables","भाजीपाला लागवड"],["making better use of available farmland","उपलब्ध जमिनीचा चांगला वापर"]],[["Animal husbandry","पशुपालन"],["livestock care and allied activities","पशुधनाची काळजी आणि संलग्न उपक्रम"]],[["Year-round crops","बारमाही शेती"],["keeping the land working in every season","प्रत्येक हंगामात सुरू राहणारी लागवड"]],[["Poultry","कुक्कुटपालन"],["an additional livelihood for the family","कुटुंबासाठी अतिरिक्त उपजीविका"]],[["Better methods","कृषी विकास"],["improving practice and using resources well","सुधारित पद्धती आणि संसाधनांचा उत्पादक वापर"]]];qt.push(()=>{re("#areas").innerHTML=i.map(v=>`<li><b>${Ke(v[0])}</b><span>${Ke(v[1])}</span></li>`).join("")});let e=re("#field"),t=re("#crop"),n,s,r,a=[],o=-1,c=!1,l=0,h=0,d=()=>{[n,s,r]=Li(t),a=[];let v=11;for(let S=0;S<v;S++){let m=S/(v-1),g=r*(.3+.72*Math.pow(m,1.35)),y=.34+m*.95,E=13*y;for(let w=-E;w<s+E;w+=E)a.push({x:w+(Math.random()-.5)*E*.6,y:g+(Math.random()-.5)*5*y,z:y,g:ht?1:0,v:0,h:.7+Math.random()*.6,s:Math.random()})}};d();let f=innerWidth;addEventListener("resize",()=>{innerWidth!==f&&(f=innerWidth,d())}),e.addEventListener("pointermove",v=>{o=hs(v,e)[0]}),e.addEventListener("pointerleave",()=>{o=-1}),_n(e,v=>{v&&!c?(c=!0,l=performance.now(),requestAnimationFrame(u)):v||(c=!1)})}var $s=vn.photos,Ii=0,li=ht,Cu=re("#light"),nr=i=>{Ii=(i+$s.length)%$s.length,re("#light-i").src=Ni($s[Ii][0]),re("#light-i").alt=go[$s[Ii][1]][0]},mo=(i,e)=>{$s=i,nr(e),Cu.showModal()};re("#lp").onclick=()=>nr(Ii-1);re("#ln").onclick=()=>nr(Ii+1);Cu.addEventListener("keydown",i=>{i.key==="ArrowLeft"&&nr(Ii-1),i.key==="ArrowRight"&&nr(Ii+1)});var go={all:["Everything","सर्व"],community:["Schools & community","शाळा व समाज"],health:["Healthcare","आरोग्य"],education:["Education","शिक्षण"],women:["Women","महिला"],careers:["Careers","करिअर"],farming:["Farming","शेती"]};Be("[data-strip]").forEach(i=>{let e=vn.photos.filter(l=>l[1]===i.dataset.strip),t=l=>e.map((h,d)=>`<button type="button" data-i="${d}"${l} aria-label="${go[h[1]][0]} photo ${d+1}"><img src="${Ni(h[0],"t")}" alt="" loading="lazy" width="${Math.round(210*h[2])}" height="210"></button>`).join("");if(i.innerHTML=t("")+(ht?"":t(' tabindex="-1" aria-hidden="true"')),i.onclick=l=>{let h=l.target.closest("button");h&&mo(e,+h.dataset.i)},ht)return;let n=!1,s=0,r=0,a=0,o=()=>i.children[e.length].offsetLeft-i.children[0].offsetLeft,c=l=>{if(!n)return;let h=Math.min(60,l-r);if(r=l,Math.abs(i.scrollLeft-s)>2&&(s=i.scrollLeft),!li&&l>a&&!i.matches(":hover")&&!i.contains(document.activeElement)&&!Be("dialog").some(d=>d.open)){s+=h*.045;let d=o();d>0&&s>=d&&(s-=d),i.scrollLeft=s}requestAnimationFrame(c)};["touchstart","touchmove","touchend","wheel"].forEach(l=>i.addEventListener(l,()=>{a=performance.now()+1800},{passive:!0})),_n(i,l=>{l&&!n?(n=!0,r=performance.now(),requestAnimationFrame(c)):l||(n=!1)})});{let m=function(){let y=i.clientWidth,E=i.clientHeight;d=y<700?190:300,u=y<700?150:220;let w=10,A=new Set,T=Math.ceil(E/u)+1;for(let p=Math.floor(-n/d)-1;p<=Math.ceil((y-n)/d);p++){let M=f(p,2)*u*.5;for(let N=Math.floor((-s-M)/u)-1;N<=Math.floor((-s-M)/u)+T;N++){let R=p+","+N;A.add(R);let I=h.get(R);if(!I){I=document.createElement("button"),I.type="button",I.tabIndex=-1,I.setAttribute("aria-label","Open photo");let k=f(p*37+N*23,t.length);I.dataset.i=k,I.style.width=d-w+"px",I.style.height=u-w+"px",I.innerHTML=`<img src="${Ni(t[k][0],"t")}" alt="" draggable="false">`,i.append(I),h.set(R,I)}I.style.transform=`translate(${p*d+n}px,${N*u+M+s}px)`}}h.forEach((p,M)=>{A.has(M)||(p.remove(),h.delete(M))})},g=function(){l&&(o||(n+=r,s+=a,r+=((li?0:-.35)-r)*.03,a+=((li?0:-.12)-a)*.03),(!li||Math.abs(r)+Math.abs(a)>.01)&&m(),requestAnimationFrame(g))},i=re("#wall"),e="all",t=[],n=0,s=0,r=-.35,a=-.12,o=null,c=0,l=!1,h=new Map,d,u,f=(y,E)=>(y%E+E)%E,v=y=>{e=y,t=vn.photos.filter(E=>y==="all"||E[1]===y),y==="all"&&(t=t.map((E,w)=>[E,w*7919%401]).sort((E,w)=>E[1]-w[1]).map(E=>E[0])),h.forEach(E=>E.remove()),h.clear(),m()};qt.push(()=>{re("#gchips").innerHTML=Object.keys(go).map(y=>`<button type="button" data-c="${y}" aria-pressed="${y===e}">${Ke(go[y])}</button>`).join("")}),re("#gchips").onclick=y=>{let E=y.target.closest("button");E&&(v(E.dataset.c),Be("#gchips button").forEach(w=>w.setAttribute("aria-pressed",w===E)))};let S=()=>{re("#still").textContent=Ke(li?["Start movement","हालचाल सुरू करा"]:["Pause movement","हालचाल थांबवा"]),re("#still").setAttribute("aria-pressed",li)};re("#still").onclick=()=>{li=!li,S()},qt.push(S),i.addEventListener("pointerdown",y=>{o=[y.clientX,y.clientY],c=0,i.classList.add("drag")}),addEventListener("pointermove",y=>{if(!o)return;let E=y.clientX-o[0],w=y.clientY-o[1];c+=Math.abs(E)+Math.abs(w),n+=E,s+=w,r=E,a=w,o=[y.clientX,y.clientY],m()}),["pointerup","pointercancel"].forEach(y=>addEventListener(y,()=>{o=null,i.classList.remove("drag")})),i.addEventListener("click",y=>{let E=y.target.closest("button");E&&c<8&&mo(t,+E.dataset.i)}),i.addEventListener("keydown",y=>{let E={ArrowLeft:[22,0],ArrowRight:[-22,0],ArrowUp:[0,22],ArrowDown:[0,-22]}[y.key];E&&(y.preventDefault(),[r,a]=E),y.key==="Enter"&&y.target===i&&mo(t,0)}),_n(i,y=>{y&&!l?(l=!0,t.length||v("all"),g()):y||(l=!1)}),addEventListener("resize",()=>t.length&&m())}var T0=i=>`<iframe src="https://www.youtube-nocookie.com/embed/${i}?autoplay=1&rel=0&playsinline=1" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`,w0=location.protocol==="file:",rc=(i,e)=>(yn.pause(),_o(!0),w0?window.open("https://www.youtube.com/watch?v="+e,"_blank","noopener"):(i.innerHTML=T0(e),!0)),Pu=re("#vdlg");Pu.addEventListener("close",()=>{re("#vbox").innerHTML="",_o(!1)});var Iu=(i,e)=>{re("#vbox").classList.toggle("v",!!e),rc(re("#vbox"),i)===!0&&Pu.showModal()};{let i={healing:["Patients","रुग्णांचे अनुभव"],learning:["Students","विद्यार्थी"],women:["Women","महिला"],songs:["Songs & talks","गाणी व भाषणे"],shorts:["Shorts","शॉर्ट्स"]},e="healing",t="Oy5PSmJQ_QU",n=()=>{let r=vn.yt.find(a=>a[0]===t);re("#screen").innerHTML=`<button type="button" aria-label="${Pi(r[2])}"><img src="img/yt/${t}.jpg" alt="" loading="lazy"><i class="play"></i><strong>${Pi(r[2])}</strong></button>`},s=()=>{re("#vchips").innerHTML=Object.keys(i).map(r=>`<button type="button" data-c="${r}" aria-pressed="${r===e}">${Ke(i[r])}</button>`).join(""),re("#reel").innerHTML=vn.yt.filter(r=>r[1]===e).map(r=>`<button type="button" data-v="${r[0]}" class="${e==="shorts"?"v":""}" aria-current="${r[0]===t}"><img src="img/yt/${r[0]}.jpg" alt="" loading="lazy"><span>${Pi(r[2])}</span></button>`).join("")};re("#screen").onclick=r=>{r.target.closest("button")&&rc(re("#screen"),t)},re("#vchips").onclick=r=>{let a=r.target.closest("button");a&&(e=a.dataset.c,s(),re("#reel").scrollLeft=0)},re("#reel").onclick=r=>{let a=r.target.closest("button");if(a){if(e==="shorts")return Iu(a.dataset.v,1);t=a.dataset.v,n(),Be("#reel button").forEach(o=>o.setAttribute("aria-current",o===a)),rc(re("#screen"),t),re("#screen").scrollIntoView({block:"center",behavior:ht?"auto":"smooth"})}},qt.push(s),n(),_n(re("#videos"),r=>{!r&&re("#screen iframe")&&(n(),_o(!1))})}{let i=[[["a free ambulance","मोफत रुग्णवाहिका"],"9689148614",["Open 24 hours, across Konkan.","२४ तास, संपूर्ण कोकणात."]],[["the Zadpoli or Shahapur hospital","झडपोली किंवा शहापूर रुग्णालय"],"9921892219",["Free treatment, surgery, tests and medicines.","मोफत उपचार, शस्त्रक्रिया, तपासण्या व औषधे."]],[["the Ratnagiri hospital","रत्नागिरी रुग्णालय"],"7208612222",["Free treatment, surgery, tests and medicines.","मोफत उपचार, शस्त्रक्रिया, तपासण्या व औषधे."]],[["another hospital enquiry","इतर रुग्णालयीन चौकशी"],"9046635111",["Hospital enquiries.","रुग्णालयीन चौकशी."]],[["a free clinic","मोफत दवाखाना"],"8805200520",["50+ clinics, 100+ doctors.","५०+ दवाखाने, १००+ डॉक्टर."]],[["a school place","शाळेत प्रवेश"],"9921892219",["General and education enquiries.","सामान्य व शैक्षणिक चौकशी."]],[["the school for children with disabilities","दिव्यांग मुलांची निवासी शाळा"],"8390310710",["Free residential school in Zadpoli.","झडपोली येथील मोफत निवासी शाळा."]],[["a library or exam coaching","अभ्यासिका किंवा स्पर्धा परीक्षा मार्गदर्शन"],"9325877687",["Free libraries and UPSC-MPSC centres.","मोफत अभ्यासिका व UPSC-MPSC केंद्रे."]],[["police or army training","पोलीस किंवा सैन्य भरती प्रशिक्षण"],"7083454777",["36 free pre-recruitment academies.","३६ मोफत भरतीपूर्व अकादमी."]],[["training for women","महिलांसाठी प्रशिक्षण"],"9046635111",["Women’s empowerment programmes.","महिला सक्षमीकरण उपक्रम."]],[["farming guidance","शेतीविषयक मार्गदर्शन"],"9921892219",["Free guidance for farming families.","शेतकरी कुटुंबांसाठी मोफत मार्गदर्शन."]],[["something else","इतर काही"],"7798856788",["Our main office.","आमचे मुख्य कार्यालय."]]],e=re("#need"),t=re("#needs"),n=0,s=0,r=()=>{let l=i[n];e.textContent=Ke(l[0]),re("#answer").innerHTML=`<a href="tel:${l[1]}">${l[1]}</a><p>${Ke(l[2])}</p>`},a=l=>{s=(l+i.length)%i.length,Be("li",t).forEach((h,d)=>h.classList.toggle("hi",d===s)),t.setAttribute("aria-activedescendant","nd"+s),Be("li",t)[s].scrollIntoView({block:"nearest"})},o=l=>{t.hidden=!l,e.setAttribute("aria-expanded",l),l&&(a(n),t.focus({preventScroll:!0}))},c=l=>{n=l,Be("li",t).forEach((h,d)=>h.setAttribute("aria-selected",d===l)),r(),o(!1),e.focus({preventScroll:!0})};qt.push(()=>{t.innerHTML=i.map((l,h)=>`<li role="option" id="nd${h}" aria-selected="${h===n}">${Ke(l[0])}</li>`).join(""),r()}),e.onclick=()=>o(t.hidden),t.onclick=l=>{let h=l.target.closest("li");h&&c(Be("li",t).indexOf(h))},t.onpointermove=l=>{let h=l.target.closest("li");if(h){let d=Be("li",t).indexOf(h);d!==s&&a(d)}},t.onkeydown=l=>{let h={ArrowDown:1,ArrowUp:-1}[l.key];h?(l.preventDefault(),a(s+h)):l.key==="Enter"||l.key===" "?(l.preventDefault(),c(s)):l.key==="Escape"?(o(!1),e.focus()):l.key==="Tab"&&o(!1)},e.onkeydown=l=>{l.key==="ArrowDown"&&(l.preventDefault(),o(!0))},addEventListener("pointerdown",l=>{l.target.closest(".pick")||o(!1)}),re("#vol").onsubmit=l=>{l.preventDefault(),re("#volmsg").innerHTML=Ke(["If no email app opened, call our office on ","ईमेल अ‍ॅप उघडले नाही तर कार्यालयाला कॉल करा: "])+'<a href="tel:7798856788">7798856788</a>.';let h=new FormData(l.target);location.href=`mailto:jijaucsr@gmail.com?subject=${encodeURIComponent("Volunteer: "+h.get("name"))}&body=${encodeURIComponent(`Name: ${h.get("name")}
Phone: ${h.get("phone")}
How I would like to help: ${h.get("how")||"-"}`)}`}}var Su=re("#sheet"),E0={healthcare:"health",education:"education",careers:"careers",women:"women",farming:"farming"};document.addEventListener("click",i=>{let e=i.target.closest("[data-sheet]"),t=i.target.closest("[data-play]"),n=i.target.closest("[data-close]");if(t&&Iu(t.dataset.play,"tall"in t.dataset),n&&n.closest("dialog").close(),e){let s=e.dataset.sheet,r=vn.sheets[s][an?"mr":"en"],a=vn.photos.filter(o=>o[1]===E0[s]);re("#sheet-t").textContent=r.t,re("#sheet-b").innerHTML=r.s.map(o=>`<h3>${Pi(o.h)}</h3>${o.p.map(c=>`<p>${xu(c)}</p>`).join("")}${o.l?`<ul>${o.l.map(c=>`<li>${Pi(c)}</li>`).join("")}</ul>`:""}${(o.p2||[]).map(c=>`<p>${xu(c)}</p>`).join("")}`).join("")+(a.length?`<div class="sheet-pics">${a.map((o,c)=>`<button type="button" data-i="${c}" aria-label="Open photo ${c+1}"><img src="${Ni(o[0],"t")}" alt="" loading="lazy"></button>`).join("")}</div>`:""),re("#sheet-b").onclick=o=>{let c=o.target.closest(".sheet-pics button");c&&mo(a,+c.dataset.i)},Su.showModal(),Su.scrollTop=0}});Be("dialog").forEach(i=>i.addEventListener("click",e=>{e.target===i&&i.close()}));Be("#menu a").forEach(i=>{let e=re(i.getAttribute("href"));new IntersectionObserver(t=>t.forEach(n=>i.classList.toggle("cur",n.isIntersecting)),{rootMargin:"-45% 0px -50%"}).observe(e)});qt.push(x0);bu(ir.get("jijau-lang")==="1"?1:0);xo();it&&(it.S.day=it.S.dayNow=us?1:0);ac();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
