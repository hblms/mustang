(()=>{var Zc=0,Al=1,Jc=2;var Sr=1,$c=2,Vs=3,ri=0,on=1,Wt=2,as=0,En=1,Rl=2,Cl=3,Pl=4,Pn=5;var os=100,Kc=101,Qc=102,jc=103,eu=104,tu=200,br=201,nu=202,iu=203,Il=204,Gs=205,su=206,ru=207,au=208,ou=209,lu=210,cu=211,uu=212,hu=213,du=214,_a=0,ya=1,Ma=2,Us=3,Sa=4,ba=5,Ta=6,Ea=7,Ll=0,fu=1,pu=2,On=0,Dl=1,Nl=2,Ul=3,Fl=4,Ol=5,Bl=6,zl=7;var kl=300,Mi=301,ki=302,Tr=303,Er=304,Fs=1e3,ti=1001,wa=1002,Gt=1003,Za=1004;var Hl=1005;var un=1006,mu=1007;var ls=1008;var Sn=1009,Vl=1010,Gl=1011,Ws=1012,Ja=1013,In=1014,Bn=1015,Ln=1016,$a=1017,Ka=1018,cs=1020,Wl=35902,ql=35899,Xl=1021,Yl=1022,$n=1023,ii=1026,ai=1027,wr=1028,Qa=1029,Hi=1030,ja=1031;var eo=1033,Ar=33776,Rr=33777,Cr=33778,Pr=33779,to=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37488,co=37489,Ir=37490,uo=37491,ho=37808,fo=37809,po=37810,mo=37811,go=37812,xo=37813,vo=37814,_o=37815,yo=37816,Mo=37817,So=37818,bo=37819,To=37820,Eo=37821,wo=36492,Ao=36494,Ro=36495,Co=36283,Po=36284,Lr=36285,Io=36286;var sr=2300,Aa=2301,xa=2302,yl=2303,Ml=2400,Sl=2401,bl=2402;var gu=3200;var Zl=0,xu=1,Si="",$t="srgb",rr="srgb-linear",ar="linear",At="srgb";var va=7680;var vu=519,_u=512,yu=513,Mu=514,Dr=515,Su=516,bu=517,Jl=518,$l=519,Tu=35044,Vi=35048;var Kl="300 es",Un=2e3,or=2001;function Ph(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ih={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ih.Float16Array=Float16Array);function Lh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eu(){let i=lr("canvas");return i.style.display="block",i}var Sc={},Os=null;function Ql(...i){let e="THREE."+i.shift();Os?Os("log",e,...i):console.log(e,...i)}function wu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=wu(i);let e="THREE."+i.shift();if(Os)Os("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=wu(i);let e="THREE."+i.shift();if(Os)Os("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ni(...i){let e=i.join(" ");e in Sc||(Sc[e]=!0,je(...i))}function Au(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ru={[_a]:_a,[Ma]:Ta,[Sa]:Sa,[Us]:ba,[ya]:ya,[Ta]:Ma,[Ea]:Ea,[ba]:Us},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ko=Math.PI/180,Ra=180/Math.PI;function Nr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function Dh(i,e){return(i%e+e)%e}function Qo(i,e,t){return(1-t)*i+t*e}function Lo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Uh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ht=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let c=n[s+0],h=n[s+1],p=n[s+2],d=n[s+3],o=r[a+0],v=r[a+1],_=r[a+2],M=r[a+3];if(d!==M||c!==o||h!==v||p!==_){let x=c*o+h*v+p*_+d*M;x<0&&(o=-o,v=-v,_=-_,M=-M,x=-x);let f=1-l;if(x<.9995){let y=Math.acos(x),T=Math.sin(y);f=Math.sin(f*y)/T,l=Math.sin(l*y)/T,c=c*f+o*l,h=h*f+v*l,p=p*f+_*l,d=d*f+M*l}else{c=c*f+o*l,h=h*f+v*l,p=p*f+_*l,d=d*f+M*l;let y=1/Math.sqrt(c*c+h*h+p*p+d*d);c*=y,h*=y,p*=y,d*=y}}e[t]=c,e[t+1]=h,e[t+2]=p,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],c=n[s+1],h=n[s+2],p=n[s+3],d=r[a],o=r[a+1],v=r[a+2],_=r[a+3];return e[t]=l*_+p*d+c*v-h*o,e[t+1]=c*_+p*o+h*d-l*v,e[t+2]=h*_+p*v+l*o-c*d,e[t+3]=p*_-l*d-c*o-h*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,h=l(n/2),p=l(s/2),d=l(r/2),o=c(n/2),v=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=o*p*d+h*v*_,this._y=h*v*d-o*p*_,this._z=h*p*_+o*v*d,this._w=h*p*d-o*v*_;break;case"YXZ":this._x=o*p*d+h*v*_,this._y=h*v*d-o*p*_,this._z=h*p*_-o*v*d,this._w=h*p*d+o*v*_;break;case"ZXY":this._x=o*p*d-h*v*_,this._y=h*v*d+o*p*_,this._z=h*p*_+o*v*d,this._w=h*p*d-o*v*_;break;case"ZYX":this._x=o*p*d-h*v*_,this._y=h*v*d+o*p*_,this._z=h*p*_-o*v*d,this._w=h*p*d+o*v*_;break;case"YZX":this._x=o*p*d+h*v*_,this._y=h*v*d+o*p*_,this._z=h*p*_-o*v*d,this._w=h*p*d-o*v*_;break;case"XZY":this._x=o*p*d-h*v*_,this._y=h*v*d-o*p*_,this._z=h*p*_+o*v*d,this._w=h*p*d+o*v*_;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],h=t[2],p=t[6],d=t[10],o=n+l+d;if(o>0){let v=.5/Math.sqrt(o+1);this._w=.25/v,this._x=(p-c)*v,this._y=(r-h)*v,this._z=(a-s)*v}else if(n>l&&n>d){let v=2*Math.sqrt(1+n-l-d);this._w=(p-c)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+h)/v}else if(l>d){let v=2*Math.sqrt(1+l-n-d);this._w=(r-h)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(c+p)/v}else{let v=2*Math.sqrt(1+d-n-l);this._w=(a-s)/v,this._x=(r+h)/v,this._y=(c+p)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,h=t._z,p=t._w;return this._x=n*p+a*l+s*h-r*c,this._y=s*p+a*c+r*l-n*h,this._z=r*p+a*h+n*c-s*l,this._w=a*p-n*l-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let h=Math.acos(l),p=Math.sin(h);c=Math.sin(c*h)/p,t=Math.sin(t*h)/p,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},se=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,h=2*(a*s-l*n),p=2*(l*t-r*s),d=2*(r*n-a*t);return this.x=t+c*h+a*d-l*p,this.y=n+c*p+l*h-r*d,this.z=s+c*d+r*p-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jo.copy(this).projectOnVector(e),this.sub(jo)}reflect(e){return this.sub(jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jo=new se,bc=new Rt,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,h)}set(e,t,n,s,r,a,l,c,h){let p=this.elements;return p[0]=e,p[1]=s,p[2]=l,p[3]=t,p[4]=r,p[5]=c,p[6]=n,p[7]=a,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],c=n[6],h=n[1],p=n[4],d=n[7],o=n[2],v=n[5],_=n[8],M=s[0],x=s[3],f=s[6],y=s[1],T=s[4],w=s[7],A=s[2],b=s[5],m=s[8];return r[0]=a*M+l*y+c*A,r[3]=a*x+l*T+c*b,r[6]=a*f+l*w+c*m,r[1]=h*M+p*y+d*A,r[4]=h*x+p*T+d*b,r[7]=h*f+p*w+d*m,r[2]=o*M+v*y+_*A,r[5]=o*x+v*T+_*b,r[8]=o*f+v*w+_*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],h=e[7],p=e[8];return t*a*p-t*l*h-n*r*p+n*l*c+s*r*h-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],h=e[7],p=e[8],d=p*a-l*h,o=l*c-p*r,v=h*r-a*c,_=t*d+n*o+s*v;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return e[0]=d*M,e[1]=(s*h-p*n)*M,e[2]=(l*n-s*a)*M,e[3]=o*M,e[4]=(p*t-s*c)*M,e[5]=(s*r-l*t)*M,e[6]=v*M,e[7]=(n*c-h*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*l)+a+e,-s*h,s*c,-s*(-h*a+c*l)+l+t,0,0,1),this}scale(e,t){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(el.makeScale(e,t)),this}rotate(e){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(el.makeRotation(-e)),this}translate(e,t){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},el=new nt,Tc=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ec=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fh(){let i={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rr]:{primaries:e,whitePoint:n,transfer:ar,toXYZ:Tc,fromXYZ:Ec,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Tc,fromXYZ:Ec,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}var vt=Fh();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ms,Ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ms===void 0&&(Ms=lr("canvas")),Ms.width=e.width,Ms.height=e.height;let s=Ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Oh=0,Bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=Nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(tl(s[a].image)):r.push(tl(s[a]))}else r=tl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var Bh=0,nl=new se,hn=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,s=ti,r=un,a=ls,l=$n,c=Sn,h=i.DEFAULT_ANISOTROPY,p=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=Nr(),this.name="",this.source=new Bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fs:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fs:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=kl;hn.DEFAULT_ANISOTROPY=1;var Lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_t(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],p=c[4],d=c[8],o=c[1],v=c[5],_=c[9],M=c[2],x=c[6],f=c[10];if(Math.abs(p-o)<.01&&Math.abs(d-M)<.01&&Math.abs(_-x)<.01){if(Math.abs(p+o)<.1&&Math.abs(d+M)<.1&&Math.abs(_+x)<.1&&Math.abs(h+v+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(h+1)/2,w=(v+1)/2,A=(f+1)/2,b=(p+o)/4,m=(d+M)/4,E=(_+x)/4;return T>w&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=m/n):w>A?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=m/r,s=E/r),this.set(n,s,r,t),this}let y=Math.sqrt((x-_)*(x-_)+(d-M)*(d-M)+(o-p)*(o-p));return Math.abs(y)<.001&&(y=1),this.x=(x-_)/y,this.y=(d-M)/y,this.z=(o-p)/y,this.w=Math.acos((h+v+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pa=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Bs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Pa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},cr=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var tt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,c,h,p,d,o,v,_,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,h,p,d,o,v,_,M,x)}set(e,t,n,s,r,a,l,c,h,p,d,o,v,_,M,x){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=l,f[13]=c,f[2]=h,f[6]=p,f[10]=d,f[14]=o,f[3]=v,f[7]=_,f[11]=M,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),h=Math.sin(s),p=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let o=a*p,v=a*d,_=l*p,M=l*d;t[0]=c*p,t[4]=-c*d,t[8]=h,t[1]=v+_*h,t[5]=o-M*h,t[9]=-l*c,t[2]=M-o*h,t[6]=_+v*h,t[10]=a*c}else if(e.order==="YXZ"){let o=c*p,v=c*d,_=h*p,M=h*d;t[0]=o+M*l,t[4]=_*l-v,t[8]=a*h,t[1]=a*d,t[5]=a*p,t[9]=-l,t[2]=v*l-_,t[6]=M+o*l,t[10]=a*c}else if(e.order==="ZXY"){let o=c*p,v=c*d,_=h*p,M=h*d;t[0]=o-M*l,t[4]=-a*d,t[8]=_+v*l,t[1]=v+_*l,t[5]=a*p,t[9]=M-o*l,t[2]=-a*h,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let o=a*p,v=a*d,_=l*p,M=l*d;t[0]=c*p,t[4]=_*h-v,t[8]=o*h+M,t[1]=c*d,t[5]=M*h+o,t[9]=v*h-_,t[2]=-h,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let o=a*c,v=a*h,_=l*c,M=l*h;t[0]=c*p,t[4]=M-o*d,t[8]=_*d+v,t[1]=d,t[5]=a*p,t[9]=-l*p,t[2]=-h*p,t[6]=v*d+_,t[10]=o-M*d}else if(e.order==="XZY"){let o=a*c,v=a*h,_=l*c,M=l*h;t[0]=c*p,t[4]=-d,t[8]=h*p,t[1]=o*d+M,t[5]=a*p,t[9]=v*d-_,t[2]=_*d-v,t[6]=l*p,t[10]=M*d+o}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zh,e,kh)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ai.crossVectors(n,wn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ai.crossVectors(n,wn)),Ai.normalize(),Xr.crossVectors(wn,Ai),s[0]=Ai.x,s[4]=Xr.x,s[8]=wn.x,s[1]=Ai.y,s[5]=Xr.y,s[9]=wn.y,s[2]=Ai.z,s[6]=Xr.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],c=n[8],h=n[12],p=n[1],d=n[5],o=n[9],v=n[13],_=n[2],M=n[6],x=n[10],f=n[14],y=n[3],T=n[7],w=n[11],A=n[15],b=s[0],m=s[4],E=s[8],L=s[12],R=s[1],N=s[5],O=s[9],I=s[13],V=s[2],ee=s[6],ie=s[10],z=s[14],j=s[3],X=s[7],re=s[11],_e=s[15];return r[0]=a*b+l*R+c*V+h*j,r[4]=a*m+l*N+c*ee+h*X,r[8]=a*E+l*O+c*ie+h*re,r[12]=a*L+l*I+c*z+h*_e,r[1]=p*b+d*R+o*V+v*j,r[5]=p*m+d*N+o*ee+v*X,r[9]=p*E+d*O+o*ie+v*re,r[13]=p*L+d*I+o*z+v*_e,r[2]=_*b+M*R+x*V+f*j,r[6]=_*m+M*N+x*ee+f*X,r[10]=_*E+M*O+x*ie+f*re,r[14]=_*L+M*I+x*z+f*_e,r[3]=y*b+T*R+w*V+A*j,r[7]=y*m+T*N+w*ee+A*X,r[11]=y*E+T*O+w*ie+A*re,r[15]=y*L+T*I+w*z+A*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],h=e[13],p=e[2],d=e[6],o=e[10],v=e[14],_=e[3],M=e[7],x=e[11],f=e[15],y=c*v-h*o,T=l*v-h*d,w=l*o-c*d,A=a*v-h*p,b=a*o-c*p,m=a*d-l*p;return t*(M*y-x*T+f*w)-n*(_*y-x*A+f*b)+s*(_*T-M*A+f*m)-r*(_*w-M*b+x*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10];return t*(a*p-l*h)-n*(r*p-l*c)+s*(r*h-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],h=e[7],p=e[8],d=e[9],o=e[10],v=e[11],_=e[12],M=e[13],x=e[14],f=e[15],y=t*l-n*a,T=t*c-s*a,w=t*h-r*a,A=n*c-s*l,b=n*h-r*l,m=s*h-r*c,E=p*M-d*_,L=p*x-o*_,R=p*f-v*_,N=d*x-o*M,O=d*f-v*M,I=o*f-v*x,V=y*I-T*O+w*N+A*R-b*L+m*E;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ee=1/V;return e[0]=(l*I-c*O+h*N)*ee,e[1]=(s*O-n*I-r*N)*ee,e[2]=(M*m-x*b+f*A)*ee,e[3]=(o*b-d*m-v*A)*ee,e[4]=(c*R-a*I-h*L)*ee,e[5]=(t*I-s*R+r*L)*ee,e[6]=(x*w-_*m-f*T)*ee,e[7]=(p*m-o*w+v*T)*ee,e[8]=(a*O-l*R+h*E)*ee,e[9]=(n*R-t*O-r*E)*ee,e[10]=(_*b-M*w+f*y)*ee,e[11]=(d*w-p*b-v*y)*ee,e[12]=(l*L-a*N-c*E)*ee,e[13]=(t*N-n*L+s*E)*ee,e[14]=(M*T-_*A-x*y)*ee,e[15]=(p*A-d*T+o*y)*ee,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,c=e.z,h=r*a,p=r*l;return this.set(h*a+n,h*l-s*c,h*c+s*l,0,h*l+s*c,p*l+n,p*c-s*a,0,h*c-s*l,p*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,h=r+r,p=a+a,d=l+l,o=r*h,v=r*p,_=r*d,M=a*p,x=a*d,f=l*d,y=c*h,T=c*p,w=c*d,A=n.x,b=n.y,m=n.z;return s[0]=(1-(M+f))*A,s[1]=(v+w)*A,s[2]=(_-T)*A,s[3]=0,s[4]=(v-w)*b,s[5]=(1-(o+f))*b,s[6]=(x+y)*b,s[7]=0,s[8]=(_+T)*m,s[9]=(x-y)*m,s[10]=(1-(o+M))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ss.set(s[0],s[1],s[2]).length(),l=Ss.set(s[4],s[5],s[6]).length(),c=Ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let h=1/a,p=1/l,d=1/c;return Gn.elements[0]*=h,Gn.elements[1]*=h,Gn.elements[2]*=h,Gn.elements[4]*=p,Gn.elements[5]*=p,Gn.elements[6]*=p,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,t.setFromRotationMatrix(Gn),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,s,r,a,l=Un,c=!1){let h=this.elements,p=2*r/(t-e),d=2*r/(n-s),o=(t+e)/(t-e),v=(n+s)/(n-s),_,M;if(c)_=r/(a-r),M=a*r/(a-r);else if(l===Un)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(l===or)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=p,h[4]=0,h[8]=o,h[12]=0,h[1]=0,h[5]=d,h[9]=v,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Un,c=!1){let h=this.elements,p=2/(t-e),d=2/(n-s),o=-(t+e)/(t-e),v=-(n+s)/(n-s),_,M;if(c)_=1/(a-r),M=a/(a-r);else if(l===Un)_=-2/(a-r),M=-(a+r)/(a-r);else if(l===or)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=p,h[4]=0,h[8]=0,h[12]=o,h[1]=0,h[5]=d,h[9]=0,h[13]=v,h[2]=0,h[6]=0,h[10]=_,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ss=new se,Gn=new tt,zh=new se(0,0,0),kh=new se(1,1,1),Ai=new se,Xr=new se,wn=new se,wc=new tt,Ac=new Rt,bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],h=s[5],p=s[9],d=s[2],o=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(o,h),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,v),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-d,v),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(o,v),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,v));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(o,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-p,v),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ac.setFromEuler(this),this.setFromQuaternion(Ac,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hh=0,Rc=new se,bs=new Rt,fi=new tt,Yr=new se,er=new se,Vh=new se,Gh=new Rt,Cc=new se(1,0,0),Pc=new se(0,1,0),Ic=new se(0,0,1),Lc={type:"added"},Wh={type:"removed"},Ts={type:"childadded",child:null},il={type:"childremoved",child:null},sl=!0,rl=!0,Fn=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new se,t=new bn,n=new Rt,s=new se(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new nt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=sl,this.matrixWorldAutoUpdate=rl,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(Cc,e)}rotateY(e){return this.rotateOnAxis(Pc,e)}rotateZ(e){return this.rotateOnAxis(Ic,e)}translateOnAxis(e,t){return Rc.copy(e).applyQuaternion(this.quaternion),this.position.add(Rc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cc,e)}translateY(e){return this.translateOnAxis(Pc,e)}translateZ(e){return this.translateOnAxis(Ic,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yr.copy(e):Yr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(er,Yr,this.up):fi.lookAt(Yr,er,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(fi),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lc),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wh),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lc),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,Vh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Gh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,p=c.length;h<p;h++){let d=c[h];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),h=a(e.textures),p=a(e.images),d=a(e.shapes),o=a(e.skeletons),v=a(e.animations),_=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),d.length>0&&(n.shapes=d),o.length>0&&(n.skeletons=o),v.length>0&&(n.animations=v),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){let c=[];for(let h in l){let p=l[h];delete p.metadata,c.push(p)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rl=e}};Fn.DEFAULT_UP=new se(0,1,0);var Yn=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qh={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let M of e.hand.values()){let x=t.getJointPose(M,n),f=this._getHandJoint(h,M);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let p=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],o=p.position.distanceTo(d.position),v=.02,_=.005;h.inputState.pinching&&o>v+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&o<=v-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(qh)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=Dh(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=al(a,r,e+1/3),this.g=al(a,r,e),this.b=al(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=Cu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return vt.workingToColorSpace(vn.copy(this),e),Math.round(_t(vn.r*255,0,255))*65536+Math.round(_t(vn.g*255,0,255))*256+Math.round(_t(vn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,h,p=(l+a)/2;if(l===a)c=0,h=0;else{let d=a-l;switch(h=p<=.5?d/(a+l):d/(2-a-l),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=p,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=$t){vt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Ki),Wn.s===0&&(Wn.h=Ki.h),Ki.s===0&&(Ki.h=Wn.h);let n=Qo(Wn.h,Ki.h,t),s=Qo(Wn.s,Ki.s,t),r=Qo(Wn.l,Ki.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new lt;lt.NAMES=Cu;var Zn=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new se,pi=new se,ol=new se,mi=new se,Es=new se,ws=new se,Dc=new se,ll=new se,cl=new se,ul=new se,hl=new Lt,dl=new Lt,fl=new Lt,ur=class i{constructor(e=new se,t=new se,n=new se){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),pi.subVectors(n,t),ol.subVectors(e,t);let a=qn.dot(qn),l=qn.dot(pi),c=qn.dot(ol),h=pi.dot(pi),p=pi.dot(ol),d=a*h-l*l;if(d===0)return r.set(0,0,0),null;let o=1/d,v=(h*c-l*p)*o,_=(a*p-l*c)*o;return r.set(1-v-_,_,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,s,r,a,l,c){return this.getBarycoord(e,t,n,s,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(a,mi.y),c.addScaledVector(l,mi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return hl.setScalar(0),dl.setScalar(0),fl.setScalar(0),hl.fromBufferAttribute(e,t),dl.fromBufferAttribute(e,n),fl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hl,r.x),a.addScaledVector(dl,r.y),a.addScaledVector(fl,r.z),a}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),pi.subVectors(e,t),qn.cross(pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),qn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Es.subVectors(s,n),ws.subVectors(r,n),ll.subVectors(e,n);let c=Es.dot(ll),h=ws.dot(ll);if(c<=0&&h<=0)return t.copy(n);cl.subVectors(e,s);let p=Es.dot(cl),d=ws.dot(cl);if(p>=0&&d<=p)return t.copy(s);let o=c*d-p*h;if(o<=0&&c>=0&&p<=0&&c-p>0)return a=c/(c-p),t.copy(n).addScaledVector(Es,a);ul.subVectors(e,r);let v=Es.dot(ul),_=ws.dot(ul);if(_>=0&&v<=_)return t.copy(r);let M=v*h-c*_;if(M<=0&&h>=0&&_<=0)return l=h/(h-_),t.copy(n).addScaledVector(ws,l);let x=p*_-v*d;if(x<=0&&d-p>=0&&v-_>=0)return Dc.subVectors(r,s),l=(d-p)/(d-p+(v-_)),t.copy(s).addScaledVector(Dc,l);let f=1/(x+M+o);return a=M*f,l=o*f,t.copy(n).addScaledVector(Es,a).addScaledVector(ws,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ii=class{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(tr),Jr.subVectors(this.max,tr),As.subVectors(e.a,tr),Rs.subVectors(e.b,tr),Cs.subVectors(e.c,tr),!pl(Xh,As,Rs,Cs,Jr)))return!1;Ri.subVectors(Rs,As),Ci.subVectors(Cs,Rs),Qi.subVectors(As,Cs);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Qi.z,Qi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Qi.z,0,-Qi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Qi.y,Qi.x,0];return pl(t,As,Rs,Cs,Jr)?($r.crossVectors(Ri,Ci),t=[$r.x,$r.y,$r.z],pl(t,As,Rs,Cs,Jr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},gi=[new se,new se,new se,new se,new se,new se,new se,new se],Xn=new se,Zr=new Ii,As=new se,Rs=new se,Cs=new se,Ri=new se,Ci=new se,Qi=new se,tr=new se,Jr=new se,$r=new se,ji=new se,Xh=[1,0,0,0,1,0,0,0,1];function pl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ji.fromArray(i,r);let l=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),c=e.dot(ji),h=t.dot(ji),p=n.dot(ji);if(Math.max(-Math.max(c,h,p),Math.min(c,h,p))>l)return!1}return!0}var Jt=new se,Kr=new ht,Yh=0,It=class extends si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=Bn,this.version=0,this._normalizationScale=e!==void 0?jl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Kr.fromBufferAttribute(this,t),Kr.applyMatrix3(e),this.setXY(t,Kr.x,Kr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uh(e,this.array)}};var hr=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var dr=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zh=new Ii,nr=new se,ml=new se,Li=class{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(ml)),this.expandByPoint(nr.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jh=0,Nn=new tt,gl=new Fn,Ps=new se,An=new Ii,ir=new Ii,jn=new se,Qr=new se,jr=new se,kt=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=Nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ph(e)?dr:hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return gl.lookAt(e),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Qr.addVectors(this.boundingBox.min,An.min),jr.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Qr),this.boundingBox.expandByPoint(jr)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];ir.setFromBufferAttribute(l),this.morphTargetsRelative?(Qr.addVectors(An.min,ir.min),jr.addVectors(An.max,ir.max),An.expandByPoint(Qr),An.expandByPoint(jr)):(An.expandByPoint(ir.min),An.expandByPoint(ir.max))}An.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)jn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let h=0,p=l.count;h<p;h++)jn.fromBufferAttribute(l,h),c&&(Ps.fromBufferAttribute(e,h),jn.add(Ps)),s=Math.max(s,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new It(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],h=new Uint8Array(n.count);for(let L=0;L<n.count;L++)l[L]=new se,c[L]=new se;let p=new se,d=new se,o=new se,v=new ht,_=new ht,M=new ht,x=new se,f=new se;function y(L,R,N){h[L]=h[R]=h[N]=1,p.fromBufferAttribute(n,L),d.fromBufferAttribute(n,R),o.fromBufferAttribute(n,N),v.fromBufferAttribute(r,L),_.fromBufferAttribute(r,R),M.fromBufferAttribute(r,N),d.sub(p),o.sub(p),_.sub(v),M.sub(v);let O=1/(_.x*M.y-M.x*_.y);isFinite(O)&&(x.copy(d).multiplyScalar(M.y).addScaledVector(o,-_.y).multiplyScalar(O),f.copy(o).multiplyScalar(_.x).addScaledVector(d,-M.x).multiplyScalar(O),l[L].add(x),l[R].add(x),l[N].add(x),c[L].add(f),c[R].add(f),c[N].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,R=T.length;L<R;++L){let N=T[L],O=N.start,I=N.count;for(let V=O,ee=Math.min(e.count,O+I);V<ee;V+=3)y(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let w=new se,A=new se,b=new se,m=new se;function E(L){b.fromBufferAttribute(s,L),m.copy(b);let R=l[L];w.copy(R),w.sub(b.multiplyScalar(b.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(m.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(m,w).normalize()),A.crossVectors(m,R);let O=A.dot(c[L])<0?-1:1;a.setXYZW(L,w.x,w.y,w.z,O)}for(let L=0,R=n.count;L<R;++L)h[L]&&E(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let o=0,v=n.count;o<v;o++)n.setXYZ(o,0,0,0);let s=new se,r=new se,a=new se,l=new se,c=new se,h=new se,p=new se,d=new se;if(e)for(let o=0,v=e.count;o<v;o+=3){let _=e.getX(o+0),M=e.getX(o+1),x=e.getX(o+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,x),p.subVectors(a,r),d.subVectors(s,r),p.cross(d),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,x),l.add(p),c.add(p),h.add(p),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(x,h.x,h.y,h.z)}else for(let o=0,v=t.count;o<v;o+=3)s.fromBufferAttribute(t,o+0),r.fromBufferAttribute(t,o+1),a.fromBufferAttribute(t,o+2),p.subVectors(a,r),d.subVectors(s,r),p.cross(d),n.setXYZ(o+0,p.x,p.y,p.z),n.setXYZ(o+1,p.x,p.y,p.z),n.setXYZ(o+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jn.fromBufferAttribute(e,t),jn.normalize(),e.setXYZ(t,jn.x,jn.y,jn.z)}toNonIndexed(){function e(l,c){let h=l.array,p=l.itemSize,d=l.normalized,o=new h.constructor(c.length*p),v=0,_=0;for(let M=0,x=c.length;M<x;M++){l.isInterleavedBufferAttribute?v=c[M]*l.data.stride+l.offset:v=c[M]*p;for(let f=0;f<p;f++)o[_++]=h[v++]}return new It(o,p,d)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],h=e(c,n);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let c=[],h=r[l];for(let p=0,d=h.length;p<d;p++){let o=h[p],v=e(o,n);c.push(v)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],p=[];for(let d=0,o=h.length;d<o;d++){let v=h[d];p.push(v.toJSON(e.data))}p.length>0&&(s[c]=p,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let p=s[h];this.setAttribute(h,p.clone(t))}let r=e.morphAttributes;for(let h in r){let p=[],d=r[h];for(let o=0,v=d.length;o<v;o++)p.push(d[o].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,p=a.length;h<p;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xl=new se,$h=new se,Kh=new nt,Rn=class{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xl.subVectors(n,t).cross($h.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(xl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kh.getNormalMatrix(e),s=this.coplanarPoint(xl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qh=0,ns=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Nr(),this.name="",this.type="Material",this.blending=En,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Gs,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var xi=new se,vl=new se,ea=new se,ta=new se,fr=class{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vl.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),ta.copy(this.origin).sub(vl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ea),l=ta.dot(this.direction),c=-ta.dot(ea),h=ta.lengthSq(),p=Math.abs(1-a*a),d,o,v,_;if(p>0)if(d=a*c-l,o=a*l-c,_=r*p,d>=0)if(o>=-_)if(o<=_){let M=1/p;d*=M,o*=M,v=d*(d+a*o+2*l)+o*(a*d+o+2*c)+h}else o=r,d=Math.max(0,-(a*o+l)),v=-d*d+o*(o+2*c)+h;else o=-r,d=Math.max(0,-(a*o+l)),v=-d*d+o*(o+2*c)+h;else o<=-_?(d=Math.max(0,-(-a*r+l)),o=d>0?-r:Math.min(Math.max(-r,-c),r),v=-d*d+o*(o+2*c)+h):o<=_?(d=0,o=Math.min(Math.max(-r,-c),r),v=o*(o+2*c)+h):(d=Math.max(0,-(a*r+l)),o=d>0?r:Math.min(Math.max(-r,-c),r),v=-d*d+o*(o+2*c)+h);else o=a>0?-r:r,d=Math.max(0,-(a*o+l)),v=-d*d+o*(o+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(vl).addScaledVector(ea,o),v}intersectSphere(e,t){if(e.radius<0)return null;xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,c,h=1/this.direction.x,p=1/this.direction.y,d=1/this.direction.z,o=this.origin;return h>=0?(n=(e.min.x-o.x)*h,s=(e.max.x-o.x)*h):(n=(e.max.x-o.x)*h,s=(e.min.x-o.x)*h),p>=0?(r=(e.min.y-o.y)*p,a=(e.max.y-o.y)*p):(r=(e.max.y-o.y)*p,a=(e.min.y-o.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(e.min.z-o.z)*d,c=(e.max.z-o.z)*d):(l=(e.max.z-o.z)*d,c=(e.min.z-o.z)*d),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,c=l.x,h=l.y,p=l.z,d=e.x-a.x,o=e.y-a.y,v=e.z-a.z,_=t.x-a.x,M=t.y-a.y,x=t.z-a.z,f=n.x-a.x,y=n.y-a.y,T=n.z-a.z,w=Math.abs(c),A=Math.abs(h),b=Math.abs(p),m,E,L,R,N,O,I,V,ee,ie,z,j;if(w>=A&&w>=b?(L=c,O=d,ee=_,j=f,c>=0?(m=h,E=p,R=o,N=v,I=M,V=x,ie=y,z=T):(m=p,E=h,R=v,N=o,I=x,V=M,ie=T,z=y)):A>=b?(L=h,O=o,ee=M,j=y,h>=0?(m=p,E=c,R=v,N=d,I=x,V=_,ie=T,z=f):(m=c,E=p,R=d,N=v,I=_,V=x,ie=f,z=T)):(L=p,O=v,ee=x,j=T,p>=0?(m=c,E=h,R=d,N=o,I=_,V=M,ie=f,z=y):(m=h,E=c,R=o,N=d,I=M,V=_,ie=y,z=f)),L===0)return null;let X=m/L,re=E/L,_e=1/L,ye=R-X*O,ae=N-re*O,W=I-X*ee,q=V-re*ee,J=ie-X*j,he=z-re*j,D=J*q-he*W,$=ye*he-ae*J,xe=W*ae-q*ye;if(s){if(D<0||$<0||xe<0)return null}else if((D<0||$<0||xe<0)&&(D>0||$>0||xe>0))return null;let le=D+$+xe;if(le===0)return null;let ve=_e*(D*O+$*ee+xe*j);return(le>0?ve<0:ve>0)?null:this.at(ve/le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},is=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nc=new tt,es=new fr,na=new Li,Uc=new se,ia=new se,sa=new se,ra=new se,Fc=new se,Oc=new se,Bc=new se,aa=new ht,oa=new ht,la=new ht,_l=new Lt,ca=new Lt,zc=new se,ua=new se,dt=class extends Fn{constructor(e=new kt,t=new is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){ca.setScalar(0);for(let h=0,p=a.length;h<p;h++){let d=c[h];d!==0&&(_l.fromBufferAttribute(a[h],t),l?ca.addScaledVector(_l,d):ca.addScaledVector(_l.sub(n),d))}n.add(ca)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(na.containsPoint(es.origin)===!1&&(es.intersectSphere(na,Uc)===null||es.origin.distanceToSquared(Uc)>(e.far-e.near)**2))&&(Nc.copy(r).invert(),es.copy(e.ray).applyMatrix4(Nc),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,h=r.attributes.uv,p=r.attributes.uv1,d=r.attributes.normal,o=r.groups,v=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,M=o.length;_<M;_++){let x=o[_],f=a[x.materialIndex],y=Math.max(x.start,v.start),T=Math.min(l.count,Math.min(x.start+x.count,v.start+v.count));for(let w=y,A=T;w<A;w+=3){let b=l.getX(w),m=l.getX(w+1),E=l.getX(w+2);s=ha(this,f,e,n,h,p,d,b,m,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let _=Math.max(0,v.start),M=Math.min(l.count,v.start+v.count);for(let x=_,f=M;x<f;x+=3){let y=l.getX(x),T=l.getX(x+1),w=l.getX(x+2);s=ha(this,a,e,n,h,p,d,y,T,w),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,M=o.length;_<M;_++){let x=o[_],f=a[x.materialIndex],y=Math.max(x.start,v.start),T=Math.min(c.count,Math.min(x.start+x.count,v.start+v.count));for(let w=y,A=T;w<A;w+=3){let b=w,m=w+1,E=w+2;s=ha(this,f,e,n,h,p,d,b,m,E),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let _=Math.max(0,v.start),M=Math.min(c.count,v.start+v.count);for(let x=_,f=M;x<f;x+=3){let y=x,T=x+1,w=x+2;s=ha(this,a,e,n,h,p,d,y,T,w),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function jh(i,e,t,n,s,r,a,l){let c;if(e.side===on?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,e.side===ri,l),c===null)return null;ua.copy(l),ua.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(ua);return h<t.near||h>t.far?null:{distance:h,point:ua.clone(),object:i}}function ha(i,e,t,n,s,r,a,l,c,h){i.getVertexAttribute("position",l,ia),i.getVertexAttribute("position",c,sa),i.getVertexAttribute("position",h,ra);let p=jh(i,e,t,n,ia,sa,ra,zc);if(p){let d=new se;ur.getBarycoord(zc,ia,sa,ra,d),s&&(i.getVertexAttribute("uv",l,aa),i.getVertexAttribute("uv",c,oa),i.getVertexAttribute("uv",h,la),p.uv=new ht().addScaledVector(aa,d.x).addScaledVector(oa,d.y).addScaledVector(la,d.z)),r&&(i.getVertexAttribute("uv1",l,aa),i.getVertexAttribute("uv1",c,oa),i.getVertexAttribute("uv1",h,la),p.uv1=new ht().addScaledVector(aa,d.x).addScaledVector(oa,d.y).addScaledVector(la,d.z)),a&&(i.getVertexAttribute("normal",l,Fc),i.getVertexAttribute("normal",c,Oc),i.getVertexAttribute("normal",h,Bc),p.normal=new se().addScaledVector(Fc,d.x).addScaledVector(Oc,d.y).addScaledVector(Bc,d.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let o={a:l,b:c,c:h,normal:new se,materialIndex:0};ur.getNormal(ia,sa,ra,o.normal),p.face=o,p.barycoord=d}return p}var La=class extends hn{constructor(e=null,t=1,n=1,s,r,a,l,c,h=Gt,p=Gt,d,o){super(null,a,l,c,h,p,s,r,d,o),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class extends It{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ts=new Li,ed=new ht(.5,.5),da=new se,yi=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Un,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],h=r[3],p=r[4],d=r[5],o=r[6],v=r[7],_=r[8],M=r[9],x=r[10],f=r[11],y=r[12],T=r[13],w=r[14],A=r[15];if(s[0].setComponents(h-a,v-p,f-_,A-y).normalize(),s[1].setComponents(h+a,v+p,f+_,A+y).normalize(),s[2].setComponents(h+l,v+d,f+M,A+T).normalize(),s[3].setComponents(h-l,v-d,f-M,A-T).normalize(),n)s[4].setComponents(c,o,x,w).normalize(),s[5].setComponents(h-c,v-o,f-x,A-w).normalize();else if(s[4].setComponents(h-c,v-o,f-x,A-w).normalize(),t===Un)s[5].setComponents(h+c,v+o,f+x,A+w).normalize();else if(t===or)s[5].setComponents(c,o,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=ed.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(da.x=s.normal.x>0?e.max.x:e.min.x,da.y=s.normal.y>0?e.max.y:e.min.y,da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kc=new tt,Da=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];kc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new yi),n[s].setFromProjectionMatrix(kc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new yi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var pr=class extends hn{constructor(e=[],t=Mi,n,s,r,a,l,c,h,p){super(e,t,n,s,r,a,l,c,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Di=class extends hn{constructor(e,t,n,s,r,a,l,c,h){super(e,t,n,s,r,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends hn{constructor(e,t,n=In,s,r,a,l=Gt,c=Gt,h,p=ii,d=1){if(p!==ii&&p!==ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let o={width:e,height:t,depth:d};super(o,s,r,a,l,c,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mr=class extends Jn{constructor(e,t=In,n=Mi,s,r,a=Gt,l=Gt,c,h=ii){let p={width:e,height:e,depth:1},d=[p,p,p,p,p,p];super(e,e,t,n,s,r,a,l,c,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gr=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ni=class i extends kt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],p=[],d=[],o=0,v=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(p,3)),this.setAttribute("uv",new St(d,2));function _(M,x,f,y,T,w,A,b,m,E,L){let R=w/m,N=A/E,O=w/2,I=A/2,V=b/2,ee=m+1,ie=E+1,z=0,j=0,X=new se;for(let re=0;re<ie;re++){let _e=re*N-I;for(let ye=0;ye<ee;ye++){let ae=ye*R-O;X[M]=ae*y,X[x]=_e*T,X[f]=V,h.push(X.x,X.y,X.z),X[M]=0,X[x]=0,X[f]=b>0?1:-1,p.push(X.x,X.y,X.z),d.push(ye/m),d.push(1-re/E),z+=1}}for(let re=0;re<E;re++)for(let _e=0;_e<m;_e++){let ye=o+_e+ee*re,ae=o+_e+ee*(re+1),W=o+(_e+1)+ee*(re+1),q=o+(_e+1)+ee*re;c.push(ye,ae,q),c.push(ae,W,q),j+=6}l.addGroup(v,j,L),v+=j,o+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},xr=class i extends kt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],c=[],h=[],p=t/2,d=Math.PI/2*e,o=t,v=2*d+o,_=n*2+r,M=s+1,x=new se,f=new se;for(let y=0;y<=_;y++){let T=0,w=0,A=0,b=0;if(y<=n){let L=y/n,R=L*Math.PI/2;w=-p-e*Math.cos(R),A=e*Math.sin(R),b=-e*Math.cos(R),T=L*d}else if(y<=n+r){let L=(y-n)/r;w=-p+L*t,A=e,b=0,T=d+L*o}else{let L=(y-n-r)/n,R=L*Math.PI/2;w=p+e*Math.sin(R),A=e*Math.cos(R),b=e*Math.sin(R),T=d+o+L*d}let m=Math.max(0,Math.min(1,T/v)),E=0;y===0?E=-.5/s:y===_&&(E=.5/s);for(let L=0;L<=s;L++){let R=L/s,N=R*Math.PI*2,O=Math.sin(N),I=Math.cos(N);f.x=-A*I,f.y=w,f.z=A*O,l.push(f.x,f.y,f.z),x.set(-A*I,b,A*O),x.normalize(),c.push(x.x,x.y,x.z),h.push(R+E,m)}if(y>0){let L=(y-1)*M;for(let R=0;R<s;R++){let N=L+R,O=L+R+1,I=y*M+R,V=y*M+R+1;a.push(N,O,I),a.push(O,V,I)}}}this.setIndex(a),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(c,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},vr=class i extends kt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],c=[],h=new se,p=new ht;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let d=0,o=3;d<=t;d++,o+=3){let v=n+d/t*s;h.x=e*Math.cos(v),h.y=e*Math.sin(v),a.push(h.x,h.y,h.z),l.push(0,0,1),p.x=(a[o]/e+1)/2,p.y=(a[o+1]/e+1)/2,c.push(p.x,p.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ss=class i extends kt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let p=[],d=[],o=[],v=[],_=0,M=[],x=n/2,f=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(p),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(v,2));function y(){let w=new se,A=new se,b=0,m=(t-e)/n;for(let E=0;E<=r;E++){let L=[],R=E/r,N=R*(t-e)+e;for(let O=0;O<=s;O++){let I=O/s,V=I*c+l,ee=Math.sin(V),ie=Math.cos(V);A.x=N*ee,A.y=-R*n+x,A.z=N*ie,d.push(A.x,A.y,A.z),w.set(ee,m,ie).normalize(),o.push(w.x,w.y,w.z),v.push(I,1-R),L.push(_++)}M.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){let R=M[L][E],N=M[L+1][E],O=M[L+1][E+1],I=M[L][E+1];(e>0||L!==0)&&(p.push(R,N,I),b+=3),(t>0||L!==r-1)&&(p.push(N,O,I),b+=3)}h.addGroup(f,b,0),f+=b}function T(w){let A=_,b=new ht,m=new se,E=0,L=w===!0?e:t,R=w===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,x*R,0),o.push(0,R,0),v.push(.5,.5),_++;let N=_;for(let O=0;O<=s;O++){let V=O/s*c+l,ee=Math.cos(V),ie=Math.sin(V);m.x=L*ie,m.y=x*R,m.z=L*ee,d.push(m.x,m.y,m.z),o.push(0,R,0),b.x=ee*.5+.5,b.y=ie*.5*R+.5,v.push(b.x,b.y),_++}for(let O=0;O<s;O++){let I=A+O,V=N+O;w===!0?p.push(V,V+1,I):p.push(V+1,V,I),E+=3}h.addGroup(f,E,w===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Tn=class i extends kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),c=Math.floor(s),h=l+1,p=c+1,d=e/l,o=t/c,v=[],_=[],M=[],x=[];for(let f=0;f<p;f++){let y=f*o-a;for(let T=0;T<h;T++){let w=T*d-r;_.push(w,-y,0),M.push(0,0,1),x.push(T/l),x.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<l;y++){let T=y+h*f,w=y+h*(f+1),A=y+1+h*(f+1),b=y+1+h*f;v.push(T,w,b),v.push(w,A,b)}this.setIndex(v),this.setAttribute("position",new St(_,3)),this.setAttribute("normal",new St(M,3)),this.setAttribute("uv",new St(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var _r=class i extends kt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),h=0,p=[],d=new se,o=new se,v=[],_=[],M=[],x=[];for(let f=0;f<=n;f++){let y=[],T=f/n,w=a+T*l,A=e*Math.cos(w),b=Math.sqrt(e*e-A*A),m=0;f===0&&a===0?m=.5/t:f===n&&c===Math.PI&&(m=-.5/t);for(let E=0;E<=t;E++){let L=E/t,R=s+L*r;d.x=-b*Math.cos(R),d.y=A,d.z=b*Math.sin(R),_.push(d.x,d.y,d.z),o.copy(d).normalize(),M.push(o.x,o.y,o.z),x.push(L+m,1-T),y.push(h++)}p.push(y)}for(let f=0;f<n;f++)for(let y=0;y<t;y++){let T=p[f][y+1],w=p[f][y],A=p[f+1][y],b=p[f+1][y+1];(f!==0||a>0)&&v.push(T,w,b),(f!==n-1||c<Math.PI)&&v.push(w,A,b)}this.setIndex(v),this.setAttribute("position",new St(_,3)),this.setAttribute("normal",new St(M,3)),this.setAttribute("uv",new St(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hc(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hc(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=us(i[t]);for(let s in n)e[s]=n[s]}return e}function Hc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function td(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ec(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Pu={clone:us,merge:_n},nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nd,this.fragmentShader=id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=td(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new se().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Na=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ua=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fa=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oa=class extends Ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Sl:r=e,l=2*t-n;break;case bl:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sl:a=e,c=2*n-t;break;case bl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let h=(n-t)*.5,p=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(c-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,p=this._offsetPrev,d=this._offsetNext,o=this._weightPrev,v=this._weightNext,_=(n-t)/(s-t),M=_*_,x=M*_,f=-o*x+2*o*M-o*_,y=(1+o)*x+(-1.5-2*o)*M+(-.5+o)*_+1,T=(-1-v)*x+(1.5+v)*M+.5*_,w=v*x-v*M;for(let A=0;A!==l;++A)r[A]=f*a[p+A]+y*a[h+A]+T*a[c+A]+w*a[d+A];return r}},Ba=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,p=(n-t)/(s-t),d=1-p;for(let o=0;o!==l;++o)r[o]=a[h+o]*d+a[c+o]*p;return r}},za=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ka=class extends Ui{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,p=this.inTangents,d=this.outTangents;if(!p||!d){let _=(n-t)/(s-t),M=1-_;for(let x=0;x!==l;++x)r[x]=a[h+x]*M+a[c+x]*_;return r}let o=l*2,v=e-1;for(let _=0;_!==l;++_){let M=a[h+_],x=a[c+_],f=v*o+_*2,y=d[f],T=d[f+1],w=e*o+_*2,A=p[w],b=p[w+1],m=rd(n,t,y,A,s);r[_]=Iu(m,M,T,b,x)}return r}};function Iu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function sd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function rd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Iu(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let c=sd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),fa(e.settings)&&(n.settings={inTangents:Is(e.settings.inTangents,Array),outTangents:Is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ka(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sr:t=this.InterpolantFactoryMethodDiscrete;break;case Aa:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break;case yl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;fa(this.settings)&&(Vc(this.settings.inTangents,e),Vc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;fa(this.settings)&&(Gc(this.settings.inTangents,e),Gc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){$e("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){$e("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&Lh(s))for(let l=0,c=s.length;l!==c;++l){let h=s[l];if(isNaN(h)){$e("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,h=e[l],p=e[l+1];if(h!==p&&(l!==1||h!==e[0]))if(s)c=!0;else{let d=l*n,o=d-n,v=d+n;for(let _=0;_!==n;++_){let M=t[d+_];if(M!==t[o+_]||M!==t[v+_]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let d=l*n,o=a*n;for(let v=0;v!==n;++v)t[o+v]=t[d+v]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,c=a*n,h=0;h!==n;++h)t[c+h]=t[l+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Aa;var Fi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=sr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="color";var Va=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="number";var Ga=class extends Ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),h=e*l;for(let p=h+l;h!==p;h+=4)Rt.slerpFlat(r,0,a,h-l,a,h,c);return r}},yr=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};yr.prototype.ValueTypeName="quaternion";yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=sr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Wa.prototype.ValueTypeName="vector";var qa=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){l++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,l),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),c?c(p):p},this.setURLModifier=function(p){return c=p,this},this.addHandler=function(p,d){return h.push(p,d),this},this.removeHandler=function(p){let d=h.indexOf(p);return d!==-1&&h.splice(d,2),this},this.getHandler=function(p){for(let d=0,o=h.length;d<o;d+=2){let v=h[d],_=h[d+1];if(v.global&&(v.lastIndex=0),v.test(p))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lu=new qa,Xa=class{constructor(e){this.manager=e!==void 0?e:Lu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=new se,ma=new Rt,ei=new se,rs=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pa,ma,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pa,ma,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Pi=new se,Wc=new ht,qc=new ht,cn=class extends rs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Wc,qc),t.subVectors(qc,Wc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ko*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Hs=class extends rs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=p*this.view.offsetY,c=l-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Bi=class extends kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ls=-90,Ds=1,zi=class extends Fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(Ls,Ds,e,t);s.layers=this.layers,this.add(s);let r=new cn(Ls,Ds,e,t);r.layers=this.layers,this.add(r);let a=new cn(Ls,Ds,e,t);a.layers=this.layers,this.add(a);let l=new cn(Ls,Ds,e,t);l.layers=this.layers,this.add(l);let c=new cn(Ls,Ds,e,t);c.layers=this.layers,this.add(c);let h=new cn(Ls,Ds,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,c]=t;for(let h of t)this.remove(h);if(e===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,h,p]=this.children,d=e.getRenderTarget(),o=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(d,o,v),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ya=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var tc="\\[\\]\\.:\\/",ad=new RegExp("["+tc+"]","g"),nc="[^"+tc+"]",od="[^"+tc.replace("\\.","")+"]",ld=/((?:WC+[\/:])*)/.source.replace("WC",nc),cd=/(WCOD+)?/.source.replace("WCOD",od),ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc),hd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc),dd=new RegExp("^"+ld+cd+ud+hd+"$"),fd=["material","materials","bones","map"],ga=["__proto__","constructor","prototype"],Tl=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ad,"")}static parseTrackName(e){let t=dd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(ga.includes(n)||ga.includes(t.objectIndex)||ga.includes(s)||ga.includes(r)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===h){h=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Tl;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pg=new Float32Array(1);var Xc=new tt,Mr=class{constructor(e,t,n=0,s=1/0){this.ray=new fr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(e,t=!0,n=[]){return El(e,this,n,t),n.sort(Yc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)El(e[s],this,n,t);return n.sort(Yc),n}};function Yc(i,e){return i.distance-e.distance}function El(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)El(r[a],e,t,!0)}}var wl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ic(i,e,t,n){let s=pd(n);switch(t){case Xl:return i*e;case wr:return i*e/s.components*s.byteLength;case Qa:return i*e/s.components*s.byteLength;case Hi:return i*e*2/s.components*s.byteLength;case ja:return i*e*2/s.components*s.byteLength;case Yl:return i*e*3/s.components*s.byteLength;case $n:return i*e*4/s.components*s.byteLength;case eo:return i*e*4/s.components*s.byteLength;case Ar:case Rr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cr:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:case so:return Math.max(i,16)*Math.max(e,8)/4;case to:case io:return Math.max(i,8)*Math.max(e,8)/2;case ro:case ao:case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oo:case Ir:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wo:case Ao:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Co:case Po:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Lr:case Io:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pd(i){switch(i){case Sn:case Vl:return{byteLength:1,components:1};case Ws:case Gl:case Ln:return{byteLength:2,components:1};case $a:case Ka:return{byteLength:2,components:4};case In:case Ja:case Bn:return{byteLength:4,components:1};case Wl:case ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function eh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gd(i){let e=new WeakMap;function t(c,h){let p=c.array,d=c.usage,o=p.byteLength,v=i.createBuffer();i.bindBuffer(h,v),i.bufferData(h,p,d),c.onUploadCallback();let _;if(p instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)_=i.HALF_FLOAT;else if(p instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)_=i.SHORT;else if(p instanceof Uint32Array)_=i.UNSIGNED_INT;else if(p instanceof Int32Array)_=i.INT;else if(p instanceof Int8Array)_=i.BYTE;else if(p instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:_,bytesPerElement:p.BYTES_PER_ELEMENT,version:c.version,size:o}}function n(c,h,p){let d=h.array,o=h.updateRanges;if(i.bindBuffer(p,c),o.length===0)i.bufferSubData(p,0,d);else{o.sort(s);let v=0;for(let _=1;_<o.length;_++){let M=o[v],x=o[_];x.start<=M.start+M.count+1?M.count=Math.max(M.count,x.start+x.count-M.start):(++v,o[v]=x)}o.length=v+1;for(let _=0,M=o.length;_<M;_++){let x=o[_];i.bufferSubData(p,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=e.get(c);h&&(i.deleteBuffer(h.buffer),e.delete(c))}function l(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let p=e.get(c);if(p===void 0)e.set(c,t(c,h));else if(p.version<c.version){if(p.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,c,h),p.version=c.version}}return{get:r,remove:a,update:l}}var xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vd=`#ifdef USE_ALPHAHASH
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
#endif`,_d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bd=`#ifdef USE_AOMAP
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
#endif`,Td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ed=`#ifdef USE_BATCHING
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
#endif`,wd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ad=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pd=`#ifdef USE_IRIDESCENCE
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
#endif`,Id=`#ifdef USE_BUMPMAP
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
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Od=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kd=`#define PI 3.141592653589793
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
} // validated`,Hd=`vec3 transformedNormal = objectNormal;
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
#endif`,Vd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ef=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sf=`#ifdef USE_GRADIENTMAP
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
}`,rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cf=`#ifdef USE_ANISOTROPY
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
#endif`,uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,df=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pf=`PhysicalMaterial material;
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
#endif`,mf=`uniform sampler2D dfgLUT;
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
}`,gf=`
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,vf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_f=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ef=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Af=`#if defined( USE_POINTS_UV )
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
#endif`,Rf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,If=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lf=`#ifdef USE_MORPHNORMALS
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
#endif`,Nf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ff=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kf=`#ifdef USE_NORMALMAP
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
#endif`,Hf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$f=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,np=`float getShadowMask() {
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
}`,ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sp=`#ifdef USE_SKINNING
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
#endif`,rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ap=`#ifdef USE_SKINNING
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
#endif`,op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,dp=`#ifdef USE_TRANSMISSION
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vp=`uniform sampler2D t2D;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`uniform float backgroundBlurriness;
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`#include <common>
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
}`,Tp=`#if DEPTH_PACKING == 3200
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
}`,Ep=`#define DISTANCE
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
}`,wp=`#define DISTANCE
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
}`,Ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cp=`uniform float scale;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Np=`#define LAMBERT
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
}`,Up=`#define MATCAP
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
}`,Fp=`#define MATCAP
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
}`,Op=`#define NORMAL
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
}`,Bp=`#define NORMAL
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
}`,zp=`#define PHONG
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
}`,kp=`#define PHONG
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
}`,Hp=`#define STANDARD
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
}`,Vp=`#define STANDARD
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
}`,Gp=`#define TOON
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
}`,Wp=`#define TOON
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
}`,qp=`uniform float size;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,Yp=`#include <common>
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
}`,Zp=`uniform vec3 color;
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
}`,Jp=`uniform float rotation;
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
}`,$p=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:xd,alphahash_pars_fragment:vd,alphamap_fragment:_d,alphamap_pars_fragment:yd,alphatest_fragment:Md,alphatest_pars_fragment:Sd,aomap_fragment:bd,aomap_pars_fragment:Td,batching_pars_vertex:Ed,batching_vertex:wd,begin_vertex:Ad,beginnormal_vertex:Rd,bsdfs:Cd,iridescence_fragment:Pd,bumpmap_pars_fragment:Id,clipping_planes_fragment:Ld,clipping_planes_pars_fragment:Dd,clipping_planes_pars_vertex:Nd,clipping_planes_vertex:Ud,color_fragment:Fd,color_pars_fragment:Od,color_pars_vertex:Bd,color_vertex:zd,common:kd,defaultnormal_vertex:Hd,displacementmap_pars_vertex:Vd,displacementmap_vertex:Gd,emissivemap_fragment:Wd,emissivemap_pars_fragment:qd,colorspace_fragment:Xd,colorspace_pars_fragment:Yd,envmap_fragment:Zd,envmap_common_pars_fragment:Jd,envmap_pars_fragment:$d,envmap_pars_vertex:Kd,envmap_physical_pars_fragment:cf,envmap_vertex:Qd,fog_vertex:jd,fog_pars_vertex:ef,fog_fragment:tf,fog_pars_fragment:nf,gradientmap_pars_fragment:sf,lightmap_pars_fragment:rf,lights_lambert_fragment:af,lights_lambert_pars_fragment:of,lights_pars_begin:lf,lights_toon_fragment:uf,lights_toon_pars_fragment:hf,lights_phong_fragment:df,lights_phong_pars_fragment:ff,lights_physical_fragment:pf,lights_physical_pars_fragment:mf,lights_fragment_begin:gf,lights_fragment_maps:xf,lights_fragment_end:vf,lightprobes_pars_fragment:_f,logdepthbuf_fragment:yf,logdepthbuf_pars_fragment:Mf,logdepthbuf_pars_vertex:Sf,logdepthbuf_vertex:bf,map_fragment:Tf,map_pars_fragment:Ef,map_particle_fragment:wf,map_particle_pars_fragment:Af,metalnessmap_fragment:Rf,metalnessmap_pars_fragment:Cf,morphinstance_vertex:Pf,morphcolor_vertex:If,morphnormal_vertex:Lf,morphtarget_pars_vertex:Df,morphtarget_vertex:Nf,normal_fragment_begin:Uf,normal_fragment_maps:Ff,normal_pars_fragment:Of,normal_pars_vertex:Bf,normal_vertex:zf,normalmap_pars_fragment:kf,clearcoat_normal_fragment_begin:Hf,clearcoat_normal_fragment_maps:Vf,clearcoat_pars_fragment:Gf,iridescence_pars_fragment:Wf,opaque_fragment:qf,packing:Xf,premultiplied_alpha_fragment:Yf,project_vertex:Zf,dithering_fragment:Jf,dithering_pars_fragment:$f,roughnessmap_fragment:Kf,roughnessmap_pars_fragment:Qf,shadowmap_pars_fragment:jf,shadowmap_pars_vertex:ep,shadowmap_vertex:tp,shadowmask_pars_fragment:np,skinbase_vertex:ip,skinning_pars_vertex:sp,skinning_vertex:rp,skinnormal_vertex:ap,specularmap_fragment:op,specularmap_pars_fragment:lp,tonemapping_fragment:cp,tonemapping_pars_fragment:up,transmission_fragment:hp,transmission_pars_fragment:dp,uv_pars_fragment:fp,uv_pars_vertex:pp,uv_vertex:mp,worldpos_vertex:gp,background_vert:xp,background_frag:vp,backgroundCube_vert:_p,backgroundCube_frag:yp,cube_vert:Mp,cube_frag:Sp,depth_vert:bp,depth_frag:Tp,distance_vert:Ep,distance_frag:wp,equirect_vert:Ap,equirect_frag:Rp,linedashed_vert:Cp,linedashed_frag:Pp,meshbasic_vert:Ip,meshbasic_frag:Lp,meshlambert_vert:Dp,meshlambert_frag:Np,meshmatcap_vert:Up,meshmatcap_frag:Fp,meshnormal_vert:Op,meshnormal_frag:Bp,meshphong_vert:zp,meshphong_frag:kp,meshphysical_vert:Hp,meshphysical_frag:Vp,meshtoon_vert:Gp,meshtoon_frag:Wp,points_vert:qp,points_frag:Xp,shadow_vert:Yp,shadow_frag:Zp,sprite_vert:Jp,sprite_frag:$p},hs=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ni(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:as});r.uniforms.tEquirect.value=t;let a=new dt(s,r),l=t.minFilter;return t.minFilter===ls&&(t.minFilter=un),new zi(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Uo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new zi(1,10,null),this._boxMesh=new dt(new Ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Mi||e.mapping===ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Du(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Du(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fo(i,e,t){return new hs(i,{minFilter:ls,generateMipmaps:e,type:Ln,colorSpace:rr,depthBuffer:t})}function Xs(i,e,t){return new tn({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:on,blending:as,depthTest:!1,depthWrite:!1})}function Du(i){return Xs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nu(i){return Xs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kp=256,Uu=256,Qp=512,ac=class{constructor(e){this._cubeMapGenerator=new Uo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Lo(6/r),16),Kp),l=Math.min(2*a,Uu),c=2/l,h=2/a,p=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Fo(a,!1,!1),n.texture.minFilter=un);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=jp());let o=this._blurMaterial.uniforms;return o.envMap.value=d.texture,o.falloff.value=-.5/(p*p),o.level.value=Math.log2(d.width/l),o.sourceSize.value=l,o.radius.value=a>16?Math.ceil(4*p/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Mi||e.mapping===ki?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Lo(s),Uu),Qp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function jp(){return Xs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Le={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},li={basic:{uniforms:_n([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:_n([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:_n([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:_n([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:_n([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new lt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:_n([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:_n([Le.points,Le.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:_n([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:_n([Le.common,Le.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:_n([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:_n([Le.sprite,Le.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:_n([Le.common,Le.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:_n([Le.lights,Le.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};li.physical={uniforms:_n([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Do={r:0,b:0,g:0},em=new tt,th=new nt;th.set(-1,0,0,0,1,0,0,0,1);function tm(i,e,t,n,s,r){let a=new lt(0),l=s===!0?0:1,c,h,p=null,d=0,o=null,v=new WeakMap,_=null;function M(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let m=b.mapping;(m===Mi||m===ki||m===Tr||m===Er)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(A):b=e.get(b)}return b}function x(A){let b=A.background,m=v.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},v.set(A,m));let E=A.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==E){let L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;_===null&&(_=new ac(i)),m.renderTarget=_.fromTexture(b,E,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=E}return m.renderTarget.texture}function f(A){let b=!1,m=M(A);m===null?T(a,l):m&&m.isColor&&(T(m,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(A,b){let m=M(b);m&&m.isCubeTexture?(h===void 0&&(h=new dt(new Ni(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:us(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(em.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(th),h.material.toneMapped=vt.getTransfer(m.colorSpace)!==At,(p!==m||d!==m.version||o!==i.toneMapping)&&(h.material.needsUpdate=!0,p=m,d=m.version,o=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new dt(new Tn(2,2),new tn({name:"BackgroundMaterial",uniforms:us(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=vt.getTransfer(m.colorSpace)!==At,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(p!==m||d!==m.version||o!==i.toneMapping)&&(c.material.needsUpdate=!0,p=m,d=m.version,o=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function T(A,b){A.getRGB(Do,ec(i)),t.buffers.color.setClear(Do.r,Do.g,Do.b,b,r)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),v=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),l=b,T(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,T(a,l)},render:f,addToRenderList:y,dispose:w}}function nm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=o(null),r=s,a=!1;function l(N,O,I,V,ee){let ie=!1,z=d(N,V,I,O);r!==z&&(r=z,h(r.object)),ie=v(N,V,I,ee),ie&&_(N,V,I,ee),ee!==null&&e.update(ee,i.ELEMENT_ARRAY_BUFFER),(ie||a)&&(a=!1,w(N,O,I,V),ee!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function c(){return i.createVertexArray()}function h(N){return i.bindVertexArray(N)}function p(N){return i.deleteVertexArray(N)}function d(N,O,I,V){let ee=V.wireframe===!0,ie=n[O.id];ie===void 0&&(ie={},n[O.id]=ie);let z=N.isInstancedMesh===!0?N.id:0,j=ie[z];j===void 0&&(j={},ie[z]=j);let X=j[I.id];X===void 0&&(X={},j[I.id]=X);let re=X[ee];return re===void 0&&(re=o(c()),X[ee]=re),re}function o(N){let O=[],I=[],V=[];for(let ee=0;ee<t;ee++)O[ee]=0,I[ee]=0,V[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:I,attributeDivisors:V,object:N,attributes:{},index:null}}function v(N,O,I,V){let ee=r.attributes,ie=O.attributes,z=0,j=I.getAttributes();for(let X in j)if(j[X].location>=0){let _e=ee[X],ye=ie[X];if(ye===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ye=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ye=N.instanceColor)),_e===void 0||_e.attribute!==ye||ye&&_e.data!==ye.data)return!0;z++}return r.attributesNum!==z||r.index!==V}function _(N,O,I,V){let ee={},ie=O.attributes,z=0,j=I.getAttributes();for(let X in j)if(j[X].location>=0){let _e=ie[X];_e===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(_e=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(_e=N.instanceColor));let ye={};ye.attribute=_e,_e&&_e.data&&(ye.data=_e.data),ee[X]=ye,z++}r.attributes=ee,r.attributesNum=z,r.index=V}function M(){let N=r.newAttributes;for(let O=0,I=N.length;O<I;O++)N[O]=0}function x(N){f(N,0)}function f(N,O){let I=r.newAttributes,V=r.enabledAttributes,ee=r.attributeDivisors;I[N]=1,V[N]===0&&(i.enableVertexAttribArray(N),V[N]=1),ee[N]!==O&&(i.vertexAttribDivisor(N,O),ee[N]=O)}function y(){let N=r.newAttributes,O=r.enabledAttributes;for(let I=0,V=O.length;I<V;I++)O[I]!==N[I]&&(i.disableVertexAttribArray(I),O[I]=0)}function T(N,O,I,V,ee,ie,z){z===!0?i.vertexAttribIPointer(N,O,I,ee,ie):i.vertexAttribPointer(N,O,I,V,ee,ie)}function w(N,O,I,V){M();let ee=V.attributes,ie=I.getAttributes(),z=O.defaultAttributeValues;for(let j in ie){let X=ie[j];if(X.location>=0){let re=ee[j];if(re===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(re=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(re=N.instanceColor)),re!==void 0){let _e=re.normalized,ye=re.itemSize,ae=e.get(re);if(ae===void 0)continue;let W=ae.buffer,q=ae.type,J=ae.bytesPerElement,he=q===i.INT||q===i.UNSIGNED_INT||re.gpuType===Ja;if(re.isInterleavedBufferAttribute){let D=re.data,$=D.isInterleavedBuffer===!0?D.stride:D.itemSize,xe=re.offset;if(D.isInstancedInterleavedBuffer||D.isInstancedBufferAttribute){for(let le=0;le<X.locationSize;le++)f(X.location+le,D.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let le=0;le<X.locationSize;le++)x(X.location+le);i.bindBuffer(i.ARRAY_BUFFER,W);for(let le=0;le<X.locationSize;le++)T(X.location+le,ye/X.locationSize,q,_e,$*J,(xe+ye/X.locationSize*le)*J,he)}else{if(re.isInstancedBufferAttribute){for(let D=0;D<X.locationSize;D++)f(X.location+D,re.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let D=0;D<X.locationSize;D++)x(X.location+D);i.bindBuffer(i.ARRAY_BUFFER,W);for(let D=0;D<X.locationSize;D++)T(X.location+D,ye/X.locationSize,q,_e,ye*J,ye/X.locationSize*D*J,he)}}else if(z!==void 0){let _e=z[j];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(X.location,_e);break;case 3:i.vertexAttrib3fv(X.location,_e);break;case 4:i.vertexAttrib4fv(X.location,_e);break;default:i.vertexAttrib1fv(X.location,_e)}}}}y()}function A(){L();for(let N in n){let O=n[N];for(let I in O){let V=O[I];for(let ee in V){let ie=V[ee];for(let z in ie)p(ie[z].object),delete ie[z];delete V[ee]}}delete n[N]}}function b(N){if(n[N.id]===void 0)return;let O=n[N.id];for(let I in O){let V=O[I];for(let ee in V){let ie=V[ee];for(let z in ie)p(ie[z].object),delete ie[z];delete V[ee]}}delete n[N.id]}function m(N){for(let O in n){let I=n[O];for(let V in I){let ee=I[V];if(ee[N.id]===void 0)continue;let ie=ee[N.id];for(let z in ie)p(ie[z].object),delete ie[z];delete ee[N.id]}}}function E(N){for(let O in n){let I=n[O],V=N.isInstancedMesh===!0?N.id:0,ee=I[V];if(ee!==void 0){for(let ie in ee){let z=ee[ie];for(let j in z)p(z[j].object),delete z[j];delete ee[ie]}delete I[V],Object.keys(I).length===0&&delete n[O]}}}function L(){R(),a=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:m,initAttributes:M,enableAttribute:x,disableUnusedAttributes:y}}function im(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,p){p!==0&&(i.drawArraysInstanced(n,c,h,p),t.update(h,n,p))}function l(c,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,p);let o=0;for(let v=0;v<p;v++)o+=h[v];t.update(o,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function sm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==$n&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(m){let E=m===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Sn&&m!==Bn&&!E&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",p=c(h);p!==h&&(je("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),o=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:o,reversedDepthBuffer:d,maxTextures:v,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:w,maxSamples:A,samples:b}}function rm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Rn,l=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,o){let v=d.length!==0||o||n!==0||s;return s=o,n=d.length,v},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,o){t=p(d,o,0)},this.setState=function(d,o,v){let _=d.clippingPlanes,M=d.clipIntersection,x=d.clipShadows,f=i.get(d);if(!s||_===null||_.length===0||r&&!x)r?p(null):h();else{let y=r?0:n,T=y*4,w=f.clippingState||null;c.value=w,w=p(_,o,T,v);for(let A=0;A!==T;++A)w[A]=t[A];f.clippingState=w,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(d,o,v,_){let M=d!==null?d.length:0,x=null;if(M!==0){if(x=c.value,_!==!0||x===null){let f=v+M*4,y=o.matrixWorldInverse;l.getNormalMatrix(y),(x===null||x.length<f)&&(x=new Float32Array(f));for(let T=0,w=v;T!==M;++T,w+=4)a.copy(d[T]).applyMatrix4(y,l),a.normal.toArray(x,w),x[w+3]=a.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}var Fu=256,am=3,om=20,nh=256,ih=16,lm=3,cm=new se,um=new lt,Oo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=cm}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,o=c.autoClearColor,v=c.autoClearDepth,_=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(um));let x=new zi(n,s,p);return x.position.copy(l),x.update(c,e),c.autoClear=d,c.autoClearColor=o,c.autoClearDepth=v,c.autoClearStencil=_,e.background=M,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fu,Lo(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===ki?this._setSize(e.image.length===0?Fu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fo(e,!1,!1),n=Math.log2(e)-am;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hm(),this._integrationMaterial=dm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ih);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-lm)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(nh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function hm(){return Xs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nh}u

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
	`)}function dm(){return Xs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ih}},`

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
	`)}function fm(){return Xs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${om}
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
	`)}function pm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(o,v=!1){return o==null?null:v?a(o):r(o)}function r(o){if(o&&o.isTexture){let v=o.mapping;if(v===Tr||v===Er)if(e.has(o)){let _=e.get(o).texture;return l(_,o.mapping)}else{let _=o.image;if(_&&_.height>0){let M=new hs(_.height);return M.fromEquirectangularTexture(i,o),e.set(o,M),o.addEventListener("dispose",h),l(M.texture,o.mapping)}else return null}}return o}function a(o){if(o&&o.isTexture&&o.isPMREMTexture!==!0){let v=o.mapping,_=v===Tr||v===Er,M=v===Mi||v===ki;if(_||M){let x=t.get(o),f=x!==void 0?x.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return n===null&&(n=new Oo(i)),x=_?n.fromEquirectangular(o,x):n.fromCubemap(o,x),x.texture.pmremVersion=o.pmremVersion,t.set(o,x),x.texture;if(x!==void 0)return x.texture;{let y=o.image;return _&&y&&y.height>0||M&&y&&c(y)?(n===null&&(n=new Oo(i)),x=_?n.fromEquirectangular(o):n.fromCubemap(o),x.texture.pmremVersion=o.pmremVersion,t.set(o,x),o.addEventListener("dispose",p),x.texture):null}}}return o}function l(o,v){return v===Tr?o.mapping=Mi:v===Er&&(o.mapping=ki),o}function c(o){let v=0,_=6;for(let M=0;M<_;M++)o[M]!==void 0&&v++;return v===_}function h(o){let v=o.target;v.removeEventListener("dispose",h);let _=e.get(v);_!==void 0&&(e.delete(v),_.dispose())}function p(o){let v=o.target;v.removeEventListener("dispose",p);let _=t.get(v);_!==void 0&&(t.delete(v),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function mm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function gm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function l(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(let x in _.attributes)e.remove(_.attributes[x]);_.removeEventListener("dispose",l),delete s[_.id],a.unregister(_);let M=r.get(_);M&&(e.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function h(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",l),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function p(_){let M=_.attributes;for(let x in M)e.update(M[x],i.ARRAY_BUFFER)}function d(_){let M=_.index,x=_.attributes.position,f=0;if(x===void 0)return;let y=M!==null?M.count:x.count-1,T=x.count>=65535?dr:hr,w=new T(Math.ceil(y/3)*6,1),A=w.array;if(M!==null){let m=M.array;f=M.version;for(let E=0,L=0;E<y;E+=3){let R=m[E+0],N=m[E+1],O=m[E+2];A[L++]=R,A[L++]=N,A[L++]=N,A[L++]=O,A[L++]=O,A[L++]=R}}else{f=x.version;for(let m=0,E=0;m<y;m+=3){let L=m+0,R=m+1,N=m+2;A[E++]=L,A[E++]=R,A[E++]=R,A[E++]=N,A[E++]=N,A[E++]=L}}w.version=f;let b=r.get(_);b&&e.remove(b),r.set(_,w)}function o(_){let M=r.get(_);if(M){let x=_.index;x!==null&&M.version<x.version&&d(_)}else d(_);return r.get(_)}function v(){for(let _ in s){let M=s[_].deref();M!==void 0&&c(M)}}return{get:h,update:p,getWireframeAttribute:o,dispose:v}}function xm(i,e,t){let n;function s(d){n=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function c(d,o){i.drawElements(n,o,r,d*a),t.update(o,n,1)}function h(d,o,v){v!==0&&(i.drawElementsInstanced(n,o,r,d*a,v),t.update(o,n,v))}function p(d,o,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,d,0,v);let M=0;for(let x=0;x<v;x++)M+=o[x];t.update(M,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=p}function vm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _m(i,e,t){let n=new WeakMap,s=new Lt;function r(a,l,c){let h=a.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=p!==void 0?p.length:0,o=n.get(l);if(o===void 0||o.count!==d){let L=function(){m.dispose(),n.delete(l),l.removeEventListener("dispose",L)};o!==void 0&&o.texture.dispose();let v=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],T=0;v===!0&&(T=1),_===!0&&(T=2),M===!0&&(T=3);let w=l.attributes.position.count*T,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let b=new Float32Array(w*A*4*d),m=new cr(b,w,A,d);m.type=Bn,m.needsUpdate=!0;let E=T*4;for(let R=0;R<d;R++){let N=x[R],O=f[R],I=y[R],V=w*A*4*R;for(let ee=0;ee<N.count;ee++){let ie=ee*E;v===!0&&(s.fromBufferAttribute(N,ee),b[V+ie+0]=s.x,b[V+ie+1]=s.y,b[V+ie+2]=s.z,b[V+ie+3]=0),_===!0&&(s.fromBufferAttribute(O,ee),b[V+ie+4]=s.x,b[V+ie+5]=s.y,b[V+ie+6]=s.z,b[V+ie+7]=0),M===!0&&(s.fromBufferAttribute(I,ee),b[V+ie+8]=s.x,b[V+ie+9]=s.y,b[V+ie+10]=s.z,b[V+ie+11]=I.itemSize===4?s.w:1)}}o={count:d,texture:m,size:new ht(w,A)},n.set(l,o),l.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let M=0;M<h.length;M++)v+=h[M];let _=l.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",o.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",o.size)}return{update:r}}function ym(i,e,t,n,s){let r=new WeakMap;function a(h){let p=s.render.frame,d=h.geometry,o=e.get(h,d);if(r.get(o)!==p&&(e.update(o),r.set(o,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==p&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,p))),h.isSkinnedMesh){let v=h.skeleton;r.get(v)!==p&&(v.update(),r.set(v,p))}return o}function l(){r=new WeakMap}function c(h){let p=h.target;p.removeEventListener("dispose",c),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:a,dispose:l}}var Mm={[Dl]:"LINEAR_TONE_MAPPING",[Nl]:"REINHARD_TONE_MAPPING",[Ul]:"CINEON_TONE_MAPPING",[Fl]:"ACES_FILMIC_TONE_MAPPING",[Bl]:"AGX_TONE_MAPPING",[zl]:"NEUTRAL_TONE_MAPPING",[Ol]:"CUSTOM_TONE_MAPPING"};function Sm(i,e,t,n,s,r){let a=new dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,p=new kt;p.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new St([0,2,0,0,2,0],2));let d=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),o=new dt(p,d),v=new Hs(-1,1,1,-1,0,1),_=null,M=null,x=!1,f,y=null,T=[],w=!1,A=performance.now();this.setSize=function(b,m){a.setSize(b,m),l!==null&&l.setSize(b,m),c!==null&&c.setSize(b,m);for(let E=0;E<T.length;E++){let L=T[E];L.setSize&&L.setSize(b,m)}},this.setEffects=function(b){T=b,w=T.length>0&&T[0].isRenderPass===!0;let m=a.width,E=a.height;T.length>0&&l===null&&(l=new dn(m,E,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),c=new dn(m,E,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&T.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&h===null&&(h=new Jn(m,E),r===!0&&(h.format=ai,h.type=cs)),a.dispose(),a.depthTexture=L?h:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<T.length;R++){let N=T[R];N.setSize&&N.setSize(m,E),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(h)}},this.begin=function(b,m){if(x||b.toneMapping===On&&T.length===0)return!1;if(y=m,m!==null){let E=m.width,L=m.height;(a.width!==E||a.height!==L)&&this.setSize(E,L)}return w===!1&&b.setRenderTarget(a),f=b.toneMapping,b.toneMapping=On,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=f,x=!0;let m=performance.now(),E=(m-A)/1e3;A=m;let L=a,R=l;for(let N=0;N<T.length;N++){let O=T[N];O.enabled!==!1&&(O.render(b,R,L,E),O.needsSwap!==!1&&(L=R,R=R===l?c:l))}if(_!==b.outputColorSpace||M!==b.toneMapping){_=b.outputColorSpace,M=b.toneMapping,d.defines={},vt.getTransfer(_)===At&&(d.defines.SRGB_TRANSFER="");let N=Mm[M];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(y),b.render(o,v),y=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),p.dispose(),d.dispose()}}var sh=new hn,rh=new Jn(1,1),ah=new mr(1),oh=new cr,lh=new Ia,ch=new pr,Ou=[],Bu=[],zu=new Float32Array(16),ku=new Float32Array(9),Hu=new Float32Array(4);function Ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ou[s];if(r===void 0&&(r=new Float32Array(s),Ou[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zo(i,e){let t=Bu[e];t===void 0&&(t=new Int32Array(e),Bu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function Am(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Hu.set(n),i.uniformMatrix2fv(this.addr,!1,Hu),sn(t,n)}}function Rm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;ku.set(n),i.uniformMatrix3fv(this.addr,!1,ku),sn(t,n)}}function Cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;zu.set(n),i.uniformMatrix4fv(this.addr,!1,zu),sn(t,n)}}function Pm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function Nm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function ko(i){return i.version===0&&(i.compareFunction=$l,i.needsUpdate=!0),i}function Bm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ko(rh):r=sh,t.setTexture2D(e||r,s)}function zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||lh,s)}function km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ko(ah):r=ch,t.setTextureCube(e||r,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||oh,s)}function Vm(i){switch(i){case 5126:return bm;case 35664:return Tm;case 35665:return Em;case 35666:return wm;case 35674:return Am;case 35675:return Rm;case 35676:return Cm;case 5124:case 35670:return Pm;case 35667:case 35671:return Im;case 35668:case 35672:return Lm;case 35669:case 35673:return Dm;case 5125:return Nm;case 36294:return Um;case 36295:return Fm;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Hm}}function Gm(i,e){i.uniform1fv(this.addr,e)}function Wm(i,e){let t=Ys(e,this.size,2);i.uniform2fv(this.addr,t)}function qm(i,e){let t=Ys(e,this.size,3);i.uniform3fv(this.addr,t)}function Xm(i,e){let t=Ys(e,this.size,4);i.uniform4fv(this.addr,t)}function Ym(i,e){let t=Ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zm(i,e){let t=Ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jm(i,e){let t=Ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $m(i,e){i.uniform1iv(this.addr,e)}function Km(i,e){i.uniform2iv(this.addr,e)}function Qm(i,e){i.uniform3iv(this.addr,e)}function jm(i,e){i.uniform4iv(this.addr,e)}function e0(i,e){i.uniform1uiv(this.addr,e)}function t0(i,e){i.uniform2uiv(this.addr,e)}function n0(i,e){i.uniform3uiv(this.addr,e)}function i0(i,e){i.uniform4uiv(this.addr,e)}function s0(i,e,t){let n=this.cache,s=e.length,r=zo(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ko(rh):a=sh;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function r0(i,e,t){let n=this.cache,s=e.length,r=zo(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||lh,r[a])}function a0(i,e,t){let n=this.cache,s=e.length,r=zo(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ko(ah):a=ch;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function o0(i,e,t){let n=this.cache,s=e.length,r=zo(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||oh,r[a])}function l0(i){switch(i){case 5126:return Gm;case 35664:return Wm;case 35665:return qm;case 35666:return Xm;case 35674:return Ym;case 35675:return Zm;case 35676:return Jm;case 5124:case 35670:return $m;case 35667:case 35671:return Km;case 35668:case 35672:return Qm;case 35669:case 35673:return jm;case 5125:return e0;case 36294:return t0;case 36295:return n0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return a0;case 36289:case 36303:case 36311:case 36292:return o0}}var oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vm(t.type)}},lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l0(t.type)}},cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},sc=/(\w+)(\])?(\[|\.)?/g;function Vu(i,e){i.seq.push(e),i.map[e.id]=e}function c0(i,e,t){let n=i.name,s=n.length;for(sc.lastIndex=0;;){let r=sc.exec(n),a=sc.lastIndex,l=r[1],c=r[2]==="]",h=r[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===s){Vu(t,h===void 0?new oc(l,i,e):new lc(l,i,e));break}else{let d=t.map[l];d===void 0&&(d=new cc(l),Vu(t,d)),t=d}}}var qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);c0(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Gu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var u0=37297,h0=0;function d0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Wu=new nt;function f0(i){vt._getMatrix(Wu,vt.workingColorSpace,i);let e=`mat3( ${Wu.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case ar:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+d0(i.getShaderSource(e),l)}else return r}function p0(i,e){let t=f0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var m0={[Dl]:"Linear",[Nl]:"Reinhard",[Ul]:"Cineon",[Fl]:"ACESFilmic",[Bl]:"AgX",[zl]:"Neutral",[Ol]:"Custom"};function g0(i,e){let t=m0[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var No=new se;function x0(){vt.getLuminanceCoefficients(No);let i=No.x.toFixed(4),e=No.y.toFixed(4),t=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function _0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function y0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Fr(i){return i!==""}function Xu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var M0=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(i){return i.replace(M0,S0)}function S0(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uc(t)}var b0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(i){return i.replace(b0,T0)}function T0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var E0={[Sr]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function w0(i){return E0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var A0={[ki]:"ENVMAP_MODE_REFRACTION"};function R0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":A0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C0={[Ll]:"ENVMAP_BLENDING_MULTIPLY",[fu]:"ENVMAP_BLENDING_MIX",[pu]:"ENVMAP_BLENDING_ADD"};function P0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":C0[i.combine]||"ENVMAP_BLENDING_NONE"}function I0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=w0(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=R0(t),d=P0(t),o=v0(t),v=_0(r),_=s.createProgram(),M,x,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Fr).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Fr).join(`
`),x.length>0&&(x+=`
`)):(M=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),x=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?ct.tonemapping_pars_fragment:"",t.toneMapping!==On?g0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,p0("linearToOutputTexel",t.outputColorSpace),x0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fr).join(`
`)),a=uc(a),a=Xu(a,t),a=Yu(a,t),l=uc(l),l=Xu(l,t),l=Yu(l,t),a=Zu(a),l=Zu(l),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[o,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",t.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let y=f+M+a,T=f+x+l,w=Gu(s,s.VERTEX_SHADER,y),A=Gu(s,s.FRAGMENT_SHADER,T);s.attachShader(_,w),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(w)||"",I=s.getShaderInfoLog(A)||"",V=N.trim(),ee=O.trim(),ie=I.trim(),z=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,A);else{let X=qu(s,w,"vertex"),re=qu(s,A,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+X+`
`+re)}else V!==""?je("WebGLProgram: Program Info Log:",V):(ee===""||ie==="")&&(j=!1);j&&(R.diagnostics={runnable:z,programLog:V,vertexShader:{log:ee,prefix:M},fragmentShader:{log:ie,prefix:x}})}s.deleteShader(w),s.deleteShader(A),m=new qs(s,_),E=y0(s,_)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,u0)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}var L0=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dc(e),t.set(e,n)),n}},dc=class{constructor(e){this.id=L0++,this.code=e,this.usedTimes=0}};function D0(i){return i===Hi||i===Ir||i===Lr}function N0(i,e,t,n,s,r){let a=new zs,l=new hc,c=new Set,h=[],p=new Map,d=n.logarithmicDepthBuffer,o={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}function _(m,E,L,R,N,O){let I=R.fog,V=N.geometry,ee=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,ie=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=e.get(m.envMap||ee,ie),j=o[m.type],X=n.precision;m.precision!==null&&(X=n.getMaxPrecision(m.precision),X!==m.precision&&je("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let re=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_e=re!==void 0?re.length:0,ye=0;V.morphAttributes.position!==void 0&&(ye=1),V.morphAttributes.normal!==void 0&&(ye=2),V.morphAttributes.color!==void 0&&(ye=3);let ae,W,q,J;if(j){let Pe=li[j];ae=Pe.vertexShader,W=Pe.fragmentShader}else{ae=m.vertexShader,W=m.fragmentShader;let Pe=l.getVertexShaderStage(m),rt=l.getFragmentShaderStage(m);l.update(m,Pe,rt),q=Pe.id,J=rt.id}let he=i.getRenderTarget(),D=i.state.buffers.depth.getReversed(),$=N.isInstancedMesh===!0,xe=N.isBatchedMesh===!0,le=!!m.map,ve=!!m.matcap,Se=!!z,De=Se&&z.isPMREMTexture===!0,ut=!!m.aoMap,Xe=!!m.lightMap,at=!!m.bumpMap&&m.wireframe===!1,Fe=!!m.normalMap,Be=!!m.displacementMap,ft=!!m.emissiveMap,it=!!m.metalnessMap,pt=!!m.roughnessMap,pn=m.anisotropy>0,H=m.clearcoat>0,Qt=m.diffuseRoughness>0,Ct=m.dispersion>0,wt=m.retroreflectivity>0,Te=m.iridescence>0,Nt=m.sheen>0,Ye=m.transmission>0,Ke=pn&&!!m.anisotropyMap,u=H&&!!m.clearcoatMap,g=H&&!!m.clearcoatNormalMap,P=H&&!!m.clearcoatRoughnessMap,K=Qt&&!!m.diffuseRoughnessMap,Q=Te&&!!m.iridescenceMap,B=Te&&!!m.iridescenceThicknessMap,F=Nt&&!!m.sheenColorMap,G=Nt&&!!m.sheenRoughnessMap,k=!!m.specularMap,ce=!!m.specularColorMap,me=!!m.specularIntensityMap,C=Ye&&!!m.transmissionMap,ne=Ye&&!!m.thicknessMap,ue=!!m.gradientMap,ge=!!m.alphaMap,we=m.alphaTest>0,Me=!!m.alphaHash,Ve=!!m.extensions,fe=On;m.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(fe=i.toneMapping);let ot=De?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ge={shaderID:j,shaderType:m.type,shaderName:m.name,vertexShader:ae,fragmentShader:W,defines:m.defines,customVertexShaderID:q,customFragmentShaderID:J,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:xe,batchingColor:xe&&N._colorsTexture!==null,instancing:$,instancingColor:$&&N.instanceColor!==null,instancingMorph:$&&N.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:le,matcap:ve,envMap:Se,envMapMode:Se&&z.mapping,envMapPMREM:De,envMapMaxLod:De?ot.length-1:null,envMapSize:De?ot[0].width:null,aoMap:ut,lightMap:Xe,bumpMap:at,normalMap:Fe,displacementMap:Be,emissiveMap:ft,normalMapObjectSpace:Fe&&m.normalMapType===xu,normalMapTangentSpace:Fe&&m.normalMapType===Zl,packedNormalMap:Fe&&m.normalMapType===Zl&&D0(m.normalMap.format),metalnessMap:it,roughnessMap:pt,anisotropy:pn,anisotropyMap:Ke,clearcoat:H,clearcoatMap:u,clearcoatNormalMap:g,clearcoatRoughnessMap:P,diffuseRoughness:Qt,diffuseRoughnessMap:K,dispersion:Ct,retroreflection:wt,iridescence:Te,iridescenceMap:Q,iridescenceThicknessMap:B,sheen:Nt,sheenColorMap:F,sheenRoughnessMap:G,specularMap:k,specularColorMap:ce,specularIntensityMap:me,transmission:Ye,transmissionMap:C,thicknessMap:ne,gradientMap:ue,opaque:m.transparent===!1&&m.blending===En&&m.alphaToCoverage===!1,alphaMap:ge,alphaTest:we,alphaHash:Me,combine:m.combine,mapUv:le&&v(m.map.channel),aoMapUv:ut&&v(m.aoMap.channel),lightMapUv:Xe&&v(m.lightMap.channel),bumpMapUv:at&&v(m.bumpMap.channel),normalMapUv:Fe&&v(m.normalMap.channel),displacementMapUv:Be&&v(m.displacementMap.channel),emissiveMapUv:ft&&v(m.emissiveMap.channel),metalnessMapUv:it&&v(m.metalnessMap.channel),roughnessMapUv:pt&&v(m.roughnessMap.channel),anisotropyMapUv:Ke&&v(m.anisotropyMap.channel),clearcoatMapUv:u&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:g&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&v(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&v(m.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:B&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:F&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:G&&v(m.sheenRoughnessMap.channel),specularMapUv:k&&v(m.specularMap.channel),specularColorMapUv:ce&&v(m.specularColorMap.channel),specularIntensityMapUv:me&&v(m.specularIntensityMap.channel),transmissionMapUv:C&&v(m.transmissionMap.channel),thicknessMapUv:ne&&v(m.thicknessMap.channel),alphaMapUv:ge&&v(m.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Fe||pn),vertexNormals:!!V.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(le||ge),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||V.attributes.normal===void 0&&Fe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:D,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:ye,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:le&&m.map.isVideoTexture===!0&&vt.getTransfer(m.map.colorSpace)===At,decodeVideoTextureEmissive:ft&&m.emissiveMap.isVideoTexture===!0&&vt.getTransfer(m.emissiveMap.colorSpace)===At,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Wt,flipSided:m.side===on,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ve&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&m.extensions.multiDraw===!0||xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function M(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let L in m.defines)E.push(L),E.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(x(E,m),f(E,m)),E.push(m.customProgramCacheKey),E.join()}function x(m,E){m.push(E.precision),m.push(E.outputColorSpace),m.push(E.envMapMode),m.push(E.envMapPMREM),m.push(E.envMapMaxLod),m.push(E.envMapSize),m.push(E.mapUv),m.push(E.alphaMapUv),m.push(E.lightMapUv),m.push(E.aoMapUv),m.push(E.bumpMapUv),m.push(E.normalMapUv),m.push(E.displacementMapUv),m.push(E.emissiveMapUv),m.push(E.metalnessMapUv),m.push(E.roughnessMapUv),m.push(E.anisotropyMapUv),m.push(E.clearcoatMapUv),m.push(E.clearcoatNormalMapUv),m.push(E.clearcoatRoughnessMapUv),m.push(E.diffuseRoughnessMapUv),m.push(E.iridescenceMapUv),m.push(E.iridescenceThicknessMapUv),m.push(E.sheenColorMapUv),m.push(E.sheenRoughnessMapUv),m.push(E.specularMapUv),m.push(E.specularColorMapUv),m.push(E.specularIntensityMapUv),m.push(E.transmissionMapUv),m.push(E.thicknessMapUv),m.push(E.combine),m.push(E.fogExp2),m.push(E.sizeAttenuation),m.push(E.morphTargetsCount),m.push(E.numSunLights),m.push(E.numDirLights),m.push(E.numPointLights),m.push(E.numSpotLights),m.push(E.numSpotLightMaps),m.push(E.numHemiLights),m.push(E.numRectAreaLights),m.push(E.numSunLightShadows),m.push(E.numDirLightShadows),m.push(E.numPointLightShadows),m.push(E.numSpotLightShadows),m.push(E.numSpotLightShadowsWithMaps),m.push(E.numLightProbeGrids),m.push(E.shadowMapType),m.push(E.toneMapping),m.push(E.numClippingPlanes),m.push(E.numClipIntersection),m.push(E.depthPacking)}function f(m,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function y(m){let E=o[m.type],L;if(E){let R=li[E];L=Pu.clone(R.uniforms)}else L=m.uniforms;return L}function T(m,E){let L=p.get(E);return L!==void 0?++L.usedTimes:(L=new I0(i,E,m,s),h.push(L),p.set(E,L)),L}function w(m){if(--m.usedTimes===0){let E=h.indexOf(m);h[E]=h[h.length-1],h.pop(),p.delete(m.cacheKey),m.destroy()}}function A(m){l.remove(m)}function b(){l.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:b}}function U0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $u(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ku(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(o){let v=0;return o.isInstancedMesh&&(v+=2),o.isSkinnedMesh&&(v+=1),v}function l(o,v,_,M,x,f){let y=i[e];return y===void 0?(y={id:o.id,object:o,geometry:v,material:_,materialVariant:a(o),groupOrder:M,renderOrder:o.renderOrder,z:x,group:f},i[e]=y):(y.id=o.id,y.object=o,y.geometry=v,y.material=_,y.materialVariant=a(o),y.groupOrder=M,y.renderOrder=o.renderOrder,y.z=x,y.group=f),e++,y}function c(o,v,_,M,x,f,y){y.reversedDepth===!0&&(x=-x);let T=l(o,v,_,M,x,f);_.transmission>0?n.push(T):_.transparent===!0?s.push(T):t.push(T)}function h(o,v,_,M,x,f){let y=l(o,v,_,M,x,f);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):t.unshift(y)}function p(o,v){t.length>1&&t.sort(o||F0),n.length>1&&n.sort(v||$u),s.length>1&&s.sort(v||$u)}function d(){for(let o=e,v=i.length;o<v;o++){let _=i[o];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:d,sort:p}}function O0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ku,i.set(n,[a])):s>=r.length?(a=new Ku,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function B0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new se,color:new lt};break;case"SpotLight":t={position:new se,direction:new se,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new se,halfWidth:new se,halfHeight:new se};break}return i[e.id]=t,t}}}function z0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var k0=0;function H0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function V0(i){let e=new B0,t=z0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new se,r=new tt,a=new tt;function l(h){let p=0,d=0,o=0,v=0,_=0,M=0,x=0,f=0,y=0,T=0,w=0,A=0,b=0,m=0,E=0,L=0;h.sort(H0);for(let N=0,O=h.length;N<O;N++){let I=h[N],V=I.color,ee=I.intensity,ie=I.distance,z=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Hi?z=I.shadow.map.texture:z=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)p+=V.r*ee,d+=V.g*ee,o+=V.b*ee;else if(I.isSunLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,re=t.get(I);re.shadowIntensity=X.intensity,re.shadowBias=X.bias,re.shadowNormalBias=X.normalBias,re.shadowRadius=X.radius,re.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[_]=re,n.sunShadowMap[_]=z;let _e=X.getViewportCount();for(let ye=0;ye<_e;ye++)n.sunShadowMatrix[M+ye]=X.getMatrix(ye),n.sunShadowCascade[M+ye]=X._cascadeData[ye];M+=_e,_++}n.sun[v]=j,v++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,re=t.get(I);re.shadowIntensity=X.intensity,re.shadowBias=X.bias,re.shadowNormalBias=X.normalBias,re.shadowRadius=X.radius,re.shadowMapSize=X.mapSize,n.directionalShadow[x]=re,n.directionalShadowMap[x]=z,n.directionalShadowMatrix[x]=I.shadow.matrix,A++}n.directional[x]=j,x++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(V).multiplyScalar(ee),j.distance=ie,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[y]=j;let X=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,X.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[y]=X.matrix,I.castShadow){let re=t.get(I);re.shadowIntensity=X.intensity,re.shadowBias=X.bias,re.shadowNormalBias=X.normalBias,re.shadowRadius=X.radius,re.shadowMapSize=X.mapSize,n.spotShadow[y]=re,n.spotShadowMap[y]=z,m++}y++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(V).multiplyScalar(ee),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=j,T++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let X=I.shadow,re=t.get(I);re.shadowIntensity=X.intensity,re.shadowBias=X.bias,re.shadowNormalBias=X.normalBias,re.shadowRadius=X.radius,re.shadowMapSize=X.mapSize,re.shadowCameraNear=X.camera.near,re.shadowCameraFar=X.camera.far,n.pointShadow[f]=re,n.pointShadowMap[f]=z,n.pointShadowMatrix[f]=I.shadow.matrix,b++}n.point[f]=j,f++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(ee),j.groundColor.copy(I.groundColor).multiplyScalar(ee),n.hemi[w]=j,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=d,n.ambient[2]=o;let R=n.hash;(R.sunLength!==v||R.directionalLength!==x||R.pointLength!==f||R.spotLength!==y||R.rectAreaLength!==T||R.hemiLength!==w||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==b||R.numSpotShadows!==m||R.numSpotMaps!==E)&&(n.sun.length=v,n.directional.length=x,n.spot.length=y,n.rectArea.length=T,n.point.length=f,n.hemi.length=w,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,R.sunLength=v,R.directionalLength=x,R.pointLength=f,R.spotLength=y,R.rectAreaLength=T,R.hemiLength=w,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=b,R.numSpotShadows=m,R.numSpotMaps=E,n.version=k0++)}function c(h,p){let d=0,o=0,v=0,_=0,M=0,x=0,f=p.matrixWorldInverse;for(let y=0,T=h.length;y<T;y++){let w=h[y];if(w.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(f),d++}else if(w.isDirectionalLight){let A=n.directional[o];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),o++}else if(w.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(f),_++}else if(w.isRectAreaLight){let A=n.rectArea[M];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(f),a.identity(),r.copy(w.matrixWorld),r.premultiply(f),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(w.isPointLight){let A=n.point[v];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(f),v++}else if(w.isHemisphereLight){let A=n.hemi[x];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(f),x++}}}return{setup:l,setupView:c,state:n}}function Qu(i){let e=new V0(i),t=[],n=[],s=[];function r(d){p.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function l(d){n.push(d)}function c(){e.setup(t),s.sort((d,o)=>d.priority-o.priority||d.id-o.id)}function h(d){e.setupView(t,d)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l}}function G0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Qu(i),e.set(s,[l])):r>=a.length?(l=new Qu(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var W0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q0=`uniform sampler2D shadow_pass;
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
}`,X0=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],Y0=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],ju=new tt,Ur=new se,rc=new se;function Z0(i,e,t){let n=new yi,s=new ht,r=new ht,a=new Lt,l=new Ua,c=new Fa,h={},p=t.maxTextureSize,d={[ri]:on,[on]:ri,[Wt]:Wt},o=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:W0,fragmentShader:q0}),v=o.clone();v.defines.HORIZONTAL_PASS=1;let _=new kt;_.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new dt(_,o),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let f=this.type;this.render=function(b,m,E){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===$c&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(as),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let I=f!==this.type;I&&m.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(ee=>ee.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,ee=b.length;V<ee;V++){let ie=b[V],z=ie.shadow;if(z===void 0){je("WebGLShadowMap:",ie,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let j=z.getFrameExtents();s.multiply(j),r.copy(z.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/j.x),s.x=r.x*j.x,z.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/j.y),s.y=r.y*j.y,z.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||I===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Vs){if(ie.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new dn(s.x,s.y,{format:Hi,type:Ln,minFilter:un,magFilter:un,generateMipmaps:!1}),z.map.texture.name=ie.name+".shadowMap",z.map.depthTexture=new Jn(s.x,s.y,Bn),z.map.depthTexture.name=ie.name+".shadowMapDepth",z.map.depthTexture.format=ii,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Gt,z.map.depthTexture.magFilter=Gt}else ie.isPointLight?(z.map=new hs(s.x),z.map.depthTexture=new mr(s.x,In)):(z.map=new dn(s.x,s.y),z.map.depthTexture=new Jn(s.x,s.y,In)),z.map.depthTexture.name=ie.name+".shadowMap",z.map.depthTexture.format=ii,this.type===Sr?(z.map.depthTexture.compareFunction=X?Jl:Dr,z.map.depthTexture.minFilter=un,z.map.depthTexture.magFilter=un):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Gt,z.map.depthTexture.magFilter=Gt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let re=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();ie.isPointLight!==!0&&z.updateMatrices(ie,E);let _e=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:E.layers;for(let ye=0;ye<re;ye++){let ae=z.getCamera(ye);if(ie.isPointLight){let W=z.camera,q=z.matrix,J=ie.distance||W.far;J!==W.far&&(W.far=J,W.updateProjectionMatrix()),Ur.setFromMatrixPosition(ie.matrixWorld),W.position.copy(Ur),rc.copy(W.position),rc.add(X0[ye]),W.up.copy(Y0[ye]),W.lookAt(rc),W.updateMatrixWorld(),q.makeTranslation(-Ur.x,-Ur.y,-Ur.z),ju.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ju,W.coordinateSystem,W.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(z.map),i.clear());let W=z.getViewport(ye);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),O.viewport(a)}n=z.getFrustum(ye),w(m,E,ae,ie,_e,this.type)}z.isPointLightShadow!==!0&&this.type===Vs&&y(z,E),z.needsUpdate=!1}f=this.type,x.needsUpdate=!1,i.setRenderTarget(L,R,N)};function y(b,m){let E=e.update(M);o.defines.VSM_SAMPLES!==b.blurSamples&&(o.defines.VSM_SAMPLES=b.blurSamples,v.defines.VSM_SAMPLES=b.blurSamples,o.needsUpdate=!0,v.needsUpdate=!0),b.mapPass===null?b.mapPass=new dn(s.x,s.y,{format:Hi,type:Ln}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),o.uniforms.shadow_pass.value=b.map.depthTexture,o.uniforms.resolution.value.set(b.map.width,b.map.height),o.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(m,null,E,o,M,null),v.uniforms.shadow_pass.value=b.mapPass.texture,v.uniforms.resolution.value.set(b.map.width,b.map.height),v.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(m,null,E,v,M,null)}function T(b,m,E,L){let R=null,N=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)R=N;else if(R=E.isPointLight===!0?c:l,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let O=R.uuid,I=m.uuid,V=h[O];V===void 0&&(V={},h[O]=V);let ee=V[I];ee===void 0&&(ee=R.clone(),V[I]=ee,m.addEventListener("dispose",A)),R=ee}if(R.visible=m.visible,R.wireframe=m.wireframe,L===Vs?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:d[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=E}return R}function w(b,m,E,L,R,N){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===Vs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let V=e.update(b),ee=b.material;if(Array.isArray(ee)){let ie=V.groups;for(let z=0,j=ie.length;z<j;z++){let X=ie[z],re=ee[X.materialIndex];if(re&&re.visible){let _e=T(b,re,L,N);b.onBeforeShadow(i,b,m,E,V,_e,X),i.renderBufferDirect(E,null,V,_e,b,X),b.onAfterShadow(i,b,m,E,V,_e,X)}}}else if(ee.visible){let ie=T(b,ee,L,N);b.onBeforeShadow(i,b,m,E,V,ie,null),i.renderBufferDirect(E,null,V,ie,b,null),b.onAfterShadow(i,b,m,E,V,ie,null)}}let I=b.children;for(let V=0,ee=I.length;V<ee;V++)w(I[V],m,E,L,R,N)}function A(b){b.target.removeEventListener("dispose",A);for(let E in h){let L=h[E],R=b.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function J0(i,e){function t(){let C=!1,ne=new Lt,ue=null,ge=new Lt(0,0,0,0);return{setMask:function(we){ue!==we&&!C&&(i.colorMask(we,we,we,we),ue=we)},setLocked:function(we){C=we},setClear:function(we,Me,Ve,fe,ot){ot===!0&&(we*=fe,Me*=fe,Ve*=fe),ne.set(we,Me,Ve,fe),ge.equals(ne)===!1&&(i.clearColor(we,Me,Ve,fe),ge.copy(ne))},reset:function(){C=!1,ue=null,ge.set(-1,0,0,0)}}}function n(){let C=!1,ne=!1,ue=null,ge=null,we=null;return{setReversed:function(Me){if(ne!==Me){let Ve=e.get("EXT_clip_control");Me?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),ne=Me;let fe=we;we=null,this.setClear(fe)}},getReversed:function(){return ne},setTest:function(Me){Me?D(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(Me){ue!==Me&&!C&&(i.depthMask(Me),ue=Me)},setFunc:function(Me){if(ne&&(Me=Ru[Me]),ge!==Me){switch(Me){case _a:i.depthFunc(i.NEVER);break;case ya:i.depthFunc(i.ALWAYS);break;case Ma:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case Sa:i.depthFunc(i.EQUAL);break;case ba:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Me}},setLocked:function(Me){C=Me},setClear:function(Me){we!==Me&&(we=Me,ne&&(Me=1-Me),i.clearDepth(Me))},reset:function(){C=!1,ue=null,ge=null,we=null,ne=!1}}}function s(){let C=!1,ne=null,ue=null,ge=null,we=null,Me=null,Ve=null,fe=null,ot=null;return{setTest:function(Ge){C||(Ge?D(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(Ge){ne!==Ge&&!C&&(i.stencilMask(Ge),ne=Ge)},setFunc:function(Ge,Pe,rt){(ue!==Ge||ge!==Pe||we!==rt)&&(i.stencilFunc(Ge,Pe,rt),ue=Ge,ge=Pe,we=rt)},setOp:function(Ge,Pe,rt){(Me!==Ge||Ve!==Pe||fe!==rt)&&(i.stencilOp(Ge,Pe,rt),Me=Ge,Ve=Pe,fe=rt)},setLocked:function(Ge){C=Ge},setClear:function(Ge){ot!==Ge&&(i.clearStencil(Ge),ot=Ge)},reset:function(){C=!1,ne=null,ue=null,ge=null,we=null,Me=null,Ve=null,fe=null,ot=null}}}let r=new t,a=new n,l=new s,c={},h=new WeakMap,p={},d={},o={},v=new WeakMap,_=[],M=null,x=!1,f=null,y=null,T=null,w=null,A=null,b=null,m=null,E=new lt(0,0,0),L=0,R=!1,N=null,O=null,I=null,V=null,ee=null,ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,j=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=j>=2);let re=null,_e={},ye=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),W=new Lt().fromArray(ye),q=new Lt().fromArray(ae);function J(C,ne,ue,ge){let we=new Uint8Array(4),Me=i.createTexture();i.bindTexture(C,Me),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<ue;Ve++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(ne+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Me}let he={};he[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),D(i.DEPTH_TEST),a.setFunc(Us),Fe(!1),Be(Al),D(i.CULL_FACE),Xe(as);function D(C){p[C]!==!0&&(i.enable(C),p[C]=!0)}function $(C){p[C]!==!1&&(i.disable(C),p[C]=!1)}function xe(C,ne){return C===i.FRAMEBUFFER?o[i.DRAW_FRAMEBUFFER]===ne&&o[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),o[i.DRAW_FRAMEBUFFER]=ne,o[i.READ_FRAMEBUFFER]=ne,!0):o[C]===ne?!1:(i.bindFramebuffer(C,ne),o[C]=ne,!0)}function le(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),o[C]||null}function ve(C,ne){let ue=_,ge=!1;if(C){ue=v.get(ne),ue===void 0&&(ue=[],v.set(ne,ue));let we=C.textures;if(ue.length!==we.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,Ve=we.length;Me<Ve;Me++)ue[Me]=i.COLOR_ATTACHMENT0+Me;ue.length=we.length,ge=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,ge=!0);ge&&i.drawBuffers(ue)}function Se(C){return M!==C?(i.useProgram(C),M=C,!0):!1}let De={[os]:i.FUNC_ADD,[Kc]:i.FUNC_SUBTRACT,[Qc]:i.FUNC_REVERSE_SUBTRACT};De[jc]=i.MIN,De[eu]=i.MAX;let ut={[tu]:i.ZERO,[br]:i.ONE,[nu]:i.SRC_COLOR,[Il]:i.SRC_ALPHA,[lu]:i.SRC_ALPHA_SATURATE,[au]:i.DST_COLOR,[su]:i.DST_ALPHA,[iu]:i.ONE_MINUS_SRC_COLOR,[Gs]:i.ONE_MINUS_SRC_ALPHA,[ou]:i.ONE_MINUS_DST_COLOR,[ru]:i.ONE_MINUS_DST_ALPHA,[cu]:i.CONSTANT_COLOR,[uu]:i.ONE_MINUS_CONSTANT_COLOR,[hu]:i.CONSTANT_ALPHA,[du]:i.ONE_MINUS_CONSTANT_ALPHA};function Xe(C,ne,ue,ge,we,Me,Ve,fe,ot,Ge){if(C===as){x===!0&&($(i.BLEND),x=!1);return}if(x===!1&&(D(i.BLEND),x=!0),C!==Pn){if(C!==f||Ge!==R){if((y!==os||A!==os)&&(i.blendEquation(i.FUNC_ADD),y=os,A=os),Ge)switch(C){case En:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rl:i.blendFunc(i.ONE,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",C);break}else switch(C){case En:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cl:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",C);break}T=null,w=null,b=null,m=null,E.set(0,0,0),L=0,f=C,R=Ge}return}we=we||ne,Me=Me||ue,Ve=Ve||ge,(ne!==y||we!==A)&&(i.blendEquationSeparate(De[ne],De[we]),y=ne,A=we),(ue!==T||ge!==w||Me!==b||Ve!==m)&&(i.blendFuncSeparate(ut[ue],ut[ge],ut[Me],ut[Ve]),T=ue,w=ge,b=Me,m=Ve),(fe.equals(E)===!1||ot!==L)&&(i.blendColor(fe.r,fe.g,fe.b,ot),E.copy(fe),L=ot),f=C,R=!1}function at(C,ne){C.side===Wt?$(i.CULL_FACE):D(i.CULL_FACE);let ue=C.side===on;ne&&(ue=!ue),Fe(ue),C.blending===En&&C.transparent===!1?Xe(as):Xe(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ge=C.stencilWrite;l.setTest(ge),ge&&(l.setMask(C.stencilWriteMask),l.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),l.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),it(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function Be(C){C!==Zc?(D(i.CULL_FACE),C!==O&&(C===Al?i.cullFace(i.BACK):C===Jc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),O=C}function ft(C){C!==I&&(z&&i.lineWidth(C),I=C)}function it(C,ne,ue){C?(D(i.POLYGON_OFFSET_FILL),(V!==ne||ee!==ue)&&(V=ne,ee=ue,a.getReversed()&&(ne=-ne,ue=-ue),i.polygonOffset(ne,ue))):$(i.POLYGON_OFFSET_FILL)}function pt(C){C?D(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function pn(C){C===void 0&&(C=i.TEXTURE0+ie-1),re!==C&&(i.activeTexture(C),re=C)}function H(C,ne,ue){ue===void 0&&(re===null?ue=i.TEXTURE0+ie-1:ue=re);let ge=_e[ue];ge===void 0&&(ge={type:void 0,texture:void 0},_e[ue]=ge),(ge.type!==C||ge.texture!==ne)&&(re!==ue&&(i.activeTexture(ue),re=ue),i.bindTexture(C,ne||he[C]),ge.type=C,ge.texture=ne)}function Qt(){let C=_e[re];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Ct(){try{i.compressedTexImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function wt(){try{i.compressedTexImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function Te(){try{i.texSubImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function Nt(){try{i.texSubImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function Ke(){try{i.compressedTexSubImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function u(){try{i.texStorage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function g(){try{i.texStorage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function P(){try{i.texImage2D(...arguments)}catch(C){$e("WebGLState:",C)}}function K(){try{i.texImage3D(...arguments)}catch(C){$e("WebGLState:",C)}}function Q(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function B(C,ne){d[C]!==ne&&(i.pixelStorei(C,ne),d[C]=ne)}function F(C){W.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),W.copy(C))}function G(C){q.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),q.copy(C))}function k(C,ne){let ue=h.get(ne);ue===void 0&&(ue=new WeakMap,h.set(ne,ue));let ge=ue.get(C);ge===void 0&&(ge=i.getUniformBlockIndex(ne,C.name),i.uniformBlockBinding(ne,ge,ge),ue.set(C,ge))}function ce(C,ne,ue){let we=h.get(ne).get(C);c[we]!==ue&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,ue),c[we]=ue)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},d={},re=null,_e={},o={},c={},v=new WeakMap,_=[],M=null,x=!1,f=null,y=null,T=null,w=null,A=null,b=null,m=null,E=new lt(0,0,0),L=0,R=!1,N=null,O=null,I=null,V=null,ee=null,W.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:D,disable:$,bindFramebuffer:xe,getBoundFramebuffer:le,drawBuffers:ve,useProgram:Se,setBlending:Xe,setMaterial:at,setFlipSided:Fe,setCullFace:Be,setLineWidth:ft,setPolygonOffset:it,setScissorTest:pt,activeTexture:pn,bindTexture:H,unbindTexture:Qt,compressedTexImage2D:Ct,compressedTexImage3D:wt,texImage2D:P,texImage3D:K,pixelStorei:B,getParameter:Q,updateUBOMapping:k,uniformBlockBinding:ce,texStorage2D:u,texStorage3D:g,texSubImage2D:Te,texSubImage3D:Nt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Ke,scissor:F,viewport:G,reset:me}}function $0(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ht,p=new WeakMap,d=new Set,o,v=new WeakMap,_=new Set,M=new FinalizationRegistry(u=>_.delete(u)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(u,g){return x?new OffscreenCanvas(u,g):lr("canvas")}function y(u,g,P){let K=1,Q=Ke(u);if((Q.width>P||Q.height>P)&&(K=P/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&u instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&u instanceof ImageBitmap||typeof VideoFrame<"u"&&u instanceof VideoFrame){let B=Math.floor(K*Q.width),F=Math.floor(K*Q.height);o===void 0&&(o=f(B,F));let G=g?f(B,F):o;return G.width=B,G.height=F,G.getContext("2d").drawImage(u,0,0,B,F),je("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+B+"x"+F+")."),G}else return"data"in u&&je("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),u;return u}function T(u){return u.type===Bn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:u.generateMipmaps}function w(u){i.generateMipmap(u)}function A(u){return u.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:u.isWebGL3DRenderTarget?i.TEXTURE_3D:u.isWebGLArrayRenderTarget||u.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(u,g,P,K,Q,B=!1){if(u!==null){if(i[u]!==void 0)return i[u];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+u+"'")}let F;K&&(F=e.get("EXT_texture_norm16"),F||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=g;if(g===i.RED&&(P===i.FLOAT&&(G=i.R32F),P===i.HALF_FLOAT&&(G=i.R16F),P===i.UNSIGNED_BYTE&&(G=i.R8),P===i.UNSIGNED_SHORT&&F&&(G=F.R16_EXT),P===i.SHORT&&F&&(G=F.R16_SNORM_EXT)),g===i.RED_INTEGER&&(P===i.UNSIGNED_BYTE&&(G=i.R8UI),P===i.UNSIGNED_SHORT&&(G=i.R16UI),P===i.UNSIGNED_INT&&(G=i.R32UI),P===i.BYTE&&(G=i.R8I),P===i.SHORT&&(G=i.R16I),P===i.INT&&(G=i.R32I)),g===i.RG&&(P===i.FLOAT&&(G=i.RG32F),P===i.HALF_FLOAT&&(G=i.RG16F),P===i.UNSIGNED_BYTE&&(G=i.RG8),P===i.UNSIGNED_SHORT&&F&&(G=F.RG16_EXT),P===i.SHORT&&F&&(G=F.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(P===i.UNSIGNED_BYTE&&(G=i.RG8UI),P===i.UNSIGNED_SHORT&&(G=i.RG16UI),P===i.UNSIGNED_INT&&(G=i.RG32UI),P===i.BYTE&&(G=i.RG8I),P===i.SHORT&&(G=i.RG16I),P===i.INT&&(G=i.RG32I)),g===i.RGB_INTEGER&&(P===i.UNSIGNED_BYTE&&(G=i.RGB8UI),P===i.UNSIGNED_SHORT&&(G=i.RGB16UI),P===i.UNSIGNED_INT&&(G=i.RGB32UI),P===i.BYTE&&(G=i.RGB8I),P===i.SHORT&&(G=i.RGB16I),P===i.INT&&(G=i.RGB32I)),g===i.RGBA_INTEGER&&(P===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),P===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),P===i.UNSIGNED_INT&&(G=i.RGBA32UI),P===i.BYTE&&(G=i.RGBA8I),P===i.SHORT&&(G=i.RGBA16I),P===i.INT&&(G=i.RGBA32I)),g===i.RGB&&(P===i.UNSIGNED_SHORT&&F&&(G=F.RGB16_EXT),P===i.SHORT&&F&&(G=F.RGB16_SNORM_EXT),P===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),P===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),g===i.RGBA){let k=B?ar:vt.getTransfer(Q);P===i.FLOAT&&(G=i.RGBA32F),P===i.HALF_FLOAT&&(G=i.RGBA16F),P===i.UNSIGNED_BYTE&&(G=k===At?i.SRGB8_ALPHA8:i.RGBA8),P===i.UNSIGNED_SHORT&&F&&(G=F.RGBA16_EXT),P===i.SHORT&&F&&(G=F.RGBA16_SNORM_EXT),P===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),P===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function m(u,g){let P;return u?g===null||g===In||g===cs?P=i.DEPTH24_STENCIL8:g===Bn?P=i.DEPTH32F_STENCIL8:g===Ws&&(P=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===In||g===cs?P=i.DEPTH_COMPONENT24:g===Bn?P=i.DEPTH_COMPONENT32F:g===Ws&&(P=i.DEPTH_COMPONENT16),P}function E(u,g){return T(u)===!0||u.isFramebufferTexture&&u.minFilter!==Gt&&u.minFilter!==un?Math.log2(Math.max(g.width,g.height))+1:u.mipmaps.length>0?u.mipmaps.length:u.isCompressedTexture&&Array.isArray(u.image)?g.mipmaps.length:1}function L(u){let g=new WeakRef(u);n.get(u).__ref=g,_.add(g),M.register(u,g,g)}function R(u){let g=n.get(u).__ref;g!==void 0&&(_.delete(g),M.unregister(g))}function N(u){I(u.target)}function O(u){V(u.target)}function I(u){u.removeEventListener("dispose",N),R(u),ie(u),u.isVideoTexture&&p.delete(u),u.isHTMLTexture&&d.delete(u)}function V(u){u.removeEventListener("dispose",O),R(u),j(u)}function ee(){for(let u of _){let g=u.deref();g!==void 0&&(g.isRenderTarget===!0?V(g):I(g))}_.clear(),d.clear()}function ie(u){let g=n.get(u);if(g.__webglInit===void 0)return;let P=u.source,K=v.get(P);if(K){let Q=K[g.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(u),Object.keys(K).length===0&&v.delete(P)}n.remove(u)}function z(u){let g=n.get(u);i.deleteTexture(g.__webglTexture);let P=u.source,K=v.get(P);delete K[g.__cacheKey],a.memory.textures--}function j(u){let g=n.get(u);g.__depthDisposeCallback&&g.__depthDisposeCallback();let P=u.depthTexture;if(P&&P.renderTarget===u&&I(P),u.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(g.__webglFramebuffer[Q]))for(let B=0;B<g.__webglFramebuffer[Q].length;B++)i.deleteFramebuffer(g.__webglFramebuffer[Q][B]);else i.deleteFramebuffer(g.__webglFramebuffer[Q]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[Q])}else{if(Array.isArray(g.__webglFramebuffer))for(let Q=0;Q<g.__webglFramebuffer.length;Q++)i.deleteFramebuffer(g.__webglFramebuffer[Q]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Q=0;Q<g.__webglColorRenderbuffer.length;Q++)g.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[Q]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let K=u.textures;for(let Q=0,B=K.length;Q<B;Q++){let F=n.get(K[Q]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),a.memory.textures--),n.remove(K[Q])}n.remove(u)}let X=0;function re(){X=0}function _e(){return X}function ye(u){X=u}function ae(){let u=X;return u>=s.maxTextures&&je("WebGLTextures: Trying to use "+(u+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,u}function W(u){let g=[];return g.push(u.wrapS),g.push(u.wrapT),g.push(u.wrapR||0),g.push(u.magFilter),g.push(u.minFilter),g.push(u.anisotropy),g.push(u.internalFormat),g.push(u.format),g.push(u.type),g.push(u.generateMipmaps),g.push(u.mipmapsAutoUpdate),g.push(u.premultiplyAlpha),g.push(u.flipY),g.push(u.unpackAlignment),g.push(u.colorSpace),g.join()}function q(u,g){let P=n.get(u);if(u.isVideoTexture&&Nt(u),u.isRenderTargetTexture===!1&&u.isExternalTexture!==!0&&u.version>0&&P.__version!==u.version){let K=u.image;if(K===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Xe(P,u,g);return}}else u.isExternalTexture&&(P.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,P.__webglTexture,i.TEXTURE0+g)}function J(u,g){let P=n.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&P.__version!==u.version){Xe(P,u,g);return}else u.isExternalTexture&&(P.__webglTexture=u.sourceTexture?u.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,P.__webglTexture,i.TEXTURE0+g)}function he(u,g){let P=n.get(u);if(u.isRenderTargetTexture===!1&&u.version>0&&P.__version!==u.version){Xe(P,u,g);return}t.bindTexture(i.TEXTURE_3D,P.__webglTexture,i.TEXTURE0+g)}function D(u,g){let P=n.get(u);if(u.version>0&&P.__version!==u.version){at(P,u,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+g)}let $={[Fs]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[wa]:i.MIRRORED_REPEAT},xe={[Gt]:i.NEAREST,[Za]:i.NEAREST_MIPMAP_NEAREST,[Hl]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[mu]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},le={[_u]:i.NEVER,[$l]:i.ALWAYS,[yu]:i.LESS,[Dr]:i.LEQUAL,[Mu]:i.EQUAL,[Jl]:i.GEQUAL,[Su]:i.GREATER,[bu]:i.NOTEQUAL};function ve(u,g){let P=g.magFilter,K=g.minFilter;if(g.type===Bn&&g.format!==ii&&g.format!==ai&&e.has("OES_texture_float_linear")===!1&&((P!==Gt||K!==Gt&&K!==Za)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),P=Gt,K=K!==Gt&&K!==un&&g.mipmaps.length>0?Za:Gt),i.texParameteri(u,i.TEXTURE_WRAP_S,$[g.wrapS]),i.texParameteri(u,i.TEXTURE_WRAP_T,$[g.wrapT]),(u===i.TEXTURE_3D||u===i.TEXTURE_2D_ARRAY)&&i.texParameteri(u,i.TEXTURE_WRAP_R,$[g.wrapR]),i.texParameteri(u,i.TEXTURE_MAG_FILTER,xe[P]),i.texParameteri(u,i.TEXTURE_MIN_FILTER,xe[K]),g.compareFunction&&(i.texParameteri(u,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(u,i.TEXTURE_COMPARE_FUNC,le[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Gt||g.minFilter!==Hl&&g.minFilter!==ls||g.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(u,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Se(u,g){let P=!1;u.__webglInit===void 0&&(u.__webglInit=!0,g.addEventListener("dispose",N),L(g));let K=g.source,Q=v.get(K);Q===void 0&&(Q={},v.set(K,Q));let B=W(g);if(B!==u.__cacheKey){Q[B]===void 0&&(Q[B]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,P=!0),Q[B].usedTimes++;let F=Q[u.__cacheKey];F!==void 0&&(Q[u.__cacheKey].usedTimes--,F.usedTimes===0&&z(g)),u.__cacheKey=B,u.__webglTexture=Q[B].texture}return P}function De(u,g,P){return Math.floor(Math.floor(u/P)/g)}function ut(u,g,P,K){let B=u.updateRanges;if(B.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,P,K,g.data);else{B.sort((me,C)=>me.start-C.start);let F=0;for(let me=1;me<B.length;me++){let C=B[F],ne=B[me],ue=C.start+C.count,ge=De(ne.start,g.width,4),we=De(C.start,g.width,4);ne.start<=ue+1&&ge===we&&De(ne.start+ne.count-1,g.width,4)===ge?C.count=Math.max(C.count,ne.start+ne.count-C.start):(++F,B[F]=ne)}B.length=F+1;let G=t.getParameter(i.UNPACK_ROW_LENGTH),k=t.getParameter(i.UNPACK_SKIP_PIXELS),ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let me=0,C=B.length;me<C;me++){let ne=B[me],ue=Math.floor(ne.start/4),ge=Math.ceil(ne.count/4),we=ue%g.width,Me=Math.floor(ue/g.width),Ve=ge,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,we,Me,Ve,fe,P,K,g.data)}u.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,G),t.pixelStorei(i.UNPACK_SKIP_PIXELS,k),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce)}}function Xe(u,g,P){let K=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(K=i.TEXTURE_3D);let Q=Se(u,g),B=g.source;t.bindTexture(K,u.__webglTexture,i.TEXTURE0+P);let F=n.get(B);if(B.version!==F.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+P),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let fe=vt.getPrimaries(vt.workingColorSpace),ot=g.colorSpace===Si?null:vt.getPrimaries(g.colorSpace),Ge=g.colorSpace===Si||fe===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let k=y(g.image,!1,s.maxTextureSize);k=Ye(g,k);let ce=r.convert(g.format,g.colorSpace),me=r.convert(g.type),C=b(g.internalFormat,ce,me,g.normalized,g.colorSpace,g.isVideoTexture);ve(K,g);let ne,ue=g.mipmaps,ge=g.isVideoTexture!==!0,we=F.__version===void 0||Q===!0,Me=B.dataReady,Ve=E(g,k);if(g.isDepthTexture)C=m(g.format===ai,g.type),we&&(ge?t.texStorage2D(i.TEXTURE_2D,1,C,k.width,k.height):t.texImage2D(i.TEXTURE_2D,0,C,k.width,k.height,0,ce,me,null));else if(g.isDataTexture)if(ue.length>0){ge&&we&&t.texStorage2D(i.TEXTURE_2D,Ve,C,ue[0].width,ue[0].height);for(let fe=0,ot=ue.length;fe<ot;fe++)ne=ue[fe],ge?Me&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ne.width,ne.height,ce,me,ne.data):t.texImage2D(i.TEXTURE_2D,fe,C,ne.width,ne.height,0,ce,me,ne.data);g.generateMipmaps=!1}else ge?(we&&t.texStorage2D(i.TEXTURE_2D,Ve,C,k.width,k.height),Me&&ut(g,k,ce,me)):t.texImage2D(i.TEXTURE_2D,0,C,k.width,k.height,0,ce,me,k.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){ge&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,C,ue[0].width,ue[0].height,k.depth);for(let fe=0,ot=ue.length;fe<ot;fe++)if(ne=ue[fe],g.format!==$n)if(ce!==null)if(ge){if(Me)if(g.layerUpdates.size>0){let Ge=ic(ne.width,ne.height,g.format,g.type);for(let Pe of g.layerUpdates){let rt=ne.data.subarray(Pe*Ge/ne.data.BYTES_PER_ELEMENT,(Pe+1)*Ge/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Pe,ne.width,ne.height,1,ce,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,k.depth,ce,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,C,ne.width,ne.height,k.depth,0,ne.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,k.depth,ce,me,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,C,ne.width,ne.height,k.depth,0,ce,me,ne.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{ge&&we&&t.texStorage2D(i.TEXTURE_2D,Ve,C,ue[0].width,ue[0].height);for(let fe=0,ot=ue.length;fe<ot;fe++)ne=ue[fe],g.format!==$n?ce!==null?ge?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,ne.width,ne.height,ce,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,C,ne.width,ne.height,0,ne.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Me&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ne.width,ne.height,ce,me,ne.data):t.texImage2D(i.TEXTURE_2D,fe,C,ne.width,ne.height,0,ce,me,ne.data)}else if(g.isDataArrayTexture)if(ge){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,C,k.width,k.height,k.depth),Me)if(g.layerUpdates.size>0){let fe=ic(k.width,k.height,g.format,g.type);for(let ot of g.layerUpdates){let Ge=k.data.subarray(ot*fe/k.data.BYTES_PER_ELEMENT,(ot+1)*fe/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,k.width,k.height,1,ce,me,Ge)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,ce,me,k.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,k.width,k.height,k.depth,0,ce,me,k.data);else if(g.isData3DTexture)ge?(we&&t.texStorage3D(i.TEXTURE_3D,Ve,C,k.width,k.height,k.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,ce,me,k.data)):t.texImage3D(i.TEXTURE_3D,0,C,k.width,k.height,k.depth,0,ce,me,k.data);else if(g.isFramebufferTexture){if(we)if(ge)t.texStorage2D(i.TEXTURE_2D,Ve,C,k.width,k.height);else{let fe=k.width,ot=k.height;for(let Ge=0;Ge<Ve;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,C,fe,ot,0,ce,me,null),fe>>=1,ot>>=1}}else if(g.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let fe=i.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),k.hasAttribute("drawable")||k.setAttribute("drawable",""),k.parentNode!==fe){fe.appendChild(k),d.add(g),fe.onpaint=rt=>{let Ht=rt.changedElements;for(let jt of d)Ht.includes(jt.image)&&(jt.needsUpdate=!0)},fe.requestPaint();return}let ot;try{ot=fe.getElementImageDefaultSize(k)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;fe.requestPaint();return}let Ge=Math.ceil(ot.width),Pe=Math.ceil(ot.height);if(Ge===0||Pe===0)return;(we||u.__width!==Ge||u.__height!==Pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ge,Pe,0,i.RGBA,i.UNSIGNED_BYTE,null),u.__width=Ge,u.__height=Pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,k,{width:Ge,height:Pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ge&&we){let fe=Ke(ue[0]);t.texStorage2D(i.TEXTURE_2D,Ve,C,fe.width,fe.height)}for(let fe=0,ot=ue.length;fe<ot;fe++)ne=ue[fe],ge?Me&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ce,me,ne):t.texImage2D(i.TEXTURE_2D,fe,C,ce,me,ne);g.generateMipmaps=!1}else if(ge){if(we){let fe=Ke(k);t.texStorage2D(i.TEXTURE_2D,Ve,C,fe.width,fe.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,me,k)}else t.texImage2D(i.TEXTURE_2D,0,C,ce,me,k);T(g)&&g.mipmapsAutoUpdate===!0&&w(K),F.__version=B.version,g.onUpdate&&g.onUpdate(g)}u.__version=g.version}function at(u,g,P){if(g.image.length!==6)return;let K=Se(u,g),Q=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,u.__webglTexture,i.TEXTURE0+P);let B=n.get(Q);if(Q.version!==B.__version||K===!0){t.activeTexture(i.TEXTURE0+P);let F=vt.getPrimaries(vt.workingColorSpace),G=g.colorSpace===Si?null:vt.getPrimaries(g.colorSpace),k=g.colorSpace===Si||F===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let ce=g.isCompressedTexture||g.image[0].isCompressedTexture,me=g.image[0]&&g.image[0].isDataTexture,C=[];for(let Pe=0;Pe<6;Pe++)!ce&&!me?C[Pe]=y(g.image[Pe],!0,s.maxCubemapSize):C[Pe]=me?g.image[Pe].image:g.image[Pe],C[Pe]=Ye(g,C[Pe]);let ne=C[0],ue=r.convert(g.format,g.colorSpace),ge=r.convert(g.type),we=b(g.internalFormat,ue,ge,g.normalized,g.colorSpace),Me=g.isVideoTexture!==!0,Ve=B.__version===void 0||K===!0,fe=Q.dataReady,ot=E(g,ne);ve(i.TEXTURE_CUBE_MAP,g);let Ge;if(g.isDepthTexture){if(we=m(g.format===ai,g.type),Ve)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,ne.width,ne.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,we,ne.width,ne.height,0,ue,ge,null)}else if(ce){Me&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,we,ne.width,ne.height);for(let Pe=0;Pe<6;Pe++){Ge=C[Pe].mipmaps;for(let rt=0;rt<Ge.length;rt++){let Ht=Ge[rt];g.format!==$n?ue!==null?Me?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,rt,0,0,Ht.width,Ht.height,ue,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,rt,we,Ht.width,Ht.height,0,Ht.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,rt,0,0,Ht.width,Ht.height,ue,ge,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,rt,we,Ht.width,Ht.height,0,ue,ge,Ht.data)}}}else{if(Ge=g.mipmaps,Me&&Ve){Ge.length>0&&ot++;let Pe=Ke(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,we,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(me){Me?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,C[Pe].width,C[Pe].height,ue,ge,C[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,we,C[Pe].width,C[Pe].height,0,ue,ge,C[Pe].data);for(let rt=0;rt<Ge.length;rt++){let jt=Ge[rt].image[Pe].image;Me?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,rt+1,0,0,jt.width,jt.height,ue,ge,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,rt+1,we,jt.width,jt.height,0,ue,ge,jt.data)}}else{Me?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ue,ge,C[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,we,ue,ge,C[Pe]);for(let rt=0;rt<Ge.length;rt++){let Ht=Ge[rt];Me?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,rt+1,0,0,ue,ge,Ht.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,rt+1,we,ue,ge,Ht.image[Pe])}}}T(g)&&g.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),B.__version=Q.version,g.onUpdate&&g.onUpdate(g)}u.__version=g.version}function Fe(u,g,P,K,Q,B){let F=r.convert(P.format,P.colorSpace),G=r.convert(P.type),k=b(P.internalFormat,F,G,P.normalized,P.colorSpace),ce=n.get(g),me=n.get(P);if(me.__renderTarget=g,!ce.__hasExternalTextures){let C=Math.max(1,g.width>>B),ne=Math.max(1,g.height>>B);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,B,k,C,ne,g.depth,0,F,G,null):t.texImage2D(Q,B,k,C,ne,0,F,G,null)}t.bindFramebuffer(i.FRAMEBUFFER,u),Te(g)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,Q,me.__webglTexture,0,wt(g)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,Q,me.__webglTexture,B),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(u,g,P){if(i.bindRenderbuffer(i.RENDERBUFFER,u),g.depthBuffer){let K=g.depthTexture,Q=K&&K.isDepthTexture?K.type:null,B=m(g.stencilBuffer,Q),F=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(g)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(g),B,g.width,g.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(g),B,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,B,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,u)}else{let K=g.textures;for(let Q=0;Q<K.length;Q++){let B=K[Q],F=r.convert(B.format,B.colorSpace),G=r.convert(B.type),k=b(B.internalFormat,F,G,B.normalized,B.colorSpace);Te(g)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(g),k,g.width,g.height):P?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(g),k,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,k,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(u,g,P){let K=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,u),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(g.depthTexture);Q.__renderTarget=g;let B=K?g.depthTexture.image[0]:g.depthTexture.image;(!Q.__webglTexture||B.width!==g.width||B.height!==g.height)&&(B.width=g.width,B.height=g.height,g.depthTexture.needsUpdate=!0),K?D(g.depthTexture,0):q(g.depthTexture,0);let F=Q.__webglTexture,G=wt(g),k=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+P:i.TEXTURE_2D,ce=g.depthTexture.format===ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===ii)Te(g)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,k,F,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,ce,k,F,0);else if(g.depthTexture.format===ai)Te(g)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,k,F,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,ce,k,F,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(u){let g=n.get(u),P=u.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==u.depthTexture){let K=u.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),K){let Q=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),g.__depthDisposeCallback=Q}g.__boundDepthTexture=K}if(u.depthTexture&&!g.__autoAllocateDepthBuffer)if(P)for(let K=0;K<6;K++)ft(g.__webglFramebuffer[K],u,K);else u.texture.mipmaps.length>0?ft(g.__webglFramebuffer[0],u,0):ft(g.__webglFramebuffer,u,0);else if(P){g.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[K]),g.__webglDepthbuffer[K]===void 0)g.__webglDepthbuffer[K]=i.createRenderbuffer(),Be(g.__webglDepthbuffer[K],u,!1);else{let Q=u.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=g.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,B)}}else if(u.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Be(g.__webglDepthbuffer,u,!1);else{let Q=u.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,B)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(u,g,P){let K=n.get(u);g!==void 0&&Fe(K.__webglFramebuffer,u,u.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),P!==void 0&&it(u)}function pn(u){let g=u.texture,P=n.get(u),K=n.get(g);u.addEventListener("dispose",O),L(u);let Q=u.textures,B=u.isWebGLCubeRenderTarget===!0,F=Q.length>1;if(F||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=g.version,a.memory.textures++),B){P.__webglFramebuffer=[];for(let G=0;G<6;G++)if(g.mipmaps.length>0){P.__webglFramebuffer[G]=[];for(let k=0;k<g.mipmaps.length;k++)P.__webglFramebuffer[G][k]=i.createFramebuffer()}else P.__webglFramebuffer[G]=i.createFramebuffer()}else{if(g.mipmaps.length>0){P.__webglFramebuffer=[];for(let G=0;G<g.mipmaps.length;G++)P.__webglFramebuffer[G]=i.createFramebuffer()}else P.__webglFramebuffer=i.createFramebuffer();if(F)for(let G=0,k=Q.length;G<k;G++){let ce=n.get(Q[G]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(u.samples>0&&Te(u)===!1){P.__webglMultisampledFramebuffer=i.createFramebuffer(),P.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let G=0;G<Q.length;G++){let k=Q[G];P.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,P.__webglColorRenderbuffer[G]);let ce=r.convert(k.format,k.colorSpace),me=r.convert(k.type),C=b(k.internalFormat,ce,me,k.normalized,k.colorSpace,u.isXRRenderTarget===!0),ne=wt(u);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,C,u.width,u.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,P.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),u.depthBuffer&&(P.__webglDepthRenderbuffer=i.createRenderbuffer(),Be(P.__webglDepthRenderbuffer,u,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ve(i.TEXTURE_CUBE_MAP,g);for(let G=0;G<6;G++)if(g.mipmaps.length>0)for(let k=0;k<g.mipmaps.length;k++)Fe(P.__webglFramebuffer[G][k],u,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,k);else Fe(P.__webglFramebuffer[G],u,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);T(g)?w(i.TEXTURE_CUBE_MAP):g.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}else if(F){for(let G=0,k=Q.length;G<k;G++){let ce=Q[G],me=n.get(ce),C=i.TEXTURE_2D;(u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(C=u.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,me.__webglTexture),ve(C,ce),Fe(P.__webglFramebuffer,u,ce,i.COLOR_ATTACHMENT0+G,C,0),T(ce)&&w(C)}t.unbindTexture()}else{let G=i.TEXTURE_2D;if((u.isWebGL3DRenderTarget||u.isWebGLArrayRenderTarget)&&(G=u.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,K.__webglTexture),ve(G,g),g.mipmaps.length>0)for(let k=0;k<g.mipmaps.length;k++)Fe(P.__webglFramebuffer[k],u,g,i.COLOR_ATTACHMENT0,G,k);else Fe(P.__webglFramebuffer,u,g,i.COLOR_ATTACHMENT0,G,0);T(g)?w(G):g.mipmaps.length>0&&i.texParameteri(G,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}u.depthBuffer&&it(u)}function H(u){let g=u.textures;for(let P=0,K=g.length;P<K;P++){let Q=g[P];if(T(Q)&&Q.mipmapsAutoUpdate===!0){let B=A(u),F=n.get(Q).__webglTexture;t.bindTexture(B,F),w(B),t.unbindTexture()}}}let Qt=[];function Ct(u){if(u.samples>0){if(Te(u)===!1){let g=u.textures,P=u.width,K=u.height,Q=i.COLOR_BUFFER_BIT,B=u.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=n.get(u),G=g.length>1;if(G)for(let ce=0;ce<g.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer),u.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let ce=0;ce<g.length;ce++){if(u.resolveDepthBuffer&&(u.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),u.stencilBuffer&&u.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,F.__webglColorRenderbuffer[ce]);let me=n.get(g[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,P,K,0,0,P,K,Q,i.NEAREST),c===!0&&(Qt.length=0,Qt.push(i.COLOR_ATTACHMENT0+ce),u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&Qt.push(B),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let ce=0;ce<g.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,F.__webglColorRenderbuffer[ce]);let me=n.get(g[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}else if(u.depthBuffer&&u.storeMultisampledDepthBuffer===!1&&c){let g=u.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function wt(u){return Math.min(s.maxSamples,u.samples)}function Te(u){let g=n.get(u);return u.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Nt(u){let g=a.render.frame;p.get(u)!==g&&(p.set(u,g),u.update())}function Ye(u,g){let P=u.colorSpace,K=u.format,Q=u.type;return u.isCompressedTexture===!0||u.isVideoTexture===!0||P!==rr&&P!==Si&&(vt.getTransfer(P)===At?(K!==$n||Q!==Sn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",P)),g}function Ke(u){return typeof HTMLImageElement<"u"&&u instanceof HTMLImageElement?(h.width=u.naturalWidth||u.width,h.height=u.naturalHeight||u.height):typeof VideoFrame<"u"&&u instanceof VideoFrame?(h.width=u.displayWidth,h.height=u.displayHeight):(h.width=u.width,h.height=u.height),h}this.allocateTextureUnit=ae,this.resetTextureUnits=re,this.getTextureUnits=_e,this.setTextureUnits=ye,this.setTexture2D=q,this.setTexture2DArray=J,this.setTexture3D=he,this.setTextureCube=D,this.rebindTextures=pt,this.setupRenderTarget=pn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=Te,this.dispose=ee}function K0(i,e){function t(n,s=Si){let r,a=vt.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vl)return i.BYTE;if(n===Gl)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===Bn)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===Xl)return i.ALPHA;if(n===Yl)return i.RGB;if(n===$n)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===ai)return i.DEPTH_STENCIL;if(n===wr)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===eo)return i.RGBA_INTEGER;if(n===Ar||n===Rr||n===Cr||n===Pr)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===to||n===no||n===io||n===so)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===ao||n===oo||n===lo||n===co||n===Ir||n===uo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ro||n===ao)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lo)return r.COMPRESSED_R11_EAC;if(n===co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ir)return r.COMPRESSED_RG11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ho||n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===_o||n===yo||n===Mo||n===So||n===bo||n===To||n===Eo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ho)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===po)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_o)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===To)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eo)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===Ao||n===Ro)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Co||n===Po||n===Lr||n===Io)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j0=`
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

}`,fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new gr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new tn({vertexShader:Q0,fragmentShader:j0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pc=class extends si{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,h=null,p=null,d=null,o=null,v=null,_=null,M=typeof XRWebGLBinding<"u",x=new fc,f={},y=t.getContextAttributes(),T=null,w=null,A=[],b=[],m=new ht,E=null,L=null,R=new cn;R.viewport=new Lt;let N=new cn;N.viewport=new Lt;let O=[R,N],I=new Ya,V=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let q=A[W];return q===void 0&&(q=new ks,A[W]=q),q.getTargetRaySpace()},this.getControllerGrip=function(W){let q=A[W];return q===void 0&&(q=new ks,A[W]=q),q.getGripSpace()},this.getHand=function(W){let q=A[W];return q===void 0&&(q=new ks,A[W]=q),q.getHandSpace()};function ie(W){let q=b.indexOf(W.inputSource);if(q===-1)return;let J=A[q];J!==void 0&&(J.update(W.inputSource,W.frame,h||a),J.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){s.removeEventListener("select",ie),s.removeEventListener("selectstart",ie),s.removeEventListener("selectend",ie),s.removeEventListener("squeeze",ie),s.removeEventListener("squeezestart",ie),s.removeEventListener("squeezeend",ie),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",j);for(let W=0;W<A.length;W++){let q=b[W];q!==null&&(b[W]=null,A[W].disconnect(q))}V=null,ee=null,x.reset();for(let W in f)delete f[W];if(e.setRenderTarget(T),v=null,o=null,d=null,s=null,w=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(m.width,m.height,!1),L!==null){let W=L.camera;W.fov=L.fov,W.zoom=L.zoom,W.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(W){h=W},this.getBaseLayer=function(){return o!==null?o:v},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",ie),s.addEventListener("selectstart",ie),s.addEventListener("selectend",ie),s.addEventListener("squeeze",ie),s.addEventListener("squeezestart",ie),s.addEventListener("squeezeend",ie),s.addEventListener("end",z),s.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(m),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,he=null,D=null;y.depth&&(D=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=y.stencil?ai:ii,he=y.stencil?cs:In);let $={colorFormat:t.RGBA8,depthFormat:D,scaleFactor:r};d=this.getBinding(),o=d.createProjectionLayer($),s.updateRenderState({layers:[o]}),e.setPixelRatio(1),e.setSize(o.textureWidth,o.textureHeight,!1),w=new dn(o.textureWidth,o.textureHeight,{format:$n,type:Sn,depthTexture:new Jn(o.textureWidth,o.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:o.ignoreDepthValues===!1,resolveStencilBuffer:o.ignoreDepthValues===!1,storeMultisampledDepthBuffer:o.ignoreDepthValues===!1,storeMultisampledStencilBuffer:o.ignoreDepthValues===!1})}else{let J={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),w=new dn(v.framebufferWidth,v.framebufferHeight,{format:$n,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(l),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(W){for(let q=0;q<W.removed.length;q++){let J=W.removed[q],he=b.indexOf(J);he>=0&&(b[he]=null,A[he].disconnect(J))}for(let q=0;q<W.added.length;q++){let J=W.added[q],he=b.indexOf(J);if(he===-1){for(let $=0;$<A.length;$++)if($>=b.length){b.push(J),he=$;break}else if(b[$]===null){b[$]=J,he=$;break}if(he===-1)break}let D=A[he];D&&D.connect(J)}}function X(W,q){q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let q=W.near,J=W.far;x.texture!==null&&(x.depthNear>0&&(q=x.depthNear),x.depthFar>0&&(J=x.depthFar)),I.near=N.near=R.near=q,I.far=N.far=R.far=J,(V!==I.near||ee!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),V=I.near,ee=I.far),I.layers.mask=W.layers.mask|6,R.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let he=W.parent,D=I.cameras;X(I,he);for(let $=0;$<D.length;$++)X(D[$],he);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&W.isPerspectiveCamera&&(L={camera:W,fov:W.fov,zoom:W.zoom}),re(W,I,he)};function re(W,q,J){J===null?W.matrix.copy(q.matrixWorld):(W.matrix.copy(J.matrixWorld),W.matrix.invert(),W.matrix.multiply(q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(q.projectionMatrix),W.projectionMatrixInverse.copy(q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ra*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(o===null&&v===null))return c},this.setFoveation=function(W){c=W,o!==null&&(o.fixedFoveation=W),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(W){return f[W]};let _e=null;function ye(W,q){if(p=q.getViewerPose(h||a),_=q,p!==null){let J=p.views;v!==null&&(e.setRenderTargetFramebuffer(w,v.framebuffer),e.setRenderTarget(w));let he=!1;J.length!==I.cameras.length&&(I.cameras.length=0,he=!0);for(let le=0;le<J.length;le++){let ve=J[le],Se=null;if(v!==null)Se=v.getViewport(ve);else{let ut=d.getViewSubImage(o,ve);Se=ut.viewport,le===0&&(e.setRenderTargetTextures(w,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(w))}let De=O[le];De===void 0&&(De=new cn,De.layers.enable(le),De.viewport=new Lt,O[le]=De),De.matrix.fromArray(ve.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(ve.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Se.x,Se.y,Se.width,Se.height),le===0&&(I.matrix.copy(De.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),he===!0&&I.cameras.push(De)}let D=s.enabledFeatures;if(D&&D.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){d=n.getBinding();let le=d.getDepthInformation(J[0]);le&&le.isValid&&le.texture&&x.init(le,s.renderState)}if(D&&D.includes("camera-access")&&M){e.state.unbindTexture(),d=n.getBinding();for(let le=0;le<J.length;le++){let ve=J[le].camera;if(ve){let Se=f[ve];Se||(Se=new gr,f[ve]=Se);let De=d.getCameraImage(ve);Se.sourceTexture=De}}}}for(let J=0;J<A.length;J++){let he=b[J],D=A[J];he!==null&&D!==void 0&&D.update(he,q,h||a)}_e&&_e(W,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),_=null}let ae=new eh;ae.setAnimationLoop(ye),this.setAnimationLoop=function(W){_e=W},this.dispose=function(){}}},eg=new tt,uh=new nt;uh.set(-1,0,0,0,1,0,0,0,1);function tg(i,e){function t(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function n(x,f){f.color.getRGB(x.fogColor.value,ec(i)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function s(x,f,y,T,w){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(x,f):f.isMeshLambertMaterial?(r(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(x,f),d(x,f)):f.isMeshPhongMaterial?(r(x,f),p(x,f),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(x,f),o(x,f),f.isMeshPhysicalMaterial&&v(x,f,w)):f.isMeshMatcapMaterial?(r(x,f),_(x,f)):f.isMeshDepthMaterial?r(x,f):f.isMeshDistanceMaterial?(r(x,f),M(x,f)):f.isMeshNormalMaterial?r(x,f):f.isLineBasicMaterial?(a(x,f),f.isLineDashedMaterial&&l(x,f)):f.isPointsMaterial?c(x,f,y,T):f.isSpriteMaterial?h(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,t(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===on&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,t(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===on&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,t(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,t(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);let y=e.get(f),T=y.envMap,w=y.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(eg.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(uh),x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,x.aoMapTransform))}function a(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform))}function l(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function c(x,f,y,T){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*y,x.scale.value=T*.5,f.map&&(x.map.value=f.map,t(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function h(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function p(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function d(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function o(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function v(x,f,y){x.ior.value=f.ior,f.diffuseRoughness>0&&(x.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===on&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.retroreflectivity>0&&(x.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,x.specularIntensityMapTransform))}function _(x,f){f.matcap&&(x.matcap.value=f.matcap)}function M(x,f){let y=e.get(f).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ng(i,e,t,n){let s={},r={};function a(y,T){let w=T.program;n.uniformBlockBinding(y,w,s[y.id])}function l(y,T){let w=s[y.id];w===void 0&&(_(y),w=c(y),s[y.id]=w,y.addEventListener("dispose",x));let A=T.program;n.updateUBOMapping(y,A);let b=e.render.frame;r[y.id]!==b&&(h(y),r[y.id]=b)}function c(y){let T=i.createBuffer(),w=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function h(y){let T=s[y.id],w=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,m=w.length;b<m;b++){let E=w[b];if(Array.isArray(E))for(let L=0,R=E.length;L<R;L++)p(E[L],b,L,A);else p(E,b,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,T,w,A){if(o(y,T,w,A)===!0){let b=y.__offset,m=y.value;if(Array.isArray(m)){let E=0;for(let L=0;L<m.length;L++){let R=m[L],N=M(R,!0);d(R,y.__data,E),E+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function d(y,T,w){typeof y=="number"||typeof y=="boolean"?T[w]=y:y.isMatrix3?(T[w]=y.elements[0],T[w+1]=y.elements[1],T[w+2]=y.elements[2],T[w+3]=0,T[w+4]=y.elements[3],T[w+5]=y.elements[4],T[w+6]=y.elements[5],T[w+7]=0,T[w+8]=y.elements[6],T[w+9]=y.elements[7],T[w+10]=y.elements[8],T[w+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-w),w):y.toArray(T,w)}function o(y,T,w,A){let b=y.value,m=T+"_"+w;if(Array.isArray(b)){A[m]===void 0&&(A[m]=[]);let E=A[m],L=!1;for(let R=0;R<b.length;R++)v(b[R],E,R)===!0&&(L=!0);return L}return v(b,A,m)}function v(y,T,w){if(T[w]===void 0)return typeof y=="number"||typeof y=="boolean"?T[w]=y:ArrayBuffer.isView(y)?T[w]=y.slice():T[w]=y.clone(),!0;{let A=T[w];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return T[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function _(y){let T=y.uniforms,w=0,A=16;for(let m=0,E=T.length;m<E;m++){let L=Array.isArray(T[m])?T[m]:[T[m]];for(let R=0,N=L.length;R<N;R++){let O=L[R],I=Array.isArray(O.value)?O.value:[O.value],V=Array.isArray(T[m])||Array.isArray(O.value),ee=w;for(let z=0,j=I.length;z<j;z++){let X=I[z],re=M(X,V),_e=w%A,ye=_e%re.boundary,ae=_e+ye;w+=ye,ae!==0&&A-ae<re.storage&&(w+=A-ae),z===0&&(ee=w),w+=re.storage}let ie=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new ie((w-ee)/Float32Array.BYTES_PER_ELEMENT),O.__offset=ee}}let b=w%A;return b>0&&(w+=A-b),y.__size=w,y.__cache={},this}function M(y,T){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):je("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function x(y){let T=y.target;T.removeEventListener("dispose",x),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:f}}var ig=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function sg(){return oi===null&&(oi=new La(ig,16,16,Hi,Ln),oi.name="DFG_LUT",oi.minFilter=un,oi.magFilter=un,oi.wrapS=ti,oi.wrapT=ti,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var Bo=class{constructor(e={}){let{canvas:t=Eu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:o=!1,outputBufferType:v=Sn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=v,x=new Set([eo,ja,Qa]),f=new Set([Sn,In,Ws,cs,$a,Ka]),y=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,m=[],E=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,O=null,I=null,V=null,ee=null;this._outputColorSpace=$t;let ie=0,z=0,j=null,X=-1,re=null,_e=new Lt,ye=new Lt,ae=null,W=new lt(0),q=0,J=t.width,he=t.height,D=1,$=null,xe=null,le=new Lt(0,0,J,he),ve=new Lt(0,0,J,he),Se=!1,De=new yi,ut=new Da,Xe=!1,at=!1,Fe=new tt,Be=new se,ft=new Lt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function pn(){return j===null?D:1}let H=n;function Qt(S,U){return t.getContext(S,U)}let Ct,wt,Te,Nt,Ye,Ke,u,g,P,K,Q,B,F,G,k,ce,me,C,ne,ue,ge,we,Me;try{let S={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),H===null){let U="webgl2";if(H=Qt(U,S),H===null)throw Qt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(S){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),$e("WebGLRenderer: "+S.message),S}function Ve(){Ct=new mm(H),Ct.init(),ge=new K0(H,Ct),wt=new sm(H,Ct,e,ge),Te=new J0(H,Ct),wt.reversedDepthBuffer&&o&&Te.buffers.depth.setReversed(!0),I=H.createFramebuffer(),V=H.createFramebuffer(),ee=H.createFramebuffer(),Nt=new vm(H),Ye=new U0,Ke=new $0(H,Ct,Te,Ye,wt,ge,Nt),u=new pm(R),g=new gd(H),we=new nm(H,g),P=new gm(H,g,Nt,we),K=new ym(H,P,g,we,Nt),C=new _m(H,wt,Ke),k=new rm(Ye),Q=new N0(R,u,Ct,wt,we,k),B=new tg(R,Ye),F=new O0,G=new G0(Ct),me=new tm(R,u,Te,K,_,c),ce=new Z0(R,K,wt),Me=new ng(H,Nt,wt,Te),ne=new im(H,Ct,Nt),ue=new xm(H,Ct,Nt),Nt.programs=Q.programs,R.capabilities=wt,R.extensions=Ct,R.properties=Ye,R.renderLists=F,R.shadowMap=ce,R.state=Te,R.info=Nt}M!==Sn&&(L=new Sm(M,t.width,t.height,l,s,r));let fe=new pc(R,H);this.xr=fe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let S=Ct.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ct.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(S){S===void 0||S===D||(D=S,this.setSize(J,he,!1))},this.getSize=function(S){return S.set(J,he)},this.setSize=function(S,U,te=!0){if(fe.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}J=S,he=U,t.width=Math.floor(S*D),t.height=Math.floor(U*D),te===!0&&(t.style.width=S+"px",t.style.height=U+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(J*D,he*D).floor()},this.setDrawingBufferSize=function(S,U,te){J=S,he=U,D=te,t.width=Math.floor(S*te),t.height=Math.floor(U*te),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(M===Sn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(_e)},this.getViewport=function(S){return S.copy(le)},this.setViewport=function(S,U,te,Y){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,U,te,Y),Te.viewport(_e.copy(le).multiplyScalar(pn()).round())},this.getScissor=function(S){return S.copy(ve)},this.setScissor=function(S,U,te,Y){S.isVector4?ve.set(S.x,S.y,S.z,S.w):ve.set(S,U,te,Y),Te.scissor(ye.copy(ve).multiplyScalar(pn()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(S){Te.setScissorTest(Se=S)},this.setOpaqueSort=function(S){$=S},this.setTransparentSort=function(S){xe=S},this.getClearColor=function(S){return S.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,te=!0){let Y=0;if(S){let Z=!1;if(j!==null){let be=j.texture.format;Z=x.has(be)}if(Z){let be=j.texture.type,Ue=f.has(be),Ce=me.getClearColor(),Ne=me.getClearAlpha(),Je=Ce.r,Qe=Ce.g,xt=Ce.b;Ue?(y[0]=Je,y[1]=Qe,y[2]=xt,y[3]=Ne,H.clearBufferuiv(H.COLOR,0,y)):(T[0]=Je,T[1]=Qe,T[2]=xt,T[3]=Ne,H.clearBufferiv(H.COLOR,0,T))}else Y|=H.COLOR_BUFFER_BIT}U&&(Y|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Y|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&H.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),O=S},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),L!==null&&L.dispose(),me.dispose(),F.dispose(),G.dispose(),Ke.dispose(),Ye.dispose(),u.dispose(),K.dispose(),P.dispose(),we.dispose(),Me.dispose(),Q.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Gr),fe.removeEventListener("sessionend",Wr),Hn.stop()};function ot(S){S.preventDefault(),Ql("WebGLRenderer: Context Lost."),N=!0}function Ge(){Ql("WebGLRenderer: Context Restored."),N=!1;let S=Nt.autoReset,U=ce.enabled,te=ce.autoUpdate,Y=ce.needsUpdate,Z=ce.type;Ve(),Nt.autoReset=S,ce.enabled=U,ce.autoUpdate=te,ce.needsUpdate=Y,ce.type=Z}function Pe(S){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function rt(S){let U=S.target;U.removeEventListener("dispose",rt),Ht(U)}function Ht(S){jt(S),Ye.remove(S)}function jt(S){let U=Ye.get(S).programs;U!==void 0&&(U.forEach(function(te){Q.releaseProgram(te)}),(S.isShaderMaterial||S.isNodeMaterial)&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,te,Y,Z,be){U===null&&(U=it);let Ue=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ce=Ze(S,U,te,Y,Z);Te.setMaterial(Y,Ue);let Ne=te.index,Je=1;if(Y.wireframe===!0){if(Ne=P.getWireframeAttribute(te),Ne===void 0)return;Je=2}let Qe=te.drawRange,xt=te.attributes.position,We=Qe.start*Je,mt=(Qe.start+Qe.count)*Je;be!==null&&(We=Math.max(We,be.start*Je),mt=Math.min(mt,(be.start+be.count)*Je)),Ne!==null?(We=Math.max(We,0),mt=Math.min(mt,Ne.count)):xt!=null&&(We=Math.max(We,0),mt=Math.min(mt,xt.count));let Xt=mt-We;if(Xt<0||Xt===1/0)return;we.setup(Z,Y,Ce,te,Ne);let Ft,Pt=ne;if(Ne!==null&&(Ft=g.get(Ne),Pt=ue,Pt.setIndex(Ft)),Z.isMesh)Y.wireframe===!0?(Te.setLineWidth(Y.wireframeLinewidth*pn()),Pt.setMode(H.LINES)):Pt.setMode(H.TRIANGLES);else if(Z.isLine){let mn=Y.linewidth;mn===void 0&&(mn=1),Te.setLineWidth(mn*pn()),Z.isLineSegments?Pt.setMode(H.LINES):Z.isLineLoop?Pt.setMode(H.LINE_LOOP):Pt.setMode(H.LINE_STRIP)}else Z.isPoints?Pt.setMode(H.POINTS):Z.isSprite&&Pt.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(Ct.get("WEBGL_multi_draw"))Pt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let mn=Z._multiDrawStarts,He=Z._multiDrawCounts,Mn=Z._multiDrawCount,Et=Ne?g.get(Ne).bytesPerElement:1,Ji=Ye.get(Y).currentProgram.getUniforms();for(let gn=0;gn<Mn;gn++)Ji.setValue(H,"_gl_DrawID",gn),Pt.render(mn[gn]/Et,He[gn])}else if(Z.isInstancedMesh)Pt.renderInstances(We,Xt,Z.count);else if(te.isInstancedBufferGeometry){let mn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,He=Math.min(te.instanceCount,mn);Pt.renderInstances(We,Xt,He)}else Pt.render(We,Xt)};function Vr(S,U,te,Y){O!==null&&S.isNodeMaterial&&O.setObject(Y,S),Xe===!0&&k.setState(S,te,!1),S.transparent===!0&&S.side===Wt&&S.forceSinglePass===!1?(S.side=on,S.needsUpdate=!0,Oe(S,U,Y),S.side=ri,S.needsUpdate=!0,Oe(S,U,Y),S.side=Wt):Oe(S,U,Y)}this.compile=function(S,U,te=null){te===null&&(te=S),O!==null&&O.renderStart(S,U,te),b=G.get(te),b.init(U),E.push(b),te.traverseVisible(function(Z){Z.isLight&&Z.layers.test(U.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),S!==te&&S.traverseVisible(function(Z){Z.isLight&&Z.layers.test(U.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),at=this.localClippingEnabled,Xe=k.init(this.clippingPlanes,at),Xe===!0&&k.setGlobalState(this.clippingPlanes,U),O!==null&&ce.render(b.state.shadowsArray,te,U);let Y=new Set;return S.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let be=Z.material;if(be)if(Array.isArray(be))for(let Ue=0;Ue<be.length;Ue++){let Ce=be[Ue];Vr(Ce,te,U,Z),Y.add(Ce)}else Vr(be,te,U,Z),Y.add(be)}),b=E.pop(),O!==null&&O.renderEnd(),Y},this.compileAsync=function(S,U,te=null){let Y=this.compile(S,U,te);return new Promise(Z=>{function be(){if(Y.forEach(function(Ue){let Ne=Ye.get(Ue).currentProgram;(Ne===void 0||Ne.isReady())&&Y.delete(Ue)}),Y.size===0){Z(S);return}setTimeout(be,10)}Ct.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let ys=null;function $o(S){ys&&ys(S)}function Gr(){Hn.stop()}function Wr(){Hn.start()}let Hn=new eh;Hn.setAnimationLoop($o),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(S){ys=S,fe.setAnimationLoop(S),S===null?Hn.stop():Hn.start()},fe.addEventListener("sessionstart",Gr),fe.addEventListener("sessionend",Wr),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(S,U);let te=fe.enabled===!0&&fe.isPresenting===!0,Y=L!==null&&(j===null||te)&&L.begin(R,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(U),U=fe.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,U,j),b=G.get(S,E.length),b.init(U),b.state.textureUnits=Ke.getTextureUnits(),E.push(b),Fe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ut.setFromArrayCamera(U):De.setFromProjectionMatrix(Fe,Un,U.reversedDepth),at=this.localClippingEnabled,Xe=k.init(this.clippingPlanes,at),A=F.get(S,m.length),A.init(),m.push(A),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Ue=R.xr.getDepthSensingMesh();Ue!==null&&Zi(Ue,U,-1/0,R.sortObjects)}Zi(S,U,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort($,xe),pt=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,pt&&me.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),Xe===!0&&k.beginShadows();let Z=b.state.shadowsArray;if(ce.render(Z,S,U),Xe===!0&&k.endShadows(),(Y&&L.hasRenderPass())===!1){let Ue=A.opaque,Ce=A.transmissive;if(b.setupLights(),U.isArrayCamera){let Ne=U.cameras;if(Ce.length>0)for(let Je=0,Qe=Ne.length;Je<Qe;Je++){let xt=Ne[Je];Re(Ue,Ce,S,xt)}pt&&me.render(S);for(let Je=0,Qe=Ne.length;Je<Qe;Je++){let xt=Ne[Je];de(A,S,xt,xt.viewport)}}else Ce.length>0&&Re(Ue,Ce,S,U),pt&&me.render(S),de(A,S,U)}j!==null&&z===0&&(Ke.updateMultisampleRenderTarget(j),Ke.updateRenderTargetMipmap(j)),Y&&L.end(R),S.isScene===!0&&S.onAfterRender(R,S,U),we.resetDefaultState(),X=-1,re=null,E.pop(),E.length>0?(b=E[E.length-1],Ke.setTextureUnits(b.state.textureUnits),Xe===!0&&k.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,O!==null&&O.renderEnd()};function Zi(S,U,te,Y){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)te=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){let Ue=U.isArrayCamera?ut:De;if(!S.frustumCulled||S.intersectsFrustum(Ue)){Y&&ft.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Fe);let Ce=K.update(S),Ne=S.material;Ne.visible&&A.push(S,Ce,Ne,te,ft.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Ue=U.isArrayCamera?ut:De;if(!S.frustumCulled||S.intersectsFrustum(Ue)){let Ce=K.update(S),Ne=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ft.copy(S.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ft.copy(Ce.boundingSphere.center)),ft.applyMatrix4(S.matrixWorld).applyMatrix4(Fe)),Array.isArray(Ne)){let Je=Ce.groups;for(let Qe=0,xt=Je.length;Qe<xt;Qe++){let We=Je[Qe],mt=Ne[We.materialIndex];mt&&mt.visible&&A.push(S,Ce,mt,te,ft.z,We,U)}}else Ne.visible&&A.push(S,Ce,Ne,te,ft.z,null,U)}}}let be=S.children;for(let Ue=0,Ce=be.length;Ue<Ce;Ue++)Zi(be[Ue],U,te,Y)}function de(S,U,te,Y){let{opaque:Z,transmissive:be,transparent:Ue}=S;b.setupLightsView(te),Xe===!0&&k.setGlobalState(R.clippingPlanes,te),Y&&Te.viewport(_e.copy(Y)),Z.length>0&&Ee(Z,U,te),be.length>0&&Ee(be,U,te),Ue.length>0&&Ee(Ue,U,te),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Re(S,U,te,Y){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let We=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new dn(1,1,{generateMipmaps:!0,type:We?Ln:Sn,minFilter:ls,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let be=b.state.transmissionRenderTarget[Y.id],Ue=Y.viewport||_e;be.setSize(Ue.z*R.transmissionResolutionScale,Ue.w*R.transmissionResolutionScale);let Ce=R.getRenderTarget(),Ne=R.getActiveCubeFace(),Je=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(W),q=R.getClearAlpha(),q<1&&R.setClearColor(16777215,.5),R.clear(),pt&&me.render(te);let Qe=R.toneMapping;R.toneMapping=On;let xt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),Xe===!0&&k.setGlobalState(R.clippingPlanes,Y),Ee(S,te,Y),Ke.updateMultisampleRenderTarget(be),Ke.updateRenderTargetMipmap(be),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let mt=0,Xt=U.length;mt<Xt;mt++){let Ft=U[mt],{object:Pt,geometry:mn,material:He,group:Mn}=Ft;if(He.side===Wt&&Pt.layers.test(Y.layers)){let Et=He.side;He.side=on,He.needsUpdate=!0,ke(Pt,te,Y,mn,He,Mn),He.side=Et,He.needsUpdate=!0,We=!0}}We===!0&&(Ke.updateMultisampleRenderTarget(be),Ke.updateRenderTargetMipmap(be))}R.setRenderTarget(Ce,Ne,Je),R.setClearColor(W,q),xt!==void 0&&(Y.viewport=xt),R.toneMapping=Qe}function Ee(S,U,te){let Y=U.isScene===!0?U.overrideMaterial:null;for(let Z=0,be=S.length;Z<be;Z++){let Ue=S[Z],{object:Ce,geometry:Ne,group:Je}=Ue,Qe=Ue.material;Qe.allowOverride===!0&&Y!==null&&(Qe=Y),Ce.layers.test(te.layers)&&ke(Ce,U,te,Ne,Qe,Je)}}function ke(S,U,te,Y,Z,be){O!==null&&Z.isNodeMaterial&&O.setObject(S,Z),S.onBeforeRender(R,U,te,Y,Z,be),S.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Z.onBeforeRender(R,U,te,Y,S,be),Z.transparent===!0&&Z.side===Wt&&Z.forceSinglePass===!1?(Z.side=on,Z.needsUpdate=!0,R.renderBufferDirect(te,U,Y,Z,S,be),Z.side=ri,Z.needsUpdate=!0,R.renderBufferDirect(te,U,Y,Z,S,be),Z.side=Wt):R.renderBufferDirect(te,U,Y,Z,S,be),S.onAfterRender(R,U,te,Y,Z,be)}function gt(S){let U=0;for(let te of S)te.texture!==null&&U++;return U}function Oe(S,U,te){U.isScene!==!0&&(U=it);let Y=Ye.get(S),Z=b.state.lights,be=b.state.shadowsArray,Ue=Z.state.version,Ce=Q.getParameters(S,Z.state,be,U,te,b.state.lightProbeGridArray),Ne=Q.getProgramCacheKey(Ce),Je=Y.programs;Y.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,Y.fog=U.fog;let Qe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Y.envMap=u.get(S.envMap||Y.environment,Qe),Y.envMapRotation=Y.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Je===void 0&&(S.addEventListener("dispose",rt),Je=new Map,Y.programs=Je,Y.programVariants=new Map);let xt=Je.get(Ne);if(xt!==void 0){if(Y.currentProgram===xt&&Y.lightsStateVersion===Ue)return oe(S,Ce),xt}else Ce.uniforms=Q.getUniforms(S),O!==null&&S.isNodeMaterial&&O.build(S,te,Ce),S.onBeforeCompile(Ce,R),xt=Q.acquireProgram(Ce,Ne),Je.set(Ne,xt),Y.uniforms=Ce.uniforms;let We=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(We.clippingPlanes=k.uniform),oe(S,Ce),Y.needsLights=Vt(S),Y.lightsStateVersion=Ue,Y.needsLights&&(We.ambientLightColor.value=Z.state.ambient,We.sunLights.value=Z.state.sun,We.sunLightShadows.value=Z.state.sunShadow,We.directionalLights.value=Z.state.directional,We.directionalLightShadows.value=Z.state.directionalShadow,We.spotLights.value=Z.state.spot,We.spotLightShadows.value=Z.state.spotShadow,We.rectAreaLights.value=Z.state.rectArea,We.ltc_1.value=Z.state.rectAreaLTC1,We.ltc_2.value=Z.state.rectAreaLTC2,We.pointLights.value=Z.state.point,We.pointLightShadows.value=Z.state.pointShadow,We.hemisphereLights.value=Z.state.hemi,We.sunShadowMatrix.value=Z.state.sunShadowMatrix,We.sunShadowCascade.value=Z.state.sunShadowCascade,We.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,We.spotLightMatrix.value=Z.state.spotLightMatrix,We.spotLightMap.value=Z.state.spotLightMap,We.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=gt(b.state.lightProbeGridArray),Y.currentProgram=xt,Y.uniformsList=null,xt}function et(S,U,te,Y,Z){let be=Ye.get(S),Ue=be.currentProgram.id+","+Y+","+Z,Ce=be.programVariants.get(Ue);return Ce===void 0?(Ce=Oe(S,U,te),be.programVariants.set(Ue,Ce)):(be.currentProgram=Ce,be.uniformsList=null,be.outputColorSpace=Y,be.toneMapping=Z),Ce}function Tt(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=qs.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function oe(S,U){let te=Ye.get(S);te.outputColorSpace=U.outputColorSpace,te.batching=U.batching,te.batchingColor=U.batchingColor,te.instancing=U.instancing,te.instancingColor=U.instancingColor,te.instancingMorph=U.instancingMorph,te.skinning=U.skinning,te.morphTargets=U.morphTargets,te.morphNormals=U.morphNormals,te.morphColors=U.morphColors,te.morphTargetsCount=U.morphTargetsCount,te.numClippingPlanes=U.numClippingPlanes,te.numIntersection=U.numClipIntersection,te.vertexAlphas=U.vertexAlphas,te.vertexTangents=U.vertexTangents,te.toneMapping=U.toneMapping}function Ze(S,U,te,Y,Z){U.isScene!==!0&&(U=it),Ke.resetTextureUnits();let be=U.fog,Ue=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?U.environment:null,Ce=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:vt.workingColorSpace,Ne=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Je=u.get(Y.envMap||Ue,Ne),Qe=Y.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,xt=!!te.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),We=!!te.morphAttributes.position,mt=!!te.morphAttributes.normal,Xt=!!te.morphAttributes.color,Ft=On;Y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ft=R.toneMapping);let Pt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,mn=Pt!==void 0?Pt.length:0,He=Ye.get(Y),Mn=b.state.lights;if(Xe===!0&&(at===!0||S!==re)){let Bt=S===re&&Y.id===X;k.setState(Y,S,Bt)}let Et=!1,Ji=!1;Y.version===He.__version?He.needsLights&&He.lightsStateVersion!==Mn.state.version||Z.isBatchedMesh&&He.batching===!1||!Z.isBatchedMesh&&He.batching===!0||Z.isBatchedMesh&&He.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&He.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&He.instancing===!1||!Z.isInstancedMesh&&He.instancing===!0||Z.isSkinnedMesh&&He.skinning===!1||!Z.isSkinnedMesh&&He.skinning===!0||Z.isInstancedMesh&&He.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&He.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&He.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&He.instancingMorph===!1&&Z.morphTexture!==null||He.envMap!==Je||Y.fog===!0&&He.fog!==be||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==k.numPlanes||He.numIntersection!==k.numIntersection)||He.vertexAlphas!==Qe||He.vertexTangents!==xt||He.morphTargets!==We||He.morphNormals!==mt||He.morphColors!==Xt||He.morphTargetsCount!==mn||He.numLightProbeGrids!==gt(b.state.lightProbeGridArray)?Et=!0:(He.outputColorSpace!==Ce||He.toneMapping!==Ft)&&(Ji=!0):(Et=!0,He.__version=Y.version);let gn=He.currentProgram;(Et===!0||Ji===!0)&&(gn=Ji===!0?et(Y,U,Z,Ce,Ft):Oe(Y,U,Z),O&&Y.isNodeMaterial&&O.onUpdateProgram(Y,gn,He));let qr=!1,wi=!1,$i=!1,Mt=gn.getUniforms(),an=He.uniforms;if(Te.useProgram(gn.program)&&(qr=!0,wi=!0,$i=!0),Y.id!==X&&(X=Y.id,wi=!0),qr||re!==S){Te.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Mt.setValue(H,"projectionMatrix",S.projectionMatrix),Mt.setValue(H,"viewMatrix",S.matrixWorldInverse);let en=Mt.map.cameraPosition;en!==void 0&&en.setValue(H,Be.setFromMatrixPosition(S.matrixWorld)),wt.logarithmicDepthBuffer&&Mt.setValue(H,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Mt.setValue(H,"isOrthographic",S.isOrthographicCamera===!0),re!==S&&(re=S,wi=!0,$i=!0)}if(He.needsLights&&(Mn.state.sunShadowMap.length>0&&Mt.setValue(H,"sunShadowMap",Mn.state.sunShadowMap,Ke),Mn.state.directionalShadowMap.length>0&&Mt.setValue(H,"directionalShadowMap",Mn.state.directionalShadowMap,Ke),Mn.state.spotShadowMap.length>0&&Mt.setValue(H,"spotShadowMap",Mn.state.spotShadowMap,Ke),Mn.state.pointShadowMap.length>0&&Mt.setValue(H,"pointShadowMap",Mn.state.pointShadowMap,Ke)),Z.isSkinnedMesh){Mt.setOptional(H,Z,"bindMatrix"),Mt.setOptional(H,Z,"bindMatrixInverse");let Bt=Z.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),Mt.setValue(H,"boneTexture",Bt.boneTexture,Ke))}Z.isBatchedMesh&&(Mt.setOptional(H,Z,"batchingTexture"),Mt.setValue(H,"batchingTexture",Z._matricesTexture,Ke),Mt.setOptional(H,Z,"batchingIdTexture"),Mt.setValue(H,"batchingIdTexture",Z._indirectTexture,Ke),Mt.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Mt.setValue(H,"batchingColorTexture",Z._colorsTexture,Ke));let Vn=te.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&C.update(Z,te,gn),(wi||He.receiveShadow!==Z.receiveShadow)&&(He.receiveShadow=Z.receiveShadow,Mt.setValue(H,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&U.environment!==null&&(an.envMapIntensity.value=U.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=sg()),wi){if(Mt.setValue(H,"toneMappingExposure",R.toneMappingExposure),He.needsLights&&st(an,$i),be&&Y.fog===!0&&B.refreshFogUniforms(an,be),B.refreshMaterialUniforms(an,Y,D,he,b.state.transmissionRenderTarget[S.id]),He.needsLights&&He.numLightProbeGrids>0){let Bt=w,en=0;for(let Qn of b.state.lightProbeGridArray)Qn.texture!==null&&(Bt.textures[en]=Qn.texture,Bt.min[en]=Qn.boundingBox.min,Bt.max[en]=Qn.boundingBox.max,Bt.resolution[en]=Qn.resolution,Bt.intensity[en]=Qn.intensity,en++);for(let Qn in Bt)Bt[Qn].length=en;an.probesSH.value=Bt.textures,an.probesMin.value=Bt.min,an.probesMax.value=Bt.max,an.probesResolution.value=Bt.resolution,an.probesIntensity.value=Bt.intensity}qs.upload(H,Tt(He),an,Ke)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(qs.upload(H,Tt(He),an,Ke),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Mt.setValue(H,"center",Z.center),Mt.setValue(H,"modelViewMatrix",Z.modelViewMatrix),Mt.setValue(H,"normalMatrix",Z.normalMatrix),Mt.setValue(H,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Bt=Y.uniformsGroups;for(let en=0,Qn=Bt.length;en<Qn;en++){let Mc=Bt[en];Me.update(Mc,gn),Me.bind(Mc,gn)}}return gn}function st(S,U){S.ambientLightColor.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Vt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,U,te){let Y=Ye.get(S);Y.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ye.get(S.texture).__webglTexture=U,Ye.get(S.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:te,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let te=Ye.get(S);te.__webglFramebuffer=U,te.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,te=0){j=S,ie=U,z=te;let Y=null,Z=!1,be=!1;if(S){let Ce=Ye.get(S);if(Ce.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(H.FRAMEBUFFER,Ce.__webglFramebuffer),_e.copy(S.viewport),ye.copy(S.scissor),ae=S.scissorTest,Te.viewport(_e),Te.scissor(ye),Te.setScissorTest(ae),X=-1;return}else if(Ce.__webglFramebuffer===void 0)Ke.setupRenderTarget(S);else if(Ce.__hasExternalTextures)Ke.rebindTextures(S,Ye.get(S.texture).__webglTexture,Ye.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Qe=S.depthTexture;if(Ce.__boundDepthTexture!==Qe){if(Qe!==null&&Ye.has(Qe)&&(S.width!==Qe.image.width||S.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(S)}}let Ne=S.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(be=!0);let Je=Ye.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Je[U])?Y=Je[U][te]:Y=Je[U],Z=!0):S.samples>0&&Ke.useMultisampledRTT(S)===!1?Y=Ye.get(S).__webglMultisampledFramebuffer:Array.isArray(Je)?Y=Je[te]:Y=Je,_e.copy(S.viewport),ye.copy(S.scissor),ae=S.scissorTest}else _e.copy(le).multiplyScalar(D).round(),ye.copy(ve).multiplyScalar(D).round(),ae=Se;if(te!==0&&(Y=I),Te.bindFramebuffer(H.FRAMEBUFFER,Y)&&Te.drawBuffers(S,Y),Te.viewport(_e),Te.scissor(ye),Te.setScissorTest(ae),Z){let Ce=Ye.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ce.__webglTexture,te)}else if(be){let Ce=U;for(let Ne=0;Ne<S.textures.length;Ne++){let Je=Ye.get(S.textures[Ne]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ne,Je.__webglTexture,te,Ce)}}else if(S!==null&&te!==0){let Ce=Ye.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ce.__webglTexture,te)}X=-1};function Ut(S){let U=Ye.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=wt.textureFormatReadable(S.format),U.__typeReadable=wt.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,te,Y,Z,be,Ue,Ce=0){if(!(S&&S.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ye.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ne=Ne[Ue]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let Je=Te.getBoundFramebuffer(H.READ_FRAMEBUFFER);Te.bindFramebuffer(H.READ_FRAMEBUFFER,Ne);try{let Qe=S.textures[Ce],xt=Qe.format,We=Qe.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);let mt=Ut(Qe);if(mt.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-Y&&te>=0&&te<=S.height-Z&&H.readPixels(U,te,Y,Z,ge.convert(xt),ge.convert(We),be)}finally{Te.bindFramebuffer(H.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(S,U,te,Y,Z,be,Ue,Ce=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ye.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ne=Ne[Ue]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(U>=0&&U<=S.width-Y&&te>=0&&te<=S.height-Z){let Je=Te.getBoundFramebuffer(H.READ_FRAMEBUFFER);Te.bindFramebuffer(H.READ_FRAMEBUFFER,Ne);let Qe=S.textures[Ce],xt=Qe.format,We=Qe.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);let mt=Ut(Qe);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Xt),H.bufferData(H.PIXEL_PACK_BUFFER,be.byteLength,H.STREAM_READ),H.readPixels(U,te,Y,Z,ge.convert(xt),ge.convert(We),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(H.READ_FRAMEBUFFER,Je);let Ft=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Au(H,Ft,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Xt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,be),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Xt),H.deleteSync(Ft),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,te=0){let Y=Math.pow(2,-te),Z=Math.floor(S.image.width*Y),be=Math.floor(S.image.height*Y),Ue=U!==null?U.x:0,Ce=U!==null?U.y:0;Ke.setTexture2D(S,0),Te.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,te,0,0,Ue,Ce,Z,be),Te.unbindTexture()},this.copyTextureToTexture=function(S,U,te=null,Y=null,Z=0,be=0){let Ue,Ce,Ne,Je,Qe,xt,We,mt,Xt,Ft=S.isCompressedTexture?S.mipmaps[be]:S.image;if(te!==null)Ue=te.max.x-te.min.x,Ce=te.max.y-te.min.y,Ne=te.isBox3?te.max.z-te.min.z:1,Je=te.min.x,Qe=te.min.y,xt=te.isBox3?te.min.z:0;else{let Mt=Math.pow(2,-Z);Ue=Math.floor(S.width*Mt),Ce=Math.floor(S.height*Mt),S.isDataArrayTexture?Ne=Ft.depth:S.isData3DTexture?Ne=Math.floor(Ft.depth*Mt):Ne=1,Je=0,Qe=0,xt=0}Y!==null?(We=Y.x,mt=Y.y,Xt=Y.z):(We=0,mt=0,Xt=0);let Pt=ge.convert(U.format),mn=ge.convert(U.type),He;U.isData3DTexture?(Ke.setTexture3D(U,0),He=H.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ke.setTexture2DArray(U,0),He=H.TEXTURE_2D_ARRAY):(Ke.setTexture2D(U,0),He=H.TEXTURE_2D),Te.activeTexture(H.TEXTURE0),Te.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,U.flipY),Te.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Te.pixelStorei(H.UNPACK_ALIGNMENT,U.unpackAlignment);let Mn=Te.getParameter(H.UNPACK_ROW_LENGTH),Et=Te.getParameter(H.UNPACK_IMAGE_HEIGHT),Ji=Te.getParameter(H.UNPACK_SKIP_PIXELS),gn=Te.getParameter(H.UNPACK_SKIP_ROWS),qr=Te.getParameter(H.UNPACK_SKIP_IMAGES);Te.pixelStorei(H.UNPACK_ROW_LENGTH,Ft.width),Te.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ft.height),Te.pixelStorei(H.UNPACK_SKIP_PIXELS,Je),Te.pixelStorei(H.UNPACK_SKIP_ROWS,Qe),Te.pixelStorei(H.UNPACK_SKIP_IMAGES,xt);let wi=S.isDataArrayTexture||S.isData3DTexture,$i=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let Mt=Ye.get(S),an=Ye.get(U),Vn=Ye.get(Mt.__renderTarget),Bt=Ye.get(an.__renderTarget);Te.bindFramebuffer(H.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let en=0;en<Ne;en++)wi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ye.get(S).__webglTexture,Z,xt+en),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ye.get(U).__webglTexture,be,Xt+en)),H.blitFramebuffer(Je,Qe,Je+Ue,Qe+Ce,We,mt,We+Ue,mt+Ce,H.DEPTH_BUFFER_BIT,H.NEAREST);Te.bindFramebuffer(H.READ_FRAMEBUFFER,null),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||S.isRenderTargetTexture||Ye.has(S)){let Mt=Ye.get(S),an=Ye.get(U);Te.bindFramebuffer(H.READ_FRAMEBUFFER,V),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,ee);for(let Vn=0;Vn<Ne;Vn++)wi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mt.__webglTexture,Z,xt+Vn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Mt.__webglTexture,Z),$i?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,an.__webglTexture,be,Xt+Vn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,an.__webglTexture,be),Z!==0?H.blitFramebuffer(Je,Qe,Je+Ue,Qe+Ce,We,mt,We+Ue,mt+Ce,H.COLOR_BUFFER_BIT,H.NEAREST):$i?H.copyTexSubImage3D(He,be,We,mt,Xt+Vn,Je,Qe,Ue,Ce):H.copyTexSubImage2D(He,be,We,mt,Je,Qe,Ue,Ce);Te.bindFramebuffer(H.READ_FRAMEBUFFER,null),Te.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else $i?S.isDataTexture||S.isData3DTexture?H.texSubImage3D(He,be,We,mt,Xt,Ue,Ce,Ne,Pt,mn,Ft.data):U.isCompressedArrayTexture?H.compressedTexSubImage3D(He,be,We,mt,Xt,Ft.width,Ft.height,Ne,Pt,Ft.data):H.texSubImage3D(He,be,We,mt,Xt,Ue,Ce,Ne,Pt,mn,Ft):S.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,be,We,mt,Ue,Ce,Pt,mn,Ft.data):S.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,be,We,mt,Ft.width,Ft.height,Pt,Ft.data):H.texSubImage2D(H.TEXTURE_2D,be,We,mt,Ue,Ce,Pt,mn,Ft);Te.pixelStorei(H.UNPACK_ROW_LENGTH,Mn),Te.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Et),Te.pixelStorei(H.UNPACK_SKIP_PIXELS,Ji),Te.pixelStorei(H.UNPACK_SKIP_ROWS,gn),Te.pixelStorei(H.UNPACK_SKIP_IMAGES,qr),be===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&H.generateMipmap(He),Te.unbindTexture()},this.initRenderTarget=function(S){Ye.get(S).__webglFramebuffer===void 0&&Ke.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ke.setTextureCube(S,0):S.isData3DTexture?Ke.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ke.setTexture2DArray(S,0):Ke.setTexture2D(S,0),Te.unbindTexture()},this.resetState=function(){ie=0,z=0,j=null,Te.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var hh=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;ct.common+=`
`+hh;ct.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var pe=(i=0,e=0,t=0)=>new se(i,e,t),Ie=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),bt=(i,e,t)=>i+(e-i)*t,ze=(i=0,e=1)=>i+Math.random()*(e-i),yn=(i,e)=>1-Math.exp(-i*e),ln=/OculusBrowser|Quest|Pico/i.test(navigator.userAgent),rn=!ln&&matchMedia("(pointer: coarse)").matches,Vo=!ln&&!rn,rg={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},dh,Ho,fh,Go=async i=>{let e=await fetch("assets/"+i);if(!e.ok)throw Error(i);return e},ph=async()=>{let i=await Go("shapes.bin");Ho=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();let e=new DataView(Ho).getUint32(0,!0);dh=JSON.parse(new TextDecoder().decode(new Uint8Array(Ho,4,e))),fh=4+e+(4-e%4)%4},Or=(i,e)=>{let t=dh[i][e];return new rg[t[0]](Ho,fh+t[1],t[2])},ds=(i,e)=>{let t=e?new Bi:new kt;return t.setAttribute("position",new It(Or(i,"pos"),3)),t.setAttribute("nor",new It(Or(i,"nor"),4,!0)),t.setAttribute("mat",new It(Or(i,"mat"),4,!0)),t.setAttribute("uv",new It(Or(i,"uv"),2)),t.setIndex(new It(Or(i,"idx"),1)),t},ci=async(i,{srgb:e=!0,repeat:t=!1,size:n=0,aniso:s=8}={})=>{let r=await(await Go(i)).blob(),a={colorSpaceConversion:"none",premultiplyAlpha:"none"};n&&Object.assign(a,{resizeWidth:n,resizeHeight:n,resizeQuality:"high"});let l=new hn(await createImageBitmap(r,a));return l.flipY=!1,e&&(l.colorSpace=$t),t&&(l.wrapS=l.wrapT=Fs),l.anisotropy=s,l.needsUpdate=!0,l},fs=pe(-.5,.52,.36).normalize(),zn={uSun:{value:fs},uO:{value:pe()},uT:{value:0},uWhite:{value:0},uGlow:{value:new lt(0,0,0)}},ag=`uniform vec3 uSun,uO,uGlow; uniform float uT,uWhite;
const vec3 SC=vec3(3.5,3.12,2.55), HZ=vec3(.50,.62,.76), ZN=vec3(.075,.175,.42);
vec3 hazy(vec3 d){ float s=max(dot(d,uSun),0.); return HZ+vec3(.62,.42,.20)*(pow(s,5.)*.45+pow(s,40.)*.5); }
vec3 sky(vec3 d){ float h=max(d.y,0.); return mix(hazy(d),ZN,1.-exp(-h*3.9)); }
vec3 around(vec3 r,float rough){ vec3 g=vec3(.115,.15,.085)*1.15; float w=.03+rough*.5; return mix(mix(g,HZ*.8,smoothstep(-.45,0.,r.y)*.75),sky(vec3(r.x,abs(r.y),r.z)),smoothstep(-w,w,r.y)); }
vec3 air(vec3 c,vec3 p){ float d=length(p); vec3 q=p/max(d,.001); float a=1.-exp(-d*4.1e-5*(1.+.7*smoothstep(-.02,-.35,q.y)*0.)); c=mix(c,hazy(q),a); return mix(c,vec3(.86,.89,.93),1.-exp(-d*uWhite)); }
float h1(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float ns(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z); }
/** p from the eye, n, colour, roughness, mirror, how open, how much sun */
vec3 lit(vec3 p,vec3 n,vec3 alb,float rough,vec3 f0,float ao,float sh){ vec3 v=-normalize(p); float nl=max(0.,dot(n,uSun))*sh, nv=max(.05,abs(dot(n,v))); vec3 c=alb*(mix(vec3(.17,.19,.13),vec3(.36,.47,.66),n.y*.5+.5)*ao+uGlow*.6); vec3 h=normalize(uSun+v); float a=max(.02,rough*rough),a2=a*a,nh=max(0.,dot(n,h)),q=nh*nh*(a2-1.)+1.; vec3 F=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-nv,5.); c+=SC*nl*(alb*.62+min(vec3(5.),F*a2/(q*q)*.25/max(.12,nv+.1))); return c+around(reflect(-v,n),rough)*F*ao*(.35+.65*ao); }
float ck(vec2 p,float w){ return step(.5,fract((p.x+p.y)*w)); }
`,qt=(i,e,t,n={})=>new tn({side:n.side??ri,transparent:!!n.blend,depthWrite:n.write??!n.blend,depthTest:n.test??!0,blending:n.blend||En,...n.blend===Pn?{blendSrc:br,blendDst:Gs,blendSrcAlpha:br,blendDstAlpha:Gs}:{},uniforms:{...zn,...n.u},vertexShader:`uniform vec3 uO; uniform float uT; varying vec3 vP; ${i} ${n.vdef||""} void main(){ ${e} gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); ${n.vend||""} }`,fragmentShader:`${n.prec||""}${ag} varying vec3 vP; ${i}
#include <common>
${n.def||""}
void main(){ vec3 c=vec3(0.); float al=1.; ${t} gl_FragColor=vec4(c,al);
${n.data?"":"#include <colorspace_fragment>"}
${n.end||""} }`}),Gi=(i,e)=>{let t=new Bi,n=new Tn(1,1),s={g:t};t.index=n.index,t.setAttribute("position",n.attributes.position);for(let[r,a]of Object.entries(e))s[r]=new _i(new Float32Array(i*a),a),s[r].setUsage(Vi),t.setAttribute(r,s[r]);return t.instanceCount=0,s},Wi="gl_FragColor.rgb*=gl_FragColor.a;";var Ti=pe(3226,8,3533),og=1500;async function mh(i,e,t){let n=await(await Go("land.bin")).arrayBuffer(),s=new Int16Array(n,0,257*257),r=new Int16Array(n,257*257*2,16641),a=24576,l=98304;e();let c=(q,J,he,D,$)=>{let xe=Ie((D/he+.5)*(J-1),0,J-1.001),le=Ie(($/he+.5)*(J-1),0,J-1.001),ve=Math.floor(xe),Se=Math.floor(le),De=xe-ve,ut=le-Se,Xe=Se*J+ve;return((q[Xe]*(1-De)+q[Xe+1]*De)*(1-ut)+(q[Xe+J]*(1-De)+q[Xe+J+1]*De)*ut)/10},h=(q,J)=>Math.abs(q)<a/2&&Math.abs(J)<a/2?c(s,257,a,q,J):c(r,129,l,q,J),p=new dt(new _r(1,48,32),qt("","vP=position*100.;","vec3 d=normalize(vP); c=sky(d); float s=dot(d,uSun); c+=vec3(1.,.9,.72)*(smoothstep(.99955,.9998,s)*26.+pow(max(s,0.),900.)*2.2+pow(max(s,0.),120.)*.35); if(d.y>.02){ vec2 q=d.xz/(d.y+.16); float n=ns(vec3(q*vec2(1.1,3.2)+vec2(4.,1.),1.))*.55+ns(vec3(q*vec2(2.7,8.)+7.,4.))*.3+ns(vec3(q*vec2(6.,19.)+3.,2.))*.15; float w=smoothstep(.52,.86,n+.16*ns(vec3(q*.55,9.)))*smoothstep(.03,.3,d.y)*.42; c=mix(c,vec3(1.05,1.05,1.06)+vec3(.5,.35,.2)*pow(max(s,0.),6.),w); } c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:on,write:!1,data:!Vo||t.lightSky,vend:"gl_Position.z=gl_Position.w*.99999;"}));if(p.renderOrder=-4,p.frustumCulled=!1,i.add(p),!Vo||t.lightSky){let q=new hs(1024,{type:Ln}),J=new Zn,he=new zi(1,1e3,q),D=p.material;J.add(p),he.update(t,J),i.add(p),D.dispose(),p.material=qt("","vP=position*100.;","vec3 d=normalize(vP); c=textureCube(uC,d).rgb; float s=dot(d,uSun); c+=vec3(1.,.9,.72)*smoothstep(.99955,.9998,s)*26.; c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:on,write:!1,vend:"gl_Position.z=gl_Position.w*.99999;",def:"uniform samplerCube uC;",u:{uC:{value:q.texture}}})}let d=(()=>{let q=77;return()=>(q=q*16807%2147483647)/2147483647})(),o=[],v=(q,J,he,D)=>{let $=og+(d()-.5)*180;for(let xe=0;xe<D;xe++){let le=d()*6.28,ve=xe?he*(.35+.5*d()):0,Se=he*(xe?.62+.5*d():1.15);o.push({x:q+Math.cos(le)*ve,z:J+Math.sin(le)*ve,y:$+Se*.23,s:Se,id:Math.floor(d()*8),m:d()<.5?-1:1})}},_=ln||rn?52:84;for(let q=0;q<_;q++){let J=d(),he=bt(-10500,5200,J)+(d()-.5)*13e3,D=bt(-11200,5600,J)+(d()-.5)*13e3,$=Math.abs((he+9200)*.7-(D+9900)*.62);v(he,D,420+d()*780*($<700?.55:1),ln?2+Math.floor(d()*2):3+Math.floor(d()*3))}for(let q=0;q<(Vo?130:70);q++){let J=d()*6.28,he=15e3+d()*26e3;v(Math.cos(J)*he-2e3,Math.sin(J)*he-2e3,1100+d()*2100,1+(d()<.4))}let M=36e3,x=document.createElement("canvas");x.width=x.height=1024;let f=x.getContext("2d");f.fillStyle="#fff",f.fillRect(0,0,1024,1024);for(let q of o){let J=(q.y-60)/fs.y,he=((q.x-fs.x*J)/M+.5)*1024,D=((q.z-fs.z*J)/M+.5)*1024,$=q.s*.4/M*1024,xe=f.createRadialGradient(he,D,$*.25,he,D,$);xe.addColorStop(0,"rgba(0,0,0,.62)"),xe.addColorStop(.7,"rgba(0,0,0,.38)"),xe.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=xe,f.fillRect(he-$,D-$,$*2,$*2)}let y=new Di(x);y.flipY=!1;let T=ln||rn,w=(q,J)=>ci("land_"+q+".webp",{size:J,aniso:T?4:12}).then(he=>(e(),he)),[A,b,m,E,L,R]=await Promise.all([w("nw",rn?2048:0),w("se",rn?2048:0),w("ne",0),w("sw",0),w("far",T?1024:0),w("mid",T?2048:0)]),N=`vec3 w=vP+uO; vec3 t=texture2D(uA,vU).rgb; float d=length(vP); float n1=ns(vec3(w.xz*.09,1.)), n2=ns(vec3(w.xz*.41,3.)); float k=1.-smoothstep(400.,3200.,d); t*=1.+k*((n1-.5)*.34+(n2-.5)*.42); float sh=mix(1.,texture2D(uS,w.xz/${M}.+.5).r,step(abs(w.x),${M/2}.)*step(abs(w.z),${M/2}.)); float l=dot(t,vec3(.3,.5,.2)); float water=smoothstep(.0,.03,t.b-t.r*1.1)*smoothstep(.14,.05,l)*uW*.16; { float fo=smoothstep(.0,.03,t.b-t.r*1.05)*smoothstep(.17,.07,l); t=mix(t,vec3(l)*vec3(.62,1.08,.50),fo*.75); } vec3 r=reflect(normalize(vP),vec3(0.,1.,0.)); c=t*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*1.08; c=mix(c,vec3(.02,.05,.07)+sky(r)*(.12+.88*pow(1.-max(r.y,0.),5.))+vec3(5.,4.3,3.2)*pow(max(dot(r,uSun),0.),260.)*sh,water*.8); c=air(c,vP);`,O=(q,J,he,D,$,xe,le,ve=1)=>{let Se=[],De=[],ut=[];for(let Fe=0;Fe<=$;Fe++)for(let Be=0;Be<=$;Be++){let ft=J+Be/$*D,it=he+Fe/$*D;Se.push(ft,xe(ft,it),it),De.push(Be/$,Fe/$)}for(let Fe=0;Fe<$;Fe++)for(let Be=0;Be<$;Be++){let ft=J+(Be+.5)/$*D,it=he+(Fe+.5)/$*D;if(le&&Math.abs(ft)<le&&Math.abs(it)<le)continue;let pt=Fe*($+1)+Be;ut.push(pt,pt+$+1,pt+1,pt+1,pt+$+1,pt+$+2)}let Xe=new kt;Xe.setAttribute("position",new St(Se,3)),Xe.setAttribute("uv",new St(De,2)),Xe.setIndex(ut);let at=new dt(Xe,qt("varying vec2 vU;","vP=position-uO; vU=uv;",N,{def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:q},uS:{value:y},uW:{value:ve}}}));return at.frustumCulled=!1,at.renderOrder=-5,at.box=[pe(J+D/2,60,he+D/2),D*.72],i.add(at),at},I=a/2,V=T?48:96,ee=[O(A,-I,-I,I,V,h),O(m,0,-I,I,V,h),O(E,-I,0,I,V,h),O(b,0,0,I,V,h),O(R,-a,-a,a*2,64,(q,J)=>h(q,J)-(Math.abs(q)<=I+10&&Math.abs(J)<=I+10?4:0),I,0),O(L,-l/2,-l/2,l,64,(q,J)=>h(q,J)-(Math.abs(q)<=a+10&&Math.abs(J)<=a+10?9:0),a,0)],[ie,z]=await Promise.all([ci("clouds_a.webp",{srgb:!1}),ci("clouds_b.webp",{srgb:!1})]);e();let j=Gi(o.length,{iP:4,iD:2}),X=new dt(j.g,qt("varying vec2 vU,vS; varying vec3 vL; varying float vA;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); vP=q+(r*position.x+o*position.y)*iP.w; vec2 u=position.xy*vec2(iD.y,-1.)*.985+.5; vU=(vec2(mod(iD.x,4.),floor(iD.x/4.))+u)/vec2(4.,2.); vL=vec3(dot(uSun,r)*iD.y,dot(uSun,o),dot(uSun,f)); float d=length(q); vA=smoothstep(iP.w*.10,iP.w*.55,d);","vec4 a=texture2D(uA,vU); al=a.a*vA; if(al<.006) discard; vec3 b=texture2D(uB,vU).rgb; vec3 w=vL*vL; float s=w.x*(vL.x>0.?a.r:a.g)+w.y*(vL.y>0.?a.b:b.r)+w.z*(vL.z>0.?b.g:b.b); vec3 d=normalize(vP); float fw=pow(max(dot(d,uSun),0.),6.); c=vec3(1.62,1.46,1.24)*s*(1.+fw*.8*(1.-a.a))+vec3(.30,.38,.52)*(a.b*.75+.25)+vec3(.13,.14,.11)*b.r; c=air(c,vP);",{blend:Pn,vdef:"attribute vec4 iP; attribute vec2 iD; uniform vec3 uSun;",def:"uniform sampler2D uA,uB;",u:{uA:{value:ie},uB:{value:z}},end:Wi}));X.frustumCulled=!1,X.renderOrder=2,i.add(X);let re=0,_e=new yi,ye=new tt,ae=new Li,W={h,C:o,share:1,clouds:X,photo(){let $=Object.assign(document.createElement("canvas"),{width:720,height:720}),xe=$.getContext("2d"),le=(ut,Xe)=>[(ut- -11200)/17200*720,(Xe- -11600)/17200*720],ve=I/17200*720;for(let[ut,Xe,at]of[[A,-I,-I],[m,0,-I],[E,-I,0],[b,0,0]])xe.drawImage(ut.image,...le(Xe,at),ve+1,ve+1);xe.globalCompositeOperation="saturation",xe.fillStyle="#777",xe.globalAlpha=.75,xe.fillRect(0,0,720,720),xe.globalAlpha=.55,xe.globalCompositeOperation="soft-light",xe.fillStyle="#ffe9b8",xe.fillRect(0,0,720,720),xe.globalAlpha=.26,xe.globalCompositeOperation="screen",xe.fillStyle="#e8d6a8",xe.fillRect(0,0,720,720),xe.globalAlpha=1,xe.globalCompositeOperation="source-over";let Se=le(-9200,-9900),De=le(Ti.x,Ti.z);return xe.strokeStyle="#c3240f",xe.lineWidth=9,xe.lineCap="round",xe.setLineDash([26,20]),xe.beginPath(),xe.moveTo(...Se),xe.lineTo(De[0]-40,De[1]-43),xe.stroke(),xe.setLineDash([]),xe.lineWidth=10,xe.beginPath(),xe.ellipse(De[0],De[1],50,44,.3,.2,6.6),xe.stroke(),xe.save(),xe.translate(Se[0]+30,Se[1]+32),xe.rotate(Math.atan2(De[1]-Se[1],De[0]-Se[0])),xe.fillStyle="#c3240f",xe.fillRect(-9,-48,18,96),xe.fillRect(-44,-8,84,16),xe.fillRect(-46,-20,13,40),xe.restore(),{c:$,a:Se,b:De,N:720}},inside(q){let J=0;for(let he of o){let D=q.x-he.x,$=q.z-he.z,xe=he.s*.33;if(Math.abs(D)>xe||Math.abs($)>xe)continue;let le=(q.y-he.y+he.s*.02)*1.35,ve=Math.hypot(D,le,$)/xe;ve<1&&(J=Math.max(J,Math.min(1,(1-ve)*2.6)))}return J},update(q,J,he){ye.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),_e.setFromProjectionMatrix(ye);for(let $ of ee)ae.center.copy($.box[0]).sub(J),ae.radius=$.box[1],$.visible=he.isXR?!0:_e.intersectsSphere(ae);if(p.position.set(0,0,0),re-- >0)return;re=6;for(let $ of o)$.d=($.x-J.x)**2+($.y-J.y)**2+($.z-J.z)**2;o.sort(($,xe)=>xe.d-$.d);let D=0;for(let $ of o)W.share<1&&($.id*37+Math.round($.s))%100>W.share*100||(j.iP.setXYZW(D,$.x,$.y,$.z,$.s),j.iD.setXY(D++,$.id,$.m));j.g.instanceCount=D,j.iP.needsUpdate=j.iD.needsUpdate=!0}};return W}var yt={p51:{props:[[0,-.2,-2.91,1.42]],eye:[0,.52,.7],name:"\u05DE\u05D5\u05E1\u05D8\u05E0\u05D2 P-51",max:190,roll:1.75,turn:.92,hull:100,rockets:6,guns:[[-2.45,-.95,-1.2],[-2.2,-.95,-1.2],[2.2,-.95,-1.2],[2.45,-.95,-1.2]],note:"\u05D4\u05DE\u05D4\u05D9\u05E8 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#16181a"},spit:{props:[[0,2.03,-4.33,1.55]],eye:[0,2.72,.02],name:"\u05E1\u05E4\u05D9\u05D8\u05E4\u05D9\u05D9\u05E8",max:172,roll:2.25,turn:1.12,hull:85,rockets:4,guns:[[-2.1,-.95,-2.2],[2.1,-.95,-2.2],[-3.1,-.9,-1.4],[3.1,-.9,-1.4]],note:"\u05D4\u05D6\u05E8\u05D9\u05D6 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#1a1613"},f6f:{props:[[0,2.43,-3.68,1.98]],eye:[0,3.6,.16],name:"\u05D4\u05DC\u05E7\u05D8 F6F",max:160,roll:1.5,turn:.86,hull:150,rockets:8,guns:[[-2.6,-1.35,-1.4],[-2.3,-1.35,-1.4],[2.3,-1.35,-1.4],[2.6,-1.35,-1.4]],note:"\u05D4\u05D7\u05D6\u05E7 \u05D1\u05D9\u05D5\u05EA\u05E8, 8 \u05E8\u05E7\u05D8\u05D5\u05EA",blade:"#121314"},fw:{props:[[0,.19,-2.55,1.65]],eng:[[0,.2,-2]],span:5.25,len:[-2.6,5],hits:[[0,.35,.9,.75,.85,3.6,"body"],[0,-.1,-.2,5.1,.4,1.1,"wing"]],mid:[0,.2,.5],hp:28},bf:{props:[[0,1.87,-3.47,1.5]],eng:[[0,1.9,-2.6]],span:4.96,len:[-3.8,4.9],hits:[[0,2,.2,.7,.85,4,"body"],[0,1.65,-.7,4.9,.4,1.1,"wing"]],mid:[0,1.9,0],hp:24},he:{props:[[-2.71,-.46,-7.72,1.68],[2.63,-.46,-7.72,1.68]],eng:[[-2.7,-.4,-6],[2.65,-.4,-6]],span:11.3,len:[-8.8,8.2],hits:[[-2.7,-.4,-5.6,.95,.95,2.1,"e0"],[2.65,-.4,-5.6,.95,.95,2.1,"e1"],[0,.5,0,1.05,1.35,8.3,"body"],[-6.2,.1,-3.6,5.2,.5,1.9,"w0"],[6.2,.1,-3.6,5.2,.5,1.9,"w1"]],mid:[0,.2,0],guns:[[0,2.1,-.4],[0,-1.3,0]]},ju:{props:[[-2.69,-.2,-5.98,1.84],[2.69,-.2,-5.98,1.84]],eng:[[-2.7,-.1,-4.6],[2.7,-.1,-4.6]],span:10,len:[-6.7,7.8],hits:[[-2.7,-.15,-4,.95,.95,2.2,"e0"],[2.7,-.15,-4,.95,.95,2.2,"e1"],[0,.3,.5,1,1.2,7.2,"body"],[-5.8,.2,-1.6,4.6,.5,2,"w0"],[5.8,.2,-1.6,4.6,.5,2,"w1"]],mid:[0,.2,0],guns:[[0,1.4,-3],[0,-1,-3]]}},gh=i=>`vec4 q=texture2D(uA,vU); vec3 t=q.rgb; vec3 n=normalize(gl_FrontFacing?vN:-vN); float g=vM.y, n1=ns(vL*3.1), n2=ns(vL*vec3(21.,21.,7.)); t*=.90+.2*n1; t=mix(t,t*.72,smoothstep(.62,.9,n2)*.5); float soot=vD.y*smoothstep(1.4,.2,abs(vS))*(.55+.45*n1); t=mix(t,vec3(.012),clamp(soot,0.,.93)); float bright=dot(t,vec3(.33)); ${i?"float olive=smoothstep(.25,.5,vD.w+uUp)*smoothstep(.42,.36,abs(vL.x))*step(vL.z,uZ); t=mix(t,vec3(.062,.068,.034)*(.75+.5*n1),olive*.96);":""} float ro=mix(${i?".42,.55":".40,.52"},n2); vec3 f0=vec3(.045)+t*smoothstep(.45,.75,bright)*.25; if(g>.5){ t=vec3(.02,.03,.035); ro=.08; f0=vec3(.16); } c=lit(vP,n,t,ro,f0,vA,1.)+vec3(1.,.8,.5)*vD.z; ${i?"":"c=air(c,vP);"}`;async function xh(i,e){let t={},n={};await Promise.all(Object.keys(yt).map(async f=>{t[f]=await ci(f+".webp",{size:ln&&f in{p51:1,spit:1,f6f:1}?1024:0}),e()}));let s="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; float part=floor(mat.x*255.+.5); vM=vec2(part,mat.y); vD=dm; vS=uE.y>.5?min(abs(position.x-uE.x),abs(position.x+uE.x))+max(0.,uE.z-position.z)*.2:position.x*1.5;",r="float br=floor(dm.x+.5); bool off=dm.w>.5?abs(part-dm.w)>.5:((part>.5&&part<1.5&&mod(br,2.)>.5)||(part>1.5&&br>1.5)); if(off) gl_Position=vec4(2.,2.,2.,0.);",a={};for(let f of Object.keys(yt)){let y=yt[f],T={uA:{value:t[f]},uE:{value:pe(y.eng?.length===2?2.7:0,y.eng?.length===2?1:0,y.eng?.[0][2]||0)}};a[f]=["","_low"].map(w=>{let A=ds(f+w,!0),b=14,m={};for(let L of["r0","r1","r2","dm"])m[L]=new _i(new Float32Array(b*4),4),m[L].setUsage(Vi),A.setAttribute(L,m[L]);A.instanceCount=0;let E=new dt(A,qt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",s,gh(!1),{side:Wt,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm; uniform vec3 uE;",def:"uniform sampler2D uA;",u:T,vend:r}));return E.frustumCulled=!1,E.renderOrder=-6,i.add(E),{g:A,t:m,m:E,n:0,N:b}})}let l=Gi(48,{r0:4,r1:4,r2:4,col:4}),c=new dt(l.g,qt("varying vec2 vU; varying vec4 vC;","mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position*2.,1.)).xyz; vU=position.xy*2.; vC=col;","float r=length(vU); if(r>1.||r<.07) discard; float a=atan(vU.y,vU.x); float b=.5+.5*cos(a*3.+vC.w); float w=mix(.075,.26,pow(b,3.)*(.5+.5*sin(uT*2.1+vC.w))); w*=smoothstep(1.,.96,r)*(.55+.45*smoothstep(.95,.2,r)); vec3 v=normalize(vP); c=mix(vC.rgb,vec3(.85,.62,.06),smoothstep(.90,.92,r)); c=c*(vec3(.5,.6,.75)+SC*.5)+SC*.35*pow(abs(sin(a+uT*.7)),40.)*.35; al=w; c=air(c,vP);",{blend:En,side:Wt,vdef:"attribute vec4 r0,r1,r2,col;"}));c.frustumCulled=!1,c.renderOrder=4,i.add(c);let h=0,p=new tt,d=pe(1,1,1),o=pe(),v=new tt,_=(f,y,T)=>{let w=T.elements;f.r0.setXYZW(y,w[0],w[4],w[8],w[12]),f.r1.setXYZW(y,w[1],w[5],w[9],w[13]),f.r2.setXYZW(y,w[2],w[6],w[10],w[14])},M=new lt("#1a1a1a"),x={};for(let f of["p51","spit","f6f"]){let y=new dt(ds(f+"_own"),qt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=vec4(0.,uSoot*smoothstep(1.2,-2.5,position.z),0.,nor.y); vS=position.x*.8;",gh(!0),{vdef:"attribute vec4 nor,mat; uniform float uSoot;",def:"uniform sampler2D uA; uniform float uUp,uZ;",u:{uA:{value:t[f]},uSoot:{value:0},uUp:{value:0},uZ:{value:f==="p51"?0:-99}}}));y.frustumCulled=!1,y.visible=!1,y.matrixAutoUpdate=!1,y.renderOrder=-19,i.add(y),x[f]=y}return{own:x,map:t,photos(f){let y={},A=new dn(640,380,{samples:4}),b=new Zn,m=new cn(17,640/380,1,200),E=new Uint8Array(640*380*4),L=new lt,R=f.getClearAlpha();f.getClearColor(L);let N=pe(),O=new Rt().setFromEuler(new bn(.85,-2.45,.12,"YXZ")),I=zn.uO.value.clone();zn.uO.value.set(0,0,0);for(let V of["p51","spit","f6f"]){let ee=pe(...yt[V].props[0].slice(0,2),.8).applyQuaternion(O);this.begin(),this.put(V,pe(0,0,V==="f6f"?-29:-26).sub(ee),O,N,{fine:!0}),this.end();let ie=[a[V][0].m,c];for(let re of ie)b.add(re);f.setRenderTarget(A),f.setClearColor(0,0),f.clear(),f.render(b,m),f.readRenderTargetPixels(A,0,0,640,380,E);for(let re of ie)i.add(re);let z=Object.assign(document.createElement("canvas"),{width:640,height:380}),j=z.getContext("2d"),X=j.createImageData(640,380);for(let re=0;re<380;re++)X.data.set(E.subarray((379-re)*640*4,(380-re)*640*4),re*640*4);for(let re=0;re<X.data.length;re++)re%4<3&&(X.data[re]=255*(X.data[re]/255)**.72);j.putImageData(X,0,0),y[V]=z}return f.setRenderTarget(null),f.setClearColor(L,R),zn.uO.value.copy(I),A.dispose(),y},begin(){for(let f in a)for(let y of a[f])y.n=0;h=0},put(f,y,T,w,A={}){o.copy(y).sub(w);let b=o.length(),m=a[f][b<(ln?260:480)||A.fine?0:1];m.n>=m.N||(p.compose(o,T,d),_(m.t,m.n,p),m.t.dm.setXYZW(m.n++,A.broken||0,A.soot||0,A.flash||0,A.only||0),A.only||yt[f].props.forEach((E,L)=>{A.dead?.[L]||h>=48||(v.makeScale(E[3],E[3],E[3]).setPosition(E[0],E[1],E[2]).premultiply(p),_(l,h,v),l.col.setXYZW(h++,.03,.03,.03,(y.x*.01+L*2)%6))}))},spin(f,y){let T=yt[f].props[0];v.makeScale(T[3],T[3],T[3]).setPosition(T[0],T[1],T[2]-.02).premultiply(y),h<48&&(_(l,h,v),l.col.setXYZW(h++,.02,.02,.02,1))},end(){for(let f in a)for(let y of a[f]){y.g.instanceCount=y.n,y.m.visible=y.n>0;for(let T in y.t)y.t[T].needsUpdate=!0}l.g.instanceCount=h;for(let f of["r0","r1","r2","col"])l[f].needsUpdate=!0}}}var qi=(i,e,t="")=>i.font=`${t} ${e}px Secular, sans-serif`,lg=()=>{let i=document.createElement("canvas");i.width=i.height=2048;let e=i.getContext("2d"),t=512;e.fillStyle="#0b0c0d",e.fillRect(0,0,2048,2048),e.textAlign="center",e.textBaseline="middle";let n="#dfe6c4",s=(a,l)=>{let c=a%4*t+t/2,h=Math.floor(a/4)*t+t/2;e.save(),e.translate(c,h);let p=e.createRadialGradient(0,-60,30,0,0,260);p.addColorStop(0,"#1b1d1f"),p.addColorStop(1,"#0a0b0c"),e.fillStyle=p,e.beginPath(),e.arc(0,0,254,0,7),e.fill();let{a0:d=-135,a1:o=135,n:v=10,sub:_=5,from:M=0,by:x=1,size:f=52,bands:y=[],name:T="",unit:w=""}=l;for(let[A,b,m]of y){e.strokeStyle=m,e.lineWidth=14,e.beginPath();let E=L=>(d+(o-d)*L-90)*Math.PI/180;e.arc(0,0,238,E(A),E(b)),e.stroke()}e.strokeStyle=n;for(let A=0;A<=v*_&&!(l.full&&A===v*_);A++){let b=(d+(o-d)*A/(v*_))*Math.PI/180,m=A%_===0;e.lineWidth=m?9:4,e.beginPath(),e.moveTo(Math.sin(b)*244,-Math.cos(b)*244),e.lineTo(Math.sin(b)*(m?204:222),-Math.cos(b)*(m?204:222)),e.stroke(),m&&!(l.skip&&A/_%2)&&(e.fillStyle=n,qi(e,f),e.fillText(String(Math.round((M+x*A/_)*10)/10),Math.sin(b)*160,-Math.cos(b)*160+4))}e.fillStyle="#b8bda5",qi(e,32),e.fillText(T,0,l.ny??78),qi(e,25),e.fillText(w,0,(l.ny??78)+36),l.more?.(),e.restore()};s(0,{a0:-150,a1:150,n:8,from:0,by:100,size:46,name:"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",unit:"\u05E7\u05DE\u05F4\u05E9",bands:[[.75,1,"#a5281c"],[.2,.6,"#3f7d46"]]}),s(1,{a0:0,a1:360,n:10,sub:5,full:1,name:"\u05D2\u05D5\u05D1\u05D4",unit:"\xD7100 \u05DE\u05F3",ny:66}),s(3,{a0:-170,a1:170,n:8,sub:4,from:-40,by:10,size:40,name:"\u05D8\u05D9\u05E4\u05D5\u05E1",unit:"\u05DE\u05F3 \u05DC\u05E9\u05E0\u05D9\u05D9\u05D4",ny:56}),s(4,{a0:-40,a1:40,n:2,sub:2,from:0,by:0,size:1,name:"",more(){e.fillStyle="#d9dcc8",e.strokeStyle="#d9dcc8",e.lineWidth=6,e.strokeRect(-120,96,240,50),qi(e,40),e.fillText("L",-170,-60),e.fillText("R",170,-60),qi(e,28),e.fillText("\u05E4\u05E0\u05D9\u05D9\u05D4",0,30)}}),s(6,{n:6,from:10,by:10,name:"\u05DC\u05D7\u05E5",unit:"\u05D0\u05D9\u05E0\u05E5\u05F3",bands:[[.55,.8,"#3f7d46"],[.9,1,"#a5281c"]]}),s(7,{n:5,from:0,by:10,name:"\u05E1\u05DC\u05F4\u05D3",unit:"\xD7100",bands:[[.4,.6,"#3f7d46"]]}),s(8,{n:4,from:0,by:40,size:62,name:"\u05DE\u05D9\u05DD",unit:"\xB0C",bands:[[.6,.78,"#3f7d46"],[.85,1,"#a5281c"]]}),s(9,{n:4,from:0,by:25,size:62,name:"\u05E9\u05DE\u05DF",unit:"",bands:[[.5,.8,"#3f7d46"]]}),s(10,{n:4,sub:2,from:0,by:25,size:62,name:"\u05D3\u05DC\u05E7",unit:"%"}),s(11,{a0:0,a1:360,n:12,full:1,skip:1,size:58,name:"",unit:""});{e.save(),e.translate(t*1.5,t*1.5),e.fillStyle="#101214",e.beginPath(),e.arc(0,0,254,0,7),e.fill(),e.strokeStyle=e.fillStyle=n;for(let a=0;a<72;a++){let l=a*5*Math.PI/180;e.save(),e.rotate(l),e.lineWidth=a%2?4:7,e.beginPath(),e.moveTo(0,-244),e.lineTo(0,a%2?-226:-212),e.stroke(),a%6===0&&(qi(e,a%18?46:66),e.fillText(["N","3","6","E","12","15","S","21","24","W","30","33"][a/6],0,-172)),e.restore()}e.restore()}["GUNS","SIGHT","PITOT","FUEL","LIGHTS","RADIO","PUMP","ROCKETS"].forEach((a,l)=>{e.fillStyle="#111",e.fillRect(1024+l%4*256,1536+Math.floor(l/4)*64,256,64),e.fillStyle="#d6d2bd",qi(e,44),e.fillText(a,1152+l%4*256,1570+Math.floor(l/4)*64)}),["THROTTLE","ELECTRIC"].forEach((a,l)=>{let c=1024+l*512;e.fillStyle="#16171a",e.fillRect(c,1664,512,128),e.strokeStyle="#8d897d",e.lineWidth=5,e.strokeRect(c+12,1676,488,104),e.fillStyle="#d6d2bd",qi(e,62),e.fillText(a,c+256,1732)});let r=new Di(i);return r.flipY=!1,r.colorSpace=$t,r.anisotropy=8,r},Zs=(i,e,t,n={})=>{let s=Object.assign(document.createElement("canvas"),{width:t,height:Math.round(t*e/i)}),r=s.getContext("2d"),a=new Di(s);a.colorSpace=$t,a.anisotropy=8;let l=new dt(new Tn(i,e),new tn({transparent:!0,depthTest:n.test??!1,depthWrite:!1,uniforms:{t:{value:a},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float a; varying vec2 u; void main(){ vec4 c=texture2D(t,u); c.rgb=mix(c.rgb*12.92,1.055*pow(c.rgb,vec3(.41667))-.055,step(.0031308,c.rgb)); gl_FragColor=vec4(c.rgb,c.a*a); }"})),c="";return l.draw=(h,p)=>{h=String(h),h!==c&&(c=h,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,s.width,s.height),r.direction="rtl",r.textAlign="center",r.textBaseline="middle",p(r,s.width,s.height),a.needsUpdate=!0)},l.cv=s,l},Wo={p51:{in:"#5d6a3c",out:"#aeb2ae"},spit:{in:"#6d7f68",out:"#54452f"},f6f:{in:"#4d5b3a",out:"#22344a"}};async function vh(i,e){let t=new Yn;t.matrixAutoUpdate=!1,i.add(t);let n=lg(),s=ln?1024:2048,r=new dn(s,s,{depthBuffer:!0,format:wr,type:Sn});r.depthTexture=new Jn(s,s,In),r.depthTexture.compareFunction=Dr,r.depthTexture.magFilter=r.depthTexture.minFilter=un;let a={uM:{value:new tt},uSh:{value:r.depthTexture},uShM:{value:new tt},uF:{value:n},uN:{value:Array.from({length:12},()=>new ht)},uAtt:{value:new ht},uIn:{value:new lt(Wo.p51.in)},uOut:{value:new lt(Wo.p51.out)},uFlash:{value:0},uWarn:{value:new ht}},l="varying vec3 vN,vL; varying vec2 vU; varying vec4 vM; varying float vA;",c="vec4 l=modelMatrix*vec4(position,1.); vL=l.xyz; vP=(uM*l).xyz; vN=mat3(uM)*mat3(modelMatrix)*nor.xyz; vU=uv; vM=mat; vA=nor.w;",h=`vec3 n=normalize(gl_FrontFacing?vN:-vN); float k=floor(vM.a*255.+.5); vec3 t=vM.rgb*vM.rgb; float ro=.6; vec3 f0=vec3(.035); float g1=ns(vL*17.), g2=ns(vL*90.), g3=${ln?"fract(sin(dot(floor(vL.xy*420.),vec2(12.9,78.2)))*43758.5)*.4+.3":"ns(vL*420.)"};
    if(k==5.) { t=uIn*(.86+.24*g1); ro=.62; } if(k==7.) { t=uOut*(.8+.24*g1); ro=.5; }
    if(k==0.||k==5.||k==7.){ float w=smoothstep(.70,.86,g2*.55+g1*.5)*.75; t=mix(t,vec3(.34,.34,.32),w); ro=mix(ro,.36,w); f0=mix(f0,vec3(.4),w); t*=.93+.12*g3; }
    if(k==1.){ ${ln?"n=normalize(n+(vec3(g2,g3,g1)-.5)*.2);":"n=normalize(n+(vec3(ns(vL*900.),ns(vL*900.+7.),ns(vL*900.+13.))-.5)*.35);"} t*=.85+.4*g2; ro=.55; f0=vec3(.04); } if(k==2.){ f0=t*.85; t*=.25; ro=.30+.2*g2; } if(k==3.){ t*=.7+.55*g1*g2+.2*g3; ro=.5+.2*g1; }
    vec3 em=vec3(0.); if(k==6.){ float on=vM.r>vM.g?uWarn.x:uWarn.y; em=t*on*4.; ro=.15; }
    vec4 q=uShM*vec4(vL,1.); vec3 s=q.xyz*.5+.5; float nl=dot(n,uSun), sh=1.; if(s.x>.001&&s.x<.999&&s.y>.001&&s.y<.999&&s.z<1.){ float b=.0016+.0022*(1.-clamp(nl,0.,1.)), e=${(1.1/(ln?1024:2048)).toFixed(6)}; sh=(texture(uSh,vec3(s.xy+vec2(-e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(-e,e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,e),s.z-b)))*.25; }
    if(k==4.){ vec2 u2=vU; vec2 cell=floor(vU*4.); float id=cell.y*4.+cell.x; vec2 p=(fract(vU*4.)*2.-1.)*vec2(1.,-1.); float r=length(p); vec3 lum=vec3(.86,.88,.72);
      if(cell.y<2.5){ if(id==5.){ float a=-uN[5].x, cs=cos(a), sn=sin(a); vec2 w=mat2(cs,sn,-sn,cs)*p; u2=(cell+(w*vec2(1.,-1.)*.5+.5))*.25; } t=textureGrad(uF,u2,dFdx(vU),dFdy(vU)).rgb;
        if(id==2.){ float cs=cos(uAtt.y), sn=sin(uAtt.y); vec2 w=mat2(cs,-sn,sn,cs)*p; float y=w.y+uAtt.x*.95; float aa=fwidth(y); t=mix(vec3(.13,.075,.035),vec3(.10,.24,.42),smoothstep(-aa,aa,y)); t=mix(t,lum,smoothstep(.016+aa,.016,abs(y))); for(int i=-2;i<3;i++) if(i!=0) t=mix(t,lum,smoothstep(.01+aa,.01,abs(y-float(i)*.22))*step(abs(w.x),.24)); t=mix(t,vec3(1.,.72,.1),smoothstep(.03,.02,abs(p.y))*step(.12,abs(p.x))*step(abs(p.x),.55)); t=mix(t,vec3(1.,.72,.1),smoothstep(.055,.045,r)); t*=smoothstep(1.,.93,r); }
        else { vec2 N; for(int i=0;i<12;i++) if(float(i)==id) N=uN[i]; float aa=fwidth(p.x)*1.2; if(id==5.){ t=mix(t,vec3(1.,.72,.1),smoothstep(.03+aa,.03,abs(p.x))*step(.35,p.y)); } else { vec2 d=vec2(sin(N.x),cos(N.x)); float al2=dot(p,d), w=abs(dot(p,vec2(d.y,-d.x))); float wd=mix(.055,.014,clamp(al2/.86,0.,1.)); if(id==1.||id==11.){ vec2 e=vec2(sin(N.y),cos(N.y)); float a2=dot(p,e), w2=abs(dot(p,vec2(e.y,-e.x))); t=mix(t,lum,smoothstep(.07+aa,.07,w2)*step(0.,a2)*step(a2,.5)); } float nd=smoothstep(wd+aa,wd,w)*step(-.2,al2)*step(al2,.88); t*=1.-.5*smoothstep(wd*2.+.05,wd,abs(dot(p-vec2(.03,-.04),vec2(d.y,-d.x))))*step(-.2,al2)*step(al2,.88); t=mix(t,lum,nd); t=mix(t,vec3(.02),smoothstep(.095+aa,.095,r)); if(id==4.){ vec2 bq=p-vec2(N.y,-.47+N.y*N.y*.3); t=mix(t,vec3(.03),smoothstep(.09,.08,length(bq))); t+=.3*smoothstep(.04,.0,length(bq-vec2(-.02,.03))); } } }
        em=t*.10; ro=.06; f0=vec3(.05); t*=.8; } else { t=texture2D(uF,vU).rgb; ro=.5; } }
    c=lit(vP,n,t,ro,f0*(k==4.?1.:vA*vA),vA*.72,sh*smoothstep(-.02,.12,nl))+em+t*vec3(1.,.62,.25)*uFlash*smoothstep(.2,-.9,vL.z)*max(0.,n.y*.5+.6)*1.6; c=mix(c,vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.08,1.,.86),smoothstep(-.34,-.75,vL.y)*(k==5.?.25:.8));`,p=qt(l,c,h,{side:Wt,prec:`precision highp sampler2DShadow; uniform sampler2DShadow uSh;
`,vdef:"attribute vec4 nor,mat; uniform mat4 uM;",def:"uniform sampler2D uF; uniform mat4 uShM; uniform vec2 uN[12]; uniform vec2 uAtt,uWarn; uniform vec3 uIn,uOut; uniform float uFlash;",u:a}),d=z=>{let j=new dt(ds(z),p);return j.frustumCulled=!1,j.visible=!0,j.renderOrder=-20,i.add(j),j},o=d("cab"),v={p51:d("cab_p51"),spit:d("cab_spit"),f6f:d("cab_f6f")},_={a:d("cab_stick"),b:d("cab_spade")},M=d("cab_lever");M.position.set(-.327,-.56,-.36);for(let z in _)_[z].position.set(0,-.93,-.3);let x=new tn({side:Wt,uniforms:{m:a.uShM},vertexShader:"uniform mat4 m; void main(){ gl_Position=m*modelMatrix*vec4(position,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),f=new Zn,y=[o,v.p51,v.spit,v.f6f,_.a,_.b,M].map(z=>{let j=new dt(z.geometry,x);return j.frustumCulled=!1,j.matrixAutoUpdate=!1,f.add(j),[z,j]}),T=new Hs(-1.05,1.05,1.05,-1.05,.1,4),w=pe(),A=new Rt,b=new rs,m=new kt;{let z=[-.13,-.262,-1.06],j=[.13,-.262,-1.06],X=[.13,.165,-.66],re=[-.13,.165,-.66],_e=[-.372,-.36,-.5],ye=[.372,-.36,-.5],ae=[-.2,.2,-.5],W=[.2,.2,-.5],q=[[z,j,X],[z,X,re],[_e,z,re],[_e,re,ae],[j,ye,W],[j,W,X]];m.setAttribute("position",new St(q.flat(2),3)),m.computeVertexNormals()}let E=Array.from({length:6},()=>new Lt(0,0,0,0)),L=new dt(m,qt("varying vec3 vN,vL;","vL=position; vP=(uM*vec4(position,1.)).xyz; vN=mat3(uM)*normal;","vec3 v=normalize(vP), n=normalize(vN); if(dot(n,v)>0.) n=-n; float s=max(dot(v,uSun),0.); float f=.02+.4*pow(1.-abs(dot(n,v)),4.); float scr=smoothstep(.80,.98,ns(vL*vec3(240.,14.,14.)))*pow(s,3.)*.5+pow(s,24.)*.10*(.6+.8*ns(vL*60.)); c=sky(reflect(v,n))*f+SC*scr*.5; al=f*.5+scr*.10; for(int i=0;i<6;i++){ vec4 h=uH[i]; if(h.w<.5) continue; vec2 q=(vL-h.xyz).xy*vec2(1.,1.35); float r=length(q), a=atan(q.y,q.x); float ray=pow(abs(sin(a*4.5+h.w*7.+sin(r*90.+h.w)*.10)),26.)*smoothstep(.075,.01,r)+pow(abs(sin(a*7.+h.w*3.)),40.)*smoothstep(.045,.01,r); float ring=smoothstep(.0016,.0,abs(r-.020-.004*sin(a*5.+h.w)))*.7; float hole=smoothstep(.0085,.0065,r), rim=smoothstep(.016,.008,r); float k=clamp(ray*.5+ring+rim*.8,0.,1.); c=mix(c,vec3(.75,.85,.95)*(.5+s),k); al=max(al,k*.75); c=mix(c,vec3(.02),hole); al=mix(al,.35,hole); }",{side:Wt,blend:Pn,vdef:"uniform mat4 uM;",def:"uniform vec4 uH[6];",u:{uM:a.uM,uH:{value:E}},end:Wi}));L.frustumCulled=!1,L.renderOrder=8,i.add(L);let R=0,N={uM:a.uM,uI:{value:new tt},uOn:{value:1},uHit:{value:0}},O=new dt(new Tn(.118,.135),qt("varying vec3 vL; varying vec2 vU;","vL=(modelMatrix*vec4(position,1.)).xyz; vP=(uM*vec4(vL,1.)).xyz; vU=uv;","vec3 e=(uI*vec4(cameraPosition,1.)).xyz, d=normalize(vL-e); vec2 q=d.xy/-d.z; float r=length(q), w=fwidth(q.x)*.9+.0004; float a=atan(q.y,q.x); float k=smoothstep(w,0.,abs(r-.052))*step(.18,abs(sin(a*2.)))+smoothstep(w*1.9+.0008,w*.6,r)+smoothstep(w,0.,abs(q.y))*step(.058,abs(q.x))*step(abs(q.x),.074)+smoothstep(w,0.,abs(q.x))*step(-.074,q.y)*step(q.y,-.058); vec3 am=mix(vec3(3.4,1.35,.18),vec3(4.,.25,.1),uHit); vec2 b=abs(vU-.5)*2.; float edge=smoothstep(.93,1.,max(b.x,b.y)); c=am*k*1.5+am*exp(-r*r*520.)*.03+vec3(.5,.6,.62)*edge*.5+sky(vec3(d.x,abs(d.y),d.z))*.03; al=clamp(k,0.,1.)*.5+edge*.35+.05;",{side:Wt,blend:Pn,vdef:"uniform mat4 uM;",def:"uniform mat4 uI; uniform float uHit;",u:N,end:Wi}));O.position.set(0,-.083,-.655),O.rotation.x=-.6,O.frustumCulled=!1,O.renderOrder=9,i.add(O);let I=[-1,1].map(z=>{let j=Zs(.152,.068,640,{test:!0});return j.position.set(z*.205,-.2025,-.6495),j.rotation.set(-.12,-z*.22,0,"YXZ"),j.renderOrder=3,t.add(j),j}),V="p51",ee=new tt,ie={u:a,cab:o,fr:v,stick:_,lever:M,words:I,glass:L,sight:N,G:t,get kind(){return V},dress(z){V=z;for(let j in v)v[j].visible=j===z;_.a.visible=z!=="spit",_.b.visible=z==="spit",a.uIn.value.set(Wo[z].in),a.uOut.value.set(Wo[z].out)},hole(){let z=E[R++%6],j=Math.random(),X=(Math.random()-.5)*.22;z.set(X,bt(-.24,.14,j),bt(-1.06,-.66,j),1+Math.random()*5)},whole(){for(let z of E)z.w=0;R=0},pose(z,j,X,re,_e){a.uM.value.copy(z),N.uI.value.copy(z).invert(),t.matrix.copy(z),t.matrixWorldNeedsUpdate=!0;for(let ye in _)_[ye].rotation.set(re*.24,0,-X*.3);M.rotation.x=bt(.55,-.6,_e)},shade(z){A.copy(z).invert(),w.copy(fs).applyQuaternion(A),T.position.copy(w).multiplyScalar(2).add(pe(0,-.35,-.25)),T.up.set(Math.abs(w.y)>.9?1:0,Math.abs(w.y)>.9?0:1,0),T.lookAt(0,-.35,-.25),T.updateMatrixWorld(!0),a.uShM.value.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse);for(let[re,_e]of y)_e.visible=re.visible,re.updateMatrixWorld(),_e.matrix.copy(re.matrixWorld),_e.matrixWorldNeedsUpdate=!0;let j=e.getRenderTarget(),X=e.xr.enabled;e.xr.enabled=!1,e.setRenderTarget(r),e.clear(),e.render(f,b),e.setRenderTarget(j),e.xr.enabled=X}};return ie.dress("p51"),ie}async function _h(i){let e=await ci("boom.webp",{srgb:!1,aniso:2}),t=ln||rn,n=160,s=Gi(n,{a0:3,a1:3,tc:4}),r=new dt(s.g,qt("varying vec2 vU; varying vec4 vC;","vec3 a=a0-uO,b=a1-uO, m=mix(a,b,position.y+.5), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=tc.w*(.020+length(m)*.0013); vP=m+s*position.x*w*2.+d*(position.y*w*.5); vU=position.xy*2.; vC=tc;","float x=abs(vU.x), y=vU.y*.5+.5; float core=smoothstep(.34,.06,x), glow=exp(-x*x*5.)*.35; float k=(core+glow)*smoothstep(0.,.35,y)*smoothstep(1.,.93,y)*smoothstep(5.,40.,length(vP)); c=mix(vC.rgb,vec3(1.,.95,.8),core*.65)*k*5.; al=k*.35;",{blend:Pn,vdef:"attribute vec3 a0,a1; attribute vec4 tc;",end:Wi.replace("gl_FragColor.a","1.")}));r.frustumCulled=!1,r.renderOrder=7,i.add(r);let a=t?210:420,l=Gi(a,{iP:4,iD:4,iC:4}),c=new dt(l.g,qt("varying vec2 vU; varying vec4 vD,vC; varying vec3 vL;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,.001),f)), o=cross(f,r); float cs=cos(iD.y),sn=sin(iD.y); vec2 p=mat2(cs,sn,-sn,cs)*position.xy; vP=q+(r*p.x+o*p.y)*iP.w; vU=position.xy*2.; vD=iD; vC=iC; vL=vec3(dot(uSun,r*cs+o*sn),dot(uSun,-r*sn+o*cs),dot(uSun,f));",`float l=length(vU); if(l>1.4||(vD.w<1.5&&l>1.)) discard;
    if(vD.w>2.5){ float g=max(0.,exp(-l*l*4.5)-.011); float k=pow(g,7.); c=(vC.rgb*g*g*1.1+mix(vC.rgb,vec3(1.,.95,.8),.6)*k*7.)*vD.z; al=0.; } else if(vD.w>1.5){ float f=clamp(vD.x,0.,.999)*63., i=floor(f); vec2 u=vec2(vU.x,-vU.y)*.49+.5; vec4 a=texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+u)*.125), b=texture2D(uB,(vec2(mod(i+1.,8.),floor((i+1.)/8.+.001))+u)*.125), t=mix(a,b,f-i); if(t.a<.01) discard; float g=t.g; c=mix(vec3(.05,.042,.036),vec3(.16,.15,.14),smoothstep(.2,.9,vD.x))*(SC*pow(t.r,1.35)*.62+vec3(.36,.47,.66)*t.b*.8)+vec3(pow(g,1.5)*11.,pow(g,2.1)*6.4,pow(g,3.8)*3.); al=t.a*vD.z; c=air(c,vP); }
    else { float n=ns(vec3(vU*1.9+vD.y*7.,vD.x*2.+vD.y))*.62+ns(vec3(vU*4.7+vD.y*3.,vD.x*3.))*.38; if(vD.w>.5){ float y=l; al=smoothstep(.12,.8,(1.-l)*1.1+(n-.5)*1.5)*vD.z; vec3 h=mix(vec3(3.2,.42,.04),vec3(9.,4.6,1.3),smoothstep(.35,.95,al*(1.2-vD.x*.8))); c=h*al; al*=.55; c/=max(al,.01); }
      else { al=smoothstep(.10,.78,(1.-l)*1.15+(n-.5)*1.05)*vD.z; if(al<.008) discard; vec3 nn=normalize(vec3(vU*1.1+(n-.5)*1.3,sqrt(max(0.,1.-l*l))+.25)); float d=clamp(dot(nn,vL)*.6+.45,0.,1.); c=vC.rgb*(SC*d*.55+vec3(.36,.47,.66)*.8)+vec3(1.4,.4,.08)*vC.a*smoothstep(.45,.0,l)*n; } c=air(c,vP); }`,{blend:Pn,vdef:"attribute vec4 iP,iD,iC; uniform vec3 uSun;",def:"uniform sampler2D uB;",u:{uB:{value:e}},end:"gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(1.))*(vD.w>2.5?1.:gl_FragColor.a);"}));c.frustumCulled=!1,c.renderOrder=6,i.add(c);let h=[],p=t?70:140,d=new Bi,o=new Ni(1,.06,.6).toNonIndexed();d.setAttribute("position",o.attributes.position),d.setAttribute("nor",o.attributes.normal);let v={};for(let ae of["r0","r1","r2"])v[ae]=new _i(new Float32Array(p*4),4),v[ae].setUsage(Vi),d.setAttribute(ae,v[ae]);d.instanceCount=0;let _=new dt(d,qt("varying vec3 vN;","vec4 q=vec4(position,1.); vP=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); vN=vec3(dot(r0.xyz,nor),dot(r1.xyz,nor),dot(r2.xyz,nor));","c=air(lit(vP,normalize(vN),vec3(.07,.075,.07),.4,vec3(.25),1.,1.),vP);",{vdef:"attribute vec3 nor; attribute vec4 r0,r1,r2;"}));_.frustumCulled=!1,i.add(_);let M=Array.from({length:p},()=>({t:0,p:pe(),v:pe(),q:new Rt,a:pe(),w:0,s:1,hot:0})),x=0,f=t?12:22,y=t?40:64,T=new kt,w=new It(new Float32Array(f*y*2*3),3),A=new It(new Float32Array(f*y*2*3),3),b=new It(new Float32Array(f*y*2*4),4),m=new It(new Float32Array(f*y*2*3),3),E=[];for(let ae=0;ae<f;ae++)for(let W=0;W+1<y;W++){let q=(ae*y+W)*2;E.push(q,q+1,q+2,q+2,q+1,q+3)}for(let[ae,W]of[["position",w],["dir",A],["rd",b],["rc",m]])W.setUsage(Vi),T.setAttribute(ae,W);T.setIndex(E);let L=new dt(T,qt("varying vec4 vD; varying vec3 vC;","vec3 q=position-uO; vec3 s=cross(normalize(dir),-normalize(q)); s/=max(length(s),.12); vP=q+s*rd.x*rd.y; vD=rd; vC=rc;","float n=ns(vec3(vD.x*1.6,vD.w*.09,1.))*.6+ns(vec3(vD.x*3.7,vD.w*.23,5.))*.4; float e=1.-abs(vD.x); al=smoothstep(.02,.75,e+(n-.5)*.95)*vD.z*smoothstep(5.,45.,length(vP)); if(al<.006) discard; float d=clamp(.55-vD.x*.0+(n-.5)*.7,0.,1.); c=vC*(SC*d*.6+vec3(.36,.47,.66)*.75); c=air(c,vP);",{side:Wt,blend:Pn,vdef:"attribute vec3 dir,rc; attribute vec4 rd;",end:Wi}));L.frustumCulled=!1,L.renderOrder=5,i.add(L);let R=Array.from({length:f},()=>({on:!1,k:[],used:!1,age:0})),N=t?34:60,O=Gi(N,{iS:4}),I={uV:{value:pe()},uK:{value:0}},V=new dt(O.g,qt("varying vec2 vU; varying float vA;","vec3 o=mod(iS.xyz*90.-uO,90.)-45.; vec3 d=normalize(uV+vec3(0.,0.,.001)); float L=length(uV)*.028; vec3 s=normalize(cross(d,-normalize(o+d*.01))); vP=o+d*(position.y*L)+s*position.x*(.010+.0011*length(o)); vU=position.xy*2.; float r=length(o); vA=smoothstep(4.,11.,r)*smoothstep(44.,26.,r)*iS.w*uK;","al=vA*(1.-vU.x*vU.x)*(1.-abs(vU.y)); if(al<.004) discard; c=vec3(.95,.97,1.);",{blend:En,vdef:"attribute vec4 iS; uniform vec3 uV; uniform float uK;",u:I}));for(let ae=0;ae<N;ae++)O.iS.setXYZW(ae,Math.random(),Math.random(),Math.random(),ze(.15,.5));O.g.instanceCount=N,V.frustumCulled=!1,V.renderOrder=4,i.add(V);let ee=[];{let ae=[],W=[],q=[],J=(ve,Se,De,ut,Xe)=>{let at=pe().crossVectors(pe().subVectors(Se,ve),pe().subVectors(De,ve)).normalize();for(let Fe of[ve,Se,De])ae.push(Fe.x,Fe.y,Fe.z),W.push(at.x,at.y,at.z),q.push(...ut)},D=(ve,Se)=>{let De=ve/18*6.2832,ut=Math.sin(Se*1.5)*3.7*(1-.05*Math.abs(Math.sin(De*18/2))*Se),Xe=Math.cos(Se*1.5)*2.7+5.4;return pe(Math.cos(De)*ut,Xe,Math.sin(De)*ut)};for(let ve=0;ve<18;ve++)for(let Se=0;Se<5;Se++){let De=ve%3?[.78,.76,.68]:[.66,.64,.56],ut=D(ve,Se/5+.02),Xe=D(ve+1,Se/5+.02),at=D(ve,(Se+1)/5),Fe=D(ve+1,(Se+1)/5);J(ut,Xe,at,De),J(Xe,Fe,at,De)}for(let ve=0;ve<18;ve+=2){let Se=D(ve,1),De=pe(-Se.z,0,Se.x).normalize().multiplyScalar(.018);J(Se.clone().add(De),Se.clone().sub(De),pe(ve<18/2?.16:-.16,.55,0),[.6,.58,.5])}let $=[[.21,.62,.15,0,0,0,.1],[.13,.15,.13,0,.44,0,0],[.08,.5,.09,-.12,-.52,.02,.12],[.08,.5,.09,.12,-.52,.05,-.1],[.07,.46,.07,-.23,.34,0,.35],[.07,.46,.07,.23,.34,0,-.35]];for(let[ve,Se,De,ut,Xe,at,Fe]of $){let Be=new xr(ve*.8,Se,3,8).rotateZ(Fe).translate(ut,Xe,at).toNonIndexed(),ft=Be.attributes.position;for(let it=0;it<ft.count;it+=3)J(...[0,1,2].map(pt=>pe(ft.getX(it+pt),ft.getY(it+pt),ft.getZ(it+pt))),Xe>.4&&ve>.1?[.12,.08,.05]:[.13,.13,.11])}let xe=new kt;xe.setAttribute("position",new St(ae,3)),xe.setAttribute("nor",new St(W,3)),xe.setAttribute("col",new St(q,3));let le=qt("varying vec3 vN,vC;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor; vC=col;","vec3 n=normalize(gl_FrontFacing?vN:-vN); c=lit(vP,n,vC,.8,vec3(.03),1.,1.); c+=vC*SC*max(0.,-dot(n,uSun))*.28; c=air(c,vP);",{side:Wt,vdef:"attribute vec3 nor,col;"});for(let ve=0;ve<8;ve++){let Se=new dt(xe,le);Se.visible=!1,Se.frustumCulled=!1,i.add(Se),ee.push({o:Se,t:0,p:pe(),v:pe(),s:0})}}let ie=new Fn,z=pe(),j=pe(),X=new Rt,re=new tt,_e=0,ye={begin(){_e=0},wind(ae,W){I.uV.value.copy(ae),I.uK.value=W},tracer(ae,W,q,J,he=1){_e>=n||(s.a0.setXYZ(_e,ae.x-W.x*q,ae.y-W.y*q,ae.z-W.z*q),s.a1.setXYZ(_e,ae.x,ae.y,ae.z),s.tc.setXYZW(_e++,J[0],J[1],J[2],he))},puff(ae,W,q,J,he,D={}){h.length>=a-1&&h.shift(),h.push({p:ae.clone(),v:W?W.clone():pe(),s0:q,s1:J,life:he,t:0,a:D.a??.6,r:ze(0,6.28),k:D.kind||0,c:D.c||[.05,.047,.045],hot:D.hot||0,up:D.up||0,drag:D.drag??.8,fix:D.fix})},glow(ae,W,q,J=1,he=.07){ye.puff(ae,null,W,W*.6,he,{kind:3,c:q,a:J})},chunk(ae,W,q,J=.4,he=18){for(let D=0;D<q;D++){let $=M[x++%p];$.t=ze(2,5),$.p.copy(ae),$.v.copy(W).multiplyScalar(ze(.7,1)).add(z.randomDirection().multiplyScalar(ze(.2,1)*he)),$.a.randomDirection(),$.w=ze(4,16),$.s=J*ze(.35,1.4),$.hot=Math.random()<.2?1:0}},spark(ae,W,q=3){for(let J=0;J<q;J++)ye.puff(ae,z.randomDirection().multiplyScalar(ze(8,26)).add(W),ze(.5,1),.15,ze(.1,.28),{kind:3,c:[1,.62,.2],a:.8,drag:2});ye.glow(ae,ze(2,3.4),[1,.72,.32],.9,.06),Math.random()<.5&&ye.puff(ae,W,.5,ze(2,3.4),.5,{c:[.16,.16,.16],a:.4})},boom(ae,W,q=1){let J=j.copy(W).multiplyScalar(.45).clone();ye.puff(ae,J,17*q,30*q,2.6+q*.5,{kind:2,a:1,drag:.9}),ye.puff(ae,J,11*q,20*q,1.8,{kind:2,a:1,drag:1}),ye.L[ye.L.length-1].p.add(z.randomDirection().multiplyScalar(5*q)),ye.glow(ae,95*q,[1,.66,.32],1,.16),ye.glow(ae,34*q,[1,.9,.7],1,.11);for(let he=0;he<6*q;he++)ye.puff(ae,z.randomDirection().multiplyScalar(ze(12,34)*q).add(J),ze(2,4)*q,ze(8,15)*q,ze(2,4.2),{c:[.045,.042,.04],a:.7,hot:1,drag:1.3});for(let he=0;he<9*q;he++)ye.puff(ae,z.randomDirection().multiplyScalar(ze(30,75)*q).add(J),ze(.45,.95),.2,ze(.5,1.3),{kind:3,c:[1,.55,.15],a:.7,drag:1});ye.chunk(ae,W,Math.round(12*q),.9*q,34)},flak(ae){ye.puff(ae,null,5,10,.5,{kind:1,a:.9}),ye.glow(ae,40,[1,.7,.4],.8,.09);for(let W=0;W<3;W++)ye.puff(ae,z.randomDirection().multiplyScalar(7),6,ze(16,24),ze(5,8),{c:[.03,.03,.032],a:.8})},trail(ae={}){let W=R.find(q=>!q.on);return W||(W=R.filter(q=>!q.used).sort((q,J)=>J.age-q.age)[0]),W?(Object.assign(W,{on:!0,used:!0,k:[],age:0,w0:ae.w0??.7,w1:ae.w1??9,life:ae.life??9,a:ae.a??.8,c:ae.c||[.04,.038,.037],gap:ae.gap??14,id:Math.random()*90,len:0}),W):null},lay(ae,W,q=1){if(!ae)return;let J=ae.k[0];(!J||J.p.distanceTo(W)>ae.gap)&&(J&&(ae.len+=ae.gap),ae.k.unshift({p:W.clone(),t:0,s:ae.len,a:q}),ae.k.length>y-1&&ae.k.pop()),ae.tip=(ae.tip||pe()).copy(W),ae.now=q},drop(ae){ae&&(ae.used=!1)},jump(ae,W){let q=ee.find(J=>J.t<=0);q&&(q.t=45,q.p.copy(ae),q.v.copy(W),q.s=0,q.a=ze(0,6))},clear(){for(let ae of ee)ae.t=0;h.length=0;for(let ae of R)ae.on=ae.used=!1,ae.k.length=0;for(let ae of M)ae.t=0},L:h,update(ae,W,q){s.g.instanceCount=_e,r.visible=_e>0,s.a0.needsUpdate=s.a1.needsUpdate=s.tc.needsUpdate=!0;for(let D=h.length-1;D>=0;D--){let $=h[D];if($.t+=ae/$.life,$.t>=1){h.splice(D,1);continue}$.v.multiplyScalar(Math.exp(-$.drag*ae)),$.v.y+=$.up*ae,$.p.addScaledVector($.v,ae),$.fix&&$.p.add($.fix),$.z=$.p.distanceToSquared(W)}h.sort((D,$)=>$.z-D.z);let J=0;for(let D of h){let $=D.k===2?bt(D.s0,D.s1,D.t):bt(D.s0,D.s1,1-(1-D.t)**2.2),xe=D.k===3?Ie((Math.sqrt(D.z)-$*.9)/($*(D.life>.4?60:3)+1)):Ie((Math.sqrt(D.z)-$*.15)/($*.6));l.iP.setXYZW(J,D.p.x,D.p.y,D.p.z,$),l.iD.setXYZW(J,D.t,D.r,D.a*xe*(D.k===2?Math.min(1,(1-D.t)*4):D.k===3?1-D.t:Math.min(1,D.t*9)*Math.min(1,(1-D.t)*1.6)),D.k),l.iC.setXYZW(J++,D.c[0],D.c[1],D.c[2],D.hot*Math.max(0,1-D.t*3))}l.g.instanceCount=J,c.visible=J>0,l.iP.needsUpdate=l.iD.needsUpdate=l.iC.needsUpdate=!0,J=0;for(let D of M){if(D.t<=0)continue;D.t-=ae,D.v.y-=9.8*ae,D.v.multiplyScalar(1-.35*ae),D.p.addScaledVector(D.v,ae),D.q.premultiply(X.setFromAxisAngle(D.a,D.w*ae)),D.hot&&Math.random()<.3&&ye.puff(D.p,null,.7,2.4,.8,{a:.4}),re.compose(z.copy(D.p).sub(W),D.q,j.set(D.s,D.s,D.s));let $=re.elements;v.r0.setXYZW(J,$[0],$[4],$[8],$[12]),v.r1.setXYZW(J,$[1],$[5],$[9],$[13]),v.r2.setXYZW(J++,$[2],$[6],$[10],$[14])}d.instanceCount=J,_.visible=J>0;for(let D in v)v[D].needsUpdate=!0;for(let D of ee){if(D.o.visible=D.t>0,D.t<=0)continue;D.t-=ae;let $=Ie((45-D.t-.9)/.9);D.v.y-=9.8*ae,D.v.multiplyScalar(Math.exp(-ae*bt(.25,1.7,$))),D.p.addScaledVector(D.v,ae),D.p.y<q(D.p.x,D.p.z)&&(D.t=0);let xe=Math.sin(D.t*1.3+D.a)*.16,le=bt(.12,1,$);D.o.position.copy(D.p).sub(W),D.o.rotation.set(xe,D.a,xe*.7),D.o.scale.set(le,1,le)}let he=!1;R.forEach((D,$)=>{if(!D.on){if(D.shown){for(let le=0;le<y*2;le++)b.setXYZW($*y*2+le,0,0,0,0);D.shown=!1,he=!0}return}D.age+=ae;for(let le of D.k)le.t+=ae;for(;D.k.length&&D.k[D.k.length-1].t>D.life;)D.k.pop();if(!D.k.length&&!D.used){D.on=!1;return}he=D.shown=!0;let xe=D.k.length;for(let le=0;le<y;le++){let ve=($*y+le)*2,Se=le===0&&D.used&&D.tip?{p:D.tip,t:0,s:D.len+(D.k[0]?D.k[0].p.distanceTo(D.tip):0),a:D.now}:D.k[Math.min(xe-1,D.used?le-1:le)];if(!Se){b.setXYZW(ve,0,0,0,0),b.setXYZW(ve+1,0,0,0,0);continue}let De=D.k[Math.min(xe-1,(D.used?le-1:le)+1)]||Se,ut=D.k[Math.max(0,(D.used?le-1:le)-1)]||Se;z.copy(ut.p).sub(De.p),z.lengthSq()<.01&&z.copy(Se.p).sub(De.p),z.lengthSq()<.01&&z.set(0,1,0);let Xe=Se.t/D.life,at=bt(D.w0,D.w1,Math.sqrt(Xe)),Fe=le>=xe?0:D.a*Se.a*Math.min(1,(1-Xe)*1.5)*(le===xe-1?0:1);for(let Be of[0,1])w.setXYZ(ve+Be,Se.p.x,Se.p.y,Se.p.z),A.setXYZ(ve+Be,z.x,z.y,z.z),b.setXYZW(ve+Be,Be*2-1,at,Fe,Se.s+D.id),m.setXYZ(ve+Be,D.c[0],D.c[1],D.c[2])}}),L.visible=R.some(D=>D.on),he&&(w.needsUpdate=A.needsUpdate=b.needsUpdate=m.needsUpdate=!0)}};return ye}var cg=["engine","cabin","fire","gun","guntail","rocket","boom1","boom2","boom3"],ug=["start","bandits","six","kill1","kill2","kill3","wing","fighter","half","near","last","hurt","smoke","win","lose","down","again","rockets"],hg=[...cg,...ug.map(i=>"radio/"+i)].map(i=>[i,fetch(`assets/${i}.mp3`).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null)]),Br,qo,Xo=[],yh=0,Mh=0,mc,Ei,Ae,Ot,zr,kr,ui={},Yo,gc,xc,Sh,Js,bh=0,Th=null,vc=0,ps,Xi=(i,e,t,n,s=Ot)=>{let r=Ae.createBufferSource(),a=Ae.createBiquadFilter(),l=Ae.createGain();return r.buffer=i,r.loop=!0,t&&(r.loopStart=e,r.loopEnd=t),a.type="lowpass",a.frequency.value=6e3,l.gain.value=n,r.connect(a).connect(l).connect(s),r.start(0,e),{s:r,g:l.gain,f:a.frequency,r:r.playbackRate,stop(){try{r.stop()}catch{}}}},Zo=(i,e=30)=>{let t=Ae.createPanner();return t.panningModel="equalpower",t.distanceModel="inverse",t.refDistance=e,t.rolloffFactor=1,t.positionX.value=i.x,t.positionY.value=i.y,t.positionZ.value=i.z,t.connect(Ot),t},Yi=(i,e,t=1,n=Ot,s=0,r=0,a)=>{let l=ui[i];if(!Ae||!l||vc>26)return null;let c=Ae.createBufferSource(),h=Ae.createGain();if(c.buffer=l,c.playbackRate.value=t,h.gain.value=e,s){let p=Ae.createBiquadFilter();p.type="lowpass",p.frequency.value=s,c.connect(p).connect(h)}else c.connect(h);return h.connect(n),vc++,c.onended=()=>{vc--,h.disconnect()},c.start(0,r,a),c},ms=(i,e=70,t=28,n=.3)=>{let s=Ae.currentTime,r=Ae.createOscillator(),a=Ae.createGain();r.frequency.setValueAtTime(e,s),r.frequency.exponentialRampToValueAtTime(t,s+n),a.gain.setValueAtTime(i,s),a.gain.exponentialRampToValueAtTime(.001,s+n),r.connect(a).connect(Ot),r.start(s),r.stop(s+n)},Kn=(i,e,t,n,s,r="bandpass")=>{let a=Ae.currentTime,l=Ae.createBufferSource(),c=Ae.createBiquadFilter(),h=Ae.createGain();l.buffer=kr,c.type=r,c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(t,a+n),h.gain.setValueAtTime(s,a),h.gain.exponentialRampToValueAtTime(.001,a+n),l.connect(c).connect(h).connect(i),l.start(a,Math.random()*2),l.stop(a+n)},dg=()=>{let e=Ae.createBuffer(1,8192,Ae.sampleRate),t=e.getChannelData(0),n=0;for(let s=0;s<12;s++){let r=(s+ze(-.05,.05))/12*8192,a=[1,.72,.9,.68,.95,.75,1,.66,.86,.74,.93,.7][s];for(let l=0;l<8192*.3;l++){let c=l/682.6666666666666;t[Math.floor(r+l+8192)%8192]+=a*(Math.exp(-c*2.4)*Math.sin(c*5.6+Math.exp(-c*4)*2.5)+.3*Math.exp(-c*5)*(Math.random()*2-1))}}for(let s of t)n=Math.max(n,Math.abs(s));for(let s=0;s<8192;s++)t[s]/=n;return e},qe={get tap(){return{X:Ae,out:Ot,end:Ae&&qe.last}},async start(){if(Ae)return Ae.resume();Ae=new AudioContext;let i=Ae.createDynamicsCompressor(),e=Ae.createDynamicsCompressor(),t=Ae.createGain();i.threshold.value=-12,i.ratio.value=2.5,i.attack.value=.012,i.release.value=.18,e.threshold.value=-5,e.knee.value=0,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,t.gain.value=.72,Ot=Ae.createGain(),Ot.gain.value=.9,Ot.connect(i).connect(e).connect(t).connect(Ae.destination),qe.last=t;let n=(c,h,p,d=0)=>{let o=Math.floor(Ae.sampleRate*c),v=Ae.createBuffer(2,o,Ae.sampleRate),_=Ae.createConvolver(),M=Ae.createGain();for(let x of[0,1]){let f=v.getChannelData(x),y=0;for(let T=0;T<o;T++){let w=T/o;y+=(Math.random()*2-1-y)*(1-h*(.4+w*.6)),f[T]=T<d*Ae.sampleRate?0:y*(1-w)**3}}return _.buffer=v,M.gain.value=p,M.connect(_).connect(Ot),M};Br=n(.22,.35,.5),qo=n(2.6,.93,1.1,.05),zr=Ae.createGain(),zr.connect(e),kr=Ae.createBuffer(1,Ae.sampleRate*3,Ae.sampleRate);let s=kr.getChannelData(0);for(let c=0;c<s.length;c++)s[c]=Math.random()*2-1;ps=Ae.createGain(),ps.connect(Ot),mc=Xi(kr,0,0,0),mc.f.value=90,Ei=(c,h,p,d="sine",o=0,v=Ot,_)=>{let M=Ae.currentTime+o,x=Ae.createOscillator(),f=Ae.createGain();x.type=d,x.frequency.setValueAtTime(c,M),_&&x.frequency.exponentialRampToValueAtTime(_,M+h),f.gain.setValueAtTime(1e-4,M),f.gain.linearRampToValueAtTime(p,M+.004),f.gain.exponentialRampToValueAtTime(1e-4,M+h),x.connect(f).connect(v),x.start(M),x.stop(M+h+.02)},xc=Xi(kr,0,0,0);let r=Ae.createWaveShaper(),a=new Float32Array(257);for(let c=0;c<257;c++)a[c]=Math.tanh((c/128-1)*1.8);r.curve=a;let l=Ae.createGain();l.gain.value=.55,r.connect(l).connect(ps),Yo=Xi(dg(),0,0,0,r);for(let[c,h]of hg)h.then(p=>p&&Ae.decodeAudioData(p.slice(0)).then(d=>{ui[c]=d,c==="cabin"&&(gc=Xi(d,.1,9.1,0,ps)),c==="engine"&&(qe.rec=Xi(d,.1,6.9,0,ps)),c==="fire"&&(Sh=Xi(d,.1,6.1,0))},()=>{}))},ears(i,e){if(!Ae)return;let t=Ae.listener;t.forwardX?(t.forwardX.value=i.x,t.forwardY.value=i.y,t.forwardZ.value=i.z,t.upX.value=e.x,t.upY.value=e.y,t.upZ.value=e.z):t.setOrientation(i.x,i.y,i.z,e.x,e.y,e.z)},fly(i,e,t,n,s,r=1){if(!Ae)return;let a=Ae.currentTime,l=.12;if(Yo.r.setTargetAtTime((1500+i*1500)/120*8192/Ae.sampleRate,a,l),Yo.g.setTargetAtTime(r*(.055+e*.085),a,l),Yo.f.setTargetAtTime(700+e*2600+i*700,a,l),qe.rec?.g.setTargetAtTime(r*(.055+e*.055),a,l),qe.rec?.f.setTargetAtTime(2500+e*5e3,a,l),qe.rec?.r.setTargetAtTime(.72+i*.42,a,l),gc?.g.setTargetAtTime(r*.13,a,l),gc?.r.setTargetAtTime(.8+i*.35,a,l),xc.g.setTargetAtTime(r*Ie((t-60)/160)**1.6*.1+r*Ie(Math.abs(n)-1.5,0,5)*.03,a,.1),xc.f.setTargetAtTime(420+t*9,a,.1),Sh?.g.setTargetAtTime(s*.22,a,.2),r===1&&Math.abs(n)>3.4&&a>Mh){Mh=a+ze(.35,1.1);let c=ze(95,210);Ei(c,ze(.12,.3),.05,"sawtooth",0,Br,c*ze(.8,1.3))}},air(i,e){if(!Ae)return;let t=Ae.currentTime;if(mc?.g.setTargetAtTime(i*1.5,t,.05),e&&t>yh){yh=t+.85;for(let n of[0,.16])Ei(720,.1,.05,"square",n)}},others(i){if(!Ae||!ui.engine)return;for(;Xo.length<3;){let t=Ae.createPanner();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=38,t.rolloffFactor=1.25,t.connect(Ot);let n=Xi(ui.engine,.1+Xo.length*.4,6.9,0,t);Xo.push({n:t,l:n})}let e=Ae.currentTime;Xo.forEach(({n:t,l:n},s)=>{let r=i[s];if(n.g.setTargetAtTime(r?.75:0,e,.15),!r)return;let a=Math.hypot(r.p.x,r.p.y,r.p.z)||1;t.positionX.setTargetAtTime(r.p.x,e,.03),t.positionY.setTargetAtTime(r.p.y,e,.03),t.positionZ.setTargetAtTime(r.p.z,e,.03);let l=-(r.v.x*r.p.x+r.v.y*r.p.y+r.v.z*r.p.z)/a;n.r.setTargetAtTime((r.big?.82:1.15)*Ie(340/(340-Ie(l,-220,220)),.6,2.2),e,.06),n.f.setTargetAtTime(Ie(7e3-a*12,700,7e3),e,.1)})},guns(i){if(!(!Ae||!ui.gun)){if(i&&!Js)Js=[[1.12,1],[1.27,.8],[.81,.9]].map(([e,t],n)=>{let s=Ae.createBiquadFilter();s.type="highshelf",s.frequency.value=2600,s.gain.value=n===2?0:11,s.connect(Ot);let r=Xi(ui.gun,.0035,.4575,0,s);return r.g.setValueAtTime(t*.92,Ae.currentTime),r.r.value=e,r.f.value=n===2?1500:15e3,r}),Yi("gun",.9,1,Br,0,0,.3),ms(1.1,120,42,.16);else if(!i&&Js){for(let e of Js)e.g.setTargetAtTime(0,Ae.currentTime,.012),setTimeout(()=>e.stop(),120);Js=null,Yi("guntail",1.3,1),Yi("guntail",.7,.8,qo);for(let e=0;e<5;e++)Ei(ze(2600,5200),.07,.022,"triangle",.08+e*ze(.03,.07),Br)}Js?ps.gain.setTargetAtTime(.35,Ae.currentTime,.03):ps.gain.setTargetAtTime(1,Ae.currentTime,.3)}},knock(){Ae&&(ms(.85,130,48,.06),Kn(Br,5200,1800,.03,.5))},bite(){Ae&&(Ei(1500,.035,.13,"triangle",0,Ot,700),Kn(Ot,5200,2600,.03,.28))},down(){Ae&&(ms(1.2,105,24,.7),Ei(392,.5,.05,"triangle",.05),Ei(587,.8,.05,"triangle",.16))},switch(i=!0){Ae&&(Kn(Ot,i?4200:3e3,1500,.022,.5),Ei(i?340:260,.045,.12,"square",.004,Ot,120))},hover(){Ae&&Kn(Ot,3e3,2200,.014,.13)},slow(){Ae&&(Ei(150,1.1,.16,"sine",0,Ot,38),Kn(Ot,900,120,.9,.25,"lowpass"))},hit(i){if(!Ae)return;let e=Zo(i,90);Kn(e,3400,1300,.07,.7)},clang(i=1){if(Ae){Kn(Ot,2600,500,.16,.9*i),ms(.8*i,160,60,.16);for(let e of[830,1270,2110]){let t=Ae.currentTime,n=Ae.createOscillator(),s=Ae.createGain();n.type="triangle",n.frequency.value=e*ze(.9,1.1),s.gain.setValueAtTime(.1*i,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(s).connect(Ot),n.start(t),n.stop(t+.3)}}},whizz(i){Ae&&Kn(Zo(i,6),2600,700,.16,.8)},rocket(){Ae&&(Yi("rocket",1.9,.8),Yi("rocket",.8,.6,qo),ms(1.2,150,36,.35),Kn(Ot,1800,260,.9,.7,"lowpass"),ms(.7,90,34,.3))},boom(i,e=1){if(!Ae)return;let t=Math.hypot(i.x,i.y,i.z),n=Ie(9e3-t*6,700,9e3),s=Zo(i,130*e);setTimeout(()=>{Yi(t<500?"boom3":"boom1",1.9*e,ze(.72,.92),s,n),Yi("boom2",1.5,ze(.9,1.15),s,n);let r=Ae.createGain();r.gain.value=Ie(1.1-t/1100,.15,1),r.connect(qo),Yi("boom1",.8*e,ze(.6,.75),r),t<260&&Kn(s,7e3,900,.12,1.6*e,"highpass"),t<450&&ms((1-t/450)*1.2,62,22,.8)},Math.min(900,t/700*1e3))},pass(i){if(!Ae||!ui.engine)return;let e=Zo(i,45),t=Ae.createBufferSource(),n=Ae.createGain(),s=Ae.currentTime;t.buffer=ui.engine,t.playbackRate.setValueAtTime(1.75,s),t.playbackRate.exponentialRampToValueAtTime(1.05,s+.8),n.gain.setValueAtTime(.01,s),n.gain.linearRampToValueAtTime(2.2,s+.3),n.gain.exponentialRampToValueAtTime(.001,s+1.7),t.connect(n).connect(e),t.start(s,.5),t.stop(s+1.8)},say(i,e){if(!Ae||!ui["radio/"+i])return;let t=Ae.currentTime;if(t<bh&&!e)return;try{e&&Th?.stop()}catch{}let n=ui["radio/"+i],s=Ae.createBufferSource();s.buffer=n,s.connect(zr),zr.gain.value=1,Kn(zr,2400,1900,.05,.35),s.start(t+.05),bh=t+n.duration+1.2,Th=s,Ot.gain.setTargetAtTime(.62,t,.05),Ot.gain.setTargetAtTime(.9,t+n.duration,.2)},beep(i=880,e=.09,t=.16){if(!Ae)return;let n=Ae.currentTime,s=Ae.createOscillator(),r=Ae.createGain();s.frequency.value=i,r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(r).connect(Ot),s.start(n),s.stop(n+e)},quiet(){Ae?.suspend()},loud(){Ae?.resume()}};var Zt=pe(0,1,0),$s=Math.PI/180,_c=2250,gs=18370,Yt=pe(12442,0,13517).normalize(),xs=pe().crossVectors(Yt,Zt).normalize(),Ks=new Rt().setFromAxisAngle(Zt,Math.atan2(-Yt.x,-Yt.z)),Eh=830,Qs=[{name:"\u05E7\u05DC",n:6,waves:2,pair:1,aim:3.4,hurt:.55,lives:4,help:5,need:[44,12],slow:66},{name:"\u05E8\u05D2\u05D9\u05DC",n:8,waves:3,pair:2,aim:2.5,hurt:.9,lives:3,help:4,need:[58,16],slow:72},{name:"\u05E7\u05E9\u05D4",n:9,waves:4,pair:2,aim:2.1,hurt:1,lives:3,help:2.8,need:[76,21],slow:77}],fg=[[0,0,0],[-42,-5,36],[42,6,40],[-96,14,84],[96,-12,78],[-140,9,126],[140,-6,122],[-54,22,118],[54,-20,124]];function wh(i,e,t,n){let s=pe(),r=pe(),a=pe(),l=pe(),c=new Rt,h=new Rt,p=new tt,d={p:pe(),q:Ks.clone(),v:130,vel:pe(),roll:0,pit:0,yaw:0,thr:.75,pull:1,bank:0},o={mode:"menu",kind:"p51",level:1,t:0,hull:100,heat:0,jam:0,rockets:6,lives:3,kills:0,down:0,left:0,togo:gs,foes:[],score:0,shots:0,hits:0,mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,calm:0},v=[],_=[],M=[],x=[],f=0,y=0,T=0,w=0,A=0,b=pe(),m=[],E,L,R=0,N=0,O=null,I=()=>Qs[o.level],V=()=>yt[o.kind],ee=(u,g)=>m.push([u,g]),ie=(u,g)=>g.set(0,0,-1).applyQuaternion(u),z=()=>{v=[],_=[],M=[],x=[],m=[],t.clear(),O=null,o.tips=null,o.slow=0,o.run=0,o.lastKill=-99,Object.assign(o,{foes:[],mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,heat:0,jam:0})},j=(u=1e3)=>{d.p.copy(b).addScaledVector(Yt,-u).addScaledVector(Zt,95),d.q.copy(Ks),d.v=150,d.roll=d.pit=d.yaw=0,o.hull=V().hull,o.rockets=V().rockets,o.heat=0,o.calm=3,O&&(t.drop(O),O=null)},X=u=>{let g=u>2&&u<7?"ju":"he",P=fg[u];return{k:g,big:!0,slot:P,p:pe(),v:pe(),q:Ks.clone(),qi:new Rt,hp:{body:120,e0:27,e1:27,w0:62,w1:62},dead:[!1,!1],burn:[0,0],soot:0,flash:0,broken:0,seed:ze(0,9),gun:ze(1,4),trails:[null,null],state:"fly"}},re=(u,g)=>({k:u,big:!1,p:pe().copy(d.p).addScaledVector(Yt,1500+g*120).addScaledVector(xs,(g?1:-1)*190).addScaledVector(Zt,130),v:Yt.clone().multiplyScalar(-1),sp:150,q:new Rt().setFromAxisAngle(Zt,Math.atan2(Yt.x,Yt.z)),qi:new Rt,hp:{body:yt[u].hp,wing:20},dead:[!1],burn:[0],soot:0,flash:0,broken:0,seed:ze(0,9),gun:0,trails:[null],state:"come",st:0,side:g?1:-1,bank:0}),_e=()=>{z(),w=0,A=6,E=L=!1,N=0,b.copy(Ti).addScaledVector(Yt,-gs).setY(_c),Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,togo:gs,lives:I().lives,won:!1,planes:1}),o.foes=Array.from({length:I().n},(u,g)=>X(g)),o.left=o.all=I().n,j(),pn(),pt.n=0,ee(1.2,()=>{qe.say("start",!0),n.shout("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05EA \u05DB\u05D5\u05DC\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D2\u05E9\u05E8!",3.6)})},ye=()=>{z(),b.copy(Ti).addScaledVector(Yt,-gs).setY(_c),o.mode="menu",j(1500)},ae=()=>{let u=["kill1","kill2","kill3"][N++%3];qe.say(u)},W=(u,g)=>{if(!(u.state==="fall"||u.state==="gone")){if(u.how=g,o.down+=u.big?1:0,o.kills++,o.run=o.t-(o.lastKill??-99)<11?(o.run||1)+1:1,o.lastKill=o.t,o.score+=(u.big?1e3:600)*o.run,qe.down(),o.left===1&&u.big?o.slow=1.5:u.p.distanceTo(d.p)<320&&g!=="fall"&&(o.slow=Math.max(o.slow||0,.5)),u.big?(o.left--,n.shout(o.left?`\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC! \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.left}`:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5!",2.2,"#ffd45e"),o.left===1?qe.say("last",!0):o.left&&(g==="wing"?qe.say("wing"):ae())):(n.shout("\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.6,"#ffd45e"),qe.say("fighter")),o.run>1&&o.left&&ee(.75,()=>n.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][o.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.3,"#ff8a4a")),n.pulse(.7,120),g==="blow"){t.boom(u.p,u.v2||u.v,u.big?2.1:1.1),qe.boom(s.copy(u.p).sub(d.p),u.big?1.5:1),J(u.p,u.big?260:140);for(let P of[1,2])M.push(q(u,P,26));if(u.state="gone",u.big)for(let P of o.foes)P!==u&&P.big&&P.state==="fly"&&P.p.distanceTo(u.p)<34&&he(P,"body",16,P.p);u.trails.forEach(P=>t.drop(P));return}if(u.state="fall",u.ft=0,u.big)for(let P=0,K=2+Math.floor(ze(0,3));P<K;P++)ee(.7+P*.55+ze(0,.4),()=>{u.state==="fall"&&t.jump(l.set(0,-1.5,1).applyQuaternion(u.q).add(u.p),u.vel)});if(u.spin=pe(ze(-.25,-.12),ze(-.2,.2),ze(.3,.9)*(Math.random()<.5?-1:1)),g==="wing"){let P=u.broken===1?1:2;M.push(q(u,P,9)),u.spin.z=(P===1?1:-1)*ze(2.2,3.4),u.spin.x=-.35,t.boom(a.set((P===1?-1:1)*yt[u.k].span*.45,0,yt[u.k].eng[0][2]+2).applyQuaternion(u.q).add(u.p),u.v2||u.v,.75),qe.boom(s.copy(u.p).sub(d.p),.9)}u.vel=(u.v2||u.v).clone(),u.trails[0]||(u.trails[0]=t.trail({w0:u.big?1.3:.8,w1:u.big?17:10,life:13,a:.85}))}},q=(u,g,P)=>({k:u.k,p:u.p.clone(),q:u.q.clone(),v:(u.v2||u.v).clone().multiplyScalar(.75).add(pe((g===1?-1:1)*P,ze(4,12),0).applyQuaternion(u.q)),a:pe().randomDirection(),w:ze(2,5),only:g,t:9}),J=(u,g)=>{let P=Ie(1-u.distanceTo(d.p)/g);o.shake=Math.max(o.shake,P),o.flash=Math.max(o.flash,P*1.4),P>.1&&n.pulse(P,200)},he=(u,g,P,K)=>{if(u.flash=.5,u.state==="fall"){u.extra=(u.extra||0)+P,u.extra>(u.big?22:8)&&u.ft>.5&&(t.boom(u.p,u.vel,u.big?1.8:1),qe.boom(s.copy(u.p).sub(d.p),1.2),J(u.p,200),o.score+=200,u.trails.forEach(B=>t.drop(B)),u.state="gone");return}let Q=P/I().need[u.big?0:1];if(u.wound=(u.wound||0)+Q,u.last=g,u.big){let B=g==="e1"||g==="w1"?1:g==="e0"||g==="w0"||Math.random()<.5?0:1;g[0]==="e"&&(u.eng=(u.eng||0)+Q),!u.trails[B]&&u.wound>.22&&!u.trails[1-B]&&(u.trails[B]=t.trail({w0:.7,w1:8,life:7,a:.55,c:[.3,.3,.3]})),!u.burn[0]&&!u.burn[1]&&(u.eng>.22||u.wound>.55)&&(u.dead[B]=!0,u.burn[B]=.01,u.soot=1,o.score+=150,t.boom(a.set(...yt[u.k].eng[B]).applyQuaternion(u.q).add(u.p),u.v2,.42),qe.boom(s.copy(u.p).sub(d.p),.55),t.drop(u.trails[B]),u.trails[B]=t.trail({w0:1,w1:13,life:10,a:.8}))}else!u.trails[0]&&u.wound>.3&&(u.trails[0]=t.trail({w0:.5,w1:6,life:5,a:.6,c:[.2,.2,.2]}),u.soot=.5);u.wound>=1&&D(u)},D=u=>{let g=u.last||"body";g[0]==="w"||Math.random()<.2?(u.broken=g==="w0"?1:g==="w1"?2:Math.random()<.5?1:2,W(u,"wing")):W(u,g==="body"&&Math.random()<.65?"blow":"fall")},$=(u,g,P,K)=>{s.copy(g).sub(u.p);let Q=yt[u.k].span+4+K;r.copy(P).sub(g);let B=r.length(),F=Ie(-s.dot(r)/(B*B));if(a.copy(s).addScaledVector(r,F).lengthSq()>Q*Q)return null;s.applyQuaternion(u.qi),r.applyQuaternion(u.qi);let G=null,k=2;for(let ce of yt[u.k].hits){let me=0,C=1;for(let ne=0;ne<3;ne++){let ue=s.getComponent(ne)-ce[ne],ge=r.getComponent(ne),we=ce[ne+3]+K;if(Math.abs(ge)<1e-6){Math.abs(ue)>we&&(me=9);continue}let Me=(-we-ue)/ge,Ve=(we-ue)/ge;Me>Ve&&([Me,Ve]=[Ve,Me]),me=Math.max(me,Me),C=Math.min(C,Ve)}me<=C&&me<k&&!(ce[6]==="w0"&&u.broken===1)&&!(ce[6]==="w1"&&u.broken===2)&&(k=me,G=ce[6])}return G&&[G,k]},xe=(u,g,P="")=>{o.calm>0||o.mode!=="fly"||o.falling||o.immune||(o.hull-=u*I().hurt,(o.by??={})[P]=(o.by[P]||0)+u*I().hurt,o.hurt=1,o.from=g,o.shake=Math.max(o.shake,.28),qe.clang(.6+u*.1),n.pulse(.8,70),Math.random()<.35&&n.hole(),o.hull<V().hull*.35&&!o.warned?(o.warned=!0,qe.say("smoke",!0),n.shout("\u05D4\u05DE\u05D8\u05D5\u05E1 \u05E2\u05E9\u05DF! \u05DC\u05D4\u05EA\u05E8\u05D7\u05E7 \u05E8\u05D2\u05E2",2,"#ff9a7a")):o.hull<V().hull*.8&&!o.told&&(o.told=!0,qe.say("hurt")),o.hull<=0&&le())},le=()=>{o.falling=.01,qe.say("down",!0),n.shout("\u05E0\u05E4\u05D2\u05E2\u05EA!",2,"#ff8a6a"),t.boom(s.copy(d.p).addScaledVector(ie(d.q,r),9).add(pe(0,-2,0)),d.vel,.6),qe.boom(pe(0,-2,-9),1.2),o.shake=1},ve=()=>{if(o.falling=0,o.lives--,o.warned=o.told=!1,n.whole(),o.lives<=0){Se(!1,"\u05D0\u05D6\u05DC\u05D5 \u05D4\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD"),o.dark=1,j(1800);return}j(850),o.dark=1,o.calm=5,qe.say("again",!0),n.shout(`\u05DE\u05D8\u05D5\u05E1 \u05D7\u05D3\u05E9. \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.lives}`,2.4)},Se=(u,g="")=>{if(o.mode==="end"||o.closing)return;o.closing=!0,o.won=u,o.why=g;let P=()=>{o.closing=!1,o.mode="end",u&&(o.score+=Math.round(o.togo/1e3)*250+o.lives*500);let K="air-best-"+o.level;o.best=+(localStorage.getItem(K)||0),o.record=o.score>o.best,o.record&&localStorage.setItem(K,o.best=o.score),n.end()};u?(qe.say("win",!0),ee(5,P)):ee(g?1.2:7,P)},De=()=>{o.bombed=!0,qe.say("lose",!0),n.shout("\u05D4\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8",3,"#ff9a7a");let u=o.left;for(let g=0;g<4+u*3;g++)ee(2.2+g*.28+ze(0,.2),()=>{let P=Ti.clone().add(pe(ze(-190,190),0,ze(-190,190)));P.y=i.h(P.x,P.z)+6,t.boom(P,pe(),3.4),qe.boom(s.copy(P).sub(d.p),1.6),g%3===0&&x.push({p:P,t:50,n:0,k:2.4})});Se(!1)},ut=(u,g)=>{let P=u.slot,K=o.t*.5+u.seed;r.copy(b).addScaledVector(xs,P[0]+Math.sin(K*.9)*2.5).addScaledVector(Zt,P[1]+Math.sin(K*1.3)*2).addScaledVector(Yt,-P[2]),u.v2===void 0&&(u.p.copy(r),u.v2=pe(),u.lag=0);let Q=(u.burn[0]>0)+(u.burn[1]>0);if(u.lag+=Q*g*5,r.addScaledVector(Yt,-u.lag).addScaledVector(Zt,-u.lag*.5),u.v2.copy(r).sub(u.p).divideScalar(Math.max(g,.001)).clampLength(0,130),u.p.copy(r),c.setFromAxisAngle(s.set(0,0,1),Math.sin(K*.7)*.035+(u.burn[0]>0?.13:0)-(u.burn[1]>0?.13:0)),u.q.copy(Ks).multiply(c),u.qi.copy(u.q).invert(),u.trails.forEach((F,G)=>{F&&!u.burn[G]&&t.lay(F,a.set(...yt[u.k].eng[G]).applyQuaternion(u.q).add(u.p))}),u.burn.forEach((F,G)=>{if(!F||u.state!=="fly")return;u.burn[G]+=g;let k=yt[u.k].eng[G];a.set(...k).applyQuaternion(u.q).add(u.p),at(a,u.v2,2.5,g),at(r.copy(a).addScaledVector(u.v2,-.035),u.v2,3.1,g),t.lay(u.trails[G],a),u.wound+=g*.06,u.wound>=1&&u.state==="fly"&&(u.last=G?"w1":"w0",D(u))}),u.state!=="fly"||o.mode!=="fly"||o.falling)return;let B=u.p.distanceTo(d.p);if(u.gun-=g,u.gun<0&&B<640&&(u.burst||o.guns<2+Math.min(1,o.level))){o.guns++,u.burst=u.burst||Math.round(ze(6,12)),u.gun=.085,--u.burst<=0&&(u.burst=0,u.gun=ze(1.4,3.6)*(1+o.level*-.18));let F=d.p.y>u.p.y,G=yt[u.k].guns[F?0:1];a.set(...G).applyQuaternion(u.q).add(u.p),Xe(a,u.v2,720,I().aim,.62)}},Xe=(u,g,P,K,Q,B="gunner")=>{let F=u.distanceTo(d.p),G=F/P;r.copy(d.p).addScaledVector(d.vel,G).addScaledVector(g,-G).sub(u).normalize();let k=K*$s*bt(1,.62,Ie(o.t/200));r.add(l.randomDirection().multiplyScalar(k*Math.sqrt(Math.random()))).normalize(),v.push({p:u.clone(),o:u.clone(),v:r.clone().multiplyScalar(P).add(g),t:1.15,foe:!0,dmg:Q,by:B}),t.glow(u,2.2,[1,.75,.4],.7,.05)},at=(u,g,P,K)=>{Math.random()<K*34&&t.puff(u,s.copy(g).multiplyScalar(.82),P*.9,P*2.6,ze(.22,.4),{kind:1,a:1,drag:.3})},Fe=pe(),Be=pe(),ft=pe(),it=(u,g)=>{u.st+=g;let P=Be.copy(d.p).sub(u.p),K=P.length(),Q=ie(d.q,ft),B=Fe,F=150,G=.95,k=-P.dot(Q)/Math.max(K,1);if(u.state==="come"){B.copy(P).addScaledVector(d.vel,K/700*.4).addScaledVector(Zt,K<420?26:0).addScaledVector(xs,K<420?u.side*24:0).normalize(),F=135;let C=u.v.dot(P)/K;if(u.gun-=g,K<720&&K>110&&C>.985&&u.gun<0&&o.mode==="fly"&&!o.falling){u.gun=.075;for(let ne of[-1,1])Xe(r.set(ne*1.8,0,-3).applyQuaternion(u.q).add(u.p).clone(),s.copy(u.v).multiplyScalar(u.sp),780,I().aim*.8,1.7,"fighter")}(K<120||k<0||u.st>16)&&(u.state="over",u.st=0,K<220&&qe.pass(s.copy(u.p).sub(d.p)))}else if(u.state==="over"){B.copy(d.p).addScaledVector(Q,380).addScaledVector(r.set(1,0,0).applyQuaternion(d.q),u.side*90).addScaledVector(Zt,25).sub(u.p);let C=B.length();B.divideScalar(C),F=d.v+Ie(C*.2,20,95),G=2.3,k>.86&&K>190&&u.st>1.5&&(u.state="tease",u.st=0),u.st>3&&k<-.2&&!o.six&&(o.six=1,qe.say("six"))}else if(u.state==="tease"){let C=u.st*1.15+u.seed;B.copy(Q).setY(Ie(Q.y,-.35,.35)),B.addScaledVector(r.set(1,0,0).applyQuaternion(d.q).setY(0),Math.sin(C)*(.34+o.level*.08)).addScaledVector(Zt,Math.sin(C*.73)*.26),r.copy(d.p).addScaledVector(Q,175).sub(u.p),B.addScaledVector(r,.0022).normalize(),F=d.v+Ie((175-K)*.3,-28,60),G=1.05,u.st>11+u.seed*.5&&(u.state="away",u.st=0)}else B.copy(Yt).lerp(Q,.5).addScaledVector(Zt,.34).addScaledVector(xs,u.side*.3).normalize(),F=d.v+85,G=1.1,(K>1e3||u.st>11)&&(u.state="come",u.st=0);u.p.y-i.h(u.p.x,u.p.z)<350&&(B.y=Math.max(B.y,.35),B.normalize()),u.sp+=Ie(F-u.sp,-45*g,60*g);let me=u.v.angleTo(B);if(me>1e-4){r.crossVectors(u.v,B),r.lengthSq()<1e-8&&r.copy(Zt),r.normalize();let C=Math.min(me,G*g);u.v.applyAxisAngle(r,C).normalize();let ne=r.dot(Zt);u.bank=bt(u.bank,Ie(ne*Math.min(me*3,1.3)*1.15,-1.35,1.35),yn(g,3.4))}u.p.addScaledVector(u.v,u.sp*g),u.v2=(u.v2||pe()).copy(u.v).multiplyScalar(u.sp),p.lookAt(pe(),u.v,Zt),c.setFromRotationMatrix(p).multiply(h.setFromAxisAngle(s.set(0,0,1),u.bank)),u.q.slerp(c,yn(g,9)),u.qi.copy(u.q).invert(),u.trails[0]&&t.lay(u.trails[0],a.set(...yt[u.k].eng[0]).applyQuaternion(u.q).add(u.p))},pt={p:pe(),v:pe(0,0,-1),v2:pe(),q:Ks.clone(),sp:130,bank:0,st:0,to:null,gun:0,got:0,n:0,k:"p51"},pn=()=>{pt.k=o.kind==="p51"?"spit":"p51",pt.p.copy(d.p).addScaledVector(Yt,60).addScaledVector(xs,46),pt.v.copy(Yt),pt.q.copy(Ks),pt.sp=d.v,pt.to=null,pt.st=0},H=u=>{let g=pt,P=ie(d.q,ft);if(g.st+=u,g.to&&(g.to.state==="gone"||g.to.state==="fall"||g.st>13)&&(g.to=null,g.st=0),!g.to&&g.st>(g.n?15:9)&&o.mode==="fly"&&!o.closing){let k=o.foes.filter(me=>me.state!=="fall"&&me.state!=="gone"&&(!me.big||o.left>2)&&me!==o.mark),ce=k.filter(me=>!me.big);g.to=ce[0]||k[Math.floor(Math.random()*k.length)]||null,g.st=0,g.n++,g.to&&n.shout(g.to.big?"\u05DE\u05E1\u05E4\u05E8 2 \u05EA\u05D5\u05E7\u05E3 \u05DE\u05E4\u05E6\u05D9\u05E5!":"\u05DE\u05E1\u05E4\u05E8 2 \u05E2\u05DC \u05DE\u05D8\u05D5\u05E1 \u05D4\u05E7\u05E8\u05D1!",1.6,"#a9dcff")}let K,Q=1.15;if(g.to){let k=g.to,ce=k.p.distanceTo(g.p);Fe.copy(k.p).addScaledVector(k.v2||k.v,ce/830).sub(g.p),k.big&&ce<120&&Fe.addScaledVector(Zt,70),Fe.normalize(),K=Ie((k.v2||Yt).length()+(ce-150)*.3,80,190),ce<520&&ce>90&&g.v.dot(Fe)>.992&&(g.gun-=u)<0&&(g.gun=.07,g.side=-(g.side||1),v.push({p:r.set(g.side*2.2,-.4,-2).applyQuaternion(g.q).add(g.p).clone(),o:pe(),v:Fe.clone().add(l.randomDirection().multiplyScalar(.012)).normalize().multiplyScalar(830).add(g.v2),t:1.1,n:g.n,mate:!0}),g.n+=2)}else{Be.copy(d.p).addScaledVector(d.vel,.9).addScaledVector(P,34).addScaledVector(r.set(1,0,0).applyQuaternion(d.q).setY(0).normalize(),48).addScaledVector(Zt,5),Fe.copy(Be).sub(g.p);let k=Fe.length(),ce=Fe.dot(P);Fe.addScaledVector(P,130).normalize(),K=Ie(d.v+ce*.35-d.v*.3,60,230),Q=1.6+Ie(k/300),k>2600&&pn()}g.p.y-i.h(g.p.x,g.p.z)<260&&(Fe.y=Math.max(Fe.y,.3),Fe.normalize()),s.copy(g.p).sub(d.p);let F=s.length();F<24&&Fe.addScaledVector(s.divideScalar(F||1),1.2).normalize(),g.sp+=Ie(K-g.sp,-40*u,45*u);let G=g.v.angleTo(Fe);G>1e-4&&(r.crossVectors(g.v,Fe),r.lengthSq()>1e-9&&(r.normalize(),g.v.applyAxisAngle(r,Math.min(G,Q*u)).normalize(),g.bank=bt(g.bank,Ie(r.dot(Zt)*Math.min(G*3,1.2),-1.2,1.2),yn(u,2.6)))),g.p.addScaledVector(g.v,g.sp*u),g.v2.copy(g.v).multiplyScalar(g.sp),p.lookAt(s.set(0,0,0),g.v,Zt),c.setFromRotationMatrix(p).multiply(h.setFromAxisAngle(s.set(0,0,1),g.bank)),g.q.slerp(c,yn(u,7))},Qt=(u,g)=>{if(u.ft+=g,u.vel.y-=9.8*g*(u.how==="wing"?1:.72),u.vel.multiplyScalar(Math.exp(-g*.045)),u.p.addScaledVector(u.vel,g),c.setFromAxisAngle(s.set(0,0,1),u.spin.z*g),u.q.multiply(c),p.lookAt(pe(),u.vel,Zt),h.setFromRotationMatrix(p),u.how!=="wing")u.q.slerp(h,g*.35);else{r.copy(u.vel).normalize();let B=ie(u.q,s);h.setFromUnitVectors(B,r),u.q.premultiply(c.identity().slerp(h,g*.6))}u.qi.copy(u.q).invert(),u.soot=1;let P=u.big?2.1:1.2,K=yt[u.k].eng[u.broken===2&&yt[u.k].eng[1]?1:0];a.set(...K).applyQuaternion(u.q).add(u.p),at(a,u.vel,P,g),at(a,u.vel,P,g),t.lay(u.trails[0],a),u.trails[1]&&t.lay(u.trails[1],r.set(...yt[u.k].eng[1]||K).applyQuaternion(u.q).add(u.p));let Q=i.h(u.p.x,u.p.z);(u.p.y<Q+3||u.ft>45)&&(u.p.y=Q+4,t.boom(u.p,pe(),u.big?3:1.8),qe.boom(s.copy(u.p).sub(d.p),1.2),x.push({p:u.p.clone(),t:45,n:0,k:u.big?2:1.2}),u.trails.forEach(B=>t.drop(B)),u.state="gone")},Ct=()=>{let u=null,g=9,P=ie(d.q,a).clone();o.mark=null;for(let K of o.foes){if(K.state==="fall"||K.state==="gone")continue;let Q=yt[K.k],B=K.big?[[...Q.mid],...Q.eng.filter((F,G)=>!K.dead[G])]:[Q.mid];for(let F of B){let G=l.set(...F).applyQuaternion(K.q).add(K.p),k=G.distanceTo(d.p);if(k>1300)continue;let ce=k/Eh;r.copy(G).addScaledVector(K.v2||K.v,ce).addScaledVector(d.vel,-ce).sub(d.p);let me=r.clone().normalize(),C=me.angleTo(P),ne=C/$s+k*.0012+(F===B[0]&&K.big?.25:0);C<14*$s&&ne<g+8&&(!u||ne<u.s)&&(u={f:K,r:k,an:C,s:ne,dir:me,at:r.clone(),p:G.clone()})}}return u?(o.mark=u.f,o.lead=u):o.lead=null,u},wt=(u,g)=>{let P=Ct(),K=o.jam>0;if(o.firing=g.fire&&!K&&!o.falling,o.heat=Ie(o.heat+(o.firing?u/7.5:-u/3.2)),o.heat>=1&&(o.jam=1.6,n.shout("\u05D4\u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \u05D4\u05EA\u05D7\u05DE\u05DE\u05D5",1.2,"#ffb08a")),o.jam-=u,f-=u,o.firing){for(o.flash=Math.max(o.flash,.16+Math.random()*.16),o.shake=Math.max(o.shake,.1);f<0;){f+=1/24,y=(y+1)%4;let Q=V().guns[[0,3,1,2][y]],B=s.set(...Q).applyQuaternion(d.q).add(d.p).clone(),F=ie(d.q,r).clone(),G=F;if(P&&P.r<1100){let C=I().help*$s;G=P.an<=C?P.dir.clone():F.clone().lerp(P.dir,C/P.an*.9).normalize(),P.an>C*2.6&&(G=F)}let k=P&&G!==F?P.r:420,me=d.p.clone().addScaledVector(G,k).sub(B).normalize().add(l.randomDirection().multiplyScalar(.0022)).normalize().multiplyScalar(Eh).add(d.vel);v.push({p:B,o:B.clone(),v:me,t:1.25,n:o.shots++}),o.kick=1,y%2&&qe.knock(),t.glow(B.clone().addScaledVector(F,1.2),ze(.4,.85),[1,.6,.22],.8,.035),Te(B,F)}n.pulse(.45,24)}else f=Math.max(f,0);if(qe.guns(o.firing),T-=u,g.rocket&&T<0&&o.rockets>0&&!o.falling){T=.55,o.rockets--;let Q=o.rockets%2?1:-1,B=s.set(Q*3,-1.3,-1.5).applyQuaternion(d.q).add(d.p).clone();_.push({p:B,v:d.vel.clone().addScaledVector(ie(d.q,r),30),t:0,tr:t.trail({w0:.5,w1:5,life:4,a:.6,c:[.7,.7,.68],gap:10}),aim:P&&P.r<1200&&P.an<9*$s?P.f:null}),qe.rocket(),Math.random()<.3&&qe.say("rockets"),n.pulse(1,160),o.shake=Math.max(o.shake,.3)}o.rockets<V().rockets&&(o.load=(o.load||0)+u)>14&&(o.load=0,o.rockets++)},Te=(u,g)=>{let P=t.L[t.L.length-1];P&&P.v.copy(d.vel)},Nt=(u,g)=>{let P=V(),K=s.set(1,0,0).applyQuaternion(d.q),Q=K.y,B=r.set(0,1,0).applyQuaternion(d.q),F=ie(d.q,a),G=Math.sqrt(1-Math.min(1,F.y*F.y));d.bank=Math.atan2(-Q,B.y);let k,ce=g.y*P.turn,me=0;g.free?(k=g.x*P.roll,me=Math.sin(d.bank)*.28*G):(k=Ie((g.x*1.25-d.bank)*3,-P.roll,P.roll)*Ye(G),me=Math.sin(d.bank)*.62*P.turn*G*Ie(Math.abs(g.x)*1.5+.15),!g.aimed&&Math.abs(g.y)<.06&&G>.3&&(ce=-Math.asin(Ie(F.y,-1,1))*.32)),o.falling&&(k=Math.sin(o.falling*3)*.5,ce=-.22,me=.05);let C=d.p.y-i.h(d.p.x,d.p.z);if(o.alt=C,C<420&&!o.falling){let Me=Ie((420-C)/260),Ve=-F.y;Ve>-.2&&(ce=Math.max(ce,Me*(1.1*Ie(Ve*3+.5)))),C<45&&(d.p.y+=45-C,xe(u*30,null,"land")),(!o.low||o.t-o.low>5)&&C<300&&(o.low=o.t,n.shout("\u05DC\u05DE\u05E9\u05D5\u05DA \u05DC\u05DE\u05E2\u05DC\u05D4!",1.2,"#ff9a7a"))}o.spin=(o.spin??-9)-u,o.spin>0?(k=o.spinWay*6.283/.95,ce*=.3,o.immune=!0):o.immune=!1;let ne=yn(u,6.5);d.roll+=(k-d.roll)*ne,d.pit+=(ce-d.pit)*ne,d.yaw+=((g.yaw||0)*.35-d.yaw)*ne,c.setFromAxisAngle(s.set(0,0,1),-d.roll*u),d.q.multiply(c),c.setFromAxisAngle(s.set(1,0,0),d.pit*u),d.q.multiply(c),c.setFromAxisAngle(s.set(0,1,0),-d.yaw*u),d.q.multiply(c),c.setFromAxisAngle(Zt,-me*u),d.q.premultiply(c).normalize();let ue=P.max*.84,ge=o.lead;ge&&ge.r<900&&ge.an<16*$s&&!o.falling&&(ue=Ie((ge.f.v2||d.vel).length()+(ge.r-(ge.f.big?115:130))*.2,74,P.max)),g.thr>.15&&(ue=bt(ue,P.max*1.08,g.thr)),g.thr<-.15&&(ue=bt(ue,70,-g.thr)),o.mode!=="fly"&&(ue=125),d.thr=bt(d.thr,Ie((ue-60)/(P.max-60)+(ue-d.v)*.02),yn(u,3)),d.v+=Ie((ue-d.v)*.8,-30,26)*u-9.8*F.y*.55*u,d.v=Ie(d.v,62,P.max*1.3),d.vel.copy(ie(d.q,a)).multiplyScalar(d.v),d.p.addScaledVector(d.vel,u);let we=Math.hypot(d.pit,me)*d.v/9.8+1;d.pull=bt(d.pull,we,yn(u,5))},Ye=u=>Ie((u-.15)/.4),Ke={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1};return ye(),{G:o,me:d,start:_e,menu:ye,lead:b,H:Yt,SIDE:xs,BRIDGE:Ti,get shots(){return v},kill:W,hurt:he,ouch:xe,finish:Se,spin(u){return o.mode!=="fly"||o.falling||o.spin>-1.2?!1:(o.spin=.95,o.spinWay=u,!0)},update(u,g){o.t+=u,t.begin();for(let B=m.length-1;B>=0;B--)if((m[B][0]-=u)<=0){let F=m.splice(B,1)[0][1];F()}let P=o.mode==="fly"&&!o.falling;P||(g={...Ke}),o.mode==="menu"&&(b.addScaledVector(Yt,0),(d.p.distanceTo(Ti)<5e3||d.p.z>2e3)&&d.p.copy(b).addScaledVector(Yt,-1500),g.x=Math.sin(o.t*.16)*.12),Nt(u,g),o.calm-=u,o.shake=Math.max(0,o.shake-u*2.4),o.bite=Math.max(0,(o.bite||0)-u*7),o.kick=Math.max(0,(o.kick||0)-u*16),o.rough=0;for(let B of o.foes)if(B.state==="fly"||B.state==="tease"){s.copy(B.p).sub(d.p);let F=s.length(),G=s.dot(ie(d.q,r))/F,k=B.big?150:90;F<k&&G>.93&&(o.rough=Math.max(o.rough,(1-F/k)*(B.big?1:.6)))}if(o.hurt=Math.max(0,o.hurt-u*1.6),o.flash=Math.max(0,o.flash-u*7),o.dark=Math.max(0,o.dark-u*.9),o.falling&&(o.falling+=u,o.dark=Ie((o.falling-1.7)/.8),o.falling>2.7&&ve()),o.mode==="fly"||o.mode==="end"){b.addScaledVector(Yt,I().slow*u),!o.closing&&o.mode==="fly"&&(o.togo=Math.max(0,gs-b.distanceTo(s.copy(Ti).addScaledVector(Yt,-gs).setY(_c))),o.togo<gs/2&&!E&&(E=!0,qe.say("half",!0),n.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D2\u05E9\u05E8",1.8)),o.togo<3600&&!L&&(L=!0,qe.say("near",!0),n.shout("\u05D4\u05DD \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D2\u05E9\u05E8!",2.2,"#ff9a7a")),L&&Math.random()<u*3&&o.togo<3600&&t.flak(s.copy(b).addScaledVector(Yt,ze(60,300)).addScaledVector(xs,ze(-200,200)).addScaledVector(Zt,ze(-90,60)).clone()),o.left>0&&o.togo<300?De():o.left<=0&&Se(!0));let B=o.foes.filter(F=>!F.big&&F.state!=="gone"&&F.state!=="fall").length;if(o.mode==="fly"&&!o.closing&&!B&&w<I().waves&&(A-=u)<0&&o.left>1){let F=w++%2?"bf":"fw";for(let G=0;G<I().pair;G++)o.foes.push(re(F,G));A=24,qe.say("bandits",!0),n.shout("\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DC\u05E4\u05E0\u05D9\u05DD!",1.8,"#ff9a7a")}}if(o.mode!=="menu"&&H(u),P&&!o.closing){for(let B of o.foes)if(B.big&&B.state==="fly"){s.copy(d.p).sub(B.p).applyQuaternion(B.qi);let F=Math.abs(s.z),G=Math.hypot(Math.max(0,Math.abs(s.x)-9),s.y);B.passT=(B.passT||0)-u,F<7&&G<17&&d.v>95&&B.passT<0&&(B.passT=12,o.score+=300,o.slow=Math.max(o.slow||0,.45),o.shake=Math.max(o.shake,.35),qe.pass(r.copy(B.p).sub(d.p)),n.pulse(.8,180),n.shout("\u05DE\u05E2\u05D1\u05E8 \u05E6\u05DE\u05D5\u05D3! +300",1.2,"#7dffb0"))}}o.guns=0;for(let B of o.foes)B.burst&&o.guns++;for(let B of o.foes)if(B.flash=Math.max(0,B.flash-u*5),B.state!=="gone"&&(B.state==="fall"?Qt(B,u):B.big?ut(B,u):it(B,u),P&&B.state!=="gone"&&B.p.distanceToSquared(d.p)<900)){let F=$(B,s.copy(d.p).clone(),r.copy(d.p).addScaledVector(d.vel,u).clone(),1.6);F&&o.calm<0&&(xe(34/I().hurt,B.p,"ram"),o.mode==="fly"&&(o.calm=1.2),he(B,F[0],24,d.p),t.spark(s.copy(d.p).addScaledVector(ie(d.q,r),5).clone(),d.vel,8),d.pit+=.5)}o.foes.length>14&&(o.foes=o.foes.filter(B=>B.state!=="gone"||B.big)),o.mode==="fly"?wt(u,g):(o.firing=!1,o.lead=o.mark=null,qe.guns(!1)),R-=u;for(let B=v.length-1;B>=0;B--){let F=v[B];F.t-=u,F.o.copy(F.p),F.p.addScaledVector(F.v,u);let G=F.t<0;if(F.foe){s.copy(F.p).sub(F.o);let k=s.length(),ce=Ie(r.copy(d.p).sub(F.o).dot(s)/(k*k)),me=r.copy(F.o).addScaledVector(s,ce).distanceTo(d.p);me<2.3&&P?(xe(F.dmg*ze(2.2,4),F.o.clone().addScaledVector(F.v,-1),F.by),t.spark(s.copy(d.p).addScaledVector(ie(d.q,r),3).add(pe(ze(-2,2),-.7,0).applyQuaternion(d.q)).clone(),d.vel,3),G=!0):me<9&&!F.near&&(F.near=!0,Math.random()<.5&&qe.whizz(r.sub(d.p)))}else for(let k of o.foes){if(k.state==="gone")continue;let ce=$(k,F.o,F.p,k.big?1.1:1.9);if(ce&&F.mate){t.spark(l.copy(F.p).clone(),k.v2||k.vel||k.v,1),(!k.big||o.left>1)&&he(k,ce[0],k.big?.5:.9,F.p),G=!0;break}if(ce){let me=l.copy(F.o).lerp(F.p,Math.min(1,ce[1])).clone();t.spark(me,k.v2||k.vel||k.v,2),o.bite=1,R<0&&(R=.075,qe.bite(),qe.hit(s.copy(me).sub(d.p))),Math.random()<.16&&t.chunk(me,k.v2||k.vel||k.v,1,.5,12),o.hits++,o.score+=5,he(k,ce[0],1,me),G=!0;break}}if(G){v.splice(B,1);continue}(F.foe||F.n%2===0)&&t.tracer(F.p,F.v,F.foe?.026:.022,F.foe?[.55,1,.45]:[1,.42,.1],F.foe?1.1:1)}for(let B=_.length-1;B>=0;B--){let F=_[B];F.t+=u;let G=F.v.length(),k=F.aim;k&&k.state!=="gone"&&k.state!=="fall"&&(s.copy(k.p).addScaledVector(k.v2||k.v,k.p.distanceTo(F.p)/620).sub(F.p).normalize(),F.v.normalize().lerp(s,yn(u,2.6)).normalize().multiplyScalar(G)),F.v.addScaledVector(r.copy(F.v).normalize(),(G<560?420:0)*u);let ce=F.p.clone();F.p.addScaledVector(F.v,u),t.lay(F.tr,F.p),t.puff(F.p,s.copy(F.v).multiplyScalar(.9),.6,1.1,.08,{kind:3,c:[1,.7,.35],a:.9});let me=F.t>3.2||F.p.y<i.h(F.p.x,F.p.z);for(let C of o.foes)if(C.state!=="gone"&&$(C,ce,F.p,5)){me=!0;break}if(me){t.boom(F.p,s.copy(F.v).multiplyScalar(.12).clone(),1.25),qe.boom(s.copy(F.p).sub(d.p),1.1),J(F.p,150);for(let C of o.foes){if(C.state==="gone"||C.state==="fall")continue;let ne=C.p.distanceTo(F.p);if(ne<26){let ue=s.copy(F.p).sub(C.p).applyQuaternion(C.qi).x;C.big?(he(C,ue<0?"e0":"e1",30,F.p),C.state==="fly"&&he(C,ue<0?"w0":"w1",26*(1.35-ne/26),F.p),C.state==="fly"&&he(C,"body",24,F.p)):he(C,"body",60,F.p)}}t.drop(F.tr),_.splice(B,1)}}for(let B=M.length-1;B>=0;B--){let F=M[B];F.t-=u,F.v.y-=9.8*u,F.v.multiplyScalar(Math.exp(-u*.35)),F.p.addScaledVector(F.v,u),F.q.premultiply(c.setFromAxisAngle(F.a,F.w*u)),Math.random()<u*20&&at(F.p,F.v,1.2,.1),F.t<0&&M.splice(B,1)}for(let B=x.length-1;B>=0;B--){let F=x[B];F.t-=u,F.n-=u,F.n<0&&(F.n=.75,t.puff(F.p,pe(6,17,3),16*F.k,75*F.k,15,{a:.6,drag:.03,c:[.05,.048,.046],hot:.6})),F.t<0&&x.splice(B,1)}let K=o.mode==="fly"&&!o.falling&&d.pull>3.1;K&&!o.tips&&(o.tips=[0,1].map(()=>t.trail({w0:.1,w1:1.1,life:1.5,a:.55,c:[.8,.82,.85],gap:6}))),o.tips&&(o.tips.forEach((B,F)=>{K?t.lay(B,s.set((F?1:-1)*5.3,-.8,.3).applyQuaternion(d.q).add(d.p),Ie((d.pull-3.1)*.8)):t.drop(B)}),K||(o.tips=null));let Q=1-o.hull/V().hull;o.mode==="fly"&&Q>.62&&(O||(O=t.trail({w0:1,w1:8,life:5,a:.5})),t.lay(O,s.set(0,-.5,4).applyQuaternion(d.q).add(d.p)),Math.random()<u*22&&t.puff(s.set(ze(-.4,.4),-.75,-3).applyQuaternion(d.q).add(d.p),r.copy(d.vel).multiplyScalar(.86),.5,1.8,.4,{a:.3*Q,drag:0})),o.mode==="fly"&&(o.hull=Math.min(V().hull,o.hull+(o.hurt<=0?u*1.1:0)))},mate:pt,draw(){o.mode!=="menu"&&e.put(pt.k,pt.p,pt.q,d.p,{});for(let u of o.foes)u.state!=="gone"&&e.put(u.k,u.p,u.q,d.p,u);for(let u of M)e.put(u.k,u.p,u.q,d.p,{only:u.only,soot:.7})}}}async function Ah(i){let e=ds("glove"),t=await ci("glove.webp"),n=e.attributes.position,s=e.attributes.normal,r=n.count,a=.0082,l=[],c=h=>{let p=new Float32Array(r*3),d=pe(),o=-3.4,v=8.1,_=3.15;for(let M=0;M<r;M++){let x=n.getX(M),f=n.getY(M),y=n.getZ(M),T=Ie((x-3.1)/1.3)*Ie((f+13)/3)*(f<1.4?1:0)*(f>-13?1:0);if(x>3.6+Math.max(0,(f+4)*.12)&&f<1.5&&f>-12.5&&h>0){let A=1.25*h*Ie((x-3.2)/1.6),b=x-3.2,m=y-v+.5,E=Math.cos(A),L=Math.sin(A);x=3.2+b*E-m*L*.4,y=v-.5+b*L+m*E,f=bt(f,f*.55-5.4,h*Ie((x-2.6)/1.4))}else if(f>o){let A=(f-o)*h,b=Math.min(3.3,A/_),m=v+_-y,E=o+Math.sin(b)*m,L=v+_-Math.cos(b)*m;f=h<.02?f:E,y=h<.02?y:L}p[M*3]=x,p[M*3+1]=f-o,p[M*3+2]=y-v-_}return p};for(let h of[!1,!0]){let p=new kt,d=T=>{if(h)for(let w=0;w<T.length;w+=3)T[w]*=-1;return T},o=d(c(1)),v=d(c(.12));p.setAttribute("position",new It(o,3)),p.setAttribute("open",new It(v,3)),p.setAttribute("uv",e.attributes.uv);let _=e.index.array.slice();if(h)for(let T=0;T<_.length;T+=3)[_[T],_[T+1]]=[_[T+1],_[T]];p.setIndex(new It(_,1));{let T=new Map,w=[],A=new Int32Array(r);for(let R=0;R<r;R++){let N=[n.getX(R),n.getY(R),n.getZ(R)].map(I=>Math.round(I*200)).join(),O=T.get(N);O===void 0&&(T.set(N,O=w.length),w.push(pe())),A[R]=O}let b=pe(),m=pe(),E=pe();for(let R=0;R<_.length;R+=3){b.fromArray(o,_[R]*3),m.fromArray(o,_[R+1]*3).sub(b),E.fromArray(o,_[R+2]*3).sub(b),m.cross(E);for(let N=0;N<3;N++)w[A[_[R+N]]].add(m)}let L=new Float32Array(r*3);for(let R=0;R<r;R++)w[A[R]].clone().normalize().toArray(L,R*3);p.setAttribute("normal",new It(L,3))}let M={uH:{value:new tt},uOp:{value:0},uA:{value:t},uM:{value:new tt},u0:{value:pe()},u1:{value:pe()},u2:{value:pe()}},x=new dt(p,qt("varying vec3 vN; varying vec2 vU;",`vec3 p=mix(position,open,uOp)*${a}; vec4 w=uH*vec4(p,1.); vP=(uM*w).xyz; vN=mat3(uM)*mat3(uH)*normal; vU=uv;`,"vec3 t=texture2D(uA,vU).rgb; float l=dot(t,vec3(.3,.5,.2)), w=ns(vec3(vU*23.,1.)); t=mix(vec3(.10,.048,.02),vec3(.27,.145,.065),smoothstep(.0,.55,l+w*.16)); c=lit(vP,normalize(vN),t,.52,vec3(.04),.75,.8);",{vdef:"attribute vec3 open; uniform mat4 uH,uM; uniform float uOp;",def:"uniform sampler2D uA;",u:M}));x.frustumCulled=!1,i.add(x);let f=new ss(1,1,1,18,34,!0),y=new dt(f,qt("varying vec3 vN,vO;","float t=position.y+.5, a=atan(position.x,position.z); vec3 A=mix(u0,u1,t), B=mix(u1,u2,t); vec3 q=mix(A,B,t), T=normalize(mix(u1-u0,u2-u1,t)), X=normalize(cross(T,vec3(.01,1.,.02))), Y=cross(X,T); float r=mix(.043,.072,smoothstep(0.,.45,t)); r=mix(r,.086,smoothstep(.6,1.,t)); r*=1.+.055*sin(t*52.+sin(a*2.)*1.6)*(1.-t*.4)+.03*sin(t*31.-a*3.); r=mix(.05,r,smoothstep(0.,.045,t)); vec3 d=X*sin(a)+Y*cos(a); vP=(uM*vec4(q+d*r,1.)).xyz; vN=mat3(uM)*normalize(d-T*.16*cos(t*52.+sin(a*2.)*1.6)); vO=vec3(a,t,0.);","float w=ns(vec3(vO.x*3.,vO.y*26.,1.)), g=ns(vec3(vO.x*30.,vO.y*200.,4.)); vec3 ab=mix(vec3(.075,.036,.018),vec3(.20,.105,.048),w*.7+g*.3); if(vO.y<.13) ab=vec3(.05,.03,.018)*(.6+.8*step(.5,fract(vO.x*14.))); c=lit(vP,normalize(vN),ab,.5,vec3(.04),.7,.75);",{vdef:"uniform vec3 u0,u1,u2; uniform mat4 uM;",u:M,side:Wt}));y.frustumCulled=!1,i.add(y),l.push({left:h,hand:x,sleeve:y,u:M})}return l}var Dn=(i,e)=>i.font=`${e}px Secular, sans-serif`;function Rh(i){let e=[],t=new Tn(2,2);for(let s=0;s<16;s++){let r=new dt(t,new tn({transparent:!0,depthTest:!1,depthWrite:!1,blending:En,uniforms:{v:{value:1},k:{value:0},col:{value:new lt},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k,a,v; uniform vec3 col; varying vec2 u; float L(float d,float w){ float e=fwidth(d); return smoothstep(w+e,w-e,abs(d)); }
    void main(){ float r=length(u), x=0.; if(k<.5) x=max(L(r-.72,.055),smoothstep(.13,.09,r)); else if(k<1.5){ vec2 q=abs(u); float b=max(q.x,q.y); x=L(b-.86,.035)*step(.52,min(q.x,q.y)); } else if(k<2.5){ vec2 q=vec2(abs(u.x),u.y); float d=max(dot(q-vec2(0.,.8),normalize(vec2(1.,.62))),-(q.y+.55)-0.); float d2=dot(q-vec2(0.,.05),normalize(vec2(1.,.62))); x=smoothstep(.03,-.03,d)*smoothstep(-.03,.03,d2); } else if(k<3.5) x=smoothstep(.5,.4,abs(u.x)+abs(u.y)); else if(k<4.5) x=L(r-.6,.045); else if(k<5.5){ float an=atan(u.x,u.y)/6.2832+.5; x=max(L(r-.9,.05)*step(an,v),L(r-.9,.05)*.22); } else if(k<6.5){ vec2 q=abs(u); x=L(q.x-q.y,.075)*step(.45,q.x)*step(q.x,.95); } else x=smoothstep(.09,.0,abs(r-.86))*smoothstep(.45,.15,abs(atan(u.x,u.y))); float s=x; if(s*a<.01) discard; gl_FragColor=vec4(col,s*a); }`}));r.renderOrder=20,r.frustumCulled=!1,r.visible=!1,i.add(r),e.push(r)}let n=0;return{begin(){n=0},put(s,r,a,l,c,h=1,p=0,d=40,o=1){if(n>=e.length)return;let v=e[n++];v.visible=!0,v.position.copy(r).multiplyScalar(d),v.scale.setScalar(a*d),v.quaternion.copy(c),p&&v.rotateZ(p),v.material.uniforms.k.value=s,v.material.uniforms.col.value.set(l),v.material.uniforms.a.value=h,v.material.uniforms.v.value=o},end(){for(let s=n;s<e.length;s++)e[s].visible=!1}}}var hi=1600,vs=1e3,_s=[2.72,1.7];function Ch(){let i=Zs(_s[0],_s[1],hi),e=[];i.renderOrder=30;let t="menu",n="#26241c",s="#a8260f",r="rgba(38,36,28,.62)",a=(o,v,_,M,x,f=n,y="center")=>{Dn(o,x),o.textAlign=y,o.fillStyle=f,o.fillText(v,_,M)},l=Object.assign(document.createElement("canvas"),{width:hi,height:vs});{let o=l.getContext("2d");o.fillStyle="#3b2c1d",o.beginPath(),o.roundRect(4,4,hi-8,vs-8,34),o.fill(),o.strokeStyle="#1f160d",o.lineWidth=8,o.stroke(),o.save(),o.shadowColor="rgba(0,0,0,.55)",o.shadowBlur=22,o.shadowOffsetY=6;let v=o.createLinearGradient(0,0,hi,vs);v.addColorStop(0,"#e6dabb"),v.addColorStop(.6,"#dccfab"),v.addColorStop(1,"#cdbd93"),o.fillStyle=v,o.fillRect(34,34,hi-68,vs-68),o.restore();for(let M=0;M<5200;M++)o.fillStyle=`rgba(${M%2?"90,70,35":"255,250,230"},${Math.random()*.11})`,o.fillRect(34+Math.random()*(hi-70),34+Math.random()*(vs-70),1+Math.random()*3,1+Math.random()*3);o.strokeStyle="rgba(90,65,30,.13)",o.lineWidth=3;for(let M of[hi/3,hi*2/3])o.beginPath(),o.moveTo(M,34),o.lineTo(M+3,vs-34),o.stroke();let _=o.createLinearGradient(0,0,0,62);_.addColorStop(0,"#c9c6bb"),_.addColorStop(1,"#6f6c62"),o.fillStyle=_,o.beginPath(),o.roundRect(hi/2-150,0,300,46,12),o.fill()}let c=(o,v,_,M,x,f,y,T)=>{e.push([v,_,M,x,f]),o.fillStyle=T?"rgba(255,252,238,.85)":y?"rgba(255,250,232,.6)":"rgba(255,250,232,.26)",o.fillRect(_,M,x,f),o.strokeStyle=T?n:"rgba(38,36,28,.45)",o.lineWidth=T?6:3,o.strokeRect(_,M,x,f),y&&(o.strokeStyle=s,o.lineWidth=8,o.lineJoin="round",o.beginPath(),o.moveTo(_-7,M-4),o.lineTo(_+x+5,M-7),o.lineTo(_+x+7,M+f+5),o.lineTo(_-5,M+f+7),o.lineTo(_-8,M-12),o.stroke(),f>200&&(o.lineWidth=11,o.lineCap="round",o.beginPath(),o.moveTo(_+22,M+36),o.lineTo(_+38,M+54),o.lineTo(_+70,M+14),o.stroke()))},h=(o,v,_,M,x,f,y,T,w)=>{e.push([v,_,M,x,f]),o.save(),o.shadowColor="rgba(0,0,0,.4)",o.shadowBlur=w?20:8,o.shadowOffsetY=5,o.fillStyle=w?"#c93217":s,o.beginPath(),o.roundRect(_,M,x,f,14),o.fill(),o.restore(),o.strokeStyle="rgba(255,240,205,.6)",o.lineWidth=4,o.beginPath(),o.roundRect(_+9,M+9,x-18,f-18,8),o.stroke(),a(o,y,_+x/2,M+f/2+4,T,"#fff4da")},p=(o,v,_,M)=>{o.save(),o.translate(v,_),o.transform(1,-.05,-.2,1,0,0),o.direction="ltr",o.lineJoin="round",Dn(o,M),o.textAlign="right",o.strokeStyle=n,o.lineWidth=M*.17,o.strokeText("Mustang",0,0),o.fillStyle="#f0b429",o.fillText("Mustang",0,0),o.restore(),o.direction="rtl"},d=(o,v,_,M,x,f)=>{o.save(),o.translate(_,M),o.rotate(-.16),o.globalAlpha=.82,Dn(o,x);let y=o.measureText(v).width+x*.9;o.strokeStyle=f,o.lineWidth=x*.09,o.strokeRect(-y/2,-x*.78,y,x*1.5),a(o,v,0,x*.05,x,f),o.restore()};return i.paint=(o,v,_)=>i.draw([t=_.mode,o.kind,o.level,v,_.flip,_.how,o.score].join(),(M,x,f)=>{if(e.length=0,M.drawImage(l,0,0),t==="menu"){p(M,x-84,132,104),a(M,"\u05DE\u05E9\u05D9\u05DE\u05D4 1: \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",622,104,40,n,"left"),a(M,"2. \u05D4\u05E8\u05DB\u05D1\u05EA, 3. \u05D4\u05E2\u05D9\u05E8: \u05D1\u05E7\u05E8\u05D5\u05D1",622,152,28,r,"left");{let y=i.map;M.save(),M.translate(330,392),M.rotate(-.028),M.shadowColor="rgba(0,0,0,.45)",M.shadowBlur=16,M.shadowOffsetY=6,M.fillStyle="#f7f2e2",M.fillRect(-258,-300,516,600),M.shadowColor="transparent";let T=484;if(y){M.drawImage(y.c,-T/2,-284,T,T);let w=E=>[E[0]/y.N*T-T/2,E[1]/y.N*T-284],A=(E,L,R)=>{Dn(M,34);let N=M.measureText(E).width;M.fillStyle="rgba(247,242,226,.88)",M.fillRect(L-N/2-10,R-24,N+20,46),a(M,E,L,R+2,34,s)},b=w(y.a),m=w(y.b);A("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",b[0]+150,b[1]+6),A("\u05D4\u05D2\u05E9\u05E8",m[0]+6,m[1]+62)}a(M,"\u05D4\u05D3\u05E0\u05D5\u05D1\u05D4, 1944",0,250,36,n),M.restore()}["p51","spit","f6f"].forEach((y,T)=>{let w=yt[y],A=292,b=x-70-(T+1)*A-T*22,m=200,E=o.kind===y;c(M,"kind:"+y,b,m,A,350,E,v==="kind:"+y),i.pics&&M.drawImage(i.pics[y],b+4,m+6,A-8,(A-8)*380/640),a(M,w.name,b+A/2,m+196,38),[["\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",w.max/190],["\u05D6\u05E8\u05D9\u05D6\u05D5\u05EA",(w.roll/2.25+w.turn/1.12)/2],["\u05D7\u05D5\u05D6\u05E7",w.hull/150]].forEach(([L,R],N)=>{let O=m+240+N*36;a(M,L,b+A-22,O,28,n,"right");for(let I=0;I<5;I++)M.beginPath(),M.arc(b+A-140-I*27,O-1,9,0,7),M.fillStyle=I<Math.round(R*5)?n:"rgba(38,36,28,.18)",M.fill()})}),Qs.forEach((y,T)=>{let A=x-70-(T+1)*292-T*22,b=592;c(M,"level:"+T,A,b,292,92,o.level===T,v==="level:"+T),a(M,y.name,A+292-24,b+48,46,n,"right"),a(M,`${y.n} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD`,A+24,b+48,32,r,"left")}),h(M,"go",x-70-920,726,920,122,"\u05DC\u05D4\u05DE\u05E8\u05D9\u05D0",78,v==="go"),c(M,"flip",90,726,480,122,!1,v==="flip"),a(M,"\u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D0\u05DC\u05D9\u05DA:",330,768,32,r),a(M,_.flip?"\u05D4\u05D0\u05E3 \u05D9\u05D5\u05E8\u05D3":"\u05D4\u05D0\u05E3 \u05E2\u05D5\u05DC\u05D4",330,814,40),a(M,_.how,x/2,912,34,n)}else{let y=t==="end";p(M,x-80,120,84),a(M,y?"\u05D3\u05D5\u05D7 \u05DE\u05E9\u05D9\u05DE\u05D4":"\u05D4\u05E4\u05E1\u05E7\u05D4",x/2-40,130,88,n),y?(a(M,o.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5, \u05D4\u05D2\u05E9\u05E8 \u05E0\u05D9\u05E6\u05DC":o.why||`${o.left} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8`,x/2-40,214,44,r),[["\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",`${o.all-o.left} \u05DE\u05EA\u05D5\u05DA ${o.all}`],["\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",o.kills-(o.all-o.left)],["\u05E4\u05D2\u05D9\u05E2\u05D5\u05EA",o.shots?Math.round(o.hits/o.shots*100)+"%":"0%"],["\u05E0\u05D9\u05E7\u05D5\u05D3",o.score.toLocaleString("en")],["\u05E9\u05D9\u05D0",o.record?"\u05E9\u05D9\u05D0 \u05D7\u05D3\u05E9!":(o.best||0).toLocaleString("en")]].forEach(([T,w],A)=>{let b=312+A*82;a(M,T,x-190,b,46,n,"right"),a(M,String(w),640,b,50,A===4&&o.record?s:n,"left"),M.strokeStyle="rgba(38,36,28,.3)",M.lineWidth=2,M.beginPath(),M.moveTo(630,b+38),M.lineTo(x-180,b+38),M.stroke()}),d(M,o.won?"\u05D4\u05D5\u05E9\u05DC\u05DE\u05D4":"\u05E0\u05DB\u05E9\u05DC\u05D4",360,470,104,o.won?"#3d6a2c":s)):[..._.help].forEach((T,w)=>{Dn(M,44);let A=M.measureText(T).width;a(M,T,x/2,290+w*84,Math.min(44,44*(x-200)/A))}),h(M,y?"go":"on",x/2+20,760,640,130,y?"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD":"\u05DC\u05D4\u05DE\u05E9\u05D9\u05DA",68,v===(y?"go":"on")),c(M,"menu",x/2-660,760,640,130,!1,v==="menu"),a(M,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",x/2-340,828,56)}}),i.at=(o,v)=>{let _=(o/_s[0]+.5)*hi,M=(.5-v/_s[1])*vs;return e.find(([,x,f,y,T])=>_>x&&_<x+y&&M>f&&M<f+T)?.[0]||""},i.hot=e,i.next=(o,v,_)=>{let M=e.find(w=>w[0]===o);if(!M)return e.find(w=>w[0]==="go"||w[0]==="on")?.[0]||"";let x=M[1]+M[3]/2,f=M[2]+M[4]/2,y=o,T=1e9;for(let w of e){if(w===M)continue;let A=w[1]+w[3]/2-x,b=w[2]+w[4]/2-f,m=A*v+b*_,E=Math.abs(A*_)+Math.abs(b*v);if(m<40)continue;let L=m+E*1.6;L<T&&(T=L,y=w[0])}return y},i}var fn=i=>document.getElementById(i),Dt=new Bo({antialias:!0,powerPreference:"high-performance"}),kn=new Zn,Kt=new cn(68,innerWidth/innerHeight,.07,9e4),di=new Yn,Hr=Math.PI/180;Dt.toneMapping=On;Dt.lightSky=new URLSearchParams(location.search).has("light");Dt.outputColorSpace=$t;Dt.setPixelRatio(Math.min(devicePixelRatio,1.5));Dt.xr.enabled=!0;Dt.xr.setReferenceSpaceType("local-floor");Dt.xr.setFoveation(1);document.body.prepend(Dt.domElement);kn.add(di);di.add(Kt);var yc=()=>{if(Dt.xr.isPresenting)return;let i=innerWidth/innerHeight;Kt.aspect=i,Kt.fov=i>1?68:90,Kt.updateProjectionMatrix(),Dt.setSize(innerWidth,innerHeight)};yc();addEventListener("resize",yc);var Jo=[],js=i=>{let e=String(i?.message||i).slice(0,300);if(Jo.length>3||Jo.includes(e))return;Jo.push(e),console.error(i);let t=fn("fault")||fn("page").appendChild(Object.assign(document.createElement("p"),{id:"fault",dir:"ltr"}));t.style.cssText="font:15px/1.4 monospace;color:#ffb0a0",t.textContent=Jo.join(" | ")};Dt.debug.onShaderError=(i,e,t,n)=>js("shader: "+(i.getShaderInfoLog(t)||"")+(i.getShaderInfoLog(n)||"")+(i.getProgramInfoLog(e)||""));Dt.domElement.addEventListener("webglcontextlost",()=>js("graphics memory lost"));addEventListener("error",i=>js(i.error||i.message));addEventListener("unhandledrejection",i=>js(i.reason));(async()=>{let i=0,e=()=>{fn("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.min(99,Math.round(++i/17*100))}%`};await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]),await ph(),e();let[t,n,s,r,a]=await Promise.all([mh(kn,e,Dt),xh(kn,e),vh(kn,Dt),_h(kn),Ah(kn)]),l={mode:"menu",flip:localStorage.getItem("air-flip")==="1",how:"",help:[],paused:!1},c=Rh(kn),h=Ch(),p=Zs(3.2,.52,1280),d=Zs(1,.3,256);kn.add(h,p,d),p.renderOrder=28,d.renderOrder=21;let o=1,v=0,_="go",M=()=>{},x=(de,Re=1.8,Ee="#ffffff")=>{p.draw(de+Ee,(ke,gt,Oe)=>{ke.shadowColor="rgba(0,0,0,.6)",ke.shadowBlur=18,Dn(ke,118);let et=ke.measureText(de).width;et>gt*.94&&Dn(ke,118*gt*.94/et),ke.lineJoin="round",ke.lineWidth=16,ke.strokeStyle="rgba(8,12,18,.85)",ke.strokeText(de,gt/2,Oe/2),ke.shadowBlur=0,ke.fillStyle=Ee,ke.fillText(de,gt/2,Oe/2)}),v=Re,o=Re},f=wh(t,n,r,{shout:x,pulse:(de,Re)=>M(de,Re),hole:()=>s.hole(),whole:()=>s.whole(),end:()=>{l.mode="end",_="go",w=.7,document.exitPointerLock?.()}}),y=f.G,T=f.me,w=0,A=de=>{y.kind=de,s.dress(de);for(let Re in n.own)n.own[Re].visible=Re===de};A(localStorage.getItem("air-kind")in{p51:1,spit:1,f6f:1}?localStorage.getItem("air-kind"):"p51"),y.level=Ie(+(localStorage.getItem("air-level")??0),0,2);let b=new dt(new Tn(2,2),new tn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{d:{value:0},h:{value:0},g:{value:0}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform float d,h,g; varying vec2 u; void main(){ float r=length(u); float p=h*smoothstep(.55,1.35,r)*.75, q=g*smoothstep(.45,1.2,r); float a=1.-(1.-d)*(1.-p)*(1.-q); gl_FragColor=vec4(vec3(.5,.02,.0)*p*(1.-d)/max(a,.001),a); }"}));b.renderOrder=40,b.frustumCulled=!1,kn.add(b);let m=de=>{if(!de||w>0)return;qe.switch(de!=="menu");let[Re,Ee]=de.split(":");Re==="kind"?(A(Ee),localStorage.setItem("air-kind",Ee)):Re==="level"?(y.level=+Ee,localStorage.setItem("air-level",Ee)):Re==="flip"?(l.flip=!l.flip,localStorage.setItem("air-flip",l.flip?1:0)):Re==="go"?(l.mode="fly",l.paused=!1,s.whole(),f.start(),O.set(0,0,-1).applyQuaternion(T.q),L(),w=.4):Re==="on"?(l.mode="fly",l.paused=!1,qe.loud(),L(),w=.3):Re==="menu"&&(l.mode="menu",l.paused=!1,qe.loud(),s.whole(),f.menu(),_="go",w=.3)},E=()=>{l.mode==="fly"&&(l.mode="pause",l.paused=!0,_="on",w=.3,qe.guns(!1),document.exitPointerLock?.())},L=()=>{N.on&&!rn&&Dt.domElement.requestPointerLock?.()?.catch?.(()=>{})},R={},N={on:!1,fire:!1,rocket:!1,mx:0,my:0,look:0,x:0,y:0,held:!1},O=pe(0,0,-1),I=new Mr,V=pe(),ee=new Rn;addEventListener("keydown",de=>{if(!de.repeat&&(R[de.code]=!0,!!N.on&&(de.code==="KeyP"&&(l.paused?m("on"):E()),de.code==="KeyQ"&&f.spin(-1)&&qe.whizz(pe(-3,0,0)),de.code==="KeyE"&&f.spin(1)&&qe.whizz(pe(3,0,0)),l.mode!=="fly"))){let Re={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[de.code];Re&&(_=h.next(_,...Re)),(de.code==="Enter"||de.code==="Space")&&m(_)}}),addEventListener("keyup",de=>{R[de.code]=!1}),addEventListener("blur",()=>{for(let de in R)R[de]=!1;N.fire=N.rocket=!1});let ie=Dt.domElement;ie.addEventListener("contextmenu",de=>de.preventDefault());let z=(de,Re)=>(I.setFromCamera({x:de/innerWidth*2-1,y:1-Re/innerHeight*2},Kt),j(I.ray)),j=de=>{if(h.updateMatrixWorld(!0),ee.setFromNormalAndCoplanarPoint(pe(0,0,1).transformDirection(h.matrixWorld),pe().setFromMatrixPosition(h.matrixWorld)),!de.intersectPlane(ee,V))return null;let Re=h.worldToLocal(V.clone());return Math.abs(Re.x)<_s[0]/2&&Math.abs(Re.y)<_s[1]/2?h.at(Re.x,Re.y):null};ie.addEventListener("mousemove",de=>{if(!rn){if(document.pointerLockElement)N.mx+=de.movementX,N.my+=de.movementY;else if(l.mode!=="fly"){let Re=z(de.clientX,de.clientY);Re&&Re!==_&&qe.hover(),Re&&(_=Re),ie.style.cursor=Re?"pointer":""}}}),ie.addEventListener("mousedown",de=>{if(!(rn||!N.on)){if(l.mode!=="fly"){let Re=z(de.clientX,de.clientY);Re&&m(Re);return}if(!document.pointerLockElement)return L();de.button===2?N.rocket=!0:N.fire=!0}}),addEventListener("mouseup",de=>{de.button===2?N.rocket=!1:N.fire=!1}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&l.mode==="fly"&&N.on&&!rn&&E()});let X={id:null,x:0,y:0,sx:0,sy:0},re=fn("pad");ie.addEventListener("touchstart",de=>{de.preventDefault();for(let Re of de.changedTouches)if(l.mode!=="fly"){let Ee=z(Re.clientX,Re.clientY);Ee&&m(Ee)}else X.id===null&&Object.assign(X,{id:Re.identifier,x:Re.clientX,y:Re.clientY,sx:0,sy:0})},{passive:!1}),ie.addEventListener("touchmove",de=>{de.preventDefault();for(let Re of de.changedTouches)if(Re.identifier===X.id){let Ee=Math.min(innerWidth,innerHeight)*.17;X.sx=Ie((Re.clientX-X.x)/Ee,-1,1),X.sy=Ie((Re.clientY-X.y)/Ee,-1,1)}},{passive:!1});for(let de of["touchend","touchcancel"])ie.addEventListener(de,Re=>{for(let Ee of Re.changedTouches)Ee.identifier===X.id&&(X.id=null,X.sx=X.sy=0)});for(let[de,Re]of[["bfire","fire"],["brock","rocket"]]){fn(de).addEventListener("touchstart",Ee=>{Ee.preventDefault(),N[Re]=!0},{passive:!1});for(let Ee of["touchend","touchcancel"])fn(de).addEventListener(Ee,()=>{N[Re]=!1})}fn("broll").addEventListener("touchstart",de=>{de.preventDefault(),f.spin(X.sx<0?-1:1)},{passive:!1}),fn("bstop").addEventListener("touchstart",de=>{de.preventDefault(),E()},{passive:!1});let _e=de=>[0,1].map(Re=>{let Ee=Dt.xr[de](Re);return Ee.addEventListener("connected",ke=>{Ee.userData.side=ke.data.handedness,Ee.userData.src=ke.data}),Ee.addEventListener("disconnected",()=>{Ee.userData.side=Ee.userData.src=null}),di.add(Ee),Ee}),ye=_e("getControllerGrip"),ae=_e("getController"),W=(de,Re=ye)=>Re.find(Ee=>Ee.userData.side===de),q=de=>W(de)?.userData.src?.gamepad;M=(de,Re)=>{for(let Ee of["left","right"])q(Ee)?.hapticActuators?.[0]?.pulse?.(Ie(de),Re)};let J=new dt(new ss(.0025,.0025,1,6).rotateX(Math.PI/2).translate(0,0,-.5),new is({color:"#ffd98a",transparent:!0,opacity:.75,depthTest:!1})),he=new dt(new vr(.016,20),new is({color:"#ffffff",depthTest:!1}));J.renderOrder=31,he.renderOrder=32,J.visible=he.visible=!1,kn.add(J,he);let D="right",$={},xe=null,le={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1},ve=new Rt,Se=new Rt,De=new Rt,ut=new Rt,Xe=new tt,at=new tt,Fe=new tt,Be=pe(),ft=pe(),it=pe(),pt=pe(1,1,1),pn=new bn(0,0,0,"YXZ"),H=pe(0,1,0),Qt=de=>Math.abs(de)<.12?0:(de-Math.sign(de)*.12)/.88,Ct=(de,Re)=>{Object.assign(le,{x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1});let Ee=0;if(Re){let ke=q("left"),gt=q("right"),Oe=!!gt?.buttons[4]?.pressed,et=!!gt?.buttons[5]?.pressed,Tt=!!ke?.buttons[5]?.pressed||!!ke?.buttons[4]?.pressed,oe=(gt?.buttons[0]?.value||0)>.5,Ze=(ke?.buttons[0]?.value||0)>.5,st=Qt(gt?.axes[2]||0),Vt=Qt(gt?.axes[3]||0),Ut=Qt(ke?.axes[2]||0),S=Qt(ke?.axes[3]||0),U=W("right");if((gt?.buttons[1]?.value||0)>.5&&U&&l.mode==="fly"?(ve.copy(U.quaternion),xe||(xe=ve.clone().invert()),Se.copy(xe).premultiply(ve),Be.set(0,1,0).applyQuaternion(Se),Me&&Be.applyQuaternion(ut.setFromAxisAngle(H,-Me.y)),st=Ie(Math.atan2(Be.x,Be.y)/.55,-1,1),Vt=Ie(Math.atan2(Be.z,Be.y)/.45,-1,1),Math.abs(st)<.07&&(st=0),Math.abs(Vt)<.07&&(Vt=0)):xe=null,l.mode==="fly"){le.x=st,Ee=Vt,le.yaw=Ut,le.thr=-S,le.fire=oe,le.rocket=Ze;let te=!!gt?.buttons[3]?.pressed||Oe||et;te&&!$.k&&f.spin(st<0||et&&!Oe?-1:1)&&qe.whizz(pe(2,0,0)),$.k=te,Tt&&!$.y&&E()}else{oe&&!$.tr&&(D==="right"?m(_):D="right"),Ze&&!$.tl&&(D==="left"?m(_):D="left");let te=Math.abs(st)>Math.abs(Ut)?st:Ut,Y=Math.abs(Vt)>Math.abs(S)?Vt:S,Z=Math.max(Math.abs(te),Math.abs(Y))>.6;Z&&!$.big&&(_=Math.abs(te)>Math.abs(Y)?h.next(_,Math.sign(te),0):h.next(_,0,Math.sign(Y)),$.stick=3),$.big=Z,Tt&&!$.y&&l.mode==="pause"&&m("on")}Object.assign($,{tr:oe,tl:Ze,y:Tt}),$.stick=($.stick||0)-de}else if(N.on){le.thr=(R.KeyW?1:0)-(R.KeyS?1:0),le.yaw=(R.KeyD?1:0)-(R.KeyA?1:0),le.fire=N.fire||!!R.Space,le.rocket=N.rocket||!!R.KeyX;let ke=(R.ArrowRight?1:0)-(R.ArrowLeft?1:0),gt=(R.ArrowDown?1:0)-(R.ArrowUp?1:0);if(rn)le.x=Math.sign(X.sx)*Math.abs(X.sx)**1.4,Ee=Math.sign(X.sy)*Math.abs(X.sy)**1.4;else if(ke||gt)N.kx=bt(N.kx||0,ke,yn(de,7)),N.ky=bt(N.ky||0,gt,yn(de,7)),le.x=N.kx,Ee=N.ky,O.set(0,0,-1).applyQuaternion(T.q);else{N.kx=N.ky=0;let Oe=Be.set(1,0,0).applyQuaternion(Kt.getWorldQuaternion(ve)),et=ft.set(0,1,0).applyQuaternion(ve),Tt=.0021*(l.flip?-1:1);O.addScaledVector(Oe,N.mx*.0021).addScaledVector(et,-N.my*Tt).normalize(),it.copy(O).applyQuaternion(De.copy(T.q).invert()),Math.acos(Ie(-it.z,-1,1))>.62&&(it.set(it.x,it.y,0).normalize().multiplyScalar(Math.sin(.62)),it.z=-Math.cos(.62),O.copy(it).applyQuaternion(T.q));let Ze=Math.atan2(it.x,-it.z),st=Math.atan2(it.y,-it.z),Vt=Math.abs(Ze)<.02?0:Ze;le.x=Ie(Vt*3.4,-1,1),le.y=Ie(st*4.2,-.8,1),le.yaw=Ie(Ze*5,-1,1),le.aimed=!0}}N.mx=N.my=0,le.aimed||(le.y=Ie(Ee*(l.flip?-1:1),-1,1)),(w>0||l.mode!=="fly")&&(le.fire=le.rocket=!1)},wt={right:new tt().makeBasis(pe(0,1,0),pe(0,0,-1),pe(-1,0,0)),left:new tt().makeBasis(pe(0,-1,0),pe(0,0,-1),pe(1,0,0)),flat:new tt().makeBasis(pe(-1,0,0),pe(0,0,-1),pe(0,-1,0))},Te=[0,0],Nt=pe(),Ye=pe(),Ke=(de,Re)=>{a.forEach((Ee,ke)=>{let gt=Ee.left?"left":"right",Oe=W(gt),et=Ee.left?s.lever:s.stick.a.visible?s.stick.a:s.stick.b;et.updateMatrix(),at.copy(et.matrix).multiply(Fe.makeTranslation(...Ee.left?u.left:u.right)).multiply(Fe.makeRotationFromEuler(Ee.left?u.le:u.re)).multiply(Ee.left?wt.flat:wt.right),at.decompose(Nt,ve,it);let Tt=0;Re&&Oe?.visible&&Oe.position.lengthSq()>.001&&(Oe.updateMatrixWorld(!0),Fe.copy(Xe).invert().multiply(Oe.matrixWorld).multiply(wt[gt]).decompose(Ye,Se,it),Tt=Nt.distanceTo(Ye)>.4||l.mode!=="fly"?1:0),Te[ke]=bt(Te[ke],Tt,yn(de,9)),Te[ke]>.01&&(Nt.lerp(Ye,Te[ke]),ve.slerp(Se,Te[ke]));let oe=Ee.u;oe.uM.value=Xe,oe.uH.value.compose(Nt,ve,pt),oe.uOp.value=Te[ke]*.6,oe.u0.value.set(0,-.116,-.025).applyMatrix4(oe.uH.value);let Ze=Ee.left?-1:1;oe.u2.value.set(Ze*.2,-.27,.1),oe.u1.value.copy(oe.u2.value).add(oe.u0.value).multiplyScalar(.5).add(Be.set(Ze*.13,-.12,.05))})},u={right:pe(0,.425,.031),left:pe(.022,.15,0),re:new bn(-.12,.25,0),le:new bn(.25,0,0)},g=de=>{let Re=s.u.uN.value,Ee=T.v*3.6,ke=Math.max(0,T.p.y-0),gt=Be.set(0,0,-1).applyQuaternion(T.q),Oe=T.vel.y,et=Math.atan2(gt.x,-gt.z),Tt=y.falling?1:0,oe=yn(de,6),Ze=(Ut,S)=>{Re[Ut].x+=(S*Hr-Re[Ut].x)*oe};Ze(0,-150+300*Ie(Ee/800)),Re[1].x=ke%1e3/1e3*6.2832,Re[1].y=ke/1e4*6.2832,Ze(3,Ie(Oe/40,-1,1)*170),Ze(4,Ie(T.bank,-1,1)*26),Re[4].y=bt(Re[4].y,Ie(-T.yaw*.5,-.3,.3),oe),Re[5].x=et,Ze(6,-135+270*(.25+.62*T.thr)*(Tt?.1:1)),Ze(7,-135+270*(.42+.26*T.thr));let st=1-y.hull/yt[y.kind].hull;Ze(8,-135+270*(.66+st*.3)),Ze(9,-135+270*(.68-st*.5)),Ze(10,-135+270*(.86-y.t*4e-4));let Vt=new Date;Re[11].x=Vt.getMinutes()/60*6.2832,Re[11].y=(Vt.getHours()%12/12+Vt.getMinutes()/720)*6.2832,s.u.uAtt.value.set(Math.asin(Ie(gt.y,-1,1)),T.bank),s.u.uWarn.value.set(st>.62&&y.t%.6<.3?1:.04,y.rockets>0?1:.04)},P=()=>{let de=yt[y.kind];if(y.mode==="menu"){s.words.forEach(oe=>{oe.visible=!1});return}s.words.forEach(oe=>{oe.visible=!0});let Re=(oe,Ze,st)=>{let Vt=oe.createLinearGradient(0,0,0,st);Vt.addColorStop(0,"#26282a"),Vt.addColorStop(1,"#121314"),oe.fillStyle=Vt,oe.beginPath(),oe.roundRect(2,2,Ze-4,st-4,22),oe.fill(),oe.strokeStyle="#5e6058",oe.lineWidth=5,oe.stroke();for(let[Ut,S]of[[20,20],[Ze-20,20],[20,st-20],[Ze-20,st-20]])oe.fillStyle="#8b887d",oe.beginPath(),oe.arc(Ut,S,8,0,7),oe.fill(),oe.strokeStyle="#222",oe.lineWidth=3,oe.beginPath(),oe.moveTo(Ut-5,S-4),oe.lineTo(Ut+5,S+4),oe.stroke()},Ee="#e9e2c8",ke=(oe,Ze,st,Vt,Ut,S=74,U=124)=>{let te=[...Vt],Y=te.reduce((be,Ue)=>be+(Ue==="."?24:S+6),0),Z=Ze-Y/2;for(let be of te){if(be==="."){oe.fillStyle=Ee,oe.beginPath(),oe.arc(Z+11,st+U/2-12,7,0,7),oe.fill(),Z+=24;continue}let Ue=oe.createLinearGradient(0,st-U/2,0,st+U/2);Ue.addColorStop(0,"#77715c"),Ue.addColorStop(.3,"#f3ecd2"),Ue.addColorStop(.7,"#e6dcbb"),Ue.addColorStop(1,"#6a6450"),oe.fillStyle=Ue,oe.fillRect(Z,st-U/2,S,U),oe.fillStyle=Ut,Dn(oe,U*.86),oe.textAlign="center",oe.fillText(be,Z+S/2,st+5),Z+=S+6}},gt=(y.togo/1e3).toFixed(1),Oe=y.togo<5e3;s.words[0].draw([gt,y.left,Oe].join(),(oe,Ze,st)=>{Re(oe,Ze,st),oe.fillStyle=Ee,Dn(oe,44),oe.fillText("\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",Ze*.78,st*.21),oe.fillText("\u05E7\u05F4\u05DE \u05DC\u05D2\u05E9\u05E8",Ze*.32,st*.21),ke(oe,Ze*.78,st*.6,String(y.left),"#1b1a16"),ke(oe,Ze*.32,st*.6,gt.padStart(4,"0"),Oe?"#b3220f":"#1b1a16")});let et=Math.round(Ie(y.hull/de.hull)*24),Tt=Math.round(y.heat*24);s.words[1].draw([et,Tt,y.rockets,y.lives,y.jam>0].join(),(oe,Ze,st)=>{Re(oe,Ze,st);let Vt=(Ut,S,U,te)=>{oe.fillStyle=Ee,Dn(oe,42),oe.textAlign="right",oe.fillText(Ut,Ze-38,S);let Y=40,Z=Ze-210;oe.fillStyle="#060707",oe.fillRect(Y,S-19,Z,36);for(let be=0;be<24;be++)oe.fillStyle=be<U?te:"rgba(233,226,200,.10)",oe.fillRect(Y+Z-(be+1)*Z/24+2,S-15,Z/24-4,28)};Vt("\u05DE\u05D8\u05D5\u05E1",st*.21,et,et>14?"#b9cf8a":et>7?"#f0b83f":"#f0573a"),Vt("\u05D7\u05D5\u05DD",st*.43,Tt,y.jam>0?"#ff4a2a":"#e9964a"),oe.fillStyle=Ee,Dn(oe,42),oe.textAlign="right",oe.fillText("\u05E8\u05E7\u05D8\u05D5\u05EA",Ze-38,st*.72);for(let Ut=0;Ut<de.rockets;Ut++){let S=Ze-208-Ut*34,U=st*.71;oe.fillStyle=Ut<y.rockets?"#f0b83f":"rgba(233,226,200,.16)",oe.beginPath(),oe.moveTo(S,U-34),oe.quadraticCurveTo(S+11,U-20,S+10,U-6),oe.lineTo(S+10,U+18),oe.lineTo(S+15,U+32),oe.lineTo(S-15,U+32),oe.lineTo(S-10,U+18),oe.lineTo(S-10,U-6),oe.quadraticCurveTo(S-11,U-20,S,U-34),oe.fill()}for(let Ut=0;Ut<Math.max(0,y.lives);Ut++){let S=52+Ut*38,U=st*.71;oe.fillStyle=Ee,oe.fillRect(S-15,U-7,30,9),oe.fillRect(S-3,U-22,6,42),oe.fillRect(S-8,U+13,16,6)}oe.textAlign="center"})},K=pe(),Q=pe(),B=pe(),F=()=>{if(c.begin(),d.visible=!1,l.mode!=="fly"||y.falling)return c.end();ve.copy(Kt.getWorldQuaternion(Se)),B.set(0,0,-1).applyQuaternion(T.q),K.set(1,0,0).applyQuaternion(T.q),Q.set(0,1,0).applyQuaternion(T.q);let de=null,Re=1e9;for(let Oe of y.foes){if(Oe.state==="fall"||Oe.state==="gone")continue;Be.copy(Oe.p).sub(T.p);let et=Be.length(),Tt=Be.dot(B)/et;if(Oe.big||et<2500){let oe=Ie(yt[Oe.k].span*1.25/et,.01,.3);Tt>.2&&(et>330||y.mark===Oe&&et>190)&&c.put(1,Be.clone().divideScalar(et),oe,Oe.big?"#ffc94d":"#ff6a4a",ve,y.mark===Oe?.95:.55);let Ze=et*(Oe.big?1:.45)*(Tt>.75?1:1.5);Ze<Re&&(Re=Ze,de={f:Oe,d:et,fr:Tt,dir:Be.clone().divideScalar(et)})}}let Ee=y.lead;if(Ee&&Ee.r<1150&&c.put(0,Ee.dir,.016,Ee.an<Qs[y.level].help*Hr&&Ee.r<(Ee.f.big?1e3:480)?"#ff4a2a":"#ffffff",ve,1),Ee&&Ee.r<1150){let Oe=1-(Ee.f.wound||0);c.put(5,Ee.dir,.025,Oe>.6?"#ffffff":Oe>.3?"#ffc94d":"#ff5a3a",ve,.9,0,40,Ie(Oe)),y.bite>.05&&c.put(6,Ee.dir,.021+(1-y.bite)*.008,"#ffffff",ve,y.bite)}if(y.hurt>.05&&y.from){ft.copy(y.from).sub(T.p);let Oe=ft.dot(K),et=ft.dot(Q);c.put(7,B,.23,"#ff3a22",T.q,y.hurt*.9,Math.atan2(-Oe,et))}if(de)if(de.fr<.86){let Oe=de.dir.dot(K),et=de.dir.dot(Q),Tt=Math.hypot(Oe,et)||1;y.mark||c.put(2,Be.copy(B).addScaledVector(K,Oe/Tt*.21).addScaledVector(Q,et/Tt*.21).normalize(),.036,de.f.big?"#ffc94d":"#ff6a4a",T.q,.95,Math.atan2(-Oe,et))}else{let Oe=y.mark?{dir:Be.copy(y.mark.p).sub(T.p).normalize().clone(),d:y.mark.p.distanceTo(T.p)}:de;if(Oe.d>180){let et=Oe.d>950?(Oe.d/1e3).toFixed(1)+" \u05E7\u05F4\u05DE":Math.round(Oe.d/10)*10+" \u05DE\u05F3";d.draw(et,(oe,Ze,st)=>{Dn(oe,52),oe.lineWidth=9,oe.strokeStyle="rgba(8,12,18,.7)",oe.strokeText(et,Ze/2,st/2),oe.fillStyle="#fff",oe.fillText(et,Ze/2,st/2)}),d.visible=!0;let Tt=Ie(yt[de.f.k].span*1.25/Oe.d,.01,.3);d.position.copy(Oe.dir).multiplyScalar(40).addScaledVector(ft.set(0,1,0).applyQuaternion(ve),-(Tt+.014)*40),d.quaternion.copy(ve),d.scale.setScalar(3.4)}}{Be.copy(f.mate.p).sub(T.p);let Oe=Be.length();Oe>60&&Oe<1500&&Be.dot(B)/Oe>.3&&c.put(3,Be.divideScalar(Oe).clone().addScaledVector(Q,.02),.007,"#8fd0ff",ve,.75)}let ke=Be.copy(f.BRIDGE).sub(T.p),gt=ke.length();ke.dot(B)/gt>.3&&y.togo<12e3&&c.put(3,ke.divideScalar(gt).clone(),.012,"#6fd0ff",ve,.9),le.aimed&&!Dt.xr.isPresenting&&c.put(4,O,.021,"#ffffff",ve,.8),c.end()},G=new Set(JSON.parse(localStorage.getItem("air-told")||"[]")),k=de=>{G.has(de)||(G.add(de),localStorage.setItem("air-told",JSON.stringify([...G])))},ce=0,me=(de,Re)=>{if(l.mode!=="fly"||y.falling)return;let Ee=(Oe,et,Tt)=>Re?Oe:rn?Tt:et;if(Math.abs(le.x)>.3&&k("fly"),y.shots>12&&k("gun"),y.rockets<yt[y.kind].rockets&&k("rocket"),y.spin>0&&k("roll"),(ce-=de)>0||v>-.6||y.t<5)return;let ke=y.lead?.r??9999,gt=[["fly",y.t>5,Ee("\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D4\u05D6\u05D9\u05D6 \u05D0\u05EA \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA")],["gun",ke<800,Ee("\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05D0\u05E9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC")],["rocket",ke<420&&G.has("gun"),Ee("\u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D4","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D4","\u05E8\u05E7\u05D8\u05D4: \u05E4\u05D9\u05E6\u05D5\u05E5 \u05D2\u05D3\u05D5\u05DC")],["roll",y.hurt>0&&G.has("gun"),Ee("\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! A: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! \u05D2\u05DC\u05D2\u05D5\u05DC: \u05DC\u05D4\u05EA\u05D7\u05DE\u05E7")]].find(([Oe,et])=>et&&!G.has(Oe));gt&&(x(gt[2],2.6,"#bfe6ff"),ce=7)},C=0,ne=+(localStorage.getItem("air-scale")||1),ue=1,ge=1,we=0,Me=null,Ve=0,fe=0,ot=0,Ge=0,Pe=0,rt=0,Ht=0,jt=pe(),Vr=new URLSearchParams(location.search).has("fps");function ys(de){let Re=de-Ve,Ee=Ie(Re/1e3||.014,.001,.045);Ve=de;let ke=Dt.xr.isPresenting;if(ke&&(Pe++,(rt+=Re)>2e3)){let oe=Pe/rt*1e3;Vr&&x(`${Math.round(oe)}`,1.2),oe<64&&l.mode==="fly"&&(t.share>.45?t.share-=.2:C<1?C=1:++Ht>3&&(Ht=0,localStorage.setItem("air-scale",Math.max(.7,ne-.1).toFixed(2)))),Pe=rt=0}if(w-=Ee,Ct(Ee,ke),!l.paused){if(fe+=Ee,zn.uT.value=fe,ue=y.slow>0?.34:1,y.slow=(y.slow||0)-Ee,ue<1&&ge>.95&&qe.slow(),ge=bt(ge,ue,yn(Ee,ue<1?22:5)),y.lead&&!le.aimed&&y.lead.r<900&&y.lead.an<5*Hr){let oe=bt(.5,1,Ie(y.lead.an/(5*Hr)));le.x*=oe,le.y*=oe}f.update(Ee*ge,le),r.wind(T.vel,l.mode==="fly"?Ie((T.v-60)/110):.4)}let gt=y.shake*(ke?.35:1)+y.rough*(ke?.12:.35);if(jt.set(ze(-1,1),ze(-1,1),ze(-1,1)).multiplyScalar(l.paused?0:gt*.008+(T.pull>3?.001:3e-4)),l.paused||(jt.z+=y.kick*(ke?.0035:.01),jt.y+=y.kick*.0016),ke){!Me&&Kt.position.lengthSq()>.001&&(Be.set(0,0,-1).applyQuaternion(Kt.quaternion),Me={p:Kt.position.clone(),y:Math.atan2(-Be.x,-Be.z)});let oe=Me||{p:pe(0,1.6,0),y:0};ve.setFromAxisAngle(H,-oe.y),di.quaternion.copy(T.q).multiply(ve),di.position.copy(oe.p).applyQuaternion(di.quaternion).multiplyScalar(-1).add(jt)}else{di.quaternion.copy(T.q),di.position.copy(jt),Kt.position.set(0,0,0),it.copy(O).applyQuaternion(De.copy(T.q).invert());let oe=le.aimed&&l.mode==="fly"?Ie(Math.atan2(it.x,-it.z),-.6,.6)*.5:le.x*.1,Ze=le.aimed&&l.mode==="fly"?Ie(Math.atan2(it.y,-it.z),-.6,.6)*.45:le.y*.06,st=yn(Ee,7);N.x=bt(N.x,l.mode==="fly"?-oe:0,st),N.y=bt(N.y,l.mode==="fly"?Ze:-.03,st),Kt.rotation.set(N.y-.045,N.x+jt.x*1.2,jt.y,"YXZ"),R.KeyC&&(Kt.rotation.y+=Math.PI*.8)}di.updateMatrixWorld(!0),Kt.isXR=ke,zn.uO.value.copy(T.p),Xe.makeRotationFromQuaternion(T.q);let Oe=t.inside(T.p);zn.uWhite.value=Oe*Oe*.03,Oe>.3&&(y.shake=Math.max(y.shake,.14*Oe)),zn.uGlow.value.setRGB(1,.62,.3).multiplyScalar(Math.max(0,y.flash-.35)*.9),s.pose(Xe,T.q,le.x,(le.aimed,le.y),T.thr),s.u.uFlash.value=Math.min(1.4,y.flash),s.sight.uHit.value=y.lead&&y.lead.an<Qs[y.level].help*Hr&&y.lead.r<(y.lead.f.big?1e3:480)?1:0,g(Ee),P(),Ke(Ee,ke);let et=n.own[y.kind],Tt=yt[y.kind].eye;if(at.copy(Xe).multiply(Fe.makeTranslation(-Tt[0],-Tt[1]-.06,-Tt[2])),et.matrix.copy(at),et.matrixWorldNeedsUpdate=!0,et.material.uniforms.uSoot.value=Ie(1-y.hull/yt[y.kind].hull-.3),n.begin(),f.draw(),l.mode==="menu"&&(Se.setFromAxisAngle(H,.62+Math.sin(fe*.35)*.22).premultiply(T.q).multiply(ve.setFromAxisAngle(Be.set(0,0,1),.32+Math.sin(fe*.5)*.12)),ft.set(Math.sin(fe*.4)*.6,6.1+Math.sin(fe*.7)*.25,-19).applyQuaternion(T.q).add(T.p),Be.set(...yt[y.kind].props[0].slice(0,2),0).applyQuaternion(Se),ft.sub(Be),n.put(y.kind,ft,Se,T.p,{fine:!0})),n.spin(y.kind,at),n.end(),l.paused||r.update(Ee*ge,T.p,t.h),t.update(Ee,T.p,Kt),F(),h.visible=l.mode!=="fly",h.visible&&(h.paint(y,_,l),Be.set(0,l.mode==="menu"?-.12:.05,ke?-2.5:-2.05).applyQuaternion(T.q),h.position.copy(Be),h.quaternion.copy(T.q),!ke&&Kt.aspect<1.62&&h.position.copy(Be.multiplyScalar(1.62/Kt.aspect))),J.visible=he.visible=!1,ke&&h.visible){let oe=W(D,ae);if(oe?.visible){oe.updateMatrixWorld(!0),I.ray.origin.setFromMatrixPosition(oe.matrixWorld),I.ray.direction.set(0,0,-1).transformDirection(oe.matrixWorld);let Ze=j(I.ray);J.position.copy(I.ray.origin),J.quaternion.setFromRotationMatrix(oe.matrixWorld),J.scale.z=Ze===null?1.2:V.distanceTo(I.ray.origin),J.visible=!0,Ze!==null&&(he.visible=!0,he.position.copy(V),he.quaternion.copy(h.quaternion),Ze&&!($.stick>0)&&(Ze!==_&&(M(.25,20),qe.hover()),_=Ze))}}if(me(Ee,ke),v-=Ee,p.visible=v>0&&!h.visible,p.visible){p.position.set(0,ke?1.15:.98,-4.4).applyQuaternion(T.q),p.quaternion.copy(T.q),p.material.uniforms.a.value=Ie(v*3);{let oe=o-v;p.scale.setScalar(1+.35*Math.exp(-oe*14)-.06*Math.exp(-oe*5))}}b.material.uniforms.d.value=y.dark,b.material.uniforms.h.value=y.hurt,b.material.uniforms.g.value=Ie((T.pull-5)*.22,0,.7),b.visible=y.dark>.002||y.hurt>.002||T.pull>5,B.set(0,0,-1).applyQuaternion(Kt.getWorldQuaternion(ve)),Q.set(0,1,0).applyQuaternion(ve),qe.ears(B,Q),qe.air(l.mode==="fly"&&!l.paused?Math.max(y.rough*.8,Ie(y.shake)*.3,zn.uWhite.value>.004?.4:0):0,l.mode==="fly"&&!l.paused&&!y.falling&&y.hull<yt[y.kind].hull*.3),(we-=Ee)<0&&(we=.06,qe.others(l.paused||l.mode!=="fly"?[]:y.foes.filter(oe=>oe.state!=="gone").map(oe=>({d:oe.p.distanceToSquared(T.p),f:oe})).sort((oe,Ze)=>oe.d-Ze.d).slice(0,3).filter(oe=>oe.d<49e4).map(({f:oe})=>({big:oe.big,p:oe.p.clone().sub(T.p),v:(oe.vel&&oe.state==="fall"?oe.vel:oe.v2||oe.v).clone().sub(T.vel)})))),qe.fly(.45+T.thr*.5,T.thr,T.v,T.pull,l.mode==="fly"&&y.hull<yt[y.kind].hull*.38?1:0,l.paused?.15:y.falling?.5:1),ke&&l.mode==="fly"&&Math.random()<.2&&M(.04+T.thr*.05,16),re&&(re.hidden=!(rn&&N.on&&l.mode==="fly")),ke||(ie.style.cursor=l.mode==="fly"?"none":ie.style.cursor==="none"?"":ie.style.cursor),(!ln||ot++%(C?5:2)===0)&&s.shade(T.q),Dt.render(kn,Kt)}let $o=["\u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9: \u05D4\u05D9\u05D2\u05D5\u05D9. \u05D0\u05D5 \u05DC\u05DC\u05D7\u05D5\u05E5 \u05E2\u05DC \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D4\u05D9\u05DE\u05E0\u05D9\u05EA \u05D5\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05D9\u05D3 \u05DB\u05DE\u05D5 \u05E1\u05D8\u05D9\u05E7 \u05D0\u05DE\u05D9\u05EA\u05D9","\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA","\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \xB7 A \u05D0\u05D5 B: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],Gr=["\u05D4\u05E2\u05DB\u05D1\u05E8: \u05DC\u05D0\u05DF \u05DC\u05D8\u05D5\u05E1 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA","W \u05D5-S: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA \xB7 P: \u05D4\u05E4\u05E1\u05E7\u05D4","C: \u05DE\u05D1\u05D8 \u05DC\u05D0\u05D7\u05D5\u05E8 \xB7 \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05D7\u05E6\u05D9\u05DD, \u05E8\u05D5\u05D5\u05D7 \u05D5-X","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],Wr=["\u05D0\u05E6\u05D1\u05E2 \u05D1\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D4\u05D9\u05D2\u05D5\u05D9","\u05D4\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD, \u05E8\u05E7\u05D8\u05D5\u05EA \u05D5\u05D2\u05DC\u05D2\u05D5\u05DC","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],Hn=de=>{l.help=de==="vr"?$o:rn?Wr:Gr,l.how=de==="vr"?"\u05E1\u05D8\u05D9\u05E7 \u05D9\u05DE\u05E0\u05D9: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 A: \u05D2\u05DC\u05D2\u05D5\u05DC":rn?"\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D9\u05E8\u05D9 \u05D5\u05E8\u05E7\u05D8\u05D5\u05EA":"\u05E2\u05DB\u05D1\u05E8: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC"};Hn("pc"),h.pics=n.photos(Dt),h.map=t.photo(),h.visible=p.visible=d.visible=!1,Dt.setAnimationLoop(ys),fn("say").textContent="\u05D0\u05EA\u05D4 \u05D1\u05EA\u05D0 \u05D4\u05D8\u05D9\u05D9\u05E1. \u05DE\u05D1\u05E0\u05D4 \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D1\u05D3\u05E8\u05DA \u05DC\u05D2\u05E9\u05E8, \u05D5\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05E9\u05D5\u05DE\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05D5.",fn("pc").disabled=!1;let Zi=de=>{fn("page").hidden=!de,fn("page").style.display=de?"":"none"};fn("pc").onclick=()=>{qe.start(),N.on=!0,Hn("pc"),Zi(!1),rn&&document.documentElement.requestFullscreen?.()?.then?.(()=>screen.orientation?.lock?.("landscape")?.catch?.(()=>{}))?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(fn("vr").hidden=!1,fn("vr").disabled=!1,fn("vr").onclick=async()=>{qe.start();let de;try{de=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]})}catch(Re){return js(Re)}Zi(!1),N.on=!1,Me=null,Hn("vr"),de.addEventListener("end",()=>{Zi(!0),yc(),l.mode==="fly"&&E()}),de.addEventListener("visibilitychange",()=>{de.visibilityState==="hidden"&&E()}),Dt.xr.setFramebufferScaleFactor(ne);try{await Dt.xr.setSession(de),Dt.xr.setFoveation(1)}catch(Re){js(Re),de.end().catch(()=>{});return}try{de.supportedFrameRates?.includes(72)&&de.updateTargetFrameRate(72)?.catch?.(()=>{})}catch{}Dt.xr.getReferenceSpace()?.addEventListener?.("reset",()=>{Me=null})}),window.air={sound:qe,r:Dt,scene:kn,cam:Kt,rig:di,W:t,C:s,F:f,G:y,me:T,S:l,fx:r,U:zn,pc:N,keys:R,H:a,HOLD:u,B:h,inp:le,aim:O,press:m,pause:E,tick:ys,dress:A,craft:n,V:pe,home:()=>Me,over:()=>_}})().catch(i=>{fn("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
