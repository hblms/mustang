(()=>{var Rh=0,Gc=1,Ch=2;var Ta=1,Ph=2,Fr=3,Zi=0,Dn=1,Gt=2,$s=0,En=1,Wc=2,qc=3,Xc=4,Un=5;var Ks=100,Ih=101,Lh=102,Nh=103,Dh=104,Uh=200,Aa=201,Fh=202,kh=203,Yc=204,kr=205,Oh=206,Bh=207,zh=208,Hh=209,Vh=210,Gh=211,Wh=212,qh=213,Xh=214,wo=0,Eo=1,To=2,Rr=3,Ao=4,Ro=5,Co=6,Po=7,Zc=0,Yh=1,Zh=2,gi=0,$c=1,Kc=2,Jc=3,Qc=4,jc=5,eu=6,tu=7;var nu=300,ds=301,Is=302,Ra=303,Ca=304,Cr=1e3,Vi=1001,Io=1002,yn=1003,jo=1004;var iu=1005;var An=1006,$h=1007;var Js=1008;var Yn=1009,su=1010,ru=1011,Or=1012,el=1013,ii=1014,vi=1015,si=1016,tl=1017,nl=1018,Qs=1020,au=35902,ou=35899,lu=1021,cu=1022,Ri=1023,Wi=1026,$i=1027,Pa=1028,il=1029,Ls=1030,sl=1031;var rl=1033,Ia=33776,La=33777,Na=33778,Da=33779,al=35840,ol=35841,ll=35842,cl=35843,ul=36196,hl=37492,dl=37496,fl=37488,pl=37489,Ua=37490,ml=37491,gl=37808,vl=37809,xl=37810,yl=37811,_l=37812,bl=37813,Ml=37814,Sl=37815,wl=37816,El=37817,Tl=37818,Al=37819,Rl=37820,Cl=37821,Pl=36492,Il=36494,Ll=36495,Nl=36283,Dl=36284,Fa=36285,Ul=36286;var oa=2300,Lo=2301,Mo=2302,Fc=2303,kc=2400,Oc=2401,Bc=2402;var Kh=3200;var uu=0,Jh=1,fs="",wn="srgb",la="srgb-linear",ca="linear",rn="srgb";var So=7680;var Qh=519,jh=512,ed=513,td=514,ka=515,nd=516,id=517,hu=518,du=519,sd=35044,Gn=35048;var fu="300 es",pi=2e3,ua=2001;function kf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Of={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Of.Float16Array=Float16Array);function Bf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ha(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rd(){let i=ha("canvas");return i.style.display="block",i}var nh={},Pr=null;function pu(...i){let e="THREE."+i.shift();Pr?Pr("log",e,...i):console.log(e,...i)}function ad(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pt(...i){i=ad(i);let e="THREE."+i.shift();if(Pr)Pr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function wt(...i){i=ad(i);let e="THREE."+i.shift();if(Pr)Pr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Gi(...i){let e=i.join(" ");e in nh||(nh[e]=!0,Pt(...i))}function od(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ld={[wo]:wo,[To]:Co,[Ao]:Ao,[Rr]:Ro,[Eo]:Eo,[Co]:To,[Po]:Po,[Ro]:Rr},qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,No=180/Math.PI;function Oa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function $t(i,e,t){return Math.max(e,Math.min(t,i))}function zf(i,e){return(i%e+e)%e}function pc(i,e,t){return(1-t)*i+t*e}function Fl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function mu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=mu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ot=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$t(this.x,e.x,t.x),this.y=$t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$t(this.x,e,t),this.y=$t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Et=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let h=n[s+0],u=n[s+1],f=n[s+2],c=n[s+3],o=r[a+0],x=r[a+1],d=r[a+2],S=r[a+3];if(c!==S||h!==o||u!==x||f!==d){let v=h*o+u*x+f*d+c*S;v<0&&(o=-o,x=-x,d=-d,S=-S,v=-v);let p=1-l;if(v<.9995){let _=Math.acos(v),b=Math.sin(_);p=Math.sin(p*_)/b,l=Math.sin(l*_)/b,h=h*p+o*l,u=u*p+x*l,f=f*p+d*l,c=c*p+S*l}else{h=h*p+o*l,u=u*p+x*l,f=f*p+d*l,c=c*p+S*l;let _=1/Math.sqrt(h*h+u*u+f*f+c*c);h*=_,u*=_,f*=_,c*=_}}e[t]=h,e[t+1]=u,e[t+2]=f,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],h=n[s+1],u=n[s+2],f=n[s+3],c=r[a],o=r[a+1],x=r[a+2],d=r[a+3];return e[t]=l*d+f*c+h*x-u*o,e[t+1]=h*d+f*o+u*c-l*x,e[t+2]=u*d+f*x+l*o-h*c,e[t+3]=f*d-l*c-h*o-u*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,h=Math.sin,u=l(n/2),f=l(s/2),c=l(r/2),o=h(n/2),x=h(s/2),d=h(r/2);switch(a){case"XYZ":this._x=o*f*c+u*x*d,this._y=u*x*c-o*f*d,this._z=u*f*d+o*x*c,this._w=u*f*c-o*x*d;break;case"YXZ":this._x=o*f*c+u*x*d,this._y=u*x*c-o*f*d,this._z=u*f*d-o*x*c,this._w=u*f*c+o*x*d;break;case"ZXY":this._x=o*f*c-u*x*d,this._y=u*x*c+o*f*d,this._z=u*f*d+o*x*c,this._w=u*f*c-o*x*d;break;case"ZYX":this._x=o*f*c-u*x*d,this._y=u*x*c+o*f*d,this._z=u*f*d-o*x*c,this._w=u*f*c+o*x*d;break;case"YZX":this._x=o*f*c+u*x*d,this._y=u*x*c+o*f*d,this._z=u*f*d-o*x*c,this._w=u*f*c-o*x*d;break;case"XZY":this._x=o*f*c-u*x*d,this._y=u*x*c-o*f*d,this._z=u*f*d+o*x*c,this._w=u*f*c+o*x*d;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],h=t[9],u=t[2],f=t[6],c=t[10],o=n+l+c;if(o>0){let x=.5/Math.sqrt(o+1);this._w=.25/x,this._x=(f-h)*x,this._y=(r-u)*x,this._z=(a-s)*x}else if(n>l&&n>c){let x=2*Math.sqrt(1+n-l-c);this._w=(f-h)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+u)/x}else if(l>c){let x=2*Math.sqrt(1+l-n-c);this._w=(r-u)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(h+f)/x}else{let x=2*Math.sqrt(1+c-n-l);this._w=(a-s)/x,this._x=(r+u)/x,this._y=(h+f)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,h=t._y,u=t._z,f=t._w;return this._x=n*f+a*l+s*u-r*h,this._y=s*f+a*h+r*l-n*u,this._z=r*f+a*u+n*h-s*l,this._w=a*f-n*l-s*h-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let h=1-t;if(l<.9995){let u=Math.acos(l),f=Math.sin(u);h=Math.sin(h*u)/f,t=Math.sin(t*u)/f,this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this._onChangeCallback()}else this._x=this._x*h+n*t,this._y=this._y*h+s*t,this._z=this._z*h+r*t,this._w=this._w*h+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fe=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ih.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ih.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,h=e.w,u=2*(a*s-l*n),f=2*(l*t-r*s),c=2*(r*n-a*t);return this.x=t+h*u+a*c-l*f,this.y=n+h*f+l*u-r*c,this.z=s+h*c+r*f-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$t(this.x,e.x,t.x),this.y=$t(this.y,e.y,t.y),this.z=$t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$t(this.x,e,t),this.y=$t(this.y,e,t),this.z=$t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,h=t.z;return this.x=s*h-r*l,this.y=r*a-n*h,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new fe,ih=new Et,Ut=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,h,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,h,u)}set(e,t,n,s,r,a,l,h,u){let f=this.elements;return f[0]=e,f[1]=s,f[2]=l,f[3]=t,f[4]=r,f[5]=h,f[6]=n,f[7]=a,f[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],h=n[6],u=n[1],f=n[4],c=n[7],o=n[2],x=n[5],d=n[8],S=s[0],v=s[3],p=s[6],_=s[1],b=s[4],g=s[7],y=s[2],M=s[5],m=s[8];return r[0]=a*S+l*_+h*y,r[3]=a*v+l*b+h*M,r[6]=a*p+l*g+h*m,r[1]=u*S+f*_+c*y,r[4]=u*v+f*b+c*M,r[7]=u*p+f*g+c*m,r[2]=o*S+x*_+d*y,r[5]=o*v+x*b+d*M,r[8]=o*p+x*g+d*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],u=e[7],f=e[8];return t*a*f-t*l*u-n*r*f+n*l*h+s*r*u-s*a*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],u=e[7],f=e[8],c=f*a-l*u,o=l*h-f*r,x=u*r-a*h,d=t*c+n*o+s*x;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/d;return e[0]=c*S,e[1]=(s*u-f*n)*S,e[2]=(l*n-s*a)*S,e[3]=o*S,e[4]=(f*t-s*h)*S,e[5]=(s*r-l*t)*S,e[6]=x*S,e[7]=(n*h-u*t)*S,e[8]=(a*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*a+u*l)+a+e,-s*u,s*h,-s*(-u*a+h*l)+l+t,0,0,1),this}scale(e,t){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(e,t)),this}rotate(e){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-e)),this}translate(e,t){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gc=new Ut,sh=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gf(){let i={enabled:!0,workingColorSpace:la,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rn&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rn&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[la]:{primaries:e,whitePoint:n,transfer:ca,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:e,whitePoint:n,transfer:rn,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}var Zt=Gf();function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pr,Do=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=ha("canvas")),pr.width=e.width,pr.height=e.height;let s=pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ha("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=us(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(us(t[n]/255)*255):t[n]=us(t[n]);return{data:t,width:e.width,height:e.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wf=0,Ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Oa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(vc(s[a].image)):r.push(vc(s[a]))}else r=vc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Do.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var qf=0,xc=new fe,kn=class i extends qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=An,a=Js,l=Ri,h=Yn,u=i.DEFAULT_ANISOTROPY,f=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Oa(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=h,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Pt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cr:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Io:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cr:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Io:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=nu;kn.DEFAULT_ANISOTROPY=1;var dn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=$t(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,u=h[0],f=h[4],c=h[8],o=h[1],x=h[5],d=h[9],S=h[2],v=h[6],p=h[10];if(Math.abs(f-o)<.01&&Math.abs(c-S)<.01&&Math.abs(d-v)<.01){if(Math.abs(f+o)<.1&&Math.abs(c+S)<.1&&Math.abs(d+v)<.1&&Math.abs(u+x+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(u+1)/2,g=(x+1)/2,y=(p+1)/2,M=(f+o)/4,m=(c+S)/4,w=(d+v)/4;return b>g&&b>y?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=m/n):g>y?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=M/s,r=w/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=m/r,s=w/r),this.set(n,s,r,t),this}let _=Math.sqrt((v-d)*(v-d)+(c-S)*(c-S)+(o-f)*(o-f));return Math.abs(_)<.001&&(_=1),this.x=(v-d)/_,this.y=(c-S)/_,this.z=(o-f)/_,this.w=Math.acos((u+x+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$t(this.x,e.x,t.x),this.y=$t(this.y,e.y,t.y),this.z=$t(this.z,e.z,t.z),this.w=$t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$t(this.x,e,t),this.y=$t(this.y,e,t),this.z=$t(this.z,e,t),this.w=$t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uo=class extends qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],h=l.images?l.images[0]:l.image;h.width=e,h.height=t,h.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=h.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Uo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},da=class extends kn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fo=class extends kn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _t=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,h,u,f,c,o,x,d,S,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,h,u,f,c,o,x,d,S,v)}set(e,t,n,s,r,a,l,h,u,f,c,o,x,d,S,v){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=h,p[2]=u,p[6]=f,p[10]=c,p[14]=o,p[3]=x,p[7]=d,p[11]=S,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),h=Math.cos(s),u=Math.sin(s),f=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){let o=a*f,x=a*c,d=l*f,S=l*c;t[0]=h*f,t[4]=-h*c,t[8]=u,t[1]=x+d*u,t[5]=o-S*u,t[9]=-l*h,t[2]=S-o*u,t[6]=d+x*u,t[10]=a*h}else if(e.order==="YXZ"){let o=h*f,x=h*c,d=u*f,S=u*c;t[0]=o+S*l,t[4]=d*l-x,t[8]=a*u,t[1]=a*c,t[5]=a*f,t[9]=-l,t[2]=x*l-d,t[6]=S+o*l,t[10]=a*h}else if(e.order==="ZXY"){let o=h*f,x=h*c,d=u*f,S=u*c;t[0]=o-S*l,t[4]=-a*c,t[8]=d+x*l,t[1]=x+d*l,t[5]=a*f,t[9]=S-o*l,t[2]=-a*u,t[6]=l,t[10]=a*h}else if(e.order==="ZYX"){let o=a*f,x=a*c,d=l*f,S=l*c;t[0]=h*f,t[4]=d*u-x,t[8]=o*u+S,t[1]=h*c,t[5]=S*u+o,t[9]=x*u-d,t[2]=-u,t[6]=l*h,t[10]=a*h}else if(e.order==="YZX"){let o=a*h,x=a*u,d=l*h,S=l*u;t[0]=h*f,t[4]=S-o*c,t[8]=d*c+x,t[1]=c,t[5]=a*f,t[9]=-l*f,t[2]=-u*f,t[6]=x*c+d,t[10]=o-S*c}else if(e.order==="XZY"){let o=a*h,x=a*u,d=l*h,S=l*u;t[0]=h*f,t[4]=-c,t[8]=u*f,t[1]=o*c+S,t[5]=a*f,t[9]=x*c-d,t[2]=d*c-x,t[6]=l*f,t[10]=S*c+o}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Xf,e,Yf)}lookAt(e,t,n){let s=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),bs.crossVectors(n,jn),bs.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),bs.crossVectors(n,jn)),bs.normalize(),Ka.crossVectors(jn,bs),s[0]=bs.x,s[4]=Ka.x,s[8]=jn.x,s[1]=bs.y,s[5]=Ka.y,s[9]=jn.y,s[2]=bs.z,s[6]=Ka.z,s[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],h=n[8],u=n[12],f=n[1],c=n[5],o=n[9],x=n[13],d=n[2],S=n[6],v=n[10],p=n[14],_=n[3],b=n[7],g=n[11],y=n[15],M=s[0],m=s[4],w=s[8],C=s[12],T=s[1],U=s[5],D=s[9],F=s[13],H=s[2],q=s[6],oe=s[10],N=s[14],$=s[3],K=s[7],Y=s[11],ce=s[15];return r[0]=a*M+l*T+h*H+u*$,r[4]=a*m+l*U+h*q+u*K,r[8]=a*w+l*D+h*oe+u*Y,r[12]=a*C+l*F+h*N+u*ce,r[1]=f*M+c*T+o*H+x*$,r[5]=f*m+c*U+o*q+x*K,r[9]=f*w+c*D+o*oe+x*Y,r[13]=f*C+c*F+o*N+x*ce,r[2]=d*M+S*T+v*H+p*$,r[6]=d*m+S*U+v*q+p*K,r[10]=d*w+S*D+v*oe+p*Y,r[14]=d*C+S*F+v*N+p*ce,r[3]=_*M+b*T+g*H+y*$,r[7]=_*m+b*U+g*q+y*K,r[11]=_*w+b*D+g*oe+y*Y,r[15]=_*C+b*F+g*N+y*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],h=e[9],u=e[13],f=e[2],c=e[6],o=e[10],x=e[14],d=e[3],S=e[7],v=e[11],p=e[15],_=h*x-u*o,b=l*x-u*c,g=l*o-h*c,y=a*x-u*f,M=a*o-h*f,m=a*c-l*f;return t*(S*_-v*b+p*g)-n*(d*_-v*y+p*M)+s*(d*b-S*y+p*m)-r*(d*g-S*M+v*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],h=e[2],u=e[6],f=e[10];return t*(a*f-l*u)-n*(r*f-l*h)+s*(r*u-a*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],h=e[6],u=e[7],f=e[8],c=e[9],o=e[10],x=e[11],d=e[12],S=e[13],v=e[14],p=e[15],_=t*l-n*a,b=t*h-s*a,g=t*u-r*a,y=n*h-s*l,M=n*u-r*l,m=s*u-r*h,w=f*S-c*d,C=f*v-o*d,T=f*p-x*d,U=c*v-o*S,D=c*p-x*S,F=o*p-x*v,H=_*F-b*D+g*U+y*T-M*C+m*w;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/H;return e[0]=(l*F-h*D+u*U)*q,e[1]=(s*D-n*F-r*U)*q,e[2]=(S*m-v*M+p*y)*q,e[3]=(o*M-c*m-x*y)*q,e[4]=(h*T-a*F-u*C)*q,e[5]=(t*F-s*T+r*C)*q,e[6]=(v*g-d*m-p*b)*q,e[7]=(f*m-o*g+x*b)*q,e[8]=(a*D-l*T+u*w)*q,e[9]=(n*T-t*D-r*w)*q,e[10]=(d*M-S*g+p*_)*q,e[11]=(c*g-f*M-x*_)*q,e[12]=(l*C-a*U-h*w)*q,e[13]=(t*U-n*C+s*w)*q,e[14]=(S*b-d*y-v*_)*q,e[15]=(f*y-c*b+o*_)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,h=e.z,u=r*a,f=r*l;return this.set(u*a+n,u*l-s*h,u*h+s*l,0,u*l+s*h,f*l+n,f*h-s*a,0,u*h-s*l,f*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,h=t._w,u=r+r,f=a+a,c=l+l,o=r*u,x=r*f,d=r*c,S=a*f,v=a*c,p=l*c,_=h*u,b=h*f,g=h*c,y=n.x,M=n.y,m=n.z;return s[0]=(1-(S+p))*y,s[1]=(x+g)*y,s[2]=(d-b)*y,s[3]=0,s[4]=(x-g)*M,s[5]=(1-(o+p))*M,s[6]=(v+_)*M,s[7]=0,s[8]=(d+b)*m,s[9]=(v-_)*m,s[10]=(1-(o+S))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=mr.set(s[0],s[1],s[2]).length(),l=mr.set(s[4],s[5],s[6]).length(),h=mr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mi.copy(this);let u=1/a,f=1/l,c=1/h;return Mi.elements[0]*=u,Mi.elements[1]*=u,Mi.elements[2]*=u,Mi.elements[4]*=f,Mi.elements[5]*=f,Mi.elements[6]*=f,Mi.elements[8]*=c,Mi.elements[9]*=c,Mi.elements[10]*=c,t.setFromRotationMatrix(Mi),n.x=a,n.y=l,n.z=h,this}makePerspective(e,t,n,s,r,a,l=pi,h=!1){let u=this.elements,f=2*r/(t-e),c=2*r/(n-s),o=(t+e)/(t-e),x=(n+s)/(n-s),d,S;if(h)d=r/(a-r),S=a*r/(a-r);else if(l===pi)d=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(l===ua)d=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=o,u[12]=0,u[1]=0,u[5]=c,u[9]=x,u[13]=0,u[2]=0,u[6]=0,u[10]=d,u[14]=S,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=pi,h=!1){let u=this.elements,f=2/(t-e),c=2/(n-s),o=-(t+e)/(t-e),x=-(n+s)/(n-s),d,S;if(h)d=1/(a-r),S=a/(a-r);else if(l===pi)d=-2/(a-r),S=-(a+r)/(a-r);else if(l===ua)d=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=f,u[4]=0,u[8]=0,u[12]=o,u[1]=0,u[5]=c,u[9]=0,u[13]=x,u[2]=0,u[6]=0,u[10]=d,u[14]=S,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mr=new fe,Mi=new _t,Xf=new fe(0,0,0),Yf=new fe(1,1,1),bs=new fe,Ka=new fe,jn=new fe,ah=new _t,oh=new Et,Nn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],h=s[1],u=s[5],f=s[9],c=s[2],o=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(o,u),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-c,x),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-$t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(o,x),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin($t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,u),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(o,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,x),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oh.setFromEuler(this),this.setFromQuaternion(oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zf=0,lh=new fe,gr=new Et,rs=new _t,Ja=new fe,ia=new fe,$f=new fe,Kf=new Et,ch=new fe(1,0,0),uh=new fe(0,1,0),hh=new fe(0,0,1),dh={type:"added"},Jf={type:"removed"},vr={type:"childadded",child:null},yc={type:"childremoved",child:null},_c=!0,bc=!0,mi=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Oa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new fe,t=new Nn,n=new Et,s=new fe(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new Ut}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=_c,this.matrixWorldAutoUpdate=bc,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(ch,e)}rotateY(e){return this.rotateOnAxis(uh,e)}rotateZ(e){return this.rotateOnAxis(hh,e)}translateOnAxis(e,t){return lh.copy(e).applyQuaternion(this.quaternion),this.position.add(lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ch,e)}translateY(e){return this.translateOnAxis(uh,e)}translateZ(e){return this.translateOnAxis(hh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ja.copy(e):Ja.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(ia,Ja,this.up):rs.lookAt(Ja,ia,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(rs),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dh),vr.child=e,this.dispatchEvent(vr),vr.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jf),yc.child=e,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dh),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,$f),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,Kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let u=0,f=h.length;u<f;u++){let c=h[u];r(e.shapes,c)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,u=this.material.length;h<u;h++)l.push(r(e.materials,this.material[h]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(e.animations,h))}}if(t){let l=a(e.geometries),h=a(e.materials),u=a(e.textures),f=a(e.images),c=a(e.shapes),o=a(e.skeletons),x=a(e.animations),d=a(e.nodes);l.length>0&&(n.geometries=l),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),f.length>0&&(n.images=f),c.length>0&&(n.shapes=c),o.length>0&&(n.skeletons=o),x.length>0&&(n.animations=x),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(l){let h=[];for(let u in l){let f=l[u];delete f.metadata,h.push(f)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_c}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_c=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc=e}};mi.DEFAULT_UP=new fe(0,1,0);var Ln=class extends mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qf={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new fe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new fe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new fe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new fe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let S of e.hand.values()){let v=t.getJointPose(S,n),p=this._getHandJoint(u,S);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let f=u.joints["index-finger-tip"],c=u.joints["thumb-tip"],o=f.position.distanceTo(c.position),x=.02,d=.005;u.inputState.pinching&&o>x+d?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&o<=x-d&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Qf)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},zs={h:0,s:0,l:0};function Mc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Bt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Zt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Zt.workingColorSpace){if(e=zf(e,1),t=$t(t,0,1),n=$t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Mc(a,r,e+1/3),this.g=Mc(a,r,e),this.b=Mc(a,r,e-1/3)}return Zt.colorSpaceToWorking(this,s),this}setStyle(e,t=wn){function n(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wn){let n=cd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wn){return Zt.workingToColorSpace(Vn.copy(this),e),Math.round($t(Vn.r*255,0,255))*65536+Math.round($t(Vn.g*255,0,255))*256+Math.round($t(Vn.b*255,0,255))}getHexString(e=wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Zt.workingColorSpace){Zt.workingToColorSpace(Vn.copy(this),t);let n=Vn.r,s=Vn.g,r=Vn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),h,u,f=(l+a)/2;if(l===a)h=0,u=0;else{let c=a-l;switch(u=f<=.5?c/(a+l):c/(2-a-l),a){case n:h=(s-r)/c+(s<r?6:0);break;case s:h=(r-n)/c+2;break;case r:h=(n-s)/c+4;break}h/=6}return e.h=h,e.s=u,e.l=f,e}getRGB(e,t=Zt.workingColorSpace){return Zt.workingToColorSpace(Vn.copy(this),t),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=wn){Zt.workingToColorSpace(Vn.copy(this),e);let t=Vn.r,n=Vn.g,s=Vn.b;return e!==wn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(zs),Si.s===0&&(Si.h=zs.h),zs.s===0&&(zs.h=Si.h);let n=pc(Si.h,zs.h,t),s=pc(Si.s,zs.s,t),r=pc(Si.l,zs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vn=new Bt;Bt.NAMES=cd;var Ti=class extends mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new fe,as=new fe,Sc=new fe,os=new fe,xr=new fe,yr=new fe,fh=new fe,wc=new fe,Ec=new fe,Tc=new fe,Ac=new dn,Rc=new dn,Cc=new dn,fa=class i{constructor(e=new fe,t=new fe,n=new fe){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){wi.subVectors(s,t),as.subVectors(n,t),Sc.subVectors(e,t);let a=wi.dot(wi),l=wi.dot(as),h=wi.dot(Sc),u=as.dot(as),f=as.dot(Sc),c=a*u-l*l;if(c===0)return r.set(0,0,0),null;let o=1/c,x=(u*h-l*f)*o,d=(a*f-l*h)*o;return r.set(1-x-d,d,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,s,r,a,l,h){return this.getBarycoord(e,t,n,s,os)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,os.x),h.addScaledVector(a,os.y),h.addScaledVector(l,os.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ac.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,n),Cc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ac,r.x),a.addScaledVector(Rc,r.y),a.addScaledVector(Cc,r.z),a}static isFrontFacing(e,t,n,s){return wi.subVectors(n,t),as.subVectors(e,t),wi.cross(as).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),as.subVectors(this.a,this.b),wi.cross(as).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;xr.subVectors(s,n),yr.subVectors(r,n),wc.subVectors(e,n);let h=xr.dot(wc),u=yr.dot(wc);if(h<=0&&u<=0)return t.copy(n);Ec.subVectors(e,s);let f=xr.dot(Ec),c=yr.dot(Ec);if(f>=0&&c<=f)return t.copy(s);let o=h*c-f*u;if(o<=0&&h>=0&&f<=0&&h-f>0)return a=h/(h-f),t.copy(n).addScaledVector(xr,a);Tc.subVectors(e,r);let x=xr.dot(Tc),d=yr.dot(Tc);if(d>=0&&x<=d)return t.copy(r);let S=x*u-h*d;if(S<=0&&u>=0&&d<=0)return l=u/(u-d),t.copy(n).addScaledVector(yr,l);let v=f*d-x*c;if(v<=0&&c-f>=0&&x-d>=0)return fh.subVectors(r,s),l=(c-f)/(c-f+(x-d)),t.copy(s).addScaledVector(fh,l);let p=1/(v+S+o);return a=S*p,l=o*p,t.copy(n).addScaledVector(xr,a).addScaledVector(yr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Es=class{constructor(e=new fe(1/0,1/0,1/0),t=new fe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qa.copy(n.boundingBox)),Qa.applyMatrix4(e.matrixWorld),this.union(Qa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(sa),ja.subVectors(this.max,sa),_r.subVectors(e.a,sa),br.subVectors(e.b,sa),Mr.subVectors(e.c,sa),!Pc(jf,_r,br,Mr,ja)))return!1;Ms.subVectors(br,_r),Ss.subVectors(Mr,br),Hs.subVectors(_r,Mr);let t=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-Hs.z,Hs.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,Hs.z,0,-Hs.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-Hs.y,Hs.x,0];return Pc(t,_r,br,Mr,ja)?(eo.crossVectors(Ms,Ss),t=[eo.x,eo.y,eo.z],Pc(t,_r,br,Mr,ja)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new fe,new fe,new fe,new fe,new fe,new fe,new fe,new fe],Ei=new fe,Qa=new Es,_r=new fe,br=new fe,Mr=new fe,Ms=new fe,Ss=new fe,Hs=new fe,sa=new fe,ja=new fe,eo=new fe,Vs=new fe,jf=[1,0,0,0,1,0,0,0,1];function Pc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vs.fromArray(i,r);let l=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),h=e.dot(Vs),u=t.dot(Vs),f=n.dot(Vs);if(Math.max(-Math.max(h,u,f),Math.min(h,u,f))>l)return!1}return!0}var Sn=new fe,to=new Ot,ep=0,hn=class extends qi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ep++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sd,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=e!==void 0?mu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix3(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vf(e,this.array)}};var pa=class extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ma=class extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},tp=new Es,ra=new fe,Ic=new fe,Ts=class{constructor(e=new fe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);let t=ra.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ra,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(Ic)),this.expandByPoint(ra.copy(e.center).sub(Ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},np=0,fi=new _t,Lc=new mi,Sr=new fe,ei=new Es,aa=new Es,zi=new fe,no=new fe,io=new fe,Xt=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Oa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kf(e)?ma:pa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return Lc.lookAt(e),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new fe(-1/0,-1/0,-1/0),new fe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,ei.min),io.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new fe,1/0);return}if(e){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];aa.setFromBufferAttribute(l),this.morphTargetsRelative?(no.addVectors(ei.min,aa.min),io.addVectors(ei.max,aa.max),ei.expandByPoint(no),ei.expandByPoint(io)):(ei.expandByPoint(aa.min),ei.expandByPoint(aa.max))}ei.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)zi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(zi));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],h=this.morphTargetsRelative;for(let u=0,f=l.count;u<f;u++)zi.fromBufferAttribute(l,u),h&&(Sr.fromBufferAttribute(e,u),zi.add(Sr)),s=Math.max(s,n.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],h=[],u=new Uint8Array(n.count);for(let C=0;C<n.count;C++)l[C]=new fe,h[C]=new fe;let f=new fe,c=new fe,o=new fe,x=new Ot,d=new Ot,S=new Ot,v=new fe,p=new fe;function _(C,T,U){u[C]=u[T]=u[U]=1,f.fromBufferAttribute(n,C),c.fromBufferAttribute(n,T),o.fromBufferAttribute(n,U),x.fromBufferAttribute(r,C),d.fromBufferAttribute(r,T),S.fromBufferAttribute(r,U),c.sub(f),o.sub(f),d.sub(x),S.sub(x);let D=1/(d.x*S.y-S.x*d.y);isFinite(D)&&(v.copy(c).multiplyScalar(S.y).addScaledVector(o,-d.y).multiplyScalar(D),p.copy(o).multiplyScalar(d.x).addScaledVector(c,-S.x).multiplyScalar(D),l[C].add(v),l[T].add(v),l[U].add(v),h[C].add(p),h[T].add(p),h[U].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,T=b.length;C<T;++C){let U=b[C],D=U.start,F=U.count;for(let H=D,q=Math.min(e.count,D+F);H<q;H+=3)_(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let g=new fe,y=new fe,M=new fe,m=new fe;function w(C){M.fromBufferAttribute(s,C),m.copy(M);let T=l[C];g.copy(T),g.sub(M.multiplyScalar(M.dot(T))).normalize(),g.lengthSq()===0&&(Math.abs(m.x)<.9?g.set(1,0,0):g.set(0,1,0),g.crossVectors(m,g).normalize()),y.crossVectors(m,T);let D=y.dot(h[C])<0?-1:1;a.setXYZW(C,g.x,g.y,g.z,D)}for(let C=0,T=n.count;C<T;++C)u[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let o=0,x=n.count;o<x;o++)n.setXYZ(o,0,0,0);let s=new fe,r=new fe,a=new fe,l=new fe,h=new fe,u=new fe,f=new fe,c=new fe;if(e)for(let o=0,x=e.count;o<x;o+=3){let d=e.getX(o+0),S=e.getX(o+1),v=e.getX(o+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,S),a.fromBufferAttribute(t,v),f.subVectors(a,r),c.subVectors(s,r),f.cross(c),l.fromBufferAttribute(n,d),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),l.add(f),h.add(f),u.add(f),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(S,h.x,h.y,h.z),n.setXYZ(v,u.x,u.y,u.z)}else for(let o=0,x=t.count;o<x;o+=3)s.fromBufferAttribute(t,o+0),r.fromBufferAttribute(t,o+1),a.fromBufferAttribute(t,o+2),f.subVectors(a,r),c.subVectors(s,r),f.cross(c),n.setXYZ(o+0,f.x,f.y,f.z),n.setXYZ(o+1,f.x,f.y,f.z),n.setXYZ(o+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zi.fromBufferAttribute(e,t),zi.normalize(),e.setXYZ(t,zi.x,zi.y,zi.z)}toNonIndexed(){function e(l,h){let u=l.array,f=l.itemSize,c=l.normalized,o=new u.constructor(h.length*f),x=0,d=0;for(let S=0,v=h.length;S<v;S++){l.isInterleavedBufferAttribute?x=h[S]*l.data.stride+l.offset:x=h[S]*f;for(let p=0;p<f;p++)o[d++]=u[x++]}return new hn(o,f,c)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let h=s[l],u=e(h,n);t.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,c=u.length;f<c;f++){let o=u[f],x=e(o,n);h.push(x)}t.morphAttributes[l]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(e[u]=h[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let u=n[h];e.data.attributes[h]=u.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],f=[];for(let c=0,o=u.length;c<o;c++){let x=u[c];f.push(x.toJSON(e.data))}f.length>0&&(s[h]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let u in s){let f=s[u];this.setAttribute(u,f.clone(t))}let r=e.morphAttributes;for(let u in r){let f=[],c=r[u];for(let o=0,x=c.length;o<x;o++)f.push(c[o].clone(t));this.morphAttributes[u]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,f=a.length;u<f;u++){let c=a[u];this.addGroup(c.start,c.count,c.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nc=new fe,ip=new fe,sp=new Ut,ti=class{constructor(e=new fe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Nc.subVectors(n,t).cross(ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Nc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sp.getNormalMatrix(e),s=this.coplanarPoint(Nc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rp=0,qs=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Oa(),this.name="",this.type="Material",this.blending=En,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=kr,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=So,this.stencilZFail=So,this.stencilZPass=So,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Pt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var cs=new fe,Dc=new fe,so=new fe,ro=new fe,ga=class{constructor(e=new fe,t=new fe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Dc.copy(e).add(t).multiplyScalar(.5),so.copy(t).sub(e).normalize(),ro.copy(this.origin).sub(Dc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(so),l=ro.dot(this.direction),h=-ro.dot(so),u=ro.lengthSq(),f=Math.abs(1-a*a),c,o,x,d;if(f>0)if(c=a*h-l,o=a*l-h,d=r*f,c>=0)if(o>=-d)if(o<=d){let S=1/f;c*=S,o*=S,x=c*(c+a*o+2*l)+o*(a*c+o+2*h)+u}else o=r,c=Math.max(0,-(a*o+l)),x=-c*c+o*(o+2*h)+u;else o=-r,c=Math.max(0,-(a*o+l)),x=-c*c+o*(o+2*h)+u;else o<=-d?(c=Math.max(0,-(-a*r+l)),o=c>0?-r:Math.min(Math.max(-r,-h),r),x=-c*c+o*(o+2*h)+u):o<=d?(c=0,o=Math.min(Math.max(-r,-h),r),x=o*(o+2*h)+u):(c=Math.max(0,-(a*r+l)),o=c>0?r:Math.min(Math.max(-r,-h),r),x=-c*c+o*(o+2*h)+u);else o=a>0?-r:r,c=Math.max(0,-(a*o+l)),x=-c*c+o*(o+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Dc).addScaledVector(so,o),x}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,h=n+a;return h<0?null:l<0?this.at(h,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,h,u=1/this.direction.x,f=1/this.direction.y,c=1/this.direction.z,o=this.origin;return u>=0?(n=(e.min.x-o.x)*u,s=(e.max.x-o.x)*u):(n=(e.max.x-o.x)*u,s=(e.min.x-o.x)*u),f>=0?(r=(e.min.y-o.y)*f,a=(e.max.y-o.y)*f):(r=(e.max.y-o.y)*f,a=(e.min.y-o.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),c>=0?(l=(e.min.z-o.z)*c,h=(e.max.z-o.z)*c):(l=(e.max.z-o.z)*c,h=(e.min.z-o.z)*c),n>h||l>s)||((l>n||n!==n)&&(n=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,h=l.x,u=l.y,f=l.z,c=e.x-a.x,o=e.y-a.y,x=e.z-a.z,d=t.x-a.x,S=t.y-a.y,v=t.z-a.z,p=n.x-a.x,_=n.y-a.y,b=n.z-a.z,g=Math.abs(h),y=Math.abs(u),M=Math.abs(f),m,w,C,T,U,D,F,H,q,oe,N,$;if(g>=y&&g>=M?(C=h,D=c,q=d,$=p,h>=0?(m=u,w=f,T=o,U=x,F=S,H=v,oe=_,N=b):(m=f,w=u,T=x,U=o,F=v,H=S,oe=b,N=_)):y>=M?(C=u,D=o,q=S,$=_,u>=0?(m=f,w=h,T=x,U=c,F=v,H=d,oe=b,N=p):(m=h,w=f,T=c,U=x,F=d,H=v,oe=p,N=b)):(C=f,D=x,q=v,$=b,f>=0?(m=h,w=u,T=c,U=o,F=d,H=S,oe=p,N=_):(m=u,w=h,T=o,U=c,F=S,H=d,oe=_,N=p)),C===0)return null;let K=m/C,Y=w/C,ce=1/C,Pe=T-K*D,Qe=U-Y*D,ue=F-K*q,A=H-Y*q,B=oe-K*$,I=N-Y*$,R=B*A-I*ue,O=Pe*I-Qe*B,X=ue*Qe-A*Pe;if(s){if(R<0||O<0||X<0)return null}else if((R<0||O<0||X<0)&&(R>0||O>0||X>0))return null;let G=R+O+X;if(G===0)return null;let W=ce*(R*D+O*q+X*$);return(G>0?W<0:W>0)?null:this.at(W/G,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xs=class extends qs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ph=new _t,Gs=new ga,ao=new Ts,mh=new fe,oo=new fe,lo=new fe,co=new fe,gh=new fe,vh=new fe,xh=new fe,uo=new Ot,ho=new Ot,fo=new Ot,Uc=new dn,po=new dn,yh=new fe,mo=new fe,at=class extends mi{constructor(e=new Xt,t=new Xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let h=this.morphTargetInfluences;if(a&&h){po.setScalar(0);for(let u=0,f=a.length;u<f;u++){let c=h[u];c!==0&&(Uc.fromBufferAttribute(a[u],t),l?po.addScaledVector(Uc,c):po.addScaledVector(Uc.sub(n),c))}n.add(po)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(ao.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(ao,mh)===null||Gs.origin.distanceToSquared(mh)>(e.far-e.near)**2))&&(ph.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(ph),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,u=r.attributes.uv,f=r.attributes.uv1,c=r.attributes.normal,o=r.groups,x=r.drawRange;if(l!==null)if(Array.isArray(a))for(let d=0,S=o.length;d<S;d++){let v=o[d],p=a[v.materialIndex],_=Math.max(v.start,x.start),b=Math.min(l.count,Math.min(v.start+v.count,x.start+x.count));for(let g=_,y=b;g<y;g+=3){let M=l.getX(g),m=l.getX(g+1),w=l.getX(g+2);s=go(this,p,e,n,u,f,c,M,m,w),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let d=Math.max(0,x.start),S=Math.min(l.count,x.start+x.count);for(let v=d,p=S;v<p;v+=3){let _=l.getX(v),b=l.getX(v+1),g=l.getX(v+2);s=go(this,a,e,n,u,f,c,_,b,g),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let d=0,S=o.length;d<S;d++){let v=o[d],p=a[v.materialIndex],_=Math.max(v.start,x.start),b=Math.min(h.count,Math.min(v.start+v.count,x.start+x.count));for(let g=_,y=b;g<y;g+=3){let M=g,m=g+1,w=g+2;s=go(this,p,e,n,u,f,c,M,m,w),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let d=Math.max(0,x.start),S=Math.min(h.count,x.start+x.count);for(let v=d,p=S;v<p;v+=3){let _=v,b=v+1,g=v+2;s=go(this,a,e,n,u,f,c,_,b,g),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function ap(i,e,t,n,s,r,a,l){let h;if(e.side===Dn?h=n.intersectTriangle(a,r,s,!0,l):h=n.intersectTriangle(s,r,a,e.side===Zi,l),h===null)return null;mo.copy(l),mo.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(mo);return u<t.near||u>t.far?null:{distance:u,point:mo.clone(),object:i}}function go(i,e,t,n,s,r,a,l,h,u){i.getVertexAttribute("position",l,oo),i.getVertexAttribute("position",h,lo),i.getVertexAttribute("position",u,co);let f=ap(i,e,t,n,oo,lo,co,yh);if(f){let c=new fe;fa.getBarycoord(yh,oo,lo,co,c),s&&(i.getVertexAttribute("uv",l,uo),i.getVertexAttribute("uv",h,ho),i.getVertexAttribute("uv",u,fo),f.uv=new Ot().addScaledVector(uo,c.x).addScaledVector(ho,c.y).addScaledVector(fo,c.z)),r&&(i.getVertexAttribute("uv1",l,uo),i.getVertexAttribute("uv1",h,ho),i.getVertexAttribute("uv1",u,fo),f.uv1=new Ot().addScaledVector(uo,c.x).addScaledVector(ho,c.y).addScaledVector(fo,c.z)),a&&(i.getVertexAttribute("normal",l,gh),i.getVertexAttribute("normal",h,vh),i.getVertexAttribute("normal",u,xh),f.normal=new fe().addScaledVector(gh,c.x).addScaledVector(vh,c.y).addScaledVector(xh,c.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let o={a:l,b:h,c:u,normal:new fe,materialIndex:0};fa.getNormal(oo,lo,co,o.normal),f.face=o,f.barycoord=c}return f}var Dr=class extends kn{constructor(e=null,t=1,n=1,s,r,a,l,h,u=yn,f=yn,c,o){super(null,a,l,h,u,f,s,r,c,o),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class extends hn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ws=new Ts,op=new Ot(.5,.5),vo=new fe,hs=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pi,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],h=r[2],u=r[3],f=r[4],c=r[5],o=r[6],x=r[7],d=r[8],S=r[9],v=r[10],p=r[11],_=r[12],b=r[13],g=r[14],y=r[15];if(s[0].setComponents(u-a,x-f,p-d,y-_).normalize(),s[1].setComponents(u+a,x+f,p+d,y+_).normalize(),s[2].setComponents(u+l,x+c,p+S,y+b).normalize(),s[3].setComponents(u-l,x-c,p-S,y-b).normalize(),n)s[4].setComponents(h,o,v,g).normalize(),s[5].setComponents(u-h,x-o,p-v,y-g).normalize();else if(s[4].setComponents(u-h,x-o,p-v,y-g).normalize(),t===pi)s[5].setComponents(u+h,x+o,p+v,y+g).normalize();else if(t===ua)s[5].setComponents(h,o,v,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ws)}intersectsSprite(e){Ws.center.set(0,0,0);let t=op.distanceTo(e.center);return Ws.radius=.7071067811865476+t,Ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(vo.x=s.normal.x>0?e.max.x:e.min.x,vo.y=s.normal.y>0?e.max.y:e.min.y,vo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_h=new _t,ko=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_h.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hs),n[s].setFromProjectionMatrix(_h,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var va=class extends kn{constructor(e=[],t=ds,n,s,r,a,l,h,u,f){super(e,t,n,s,r,a,l,h,u,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xi=class extends kn{constructor(e,t,n,s,r,a,l,h,u){super(e,t,n,s,r,a,l,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends kn{constructor(e,t,n=ii,s,r,a,l=yn,h=yn,u,f=Wi,c=1){if(f!==Wi&&f!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let o={width:e,height:t,depth:c};super(o,s,r,a,l,h,f,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xa=class extends Ai{constructor(e,t=ii,n=ds,s,r,a=yn,l=yn,h,u=Wi){let f={width:e,height:e,depth:1},c=[f,f,f,f,f,f];super(e,e,t,n,s,r,a,l,h,u),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ya=class extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yi=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],f=[],c=[],o=0,x=0;d("z","y","x",-1,-1,n,t,e,a,r,0),d("z","y","x",1,-1,n,t,-e,a,r,1),d("x","z","y",1,1,e,n,t,s,a,2),d("x","z","y",1,-1,e,n,-t,s,a,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(c,2));function d(S,v,p,_,b,g,y,M,m,w,C){let T=g/m,U=y/w,D=g/2,F=y/2,H=M/2,q=m+1,oe=w+1,N=0,$=0,K=new fe;for(let Y=0;Y<oe;Y++){let ce=Y*U-F;for(let Pe=0;Pe<q;Pe++){let Qe=Pe*T-D;K[S]=Qe*_,K[v]=ce*b,K[p]=H,u.push(K.x,K.y,K.z),K[S]=0,K[v]=0,K[p]=M>0?1:-1,f.push(K.x,K.y,K.z),c.push(Pe/m),c.push(1-Y/w),N+=1}}for(let Y=0;Y<w;Y++)for(let ce=0;ce<m;ce++){let Pe=o+ce+q*Y,Qe=o+ce+q*(Y+1),ue=o+(ce+1)+q*(Y+1),A=o+(ce+1)+q*Y;h.push(Pe,Qe,A),h.push(Qe,ue,A),$+=6}l.addGroup(x,$,C),x+=$,o+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},_a=class i extends Xt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],h=[],u=[],f=t/2,c=Math.PI/2*e,o=t,x=2*c+o,d=n*2+r,S=s+1,v=new fe,p=new fe;for(let _=0;_<=d;_++){let b=0,g=0,y=0,M=0;if(_<=n){let C=_/n,T=C*Math.PI/2;g=-f-e*Math.cos(T),y=e*Math.sin(T),M=-e*Math.cos(T),b=C*c}else if(_<=n+r){let C=(_-n)/r;g=-f+C*t,y=e,M=0,b=c+C*o}else{let C=(_-n-r)/n,T=C*Math.PI/2;g=f+e*Math.sin(T),y=e*Math.cos(T),M=e*Math.sin(T),b=c+o+C*c}let m=Math.max(0,Math.min(1,b/x)),w=0;_===0?w=-.5/s:_===d&&(w=.5/s);for(let C=0;C<=s;C++){let T=C/s,U=T*Math.PI*2,D=Math.sin(U),F=Math.cos(U);p.x=-y*F,p.y=g,p.z=y*D,l.push(p.x,p.y,p.z),v.set(-y*F,M,y*D),v.normalize(),h.push(v.x,v.y,v.z),u.push(T+w,m)}if(_>0){let C=(_-1)*S;for(let T=0;T<s;T++){let U=C+T,D=C+T+1,F=_*S+T,H=_*S+T+1;a.push(U,D,F),a.push(D,H,F)}}}this.setIndex(a),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ba=class i extends Xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],h=[],u=new fe,f=new Ot;a.push(0,0,0),l.push(0,0,1),h.push(.5,.5);for(let c=0,o=3;c<=t;c++,o+=3){let x=n+c/t*s;u.x=e*Math.cos(x),u.y=e*Math.sin(x),a.push(u.x,u.y,u.z),l.push(0,0,1),f.x=(a[o]/e+1)/2,f.y=(a[o+1]/e+1)/2,h.push(f.x,f.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ys=class i extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let f=[],c=[],o=[],x=[],d=0,S=[],v=n/2,p=0;_(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(x,2));function _(){let g=new fe,y=new fe,M=0,m=(t-e)/n;for(let w=0;w<=r;w++){let C=[],T=w/r,U=T*(t-e)+e;for(let D=0;D<=s;D++){let F=D/s,H=F*h+l,q=Math.sin(H),oe=Math.cos(H);y.x=U*q,y.y=-T*n+v,y.z=U*oe,c.push(y.x,y.y,y.z),g.set(q,m,oe).normalize(),o.push(g.x,g.y,g.z),x.push(F,1-T),C.push(d++)}S.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let T=S[C][w],U=S[C+1][w],D=S[C+1][w+1],F=S[C][w+1];(e>0||C!==0)&&(f.push(T,U,F),M+=3),(t>0||C!==r-1)&&(f.push(U,D,F),M+=3)}u.addGroup(p,M,0),p+=M}function b(g){let y=d,M=new Ot,m=new fe,w=0,C=g===!0?e:t,T=g===!0?1:-1;for(let D=1;D<=s;D++)c.push(0,v*T,0),o.push(0,T,0),x.push(.5,.5),d++;let U=d;for(let D=0;D<=s;D++){let H=D/s*h+l,q=Math.cos(H),oe=Math.sin(H);m.x=C*oe,m.y=v*T,m.z=C*q,c.push(m.x,m.y,m.z),o.push(0,T,0),M.x=q*.5+.5,M.y=oe*.5*T+.5,x.push(M.x,M.y),d++}for(let D=0;D<s;D++){let F=y+D,H=U+D;g===!0?f.push(H,H+1,F):f.push(H+1,H,F),w+=3}u.addGroup(p,w,g===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Oo=class i extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),u(n),f(),this.setAttribute("position",new vt(r,3)),this.setAttribute("normal",new vt(r.slice(),3)),this.setAttribute("uv",new vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(_){let b=new fe,g=new fe,y=new fe;for(let M=0;M<t.length;M+=3)x(t[M+0],b),x(t[M+1],g),x(t[M+2],y),h(b,g,y,_)}function h(_,b,g,y){let M=y+1,m=[];for(let w=0;w<=M;w++){m[w]=[];let C=_.clone().lerp(g,w/M),T=b.clone().lerp(g,w/M),U=M-w;for(let D=0;D<=U;D++)D===0&&w===M?m[w][D]=C:m[w][D]=C.clone().lerp(T,D/U)}for(let w=0;w<M;w++)for(let C=0;C<2*(M-w)-1;C++){let T=Math.floor(C/2);C%2===0?(o(m[w][T+1]),o(m[w+1][T]),o(m[w][T])):(o(m[w][T+1]),o(m[w+1][T+1]),o(m[w+1][T]))}}function u(_){let b=new fe;for(let g=0;g<r.length;g+=3)b.x=r[g+0],b.y=r[g+1],b.z=r[g+2],b.normalize().multiplyScalar(_),r[g+0]=b.x,r[g+1]=b.y,r[g+2]=b.z}function f(){let _=new fe;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let g=v(_)/2/Math.PI+.5,y=p(_)/Math.PI+.5;a.push(g,1-y)}d(),c()}function c(){for(let _=0;_<a.length;_+=6){let b=a[_+0],g=a[_+2],y=a[_+4],M=Math.max(b,g,y),m=Math.min(b,g,y);M>.9&&m<.1&&(b<.2&&(a[_+0]+=1),g<.2&&(a[_+2]+=1),y<.2&&(a[_+4]+=1))}}function o(_){r.push(_.x,_.y,_.z)}function x(_,b){let g=_*3;b.x=e[g+0],b.y=e[g+1],b.z=e[g+2]}function d(){let _=new fe,b=new fe,g=new fe,y=new fe,M=new Ot,m=new Ot,w=new Ot;for(let C=0,T=0;C<r.length;C+=9,T+=6){_.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),g.set(r[C+6],r[C+7],r[C+8]),M.set(a[T+0],a[T+1]),m.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),y.copy(_).add(b).add(g).divideScalar(3);let U=v(y);S(M,T+0,_,U),S(m,T+2,b,U),S(w,T+4,g,U)}}function S(_,b,g,y){y<0&&_.x===1&&(a[b]=_.x-1),g.x===0&&g.z===0&&(a[b]=y/2/Math.PI+.5)}function v(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ma=class i extends Oo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var _n=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),h=Math.floor(s),u=l+1,f=h+1,c=e/l,o=t/h,x=[],d=[],S=[],v=[];for(let p=0;p<f;p++){let _=p*o-a;for(let b=0;b<u;b++){let g=b*c-r;d.push(g,-_,0),S.push(0,0,1),v.push(b/l),v.push(1-p/h)}}for(let p=0;p<h;p++)for(let _=0;_<l;_++){let b=_+u*p,g=_+u*(p+1),y=_+1+u*(p+1),M=_+1+u*p;x.push(b,g,M),x.push(g,y,M)}this.setIndex(x),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(S,3)),this.setAttribute("uv",new vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Sa=class i extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let h=Math.min(a+l,Math.PI),u=0,f=[],c=new fe,o=new fe,x=[],d=[],S=[],v=[];for(let p=0;p<=n;p++){let _=[],b=p/n,g=a+b*l,y=e*Math.cos(g),M=Math.sqrt(e*e-y*y),m=0;p===0&&a===0?m=.5/t:p===n&&h===Math.PI&&(m=-.5/t);for(let w=0;w<=t;w++){let C=w/t,T=s+C*r;c.x=-M*Math.cos(T),c.y=y,c.z=M*Math.sin(T),d.push(c.x,c.y,c.z),o.copy(c).normalize(),S.push(o.x,o.y,o.z),v.push(C+m,1-b),_.push(u++)}f.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let b=f[p][_+1],g=f[p][_],y=f[p+1][_],M=f[p+1][_+1];(p!==0||a>0)&&x.push(b,g,M),(p!==n-1||h<Math.PI)&&x.push(g,y,M)}this.setIndex(x),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(S,3)),this.setAttribute("uv",new vt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(bh(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(bh(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wn(i){let e={};for(let t=0;t<i.length;t++){let n=js(i[t]);for(let s in n)e[s]=n[s]}return e}function bh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Zt.workingColorSpace}var ud={clone:js,merge:Wn},cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends qs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=lp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new fe().fromArray(s.value);break;case"v4":this.uniforms[n].value=new dn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bo=class extends Mn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var zo=class extends qs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ho=class extends qs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var As=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vo=class extends As{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kc,endingEnd:kc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Oc:r=e,l=2*t-n;break;case Bc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Oc:a=e,h=2*n-t;break;case Bc:a=1,h=n+s[1]-s[0];break;default:a=e-1,h=t}let u=(n-t)*.5,f=this.valueSize;this._weightPrev=u/(t-l),this._weightNext=u/(h-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,u=h-l,f=this._offsetPrev,c=this._offsetNext,o=this._weightPrev,x=this._weightNext,d=(n-t)/(s-t),S=d*d,v=S*d,p=-o*v+2*o*S-o*d,_=(1+o)*v+(-1.5-2*o)*S+(-.5+o)*d+1,b=(-1-x)*v+(1.5+x)*S+.5*d,g=x*v-x*S;for(let y=0;y!==l;++y)r[y]=p*a[f+y]+_*a[u+y]+b*a[h+y]+g*a[c+y];return r}},Go=class extends As{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,u=h-l,f=(n-t)/(s-t),c=1-f;for(let o=0;o!==l;++o)r[o]=a[u+o]*c+a[h+o]*f;return r}},Wo=class extends As{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qo=class extends As{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=e*l,u=h-l,f=this.inTangents,c=this.outTangents;if(!f||!c){let d=(n-t)/(s-t),S=1-d;for(let v=0;v!==l;++v)r[v]=a[u+v]*S+a[h+v]*d;return r}let o=l*2,x=e-1;for(let d=0;d!==l;++d){let S=a[u+d],v=a[h+d],p=x*o+d*2,_=c[p],b=c[p+1],g=e*o+d*2,y=f[g],M=f[g+1],m=dp(n,t,_,y,s);r[d]=hd(m,S,b,M,v)}return r}};function hd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function hp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function dp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=hd(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let h=hp(r,e,t,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var ni=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wr(t,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wr(e.times,Array),values:wr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),xo(e.settings)&&(n.settings={inTangents:wr(e.settings.inTangents,Array),outTangents:wr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case Lo:t=this.InterpolantFactoryMethodLinear;break;case Mo:t=this.InterpolantFactoryMethodSmooth;break;case Fc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return Mo;case this.InterpolantFactoryMethodBezier:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;xo(this.settings)&&(Mh(this.settings.inTangents,e),Mh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;xo(this.settings)&&(Sh(this.settings.inTangents,e),Sh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(wt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(wt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let h=n[l];if(typeof h=="number"&&isNaN(h)){wt("KeyframeTrack: Time is not a valid number.",this,l,h),e=!1;break}if(a!==null&&a>h){wt("KeyframeTrack: Out of order keys.",this,l,h,a),e=!1;break}a=h}if(s!==void 0&&Bf(s))for(let l=0,h=s.length;l!==h;++l){let u=s[l];if(isNaN(u)){wt("KeyframeTrack: Value is not a valid number.",this,l,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mo,r=e.length-1,a=1;for(let l=1;l<r;++l){let h=!1,u=e[l],f=e[l+1];if(u!==f&&(l!==1||u!==e[0]))if(s)h=!0;else{let c=l*n,o=c-n,x=c+n;for(let d=0;d!==n;++d){let S=t[c+d];if(S!==t[o+d]||S!==t[x+d]){h=!0;break}}}if(h){if(l!==a){e[a]=e[l];let c=l*n,o=a*n;for(let x=0;x!==n;++x)t[o+x]=t[c+x]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,h=a*n,u=0;u!==n;++u)t[h+u]=t[l+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,xo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Sh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Lo;var Rs=class extends ni{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=oa;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};Xo.prototype.ValueTypeName="color";var Yo=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};Yo.prototype.ValueTypeName="number";var Zo=class extends As{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(n-t)/(s-t),u=e*l;for(let f=u+l;u!==f;u+=4)Et.slerpFlat(r,0,a,u-l,a,u,h);return r}},wa=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends ni{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=oa;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends ni{constructor(e,t,n,s){super(e,t,n,s)}};$o.prototype.ValueTypeName="vector";var Ko=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,h,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,l),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,c){return u.push(f,c),this},this.removeHandler=function(f){let c=u.indexOf(f);return c!==-1&&u.splice(c,2),this},this.getHandler=function(f){for(let c=0,o=u.length;c<o;c+=2){let x=u[c],d=u[c+1];if(x.global&&(x.lastIndex=0),x.test(f))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dd=new Ko,Jo=class{constructor(e){this.manager=e!==void 0?e:dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var yo=new fe,_o=new Et,Hi=new fe,Zs=class extends mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yo,_o,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,_o,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(yo,_o,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yo,_o,Hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ws=new fe,wh=new Ot,Eh=new Ot,Fn=class extends Zs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=No*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return No*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,wh,Eh),t.subVectors(Eh,wh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/u,s*=a.width/h,n*=a.height/u}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ur=class extends Zs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=f*this.view.offsetY,h=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Rn=class extends Xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Er=-90,Tr=1,Ps=class extends mi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fn(Er,Tr,e,t);s.layers=this.layers,this.add(s);let r=new Fn(Er,Tr,e,t);r.layers=this.layers,this.add(r);let a=new Fn(Er,Tr,e,t);a.layers=this.layers,this.add(a);let l=new Fn(Er,Tr,e,t);l.layers=this.layers,this.add(l);let h=new Fn(Er,Tr,e,t);h.layers=this.layers,this.add(h);let u=new Fn(Er,Tr,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,h]=t;for(let u of t)this.remove(u);if(e===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,u,f]=this.children,c=e.getRenderTarget(),o=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(c,o,x),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Qo=class extends Fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vu="\\[\\]\\.:\\/",fp=new RegExp("["+vu+"]","g"),xu="[^"+vu+"]",pp="[^"+vu.replace("\\.","")+"]",mp=/((?:WC+[\/:])*)/.source.replace("WC",xu),gp=/(WCOD+)?/.source.replace("WCOD",pp),vp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xu),xp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xu),yp=new RegExp("^"+mp+gp+vp+xp+"$"),_p=["material","materials","bones","map"],bo=["__proto__","constructor","prototype"],zc=class{constructor(e,t,n){let s=n||mn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fp,"")}static parseTrackName(e){let t=yp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_p.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let h=n(l.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(bo.includes(n)||bo.includes(t.objectIndex)||bo.includes(s)||bo.includes(r)){wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===u){u=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;wt("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mn.Composite=zc;mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray];mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jv=new Float32Array(1);var Th=new _t,Ea=class{constructor(e,t,n=0,s=1/0){this.ray=new ga(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):wt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Th.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Th),this}intersectObject(e,t=!0,n=[]){return Hc(e,this,n,t),n.sort(Ah),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Hc(e[s],this,n,t);return n.sort(Ah),n}};function Ah(i,e){return i.distance-e.distance}function Hc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Hc(r[a],e,t,!0)}}var Vc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function yu(i,e,t,n){let s=bp(n);switch(t){case lu:return i*e;case Pa:return i*e/s.components*s.byteLength;case il:return i*e/s.components*s.byteLength;case Ls:return i*e*2/s.components*s.byteLength;case sl:return i*e*2/s.components*s.byteLength;case cu:return i*e*3/s.components*s.byteLength;case Ri:return i*e*4/s.components*s.byteLength;case rl:return i*e*4/s.components*s.byteLength;case Ia:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Na:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:case cl:return Math.max(i,16)*Math.max(e,8)/4;case al:case ll:return Math.max(i,8)*Math.max(e,8)/2;case ul:case hl:case fl:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case dl:case Ua:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Pl:case Il:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Nl:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fa:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bp(i){switch(i){case Yn:case su:return{byteLength:1,components:1};case Or:case ru:case si:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case ii:case el:case vi:return{byteLength:4,components:1};case au:case ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Sp(i){let e=new WeakMap;function t(h,u){let f=h.array,c=h.usage,o=f.byteLength,x=i.createBuffer();i.bindBuffer(u,x),i.bufferData(u,f,c),h.onUploadCallback();let d;if(f instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)d=i.HALF_FLOAT;else if(f instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)d=i.SHORT;else if(f instanceof Uint32Array)d=i.UNSIGNED_INT;else if(f instanceof Int32Array)d=i.INT;else if(f instanceof Int8Array)d=i.BYTE;else if(f instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:d,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:o}}function n(h,u,f){let c=u.array,o=u.updateRanges;if(i.bindBuffer(f,h),o.length===0)i.bufferSubData(f,0,c);else{o.sort(s);let x=0;for(let d=1;d<o.length;d++){let S=o[x],v=o[d];v.start<=S.start+S.count+1?S.count=Math.max(S.count,v.start+v.count-S.start):(++x,o[x]=v)}o.length=x+1;for(let d=0,S=o.length;d<S;d++){let v=o[d];i.bufferSubData(f,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(h,u){return h.start-u.start}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=e.get(h);u&&(i.deleteBuffer(u.buffer),e.delete(h))}function l(h,u){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let c=e.get(h);(!c||c.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let f=e.get(h);if(f===void 0)e.set(h,t(h,u));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,h,u),f.version=h.version}}return{get:r,remove:a,update:l}}var wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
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
#endif`,Tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pp=`#ifdef USE_AOMAP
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
#endif`,Ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lp=`#ifdef USE_BATCHING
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
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kp=`#ifdef USE_IRIDESCENCE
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
#endif`,Op=`#ifdef USE_BUMPMAP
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
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yp=`#define PI 3.141592653589793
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
} // validated`,Zp=`vec3 transformedNormal = objectNormal;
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
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",e0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,u0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,m0=`#ifdef USE_ANISOTROPY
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
#endif`,g0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_0=`PhysicalMaterial material;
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
#endif`,b0=`uniform sampler2D dfgLUT;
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
}`,M0=`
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N0=`#if defined( USE_POINTS_UV )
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
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,k0=`#if defined( USE_MORPHCOLORS )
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
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`#ifdef USE_MORPHTARGETS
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
#endif`,z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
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
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lm=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wm=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform float backgroundBlurriness;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Pm=`#if DEPTH_PACKING == 3200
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
}`,Im=`#define DISTANCE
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
}`,Lm=`#define DISTANCE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Om=`uniform vec3 diffuse;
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
}`,Bm=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,Hm=`#define MATCAP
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
}`,Vm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Wm=`#define NORMAL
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
}`,qm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,Ym=`#define STANDARD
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
}`,Zm=`#define STANDARD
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
}`,$m=`#define TOON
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
}`,Km=`#define TOON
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
}`,Jm=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,eg=`uniform vec3 color;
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
}`,tg=`uniform float rotation;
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
}`,ng=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:wp,alphahash_pars_fragment:Ep,alphamap_fragment:Tp,alphamap_pars_fragment:Ap,alphatest_fragment:Rp,alphatest_pars_fragment:Cp,aomap_fragment:Pp,aomap_pars_fragment:Ip,batching_pars_vertex:Lp,batching_vertex:Np,begin_vertex:Dp,beginnormal_vertex:Up,bsdfs:Fp,iridescence_fragment:kp,bumpmap_pars_fragment:Op,clipping_planes_fragment:Bp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Hp,clipping_planes_vertex:Vp,color_fragment:Gp,color_pars_fragment:Wp,color_pars_vertex:qp,color_vertex:Xp,common:Yp,defaultnormal_vertex:Zp,displacementmap_pars_vertex:$p,displacementmap_vertex:Kp,emissivemap_fragment:Jp,emissivemap_pars_fragment:Qp,colorspace_fragment:jp,colorspace_pars_fragment:e0,envmap_fragment:t0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:m0,envmap_vertex:r0,fog_vertex:a0,fog_pars_vertex:o0,fog_fragment:l0,fog_pars_fragment:c0,gradientmap_pars_fragment:u0,lightmap_pars_fragment:h0,lights_lambert_fragment:d0,lights_lambert_pars_fragment:f0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:v0,lights_phong_fragment:x0,lights_phong_pars_fragment:y0,lights_physical_fragment:_0,lights_physical_pars_fragment:b0,lights_fragment_begin:M0,lights_fragment_maps:S0,lights_fragment_end:w0,lightprobes_pars_fragment:E0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:C0,map_fragment:P0,map_pars_fragment:I0,map_particle_fragment:L0,map_particle_pars_fragment:N0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:U0,morphinstance_vertex:F0,morphcolor_vertex:k0,morphnormal_vertex:O0,morphtarget_pars_vertex:B0,morphtarget_vertex:z0,normal_fragment_begin:H0,normal_fragment_maps:V0,normal_pars_fragment:G0,normal_pars_vertex:W0,normal_vertex:q0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:Z0,clearcoat_pars_fragment:$0,iridescence_pars_fragment:K0,opaque_fragment:J0,packing:Q0,premultiplied_alpha_fragment:j0,project_vertex:em,dithering_fragment:tm,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:am,shadowmap_vertex:om,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:um,skinning_vertex:hm,skinnormal_vertex:dm,specularmap_fragment:fm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:vm,transmission_pars_fragment:xm,uv_pars_fragment:ym,uv_pars_vertex:_m,uv_vertex:bm,worldpos_vertex:Mm,background_vert:Sm,background_frag:wm,backgroundCube_vert:Em,backgroundCube_frag:Tm,cube_vert:Am,cube_frag:Rm,depth_vert:Cm,depth_frag:Pm,distance_vert:Im,distance_frag:Lm,equirect_vert:Nm,equirect_frag:Dm,linedashed_vert:Um,linedashed_frag:Fm,meshbasic_vert:km,meshbasic_frag:Om,meshlambert_vert:Bm,meshlambert_frag:zm,meshmatcap_vert:Hm,meshmatcap_frag:Vm,meshnormal_vert:Gm,meshnormal_frag:Wm,meshphong_vert:qm,meshphong_frag:Xm,meshphysical_vert:Ym,meshphysical_frag:Zm,meshtoon_vert:$m,meshtoon_frag:Km,points_vert:Jm,points_frag:Qm,shadow_vert:jm,shadow_frag:eg,sprite_vert:tg,sprite_frag:ng},er=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new va(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yi(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:$s});r.uniforms.tEquirect.value=t;let a=new at(s,r),l=t.minFilter;return t.minFilter===Js&&(t.minFilter=An),new Ps(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Bl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new at(new Yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ds||e.mapping===Is?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zl(i,e,t){return new er(i,{minFilter:Js,generateMipmaps:e,type:si,colorSpace:la,depthBuffer:t})}function zr(i,e,t){return new Mn({name:i,uniforms:e,vertexShader:zt.cube_vert,fragmentShader:t,side:Dn,blending:$s,depthTest:!1,depthWrite:!1})}function fd(i){return zr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pd(i){return zr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ig=256,md=256,sg=512,Mu=class{constructor(e){this._cubeMapGenerator=new Bl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Fl(6/r),16),ig),l=Math.min(2*a,md),h=2/l,u=2/a,f=Math.max(Math.sqrt(Math.max(r*r-u*u/3-h*h/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=zl(a,!1,!1),n.texture.minFilter=An);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=rg());let o=this._blurMaterial.uniforms;return o.envMap.value=c.texture,o.falloff.value=-.5/(f*f),o.level.value=Math.log2(c.width/l),o.sourceSize.value=l,o.radius.value=a>16?Math.ceil(4*f/h):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ds||e.mapping===Is?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Fl(s),md),sg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function rg(){return zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var nt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},Ji={basic:{uniforms:Wn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Wn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Wn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Wn([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Wn([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Wn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Wn([nt.points,nt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Wn([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Wn([nt.common,nt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Wn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Wn([nt.sprite,nt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Wn([nt.common,nt.displacementmap,{referencePosition:{value:new fe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Wn([nt.lights,nt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Ji.physical={uniforms:Wn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var kl={r:0,b:0,g:0},ag=new _t,Ud=new Ut;Ud.set(-1,0,0,0,1,0,0,0,1);function og(i,e,t,n,s,r){let a=new Bt(0),l=s===!0?0:1,h,u,f=null,c=0,o=null,x=new WeakMap,d=null;function S(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let m=M.mapping;(m===ds||m===Is||m===Ra||m===Ca)&&y.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=v(y):M=e.get(M)}return M}function v(y){let M=y.background,m=x.get(y);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},x.set(y,m));let w=y.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==w){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;d===null&&(d=new Mu(i)),m.renderTarget=d.fromTexture(M,w,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=w}return m.renderTarget.texture}function p(y){let M=!1,m=S(y);m===null?b(a,l):m&&m.isColor&&(b(m,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,M){let m=S(M);m&&m.isCubeTexture?(u===void 0&&(u=new at(new Yi(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:js(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=m,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Ud),u.material.toneMapped=Zt.getTransfer(m.colorSpace)!==rn,(f!==m||c!==m.version||o!==i.toneMapping)&&(u.material.needsUpdate=!0,f=m,c=m.version,o=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):m&&m.isTexture&&(h===void 0&&(h=new at(new _n(2,2),new Mn({name:"BackgroundMaterial",uniforms:js(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=m,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=Zt.getTransfer(m.colorSpace)!==rn,m.matrixAutoUpdate===!0&&m.updateMatrix(),h.material.uniforms.uvTransform.value.copy(m.matrix),(f!==m||c!==m.version||o!==i.toneMapping)&&(h.material.needsUpdate=!0,f=m,c=m.version,o=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function b(y,M){y.getRGB(kl,gu(i)),t.buffers.color.setClear(kl.r,kl.g,kl.b,M,r)}function g(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),x=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,b(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,b(a,l)},render:p,addToRenderList:_,dispose:g}}function lg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=o(null),r=s,a=!1;function l(U,D,F,H,q){let oe=!1,N=c(U,H,F,D);r!==N&&(r=N,u(r.object)),oe=x(U,H,F,q),oe&&d(U,H,F,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(oe||a)&&(a=!1,g(U,D,F,H),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function h(){return i.createVertexArray()}function u(U){return i.bindVertexArray(U)}function f(U){return i.deleteVertexArray(U)}function c(U,D,F,H){let q=H.wireframe===!0,oe=n[D.id];oe===void 0&&(oe={},n[D.id]=oe);let N=U.isInstancedMesh===!0?U.id:0,$=oe[N];$===void 0&&($={},oe[N]=$);let K=$[F.id];K===void 0&&(K={},$[F.id]=K);let Y=K[q];return Y===void 0&&(Y=o(h()),K[q]=Y),Y}function o(U){let D=[],F=[],H=[];for(let q=0;q<t;q++)D[q]=0,F[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:H,object:U,attributes:{},index:null}}function x(U,D,F,H){let q=r.attributes,oe=D.attributes,N=0,$=F.getAttributes();for(let K in $)if($[K].location>=0){let ce=q[K],Pe=oe[K];if(Pe===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(Pe=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(Pe=U.instanceColor)),ce===void 0||ce.attribute!==Pe||Pe&&ce.data!==Pe.data)return!0;N++}return r.attributesNum!==N||r.index!==H}function d(U,D,F,H){let q={},oe=D.attributes,N=0,$=F.getAttributes();for(let K in $)if($[K].location>=0){let ce=oe[K];ce===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(ce=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(ce=U.instanceColor));let Pe={};Pe.attribute=ce,ce&&ce.data&&(Pe.data=ce.data),q[K]=Pe,N++}r.attributes=q,r.attributesNum=N,r.index=H}function S(){let U=r.newAttributes;for(let D=0,F=U.length;D<F;D++)U[D]=0}function v(U){p(U,0)}function p(U,D){let F=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;F[U]=1,H[U]===0&&(i.enableVertexAttribArray(U),H[U]=1),q[U]!==D&&(i.vertexAttribDivisor(U,D),q[U]=D)}function _(){let U=r.newAttributes,D=r.enabledAttributes;for(let F=0,H=D.length;F<H;F++)D[F]!==U[F]&&(i.disableVertexAttribArray(F),D[F]=0)}function b(U,D,F,H,q,oe,N){N===!0?i.vertexAttribIPointer(U,D,F,q,oe):i.vertexAttribPointer(U,D,F,H,q,oe)}function g(U,D,F,H){S();let q=H.attributes,oe=F.getAttributes(),N=D.defaultAttributeValues;for(let $ in oe){let K=oe[$];if(K.location>=0){let Y=q[$];if(Y===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(Y=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(Y=U.instanceColor)),Y!==void 0){let ce=Y.normalized,Pe=Y.itemSize,Qe=e.get(Y);if(Qe===void 0)continue;let ue=Qe.buffer,A=Qe.type,B=Qe.bytesPerElement,I=A===i.INT||A===i.UNSIGNED_INT||Y.gpuType===el;if(Y.isInterleavedBufferAttribute){let R=Y.data,O=R.isInterleavedBuffer===!0?R.stride:R.itemSize,X=Y.offset;if(R.isInstancedInterleavedBuffer||R.isInstancedBufferAttribute){for(let G=0;G<K.locationSize;G++)p(K.location+G,R.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let G=0;G<K.locationSize;G++)v(K.location+G);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let G=0;G<K.locationSize;G++)b(K.location+G,Pe/K.locationSize,A,ce,O*B,(X+Pe/K.locationSize*G)*B,I)}else{if(Y.isInstancedBufferAttribute){for(let R=0;R<K.locationSize;R++)p(K.location+R,Y.meshPerAttribute);U.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let R=0;R<K.locationSize;R++)v(K.location+R);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let R=0;R<K.locationSize;R++)b(K.location+R,Pe/K.locationSize,A,ce,Pe*B,Pe/K.locationSize*R*B,I)}}else if(N!==void 0){let ce=N[$];if(ce!==void 0)switch(ce.length){case 2:i.vertexAttrib2fv(K.location,ce);break;case 3:i.vertexAttrib3fv(K.location,ce);break;case 4:i.vertexAttrib4fv(K.location,ce);break;default:i.vertexAttrib1fv(K.location,ce)}}}}_()}function y(){C();for(let U in n){let D=n[U];for(let F in D){let H=D[F];for(let q in H){let oe=H[q];for(let N in oe)f(oe[N].object),delete oe[N];delete H[q]}}delete n[U]}}function M(U){if(n[U.id]===void 0)return;let D=n[U.id];for(let F in D){let H=D[F];for(let q in H){let oe=H[q];for(let N in oe)f(oe[N].object),delete oe[N];delete H[q]}}delete n[U.id]}function m(U){for(let D in n){let F=n[D];for(let H in F){let q=F[H];if(q[U.id]===void 0)continue;let oe=q[U.id];for(let N in oe)f(oe[N].object),delete oe[N];delete q[U.id]}}}function w(U){for(let D in n){let F=n[D],H=U.isInstancedMesh===!0?U.id:0,q=F[H];if(q!==void 0){for(let oe in q){let N=q[oe];for(let $ in N)f(N[$].object),delete N[$];delete q[oe]}delete F[H],Object.keys(F).length===0&&delete n[D]}}}function C(){T(),a=!0,r!==s&&(r=s,u(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:T,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:v,disableUnusedAttributes:_}}function cg(i,e,t){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),t.update(u,n,1)}function a(h,u,f){f!==0&&(i.drawArraysInstanced(n,h,u,f),t.update(u,n,f))}function l(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,f);let o=0;for(let x=0;x<f;x++)o+=u[x];t.update(o,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function ug(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Ri&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(m){let w=m===si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Yn&&m!==vi&&!w&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",f=h(u);f!==u&&(Pt("WebGLRenderer:",u,"not supported, using",f,"instead."),u=f);let c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),o=t.logarithmicDepthBuffer===!0&&c===!1;t.reversedDepthBuffer===!0&&c===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&c===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:o,reversedDepthBuffer:c,maxTextures:x,maxVertexTextures:d,maxTextureSize:S,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:g,maxSamples:y,samples:M}}function hg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ti,l=new Ut,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(c,o){let x=c.length!==0||o||n!==0||s;return s=o,n=c.length,x},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,o){t=f(c,o,0)},this.setState=function(c,o,x){let d=c.clippingPlanes,S=c.clipIntersection,v=c.clipShadows,p=i.get(c);if(!s||d===null||d.length===0||r&&!v)r?f(null):u();else{let _=r?0:n,b=_*4,g=p.clippingState||null;h.value=g,g=f(d,o,b,x);for(let y=0;y!==b;++y)g[y]=t[y];p.clippingState=g,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=_}};function u(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(c,o,x,d){let S=c!==null?c.length:0,v=null;if(S!==0){if(v=h.value,d!==!0||v===null){let p=x+S*4,_=o.matrixWorldInverse;l.getNormalMatrix(_),(v===null||v.length<p)&&(v=new Float32Array(p));for(let b=0,g=x;b!==S;++b,g+=4)a.copy(c[b]).applyMatrix4(_,l),a.normal.toArray(v,g),v[g+3]=a.constant}h.value=v,h.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,v}}var gd=256,dg=3,fg=20,Fd=256,kd=16,pg=3,mg=new fe,gg=new Bt,Hl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=mg}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let c=h.autoClear,o=h.autoClearColor,x=h.autoClearDepth,d=h.autoClearStencil,S=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,S===null&&(e.background=h.getClearColor(gg));let v=new Ps(n,s,f);return v.position.copy(l),v.update(h,e),h.autoClear=c,h.autoClearColor=o,h.autoClearDepth=x,h.autoClearStencil=d,e.background=S,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gd,Fl(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===Is?this._setSize(e.image.length===0?gd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zl(e,!1,!1),n=Math.log2(e)-dg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=vg(),this._integrationMaterial=xg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-pg)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let h=l>0?Math.log2(t)+.5*Math.log2(6/(Fd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function vg(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fd}u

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
	`)}function xg(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kd}},`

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
	`)}function yg(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fg}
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
	`)}function _g(i){let e=new WeakMap,t=new WeakMap,n=null;function s(o,x=!1){return o==null?null:x?a(o):r(o)}function r(o){if(o&&o.isTexture){let x=o.mapping;if(x===Ra||x===Ca)if(e.has(o)){let d=e.get(o).texture;return l(d,o.mapping)}else{let d=o.image;if(d&&d.height>0){let S=new er(d.height);return S.fromEquirectangularTexture(i,o),e.set(o,S),o.addEventListener("dispose",u),l(S.texture,o.mapping)}else return null}}return o}function a(o){if(o&&o.isTexture&&o.isPMREMTexture!==!0){let x=o.mapping,d=x===Ra||x===Ca,S=x===ds||x===Is;if(d||S){let v=t.get(o),p=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return n===null&&(n=new Hl(i)),v=d?n.fromEquirectangular(o,v):n.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,t.set(o,v),v.texture;if(v!==void 0)return v.texture;{let _=o.image;return d&&_&&_.height>0||S&&_&&h(_)?(n===null&&(n=new Hl(i)),v=d?n.fromEquirectangular(o):n.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,t.set(o,v),o.addEventListener("dispose",f),v.texture):null}}}return o}function l(o,x){return x===Ra?o.mapping=ds:x===Ca&&(o.mapping=Is),o}function h(o){let x=0,d=6;for(let S=0;S<d;S++)o[S]!==void 0&&x++;return x===d}function u(o){let x=o.target;x.removeEventListener("dispose",u);let d=e.get(x);d!==void 0&&(e.delete(x),d.dispose())}function f(o){let x=o.target;x.removeEventListener("dispose",f);let d=t.get(x);d!==void 0&&(t.delete(x),d.dispose())}function c(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:c}}function bg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Gi("WebGLRenderer: "+n+" extension not supported."),s}}}function Mg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function l(d){h(d.target)}function h(d){d.index!==null&&e.remove(d.index);for(let v in d.attributes)e.remove(d.attributes[v]);d.removeEventListener("dispose",l),delete s[d.id],a.unregister(d);let S=r.get(d);S&&(e.remove(S),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function u(d,S){return s[S.id]!==void 0||(S.addEventListener("dispose",l),s[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function f(d){let S=d.attributes;for(let v in S)e.update(S[v],i.ARRAY_BUFFER)}function c(d){let S=d.index,v=d.attributes.position,p=0;if(v===void 0)return;let _=S!==null?S.count:v.count-1,b=v.count>=65535?ma:pa,g=new b(Math.ceil(_/3)*6,1),y=g.array;if(S!==null){let m=S.array;p=S.version;for(let w=0,C=0;w<_;w+=3){let T=m[w+0],U=m[w+1],D=m[w+2];y[C++]=T,y[C++]=U,y[C++]=U,y[C++]=D,y[C++]=D,y[C++]=T}}else{p=v.version;for(let m=0,w=0;m<_;m+=3){let C=m+0,T=m+1,U=m+2;y[w++]=C,y[w++]=T,y[w++]=T,y[w++]=U,y[w++]=U,y[w++]=C}}g.version=p;let M=r.get(d);M&&e.remove(M),r.set(d,g)}function o(d){let S=r.get(d);if(S){let v=d.index;v!==null&&S.version<v.version&&c(d)}else c(d);return r.get(d)}function x(){for(let d in s){let S=s[d].deref();S!==void 0&&h(S)}}return{get:u,update:f,getWireframeAttribute:o,dispose:x}}function Sg(i,e,t){let n;function s(c){n=c}let r,a;function l(c){r=c.type,a=c.bytesPerElement}function h(c,o){i.drawElements(n,o,r,c*a),t.update(o,n,1)}function u(c,o,x){x!==0&&(i.drawElementsInstanced(n,o,r,c*a,x),t.update(o,n,x))}function f(c,o,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,c,0,x);let S=0;for(let v=0;v<x;v++)S+=o[v];t.update(S,n,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function wg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:wt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Eg(i,e,t){let n=new WeakMap,s=new dn;function r(a,l,h){let u=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,c=f!==void 0?f.length:0,o=n.get(l);if(o===void 0||o.count!==c){let C=function(){m.dispose(),n.delete(l),l.removeEventListener("dispose",C)};o!==void 0&&o.texture.dispose();let x=l.morphAttributes.position!==void 0,d=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],b=0;x===!0&&(b=1),d===!0&&(b=2),S===!0&&(b=3);let g=l.attributes.position.count*b,y=1;g>e.maxTextureSize&&(y=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let M=new Float32Array(g*y*4*c),m=new da(M,g,y,c);m.type=vi,m.needsUpdate=!0;let w=b*4;for(let T=0;T<c;T++){let U=v[T],D=p[T],F=_[T],H=g*y*4*T;for(let q=0;q<U.count;q++){let oe=q*w;x===!0&&(s.fromBufferAttribute(U,q),M[H+oe+0]=s.x,M[H+oe+1]=s.y,M[H+oe+2]=s.z,M[H+oe+3]=0),d===!0&&(s.fromBufferAttribute(D,q),M[H+oe+4]=s.x,M[H+oe+5]=s.y,M[H+oe+6]=s.z,M[H+oe+7]=0),S===!0&&(s.fromBufferAttribute(F,q),M[H+oe+8]=s.x,M[H+oe+9]=s.y,M[H+oe+10]=s.z,M[H+oe+11]=F.itemSize===4?s.w:1)}}o={count:c,texture:m,size:new Ot(g,y)},n.set(l,o),l.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let S=0;S<u.length;S++)x+=u[S];let d=l.morphTargetsRelative?1:1-x;h.getUniforms().setValue(i,"morphTargetBaseInfluence",d),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",o.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",o.size)}return{update:r}}function Tg(i,e,t,n,s){let r=new WeakMap;function a(u){let f=s.render.frame,c=u.geometry,o=e.get(u,c);if(r.get(o)!==f&&(e.update(o),r.set(o,f)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==f&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,f))),u.isSkinnedMesh){let x=u.skeleton;r.get(x)!==f&&(x.update(),r.set(x,f))}return o}function l(){r=new WeakMap}function h(u){let f=u.target;f.removeEventListener("dispose",h),n.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:l}}var Ag={[$c]:"LINEAR_TONE_MAPPING",[Kc]:"REINHARD_TONE_MAPPING",[Jc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[eu]:"AGX_TONE_MAPPING",[tu]:"NEUTRAL_TONE_MAPPING",[jc]:"CUSTOM_TONE_MAPPING"};function Rg(i,e,t,n,s,r){let a=new On(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,u=null,f=new Xt;f.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new vt([0,2,0,0,2,0],2));let c=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),o=new at(f,c),x=new Ur(-1,1,1,-1,0,1),d=null,S=null,v=!1,p,_=null,b=[],g=!1,y=performance.now();this.setSize=function(M,m){a.setSize(M,m),l!==null&&l.setSize(M,m),h!==null&&h.setSize(M,m);for(let w=0;w<b.length;w++){let C=b[w];C.setSize&&C.setSize(M,m)}},this.setEffects=function(M){b=M,g=b.length>0&&b[0].isRenderPass===!0;let m=a.width,w=a.height;b.length>0&&l===null&&(l=new On(m,w,{type:si,depthBuffer:!1,stencilBuffer:!1}),h=new On(m,w,{type:si,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&b.some(T=>T.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&u===null&&(u=new Ai(m,w),r===!0&&(u.format=$i,u.type=Qs)),a.dispose(),a.depthTexture=C?u:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let T=0;T<b.length;T++){let U=b[T];U.setSize&&U.setSize(m,w),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(u)}},this.begin=function(M,m){if(v||M.toneMapping===gi&&b.length===0)return!1;if(_=m,m!==null){let w=m.width,C=m.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return g===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=gi,!0},this.hasRenderPass=function(){return g},this.end=function(M){M.toneMapping=p,v=!0;let m=performance.now(),w=(m-y)/1e3;y=m;let C=a,T=l;for(let U=0;U<b.length;U++){let D=b[U];D.enabled!==!1&&(D.render(M,T,C,w),D.needsSwap!==!1&&(C=T,T=T===l?h:l))}if(d!==M.outputColorSpace||S!==M.toneMapping){d=M.outputColorSpace,S=M.toneMapping,c.defines={},Zt.getTransfer(d)===rn&&(c.defines.SRGB_TRANSFER="");let U=Ag[S];U&&(c.defines[U]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(_),M.render(o,x),_=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u!==null&&u.dispose(),f.dispose(),c.dispose()}}var Od=new kn,Bd=new Ai(1,1),zd=new xa(1),Hd=new da,Vd=new Fo,Gd=new va,vd=[],xd=[],yd=new Float32Array(16),_d=new Float32Array(9),bd=new Float32Array(4);function Hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=vd[s];if(r===void 0&&(r=new Float32Array(s),vd[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gl(i,e){let t=xd[e];t===void 0&&(t=new Int32Array(e),xd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2fv(this.addr,e),Pn(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;i.uniform3fv(this.addr,e),Pn(t,e)}}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4fv(this.addr,e),Pn(t,e)}}function Ng(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;bd.set(n),i.uniformMatrix2fv(this.addr,!1,bd),Pn(t,n)}}function Dg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;_d.set(n),i.uniformMatrix3fv(this.addr,!1,_d),Pn(t,n)}}function Ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pn(t,e)}else{if(Cn(t,n))return;yd.set(n),i.uniformMatrix4fv(this.addr,!1,yd),Pn(t,n)}}function Fg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2iv(this.addr,e),Pn(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3iv(this.addr,e),Pn(t,e)}}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4iv(this.addr,e),Pn(t,e)}}function zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2uiv(this.addr,e),Pn(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3uiv(this.addr,e),Pn(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4uiv(this.addr,e),Pn(t,e)}}function Wl(i){return i.version===0&&(i.compareFunction=du,i.needsUpdate=!0),i}function Wg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wl(Bd):r=Od,t.setTexture2D(e||r,s)}function qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vd,s)}function Xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wl(zd):r=Gd,t.setTextureCube(e||r,s)}function Yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hd,s)}function Zg(i){switch(i){case 5126:return Cg;case 35664:return Pg;case 35665:return Ig;case 35666:return Lg;case 35674:return Ng;case 35675:return Dg;case 35676:return Ug;case 5124:case 35670:return Fg;case 35667:case 35671:return kg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return Hg;case 36295:return Vg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return Yg}}function $g(i,e){i.uniform1fv(this.addr,e)}function Kg(i,e){let t=Hr(e,this.size,2);i.uniform2fv(this.addr,t)}function Jg(i,e){let t=Hr(e,this.size,3);i.uniform3fv(this.addr,t)}function Qg(i,e){let t=Hr(e,this.size,4);i.uniform4fv(this.addr,t)}function jg(i,e){let t=Hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function e1(i,e){let t=Hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function t1(i,e){let t=Hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function n1(i,e){i.uniform1iv(this.addr,e)}function i1(i,e){i.uniform2iv(this.addr,e)}function s1(i,e){i.uniform3iv(this.addr,e)}function r1(i,e){i.uniform4iv(this.addr,e)}function a1(i,e){i.uniform1uiv(this.addr,e)}function o1(i,e){i.uniform2uiv(this.addr,e)}function l1(i,e){i.uniform3uiv(this.addr,e)}function c1(i,e){i.uniform4uiv(this.addr,e)}function u1(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wl(Bd):a=Od;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function h1(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vd,r[a])}function d1(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wl(zd):a=Gd;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function f1(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),Pn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hd,r[a])}function p1(i){switch(i){case 5126:return $g;case 35664:return Kg;case 35665:return Jg;case 35666:return Qg;case 35674:return jg;case 35675:return e1;case 35676:return t1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return a1;case 36294:return o1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return f1}}var Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zg(t.type)}},wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p1(t.type)}},Eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},_u=/(\w+)(\])?(\[|\.)?/g;function Md(i,e){i.seq.push(e),i.map[e.id]=e}function m1(i,e,t){let n=i.name,s=n.length;for(_u.lastIndex=0;;){let r=_u.exec(n),a=_u.lastIndex,l=r[1],h=r[2]==="]",u=r[3];if(h&&(l=l|0),u===void 0||u==="["&&a+2===s){Md(t,u===void 0?new Su(l,i,e):new wu(l,i,e));break}else{let c=t.map[l];c===void 0&&(c=new Eu(l),Md(t,c)),t=c}}}var Br=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),h=e.getUniformLocation(t,l.name);m1(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],h=n[l.id];h.needsUpdate!==!1&&l.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Sd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var g1=37297,v1=0;function x1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var wd=new Ut;function y1(i){Zt._getMatrix(wd,Zt.workingColorSpace,i);let e=`mat3( ${wd.elements.map(t=>t.toFixed(4))} )`;switch(Zt.getTransfer(i)){case ca:return[e,"LinearTransferOETF"];case rn:return[e,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ed(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+x1(i.getShaderSource(e),l)}else return r}function _1(i,e){let t=y1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b1={[$c]:"Linear",[Kc]:"Reinhard",[Jc]:"Cineon",[Qc]:"ACESFilmic",[eu]:"AgX",[tu]:"Neutral",[jc]:"Custom"};function M1(i,e){let t=b1[e];return t===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ol=new fe;function S1(){Zt.getLuminanceCoefficients(Ol);let i=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function E1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function za(i){return i!==""}function Td(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ad(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(A1,R1)}function R1(i,e){let t=zt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Tu(t)}var C1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rd(i){return i.replace(C1,P1)}function P1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var I1={[Ta]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function L1(i){return I1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var N1={[Is]:"ENVMAP_MODE_REFRACTION"};function D1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":N1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U1={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[Yh]:"ENVMAP_BLENDING_MIX",[Zh]:"ENVMAP_BLENDING_ADD"};function F1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U1[i.combine]||"ENVMAP_BLENDING_NONE"}function k1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,h=L1(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=D1(t),c=F1(t),o=w1(t),x=E1(r),d=s.createProgram(),S,v,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(za).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(za).join(`
`),v.length>0&&(v+=`
`)):(S=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),v=[Cd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMap?"#define "+c:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?zt.tonemapping_pars_fragment:"",t.toneMapping!==gi?M1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,_1("linearToOutputTexel",t.outputColorSpace),S1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(za).join(`
`)),a=Tu(a),a=Td(a,t),a=Ad(a,t),l=Tu(l),l=Td(l,t),l=Ad(l,t),a=Rd(a),l=Rd(l),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[o,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",t.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let _=p+S+a,b=p+v+l,g=Sd(s,s.VERTEX_SHADER,_),y=Sd(s,s.FRAGMENT_SHADER,b);s.attachShader(d,g),s.attachShader(d,y),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(T){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(d)||"",D=s.getShaderInfoLog(g)||"",F=s.getShaderInfoLog(y)||"",H=U.trim(),q=D.trim(),oe=F.trim(),N=!0,$=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,g,y);else{let K=Ed(s,g,"vertex"),Y=Ed(s,y,"fragment");wt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+K+`
`+Y)}else H!==""?Pt("WebGLProgram: Program Info Log:",H):(q===""||oe==="")&&($=!1);$&&(T.diagnostics={runnable:N,programLog:H,vertexShader:{log:q,prefix:S},fragmentShader:{log:oe,prefix:v}})}s.deleteShader(g),s.deleteShader(y),m=new Br(s,d),w=T1(s,d)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(d,g1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v1++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=g,this.fragmentShader=y,this}var O1=0,Au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ru(e),t.set(e,n)),n}},Ru=class{constructor(e){this.id=O1++,this.code=e,this.usedTimes=0}};function B1(i){return i===Ls||i===Ua||i===Fa}function z1(i,e,t,n,s,r){let a=new Lr,l=new Au,h=new Set,u=[],f=new Map,c=n.logarithmicDepthBuffer,o={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return h.add(m),m===0?"uv":`uv${m}`}function d(m,w,C,T,U,D){let F=T.fog,H=U.geometry,q=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,oe=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,N=e.get(m.envMap||q,oe),$=o[m.type],K=n.precision;m.precision!==null&&(K=n.getMaxPrecision(m.precision),K!==m.precision&&Pt("WebGLProgram.getParameters:",m.precision,"not supported, using",K,"instead."));let Y=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ce=Y!==void 0?Y.length:0,Pe=0;H.morphAttributes.position!==void 0&&(Pe=1),H.morphAttributes.normal!==void 0&&(Pe=2),H.morphAttributes.color!==void 0&&(Pe=3);let Qe,ue,A,B;if($){let $e=Ji[$];Qe=$e.vertexShader,ue=$e.fragmentShader}else{Qe=m.vertexShader,ue=m.fragmentShader;let $e=l.getVertexShaderStage(m),At=l.getFragmentShaderStage(m);l.update(m,$e,At),A=$e.id,B=At.id}let I=i.getRenderTarget(),R=i.state.buffers.depth.getReversed(),O=U.isInstancedMesh===!0,X=U.isBatchedMesh===!0,G=!!m.map,W=!!m.matcap,ae=!!N,Ee=ae&&N.isPMREMTexture===!0,j=!!m.aoMap,me=!!m.lightMap,_e=!!m.bumpMap&&m.wireframe===!1,Ae=!!m.normalMap,Fe=!!m.displacementMap,Be=!!m.emissiveMap,et=!!m.metalnessMap,st=!!m.roughnessMap,qe=m.anisotropy>0,J=m.clearcoat>0,Nt=m.diffuseRoughness>0,Tt=m.dispersion>0,Rt=m.retroreflectivity>0,We=m.iridescence>0,on=m.sheen>0,rt=m.transmission>0,ft=qe&&!!m.anisotropyMap,z=J&&!!m.clearcoatMap,P=J&&!!m.clearcoatNormalMap,se=J&&!!m.clearcoatRoughnessMap,ie=Nt&&!!m.diffuseRoughnessMap,ye=We&&!!m.iridescenceMap,Ue=We&&!!m.iridescenceThicknessMap,Ie=on&&!!m.sheenColorMap,le=on&&!!m.sheenRoughnessMap,Me=!!m.specularMap,Ce=!!m.specularColorMap,Ye=!!m.specularIntensityMap,k=rt&&!!m.transmissionMap,pe=rt&&!!m.thicknessMap,Te=!!m.gradientMap,ke=!!m.alphaMap,ze=m.alphaTest>0,xe=!!m.alphaHash,ct=!!m.extensions,De=gi;m.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(De=i.toneMapping);let bt=Ee?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,lt={shaderID:$,shaderType:m.type,shaderName:m.name,vertexShader:Qe,fragmentShader:ue,defines:m.defines,customVertexShaderID:A,customFragmentShaderID:B,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:K,batching:X,batchingColor:X&&U._colorsTexture!==null,instancing:O,instancingColor:O&&U.instanceColor!==null,instancingMorph:O&&U.morphTexture!==null,outputColorSpace:I===null?i.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:G,matcap:W,envMap:ae,envMapMode:ae&&N.mapping,envMapPMREM:Ee,envMapMaxLod:Ee?bt.length-1:null,envMapSize:Ee?bt[0].width:null,aoMap:j,lightMap:me,bumpMap:_e,normalMap:Ae,displacementMap:Fe,emissiveMap:Be,normalMapObjectSpace:Ae&&m.normalMapType===Jh,normalMapTangentSpace:Ae&&m.normalMapType===uu,packedNormalMap:Ae&&m.normalMapType===uu&&B1(m.normalMap.format),metalnessMap:et,roughnessMap:st,anisotropy:qe,anisotropyMap:ft,clearcoat:J,clearcoatMap:z,clearcoatNormalMap:P,clearcoatRoughnessMap:se,diffuseRoughness:Nt,diffuseRoughnessMap:ie,dispersion:Tt,retroreflection:Rt,iridescence:We,iridescenceMap:ye,iridescenceThicknessMap:Ue,sheen:on,sheenColorMap:Ie,sheenRoughnessMap:le,specularMap:Me,specularColorMap:Ce,specularIntensityMap:Ye,transmission:rt,transmissionMap:k,thicknessMap:pe,gradientMap:Te,opaque:m.transparent===!1&&m.blending===En&&m.alphaToCoverage===!1,alphaMap:ke,alphaTest:ze,alphaHash:xe,combine:m.combine,mapUv:G&&x(m.map.channel),aoMapUv:j&&x(m.aoMap.channel),lightMapUv:me&&x(m.lightMap.channel),bumpMapUv:_e&&x(m.bumpMap.channel),normalMapUv:Ae&&x(m.normalMap.channel),displacementMapUv:Fe&&x(m.displacementMap.channel),emissiveMapUv:Be&&x(m.emissiveMap.channel),metalnessMapUv:et&&x(m.metalnessMap.channel),roughnessMapUv:st&&x(m.roughnessMap.channel),anisotropyMapUv:ft&&x(m.anisotropyMap.channel),clearcoatMapUv:z&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:P&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&x(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&x(m.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:le&&x(m.sheenRoughnessMap.channel),specularMapUv:Me&&x(m.specularMap.channel),specularColorMapUv:Ce&&x(m.specularColorMap.channel),specularIntensityMapUv:Ye&&x(m.specularIntensityMap.channel),transmissionMapUv:k&&x(m.transmissionMap.channel),thicknessMapUv:pe&&x(m.thicknessMap.channel),alphaMapUv:ke&&x(m.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ae||qe),vertexNormals:!!H.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!H.attributes.uv&&(G||ke),fog:!!F,useFog:m.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||H.attributes.normal===void 0&&Ae===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:R,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Pe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter($e=>$e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:G&&m.map.isVideoTexture===!0&&Zt.getTransfer(m.map.colorSpace)===rn,decodeVideoTextureEmissive:Be&&m.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(m.emissiveMap.colorSpace)===rn,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Gt,flipSided:m.side===Dn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ct&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&m.extensions.multiDraw===!0||X)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return lt.vertexUv1s=h.has(1),lt.vertexUv2s=h.has(2),lt.vertexUv3s=h.has(3),h.clear(),lt}function S(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)w.push(C),w.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(v(w,m),p(w,m)),w.push(m.customProgramCacheKey),w.join()}function v(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function p(m,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function _(m){let w=o[m.type],C;if(w){let T=Ji[w];C=ud.clone(T.uniforms)}else C=m.uniforms;return C}function b(m,w){let C=f.get(w);return C!==void 0?++C.usedTimes:(C=new k1(i,w,m,s),u.push(C),f.set(w,C)),C}function g(m){if(--m.usedTimes===0){let w=u.indexOf(m);u[w]=u[u.length-1],u.pop(),f.delete(m.cacheKey),m.destroy()}}function y(m){l.remove(m)}function M(){l.dispose()}return{getParameters:d,getProgramCacheKey:S,getUniforms:_,acquireProgram:b,releaseProgram:g,releaseShaderCache:y,programs:u,dispose:M}}function H1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,h){i.get(a)[l]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function V1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Pd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Id(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(o){let x=0;return o.isInstancedMesh&&(x+=2),o.isSkinnedMesh&&(x+=1),x}function l(o,x,d,S,v,p){let _=i[e];return _===void 0?(_={id:o.id,object:o,geometry:x,material:d,materialVariant:a(o),groupOrder:S,renderOrder:o.renderOrder,z:v,group:p},i[e]=_):(_.id=o.id,_.object=o,_.geometry=x,_.material=d,_.materialVariant=a(o),_.groupOrder=S,_.renderOrder=o.renderOrder,_.z=v,_.group=p),e++,_}function h(o,x,d,S,v,p,_){_.reversedDepth===!0&&(v=-v);let b=l(o,x,d,S,v,p);d.transmission>0?n.push(b):d.transparent===!0?s.push(b):t.push(b)}function u(o,x,d,S,v,p){let _=l(o,x,d,S,v,p);d.transmission>0?n.unshift(_):d.transparent===!0?s.unshift(_):t.unshift(_)}function f(o,x){t.length>1&&t.sort(o||V1),n.length>1&&n.sort(x||Pd),s.length>1&&s.sort(x||Pd)}function c(){for(let o=e,x=i.length;o<x;o++){let d=i[o];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:h,unshift:u,finish:c,sort:f}}function G1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Id,i.set(n,[a])):s>=r.length?(a=new Id,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function W1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new fe,color:new Bt};break;case"SpotLight":t={position:new fe,direction:new fe,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new fe,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new fe,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":t={color:new Bt,position:new fe,halfWidth:new fe,halfHeight:new fe};break}return i[e.id]=t,t}}}function q1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var X1=0;function Y1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Z1(i){let e=new W1,t=q1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new fe,r=new _t,a=new _t;function l(u){let f=0,c=0,o=0,x=0,d=0,S=0,v=0,p=0,_=0,b=0,g=0,y=0,M=0,m=0,w=0,C=0;u.sort(Y1);for(let U=0,D=u.length;U<D;U++){let F=u[U],H=F.color,q=F.intensity,oe=F.distance,N=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ls?N=F.shadow.map.texture:N=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)f+=H.r*q,c+=H.g*q,o+=H.b*q;else if(F.isSunLight){let $=e.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let K=F.shadow,Y=t.get(F);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[d]=Y,n.sunShadowMap[d]=N;let ce=K.getViewportCount();for(let Pe=0;Pe<ce;Pe++)n.sunShadowMatrix[S+Pe]=K.getMatrix(Pe),n.sunShadowCascade[S+Pe]=K._cascadeData[Pe];S+=ce,d++}n.sun[x]=$,x++}else if(F.isDirectionalLight){let $=e.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let K=F.shadow,Y=t.get(F);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,n.directionalShadow[v]=Y,n.directionalShadowMap[v]=N,n.directionalShadowMatrix[v]=F.shadow.matrix,y++}n.directional[v]=$,v++}else if(F.isSpotLight){let $=e.get(F);$.position.setFromMatrixPosition(F.matrixWorld),$.color.copy(H).multiplyScalar(q),$.distance=oe,$.coneCos=Math.cos(F.angle),$.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),$.decay=F.decay,n.spot[_]=$;let K=F.shadow;if(F.map&&(n.spotLightMap[w]=F.map,w++,K.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[_]=K.matrix,F.castShadow){let Y=t.get(F);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=N,m++}_++}else if(F.isRectAreaLight){let $=e.get(F);$.color.copy(H).multiplyScalar(q),$.halfWidth.set(F.width*.5,0,0),$.halfHeight.set(0,F.height*.5,0),n.rectArea[b]=$,b++}else if(F.isPointLight){let $=e.get(F);if($.color.copy(F.color).multiplyScalar(F.intensity),$.distance=F.distance,$.decay=F.decay,F.castShadow){let K=F.shadow,Y=t.get(F);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,Y.shadowCameraNear=K.camera.near,Y.shadowCameraFar=K.camera.far,n.pointShadow[p]=Y,n.pointShadowMap[p]=N,n.pointShadowMatrix[p]=F.shadow.matrix,M++}n.point[p]=$,p++}else if(F.isHemisphereLight){let $=e.get(F);$.skyColor.copy(F.color).multiplyScalar(q),$.groundColor.copy(F.groundColor).multiplyScalar(q),n.hemi[g]=$,g++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=c,n.ambient[2]=o;let T=n.hash;(T.sunLength!==x||T.directionalLength!==v||T.pointLength!==p||T.spotLength!==_||T.rectAreaLength!==b||T.hemiLength!==g||T.numSunShadows!==d||T.numDirectionalShadows!==y||T.numPointShadows!==M||T.numSpotShadows!==m||T.numSpotMaps!==w)&&(n.sun.length=x,n.directional.length=v,n.spot.length=_,n.rectArea.length=b,n.point.length=p,n.hemi.length=g,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,T.sunLength=x,T.directionalLength=v,T.pointLength=p,T.spotLength=_,T.rectAreaLength=b,T.hemiLength=g,T.numSunShadows=d,T.numDirectionalShadows=y,T.numPointShadows=M,T.numSpotShadows=m,T.numSpotMaps=w,n.version=X1++)}function h(u,f){let c=0,o=0,x=0,d=0,S=0,v=0,p=f.matrixWorldInverse;for(let _=0,b=u.length;_<b;_++){let g=u[_];if(g.isSunLight){let y=n.sun[c];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(p),c++}else if(g.isDirectionalLight){let y=n.directional[o];y.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),o++}else if(g.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),d++}else if(g.isRectAreaLight){let y=n.rectArea[S];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(g.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(g.width*.5,0,0),y.halfHeight.set(0,g.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),S++}else if(g.isPointLight){let y=n.point[x];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(p),x++}else if(g.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:l,setupView:h,state:n}}function Ld(i){let e=new Z1(i),t=[],n=[],s=[];function r(c){f.camera=c,t.length=0,n.length=0,s.length=0}function a(c){c.isLightProbeGrid?s.push(c):t.push(c)}function l(c){n.push(c)}function h(){e.setup(t),s.sort((c,o)=>c.priority-o.priority||c.id-o.id)}function u(c){e.setupView(t,c)}let f={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:l}}function $1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Ld(i),e.set(s,[l])):r>=a.length?(l=new Ld(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var K1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J1=`uniform sampler2D shadow_pass;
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
}`,Q1=[new fe(1,0,0),new fe(-1,0,0),new fe(0,1,0),new fe(0,-1,0),new fe(0,0,1),new fe(0,0,-1)],j1=[new fe(0,-1,0),new fe(0,-1,0),new fe(0,0,1),new fe(0,0,-1),new fe(0,-1,0),new fe(0,-1,0)],Nd=new _t,Ba=new fe,bu=new fe;function ev(i,e,t){let n=new hs,s=new Ot,r=new Ot,a=new dn,l=new zo,h=new Ho,u={},f=t.maxTextureSize,c={[Zi]:Dn,[Dn]:Zi,[Gt]:Gt},o=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:K1,fragmentShader:J1}),x=o.clone();x.defines.HORIZONTAL_PASS=1;let d=new Xt;d.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new at(d,o),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ta;let p=this.type;this.render=function(M,m,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||M.length===0)return;this.type===Ph&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ta);let C=i.getRenderTarget(),T=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),D=i.state;D.setBlending($s),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==this.type;F&&m.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(q=>q.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,q=M.length;H<q;H++){let oe=M[H],N=oe.shadow;if(N===void 0){Pt("WebGLShadowMap:",oe,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let $=N.getFrameExtents();s.multiply($),r.copy(N.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/$.x),s.x=r.x*$.x,N.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/$.y),s.y=r.y*$.y,N.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=K,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Fr){if(oe.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new On(s.x,s.y,{format:Ls,type:si,minFilter:An,magFilter:An,generateMipmaps:!1}),N.map.texture.name=oe.name+".shadowMap",N.map.depthTexture=new Ai(s.x,s.y,vi),N.map.depthTexture.name=oe.name+".shadowMapDepth",N.map.depthTexture.format=Wi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=yn,N.map.depthTexture.magFilter=yn}else oe.isPointLight?(N.map=new er(s.x),N.map.depthTexture=new xa(s.x,ii)):(N.map=new On(s.x,s.y),N.map.depthTexture=new Ai(s.x,s.y,ii)),N.map.depthTexture.name=oe.name+".shadowMap",N.map.depthTexture.format=Wi,this.type===Ta?(N.map.depthTexture.compareFunction=K?hu:ka,N.map.depthTexture.minFilter=An,N.map.depthTexture.magFilter=An):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=yn,N.map.depthTexture.magFilter=yn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let Y=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();oe.isPointLight!==!0&&N.updateMatrices(oe,w);let ce=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:w.layers;for(let Pe=0;Pe<Y;Pe++){let Qe=N.getCamera(Pe);if(oe.isPointLight){let ue=N.camera,A=N.matrix,B=oe.distance||ue.far;B!==ue.far&&(ue.far=B,ue.updateProjectionMatrix()),Ba.setFromMatrixPosition(oe.matrixWorld),ue.position.copy(Ba),bu.copy(ue.position),bu.add(Q1[Pe]),ue.up.copy(j1[Pe]),ue.lookAt(bu),ue.updateMatrixWorld(),A.makeTranslation(-Ba.x,-Ba.y,-Ba.z),Nd.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Nd,ue.coordinateSystem,ue.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,Pe),i.clear();else{Pe===0&&(i.setRenderTarget(N.map),i.clear());let ue=N.getViewport(Pe);a.set(r.x*ue.x,r.y*ue.y,r.x*ue.z,r.y*ue.w),D.viewport(a)}n=N.getFrustum(Pe),g(m,w,Qe,oe,ce,this.type)}N.isPointLightShadow!==!0&&this.type===Fr&&_(N,w),N.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(C,T,U)};function _(M,m){let w=e.update(S);o.defines.VSM_SAMPLES!==M.blurSamples&&(o.defines.VSM_SAMPLES=M.blurSamples,x.defines.VSM_SAMPLES=M.blurSamples,o.needsUpdate=!0,x.needsUpdate=!0),M.mapPass===null?M.mapPass=new On(s.x,s.y,{format:Ls,type:si}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),o.uniforms.shadow_pass.value=M.map.depthTexture,o.uniforms.resolution.value.set(M.map.width,M.map.height),o.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(m,null,w,o,S,null),x.uniforms.shadow_pass.value=M.mapPass.texture,x.uniforms.resolution.value.set(M.map.width,M.map.height),x.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(m,null,w,x,S,null)}function b(M,m,w,C){let T=null,U=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)T=U;else if(T=w.isPointLight===!0?h:l,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let D=T.uuid,F=m.uuid,H=u[D];H===void 0&&(H={},u[D]=H);let q=H[F];q===void 0&&(q=T.clone(),H[F]=q,m.addEventListener("dispose",y)),T=q}if(T.visible=m.visible,T.wireframe=m.wireframe,C===Fr?T.side=m.shadowSide!==null?m.shadowSide:m.side:T.side=m.shadowSide!==null?m.shadowSide:c[m.side],T.alphaMap=m.alphaMap,T.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,T.map=m.map,T.clipShadows=m.clipShadows,T.clippingPlanes=m.clippingPlanes,T.clipIntersection=m.clipIntersection,T.displacementMap=m.displacementMap,T.displacementScale=m.displacementScale,T.displacementBias=m.displacementBias,T.wireframeLinewidth=m.wireframeLinewidth,T.linewidth=m.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=i.properties.get(T);D.light=w}return T}function g(M,m,w,C,T,U){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===Fr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let H=e.update(M),q=M.material;if(Array.isArray(q)){let oe=H.groups;for(let N=0,$=oe.length;N<$;N++){let K=oe[N],Y=q[K.materialIndex];if(Y&&Y.visible){let ce=b(M,Y,C,U);M.onBeforeShadow(i,M,m,w,H,ce,K),i.renderBufferDirect(w,null,H,ce,M,K),M.onAfterShadow(i,M,m,w,H,ce,K)}}}else if(q.visible){let oe=b(M,q,C,U);M.onBeforeShadow(i,M,m,w,H,oe,null),i.renderBufferDirect(w,null,H,oe,M,null),M.onAfterShadow(i,M,m,w,H,oe,null)}}let F=M.children;for(let H=0,q=F.length;H<q;H++)g(F[H],m,w,C,T,U)}function y(M){M.target.removeEventListener("dispose",y);for(let w in u){let C=u[w],T=M.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function tv(i,e){function t(){let k=!1,pe=new dn,Te=null,ke=new dn(0,0,0,0);return{setMask:function(ze){Te!==ze&&!k&&(i.colorMask(ze,ze,ze,ze),Te=ze)},setLocked:function(ze){k=ze},setClear:function(ze,xe,ct,De,bt){bt===!0&&(ze*=De,xe*=De,ct*=De),pe.set(ze,xe,ct,De),ke.equals(pe)===!1&&(i.clearColor(ze,xe,ct,De),ke.copy(pe))},reset:function(){k=!1,Te=null,ke.set(-1,0,0,0)}}}function n(){let k=!1,pe=!1,Te=null,ke=null,ze=null;return{setReversed:function(xe){if(pe!==xe){let ct=e.get("EXT_clip_control");xe?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),pe=xe;let De=ze;ze=null,this.setClear(De)}},getReversed:function(){return pe},setTest:function(xe){xe?R(i.DEPTH_TEST):O(i.DEPTH_TEST)},setMask:function(xe){Te!==xe&&!k&&(i.depthMask(xe),Te=xe)},setFunc:function(xe){if(pe&&(xe=ld[xe]),ke!==xe){switch(xe){case wo:i.depthFunc(i.NEVER);break;case Eo:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case Ao:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Co:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ke=xe}},setLocked:function(xe){k=xe},setClear:function(xe){ze!==xe&&(ze=xe,pe&&(xe=1-xe),i.clearDepth(xe))},reset:function(){k=!1,Te=null,ke=null,ze=null,pe=!1}}}function s(){let k=!1,pe=null,Te=null,ke=null,ze=null,xe=null,ct=null,De=null,bt=null;return{setTest:function(lt){k||(lt?R(i.STENCIL_TEST):O(i.STENCIL_TEST))},setMask:function(lt){pe!==lt&&!k&&(i.stencilMask(lt),pe=lt)},setFunc:function(lt,$e,At){(Te!==lt||ke!==$e||ze!==At)&&(i.stencilFunc(lt,$e,At),Te=lt,ke=$e,ze=At)},setOp:function(lt,$e,At){(xe!==lt||ct!==$e||De!==At)&&(i.stencilOp(lt,$e,At),xe=lt,ct=$e,De=At)},setLocked:function(lt){k=lt},setClear:function(lt){bt!==lt&&(i.clearStencil(lt),bt=lt)},reset:function(){k=!1,pe=null,Te=null,ke=null,ze=null,xe=null,ct=null,De=null,bt=null}}}let r=new t,a=new n,l=new s,h={},u=new WeakMap,f={},c={},o={},x=new WeakMap,d=[],S=null,v=!1,p=null,_=null,b=null,g=null,y=null,M=null,m=null,w=new Bt(0,0,0),C=0,T=!1,U=null,D=null,F=null,H=null,q=null,oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,$=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(K)[1]),N=$>=1):K.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),N=$>=2);let Y=null,ce={},Pe=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),ue=new dn().fromArray(Pe),A=new dn().fromArray(Qe);function B(k,pe,Te,ke){let ze=new Uint8Array(4),xe=i.createTexture();i.bindTexture(k,xe),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<Te;ct++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,ke,0,i.RGBA,i.UNSIGNED_BYTE,ze):i.texImage2D(pe+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ze);return xe}let I={};I[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),I[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),I[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),R(i.DEPTH_TEST),a.setFunc(Rr),Ae(!1),Fe(Gc),R(i.CULL_FACE),me($s);function R(k){f[k]!==!0&&(i.enable(k),f[k]=!0)}function O(k){f[k]!==!1&&(i.disable(k),f[k]=!1)}function X(k,pe){return k===i.FRAMEBUFFER?o[i.DRAW_FRAMEBUFFER]===pe&&o[i.READ_FRAMEBUFFER]===pe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pe),o[i.DRAW_FRAMEBUFFER]=pe,o[i.READ_FRAMEBUFFER]=pe,!0):o[k]===pe?!1:(i.bindFramebuffer(k,pe),o[k]=pe,!0)}function G(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),o[k]||null}function W(k,pe){let Te=d,ke=!1;if(k){Te=x.get(pe),Te===void 0&&(Te=[],x.set(pe,Te));let ze=k.textures;if(Te.length!==ze.length||Te[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,ct=ze.length;xe<ct;xe++)Te[xe]=i.COLOR_ATTACHMENT0+xe;Te.length=ze.length,ke=!0}}else Te[0]!==i.BACK&&(Te[0]=i.BACK,ke=!0);ke&&i.drawBuffers(Te)}function ae(k){return S!==k?(i.useProgram(k),S=k,!0):!1}let Ee={[Ks]:i.FUNC_ADD,[Ih]:i.FUNC_SUBTRACT,[Lh]:i.FUNC_REVERSE_SUBTRACT};Ee[Nh]=i.MIN,Ee[Dh]=i.MAX;let j={[Uh]:i.ZERO,[Aa]:i.ONE,[Fh]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[Vh]:i.SRC_ALPHA_SATURATE,[zh]:i.DST_COLOR,[Oh]:i.DST_ALPHA,[kh]:i.ONE_MINUS_SRC_COLOR,[kr]:i.ONE_MINUS_SRC_ALPHA,[Hh]:i.ONE_MINUS_DST_COLOR,[Bh]:i.ONE_MINUS_DST_ALPHA,[Gh]:i.CONSTANT_COLOR,[Wh]:i.ONE_MINUS_CONSTANT_COLOR,[qh]:i.CONSTANT_ALPHA,[Xh]:i.ONE_MINUS_CONSTANT_ALPHA};function me(k,pe,Te,ke,ze,xe,ct,De,bt,lt){if(k===$s){v===!0&&(O(i.BLEND),v=!1);return}if(v===!1&&(R(i.BLEND),v=!0),k!==Un){if(k!==p||lt!==T){if((_!==Ks||y!==Ks)&&(i.blendEquation(i.FUNC_ADD),_=Ks,y=Ks),lt)switch(k){case En:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFunc(i.ONE,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:wt("WebGLState: Invalid blending: ",k);break}else switch(k){case En:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qc:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xc:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",k);break}b=null,g=null,M=null,m=null,w.set(0,0,0),C=0,p=k,T=lt}return}ze=ze||pe,xe=xe||Te,ct=ct||ke,(pe!==_||ze!==y)&&(i.blendEquationSeparate(Ee[pe],Ee[ze]),_=pe,y=ze),(Te!==b||ke!==g||xe!==M||ct!==m)&&(i.blendFuncSeparate(j[Te],j[ke],j[xe],j[ct]),b=Te,g=ke,M=xe,m=ct),(De.equals(w)===!1||bt!==C)&&(i.blendColor(De.r,De.g,De.b,bt),w.copy(De),C=bt),p=k,T=!1}function _e(k,pe){k.side===Gt?O(i.CULL_FACE):R(i.CULL_FACE);let Te=k.side===Dn;pe&&(Te=!Te),Ae(Te),k.blending===En&&k.transparent===!1?me($s):me(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let ke=k.stencilWrite;l.setTest(ke),ke&&(l.setMask(k.stencilWriteMask),l.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),l.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),et(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?R(i.SAMPLE_ALPHA_TO_COVERAGE):O(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(k){U!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),U=k)}function Fe(k){k!==Rh?(R(i.CULL_FACE),k!==D&&(k===Gc?i.cullFace(i.BACK):k===Ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):O(i.CULL_FACE),D=k}function Be(k){k!==F&&(N&&i.lineWidth(k),F=k)}function et(k,pe,Te){k?(R(i.POLYGON_OFFSET_FILL),(H!==pe||q!==Te)&&(H=pe,q=Te,a.getReversed()&&(pe=-pe,Te=-Te),i.polygonOffset(pe,Te))):O(i.POLYGON_OFFSET_FILL)}function st(k){k?R(i.SCISSOR_TEST):O(i.SCISSOR_TEST)}function qe(k){k===void 0&&(k=i.TEXTURE0+oe-1),Y!==k&&(i.activeTexture(k),Y=k)}function J(k,pe,Te){Te===void 0&&(Y===null?Te=i.TEXTURE0+oe-1:Te=Y);let ke=ce[Te];ke===void 0&&(ke={type:void 0,texture:void 0},ce[Te]=ke),(ke.type!==k||ke.texture!==pe)&&(Y!==Te&&(i.activeTexture(Te),Y=Te),i.bindTexture(k,pe||I[k]),ke.type=k,ke.texture=pe)}function Nt(){let k=ce[Y];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(k){wt("WebGLState:",k)}}function Rt(){try{i.compressedTexImage3D(...arguments)}catch(k){wt("WebGLState:",k)}}function We(){try{i.texSubImage2D(...arguments)}catch(k){wt("WebGLState:",k)}}function on(){try{i.texSubImage3D(...arguments)}catch(k){wt("WebGLState:",k)}}function rt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){wt("WebGLState:",k)}}function ft(){try{i.compressedTexSubImage3D(...arguments)}catch(k){wt("WebGLState:",k)}}function z(){try{i.texStorage2D(...arguments)}catch(k){wt("WebGLState:",k)}}function P(){try{i.texStorage3D(...arguments)}catch(k){wt("WebGLState:",k)}}function se(){try{i.texImage2D(...arguments)}catch(k){wt("WebGLState:",k)}}function ie(){try{i.texImage3D(...arguments)}catch(k){wt("WebGLState:",k)}}function ye(k){return c[k]!==void 0?c[k]:i.getParameter(k)}function Ue(k,pe){c[k]!==pe&&(i.pixelStorei(k,pe),c[k]=pe)}function Ie(k){ue.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),ue.copy(k))}function le(k){A.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),A.copy(k))}function Me(k,pe){let Te=u.get(pe);Te===void 0&&(Te=new WeakMap,u.set(pe,Te));let ke=Te.get(k);ke===void 0&&(ke=i.getUniformBlockIndex(pe,k.name),i.uniformBlockBinding(pe,ke,ke),Te.set(k,ke))}function Ce(k,pe,Te){let ze=u.get(pe).get(k);h[ze]!==Te&&(i.bindBufferBase(i.UNIFORM_BUFFER,ze,Te),h[ze]=Te)}function Ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},c={},Y=null,ce={},o={},h={},x=new WeakMap,d=[],S=null,v=!1,p=null,_=null,b=null,g=null,y=null,M=null,m=null,w=new Bt(0,0,0),C=0,T=!1,U=null,D=null,F=null,H=null,q=null,ue.set(0,0,i.canvas.width,i.canvas.height),A.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:R,disable:O,bindFramebuffer:X,getBoundFramebuffer:G,drawBuffers:W,useProgram:ae,setBlending:me,setMaterial:_e,setFlipSided:Ae,setCullFace:Fe,setLineWidth:Be,setPolygonOffset:et,setScissorTest:st,activeTexture:qe,bindTexture:J,unbindTexture:Nt,compressedTexImage2D:Tt,compressedTexImage3D:Rt,texImage2D:se,texImage3D:ie,pixelStorei:Ue,getParameter:ye,updateUBOMapping:Me,uniformBlockBinding:Ce,texStorage2D:z,texStorage3D:P,texSubImage2D:We,texSubImage3D:on,compressedTexSubImage2D:rt,compressedTexSubImage3D:ft,scissor:Ie,viewport:le,reset:Ye}}function nv(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ot,f=new WeakMap,c=new Set,o,x=new WeakMap,d=new Set,S=new FinalizationRegistry(z=>d.delete(z)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(z,P){return v?new OffscreenCanvas(z,P):ha("canvas")}function _(z,P,se){let ie=1,ye=ft(z);if((ye.width>se||ye.height>se)&&(ie=se/Math.max(ye.width,ye.height)),ie<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Ue=Math.floor(ie*ye.width),Ie=Math.floor(ie*ye.height);o===void 0&&(o=p(Ue,Ie));let le=P?p(Ue,Ie):o;return le.width=Ue,le.height=Ie,le.getContext("2d").drawImage(z,0,0,Ue,Ie),Pt("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+Ue+"x"+Ie+")."),le}else return"data"in z&&Pt("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),z;return z}function b(z){return z.type===vi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function g(z){i.generateMipmap(z)}function y(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(z,P,se,ie,ye,Ue=!1){if(z!==null){if(i[z]!==void 0)return i[z];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let Ie;ie&&(Ie=e.get("EXT_texture_norm16"),Ie||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=P;if(P===i.RED&&(se===i.FLOAT&&(le=i.R32F),se===i.HALF_FLOAT&&(le=i.R16F),se===i.UNSIGNED_BYTE&&(le=i.R8),se===i.UNSIGNED_SHORT&&Ie&&(le=Ie.R16_EXT),se===i.SHORT&&Ie&&(le=Ie.R16_SNORM_EXT)),P===i.RED_INTEGER&&(se===i.UNSIGNED_BYTE&&(le=i.R8UI),se===i.UNSIGNED_SHORT&&(le=i.R16UI),se===i.UNSIGNED_INT&&(le=i.R32UI),se===i.BYTE&&(le=i.R8I),se===i.SHORT&&(le=i.R16I),se===i.INT&&(le=i.R32I)),P===i.RG&&(se===i.FLOAT&&(le=i.RG32F),se===i.HALF_FLOAT&&(le=i.RG16F),se===i.UNSIGNED_BYTE&&(le=i.RG8),se===i.UNSIGNED_SHORT&&Ie&&(le=Ie.RG16_EXT),se===i.SHORT&&Ie&&(le=Ie.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(se===i.UNSIGNED_BYTE&&(le=i.RG8UI),se===i.UNSIGNED_SHORT&&(le=i.RG16UI),se===i.UNSIGNED_INT&&(le=i.RG32UI),se===i.BYTE&&(le=i.RG8I),se===i.SHORT&&(le=i.RG16I),se===i.INT&&(le=i.RG32I)),P===i.RGB_INTEGER&&(se===i.UNSIGNED_BYTE&&(le=i.RGB8UI),se===i.UNSIGNED_SHORT&&(le=i.RGB16UI),se===i.UNSIGNED_INT&&(le=i.RGB32UI),se===i.BYTE&&(le=i.RGB8I),se===i.SHORT&&(le=i.RGB16I),se===i.INT&&(le=i.RGB32I)),P===i.RGBA_INTEGER&&(se===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),se===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),se===i.UNSIGNED_INT&&(le=i.RGBA32UI),se===i.BYTE&&(le=i.RGBA8I),se===i.SHORT&&(le=i.RGBA16I),se===i.INT&&(le=i.RGBA32I)),P===i.RGB&&(se===i.UNSIGNED_SHORT&&Ie&&(le=Ie.RGB16_EXT),se===i.SHORT&&Ie&&(le=Ie.RGB16_SNORM_EXT),se===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),se===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),P===i.RGBA){let Me=Ue?ca:Zt.getTransfer(ye);se===i.FLOAT&&(le=i.RGBA32F),se===i.HALF_FLOAT&&(le=i.RGBA16F),se===i.UNSIGNED_BYTE&&(le=Me===rn?i.SRGB8_ALPHA8:i.RGBA8),se===i.UNSIGNED_SHORT&&Ie&&(le=Ie.RGBA16_EXT),se===i.SHORT&&Ie&&(le=Ie.RGBA16_SNORM_EXT),se===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),se===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function m(z,P){let se;return z?P===null||P===ii||P===Qs?se=i.DEPTH24_STENCIL8:P===vi?se=i.DEPTH32F_STENCIL8:P===Or&&(se=i.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ii||P===Qs?se=i.DEPTH_COMPONENT24:P===vi?se=i.DEPTH_COMPONENT32F:P===Or&&(se=i.DEPTH_COMPONENT16),se}function w(z,P){return b(z)===!0||z.isFramebufferTexture&&z.minFilter!==yn&&z.minFilter!==An?Math.log2(Math.max(P.width,P.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?P.mipmaps.length:1}function C(z){let P=new WeakRef(z);n.get(z).__ref=P,d.add(P),S.register(z,P,P)}function T(z){let P=n.get(z).__ref;P!==void 0&&(d.delete(P),S.unregister(P))}function U(z){F(z.target)}function D(z){H(z.target)}function F(z){z.removeEventListener("dispose",U),T(z),oe(z),z.isVideoTexture&&f.delete(z),z.isHTMLTexture&&c.delete(z)}function H(z){z.removeEventListener("dispose",D),T(z),$(z)}function q(){for(let z of d){let P=z.deref();P!==void 0&&(P.isRenderTarget===!0?H(P):F(P))}d.clear(),c.clear()}function oe(z){let P=n.get(z);if(P.__webglInit===void 0)return;let se=z.source,ie=x.get(se);if(ie){let ye=ie[P.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&N(z),Object.keys(ie).length===0&&x.delete(se)}n.remove(z)}function N(z){let P=n.get(z);i.deleteTexture(P.__webglTexture);let se=z.source,ie=x.get(se);delete ie[P.__cacheKey],a.memory.textures--}function $(z){let P=n.get(z);P.__depthDisposeCallback&&P.__depthDisposeCallback();let se=z.depthTexture;if(se&&se.renderTarget===z&&F(se),z.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(P.__webglFramebuffer[ye]))for(let Ue=0;Ue<P.__webglFramebuffer[ye].length;Ue++)i.deleteFramebuffer(P.__webglFramebuffer[ye][Ue]);else i.deleteFramebuffer(P.__webglFramebuffer[ye]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[ye])}else{if(Array.isArray(P.__webglFramebuffer))for(let ye=0;ye<P.__webglFramebuffer.length;ye++)i.deleteFramebuffer(P.__webglFramebuffer[ye]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ye=0;ye<P.__webglColorRenderbuffer.length;ye++)P.__webglColorRenderbuffer[ye]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[ye]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let ie=z.textures;for(let ye=0,Ue=ie.length;ye<Ue;ye++){let Ie=n.get(ie[ye]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),a.memory.textures--),n.remove(ie[ye])}n.remove(z)}let K=0;function Y(){K=0}function ce(){return K}function Pe(z){K=z}function Qe(){let z=K;return z>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,z}function ue(z){let P=[];return P.push(z.wrapS),P.push(z.wrapT),P.push(z.wrapR||0),P.push(z.magFilter),P.push(z.minFilter),P.push(z.anisotropy),P.push(z.internalFormat),P.push(z.format),P.push(z.type),P.push(z.generateMipmaps),P.push(z.mipmapsAutoUpdate),P.push(z.premultiplyAlpha),P.push(z.flipY),P.push(z.unpackAlignment),P.push(z.colorSpace),P.join()}function A(z,P){let se=n.get(z);if(z.isVideoTexture&&on(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&se.__version!==z.version){let ie=z.image;if(ie===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{me(se,z,P);return}}else z.isExternalTexture&&(se.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,se.__webglTexture,i.TEXTURE0+P)}function B(z,P){let se=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&se.__version!==z.version){me(se,z,P);return}else z.isExternalTexture&&(se.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,se.__webglTexture,i.TEXTURE0+P)}function I(z,P){let se=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&se.__version!==z.version){me(se,z,P);return}t.bindTexture(i.TEXTURE_3D,se.__webglTexture,i.TEXTURE0+P)}function R(z,P){let se=n.get(z);if(z.version>0&&se.__version!==z.version){_e(se,z,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture,i.TEXTURE0+P)}let O={[Cr]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Io]:i.MIRRORED_REPEAT},X={[yn]:i.NEAREST,[jo]:i.NEAREST_MIPMAP_NEAREST,[iu]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[$h]:i.LINEAR_MIPMAP_NEAREST,[Js]:i.LINEAR_MIPMAP_LINEAR},G={[jh]:i.NEVER,[du]:i.ALWAYS,[ed]:i.LESS,[ka]:i.LEQUAL,[td]:i.EQUAL,[hu]:i.GEQUAL,[nd]:i.GREATER,[id]:i.NOTEQUAL};function W(z,P){let se=P.magFilter,ie=P.minFilter;if(P.type===vi&&P.format!==Wi&&P.format!==$i&&e.has("OES_texture_float_linear")===!1&&((se!==yn||ie!==yn&&ie!==jo)&&Gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),se=yn,ie=ie!==yn&&ie!==An&&P.mipmaps.length>0?jo:yn),i.texParameteri(z,i.TEXTURE_WRAP_S,O[P.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,O[P.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,O[P.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,X[se]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,X[ie]),P.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,G[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===yn||P.minFilter!==iu&&P.minFilter!==Js||P.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let ye=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function ae(z,P){let se=!1;z.__webglInit===void 0&&(z.__webglInit=!0,P.addEventListener("dispose",U),C(P));let ie=P.source,ye=x.get(ie);ye===void 0&&(ye={},x.set(ie,ye));let Ue=ue(P);if(Ue!==z.__cacheKey){ye[Ue]===void 0&&(ye[Ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,se=!0),ye[Ue].usedTimes++;let Ie=ye[z.__cacheKey];Ie!==void 0&&(ye[z.__cacheKey].usedTimes--,Ie.usedTimes===0&&N(P)),z.__cacheKey=Ue,z.__webglTexture=ye[Ue].texture}return se}function Ee(z,P,se){return Math.floor(Math.floor(z/se)/P)}function j(z,P,se,ie){let Ue=z.updateRanges;if(Ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,se,ie,P.data);else{Ue.sort((Ye,k)=>Ye.start-k.start);let Ie=0;for(let Ye=1;Ye<Ue.length;Ye++){let k=Ue[Ie],pe=Ue[Ye],Te=k.start+k.count,ke=Ee(pe.start,P.width,4),ze=Ee(k.start,P.width,4);pe.start<=Te+1&&ke===ze&&Ee(pe.start+pe.count-1,P.width,4)===ke?k.count=Math.max(k.count,pe.start+pe.count-k.start):(++Ie,Ue[Ie]=pe)}Ue.length=Ie+1;let le=t.getParameter(i.UNPACK_ROW_LENGTH),Me=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let Ye=0,k=Ue.length;Ye<k;Ye++){let pe=Ue[Ye],Te=Math.floor(pe.start/4),ke=Math.ceil(pe.count/4),ze=Te%P.width,xe=Math.floor(Te/P.width),ct=ke,De=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(i.TEXTURE_2D,0,ze,xe,ct,De,se,ie,P.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,le),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function me(z,P,se){let ie=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ie=i.TEXTURE_3D);let ye=ae(z,P),Ue=P.source;t.bindTexture(ie,z.__webglTexture,i.TEXTURE0+se);let Ie=n.get(Ue);if(Ue.version!==Ie.__version||ye===!0){if(t.activeTexture(i.TEXTURE0+se),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let De=Zt.getPrimaries(Zt.workingColorSpace),bt=P.colorSpace===fs?null:Zt.getPrimaries(P.colorSpace),lt=P.colorSpace===fs||De===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let Me=_(P.image,!1,s.maxTextureSize);Me=rt(P,Me);let Ce=r.convert(P.format,P.colorSpace),Ye=r.convert(P.type),k=M(P.internalFormat,Ce,Ye,P.normalized,P.colorSpace,P.isVideoTexture);W(ie,P);let pe,Te=P.mipmaps,ke=P.isVideoTexture!==!0,ze=Ie.__version===void 0||ye===!0,xe=Ue.dataReady,ct=w(P,Me);if(P.isDepthTexture)k=m(P.format===$i,P.type),ze&&(ke?t.texStorage2D(i.TEXTURE_2D,1,k,Me.width,Me.height):t.texImage2D(i.TEXTURE_2D,0,k,Me.width,Me.height,0,Ce,Ye,null));else if(P.isDataTexture)if(Te.length>0){ke&&ze&&t.texStorage2D(i.TEXTURE_2D,ct,k,Te[0].width,Te[0].height);for(let De=0,bt=Te.length;De<bt;De++)pe=Te[De],ke?xe&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,pe.width,pe.height,Ce,Ye,pe.data):t.texImage2D(i.TEXTURE_2D,De,k,pe.width,pe.height,0,Ce,Ye,pe.data);P.generateMipmaps=!1}else ke?(ze&&t.texStorage2D(i.TEXTURE_2D,ct,k,Me.width,Me.height),xe&&j(P,Me,Ce,Ye)):t.texImage2D(i.TEXTURE_2D,0,k,Me.width,Me.height,0,Ce,Ye,Me.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ke&&ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,k,Te[0].width,Te[0].height,Me.depth);for(let De=0,bt=Te.length;De<bt;De++)if(pe=Te[De],P.format!==Ri)if(Ce!==null)if(ke){if(xe)if(P.layerUpdates.size>0){let lt=yu(pe.width,pe.height,P.format,P.type);for(let $e of P.layerUpdates){let At=pe.data.subarray($e*lt/pe.data.BYTES_PER_ELEMENT,($e+1)*lt/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,$e,pe.width,pe.height,1,Ce,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,pe.width,pe.height,Me.depth,Ce,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,De,k,pe.width,pe.height,Me.depth,0,pe.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,pe.width,pe.height,Me.depth,Ce,Ye,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,De,k,pe.width,pe.height,Me.depth,0,Ce,Ye,pe.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{ke&&ze&&t.texStorage2D(i.TEXTURE_2D,ct,k,Te[0].width,Te[0].height);for(let De=0,bt=Te.length;De<bt;De++)pe=Te[De],P.format!==Ri?Ce!==null?ke?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,De,0,0,pe.width,pe.height,Ce,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,De,k,pe.width,pe.height,0,pe.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?xe&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,pe.width,pe.height,Ce,Ye,pe.data):t.texImage2D(i.TEXTURE_2D,De,k,pe.width,pe.height,0,Ce,Ye,pe.data)}else if(P.isDataArrayTexture)if(ke){if(ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,k,Me.width,Me.height,Me.depth),xe)if(P.layerUpdates.size>0){let De=yu(Me.width,Me.height,P.format,P.type);for(let bt of P.layerUpdates){let lt=Me.data.subarray(bt*De/Me.data.BYTES_PER_ELEMENT,(bt+1)*De/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,bt,Me.width,Me.height,1,Ce,Ye,lt)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Ce,Ye,Me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,Me.width,Me.height,Me.depth,0,Ce,Ye,Me.data);else if(P.isData3DTexture)ke?(ze&&t.texStorage3D(i.TEXTURE_3D,ct,k,Me.width,Me.height,Me.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Ce,Ye,Me.data)):t.texImage3D(i.TEXTURE_3D,0,k,Me.width,Me.height,Me.depth,0,Ce,Ye,Me.data);else if(P.isFramebufferTexture){if(ze)if(ke)t.texStorage2D(i.TEXTURE_2D,ct,k,Me.width,Me.height);else{let De=Me.width,bt=Me.height;for(let lt=0;lt<ct;lt++)t.texImage2D(i.TEXTURE_2D,lt,k,De,bt,0,Ce,Ye,null),De>>=1,bt>>=1}}else if(P.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let De=i.canvas;if(De.getAttribute("content")!=="drawable"&&De.setAttribute("content","drawable"),Me.hasAttribute("drawable")||Me.setAttribute("drawable",""),Me.parentNode!==De){De.appendChild(Me),c.add(P),De.onpaint=At=>{let an=At.changedElements;for(let Tn of c)an.includes(Tn.image)&&(Tn.needsUpdate=!0)},De.requestPaint();return}let bt;try{bt=De.getElementImageDefaultSize(Me)}catch(At){if(At.name!=="InvalidStateError")throw At;De.requestPaint();return}let lt=Math.ceil(bt.width),$e=Math.ceil(bt.height);if(lt===0||$e===0)return;(ze||z.__width!==lt||z.__height!==$e)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,lt,$e,0,i.RGBA,i.UNSIGNED_BYTE,null),z.__width=lt,z.__height=$e),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Me,{width:lt,height:$e}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Te.length>0){if(ke&&ze){let De=ft(Te[0]);t.texStorage2D(i.TEXTURE_2D,ct,k,De.width,De.height)}for(let De=0,bt=Te.length;De<bt;De++)pe=Te[De],ke?xe&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,Ce,Ye,pe):t.texImage2D(i.TEXTURE_2D,De,k,Ce,Ye,pe);P.generateMipmaps=!1}else if(ke){if(ze){let De=ft(Me);t.texStorage2D(i.TEXTURE_2D,ct,k,De.width,De.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Ye,Me)}else t.texImage2D(i.TEXTURE_2D,0,k,Ce,Ye,Me);b(P)&&P.mipmapsAutoUpdate===!0&&g(ie),Ie.__version=Ue.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function _e(z,P,se){if(P.image.length!==6)return;let ie=ae(z,P),ye=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+se);let Ue=n.get(ye);if(ye.version!==Ue.__version||ie===!0){t.activeTexture(i.TEXTURE0+se);let Ie=Zt.getPrimaries(Zt.workingColorSpace),le=P.colorSpace===fs?null:Zt.getPrimaries(P.colorSpace),Me=P.colorSpace===fs||Ie===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Ce=P.isCompressedTexture||P.image[0].isCompressedTexture,Ye=P.image[0]&&P.image[0].isDataTexture,k=[];for(let $e=0;$e<6;$e++)!Ce&&!Ye?k[$e]=_(P.image[$e],!0,s.maxCubemapSize):k[$e]=Ye?P.image[$e].image:P.image[$e],k[$e]=rt(P,k[$e]);let pe=k[0],Te=r.convert(P.format,P.colorSpace),ke=r.convert(P.type),ze=M(P.internalFormat,Te,ke,P.normalized,P.colorSpace),xe=P.isVideoTexture!==!0,ct=Ue.__version===void 0||ie===!0,De=ye.dataReady,bt=w(P,pe);W(i.TEXTURE_CUBE_MAP,P);let lt;if(P.isDepthTexture){if(ze=m(P.format===$i,P.type),ct)if(xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ze,pe.width,pe.height);else for(let $e=0;$e<6;$e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,ze,pe.width,pe.height,0,Te,ke,null)}else if(Ce){xe&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,bt,ze,pe.width,pe.height);for(let $e=0;$e<6;$e++){lt=k[$e].mipmaps;for(let At=0;At<lt.length;At++){let an=lt[At];P.format!==Ri?Te!==null?xe?De&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,At,0,0,an.width,an.height,Te,an.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,At,ze,an.width,an.height,0,an.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,At,0,0,an.width,an.height,Te,ke,an.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,At,ze,an.width,an.height,0,Te,ke,an.data)}}}else{if(lt=P.mipmaps,xe&&ct){lt.length>0&&bt++;let $e=ft(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,bt,ze,$e.width,$e.height)}for(let $e=0;$e<6;$e++)if(Ye){xe?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,0,0,k[$e].width,k[$e].height,Te,ke,k[$e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,ze,k[$e].width,k[$e].height,0,Te,ke,k[$e].data);for(let At=0;At<lt.length;At++){let Tn=lt[At].image[$e].image;xe?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,At+1,0,0,Tn.width,Tn.height,Te,ke,Tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,At+1,ze,Tn.width,Tn.height,0,Te,ke,Tn.data)}}else{xe?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,0,0,Te,ke,k[$e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,ze,Te,ke,k[$e]);for(let At=0;At<lt.length;At++){let an=lt[At];xe?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,At+1,0,0,Te,ke,an.image[$e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$e,At+1,ze,Te,ke,an.image[$e])}}}b(P)&&P.mipmapsAutoUpdate===!0&&g(i.TEXTURE_CUBE_MAP),Ue.__version=ye.version,P.onUpdate&&P.onUpdate(P)}z.__version=P.version}function Ae(z,P,se,ie,ye,Ue){let Ie=r.convert(se.format,se.colorSpace),le=r.convert(se.type),Me=M(se.internalFormat,Ie,le,se.normalized,se.colorSpace),Ce=n.get(P),Ye=n.get(se);if(Ye.__renderTarget=P,!Ce.__hasExternalTextures){let k=Math.max(1,P.width>>Ue),pe=Math.max(1,P.height>>Ue);ye===i.TEXTURE_3D||ye===i.TEXTURE_2D_ARRAY?t.texImage3D(ye,Ue,Me,k,pe,P.depth,0,Ie,le,null):t.texImage2D(ye,Ue,Me,k,pe,0,Ie,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),We(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ye,Ye.__webglTexture,0,Rt(P)):(ye===i.TEXTURE_2D||ye>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ye,Ye.__webglTexture,Ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(z,P,se){if(i.bindRenderbuffer(i.RENDERBUFFER,z),P.depthBuffer){let ie=P.depthTexture,ye=ie&&ie.isDepthTexture?ie.type:null,Ue=m(P.stencilBuffer,ye),Ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;We(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(P),Ue,P.width,P.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(P),Ue,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Ue,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,z)}else{let ie=P.textures;for(let ye=0;ye<ie.length;ye++){let Ue=ie[ye],Ie=r.convert(Ue.format,Ue.colorSpace),le=r.convert(Ue.type),Me=M(Ue.internalFormat,Ie,le,Ue.normalized,Ue.colorSpace);We(P)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(P),Me,P.width,P.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(P),Me,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Me,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(z,P,se){let ie=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ye=n.get(P.depthTexture);ye.__renderTarget=P;let Ue=ie?P.depthTexture.image[0]:P.depthTexture.image;(!ye.__webglTexture||Ue.width!==P.width||Ue.height!==P.height)&&(Ue.width=P.width,Ue.height=P.height,P.depthTexture.needsUpdate=!0),ie?R(P.depthTexture,0):A(P.depthTexture,0);let Ie=ye.__webglTexture,le=Rt(P),Me=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+se:i.TEXTURE_2D,Ce=P.depthTexture.format===$i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===Wi)We(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,Me,Ie,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,Me,Ie,0);else if(P.depthTexture.format===$i)We(P)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,Me,Ie,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,Me,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(z){let P=n.get(z),se=z.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==z.depthTexture){let ie=z.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ie){let ye=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ie.removeEventListener("dispose",ye)};ie.addEventListener("dispose",ye),P.__depthDisposeCallback=ye}P.__boundDepthTexture=ie}if(z.depthTexture&&!P.__autoAllocateDepthBuffer)if(se)for(let ie=0;ie<6;ie++)Be(P.__webglFramebuffer[ie],z,ie);else z.texture.mipmaps.length>0?Be(P.__webglFramebuffer[0],z,0):Be(P.__webglFramebuffer,z,0);else if(se){P.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[ie]),P.__webglDepthbuffer[ie]===void 0)P.__webglDepthbuffer[ie]=i.createRenderbuffer(),Fe(P.__webglDepthbuffer[ie],z,!1);else{let ye=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=P.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,Ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,Ue)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),Fe(P.__webglDepthbuffer,z,!1);else{let ye=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,Ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(z,P,se){let ie=n.get(z);P!==void 0&&Ae(ie.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),se!==void 0&&et(z)}function qe(z){let P=z.texture,se=n.get(z),ie=n.get(P);z.addEventListener("dispose",D),C(z);let ye=z.textures,Ue=z.isWebGLCubeRenderTarget===!0,Ie=ye.length>1;if(Ie||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=P.version,a.memory.textures++),Ue){se.__webglFramebuffer=[];for(let le=0;le<6;le++)if(P.mipmaps.length>0){se.__webglFramebuffer[le]=[];for(let Me=0;Me<P.mipmaps.length;Me++)se.__webglFramebuffer[le][Me]=i.createFramebuffer()}else se.__webglFramebuffer[le]=i.createFramebuffer()}else{if(P.mipmaps.length>0){se.__webglFramebuffer=[];for(let le=0;le<P.mipmaps.length;le++)se.__webglFramebuffer[le]=i.createFramebuffer()}else se.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let le=0,Me=ye.length;le<Me;le++){let Ce=n.get(ye[le]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&We(z)===!1){se.__webglMultisampledFramebuffer=i.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let le=0;le<ye.length;le++){let Me=ye[le];se.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,se.__webglColorRenderbuffer[le]);let Ce=r.convert(Me.format,Me.colorSpace),Ye=r.convert(Me.type),k=M(Me.internalFormat,Ce,Ye,Me.normalized,Me.colorSpace,z.isXRRenderTarget===!0),pe=Rt(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,k,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,se.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(se.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(se.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),W(i.TEXTURE_CUBE_MAP,P);for(let le=0;le<6;le++)if(P.mipmaps.length>0)for(let Me=0;Me<P.mipmaps.length;Me++)Ae(se.__webglFramebuffer[le][Me],z,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me);else Ae(se.__webglFramebuffer[le],z,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);b(P)?g(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let le=0,Me=ye.length;le<Me;le++){let Ce=ye[le],Ye=n.get(Ce),k=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(k=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,Ye.__webglTexture),W(k,Ce),Ae(se.__webglFramebuffer,z,Ce,i.COLOR_ATTACHMENT0+le,k,0),b(Ce)&&g(k)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(le=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,ie.__webglTexture),W(le,P),P.mipmaps.length>0)for(let Me=0;Me<P.mipmaps.length;Me++)Ae(se.__webglFramebuffer[Me],z,P,i.COLOR_ATTACHMENT0,le,Me);else Ae(se.__webglFramebuffer,z,P,i.COLOR_ATTACHMENT0,le,0);b(P)?g(le):P.mipmaps.length>0&&i.texParameteri(le,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&et(z)}function J(z){let P=z.textures;for(let se=0,ie=P.length;se<ie;se++){let ye=P[se];if(b(ye)&&ye.mipmapsAutoUpdate===!0){let Ue=y(z),Ie=n.get(ye).__webglTexture;t.bindTexture(Ue,Ie),g(Ue),t.unbindTexture()}}}let Nt=[];function Tt(z){if(z.samples>0){if(We(z)===!1){let P=z.textures,se=z.width,ie=z.height,ye=i.COLOR_BUFFER_BIT,Ue=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(z),le=P.length>1;if(le)for(let Ce=0;Ce<P.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ce=0;Ce<P.length;Ce++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ye|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ye|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);let Ye=n.get(P[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ye,0)}i.blitFramebuffer(0,0,se,ie,0,0,se,ie,ye,i.NEAREST),h===!0&&(Nt.length=0,Nt.push(i.COLOR_ATTACHMENT0+Ce),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&Nt.push(Ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Ce=0;Ce<P.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);let Ye=n.get(P[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&h){let P=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Rt(z){return Math.min(s.maxSamples,z.samples)}function We(z){let P=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function on(z){let P=a.render.frame;f.get(z)!==P&&(f.set(z,P),z.update())}function rt(z,P){let se=z.colorSpace,ie=z.format,ye=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||se!==la&&se!==fs&&(Zt.getTransfer(se)===rn?(ie!==Ri||ye!==Yn)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",se)),P}function ft(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(u.width=z.naturalWidth||z.width,u.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(u.width=z.displayWidth,u.height=z.displayHeight):(u.width=z.width,u.height=z.height),u}this.allocateTextureUnit=Qe,this.resetTextureUnits=Y,this.getTextureUnits=ce,this.setTextureUnits=Pe,this.setTexture2D=A,this.setTexture2DArray=B,this.setTexture3D=I,this.setTextureCube=R,this.rebindTextures=st,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=We,this.dispose=q}function iv(i,e){function t(n,s=fs){let r,a=Zt.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return i.BYTE;if(n===ru)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===lu)return i.ALPHA;if(n===cu)return i.RGB;if(n===Ri)return i.RGBA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===Pa)return i.RED;if(n===il)return i.RED_INTEGER;if(n===Ls)return i.RG;if(n===sl)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===Ia||n===La||n===Na||n===Da)if(a===rn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ol||n===ll||n===cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===hl||n===dl||n===fl||n===pl||n===Ua||n===ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===hl)return a===rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fl)return r.COMPRESSED_R11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ua)return r.COMPRESSED_RG11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gl||n===vl||n===xl||n===yl||n===_l||n===bl||n===Ml||n===Sl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Il||n===Ll)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Pl)return a===rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Dl||n===Fa||n===Ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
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

}`,Cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:sv,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pu=class extends qi{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",h=1,u=null,f=null,c=null,o=null,x=null,d=null,S=typeof XRWebGLBinding<"u",v=new Cu,p={},_=t.getContextAttributes(),b=null,g=null,y=[],M=[],m=new Ot,w=null,C=null,T=new Fn;T.viewport=new dn;let U=new Fn;U.viewport=new dn;let D=[T,U],F=new Qo,H=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let A=y[ue];return A===void 0&&(A=new Nr,y[ue]=A),A.getTargetRaySpace()},this.getControllerGrip=function(ue){let A=y[ue];return A===void 0&&(A=new Nr,y[ue]=A),A.getGripSpace()},this.getHand=function(ue){let A=y[ue];return A===void 0&&(A=new Nr,y[ue]=A),A.getHandSpace()};function oe(ue){let A=M.indexOf(ue.inputSource);if(A===-1)return;let B=y[A];B!==void 0&&(B.update(ue.inputSource,ue.frame,u||a),B.dispatchEvent({type:ue.type,data:ue.inputSource}))}function N(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",$);for(let ue=0;ue<y.length;ue++){let A=M[ue];A!==null&&(M[ue]=null,y[ue].disconnect(A))}H=null,q=null,v.reset();for(let ue in p)delete p[ue];if(e.setRenderTarget(b),x=null,o=null,c=null,s=null,g=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(m.width,m.height,!1),C!==null){let ue=C.camera;ue.fov=C.fov,ue.zoom=C.zoom,ue.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){r=ue,n.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){l=ue,n.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(ue){u=ue},this.getBaseLayer=function(){return o!==null?o:x},this.getBinding=function(){return c===null&&S&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(ue){if(s=ue,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",N),s.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(m),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,I=null,R=null;_.depth&&(R=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=_.stencil?$i:Wi,I=_.stencil?Qs:ii);let O={colorFormat:t.RGBA8,depthFormat:R,scaleFactor:r};c=this.getBinding(),o=c.createProjectionLayer(O),s.updateRenderState({layers:[o]}),e.setPixelRatio(1),e.setSize(o.textureWidth,o.textureHeight,!1),g=new On(o.textureWidth,o.textureHeight,{format:Ri,type:Yn,depthTexture:new Ai(o.textureWidth,o.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:o.ignoreDepthValues===!1,resolveStencilBuffer:o.ignoreDepthValues===!1,storeMultisampledDepthBuffer:o.ignoreDepthValues===!1,storeMultisampledStencilBuffer:o.ignoreDepthValues===!1})}else{let B={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,B),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),g=new On(x.framebufferWidth,x.framebufferHeight,{format:Ri,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(l),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(ue){for(let A=0;A<ue.removed.length;A++){let B=ue.removed[A],I=M.indexOf(B);I>=0&&(M[I]=null,y[I].disconnect(B))}for(let A=0;A<ue.added.length;A++){let B=ue.added[A],I=M.indexOf(B);if(I===-1){for(let O=0;O<y.length;O++)if(O>=M.length){M.push(B),I=O;break}else if(M[O]===null){M[O]=B,I=O;break}if(I===-1)break}let R=y[I];R&&R.connect(B)}}function K(ue,A){A===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(A.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(s===null)return;let A=ue.near,B=ue.far;v.texture!==null&&(v.depthNear>0&&(A=v.depthNear),v.depthFar>0&&(B=v.depthFar)),F.near=U.near=T.near=A,F.far=U.far=T.far=B,(H!==F.near||q!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,q=F.far),F.layers.mask=ue.layers.mask|6,T.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;let I=ue.parent,R=F.cameras;K(F,I);for(let O=0;O<R.length;O++)K(R[O],I);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&ue.isPerspectiveCamera&&(C={camera:ue,fov:ue.fov,zoom:ue.zoom}),Y(ue,F,I)};function Y(ue,A,B){B===null?ue.matrix.copy(A.matrixWorld):(ue.matrix.copy(B.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(A.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(A.projectionMatrix),ue.projectionMatrixInverse.copy(A.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=No*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(o===null&&x===null))return h},this.setFoveation=function(ue){h=ue,o!==null&&(o.fixedFoveation=ue),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ue)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(F)},this.getCameraTexture=function(ue){return p[ue]};let ce=null;function Pe(ue,A){if(f=A.getViewerPose(u||a),d=A,f!==null){let B=f.views;x!==null&&(e.setRenderTargetFramebuffer(g,x.framebuffer),e.setRenderTarget(g));let I=!1;B.length!==F.cameras.length&&(F.cameras.length=0,I=!0);for(let G=0;G<B.length;G++){let W=B[G],ae=null;if(x!==null)ae=x.getViewport(W);else{let j=c.getViewSubImage(o,W);ae=j.viewport,G===0&&(e.setRenderTargetTextures(g,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(g))}let Ee=D[G];Ee===void 0&&(Ee=new Fn,Ee.layers.enable(G),Ee.viewport=new dn,D[G]=Ee),Ee.matrix.fromArray(W.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(W.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(ae.x,ae.y,ae.width,ae.height),G===0&&(F.matrix.copy(Ee.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),I===!0&&F.cameras.push(Ee)}let R=s.enabledFeatures;if(R&&R.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){c=n.getBinding();let G=c.getDepthInformation(B[0]);G&&G.isValid&&G.texture&&v.init(G,s.renderState)}if(R&&R.includes("camera-access")&&S){e.state.unbindTexture(),c=n.getBinding();for(let G=0;G<B.length;G++){let W=B[G].camera;if(W){let ae=p[W];ae||(ae=new ya,p[W]=ae);let Ee=c.getCameraImage(W);ae.sourceTexture=Ee}}}}for(let B=0;B<y.length;B++){let I=M[B],R=y[B];I!==null&&R!==void 0&&R.update(I,A,u||a)}ce&&ce(ue,A),A.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:A}),d=null}let Qe=new Dd;Qe.setAnimationLoop(Pe),this.setAnimationLoop=function(ue){ce=ue},this.dispose=function(){}}},av=new _t,Wd=new Ut;Wd.set(-1,0,0,0,1,0,0,0,1);function ov(i,e){function t(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,gu(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,_,b,g){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(v,p):p.isMeshLambertMaterial?(r(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(v,p),c(v,p)):p.isMeshPhongMaterial?(r(v,p),f(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(v,p),o(v,p),p.isMeshPhysicalMaterial&&x(v,p,g)):p.isMeshMatcapMaterial?(r(v,p),d(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),S(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(a(v,p),p.isLineDashedMaterial&&l(v,p)):p.isPointsMaterial?h(v,p,_,b):p.isSpriteMaterial?u(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,t(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===Dn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,t(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===Dn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,t(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,t(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let _=e.get(p),b=_.envMap,g=_.envMapRotation;b&&(v.envMap.value=b,v.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(g)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Wd),v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,v.aoMapTransform))}function a(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform))}function l(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function h(v,p,_,b){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*_,v.scale.value=b*.5,p.map&&(v.map.value=p.map,t(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function u(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,t(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,t(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function f(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function c(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function o(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function x(v,p,_){v.ior.value=p.ior,p.diffuseRoughness>0&&(v.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.retroreflectivity>0&&(v.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=_.texture,v.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,v.specularIntensityMapTransform))}function d(v,p){p.matcap&&(v.matcap.value=p.matcap)}function S(v,p){let _=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(_.matrixWorld),v.nearDistance.value=_.shadow.camera.near,v.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lv(i,e,t,n){let s={},r={};function a(_,b){let g=b.program;n.uniformBlockBinding(_,g,s[_.id])}function l(_,b){let g=s[_.id];g===void 0&&(d(_),g=h(_),s[_.id]=g,_.addEventListener("dispose",v));let y=b.program;n.updateUBOMapping(_,y);let M=e.render.frame;r[_.id]!==M&&(u(_),r[_.id]=M)}function h(_){let b=i.createBuffer(),g=_.__size,y=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,g,y),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function u(_){let b=s[_.id],g=_.uniforms,y=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,m=g.length;M<m;M++){let w=g[M];if(Array.isArray(w))for(let C=0,T=w.length;C<T;C++)f(w[C],M,C,y);else f(w,M,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,b,g,y){if(o(_,b,g,y)===!0){let M=_.__offset,m=_.value;if(Array.isArray(m)){let w=0;for(let C=0;C<m.length;C++){let T=m[C],U=S(T,!0);c(T,_.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else c(m,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,_.__data)}}function c(_,b,g){typeof _=="number"||typeof _=="boolean"?b[g]=_:_.isMatrix3?(b[g]=_.elements[0],b[g+1]=_.elements[1],b[g+2]=_.elements[2],b[g+3]=0,b[g+4]=_.elements[3],b[g+5]=_.elements[4],b[g+6]=_.elements[5],b[g+7]=0,b[g+8]=_.elements[6],b[g+9]=_.elements[7],b[g+10]=_.elements[8],b[g+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-g),g):_.toArray(b,g)}function o(_,b,g,y){let M=_.value,m=b+"_"+g;if(Array.isArray(M)){y[m]===void 0&&(y[m]=[]);let w=y[m],C=!1;for(let T=0;T<M.length;T++)x(M[T],w,T)===!0&&(C=!0);return C}return x(M,y,m)}function x(_,b,g){if(b[g]===void 0)return typeof _=="number"||typeof _=="boolean"?b[g]=_:ArrayBuffer.isView(_)?b[g]=_.slice():b[g]=_.clone(),!0;{let y=b[g];if(typeof _=="number"||typeof _=="boolean"){if(y!==_)return b[g]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(y.equals(_)===!1)return y.copy(_),!0}}return!1}function d(_){let b=_.uniforms,g=0,y=16;for(let m=0,w=b.length;m<w;m++){let C=Array.isArray(b[m])?b[m]:[b[m]];for(let T=0,U=C.length;T<U;T++){let D=C[T],F=Array.isArray(D.value)?D.value:[D.value],H=Array.isArray(b[m])||Array.isArray(D.value),q=g;for(let N=0,$=F.length;N<$;N++){let K=F[N],Y=S(K,H),ce=g%y,Pe=ce%Y.boundary,Qe=ce+Pe;g+=Pe,Qe!==0&&y-Qe<Y.storage&&(g+=y-Qe),N===0&&(q=g),g+=Y.storage}let oe=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new oe((g-q)/Float32Array.BYTES_PER_ELEMENT),D.__offset=q}}let M=g%y;return M>0&&(g+=y-M),_.__size=g,_.__cache={},this}function S(_,b){let g={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(g.boundary=4,g.storage=4):_.isVector2?(g.boundary=8,g.storage=8):_.isVector3||_.isColor?(g.boundary=16,g.storage=12):_.isVector4?(g.boundary=16,g.storage=16):_.isMatrix3?(g.boundary=16,g.storage=48):_.isMatrix4?(g.boundary=16,g.storage=64):_.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(g.boundary=16,g.storage=_.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function v(_){let b=_.target;b.removeEventListener("dispose",v),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:p}}var cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function uv(){return Ki===null&&(Ki=new Dr(cv,16,16,Ls,si),Ki.name="DFG_LUT",Ki.minFilter=An,Ki.magFilter=An,Ki.wrapS=Vi,Ki.wrapT=Vi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Vl=class{constructor(e={}){let{canvas:t=rd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:o=!1,outputBufferType:x=Yn}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let S=x,v=new Set([rl,sl,il]),p=new Set([Yn,ii,Or,Qs,tl,nl]),_=new Uint32Array(4),b=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,M=null,m=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,U=!1,D=null,F=null,H=null,q=null;this._outputColorSpace=wn;let oe=0,N=0,$=null,K=-1,Y=null,ce=new dn,Pe=new dn,Qe=null,ue=new Bt(0),A=0,B=t.width,I=t.height,R=1,O=null,X=null,G=new dn(0,0,B,I),W=new dn(0,0,B,I),ae=!1,Ee=new hs,j=new ko,me=!1,_e=!1,Ae=new _t,Fe=new fe,Be=new dn,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function qe(){return $===null?R:1}let J=n;function Nt(L,ee){return t.getContext(L,ee)}let Tt,Rt,We,on,rt,ft,z,P,se,ie,ye,Ue,Ie,le,Me,Ce,Ye,k,pe,Te,ke,ze,xe;try{let L={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",bt,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",$e,!1),J===null){let ee="webgl2";if(J=Nt(ee,L),J===null)throw Nt(ee)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(L){throw t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),wt("WebGLRenderer: "+L.message),L}function ct(){Tt=new bg(J),Tt.init(),ke=new iv(J,Tt),Rt=new ug(J,Tt,e,ke),We=new tv(J,Tt),Rt.reversedDepthBuffer&&o&&We.buffers.depth.setReversed(!0),F=J.createFramebuffer(),H=J.createFramebuffer(),q=J.createFramebuffer(),on=new wg(J),rt=new H1,ft=new nv(J,Tt,We,rt,Rt,ke,on),z=new _g(T),P=new Sp(J),ze=new lg(J,P),se=new Mg(J,P,on,ze),ie=new Tg(J,se,P,ze,on),k=new Eg(J,Rt,ft),Me=new hg(rt),ye=new z1(T,z,Tt,Rt,ze,Me),Ue=new ov(T,rt),Ie=new G1,le=new $1(Tt),Ye=new og(T,z,We,ie,d,h),Ce=new ev(T,ie,Rt),xe=new lv(J,on,Rt,We),pe=new cg(J,Tt,on),Te=new Sg(J,Tt,on),on.programs=ye.programs,T.capabilities=Rt,T.extensions=Tt,T.properties=rt,T.renderLists=Ie,T.shadowMap=Ce,T.state=We,T.info=on}S!==Yn&&(C=new Rg(S,t.width,t.height,l,s,r));let De=new Pu(T,J);this.xr=De,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let L=Tt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Tt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(L){L===void 0||L===R||(R=L,this.setSize(B,I,!1))},this.getSize=function(L){return L.set(B,I)},this.setSize=function(L,ee,ge=!0){if(De.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}B=L,I=ee,t.width=Math.floor(L*R),t.height=Math.floor(ee*R),ge===!0&&(t.style.width=L+"px",t.style.height=ee+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,L,ee)},this.getDrawingBufferSize=function(L){return L.set(B*R,I*R).floor()},this.setDrawingBufferSize=function(L,ee,ge){B=L,I=ee,R=ge,t.width=Math.floor(L*ge),t.height=Math.floor(ee*ge),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,L,ee)},this.setEffects=function(L){if(S===Yn){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let ee=0;ee<L.length;ee++)if(L[ee].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(ce)},this.getViewport=function(L){return L.copy(G)},this.setViewport=function(L,ee,ge,re){L.isVector4?G.set(L.x,L.y,L.z,L.w):G.set(L,ee,ge,re),We.viewport(ce.copy(G).multiplyScalar(qe()).round())},this.getScissor=function(L){return L.copy(W)},this.setScissor=function(L,ee,ge,re){L.isVector4?W.set(L.x,L.y,L.z,L.w):W.set(L,ee,ge,re),We.scissor(Pe.copy(W).multiplyScalar(qe()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(L){We.setScissorTest(ae=L)},this.setOpaqueSort=function(L){O=L},this.setTransparentSort=function(L){X=L},this.getClearColor=function(L){return L.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(L=!0,ee=!0,ge=!0){let re=0;if(L){let he=!1;if($!==null){let Ve=$.texture.format;he=v.has(Ve)}if(he){let Ve=$.texture.type,it=p.has(Ve),Xe=Ye.getClearColor(),tt=Ye.getClearAlpha(),gt=Xe.r,St=Xe.g,qt=Xe.b;it?(_[0]=gt,_[1]=St,_[2]=qt,_[3]=tt,J.clearBufferuiv(J.COLOR,0,_)):(b[0]=gt,b[1]=St,b[2]=qt,b[3]=tt,J.clearBufferiv(J.COLOR,0,b))}else re|=J.COLOR_BUFFER_BIT}ee&&(re|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(re|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&J.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),D=L},this.dispose=function(){t.removeEventListener("webglcontextlost",bt,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),C!==null&&C.dispose(),Ye.dispose(),Ie.dispose(),le.dispose(),ft.dispose(),rt.dispose(),z.dispose(),ie.dispose(),se.dispose(),ze.dispose(),xe.dispose(),ye.dispose(),De.dispose(),De.removeEventListener("sessionstart",Os),De.removeEventListener("sessionend",fr),Xn.stop()};function bt(L){L.preventDefault(),pu("WebGLRenderer: Context Lost."),U=!0}function lt(){pu("WebGLRenderer: Context Restored."),U=!1;let L=on.autoReset,ee=Ce.enabled,ge=Ce.autoUpdate,re=Ce.needsUpdate,he=Ce.type;ct(),on.autoReset=L,Ce.enabled=ee,Ce.autoUpdate=ge,Ce.needsUpdate=re,Ce.type=he}function $e(L){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function At(L){let ee=L.target;ee.removeEventListener("dispose",At),an(ee)}function an(L){Tn(L),rt.remove(L)}function Tn(L){let ee=rt.get(L).programs;ee!==void 0&&(ee.forEach(function(ge){ye.releaseProgram(ge)}),(L.isShaderMaterial||L.isNodeMaterial)&&ye.releaseShaderCache(L))}this.renderBufferDirect=function(L,ee,ge,re,he,Ve){ee===null&&(ee=et);let it=he.isMesh&&he.matrixWorld.determinantAffine()<0,Xe=Mt(L,ee,ge,re,he);We.setMaterial(re,it);let tt=ge.index,gt=1;if(re.wireframe===!0){if(tt=se.getWireframeAttribute(ge),tt===void 0)return;gt=2}let St=ge.drawRange,qt=ge.attributes.position,ht=St.start*gt,Vt=(St.start+St.count)*gt;Ve!==null&&(ht=Math.max(ht,Ve.start*gt),Vt=Math.min(Vt,(Ve.start+Ve.count)*gt)),tt!==null?(ht=Math.max(ht,0),Vt=Math.min(Vt,tt.count)):qt!=null&&(ht=Math.max(ht,0),Vt=Math.min(Vt,qt.count));let nn=Vt-ht;if(nn<0||nn===1/0)return;ze.setup(he,re,Xe,ge,tt);let sn,Q=pe;if(tt!==null&&(sn=P.get(tt),Q=Te,Q.setIndex(sn)),he.isMesh)re.wireframe===!0?(We.setLineWidth(re.wireframeLinewidth*qe()),Q.setMode(J.LINES)):Q.setMode(J.TRIANGLES);else if(he.isLine){let ve=re.linewidth;ve===void 0&&(ve=1),We.setLineWidth(ve*qe()),he.isLineSegments?Q.setMode(J.LINES):he.isLineLoop?Q.setMode(J.LINE_LOOP):Q.setMode(J.LINE_STRIP)}else he.isPoints?Q.setMode(J.POINTS):he.isSprite&&Q.setMode(J.TRIANGLES);if(he.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))Q.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let ve=he._multiDrawStarts,de=he._multiDrawCounts,Ge=he._multiDrawCount,Ze=tt?P.get(tt).bytesPerElement:1,Yt=rt.get(re).currentProgram.getUniforms();for(let Ht=0;Ht<Ge;Ht++)Yt.setValue(J,"_gl_DrawID",Ht),Q.render(ve[Ht]/Ze,de[Ht])}else if(he.isInstancedMesh)Q.renderInstances(ht,nn,he.count);else if(ge.isInstancedBufferGeometry){let ve=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,de=Math.min(ge.instanceCount,ve);Q.renderInstances(ht,nn,de)}else Q.render(ht,nn)};function $n(L,ee,ge,re){D!==null&&L.isNodeMaterial&&D.setObject(re,L),me===!0&&Me.setState(L,ge,!1),L.transparent===!0&&L.side===Gt&&L.forceSinglePass===!1?(L.side=Dn,L.needsUpdate=!0,ne(L,ee,re),L.side=Zi,L.needsUpdate=!0,ne(L,ee,re),L.side=Gt):ne(L,ee,re)}this.compile=function(L,ee,ge=null){ge===null&&(ge=L),D!==null&&D.renderStart(L,ee,ge),M=le.get(ge),M.init(ee),w.push(M),ge.traverseVisible(function(he){he.isLight&&he.layers.test(ee.layers)&&(M.pushLight(he),he.castShadow&&M.pushShadow(he))}),L!==ge&&L.traverseVisible(function(he){he.isLight&&he.layers.test(ee.layers)&&(M.pushLight(he),he.castShadow&&M.pushShadow(he))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),_e=this.localClippingEnabled,me=Me.init(this.clippingPlanes,_e),me===!0&&Me.setGlobalState(this.clippingPlanes,ee),D!==null&&Ce.render(M.state.shadowsArray,ge,ee);let re=new Set;return L.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let Ve=he.material;if(Ve)if(Array.isArray(Ve))for(let it=0;it<Ve.length;it++){let Xe=Ve[it];$n(Xe,ge,ee,he),re.add(Xe)}else $n(Ve,ge,ee,he),re.add(Ve)}),M=w.pop(),D!==null&&D.renderEnd(),re},this.compileAsync=function(L,ee,ge=null){let re=this.compile(L,ee,ge);return new Promise(he=>{function Ve(){if(re.forEach(function(it){let tt=rt.get(it).currentProgram;(tt===void 0||tt.isReady())&&re.delete(it)}),re.size===0){he(L);return}setTimeout(Ve,10)}Tt.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let _i=null;function Bi(L){_i&&_i(L)}function Os(){Xn.stop()}function fr(){Xn.start()}let Xn=new Dd;Xn.setAnimationLoop(Bi),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(L){_i=L,De.setAnimationLoop(L),L===null?Xn.stop():Xn.start()},De.addEventListener("sessionstart",Os),De.addEventListener("sessionend",fr),this.render=function(L,ee){if(ee!==void 0&&ee.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;D!==null&&D.renderStart(L,ee);let ge=De.enabled===!0&&De.isPresenting===!0,re=C!==null&&($===null||ge)&&C.begin(T,$);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(ee),ee=De.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,ee,$),M=le.get(L,w.length),M.init(ee),M.state.textureUnits=ft.getTextureUnits(),w.push(M),Ae.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),ee.isArrayCamera?j.setFromArrayCamera(ee):Ee.setFromProjectionMatrix(Ae,pi,ee.reversedDepth),_e=this.localClippingEnabled,me=Me.init(this.clippingPlanes,_e),y=Ie.get(L,m.length),y.init(),m.push(y),this.info.render.frame++,De.enabled===!0&&De.isPresenting===!0){let it=T.xr.getDepthSensingMesh();it!==null&&E(it,ee,-1/0,T.sortObjects)}E(L,ee,0,T.sortObjects),y.finish(),D!==null&&D.updateLights(M.state.lightsArray),T.sortObjects===!0&&y.sort(O,X),st=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,st&&Ye.addToRenderList(y,L),this.info.autoReset===!0&&this.info.reset(),me===!0&&Me.beginShadows();let he=M.state.shadowsArray;if(Ce.render(he,L,ee),me===!0&&Me.endShadows(),(re&&C.hasRenderPass())===!1){let it=y.opaque,Xe=y.transmissive;if(M.setupLights(),ee.isArrayCamera){let tt=ee.cameras;if(Xe.length>0)for(let gt=0,St=tt.length;gt<St;gt++){let qt=tt[gt];be(it,Xe,L,qt)}st&&Ye.render(L);for(let gt=0,St=tt.length;gt<St;gt++){let qt=tt[gt];te(y,L,qt,qt.viewport)}}else Xe.length>0&&be(it,Xe,L,ee),st&&Ye.render(L),te(y,L,ee)}$!==null&&N===0&&(ft.updateMultisampleRenderTarget($),ft.updateRenderTargetMipmap($)),re&&C.end(T),L.isScene===!0&&L.onAfterRender(T,L,ee),ze.resetDefaultState(),K=-1,Y=null,w.pop(),w.length>0?(M=w[w.length-1],ft.setTextureUnits(M.state.textureUnits),me===!0&&Me.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?y=m[m.length-1]:y=null,D!==null&&D.renderEnd()};function E(L,ee,ge,re){if(L.visible===!1)return;if(L.layers.test(ee.layers)){if(L.isGroup)ge=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(ee);else if(L.isLight)M.pushLight(L),L.castShadow&&M.pushShadow(L);else if(L.isSprite){let it=ee.isArrayCamera?j:Ee;if(!L.frustumCulled||L.intersectsFrustum(it)){re&&Be.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ae);let Xe=ie.update(L),tt=L.material;tt.visible&&y.push(L,Xe,tt,ge,Be.z,null,ee)}}else if(L.isMesh||L.isLine||L.isPoints){let it=ee.isArrayCamera?j:Ee;if(!L.frustumCulled||L.intersectsFrustum(it)){let Xe=ie.update(L),tt=L.material;if(re&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Be.copy(L.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),Be.copy(Xe.boundingSphere.center)),Be.applyMatrix4(L.matrixWorld).applyMatrix4(Ae)),Array.isArray(tt)){let gt=Xe.groups;for(let St=0,qt=gt.length;St<qt;St++){let ht=gt[St],Vt=tt[ht.materialIndex];Vt&&Vt.visible&&y.push(L,Xe,Vt,ge,Be.z,ht,ee)}}else tt.visible&&y.push(L,Xe,tt,ge,Be.z,null,ee)}}}let Ve=L.children;for(let it=0,Xe=Ve.length;it<Xe;it++)E(Ve[it],ee,ge,re)}function te(L,ee,ge,re){let{opaque:he,transmissive:Ve,transparent:it}=L;M.setupLightsView(ge),me===!0&&Me.setGlobalState(T.clippingPlanes,ge),re&&We.viewport(ce.copy(re)),he.length>0&&Ke(he,ee,ge),Ve.length>0&&Ke(Ve,ee,ge),it.length>0&&Ke(it,ee,ge),We.buffers.depth.setTest(!0),We.buffers.depth.setMask(!0),We.buffers.color.setMask(!0),We.setPolygonOffset(!1)}function be(L,ee,ge,re){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[re.id]===void 0){let ht=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[re.id]=new On(1,1,{generateMipmaps:!0,type:ht?si:Yn,minFilter:Js,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let Ve=M.state.transmissionRenderTarget[re.id],it=re.viewport||ce;Ve.setSize(it.z*T.transmissionResolutionScale,it.w*T.transmissionResolutionScale);let Xe=T.getRenderTarget(),tt=T.getActiveCubeFace(),gt=T.getActiveMipmapLevel();T.setRenderTarget(Ve),T.getClearColor(ue),A=T.getClearAlpha(),A<1&&T.setClearColor(16777215,.5),T.clear(),st&&Ye.render(ge);let St=T.toneMapping;T.toneMapping=gi;let qt=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),M.setupLightsView(re),me===!0&&Me.setGlobalState(T.clippingPlanes,re),Ke(L,ge,re),ft.updateMultisampleRenderTarget(Ve),ft.updateRenderTargetMipmap(Ve),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Vt=0,nn=ee.length;Vt<nn;Vt++){let sn=ee[Vt],{object:Q,geometry:ve,material:de,group:Ge}=sn;if(de.side===Gt&&Q.layers.test(re.layers)){let Ze=de.side;de.side=Dn,de.needsUpdate=!0,mt(Q,ge,re,ve,de,Ge),de.side=Ze,de.needsUpdate=!0,ht=!0}}ht===!0&&(ft.updateMultisampleRenderTarget(Ve),ft.updateRenderTargetMipmap(Ve))}T.setRenderTarget(Xe,tt,gt),T.setClearColor(ue,A),qt!==void 0&&(re.viewport=qt),T.toneMapping=St}function Ke(L,ee,ge){let re=ee.isScene===!0?ee.overrideMaterial:null;for(let he=0,Ve=L.length;he<Ve;he++){let it=L[he],{object:Xe,geometry:tt,group:gt}=it,St=it.material;St.allowOverride===!0&&re!==null&&(St=re),Xe.layers.test(ge.layers)&&mt(Xe,ee,ge,tt,St,gt)}}function mt(L,ee,ge,re,he,Ve){D!==null&&he.isNodeMaterial&&D.setObject(L,he),L.onBeforeRender(T,ee,ge,re,he,Ve),L.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),he.onBeforeRender(T,ee,ge,re,L,Ve),he.transparent===!0&&he.side===Gt&&he.forceSinglePass===!1?(he.side=Dn,he.needsUpdate=!0,T.renderBufferDirect(ge,ee,re,he,L,Ve),he.side=Zi,he.needsUpdate=!0,T.renderBufferDirect(ge,ee,re,he,L,Ve),he.side=Gt):T.renderBufferDirect(ge,ee,re,he,L,Ve),L.onAfterRender(T,ee,ge,re,he,Ve)}function Re(L){let ee=0;for(let ge of L)ge.texture!==null&&ee++;return ee}function ne(L,ee,ge){ee.isScene!==!0&&(ee=et);let re=rt.get(L),he=M.state.lights,Ve=M.state.shadowsArray,it=he.state.version,Xe=ye.getParameters(L,he.state,Ve,ee,ge,M.state.lightProbeGridArray),tt=ye.getProgramCacheKey(Xe),gt=re.programs;re.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?ee.environment:null,re.fog=ee.fog;let St=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;re.envMap=z.get(L.envMap||re.environment,St),re.envMapRotation=re.environment!==null&&L.envMap===null?ee.environmentRotation:L.envMapRotation,gt===void 0&&(L.addEventListener("dispose",At),gt=new Map,re.programs=gt,re.programVariants=new Map);let qt=gt.get(tt);if(qt!==void 0){if(re.currentProgram===qt&&re.lightsStateVersion===it)return Lt(L,Xe),qt}else Xe.uniforms=ye.getUniforms(L),D!==null&&L.isNodeMaterial&&D.build(L,ge,Xe),L.onBeforeCompile(Xe,T),qt=ye.acquireProgram(Xe,tt),gt.set(tt,qt),re.uniforms=Xe.uniforms;let ht=re.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ht.clippingPlanes=Me.uniform),Lt(L,Xe),re.needsLights=Jt(L),re.lightsStateVersion=it,re.needsLights&&(ht.ambientLightColor.value=he.state.ambient,ht.sunLights.value=he.state.sun,ht.sunLightShadows.value=he.state.sunShadow,ht.directionalLights.value=he.state.directional,ht.directionalLightShadows.value=he.state.directionalShadow,ht.spotLights.value=he.state.spot,ht.spotLightShadows.value=he.state.spotShadow,ht.rectAreaLights.value=he.state.rectArea,ht.ltc_1.value=he.state.rectAreaLTC1,ht.ltc_2.value=he.state.rectAreaLTC2,ht.pointLights.value=he.state.point,ht.pointLightShadows.value=he.state.pointShadow,ht.hemisphereLights.value=he.state.hemi,ht.sunShadowMatrix.value=he.state.sunShadowMatrix,ht.sunShadowCascade.value=he.state.sunShadowCascade,ht.directionalShadowMatrix.value=he.state.directionalShadowMatrix,ht.spotLightMatrix.value=he.state.spotLightMatrix,ht.spotLightMap.value=he.state.spotLightMap,ht.pointShadowMatrix.value=he.state.pointShadowMatrix),re.numLightProbeGrids=Re(M.state.lightProbeGridArray),re.currentProgram=qt,re.uniformsList=null,qt}function ot(L,ee,ge,re,he){let Ve=rt.get(L),it=Ve.currentProgram.id+","+re+","+he,Xe=Ve.programVariants.get(it);return Xe===void 0?(Xe=ne(L,ee,ge),Ve.programVariants.set(it,Xe)):(Ve.currentProgram=Xe,Ve.uniformsList=null,Ve.outputColorSpace=re,Ve.toneMapping=he),Xe}function Je(L){if(L.uniformsList===null){let ee=L.currentProgram.getUniforms();L.uniformsList=Br.seqWithValue(ee.seq,L.uniforms)}return L.uniformsList}function Lt(L,ee){let ge=rt.get(L);ge.outputColorSpace=ee.outputColorSpace,ge.batching=ee.batching,ge.batchingColor=ee.batchingColor,ge.instancing=ee.instancing,ge.instancingColor=ee.instancingColor,ge.instancingMorph=ee.instancingMorph,ge.skinning=ee.skinning,ge.morphTargets=ee.morphTargets,ge.morphNormals=ee.morphNormals,ge.morphColors=ee.morphColors,ge.morphTargetsCount=ee.morphTargetsCount,ge.numClippingPlanes=ee.numClippingPlanes,ge.numIntersection=ee.numClipIntersection,ge.vertexAlphas=ee.vertexAlphas,ge.vertexTangents=ee.vertexTangents,ge.toneMapping=ee.toneMapping}function Mt(L,ee,ge,re,he){ee.isScene!==!0&&(ee=et),ft.resetTextureUnits();let Ve=ee.fog,it=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?ee.environment:null,Xe=$===null?T.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Zt.workingColorSpace,tt=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,gt=z.get(re.envMap||it,tt),St=re.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,qt=!!ge.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),ht=!!ge.morphAttributes.position,Vt=!!ge.morphAttributes.normal,nn=!!ge.morphAttributes.color,sn=gi;re.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(sn=T.toneMapping);let Q=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,ve=Q!==void 0?Q.length:0,de=rt.get(re),Ge=M.state.lights;if(me===!0&&(_e===!0||L!==Y)){let Dt=L===Y&&re.id===K;Me.setState(re,L,Dt)}let Ze=!1,Yt=!1;re.version===de.__version?de.needsLights&&de.lightsStateVersion!==Ge.state.version||he.isBatchedMesh&&de.batching===!1||!he.isBatchedMesh&&de.batching===!0||he.isBatchedMesh&&de.batchingColor===!0&&he._colorsTexture===null||he.isBatchedMesh&&de.batchingColor===!1&&he._colorsTexture!==null||he.isInstancedMesh&&de.instancing===!1||!he.isInstancedMesh&&de.instancing===!0||he.isSkinnedMesh&&de.skinning===!1||!he.isSkinnedMesh&&de.skinning===!0||he.isInstancedMesh&&de.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&de.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&de.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&de.instancingMorph===!1&&he.morphTexture!==null||de.envMap!==gt||re.fog===!0&&de.fog!==Ve||de.numClippingPlanes!==void 0&&(de.numClippingPlanes!==Me.numPlanes||de.numIntersection!==Me.numIntersection)||de.vertexAlphas!==St||de.vertexTangents!==qt||de.morphTargets!==ht||de.morphNormals!==Vt||de.morphColors!==nn||de.morphTargetsCount!==ve||de.numLightProbeGrids!==Re(M.state.lightProbeGridArray)?Ze=!0:(de.outputColorSpace!==Xe||de.toneMapping!==sn)&&(Yt=!0):(Ze=!0,de.__version=re.version);let Ht=de.currentProgram;(Ze===!0||Yt===!0)&&(Ht=Yt===!0?ot(re,ee,he,Xe,sn):ne(re,ee,he),D&&re.isNodeMaterial&&D.onUpdateProgram(re,Ht,de));let Oe=!1,Le=!1,dt=!1,Se=Ht.getUniforms(),ut=de.uniforms;if(We.useProgram(Ht.program)&&(Oe=!0,Le=!0,dt=!0),re.id!==K&&(K=re.id,Le=!0),Oe||Y!==L){We.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Se.setValue(J,"projectionMatrix",L.projectionMatrix),Se.setValue(J,"viewMatrix",L.matrixWorldInverse);let kt=Se.map.cameraPosition;kt!==void 0&&kt.setValue(J,Fe.setFromMatrixPosition(L.matrixWorld)),Rt.logarithmicDepthBuffer&&Se.setValue(J,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Se.setValue(J,"isOrthographic",L.isOrthographicCamera===!0),Y!==L&&(Y=L,Le=!0,dt=!0)}if(de.needsLights&&(Ge.state.sunShadowMap.length>0&&Se.setValue(J,"sunShadowMap",Ge.state.sunShadowMap,ft),Ge.state.directionalShadowMap.length>0&&Se.setValue(J,"directionalShadowMap",Ge.state.directionalShadowMap,ft),Ge.state.spotShadowMap.length>0&&Se.setValue(J,"spotShadowMap",Ge.state.spotShadowMap,ft),Ge.state.pointShadowMap.length>0&&Se.setValue(J,"pointShadowMap",Ge.state.pointShadowMap,ft)),he.isSkinnedMesh){Se.setOptional(J,he,"bindMatrix"),Se.setOptional(J,he,"bindMatrixInverse");let Dt=he.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),Se.setValue(J,"boneTexture",Dt.boneTexture,ft))}he.isBatchedMesh&&(Se.setOptional(J,he,"batchingTexture"),Se.setValue(J,"batchingTexture",he._matricesTexture,ft),Se.setOptional(J,he,"batchingIdTexture"),Se.setValue(J,"batchingIdTexture",he._indirectTexture,ft),Se.setOptional(J,he,"batchingColorTexture"),he._colorsTexture!==null&&Se.setValue(J,"batchingColorTexture",he._colorsTexture,ft));let xt=ge.morphAttributes;if((xt.position!==void 0||xt.normal!==void 0||xt.color!==void 0)&&k.update(he,ge,Ht),(Le||de.receiveShadow!==he.receiveShadow)&&(de.receiveShadow=he.receiveShadow,Se.setValue(J,"receiveShadow",he.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&ee.environment!==null&&(ut.envMapIntensity.value=ee.environmentIntensity),ut.dfgLUT!==void 0&&(ut.dfgLUT.value=uv()),Le){if(Se.setValue(J,"toneMappingExposure",T.toneMappingExposure),de.needsLights&&pt(ut,dt),Ve&&re.fog===!0&&Ue.refreshFogUniforms(ut,Ve),Ue.refreshMaterialUniforms(ut,re,R,I,M.state.transmissionRenderTarget[L.id]),de.needsLights&&de.numLightProbeGrids>0){let Dt=g,kt=0;for(let Ct of M.state.lightProbeGridArray)Ct.texture!==null&&(Dt.textures[kt]=Ct.texture,Dt.min[kt]=Ct.boundingBox.min,Dt.max[kt]=Ct.boundingBox.max,Dt.resolution[kt]=Ct.resolution,Dt.intensity[kt]=Ct.intensity,kt++);for(let Ct in Dt)Dt[Ct].length=kt;ut.probesSH.value=Dt.textures,ut.probesMin.value=Dt.min,ut.probesMax.value=Dt.max,ut.probesResolution.value=Dt.resolution,ut.probesIntensity.value=Dt.intensity}Br.upload(J,Je(de),ut,ft)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(Br.upload(J,Je(de),ut,ft),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Se.setValue(J,"center",he.center),Se.setValue(J,"modelViewMatrix",he.modelViewMatrix),Se.setValue(J,"normalMatrix",he.normalMatrix),Se.setValue(J,"modelMatrix",he.matrixWorld),re.uniformsGroups!==void 0){let Dt=re.uniformsGroups;for(let kt=0,Ct=Dt.length;kt<Ct;kt++){let jt=Dt[kt];xe.update(jt,Ht),xe.bind(jt,Ht)}}return Ht}function pt(L,ee){L.ambientLightColor.needsUpdate=ee,L.sunLights.needsUpdate=ee,L.sunLightShadows.needsUpdate=ee,L.directionalLights.needsUpdate=ee,L.directionalLightShadows.needsUpdate=ee,L.pointLights.needsUpdate=ee,L.pointLightShadows.needsUpdate=ee,L.spotLights.needsUpdate=ee,L.spotLightShadows.needsUpdate=ee,L.rectAreaLights.needsUpdate=ee,L.hemisphereLights.needsUpdate=ee}function Jt(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(L,ee,ge){let re=rt.get(L);re.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),rt.get(L.texture).__webglTexture=ee,rt.get(L.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:ge,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,ee){let ge=rt.get(L);ge.__webglFramebuffer=ee,ge.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(L,ee=0,ge=0){$=L,oe=ee,N=ge;let re=null,he=!1,Ve=!1;if(L){let Xe=rt.get(L);if(Xe.__useDefaultFramebuffer!==void 0){We.bindFramebuffer(J.FRAMEBUFFER,Xe.__webglFramebuffer),ce.copy(L.viewport),Pe.copy(L.scissor),Qe=L.scissorTest,We.viewport(ce),We.scissor(Pe),We.setScissorTest(Qe),K=-1;return}else if(Xe.__webglFramebuffer===void 0)ft.setupRenderTarget(L);else if(Xe.__hasExternalTextures)ft.rebindTextures(L,rt.get(L.texture).__webglTexture,rt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let St=L.depthTexture;if(Xe.__boundDepthTexture!==St){if(St!==null&&rt.has(St)&&(L.width!==St.image.width||L.height!==St.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(L)}}let tt=L.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(Ve=!0);let gt=rt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(gt[ee])?re=gt[ee][ge]:re=gt[ee],he=!0):L.samples>0&&ft.useMultisampledRTT(L)===!1?re=rt.get(L).__webglMultisampledFramebuffer:Array.isArray(gt)?re=gt[ge]:re=gt,ce.copy(L.viewport),Pe.copy(L.scissor),Qe=L.scissorTest}else ce.copy(G).multiplyScalar(R).round(),Pe.copy(W).multiplyScalar(R).round(),Qe=ae;if(ge!==0&&(re=F),We.bindFramebuffer(J.FRAMEBUFFER,re)&&We.drawBuffers(L,re),We.viewport(ce),We.scissor(Pe),We.setScissorTest(Qe),he){let Xe=rt.get(L.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Xe.__webglTexture,ge)}else if(Ve){let Xe=ee;for(let tt=0;tt<L.textures.length;tt++){let gt=rt.get(L.textures[tt]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+tt,gt.__webglTexture,ge,Xe)}}else if(L!==null&&ge!==0){let Xe=rt.get(L.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Xe.__webglTexture,ge)}K=-1};function Qt(L){let ee=rt.get(L);return(ee.__readFormat!==L.format||ee.__readType!==L.type)&&(ee.__readFormat=L.format,ee.__readType=L.type,ee.__formatReadable=Rt.textureFormatReadable(L.format),ee.__typeReadable=Rt.textureTypeReadable(L.type)),ee}this.readRenderTargetPixels=function(L,ee,ge,re,he,Ve,it,Xe=0){if(!(L&&L.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=rt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&it!==void 0&&(tt=tt[it]),Array.isArray(tt)&&(tt=tt[0]),tt){let gt=We.getBoundFramebuffer(J.READ_FRAMEBUFFER);We.bindFramebuffer(J.READ_FRAMEBUFFER,tt);try{let St=L.textures[Xe],qt=St.format,ht=St.type;L.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Xe);let Vt=Qt(St);if(Vt.__formatReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=L.width-re&&ge>=0&&ge<=L.height-he&&J.readPixels(ee,ge,re,he,ke.convert(qt),ke.convert(ht),Ve)}finally{We.bindFramebuffer(J.READ_FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(L,ee,ge,re,he,Ve,it,Xe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=rt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&it!==void 0&&(tt=tt[it]),Array.isArray(tt)&&(tt=tt[0]),tt)if(ee>=0&&ee<=L.width-re&&ge>=0&&ge<=L.height-he){let gt=We.getBoundFramebuffer(J.READ_FRAMEBUFFER);We.bindFramebuffer(J.READ_FRAMEBUFFER,tt);let St=L.textures[Xe],qt=St.format,ht=St.type;L.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Xe);let Vt=Qt(St);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,nn),J.bufferData(J.PIXEL_PACK_BUFFER,Ve.byteLength,J.STREAM_READ),J.readPixels(ee,ge,re,he,ke.convert(qt),ke.convert(ht),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),We.bindFramebuffer(J.READ_FRAMEBUFFER,gt);let sn=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await od(J,sn,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,nn),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Ve),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(nn),J.deleteSync(sn),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,ee=null,ge=0){let re=Math.pow(2,-ge),he=Math.floor(L.image.width*re),Ve=Math.floor(L.image.height*re),it=ee!==null?ee.x:0,Xe=ee!==null?ee.y:0;ft.setTexture2D(L,0),We.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,ge,0,0,it,Xe,he,Ve),We.unbindTexture()},this.copyTextureToTexture=function(L,ee,ge=null,re=null,he=0,Ve=0){let it,Xe,tt,gt,St,qt,ht,Vt,nn,sn=L.isCompressedTexture?L.mipmaps[Ve]:L.image;if(ge!==null)it=ge.max.x-ge.min.x,Xe=ge.max.y-ge.min.y,tt=ge.isBox3?ge.max.z-ge.min.z:1,gt=ge.min.x,St=ge.min.y,qt=ge.isBox3?ge.min.z:0;else{let Se=Math.pow(2,-he);it=Math.floor(L.width*Se),Xe=Math.floor(L.height*Se),L.isDataArrayTexture?tt=sn.depth:L.isData3DTexture?tt=Math.floor(sn.depth*Se):tt=1,gt=0,St=0,qt=0}re!==null?(ht=re.x,Vt=re.y,nn=re.z):(ht=0,Vt=0,nn=0);let Q=ke.convert(ee.format),ve=ke.convert(ee.type),de;ee.isData3DTexture?(ft.setTexture3D(ee,0),de=J.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(ft.setTexture2DArray(ee,0),de=J.TEXTURE_2D_ARRAY):(ft.setTexture2D(ee,0),de=J.TEXTURE_2D),We.activeTexture(J.TEXTURE0),We.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,ee.flipY),We.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),We.pixelStorei(J.UNPACK_ALIGNMENT,ee.unpackAlignment);let Ge=We.getParameter(J.UNPACK_ROW_LENGTH),Ze=We.getParameter(J.UNPACK_IMAGE_HEIGHT),Yt=We.getParameter(J.UNPACK_SKIP_PIXELS),Ht=We.getParameter(J.UNPACK_SKIP_ROWS),Oe=We.getParameter(J.UNPACK_SKIP_IMAGES);We.pixelStorei(J.UNPACK_ROW_LENGTH,sn.width),We.pixelStorei(J.UNPACK_IMAGE_HEIGHT,sn.height),We.pixelStorei(J.UNPACK_SKIP_PIXELS,gt),We.pixelStorei(J.UNPACK_SKIP_ROWS,St),We.pixelStorei(J.UNPACK_SKIP_IMAGES,qt);let Le=L.isDataArrayTexture||L.isData3DTexture,dt=ee.isDataArrayTexture||ee.isData3DTexture;if(L.isDepthTexture){let Se=rt.get(L),ut=rt.get(ee),xt=rt.get(Se.__renderTarget),Dt=rt.get(ut.__renderTarget);We.bindFramebuffer(J.READ_FRAMEBUFFER,xt.__webglFramebuffer),We.bindFramebuffer(J.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let kt=0;kt<tt;kt++)Le&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,rt.get(L).__webglTexture,he,qt+kt),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,rt.get(ee).__webglTexture,Ve,nn+kt)),J.blitFramebuffer(gt,St,gt+it,St+Xe,ht,Vt,ht+it,Vt+Xe,J.DEPTH_BUFFER_BIT,J.NEAREST);We.bindFramebuffer(J.READ_FRAMEBUFFER,null),We.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(he!==0||L.isRenderTargetTexture||rt.has(L)){let Se=rt.get(L),ut=rt.get(ee);We.bindFramebuffer(J.READ_FRAMEBUFFER,H),We.bindFramebuffer(J.DRAW_FRAMEBUFFER,q);for(let xt=0;xt<tt;xt++)Le?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Se.__webglTexture,he,qt+xt):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Se.__webglTexture,he),dt?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ut.__webglTexture,Ve,nn+xt):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,ut.__webglTexture,Ve),he!==0?J.blitFramebuffer(gt,St,gt+it,St+Xe,ht,Vt,ht+it,Vt+Xe,J.COLOR_BUFFER_BIT,J.NEAREST):dt?J.copyTexSubImage3D(de,Ve,ht,Vt,nn+xt,gt,St,it,Xe):J.copyTexSubImage2D(de,Ve,ht,Vt,gt,St,it,Xe);We.bindFramebuffer(J.READ_FRAMEBUFFER,null),We.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else dt?L.isDataTexture||L.isData3DTexture?J.texSubImage3D(de,Ve,ht,Vt,nn,it,Xe,tt,Q,ve,sn.data):ee.isCompressedArrayTexture?J.compressedTexSubImage3D(de,Ve,ht,Vt,nn,sn.width,sn.height,tt,Q,sn.data):J.texSubImage3D(de,Ve,ht,Vt,nn,it,Xe,tt,Q,ve,sn):L.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Ve,ht,Vt,it,Xe,Q,ve,sn.data):L.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Ve,ht,Vt,sn.width,sn.height,Q,sn.data):J.texSubImage2D(J.TEXTURE_2D,Ve,ht,Vt,it,Xe,Q,ve,sn);We.pixelStorei(J.UNPACK_ROW_LENGTH,Ge),We.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Ze),We.pixelStorei(J.UNPACK_SKIP_PIXELS,Yt),We.pixelStorei(J.UNPACK_SKIP_ROWS,Ht),We.pixelStorei(J.UNPACK_SKIP_IMAGES,Oe),Ve===0&&ee.generateMipmaps===!0&&ee.mipmapsAutoUpdate===!0&&J.generateMipmap(de),We.unbindTexture()},this.initRenderTarget=function(L){rt.get(L).__webglFramebuffer===void 0&&ft.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?ft.setTextureCube(L,0):L.isData3DTexture?ft.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?ft.setTexture2DArray(L,0):ft.setTexture2D(L,0),We.unbindTexture()},this.resetState=function(){oe=0,N=0,$=null,We.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Zt._getUnpackColorSpace()}};var qd=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;zt.common+=`
`+qd;zt.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var Z=(i=0,e=0,t=0)=>new fe(i,e,t),we=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),je=(i,e,t)=>i+(e-i)*t,V=(i=0,e=1)=>i+Math.random()*(e-i),en=(i,e)=>1-Math.exp(-i*e),ln=/OculusBrowser|Quest|Pico/i.test(navigator.userAgent),cn=!ln&&matchMedia("(pointer: coarse)").matches,Vr=!ln&&!cn,hv={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},Yd={},Ns=async i=>{let e=await fetch("assets/"+i);if(!e.ok)throw Error(i);return e},ql=async(i="shapes.bin")=>{let e=await Ns(i),t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=4+n+(4-n%4)%4;for(let a in s)Yd[a]={...s[a],buf:t,start:r}},Ha=(i,e)=>{let t=Yd[i],n=t[e];return new hv[n[0]](t.buf,t.start+n[1],n[2])},Ci=(i,e)=>{let t=e?new Rn:new Xt;return t.setAttribute("position",new hn(Ha(i,"pos"),3)),t.setAttribute("nor",new hn(Ha(i,"nor"),4,!0)),t.setAttribute("mat",new hn(Ha(i,"mat"),4,!0)),t.setAttribute("uv",new hn(Ha(i,"uv"),2)),t.setIndex(new hn(Ha(i,"idx"),1)),t},Bn=async(i,{srgb:e=!0,repeat:t=!1,size:n=0,aniso:s=8}={})=>{let r=await(await Ns(i)).blob(),a={colorSpaceConversion:"none",premultiplyAlpha:"none"};n&&Object.assign(a,{resizeWidth:n[0]||n,resizeHeight:n[1]||n,resizeQuality:"high"});let l=new kn(await createImageBitmap(r,a));return l.flipY=!1,e&&(l.colorSpace=wn),t&&(l.wrapS=l.wrapT=Cr),l.anisotropy=s,l.needsUpdate=!0,l},Va=(()=>{try{return localStorage.getItem("air-eve")==="1"}catch{return!1}})(),dv=[["const vec3 SC=vec3(3.5,3.12,2.55), HZ=vec3(.50,.62,.76), ZN=vec3(.075,.175,.42);","const vec3 SC=vec3(4.2,2.25,1.02), HZ=vec3(.66,.47,.42), ZN=vec3(.085,.135,.31);"],["vec3(.62,.42,.20)*(pow(s,5.)*.45","vec3(1.25,.52,.13)*(pow(s,4.)*.75"],["vec3(.17,.19,.13),vec3(.36,.47,.66)","vec3(.19,.155,.12),vec3(.34,.34,.50)"],["vec3(1.95,1.76,1.46)","vec3(1.95,1.22,.72)"],["vec3(1.95,1.76,1.40)","vec3(2.05,1.22,.66)"],["vec3(.34,.42,.58)","vec3(.34,.33,.46)"],["vec3(.34,.42,.50)","vec3(.34,.33,.42)"],["vec3(1.62,1.46,1.24)","vec3(2.0,1.05,.52)"],["vec3(.30,.38,.52)","vec3(.33,.30,.43)"],["vec3(1.05,1.05,1.06)+vec3(.5,.35,.2)","vec3(1.05,.66,.52)+vec3(1.1,.42,.1)"],["vec3(.86,.89,.93)","vec3(.80,.66,.60)"],["vec3(1.,.9,.72)","vec3(1.,.62,.28)"]],Xd=i=>{if(Va)for(let[e,t]of dv)i=i.replaceAll(e,t);return i},ps=(Va?Z(-.66,.2,.47):Z(-.5,.52,.36)).normalize(),xi={uSun:{value:ps},uO:{value:Z()},uT:{value:0},uWhite:{value:0},uGlow:{value:new Bt(0,0,0)}},fv=`uniform vec3 uSun,uO,uGlow; uniform float uT,uWhite;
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
`,It=(i,e,t,n={})=>new Mn({side:n.side??Zi,transparent:!!n.blend,depthWrite:n.write??!n.blend,depthTest:n.test??!0,blending:n.blend||En,...n.blend===Un?{blendSrc:Aa,blendDst:kr,blendSrcAlpha:Aa,blendDstAlpha:kr}:{},uniforms:{...xi,...n.u},vertexShader:Xd(`uniform vec3 uO; uniform float uT; varying vec3 vP; ${i} ${n.vdef||""} void main(){ ${e} gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); ${n.vend||""} }`),fragmentShader:Xd(`${n.prec||""}${fv} varying vec3 vP; ${i}
#include <common>
${n.def||""}
void main(){ vec3 c=vec3(0.); float al=1.; ${t} gl_FragColor=vec4(c,al);
${n.data?"":"#include <colorspace_fragment>"}
${n.end||""} }`)}),Pi=(i,e)=>{let t=new Rn,n=new _n(1,1),s={g:t};t.index=n.index,t.setAttribute("position",n.attributes.position);for(let[r,a]of Object.entries(e))s[r]=new pn(new Float32Array(i*a),a),s[r].setUsage(Gn),t.setAttribute(r,s[r]);return t.instanceCount=0,s},ms="gl_FragColor.rgb*=gl_FragColor.a;";var gs=Z(3226,8,3533),pv=1500;async function Zd(i,e,t){let n=await(await Ns("land.bin")).arrayBuffer(),s=new Int16Array(n,0,257*257),r=new Int16Array(n,257*257*2,16641),a=24576,l=98304;e();let h=(B,I,R,O,X)=>{let G=we((O/R+.5)*(I-1),0,I-1.001),W=we((X/R+.5)*(I-1),0,I-1.001),ae=Math.floor(G),Ee=Math.floor(W),j=G-ae,me=W-Ee,_e=Ee*I+ae;return((B[_e]*(1-j)+B[_e+1]*j)*(1-me)+(B[_e+I]*(1-j)+B[_e+I+1]*j)*me)/10},u=(B,I)=>Math.abs(B)<a/2&&Math.abs(I)<a/2?h(s,257,a,B,I):h(r,129,l,B,I),f=new at(new Sa(1,48,32),It("","vP=position*100.;","vec3 d=normalize(vP); c=sky(d); float s=dot(d,uSun); c+=vec3(1.,.9,.72)*(smoothstep(.99955,.9998,s)*26.+pow(max(s,0.),900.)*2.2+pow(max(s,0.),120.)*.35); if(d.y>.02){ vec2 q=d.xz/(d.y+.16); float n=ns(vec3(q*vec2(1.1,3.2)+vec2(4.,1.),1.))*.55+ns(vec3(q*vec2(2.7,8.)+7.,4.))*.3+ns(vec3(q*vec2(6.,19.)+3.,2.))*.15; float w=smoothstep(.52,.86,n+.16*ns(vec3(q*.55,9.)))*smoothstep(.03,.3,d.y)*.42; c=mix(c,vec3(1.05,1.05,1.06)+vec3(.5,.35,.2)*pow(max(s,0.),6.),w); } c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:Dn,write:!1,data:!Vr||t.lightSky,vend:"gl_Position.z=gl_Position.w*.99999;"}));if(f.renderOrder=-4,f.frustumCulled=!1,i.add(f),!Vr||t.lightSky){let B=new er(1024,{type:si}),I=new Ti,R=new Ps(1,1e3,B),O=f.material;I.add(f),R.update(t,I),i.add(f),O.dispose(),f.material=It("","vP=position*100.;","vec3 d=normalize(vP); c=textureCube(uC,d).rgb; float s=dot(d,uSun); c+=vec3(1.,.9,.72)*smoothstep(.99955,.9998,s)*26.; c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:Dn,write:!1,vend:"gl_Position.z=gl_Position.w*.99999;",def:"uniform samplerCube uC;",u:{uC:{value:B.texture}}})}let c=(()=>{let B=77;return()=>(B=B*16807%2147483647)/2147483647})(),o=[],x=(B,I,R,O)=>{let X=pv+(c()-.5)*180;for(let G=0;G<O;G++){let W=c()*6.28,ae=G?R*(.35+.5*c()):0,Ee=R*(G?.62+.5*c():1.15);o.push({x:B+Math.cos(W)*ae,z:I+Math.sin(W)*ae,y:X+Ee*.23,s:Ee,id:Math.floor(c()*8),m:c()<.5?-1:1})}},d=ln||cn?52:84;for(let B=0;B<d;B++){let I=c(),R=je(-10500,5200,I)+(c()-.5)*13e3,O=je(-11200,5600,I)+(c()-.5)*13e3,X=Math.abs((R+9200)*.7-(O+9900)*.62);x(R,O,420+c()*780*(X<700?.55:1),ln?2+Math.floor(c()*2):3+Math.floor(c()*3))}for(let B=0;B<(Vr?130:70);B++){let I=c()*6.28,R=15e3+c()*26e3;x(Math.cos(I)*R-2e3,Math.sin(I)*R-2e3,1100+c()*2100,1+(c()<.4))}let S=36e3,v=document.createElement("canvas");v.width=v.height=1024;let p=v.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,1024,1024);for(let B of o){let I=(B.y-60)/ps.y,R=((B.x-ps.x*I)/S+.5)*1024,O=((B.z-ps.z*I)/S+.5)*1024,X=B.s*.4/S*1024,G=p.createRadialGradient(R,O,X*.25,R,O,X);G.addColorStop(0,"rgba(0,0,0,.62)"),G.addColorStop(.7,"rgba(0,0,0,.38)"),G.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=G,p.fillRect(R-X,O-X,X*2,X*2)}let _=new Xi(v);_.flipY=!1;let b=ln||cn,g=(B,I)=>Bn("land_"+B+".webp",{size:I,aniso:b?4:12}).then(R=>(e(),R)),[y,M,m,w,C,T]=await Promise.all([g("nw",cn?2048:0),g("se",cn?2048:0),g("ne",0),g("sw",b?2048:0),g("far",b?1024:0),g("mid",b?2048:0)]),U=`vec3 w=vP+uO; vec3 t=texture2D(uA,vU).rgb; float d=length(vP); float n1=ns(vec3(w.xz*.09,1.)), n2=ns(vec3(w.xz*.41,3.)); float k=1.-smoothstep(400.,3200.,d); t*=1.+k*((n1-.5)*.34+(n2-.5)*.42); float sh=mix(1.,texture2D(uS,w.xz/${S}.+.5).r,step(abs(w.x),${S/2}.)*step(abs(w.z),${S/2}.)); float l=dot(t,vec3(.3,.5,.2)); float water=smoothstep(.0,.03,t.b-t.r*1.1)*smoothstep(.14,.05,l)*uW*.16; { float fo=smoothstep(.0,.03,t.b-t.r*1.05)*smoothstep(.17,.07,l); t=mix(t,vec3(l)*vec3(.62,1.08,.50),fo*.75); } vec3 r=reflect(normalize(vP),vec3(0.,1.,0.)); c=t*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*1.08; c=mix(c,vec3(.02,.05,.07)+sky(r)*(.12+.88*pow(1.-max(r.y,0.),5.))+vec3(5.,4.3,3.2)*pow(max(dot(r,uSun),0.),260.)*sh,water*.8); c=air(c,vP);`,D=[],F=(B,I,R,O,X,G,W,ae=1)=>{let Ee=[],j=[],me=[];for(let Fe=0;Fe<=X;Fe++)for(let Be=0;Be<=X;Be++){let et=I+Be/X*O,st=R+Fe/X*O;Ee.push(et,G(et,st),st),j.push(Be/X,Fe/X)}for(let Fe=0;Fe<X;Fe++)for(let Be=0;Be<X;Be++){let et=I+(Be+.5)/X*O,st=R+(Fe+.5)/X*O;if(W&&Math.abs(et)<W&&Math.abs(st)<W)continue;let qe=Fe*(X+1)+Be;me.push(qe,qe+X+1,qe+1,qe+1,qe+X+1,qe+X+2)}let _e=new Xt;_e.setAttribute("position",new vt(Ee,3)),_e.setAttribute("uv",new vt(j,2)),_e.setIndex(me);let Ae=new at(_e,It("varying vec2 vU;","vP=position-uO; vU=uv;",U,{def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:B},uS:{value:_},uW:{value:ae}},vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*1.1,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}));return Ae.frustumCulled=!1,Ae.renderOrder=-5,Ae.box=[Z(I+O/2,60,R+O/2),O*.72],i.add(Ae),D.push(Ae),Ae},H=a/2,q=b?48:96,oe=[F(y,-H,-H,H,q,u),F(m,0,-H,H,q,u),F(w,-H,0,H,q,u),F(M,0,0,H,q,u),F(T,-a,-a,a*2,64,(B,I)=>u(B,I)-(Math.abs(B)<=H+10&&Math.abs(I)<=H+10?4:0),H,0),F(C,-l/2,-l/2,l,64,(B,I)=>u(B,I)-(Math.abs(B)<=a+10&&Math.abs(I)<=a+10?9:0),a,0)],[N,$]=await Promise.all([Bn("clouds_a.webp",{srgb:!1}),Bn("clouds_b.webp",{srgb:!1})]);e();let K=Pi(o.length,{iP:4,iD:2}),Y=new at(K.g,It("varying vec2 vU,vS; varying vec3 vL; varying float vA;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); vP=q+(r*position.x+o*position.y)*iP.w; vec2 u=position.xy*vec2(iD.y,-1.)*.985+.5; vU=(vec2(mod(iD.x,4.),floor(iD.x/4.))+u)/vec2(4.,2.); vL=vec3(dot(uSun,r)*iD.y,dot(uSun,o),dot(uSun,f)); float d=length(q); vA=smoothstep(iP.w*.10,iP.w*.55,d);","vec4 a=texture2D(uA,vU); al=a.a*vA; if(al<.006) discard; vec3 b=texture2D(uB,vU).rgb; vec3 w=vL*vL; float s=w.x*(vL.x>0.?a.r:a.g)+w.y*(vL.y>0.?a.b:b.r)+w.z*(vL.z>0.?b.g:b.b); vec3 d=normalize(vP); float fw=pow(max(dot(d,uSun),0.),6.); c=vec3(1.62,1.46,1.24)*s*(1.+fw*.8*(1.-a.a))+vec3(.30,.38,.52)*(a.b*.75+.25)+vec3(.13,.14,.11)*b.r; c=air(c,vP);",{blend:Un,vdef:"attribute vec4 iP; attribute vec2 iD; uniform vec3 uSun;",def:"uniform sampler2D uA,uB;",u:{uA:{value:N},uB:{value:$}},end:ms}));Y.frustumCulled=!1,Y.renderOrder=2,i.add(Y);let ce=0,Pe=new hs,Qe=new _t,ue=new Ts,A={lands:D,h:u,C:o,skin:U,shade:_,photo2(){let X=Object.assign(document.createElement("canvas"),{width:720,height:720}),G=X.getContext("2d"),W=(_e,Ae)=>[(_e- -6200)/10600*720,(Ae-700)/10600*720],ae=H/10600*720;for(let[_e,Ae,Fe]of[[w,-H,0],[M,0,0]])G.drawImage(_e.image,...W(Ae,Fe),ae+1,ae+1);G.globalCompositeOperation="saturation",G.fillStyle="#777",G.globalAlpha=.75,G.fillRect(0,0,720,720),G.globalAlpha=.55,G.globalCompositeOperation="soft-light",G.fillStyle="#ffe9b8",G.fillRect(0,0,720,720),G.globalAlpha=.26,G.globalCompositeOperation="screen",G.fillStyle="#e8d6a8",G.fillRect(0,0,720,720),G.globalAlpha=1,G.globalCompositeOperation="source-over";let Ee=[[-3700,6190],[-3157,6096],[-2550,6319],[1160,6266],[2172,5461],[2870,4895]].map(_e=>W(..._e));G.strokeStyle="#c3240f",G.lineWidth=9,G.lineCap="round",G.setLineDash([24,17]),G.beginPath(),Ee.forEach((_e,Ae)=>Ae?G.lineTo(..._e):G.moveTo(..._e)),G.stroke(),G.setLineDash([]);let j=Ee[0],me=Ee[5];G.lineWidth=10,G.beginPath(),G.ellipse(me[0]+14,me[1]-12,40,36,.3,.2,6.6),G.stroke(),G.fillStyle="#c3240f";for(let _e=0;_e<4;_e++)G.fillRect(j[0]-26-_e*36,j[1]-15-(_e===0?8:0),30,30+(_e===0?8:0));return{c:X,a:[j[0]-20,j[1]],b:me,N:720}},share:1,clouds:Y,photo3(){let I=Object.assign(document.createElement("canvas"),{width:720,height:720}),R=I.getContext("2d"),O=-3650,X=5375,G=2800,W=H/G*720;R.drawImage(w.image,(-H-O)/G*720,-X/G*720,W,W),R.globalCompositeOperation="soft-light",R.globalAlpha=.5,R.fillStyle="#ffe9b8",R.fillRect(0,0,720,720),R.globalCompositeOperation="source-over",R.globalAlpha=1;let ae=720/2,Ee=720/2,j=720/G;R.fillStyle="#b9b2a0",R.fillRect(ae-292*j,Ee-172*j,584*j,344*j),R.fillStyle="#4b463d";for(let[me,_e,Ae,Fe]of[[-170,48,62,27],[-170,-30,62,27],[-48,48,42,24],[-48,-30,42,24],[50,40,23,24],[42,-42,31,11],[122,62,11,31]])R.fillRect(ae+(me-Ae)*j,Ee+(_e-Fe)*j,Ae*2*j,Fe*2*j);for(let[me,_e,Ae]of[[212,88,28],[212,18,28],[148,-48,13],[184,-48,13],[148,-86,13],[184,-86,13]])R.beginPath(),R.arc(ae+me*j,Ee+_e*j,Ae*j,0,7),R.fill();return R.strokeStyle="#c3240f",R.lineWidth=10,R.beginPath(),R.ellipse(ae,Ee,112,84,.1,.2,6.6),R.stroke(),{c:I,a:[ae,Ee],b:[ae,Ee],N:720}},photo4(){let I=Object.assign(document.createElement("canvas"),{width:720,height:720}),R=I.getContext("2d"),O=R.createLinearGradient(0,0,0,720);O.addColorStop(0,"#7d9a97"),O.addColorStop(1,"#4e6f78"),R.fillStyle=O,R.fillRect(0,0,720,720),R.strokeStyle="rgba(230,240,235,.16)",R.lineWidth=2;for(let ae=0;ae<150;ae++){let Ee=Math.random()*720,j=190+Math.random()*530;R.beginPath(),R.moveTo(Ee,j),R.quadraticCurveTo(Ee+14,j-5,Ee+30,j),R.stroke()}let X=ae=>{R.beginPath(),R.moveTo(0,0),R.lineTo(0,150+ae);for(let Ee=0;Ee<=720;Ee+=24)R.lineTo(Ee,150+ae+Math.sin(Ee*.013)*26+Math.sin(Ee*.041)*7);R.lineTo(720,0),R.closePath()};R.fillStyle="#e2d3a4",X(20),R.fill(),R.save(),X(0),R.clip(),R.drawImage(y.image,900,900,1500,460,0,0,720,221),R.restore();let G=[430,600],W=[340,190];R.strokeStyle=R.fillStyle="#c3240f",R.lineWidth=9,R.lineCap="round",R.setLineDash([24,18]),R.beginPath(),R.moveTo(G[0]-8,G[1]-60),R.lineTo(W[0]+8,W[1]+40),R.stroke(),R.setLineDash([]);for(let[ae,Ee]of[[0,0],[-60,28],[60,30],[-26,56],[32,62]])R.beginPath(),R.moveTo(G[0]+ae,G[1]+Ee-34),R.lineTo(G[0]+ae+11,G[1]+Ee-12),R.lineTo(G[0]+ae+9,G[1]+Ee+16),R.lineTo(G[0]+ae-9,G[1]+Ee+16),R.lineTo(G[0]+ae-11,G[1]+Ee-12),R.fill();return R.beginPath(),R.ellipse(W[0],W[1]-8,88,38,0,.2,6.6),R.stroke(),{c:I,a:G,b:W,N:720}},photo(){let X=Object.assign(document.createElement("canvas"),{width:720,height:720}),G=X.getContext("2d"),W=(me,_e)=>[(me- -11200)/17200*720,(_e- -11600)/17200*720],ae=H/17200*720;for(let[me,_e,Ae]of[[y,-H,-H],[m,0,-H],[w,-H,0],[M,0,0]])G.drawImage(me.image,...W(_e,Ae),ae+1,ae+1);G.globalCompositeOperation="saturation",G.fillStyle="#777",G.globalAlpha=.75,G.fillRect(0,0,720,720),G.globalAlpha=.55,G.globalCompositeOperation="soft-light",G.fillStyle="#ffe9b8",G.fillRect(0,0,720,720),G.globalAlpha=.26,G.globalCompositeOperation="screen",G.fillStyle="#e8d6a8",G.fillRect(0,0,720,720),G.globalAlpha=1,G.globalCompositeOperation="source-over";let Ee=W(-9200,-9900),j=W(gs.x,gs.z);return G.strokeStyle="#c3240f",G.lineWidth=9,G.lineCap="round",G.setLineDash([26,20]),G.beginPath(),G.moveTo(...Ee),G.lineTo(j[0]-40,j[1]-43),G.stroke(),G.setLineDash([]),G.lineWidth=10,G.beginPath(),G.ellipse(j[0],j[1],50,44,.3,.2,6.6),G.stroke(),G.save(),G.translate(Ee[0]+30,Ee[1]+32),G.rotate(Math.atan2(j[1]-Ee[1],j[0]-Ee[0])),G.fillStyle="#c3240f",G.fillRect(-9,-48,18,96),G.fillRect(-44,-8,84,16),G.fillRect(-46,-20,13,40),G.restore(),{c:X,a:Ee,b:j,N:720}},inside(B){let I=0;for(let R of o){let O=B.x-R.x,X=B.z-R.z,G=R.s*.33;if(Math.abs(O)>G||Math.abs(X)>G)continue;let W=(B.y-R.y+R.s*.02)*1.35,ae=Math.hypot(O,W,X)/G;ae<1&&(I=Math.max(I,Math.min(1,(1-ae)*2.6)))}return I},update(B,I,R){Qe.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),Pe.setFromProjectionMatrix(Qe);for(let X of oe)ue.center.copy(X.box[0]).sub(I),ue.radius=X.box[1],X.visible=A.noland?!1:R.isXR?!0:Pe.intersectsSphere(ue);if(f.position.set(0,0,0),ce-- >0)return;ce=6;for(let X of o)X.d=(X.x-I.x)**2+(X.y-I.y)**2+(X.z-I.z)**2;o.sort((X,G)=>G.d-X.d);let O=0;for(let X of o)A.share<1&&(X.id*37+Math.round(X.s))%100>A.share*100||(K.iP.setXYZW(O,X.x,X.y,X.z,X.s),K.iD.setXY(O++,X.id,X.m));K.g.instanceCount=O,K.iP.needsUpdate=K.iD.needsUpdate=!0}};return A}var yt={loco:{car:!0,name:"\u05D4\u05E7\u05D8\u05E8",len:28.4,span:15,mid:[0,3,-3],hits:[[0,2.9,-4.4,1.6,2,9.3,"body"],[0,2.4,9.3,1.75,2,4.7,"body"]]},box:{car:!0,len:13,span:7,mid:[0,2.7,0],hits:[[0,2.5,0,1.75,2.2,6.1,"body"]]},fuel:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.7,0,1.6,2,6.1,"body"]]},flat:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.5,0,1.9,2,6.1,"body"]]},flak:{car:!0,len:13,span:7,mid:[0,3,0],hits:[[0,2.5,0,1.8,2.2,6.1,"body"]]},jeep:{car:!0,len:5.2,span:3,mid:[0,1.2,0],hits:[[0,1.1,0,1.2,1.2,2.6,"body"]]},truck:{car:!0,len:9.4,span:5,mid:[0,1.9,0],hits:[[0,2,0,1.6,2.1,4.7,"body"]]},half:{car:!0,len:8.2,span:4.5,mid:[0,1.5,0],hits:[[0,1.5,0,1.6,1.6,4.1,"body"]]},scout:{car:!0,len:6.6,span:4,mid:[0,1.5,0],hits:[[0,1.4,0,1.5,1.5,3.3,"body"]]},panz:{car:!0,len:8,span:5,mid:[0,1.6,0],hits:[[0,1.5,0,1.9,1.6,3.9,"body"]]},post:{car:!0,len:4,span:3,mid:[0,1.4,0],hits:[[0,1.5,0,1.6,1.6,2,"body"]]},p51:{props:[[0,-.2,-2.91,1.42]],eye:[0,.52,.7],name:"\u05DE\u05D5\u05E1\u05D8\u05E0\u05D2 P-51",max:190,roll:1.75,turn:.92,hull:100,rockets:6,guns:[[-2.45,-.95,-1.2],[-2.2,-.95,-1.2],[2.2,-.95,-1.2],[2.45,-.95,-1.2]],note:"\u05D4\u05DE\u05D4\u05D9\u05E8 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#16181a"},spit:{props:[[0,2.03,-4.33,1.55]],eye:[0,2.72,.02],name:"\u05E1\u05E4\u05D9\u05D8\u05E4\u05D9\u05D9\u05E8",max:172,roll:2.25,turn:1.12,hull:85,rockets:4,guns:[[-2.1,-.95,-2.2],[2.1,-.95,-2.2],[-3.1,-.9,-1.4],[3.1,-.9,-1.4]],note:"\u05D4\u05D6\u05E8\u05D9\u05D6 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#1a1613"},f6f:{props:[[0,2.43,-3.68,1.98]],eye:[0,3.6,.16],name:"\u05D4\u05DC\u05E7\u05D8 F6F",max:160,roll:1.5,turn:.86,hull:150,rockets:8,guns:[[-2.6,-1.35,-1.4],[-2.3,-1.35,-1.4],[2.3,-1.35,-1.4],[2.6,-1.35,-1.4]],note:"\u05D4\u05D7\u05D6\u05E7 \u05D1\u05D9\u05D5\u05EA\u05E8, 8 \u05E8\u05E7\u05D8\u05D5\u05EA",blade:"#121314"},fw:{props:[[0,.19,-2.55,1.65]],eng:[[0,.2,-2]],span:5.25,len:[-2.6,5],hits:[[0,.35,.9,.75,.85,3.6,"body"],[0,-.1,-.2,5.1,.4,1.1,"wing"]],mid:[0,.2,.5],hp:28},bf:{props:[[0,1.87,-3.47,1.5]],eng:[[0,1.9,-2.6]],span:4.96,len:[-3.8,4.9],hits:[[0,2,.2,.7,.85,4,"body"],[0,1.65,-.7,4.9,.4,1.1,"wing"]],mid:[0,1.9,0],hp:24},he:{props:[[-2.71,-.46,-7.72,1.68],[2.63,-.46,-7.72,1.68]],eng:[[-2.7,-.4,-6],[2.65,-.4,-6]],span:11.3,len:[-8.8,8.2],hits:[[-2.7,-.4,-5.6,.95,.95,2.1,"e0"],[2.65,-.4,-5.6,.95,.95,2.1,"e1"],[0,.5,0,1.05,1.35,8.3,"body"],[-6.2,.1,-3.6,5.2,.5,1.9,"w0"],[6.2,.1,-3.6,5.2,.5,1.9,"w1"]],mid:[0,.2,0],guns:[[0,2.1,-.4],[0,-1.3,0]]},ju:{props:[[-2.69,-.2,-5.98,1.84],[2.69,-.2,-5.98,1.84]],eng:[[-2.7,-.1,-4.6],[2.7,-.1,-4.6]],span:10,len:[-6.7,7.8],hits:[[-2.7,-.15,-4,.95,.95,2.2,"e0"],[2.7,-.15,-4,.95,.95,2.2,"e1"],[0,.3,.5,1,1.2,7.2,"body"],[-5.8,.2,-1.6,4.6,.5,2,"w0"],[5.8,.2,-1.6,4.6,.5,2,"w1"]],mid:[0,.2,0],guns:[[0,1.4,-3],[0,-1,-3]]}},Kt=1.6,ri=1.35,$d={he:1.9,ju:1.9,fw:1.5,bf:1.5};for(let i in $d){let e=yt[i],t=$d[i],n=s=>s.map(r=>r.map(a=>typeof a=="number"?a*t:a));e.size=t,e.eng0=e.eng,e.eng=n(e.eng),e.span*=t,e.len=e.len.map(s=>s*t),e.hits=n(e.hits),e.mid=e.mid.map(s=>s*t),e.guns&&(e.guns=n(e.guns))}for(let i in yt){let e=yt[i],t=["loco","box","fuel","flat","flak"].includes(i)?Kt:e.car?ri:1;t!==1&&(e.len*=t,e.span*=t,e.mid=e.mid.map(n=>n*t),e.hits=e.hits.map(n=>n.map(s=>typeof s=="number"?s*t:s)))}var Xl=i=>`vec4 q=texture2D(uA,vU); vec3 t=q.rgb; vec3 n=normalize(gl_FrontFacing?vN:-vN); float g=vM.y, n1=ns(vL*3.1), n2=ns(vL*vec3(21.,21.,7.)); t*=.90+.2*n1; t=mix(t,t*.72,smoothstep(.62,.9,n2)*.5); float soot=vD.y*smoothstep(1.4,.2,abs(vS))*(.55+.45*n1); t=mix(t,vec3(.012),clamp(soot,0.,.93)); float bright=dot(t,vec3(.33)); ${i?"float olive=smoothstep(.25,.5,vD.w+uUp)*smoothstep(.42,.36,abs(vL.x))*step(vL.z,uZ); t=mix(t,vec3(.062,.068,.034)*(.75+.5*n1),olive*.96);":""} float ro=mix(${i?".42,.55":".40,.52"},n2); vec3 f0=vec3(.045)+t*smoothstep(.45,.75,bright)*.25; if(g>.5){ t=vec3(.02,.03,.035); ro=.08; f0=vec3(.16); } c=lit(vP,n,t,ro,f0,vA,1.)+vec3(1.,.8,.5)*vD.z; ${i?"":"c=air(c,vP);"}`;async function Kd(i,e){let t=Object.keys(yt).filter(_=>!yt[_].car),n={},s={};await Promise.all(t.map(async _=>{n[_]=await Bn(_+".webp",{size:ln&&_ in{p51:1,spit:1,f6f:1}?1024:0}),e()}));let r="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; float part=floor(mat.x*255.+.5); vM=vec2(part,mat.y); vD=dm; vS=uE.y>.5?min(abs(position.x-uE.x),abs(position.x+uE.x))+max(0.,uE.z-position.z)*.2:position.x*1.5;",a="float br=floor(dm.x+.5); bool off=dm.w>.5?abs(part-dm.w)>.5:((part>.5&&part<1.5&&mod(br,2.)>.5)||(part>1.5&&br>1.5)); if(off) gl_Position=vec4(2.,2.,2.,0.);",l={};for(let _ of t){let b=yt[_],g=b.eng0,y={uK:{value:{he:.42,ju:.72,fw:.8,bf:.8}[_]||1},uA:{value:n[_]},uE:{value:Z(g?.length===2?2.7:0,g?.length===2?1:0,g?.[0][2]||0)}};l[_]=["","_low"].map(M=>{let m=Ci(_+M,!0),w=14,C={};for(let U of["r0","r1","r2","dm"])C[U]=new pn(new Float32Array(w*4),4),C[U].setUsage(Gn),m.setAttribute(U,C[U]);m.instanceCount=0;let T=new at(m,It("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",r,Xl(!1).replace("t*=.90","t*=uK; t*=.90"),{side:Gt,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm; uniform vec3 uE;",def:"uniform sampler2D uA; uniform float uK;",u:y,vend:a}));return T.frustumCulled=!1,T.renderOrder=-6,i.add(T),{g:m,t:C,m:T,n:0,N:w}})}let h=Pi(48,{r0:4,r1:4,r2:4,col:4}),u=new at(h.g,It("varying vec2 vU; varying vec4 vC;","mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position*2.,1.)).xyz; vU=position.xy*2.; vC=col;","float r=length(vU); if(r>1.||r<.07) discard; float a=atan(vU.y,vU.x); float b=.5+.5*cos(a*3.+vC.w); float w=mix(.075,.26,pow(b,3.)*(.5+.5*sin(uT*2.1+vC.w))); w*=smoothstep(1.,.96,r)*(.55+.45*smoothstep(.95,.2,r)); vec3 v=normalize(vP); c=mix(vC.rgb,vec3(.85,.62,.06),smoothstep(.90,.92,r)); c=c*(vec3(.5,.6,.75)+SC*.5)+SC*.35*pow(abs(sin(a+uT*.7)),40.)*.35; al=w; c=air(c,vP);",{blend:En,side:Gt,vdef:"attribute vec4 r0,r1,r2,col;"}));u.frustumCulled=!1,u.renderOrder=4,i.add(u);let f=0,c=new _t,o=Z(1,1,1),x=Z(),d=new _t,S=(_,b,g)=>{let y=g.elements;_.r0.setXYZW(b,y[0],y[4],y[8],y[12]),_.r1.setXYZW(b,y[1],y[5],y[9],y[13]),_.r2.setXYZW(b,y[2],y[6],y[10],y[14])},v=new Bt("#1a1a1a"),p={};for(let _ of["p51","spit","f6f"]){let b=new at(Ci(_+"_own"),It("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=vec4(0.,uSoot*smoothstep(1.2,-2.5,position.z),0.,nor.y); vS=position.x*.8;",Xl(!0),{vdef:"attribute vec4 nor,mat; uniform float uSoot;",def:"uniform sampler2D uA; uniform float uUp,uZ;",u:{uA:{value:n[_]},uSoot:{value:0},uUp:{value:0},uZ:{value:_==="p51"?0:-99}}}));b.frustumCulled=!1,b.visible=!1,b.matrixAutoUpdate=!1,b.renderOrder=-19,i.add(b),p[_]=b}return{own:p,map:n,photos(_){let b={},M=new On(640,380,{samples:4}),m=new Ti,w=new Fn(17,640/380,1,200),C=new Uint8Array(640*380*4),T=new Bt,U=_.getClearAlpha();_.getClearColor(T);let D=Z(),F=new Et().setFromEuler(new Nn(.85,-2.45,.12,"YXZ")),H=xi.uO.value.clone();xi.uO.value.set(0,0,0);for(let q of["p51","spit","f6f"]){let oe=Z(...yt[q].props[0].slice(0,2),.8).applyQuaternion(F);this.begin(),this.put(q,Z(0,0,q==="f6f"?-29:-26).sub(oe),F,D,{fine:!0}),this.end();let N=[l[q][0].m,u];for(let ce of N)m.add(ce);_.setRenderTarget(M),_.setClearColor(0,0),_.clear(),_.render(m,w),_.readRenderTargetPixels(M,0,0,640,380,C);for(let ce of N)i.add(ce);let $=Object.assign(document.createElement("canvas"),{width:640,height:380}),K=$.getContext("2d"),Y=K.createImageData(640,380);for(let ce=0;ce<380;ce++)Y.data.set(C.subarray((379-ce)*640*4,(380-ce)*640*4),ce*640*4);for(let ce=0;ce<Y.data.length;ce++)ce%4<3&&(Y.data[ce]=255*(Y.data[ce]/255)**.72);K.putImageData(Y,0,0),b[q]=$}return _.setRenderTarget(null),_.setClearColor(T,U),xi.uO.value.copy(H),M.dispose(),b},begin(){for(let _ in l)for(let b of l[_])b.n=0;f=0},put(_,b,g,y,M={}){x.copy(b).sub(y);let m=yt[_].size||1,w=x.length()/m,C=l[_][w<(ln?260:480)||M.fine?0:1];C.n>=C.N||(c.compose(x,g,o.setScalar(m)),S(C.t,C.n,c),C.t.dm.setXYZW(C.n++,M.broken||0,M.soot||0,M.flash||0,M.only||0),M.only||yt[_].props.forEach((T,U)=>{M.dead?.[U]||f>=48||(d.makeScale(T[3],T[3],T[3]).setPosition(T[0],T[1],T[2]).premultiply(c),S(h,f,d),h.col.setXYZW(f++,.03,.03,.03,(b.x*.01+U*2)%6))}))},spin(_,b){let g=yt[_].props[0];d.makeScale(g[3],g[3],g[3]).setPosition(g[0],g[1],g[2]-.02).premultiply(b),f<48&&(S(h,f,d),h.col.setXYZW(f++,.02,.02,.02,1))},end(){for(let _ in l)for(let b of l[_]){b.g.instanceCount=b.n,b.m.visible=b.n>0;for(let g in b.t)b.t[g].needsUpdate=!0}h.g.instanceCount=f;for(let _ of["r0","r1","r2","col"])h[_].needsUpdate=!0}}}var Ds=(i,e,t="")=>i.font=`${t} ${e}px Secular, sans-serif`,mv=()=>{let i=document.createElement("canvas");i.width=i.height=2048;let e=i.getContext("2d"),t=512;e.fillStyle="#0b0c0d",e.fillRect(0,0,2048,2048),e.textAlign="center",e.textBaseline="middle";let n="#dfe6c4",s=(a,l)=>{let h=a%4*t+t/2,u=Math.floor(a/4)*t+t/2;e.save(),e.translate(h,u);let f=e.createRadialGradient(0,-60,30,0,0,260);f.addColorStop(0,"#1b1d1f"),f.addColorStop(1,"#0a0b0c"),e.fillStyle=f,e.beginPath(),e.arc(0,0,254,0,7),e.fill();let{a0:c=-135,a1:o=135,n:x=10,sub:d=5,from:S=0,by:v=1,size:p=52,bands:_=[],name:b="",unit:g=""}=l;for(let[y,M,m]of _){e.strokeStyle=m,e.lineWidth=14,e.beginPath();let w=C=>(c+(o-c)*C-90)*Math.PI/180;e.arc(0,0,238,w(y),w(M)),e.stroke()}e.strokeStyle=n;for(let y=0;y<=x*d&&!(l.full&&y===x*d);y++){let M=(c+(o-c)*y/(x*d))*Math.PI/180,m=y%d===0;e.lineWidth=m?9:4,e.beginPath(),e.moveTo(Math.sin(M)*244,-Math.cos(M)*244),e.lineTo(Math.sin(M)*(m?204:222),-Math.cos(M)*(m?204:222)),e.stroke(),m&&!(l.skip&&y/d%2)&&(e.fillStyle=n,Ds(e,p),e.fillText(String(Math.round((S+v*y/d)*10)/10),Math.sin(M)*160,-Math.cos(M)*160+4))}e.fillStyle="#b8bda5",Ds(e,32),e.fillText(b,0,l.ny??78),Ds(e,25),e.fillText(g,0,(l.ny??78)+36),l.more?.(),e.restore()};s(0,{a0:-150,a1:150,n:8,from:0,by:100,size:46,name:"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",unit:"\u05E7\u05DE\u05F4\u05E9",bands:[[.75,1,"#a5281c"],[.2,.6,"#3f7d46"]]}),s(1,{a0:0,a1:360,n:10,sub:5,full:1,name:"\u05D2\u05D5\u05D1\u05D4",unit:"\xD7100 \u05DE\u05F3",ny:66}),s(3,{a0:-170,a1:170,n:8,sub:4,from:-40,by:10,size:40,name:"\u05D8\u05D9\u05E4\u05D5\u05E1",unit:"\u05DE\u05F3 \u05DC\u05E9\u05E0\u05D9\u05D9\u05D4",ny:56}),s(4,{a0:-40,a1:40,n:2,sub:2,from:0,by:0,size:1,name:"",more(){e.fillStyle="#d9dcc8",e.strokeStyle="#d9dcc8",e.lineWidth=6,e.strokeRect(-120,96,240,50),Ds(e,40),e.fillText("L",-170,-60),e.fillText("R",170,-60),Ds(e,28),e.fillText("\u05E4\u05E0\u05D9\u05D9\u05D4",0,30)}}),s(6,{n:6,from:10,by:10,name:"\u05DC\u05D7\u05E5",unit:"\u05D0\u05D9\u05E0\u05E5\u05F3",bands:[[.55,.8,"#3f7d46"],[.9,1,"#a5281c"]]}),s(7,{n:5,from:0,by:10,name:"\u05E1\u05DC\u05F4\u05D3",unit:"\xD7100",bands:[[.4,.6,"#3f7d46"]]}),s(8,{n:4,from:0,by:40,size:62,name:"\u05DE\u05D9\u05DD",unit:"\xB0C",bands:[[.6,.78,"#3f7d46"],[.85,1,"#a5281c"]]}),s(9,{n:4,from:0,by:25,size:62,name:"\u05E9\u05DE\u05DF",unit:"",bands:[[.5,.8,"#3f7d46"]]}),s(10,{n:4,sub:2,from:0,by:25,size:62,name:"\u05D3\u05DC\u05E7",unit:"%"}),s(11,{a0:0,a1:360,n:12,full:1,skip:1,size:58,name:"",unit:""});{e.save(),e.translate(t*1.5,t*1.5),e.fillStyle="#101214",e.beginPath(),e.arc(0,0,254,0,7),e.fill(),e.strokeStyle=e.fillStyle=n;for(let a=0;a<72;a++){let l=a*5*Math.PI/180;e.save(),e.rotate(l),e.lineWidth=a%2?4:7,e.beginPath(),e.moveTo(0,-244),e.lineTo(0,a%2?-226:-212),e.stroke(),a%6===0&&(Ds(e,a%18?46:66),e.fillText(["N","3","6","E","12","15","S","21","24","W","30","33"][a/6],0,-172)),e.restore()}e.restore()}["GUNS","SIGHT","PITOT","FUEL","LIGHTS","RADIO","PUMP","ROCKETS"].forEach((a,l)=>{e.fillStyle="#111",e.fillRect(1024+l%4*256,1536+Math.floor(l/4)*64,256,64),e.fillStyle="#d6d2bd",Ds(e,44),e.fillText(a,1152+l%4*256,1570+Math.floor(l/4)*64)}),["THROTTLE","ELECTRIC"].forEach((a,l)=>{let h=1024+l*512;e.fillStyle="#16171a",e.fillRect(h,1664,512,128),e.strokeStyle="#8d897d",e.lineWidth=5,e.strokeRect(h+12,1676,488,104),e.fillStyle="#d6d2bd",Ds(e,62),e.fillText(a,h+256,1732)});let r=new Xi(i);return r.flipY=!1,r.colorSpace=wn,r.anisotropy=8,r},Gr=(i,e,t,n={})=>{let s=Object.assign(document.createElement("canvas"),{width:t,height:Math.round(t*e/i)}),r=s.getContext("2d"),a=new Xi(s);a.colorSpace=wn,a.anisotropy=8;let l=new at(new _n(i,e),new Mn({transparent:!0,depthTest:n.test??!1,depthWrite:!1,uniforms:{t:{value:a},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float a; varying vec2 u; void main(){ vec4 c=texture2D(t,u); c.rgb=mix(c.rgb*12.92,1.055*pow(c.rgb,vec3(.41667))-.055,step(.0031308,c.rgb)); gl_FragColor=vec4(c.rgb,c.a*a); }"})),h="";return l.draw=(u,f)=>{u=String(u),u!==h&&(h=u,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,s.width,s.height),r.direction="rtl",r.textAlign="center",r.textBaseline="middle",f(r,s.width,s.height),a.needsUpdate=!0)},l.cv=s,l},Yl={p51:{in:"#5d6a3c",out:"#aeb2ae"},spit:{in:"#6d7f68",out:"#54452f"},f6f:{in:"#4d5b3a",out:"#22344a"}};async function Jd(i,e){let t=new Ln;t.matrixAutoUpdate=!1,i.add(t);let n=mv(),s=ln?1024:2048,r=new On(s,s,{depthBuffer:!0,format:Pa,type:Yn});r.depthTexture=new Ai(s,s,ii),r.depthTexture.compareFunction=ka,r.depthTexture.magFilter=r.depthTexture.minFilter=An;let a={uM:{value:new _t},uSh:{value:r.depthTexture},uShM:{value:new _t},uF:{value:n},uN:{value:Array.from({length:12},()=>new Ot)},uAtt:{value:new Ot},uIn:{value:new Bt(Yl.p51.in)},uOut:{value:new Bt(Yl.p51.out)},uFlash:{value:0},uWarn:{value:new Ot}},l="varying vec3 vN,vL; varying vec2 vU; varying vec4 vM; varying float vA;",h="vec4 l=modelMatrix*vec4(position,1.); vL=l.xyz; vP=(uM*l).xyz; vN=mat3(uM)*mat3(modelMatrix)*nor.xyz; vU=uv; vM=mat; vA=nor.w;",u=`vec3 n=normalize(gl_FrontFacing?vN:-vN); float k=floor(vM.a*255.+.5); vec3 t=vM.rgb*vM.rgb; float ro=.6; vec3 f0=vec3(.035); float g1=ns(vL*17.), g2=ns(vL*90.), g3=${ln?"fract(sin(dot(floor(vL.xy*420.),vec2(12.9,78.2)))*43758.5)*.4+.3":"ns(vL*420.)"};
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
    c=lit(vP,n,t,ro,f0*(k==4.?1.:vA*vA),vA*.72,sh*smoothstep(-.02,.12,nl))+em+t*vec3(1.,.62,.25)*uFlash*smoothstep(.2,-.9,vL.z)*max(0.,n.y*.5+.6)*1.6; c=mix(c,vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.08,1.,.86),smoothstep(-.34,-.75,vL.y)*(k==5.?.25:.8));`,f=It(l,h,u,{side:Gt,prec:`precision highp sampler2DShadow; uniform sampler2DShadow uSh;
`,vdef:"attribute vec4 nor,mat; uniform mat4 uM;",def:"uniform sampler2D uF; uniform mat4 uShM; uniform vec2 uN[12]; uniform vec2 uAtt,uWarn; uniform vec3 uIn,uOut; uniform float uFlash;",u:a}),c=N=>{let $=new at(Ci(N),f);return $.frustumCulled=!1,$.visible=!0,$.renderOrder=-20,i.add($),$},o=c("cab"),x={p51:c("cab_p51"),spit:c("cab_spit"),f6f:c("cab_f6f")},d={a:c("cab_stick"),b:c("cab_spade")},S=c("cab_lever");S.position.set(-.327,-.56,-.36);for(let N in d)d[N].position.set(0,-.93,-.3);let v=new Mn({side:Gt,uniforms:{m:a.uShM},vertexShader:"uniform mat4 m; void main(){ gl_Position=m*modelMatrix*vec4(position,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),p=new Ti,_=[o,x.p51,x.spit,x.f6f,d.a,d.b,S].map(N=>{let $=new at(N.geometry,v);return $.frustumCulled=!1,$.matrixAutoUpdate=!1,p.add($),[N,$]}),b=new Ur(-1.05,1.05,1.05,-1.05,.1,4),g=Z(),y=new Et,M=new Zs,m=new Xt;{let N=[-.13,-.262,-1.06],$=[.13,-.262,-1.06],K=[.13,.165,-.66],Y=[-.13,.165,-.66],ce=[-.372,-.36,-.5],Pe=[.372,-.36,-.5],Qe=[-.2,.2,-.5],ue=[.2,.2,-.5],A=[[N,$,K],[N,K,Y],[ce,N,Y],[ce,Y,Qe],[$,Pe,ue],[$,ue,K]];m.setAttribute("position",new vt(A.flat(2),3)),m.computeVertexNormals()}let w=Array.from({length:6},()=>new dn(0,0,0,0)),C=new at(m,It("varying vec3 vN,vL;","vL=position; vP=(uM*vec4(position,1.)).xyz; vN=mat3(uM)*normal;","vec3 v=normalize(vP), n=normalize(vN); if(dot(n,v)>0.) n=-n; float s=max(dot(v,uSun),0.); float f=.02+.4*pow(1.-abs(dot(n,v)),4.); float scr=smoothstep(.80,.98,ns(vL*vec3(240.,14.,14.)))*pow(s,3.)*.5+pow(s,24.)*.10*(.6+.8*ns(vL*60.)); c=sky(reflect(v,n))*f+SC*scr*.5; al=f*.5+scr*.10; for(int i=0;i<6;i++){ vec4 h=uH[i]; if(h.w<.5) continue; vec2 q=(vL-h.xyz).xy*vec2(1.,1.35); float r=length(q), a=atan(q.y,q.x); float ray=pow(abs(sin(a*4.5+h.w*7.+sin(r*90.+h.w)*.10)),26.)*smoothstep(.075,.01,r)+pow(abs(sin(a*7.+h.w*3.)),40.)*smoothstep(.045,.01,r); float ring=smoothstep(.0016,.0,abs(r-.020-.004*sin(a*5.+h.w)))*.7; float hole=smoothstep(.0085,.0065,r), rim=smoothstep(.016,.008,r); float k=clamp(ray*.5+ring+rim*.8,0.,1.); c=mix(c,vec3(.75,.85,.95)*(.5+s),k); al=max(al,k*.75); c=mix(c,vec3(.02),hole); al=mix(al,.35,hole); }",{side:Gt,blend:Un,vdef:"uniform mat4 uM;",def:"uniform vec4 uH[6];",u:{uM:a.uM,uH:{value:w}},end:ms}));C.frustumCulled=!1,C.renderOrder=8,i.add(C);let T=0,U={uM:a.uM,uI:{value:new _t},uOn:{value:1},uHit:{value:0}},D=new at(new _n(.118,.135),It("varying vec3 vL; varying vec2 vU;","vL=(modelMatrix*vec4(position,1.)).xyz; vP=(uM*vec4(vL,1.)).xyz; vU=uv;","vec3 e=(uI*vec4(cameraPosition,1.)).xyz, d=normalize(vL-e); vec2 q=d.xy/-d.z; float r=length(q), w=fwidth(q.x)*.9+.0004; float a=atan(q.y,q.x); float k=smoothstep(w,0.,abs(r-.052))*step(.18,abs(sin(a*2.)))+smoothstep(w*1.9+.0008,w*.6,r)+smoothstep(w,0.,abs(q.y))*step(.058,abs(q.x))*step(abs(q.x),.074)+smoothstep(w,0.,abs(q.x))*step(-.074,q.y)*step(q.y,-.058); vec3 am=mix(vec3(3.4,1.35,.18),vec3(4.,.25,.1),uHit); vec2 b=abs(vU-.5)*2.; float edge=smoothstep(.93,1.,max(b.x,b.y)); c=am*k*1.5+am*exp(-r*r*520.)*.03+vec3(.5,.6,.62)*edge*.5+sky(vec3(d.x,abs(d.y),d.z))*.03; al=clamp(k,0.,1.)*.5+edge*.35+.05;",{side:Gt,blend:Un,vdef:"uniform mat4 uM;",def:"uniform mat4 uI; uniform float uHit;",u:U,end:ms}));D.position.set(0,-.083,-.655),D.rotation.x=-.6,D.frustumCulled=!1,D.renderOrder=9,i.add(D);let F=[-1,1].map(N=>{let $=Gr(.152,.068,640,{test:!0});return $.position.set(N*.205,-.2025,-.6495),$.rotation.set(-.12,-N*.22,0,"YXZ"),$.renderOrder=3,t.add($),$}),H="p51",q=new _t,oe={u:a,cab:o,fr:x,stick:d,lever:S,words:F,glass:C,sight:U,G:t,get kind(){return H},dress(N){H=N;for(let $ in x)x[$].visible=$===N;d.a.visible=N!=="spit",d.b.visible=N==="spit",a.uIn.value.set(Yl[N].in),a.uOut.value.set(Yl[N].out)},hole(){let N=w[T++%6],$=Math.random(),K=(Math.random()-.5)*.22;N.set(K,je(-.24,.14,$),je(-1.06,-.66,$),1+Math.random()*5)},whole(){for(let N of w)N.w=0;T=0},pose(N,$,K,Y,ce){a.uM.value.copy(N),U.uI.value.copy(N).invert(),t.matrix.copy(N),t.matrixWorldNeedsUpdate=!0;for(let Pe in d)d[Pe].rotation.set(Y*.3,0,-K*.32);S.rotation.x=je(.55,-.6,ce)},shade(N){y.copy(N).invert(),g.copy(ps).applyQuaternion(y),b.position.copy(g).multiplyScalar(2).add(Z(0,-.35,-.25)),b.up.set(Math.abs(g.y)>.9?1:0,Math.abs(g.y)>.9?0:1,0),b.lookAt(0,-.35,-.25),b.updateMatrixWorld(!0),a.uShM.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse);for(let[Y,ce]of _)ce.visible=Y.visible,Y.updateMatrixWorld(),ce.matrix.copy(Y.matrixWorld),ce.matrixWorldNeedsUpdate=!0;let $=e.getRenderTarget(),K=e.xr.enabled;e.xr.enabled=!1,e.setRenderTarget(r),e.clear(),e.render(p,M),e.setRenderTarget($),e.xr.enabled=K}};return oe.dress("p51"),oe}async function Qd(i){let e=await Bn("boom.webp",{srgb:!1,aniso:2}),t=ln||cn,n=160,s=Pi(n,{a0:3,a1:3,tc:4}),r=new at(s.g,It("varying vec2 vU; varying vec4 vC;","vec3 a=a0-uO,b=a1-uO, m=mix(a,b,position.y+.5), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=tc.w*(.020+length(m)*.0013); vP=m+s*position.x*w*2.+d*(position.y*w*.5); vU=position.xy*2.; vC=tc;","float x=abs(vU.x), y=vU.y*.5+.5; float core=smoothstep(.34,.06,x), glow=exp(-x*x*5.)*.35; float k=(core+glow)*smoothstep(0.,.35,y)*smoothstep(1.,.93,y)*smoothstep(5.,40.,length(vP)); c=mix(vC.rgb,vec3(1.,.95,.8),core*.65)*k*5.; al=k*.35;",{blend:Un,vdef:"attribute vec3 a0,a1; attribute vec4 tc;",end:ms.replace("gl_FragColor.a","1.")}));r.frustumCulled=!1,r.renderOrder=7,i.add(r);let a=t?210:420,l=Pi(a,{iP:4,iD:4,iC:4}),h=new at(l.g,It("varying vec2 vU; varying vec4 vD,vC; varying vec3 vL;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,.001),f)), o=cross(f,r); float cs=cos(iD.y),sn=sin(iD.y); vec2 p=mat2(cs,sn,-sn,cs)*position.xy; vP=q+(r*p.x+o*p.y)*iP.w; vU=position.xy*2.; vD=iD; vC=iC; vL=vec3(dot(uSun,r*cs+o*sn),dot(uSun,-r*sn+o*cs),dot(uSun,f));",`float l=length(vU); if(l>1.4||(vD.w<1.5&&l>1.)) discard;
    if(vD.w>2.5){ float g=max(0.,exp(-l*l*4.5)-.011); float k=pow(g,7.); c=(vC.rgb*g*g*1.1+mix(vC.rgb,vec3(1.,.95,.8),.6)*k*7.)*vD.z; al=0.; } else if(vD.w>1.5){ float f=clamp(vD.x,0.,.999)*63., i=floor(f); vec2 u=vec2(vU.x,-vU.y)*.49+.5; vec4 a=texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+u)*.125), b=texture2D(uB,(vec2(mod(i+1.,8.),floor((i+1.)/8.+.001))+u)*.125), t=mix(a,b,f-i); if(t.a<.01) discard; float g=t.g; c=mix(vec3(.05,.042,.036),vec3(.16,.15,.14),smoothstep(.2,.9,vD.x))*(SC*pow(t.r,1.35)*.62+vec3(.36,.47,.66)*t.b*.8)+vec3(pow(g,1.5)*11.,pow(g,2.1)*6.4,pow(g,3.8)*3.); al=t.a*vD.z; c=air(c,vP); }
    else { float n=ns(vec3(vU*1.9+vD.y*7.,vD.x*2.+vD.y))*.62+ns(vec3(vU*4.7+vD.y*3.,vD.x*3.))*.38; if(vD.w>.5){ float y=l; al=smoothstep(.12,.8,(1.-l)*1.1+(n-.5)*1.5)*vD.z; vec3 h=mix(vec3(3.2,.42,.04),vec3(9.,4.6,1.3),smoothstep(.35,.95,al*(1.2-vD.x*.8))); c=h*al; al*=.55; c/=max(al,.01); }
      else { al=smoothstep(.10,.78,(1.-l)*1.15+(n-.5)*1.05)*vD.z; if(al<.008) discard; vec3 nn=normalize(vec3(vU*1.1+(n-.5)*1.3,sqrt(max(0.,1.-l*l))+.25)); float d=clamp(dot(nn,vL)*.6+.45,0.,1.); c=vC.rgb*(SC*d*.55+vec3(.36,.47,.66)*.8)+vec3(1.4,.4,.08)*vC.a*smoothstep(.45,.0,l)*n; } c=air(c,vP); }`,{blend:Un,vdef:"attribute vec4 iP,iD,iC; uniform vec3 uSun;",def:"uniform sampler2D uB;",u:{uB:{value:e}},end:"gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(1.))*(vD.w>2.5?1.:gl_FragColor.a);"}));h.frustumCulled=!1,h.renderOrder=6,i.add(h);let u=[],f=t?70:140,c=new Rn,o=new Yi(1,.06,.6).toNonIndexed();c.setAttribute("position",o.attributes.position),c.setAttribute("nor",o.attributes.normal);let x={};for(let I of["r0","r1","r2"])x[I]=new pn(new Float32Array(f*4),4),x[I].setUsage(Gn),c.setAttribute(I,x[I]);c.instanceCount=0;let d=new at(c,It("varying vec3 vN;","vec4 q=vec4(position,1.); vP=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); vN=vec3(dot(r0.xyz,nor),dot(r1.xyz,nor),dot(r2.xyz,nor));","c=air(lit(vP,normalize(vN),vec3(.07,.075,.07),.4,vec3(.25),1.,1.),vP);",{vdef:"attribute vec3 nor; attribute vec4 r0,r1,r2;"}));d.frustumCulled=!1,i.add(d);let S=Array.from({length:f},()=>({t:0,p:Z(),v:Z(),q:new Et,a:Z(),w:0,s:1,hot:0})),v=0,p=t?12:22,_=t?40:64,b=new Xt,g=new hn(new Float32Array(p*_*2*3),3),y=new hn(new Float32Array(p*_*2*3),3),M=new hn(new Float32Array(p*_*2*4),4),m=new hn(new Float32Array(p*_*2*3),3),w=[];for(let I=0;I<p;I++)for(let R=0;R+1<_;R++){let O=(I*_+R)*2;w.push(O,O+1,O+2,O+2,O+1,O+3)}for(let[I,R]of[["position",g],["dir",y],["rd",M],["rc",m]])R.setUsage(Gn),b.setAttribute(I,R);b.setIndex(w);let C=new at(b,It("varying vec4 vD; varying vec3 vC;","vec3 q=position-uO; vec3 s=cross(normalize(dir),-normalize(q)); s/=max(length(s),.12); vP=q+s*rd.x*rd.y; vD=rd; vC=rc;","float n=ns(vec3(vD.x*1.6,vD.w*.09,1.))*.6+ns(vec3(vD.x*3.7,vD.w*.23,5.))*.4; float e=1.-abs(vD.x); al=smoothstep(.02,.75,e+(n-.5)*.95)*vD.z*smoothstep(5.,45.,length(vP)); if(al<.006) discard; float d=clamp(.55-vD.x*.0+(n-.5)*.7,0.,1.); c=vC*(SC*d*.6+vec3(.36,.47,.66)*.75); c=air(c,vP);",{side:Gt,blend:Un,vdef:"attribute vec3 dir,rc; attribute vec4 rd;",end:ms}));C.frustumCulled=!1,C.renderOrder=5,i.add(C);let T=Array.from({length:p},()=>({on:!1,k:[],used:!1,age:0})),U=t?34:60,D=Pi(U,{iS:4}),F={uV:{value:Z()},uK:{value:0}},H=new at(D.g,It("varying vec2 vU; varying float vA;","vec3 o=mod(iS.xyz*90.-uO,90.)-45.; vec3 d=normalize(uV+vec3(0.,0.,.001)); float L=length(uV)*.028; vec3 s=normalize(cross(d,-normalize(o+d*.01))); vP=o+d*(position.y*L)+s*position.x*(.010+.0011*length(o)); vU=position.xy*2.; float r=length(o); vA=smoothstep(4.,11.,r)*smoothstep(44.,26.,r)*iS.w*uK;","al=vA*(1.-vU.x*vU.x)*(1.-abs(vU.y)); if(al<.004) discard; c=vec3(.95,.97,1.);",{blend:En,vdef:"attribute vec4 iS; uniform vec3 uV; uniform float uK;",u:F}));for(let I=0;I<U;I++)D.iS.setXYZW(I,Math.random(),Math.random(),Math.random(),V(.15,.5));D.g.instanceCount=U,H.frustumCulled=!1,H.renderOrder=4,i.add(H);let q=[];{let I=[],R=[],O=[],X=(me,_e,Ae,Fe,Be)=>{let et=Z().crossVectors(Z().subVectors(_e,me),Z().subVectors(Ae,me)).normalize();for(let st of[me,_e,Ae])I.push(st.x,st.y,st.z),R.push(et.x,et.y,et.z),O.push(...Fe)},W=(me,_e)=>{let Ae=me/18*6.2832,Fe=Math.sin(_e*1.5)*3.7*(1-.05*Math.abs(Math.sin(Ae*18/2))*_e),Be=Math.cos(_e*1.5)*2.7+5.4;return Z(Math.cos(Ae)*Fe,Be,Math.sin(Ae)*Fe)};for(let me=0;me<18;me++)for(let _e=0;_e<5;_e++){let Ae=me%3?[.78,.76,.68]:[.66,.64,.56],Fe=W(me,_e/5+.02),Be=W(me+1,_e/5+.02),et=W(me,(_e+1)/5),st=W(me+1,(_e+1)/5);X(Fe,Be,et,Ae),X(Be,st,et,Ae)}for(let me=0;me<18;me+=2){let _e=W(me,1),Ae=Z(-_e.z,0,_e.x).normalize().multiplyScalar(.018);X(_e.clone().add(Ae),_e.clone().sub(Ae),Z(me<18/2?.16:-.16,.55,0),[.6,.58,.5])}let ae=[[.21,.62,.15,0,0,0,.1],[.13,.15,.13,0,.44,0,0],[.08,.5,.09,-.12,-.52,.02,.12],[.08,.5,.09,.12,-.52,.05,-.1],[.07,.46,.07,-.23,.34,0,.35],[.07,.46,.07,.23,.34,0,-.35]];for(let[me,_e,Ae,Fe,Be,et,st]of ae){let qe=new _a(me*.8,_e,3,8).rotateZ(st).translate(Fe,Be,et).toNonIndexed(),J=qe.attributes.position;for(let Nt=0;Nt<J.count;Nt+=3)X(...[0,1,2].map(Tt=>Z(J.getX(Nt+Tt),J.getY(Nt+Tt),J.getZ(Nt+Tt))),Be>.4&&me>.1?[.12,.08,.05]:[.13,.13,.11])}let Ee=new Xt;Ee.setAttribute("position",new vt(I,3)),Ee.setAttribute("nor",new vt(R,3)),Ee.setAttribute("col",new vt(O,3));let j=It("varying vec3 vN,vC;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor; vC=col;","vec3 n=normalize(gl_FrontFacing?vN:-vN); c=lit(vP,n,vC,.8,vec3(.03),1.,1.); c+=vC*SC*max(0.,-dot(n,uSun))*.28; c=air(c,vP);",{side:Gt,vdef:"attribute vec3 nor,col;"});for(let me=0;me<8;me++){let _e=new at(Ee,j);_e.visible=!1,_e.frustumCulled=!1,i.add(_e),q.push({o:_e,t:0,p:Z(),v:Z(),s:0})}}let oe=20,N=Pi(oe,{a0:3,a1:3}),$=new at(N.g,It("varying vec2 vU; varying float vD;","float t=pow(position.y+.5,1.8); vec3 a=a0-uO,b=a1-uO, m=mix(a,b,t), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=mix(1.6,17.,sqrt(t)); vP=m+s*position.x*w*2.; vU=vec2(position.x*2.,t); vD=dot(m-a,d);","float n=ns(vec3(vU.x*1.6,vD*.045-uT*3.,1.))*.6+ns(vec3(vU.x*3.7,vD*.13-uT*8.,5.))*.4; al=smoothstep(.05,.9,1.-abs(vU.x)+(n-.5)*.7)*smoothstep(0.,.03,vU.y)*pow(1.-vU.y,1.4)*.62*smoothstep(30.,260.,length(vP)); if(al<.006) discard; c=vec3(1.35,1.38,1.42)*(.8+.35*n); c=air(c,vP);",{blend:Un,vdef:"attribute vec3 a0,a1;",end:ms}));$.frustumCulled=!1,$.renderOrder=3,i.add($);let K=0,Y=new mi,ce=Z(),Pe=Z(),Qe=new Et,ue=new _t,A=0,B={begin(){A=0,K=0},vapour(I,R){K>=oe||(N.a0.setXYZ(K,I.x,I.y,I.z),N.a1.setXYZ(K++,I.x-R.x*900,I.y-R.y*900+6,I.z-R.z*900))},flush(){N.g.instanceCount=K,$.visible=K>0,N.a0.needsUpdate=N.a1.needsUpdate=!0,K=0},wind(I,R){F.uV.value.copy(I),F.uK.value=R},tracer(I,R,O,X,G=1){A>=n||(s.a0.setXYZ(A,I.x-R.x*O,I.y-R.y*O,I.z-R.z*O),s.a1.setXYZ(A,I.x,I.y,I.z),s.tc.setXYZW(A++,X[0],X[1],X[2],G))},puff(I,R,O,X,G,W={}){u.length>=a-1&&u.splice(Math.max(0,u.findIndex(ae=>!ae.keep)),1),u.push({p:I.clone(),v:R?R.clone():Z(),s0:O,s1:X,life:G,t:0,a:W.a??.6,r:V(0,6.28),k:W.kind||0,c:W.c||[.05,.047,.045],hot:W.hot||0,up:W.up||0,drag:W.drag??.8,fix:W.fix,keep:W.keep})},glow(I,R,O,X=1,G=.07){B.puff(I,null,R,R*.6,G,{kind:3,c:O,a:X})},chunk(I,R,O,X=.4,G=18){for(let W=0;W<O;W++){let ae=S[v++%f];ae.t=V(2,5),ae.p.copy(I),ae.v.copy(R).multiplyScalar(V(.7,1)).add(ce.randomDirection().multiplyScalar(V(.2,1)*G)),ae.a.randomDirection(),ae.w=V(4,16),ae.s=X*V(.35,1.4),ae.hot=Math.random()<.2?1:0}},spark(I,R,O=3){for(let X=0;X<O;X++)B.puff(I,ce.randomDirection().multiplyScalar(V(8,26)).add(R),V(.5,1),.15,V(.1,.28),{kind:3,c:[1,.62,.2],a:.8,drag:2});B.glow(I,V(2,3.4),[1,.72,.32],.9,.06),Math.random()<.5&&B.puff(I,R,.5,V(2,3.4),.5,{c:[.16,.16,.16],a:.4})},boom(I,R,O=1){let X=Pe.copy(R).multiplyScalar(.45).clone();B.puff(I,X,17*O,30*O,2.6+O*.5,{kind:2,a:1,drag:.9}),B.puff(I,X,11*O,20*O,1.8,{kind:2,a:1,drag:1}),B.L[B.L.length-1].p.add(ce.randomDirection().multiplyScalar(5*O)),B.glow(I,95*O,[1,.66,.32],1,.16),B.glow(I,34*O,[1,.9,.7],1,.11);for(let G=0;G<6*O;G++)B.puff(I,ce.randomDirection().multiplyScalar(V(12,34)*O).add(X),V(2,4)*O,V(8,15)*O,V(2,4.2),{c:[.045,.042,.04],a:.7,hot:1,drag:1.3});for(let G=0;G<9*O;G++)B.puff(I,ce.randomDirection().multiplyScalar(V(30,75)*O).add(X),V(.45,.95),.2,V(.5,1.3),{kind:3,c:[1,.55,.15],a:.7,drag:1});B.chunk(I,R,Math.round(12*O),.9*O,34)},flak(I){B.puff(I,null,5,10,.5,{kind:1,a:.9}),B.glow(I,40,[1,.7,.4],.8,.09);for(let R=0;R<3;R++)B.puff(I,ce.randomDirection().multiplyScalar(7),6,V(16,24),V(5,8),{c:[.03,.03,.032],a:.8})},trail(I={}){let R=T.find(O=>!O.on);return R||(R=T.filter(O=>!O.used).sort((O,X)=>X.age-O.age)[0]),R?(Object.assign(R,{on:!0,used:!0,k:[],age:0,w0:I.w0??.7,w1:I.w1??9,life:I.life??9,a:I.a??.8,c:I.c||[.04,.038,.037],gap:I.gap??14,id:Math.random()*90,len:0}),R):null},lay(I,R,O=1){if(!I)return;let X=I.k[0];(!X||X.p.distanceTo(R)>I.gap)&&(X&&(I.len+=I.gap),I.k.unshift({p:R.clone(),t:0,s:I.len,a:O}),I.k.length>_-1&&I.k.pop()),I.tip=(I.tip||Z()).copy(R),I.now=O},drop(I){I&&(I.used=!1)},jump(I,R){let O=q.find(X=>X.t<=0);O&&(O.t=45,O.p.copy(I),O.v.copy(R),O.s=0,O.a=V(0,6))},clear(){for(let I of q)I.t=0;u.length=0;for(let I of T)I.on=I.used=!1,I.k.length=0;for(let I of S)I.t=0},L:u,update(I,R,O){s.g.instanceCount=A,r.visible=A>0,s.a0.needsUpdate=s.a1.needsUpdate=s.tc.needsUpdate=!0;for(let W=u.length-1;W>=0;W--){let ae=u[W];if(ae.t+=I/ae.life,ae.t>=1){u.splice(W,1);continue}ae.v.multiplyScalar(Math.exp(-ae.drag*I)),ae.v.y+=ae.up*I,ae.p.addScaledVector(ae.v,I),ae.fix&&ae.p.add(ae.fix),ae.z=ae.p.distanceToSquared(R)}u.sort((W,ae)=>ae.z-W.z);let X=0;for(let W of u){let ae=W.k===2?je(W.s0,W.s1,W.t):je(W.s0,W.s1,1-(1-W.t)**2.2),Ee=W.k===3?we((Math.sqrt(W.z)-ae*.9)/(ae*(W.life>.4?60:3)+1)):we((Math.sqrt(W.z)-ae*.15)/(ae*.6));l.iP.setXYZW(X,W.p.x,W.p.y,W.p.z,ae),l.iD.setXYZW(X,W.t,W.r,W.a*Ee*(W.k===2?Math.min(1,(1-W.t)*4):W.k===3?1-W.t:Math.min(1,W.t*9)*Math.min(1,(1-W.t)*1.6)),W.k),l.iC.setXYZW(X++,W.c[0],W.c[1],W.c[2],W.hot*Math.max(0,1-W.t*3))}l.g.instanceCount=X,h.visible=X>0,l.iP.needsUpdate=l.iD.needsUpdate=l.iC.needsUpdate=!0,X=0;for(let W of S){if(W.t<=0)continue;W.t-=I,W.v.y-=9.8*I,W.v.multiplyScalar(1-.35*I),W.p.addScaledVector(W.v,I),W.q.premultiply(Qe.setFromAxisAngle(W.a,W.w*I)),W.hot&&Math.random()<.3&&B.puff(W.p,null,.7,2.4,.8,{a:.4}),ue.compose(ce.copy(W.p).sub(R),W.q,Pe.set(W.s,W.s,W.s));let ae=ue.elements;x.r0.setXYZW(X,ae[0],ae[4],ae[8],ae[12]),x.r1.setXYZW(X,ae[1],ae[5],ae[9],ae[13]),x.r2.setXYZW(X++,ae[2],ae[6],ae[10],ae[14])}c.instanceCount=X,d.visible=X>0;for(let W in x)x[W].needsUpdate=!0;for(let W of q){if(W.o.visible=W.t>0,W.t<=0)continue;W.t-=I;let ae=we((45-W.t-.9)/.9);W.v.y-=9.8*I,W.v.multiplyScalar(Math.exp(-I*je(.25,1.7,ae))),W.p.addScaledVector(W.v,I),W.p.y<O(W.p.x,W.p.z)&&(W.t=0);let Ee=Math.sin(W.t*1.3+W.a)*.16,j=je(.12,1,ae);W.o.position.copy(W.p).sub(R),W.o.rotation.set(Ee,W.a,Ee*.7),W.o.scale.set(j,1,j)}let G=!1;T.forEach((W,ae)=>{if(!W.on){if(W.shown){for(let j=0;j<_*2;j++)M.setXYZW(ae*_*2+j,0,0,0,0);W.shown=!1,G=!0}return}W.age+=I;for(let j of W.k)j.t+=I;for(;W.k.length&&W.k[W.k.length-1].t>W.life;)W.k.pop();if(!W.k.length&&!W.used){W.on=!1;return}G=W.shown=!0;let Ee=W.k.length;for(let j=0;j<_;j++){let me=(ae*_+j)*2,_e=j===0&&W.used&&W.tip?{p:W.tip,t:0,s:W.len+(W.k[0]?W.k[0].p.distanceTo(W.tip):0),a:W.now}:W.k[Math.min(Ee-1,W.used?j-1:j)];if(!_e){M.setXYZW(me,0,0,0,0),M.setXYZW(me+1,0,0,0,0);continue}let Ae=W.k[Math.min(Ee-1,(W.used?j-1:j)+1)]||_e,Fe=W.k[Math.max(0,(W.used?j-1:j)-1)]||_e;ce.copy(Fe.p).sub(Ae.p),ce.lengthSq()<.01&&ce.copy(_e.p).sub(Ae.p),ce.lengthSq()<.01&&ce.set(0,1,0);let Be=_e.t/W.life,et=je(W.w0,W.w1,Math.sqrt(Be)),st=j>=Ee?0:W.a*_e.a*Math.min(1,(1-Be)*1.5)*(j===Ee-1?0:1);for(let qe of[0,1])g.setXYZ(me+qe,_e.p.x,_e.p.y,_e.p.z),y.setXYZ(me+qe,ce.x,ce.y,ce.z),M.setXYZW(me+qe,qe*2-1,et,st,_e.s+W.id),m.setXYZ(me+qe,W.c[0],W.c[1],W.c[2])}}),C.visible=T.some(W=>W.on),G&&(g.needsUpdate=y.needsUpdate=M.needsUpdate=m.needsUpdate=!0)}};return B}var gv=["engine","cabin","fire","gun","guntail","rocket","boom1","boom2","boom3"],vv=["start","bandits","six","kill1","kill2","kill3","wing","fighter","half","near","last","hurt","smoke","win","lose","down","again","rockets","t_start","t_half","t_near","t_last","t_hurt","t_loco","t_fuel","t_hit1","t_hit2","t_flak","t_win","t_lose","f_start","f_hit1","f_hit2","f_hit3","f_tank","f_run","p_start","p_hit1","p_hit2","p_stack","p_tank","p_last","p_win","s_start","s_half","s_near","s_last","s_big","s_land","s_hit1","s_hit2","s_win","s_lose","heavy","duel","o_jeep","o_truck","o_panz","o_rail","o_fight","o_bomb","o_done1","o_done2","i_start","i_half","i_last","i_win","i_plane","i_ship","i_hit1","i_hit2","i_up","o_gun","o_park","o_fuel","o_ship","j_start","j_sub","j_win","d_start","d_up","d_win","v_start","v_boom","v_win","w_start","w_break","w_win","r_start","r_ready","r_air","r_win","x_half"],xv=[...gv,...vv.map(i=>"radio/"+i)].map(i=>[i,fetch(`assets/${i}.mp3`).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null)]),Qi,jd=0,Ga,Zl,$l=[],ef=0,tf=0,Iu,yi,He,un,Wa,nr,ji={},Kl,Lu,Nu,nf,Wr,sf=0,rf=null,Du=0,tr,vs=(i,e,t,n,s=un)=>{let r=He.createBufferSource(),a=He.createBiquadFilter(),l=He.createGain();return r.buffer=i,r.loop=!0,t&&(r.loopStart=e,r.loopEnd=t),a.type="lowpass",a.frequency.value=6e3,l.gain.value=n,r.connect(a).connect(l).connect(s),r.start(0,e),{s:r,g:l.gain,f:a.frequency,r:r.playbackRate,stop(){try{r.stop()}catch{}}}},qr=(i,e=30)=>{let t=He.createPanner();return t.panningModel="equalpower",t.distanceModel="inverse",t.refDistance=e,t.rolloffFactor=1,t.positionX.value=i.x,t.positionY.value=i.y,t.positionZ.value=i.z,t.connect(un),t},Us=(i,e,t=1,n=un,s=0,r=0,a)=>{let l=ji[i];if(!He||!l||Du>26)return null;let h=He.createBufferSource(),u=He.createGain();if(h.buffer=l,h.playbackRate.value=t,u.gain.value=e,s){let f=He.createBiquadFilter();f.type="lowpass",f.frequency.value=s,h.connect(f).connect(u)}else h.connect(u);return u.connect(n),Du++,h.onended=()=>{Du--,u.disconnect()},h.start(0,r,a),h},Fs=(i,e=70,t=28,n=.3)=>{let s=He.currentTime,r=He.createOscillator(),a=He.createGain();r.frequency.setValueAtTime(e,s),r.frequency.exponentialRampToValueAtTime(t,s+n),a.gain.setValueAtTime(i,s),a.gain.exponentialRampToValueAtTime(.001,s+n),r.connect(a).connect(un),r.start(s),r.stop(s+n)},ai=(i,e,t,n,s,r="bandpass")=>{let a=He.currentTime,l=He.createBufferSource(),h=He.createBiquadFilter(),u=He.createGain();l.buffer=nr,h.type=r,h.frequency.setValueAtTime(e,a),h.frequency.exponentialRampToValueAtTime(t,a+n),u.gain.setValueAtTime(s,a),u.gain.exponentialRampToValueAtTime(.001,a+n),l.connect(h).connect(u).connect(i),l.start(a,Math.random()*2),l.stop(a+n)},yv=()=>{let e=He.createBuffer(1,8192,He.sampleRate),t=e.getChannelData(0),n=0;for(let s=0;s<12;s++){let r=(s+V(-.05,.05))/12*8192,a=[1,.72,.9,.68,.95,.75,1,.66,.86,.74,.93,.7][s];for(let l=0;l<8192*.3;l++){let h=l/682.6666666666666;t[Math.floor(r+l+8192)%8192]+=a*(Math.exp(-h*2.4)*Math.sin(h*5.6+Math.exp(-h*4)*2.5)+.3*Math.exp(-h*5)*(Math.random()*2-1))}}for(let s of t)n=Math.max(n,Math.abs(s));for(let s=0;s<8192;s++)t[s]/=n;return e},Ne={get tap(){return{X:He,out:un,end:He&&Ne.last}},async start(){if(He)return He.resume();He=new AudioContext;let i=He.createDynamicsCompressor(),e=He.createDynamicsCompressor(),t=He.createGain();i.threshold.value=-12,i.ratio.value=2.5,i.attack.value=.012,i.release.value=.18,e.threshold.value=-5,e.knee.value=0,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,t.gain.value=.72,un=He.createGain(),un.gain.value=.9,un.connect(i).connect(e).connect(t).connect(He.destination),Ne.last=t;let n=(h,u,f,c=0)=>{let o=Math.floor(He.sampleRate*h),x=He.createBuffer(2,o,He.sampleRate),d=He.createConvolver(),S=He.createGain();for(let v of[0,1]){let p=x.getChannelData(v),_=0;for(let b=0;b<o;b++){let g=b/o;_+=(Math.random()*2-1-_)*(1-u*(.4+g*.6)),p[b]=b<c*He.sampleRate?0:_*(1-g)**3}}return d.buffer=x,S.gain.value=f,S.connect(d).connect(un),S};Ga=n(.22,.35,.5),Zl=n(2.6,.93,1.1,.05),Wa=He.createGain(),Wa.connect(e),nr=He.createBuffer(1,He.sampleRate*3,He.sampleRate);let s=nr.getChannelData(0);for(let h=0;h<s.length;h++)s[h]=Math.random()*2-1;tr=He.createGain(),tr.connect(un),Iu=vs(nr,0,0,0),Iu.f.value=90,yi=(h,u,f,c="sine",o=0,x=un,d)=>{let S=He.currentTime+o,v=He.createOscillator(),p=He.createGain();v.type=c,v.frequency.setValueAtTime(h,S),d&&v.frequency.exponentialRampToValueAtTime(d,S+u),p.gain.setValueAtTime(1e-4,S),p.gain.linearRampToValueAtTime(f,S+.004),p.gain.exponentialRampToValueAtTime(1e-4,S+u),v.connect(p).connect(x),v.start(S),v.stop(S+u+.02)},Nu=vs(nr,0,0,0);let r=He.createWaveShaper(),a=new Float32Array(257);for(let h=0;h<257;h++)a[h]=Math.tanh((h/128-1)*1.8);r.curve=a;let l=He.createGain();l.gain.value=.55,r.connect(l).connect(tr),Kl=vs(yv(),0,0,0,r);for(let[h,u]of xv)u.then(f=>f&&He.decodeAudioData(f.slice(0)).then(c=>{ji[h]=c,h==="cabin"&&(Lu=vs(c,.1,9.1,0,tr)),h==="engine"&&(Ne.rec=vs(c,.1,6.9,0,tr)),h==="fire"&&(nf=vs(c,.1,6.1,0))},()=>{}))},ears(i,e){if(!He)return;let t=He.listener;t.forwardX?(t.forwardX.value=i.x,t.forwardY.value=i.y,t.forwardZ.value=i.z,t.upX.value=e.x,t.upY.value=e.y,t.upZ.value=e.z):t.setOrientation(i.x,i.y,i.z,e.x,e.y,e.z)},fly(i,e,t,n,s,r=1){if(!He)return;let a=He.currentTime,l=.12;if(Kl.r.setTargetAtTime((1500+i*1500)/120*8192/He.sampleRate,a,l),Kl.g.setTargetAtTime(r*(.055+e*.085),a,l),Kl.f.setTargetAtTime(700+e*2600+i*700,a,l),Ne.rec?.g.setTargetAtTime(r*(.055+e*.055),a,l),Ne.rec?.f.setTargetAtTime(2500+e*5e3,a,l),Ne.rec?.r.setTargetAtTime(.72+i*.42,a,l),Lu?.g.setTargetAtTime(r*.13,a,l),Lu?.r.setTargetAtTime(.8+i*.35,a,l),Nu.g.setTargetAtTime(r*we((t-60)/160)**1.6*.1+r*we(Math.abs(n)-1.5,0,5)*.03,a,.1),Nu.f.setTargetAtTime(420+t*9,a,.1),nf?.g.setTargetAtTime(s*.22,a,.2),r===1&&Math.abs(n)>3.4&&a>tf){tf=a+V(.35,1.1);let h=V(95,210);yi(h,V(.12,.3),.05,"sawtooth",0,Ga,h*V(.8,1.3))}},air(i,e){if(!He)return;let t=He.currentTime;if(Iu?.g.setTargetAtTime(i*1.5,t,.05),e&&t>ef){ef=t+.85;for(let n of[0,.16])yi(720,.1,.05,"square",n)}},others(i){if(!He||!ji.engine)return;for(;$l.length<3;){let t=He.createPanner();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=38,t.rolloffFactor=1.25,t.connect(un);let n=vs(ji.engine,.1+$l.length*.4,6.9,0,t);$l.push({n:t,l:n})}let e=He.currentTime;$l.forEach(({n:t,l:n},s)=>{let r=i[s];if(n.g.setTargetAtTime(r?.75:0,e,.15),!r)return;let a=Math.hypot(r.p.x,r.p.y,r.p.z)||1;t.positionX.setTargetAtTime(r.p.x,e,.03),t.positionY.setTargetAtTime(r.p.y,e,.03),t.positionZ.setTargetAtTime(r.p.z,e,.03);let l=-(r.v.x*r.p.x+r.v.y*r.p.y+r.v.z*r.p.z)/a;n.r.setTargetAtTime((r.big?.82:1.15)*we(340/(340-we(l,-220,220)),.6,2.2),e,.06),n.f.setTargetAtTime(we(7e3-a*12,700,7e3),e,.1)})},guns(i){if(!(!He||!ji.gun)){if(i&&!Wr)Wr=[[1.12,1],[1.27,.8],[.81,.9]].map(([e,t],n)=>{let s=He.createBiquadFilter();s.type="highshelf",s.frequency.value=2600,s.gain.value=n===2?0:11,s.connect(un);let r=vs(ji.gun,.0035,.4575,0,s);return r.g.setValueAtTime(t*.92,He.currentTime),r.r.value=e,r.f.value=n===2?1500:15e3,r}),Us("gun",.9,1,Ga,0,0,.3),Fs(1.1,120,42,.16);else if(!i&&Wr){for(let e of Wr)e.g.setTargetAtTime(0,He.currentTime,.012),setTimeout(()=>e.stop(),120);Wr=null,Us("guntail",1.3,1),Us("guntail",.7,.8,Zl);for(let e=0;e<5;e++)yi(V(2600,5200),.07,.022,"triangle",.08+e*V(.03,.07),Ga)}Wr?tr.gain.setTargetAtTime(.35,He.currentTime,.03):tr.gain.setTargetAtTime(1,He.currentTime,.3)}},knock(){He&&(Fs(.85,130,48,.06),ai(Ga,5200,1800,.03,.5))},bite(){He&&(yi(1500,.035,.13,"triangle",0,un,700),ai(un,5200,2600,.03,.28))},down(){He&&(Fs(1.2,105,24,.7),yi(392,.5,.05,"triangle",.05),yi(587,.8,.05,"triangle",.16))},switch(i=!0){He&&(ai(un,i?4200:3e3,1500,.022,.5),yi(i?340:260,.045,.12,"square",.004,un,120))},hover(){He&&ai(un,3e3,2200,.014,.13)},slow(){He&&(yi(150,1.1,.16,"sine",0,un,38),ai(un,900,120,.9,.25,"lowpass"))},power(i){He&&(Fs(i?1.3:.5,i?60:90,i?130:30,.4),(i?[330,440,660]:[440,330]).forEach((e,t)=>yi(e,.35,.09,"triangle",t*.08)),i&&ai(un,500,5e3,.45,.4))},train(i,e=0){if(!He||!nr)return;if(!Qi){let n=He.createPanner();n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=55,n.rolloffFactor=1.3,n.connect(un),Qi={n,l:vs(nr,0,0,0,n)},Qi.l.f.value=900}let t=He.currentTime;if(!i||Math.hypot(i.x,i.y,i.z)>1500)return void Qi.l.g.setTargetAtTime(0,t,.2);Qi.n.positionX.setTargetAtTime(i.x,t,.03),Qi.n.positionY.setTargetAtTime(i.y,t,.03),Qi.n.positionZ.setTargetAtTime(i.z,t,.03),t>jd&&(jd=t+we(3.2/Math.max(e,1),.16,1),Qi.l.g.cancelScheduledValues(t),Qi.l.g.setTargetAtTime(1.5,t,.012),Qi.l.g.setTargetAtTime(.22,t+.06,.05))},whistle(i){if(!He)return;let e=qr(i.clone().setLength(Math.min(i.length(),260)),120);for(let[t,n]of[[0,.5],[.75,1.5]])for(let s of[415,523,622])yi(s,n,.22,"triangle",t,e,s*.97),yi(s*2,n,.05,"sine",t,e,s*1.94)},steam(i){He&&ai(qr(i,90),5200,2400,1.8,1.1,"highpass")},hit(i){if(!He)return;let e=qr(i,90);ai(e,3400,1300,.07,.7)},clang(i=1){if(He){ai(un,2600,500,.16,.9*i),Fs(.8*i,160,60,.16);for(let e of[830,1270,2110]){let t=He.currentTime,n=He.createOscillator(),s=He.createGain();n.type="triangle",n.frequency.value=e*V(.9,1.1),s.gain.setValueAtTime(.1*i,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(s).connect(un),n.start(t),n.stop(t+.3)}}},whizz(i){He&&ai(qr(i,6),2600,700,.16,.8)},rocket(){He&&(Us("rocket",1.9,.8),Us("rocket",.8,.6,Zl),Fs(1.2,150,36,.35),ai(un,1800,260,.9,.7,"lowpass"),Fs(.7,90,34,.3))},boom(i,e=1){if(!He)return;let t=Math.hypot(i.x,i.y,i.z),n=we(9e3-t*6,700,9e3),s=qr(i,130*e);setTimeout(()=>{Us(t<500?"boom3":"boom1",1.9*e,V(.72,.92),s,n),Us("boom2",1.5,V(.9,1.15),s,n);let r=He.createGain();r.gain.value=we(1.1-t/1100,.15,1),r.connect(Zl),Us("boom1",.8*e,V(.6,.75),r),t<260&&ai(s,7e3,900,.12,1.6*e,"highpass"),t<450&&Fs((1-t/450)*1.2,62,22,.8)},Math.min(900,t/700*1e3))},pass(i){if(!He||!ji.engine)return;let e=qr(i,45),t=He.createBufferSource(),n=He.createGain(),s=He.currentTime;t.buffer=ji.engine,t.playbackRate.setValueAtTime(1.75,s),t.playbackRate.exponentialRampToValueAtTime(1.05,s+.8),n.gain.setValueAtTime(.01,s),n.gain.linearRampToValueAtTime(2.2,s+.3),n.gain.exponentialRampToValueAtTime(.001,s+1.7),t.connect(n).connect(e),t.start(s,.5),t.stop(s+1.8)},say(i,e){if(!He||!ji["radio/"+i])return;let t=He.currentTime;if(t<sf&&!e)return;try{e&&rf?.stop()}catch{}let n=ji["radio/"+i],s=He.createBufferSource();s.buffer=n,s.connect(Wa),Wa.gain.value=1,ai(Wa,2400,1900,.05,.35),s.start(t+.05),sf=t+n.duration+1.2,rf=s,un.gain.setTargetAtTime(.62,t,.05),un.gain.setTargetAtTime(.9,t+n.duration,.2)},beep(i=880,e=.09,t=.16){if(!He)return;let n=He.currentTime,s=He.createOscillator(),r=He.createGain();s.frequency.value=i,r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(r).connect(un),s.start(n),s.stop(n+e)},quiet(){He?.suspend()},loud(){He?.resume()}};var af=Z(0,1,0),_v={loco:"loco",tiger:"tiger",box:"cars",fuel:"cars",flat:"cars",flak:"cars",gun:"cars"};async function xs(i,e="train.bin",t=_v,n=["loco","tiger","gun"],s=24,r=0){await ql(e);let a={};await Promise.all([...new Set(Object.values(t))].map(async o=>{a[o]=await Bn(o+".webp")}));let l="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=dm; vS=0.;",h={},u=new _t,f=Z(1,1,1),c=Z();for(let o in t)h[o]=(n.includes(o)?["","_low"]:[""]).map(x=>{let d=Ci(o+x,!0),S={};for(let p of["r0","r1","r2","dm"])S[p]=new pn(new Float32Array(s*4),4),S[p].setUsage(Gn),d.setAttribute(p,S[p]);d.instanceCount=0;let v=new at(d,It("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",l,Xl(!1),{side:Gt,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm;",def:"uniform sampler2D uA;",u:{uA:{value:a[t[o]]}}}));return v.frustumCulled=!1,v.renderOrder=-6,v.visible=!1,i.add(v),{g:d,t:S,m:v,n:0,N:s}});return{begin(){for(let o in h)for(let x of h[o])x.n=0},put(o,x,d,S,v={},p=1){c.copy(x).sub(S),f.set(p,p*(v.sy??1),p);let _=c.length()/p-r,b=h[o],g=b[_<(ln?230:480)?0:b.length-1];if(g.n>=g.N)return;u.compose(c,d,f);let y=u.elements,M=g.n++;g.t.r0.setXYZW(M,y[0],y[4],y[8],y[12]),g.t.r1.setXYZW(M,y[1],y[5],y[9],y[13]),g.t.r2.setXYZW(M,y[2],y[6],y[10],y[14]),g.t.dm.setXYZW(M,0,v.soot||0,v.flash||0,0)},end(){for(let o in h)for(let x of h[o])if(x.g.instanceCount=x.n,x.m.visible=x.n>0,x.n)for(let d in x.t)x.t[d].needsUpdate=!0}}}var of={loco:120,flak:30,box:38,fuel:22,flat:48},bv={L:"loco",F:"flak",B:"box",T:"fuel",P:"flat"},Uu=6400;function lf(i){let{G:e,me:t,fx:n,on:s,W:r,L:a,shake:l,after:h,shoot:u,fires:f}=i,c=Z(),o=Z(),x=Z(),d=Z(),S=new Et,v=new _t,p=null,_=null,b=[],g=null,y=!1,M=!1,m=0,w=0,C=0,T=0,U=()=>q.cars,D=N=>N.state==="fly",F=N=>yt[N.k].len/2,H=N=>{let $=F(N)*.62;p.spot(N.s+$,c),p.spot(N.s-$,o),N.p.copy(c).add(o).multiplyScalar(.5),N.fw.copy(c).sub(o).normalize(),v.lookAt(o.set(0,0,0),N.fw,af),N.q.setFromRotationMatrix(v),N.v>1&&N.q.multiply(S.setFromAxisAngle(o.set(0,0,1),Math.sin(e.t*3.1+N.i*1.7)*.006)),N.qi.copy(N.q).invert(),N.v2.copy(N.fw).multiplyScalar(N.v)},q={cars:[],get R(){return p},get ready(){return!!p},wrecks:()=>b,equip(N,$){p=N,_=$},get stock(){return _},get head(){return q.cars[0]},get tail(){return q.cars[q.cars.length-1]},dir(N){let $=q.cars.find(D)||q.cars[0];return N.copy($.fw).setY(0).normalize()},start(N=!0){N&&(n.clear(),p.clean()),g&&n.drop(g),b=[],g=null,y=M=!1,m=0,T=0;let $=[...a().cars].map(Y=>bv[Y]),K=p.end-Uu;return q.cars=$.map((Y,ce)=>{ce&&(K-=F({k:$[ce-1]})+F({k:Y})+.35);let Pe={k:Y,i:ce,s:K,v:a().rail,car:!0,big:!0,p:Z(),v2:Z(),fw:Z(),q:new Et,qi:new Et,aimq:new Et,state:"fly",wound:0,flash:0,soot:0,gun:V(2,4),burst:0,seed:V(0,9),free:!1};return H(Pe),Pe}),e.togo=Uu,q.cars},nearest(N){let $=null,K=1e9;for(let Y of q.cars)if(D(Y)){let ce=Y.p.distanceTo(N);ce<K&&(K=ce,$=Y)}return $&&{f:$,r:K}},dist(N,$){c.copy($).sub(N.p).applyQuaternion(N.qi);let K=F(N);return c.z-=we(c.z,-K,K),c.y-=we(c.y,0,4*Kt),c.length()},hurt(N,$,K){D(N)&&(N.flash=.5,N.wound+=$/(of[N.k]*a().tough),N.soot=we(N.wound*.8),N.wound>.45&&!N.burning&&(N.burning=!0,e.score+=100,N.k==="loco"&&Ne.steam?.(c.copy(N.p).sub(t.p))),N.wound>=1&&q.kill(N))},kill(N){if(!D(N))return;N.state="gone",N.burst=0,e.free||e.left--,e.kills++,e.down++,e.run=e.t-(e.lastKill??-99)<9?(e.run||1)+1:1,e.lastKill=e.t,e.score+={loco:2500,fuel:1e3,box:800,flat:1200,flak:1e3}[N.k]*Math.min(e.run,5),Ne.down(),s.pulse(.9,160);let $=N.p.distanceTo(t.p),K=o.copy(N.p).add(Z(0,3*Kt,0)).clone(),Y=N.v2.clone().multiplyScalar(.5),ce={fuel:4.4,box:3.6,loco:3.6,flat:2.6,flak:2.3}[N.k];if($<700&&(N.k==="fuel"||N.k==="loco"||!e.left&&!e.free)&&(e.slow=Math.max(e.slow||0,e.left||e.free?.55:1.6)),n.boom(K,Y,ce),Ne.boom(c.copy(K).sub(t.p),N.k==="flak"?1.1:1.7),l(K,520),p.hole(N.p,6+ce*2.4),f.push({p:N.p.clone(),t:70,n:0,k:N.k==="fuel"?1.8:1.1}),N.k==="fuel")for(let A=0;A<4;A++){let B=K.clone().addScaledVector(N.fw,V(-15,15)).add(Z(V(-8,8),V(4,24),V(-8,8)));h(.12+A*.13,()=>n.boom(B,Z(0,9,0),V(2,3.1)))}if(N.k==="box")for(let A=0;A<5;A++)h(.2+A*V(.16,.3),()=>{let B=N.p.clone().add(Z(V(-11,11),V(3,17),V(-11,11)));n.boom(B,Z(0,8,0),V(.8,1.5)),Ne.boom(c.copy(B).sub(t.p),.7),n.spark(B,Z(0,20,0),8)});if(N.k==="loco")for(let A=0;A<16;A++)n.puff(K,Z(V(-14,14),V(12,34),V(-14,14)),4,V(22,40),V(3,7),{c:[.62,.64,.66],a:.75,drag:1.1});let Pe=(A,B,I=0)=>{let R=Math.random()<.5?-1:1;b.push({k:A,p:N.p.clone().add(Z(0,I,0)),q:N.q.clone(),v:N.v2.clone().multiplyScalar(.8).add(Z(-N.fw.z,0,N.fw.x).multiplyScalar(R*V(2,6))).add(Z(0,B,0)),ax:N.fw.clone(),w:R*V(.8,2),rest:!1,h:(A==="gun"||A==="tiger"?.3:1.1)*Kt,t:0})};Pe(N.k,N.k==="loco"?3.5:V(8,14)),N.k==="flat"&&Pe("tiger",V(11,17),1.6*Kt),N.k==="flak"&&Pe("gun",V(16,24),1.6*Kt);let Qe={fuel:.7,box:.5,loco:.25,flat:.15,flak:.2}[N.k];for(let A of q.cars)if(D(A)&&Math.abs(A.i-N.i)<=1){let B=Math.min(Qe*(A.k==="loco"?.4:1),N.k==="fuel"?1:.92-A.wound)*of[A.k]*a().tough;B>0&&h(.28,()=>q.hurt(A,B,N.p))}let ue=q.cars[N.i+1];ue&&(ue.free=!0),N.k==="loco"?(e.free||(e.stopped=!0),q.halt=e.t,g&&(n.drop(g),g=null),s.shout(e.left||e.free?"\u05D4\u05E7\u05D8\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3! \u05D4\u05E8\u05DB\u05D1\u05EA \u05E0\u05E2\u05E6\u05E8\u05EA":"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!",2.4,"#ffd45e"),Ne.say("t_loco",!0)):(s.shout(!e.left&&!e.free?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!":{fuel:"\u05DE\u05DB\u05DC\u05D9\u05EA \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D4!",box:"\u05E7\u05E8\u05D5\u05DF \u05EA\u05D7\u05DE\u05D5\u05E9\u05EA \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!",flat:"\u05D8\u05E0\u05E7 \u05D4\u05D5\u05E9\u05DE\u05D3!",flak:"\u05EA\u05D5\u05EA\u05D7 \u05E0\u05F4\u05DE \u05D4\u05D5\u05E9\u05DE\u05D3!"}[N.k]+(e.free?"":` \u05E0\u05E9\u05D0\u05E8\u05D5 ${e.left}`),1.9,"#ffd45e"),e.left===1&&!e.free?Ne.say("t_last",!0):(e.left||e.free)&&Ne.say(N.k==="fuel"?"t_fuel":N.k==="flak"?"t_flak":m++%2?"t_hit2":"t_hit1")),e.run>1&&(e.left||e.free)&&h(.7,()=>s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][e.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.2,"#ff8a4a"))},update(N,$){C-=N;let K=q.cars[0];for(let Y of q.cars){if(!D(Y))continue;Y.flash=Math.max(0,Y.flash-N*5);let ce=q.cars[Y.i-1];Y.i?!Y.free&&D(ce)?(Y.s=ce.s-F(ce)-F(Y)-.35,Y.v=ce.v):(Y.v=Math.max(0,Y.v-N*3.6),Y.s+=Y.v*N,Y.v>2&&Math.random()<N*14&&n.puff(o.copy(Y.p).add(Z(V(-1.5,1.5),.3,V(-3,3))),Z(V(-3,3),V(2,6),V(-3,3)),.35,.1,.3,{kind:3,c:[1,.6,.2],a:.8})):(Y.v+=we(a().rail-Y.v,-N*4,N*1.5),Y.s+=Y.v*N),(Y.v||Y.dirty!==!1)&&(H(Y),Y.dirty=Y.v>0),Y.burning&&Math.random()<N*16&&(o.set(V(-1,1)*Kt,3.2*Kt,V(-4,4)*Kt).applyQuaternion(Y.q).add(Y.p),n.puff(o,c.set(0,V(3,6),0).addScaledVector(Y.v2,.7),1.6,4.5,V(.35,.6),{kind:1,a:1,drag:.3}),Math.random()<.4&&n.puff(o,c.set(1,6,0).addScaledVector(Y.v2,.5),2,12,3.5,{a:.55})),Y.k==="flak"&&oe(Y,N,$)}if(K&&D(K)){if(o.set(0,5.2*Kt,-9.9*Kt).applyQuaternion(K.q).add(K.p),!g&&(g=n.trail({w0:3.6,w1:56,life:28,a:1,c:[.04,.04,.043],gap:13}),g))for(let Y=30;Y>0;Y--){let ce=Y*13/Math.max(K.v,5);p.spot(K.s+9.9*Kt-Y*13,c),c.y+=7*Kt+ce*4.6,n.lay(g,c),g.k[0].t=ce}if(g){for(let Y of g.k)Y.p.y+=N*4.6,Y.p.x+=N*.8;c.copy(o).y+=2+Math.sin(e.t*9)*.25,n.lay(g,c,.85+.15*Math.sin(e.t*9))}if((w-=N)<0){w=.22,n.puff(o,c.set(V(-1,1),11,V(-1,1)).addScaledVector(K.v2,.8),.9,V(6,9),1.9,{c:[.16,.16,.165],a:.6,drag:1.2});for(let Y of[-1,1])Math.random()<.5&&n.puff(o.set(Y*1.9*Kt,.9*Kt,-8*Kt).applyQuaternion(K.q).add(K.p),c.set(Y*5,.8,0).applyQuaternion(K.q).addScaledVector(K.v2,.9),.5,3,.8,{c:[.7,.72,.74],a:.4,drag:1.6})}e.togo=Math.max(0,p.end-K.s)}if(e.mode==="fly"&&!e.closing&&!e.free&&(!y&&!e.stopped&&e.togo<Uu/2&&(y=!0,Ne.say("t_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05EA\u05D7\u05E0\u05D4",1.8)),!M&&!e.stopped&&e.togo<1300&&(M=!0,Ne.say("t_near",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DB\u05DE\u05E2\u05D8 \u05D1\u05EA\u05D7\u05E0\u05D4!",2.2,"#ff9a7a"),Ne.whistle?.(c.copy(K.p).sub(t.p))),!e.stopped&&e.togo<=5?(Ne.say("t_lose",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D2\u05D9\u05E2\u05D4 \u05DC\u05EA\u05D7\u05E0\u05D4",3,"#ff9a7a"),i.finish(!1)):e.left<=0&&i.finish(!0)),$&&C<0){for(let Y of q.cars)if(D(Y)&&(c.copy(t.p).sub(Y.p),c.y<22&&Math.hypot(c.x,c.z)<16)){C=9,e.score+=300,e.shake=Math.max(e.shake,.35),s.pulse(.8,180),s.shout("\u05DE\u05E2\u05D1\u05E8 \u05E0\u05DE\u05D5\u05DA! +300",1.2,"#7dffb0");break}}for(let Y of b){if(Y.t+=N,Y.rest)continue;Y.v.y-=9.8*1.3*N,Y.p.addScaledVector(Y.v,N),Y.q.premultiply(S.setFromAxisAngle(Y.ax,Y.w*N));let ce=r.h(Y.p.x,Y.p.z)+Y.h;Y.p.y<ce?(Y.p.y=ce,Y.v.y<-5?(n.puff(Y.p,Z(0,6,0),5,17,2.6,{c:[.24,.19,.14],a:.55}),Y.v.y*=-.22,Y.w*=.5):(Y.v.y=0,Y.w*=Math.exp(-N*5)),Y.v.x*=Math.exp(-N*2.4),Y.v.z*=Math.exp(-N*2.4),Y.v.lengthSq()<.4&&Y.t>2&&(Y.rest=!0)):Math.random()<N*14&&n.puff(Y.p,c.copy(Y.v).multiplyScalar(.6),1.4,5,.5,{kind:1,a:.9})}},draw(N){if(p){if(p.begin(),_.begin(),q.cars.length)for(let $ of q.cars){if(!D($))continue;_.put($.k,$.p,$.q,N,$,Kt),$.k==="flat"&&_.put("tiger",c.set(0,1.55*Kt,0).applyQuaternion($.q).add($.p),$.q,N,$,Kt),$.k==="flak"&&_.put("gun",c.set(0,1.5*Kt,0).applyQuaternion($.q).add($.p),$.aimq,N,$,Kt);let K=Math.atan2($.fw.x,$.fw.z);d.copy($.p),d.y-=.18,d.x+=1.6*Kt,d.z-=1.15*Kt,p.shadow(d,K,3.3*Kt,F($)+.3,.62)}for(let $ of b)_.put($.k,$.p,$.q,N,{soot:1},Kt)}},last(){_?.end()},hide(){_&&(_.begin(),_.end())}},oe=(N,$,K)=>{c.copy(t.p).sub(N.p);let Y=c.length(),ce=Math.atan2(-c.x,-c.z);if(S.setFromAxisAngle(af,ce),N.aimq.slerp(S,en($,3.2)),N.gun-=$,N.flash>0&&(N.gun=Math.max(N.gun,1.6),N.burst=0),!K||e.calm>0||Y>950||Y<90||N.gun>0)return;if(!N.burst){if(e.guns>=(e.level>1?2:1)||e.rest>0)return;N.burst=Math.round(V(8,13))}e.guns++,N.gun=.075,--N.burst<=0&&(N.burst=0,N.gun=V(3,6),e.rest=[2.2,1.5,.8][e.level]);let Pe=N.burst%2?1:-1;if(x.set(Pe*.62,3.9+(N.burst%4>1?.4:0),-2.2).multiplyScalar(Kt).applyQuaternion(N.aimq).add(N.p),u(x,N.v2,640,a().aim*1.5,.55,"flak"),N.burst===1&&Y<800&&t.p.y-N.p.y>90){o.copy(t.p).addScaledVector(t.vel,1.1).add(d.randomDirection().multiplyScalar(75));let Qe=o.clone();h(.8,()=>n.flak(Qe))}};return q}var cf=Z(0,1,0),uf=ln||cn,Jl={jeep:{hp:5,v:17,pts:300,k:.8},truck:{hp:9,v:12,pts:400,k:1.25},scout:{hp:11,v:15,pts:500,k:1},half:{hp:13,v:11,pts:600,k:1.2},panz:{hp:22,v:7,pts:1e3,k:1.6},post:{hp:12,v:0,pts:700,k:1.3}},hf=[["road",["jeep","jeep","jeep"]],["road",["scout","truck","truck","truck","half"]],["field",["panz","panz","panz"]],["road",["jeep","jeep"]],["road",["half","half","truck","truck"]],["stand",["post"]],["road",["panz","panz","panz","truck"]],["field",["half","panz","half"]],["road",["truck","truck","truck","truck"]],["stand",["post"]],["road",["jeep","scout","jeep"]]];function df(i){let{G:e,me:t,fx:n,on:s,W:r,shake:a,after:l,shoot:h,fires:u}=i,f=Z(),c=Z(),o=Z(),x=Z(),d=new Et,S=new _t,v=null,p=null,_=null,b=[],g=[],y=0,M=2,m=0,w=0,C=10,T=[],U=A=>A[Math.floor(Math.random()*A.length)],D=A=>A.state==="fly",F=(A,B,I)=>{let R=A.path,O=R.length;if(O){let X=R[O-1],G=Math.hypot(B-X.x,I-X.z);if(G<.6)return;R.push({x:B,z:I,s:X.s+G})}else R.push({x:B,z:I,s:0})},H=(A,B,I)=>{let R=v.e[B],O=R.p;for(let X=0;X<O.length;X++){let G=O[I?O.length-1-X:X];F(A,G[0],G[1])}A.at=I?R.a:R.b,A.last=B},q=A=>{let B=A.path,I=B[B.length-1],R=B[Math.max(0,B.length-2)],O=I.x-R.x,X=I.z-R.z,G=Math.hypot(O,X)||1,W=null,ae=-9;for(let Ee of v.at[A.at]){if(Ee===A.last)continue;let j=v.e[Ee],me=j.b===A.at,_e=me?j.p[j.p.length-2]:j.p[1],Ae=_e[0]-I.x,Fe=_e[1]-I.z,Be=(Ae*O+Fe*X)/(Math.hypot(Ae,Fe)||1)/G+V(0,.9)-v.h[Ee]*.13;Be>ae&&(ae=Be,W=[Ee,me])}if(!W){let Ee=v.e[A.last];W=[A.last,Ee.b===A.at]}H(A,...W)},oe=(A,B,I)=>{let R=A.path,O=A.i||0;for(;O>0&&R[O].s>B;)O--;for(;O<R.length-2&&R[O+1].s<B;)O++;A.i=O;let X=R[O],G=R[Math.min(R.length-1,O+1)],W=G.s>X.s?we((B-X.s)/(G.s-X.s)):0;return I.x=je(X.x,G.x,W),I.z=je(X.z,G.z,W),I},N=(A,B)=>Math.hypot(A-t.p.x,B-t.p.z),$=(A,B,I,R)=>{let O=null,X=1e9;for(let G=0;G<26;G++){let W=U(A),[ae,Ee]=B(W),j=N(ae,Ee),me=j<I?(I-j)*4:j>R?j-R:0;for(let _e of b)_e.men[0]&&(me+=Math.max(0,330-Math.hypot(_e.men[0].p.x-ae,_e.men[0].p.z-Ee)));me<X&&(X=me,O=W)}return O},K=(A,B)=>{let[I,R]=hf[y++%hf.length],O={kind:I,v:0,s:0,men:[],t:0,gap:0,quick:0,seed:V(0,9)};if(I==="road"){let X=$(v.long,W=>v.e[W].p[0],A,B);O.path=[],H(O,X,Math.random()<.5),O.gap=R[0]==="jeep"?19:25;let G=R.length*O.gap+60;for(let W=0;W<40&&O.path[O.path.length-1].s<G;W++)q(O);O.s=R.length*O.gap}else if(I==="field"){let X=$(v.f,G=>G,A,B);O.f=X,O.len=Math.hypot(X[2]-X[0],X[3]-X[1]),O.way=1,O.s=V(.1,.6)*O.len,O.fw=Z((X[2]-X[0])/O.len,0,(X[3]-X[1])/O.len)}else O.c=$(v.s,X=>X,A,B);O.top=Math.min(...R.map(X=>Jl[X].v)),R.forEach((X,G)=>{let W={k:X,i:G,g:O,car:!0,ground:!0,big:!1,p:Z(),v:Z(),v2:Z(),fw:Z(0,0,-1),q:new Et,qi:new Et,aimq:new Et,state:"fly",wound:0,flash:0,soot:0,off:0,gun:V(1,5),burst:0,seed:V(0,9)};O.men.push(W),e.foes.push(W)}),b.push(O),O.v=O.top;for(let X of O.men)ce(X,1)},Y=(A,B)=>{let I=(yt[A.k].len||6)*.36;f.copy(A.p).addScaledVector(A.fw,I),f.y=r.h(f.x,f.z),c.copy(A.p).addScaledVector(A.fw,-I),c.y=r.h(c.x,c.z),A.p.y=(f.y+c.y)/2+.06+(_?.G.visible?.1:0),S.lookAt(o.set(0,0,0),x.copy(f).sub(c),cf),d.setFromRotationMatrix(S),A.q.slerp(d,B),A.g.v>2&&A.q.multiply(d.setFromAxisAngle(o.set(1,0,0),Math.sin(e.t*9+A.seed)*.012)),A.qi.copy(A.q).invert()},ce=(A,B)=>{let I=A.g;if(I.kind==="road"){let R=I.s-A.i*I.gap;oe(I,R+2.5,f);let O=f.x,X=f.z;oe(I,R-2.5,f);let G=O-f.x,W=X-f.z,ae=Math.hypot(G,W)||1;A.off=je(A.off,1.9+(I.quick>0&&A.k==="jeep"?Math.sin(e.t*1.9+A.seed)*3.4:0),en(B,2));let Ee=(O+f.x)/2-W/ae*A.off,j=(X+f.z)/2+G/ae*A.off;B<1&&B>0?(x.set(Ee-A.p.x,0,j-A.p.z),x.lengthSq()>1e-5&&A.fw.lerp(x.normalize(),en(B,8)).normalize()):A.fw.set(G/ae,0,W/ae),A.p.x=Ee,A.p.z=j}else if(I.kind==="field"){let R=(A.i-(I.men.length-1)/2)*19;A.p.set(I.f[0]+I.fw.x*I.s-I.fw.z*R,0,I.f[1]+I.fw.z*I.s+I.fw.x*R),A.fw.lerp(x.copy(I.fw).multiplyScalar(I.way),B>=1?1:en(B,.9)),A.fw.lengthSq()<.01&&A.fw.set(-I.fw.z,0,I.fw.x),A.fw.normalize()}else A.p.set(I.c[0],0,I.c[1]);A.v2.copy(A.fw).multiplyScalar(I.kind==="stand"?0:I.v),A.v.copy(A.v2),Y(A,B>=1?1:en(B,7))},Pe={equip(A,B,I){v=A,p=B,_=I,v.at=v.n.map(()=>[]),v.e=v.e.map((R,O)=>{let X=[];for(let G=2;G<R.length;G+=2)X.push([R[G],R[G+1]]);return v.at[R[0]].push(O),v.at[R[1]].push(O),{a:R[0],b:R[1],p:X}}),v.long=v.e.map((R,O)=>O).filter(R=>v.e[R].p.reduce((O,X,G,W)=>G?O+Math.hypot(X[0]-W[G-1][0],X[1]-W[G-1][1]):0,0)>90&&v.h[R]<3)},get ready(){return!!v},get groups(){return b},get hulks(){return g},start(){b=[],g=[],y=0,w=0,C=10,M=2,m=6,T=[];for(let A=0;A<(uf?9:11);A++)K(A<4?420:800,A<4?900:2300);for(let A=0;A<4;A++){let B=$(v.s,I=>I,900,2600);u.push({p:Z(B[0],r.h(B[0],B[1])+2,B[1]),t:1e9,n:V(0,1),k:V(.5,.9)})}},dist(A,B){f.copy(B).sub(A.p).applyQuaternion(A.qi);let I=yt[A.k].len/2;return f.z-=we(f.z,-I,I),f.y-=we(f.y,0,3),f.length()},hurt(A,B){D(A)&&(A.flash=.5,A.wound+=B/Jl[A.k].hp,A.soot=we(A.wound*.7),A.g.quick=7,A.wound>.5&&!A.burning&&(A.burning=!0),A.wound>=1&&Pe.kill(A))},kill(A){if(!D(A))return;let B=Jl[A.k];A.state="gone",e.kills++,e.down++,e.run=e.t-(e.lastKill??-99)<6?(e.run||1)+1:1,e.lastKill=e.t,e.score+=B.pts*Math.min(e.run,8),Ne.down(),s.pulse(.9,140);let I=A.p.distanceTo(t.p),R=A.p.clone().add(Z(0,2,0)),O=A.v2.clone().multiplyScalar(.5);if(n.boom(R,O,B.k*1.5),Ne.boom(f.copy(R).sub(t.p),A.k==="panz"?1.6:1.2),a(R,260),_.hole(A.p,4+B.k*3),u.push({p:A.p.clone(),t:40,n:0,k:.34*B.k}),A.k==="truck"&&Math.random()<.6)for(let W=0;W<4;W++)l(.15+W*V(.12,.25),()=>{let ae=A.p.clone().add(Z(V(-5,5),V(2,9),V(-5,5)));n.boom(ae,Z(0,7,0),V(.6,1.3)),Ne.boom(f.copy(ae).sub(t.p),.7)});I<420&&(A.k==="panz"||e.run===3)&&(e.slow=Math.max(e.slow||0,.4));let X=Math.random()<.5?-1:1,G=A.k==="panz"?V(3,6):A.k==="post"?V(12,18):V(8,15);g.push({k:A.k,p:A.p.clone(),q:A.q.clone(),v:A.v2.clone().multiplyScalar(.9).add(Z(-A.fw.z,0,A.fw.x).multiplyScalar(X*V(1,5))).add(Z(0,G,0)),ax:Math.random()<.6?A.fw.clone():Z(-A.fw.z,0,A.fw.x),w:X*V(1.4,3.4)*(A.k==="panz"?.3:1),rest:!1,t:0}),g.length>(uf?12:20)&&g.shift();for(let W of A.g.men)D(W)&&W.p.distanceTo(A.p)<13&&l(.2,()=>Pe.hurt(W,Jl[A.k].k*4)),W.g.quick=9;e.run>1?s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][e.run]||`${e.run} \u05D1\u05E8\u05E6\u05E3!`,1.1,"#ff8a4a"):e.kills>=C&&(s.shout(`${C} \u05DE\u05D8\u05E8\u05D5\u05EA!`,1.8,"#ffd45e"),C+=C<50?10:25),m<0&&(m=7,Ne.say(A.k==="panz"?"f_tank":U(["f_hit1","f_hit2","f_hit3"])))},update(A,B){m-=A;for(let I=b.length-1;I>=0;I--){let R=b[I],O=R.men.filter(D);R.t+=A,R.quick-=A;let X=O[0]||R.men[0],G=N(X.p.x,X.p.z);if(!O.length||G>3300&&R.t>10){for(let ae of R.men)D(ae)&&(ae.state="gone");b.splice(I,1),K(750,1700);continue}G<460&&R.kind==="road"&&f.copy(X.p).sub(t.p).dot(t.vel)>0&&(R.quick<0&&G<330&&m<0&&X.k==="jeep"&&(m=9,Ne.say("f_run")),R.quick=Math.max(R.quick,2));let W=R.top*(R.quick>0&&R.kind==="road"?1.5:1);if(R.v+=we(W-R.v,-6*A,4*A),R.kind==="road"){R.s+=R.v*A;for(let ae=0;ae<6&&R.path[R.path.length-1].s<R.s+40;ae++)q(R);R.path.length>900&&R.path[400].s<R.s-200&&(R.path.splice(0,400),R.i=0)}else R.kind==="field"&&(R.s+=R.v*R.way*A,R.s>R.len&&(R.way=-1),R.s<0&&(R.way=1));for(let ae of O){ae.flash=Math.max(0,ae.flash-A*5),ce(ae,A);let Ee=ae.p.distanceToSquared(t.p)<81e4;if(Ee&&R.v>3&&R.kind!=="stand"&&Math.random()<A*(ae.k==="panz"||R.quick>0?7:3)&&n.puff(c.copy(ae.p).addScaledVector(ae.fw,-yt[ae.k].len*.45).add(Z(V(-1,1),.5,V(-1,1))),Z(V(-1,1),1.6,V(-1,1)),1.1,V(5,8),V(1.4,2.4),{c:[.34,.28,.2],a:.34,drag:1}),ae.burning&&Math.random()<A*12&&n.puff(c.copy(ae.p).add(Z(V(-1,1),2.4,V(-1,1))),f.set(0,5,0).addScaledVector(ae.v2,.6),1.1,3.4,.45,{kind:1,a:1,drag:.3}),ae.k==="post")ue(ae,A,B);else if(ae.k==="panz"&&(ae.gun-=A)<0&&R.kind==="field"&&(ae.gun=V(4,9),f.set(0,3,-7.2).multiplyScalar(ri).applyQuaternion(ae.q).add(ae.p),Ee||ae.p.distanceToSquared(t.p)<4e6)){n.boom(f.clone(),ae.fw.clone().multiplyScalar(14),.42),Ne.boom(c.copy(f).sub(t.p),.5);let j=ae.p.clone().addScaledVector(ae.fw,V(300,420)).add(Z(V(-50,50),0,V(-50,50)));l(.7,()=>Qe(j,.8))}}}if((M-=A)<0){M=V(1.2,4);let I=$(v.s,R=>R,350,1500);Qe(Z(I[0]+V(-20,20),0,I[1]+V(-20,20)),V(.8,1.4))}for(let I of g){if(I.t+=A,I.rest)continue;I.v.y-=13*A,I.p.addScaledVector(I.v,A),I.q.premultiply(d.setFromAxisAngle(I.ax,I.w*A));let R=r.h(I.p.x,I.p.z)+.3;I.p.y<R?(I.p.y=R,I.v.y<-5?(n.puff(I.p,Z(0,5,0),3,11,2,{c:[.24,.19,.14],a:.5}),I.v.y*=-.25,I.w*=.5):(I.v.y=0,I.w*=Math.exp(-A*6)),I.v.x*=Math.exp(-A*2.4),I.v.z*=Math.exp(-A*2.4),I.v.lengthSq()<.4&&I.t>2&&(I.rest=!0)):Math.random()<A*14&&n.puff(I.p,f.copy(I.v).multiplyScalar(.6),1,3.6,.5,{kind:1,a:.9})}},draw(A,B){let I=(R,O,X)=>{x.copy(R.p),x.y+=.12,x.x+=.9,x.z-=.65,_.shadow(x,Math.atan2(R.fw.x,R.fw.z),X,O,.6)};for(let R of b)for(let O of R.men){if(!D(O))continue;let X=O.p.distanceToSquared(A);X>9e6||(O.k==="post"?B.put("gun",O.p,O.aimq,A,O,ri):O.k==="panz"?B.put("tiger",O.p,O.q,A,O,ri):p.put(O.k,O.p,O.q,A,O,ri),X<17e5&&I(O,yt[O.k].len/2+.3,(O.k==="panz"?2.4:1.7)*ri))}for(let R of g)R.k==="post"?B.put("gun",R.p,R.q,A,{soot:1},ri):R.k==="panz"?B.put("tiger",R.p,R.q,A,{soot:1},ri):p.put(R.k,R.p,R.q,A,{soot:1},ri)},begin(){p?.begin()},last(){p?.end()},hide(){b=[],g=[],p&&(p.begin(),p.end())}},Qe=(A,B)=>{A.y=r.h(A.x,A.z)+1,n.boom(A,Z(0,6,0),B),Ne.boom(f.copy(A).sub(t.p),.6*B),i.dirt(A,6,.7*B),_.hole(A,4*B)},ue=(A,B,I)=>{f.copy(t.p).sub(A.p);let R=f.length();if(d.setFromAxisAngle(cf,Math.atan2(-f.x,-f.z)),A.aimq.slerp(d,en(B,3)),A.gun-=B,!I||R>1300||R<70||A.gun>0)return;A.burst||(A.burst=Math.round(V(7,13))),A.gun=.085,--A.burst<=0&&(A.burst=0,A.gun=V(2.5,6));let O=A.burst%2?1:-1;o.set(O*.62,2.4+(A.burst%4>1?.4:0),-2.2).multiplyScalar(ri).applyQuaternion(A.aimq).add(A.p),h(o,Z(),640,7,0,"flak")};return Pe}var ku=Z(0,1,0);var Wt={hall:{h:[27,21.6,62],hp:130,pts:1500,k:3.4,name:"\u05D0\u05D5\u05DC\u05DD \u05D4\u05E8\u05DB\u05D1\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!"},shop:{h:[24,27,42],hp:110,pts:1200,k:3.2,name:"\u05D1\u05D9\u05EA \u05DE\u05DC\u05D0\u05DB\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!"},main:{h:[23,40,24],hp:160,pts:1800,k:3.6,name:"\u05D4\u05D1\u05E0\u05D9\u05D9\u05DF \u05D4\u05E8\u05D0\u05E9\u05D9 \u05E7\u05E8\u05E1!"},brick:{h:[10.5,27,31],hp:100,pts:1e3,k:3,name:"\u05DE\u05E4\u05E2\u05DC \u05D4\u05DC\u05D1\u05E0\u05D9\u05DD \u05E7\u05E8\u05E1!"},cool:{h:[24,58,24],hp:130,pts:1500,k:3.4,name:"\u05DE\u05D2\u05D3\u05DC \u05E7\u05D9\u05E8\u05D5\u05E8 \u05E7\u05E8\u05E1!"},stack:{h:[4,74,4],hp:55,pts:900,k:1.8,name:"\u05D0\u05E8\u05D5\u05D1\u05D4 \u05E0\u05D5\u05E4\u05DC\u05EA!"},silo:{h:[13,21,13],hp:50,pts:1e3,k:4.6,fuel:!0,name:"\u05DE\u05DB\u05DC \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},ball:{h:[17,18,10.7],hp:55,pts:1200,k:4.8,fuel:!0,name:"\u05DE\u05DB\u05DC\u05D9 \u05D2\u05D6 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D5!"},still:{h:[8,30,24],hp:90,pts:1200,k:3.4,fuel:!0,name:"\u05D1\u05D9\u05EA \u05D4\u05D6\u05D9\u05E7\u05D5\u05E7 \u05E2\u05D5\u05DC\u05D4 \u05D1\u05D0\u05E9!"},acid:{h:[5.5,22,12],hp:55,pts:900,k:3,fuel:!0,name:"\u05DE\u05DB\u05DC\u05D9 \u05D4\u05D7\u05D5\u05DE\u05E6\u05D4 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D5!"},nest:{h:[3,5,3.6],hp:30,pts:900,k:1.7,gun:[0,5.6,-3.5],name:"\u05EA\u05D5\u05EA\u05D7 \u05E0\u05F4\u05DE \u05D4\u05D5\u05E9\u05DE\u05D3!"},tank:{h:[2.8,4,6],hp:22,pts:600,k:1.7,extra:!0,name:"\u05D8\u05E0\u05E7 \u05D4\u05D5\u05E9\u05DE\u05D3!"},des:{h:[7,12,70],up:[5,27,22,-4],hp:210,pts:3e3,k:3.6,ship:!0,gun:[0,12,12],name:"\u05DE\u05E9\u05D7\u05EA\u05EA \u05D8\u05D5\u05D1\u05E2\u05EA!"},bism:{h:[17,14,118],up:[11,46,42,0],hp:400,pts:6e3,k:5,ship:!0,gun:[0,24,-20],name:"\u05D0\u05D5\u05E0\u05D9\u05D9\u05EA \u05D4\u05DE\u05E2\u05E8\u05DB\u05D4 \u05D8\u05D5\u05D1\u05E2\u05EA!"},trans:{h:[11.6,20,61],hp:150,pts:2e3,k:3.8,ship:!0,name:"\u05D0\u05D5\u05E0\u05D9\u05D9\u05EA \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D8\u05D5\u05D1\u05E2\u05EA!"},land:{h:[8,9,23],hp:48,pts:900,k:2.4,ship:!0,name:"\u05E0\u05D7\u05EA\u05EA \u05D8\u05D5\u05D1\u05E2\u05EA!"},barge:{h:[8.6,9,30],hp:52,pts:1e3,k:2.8,ship:!0,name:"\u05D3\u05D5\u05D1\u05E8\u05EA \u05D8\u05E0\u05E7\u05D9\u05DD \u05D8\u05D5\u05D1\u05E2\u05EA!"},hang:{h:[27,21,31],hp:110,pts:1500,k:3.3,name:"\u05D4\u05D0\u05E0\u05D2\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3!"},hut:{h:[10,10,22],hp:50,pts:800,k:2.2,name:"\u05E6\u05E8\u05D9\u05E3 \u05D4\u05D5\u05E9\u05DE\u05D3!"},bunk:{h:[15,11,15],hp:90,pts:1500,k:2.7,gun:[0,9,0],name:"\u05D1\u05D5\u05E0\u05E7\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3!"},ctrl:{h:[15,25,11],hp:80,pts:1500,k:2.8,name:"\u05DE\u05D2\u05D3\u05DC \u05D4\u05E4\u05D9\u05E7\u05D5\u05D7 \u05E7\u05E8\u05E1!"},radar:{h:[16,29,16],hp:50,pts:1500,k:2.4,name:"\u05D4\u05DE\u05DB\u05F4\u05DD \u05D4\u05D5\u05E9\u05DE\u05D3!"},pk_he:{h:[20,8,16],hp:30,pts:900,k:2.3,fuel:!0,name:"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D7\u05D5\u05E0\u05D4 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},pk_ju:{h:[19,8,14],hp:30,pts:900,k:2.3,fuel:!0,name:"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D7\u05D5\u05E0\u05D4 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},pk_fw:{h:[8,6,7],hp:18,pts:700,k:1.6,name:"\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D7\u05D5\u05E0\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!"},lorry:{h:[3.2,7,9],hp:12,pts:500,k:1.6,extra:!0,name:"\u05DE\u05E9\u05D0\u05D9\u05EA \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D4!"},v2:{h:[4.6,40,4.6],hp:46,pts:2e3,k:3.8,fuel:!0,name:"\u05D4\u05D8\u05D9\u05DC \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},pen:{h:[39,24,34],hp:170,pts:2500,k:3.4,name:"\u05D1\u05D5\u05E0\u05E7\u05E8 \u05D4\u05E6\u05D5\u05DC\u05DC\u05D5\u05EA \u05E7\u05E8\u05E1!"},sub:{h:[5,13,38],hp:60,pts:2e3,k:2.8,ship:!0,name:"\u05E6\u05D5\u05DC\u05DC\u05EA \u05D8\u05D5\u05D1\u05E2\u05EA!"},dam:{h:[262,78,30],hp:760,pts:9e3,k:5,name:"\u05D4\u05E1\u05DB\u05E8 \u05E0\u05E4\u05E8\u05E5!"},bridge:{h:[78,22,9],hp:60,pts:1500,k:2.6,name:"\u05D4\u05D2\u05E9\u05E8 \u05E7\u05E8\u05E1!"},tent:{h:[7.5,7,10],hp:8,pts:300,k:1.3,extra:!0,name:"\u05D0\u05D5\u05D4\u05DC \u05E2\u05E3 \u05D1\u05D0\u05D5\u05D5\u05D9\u05E8!"}},ff=1.35;for(let i of["hall","shop","main","brick","cool","stack","silo","ball","still","acid"])Wt[i].h=Wt[i].h.map(e=>e*ff);for(let i in Wt){let{h:e,up:t}=Wt[i];yt[i]={car:!0,site:!0,len:e[2]*2,span:Math.hypot(...e),mid:[0,e[1]*.5,0],hits:[[0,e[1]/2,0,e[0],e[1]/2,e[2],"body"],...t?[[0,t[1]/2,t[3],t[0],t[1]/2,t[2],"body"]]:[]]}}function Ql(i,e){let{G:t,me:n,fx:s,on:r,L:a,shake:l,after:h,shoot:u,fires:f}=i,c=Z(),o=Z(),x=Z(),d=Z(),S=new Et,v=y=>y.state==="fly",p=0,_=0,b={cars:[],wrecks:[],get head(){return b.cars.find(v)||b.cars[0]},dir:y=>y.copy(e.way),nearest(y){let M=null,m=1e9;for(let w of b.cars)if(v(w)){let C=w.p.distanceTo(y);C<m&&(m=C,M=w)}return M&&{f:M,r:m}},make(y,M={}){let m={k:y,car:!0,big:!0,site:!0,extra:Wt[y].extra,p:Z(),v2:Z(),fw:Z(0,0,-1),q:new Et,qi:new Et,aimq:new Et,state:"fly",wound:0,flash:0,soot:0,gun:V(2,5),burst:0,seed:V(0,9),...M};return b.cars.push(m),m},dist(y,M){c.copy(M).sub(y.p).applyQuaternion(y.qi);let m=Wt[y.k].h;return c.x-=we(c.x,-m[0],m[0]),c.z-=we(c.z,-m[2],m[2]),c.y-=we(c.y,0,m[1]),c.length()},hurt(y,M,m){if(v(y)){if(y.flash=.35,y.wound+=M/(Wt[y.k].hp*Math.min(e.tough||9,a().tough)),y.soot=we(y.wound*.75),M>8&&m&&y.wound<1){let w=m.clone();h(.1,()=>s.boom(w,Z(0,6,0),.8)),(y.burns||=[]).push(w.clone().sub(y.p).applyQuaternion(y.qi)),y.burns.length>4&&y.burns.shift()}y.wound>=1&&b.kill(y)}},kill(y){if(!v(y))return;let M=Wt[y.k];y.state="gone",y.burst=0,y.extra?t.tanks=(t.tanks||0)+1:t.left--,t.kills++,t.down++,t.run=t.t-(t.lastKill??-99)<9?(t.run||1)+1:1,t.lastKill=t.t,t.score+=M.pts*Math.min(t.run,5),Ne.down(),r.pulse(.9,160);let m=y.p.clone().add(Z(0,M.h[1]*.45,0)),w=m.distanceTo(n.p);s.boom(m,Z(0,6,0),M.k),Ne.boom(c.copy(m).sub(n.p),M.k>2.5?1.7:1.2),l(m,200+M.k*90),s.chunk(m,Z(0,16,0),14,2.4,34),w<900&&M.k>3&&t.left%3===0&&(t.slow=Math.max(t.slow||0,.5)),!t.left&&!y.extra&&(t.slow=1.6);let C=(T,U,D,F,H=1)=>{for(let q=0;q<T;q++)h(D+q*F,()=>{let oe=Z(V(-.8,.8)*M.h[0],V(.1,H)*M.h[1],(q/Math.max(1,T-1)*2-1)*M.h[2]*.85).applyQuaternion(y.q).add(y.p);s.boom(oe,Z(0,7,0),U*V(.8,1.25)),Ne.boom(c.copy(oe).sub(n.p),.8)})};if(M.fuel?C(5,2.3,.15,.14,1.8):M.h[2]>20&&C(M.ship?5:4,M.ship?1.9:1.7,.2,.24,.7),e.wreck(y,M,b),M.fuel){for(let T of b.cars)if(v(T)&&T!==y){let U=b.dist(T,y.p);U<42&&h(.45+U*.008,()=>b.hurt(T,Wt[T.k].hp*Math.min(e.tough||9,a().tough)*(Wt[T.k].fuel?1:.45),null))}}r.shout(!t.left&&!y.extra?e.all:M.name+(y.extra?"":` \u05E0\u05E9\u05D0\u05E8\u05D5 ${t.left}`),1.9,"#ffd45e"),t.left===1&&!y.extra?Ne.say(e.key+"_last",!0):t.left&&Ne.say(e.talk(y,p++)),t.run>1&&t.left&&h(.7,()=>r.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][t.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.2,"#ff8a4a"))},update(y,M){_-=y;for(let m of b.cars)if(v(m)){if(m.flash=Math.max(0,m.flash-y*5),e.move?.(m,y),m.burns)for(let w of m.burns)Math.random()<y*7&&(o.copy(w).applyQuaternion(m.q).add(m.p),s.puff(o,c.set(1,7,0).addScaledVector(m.v2,.6),2.2,7,V(.4,.7),{kind:1,a:1,drag:.3}),Math.random()<.3&&s.puff(o,c.set(2,9,0),3,17,3.5,{a:.55}));Wt[m.k].gun&&g(m,y,M)}if(e.live?.(y,M,b),t.mode==="fly"&&!t.closing&&t.left<=0&&i.finish(!0),M&&_<0){for(let m of b.cars)if(v(m)&&Wt[m.k].h[2]>18&&b.dist(m,n.p)<13){_=9,t.score+=300,t.shake=Math.max(t.shake,.35),r.pulse(.8,180),r.shout("\u05DE\u05E2\u05D1\u05E8 \u05E0\u05DE\u05D5\u05DA! +300",1.2,"#7dffb0");break}}}};Object.defineProperties(b,Object.getOwnPropertyDescriptors(e.own));let g=(y,M,m)=>{c.copy(n.p).sub(y.p);let w=c.length();if(S.setFromAxisAngle(ku,Math.atan2(-c.x,-c.z)),y.aimq.slerp(S,en(M,3.2)),y.gun-=M,y.flash>0&&(y.gun=Math.max(y.gun,1.6),y.burst=0),!m||t.calm>0||w>1e3||w<90||y.gun>0)return;if(!y.burst){if(t.guns>=(t.level>1&&!t.soft?2:1)||t.rest>0)return;y.burst=Math.round(V(8,13))}t.guns++,y.gun=.075,--y.burst<=0&&(y.burst=0,y.gun=V(3,6),t.rest=[2.2,1.5,.8][t.level]);let C=Wt[y.k].gun;if(x.set(...C).applyQuaternion(Wt[y.k].ship?y.q:y.aimq).add(y.p),x.x+=y.burst%2?1:-1,u(x,y.v2,640,a().aim*1.5,.55,"flak"),y.burst===1&&w<850&&n.p.y-y.p.y>80){let T=o.copy(n.p).addScaledVector(n.vel,1.1).add(d.randomDirection().multiplyScalar(75)).clone();h(.8,()=>s.flak(T))}};return b}var ks=Z(-2250,0,6775),Mv=[322,184],Sv=[["hall",-205,78,1],["hall",-205,-22,1],["shop",-52,78,1],["shop",-52,-22,1],["main",60,78,0],["brick",58,-18,1],["brick",122,82,0],["cool",246,118,0],["cool",246,34,0],["stack",118,-14,0],["stack",118,-40,0],["stack",118,-66,0],["still",172,82,0],["acid",172,14,0],["silo",168,-58,0],["silo",218,-58,0],["silo",168,-112,0],["silo",218,-112,0],["ball",278,-84,1]],wv=[[-296,146],[60,-152],[296,160],[-130,-152],[286,-152],[4,150],[-296,-140]];function pf(i){let{G:e,me:t,fx:n,W:s,fires:r}=i,a=Z(),l=new Et,h=new Et,u=null,f=null,c=null,o=null,x=[],d,S=0,v=(p,_,b,g)=>{p.p.set(ks.x+_,0,ks.z+b);let[y,,M]=Wt[p.k].h,m=g?M:y,w=g?y:M,C=1e9;for(let[T,U]of[[0,0],[-1,-1],[1,-1],[1,1],[-1,1]])C=Math.min(C,s.h(p.p.x+T*m,p.p.z+U*w));p.p.y=C,p.q.setFromAxisAngle(ku,g*Math.PI/2+0),p.qi.copy(p.q).invert(),p.turned=g};return d=Ql(i,{way:Z(1,0,.55).normalize(),key:"p",all:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E2\u05DC \u05D4\u05D5\u05E9\u05DE\u05D3!",talk:(p,_)=>p.k==="stack"?"p_stack":Wt[p.k].fuel?"p_tank":p.k==="nest"?"t_flak":["p_hit1","p_hit2"][_%2],wreck(p,_){let b=p.p,g=p.k==="nest"||p.k==="tank";if(u.hole(b,8+_.k*5),d.wrecks.push({k:p.k,p:b.clone(),q:p.q.clone(),t:0,side:Math.random()<.5?1:-1,ax:Z(V(-1,1),0,V(-1,1)).normalize(),low:_.fuel?.16:.2,turned:p.turned}),r.length<8&&!g&&r.push({p:b.clone().add(Z(0,4,0)),t:80,n:0,k:_.fuel?1.7:1.2}),!g)for(let y=0;y<12;y++)i.after(.2+y*.13,()=>{let M=Z(V(-1,1)*_.h[0],2,V(-1,1)*_.h[2]).applyQuaternion(p.q).add(b);n.puff(M,Z(V(-14,14),V(4,12),V(-14,14)),9,V(28,46),V(3,6),{c:[.42,.37,.31],a:.7,drag:1.1})})},live(p,_){for(let b of d.wrecks){if(b.k==="stack"&&b.t<3.1&&b.t+p>=3.1){for(let g=0;g<9;g++){let y=Z(b.ax.z,0,-b.ax.x).multiplyScalar(-(g/8)*70).add(b.p);y.y=s.h(y.x,y.z)+2,n.puff(y,Z(V(-9,9),V(3,9),V(-9,9)),6,V(20,32),V(3,5),{c:[.42,.36,.3],a:.7,drag:1.2})}Ne.boom(a.copy(b.p).sub(t.p),1.1),i.shake(b.p,420)}b.t+=p}if(S-=p,S<0){S=.5;for(let b of d.cars)b.state==="fly"&&(b.k==="stack"||b.k==="cool")&&n.puff(a.copy(b.p).add(Z(0,Wt[b.k].h[1]+3,0)),Z(4,7,2),b.k==="cool"?24:5,b.k==="cool"?60:34,9,b.k==="cool"?{c:[.8,.82,.84],a:.32,drag:.05}:{c:[.1,.095,.09],a:.55,drag:.05})}},own:{get R(){return u},get ready(){return!!u},equip(p,_,b,g){u=p,f=_,c=b,o=Ev(g,s,p)},start(){n.clear(),u.clean(),e.tanks=0,d.cars=[],d.wrecks=[];for(let[p,_,b,g]of Sv)v(d.make(p),_,b,g);for(let[p,_]of wv.slice(0,[4,5,7][e.level]))v(d.make("nest"),p,_,0);for(let p=0;p<12;p++)v(d.make("tank"),-262+p*19,p%2?-92:-96,0);return e.togo=0,d.cars},get part(){let p=d.cars.filter(_=>!_.extra);return p.length?Math.round(p.filter(_=>_.state==="gone").length/p.length*100):0},show(p){o&&(o.visible=p)},begin(){},draw(p){if(!u)return;u.begin(),f.begin(),c.begin();let _=(b,g,y,M)=>b==="nest"?f.put("gun",g,M.aimq||y,p,M,2):b==="tank"?f.put("tiger",g,y,p,M,1.5):c.put(b,g,y,p,M,ff);for(let b of d.cars){if(b.state!=="fly")continue;_(b.k,b.p,b.q,b);let[g,y,M]=Wt[b.k].h,m=b.turned;a.copy(b.p),a.y+=.7,a.x+=y*.42,a.z-=y*.3,u.shadow(a,0,(m?M:g)+y*.4,(m?g:M)+y*.28,.5)}for(let b of d.wrecks){let g=we(b.t/2.4),y=g*g;if(b.k==="stack"){let M=we(b.t/3.1);h.setFromAxisAngle(b.ax,M*M*M*1.54).multiply(b.q),_(b.k,b.p,h,{soot:.8})}else b.k==="nest"||b.k==="tank"?(l.setFromAxisAngle(b.ax,g*.5),_(b.k,b.p,h.copy(l).multiply(b.q),{soot:1})):(l.setFromAxisAngle(b.ax,y*.07*b.side),a.copy(b.p),a.y-=y*1.5,_(b.k,a,h.copy(l).multiply(b.q),{soot:je(.6,1,g),sy:je(1,b.low,y)}))}},last(){f?.end(),c?.end()},hide(){o&&(o.visible=!1),f&&(f.begin(),f.end()),c&&(c.begin(),c.end())}}}),d}function Ev(i,e,t){let n=new Ln,[s,r]=Mv,a=60,l=36,h=[],u=[],f=[];for(let x=0;x<=l;x++)for(let d=0;d<=a;d++){let S=(d/a*2-1)*s,v=(x/l*2-1)*r;h.push(ks.x+S,t.h(ks.x+S,ks.z+v)+.35,ks.z+v),u.push(S,v)}for(let x=0;x<l;x++)for(let d=0;d<a;d++){let S=x*(a+1)+d;f.push(S,S+a+1,S+1,S+1,S+a+1,S+a+2)}let c=new Xt;c.setAttribute("position",new vt(h,3)),c.setAttribute("uv",new vt(u,2)),c.setIndex(f);let o=new at(c,It("varying vec2 vU;","vP=position-uO; vU=uv;",`vec2 p=vU; float n=ns(vec3(p*.06,1.)), n2=ns(vec3(p*.5,3.)), n3=ns(vec3(p*2.1,5.)); vec3 t=mix(vec3(.20,.19,.17),vec3(.32,.305,.275),n*.6+n2*.4)*(.84+.3*n3); vec2 q=abs(fract(p/7.5)-.5); float fw=max(fwidth(p.x),fwidth(p.y)); t*=1.-.22*smoothstep(.47,.5,max(q.x,q.y))*smoothstep(1.4,.2,fw); float road=max(smoothstep(8.,7.,abs(p.y-28.)),max(smoothstep(6.5,5.5,abs(p.x-7.)),max(smoothstep(6.5,5.5,abs(p.x-143.)),smoothstep(6.5,5.5,abs(p.y+122.))))); t=mix(t,vec3(.085,.083,.08)*(.8+.4*n2),road*.85); { float a1=abs(fract(p.x/5.)-.5), ln=smoothstep(.06,.02,a1)*step(-112.,p.y)*step(p.y,-78.)*step(p.x,-40.); t=mix(t,vec3(.5,.48,.4),ln*.35*smoothstep(1.2,.3,fw)); } t=mix(t,vec3(.05,.045,.04),smoothstep(.62,.85,ns(vec3(p*.045,9.)))*.55); vec2 e=vec2(${s}.,${r}.)-abs(p); float ed=min(e.x,e.y)+(n2-.5)*7.; al=smoothstep(0.,6.,ed); float gr=smoothstep(26.,8.,ed)*smoothstep(.4,.6,n2*.6+n*.4); t=mix(t,vec3(.085,.105,.045),gr*.8); c=t*(SC*uSun.y*.62+vec3(.36,.47,.66)*.9); c=air(c,vP);`,{blend:En,vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*1.006,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}));return o.frustumCulled=!1,o.renderOrder=-4.8,n.add(o),n.visible=!1,i.add(n),n}var Fu=Z(600,0,3300),oi=Z(-.22,0,-.975).normalize(),qa=Z().crossVectors(oi,ku).normalize(),Xa=4700,Tv=[["bism",0,0],["des",-210,60],["des",210,90],["land",-95,190],["land",95,205],["barge",0,240],["trans",-200,330],["trans",200,350],["barge",-80,370],["land",60,395],["barge",130,500],["land",-30,510],["des",-300,480],["trans",0,640],["land",-140,570],["barge",260,600],["des",330,420],["land",90,760],["trans",-200,740],["barge",-90,840]];function mf(i){let{G:e,me:t,fx:n,on:s,W:r,L:a,fires:l}=i,h=Z(),u=Z(),f=new Et,c=new Nn(0,0,0,"YXZ"),o=Math.atan2(-oi.x,-oi.z),x=null,d=null,S=null,v,p=0,_,b,g=null,y={hole(){},clean(){},begin(){},shadow(){},spot:(w,C)=>C.copy(Fu).addScaledVector(oi,Xa),end:0},M=(w,C)=>{let T=e.t;w.p.copy(Fu).addScaledVector(oi,p-w.back).addScaledVector(qa,w.off+Math.sin(T*.11+w.seed)*7);let U=we(60/Wt[w.k].h[2],.4,2.2);w.p.y=Math.sin(T*.7+w.seed)*.35*U,c.set(Math.sin(T*.62+w.seed)*.01*U,o+Math.sin(T*.11+w.seed+1.57)*-.03,Math.sin(T*.81+w.seed*2)*.018*U),w.q.setFromEuler(c),w.qi.copy(w.q).invert(),w.fw.copy(oi),w.v2.copy(oi).multiplyScalar(w.v)};v=Ql(i,{way:oi,key:"s",all:"\u05DB\u05DC \u05D4\u05E6\u05D9 \u05D4\u05D5\u05D8\u05D1\u05E2!",talk:(w,C)=>w.k==="bism"?"s_big":w.k==="land"||w.k==="barge"?"s_land":["s_hit1","s_hit2"][C%2],move:M,wreck(w,C){v.wrecks.push({f:w,k:w.k,p:w.p.clone(),q:w.q.clone(),v:w.v2.clone(),t:0,len:w.k==="bism"?30:C.h[2]>40?20:11,roll:V(.25,.8)*(Math.random()<.5?-1:1),nose:Math.random()<.5?1:-1}),w.k==="bism"&&(Ne.say("s_big",!0),e.slow=Math.max(e.slow||0,1.1))},live(w,C){let T=a().sea;e.mode==="fly"&&(p+=T*w),e.togo=Math.max(0,Xa-p);for(let D of v.cars)D.state==="fly"&&(D.v=T);let U=v.cars;for(let D of U)D.state!=="fly"||!["des","bism","trans"].includes(D.k)||Math.random()<w*2.2&&n.puff(u.set(0,D.k==="bism"?44:24,D.k==="des"?8:2).applyQuaternion(D.q).add(D.p),h.set(3,6,1).addScaledVector(D.v2,.4),4,V(20,32),6,{c:[.07,.068,.066],a:.42,drag:.12});for(let D of v.wrecks){D.t+=w;let F=we(D.t/D.len);if(D.t>D.len+6)continue;D.v.multiplyScalar(Math.exp(-w*.25)),D.p.addScaledVector(D.v,w);let H=Wt[D.k];if(Math.random()<w*9&&F<.85&&(u.set(V(-.6,.6)*H.h[0],H.h[1]*.7,V(-.7,.7)*H.h[2]).applyQuaternion(D.q).add(D.p),u.y-F*H.h[1]>0&&(u.y-=F*H.h[1],n.puff(u,h.set(1,9,0),4,13,V(.5,.9),{kind:1,a:1,drag:.3}),n.puff(u,h.set(4,12,2),6,40,6,{a:.6,drag:.1}))),Math.random()<w*8*F&&m(u.set(V(-1,1)*H.h[0],0,V(-1,1)*H.h[2]).applyQuaternion(D.q).add(D.p),.7),D.t<D.len*.75&&Math.random()<w*.5){let q=u.set(0,4,V(-.7,.7)*H.h[2]).applyQuaternion(D.q).add(D.p).clone();n.boom(q,Z(0,6,0),V(1,1.9)),Ne.boom(h.copy(q).sub(t.p),.8)}}e.mode==="fly"&&!e.closing&&(!_&&p>Xa/2&&(_=!0,Ne.say("s_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D7\u05D5\u05E3",1.8)),!b&&e.togo<1e3&&(b=!0,Ne.say("s_near",!0),s.shout("\u05D4\u05E6\u05D9 \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D7\u05D5\u05E3!",2.2,"#ff9a7a")),e.togo<=5&&e.left>0&&(Ne.say("s_lose",!0),s.shout("\u05D4\u05E6\u05D9 \u05D4\u05D2\u05D9\u05E2 \u05DC\u05D7\u05D5\u05E3",3,"#ff9a7a"),i.finish(!1)))},own:{get R(){return y},get ready(){return!!x},equip(w,C,T){d=w,S=C,x=Bu(T,r)},foam:(...w)=>m(...w),start(){n.clear(),e.tanks=0,v.cars=[],v.wrecks=[],p=0,_=b=!1;for(let[w,C,T]of Tv.slice(0,a().ships))M(v.make(w,{off:C,back:T,v:a().sea}),0);return e.togo=Xa,v.cars},get part(){return 0},show(w){if(x&&w!==x.G.visible){x.G.visible=w;for(let C of r.lands)C.visible=!w;r.noland=w,w?(g=r.h,r.h=x.h):r.h=g}},begin(){},draw(w){if(!x)return;d.begin(),S.begin(),x.begin(w);let C=(T,U,D,F)=>{if(T==="barge")for(let H of[-19,-5,8])d.put("tiger",h.set(0,3.5,H).applyQuaternion(D).add(U),D,w,F,1.35)};for(let T of v.cars)T.state==="fly"&&(S.put(T.k,T.p,T.q,w,T),C(T.k,T.p,T.q,T),x.wake(T.p,o,Wt[T.k].h[0],Wt[T.k].h[2],1));for(let T of v.wrecks){if(T.t>T.len){x.wake(T.p,o,Wt[T.k].h[0]*2.4,Wt[T.k].h[2]*.5,we(1-(T.t-T.len)/25)*-1);continue}let U=T.t/T.len,D=U*U,F=Wt[T.k];c.set(T.nose*D*(F.h[2]>40?.34:.6),0,T.roll*Math.min(1,U*1.4)*.8),f.setFromEuler(c),u.copy(T.p),u.y-=D*(F.h[1]*.9+F.h[2]*.5);let H=f.premultiply(T.q);S.put(T.k,u,H,w,{soot:we(.5+U)}),C(T.k,u,H,{soot:1}),x.wake(T.p,o,F.h[0]*(1+U),F.h[2],(1-U)*.8)}x.end()},last(){d?.end(),S?.end()},hide(){v.show(!1),d&&(d.begin(),d.end()),S&&(S.begin(),S.end())}}});let m=(w,C=1)=>{for(let T=0;T<4;T++)n.puff(h.set(w.x+V(-3,3)*C,.5,w.z+V(-3,3)*C),Z(V(-4,4)*C,V(12,30)*C,V(-4,4)*C),2.4*C,V(9,15)*C,V(1,1.9),{c:[.75,.8,.84],a:.75,drag:1.5})};return v}var Ou=`vec2 w=vP.xz+uO.xz; float d=length(vP), t=uT; vec3 v=vP/d; float f1=smoothstep(2600.,300.,d), f2=smoothstep(700.,60.,d); float n0=ns(vec3(w*.0042,t*.03)), n1=ns(vec3(w*.021+vec2(t*.10,0.),t*.12)); vec2 s=vec2(0.); float ph=n1*5.; s+=vec2(.94,.34)*cos(dot(w,vec2(.94,.34))*.085+t*.95+ph)*.075; s+=vec2(.62,-.78)*cos(dot(w,vec2(.62,-.78))*.13+t*1.2+ph*1.4)*.06; s+=vec2(.99,-.1)*cos(dot(w,vec2(.99,-.1))*.29+t*1.8+ph*2.)*.055*f1; s+=vec2(.3,.95)*cos(dot(w,vec2(.3,.95))*.47+t*2.3+ph*2.6)*.05*f1; ${Vr?"s+=(vec2(ns(vec3(w*.8+t*.6,1.)),ns(vec3(w*.8-t*.5,7.)))-.5)*.34*f2; s+=(vec2(ns(vec3(w*.24+t*.3,3.)),ns(vec3(w*.24-t*.25,5.)))-.5)*.22*f1;":"s+=(vec2(n1,ns(vec3(w*.33-t*.3,5.)))-.5)*.26*f1;"} s*=.65+.7*n0; vec3 n=normalize(vec3(-s.x,1.,-s.y)); float nv=max(.02,-dot(n,v)), rough=mix(.30,.12,f1); float F=.02+.98*pow(1.-nv,5.)*(1.-rough*.9); vec3 r=reflect(v,n); r.y=abs(r.y)+.02; vec3 deep=mix(vec3(.010,.050,.075),vec3(.018,.095,.105),n0)*1.25+vec3(.0,.05,.05)*max(0.,s.x*2.+.1)*f1; c=mix(deep,sky(normalize(r)),clamp(F,0.,1.)); float gl=max(dot(normalize(r),uSun),0.); c+=vec3(5.,4.3,3.2)*(pow(gl,mix(70.,420.,f1))*mix(.35,1.5,f1)); vec2 cw=vec2(dot(w,vec2(.94,.34)),dot(w,vec2(-.34,.94))); float cap=smoothstep(.66,1.0,ns(vec3(cw*vec2(.16,.045)+t*.09,t*.2)))*smoothstep(3000.,400.,d); if(cap>.01){ /* torn into strands: turned and bent, so no squares show */ vec2 e=cw*vec2(.42,.17)+vec2(n1,n0)*4.+s*5.; float k1=ns(vec3(e,t*.35)), k2=ns(vec3(mat2(.80,.60,-.60,.80)*e*2.3+k1*.8,t*.5)), k3=ns(vec3(mat2(.36,.93,-.93,.36)*e*5.1+k2*.7,t*.7)); float web=1.-abs(k1*.5+k2*.32+k3*.18-.5)*8.; cap*=mix(.35,smoothstep(0.,1.,web),smoothstep(900.,250.,d)); } c=mix(c,vec3(1.05,1.1,1.15),min(cap*.9,.6)); c=air(c,vP);`;function Bu(i,e,t,n={}){let s=t||(M=>M),r=new Ln;r.visible=!1,i.add(r);let a=M=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${M},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`,l=[0,0,0],h=[],u=72,f=[40,120,350,1e3,3e3,9e3,27e3,85e3];for(let M of f)for(let m=0;m<u;m++){let w=m/u*6.28318;l.push(Math.cos(w)*M,0,Math.sin(w)*M)}for(let M=0;M<u;M++)h.push(0,1+(M+1)%u,1+M);for(let M=0;M<f.length-1;M++)for(let m=0;m<u;m++){let w=1+M*u+m,C=1+M*u+(m+1)%u;h.push(w,C,w+u,C,C+u,w+u)}let c=new Xt;c.setAttribute("position",new vt(l,3)),c.setIndex(h);let o=new at(c,It("","vP=vec3(position.x,-uO.y,position.z);",s(Ou),{vend:a("1.0006"),...n}));o.frustumCulled=!1,o.renderOrder=-5,r.add(o);let x=Fu.clone().addScaledVector(oi,Xa+90),d=(M,m)=>{let w=(q,oe)=>{let N=Math.sin(q*127.1+oe*311.7)*43758.5453;return N-Math.floor(N)},C=Math.floor(M),T=Math.floor(m),U=M-C,D=m-T,F=U*U*(3-2*U),H=D*D*(3-2*D);return je(je(w(C,T),w(C+1,T),F),je(w(C,T+1),w(C+1,T+1),F),H)},S=(M,m,w)=>{let C=we((w-M)/(m-M));return C*C*(3-2*C)},v=(M,m)=>{let w=(d(M*.0011+5,1)-.5)*520*S(250,1500,Math.abs(M)),C=m+w,T=S(500,1500,Math.abs(M));if(C<-60)return-8;let U=-2+S(-60,110,C)*6,D=S(je(110,25,T),je(420,70,T),C)*(16+34*T+d(M*.0016,m*.0016)*38);return U+D+S(300,2600,C)*d(M*7e-4+3,m*7e-4)*110},p=(M,m)=>{let w=M-x.x,C=m-x.z,T=w*oi.x+C*oi.z;return T<-400?0:Math.max(0,v(w*qa.x+C*qa.z,T))};if(!t){let M=[],m=[],w=[],C=[];for(let q=0;q<=46;q++)for(let oe=0;oe<=150;oe++){let N=oe/150*2-1,$=(N*.25+N*N*N*.75)*16e3,K=q/46,Y=-380+K*900+K*K*K*9e3,ce=v($,Y);M.push(x.x+qa.x*$+oi.x*Y,ce,x.z+qa.z*$+oi.z*Y),m.push(.5+$/12288*.96,.5+(Y-4e3)/12288*.96),w.push($,Y)}for(let q=0;q<46;q++)for(let oe=0;oe<150;oe++){let N=q*151+oe;C.push(N,N+1,N+150+1,N+1,N+150+2,N+150+1)}let D=new Xt;D.setAttribute("position",new vt(M,3)),D.setAttribute("uv",new vt(m,2)),D.setAttribute("k",new vt(w,2)),D.setIndex(C),D.computeVertexNormals();let F=e.lands[0].material.uniforms.uA.value,H=new at(D,It("varying vec2 vU,vK; varying vec3 vN;","vP=position-uO; vU=uv; vK=k; vN=normal;","vec3 w=vP+uO, n=normalize(vN); float d=length(vP), n1=ns(vec3(w.xz*.02,1.)), n2=ns(vec3(w.xz*.21,3.)); vec2 uu=abs(fract(vU*.5)*2.-1.); vec3 t=texture2D(uA,uu).rgb*vec3(1.,1.02,.95)*(.85+.3*n2); float y=w.y; vec3 sand=mix(vec3(.55,.46,.31),vec3(.66,.57,.41),n2)*(.85+.25*n1); sand*=mix(.55,1.,smoothstep(.2,2.2,y+n2)); t=mix(sand,t,smoothstep(4.5,8.,y+n1*3.)); t=mix(t,mix(vec3(.62,.60,.52),vec3(.42,.38,.29),n2),smoothstep(.86,.62,n.y)*.9); float nl=max(dot(n,uSun),0.); c=t*(vec3(.34,.42,.58)+SC*nl*.75); float surf=smoothstep(1.5,.0,abs(y-.4-.8*sin(uT*.5+n1*9.)))*smoothstep(.35,.6,n2+.2); c=mix(c,vec3(1.1,1.15,1.2),surf*.8); c=air(c,vP);",{side:Gt,vdef:"attribute vec2 k;",def:"uniform sampler2D uA;",u:{uA:{value:F}}}));H.frustumCulled=!1,H.renderOrder=-5.2,r.add(H)}let _=48,b=Pi(_,{iA:4,iB:4}),g=new at(b.g,It("varying vec2 vU; varying vec4 vB;","float W=iB.x*2.+iB.y*1.15, L=iB.y*3.6; vec2 q=vec2(position.x*2.*W,(position.y+.5)*L-iB.y*1.06); float s=sin(iA.w),k=cos(iA.w); vP=vec3(iA.x+q.x*k+q.y*s,.25,iA.z-q.x*s+q.y*k)-uO; vU=q; vB=iB;","float hx=vB.x, hz=vB.y, a=abs(vB.z), z=vU.y, x=abs(vU.x); vec3 w=vP+uO; float n=ns(vec3(w.xz*.22,uT*.5)), n2=ns(vec3(mat2(.80,.60,-.60,.80)*w.xz*.62+n*.8,uT*.9)); n2=n2*.65+.35*ns(vec3(mat2(.36,.93,-.93,.36)*w.xz*1.7+n2*.7,uT*1.3)); float f=0.; if(vB.z>0.){ float back=z+hz, arm=hx*.55+back*.30, wd=1.6+back*.05; f=smoothstep(wd*2.2,0.,abs(x-arm))*smoothstep(hz*3.6,hz*.2,back)*step(0.,back)*.95; float st=smoothstep(hx*(1.+max(0.,z-hz)*.012),hx*.3,x)*smoothstep(hz*.85,hz*1.02,z)*smoothstep(hz*2.5,hz*1.,z); f=max(f,st); f=max(f,smoothstep(hx*1.35,hx*.9,x)*step(-hz,z)*step(z,hz)*.55); } else { float r=length(vec2(vU.x/hx,(z)/hz)); f=smoothstep(1.,.2,r)*.8; } al=clamp(f*(.35+1.1*smoothstep(.3,.7,n*.6+n2*.4)),0.,1.)*a*.9; if(al<.01) discard; c=vec3(1.05,1.12,1.18); c=air(c,vP);",{blend:En,vdef:"attribute vec4 iA,iB;",side:Gt,vend:a(".9995")}));g.frustumCulled=!1,g.renderOrder=-4.9,r.add(g);let y=0;return{G:r,h:p,begin(){y=0},wake(M,m,w,C,T){y>=_||(b.iA.setXYZW(y,M.x,0,M.z,m),b.iB.setXYZW(y++,w,C,T,0))},end(){b.g.instanceCount=y,b.iA.needsUpdate=b.iB.needsUpdate=!0}}}var Av=i=>!i.car&&!i.big,gf=[{id:"jeep",n:3,name:"\u05D2\u05F3\u05D9\u05E4\u05D9\u05DD",t:"\u05DC\u05EA\u05E4\u05D5\u05E1 3 \u05D2\u05F3\u05D9\u05E4\u05D9\u05DD!",is:i=>i.k==="jeep"},{id:"truck",n:3,name:"\u05DE\u05E9\u05D0\u05D9\u05D5\u05EA",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05DE\u05E9\u05D0\u05D9\u05D5\u05EA!",is:i=>i.k==="truck"},{id:"panz",n:3,name:"\u05D8\u05E0\u05E7\u05D9\u05DD",t:"\u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 3 \u05D8\u05E0\u05E7\u05D9\u05DD!",is:i=>i.k==="panz"},{id:"rail",n:3,name:"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05E9\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA!",is:i=>i.car&&!i.ground&&!i.site},{id:"fight",n:2,name:"\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1",t:"\u05E7\u05E8\u05D1 \u05D0\u05D5\u05D5\u05D9\u05E8! \u05DC\u05D4\u05E4\u05D9\u05DC 2 \u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1!",is:Av,air:1},{id:"bomb",n:2,name:"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",t:"\u05DC\u05D4\u05E4\u05D9\u05DC 2 \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD!",is:i=>i.big&&!i.car,air:2}],Xr=(...i)=>e=>i.includes(e.k),Rv=[{id:"gun",n:2,name:"\u05EA\u05D5\u05EA\u05D7\u05D9\u05DD",t:"\u05DC\u05D4\u05E9\u05EA\u05D9\u05E7 2 \u05EA\u05D5\u05EA\u05D7\u05D9\u05DD!",is:Xr("nest","bunk")},{id:"park",n:3,name:"\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD \u05D7\u05D5\u05E0\u05D9\u05DD",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05DE\u05D8\u05D5\u05E1\u05D9\u05DD \u05E2\u05DC \u05D4\u05E7\u05E8\u05E7\u05E2!",is:Xr("pk_he","pk_ju","pk_fw")},{id:"fuel",n:2,name:"\u05DE\u05DB\u05DC\u05D9 \u05D3\u05DC\u05E7",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 2 \u05DE\u05DB\u05DC\u05D9 \u05D3\u05DC\u05E7!",is:Xr("silo")},{id:"ship",n:2,name:"\u05D0\u05D5\u05E0\u05D9\u05D5\u05EA",t:"\u05DC\u05D4\u05D8\u05D1\u05D9\u05E2 2 \u05D0\u05D5\u05E0\u05D9\u05D5\u05EA!",is:Xr("land","barge","des","trans")},{id:"panz",n:3,name:"\u05D8\u05E0\u05E7\u05D9\u05DD",t:"\u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 3 \u05D8\u05E0\u05E7\u05D9\u05DD!",is:Xr("tank")},{id:"truck",n:3,name:"\u05DE\u05E9\u05D0\u05D9\u05D5\u05EA",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05DE\u05E9\u05D0\u05D9\u05D5\u05EA!",is:Xr("lorry")},gf.find(i=>i.id==="fight")],jl={time:12,hit:2};function vf({G:i,me:e,on:t,after:n,call:s}){let r=Z(),a="",l=0,h=0,u=0,f=v=>v.state!=="gone"&&v.state!=="fall",c=v=>!!i.order&&i.order.is(v),o=()=>{i.power=1,i.heavy=jl.time,i.heat=0,i.jam=0,t.shout("\u05D0\u05E9 \u05DB\u05D1\u05D3\u05D4!",1.6,"#ffe28a"),Ne.power(!0),Ne.say("heavy",!0),t.pulse(1,220)},x=v=>{i.heavy>0||i.mode!=="fly"||(i.power=we((i.power||0)+v),i.power>=.999&&n(.9,()=>{!(i.heavy>0)&&i.mode==="fly"&&!i.falling&&o()}))},d=()=>{let v=b=>i.foes.filter(g=>f(g)&&b.is(g)&&g.p.distanceTo(e.p)<2600).length,p=(i.soft?Rv:gf).filter(b=>b.id!==a&&(b.air||v(b)>=b.n)),_=p[Math.floor(Math.random()*p.length)];if(!_){l=3;return}a=_.id,h=0,i.order=_,i.got=0,u=6,_.air&&s(_.air),t.shout(_.t,2.6,"#7dffb0"),Ne.say("o_"+_.id,!0)},S=()=>{i.order=null,i.orders++,i.score+=2500,l=7,n(.8,()=>{t.shout("\u05D4\u05E4\u05E7\u05D5\u05D3\u05D4 \u05D1\u05D5\u05E6\u05E2\u05D4!",1.7,"#7dffb0"),Ne.say(i.orders%2?"o_done1":"o_done2",!0)}),i.power=0,n(2.6,()=>{(i.free||i.soft)&&i.mode==="fly"&&!i.closing&&!(i.heavy>0)&&o()})};return{want:c,charge:x,start(){Object.assign(i,{power:0,heavy:0,order:null,got:0,orders:0,top:0,dodged:-9}),l=9,h=0,a=""},count(){for(let v of i.foes)if(!v.told&&!f(v)&&v.wound>=1){if(v.told=!0,i.top=Math.max(i.top,i.run||1),c(v)&&(h=0,++i.got>=i.order.n)){S();continue}x(v.ground||v.extra?.1:v.big?.17:.25)}},dodge(){i.t-i.dodged<2||(i.dodged=i.t,i.score+=200,x(.15),t.shout("\u05D4\u05EA\u05D7\u05DE\u05E7\u05EA!",1,"#a9dcff"))},update(v,p){i.heavy>0&&(i.heavy-=v,i.power=we(i.heavy/jl.time),i.heat=0,i.heavy<=0&&(i.heavy=i.power=0,Ne.power(!1))),!(!(i.free||i.soft)||!p||i.closing)&&(i.order?(i.order.air&&(u-=v)<0&&(u=3,i.foes.some(_=>f(_)&&c(_)&&_.p.distanceTo(e.p)<2300)||s(i.order.air)),(h+=v)>75&&(i.order=null,l=0)):(l-=v)<0&&d())}}}var zu=Z(0,1,0),ec=Math.PI,Ya=ln||cn,Cv=i=>i[Math.floor(Math.random()*i.length)],Ii=(i,e,t)=>{let n=we((t-i)/(e-i));return n*n*(3-2*n)},li=Z(600,0,1200),tc=820,nc=470,ic=[-610,-140],xf=i=>1+.09*Math.sin(2*i+1)+.06*Math.sin(3*i+.5)+.035*Math.sin(5*i+2)+.018*Math.sin(9*i),yf=`vec2 iq=(w-vec2(${li.x.toFixed(1)},${li.z.toFixed(1)}))/vec2(${tc}.,${nc}.); float ith=atan(iq.y,iq.x), ir=length(iq)/(1.+.09*sin(2.*ith+1.)+.06*sin(3.*ith+.5)+.035*sin(5.*ith+2.)+.018*sin(9.*ith));`,Hu=(i,e)=>Math.hypot(i/tc,e/nc)/xf(Math.atan2(e/nc,i/tc)),Yr=(i,e)=>{let t=(u,f)=>{let c=Math.sin(u*127.1+f*311.7)*43758.5453;return c-Math.floor(c)},n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,l=r*r*(3-2*r),h=a*a*(3-2*a);return je(je(t(n,s),t(n+1,s),l),je(t(n,s+1),t(n+1,s+1),l),h)},ir=(i,e)=>{let t=Hu(i,e);if(t>1)return-Ii(1,1.12,t)*9;let n=Math.hypot(i-ic[0],e-ic[1]),s=64*Ii(200,46,n+(Yr(i*.02,e*.02)-.5)*50*Ii(46,90,n))*Ii(1,.9,t),r=Ii(620,540,Math.abs(i))*Ii(320,270,Math.abs(e)),a=(Yr(i*.012+3,e*.012)*9+Yr(i*.04,e*.04+7)*3)*(1-r);return Ii(1,.86,t)*(6+a*Ii(.98,.8,t))+s},_f=(i,e)=>Math.max(0,ir(i-li.x,e-li.z)),Vu=[["hang",[3,3,3],[[-150,-165],[0,-165],[150,-165]]],["ctrl",[1,1,1],[[262,-140]]],["radar",[1,1,1],[ic]],["silo",[4,4,4],[[375,-115],[433,-115],[375,-172],[433,-172]]],["hut",[3,3,4],[[-265,-140],[-312,-140],[-359,-140],[-406,-140]]],["bunk",[2,2,3],[[-250,250],[215,252],[640,30]]],["pk_he",[2,2,3],[[-180,-82],[60,-82],[-60,-82]]],["pk_ju",[1,2,2],[[180,-82],[-300,-70]]],["pk_fw",[2,3,3],[[-245,62],[-205,62],[-165,62]]],["nest",[4,5,7],[[-60,112],[330,92],[-440,70],[525,-70],[130,112],[-215,-225],[470,150]]],["trans",[1,1,1],[[88,585]]]],bf=[["land",1.3],["des",1.85],["barge",.95],["land",2.35],["land",5.6],["barge",3.6],["des",4.6],["land",.35],["barge",2.9],["des",5.9]],Pv=[6,8,10],Mf=i=>[0,1,2].map(e=>i.plan.reduce((t,n)=>t+(Wt[n[0]].extra&&!n[3]?0:n[1][e]),0)+(i.nship?.[e]||0));function Sf(i,e=Xu){let{G:t,me:n,fx:s,on:r,W:a,L:l,fires:h,craft:u}=i,f=Z(),c=Z(),o=new Et,x=new Et,d=new Nn(0,0,0,"YXZ"),S=e.O,v=e.h,p=null,_=null,b=null,g=null,y=null,M=null,m,w=null,C={},T=0,U=!1,D=!1,F=null,H={hole:(A,B)=>{M?.hole(A,B),F?.hole?.(A)},clean:()=>M?.clean(),begin(){},shadow:(...A)=>M?.shadow(...A),spot:(A,B)=>B.copy(S),end:0},q=A=>A.startsWith("pk_")&&A.slice(3),oe=A=>Wt[A.k].ship,N=(A,B,I,R=0,O)=>(A.p.set(S.x+B,0,S.z+I),A.p.y=O!==void 0?O:oe(A)?0:v(A.p.x,A.p.z)+(q(A.k)?C[q(A.k)]:0),d.set(0,q(A.k)?ec+R+B*7%5*.03:R,0),A.yaw=R,A.q.setFromEuler(d),A.qi.copy(A.q).invert(),A),$=(A,B,I,R,O,X,G,W=0)=>{A.p.set(B,I,R),A.fw.set(O,W,X).normalize(),A.yaw=Math.atan2(-O,-X),d.set(Math.asin(we(A.fw.y,-1,1)),A.yaw,0),A.q.setFromEuler(d),A.qi.copy(A.q).invert(),A.v2.copy(A.fw).multiplyScalar(G)},K=A=>{let B=t.t,[I,R,O,X]=e.orbit||[1240,860,1040,740],G=A.k==="des"?I:O,W=A.k==="des"?R:X,ae=A.at+B*A.v/950;A.p.set(S.x+Math.cos(ae)*G,Math.sin(B*.7+A.seed)*.3,S.z+Math.sin(ae)*W),A.fw.set(-Math.sin(ae)*G,0,Math.cos(ae)*W).normalize(),A.yaw=Math.atan2(-A.fw.x,-A.fw.z),d.set(Math.sin(B*.62+A.seed)*.012,A.yaw,Math.sin(B*.8+A.seed*2)*.02),A.q.setFromEuler(d),A.qi.copy(A.q).invert(),A.v2.copy(A.fw).multiplyScalar(A.v)},[Y,ce,Pe]=e.road||[-410,205,860],Qe=A=>{let B=(A.s0+t.t*13)%(Pe*2),I=B>Pe,R=S.x+Y+(I?Pe*2-B:B),O=S.z+ce+(I?-6:6);$(A,R,v(R,O)+.3,O,I?-1:1,0,13)},ue=(A,B=1)=>{for(let I=0;I<4;I++)s.puff(f.set(A.x+V(-3,3)*B,A.y>9?A.y:.5,A.z+V(-3,3)*B),Z(V(-4,4)*B,V(12,30)*B,V(-4,4)*B),2.4*B,V(9,15)*B,V(1,1.9),{c:[.75,.8,.84],a:.75,drag:1.5})};return m=Ql(i,{way:Z(0,0,-1),key:"i",tough:1,all:e.words.all,talk:(A,B)=>q(A.k)?"i_plane":Wt[A.k].ship?Cv(["i_ship","s_hit1"]):Wt[A.k].fuel?"p_tank":A.k==="nest"?"t_flak":["i_hit1","i_hit2","p_hit1"][B%3],move:(A,B)=>{A.at!==void 0?K(A):A.s0!==void 0?Qe(A):F?.move&&F.move(A,B)},wreck(A,B){let I=A.p.clone(),R={k:A.k,p:I,q:A.q.clone(),v:A.v2.clone(),yaw:A.yaw||0,t:0,side:Math.random()<.5?1:-1,ax:Z(V(-1,1),0,V(-1,1)).normalize(),low:B.fuel?.16:.25,len:B.h[2]>40?18:10,nose:Math.random()<.5?1:-1,ship:B.ship,y0:B.ship?I.y:0};if(F?.wreck?.(A,B,R)||(m.wrecks.push(R),B.ship))return;H.hole(I,7+B.k*4.5);let O=B.h[0]>11;if(h.length<(Ya?6:9)&&B.k>1.8&&h.push({p:I.clone().add(Z(0,3,0)),t:80,n:0,k:B.fuel?1.7:O?1.1:.7}),O)for(let X=0;X<9;X++)i.after(.2+X*.13,()=>{let G=Z(V(-1,1)*B.h[0],2,V(-1,1)*B.h[2]).applyQuaternion(R.q).add(I);s.puff(G,Z(V(-14,14),V(4,12),V(-14,14)),8,V(22,38),V(3,5),{c:e.dust||[.5,.44,.34],a:.65,drag:1.1})})},live(A,B){!U&&B&&t.left<=t.all/2&&(U=!0,Ne.say(e.words.sHalf||"i_half",!0),r.shout(e.words.half,1.8,"#7dffb0")),T+=A;for(let I of m.cars)I.state==="fly"&&I.k==="des"&&Math.random()<A*2&&s.puff(c.set(0,24,8).applyQuaternion(I.q).add(I.p),f.set(3,6,1),4,V(20,30),6,{c:[.07,.068,.066],a:.42,drag:.12});F?.live?.(A,B);for(let I of m.wrecks){if(I.t+=A,!I.ship||I.t>I.len+6)continue;let R=Wt[I.k],O=we(I.t/I.len);if(I.v.multiplyScalar(Math.exp(-A*.25)),I.p.addScaledVector(I.v,A),c.set(V(-.6,.6)*R.h[0],R.h[1]*(.7-O),V(-.7,.7)*R.h[2]).applyQuaternion(I.q).add(I.p),c.y>I.y0&&O<.85&&Math.random()<A*9&&(s.puff(c,f.set(1,9,0),4,13,V(.5,.9),{kind:1,a:1,drag:.3}),s.puff(c,f.set(4,12,2),6,38,6,{a:.6,drag:.1})),Math.random()<A*8*O&&ue(c.setY(I.y0),.7),O<.75&&Math.random()<A*.5){let X=c.clone().setY(I.y0+5);s.boom(X,Z(0,6,0),V(1,1.7)),Ne.boom(f.copy(X).sub(n.p),.8)}}},own:{get R(){return H},get ready(){return!!M},get ex(){return F},foam:ue,core:S,D:e,words:e.words,from:e.from||[1120,-140,215],steep:e.steep,wet:A=>e.wet?e.wet(A):v(A.x,A.z)<.6,strip:e.strip&&((A,B)=>{let[I,R]=e.strip;A.p.set(S.x+I+B*70,0,S.z+R+(B?9:-9)),A.p.y=v(A.p.x,A.p.z)+5,A.v.set(1,0,0),A.sp=48,A.q.setFromAxisAngle(zu,-ec/2),A.state="roll",A.st=0,A.side=B?1:-1}),async equip(A,B,I,R,O){_=A,b=B,y=I,g=R;for(let G of["he","ju","fw"]){let W=Ci(G),ae=W.attributes.position,Ee=0;for(let j=0;j<ae.count;j++)Ee=Math.min(Ee,ae.getY(j));C[G]=-Ee*(yt[G].size||1)+.15}let X=await e.ground(O,a);p=e.sea?Bu(O,a,e.sea,e.wash?.()):null,F=e.make?.({C:i,D:e,O:S,h:v,set:N,pose:$,foam:ue,scene:O,x:X,base:C,get T(){return m},get X(){return X},get Fl(){return y}}),M=X},start(){s.clear(),H.clean(),t.tanks=0,m.cars=[],m.wrecks=[],U=!1;let A=t.soft?0:t.level;for(let[B,I,R,O]of e.plan)for(let[X,G,W,ae]of R.slice(0,I[A]))N(m.make(B,O?{...O}:{}),X,G,W,ae);if(e.ships)for(let[B,I]of e.ships.slice(0,e.nship[A]))K(m.make(B,{at:I,v:B==="des"?12:9}));for(let[B,I]of e.tanks)N(m.make("tank"),B,I);for(let B=0;B<(e.lorries??5);B++)Qe(m.make("lorry",{s0:B<3?180+B*34:1050+B*34}));return F?.start?.(A),t.togo=0,m.cars},get part(){let A=m.cars.filter(B=>!B.extra);return A.length?Math.round(A.filter(B=>B.state==="gone").length/A.length*100):0},show(A){if(!(!M||A===D)){D=A,p&&(p.G.visible=A),M.G.visible=A;for(let B of a.lands)B.visible=!A;a.noland=A,A?(w=a.h,a.h=v):a.h=w}},begin(){},draw(A){if(!M)return;_.begin(),b?.begin(),y?.begin(),g?.begin(),M.begin(),p?.begin(A);let B=(R,O,X)=>{for(let G of[-19,-5,8])_.put("tiger",f.set(0,3.5,G).applyQuaternion(O).add(R),O,A,X,1.35)},I=(R,O,X,G)=>{let W=q(R);W?u.put(W,O,X,A,{soot:G.soot,flash:G.flash,dead:G.run?void 0:[!0,!0]}):R==="nest"?_.put("gun",O,G.aimq||X,A,G,2):R==="tank"?_.put("tiger",O,X,A,G,1.5):R==="lorry"?g.put("truck",O,X,A,G,ri*1.5):M.has(R)?M.put(R,O,X,A,G):Wt[R].ship?(y.put(R,O,X,A,G),R==="barge"&&B(O,X,G)):b.put(R,O,X,A,G,1.35)};e.deco?.((R,O,X,G=0,W)=>M.put(R,f.set(S.x+O,W??v(S.x+O,S.z+X),S.z+X).clone(),x.setFromAxisAngle(zu,G),A,{})),F?.draw?.(A,I);for(let R of m.cars){if(R.state!=="fly"||R.hide)continue;let O=Wt[R.k],[X,G,W]=O.h;if(R.k==="radar"?(o.setFromAxisAngle(zu,T*.5),I(R.k,R.p,o,R)):I(R.k,R.p,R.q,R),O.ship){p?.wake(R.p,R.yaw||0,X,W,R.at===void 0?R.wake??.35:1);continue}if(R.k==="radar"||R.noshade)continue;let ae=v(R.p.x,R.p.z),Ee=R.p.y-ae;if(Ee>60)continue;if(c.copy(R.p),c.y=ae+.45,c.x+=G*.4,c.z-=G*.28,q(R.k)){c.copy(R.p),c.y=ae+.45,c.x+=1.5+Ee,c.z-=1+Ee*.7,M.shadow(c,R.yaw||0,X*1.02,W*.26,.42),M.shadow(c,R.yaw||0,X*.13,W*.95,.42);continue}let j=R.k==="lorry";M.shadow(c,j?0:R.yaw||0,(j?W:X)+G*.38,(j?X:W)+G*.26,.5)}for(let R of m.wrecks){let O=Wt[R.k];if(R.own)continue;if(R.ship){if(R.t>R.len){p?.wake(R.p,R.yaw,O.h[0]*2.4,O.h[2]*.5,-we(1-(R.t-R.len)/25));continue}let W=R.t/R.len,ae=W*W;d.set(R.nose*ae*(O.h[2]>40?.34:.6),0,R.side*Math.min(1,W*1.4)*.5),o.setFromEuler(d),c.copy(R.p),c.y-=ae*(O.h[1]*.9+O.h[2]*.5),I(R.k,c.clone(),o.premultiply(R.q).clone(),{soot:we(.5+W)}),p?.wake(R.p,R.yaw,O.h[0]*(1+W),O.h[2],(1-W)*.8);continue}let X=we(R.t/2.2),G=X*X;o.setFromAxisAngle(R.ax,R.k==="radar"||R.k==="ctrl"?G*.5:R.k==="stack"?G*1.5:O.h[0]<11?X*.35:G*.07*R.side),c.copy(R.p),O.h[0]>=11&&(c.y-=G*1.2),I(R.k,c.clone(),x.copy(o).multiply(R.q),{soot:je(.7,1,X),sy:O.h[0]>=11||R.k==="hut"?je(1,R.low,G):1})}p?.end(),M.end()},last(){for(let A of[_,b,y,g])A?.end()},hide(){m.show(!1);for(let A of[_,b,y,g])A&&(A.begin(),A.end())}}}),e.T=m,m}var sc=i=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${i},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`,es=(i,e)=>new vt(e,i),Gu=i=>{let e=new Ln;return e.visible=!1,i.add(e),{G:e,add:(t,n)=>(t.frustumCulled=!1,t.renderOrder=n,e.add(t),t)}};function Iv(i){let{G:e,add:t}=Gu(i),n=11,s=()=>(n=n*16807%2147483647)/2147483647;{let l=Ya?104:190,h=Ya?66:120,u=[],f=[];for(let o=0;o<=h;o++)for(let x=0;x<=l;x++){let d=(x/l*2-1)*990,S=(o/h*2-1)*580;u.push(li.x+d,ir(d,S),li.z+S)}for(let o=0;o<h;o++)for(let x=0;x<l;x++){let d=o*(l+1)+x;Math.max(u[d*3+1],u[d*3+4],u[(d+l+1)*3+1],u[(d+l+2)*3+1])<-7||f.push(d,d+l+1,d+1,d+1,d+l+1,d+l+2)}let c=new Xt;c.setAttribute("position",es(3,u)),c.setIndex(f),c.computeVertexNormals(),t(new at(c,It("varying vec3 vN;","vP=position-uO; vN=normal;",`vec3 w3=vP+uO, n=normalize(vN); vec2 w=w3.xz, p=w-vec2(${li.x.toFixed(1)},${li.z.toFixed(1)}); ${yf} float d=length(vP), n1=ns(vec3(w*.017,1.)), n2=ns(vec3(w*.11,3.)), n3=ns(vec3(w*.7,5.)), nf=smoothstep(1400.,150.,d);
      vec3 sand=mix(vec3(.56,.47,.32),vec3(.70,.61,.45),n2)*(.88+.2*n1+.14*(n3-.5)*nf); sand*=mix(.58,1.,smoothstep(.1,1.6,w3.y+n2*.6)); vec3 dry=mix(vec3(.27,.26,.12),vec3(.40,.35,.19),n2*.6+n3*.4), green=mix(vec3(.075,.115,.035),vec3(.15,.185,.07),n3); float gr=smoothstep(.36,.62,n1*.6+n2*.4); vec3 t=mix(dry,green,gr*.85); t=mix(sand,t,smoothstep(.93,.80,ir+(n2-.5)*.10)); vec3 rock=mix(vec3(.30,.255,.205),vec3(.48,.42,.34),ns(vec3(w3.x*.06,w3.y*.35,w3.z*.06)))*(.75+.4*n3); t=mix(t,rock,smoothstep(.90,.72,n.y));
      float fw=max(fwidth(p.x),fwidth(p.y)); float apron=smoothstep(3.,0.,max(abs(p.x)-250.,abs(p.y+92.)-42.)+(n2-.5)*4.); float link=smoothstep(2.,0.,max(min(abs(p.x+240.),abs(p.x-240.))-11.,abs(p.y+40.)-40.)); apron=max(apron,link); apron=max(apron,smoothstep(3.,0.,max(abs(p.x+205.)-62.,abs(p.y-54.)-26.)+(n2-.5)*3.)); t=mix(t,mix(vec3(.33,.315,.28),vec3(.44,.42,.375),n2)*(.85+.25*n3),apron*.93); { vec2 q=abs(fract(p/12.)-.5); t*=1.-.2*apron*smoothstep(.48,.5,max(q.x,q.y))*smoothstep(1.8,.3,fw); }
      float run=smoothstep(1.5,0.,max(abs(p.x-80.)-480.,abs(p.y)-26.)); vec3 tar=mix(vec3(.105,.103,.10),vec3(.17,.165,.155),n2*.6+n3*.4)*(1.-.35*smoothstep(9.,2.,abs(abs(p.y)-5.))*n1); t=mix(t,tar,run); float ln=smoothstep(1.+fw,.6,abs(p.y))*step(.45,fract(p.x/44.))*step(abs(p.x-80.),415.); ln=max(ln,step(abs(abs(p.x-80.)-452.),16.)*step(.5,fract(p.y/6.5))*step(abs(p.y),23.)); ln=max(ln,smoothstep(.9+fw,.4,abs(abs(p.y)-24.5))); t=mix(t,vec3(.62,.60,.54),ln*run*.75*(.6+.5*n3)); 
      float road=smoothstep(1.5,0.,max(abs(p.y-205.)-11.,abs(p.x-20.)-450.)+(n3-.5)); road=max(road,smoothstep(1.5,0.,max(abs(p.x-60.)-7.,abs(p.y-320.)-125.)+(n3-.5))); road=max(road,smoothstep(1.5,0.,max(abs(p.x+480.)-6.,abs(p.y-30.)-180.)+(n3-.5))); road=max(road,smoothstep(1.5,0.,max(abs(p.y+125.)-6.,abs(p.x+440.)-130.)+(n3-.5))); t=mix(t,vec3(.47,.40,.28)*(.8+.35*n2),road*(1.-run)*.85);
      t*=1.-.55*smoothstep(1.,.2,length((p-vec2(404.,-143.))/62.)+(n2-.5)*.5)*.7; float nl=max(dot(n,uSun),0.); c=t*(vec3(.34,.42,.58)+SC*nl*.72); float su=smoothstep(1.1,.0,abs(w3.y-.35-.5*sin(uT*.5+n1*9.)))*smoothstep(.3,.6,n2+.15); c=mix(c,vec3(1.05,1.1,1.15),su*.8); c=air(c,vP);`,{vend:sc("1.0015")})),-5.1)}let r=[...Vu.flatMap(l=>l[2]),...Array.from({length:8},(l,h)=>[-160+h*40,162])],a=(l,h)=>Math.abs(l-60)>45&&!(Math.abs(l)<600&&h>-245&&h<290)&&r.every(u=>Math.hypot(u[0]-l,u[1]-h)>(u===ic?75:95));{let l=[],h=Ya?150:330;for(let u=0;u<9e3&&l.length<h*4;u++){let f=(s()*2-1)*900,c=(s()*2-1)*520,o=Hu(f,c);if(o>.95||o<.5||!a(f,c)||Yr(f*.013+9,c*.013)<.42)continue;let x=ir(f,c);Math.abs(ir(f+6,c)-x)+Math.abs(ir(f,c+6)-x)>5||l.push(li.x+f,x-.3,li.z+c,Math.floor(s()*60)+.6+s()*.39)}Wu(t,l)}{let l=new Ma(1,Ya?1:2),h=[],u=l.attributes.position;for(let c=0;c<u.count;c++){let o=.72+.5*Yr(u.getX(c)*1.7+5,u.getY(c)*1.7+u.getZ(c)*1.3+9);u.setXYZ(c,u.getX(c)*o,u.getY(c)*o,u.getZ(c)*o)}l.computeVertexNormals();for(let c=0;c<26;c++){let o=2.3+s()*2.6,x=1+s()*.06,d=xf(o)*x,S=Math.cos(o)*tc*d,v=Math.sin(o)*nc*d;h.push(li.x+S,s()*2,li.z+v,5+s()*13)}let f=new Rn;f.setAttribute("position",u),f.setAttribute("nor",l.attributes.normal),f.setAttribute("iT",new pn(new Float32Array(h),4)),t(new at(f,It("varying vec3 vN;","float s=sin(iT.x),k=cos(iT.x); mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*(position*vec3(1.,.8,1.)*iT.w)+iT.xyz-uO; vN=R*nor;","vec3 w=vP+uO,n=normalize(vN); vec3 t=mix(vec3(.22,.19,.155),vec3(.45,.39,.31),ns(w*vec3(.1,.5,.1)))*(.7+.5*ns(w*.8)); t*=mix(.35,1.,smoothstep(.5,3.,w.y)); c=t*(vec3(.34,.42,.58)+SC*max(dot(n,uSun),0.)*.72); c=mix(c,vec3(1.05,1.1,1.15),smoothstep(1.3,.2,w.y+ns(w*.5+uT*.3)*1.2)*.8); c=air(c,vP);",{vdef:"attribute vec3 nor; attribute vec4 iT;"})),-6)}return Object.assign({G:e},qu(t,_f))}function Wu(i,e){{let t=[],n=[],s=[],r=(f,c,o,x,d)=>{t.push(...f,...c,...o);for(let S=0;S<3;S++)n.push(...x),s.push(...d)},a=f=>[f*f*.012,f,0],l=[.2,.155,.105];for(let f=0;f<3;f++)for(let c=0;c<5;c++){let o=f*4,x=o+4,[d,S]=[c/5*6.283,(c+1)/5*6.283],v=.52-f*.1,p=v-.1,_=(g,y,M)=>{let m=a(g);return[m[0]+Math.cos(y)*M,m[1],Math.sin(y)*M]},b=[Math.cos((d+S)/2),.1,Math.sin((d+S)/2)];r(_(o,d,v),_(x,d,p),_(x,S,p),b,l),r(_(o,d,v),_(x,S,p),_(o,S,v),b,l)}let h=a(12);for(let f=0;f<9;f++){let c=f/9*6.283+f%2*.2,o=Math.cos(c),x=Math.sin(c),d=f%2?1.6:.7,S=(g,y,M)=>[h[0]+o*g-x*M,h[1]+y,x*g+o*M],v=[.1,.155,.04],p=[.17,.22,.07],_=[S(0,0,0),S(2.6,d,0),S(5.4,d*.4-.8,0),S(7,d*.1-3,0)],b=[.15,1.15,.95,.1];for(let g=0;g<3;g++)for(let y of[-1,1]){let M=_[g],m=_[g+1],w=[2.6,5.4,7],C=S([0,2.6,5.4][g],_[g][1]-h[1]-b[g]*.45,y*b[g]),T=S(w[g],_[g+1][1]-h[1]-b[g+1]*.45,y*b[g+1]),U=[o*.2-x*y*.4,.9,x*.2+o*y*.4];r(M,m,T,U,g?p:v),r(M,T,C,U,g?p:v)}}let u=new Rn;u.setAttribute("position",es(3,t)),u.setAttribute("nor",es(3,n)),u.setAttribute("col",es(3,s)),u.setAttribute("iT",new pn(new Float32Array(e),4)),i(new at(u,It("varying vec3 vN,vC;","float an=floor(iT.w)*.1047, z=fract(iT.w)*1.35, s=sin(an),k=cos(an); vec3 p=position; float sw=smoothstep(3.,13.,p.y); p.xz+=sw*vec2(sin(uT*1.1+iT.x),cos(uT*.9+iT.z))*.28; p*=z; mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*p+iT.xyz-uO; vN=R*nor; vC=col;","vec3 n=normalize(vN); float nl=abs(dot(n,uSun))*.75+.15; c=vC*(vec3(.40,.50,.62)*.8+SC*nl*.75); c=air(c,vP);",{side:Gt,vdef:"attribute vec3 nor,col; attribute vec4 iT;"})),-6)}}function qu(i,e,t){let n={},s=y=>{let M=[],m=[],w=[],C=Z(),T=Z(),U=(N,$,K=0,Y)=>{C.set(...N[1]).sub(T.set(...N[0]));let ce=C.cross(Z(...N[2]).sub(T)).normalize().toArray();for(let Pe of N.length===3?[0,1,2]:[0,1,2,0,2,3])M.push(...N[Pe]),m.push(...Y?Y[Pe]:ce),w.push(...$,K)};y(U,(N,$,K,Y,ce,Pe,Qe,ue)=>{let[A,B,I,R,O,X]=[N-Y,N+Y,$,$+ce,K-Pe,K+Pe];U([[A,I,X],[B,I,X],[B,R,X],[A,R,X]],Qe,ue),U([[B,I,O],[A,I,O],[A,R,O],[B,R,O]],Qe,ue),U([[B,I,X],[B,I,O],[B,R,O],[B,R,X]],Qe,ue),U([[A,I,O],[A,I,X],[A,R,X],[A,R,O]],Qe,ue),U([[A,R,X],[B,R,X],[B,R,O],[A,R,O]],Qe,ue)});let F=new Rn,H=16,q={};F.setAttribute("position",es(3,M)),F.setAttribute("nor",es(3,m)),F.setAttribute("col",es(4,w));for(let N of["r0","r1","r2","dm"])q[N]=new pn(new Float32Array(H*4),4),q[N].setUsage(Gn),F.setAttribute(N,q[N]);F.instanceCount=0;let oe=i(new at(F,r),-6);return{g:F,t:q,m:oe,n:0,M:H}},r=It("varying vec3 vN,vL; varying vec4 vC,vD;","mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor; vL=position; vC=col; vD=dm;","vec3 n=normalize(gl_FrontFacing?vN:-vN), t=vC.rgb; float k=vC.a, n1=ns(vL*.35), n2=ns(vL*vec3(1.6,.5,1.6)), f=fwidth(vL.z); t*=.72+.35*n1+.25*n2; float ro=.75; vec3 f0=vec3(.03); if(k>.2&&k<.4){ t*=1.-.30*smoothstep(.25,.5,abs(fract(vL.z/1.3)-.5))*smoothstep(.9,.15,f); t=mix(t,vec3(.23,.12,.06),smoothstep(.60,.82,ns(vL*vec3(.4,.9,.4)))*.55); ro=.55; } else if(k>.5&&k<.7){ t=vec3(.03,.05,.06); ro=.12; f0=vec3(.10); } t*=mix(.55,1.,smoothstep(0.,5.,vL.y)); t=mix(t,vec3(.012),clamp(vD.y*(.6+.4*n1),0.,.95)); c=lit(vP,n,t,ro,f0,1.,1.)+vec3(1.,.8,.5)*vD.z; c=air(c,vP);",{side:Gt,vdef:"attribute vec3 nor; attribute vec4 col,r0,r1,r2,dm;"}),a=[.3,.31,.24],l=[.5,.47,.4],h=[.035,.035,.035],u=(y,M,m,w,C,T,U)=>{let D=H=>{let q=H/C*ec;return[-Math.cos(q)*M,Math.sin(q)**.8*m]},F=H=>{let q=H/C*ec;return[-Math.cos(q)*.8,Math.sin(q),0]};for(let H=0;H<C;H++){let q=D(H),oe=D(H+1),N=F(H),$=F(H+1);y([[q[0],q[1],w],[oe[0],oe[1],w],[oe[0],oe[1],-w],[q[0],q[1],-w]],T,.3,[N,$,$,N]);for(let K of[w,-w])y([[q[0],0,K*.995],[oe[0],0,K*.995],[oe[0],oe[1],K*.995],[q[0],q[1],K*.995]],T.map(Y=>Y*.9),.3,Array(4).fill([0,0,Math.sign(K)]))}y([[-M*U[0],0,w],[M*U[0],0,w],[M*U[0],m*U[1],w],[-M*U[0],m*U[1],w]],h,0,Array(4).fill([0,0,1]))};n.hang=s((y,M)=>{u(y,27,21,30,16,a,[.72,.68]);for(let m of[-1,1])M(m*23.2,0,31,3.6,13,.6,[.36,.36,.28],.3);for(let m of[-10,0,10])M(m,0,30.2,.35,14.2,.3,[.2,.2,.16])}),n.hut=s((y,M)=>{u(y,10,10,22,10,[.36,.35,.27],[.22,.55]);for(let m of[-1,1])M(m*5.4,4,22,1.3,2.4,.25,h,.6)}),n.bunk=s((y,M)=>{let m=[.58,.55,.47],w=[[17,0],[14,6.5],[13,7.5]],C=(T,U)=>[[-T,U,T],[T,U,T],[T,U,-T],[-T,U,-T]];for(let T=0;T<2;T++){let U=C(...w[T]),D=C(...w[T+1]);for(let F=0;F<4;F++)y([U[F],U[(F+1)%4],D[(F+1)%4],D[F]],m)}y(C(13,7.5),m),M(0,7.5,-1,8,3.4,8,m);for(let[T,U,D,F]of[[0,7.2,6,1],[0,-9.2,6,1],[7.2,-1,1,6],[-7.2,-1,1,6]])M(T,8.4,U,D,1.3,F,h,.6);M(0,8.6,11,.5,.9,5.5,[.1,.1,.1])}),n.ctrl=s((y,M)=>{let m=[.62,.58,.48];M(0,0,0,15,9,11,m),M(0,9,0,15.6,.8,11.6,[.4,.38,.33]),M(0,9.8,0,7.5,9,7.5,m),M(0,18.8,0,9.4,5,9.4,h,.6),M(0,23.8,0,10.4,1.2,10.4,[.38,.36,.31]),M(4,25,4,.22,11,.22,[.5,.12,.08]);for(let w of[-10,-5,0,5,10])for(let C of[11.05,-11.05])M(w,3,C,1.4,3,.1,h,.6);M(0,18.2,0,11,.6,11,[.4,.38,.33])}),n.radar=s((y,M)=>{let m=[.16,.17,.13];M(0,0,0,6,5,6,[.52,.49,.42]),M(0,5,0,.9,6,.9,m);for(let w=0;w<=6;w++)M(-15+w*5,8,0,.3,21,.3,m);for(let w=0;w<=6;w++)M(0,8+w*3.4,0,15.3,.5,.3,m);for(let w=0;w<6;w++)for(let C of[0,1,2])M(-12.5+w*5,10+C*6.8,1.6,1.7,.3,.2,[.6,.58,.5])}),n.pier=s((y,M)=>{M(0,3.2,0,11,1.4,118,[.42,.36,.27],.3);for(let w=-110;w<=112;w+=18)for(let C of[-1,1])M(C*9,-6,w,.9,9.4,.9,[.16,.13,.1]);for(let[w,C]of[[-5,60],[-5,48],[-5.5,20],[-5,74]])M(w,4.6,C,3,4,4,[.33,.29,.17]);for(let w of[40,95])M(-7,4.6,w,1.2,17,1.2,[.15,.16,.15]),M(4,20,w,13,1,.7,[.15,.16,.15])}),t?.(n,s,{IRON:a,CON:l,DARK:h,arch:u});let f=90,c=new Rn,o=new _n(2,2),x=new pn(new Float32Array(f*4),4),d=new pn(new Float32Array(f*4),4);c.setIndex(o.index),c.setAttribute("position",o.attributes.position);for(let y of[x,d])y.setUsage(Gn);c.setAttribute("iA",x),c.setAttribute("iB",d);let S=i(new at(c,It("varying vec2 vU; varying float vK;","vec2 f=vec2(sin(iB.x),cos(iB.x)); vP=iA.xyz-uO+vec3(f.x*position.y*iB.z+f.y*position.x*iB.y,0.,f.y*position.y*iB.z-f.x*position.x*iB.y); vU=position.xy; vK=iB.w; ","if(vK<0.){ vec3 w=vP+uO; float r=length(vU)+(ns(w*.45)-.5)*.5+(ns(w*1.6)-.5)*.2; al=smoothstep(.95,.35,r)*.92; c=mix(vec3(.012),vec3(.09,.066,.045),smoothstep(.30,.62,r)); c=air(c,vP)*al; } else { vec2 q=abs(vU); al=smoothstep(1.,.62,q.x)*smoothstep(1.,.72,q.y)*vK; c=vec3(0.); }",{side:Gt,blend:Un,vdef:"attribute vec4 iA,iB;"})),-4),v=[],p=0,_=new _t,b=Z(1,1,1),g=Z();return{has:y=>!!n[y],hole(y,M){let m=e(y.x,y.z);m<.8||(v.unshift([y.x,m+.5,y.z,Math.random()*6,M]),v.length=Math.min(v.length,30))},clean(){v.length=0},begin(){p=0;for(let y in n)n[y].n=0},shadow(y,M,m,w,C){p>=f||(x.setXYZW(p,y.x,y.y,y.z,0),d.setXYZW(p++,M,m,w,C))},put(y,M,m,w,C){let T=n[y];if(!T||T.n>=T.M)return;_.compose(g.copy(M).sub(w),m,b.set(1,C.sy??1,1));let U=_.elements,D=T.n++;T.t.r0.setXYZW(D,U[0],U[4],U[8],U[12]),T.t.r1.setXYZW(D,U[1],U[5],U[9],U[13]),T.t.r2.setXYZW(D,U[2],U[6],U[10],U[14]),T.t.dm.setXYZW(D,0,C.soot||0,C.flash||0,0)},end(){for(let y in n){let M=n[y];M.g.instanceCount=M.n,M.m.visible=M.n>0;for(let m in M.t)M.t[m].needsUpdate=!0}for(let y of v){if(p>=f)break;x.setXYZW(p,y[0],y[1],y[2],0),d.setXYZW(p++,y[3],y[4],y[4],-1)}c.instanceCount=p,S.visible=p>0,x.needsUpdate=d.needsUpdate=!0}}}var Lv=i=>i.replace("c=mix(deep,sky",`${yf} float sh=smoothstep(1.42,1.,ir+(n0-.5)*.16); deep=mix(deep,mix(vec3(.018,.155,.17),vec3(.10,.40,.36),sh*sh)*1.15,smoothstep(0.,.55,sh)); c=mix(deep,sky`).replace(/c=air\(c,vP\);$/,"{ float dm=(ir-1.)*560.; float wv=sin(dm*.17+t*.8+n1*5.)*.5+.5, fr=ns(vec3(w*.33,t*.3)); float su=smoothstep(.72,.98,wv)*smoothstep(62.,6.,dm)*smoothstep(.25,.6,fr)+smoothstep(9.,0.,dm+fr*5.-2.); c=mix(c,vec3(1.05,1.1,1.15),clamp(su,0.,1.)*.82); } c=air(c,vP);"),Xu={id:5,name:"\u05D4\u05D0\u05D9",O:li,h:_f,plan:Vu,ships:bf,nship:Pv,tanks:Array.from({length:8},(i,e)=>[-160+e*40,160+e%2*7]),ground:Iv,sea:Lv,strip:[-330,0],deco:i=>i("pier",60,520,0,0),chart:()=>Nv(),words:{title:"\u05D4\u05D0\u05D9 \u05D4\u05DE\u05D1\u05D5\u05E6\u05E8, 1944",go:"\u05D4\u05D0\u05D9 \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05E0\u05E7\u05D5\u05EA \u05D0\u05D5\u05EA\u05D5 \u05DE\u05DB\u05DC \u05D0\u05D5\u05D9\u05D1!",soft:"\u05D4\u05D0\u05D9 \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",all:"\u05DB\u05DC \u05D4\u05D0\u05D9 \u05E0\u05D5\u05E7\u05D4!",half:"\u05D7\u05E6\u05D9 \u05D4\u05D0\u05D9 \u05E0\u05E7\u05D9!",up:"\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DE\u05E8\u05D9\u05D0\u05D9\u05DD \u05DE\u05D4\u05D0\u05D9!",won:"\u05D4\u05D0\u05D9 \u05E0\u05E7\u05D9, \u05DC\u05D0 \u05E0\u05E9\u05D0\u05E8 \u05D0\u05E3 \u05D0\u05D5\u05D9\u05D1",say:"i_start",win:"i_win"}};function Nv(){let e=Object.assign(document.createElement("canvas"),{width:720,height:720}),t=e.getContext("2d"),n=t.createImageData(720,720),s=2150/720;for(let r=0;r<720;r++)for(let a=0;a<720;a++){let l=(a-360)*s,h=(r-720/2)*s,u=Hu(l,h),f=ir(l,h),c=Yr(l*.02,h*.02)*20,o=(ir(l+9,h+9)-f)*5,x=(r*720+a)*4,d=u>1?[je(150,88,Ii(1,1.4,u)),je(180,122,Ii(1,1.4,u)),je(168,130,Ii(1,1.4,u))]:u>.9?[226,211,166]:[142+c-o,140+c-o,98+c*.6-o];u<1&&Math.abs(h)<26&&Math.abs(l-80)<480?d=[74,72,68]:u<1&&Math.abs(l)<250&&Math.abs(h+92)<42&&(d=[178,170,150]),n.data.set([...d,255],x)}t.putImageData(n,0,0),t.fillStyle="#3f3a30";for(let[r,,a]of Vu)if(!["trans","nest"].includes(r))for(let[l,h]of a){let u=r==="hang"?20:11;t.fillRect(720/2+l/s-u/2,720/2+h/s-u/2,u,u)}t.fillRect(720/2+49/s,720/2+402/s,22/s,236/s),t.strokeStyle=t.fillStyle="#c3240f";for(let[r,a]of bf.slice(0,7)){let l=360+Math.cos(a)*1010/s,h=720/2+Math.sin(a)*720/s;t.beginPath(),t.ellipse(l,h,r==="des"?24:14,8,Math.atan2(Math.cos(a)*.72,-Math.sin(a)),0,7),t.fill()}return t.lineWidth=10,t.beginPath(),t.ellipse(720/2,720/2,314,186,.03,.2,6.6),t.stroke(),{c:e,a:[720/2,720/2],b:[720/2,720/2],N:720}}var Zu=(i,e,t=!1,n="")=>{let s=`float id=fract(iT.x*.731+iT.z*.317), dark=dot(iC,vec3(.33)); float cone=${t?"1.":"step(.66-smoothstep(.34,.2,dark)*.3,id)"}, two=step(.5,fract(id*17.)); float S=iT.w*mix(1.62,2.2,cone);`,a=It("varying vec2 vU,vW; varying vec3 vC,vL; varying float vB,vF;",s+" vec3 m=iT.xyz+vec3(0.,S*mix(.86,.92,cone),0.)-uO, f=normalize(-m), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); float fl=fract(id*31.)<.5?-1.:1.; vP=m+(r*position.x*fl+o*position.y)*2.*S; vL=vec3(dot(uSun,r)*fl,dot(uSun,o),dot(uSun,f)); float e=degrees(asin(clamp(f.y,0.,1.))), row=e<33.?clamp((e-5.)/28.,0.,1.):1.+clamp((e-33.)/31.,0.,1.), a=min(floor(row),1.); vB=smoothstep(.35,.65,row-a+(fract(id*53.)-.5)*.3); vec2 u=vec2(position.x+.5,.5-position.y); u=u*.985+.0075; vU=(vec2(two+cone*2.,a)+u)/vec2(4.,3.); vW=vU+vec2(0.,1./3.); vF=length(m); vP=mix(m,vP,step(S*1.15,vF)); "+"vec2 su=iT.xz/36000.+.5; float sh=texture2D(uS,su).r; vC=pow(iC*(.86+.26*fract(id*7.3)),vec3(2.2))*vec3(1.20,1.,.52)*mix(vec3(.34,.42,.50),vec3(1.95,1.76,1.40),sh);",`vec4 t=mix(texture2D(uA,vU),texture2D(uA,vW),vB); float cut=mix(.5,.30,smoothstep(150.,1200.,vF)); if(t.a<cut) discard; vec3 N=vec3(t.rg*2.-1.,0.); N.z=sqrt(max(0.,1.-dot(N.xy,N.xy))); float nl=clamp(dot(N,vL)*1.05+.06,0.,1.), b=t.b*1.3; c=vC*(vec3(.20,.24,.30)+nl*1.6)*(.10+1.25*b); ${n} c+=vC*pow(max(dot(normalize(vP),uSun),0.),4.)*.6*b; c=air(c,vP);`,{side:Gt,vdef:"attribute vec4 iT; attribute vec3 iC; uniform sampler2D uS; uniform vec3 uSun;",def:"uniform sampler2D uA;",u:{uS:{value:i.shade},uA:{value:e}}}),l=It("varying vec2 vU; varying float vA;",s+" vec2 d=-normalize(uSun.xz), s=vec2(-d.y,d.x); float L=S*mix(.62,.95,cone); vec2 q=d*(position.x*2.*L+L*.8)+s*position.y*2.*S*.62; vP=iT.xyz+vec3(q.x,.5,q.y)-uO; vU=position.xy*2.; vA=.62*texture2D(uS,iT.xz/36000.+.5).r*smoothstep(1500.,500.,length(vP));","float r=length(vU); if(r>1.) discard; al=vA*smoothstep(1.,.35,r); c=vec3(.012,.02,.03);",{blend:En,side:Gt,vdef:"attribute vec4 iT; attribute vec3 iC; uniform sampler2D uS; uniform vec3 uSun;",u:{uS:{value:i.shade}},vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*.985,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"});return{treeMat:a,dropMat:l}},Yu=i=>282*i+418*i*i*i,Dv=i=>{let e=we(i/700,-1,1);for(let t=0;t<7;t++)e-=(Yu(e)-i)/(282+1254*e*e);return e},Zr=(i,e,t)=>{let n=we((t-i)/(e-i));return n*n*(3-2*n)},wf=i=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${i},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`;async function Ef(i,e){let t=ln||cn,n=await(await Ns("rail.bin")).arrayBuffer(),s=new DataView(n).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s))),a=4+s,l=j=>{let me=new Int16Array(n,a,j);return a+=j*2,me},h=j=>{let me=new Uint8Array(n,a,j);return a+=j,me},{X0:u,X1:f,PIECES:c}=r,o=Float32Array.from(l(r.line),j=>j/4),x=Float32Array.from(l(r.route*2),j=>j/5),d=l(r.houses*6),S=l(r.trees*2),v=h(r.trees),p=h(r.trees*3),_=(f-u)/c,b=await Promise.all(Array.from({length:c},(j,me)=>Bn(`rail_${me}.webp`,{aniso:t?4:12,size:cn?[1024,512]:0}))),g=new Ln;g.visible=!1,i.add(g);let y=(j,me,_e)=>(j.frustumCulled=!1,j.renderOrder=me,j.box=_e,g.add(j),j),M=e.h,m=r.line,w=j=>{let me=we((j-u)/(f-u)*(m-1),0,m-1.001),_e=Math.floor(me);return je(o[_e],o[_e+1],me-_e)},C=Float32Array.from({length:m},(j,me)=>M(u+me/(m-1)*(f-u),o[me])),T=C.map((j,me)=>{let _e=0,Ae=0;for(let Fe=-18;Fe<=18;Fe++){let Be=Math.exp(-Fe*Fe/120);_e+=C[we(me+Fe,0,m-1)]*Be,Ae+=Be}return _e/Ae}),U=j=>{let me=we((j-u)/(f-u)*(m-1),0,m-1.001),_e=Math.floor(me);return je(T[_e],T[_e+1],me-_e)},D=(j,me)=>{let _e=M(j,me);if(j<u||j>f)return _e;let Ae=Math.abs(me-w(j));return Ae>160?_e:je(_e,U(j),Zr(160,14,Ae)*Zr(u,u+200,j)*Zr(f,f-200,j))},F=t?34:68,H=t?26:44;b.forEach((j,me)=>{let _e=[],Ae=[],Fe=[];for(let et=0;et<=H;et++)for(let st=0;st<=F;st++){let qe=u+(me+st/F)*_,J=et/H*2-1,Nt=w(qe)+Yu(J);_e.push(qe,D(qe,Nt),Nt),Ae.push(st/F,et/H)}for(let et=0;et<H;et++)for(let st=0;st<F;st++){let qe=et*(F+1)+st;Fe.push(qe,qe+F+1,qe+1,qe+1,qe+F+1,qe+F+2)}let Be=new Xt;Be.setAttribute("position",new vt(_e,3)),Be.setAttribute("uv",new vt(Ae,2)),Be.setIndex(Fe),y(new at(Be,It("varying vec2 vU;","vP=position-uO; vU=uv;",e.skin+(t?" c*=1.+(1.-smoothstep(60.,420.,d))*(ns(vec3(w.xz*2.3,5.))-.5)*.6;":"").concat(t?"":" { float q=1.-smoothstep(60.,420.,d); if(q>0.) c*=1.+q*((ns(vec3(w.xz*2.3,5.))-.5)*.5+(ns(vec3(w.xz*.9,2.))-.5)*.3); }")+` al=smoothstep(1.,.88,abs(vU.y*2.-1.))*smoothstep(${u}.,${u+160}.,w.x)*smoothstep(${f}.,${f-160}.,w.x);`,{blend:En,write:!0,def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:j},uS:{value:e.shade},uW:{value:0}},vend:wf("1.012")})),-5,[Z(u+(me+.5)*_,20,w(u+(me+.5)*_)),1e3])});let q=(r.route-1)*10,oe=(j,me)=>{let _e=we(j/10,0,r.route-1.001),Ae=Math.floor(_e),Fe=_e-Ae;return me.x=je(x[Ae*2],x[Ae*2+2],Fe),me.z=je(x[Ae*2+1],x[Ae*2+3],Fe),me.y=U(me.x)+.72*Kt,me};{let j=[],me=[],_e=[],Ae=[[-4.6,-.6],[-2.5,.42],[2.5,.42],[4.6,-.6]],Fe=Z(),Be=Z();for(let st=0;st<r.route;st++){oe(st*10-5,Fe),oe(st*10+5,Be);let qe=Be.x-Fe.x,J=Be.z-Fe.z,Nt=Math.hypot(qe,J)||1;oe(st*10,Fe);for(let[Tt,Rt]of Ae)j.push(Fe.x-J/Nt*Tt*Kt,Fe.y+(Rt-.72)*Kt,Fe.z+qe/Nt*Tt*Kt),me.push(Tt,st*10);if(st)for(let Tt=0;Tt<3;Tt++){let Rt=(st-1)*4+Tt;_e.push(Rt,Rt+4,Rt+1,Rt+1,Rt+4,Rt+5)}}let et=new Xt;et.setAttribute("position",new vt(j,3)),et.setAttribute("uv",new vt(me,2)),et.setIndex(_e),y(new at(et,It("varying vec2 vU;","vP=position-uO; vU=uv;","vec3 w=vP+uO; float d=length(vP), n=ns(w*3.1), n2=ns(w*.35); vec3 t=mix(vec3(.13,.115,.10),vec3(.25,.23,.205),n*.6+n2*.4); float fw=fwidth(vU.y), sl=smoothstep(.0,.06+fw,.21-abs(fract(vU.y/.72)-.5)*.72)*step(abs(vU.x),1.62); sl=mix(sl,.5*step(abs(vU.x),1.62),smoothstep(.25,.8,fw)); t=mix(t,vec3(.085,.062,.045)*(.7+.6*n),sl*.85); t=mix(t,vec3(.07,.055,.045),smoothstep(.5,.0,abs(abs(vU.x)-.9))*.45); float fx=fwidth(vU.x), r=smoothstep(.075+fx,.075-fx*.3,abs(abs(vU.x)-.9))*min(1.,.16/(fx+.001)); vec3 v=normalize(vP), rf=reflect(v,vec3(0.,1.,0.)); c=t*(SC*uSun.y*.62+vec3(.36,.47,.66)*.9); c=mix(c,vec3(.16,.15,.15)*SC*.5+sky(rf)*.55+SC*pow(max(dot(rf,uSun),0.),40.)*.8,r); c=air(c,vP);",{side:Gt,vend:wf("1.004")})),-5)}let N=new Map;for(let j=0;j<r.trees;j++){let me=S[j*2]/5,_e=S[j*2+1]/5;if(Math.abs(me+2250)<345&&Math.abs(_e-6775)<205)continue;let Ae=Math.floor((me-u)/380)*2+(Math.abs(_e-w(me))>260?1:0);(N.get(Ae)||N.set(Ae,[]).get(Ae)).push(j)}let $=await Bn("trees.webp",{srgb:!1,aniso:4}),{treeMat:K,dropMat:Y}=Zu(e,$),ce=new _n(1,1),Pe=[];for(let j of N.values()){let me=new Float32Array(j.length*4),_e=new Uint8Array(j.length*3),Ae=Z();j.forEach((st,qe)=>{let J=S[st*2]/5,Nt=S[st*2+1]/5;me.set([J,D(J,Nt),Nt,v[st]/16],qe*4),_e.set(p.subarray(st*3,st*3+3),qe*3),Ae.x+=J/j.length,Ae.z+=Nt/j.length});let Fe=new pn(me,4),Be=new pn(_e,3,!0),et=new Rn;et.setAttribute("position",ce.attributes.position),et.setIndex(ce.index),et.setAttribute("iT",Fe),et.setAttribute("iC",Be),Pe.push({c:Ae.setY(20),n:j.length,g:et,m:y(new at(et,K),-3),s:y(new at(et,Y),-4.5)})}{let j=Array.from({length:c},()=>({p:[],n:[],t:[],k:[],ix:[]})),me=Z(),_e=Z(),Ae=Z();for(let Fe=0;Fe<r.houses;Fe++){let[Be,et,st,qe,J,Nt]=[d[Fe*6]/5,d[Fe*6+1]/5,d[Fe*6+2]/20,d[Fe*6+3]/20,d[Fe*6+4]/1e3,d[Fe*6+5]],Tt=we(Math.floor((Be-u)/_),0,c-1),Rt=j[Tt],We=Math.cos(J),on=Math.sin(J),rt=D(Be,et)-.4,ft=Fe*7919%101/101,z=st*qe,P=Nt===1?z>2500?9:6.5:Nt===2?9:z<45?2.7:4.3+ft*1.7,se=Nt===1?0:Nt===2?qe*.75:Math.min(z<45?1.2:6,qe*.42),ie=(k,pe,Te)=>[Be+k*We-Te*on,rt+pe,et+k*on+Te*We],ye=([k,,pe])=>[(k-u)/_-Tt,(Dv(pe-w(k))+1)/2],Ue=(k,pe,Te)=>{let ke=Rt.p.length/3;me.set(...k[0]),_e.set(...k[1]).sub(me),Ae.set(...k[2]).sub(me),_e.cross(Ae).normalize(),k.forEach((ze,xe)=>{Rt.p.push(...ze),Rt.n.push(_e.x,_e.y,_e.z),Rt.t.push(...Te?Te[xe]:ye(ze)),Rt.k.push(pe)});for(let ze=1;ze+1<k.length;ze++)Rt.ix.push(ke,ke+ze,ke+ze+1)},Ie=st/2,le=qe/2,Me=Nt===0?1+ft*.98:2.05+ft*.4,Ce=P+.4,Ye=.5;if(Ue([ie(-Ie,0,le),ie(Ie,0,le),ie(Ie,Ce,le),ie(-Ie,Ce,le)],Me,[[0,0],[st,0],[st,Ce],[0,Ce]]),Ue([ie(Ie,0,-le),ie(-Ie,0,-le),ie(-Ie,Ce,-le),ie(Ie,Ce,-le)],Me,[[0,0],[st,0],[st,Ce],[0,Ce]]),se){Ue([ie(Ie,0,le),ie(Ie,0,-le),ie(Ie,Ce,-le),ie(Ie,Ce+se,0),ie(Ie,Ce,le)],Me,[[0,0],[qe,0],[qe,Ce],[le,Ce+se],[0,Ce]]),Ue([ie(-Ie,0,-le),ie(-Ie,0,le),ie(-Ie,Ce,le),ie(-Ie,Ce+se,0),ie(-Ie,Ce,-le)],Me,[[0,0],[qe,0],[qe,Ce],[le,Ce+se],[0,Ce]]);let k=se/le*Ye;Ue([ie(-Ie-Ye,Ce-k,le+Ye),ie(Ie+Ye,Ce-k,le+Ye),ie(Ie+Ye,Ce+se,0),ie(-Ie-Ye,Ce+se,0)],0),Ue([ie(Ie+Ye,Ce-k,-le-Ye),ie(-Ie-Ye,Ce-k,-le-Ye),ie(-Ie-Ye,Ce+se,0),ie(Ie+Ye,Ce+se,0)],0)}else Ue([ie(Ie,0,le),ie(Ie,0,-le),ie(Ie,Ce,-le),ie(Ie,Ce,le)],Me,[[0,0],[qe,0],[qe,Ce],[0,Ce]]),Ue([ie(-Ie,0,-le),ie(-Ie,0,le),ie(-Ie,Ce,le),ie(-Ie,Ce,-le)],Me,[[0,0],[qe,0],[qe,Ce],[0,Ce]]),Ue([ie(-Ie,Ce,le),ie(Ie,Ce,le),ie(Ie,Ce,-le),ie(-Ie,Ce,-le)],0);if(Nt===2){let k=Math.min(3.4,le*.8),pe=27,Te=-Ie+k,ke=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let ze=0;ze<4;ze++){let[xe,ct]=ke[ze],[De,bt]=ke[(ze+1)%4];Ue([ie(Te+xe*k,0,ct*k),ie(Te+De*k,0,bt*k),ie(Te+De*k,pe,bt*k),ie(Te+xe*k,pe,ct*k)],2.1,[[0,0],[k*2,0],[k*2,pe],[0,pe]]),Ue([ie(Te+xe*k*1.12,pe-.3,ct*k*1.12),ie(Te+De*k*1.12,pe-.3,bt*k*1.12),ie(Te,pe+15,0)],3,[[0,0],[1,0],[.5,1]])}}}j.forEach((Fe,Be)=>{if(!Fe.ix.length)return;let et=new Xt;et.setAttribute("position",new vt(Fe.p,3)),et.setAttribute("nor",new vt(Fe.n,3)),et.setAttribute("uv",new vt(Fe.t,2)),et.setAttribute("k",new vt(Fe.k,1)),et.setIndex(Fe.ix),y(new at(et,It("varying vec2 vU; varying vec3 vN; varying float vK;","vP=position-uO; vU=uv; vN=nor; vK=k;","vec3 w=vP+uO, n=normalize(vN); float nl=max(dot(n,uSun),0.), sh=texture2D(uS,w.xz/36000.+.5).r; if(vK<.5){ c=texture2D(uA,vU).rgb*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*(.62+.62*nl)*(.86+.28*ns(w*vec3(1.7,5.,1.7))); } else if(vK>2.5){ c=vec3(.10,.115,.12)*(SC*nl*.8*sh+vec3(.36,.47,.66)); } else { float r=fract(vK); vec3 t=mix(vec3(.62,.56,.43),mix(vec3(.66,.63,.58),vec3(.55,.42,.27),step(.75,r)),step(.35,r)); t*=.84+.2*ns(w*.8)-.25*smoothstep(1.4,.2,vU.y); vec2 q=vec2(fract(vU.x/2.7),fract((vU.y-.55)/2.75)); float f=max(fwidth(vU.x),fwidth(vU.y)), e=.02+f*.35; float wi=smoothstep(.17-e,.17+e,.5-abs(q.x-.5)-.17)*smoothstep(-e,e,.24-abs(q.y-.5))*smoothstep(1.6,.4,f); if(vK>2.){ t=mix(vec3(.36,.35,.32),vec3(.55,.50,.40),step(.2,r))*(.8+.25*ns(w*.8))*(1.-.12*smoothstep(.0,.12,abs(fract(vU.x/1.2)-.5)-.40)*smoothstep(1.,.2,f)); wi=0.; } t=mix(t,vec3(.05,.06,.07),wi*.85); c=t*(SC*nl*.62*sh+vec3(.36,.47,.66)*.72+vec3(.05,.06,.035)); } c=air(c,vP);",{side:Gt,vdef:"attribute vec3 nor; attribute float k;",def:"uniform sampler2D uA,uS;",u:{uA:{value:b[Be]},uS:{value:e.shade}}})),-6,[Z(u+(Be+.5)*_,10,w(u+(Be+.5)*_)),1e3])})}{let j=[[.16,8.4,.16,0,4.2],[2.3,.13,.13,0,7.9],[1.8,.13,.13,0,7.2]],me=[],_e=[];for(let[st,qe,J,,Nt]of j){let Tt=new Yi(st*1.3,qe,J*1.3).toNonIndexed();Tt.translate(0,Nt,0),me.push(...Tt.attributes.position.array),_e.push(...Tt.attributes.normal.array)}let Ae=new Rn;Ae.setAttribute("position",new vt(me,3)),Ae.setAttribute("nor",new vt(_e,3));let Fe=[],Be=Z(),et=Z();for(let st=60;st<q-60;st+=52){oe(st-4,Be),oe(st+4,et);let qe=Math.atan2(et.x-Be.x,et.z-Be.z);oe(st,Be);let J=Be.x-Math.cos(qe)*10,Nt=Be.z+Math.sin(qe)*10;Fe.push(J,D(J,Nt),Nt,qe)}Ae.setAttribute("iT",new pn(new Float32Array(Fe),4)),y(new at(Ae,It("varying vec3 vN;","float s=sin(iT.w),k=cos(iT.w); mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*position+iT.xyz-uO; vN=R*nor;","c=vec3(.13,.10,.075)*(SC*max(dot(normalize(vN),uSun),0.)*.7+vec3(.36,.47,.66)*.8); c=air(c,vP);",{vdef:"attribute vec3 nor; attribute vec4 iT;"})),-6)}let Qe=110,ue=new Rn,A=new _n(2,2),B=new pn(new Float32Array(Qe*4),4),I=new pn(new Float32Array(Qe*4),4);ue.setIndex(A.index),ue.setAttribute("position",A.attributes.position),B.setUsage(Gn),I.setUsage(Gn),ue.setAttribute("iA",B),ue.setAttribute("iB",I);let R=y(new at(ue,It("varying vec2 vU; varying float vK;","vec2 f=vec2(sin(iB.x),cos(iB.x)); vP=iA.xyz-uO+vec3(f.x*position.y*iB.z+f.y*position.x*iB.y,0.,f.y*position.y*iB.z-f.x*position.x*iB.y); vU=position.xy; vK=iB.w; ","if(vK<0.){ vec3 w=vP+uO; float r=length(vU)+(ns(w*.45)-.5)*.5+(ns(w*1.6)-.5)*.2; al=smoothstep(.95,.35,r)*.92; c=mix(vec3(.012),vec3(.09,.066,.045),smoothstep(.30,.62,r)); c=air(c,vP)*al; } else { vec2 q=abs(vU); al=smoothstep(1.,.62,q.x)*smoothstep(1.,.9,q.y)*vK; c=vec3(0.); }",{side:Gt,blend:Un,vdef:"attribute vec4 iA,iB;",end:"gl_FragColor.rgb*=gl_FragColor.a>0.?1.:0.;"})),-4),O=[],X=0,G=j=>{for(let me of e.lands){let _e=me.geometry.attributes.position,Ae=_e.array;if(me.flat0||=Ae.slice(),!j)Ae.set(me.flat0);else for(let Fe=0;Fe<Ae.length;Fe+=3){let Be=Ae[Fe],et=Math.abs(Ae[Fe+2]-w(Be));Be>u+200&&Be<f-200&&et<600&&(Ae[Fe+1]-=45*Zr(600,470,et)*Zr(u+200,u+420,Be)*Zr(f-200,f-420,Be))}_e.needsUpdate=!0}},W=Z(),ae=Z();return{G:g,h:D,spot:oe,mid:w,level:U,side:Yu,LEN:q,end:r.end*10,maps:b,SUN:ps,show(j){j!==g.visible&&G(j),g.visible=j,e.h=j?D:M},get on(){return g.visible},hole(j,me){O.unshift([j.x,D(j.x,j.z)+.25,j.z,Math.random()*6,me]),O.length=Math.min(O.length,26)},clean(){O.length=0},begin(){X=0},shadow(j,me,_e,Ae,Fe){X>=Qe||(B.setXYZW(X,j.x,j.y,j.z,0),I.setXYZW(X++,me,_e,Ae,Fe))},update(j,me){if(!g.visible)return;for(let Ae of O){if(X>=Qe)break;B.setXYZW(X,Ae[0],Ae[1],Ae[2],0),I.setXYZW(X++,Ae[3],Ae[4],Ae[4],-1)}ue.instanceCount=X,R.visible=X>0,B.needsUpdate=I.needsUpdate=!0,me.getWorldDirection(ae);let _e=(Ae,Fe)=>{W.copy(Ae).sub(j);let Be=W.length();return Be<Fe*1.6||W.dot(ae)>Be*.42-Fe};for(let Ae of g.children)Ae.box&&(Ae.visible=_e(Ae.box[0],Ae.box[1]));for(let Ae of Pe){let Fe=W.copy(Ae.c).sub(j).length(),Be=Fe<(t?4200:8e3)&&_e(Ae.c,420);Ae.m.visible=Be,Ae.s.visible=Be&&Fe<(t?1100:1800),Ae.g.instanceCount=Math.ceil(Ae.n*(t?we(1.25-Fe/3600,.4,1)*(.5+.5*e.share):1))}}}}var Zn=Math.PI,ui=ln||cn,Ft=(i,e,t)=>{let n=we((t-i)/(e-i));return n*n*(3-2*n)},zn=Z(600,0,1200),Rf="600.,1200.",rc=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},bn=(i,e)=>{let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),l=r*r*(3-2*r);return je(je(rc(t,n),rc(t+1,n),a),je(rc(t,n+1),rc(t+1,n+1),a),l)},sr=(i,e,t=4)=>{let n=0,s=.5,r=1;for(let a=0;a<t;a++){let l=1-Math.abs(bn(i+a*17.3,e-a*9.1)*2-1),h=l*l*r;n+=h*s,r=we(h*1.7),s*=.5;let u=i*.8-e*.6;e=(i*.6+e*.8)*2.07,i=u*2.07}return n},Uv=i=>()=>(i=i*16807%2147483647)/2147483647,Fv=(i,e,t=[])=>{let n=[...t];for(let[s,,r]of e){let a=Wt[s];if(!(!a||a.ship))for(let[l,h,,u]of r)u===void 0&&n.push([l,h,Math.max(a.h[0],a.h[2])*1.15+6])}for(let s of n)s[3]=Math.max(4,i(s[0],s[1]));return(s,r)=>{let a=i(s,r);if(Math.abs(s)<1500&&Math.abs(r)<1500)for(let[l,h,u,f]of n){let c=s-l,o=r-h,x=u*2;if(c>x||c<-x||o>x||o<-x)continue;let d=Math.sqrt(c*c+o*o);d<x&&(a=je(a,f,Ft(x,u,d)))}return a}},kv=(i,e=100)=>{let t=i.flatMap(n=>n[2]);return(n,s)=>t.every(r=>Math.abs(r[0]-n)>e||Math.abs(r[1]-s)>e)},Ov=`vec2 p=w-vec2(${Rf}); `,Bv=`float bx(vec2 p,vec2 c,vec2 h,float s){ vec2 q=abs(p-c)-h; return smoothstep(s,0.,max(q.x,q.y)); }
`;async function zv(i,e,t){let{G:n,add:s}=Gu(i),r=ui?136:236,a=1120,l=x=>{let d=x/r*2-1,S=Math.abs(d);return Math.sign(d)*(a*S+68e3*S**7)},h=[],u=[],f=t.sea?-9:-1e9;for(let x=0;x<=r;x++)for(let d=0;d<=r;d++){let S=l(d),v=l(x);h.push(zn.x+S,t.land(S,v),zn.z+v)}let c=x=>h[x*3+1];for(let x=0;x<r;x++)for(let d=0;d<r;d++){let S=x*(r+1)+d,v=S+r+1;Math.max(c(S),c(S+1),c(v),c(v+1))<f||((d+x)%2?u.push(S,v,S+1,S+1,v,v+1):u.push(S,v,v+1,S,v+1,S+1))}let o=new Xt;if(o.setAttribute("position",es(3,h)),o.setIndex(u),o.computeVertexNormals(),s(new at(o,It("varying vec3 vN;","vP=position-uO; vN=normal;",`vec3 w3=vP+uO, n=normalize(vN); vec2 w=w3.xz; ${Ov} float d=length(vP), n0=ns(vec3(w*.0021,2.)), n1=ns(vec3(w*.017,1.)), n2=ns(vec3(w*.11,3.)), n3=ns(vec3(w*.7,5.)), nf=smoothstep(1400.,150.,d), fw=max(fwidth(p.x),fwidth(p.y)); n3=mix(.5,n3,smoothstep(1.6,.4,fw)); vec3 t; float sh=texture2D(uS,w/36000.+.5).r*step(max(abs(w.x),abs(w.y)),17900.)+step(17900.,max(abs(w.x),abs(w.y))); { float k=smoothstep(.93,.75,n.y); if(k>.01&&d<5000.) n=normalize(n+(vec3(ns(w3*.055),.5,ns(w3.zyx*.055+7.))-.5)*k*.9); } ${t.skin} float nl=max(dot(n,uSun),0.)*mix(.25,1.,sh); c=t*(vec3(.34,.42,.58)+SC*nl*.72); ${t.glow||""} c=air(c,vP);`,{vend:sc("1.0015"),def:`uniform sampler2D uS;
`+Bv,u:{uS:{value:e.shade}}})),-5.1),t.palms&&Wu(s,t.palms(ui?130:300).flatMap(([x,d,S])=>[zn.x+x,t.land(x,d)-.3,zn.z+d,S])),t.trees){let x=t.leaf||=await Bn("trees.webp",{srgb:!1,aniso:4}),{treeMat:d,dropMat:S}=Zu(e,x,t.pine,t.tint),v=t.trees(ui?1500:4200),p=new _n(1,1),_=new Rn;_.setAttribute("position",p.attributes.position),_.setIndex(p.index),_.setAttribute("iT",new pn(new Float32Array(v.flatMap(([b,g,y])=>[zn.x+b,t.land(b,g)-.4,zn.z+g,y])),4)),_.setAttribute("iC",new pn(new Float32Array(v.flatMap(b=>b[3])),3)),_.instanceCount=v.length,s(new at(_,d),-3),ui||s(new at(_,S),-4.5)}return Object.assign({G:n,add:s},qu(s,t.h,Vv))}var Cf=(i,e,t,n,s=.82)=>({sea:r=>r.replace("c=mix(deep,sky",`vec2 dq=(w-vec2(${Rf}))/${e.toFixed(1)}*.5+.5; float dep=max(abs(dq.x-.5),abs(dq.y-.5))<.5?texture2D(uD,dq).r*16.-12.:-12.; float shl=smoothstep(-10.,0.,dep); deep=mix(${t},${n},shl*shl); c=mix(deep,sky`).replace(/c=air\(c,vP\);$/,`{ float fr=ns(vec3(w*.33,t*.3)); float su=smoothstep(-2.6,-.2,dep+(fr-.5)*2.+sin(t*.7+n1*9.)*.5); c=mix(c,vec3(1.05,1.1,1.15),clamp(su,0.,1.)*${s}); } c=air(c,vP);`),wash:()=>{let a=new Uint8Array(589824);for(let h=0;h<384;h++)for(let u=0;u<384;u++)a[(h*384+u)*4]=we((i(((u+.5)/384*2-1)*e,((h+.5)/384*2-1)*e)+12)/16)*255;let l=new Dr(a,384,384);return l.magFilter=l.minFilter=An,l.needsUpdate=!0,{def:"uniform sampler2D uD;",u:{uD:{value:l}}}}}),Hv=(i,e,t=1150)=>{let n;return()=>{if(n)return n;let s=720,r=240,a=Object.assign(document.createElement("canvas"),{width:r,height:r}),l=a.getContext("2d"),h=l.createImageData(r,r),u=t*2/r;for(let x=0;x<r;x++)for(let d=0;d<r;d++){let S=(d-r/2)*u,v=(x-r/2)*u,p=i.land(S,v),_=e(S,v,p),b=p<0&&i.sea?0:we((i.land(S+u,v+u)-p)*3.2,-70,70);h.data.set([_[0]-b,_[1]-b,_[2]-b*.8,255],(x*r+d)*4)}l.putImageData(h,0,0);let f=Object.assign(document.createElement("canvas"),{width:s,height:s}),c=f.getContext("2d");c.imageSmoothingQuality="high",c.drawImage(a,0,0,s,s),c.globalAlpha=.18,c.fillStyle="#e8d6a8",c.fillRect(0,0,s,s),c.globalAlpha=1;let o=s/2/t;for(let[x,,d]of i.plan){if(x==="nest"||x==="tent")continue;let S=Wt[x].h;c.fillStyle=Wt[x].ship||x==="dam"||x==="v2"?"#c3240f":"#3f3a30";for(let[v,p,_=0]of d){let b=Math.abs(Math.sin(_))>.7,g=Math.max(5,(b?S[2]:S[0])*o),y=Math.max(5,(b?S[0]:S[2])*o);c.fillRect(s/2+v*o-g,s/2+p*o-y,g*2,y*2)}}return c.strokeStyle="#c3240f",c.lineWidth=10,c.beginPath(),c.ellipse(s/2,s/2,268,220,.03,.2,6.6),c.stroke(),n={c:f,a:[s/2,s/2],b:[s/2,s/2],N:s}}};function Vv(i,e,{IRON:t,CON:n,DARK:s,arch:r}){let a=(u,f,c,o,x=!1,d=1)=>{let S=([p,_,b=0],g)=>{let y=g/c*2*Zn,M=Math.cos(y)*_,m=Math.sin(y)*_*d;return x?[M,p,m]:[M,m+b,p]},v=p=>{let _=p/c*2*Zn;return x?[Math.cos(_),.1,Math.sin(_)]:[Math.cos(_),Math.sin(_),0]};for(let p=0;p+1<f.length;p++)for(let _=0;_<c;_++)u([S(f[p],_),S(f[p],_+1),S(f[p+1],_+1),S(f[p+1],_)],o(p,_),0,[v(_),v(_+1),v(_+1),v(_)])};i.sub=e((u,f)=>{let c=[.105,.115,.12],o=[.17,.18,.18];a(u,[[-38,.2,1.2],[-34,2,.9],[-24,3.9,.3],[-8,4.7,0],[10,4.7,0],[26,3.5,.4],[35,1.5,1],[38,.2,1.4]],12,(x,d)=>d<6?o:c,!1,.8),f(0,3.1,-2,1.9,1,33,[.13,.125,.115],.3),f(0,4,0,2.3,5,6,o),f(0,4,6.5,2,2.6,2.4,o),f(0,9,0,2.5,.5,6.2,c),f(.4,9,-1,.22,6.5,.22,c),f(-.5,9,1,.16,4.6,.16,c),f(0,4,-14,.9,1.8,.9,c),f(0,5.4,-17,.22,.4,3.6,c)}),i.pen=e((u,f)=>{let c=[.47,.46,.43],o=[.4,.39,.365];for(let x of[-36.5,-18.5,0,18.5,36.5])f(x,-4,1,2.6,19,32,c);f(0,15,0,39.5,6.5,34.5,c),f(0,21.5,-2,36,2.6,30,o),f(0,-4,-31,38,20,1.6,o);for(let x of[-27.5,-9.2,9.2,27.5])f(x,-4,-14,6.6,19,1,s),f(x,12.4,33.4,6.6,2.6,.5,[.3,.2,.13],.3),f(x,17.2,34.7,3.4,2.2,.3,[.75,.72,.62]);for(let x of[-28,28])f(x,24.1,-6,4,3,4,c),f(x,27.1,-6,3,.8,3,s)});let l=(u,f,c)=>{let o=p=>-42*(1-(p/264)**2)+10,S=[.56,.54,.49],v=(p,_,b)=>[[0,29],[.25,19],[.55,9],[.85,2.5],[1,1]].map(([y,M])=>[p,y*_,o(p)+M*(_>60?1:.9)+b]);for(let p=0;p<28;p++){let _=-264+p/28*2*264,b=-264+(p+1)/28*2*264,g=c(p,28),y=p%2?.93:1.04,M=v(_,g,0),m=v(b,g,0),w=S.map(D=>D*y);for(let D=0;D+1<M.length;D++)u([M[D],m[D],m[D+1],M[D+1]],w);let C=M.length-1,T=D=>[D,g,o(D)-8],U=D=>[D,0,o(D)-12];u([M[C],m[C],T(b),T(_)],[.36,.35,.32]),u([T(b),U(b),U(_),T(_)],w);for(let[D,F]of[[M,_],[m,b]])for(let H=0;H+1<D.length;H++)u([D[H],D[H+1],[F,D[H+1][1],o(F)-8],[F,D[H][1],o(F)-10]],[.4,.37,.32]);if(g>70){let D=(_+b)/2;for(let F of[1,-7.4])f(D,g,o(D)+F,9.6,1.5,.5,[.6,.58,.52]);p%2&&(f(D,g-9,o(D)+3.3,3,5.5,1.2,s),u([[_+2,g-9,o(_)+4],[b-2,g-9,o(b)+4],[b-2,0,o(b)+30],[_+2,0,o(_)+30]],[.43,.42,.38]))}}};i.dam=e((u,f)=>{l(u,f,()=>74);for(let c of[-96,96]){let o=-42*(1-(c/264)**2)+7;f(c,60,o,9,30,8,[.6,.57,.5]),f(c,90,o,10.5,1.6,9.5,[.36,.22,.17]),f(c,91.6,o,6,4.5,5.5,[.34,.2,.15]);for(let x of[-4,0,4])f(c+x,78,o+8.1,1.1,5,.2,s,.6)}});let h={9:62,10:41,11:22,12:11,13:7,14:9,15:8,16:19,17:47,18:66};i.dam_b=e((u,f)=>{l(u,f,c=>h[c]??74);for(let c of[-96,96]){let o=-42*(1-(c/264)**2)+7;f(c,44,o,9,34,8,[.5,.47,.41])}}),i.bridge=e((u,f)=>{let c=[.21,.235,.2],o=14,x=d=>[-66+d/o*132,9+Math.sin(d/o*Zn)*20];f(0,8,0,78,1.5,6.5,[.36,.34,.3]);for(let d of[-6.8,6.8]){for(let S=0;S<o;S++){let[v,p]=x(S),[_,b]=x(S+1);for(let g of[-.7,.7])u([[v,p-1,d+g],[_,b-1,d+g],[_,b+1,d+g],[v,p+1,d+g]],c);u([[v,p+1,d-.7],[_,b+1,d-.7],[_,b+1,d+.7],[v,p+1,d+.7]],c),S&&f(v,9.5,d,.35,p-9.5,.35,c)}f(0,9.5,d,78,1.3,.25,c)}for(let d=3;d<o-2;d+=2)f(x(d)[0],x(d)[1]-.6,0,.6,1,6.8,c);for(let d of[-69,69])f(d,-8,0,5,17,8,[.52,.49,.43])}),i.tent=e((u,f)=>{let c=[.5,.44,.3],o=[.42,.37,.25];for(let x of[-1,1])u([[x*7,2,9.5],[x*7,2,-9.5],[0,7,-9.5],[0,7,9.5]],c),u([[x*7,0,9.5],[x*7,0,-9.5],[x*7,2,-9.5],[x*7,2,9.5]],o),u([[-7,2,x*9.5],[7,2,x*9.5],[0,7,x*9.5]],o),u([[-7,0,x*9.5],[7,0,x*9.5],[7,2,x*9.5],[-7,2,x*9.5]],o);f(0,0,9.6,1.5,3.6,.1,s)}),i.v2=e((u,f)=>{let c=[.045,.045,.048],o=[.74,.73,.68];a(u,[[2.2,1.7],[5,2.1],[10,2.55],[16,2.75],[22,2.65],[27.5,2.15],[32,1.4],[36,.55],[38.6,.04]],16,(x,d)=>(Math.floor(d/4)+(x<3?0:x<5?1:0))%2?c:o,!0);for(let x=0;x<4;x++){let d=x*Zn/2+Zn/4,S=Math.cos(d),v=Math.sin(d),p=(_,b)=>[S*_,b,v*_];u([p(1.4,2),p(4.9,1.2),p(4.9,5.4),p(2.1,13)],x%2?c:o)}f(0,1.2,0,1.3,1.4,1.3,s)}),i.pad=e((u,f)=>{let c=[.13,.145,.11];f(0,-1,0,7.5,1.9,7.5,[.42,.41,.38]);for(let[x,d]of[[-3,-3],[3,-3],[3,3],[-3,3]])f(x,.9,d,.4,1,.4,c);let o=-12;for(let[x,d]of[[-2.4,-2.4],[2.4,-2.4],[2.4,2.4],[-2.4,2.4]])f(o+x,0,d,.35,37,.35,c);for(let x=4;x<37;x+=5.4)for(let d of[-2.4,2.4])f(o,x,d,2.4,.35,.25,c),f(o+d,x,0,.25,.35,2.4,c),u([[o-2.4,x,d],[o+2.4,x+5,d],[o+2.4,x+5.5,d],[o-2.4,x+.5,d]],c);for(let x of[14,25,33])f(o+5,x,0,4.2,.35,1.5,[.2,.21,.17]),f(o+5,x+1.3,1.5,4.2,.2,.12,c),f(o+5,x+1.3,-1.5,4.2,.2,.12,c);f(o,37,0,3.2,.6,3.2,[.2,.21,.17])})}var Za=i=>(e,t=31,n=14)=>{let s=Uv(t),r=[];for(let a=0;a<e*n&&r.length<e;a++){let l=i(s);l&&r.push(l)}return r},rr=(i,e,t="#ff9a7a",n,s=2)=>{i.shout(e,s,t),n&&Ne.say(n,!0)},ar=i=>170*Math.sin(i*.0012+.4),or=i=>je(-300,560,Ft(-1750,-800,i))+300*Ft(700,2600,i),Li=(i,e,t)=>[ar(i)-or(i)-e,i,t],ts=(i,e,t)=>[ar(i)+or(i)+e,i,t],ys=(i,e,t)=>[ar(i)+or(i)*e,i,t],Gv=(i,e)=>{let t=Math.abs(i-ar(e))-or(e)+(bn(i*.006,e*.006)-.5)*60*Ft(150,260,Math.abs(i-ar(e))-or(e)),n=Ft(5200,3300,e+(bn(i*6e-4,4)-.5)*1800);if(t<0)return-12*Ft(0,-46,t);let s=Ft(900,3800,t),r=Ft(165,760,t)*(270+330*sr(i*.0011+3,e*.0011))+s*620*sr(i*37e-5,e*37e-5+5,3),a=Ft(190,420,t)*46*(sr(i*.0052,e*.0052+2,3)-.4);return je(-12,4.5*Ft(-1,9,t)+.6*bn(i*.05,e*.05)+Math.max(0,r+a),n)},_s={id:11,name:"\u05D4\u05E4\u05D9\u05D5\u05E8\u05D3",O:zn,steep:!0,sub:!0,from:[1500,-90,200],way:[0,-1],plan:[["bism",[1,1,1],[ys(-260,.12,.06)]],["pen",[2,2,2],[Li(-120,38,Zn/2),Li(-330,38,Zn/2)]],["sub",[3,3,3],[ys(-120,-.84,Zn/2),ys(-330,-.84,Zn/2),ys(-225,-.8,Zn/2)]],["des",[1,2,2],[ys(330,.42,.3),ys(-690,-.2,-.5)]],["trans",[1,1,1],[ys(60,.84,.05)]],["barge",[1,2,2],[ys(560,-.5,.4),ys(-520,.74,0)]],["silo",[4,4,4],[ts(-120,52),ts(-176,52),ts(-120,108),ts(-176,108)]],["hut",[3,3,4],[Li(70,90,Zn/2),Li(120,90,Zn/2),Li(170,90,Zn/2),Li(220,90,Zn/2)]],["bunk",[2,2,3],[Li(430,60),ts(470,64),ts(-620,60)]],["radar",[1,1,1],[ts(200,150)]],["nest",[4,5,7],[Li(-20,34),ts(60,40),ts(-330,40),Li(560,40),Li(-560,40),ts(660,40),Li(300,34)]]],skin:`float cx=170.*sin(p.y*.0012+.4), fww=mix(-300.,560.,smoothstep(-1750.,-800.,p.y))+300.*smoothstep(700.,2600.,p.y), e=abs(p.x-cx)-fww; vec3 rock=mix(vec3(.085,.088,.095),vec3(.25,.245,.24),ns(vec3(w3.x*.035,w3.y*.16,w3.z*.035)))*(.7+.5*n2); vec3 snow=mix(vec3(.60,.64,.70),vec3(.74,.76,.79),n1)*(.93+.1*n3*nf); float s=smoothstep(.60,.78,n.y+(n2-.5)*.22+(n1-.5)*.12); s*=smoothstep(1.,5.,w3.y+n2*3.); t=mix(rock,snow,s); float fo=smoothstep(.52,.68,n1*.5+n0*.5)*smoothstep(150.,230.,e)*smoothstep(330.,200.,w3.y); t=mix(t,vec3(.055,.075,.06)*(.6+.8*n2),fo*.55*s);
    float quay=step(0.,e)*smoothstep(15.,13.,e)*smoothstep(700.,660.,abs(p.y+20.)); t=mix(t,mix(vec3(.30,.295,.28),vec3(.42,.41,.39),n2)*(1.-.25*step(.94,fract(p.y/9.))*smoothstep(1.5,.3,fw)),quay); float road=smoothstep(7.,5.,abs(e-132.)+(n3-.5)*1.5)*smoothstep(760.,700.,abs(p.y+20.)); road=max(road,smoothstep(8.,5.,abs(p.y+60.)+(n3-.5))*step(10.,e)*step(e,132.)); t=mix(t,mix(vec3(.20,.18,.16),vec3(.46,.46,.47),n3*.6+n2*.3),road*.8); t=mix(t,vec3(.31,.30,.28)*(.8+.4*n2),smoothstep(60.,44.,length(p-vec2(cx+fww+80.,-148.))+(n2-.5)*16.)*.7); t=mix(t,vec3(.07,.07,.065),smoothstep(3.2,.6,w3.y+(n2-.5)*1.5)*.8);`,pine:!0,tint:"c=mix(c,vec3(.75,.80,.88)*(.25+nl*.8),smoothstep(.42,.75,b)*.5*smoothstep(-.3,.5,N.y));",trees:Za(i=>{let e=i()<.5?-1:1,t=-1500+i()*2900,n=165+i()*i()*420,s=ar(t)+e*(or(t)+n);if(bn(s*.012,t*.012)<.36||!_s.open(s,t))return null;let r=_s.land(s,t);if(r>300||Math.abs(_s.land(s+9,t)-r)>11)return null;let a=.8+i()*.35;return[s,t,5.5+i()*4,[.2*a,.27*a,.17*a]]}),words:{title:"\u05D4\u05E4\u05D9\u05D5\u05E8\u05D3 \u05D4\u05E7\u05E4\u05D5\u05D0, 1944",go:"\u05D0\u05D5\u05E0\u05D9\u05D9\u05EA \u05DE\u05E2\u05E8\u05DB\u05D4 \u05DE\u05E1\u05EA\u05EA\u05E8\u05EA \u05D1\u05E4\u05D9\u05D5\u05E8\u05D3. \u05DC\u05D4\u05D8\u05D1\u05D9\u05E2 \u05D4\u05DB\u05D5\u05DC!",soft:"\u05D4\u05E4\u05D9\u05D5\u05E8\u05D3 \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",all:"\u05DB\u05DC \u05D4\u05E4\u05D9\u05D5\u05E8\u05D3 \u05E0\u05D5\u05E7\u05D4!",half:"\u05D7\u05E6\u05D9 \u05D4\u05E4\u05D9\u05D5\u05E8\u05D3 \u05E0\u05E7\u05D9!",won:"\u05D4\u05E4\u05D9\u05D5\u05E8\u05D3 \u05E0\u05E7\u05D9, \u05D4\u05E6\u05D9 \u05D4\u05D2\u05E8\u05DE\u05E0\u05D9 \u05D1\u05DE\u05E6\u05D5\u05DC\u05D5\u05EA",say:"j_start",win:"j_win",sHalf:"x_half"},tanks:[],lorries:0,dust:[.62,.64,.68],tone:(i,e,t)=>t<0?[74,104,118]:t<8?[196,198,200]:[214,218,224],make({C:{G:i,on:e},O:t,pose:n}){return{start(){let s=Di[11].T(),r=0;for(let a of s.cars)a.k==="sub"&&(a.home=[a.p.x-t.x,a.p.z-t.z],a.t=16+r++*34,a.s=0,a.wake=0)},move(s,r){if(s.k!=="sub")return;s.t-=r;let[a,l]=s.home;if(s.t>0){n(s,t.x+a,Math.sin(i.t*.8+s.seed)*.25,t.z+l,1,.05,0),s.wake=0;return}s.s||rr(e,"\u05E6\u05D5\u05DC\u05DC\u05EA \u05D1\u05D5\u05E8\u05D7\u05EA \u05DC\u05D9\u05DD \u05D4\u05E4\u05EA\u05D5\u05D7!","#ff9a7a","j_sub");let h=Math.min(21,3-s.t*1.6);s.s+=h*r;let u=o=>{let x=Ft(0,300,o),d=l+Math.max(0,o-60)*Ft(0,140,o);return[je(a+Math.min(o,90),ar(d)-or(d)*.36,x),d]},f=u(s.s),c=u(s.s+6);n(s,t.x+f[0],Math.sin(i.t*.8+s.seed)*.25,t.z+f[1],c[0]-f[0],c[1]-f[1],h),s.wake=h/21,f[1]>2700&&(s.t=V(14,24),s.s=0)}}}},Wv=(i,e)=>{let t=Math.hypot(i,e*1.3),n=Ft(1e3,720,Math.abs(i))*Ft(640,430,Math.abs(e)),s=i*.0062+bn(i*.0021,e*.0021)*4.5+e*.0017,r=s-Math.floor(s),a=(r<.74?Ft(0,1,r/.74):Ft(1,0,(r-.74)/.26))*(8+26*bn(i*.0012+3,e*.0012))*Ft(.25,.55,bn(i*8e-4,e*8e-4+9))*Ft(5200,2400,t),l=bn(i*42e-5+1.7,e*42e-5+2.2)*.7+bn(i*.0016,e*.0016)*.3,h=(Ft(.55,.585,l)*120+Ft(.63,.66,l)*90)*Ft(2e3,3e3,t)*(.85+.3*bn(i*.003,e*.003));return 12+(1-n)*(a+bn(i*7e-4,e*7e-4)*26-6)+h},$r=[720,400],Ju={id:12,name:"\u05D4\u05DE\u05D3\u05D1\u05E8",O:zn,strip:[-430,60],from:[1250,-160,210],plan:[["hang",[3,4,4],[[-280,-185],[-180,-185],[-80,-185],[20,-185]]],["ctrl",[1,1,1],[[150,-175]]],["radar",[1,1,1],[[-560,-260]]],["silo",[4,4,4],[[300,-150],[360,-150],[300,-210],[360,-210]]],["pk_he",[3,3,4],[[-280,-90],[-215,-90],[-150,-90],[-85,-90]]],["pk_ju",[2,3,3],[[0,-90],[62,-90],[124,-90]]],["pk_fw",[3,4,5],[[-330,165],[-290,165],[-250,165],[-210,165],[-170,165]]],["bunk",[2,2,3],[[-560,270],[520,290],[640,-130]]],["tank",[5,6,8],Array.from({length:8},(i,e)=>[0,440+e*20]),{extra:!1,col:!0}],["pk_ju",[1,1,1],[[-500,60]],{run:!0}],["tent",[10,10,10],Array.from({length:10},(i,e)=>[60+e%5*34,230+Math.floor(e/5)*40])],["nest",[4,5,7],[[-60,150],[420,130],[-430,60],[460,-70],[230,150],[-400,-220],[-600,90]]]],skin:`vec3 sand=mix(vec3(.34,.215,.105),vec3(.50,.345,.185),n0*.55+n1*.3+n2*.15)*(.93+.14*n3); { float rp=sin(dot(w,vec2(.92,.38))*1.15+n2*7.+n1*9.); sand*=1.+.10*rp*smoothstep(420.,40.,d); } t=sand; float ro=smoothstep(.90,.76,n.y); vec3 rk=mix(vec3(.22,.12,.065),vec3(.42,.255,.145),ns(vec3(w3.x*.006,w3.y*.17,w3.z*.006)))*(.75+.45*n2); t=mix(t,rk,ro*smoothstep(30.,60.,w3.y)); t=mix(t,sand*.82,smoothstep(.5,.75,ns(vec3(w*.045,8.)))*.35);
    vec3 hard=mix(vec3(.30,.245,.175),vec3(.40,.335,.245),n2)*(.9+.16*n3); float ap=bx(p,vec2(-60.,-115.),vec2(300.,62.)+(n2-.5)*9.,6.); ap=max(ap,bx(p,vec2(-250.,150.),vec2(115.,34.)+(n2-.5)*9.,6.)); ap=max(ap,bx(p,vec2(-200.,0.),vec2(13.,60.),3.)); ap=max(ap,bx(p,vec2(120.,0.),vec2(13.,60.),3.)); ap=max(ap,bx(p,vec2(-250.,100.),vec2(11.,30.),3.)); t=mix(t,hard,ap*.9); float run=bx(p,vec2(0.,60.),vec2(560.,26.)+(n2-.5)*3.,3.); t=mix(t,mix(vec3(.17,.15,.125),vec3(.25,.22,.18),n2*.6+n3*.4)*(1.-.3*smoothstep(9.,2.,abs(abs(p.y-60.)-5.))*n1),run); float ln=smoothstep(1.1+fw,.5,abs(p.y-60.))*step(.45,fract(p.x/46.))*step(abs(p.x),520.); ln=max(ln,step(abs(abs(p.x)-530.),15.)*step(.5,fract((p.y-60.)/6.5))*step(abs(p.y-60.),23.)); t=mix(t,vec3(.70,.68,.60),ln*run*.65*(.5+.6*n3));
    float ov=length((p-vec2(0.,40.))/vec2(${$r[0]}.,${$r[1]}.)); float tr=smoothstep(.030,.012,abs(ov-1.)); t=mix(t,t*vec3(.74,.72,.70),tr*(.6+.6*n3)); float rd=bx(p,vec2(0.,205.),vec2(470.,7.)+(n3-.5)*3.,3.); t=mix(t,hard*.86,rd*.8); t*=1.-.45*smoothstep(52.,20.,length(p-vec2(330.,-180.))+(n2-.5)*22.);`,palms:Za(i=>{let e=Math.floor(i()*4),[t,n,s]=[[-800,330,90],[830,260,80],[-760,-380,100],[700,-420,90]][e],r=i()*6.28,a=Math.sqrt(i())*s,l=t+Math.cos(r)*a,h=n+Math.sin(r)*a;return[l,h,Math.floor(i()*60)+.6+i()*.39]}),words:{title:"\u05E9\u05D3\u05D4 \u05EA\u05E2\u05D5\u05E4\u05D4 \u05D1\u05DE\u05D3\u05D1\u05E8, 1942",go:"\u05E9\u05D3\u05D4 \u05EA\u05E2\u05D5\u05E4\u05D4 \u05D1\u05DE\u05D3\u05D1\u05E8. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D4\u05DB\u05D5\u05DC \u05DC\u05E4\u05E0\u05D9 \u05E9\u05D9\u05DE\u05E8\u05D9\u05D0\u05D5!",soft:"\u05D4\u05DE\u05D3\u05D1\u05E8 \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",all:"\u05DB\u05DC \u05D4\u05E9\u05D3\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!",half:"\u05D7\u05E6\u05D9 \u05D4\u05E9\u05D3\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!",up:"\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DE\u05E8\u05D9\u05D0\u05D9\u05DD!",won:"\u05D4\u05E9\u05D3\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3, \u05DC\u05D0 \u05E0\u05E9\u05D0\u05E8 \u05D0\u05E3 \u05DE\u05D8\u05D5\u05E1",say:"d_start",win:"d_win",sHalf:"x_half"},tanks:[],lorries:5,road:[-430,205,860],tone:(i,e,t)=>t>60?[150,108,78]:Math.abs(e-60)<26&&Math.abs(i)<560?[122,106,84]:[206,174,124],dust:[.58,.45,.29],make({C:{G:i,on:e,fx:t},O:n,h:s,pose:r,base:a}){let l=Z(),h=Z(),u=8;return{start(){let f=Di[12].T().cars.filter(c=>c.col);u=f.length,f.forEach((c,o)=>{c.i=o});for(let c of Di[12].T().cars)c.run&&(c.t=12)},move(f,c){if(f.col){let S=i.t*.0165-f.i*.052+1.2,v=Math.cos(S)*$r[0],p=40+Math.sin(S)*$r[1];r(f,n.x+v,s(n.x+v,n.z+p),n.z+p,-Math.sin(S)*$r[0],Math.cos(S)*$r[1],10),Math.random()<c*(ui?.9:1.8)&&t.puff(l.copy(f.p).addScaledVector(f.fw,-9).setY(f.p.y+1.5),h.set(1,2.2,0),4,V(13,20),V(2,3.4),{c:[.6,.47,.31],a:.34,drag:.5});return}if(!f.run)return;f.t-=c;let o=S=>s(n.x+S,n.z+60)+a.ju;if(f.t>0)return r(f,n.x-500,o(-500),n.z+60,1,0,0);f.go||(f.go=!0,f.sp=4,f.x=-500,f.up=0,rr(e,"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05DE\u05DE\u05E8\u05D9\u05D0! \u05DC\u05E2\u05E6\u05D5\u05E8 \u05D0\u05D5\u05EA\u05D5","#ff9a7a","d_up")),f.sp=Math.min(96,f.sp+c*9),f.x+=f.sp*c,f.x>230&&(f.up+=c);let x=Math.min(f.up*f.up*3.2,26*f.up),d=f.up>0?Math.min(.26,f.up*.09):0;r(f,n.x+f.x,o(Math.min(f.x,600))+x*.62,n.z+60,1,0,f.sp,d),f.up===0&&Math.random()<c*5&&t.puff(l.copy(f.p).add(h.set(-12,0,V(-9,9))),h.set(-6,2,0),4,20,2.4,{c:[.6,.47,.31],a:.4,drag:.6}),f.x>4200&&(f.go=!1,f.t=9)}}}},Tf=1180,Af=1060,Kr=-70,Jr=-330,qv=i=>1+.08*Math.sin(2*i+2)+.06*Math.sin(3*i+1.5)+.035*Math.sin(5*i)+.018*Math.sin(9*i+1),Ku=(i,e)=>Math.hypot(i/Tf,e/Af)/qv(Math.atan2(e/Af,i/Tf)),Xv=(i,e)=>{let t=Ku(i,e);if(t>1)return-12*Ft(1,1.07,t);let n=i-Kr,s=e-Jr,r=Math.hypot(n,s),a=Math.atan2(s,n),l=(bn(Math.cos(a)*5+9,Math.sin(a)*5+r*.0016)-.5)*Ft(90,260,r)*Ft(780,420,r)*78,h=455*Ft(745,-60,r)**1.25*1.12,u=92*Ft(122,36,r)+8*Ft(150,110,r)*bn(a*3,2);return Ft(1,.9,t)*10+Ft(.99,.82,t)*(bn(i*.011,e*.011)*7*Ft(420,300,e))+Math.max(0,h+l*Ft(0,60,h)-u)},$u=[[2.62,15,900],[-.42,13,1050],[-1.9,13,800],[1.22,12,560]],ns={id:13,name:"\u05D4\u05E8 \u05D4\u05D2\u05E2\u05E9",O:zn,steep:!0,from:[1750,-170,260],orbit:[1640,1480,1450,1290],sub:!0,plan:[["hang",[2,2,2],[[-170,500],[-80,500]]],["hut",[3,3,4],[[-420,520],[-375,520],[-330,520],[-285,520]]],["ctrl",[1,1,1],[[20,510]]],["silo",[4,4,4],[[150,480],[208,480],[150,538],[208,538]]],["pk_fw",[3,3,4],[[-190,600],[-150,600],[-110,600],[-70,600]]],["bunk",[2,3,3],[[-640,380],[520,560],[60,800]]],["radar",[1,1,1],[[420,130]]],["brick",[1,1,1],[[330,520,Zn/2]]],["nest",[4,5,7],[[-30,690],[-520,560],[420,660],[660,330],[-240,690],[-760,120],[230,250]]],["trans",[1,1,1],[[90,1120,.1]]]],ships:[["land",1.3],["des",1.9],["barge",.9],["land",2.5],["des",4.6],["barge",5.6],["land",.3],["land",3.5]],nship:[5,6,8],skin:`vec2 q=p-vec2(${Kr}.,${Jr}.); float R=length(q), an=atan(q.y,q.x); vec3 ash=mix(vec3(.060,.056,.054),vec3(.155,.135,.12),n1*.5+n2*.5); ash=mix(ash,vec3(.23,.115,.07),smoothstep(.5,.8,ns(vec3(w*.006,w3.y*.02)))*smoothstep(90.,300.,w3.y)*.8); ash*=.8+.35*n3; vec3 gre=mix(vec3(.055,.10,.03),vec3(.13,.18,.06),n3*.5+n2*.5); float gr=smoothstep(.36,.56,n1*.55+n2*.25+n0*.2)*smoothstep(.72,.86,n.y)*smoothstep(190.,70.,w3.y+n1*60.); t=mix(ash,gre,gr*.92); t=mix(vec3(.075,.07,.066)*(.8+.5*n2),t,smoothstep(2.,8.,w3.y+n2*2.)); t=mix(t,mix(vec3(.23,.215,.19),vec3(.33,.31,.27),n2)*(.85+.25*n3),max(bx(p,vec2(-60.,560.),vec2(215.,76.)+(n2-.5)*10.,6.),bx(p,vec2(180.,508.),vec2(64.,64.)+(n2-.5)*10.,6.))*.9); float rd=bx(p,vec2(-60.,655.),vec2(500.,7.)+(n3-.5)*3.,3.); rd=max(rd,bx(p,vec2(60.,800.),vec2(7.,150.)+(n3-.5)*3.,3.)); t=mix(t,vec3(.20,.17,.14)*(.8+.4*n2),rd*.85);
    float lava=0., hot=0.; { ${$u.map(([i,e,t])=>`{ float da=mod(an-(${i.toFixed(2)})+.15*sin(R*.0085+1.)+.04*sin(R*.023)+3.14159,6.28318)-3.14159, x=abs(da)*R, wd=${e.toFixed(1)}+R*.030, k=smoothstep(wd*1.9,wd*.9,x+(n2-.5)*14.)*smoothstep(38.,70.,R)*smoothstep(${t}.,${t-60}.,R); lava=max(lava,k); hot=max(hot,k*smoothstep(wd*.95,0.,x+(n2-.5)*9.)); }`).join(" ")} float pool=smoothstep(66.,44.,R+(n2-.5)*14.); lava=max(lava,pool); hot=max(hot,pool); } t=mix(t,vec3(.022,.019,.018),lava*.95);`,glow:"if(lava>.01){ float s1=ns(vec3(vec2(an*R*.6,R)*vec2(.09,.055)-vec2(0.,uT*.16),uT*.05)), s2=ns(vec3(vec2(an*R*.6,R)*vec2(.26,.17)-vec2(0.,uT*.3),4.)); float cr=smoothstep(.34,.74,s1*.62+s2*.38+hot*.16-.05); c+=mix(vec3(1.5,.13,.01),vec3(7.,1.9,.18),cr*hot)*lava*(.10+1.15*cr)*(.25+hot); } c+=vec3(1.1,.20,.04)*smoothstep(150.,40.,R)*.35;",palms:Za(i=>{let e=(i()*2-1)*1100,t=(i()*2-1)*1e3,n=Ku(e,t),s=Math.atan2(t-Jr,e-Kr);if(n>.95||n<.55||!ns.open(e,t)||bn(e*.013+9,t*.013)<.4||$u.some(([a])=>Math.abs(Math.atan2(Math.sin(s-a),Math.cos(s-a)))<.16))return null;let r=ns.land(e,t);return r>90||Math.abs(ns.land(e+6,t)-r)+Math.abs(ns.land(e,t+6)-r)>6?null:[e,t,Math.floor(i()*60)+.6+i()*.39]}),words:{title:"\u05D0\u05D9 \u05D4\u05E8 \u05D4\u05D2\u05E2\u05E9, 1944",go:"\u05D1\u05E1\u05D9\u05E1 \u05E2\u05DC \u05D4\u05E8 \u05D2\u05E2\u05E9. \u05E8\u05E7\u05D8\u05D4 \u05DC\u05DC\u05D5\u05E2 \u05DE\u05E2\u05D9\u05E8\u05D4 \u05D0\u05D5\u05EA\u05D5!",soft:"\u05D4\u05E8 \u05D4\u05D2\u05E2\u05E9 \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",all:"\u05DB\u05DC \u05D4\u05D0\u05D9 \u05E0\u05D5\u05E7\u05D4!",half:"\u05D7\u05E6\u05D9 \u05D4\u05D0\u05D9 \u05E0\u05E7\u05D9!",won:"\u05D4\u05D1\u05E1\u05D9\u05E1 \u05D4\u05D5\u05E9\u05DE\u05D3, \u05D5\u05D4\u05D4\u05E8 \u05D4\u05EA\u05E4\u05E8\u05E5",say:"v_start",win:"v_win",sHalf:"x_half"},tanks:Array.from({length:6},(i,e)=>[-420+e*36,625+e%2*6]),lorries:4,road:[-500,655,860],tone:(i,e,t)=>{let n=Math.hypot(i-Kr,e-Jr);return t<0?[96,132,140]:n<60?[238,92,30]:t>120?[104,92,84]:[112,124,84]},deco:i=>i("pier",60,1010,0,0),make({C:{G:i,me:e,fx:t,on:n,shake:s,after:r},O:a,h:l}){let h=Z(),u=Z(),f=Z(a.x+Kr,446,a.z+Jr),c=[],o=0,x=20,d=0,S=0,v=$u.filter(b=>b[2]>700).map(([b,,g])=>{for(let y=200;y<1400;y+=8){let M=Kr+Math.cos(b-.15*Math.sin(y*.0085+1)-.04*Math.sin(y*.023))*y,m=Jr+Math.sin(b-.15*Math.sin(y*.0085+1)-.04*Math.sin(y*.023))*y;if(Ku(M,m)>1)return Z(a.x+M,1,a.z+m)}return null}).filter(Boolean),p=(b,g=V(5,7.5))=>{let y=h.copy(b).sub(f).divideScalar(g).clone();y.y+=.5*14*g,c.push({p:f.clone(),v:y,t:0,to:b.clone(),life:g})},_=b=>{d=b?13:5,x=V(26,40),t.boom(f,Z(0,60,0),b?9:5),Ne.boom(h.copy(f).sub(e.p),2.2),i.shake=Math.max(i.shake,b?.8:.4),n.pulse(b?1:.5,300);for(let y=0;y<(ui?8:14);y++)r(y*.12,()=>t.puff(u.copy(f).add(h.set(V(-40,40),V(0,60),V(-40,40))),h.set(V(-45,45),V(90,210),V(-45,45)),60,V(190,320),V(9,14),{c:[.05,.043,.04],a:.85,hot:2.5,drag:.5,keep:1}));for(let y=0;y<(ui?14:26);y++)r(V(0,1.6),()=>t.puff(f,h.set(V(-55,55),V(70,190),V(-55,55)),V(16,34),6,V(1.6,3),{kind:3,c:[1,.36,.07],a:.9,drag:.35,up:-32}));let g=b?Di[13].T().cars.filter(y=>y.state==="fly"&&y.p.y<300).sort(()=>Math.random()-.5).slice(0,4):[];for(let y of g)p(y.p);for(let y=0;y<(b?5:7);y++){let M=V(0,6.28),m=V(260,900),w=Z(f.x+Math.cos(M)*m,0,f.z+Math.sin(M)*m);w.y=l(w.x,w.z),p(w)}};return{erupt:_,start(){c.length=0,x=16,d=0},hole(b){d>0||i.mode!=="fly"||Math.hypot(b.x-f.x,b.z-f.z)>150||b.y<250||(i.score+=1500,rr(n,"\u05D4\u05D4\u05E8 \u05D4\u05EA\u05E4\u05E8\u05E5 \u05E2\u05DC \u05D4\u05D1\u05E1\u05D9\u05E1! +1500","#ffb45e","v_boom",2.4),_(!0))},wreck(){return i.left||r(1.5,()=>_(!0)),!1},live(b){if(d-=b,(x-=b)<0&&_(!1),(o-=b)<0&&(o=ui?.62:.38,t.puff(u.copy(f).add(h.set(V(-30,30),-20,V(-30,30))),h.set(V(3,9),V(20,32),V(-3,3)),46,V(150,230),V(11,15),{c:[.085,.078,.075],a:.62,hot:.7,drag:.09,keep:1})),(S-=b)<0){S=.5;let g=v[Math.floor(Math.random()*v.length)];g&&t.puff(u.copy(g).add(h.set(V(-16,16),0,V(-16,16))),h.set(3,V(9,15),0),12,V(50,80),V(4,6),{c:[.8,.82,.84],a:.45,drag:.3})}for(let g=c.length-1;g>=0;g--){let y=c[g];if(y.t+=b,y.v.y-=14*b,y.p.addScaledVector(y.v,b),t.glow(y.p,42,[1,.4,.09],1,.07),Math.random()<b*(ui?2:5)&&t.puff(y.p,u.copy(y.v).multiplyScalar(.1),9,V(22,36),V(2,3.4),{c:[.06,.05,.048],a:.7,hot:1.5,drag:.6}),y.t>y.life*.6&&y.p.y<l(y.p.x,y.p.z)+2){c.splice(g,1),l(y.p.x,y.p.z)<.6?Di[13].T().foam(y.p,2):(t.boom(y.p.setY(y.p.y+3),Z(0,5,0),1.8),Di[13].T().R.hole?.(h.copy(y.p).setY(20),8)),Ne.boom(h.copy(y.p).sub(e.p),1),s(y.p,240);for(let m of Di[13].T().cars)m.state==="fly"&&Di[13].T().dist(m,y.p)<26&&Di[13].T().hurt(m,75,y.p)}}}}}},ci=60,Ni=i=>130*Math.sin(i*.0016)*Ft(150,900,Math.abs(i)),Pf=i=>i>0?je(236,400,Ft(60,620,i)):je(246,560,Ft(-90,-700,i)),Yv=(i,e)=>{let t=Math.abs(i-Ni(e)),n=t-Pf(e),s=je(300,780,Ft(90,560,Math.abs(e))),r=n<=0?0:Ft(0,s,n)*(230+250*sr(i*.0012+7,e*.0012+1))+Ft(500,3200,n)*560*sr(i*4e-4+2,e*4e-4,3)+Ft(40,300,n)*34*(sr(i*.006,e*.006,3)-.35);return(e<0?-14:6+bn(i*.03,e*.03)*.8-9*Ft(46,26,t+(bn(e*.01,3)-.5)*12))+Math.max(0,r)+Ft(2600,9e3,Math.abs(e))*60},Qr=i=>-42*(1-(i/264)**2),Jn={id:14,name:"\u05D4\u05E1\u05DB\u05E8",O:zn,steep:!0,from:[1350,-60,170],lake:ci,plan:[["dam",[1,1,1],[[0,-10,0,-2]]],["nest",[3,3,3],[[-165,Qr(-165)-3,0,72],[165,Qr(165)-3,0,72],[0,Qr(0)-3,0,72]]],["brick",[1,1,1],[[-120,110]]],["shop",[1,1,1],[[130,130]]],["main",[1,1,1],[[190,250]]],["stack",[2,2,2],[[-185,110],[-185,160]]],["bridge",[1,1,2],[[Ni(380),380,0,4],[Ni(900),900,0,4]]],["silo",[4,4,4],[[-210,300],[-152,300],[-210,358],[-152,358]]],["hall",[1,1,1],[[180,520]]],["hut",[3,3,4],[[-190,480],[-145,480],[-100,480],[-235,480]]],["bunk",[2,2,3],[[-430,190],[450,330],[420,-230]]],["radar",[1,1,1],[[-520,-120]]],["barge",[1,2,2],[[-130,-420,.5,ci],[170,-640,-.6,ci]]],["land",[1,1,2],[[60,-300,1.2,ci],[-200,-760,.2,ci]]],["nest",[1,2,4],[[-60,250],[90,430],[-330,420],[300,640]]]],skin:`float cc=130.*sin(p.y*.0016)*smoothstep(150.,900.,abs(p.y)), wv=p.y>0.?mix(236.,400.,smoothstep(60.,620.,p.y)):560., e=abs(p.x-cc); vec3 gra=mix(vec3(.085,.135,.035),vec3(.17,.215,.075),n2*.5+n1*.5)*(.85+.3*n3); { vec2 fq=mat2(.94,.34,-.34,.94)*p/vec2(150.,92.); vec2 fi=floor(fq); float fh=h1(vec3(fi,3.)); vec2 fe=abs(fract(fq)-.5); vec3 fc=fh<.3?vec3(.33,.28,.12):fh<.55?vec3(.15,.20,.06):fh<.75?vec3(.24,.24,.10):vec3(.10,.155,.045); fc*=.9+.18*n3; float fl=smoothstep(.97,.995,n.y)*step(0.,p.y)*smoothstep(700.,900.,p.y); gra=mix(gra,fc*(1.-.5*smoothstep(.47,.495,max(fe.x,fe.y))),fl); } vec3 fo=mix(vec3(.035,.06,.022),vec3(.075,.11,.04),n2)*(.7+.6*n3); float fm=smoothstep(.97,.90,n.y+(n1-.5)*.10)*smoothstep(430.,330.,w3.y+n1*90.); t=mix(gra,fo,fm); vec3 rk=mix(vec3(.17,.16,.145),vec3(.36,.345,.315),ns(vec3(w3.x*.04,w3.y*.14,w3.z*.04)))*(.75+.45*n2); t=mix(t,rk,smoothstep(.76,.62,n.y+(n2-.5)*.12)); t=mix(t,vec3(.70,.73,.78),smoothstep(430.,520.,w3.y+(n1-.5)*120.)*smoothstep(.55,.72,n.y)); t=mix(t,mix(vec3(.25,.235,.205),vec3(.38,.36,.32),n2),smoothstep(4.8,2.5,w3.y)*step(0.,p.y)); if(p.y<30.) t=mix(t,mix(vec3(.26,.235,.20),vec3(.36,.33,.28),n2),smoothstep(${ci+7}.,${ci+2}.,w3.y+n2*3.));
    float rd=smoothstep(8.,6.,abs(p.x-cc-98.)+(n3-.5)*1.5)*step(70.,p.y); rd=max(rd,smoothstep(7.,5.,abs(p.y-380.)+(n3-.5))*step(e,330.)*step(70.,e)); rd=max(rd,bx(p,vec2(0.,230.),vec2(230.,5.),2.)*step(40.,e)); t=mix(t,mix(vec3(.32,.295,.25),vec3(.44,.41,.35),n2),rd*.85); float ap=max(bx(p,vec2(-140.,120.),vec2(75.,72.)+(n2-.5)*9.,5.),bx(p,vec2(160.,170.),vec2(72.,118.)+(n2-.5)*9.,5.)); ap=max(ap,bx(p,vec2(-181.,329.),vec2(58.,58.)+(n2-.5)*9.,5.)); t=mix(t,mix(vec3(.28,.27,.245),vec3(.38,.365,.33),n2)*(.85+.25*n3),ap*.9);`,trees:Za(i=>{let e=-1300+i()*3300,t=i()<.5?-1:1,n=60+Math.pow(i(),1.4)*620,s=Ni(e)+t*(Pf(e)+n);if(!Jn.open(s,e)||bn(s*.01,e*.01)<.3)return null;let r=Jn.land(s,e);if(r<ci+9&&e<30||r>330||Math.abs(Jn.land(s+9,e)-r)>10)return null;let a=.8+i()*.4,l=i();return[s,e,5.5+i()*4,l<.7?[.19*a,.28*a,.15*a]:[.3*a,.37*a,.17*a]]}),words:{title:"\u05D4\u05E1\u05DB\u05E8 \u05D4\u05D2\u05D3\u05D5\u05DC, 1943",go:"\u05D4\u05E1\u05DB\u05E8 \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05E4\u05E8\u05D5\u05E5 \u05D0\u05D5\u05EA\u05D5, \u05D5\u05D4\u05DE\u05D9\u05DD \u05D9\u05E2\u05E9\u05D5 \u05D0\u05EA \u05D4\u05E9\u05D0\u05E8!",soft:"\u05D4\u05E1\u05DB\u05E8 \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",all:"\u05DB\u05DC \u05D4\u05E2\u05DE\u05E7 \u05E0\u05D5\u05E7\u05D4!",half:"\u05D7\u05E6\u05D9 \u05D4\u05E2\u05DE\u05E7 \u05E0\u05E7\u05D9!",won:"\u05D4\u05E1\u05DB\u05E8 \u05E0\u05E4\u05E8\u05E5, \u05D4\u05E2\u05DE\u05E7 \u05E0\u05E7\u05D9",say:"w_start",win:"w_win",sHalf:"x_half"},tanks:Array.from({length:7},(i,e)=>[Ni(560+e*34)+98,560+e*34]),lorries:0,tone:(i,e,t)=>e<0&&t<ci?[92,130,140]:Math.abs(i-Ni(e))<36&&e>0?[104,138,142]:t>60?[104,118,82]:[150,160,104],wet:i=>{let e=i.x-zn.x,t=i.z-zn.z;return t<Qr(we(e,-262,262))+4?i.y<Jn.lake+4:Math.abs(e-Ni(t))<36&&Jn.h(i.x,i.z)<4},make({C:{G:i,me:e,fx:t,on:n,W:s,shake:r,after:a},O:l,pose:h,x:u}){let f=Z(),c=Z(),o={uF:{value:-400},uG:{value:0},uL:{value:ci},uH:{value:0}},x=-1,d=-400,S=0,v=(_,b,g,y,M)=>{let m=[],w=[];for(let T=0;T<=b;T++)for(let U=0;U<=_;U++)m.push(...g(U/_*2-1,T/b));for(let T=0;T<b;T++)for(let U=0;U<_;U++){let D=T*(_+1)+U,F=D+_+1;w.push(D,F,D+1,D+1,F,F+1)}let C=new Xt;return C.setAttribute("position",es(3,m)),C.setIndex(w),u.add(new at(C,It("",y,M(Ou),{side:Gt,vdef:"uniform float uF,uG,uL,uH;",def:"uniform float uF,uG;",u:o,vend:sc("1.0006")})),-5)};v(20,40,(_,b)=>{let g=_*900,y=Qr(we(g,-262,262))-1;return[l.x+g,0,l.z+je(y,-5200,b**1.8)]},"vP=vec3(position.x,uL,position.z)-uO;",_=>_.replace("c=mix(deep,sky","deep=mix(vec3(.010,.060,.060),vec3(.020,.105,.090),n0); c=mix(deep,sky")),v(ui?22:40,ui?120:220,(_,b)=>{let g=-60+b**1.5*7e3;return[_*520+Ni(g),0,g]},`float v=position.z, u=position.x; float k=smoothstep(uF,uF-170.,v), y=.9+uH*k*(1.+.55*smoothstep(uF-230.,uF-70.,v)*uG)+k*uG*sin(v*.09+uT*3.+u*.05)*1.1; y=mix(y,mix(uL,y,smoothstep(-58.,70.,v)),uG*smoothstep(112.,66.,abs(u))*step(v,71.)); y=mix(-30.,y,max(step(1.,v),uG*step(abs(u),112.))); vP=vec3(${l.x}.+u,y,${l.z}.+v)-uO;`,_=>_.replace("c=mix(deep,sky",`float fv=w.y-${l.z}.-uF, br=smoothstep(30.,-120.,fv)*uG; deep=mix(mix(vec3(.02,.075,.07),vec3(.035,.12,.10),n0),vec3(.20,.155,.10)*(.7+.6*n1),br); F=mix(F,F*.35,br); c=mix(deep,sky`).replace(/c=air\(c,vP\);$/,`{ vec2 fw2=w*vec2(.10,.035)+vec2(0.,-t*1.9); float q1=ns(vec3(fw2,t*.4)), q2=ns(vec3(fw2*3.1+q1*2.,t*.9)); float fo=smoothstep(-330.,-20.,fv)*step(fv,40.)*(.45+.75*q2); fo=max(fo,smoothstep(260.,20.,w.y-${l.z}.)*smoothstep(170.,90.,abs(w.x-${l.x}.))*(.4+.8*q2)); fo=max(fo,smoothstep(.62,.80,q1*.6+q2*.4)*.65); c=mix(c,vec3(.98,1.,1.)*(.75+.35*q2),clamp(fo,0.,1.)*uG*br); } c=air(c,vP);`));let p=()=>Di[14].T();return{start(){x=-1,d=-400,Jn.lake=ci,o.uF.value=-400,o.uG.value=0,o.uL.value=ci,o.uH.value=0},wreck(_,b,g){if(_.k!=="dam")return _.p.y>60&&_.k==="nest"&&g.v.set(0,0,0),!1;x=0,g.own=!0,p().wrecks.push(g),i.slow=1.7,rr(n,"\u05D4\u05E1\u05DB\u05E8 \u05E0\u05E4\u05E8\u05E5! \u05D4\u05E9\u05D9\u05D8\u05E4\u05D5\u05DF \u05D1\u05D3\u05E8\u05DA","#9fe0ff","w_break",3);for(let y=0;y<16;y++)a(y*.09,()=>{let M=Z(l.x+V(-90,90),V(12,74),l.z+V(-30,6));t.boom(M,Z(0,6,20),V(1.6,3)),y%3===0&&Ne.boom(f.copy(M).sub(e.p),1.7),t.chunk(M,Z(V(-10,10),22,40),8,4.5,30)});for(let y of p().cars)y.state==="fly"&&y.k==="nest"&&y.p.y>60&&Math.abs(y.p.x-l.x)<110&&a(.5,()=>p().kill(y));return!0},move(_){Wt[_.k].ship&&(_.p.y=Jn.lake+Math.sin(i.t*.7+_.seed)*.25,_.v2.set(0,0,0))},live(_){if(x<0)return;x+=_,d=-40+Math.max(0,x-.5)*82;let b=Ft(0,2.2,x);if(o.uG.value=b,o.uF.value=d,o.uH.value=je(0,je(19,10,Ft(8,60,x)),b),Jn.lake=o.uL.value=ci-26*Ft(1,45,x),d<5200){let g=f.set(l.x+Ni(d)+V(-230,230),9,l.z+d).clone();if(g.distanceTo(e.p)<3200)for(let y=0;y<(ui?1:2);y++)g.x=l.x+Ni(d)+V(-260,260),t.puff(g,Z(V(-6,6),V(10,24),V(26,50)),9,V(24,42),V(1,1.9),{c:[.8,.82,.82],a:.75,drag:.8});r(f.set(l.x+Ni(d),10,l.z+d),330),(S-=_)<0&&(S=.55,Ne.boom(f.sub(e.p),.7))}Math.random()<_*9&&t.puff(f.set(l.x+V(-80,80),V(8,30),l.z+V(10,70)),Z(V(-5,5),V(8,22),V(12,30)),14,V(40,70),V(1.6,3),{c:[.82,.85,.87],a:.6,drag:.5});for(let g of p().cars){if(g.state!=="fly"||Wt[g.k].ship)continue;let y=g.p.z-l.z;y>30&&y<d&&g.p.y<15&&p().kill(g)}},draw(_,b){for(let g of p().wrecks)g.k==="dam"&&u.put("dam_b",g.p,g.q,_,{soot:.12})}}}},Zv=(i,e)=>{let t=Ft(900,640,Math.abs(i))*Ft(640,400,Math.abs(e)),n=Math.hypot(i,e);return 9+(1-t)*(bn(i*.0016+4,e*.0016)*46+bn(i*.0055,e*.0055)*9-12+Ft(3500,14e3,n)*330*sr(i*21e-5,e*21e-5+3,3))},ac=[[-250,-60],[-85,-130],[85,-60],[250,-130],[0,50]],oc={id:15,name:"\u05D4\u05D8\u05D9\u05DC\u05D9\u05DD",O:zn,from:[1200,-150,210],plan:[["v2",[5,5,5],ac],["hall",[1,1,1],[[-430,60]]],["shop",[1,1,1],[[440,40]]],["still",[1,1,1],[[-270,180]]],["silo",[4,4,4],[[170,170],[228,170],[170,228],[228,228]]],["acid",[1,1,1],[[-180,190]]],["brick",[1,1,1],[[340,190]]],["hut",[3,3,4],[[-420,-190],[-370,-190],[-320,-190],[-470,-190]]],["bunk",[2,2,3],[[-560,250],[560,260],[470,-230]]],["radar",[1,1,1],[[620,-230]]],["nest",[4,5,7],[[-80,190],[60,-240],[400,250],[-520,-70],[330,-40],[-160,-250],[90,250]]]],skin:`float yardk=smoothstep(860.,780.,abs(p.x)+(n1-.5)*120.)*smoothstep(560.,480.,abs(p.y)+(n1-.5)*120.); vec3 gra=mix(vec3(.095,.14,.04),vec3(.205,.225,.085),n2*.4+n1*.6)*(.85+.3*n3); gra=mix(gra,vec3(.27,.23,.13),smoothstep(.55,.8,ns(vec3(w*.03,4.)))*.5); vec3 fc; { vec2 fq=mat2(.96,.28,-.28,.96)*p/vec2(260.,170.); vec2 fi=floor(fq); float fh=h1(vec3(fi,3.)); vec2 fe=abs(fract(fq)-.5); fc=fh<.25?vec3(.34,.29,.13):fh<.5?vec3(.14,.20,.06):fh<.7?vec3(.25,.26,.10):fh<.82?vec3(.24,.17,.11):vec3(.105,.16,.045); fc*=(.88+.2*n3)*(1.-.55*smoothstep(.478,.496,max(fe.x,fe.y))); } vec3 fo=mix(vec3(.033,.055,.02),vec3(.07,.10,.036),n2)*(.65+.7*n3); float fm=smoothstep(.47,.53,ns(vec3(w*.0013,7.))*.7+n1*.3+smoothstep(1500.,900.,length(p))*.25); t=mix(mix(fc,fo,fm),gra,yardk);
    vec3 con=mix(vec3(.30,.295,.27),vec3(.42,.41,.375),n2)*(.85+.25*n3); { vec2 q=abs(fract(p/9.)-.5); con*=1.-.22*smoothstep(.47,.5,max(q.x,q.y))*smoothstep(1.6,.3,fw); } float pad=0.,bu=0.,pl=0.; ${ac.map(([i,e])=>`{ float r=length(p-vec2(${i}.,${e}.)); pad=max(pad,smoothstep(31.,29.5,r)); bu=max(bu,smoothstep(24.,5.,r+(n2-.5)*9.)); pad=max(pad,bx(p,vec2(${i}.,${e>0?"78.":"-10."}),vec2(7.,${Math.abs(e>0?e-78:e+10)}.),1.5)); pl=max(pl,smoothstep(1.,.3,abs(r-27.))); }`).join(" ")} pad=max(pad,bx(p,vec2(0.,-10.),vec2(560.,8.),1.5)); pad=max(pad,bx(p,vec2(0.,105.),vec2(470.,8.),1.5)); pad=max(pad,bx(p,vec2(0.,45.),vec2(8.,62.),1.5)); pad=max(pad,bx(p,vec2(-440.,60.),vec2(62.,105.)+(n2-.5)*7.,4.)); pad=max(pad,bx(p,vec2(440.,40.),vec2(56.,80.)+(n2-.5)*7.,4.)); pad=max(pad,bx(p,vec2(199.,199.),vec2(58.,58.)+(n2-.5)*7.,4.)); pad=max(pad,bx(p,vec2(-226.,184.),vec2(76.,48.)+(n2-.5)*7.,4.)); t=mix(t,con,pad); t=mix(t,vec3(.68,.62,.40),pl*.6*(.5+.6*n3)); t*=1.-.72*bu; float rd=bx(p,vec2(0.,300.),vec2(900.,7.)+(n3-.5)*3.,3.); t=mix(t,vec3(.36,.32,.25)*(.8+.35*n2),rd*.85);`,trees:Za(i=>{let e=(i()*2-1)*2300,t=(i()*2-1)*1900;if(Math.abs(e)<800&&Math.abs(t)<480||bn(e*.0045+2,t*.0045)<.42||!oc.open(e,t))return null;let n=.8+i()*.4;return[e,t,5.5+i()*4.5,i()<.62?[.19*n,.27*n,.14*n]:[.31*n,.38*n,.17*n]]},20),words:{title:"\u05DE\u05E9\u05D2\u05E8\u05D9 \u05D4\u05D8\u05D9\u05DC\u05D9\u05DD, 1944",go:"\u05D4\u05D8\u05D9\u05DC\u05D9\u05DD \u05E2\u05D5\u05DE\u05D3\u05D9\u05DD \u05DC\u05D4\u05E9\u05EA\u05D2\u05E8. \u05DC\u05E4\u05D5\u05E6\u05E5 \u05D0\u05D5\u05EA\u05DD \u05E2\u05DC \u05D4\u05DE\u05E9\u05D2\u05E8!",soft:"\u05D4\u05DE\u05E9\u05D2\u05E8\u05D9\u05DD \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",all:"\u05DB\u05DC \u05D4\u05D0\u05EA\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3!",half:"\u05D7\u05E6\u05D9 \u05D4\u05D0\u05EA\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3!",won:"\u05D4\u05D0\u05EA\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3, \u05D0\u05E3 \u05D8\u05D9\u05DC \u05DC\u05D0 \u05D9\u05E4\u05D2\u05E2",say:"r_start",win:"r_win",sHalf:"x_half"},tanks:Array.from({length:8},(i,e)=>[-180+e*30,285+e%2*6]),lorries:5,road:[-430,300,860],tone:(i,e)=>Math.abs(i)<820&&Math.abs(e)<520?[158,164,108]:bn(i*.0045+2,e*.0045)<.42?[170,166,110]:[92,110,72],deco:i=>{for(let[e,t]of ac)i("pad",e,t)},make({C:{G:i,me:e,fx:t,on:n,shake:s},O:r,h:a,pose:l}){let h=Z(),u=Z(),f=null,c=9,o=0,x=()=>Di[15].T(),d=S=>{S.p.set(r.x+S.home[0],a(r.x+S.home[0],r.z+S.home[1])+.9,r.z+S.home[1]),S.q.identity(),S.qi.identity(),S.v2.set(0,0,0)};return{start(){f=null,c=8;let S=0;for(let v of x().cars)v.k==="v2"&&(v.home=ac[S++],v.v=0,v.fly=!1,d(v))},wreck(S){if(S===f){if(S.fly)return i.score+=3e3,rr(n,"\u05D9\u05D9\u05E8\u05D5\u05D8! \u05D4\u05D8\u05D9\u05DC \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5 \u05D1\u05D0\u05D5\u05D5\u05D9\u05E8 +3000","#7dffb0","r_air"),f=null,c=7,!0;f=null,c=7}return!1},move(S,v){if(S!==f)return;S.t-=v;let p=Math.ceil(S.t);if(S.t>0){p!==o&&(p===20||p===10||p<=5)&&(o=p,p===20?rr(n,"\u05D8\u05D9\u05DC \u05DE\u05EA\u05DB\u05D5\u05E0\u05DF \u05DC\u05E9\u05D9\u05D2\u05D5\u05E8!","#ffb45e","r_ready"):p===10?n.shout("\u05E9\u05D9\u05D2\u05D5\u05E8 \u05D1\u05E2\u05D5\u05D3 10 \u05E9\u05E0\u05D9\u05D5\u05EA!",1.5,"#ff9a7a"):(n.shout(String(p),.8,"#ff9a7a"),Ne.beep(700,.1,.12))),Math.random()<v*5&&t.puff(h.copy(S.p).add(u.set(V(-4,4),V(1,9),V(-4,4))),u.set(V(2,7),1,V(-3,3)),3,V(10,17),V(1.2,2.2),{c:[.82,.84,.87],a:.5,drag:.6});return}if(!S.fly){S.fly=!0,S.v=0,S.noshade=!0,n.shout("\u05E9\u05D5\u05D2\u05E8! \u05D0\u05E4\u05E9\u05E8 \u05E2\u05D5\u05D3 \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05D5\u05EA\u05D5",2,"#ff9a7a"),Ne.rocket(),Ne.boom(h.copy(S.p).sub(e.p),1.8),s(S.p,700);for(let b=0;b<14;b++){let g=b/14*6.28;t.puff(h.copy(S.p).setY(S.p.y+3),u.set(Math.cos(g)*46,5,Math.sin(g)*46),10,V(38,58),V(3,5),{c:[.72,.69,.64],a:.75,drag:1.3})}}S.v+=v*(7+S.v*.09),S.p.y+=S.v*v;let _=S.p.y-10;S.p.z-=v*S.v*Math.min(.22,_*2e-4),S.v2.set(0,S.v,0),t.glow(h.copy(S.p).add(u.set(0,-3,0)),62,[1,.62,.25],1,.07),t.puff(h,u.set(V(-4,4),-30,V(-4,4)),5,13,.32,{kind:1,a:1,drag:.4}),Math.random()<v*(ui?9:16)&&t.puff(h.copy(S.p).add(u.set(0,-12,0)),u.set(V(-6,6),-12,V(-6,6)),7,V(26,44),V(4,7),{c:[.78,.77,.75],a:.7,drag:.6}),S.p.y>2300&&(S.fly=S.noshade=!1,S.v=0,d(S),f=null,c=12,rr(n,"\u05D4\u05D8\u05D9\u05DC \u05D1\u05E8\u05D7, \u05D4\u05D1\u05D0 \u05DB\u05D1\u05E8 \u05E2\u05DC \u05D4\u05DE\u05E9\u05D2\u05E8","#ffb45e"))},live(S,v){if(f||!v||(c-=S)>0)return;let p=x().cars.filter(_=>_.k==="v2"&&_.state==="fly");p.length&&(f=p.sort((_,b)=>b.p.distanceTo(e.p)-_.p.distanceTo(e.p))[Math.floor(V(0,Math.min(2,p.length)))],f.t=20.4,o=0)}}}};for(let[i,e,t]of[[_s,Gv],[Ju,Wv],[ns,Xv],[Jn,Yv],[oc,Zv]])i.land=Fv(e,i.plan),i.open=kv(i.plan),i.ground=(n,s)=>zv(n,s,i),i.h=(n,s)=>Math.max(i.sub?0:-1e9,i.land(n-zn.x,s-zn.z)),i.chart=null;Jn.h=(i,e)=>{let t=i-zn.x,n=e-zn.z,s=Jn.land(t,n);return n<Qr(we(t,-262,262))+2?Math.max(s,Jn.lake):s};Object.assign(_s,Cf(_s.land,2900,"mix(vec3(.006,.032,.045),vec3(.012,.060,.068),n0)","vec3(.045,.13,.125)",".45"));Object.assign(ns,Cf(ns.land,1700,"mix(vec3(.008,.055,.095),vec3(.012,.10,.13),n0)*1.2","vec3(.05,.27,.25)"));for(let i of[_s,Ju,ns,Jn,oc])i.chart=Hv(i,i.tone,i===_s?1250:i===ns?1700:950);var Ui=[Xu,_s,Ju,ns,Jn,oc],jr=Object.fromEntries(Ui.map(i=>[i.id,i])),hi=i=>i===5||i>10,Di=Object.fromEntries(Ui.map(i=>[i.id,{T:()=>i.T}]));var gn=Z(0,1,0),ea=Math.PI/180,Qu=2250,lr=18370,lc=Z(12442,0,13517).normalize(),tn=lc.clone(),Fi=Z(),cr=new Et,If=830,ur=i=>{tn.copy(i),Fi.crossVectors(tn,gn).normalize(),cr.setFromAxisAngle(gn,Math.atan2(-tn.x,-tn.z))};ur(lc);var ta=[{name:"\u05E7\u05DC",duel:[4,2],n:6,more:6,waves:4,pair:1,aim:3.4,hurt:.55,lives:4,help:5,need:[44,12],slow:66,cars:"LFBTPBBFPTBPBT",rail:15,ships:11,sea:10,tough:.75},{name:"\u05E8\u05D2\u05D9\u05DC",duel:[5,2],n:8,more:8,waves:4,pair:2,aim:2.5,hurt:.9,lives:3,help:4,need:[58,16],slow:72,cars:"LFBTPBFPBTBPBFBTP",rail:17,ships:15,sea:12,tough:1},{name:"\u05E7\u05E9\u05D4",duel:[6,3],n:9,more:9,waves:5,pair:2,aim:2.1,hurt:1,lives:3,help:2.8,need:[76,21],slow:77,cars:"LFBTPBFPBTPFBBTPFBTB",rail:20,ships:20,sea:14,tough:1.25}],$v=[[0,0,0],[-68,-6,58],[68,10,64],[-140,20,125],[140,-10,118],[-205,14,190],[205,2,184],[-72,40,180],[72,-26,188]];function Lf(i,e,t,n){let s=Z(),r=Z(),a=Z(),l=Z(),h=new Et,u=new Et,f=new _t,c={p:Z(),q:cr.clone(),v:130,vel:Z(),roll:0,pit:0,yaw:0,thr:.75,pull:1,bank:0},o={mission:1,mode:"menu",kind:"p51",level:1,t:0,hull:100,heat:0,jam:0,rockets:6,lives:3,kills:0,down:0,left:0,togo:lr,foes:[],score:0,shots:0,hits:0,mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,calm:0},x=!1,d=0,S=0,v=!1,p=0,_=0,b=0,g=[],y=[],M=[],m=[],w=[],C=0,T=0,U=0,D=0,F=0,H=Z(),q=[],oe,N,$=0,K=0,Y=null,ce=()=>o.mission>1,Pe=()=>ta[o.free||o.soft?0:o.level],Qe=()=>yt[o.kind],ue=(E,te)=>q.push([E,te]),A=(E,te)=>te.set(0,0,-1).applyQuaternion(E),B=()=>{g=[],y=[],o.stopped=!1,m=[],w.length=0,q=[],t.clear(),Y=null,o.tips=null,o.slow=0,o.run=0,o.lastKill=-99,o.lever=0,o.tanks=0,o.duel=0,d=0,v=!1,Bi.start(),Object.assign(o,{falling:0,rest:4,foes:[],mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,heat:0,jam:0})},I=(E=1e3)=>{let te=ce()&&o.mode!=="menu";if(te)o.free||ur(xe.dir(s)),H.copy((xe.nearest(c.p)?.f||xe.head).p),an()?c.p.copy(H.copy(xe.core||(xe===De?ks:xe.head.p))).setY(i.h(H.x,H.z)).addScaledVector(tn,-(xe.from?.[0]||900)).addScaledVector(Fi,xe.from?.[1]||-330).addScaledVector(gn,xe.from?.[2]||210):c.p.copy(H).addScaledVector(tn,-760).addScaledVector(Fi,-430).addScaledVector(gn,175);else{let be=E<=1e3;c.p.copy(H).addScaledVector(tn,be?-470:-E).addScaledVector(gn,be?-62:95)}c.q.copy(cr),!te&&E<=1e3&&c.q.multiply(h.setFromAxisAngle(s.set(1,0,0),.1)),te&&(f.lookAt(c.p,s.copy(H).add(Z(0,30,0)),gn),c.q.setFromRotationMatrix(f)),c.v=150,c.roll=c.pit=c.yaw=0,o.hull=Qe().hull,o.rockets=Qe().rockets,o.heat=0,o.calm=3,Y&&(t.drop(Y),Y=null)},R=E=>{let te=E>2&&E<7?"ju":"he",be=$v[E];return{k:te,big:!0,slot:be,p:Z(),v:Z(),q:cr.clone(),qi:new Et,hp:{body:120,e0:27,e1:27,w0:62,w1:62},dead:[!1,!1],burn:[0,0],soot:0,flash:0,broken:0,seed:V(0,9),gun:V(1,4),trails:[null,null],state:"fly"}},O=(E,te)=>({k:E,big:!1,p:Z().copy(c.p).setY(Math.max(c.p.y,i.h(c.p.x,c.p.z)+260)).addScaledVector(tn,1500+te*120).addScaledVector(Fi,(te?1:-1)*190).addScaledVector(gn,130),v:tn.clone().multiplyScalar(-1),sp:150,q:new Et().setFromAxisAngle(gn,Math.atan2(tn.x,tn.z)),qi:new Et,hp:{body:yt[E].hp,wing:20},dead:[!1],burn:[0],soot:0,flash:0,broken:0,seed:V(0,9),gun:0,trails:[null],state:"come",st:0,side:te?1:-1,bank:0}),X=()=>{if(B(),o.free=o.mission===9,o.soft=hi(o.mission)&&!!o.fun,At(),ct.R?.show(ce()&&!Tn()),an()&&xe.show(!0),o.free)return j();if(ce())return G();ur(lc),xe.hide(),D=0,F=6,oe=N=!1,K=0,H.copy(gs).addScaledVector(tn,-lr).setY(Qu),Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,togo:lr,lives:Pe().lives,won:!1,planes:1}),o.foes=Array.from({length:Pe().n},(E,te)=>R(te)),o.left=o.all=Pe().n+Pe().more,_=Pe().more,b=3.2,I(),Me(),le.n=0,ue(1.2,()=>{Ne.say("start",!0),n.shout("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05EA \u05DB\u05D5\u05DC\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D2\u05E9\u05E8!",3.6)})},G=()=>{D=0,F=24,Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:Pe().lives,won:!1,planes:1}),o.foes=[...xe.start()],o.left=o.all=o.foes.filter(E=>!E.extra).length,I(),o.calm=5,Me(),le.n=0,ue(1.2,()=>{if(an()){Ne.say(xe===De?"p_start":xe.words?xe.words.say:"s_start",!0),n.shout(xe===De?"\u05D4\u05DE\u05E4\u05E2\u05DC \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05EA \u05DB\u05D5\u05DC\u05D5!":xe.words?o.soft?xe.words.soft:xe.words.go:"\u05D4\u05E6\u05D9 \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05D8\u05D1\u05D9\u05E2 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D7\u05D5\u05E3!",3.6);return}Ne.say("t_start",!0),n.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05D5\u05EA\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05EA\u05D7\u05E0\u05D4!",3.6),Ne.whistle?.(s.copy(xe.head.p).sub(c.p))})},W=Z(),ae=0,Ee=0,j=()=>{F=14,D=0,Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:0,won:!1,planes:1,togo:0,left:0,all:0}),xe.start(),ur(xe.dir(s)),o.foes=[...xe.cars],I(),$n.start(),ae=5,Ee=0,Me(),le.n=0,ue(1.2,()=>{Ne.say("f_start",!0),n.shout("\u05D4\u05DB\u05D5\u05DC \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",3.6,"#7dffb0"),Ne.whistle?.(s.copy(xe.head.p).sub(c.p))})},me=E=>E.state!=="gone"&&E.state!=="fall",_e=(E,te)=>{xe.update(E,te),$n.update(E,te);let be=xe.cars.some(ne=>ne.state==="fly"),Ke=xe.head;(!be||o.togo<=5||Ke.state==="gone"&&o.t-xe.halt>50&&Ke.p.distanceTo(c.p)>1500)&&(Ee+=E)>(be?.1:14)&&(Ee=0,o.foes=o.foes.filter(ne=>!xe.cars.includes(ne)),o.foes.push(...xe.start(!1)),Ne.whistle?.(s.copy(xe.head.p).sub(c.p)),n.shout("\u05E8\u05DB\u05D1\u05EA \u05D7\u05D3\u05E9\u05D4 \u05D9\u05E6\u05D0\u05D4 \u05DC\u05D3\u05E8\u05DA",1.8,"#ffd45e"));let mt=o.foes.filter(ne=>ne.big&&!ne.car&&me(ne));if(mt.length){if(H.addScaledVector(tn,62*E),H.distanceTo(c.p)>6500)for(let ne of mt)ne.state="gone",ne.trails.forEach(ot=>t.drop(ot));ae=22}else if((ae-=E)<0&&te){x&&(s.copy(A(c.q,r)).setY(0),s.lengthSq()>.05&&ur(s.normalize().clone())),H.copy(c.p).addScaledVector(tn,x?1e3:1500).addScaledVector(Fi,V(-200,200)).setY(i.h(c.p.x,c.p.z)+(xe.steep?640:x?380:520)),x=!1;for(let ne of[0,1,2]){let ot=R(ne);o.foes.push(ot),z(ot,.01)}n.shout("\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DE\u05E2\u05DC\u05D9\u05DA!",1.6,"#ffd45e")}if(!o.foes.filter(ne=>!ne.big&&!ne.car&&me(ne)).length&&te&&(F-=E)<0){for(let ne=0;ne<2;ne++)o.foes.push(O(ne?"bf":"fw",ne));F=16,n.shout("\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1! \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E8\u05D3\u05D5\u05E3 \u05D0\u05D7\u05E8\u05D9\u05D4\u05DD",1.8,"#ff9a7a")}o.foes=o.foes.filter(ne=>ne.state!=="gone"||xe.cars.includes(ne))},Ae=()=>xe.steep,Fe=()=>{B(),o.free=o.soft=!1,ct.R?.show(!1),xe.hide(),xe=ct,$n.hide(),ur(lc),H.copy(gs).addScaledVector(tn,-lr).setY(Qu),o.mode="menu",I(1500)},Be=()=>{let E=["kill1","kill2","kill3"][K++%3];Ne.say(E)},et=(E,te)=>{if(!(E.state==="fall"||E.state==="gone")){if(E.how=te,o.down+=E.big?1:0,o.kills++,o.run=o.t-(o.lastKill??-99)<11?(o.run||1)+1:1,o.lastKill=o.t,o.score+=(E.big?1e3:600)*o.run,Ne.down(),o.left===1&&E.big&&!o.free?o.slow=1.5:E.p.distanceTo(c.p)<420&&te!=="fall"&&(o.slow=Math.max(o.slow||0,.5)),o.free?(n.shout(E.big?"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC!":"\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.8,"#ffd45e"),E.big?Be():Ne.say("fighter")):E.big?(o.left--,n.shout(o.left?`\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC! \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.left}`:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5!",2.2,"#ffd45e"),o.left===1?Ne.say("last",!0):o.left&&(te==="wing"?Ne.say("wing"):Be())):(n.shout("\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.6,"#ffd45e"),Ne.say("fighter")),o.run>1&&(o.left||o.free)&&ue(.75,()=>n.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][o.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.3,"#ff8a4a")),n.pulse(.7,120),te==="blow"){t.boom(E.p,E.v2||E.v,E.big?3.3:1.6),Ne.boom(s.copy(E.p).sub(c.p),E.big?1.5:1),qe(E.p,E.big?260:140);for(let be of[1,2])m.push(st(E,be,E.big?40:28));if(E.state="gone",E.big)for(let be of o.foes)be!==E&&be.big&&be.state==="fly"&&be.p.distanceTo(E.p)<62&&J(be,"body",16,be.p);E.trails.forEach(be=>t.drop(be));return}if(E.state="fall",E.ft=0,E.big)for(let be=0,Ke=2+Math.floor(V(0,3));be<Ke;be++)ue(.7+be*.55+V(0,.4),()=>{E.state==="fall"&&t.jump(l.set(0,-1.5,1).applyQuaternion(E.q).add(E.p),E.vel)});if(E.spin=Z(V(-.25,-.12),V(-.2,.2),V(.3,.9)*(Math.random()<.5?-1:1)),te==="wing"){let be=E.broken===1?1:2;m.push(st(E,be,9)),E.spin.z=(be===1?1:-1)*V(2.2,3.4),E.spin.x=-.35,t.boom(a.set((be===1?-1:1)*yt[E.k].span*.45,0,yt[E.k].eng[0][2]+2).applyQuaternion(E.q).add(E.p),E.v2||E.v,.75),Ne.boom(s.copy(E.p).sub(c.p),.9)}E.vel=(E.v2||E.v).clone(),E.trails[0]||(E.trails[0]=t.trail({w0:E.big?2.4:1.1,w1:E.big?26:13,life:13,a:.85}))}},st=(E,te,be)=>({k:E.k,p:E.p.clone(),q:E.q.clone(),v:(E.v2||E.v).clone().multiplyScalar(.75).add(Z((te===1?-1:1)*be,V(4,12),0).applyQuaternion(E.q)),a:Z().randomDirection(),w:V(2,5),only:te,t:9}),qe=(E,te)=>{let be=we(1-E.distanceTo(c.p)/te);o.shake=Math.max(o.shake,be),o.flash=Math.max(o.flash,be*1.4),be>.1&&n.pulse(be,200)},J=(E,te,be,Ke)=>{if(E.car)return(E.ground?$n:xe).hurt(E,be,Ke);if(E.flash=.5,E.state==="fall"){E.extra=(E.extra||0)+be,E.extra>(E.big?22:8)&&E.ft>.5&&(t.boom(E.p,E.vel,E.big?1.8:1),Ne.boom(s.copy(E.p).sub(c.p),1.2),qe(E.p,200),o.score+=200,E.trails.forEach(Re=>t.drop(Re)),E.state="gone");return}let mt=be/Pe().need[E.big?0:1];if(E.wound=(E.wound||0)+mt,E.last=te,E.big){let Re=te==="e1"||te==="w1"?1:te==="e0"||te==="w0"||Math.random()<.5?0:1;te[0]==="e"&&(E.eng=(E.eng||0)+mt),!E.trails[Re]&&E.wound>.22&&!E.trails[1-Re]&&(E.trails[Re]=t.trail({w0:1.2,w1:13,life:7,a:.55,c:[.3,.3,.3]})),!E.burn[0]&&!E.burn[1]&&(E.eng>.22||E.wound>.55)&&(E.dead[Re]=!0,E.burn[Re]=.01,E.soot=1,o.score+=150,t.boom(a.set(...yt[E.k].eng[Re]).applyQuaternion(E.q).add(E.p),E.v2,.42),Ne.boom(s.copy(E.p).sub(c.p),.55),t.drop(E.trails[Re]),E.trails[Re]=t.trail({w0:1.8,w1:20,life:10,a:.85}))}else!E.trails[0]&&E.wound>.3&&(E.trails[0]=t.trail({w0:.5,w1:6,life:5,a:.6,c:[.2,.2,.2]}),E.soot=.5);E.wound>=1&&Nt(E)},Nt=E=>{let te=E.last||"body";te[0]==="w"||Math.random()<.2?(E.broken=te==="w0"?1:te==="w1"?2:Math.random()<.5?1:2,et(E,"wing")):et(E,te==="body"&&Math.random()<.65?"blow":"fall")},Tt=(E,te,be,Ke)=>{s.copy(te).sub(E.p);let mt=yt[E.k].span+4+Ke;r.copy(be).sub(te);let Re=r.length(),ne=we(-s.dot(r)/(Re*Re));if(a.copy(s).addScaledVector(r,ne).lengthSq()>mt*mt)return null;s.applyQuaternion(E.qi),r.applyQuaternion(E.qi);let ot=null,Je=2;for(let Lt of yt[E.k].hits){let Mt=0,pt=1;for(let Jt=0;Jt<3;Jt++){let Qt=s.getComponent(Jt)-Lt[Jt],L=r.getComponent(Jt),ee=Lt[Jt+3]+Ke;if(Math.abs(L)<1e-6){Math.abs(Qt)>ee&&(Mt=9);continue}let ge=(-ee-Qt)/L,re=(ee-Qt)/L;ge>re&&([ge,re]=[re,ge]),Mt=Math.max(Mt,ge),pt=Math.min(pt,re)}Mt<=pt&&Mt<Je&&!(Lt[6]==="w0"&&E.broken===1)&&!(Lt[6]==="w1"&&E.broken===2)&&(Je=Mt,ot=Lt[6])}return ot&&[ot,Je]},Rt=(E,te,be="")=>{o.free||o.soft||o.calm>0||o.mode!=="fly"||o.falling||o.immune||(o.hull-=E*Pe().hurt,(o.by??={})[be]=(o.by[be]||0)+E*Pe().hurt,o.hurt=1,o.from=te,o.shake=Math.max(o.shake,.28),Ne.clang(.6+E*.1),n.pulse(.8,70),Math.random()<.35&&n.hole(),o.hull<Qe().hull*.35&&!o.warned?(o.warned=!0,Ne.say("smoke",!0),n.shout("\u05D4\u05DE\u05D8\u05D5\u05E1 \u05E2\u05E9\u05DF! \u05DC\u05D4\u05EA\u05E8\u05D7\u05E7 \u05E8\u05D2\u05E2",2,"#ff9a7a")):o.hull<Qe().hull*.8&&!o.told&&(o.told=!0,Ne.say(ce()?"t_hurt":"hurt")),o.hull<=0&&We())},We=()=>{o.falling=.01,Ne.say("down",!0),n.shout("\u05E0\u05E4\u05D2\u05E2\u05EA!",2,"#ff8a6a"),t.boom(s.copy(c.p).addScaledVector(A(c.q,r),9).add(Z(0,-2,0)),c.vel,.6),Ne.boom(Z(0,-2,-9),1.2),o.shake=1},on=()=>{if(o.falling=0,o.lives--,o.warned=o.told=!1,n.whole(),o.lives<=0){rt(!1,"\u05D0\u05D6\u05DC\u05D5 \u05D4\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD"),o.dark=1,I(1800);return}I(850),o.dark=1,o.calm=5,Ne.say("again",!0),n.shout(`\u05DE\u05D8\u05D5\u05E1 \u05D7\u05D3\u05E9. \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.lives}`,2.4)},rt=(E,te="")=>{if(o.mode==="end"||o.closing)return;o.closing=!0,o.won=E,o.why=te;let be=()=>{o.closing=!1,o.mode="end",E&&(o.score+=Math.round(o.togo/1e3)*250+o.lives*500);let Ke="air-best-"+(["","","t","p","s","i"][o.mission]??"i"+o.mission)+(o.soft?"f":o.level);o.stars=E?[!0,o.lives>=Pe().lives,o.top>=3]:[!1,!1,!1];{let mt="air-star-"+o.mission+(o.soft?"f":o.level),Re=o.stars.filter(Boolean).length;Re>+(localStorage.getItem(mt)||0)&&localStorage.setItem(mt,Re)}o.best=+(localStorage.getItem(Ke)||0),o.record=o.score>o.best,o.record&&localStorage.setItem(Ke,o.best=o.score),n.end()};E?(Ne.say(xe.words?.win||["","win","t_win","p_win","s_win"][o.mission],!0),ue(5,be)):ue(te?1.2:7,be)},ft=()=>{o.bombed=!0,Ne.say("lose",!0),n.shout("\u05D4\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8",3,"#ff9a7a");let E=o.left;for(let te=0;te<4+E*3;te++)ue(2.2+te*.28+V(0,.2),()=>{let be=gs.clone().add(Z(V(-190,190),0,V(-190,190)));be.y=i.h(be.x,be.z)+6,t.boom(be,Z(),3.4),Ne.boom(s.copy(be).sub(c.p),1.6),te%3===0&&w.push({p:be,t:50,n:0,k:2.4})});rt(!1)},z=(E,te)=>{let be=E.slot,Ke=o.t*.5+E.seed;r.copy(H).addScaledVector(Fi,be[0]+Math.sin(Ke*.9)*2.5).addScaledVector(gn,be[1]+Math.sin(Ke*1.3)*2).addScaledVector(tn,-be[2]),E.v2===void 0&&(E.p.copy(r),E.v2=Z(),E.lag=0);let mt=(E.burn[0]>0)+(E.burn[1]>0);if(E.lag+=mt*te*5,r.addScaledVector(tn,-E.lag).addScaledVector(gn,-E.lag*.5),E.v2.copy(r).sub(E.p).divideScalar(Math.max(te,.001)).clampLength(0,130),E.p.copy(r),h.setFromAxisAngle(s.set(0,0,1),Math.sin(Ke*.7)*.035+(E.burn[0]>0?.13:0)-(E.burn[1]>0?.13:0)),E.q.copy(cr).multiply(h),E.qi.copy(E.q).invert(),E.trails.forEach((ne,ot)=>{ne&&!E.burn[ot]&&t.lay(ne,a.set(...yt[E.k].eng[ot]).applyQuaternion(E.q).add(E.p))}),E.burn.forEach((ne,ot)=>{if(!ne||E.state!=="fly")return;E.burn[ot]+=te;let Je=yt[E.k].eng[ot];a.set(...Je).applyQuaternion(E.q).add(E.p),se(a,E.v2,4.4,te),se(r.copy(a).addScaledVector(E.v2,-.06),E.v2,5.6,te),t.lay(E.trails[ot],a),E.wound+=te*.06,E.wound>=1&&E.state==="fly"&&(E.last=ot?"w1":"w0",Nt(E))}),E.state!=="fly"||o.mode!=="fly"||o.falling)return;let Re=E.p.distanceTo(c.p);if(E.gun-=te,E.flash>0&&(E.gun=Math.max(E.gun,2.2),E.burst=0),E.gun<0&&Re<430&&(E.burst||o.guns<(o.level>1?2:1)&&o.rest<0)){o.guns++,E.burst=E.burst||Math.round(V(5,9)),E.gun=.1,--E.burst<=0&&(E.burst=0,E.gun=V(4,8),o.rest=[2.6,1.7,.9][o.level]);let ne=c.p.y>E.p.y,ot=yt[E.k].guns[ne?0:1];a.set(...ot).applyQuaternion(E.q).add(E.p),P(a,E.v2,720,Pe().aim*1.7,.4)}},P=(E,te,be,Ke,mt,Re="gunner")=>{let ne=E.distanceTo(c.p),ot=ne/be;r.copy(c.p).addScaledVector(c.vel,ot).addScaledVector(te,-ot).sub(E).normalize();let Je=Ke*ea*je(1,.62,we(o.t/200));r.add(l.randomDirection().multiplyScalar(Je*Math.sqrt(Math.random()))).normalize(),g.push({p:E.clone(),o:E.clone(),v:r.clone().multiplyScalar(be).add(te),t:1.15,foe:!0,dmg:mt,by:Re}),t.glow(E,2.2,[1,.75,.4],.7,.05)},se=(E,te,be,Ke)=>{Math.random()<Ke*34&&t.puff(E,s.copy(te).multiplyScalar(.82),be*.9,be*2.6,V(.22,.4),{kind:1,a:1,drag:.3})},ie=Z(),ye=Z(),Ue=Z(),Ie=(E,te)=>{E.st+=te;let be=ye.copy(c.p).sub(E.p),Ke=be.length(),mt=A(c.q,Ue),Re=ie,ne=150,ot=.95,Je=-be.dot(mt)/Math.max(Ke,1);if(E.state==="come"){Re.copy(be).addScaledVector(c.vel,Ke/700*.4).addScaledVector(gn,Ke<420?26:0).addScaledVector(Fi,Ke<420?E.side*24:0).normalize(),ne=135;let pt=E.v.dot(be)/Ke;if(E.gun-=te,Ke<720&&Ke>110&&pt>.985&&E.gun<0&&o.mode==="fly"&&!o.falling){E.gun=.075;for(let Jt of[-1,1])P(r.set(Jt*1.8,0,-3).applyQuaternion(E.q).add(E.p).clone(),s.copy(E.v).multiplyScalar(E.sp),780,Pe().aim*1.05,1.1,"fighter")}(Ke<120||Je<0||E.st>16)&&(E.state="over",E.st=0,Ke<220&&Ne.pass(s.copy(E.p).sub(c.p)))}else if(E.state==="over"){Re.copy(c.p).addScaledVector(mt,380).addScaledVector(r.set(1,0,0).applyQuaternion(c.q),E.side*90).addScaledVector(gn,25).sub(E.p);let pt=Re.length();Re.divideScalar(pt),ne=c.v+we(pt*.2,20,95),ot=2.3,Je>.86&&Ke>190&&E.st>1.5&&(E.state="tease",E.st=0),E.st>3&&Je<-.2&&!o.six&&(o.six=1,Ne.say("six"))}else if(E.state==="tease"){let pt=E.st*1.15+E.seed;Re.copy(mt).setY(we(mt.y,-.35,.35)),Re.addScaledVector(r.set(1,0,0).applyQuaternion(c.q).setY(0),Math.sin(pt)*(.34+o.level*.08)).addScaledVector(gn,Math.sin(pt*.73)*.26),r.copy(c.p).addScaledVector(mt,175).sub(E.p),Re.addScaledVector(r,.0022).normalize(),ne=c.v+we((175-Ke)*.3,-28,60),ot=1.05,E.st>11+E.seed*.5&&(E.state="away",E.st=0)}else E.state==="roll"?(Re.set(1,E.st<1.6?0:.22,0).normalize(),ne=105,E.st>5.5&&(E.state=Ke>400?"come":"over",E.st=0)):(Re.copy(tn).lerp(mt,.5).addScaledVector(gn,.34).addScaledVector(Fi,E.side*.3).normalize(),ne=c.v+85,ot=1.1,(Ke>1e3||E.st>11)&&(E.state="come",E.st=0));E.p.y-(xe.steep?Math.max(i.h(E.p.x,E.p.z),i.h(E.p.x+E.v.x*330,E.p.z+E.v.z*330)):i.h(E.p.x,E.p.z))<(ce()?120:350)&&E.state!=="roll"&&(Re.y=Math.max(Re.y,xe.steep?.8:.35),Re.normalize()),E.sp+=we(ne-E.sp,-45*te,60*te);let Mt=E.v.angleTo(Re);if(Mt>1e-4){r.crossVectors(E.v,Re),r.lengthSq()<1e-8&&r.copy(gn),r.normalize();let pt=Math.min(Mt,ot*te);E.v.applyAxisAngle(r,pt).normalize();let Jt=r.dot(gn);E.bank=je(E.bank,we(Jt*Math.min(Mt*3,1.3)*1.15,-1.35,1.35),en(te,3.4))}E.p.addScaledVector(E.v,E.sp*te),E.v2=(E.v2||Z()).copy(E.v).multiplyScalar(E.sp),f.lookAt(Z(),E.v,gn),h.setFromRotationMatrix(f).multiply(u.setFromAxisAngle(s.set(0,0,1),E.bank)),E.q.slerp(h,en(te,9)),E.qi.copy(E.q).invert(),E.trails[0]&&t.lay(E.trails[0],a.set(...yt[E.k].eng[0]).applyQuaternion(E.q).add(E.p))},le={p:Z(),v:Z(0,0,-1),v2:Z(),q:cr.clone(),sp:130,bank:0,st:0,to:null,gun:0,got:0,n:0,k:"p51"},Me=()=>{le.k=o.kind==="p51"?"spit":"p51",le.p.copy(c.p).addScaledVector(tn,60).addScaledVector(Fi,46),le.v.copy(tn),le.q.copy(cr),le.sp=c.v,le.to=null,le.st=0},Ce=E=>{let te=le,be=A(c.q,Ue);if(te.st+=E,te.to&&(te.to.state==="gone"||te.to.state==="fall"||te.st>13)&&(te.to=null,te.st=0),!te.to&&te.st>(te.n?15:9)&&o.mode==="fly"&&!o.closing){let Je=o.foes.filter(Mt=>!(o.free&&Mt.car)&&Mt.state!=="fall"&&Mt.state!=="gone"&&(!Mt.big||o.left>2||o.free)&&Mt!==o.mark),Lt=Je.filter(Mt=>!Mt.big);te.to=Lt[0]||Je[Math.floor(Math.random()*Je.length)]||null,te.st=0,te.n++,te.to&&n.shout(te.to.car?"\u05DE\u05E1\u05E4\u05E8 2 \u05EA\u05D5\u05E7\u05E3 \u05D0\u05D9\u05EA\u05DA!":te.to.big?"\u05DE\u05E1\u05E4\u05E8 2 \u05EA\u05D5\u05E7\u05E3 \u05DE\u05E4\u05E6\u05D9\u05E5!":"\u05DE\u05E1\u05E4\u05E8 2 \u05E2\u05DC \u05DE\u05D8\u05D5\u05E1 \u05D4\u05E7\u05E8\u05D1!",1.6,"#a9dcff")}let Ke,mt=1.15;if(te.to){let Je=te.to,Lt=Je.p.distanceTo(te.p);ie.copy(Je.p).addScaledVector(Je.v2||Je.v,Lt/830).sub(te.p),Je.big&&Lt<190&&ie.addScaledVector(gn,100),ie.normalize(),Ke=we((Je.v2||tn).length()+(Lt-150)*.3,80,190),Lt<520&&Lt>90&&te.v.dot(ie)>.992&&(te.gun-=E)<0&&(te.gun=.07,te.side=-(te.side||1),g.push({p:r.set(te.side*2.2,-.4,-2).applyQuaternion(te.q).add(te.p).clone(),o:Z(),v:ie.clone().add(l.randomDirection().multiplyScalar(.012)).normalize().multiplyScalar(830).add(te.v2),t:1.1,n:te.n,mate:!0}),te.n+=2)}else{ye.copy(c.p).addScaledVector(c.vel,.9).addScaledVector(be,34).addScaledVector(r.set(1,0,0).applyQuaternion(c.q).setY(0).normalize(),48).addScaledVector(gn,5),ie.copy(ye).sub(te.p);let Je=ie.length(),Lt=ie.dot(be);ie.addScaledVector(be,130).normalize(),Ke=we(c.v+Lt*.35-c.v*.3,60,230),mt=1.6+we(Je/300),Je>2600&&Me()}te.p.y-(xe.steep?Math.max(i.h(te.p.x,te.p.z),i.h(te.p.x+te.v.x*330,te.p.z+te.v.z*330)):i.h(te.p.x,te.p.z))<(ce()?95:260)&&(ie.y=Math.max(ie.y,xe.steep?.8:.3),ie.normalize()),s.copy(te.p).sub(c.p);let ne=s.length();ne<24&&ie.addScaledVector(s.divideScalar(ne||1),1.2).normalize(),te.sp+=we(Ke-te.sp,-40*E,45*E);let ot=te.v.angleTo(ie);ot>1e-4&&(r.crossVectors(te.v,ie),r.lengthSq()>1e-9&&(r.normalize(),te.v.applyAxisAngle(r,Math.min(ot,mt*E)).normalize(),te.bank=je(te.bank,we(r.dot(gn)*Math.min(ot*3,1.2),-1.2,1.2),en(E,2.6)))),te.p.addScaledVector(te.v,te.sp*E),te.v2.copy(te.v).multiplyScalar(te.sp),f.lookAt(s.set(0,0,0),te.v,gn),h.setFromRotationMatrix(f).multiply(u.setFromAxisAngle(s.set(0,0,1),te.bank)),te.q.slerp(h,en(E,7))},Ye=(E,te)=>{if(E.ft+=te,E.vel.y-=9.8*te*(E.how==="wing"?1:.72),E.vel.multiplyScalar(Math.exp(-te*.045)),E.p.addScaledVector(E.vel,te),h.setFromAxisAngle(s.set(0,0,1),E.spin.z*te),E.q.multiply(h),f.lookAt(Z(),E.vel,gn),u.setFromRotationMatrix(f),E.how!=="wing")E.q.slerp(u,te*.35);else{r.copy(E.vel).normalize();let Re=A(E.q,s);u.setFromUnitVectors(Re,r),E.q.premultiply(h.identity().slerp(u,te*.6))}E.qi.copy(E.q).invert(),E.soot=1;let be=E.big?4:1.7,Ke=yt[E.k].eng[E.broken===2&&yt[E.k].eng[1]?1:0];a.set(...Ke).applyQuaternion(E.q).add(E.p),se(a,E.vel,be,te),se(a,E.vel,be,te),t.lay(E.trails[0],a),E.trails[1]&&t.lay(E.trails[1],r.set(...yt[E.k].eng[1]||Ke).applyQuaternion(E.q).add(E.p));let mt=i.h(E.p.x,E.p.z);(E.p.y<mt+3||E.ft>45)&&(E.p.y=mt+4,t.boom(E.p,Z(),E.big?3:1.8),Ne.boom(s.copy(E.p).sub(c.p),1.2),w.push({p:E.p.clone(),t:45,n:0,k:E.big?2:1.2}),E.trails.forEach(Re=>t.drop(Re)),E.state="gone")},k=()=>{let E=null,te=9,be=A(c.q,a).clone();o.mark=null;for(let Ke of o.foes){if(Ke.state==="fall"||Ke.state==="gone")continue;let mt=yt[Ke.k],Re=Ke.big?[[...mt.mid],...(mt.eng||[]).filter((ne,ot)=>!Ke.dead[ot])]:[mt.mid];for(let ne of Re){let ot=l.set(...ne).applyQuaternion(Ke.q).add(Ke.p),Je=ot.distanceTo(c.p);if(Je>1300)continue;let Lt=Je/If;r.copy(ot).addScaledVector(Ke.v2||Ke.v,Lt).addScaledVector(c.vel,-Lt).sub(c.p);let Mt=r.clone().normalize(),pt=Mt.angleTo(be),Jt=pt/ea+Je*.0012+(ne===Re[0]&&Ke.big?.25:0);pt<14*ea&&Jt<te+8&&(!E||Jt<E.s)&&(E={f:Ke,r:Je,an:pt,s:Jt,dir:Mt,at:r.clone(),p:ot.clone()})}}return E?(o.mark=E.f,o.lead=E):o.lead=null,E},pe=(E,te)=>{let be=k(),Ke=o.jam>0;if(o.firing=te.fire&&!Ke&&!o.falling,o.heat=o.free||o.soft?0:we(o.heat+(o.firing?E/7.5:-E/3.2)),o.heat>=1&&(o.jam=1.6,n.shout("\u05D4\u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \u05D4\u05EA\u05D7\u05DE\u05DE\u05D5",1.2,"#ffb08a")),o.jam-=E,C-=E,o.firing){for(o.flash=Math.max(o.flash,.16+Math.random()*.16),o.shake=Math.max(o.shake,.1);C<0;){C+=1/24,T=(T+1)%4;let mt=Qe().guns[[0,3,1,2][T]],Re=s.set(...mt).applyQuaternion(c.q).add(c.p).clone(),ne=A(c.q,r).clone(),ot=ne;if(be&&be.r<1100){let pt=Pe().help*ea;ot=be.an<=pt?be.dir.clone():ne.clone().lerp(be.dir,pt/be.an*.9).normalize(),be.an>pt*2.6&&(ot=ne)}let Je=be&&ot!==ne?be.r:420,Mt=c.p.clone().addScaledVector(ot,Je).sub(Re).normalize().add(l.randomDirection().multiplyScalar(.0022)).normalize().multiplyScalar(If).add(c.vel);g.push({p:Re,o:Re.clone(),v:Mt,t:1.25,n:o.shots++,k:o.heavy>0?jl.hit:1}),o.kick=1,T%2&&Ne.knock(),t.glow(Re.clone().addScaledVector(ne,1.2),V(.4,.85),[1,.6,.22],.8,.035),Te(Re,ne)}n.pulse(.45,24)}else C=Math.max(C,0);if(Ne.guns(o.firing),U-=E,te.rocket&&U<0&&o.rockets>0&&!o.falling){U=o.free||o.soft||o.heavy>0?.24:ce()?.3:.55,o.heavy>0||o.rockets--,o.rocketed=!0;let mt=o.wing=-(o.wing||1),Re=s.set(mt*3,-1.3,-1.5).applyQuaternion(c.q).add(c.p).clone();y.push({p:Re,v:c.vel.clone().addScaledVector(A(c.q,r),30),t:0,tr:t.trail({w0:.5,w1:5,life:4,a:.6,c:[.7,.7,.68],gap:10}),aim:be&&be.r<1200&&be.an<9*ea?be.f:null}),Ne.rocket(),Math.random()<.3&&Ne.say("rockets"),n.pulse(1,160),o.shake=Math.max(o.shake,.3)}o.rockets<Qe().rockets&&(o.load=(o.load||0)+E)>(ce()?4:14)&&(o.load=0,o.rockets++),(o.free||o.soft)&&(o.rockets=Qe().rockets)},Te=(E,te)=>{let be=t.L[t.L.length-1];be&&be.v.copy(c.vel)},ke=(E,te)=>{let be=Qe(),Ke=s.set(1,0,0).applyQuaternion(c.q),mt=Ke.y,Re=r.set(0,1,0).applyQuaternion(c.q),ne=A(c.q,a),ot=Math.sqrt(1-Math.min(1,ne.y*ne.y));c.bank=Math.atan2(-mt,Re.y);let Je,Lt=te.y*be.turn,Mt=0;te.free?(Je=te.x*be.roll,Mt=Math.sin(c.bank)*.28*ot):(Je=we((te.x*1.25-c.bank)*3,-be.roll,be.roll)*Os(ot),Mt=Math.sin(c.bank)*.62*be.turn*ot*we(Math.abs(te.x)*1.5+.15),!te.aimed&&Math.abs(te.y)<.06&&ot>.3&&!(ce()&&ne.y<0&&(o.lead||o.t<9)&&c.p.y-i.h(c.p.x,c.p.z)>90)&&(Lt=-Math.asin(we(ne.y,-1,1))*.32)),o.falling&&(Je=Math.sin(o.falling*3)*.5,Lt=-.22,Mt=.05);let pt=c.p.y-i.h(c.p.x,c.p.z);if(o.alt=pt,ce()&&!o.falling){let re=Xe=>c.p.y+c.vel.y*Xe-i.h(c.p.x+c.vel.x*Xe,c.p.z+c.vel.z*Xe),he=Ae()?Math.min(re(.8),re(1.6),re(2.5)):re(1.15),Ve=Ae()?.78:.22,it=we((52-Math.min(he,pt))/34);it>0&&ne.y<Ve&&(Lt=Math.max(Lt,it*1.5*we((Ve-ne.y)*4))),pt<13&&(c.p.y+=13-pt,ne.y<0&&(c.pit=Math.max(c.pit,1)),o.shake=Math.max(o.shake,.4),Rt(E*14,null,"land"))}else if(pt<420&&!o.falling){let re=we((420-pt)/260),he=-ne.y;he>-.2&&(Lt=Math.max(Lt,re*(1.1*we(he*3+.5)))),pt<45&&(c.p.y+=45-pt,Rt(E*30,null,"land")),(!o.low||o.t-o.low>5)&&pt<300&&(o.low=o.t,n.shout("\u05DC\u05DE\u05E9\u05D5\u05DA \u05DC\u05DE\u05E2\u05DC\u05D4!",1.2,"#ff9a7a"))}o.spin=(o.spin??-9)-E,o.spin>0?(Je=o.spinWay*6.283/.95,Lt*=.3,o.immune=!0):o.immune=!1;let Jt=en(E,6.5);c.roll+=(Je-c.roll)*Jt,c.pit+=(Lt-c.pit)*Jt,c.yaw+=((te.yaw||0)*.35-c.yaw)*Jt,h.setFromAxisAngle(s.set(0,0,1),-c.roll*E),c.q.multiply(h),h.setFromAxisAngle(s.set(1,0,0),c.pit*E),c.q.multiply(h),h.setFromAxisAngle(s.set(0,1,0),-c.yaw*E),c.q.multiply(h),h.setFromAxisAngle(gn,-Mt*E),c.q.premultiply(h).normalize();let Qt=be.max*.8,L=o.lead;{let re=1e9,he=Pe().slow;for(let Ve of o.foes)Ve.big&&Ve.state==="fly"&&!(o.free&&Ve.car)&&(re=Math.min(re,Ve.p.distanceTo(c.p)));re<1500&&(Qt=Math.min(Qt,he+14+we((re-180)/1300)*75)),L&&L.r<900&&L.an<16*ea&&!o.falling&&(Qt=we((L.f.v2||c.vel).length()+(L.r-(L.f.big?190:150))*(L.f.big?.11:.2),56,be.max))}if(o.free)(!L||L.f.car)&&(Qt=L&&L.r<1e3?we(60+(L.r-220)*.06,60,105):105);else if(ce()&&!o.falling){let re=ct.nearest(c.p);re&&(Qt=s.copy(re.f.p).sub(c.p).dot(A(c.q,r))/re.r>.3?we(82+(re.r-250)*.075,82,be.max*.82):112)}let ee=o.lever||0;ee>0&&(Qt=je(Qt,be.max*1.08,ee)),ee<0&&(Qt=je(Qt,50,-ee)),te.thr?o.lever=we(ee+te.thr*E*1.1,-1,1):Math.abs(ee)<.12&&(o.lever=0),o.mode!=="fly"&&(Qt=125),c.thr=je(c.thr,we((Qt-48)/(be.max-48)+(Qt-c.v)*.02),en(E,3)),c.v+=we((Qt-c.v)*.9,-38,28)*E-9.8*ne.y*.55*E,c.v=we(c.v,48,be.max*1.3),c.vel.copy(A(c.q,a)).multiplyScalar(c.v),c.p.addScaledVector(c.vel,E);let ge=Math.hypot(c.pit,Mt)*c.v/9.8+1;c.pull=je(c.pull,ge,en(E,5))},ze=(E,te,be)=>{for(let Ke=0;Ke<te;Ke++)t.puff(E,Z(V(-13,13)*be,V(9,34)*be,V(-13,13)*be),2*be,V(8,15)*be,V(1.4,3),{c:[.17,.125,.085],a:.75,drag:1.4})},xe=lf({G:o,me:c,fx:t,on:n,W:i,L:Pe,shake:qe,after:ue,shoot:(...E)=>P(...E),fires:w,finish:(...E)=>rt(...E)}),ct=xe,De=pf({G:o,me:c,fx:t,on:n,W:i,L:Pe,shake:qe,after:ue,shoot:(...E)=>P(...E),fires:w,finish:(...E)=>rt(...E)}),bt=mf({G:o,me:c,fx:t,on:n,W:i,L:Pe,shake:qe,after:ue,shoot:(...E)=>P(...E),fires:w,finish:(...E)=>rt(...E)}),lt=Object.fromEntries(Ui.map(E=>[E.id,Sf({G:o,me:c,fx:t,on:n,W:i,L:Pe,craft:e,shake:qe,after:ue,shoot:(...te)=>P(...te),fires:w,finish:(...te)=>rt(...te)},E)])),$e=lt[5],At=()=>{xe.hide(),xe=o.mission===3?De:o.mission===4?bt:hi(o.mission)?lt[o.mission]:ct},an=()=>xe!==ct,Tn=E=>(xe===bt||xe.words&&(!E||xe.wet(E)))&&o.mode!=="menu",$n=df({G:o,me:c,fx:t,on:n,W:i,shake:qe,after:ue,dirt:ze,shoot:(...E)=>P(...E),fires:w}),_i=E=>{if(v)return!1;let te=o.foes.filter(be=>!be.big&&me(be)).length;if(o.duel>0||(o.duel=1,d=0,S=Pe().duel[0],o.gap=1.4,n.shout("\u05E7\u05E8\u05D1 \u05D0\u05D5\u05D5\u05D9\u05E8! \u05D4\u05DD \u05D1\u05D0\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA",2.4,"#ff9a7a"),Ne.say("duel",!0)),d+=E,S<=0&&!te||d>80)return o.duel=0,v=!0,b=2.6,!1;if(S>0&&te<Pe().duel[1]&&(o.gap-=E)<0){let be=O(S%2?"fw":"bf",S%2);s.copy(A(c.q,r)).setY(0),s.lengthSq()<.05&&s.copy(tn),s.normalize(),be.p.copy(c.p).addScaledVector(s,1250).addScaledVector(r.set(-s.z,0,s.x),be.side*170).addScaledVector(gn,90),be.v.copy(s).negate(),o.foes.push(be),S--,o.gap=1.6}return!0},Bi=vf({G:o,me:c,on:n,after:ue,call:E=>{for(let te of o.foes)!te.car&&te.big===(E===2)&&me(te)&&te.p.distanceTo(c.p)>1900&&(te.state="gone",te.trails.forEach(be=>t.drop(be)));E===1?(F=0,o.soft&&(D=0)):(ae=0,x=!o.foes.some(te=>te.big&&!te.car&&me(te)))}}),Os=E=>we((E-.15)/.4),fr={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1};Fe();let Xn=E=>{let te=o.foes.filter(be=>!be.big&&be.state!=="gone"&&be.state!=="fall").length;if(o.mode==="fly"&&!o.closing&&!te&&!(o.duel>0)&&D<Math.min(ce()?3:9,Pe().waves-(ce()?1:0))&&!(_&&o.left<=_)&&(F-=E)<0&&o.left>1){let be=D++%2?"bf":"fw";for(let Ke=0;Ke<Pe().pair;Ke++){let mt=O(be,Ke);xe.strip?.(mt,Ke),o.foes.push(mt)}F=ce()?26:12,Ne.say(xe.strip?"i_up":"bandits",!0),n.shout(xe.strip?xe.words.up:"\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DC\u05E4\u05E0\u05D9\u05DD!",1.8,"#ff9a7a")}};return{get T(){return xe},train:ct,works:De,ships:bt,island:$e,lands:lt,Fd:$n,L:Pe,G:o,me:c,start:X,menu:Fe,lead:H,H:tn,SIDE:Fi,BRIDGE:gs,get shots(){return g},kill:et,hurt:J,ouch:Rt,finish:rt,spin(E){return o.mode!=="fly"||o.falling||o.spin>-1.2?!1:(o.spin=.95,o.spinWay=E,!0)},update(E,te){o.t+=E,t.begin();for(let Re=q.length-1;Re>=0;Re--)if((q[Re][0]-=E)<=0){let ne=q.splice(Re,1)[0][1];ne()}Bi.count();let be=o.mode==="fly"&&!o.falling;be||(te={...fr}),o.mode==="menu"&&(H.addScaledVector(tn,0),(c.p.distanceTo(gs)<5e3||c.p.z>2e3)&&c.p.copy(H).addScaledVector(tn,-1500),te.x=Math.sin(o.t*.16)*.12),ke(E,te),o.calm-=E,o.shake=Math.max(0,o.shake-E*2.4),o.bite=Math.max(0,(o.bite||0)-E*7),o.kick=Math.max(0,(o.kick||0)-E*16),o.rough=0;for(let Re of o.foes)if(Re.state==="fly"||Re.state==="tease"){s.copy(Re.p).sub(c.p);let ne=s.length(),ot=s.dot(A(c.q,r))/ne,Je=Re.big?210:100;ne<Je&&ot>.93&&(o.rough=Math.max(o.rough,(1-ne/Je)*(Re.big?1:.6)))}if(o.hurt=Math.max(0,o.hurt-E*1.6),o.flash=Math.max(0,o.flash-E*7),o.dark=Math.max(0,o.dark-E*.9),o.falling&&(o.falling+=E,o.dark=we((o.falling-1.7)/.8),o.falling>2.7&&on()),o.free&&o.mode!=="menu")_e(E,be);else if(ce()&&o.mode!=="menu")ur(xe.dir(s)),xe.update(E,be),H.copy(xe.head.p),Xn(E);else if(o.mode==="fly"||o.mode==="end"){if(o.duel>0||H.addScaledVector(tn,Pe().slow*E),!o.closing&&o.mode==="fly"){if(o.togo=Math.max(0,lr-H.distanceTo(s.copy(gs).addScaledVector(tn,-lr).setY(Qu))),o.togo<lr/2&&!oe&&(oe=!0,Ne.say("half",!0),n.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D2\u05E9\u05E8",1.8)),o.togo<3600&&!N&&(N=!0,Ne.say("near",!0),n.shout("\u05D4\u05DD \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D2\u05E9\u05E8!",2.2,"#ff9a7a")),N&&Math.random()<E*3&&o.togo<3600&&t.flak(s.copy(H).addScaledVector(tn,V(60,300)).addScaledVector(Fi,V(-200,200)).addScaledVector(gn,V(-90,60)).clone()),_&&!o.falling&&!o.foes.some(Re=>Re.big&&Re.state==="fly")&&!_i(E)&&(b-=E)<0){let Re=s.copy(c.p).sub(H).dot(tn);H.addScaledVector(tn,Math.max(0,Re+1050)),o.foes=o.foes.filter(ne=>!ne.big||ne.state==="fall");for(let ne=0;ne<_;ne++){let ot=R(ne);o.foes.push(ot),z(ot,.01)}_=0,n.shout("\u05E2\u05D5\u05D3 \u05DE\u05D1\u05E0\u05D4 \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA!",2.4,"#ffd45e"),Ne.say("bandits",!0)}o.left>0&&o.togo<300?ft():o.left<=0&&rt(!0)}Xn(E)}if(o.mode!=="menu"&&Ce(E),be&&!o.closing){for(let Re of o.foes)if(Re.big&&!Re.car&&Re.state==="fly"){s.copy(c.p).sub(Re.p).applyQuaternion(Re.qi);let ne=Math.abs(s.z),ot=Math.hypot(Math.max(0,Math.abs(s.x)-18),s.y);Re.passT=(Re.passT||0)-E,ne<13&&ot<20&&c.v>Pe().slow+22&&Re.passT<0&&(Re.passT=12,o.score+=300,o.slow=Math.max(o.slow||0,.45),o.shake=Math.max(o.shake,.35),Ne.pass(r.copy(Re.p).sub(c.p)),n.pulse(.8,180),n.shout("\u05DE\u05E2\u05D1\u05E8 \u05E6\u05DE\u05D5\u05D3! +300",1.2,"#7dffb0"))}}o.guns=0,o.rest=(o.rest??0)-E;for(let Re of o.foes)Re.burst&&o.guns++;for(let Re of o.foes)if(Re.flash=Math.max(0,Re.flash-E*5),Re.state!=="gone"&&(Re.car||(Re.state==="fall"?Ye(Re,E):Re.big?z(Re,E):Ie(Re,E)),be&&Re.state!=="gone"&&Re.p.distanceToSquared(c.p)<(Re.site?(yt[Re.k].span+20)**2:900))){let ne=Tt(Re,s.copy(c.p).clone(),r.copy(c.p).addScaledVector(c.vel,E).clone(),1.6);ne&&o.calm<0&&(Rt(34/Pe().hurt,Re.p,"ram"),o.mode==="fly"&&(o.calm=1.2),J(Re,ne[0],24,c.p),t.spark(s.copy(c.p).addScaledVector(A(c.q,r),5).clone(),c.vel,8),c.pit+=.5)}o.foes.length>14&&!o.free&&(o.foes=o.foes.filter(Re=>Re.state!=="gone"||Re.big)),o.mode==="fly"?pe(E,te):(o.firing=!1,o.lead=o.mark=null,Ne.guns(!1)),$-=E;for(let Re=g.length-1;Re>=0;Re--){let ne=g[Re];ne.t-=E,ne.o.copy(ne.p),ne.p.addScaledVector(ne.v,E);let ot=ne.t<0;if(ne.foe){s.copy(ne.p).sub(ne.o);let Je=s.length(),Lt=we(r.copy(c.p).sub(ne.o).dot(s)/(Je*Je)),Mt=r.copy(ne.o).addScaledVector(s,Lt).distanceTo(c.p);Mt<2.3&&be?(Rt(ne.dmg*V(2.2,4),ne.o.clone().addScaledVector(ne.v,-1),ne.by),t.spark(s.copy(c.p).addScaledVector(A(c.q,r),3).add(Z(V(-2,2),-.7,0).applyQuaternion(c.q)).clone(),c.vel,3),ot=!0):Mt<9&&!ne.near&&(ne.near=!0,o.spin>0&&be&&!o.free&&Bi.dodge(),Math.random()<.5&&Ne.whizz(r.sub(c.p)))}else for(let Je of o.foes){if(Je.state==="gone")continue;let Lt=Tt(Je,ne.o,ne.p,Je.big?1.1:1.9);if(Lt&&ne.mate){t.spark(l.copy(ne.p).clone(),Je.v2||Je.vel||Je.v,1),(!Je.big||o.left>1||o.free)&&J(Je,Lt[0],Je.big?.5:.9,ne.p),ot=!0;break}if(Lt){let Mt=l.copy(ne.o).lerp(ne.p,Math.min(1,Lt[1])).clone();t.spark(Mt,Je.v2||Je.vel||Je.v,2),o.bite=1,$<0&&($=.075,Ne.bite(),Ne.hit(s.copy(Mt).sub(c.p))),Math.random()<.16&&t.chunk(Mt,Je.v2||Je.vel||Je.v,1,.5,12),o.hits++,o.score+=5,ne.k>1&&p<0&&(p=.13,t.boom(Mt,(Je.v2||Je.vel||Je.v).clone(),.24)),J(Je,Lt[0],ne.k||1,Mt),ot=!0;break}}if(ot){g.splice(Re,1);continue}if(ce()&&!ne.foe&&ne.p.y<i.h(ne.p.x,ne.p.z)){ne.p.y=i.h(ne.p.x,ne.p.z)+.5,ne.n%2?t.puff(ne.p,Z(V(-2,2),V(5,11),V(-2,2)),.5,V(2.5,4.5),V(.5,.9),{c:Tn(ne.p)?[.75,.8,.84]:[.24,.19,.13],a:.6,drag:1.5}):t.glow(ne.p,1.6,[1,.7,.35],.7,.05),g.splice(Re,1);continue}(ne.foe||ne.n%2===0)&&t.tracer(ne.p,ne.v,ne.foe?.026:.022,ne.foe?[.55,1,.45]:ne.k>1?[1,.7,.26]:[1,.42,.1],ne.foe?1.1:ne.k>1?1.9:1)}for(let Re=y.length-1;Re>=0;Re--){let ne=y[Re];ne.t+=E;let ot=ne.v.length(),Je=ne.aim;Je&&Je.state!=="gone"&&Je.state!=="fall"&&(s.copy(Je.p),Je.site&&(s.y+=yt[Je.k].mid[1]*.8),s.addScaledVector(Je.v2||Je.v,Je.p.distanceTo(ne.p)/620).sub(ne.p).normalize(),ne.v.normalize().lerp(s,en(E,2.6)).normalize().multiplyScalar(ot)),ne.v.addScaledVector(r.copy(ne.v).normalize(),(ot<560?420:0)*E);let Lt=ne.p.clone();ne.p.addScaledVector(ne.v,E),t.lay(ne.tr,ne.p),t.puff(ne.p,s.copy(ne.v).multiplyScalar(.9),.6,1.1,.08,{kind:3,c:[1,.7,.35],a:.9});let Mt=ne.t>3.2||ne.p.y<i.h(ne.p.x,ne.p.z);for(let pt of o.foes)if(pt.state!=="gone"&&Tt(pt,Lt,ne.p,pt.car?1.2:5)){Mt=!0;break}if(Mt&&ce()&&ne.p.y<i.h(ne.p.x,ne.p.z)+4&&(ne.p.y=i.h(ne.p.x,ne.p.z)+2,Tn(ne.p)?xe.foam(ne.p,1.6):(xe.R.hole(ne.p,7),ze(ne.p,11,.8))),Mt){t.boom(ne.p,s.copy(ne.v).multiplyScalar(.12).clone(),ce()?1.9:1.25),Ne.boom(s.copy(ne.p).sub(c.p),ce()?1.5:1.1),qe(ne.p,ce()?300:150);for(let pt of o.foes){if(pt.state==="gone"||pt.state==="fall")continue;if(pt.car){let Qt=xe.dist(pt,ne.p);pt.ground?Qt<14&&$n.hurt(pt,30*(1.15-Qt/14)):Qt<15&&xe.hurt(pt,52*(1.15-Qt/15),ne.p);continue}let Jt=pt.p.distanceTo(ne.p)*(pt.big?.55:.75);if(Jt<26){let Qt=s.copy(ne.p).sub(pt.p).applyQuaternion(pt.qi).x;pt.big?(J(pt,Qt<0?"e0":"e1",30,ne.p),pt.state==="fly"&&J(pt,Qt<0?"w0":"w1",26*(1.35-Jt/26),ne.p),pt.state==="fly"&&J(pt,"body",24,ne.p)):J(pt,"body",60,ne.p)}}t.drop(ne.tr),y.splice(Re,1)}}Bi.count(),Bi.update(E,be),p-=E;for(let Re=m.length-1;Re>=0;Re--){let ne=m[Re];ne.t-=E,ne.v.y-=9.8*E,ne.v.multiplyScalar(Math.exp(-E*.35)),ne.p.addScaledVector(ne.v,E),ne.q.premultiply(h.setFromAxisAngle(ne.a,ne.w*E)),Math.random()<E*20&&se(ne.p,ne.v,1.2,.1),ne.t<0&&m.splice(Re,1)}for(let Re=w.length-1;Re>=0;Re--){let ne=w[Re];ne.t-=E,ne.n-=E,ne.n<0&&(ne.n=.75,t.puff(ne.p,Z(6,17,3),16*ne.k,75*ne.k,15,{a:.6,drag:.03,c:[.05,.048,.046],hot:.6})),ne.t<0&&w.splice(Re,1)}let Ke=o.mode==="fly"&&!o.falling&&c.pull>3.1;Ke&&!o.tips&&(o.tips=[0,1].map(()=>t.trail({w0:.1,w1:1.1,life:1.5,a:.55,c:[.8,.82,.85],gap:6}))),o.tips&&(o.tips.forEach((Re,ne)=>{Ke?t.lay(Re,s.set((ne?1:-1)*5.3,-.8,.3).applyQuaternion(c.q).add(c.p),we((c.pull-3.1)*.8)):t.drop(Re)}),Ke||(o.tips=null));let mt=1-o.hull/Qe().hull;o.mode==="fly"&&mt>.62&&(Y||(Y=t.trail({w0:1,w1:8,life:5,a:.5})),t.lay(Y,s.set(0,-.5,4).applyQuaternion(c.q).add(c.p)),Math.random()<E*22&&t.puff(s.set(V(-.4,.4),-.75,-3).applyQuaternion(c.q).add(c.p),r.copy(c.vel).multiplyScalar(.86),.5,1.8,.4,{a:.3*mt,drag:0})),o.mode==="fly"&&(o.hull=Math.min(Qe().hull,o.hull+(o.hurt<=0?E*1.1:0)))},mate:le,fun:Bi,draw(){for(let E of o.foes)E.big&&!E.car&&E.state==="fly"&&E.v2&&yt[E.k].eng.forEach((te,be)=>{!E.burn[be]&&!E.trails[be]&&t.vapour(a.set(te[0],te[1],te[2]+8).applyQuaternion(E.q).add(E.p),tn)});o.mode!=="menu"&&e.put(le.k,le.p,le.q,c.p,{}),ce()&&o.mode!=="menu"&&($n.begin(),xe.draw(c.p),o.free&&$n.draw(c.p,xe.stock),xe.last(),$n.last());for(let E of o.foes)E.state!=="gone"&&!E.car&&e.put(E.k,E.p,E.q,c.p,E);for(let E of m)e.put(E.k,E.p,E.q,c.p,{only:E.only,soot:.7})}}}async function Nf(i){let e=Ci("glove"),t=await Bn("glove.webp"),n=e.attributes.position,s=e.attributes.normal,r=n.count,a=.0082,l=[],h=u=>{let f=new Float32Array(r*3),c=Z(),o=-3.4,x=8.1,d=3.15;for(let S=0;S<r;S++){let v=n.getX(S),p=n.getY(S),_=n.getZ(S),b=we((v-3.1)/1.3)*we((p+13)/3)*(p<1.4?1:0)*(p>-13?1:0);if(v>3.6+Math.max(0,(p+4)*.12)&&p<1.5&&p>-12.5&&u>0){let y=1.25*u*we((v-3.2)/1.6),M=v-3.2,m=_-x+.5,w=Math.cos(y),C=Math.sin(y);v=3.2+M*w-m*C*.4,_=x-.5+M*C+m*w,p=je(p,p*.55-5.4,u*we((v-2.6)/1.4))}else if(p>o){let y=(p-o)*u,M=Math.min(3.3,y/d),m=x+d-_,w=o+Math.sin(M)*m,C=x+d-Math.cos(M)*m;p=u<.02?p:w,_=u<.02?_:C}f[S*3]=v,f[S*3+1]=p-o,f[S*3+2]=_-x-d}return f};for(let u of[!1,!0]){let f=new Xt,c=b=>{if(u)for(let g=0;g<b.length;g+=3)b[g]*=-1;return b},o=c(h(1)),x=c(h(.12));f.setAttribute("position",new hn(o,3)),f.setAttribute("open",new hn(x,3)),f.setAttribute("uv",e.attributes.uv);let d=e.index.array.slice();if(u)for(let b=0;b<d.length;b+=3)[d[b],d[b+1]]=[d[b+1],d[b]];f.setIndex(new hn(d,1));{let b=new Map,g=[],y=new Int32Array(r);for(let T=0;T<r;T++){let U=[n.getX(T),n.getY(T),n.getZ(T)].map(F=>Math.round(F*200)).join(),D=b.get(U);D===void 0&&(b.set(U,D=g.length),g.push(Z())),y[T]=D}let M=Z(),m=Z(),w=Z();for(let T=0;T<d.length;T+=3){M.fromArray(o,d[T]*3),m.fromArray(o,d[T+1]*3).sub(M),w.fromArray(o,d[T+2]*3).sub(M),m.cross(w);for(let U=0;U<3;U++)g[y[d[T+U]]].add(m)}let C=new Float32Array(r*3);for(let T=0;T<r;T++)g[y[T]].clone().normalize().toArray(C,T*3);f.setAttribute("normal",new hn(C,3))}let S={uH:{value:new _t},uOp:{value:0},uA:{value:t},uM:{value:new _t},u0:{value:Z()},u1:{value:Z()},u2:{value:Z()}},v=new at(f,It("varying vec3 vN; varying vec2 vU;",`vec3 p=mix(position,open,uOp)*${a}; vec4 w=uH*vec4(p,1.); vP=(uM*w).xyz; vN=mat3(uM)*mat3(uH)*normal; vU=uv;`,"vec3 t=texture2D(uA,vU).rgb; float l=dot(t,vec3(.3,.5,.2)), w=ns(vec3(vU*23.,1.)); t=mix(vec3(.10,.048,.02),vec3(.27,.145,.065),smoothstep(.0,.55,l+w*.16)); c=lit(vP,normalize(vN),t,.52,vec3(.04),.75,.8);",{vdef:"attribute vec3 open; uniform mat4 uH,uM; uniform float uOp;",def:"uniform sampler2D uA;",u:S}));v.frustumCulled=!1,i.add(v);let p=new Ys(1,1,1,18,34,!0),_=new at(p,It("varying vec3 vN,vO;","float t=position.y+.5, a=atan(position.x,position.z); vec3 A=mix(u0,u1,t), B=mix(u1,u2,t); vec3 q=mix(A,B,t), T=normalize(mix(u1-u0,u2-u1,t)), X=normalize(cross(T,vec3(.01,1.,.02))), Y=cross(X,T); float r=mix(.043,.072,smoothstep(0.,.45,t)); r=mix(r,.086,smoothstep(.6,1.,t)); r*=1.+.055*sin(t*52.+sin(a*2.)*1.6)*(1.-t*.4)+.03*sin(t*31.-a*3.); r=mix(.05,r,smoothstep(0.,.045,t)); vec3 d=X*sin(a)+Y*cos(a); vP=(uM*vec4(q+d*r,1.)).xyz; vN=mat3(uM)*normalize(d-T*.16*cos(t*52.+sin(a*2.)*1.6)); vO=vec3(a,t,0.);","float w=ns(vec3(vO.x*3.,vO.y*26.,1.)), g=ns(vec3(vO.x*30.,vO.y*200.,4.)); vec3 ab=mix(vec3(.075,.036,.018),vec3(.20,.105,.048),w*.7+g*.3); if(vO.y<.13) ab=vec3(.05,.03,.018)*(.6+.8*step(.5,fract(vO.x*14.))); c=lit(vP,normalize(vN),ab,.5,vec3(.04),.7,.75);",{vdef:"uniform vec3 u0,u1,u2; uniform mat4 uM;",u:S,side:Gt}));_.frustumCulled=!1,i.add(_),l.push({left:u,hand:v,sleeve:_,u:S})}return l}var Kv={},Jv=i=>Kv[i]||=Mf(jr[i]),di=(i,e)=>i.font=`${e}px Secular, sans-serif`;function Df(i){let e=[],t=new _n(2,2);for(let s=0;s<16;s++){let r=new at(t,new Mn({transparent:!0,depthTest:!1,depthWrite:!1,blending:En,uniforms:{v:{value:1},k:{value:0},col:{value:new Bt},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k,a,v; uniform vec3 col; varying vec2 u; float L(float d,float w){ float e=fwidth(d); return smoothstep(w+e,w-e,abs(d)); }
    void main(){ float r=length(u), x=0.; if(k<.5) x=max(L(r-.72,.055),smoothstep(.13,.09,r)); else if(k<1.5){ vec2 q=abs(u); float b=max(q.x,q.y); x=L(b-.86,.035)*step(.52,min(q.x,q.y)); } else if(k<2.5){ vec2 q=vec2(abs(u.x),u.y); float d=max(dot(q-vec2(0.,.8),normalize(vec2(1.,.62))),-(q.y+.55)-0.); float d2=dot(q-vec2(0.,.05),normalize(vec2(1.,.62))); x=smoothstep(.03,-.03,d)*smoothstep(-.03,.03,d2); } else if(k<3.5) x=smoothstep(.5,.4,abs(u.x)+abs(u.y)); else if(k<4.5) x=L(r-.6,.045); else if(k<5.5){ float an=atan(u.x,u.y)/6.2832+.5; x=max(L(r-.9,.05)*step(an,v),L(r-.9,.05)*.22); } else if(k<6.5){ vec2 q=abs(u); x=L(q.x-q.y,.075)*step(.45,q.x)*step(q.x,.95); } else if(k>7.5){ x=max(L(r-.82,.07),max(L(u.x,.045),L(u.y,.045))*step(.32,r)*step(r,.82)); x=max(x,smoothstep(.15,.10,r)); } else x=smoothstep(.09,.0,abs(r-.86))*smoothstep(.45,.15,abs(atan(u.x,u.y))); float s=x; if(s*a<.01) discard; gl_FragColor=vec4(col,s*a); }`}));r.renderOrder=20,r.frustumCulled=!1,r.visible=!1,i.add(r),e.push(r)}let n=0;return{begin(){n=0},put(s,r,a,l,h,u=1,f=0,c=40,o=1){if(n>=e.length)return;let x=e[n++];x.visible=!0,x.position.copy(r).multiplyScalar(c),x.scale.setScalar(a*c),x.quaternion.copy(h),f&&x.rotateZ(f),x.material.uniforms.k.value=s,x.material.uniforms.col.value.set(l),x.material.uniforms.a.value=u,x.material.uniforms.v.value=o},end(){for(let s=n;s<e.length;s++)e[s].visible=!1}}}var is=1600,hr=1e3,dr=[2.72,1.7];function Uf(){let i=Gr(dr[0],dr[1],is),e=[];i.renderOrder=30;let t="menu",n="#26241c",s="#a8260f",r="rgba(38,36,28,.62)",a=(d,S,v,p,_,b=n,g="center")=>{di(d,_),d.textAlign=g,d.fillStyle=b,d.fillText(S,v,p)},l=Object.assign(document.createElement("canvas"),{width:is,height:hr});{let d=l.getContext("2d");d.fillStyle="#3b2c1d",d.beginPath(),d.roundRect(4,4,is-8,hr-8,34),d.fill(),d.strokeStyle="#1f160d",d.lineWidth=8,d.stroke(),d.save(),d.shadowColor="rgba(0,0,0,.55)",d.shadowBlur=22,d.shadowOffsetY=6;let S=d.createLinearGradient(0,0,is,hr);S.addColorStop(0,"#e6dabb"),S.addColorStop(.6,"#dccfab"),S.addColorStop(1,"#cdbd93"),d.fillStyle=S,d.fillRect(34,34,is-68,hr-68),d.restore();for(let p=0;p<5200;p++)d.fillStyle=`rgba(${p%2?"90,70,35":"255,250,230"},${Math.random()*.11})`,d.fillRect(34+Math.random()*(is-70),34+Math.random()*(hr-70),1+Math.random()*3,1+Math.random()*3);d.strokeStyle="rgba(90,65,30,.13)",d.lineWidth=3;for(let p of[is/3,is*2/3])d.beginPath(),d.moveTo(p,34),d.lineTo(p+3,hr-34),d.stroke();let v=d.createLinearGradient(0,0,0,62);v.addColorStop(0,"#c9c6bb"),v.addColorStop(1,"#6f6c62"),d.fillStyle=v,d.beginPath(),d.roundRect(is/2-150,0,300,46,12),d.fill()}let h=(d,S,v,p,_,b,g,y)=>{e.push([S,v,p,_,b]),d.fillStyle=y?"rgba(255,252,238,.85)":g?"rgba(255,250,232,.6)":"rgba(255,250,232,.26)",d.fillRect(v,p,_,b),d.strokeStyle=y?n:"rgba(38,36,28,.45)",d.lineWidth=y?6:3,d.strokeRect(v,p,_,b),g&&(d.strokeStyle=s,d.lineWidth=8,d.lineJoin="round",d.beginPath(),d.moveTo(v-7,p-4),d.lineTo(v+_+5,p-7),d.lineTo(v+_+7,p+b+5),d.lineTo(v-5,p+b+7),d.lineTo(v-8,p-12),d.stroke(),b>200&&(d.lineWidth=11,d.lineCap="round",d.beginPath(),d.moveTo(v+22,p+36),d.lineTo(v+38,p+54),d.lineTo(v+70,p+14),d.stroke()))},u=(d,S,v,p,_,b,g,y,M)=>{e.push([S,v,p,_,b]),d.save(),d.shadowColor="rgba(0,0,0,.4)",d.shadowBlur=M?20:8,d.shadowOffsetY=5,d.fillStyle=M?"#c93217":s,d.beginPath(),d.roundRect(v,p,_,b,14),d.fill(),d.restore(),d.strokeStyle="rgba(255,240,205,.6)",d.lineWidth=4,d.beginPath(),d.roundRect(v+9,p+9,_-18,b-18,8),d.stroke(),a(d,g,v+_/2,p+b/2+4,y,"#fff4da")},f=(d,S,v,p)=>{d.save(),d.translate(S,v),d.transform(1,-.05,-.2,1,0,0),d.direction="ltr",d.lineJoin="round",di(d,p),d.textAlign="right",d.strokeStyle=n,d.lineWidth=p*.17,d.strokeText("Mustang",0,0),d.fillStyle="#f0b429",d.fillText("Mustang",0,0),d.restore(),d.direction="rtl"},c=(d,S,v,p,_,b)=>{d.save(),d.translate(v,p),d.rotate(-.16),d.globalAlpha=.82,di(d,_);let g=d.measureText(S).width+_*.9;d.strokeStyle=b,d.lineWidth=_*.09,d.strokeRect(-g/2,-_*.78,g,_*1.5),a(d,S,0,_*.05,_,b),d.restore()},o=(d,S,v,p,_)=>{d.beginPath();for(let b=0;b<10;b++){let g=b*Math.PI/5-Math.PI/2,y=b%2?p*.44:p;d.lineTo(S+Math.cos(g)*y,v+Math.sin(g)*y)}d.closePath(),d.fillStyle=_?"#e0a01e":"rgba(38,36,28,.10)",d.fill(),d.strokeStyle=_?n:"rgba(38,36,28,.35)",d.lineWidth=p*.1,d.stroke()},x=(d,S)=>+(localStorage.getItem("air-star-"+d+S)||0);return i.paint=(d,S,v)=>i.draw([t=v.mode,d.kind,d.level,S,v.flip,v.how,d.score,d.mission,v.wait,d.mission===9&&d.kills,hi(d.mission)&&d.fun].join(),(p,_,b)=>{e.length=0;let g=d.mission>1,y=d.mission===9,M=jr[d.mission];if(p.drawImage(l,0,0),t==="menu"){f(p,_-84,M?126:132,M?84:104),[["1","\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",910,146],["2","\u05D4\u05E8\u05DB\u05D1\u05EA",794,106],["3","\u05D4\u05DE\u05E4\u05E2\u05DC",678,106],["4","\u05D4\u05E6\u05D9",608,60],["p","\u05D9\u05E2\u05D3\u05D9\u05DD",490,108],["9","\u05D7\u05D5\u05E4\u05E9\u05D9",374,106]].forEach(([m,w,C,T])=>{h(p,"mission:"+m,C,66,T,78,m==="p"?!!M:d.mission===+m,S==="mission:"+m),a(p,w,C+T/2,107,32)}),M&&Ui.forEach((m,w)=>{let T=_-70-(w+1)*146-w*8.8;h(p,"mission:"+m.id,T,172,146,66,d.mission===m.id,S==="mission:"+m.id),a(p,m.name,T+146/2,207,30)});{let m={1:i.map,2:i.map2,3:i.map3,4:i.map4,9:i.map2}[d.mission]||i.place,w=d.mission===3,C=d.mission===4,T=!!M;p.save(),p.translate(330,w||C||T||y?432:420),p.scale(.92,.92),p.rotate(-.028),p.shadowColor="rgba(0,0,0,.45)",p.shadowBlur=16,p.shadowOffsetY=6,p.fillStyle="#f7f2e2",p.fillRect(-258,-300,516,600),p.shadowColor="transparent";let U=484;if(m){p.drawImage(m.c,-U/2,-284,U,U);let D=oe=>[oe[0]/m.N*U-U/2,oe[1]/m.N*U-284],F=(oe,N,$)=>{di(p,34);let K=p.measureText(oe).width;p.fillStyle="rgba(247,242,226,.88)",p.fillRect(N-K/2-10,$-24,K+20,46),a(p,oe,N,$+2,34,s)},H=D(m.a),q=D(m.b);w?F("\u05D4\u05DE\u05E4\u05E2\u05DC",q[0],q[1]+92):T?F(M.name,q[0],q[1]+196):C?(F("\u05D4\u05E6\u05D9",H[0],H[1]+62),F("\u05D7\u05D5\u05E3 \u05D4\u05E0\u05D7\u05D9\u05EA\u05D4",q[0],q[1]-34)):y?(F("\u05D2\u05F3\u05D9\u05E4\u05D9\u05DD \u05D5\u05D8\u05E0\u05E7\u05D9\u05DD",H[0]+130,H[1]+58),F("\u05E8\u05DB\u05D1\u05EA",q[0]-60,q[1]-40)):g?(F("\u05D4\u05E8\u05DB\u05D1\u05EA",H[0]+30,H[1]+52),F("\u05D4\u05EA\u05D7\u05E0\u05D4",q[0]-6,q[1]-62)):(F("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",H[0]+150,H[1]+6),F("\u05D4\u05D2\u05E9\u05E8",q[0]+6,q[1]+62))}a(p,w?"\u05DE\u05E4\u05E2\u05DC \u05D4\u05D8\u05E0\u05E7\u05D9\u05DD, 1944":C?"\u05D4\u05E6\u05D9 \u05D4\u05D2\u05E8\u05DE\u05E0\u05D9, 1944":T?M.words.title:y?"\u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1, 1944":g?"\u05D4\u05DE\u05E1\u05D9\u05DC\u05D4 \u05DC\u05E0\u05D5\u05D9\u05D1\u05D5\u05E8\u05D2, 1944":"\u05D4\u05D3\u05E0\u05D5\u05D1\u05D4, 1944",0,250,36,n),p.restore()}["p51","spit","f6f"].forEach((m,w)=>{let C=yt[m],T=292,U=_-70-(w+1)*T-w*22,D=M?266:200,F=d.kind===m,H=M?196:T-8,q=M?52:0;h(p,"kind:"+m,U,D,T,M?292:350,F,S==="kind:"+m),i.pics&&p.drawImage(i.pics[m],U+(T-H)/2,D+6,H,H*380/640),a(p,C.name,U+T/2,D+196-q,38),[["\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",C.max/190],["\u05D6\u05E8\u05D9\u05D6\u05D5\u05EA",(C.roll/2.25+C.turn/1.12)/2],["\u05D7\u05D5\u05D6\u05E7",C.hull/150]].forEach(([oe,N],$)=>{let K=D+240-q+$*36;a(p,oe,U+T-22,K,28,n,"right");for(let Y=0;Y<5;Y++)p.beginPath(),p.arc(U+T-140-Y*27,K-1,9,0,7),p.fillStyle=Y<Math.round(N*5)?n:"rgba(38,36,28,.18)",p.fill()})}),y?(p.fillStyle="rgba(61,106,44,.13)",p.fillRect(_-70-920,592,920,92),a(p,"\u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA. \u05DC\u05E8\u05D3\u05D5\u05E3, \u05DC\u05D9\u05E8\u05D5\u05EA \u05D5\u05DC\u05D9\u05D4\u05E0\u05D5\u05EA",_-530,640,42,"#2f5520")):M?[...ta.map((m,w)=>[w,m.name,Jv(d.mission)[w]+" \u05DE\u05D8\u05E8\u05D5\u05EA"]),["f","\u05DB\u05D9\u05E3","\u05DC\u05D0 \u05E0\u05E4\u05D2\u05E2\u05D9\u05DD"]].forEach(([m,w,C],T)=>{let D=_-70-(T+1)*213-T*22.6,F=592,H=m==="f";if(h(p,"level:"+m,D,F,213,92,H?!!d.fun:!d.fun&&d.level===m,S==="level:"+m),a(p,w,D+213-20,F+33,40,H?"#2f5520":n,"right"),a(p,C,D+14,F+72,25,r,"left"),!H)for(let q=0;q<3;q++)o(p,D+213-28-q*27,F+72,11,q<x(d.mission,m))}):ta.forEach((m,w)=>{let T=_-70-(w+1)*292-w*22,U=592;h(p,"level:"+w,T,U,292,92,d.level===w,S==="level:"+w),a(p,m.name,T+292-24,U+36,42,n,"right");for(let D=0;D<3;D++)o(p,T+292-38-D*32,U+73,13,D<x(d.mission,w));a(p,d.mission===3?`${19+[4,5,7][w]} \u05DE\u05D8\u05E8\u05D5\u05EA`:d.mission===4?`${m.ships} \u05D0\u05D5\u05E0\u05D9\u05D5\u05EA`:g?`${m.cars.length} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA`:`${m.n+m.more} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD`,T+24,U+48,32,r,"left")}),u(p,"go",_-70-920,726,920,122,g&&v.wait?{2:"\u05D4\u05E8\u05DB\u05D1\u05EA \u05D1\u05D3\u05E8\u05DA\u2026",3:"\u05D4\u05DE\u05E4\u05E2\u05DC \u05D1\u05D3\u05E8\u05DA\u2026",4:"\u05D4\u05E6\u05D9 \u05D1\u05D3\u05E8\u05DA\u2026",9:"\u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1 \u05D1\u05D3\u05E8\u05DA\u2026"}[d.mission]||"\u05D4\u05D9\u05E2\u05D3 \u05D1\u05D3\u05E8\u05DA\u2026":"\u05DC\u05D4\u05DE\u05E8\u05D9\u05D0",78,S==="go"),h(p,"flip",90,726,480,122,!1,S==="flip"),a(p,v.dev==="vr"?"\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D0\u05D2\u05D5\u05D3\u05DC \u05D0\u05DC\u05D9\u05DA:":"\u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D0\u05DC\u05D9\u05DA:",330,768,32,r),a(p,v.flip?"\u05D4\u05D0\u05E3 \u05D9\u05D5\u05E8\u05D3":"\u05D4\u05D0\u05E3 \u05E2\u05D5\u05DC\u05D4",330,814,40),a(p,v.how,_/2,912,34,n)}else{let m=t==="end";if(f(p,_-80,120,84),a(p,m?"\u05D3\u05D5\u05D7 \u05DE\u05E9\u05D9\u05DE\u05D4":"\u05D4\u05E4\u05E1\u05E7\u05D4",_/2-40,130,88,n),m?(a(p,M?d.won?M.words.won:d.why||`${d.left} \u05DE\u05D8\u05E8\u05D5\u05EA \u05E0\u05E9\u05D0\u05E8\u05D5`:d.mission===3?d.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E2\u05DC \u05D4\u05D5\u05E9\u05DE\u05D3":d.why||`${d.left} \u05DE\u05D8\u05E8\u05D5\u05EA \u05E0\u05E9\u05D0\u05E8\u05D5`:d.mission===4?d.won?"\u05DB\u05DC \u05D4\u05E6\u05D9 \u05D4\u05D5\u05D8\u05D1\u05E2, \u05D4\u05D7\u05D5\u05E3 \u05E0\u05D9\u05E6\u05DC":d.why||`${d.left} \u05D0\u05D5\u05E0\u05D9\u05D5\u05EA \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D7\u05D5\u05E3`:g?d.won?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4":d.why||`${d.left} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05EA\u05D7\u05E0\u05D4`:d.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5, \u05D4\u05D2\u05E9\u05E8 \u05E0\u05D9\u05E6\u05DC":d.why||`${d.left} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8`,_/2-40,214,44,r),[[d.mission===3||M?"\u05DE\u05D8\u05E8\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DE\u05D3\u05D5":d.mission===4?"\u05D0\u05D5\u05E0\u05D9\u05D5\u05EA \u05E9\u05D4\u05D5\u05D8\u05D1\u05E2\u05D5":g?"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DE\u05D3\u05D5":"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",`${d.all-d.left} \u05DE\u05EA\u05D5\u05DA ${d.all}`],["\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",d.kills-(d.all-d.left)-(d.tanks||0)],["\u05E4\u05D2\u05D9\u05E2\u05D5\u05EA",d.shots?Math.round(d.hits/d.shots*100)+"%":"0%"],["\u05E0\u05D9\u05E7\u05D5\u05D3",d.score.toLocaleString("en")],["\u05E9\u05D9\u05D0",d.record?"\u05E9\u05D9\u05D0 \u05D7\u05D3\u05E9!":(d.best||0).toLocaleString("en")]].forEach(([w,C],T)=>{let U=312+T*82;a(p,w,_-190,U,46,n,"right"),a(p,String(C),640,U,50,T===4&&d.record?s:n,"left"),p.strokeStyle="rgba(38,36,28,.3)",p.lineWidth=2,p.beginPath(),p.moveTo(630,U+38),p.lineTo(_-180,U+38),p.stroke()}),["\u05E0\u05D9\u05E6\u05D7\u05D5\u05DF","\u05D1\u05DC\u05D9 \u05DC\u05D4\u05EA\u05E8\u05E1\u05E7","\u05E8\u05E6\u05E3 \u05E9\u05DC 3"].forEach((w,C)=>{let T=520-C*160;o(p,T,600,54,d.stars?.[C]),a(p,w,T,684,30,d.stars?.[C]?n:r)}),c(p,d.won?"\u05D4\u05D5\u05E9\u05DC\u05DE\u05D4":"\u05E0\u05DB\u05E9\u05DC\u05D4",360,420,96,d.won?"#3d6a2c":s)):[...v.help].forEach((w,C)=>{di(p,44);let T=p.measureText(w).width;a(p,w,_/2,290+C*84,Math.min(44,44*(_-200)/T))}),m&&d.won){u(p,"next",_/2+180,760,480,130,v.next(d.mission)!==9?"\u05DC\u05DE\u05E9\u05D9\u05DE\u05D4 \u05D4\u05D1\u05D0\u05D4":"\u05DC\u05D8\u05D9\u05E1\u05D4 \u05D7\u05D5\u05E4\u05E9\u05D9\u05EA",58,S==="next"),h(p,"go",_/2-230,760,380,130,!1,S==="go"),a(p,"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD",_/2-40,828,52),h(p,"menu",_/2-660,760,400,130,!1,S==="menu"),a(p,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",_/2-460,828,52);return}u(p,m?"go":"on",_/2+20,760,640,130,m?"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD":"\u05DC\u05D4\u05DE\u05E9\u05D9\u05DA",68,S===(m?"go":"on")),h(p,"menu",_/2-660,760,640,130,!1,S==="menu"),a(p,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",_/2-340,828,56)}}),i.at=(d,S)=>{let v=(d/dr[0]+.5)*is,p=(.5-S/dr[1])*hr;return e.find(([,_,b,g,y])=>v>_&&v<_+g&&p>b&&p<b+y)?.[0]||""},i.hot=e,i.next=(d,S,v)=>{let p=e.find(M=>M[0]===d);if(!p)return e.find(M=>M[0]==="go"||M[0]==="on")?.[0]||"";let _=p[1]+p[3]/2,b=p[2]+p[4]/2,g=d,y=1e9;for(let M of e){if(M===p)continue;let m=M[1]+M[3]/2-_,w=M[2]+M[4]/2-b,C=m*S+w*v,T=Math.abs(m*v)+Math.abs(w*S);if(C<40)continue;let U=C+T*1.6;U<y&&(y=U,g=M[0])}return g},i}var uc=1024,$a=704,cc=(i,e)=>i.font=`${e}px Secular, sans-serif`,hc=100,ju=700,eh=i=>we((i-hc)/(ju-hc),-.04,1.04)*300-150,Qv=()=>{let i=Object.assign(document.createElement("canvas"),{width:uc,height:1024}),e=i.getContext("2d");e.textAlign="center",e.textBaseline="middle";let t=e.createLinearGradient(0,0,0,$a);t.addColorStop(0,"#33363a"),t.addColorStop(.5,"#1d1f22"),t.addColorStop(1,"#141517"),e.fillStyle=t,e.beginPath(),e.roundRect(4,4,262,$a-8,44),e.fill(),e.strokeStyle="#5b5f63",e.lineWidth=7,e.stroke(),e.fillStyle="#050506",e.beginPath(),e.roundRect(120,104,32,496,16),e.fill(),e.strokeStyle="#6d7176",e.lineWidth=4,e.stroke();for(let a=0;a<=10;a++){let l=152+a*40,h=a%5===0;e.strokeStyle=h?"#dfe6c4":"#7d8071",e.lineWidth=h?8:4;for(let u of[-1,1])e.beginPath(),e.moveTo(136+u*34,l),e.lineTo(136+u*(h?72:54),l),e.stroke()}e.fillStyle="#fff",cc(e,64),e.fillText("\u05DE\u05D4\u05E8",136,58),e.fillText("\u05DC\u05D0\u05D8",136,650),e.save(),e.translate(660,352);let n=e.createLinearGradient(-300,-300,300,300);n.addColorStop(0,"#8b9094"),n.addColorStop(.45,"#33363a"),n.addColorStop(1,"#16181a"),e.fillStyle=n,e.beginPath(),e.arc(0,0,346,0,7),e.fill();let s=e.createRadialGradient(0,-70,30,0,0,320);s.addColorStop(0,"#1d2023"),s.addColorStop(1,"#08090a"),e.fillStyle=s,e.beginPath(),e.arc(0,0,316,0,7),e.fill(),e.strokeStyle=e.fillStyle="#eef2d8";for(let a=hc;a<=ju;a+=20){let l=eh(a)*Math.PI/180,h=a%100===0;e.lineWidth=h?12:5,e.beginPath(),e.moveTo(Math.sin(l)*272,-Math.cos(l)*272),e.lineTo(Math.sin(l)*(h?232:252),-Math.cos(l)*(h?232:252)),e.stroke(),h&&a>hc&&a<ju&&(cc(e,62),e.fillText(a,Math.sin(l)*184,-Math.cos(l)*184+4))}cc(e,36),e.fillStyle="#b8bda5",e.fillText("\u05E7\u05DE\u05F4\u05E9",0,262),e.restore(),e.fillStyle="#fff",cc(e,150);for(let a=0;a<10;a++)e.fillText(a,50+a*100,790);let r=new Xi(i);return r.flipY=!1,r.anisotropy=8,r};function Ff(i){let e={t:{value:Qv()},n:{value:0},k:{value:0},tr:{value:0},b:{value:-9},d:{value:new fe},s:{value:0},lit:{value:0}},t=new at(new _n(1,$a/uc),new Mn({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 u; void main(){ u=vec2(uv.x*1024.,(1.-uv.y)*704.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D t; uniform float n,k,tr,b,s,lit; uniform vec3 d; varying vec2 u;
    void main(){ float w=fwidth(u.y)*.8+.5; vec4 c=texture2D(t,u/1024.); vec3 up=vec3(.35,1.,.42), dn=vec3(1.,.55,.16), go=tr>0.?up:dn; float g=min(1.,abs(tr)); vec2 p=u-vec2(660.,352.); float r=length(p);
      if(u.x<275.){ float on=u.y<100.?smoothstep(.1,.3,k):u.y>610.?smoothstep(.1,.3,-k):-1.; if(on>=0.) c.rgb=mix(c.rgb,mix(vec3(.72),(u.y<100.?up:dn)*1.15,on),smoothstep(.35,.7,c.r));
        float y=352.-k*200.; vec3 kc=k>.01?up:k<-.01?dn:vec3(.92); float in1=smoothstep(w,-w,abs(u.x-136.)-11.)*step(min(y,352.),u.y)*step(u.y,max(y,352.)); c.rgb=mix(c.rgb,kc,in1);
        vec2 q=abs(u-vec2(136.,y))-vec2(74.,16.); float e=length(max(q,0.))+min(max(q.x,q.y),0.)-20.; c.rgb*=1.-.6*smoothstep(26.,0.,e); float sh=clamp(.5-(u.y-y)/72.,0.,1.); vec3 kn=mix(vec3(.30,.02,.01),vec3(.95,.16,.09),sh)+.35*smoothstep(.72,.9,sh); kn=mix(kn,vec3(1.),.8*smoothstep(3.+w,3.,abs(u.y-y))); c.rgb=mix(c.rgb,kn,smoothstep(w,-w,e)); }
      else if(r<330.){ float a=atan(p.x,-p.y); float arc=smoothstep(w,-w,abs(r-294.)-15.); c.rgb=mix(c.rgb,vec3(.07),arc*step(abs(a),2.62)); c.rgb=mix(c.rgb,mix(vec3(.55,.80,.95),go,g),arc*step(-2.62,a)*step(a,n));
        if(b>-5.){ vec2 x=vec2(sin(b),-cos(b)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))); float z=max(ac-(al-262.)*.62,al-318.); c.rgb=mix(c.rgb,vec3(0.),smoothstep(6.+w,6.,z)); c.rgb=mix(c.rgb,vec3(1.,.79,.2),smoothstep(w,-w,z)); }
        vec2 q=p-vec2(0.,176.); float i=floor(q.x/74.+1.5); if(i>=0.&&i<3.&&abs(q.y)<56.){ float v=i<.5?d.x:i<1.5?d.y:d.z; vec2 f=vec2((q.x/74.+1.5-i)*100.,q.y/.74); c.rgb=mix(c.rgb,mix(vec3(1.),go,g*.8),textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).r*step(.5,textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).a)); }
        vec2 h=vec2(abs(p.x),(p.y+88.)*sign(tr)); float ch=0.; for(int j=0;j<3;j++){ float jj=float(j), z=abs(h.y+(jj-1.)*34.-h.x*.62+16.)-8.; ch=max(ch,smoothstep(w,-w,z)*step(h.x,52.)*(.35+.65*step(abs(mod(s,3.)-jj-.5),.5))); } c.rgb=mix(c.rgb,go,ch*smoothstep(.15,.5,g));
        vec2 x=vec2(sin(n),-cos(n)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))), nd=max(ac-mix(13.,4.,clamp(al/270.,0.,1.)),max(al-272.,-al-50.)); c.rgb*=1.-.5*smoothstep(16.,0.,nd); c.rgb=mix(c.rgb,vec3(1.,.36,.16),smoothstep(w,-w,nd)); c.rgb=mix(c.rgb,vec3(.13),smoothstep(w,-w,r-30.)); }
      c.rgb*=1.+.25*lit; if(c.a<.02) discard; gl_FragColor=c; }`}));t.renderOrder=4,t.frustumCulled=!1,i.add(t);let n=0,s=0,r=0,a=0,l=0,h=new fe,u=(f,c,o)=>(h.set(f/uc-.5,(.5-c/$a)*$a/uc,0).applyMatrix4(t.matrixWorld).project(o),[(h.x+1)/2*innerWidth,(1-h.y)/2*innerHeight]);return{mesh:t,u:e,finger(f,c,o){if(!t.visible)return 0;let[x,d]=u(136,20,o),[S,v]=u(136,684,o),p=Math.max(26,(v-d)*.26);return Math.abs(f-(x+S)/2)<p&&c>d-10&&c<v+10?(v-d)*400/664:0},draw(f,{v:c,mark:o,lever:x,moving:d,on:S,half:v,xr:p},_){if(t.visible=S,!S){n=c,s=0;return}let b=c*3.6;s=je(s,(c-n)/Math.max(f,.004),en(f,5)),n=c,e.tr.value=we(s/7,-1,1)*(Math.abs(s)>.9?1:0),e.s.value=(e.s.value+f*7)%3,e.n.value=je(e.n.value,eh(b)*Math.PI/180,en(f,12)),e.b.value=o?eh(o*3.6)*Math.PI/180:-9,e.k.value=x;let g=Math.round(we(b,0,999)/5)*5;e.d.value.set(Math.floor(g/100),Math.floor(g/10)%10,g%10);let y=Math.round(x*10);y!==a&&(a=y,_(y)),l=d?1.2:l-f,r=je(r,l>0?1:0,en(f,9)),e.lit.value=r;let M=(p?.142:.176)*(1+.3*r),m=v*.43-M/2-.004,w=we((.25-m)/.06);t.scale.setScalar(M),p?t.position.set(-.215+.017*r,-.062+.016*r,-.43):t.position.set(-Math.min(.274+.016*r,m),-.106+.075*w+.028*r,-.43),t.rotation.set(-.2,.42,0,"YXZ")}}}var In=i=>document.getElementById(i),fn=new Vl({antialias:!0,powerPreference:"high-performance"}),vn=new Ti,xn=new Fn(68,innerWidth/innerHeight,.07,9e4),ki=new Ln,na=Math.PI/180;fn.toneMapping=gi;fn.lightSky=new URLSearchParams(location.search).has("light");fn.outputColorSpace=wn;fn.setPixelRatio(Math.min(devicePixelRatio,1.5));fn.xr.enabled=!0;fn.xr.setReferenceSpaceType("local-floor");fn.xr.setFoveation(1);document.body.prepend(fn.domElement);vn.add(ki);ki.add(xn);var th=()=>{if(fn.xr.isPresenting)return;let i=innerWidth/innerHeight;xn.aspect=i,xn.fov=i>1?68:90,xn.updateProjectionMatrix(),fn.setSize(innerWidth,innerHeight)};th();addEventListener("resize",th);var dc=[],Oi=i=>{let e=String(i?.message||i).slice(0,300);if(dc.length>3||dc.includes(e))return;dc.push(e),console.error(i);let t=In("fault")||In("page").appendChild(Object.assign(document.createElement("p"),{id:"fault",dir:"ltr"}));t.style.cssText="font:15px/1.4 monospace;color:#ffb0a0",t.textContent=dc.join(" | ")};fn.debug.onShaderError=(i,e,t,n)=>Oi("shader: "+(i.getShaderInfoLog(t)||"")+(i.getShaderInfoLog(n)||"")+(i.getProgramInfoLog(e)||""));fn.domElement.addEventListener("webglcontextlost",()=>Oi("graphics memory lost"));addEventListener("error",i=>Oi(i.error||i.message));addEventListener("unhandledrejection",i=>Oi(i.reason));(async()=>{let i=0,e=()=>{In("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.min(99,Math.round(++i/17*100))}%`};await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]),await ql(),e();let[t,n,s,r,a]=await Promise.all([Zd(vn,e,fn),Kd(vn,e),Jd(vn,fn),Qd(vn),Nf(vn)]),l={mode:"menu",flip:localStorage.getItem("air-flip")==="1",how:"",help:[],paused:!1},h=Df(vn),u=Uf(),f=Gr(3.2,.52,1280),c=Gr(1,.3,256);vn.add(u,f,c),f.renderOrder=28,c.renderOrder=21;let o=1,x=0,d="go",S=()=>{},v=Ff(s.G),p={id:null,way:0,y:0,from:0},_=(Q,ve=1.8,de="#ffffff")=>{f.draw(Q+de,(Ge,Ze,Yt)=>{Ge.shadowColor="rgba(0,0,0,.6)",Ge.shadowBlur=18,di(Ge,118);let Ht=Ge.measureText(Q).width;Ht>Ze*.94&&di(Ge,118*Ze*.94/Ht),Ge.lineJoin="round",Ge.lineWidth=16,Ge.strokeStyle="rgba(8,12,18,.85)",Ge.strokeText(Q,Ze/2,Yt/2),Ge.shadowBlur=0,Ge.fillStyle=de,Ge.fillText(Q,Ze/2,Yt/2)}),x=o=ve},b=Lf(t,n,r,{shout:_,pulse:(Q,ve)=>S(Q,ve),hole:()=>s.hole(),whole:()=>s.whole(),end:()=>{l.mode="end",d=g.won?"next":"go",M=.7,document.exitPointerLock?.()}}),g=b.G,y=b.me,M=0,m=null,w=()=>m||=xs(vn).catch(Q=>{throw m=null,Q}),C=null,T=()=>C||=(l.wait=!0,Promise.all([Ef(vn,t),w()]).then(([Q,ve])=>{b.train.equip(Q,ve),l.wait=!1,g.mission===9&&D()}).catch(Q=>{C=null,l.wait=!1,l.lost=!0,Oi(Q)})),U=null,D=()=>U||=(l.wait=!0,T().then(()=>Promise.all([Ns("roads.json").then(Q=>Q.json()),xs(vn,"field.bin",{jeep:"jeep",truck:"truck",half:"half",scout:"scout"},["jeep","truck","half","scout"])])).then(([Q,ve])=>{b.Fd.equip(Q,ve,b.train.R),l.wait=!1}).catch(Q=>{U=null,l.wait=!1,Oi(Q)})),F=Q=>Object.fromEntries(Q.map(ve=>[ve,ve])),H=["hall","shop","main","brick","cool","stack","silo","ball","still","acid"],q=["des","bism","trans","land","barge"],oe=null,N=null,$=()=>oe||=(l.wait=!0,T().then(()=>Promise.all([w(),xs(vn,"plant.bin",F(H),H,8,70)])).then(([Q,ve])=>{b.works.equip(b.train.R,Q,ve,vn),l.wait=!1}).catch(Q=>{oe=null,l.wait=!1,Oi(Q)})),K=()=>N||=(l.wait=!0,Promise.all([w(),xs(vn,"fleet.bin",F(q),q,14,130)]).then(([Q,ve])=>{b.ships.equip(Q,ve,vn),l.wait=!1}).catch(Q=>{N=null,l.wait=!1,Oi(Q)})),Y={},ce=(Q,ve)=>Y[Q]||=ve().catch(de=>{throw delete Y[Q],de}),Pe=["des","trans","land","barge"],Qe={},ue=Q=>()=>Qe[Q]||=(l.wait=!0,Promise.all([w(),Q===5||Q===11||Q===12?ce("silo",()=>xs(vn,"plant.bin",{silo:"silo"},["silo"],6,70)):ce("plant",()=>xs(vn,"plant.bin",F(H),H,8,70)),Q===11||Q===14||Q===13||Q===5?ce(Q===11?"fleetB":"fleet",()=>xs(vn,"fleet.bin",F(Q===11?q:Pe),q,8,130)):null,[5,12,13,15].includes(Q)?ce("truck",()=>xs(vn,"field.bin",{truck:"truck"},["truck"],8)):null]).then(([ve,de,Ge,Ze])=>b.lands[Q].equip(ve,de,Ge,Ze,vn)).then(()=>{l.wait=!1}).catch(ve=>{delete Qe[Q],l.wait=!1,Oi(ve)})),A={2:T,3:$,4:K,9:D,...Object.fromEntries(Ui.map(Q=>[Q.id,ue(Q.id)]))},B=Q=>({2:b.train.ready,3:b.works.ready,4:b.ships.ready,9:b.Fd.ready})[Q]??b.lands[Q]?.ready??!0,I=Q=>{g.kind=Q,s.dress(Q);for(let ve in n.own)n.own[ve].visible=ve===Q};I(localStorage.getItem("air-kind")in{p51:1,spit:1,f6f:1}?localStorage.getItem("air-kind"):"p51"),g.level=we(+(localStorage.getItem("air-level")??0),0,2);let R=Q=>{g.mission=Q,localStorage.setItem("air-mission",Q),l.wait=!1,A[Q]?.(),hi(Q)&&(l.place=Q,u&&(u.place=jr[Q].chart()))};g.fun=localStorage.getItem("air-fun")==="1",R([1,2,3,4,9,...Ui.map(Q=>Q.id)].includes(+localStorage.getItem("air-mission"))?+localStorage.getItem("air-mission"):9);let O=new at(new _n(2,2),new Mn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{d:{value:0},h:{value:0},g:{value:0}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform float d,h,g; varying vec2 u; void main(){ float r=length(u); float p=h*smoothstep(.55,1.35,r)*.75, q=g*smoothstep(.45,1.2,r); float a=1.-(1.-d)*(1.-p)*(1.-q); gl_FragColor=vec4(vec3(.5,.02,.0)*p*(1.-d)/max(a,.001),a); }"}));O.renderOrder=40,O.frustumCulled=!1,vn.add(O);let X=Q=>{let ve=Ui.findIndex(de=>de.id===Q);return ve<0?Q+1:Ui[ve+1]?.id||9};l.next=X;let G=Q=>{if(!Q||M>0)return;Ne.switch(Q!=="menu");let[ve,de]=Q.split(":");if(ve==="next"){let Ge=X(g.mission);G("menu"),R(Ge),nn(l.dev)}else if(ve==="kind")I(de),localStorage.setItem("air-kind",de);else if(ve==="mission")R(de==="p"?l.place||11:+de),nn(l.dev);else if(ve==="level")hi(g.mission)&&(g.fun=de==="f",localStorage.setItem("air-fun",g.fun?1:0)),de!=="f"&&(g.level=+de,localStorage.setItem("air-level",de)),nn(l.dev);else if(ve==="flip")l.flip=!l.flip,localStorage.setItem("air-flip",l.flip?1:0);else if(ve==="go"){if(!B(g.mission)){A[g.mission](),M=.3;return}nn(l.dev),l.mode="fly",l.paused=!1,s.whole(),b.start(),me.set(0,0,-1).applyQuaternion(y.q),ae(),M=.4}else ve==="on"?(l.mode="fly",l.paused=!1,Ne.loud(),ae(),M=.3):ve==="menu"&&(l.mode="menu",l.paused=!1,Ne.loud(),s.whole(),b.menu(),d="go",M=.3)},W=()=>{l.mode==="fly"&&(l.mode="pause",l.paused=!0,d="on",M=.3,Ne.guns(!1),document.exitPointerLock?.())},ae=()=>{j.on&&!cn&&fn.domElement.requestPointerLock?.()?.catch?.(()=>{})},Ee={},j={on:!1,fire:!1,rocket:!1,mx:0,my:0,look:0,x:0,y:0,held:!1},me=Z(0,0,-1),_e=new Ea,Ae=Z(),Fe=new ti;addEventListener("keydown",Q=>{if(!Q.repeat&&(Ee[Q.code]=!0,!!j.on)){if(Q.code==="KeyP"&&(l.paused?G("on"):W()),l.mode==="fly"&&["KeyX","KeyE","Enter","NumpadEnter"].includes(Q.code)&&(j.rkey=Q.code),Q.code==="KeyQ"){let ve=Ee.ArrowLeft||!Ee.ArrowRight&&ie.x<0?-1:1;b.spin(ve)&&Ne.whizz(Z(3*ve,0,0))}if(l.mode!=="fly"){let ve={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[Q.code];ve&&(d=u.next(d,...ve)),(Q.code==="Enter"||Q.code==="Space")&&G(d)}}}),addEventListener("keyup",Q=>{Ee[Q.code]=!1,Q.code===j.rkey&&(j.rkey="")}),addEventListener("blur",()=>{for(let Q in Ee)Ee[Q]=!1;j.fire=j.rocket=!1,j.rkey=""});let Be=fn.domElement;Be.addEventListener("contextmenu",Q=>Q.preventDefault());let et=(Q,ve)=>(_e.setFromCamera({x:Q/innerWidth*2-1,y:1-ve/innerHeight*2},xn),st(_e.ray)),st=Q=>{if(u.updateMatrixWorld(!0),Fe.setFromNormalAndCoplanarPoint(Z(0,0,1).transformDirection(u.matrixWorld),Z().setFromMatrixPosition(u.matrixWorld)),!Q.intersectPlane(Fe,Ae))return null;let ve=u.worldToLocal(Ae.clone());return Math.abs(ve.x)<dr[0]/2&&Math.abs(ve.y)<dr[1]/2?u.at(ve.x,ve.y):null};Be.addEventListener("mousemove",Q=>{if(!cn){if(document.pointerLockElement)j.mx+=Q.movementX,j.my+=Q.movementY;else if(l.mode!=="fly"){let ve=et(Q.clientX,Q.clientY);ve&&ve!==d&&Ne.hover(),ve&&(d=ve),Be.style.cursor=ve?"pointer":""}}}),Be.addEventListener("mousedown",Q=>{if(!(cn||!j.on)){if(l.mode!=="fly"){let ve=et(Q.clientX,Q.clientY);ve&&G(ve);return}if(!document.pointerLockElement)return ae();Q.button===2?j.rocket=!0:j.fire=!0}}),addEventListener("mouseup",Q=>{Q.button===2?j.rocket=!1:j.fire=!1}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&l.mode==="fly"&&j.on&&!cn&&W()});let qe={id:null,x:0,y:0,sx:0,sy:0},J=In("pad");Be.addEventListener("touchstart",Q=>{Q.preventDefault();for(let ve of Q.changedTouches)if(l.mode!=="fly"){let de=et(ve.clientX,ve.clientY);de&&G(de)}else p.id===null&&(p.way=v.finger(ve.clientX,ve.clientY,xn))?Object.assign(p,{id:ve.identifier,y:ve.clientY,from:g.lever||0}):qe.id===null&&Object.assign(qe,{id:ve.identifier,x:ve.clientX,y:ve.clientY,sx:0,sy:0})},{passive:!1});for(let Q of["touchend","touchcancel"])Be.addEventListener(Q,ve=>{for(let de of ve.changedTouches)de.identifier===p.id&&(p.id=null)});Be.addEventListener("touchmove",Q=>{Q.preventDefault();for(let ve of Q.changedTouches)if(ve.identifier===p.id){let de=we(p.from+(p.y-ve.clientY)/(p.way/2),-1,1);g.lever=Math.abs(de)<.12?0:de,mt("speed")}else if(ve.identifier===qe.id){let de=Math.min(innerWidth,innerHeight)*.17;qe.sx=we((ve.clientX-qe.x)/de,-1,1),qe.sy=we((ve.clientY-qe.y)/de,-1,1)}},{passive:!1});for(let Q of["touchend","touchcancel"])Be.addEventListener(Q,ve=>{for(let de of ve.changedTouches)de.identifier===qe.id&&(qe.id=null,qe.sx=qe.sy=0)});for(let[Q,ve]of[["bfire","fire"],["brock","rocket"]]){In(Q).addEventListener("touchstart",de=>{de.preventDefault(),j[ve]=!0},{passive:!1});for(let de of["touchend","touchcancel"])In(Q).addEventListener(de,()=>{j[ve]=!1})}In("broll").addEventListener("touchstart",Q=>{Q.preventDefault(),b.spin(qe.sx<0?-1:1)},{passive:!1}),In("bstop").addEventListener("touchstart",Q=>{Q.preventDefault(),W()},{passive:!1});let Nt=Q=>[0,1].map(ve=>{let de=fn.xr[Q](ve);return de.addEventListener("connected",Ge=>{de.userData.side=Ge.data.handedness,de.userData.src=Ge.data}),de.addEventListener("disconnected",()=>{de.userData.side=de.userData.src=null}),ki.add(de),de}),Tt=Nt("getControllerGrip"),Rt=Nt("getController"),We=(Q,ve=Tt)=>ve.find(de=>de.userData.side===Q),on=Q=>We(Q)?.userData.src?.gamepad;S=(Q,ve)=>{for(let de of["left","right"])on(de)?.hapticActuators?.[0]?.pulse?.(we(Q),ve)};let rt=new at(new Ys(.0025,.0025,1,6).rotateX(Math.PI/2).translate(0,0,-.5),new Xs({color:"#ffd98a",transparent:!0,opacity:.75,depthTest:!1})),ft=new at(new ba(.016,20),new Xs({color:"#ffffff",depthTest:!1}));rt.renderOrder=31,ft.renderOrder=32,rt.visible=ft.visible=!1,vn.add(rt,ft);let z="right",P={},se=null,ie={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1},ye=new Et,Ue=new Et,Ie=new Et,le=new Et,Me=new _t,Ce=new _t,Ye=new _t,k=Z(),pe=Z(),Te=Z(),ke=Z(1,1,1),ze=new Nn(0,0,0,"YXZ"),xe=Z(0,1,0),ct=Q=>{let ve=we((Math.abs(Q)-.05)/.95);return Math.sign(Q)*ve*(.68+.32*ve)},De=Q=>Math.abs(Q)<.12?0:(Q-Math.sign(Q)*.12)/.88,bt=0,lt=(Q,ve)=>{Object.assign(ie,{x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1});let de=0;if(ve){let Ge=on("left"),Ze=on("right"),Yt=!!Ze?.buttons[4]?.pressed,Ht=!!Ze?.buttons[5]?.pressed,Oe=!!Ge?.buttons[5]?.pressed,Le=!!Ge?.buttons[4]?.pressed,dt=(Ze?.buttons[0]?.value||0)>.5,Se=(Ge?.buttons[0]?.value||0)>.5,ut=De(Ze?.axes[2]||0),xt=De(Ze?.axes[3]||0),Dt=De(Ge?.axes[2]||0),kt=De(Ge?.axes[3]||0),Ct=We("right"),jt=!!se;if((Ze?.buttons[1]?.value||0)>(se?.3:.5)&&Ct&&l.mode==="fly"){se||(se={q:Ct.quaternion.clone().invert(),p:Ct.position.clone(),x:0,y:0});let Kn=le.setFromAxisAngle(xe,-(Jt?.y||0));Ue.copy(se.q).premultiply(Ct.quaternion),k.set(0,1,0).applyQuaternion(Ue).applyQuaternion(Kn),pe.copy(Ct.position).sub(se.p).applyQuaternion(Kn);let bi=en(Q,22);se.x=je(se.x,ct(pe.x/.13+Math.atan2(k.x,k.y)/.75),bi),se.y=je(se.y,ct(pe.z/.13+Math.atan2(k.z,k.y)/.7),bi),ut=se.x,xt=se.y,mt("grab")}else se=null;if(jt!==!!se&&S(se?.6:.25,se?35:20),l.mode==="fly"){ie.x=ut,de=xt,ie.yaw=Dt,ie.thr=-kt,ie.fire=dt,ie.rocket=Se||Yt||Ht;let Kn=Le;Kn&&!P.k&&b.spin(ut<0?-1:1)&&Ne.whizz(Z(2,0,0)),P.k=Kn,Oe&&!P.y&&W()}else{dt&&!P.tr&&(z==="right"?G(d):z="right"),Se&&!P.tl&&(z==="left"?G(d):z="left");let Kn=Math.abs(ut)>Math.abs(Dt)?ut:Dt,bi=Math.abs(xt)>Math.abs(kt)?xt:kt,Qn=Math.max(Math.abs(Kn),Math.abs(bi))>.6;Qn&&!P.big&&(d=Math.abs(Kn)>Math.abs(bi)?u.next(d,Math.sign(Kn),0):u.next(d,0,Math.sign(bi)),P.stick=3),P.big=Qn,Oe&&!P.y&&l.mode==="pause"&&G("on")}Object.assign(P,{tr:dt,tl:Se,y:Oe}),P.stick=(P.stick||0)-Q}else if(j.on){ie.thr=(Ee.KeyW?1:0)-(Ee.KeyS?1:0),ie.yaw=(Ee.KeyD?1:0)-(Ee.KeyA?1:0),ie.fire=j.fire||!!Ee.Space,ie.rocket=j.rocket||!!j.rkey;let Ge=(Ee.ArrowRight?1:0)-(Ee.ArrowLeft?1:0),Ze=(Ee.ArrowDown?1:0)-(Ee.ArrowUp?1:0);if(cn)ie.x=Math.sign(qe.sx)*Math.abs(qe.sx)**1.4,de=Math.sign(qe.sy)*Math.abs(qe.sy)**1.4;else if(Ge||Ze)j.kx=je(j.kx||0,Ge,en(Q,7)),j.ky=je(j.ky||0,Ze,en(Q,7)),ie.x=j.kx,de=j.ky,me.set(0,0,-1).applyQuaternion(y.q);else{j.kx=j.ky=0;let Yt=k.set(1,0,0).applyQuaternion(xn.getWorldQuaternion(ye)),Ht=pe.set(0,1,0).applyQuaternion(ye),Oe=.0021*(l.flip?-1:1);me.addScaledVector(Yt,j.mx*.0021).addScaledVector(Ht,-j.my*Oe).normalize(),Te.copy(me).applyQuaternion(Ie.copy(y.q).invert()),Math.acos(we(-Te.z,-1,1))>.62&&(Te.set(Te.x,Te.y,0).normalize().multiplyScalar(Math.sin(.62)),Te.z=-Math.cos(.62),me.copy(Te).applyQuaternion(y.q));let dt=Math.atan2(Te.x,-Te.z),Se=Math.atan2(Te.y,-Te.z),ut=Math.abs(dt)<.02?0:dt;ie.x=we(ut*3.4,-1,1),ie.y=we(Se*4.2,-.8,1),ie.yaw=we(dt*5,-1,1),ie.aimed=!0}}j.mx=j.my=0,bt=de,ie.aimed||(ie.y=we(de*(l.flip&&!se?-1:1),-1,1)),(M>0||l.mode!=="fly")&&(ie.fire=ie.rocket=!1)},$e={right:new _t().makeBasis(Z(0,1,0),Z(0,0,-1),Z(-1,0,0)),left:new _t().makeBasis(Z(0,-1,0),Z(0,0,-1),Z(1,0,0)),flat:new _t().makeBasis(Z(-1,0,0),Z(0,0,-1),Z(0,-1,0))},At=[0,0],an=Z(),Tn=Z(),$n=(Q,ve)=>{a.forEach((de,Ge)=>{let Ze=de.left?"left":"right",Yt=We(Ze),Ht=de.left?s.lever:s.stick.a.visible?s.stick.a:s.stick.b;Ht.updateMatrix(),Ce.copy(Ht.matrix).multiply(Ye.makeTranslation(...de.left?_i.left:_i.right)).multiply(Ye.makeRotationFromEuler(de.left?_i.le:_i.re)).multiply(de.left?$e.flat:$e.right),Ce.decompose(an,ye,Te);let Oe=0;ve&&Yt?.visible&&Yt.position.lengthSq()>.001&&(Yt.updateMatrixWorld(!0),Ye.copy(Me).invert().multiply(Yt.matrixWorld).multiply($e[Ze]).decompose(Tn,Ue,Te),Oe=!de.left&&se?0:an.distanceTo(Tn)>(de.left?.4:.24)||l.mode!=="fly"?1:0),At[Ge]=je(At[Ge],Oe,en(Q,9)),At[Ge]>.01&&(an.lerp(Tn,At[Ge]),ye.slerp(Ue,At[Ge]));let Le=de.u;Le.uM.value=Me,Le.uH.value.compose(an,ye,ke),Le.uOp.value=At[Ge]*.6,Le.u0.value.set(0,-.116,-.025).applyMatrix4(Le.uH.value);let dt=de.left?-1:1;Le.u2.value.set(dt*.2,-.27,.1),Le.u1.value.copy(Le.u2.value).add(Le.u0.value).multiplyScalar(.5).add(k.set(dt*.13,-.12,.05))})},_i={right:Z(0,.425,.031),left:Z(.022,.15,0),re:new Nn(-.12,.25,0),le:new Nn(.25,0,0)},Bi=Q=>{let ve=s.u.uN.value,de=y.v*3.6,Ge=Math.max(0,y.p.y-0),Ze=k.set(0,0,-1).applyQuaternion(y.q),Yt=y.vel.y,Ht=Math.atan2(Ze.x,-Ze.z),Oe=g.falling?1:0,Le=en(Q,6),dt=(xt,Dt)=>{ve[xt].x+=(Dt*na-ve[xt].x)*Le};dt(0,-150+300*we(de/800)),ve[1].x=Ge%1e3/1e3*6.2832,ve[1].y=Ge/1e4*6.2832,dt(3,we(Yt/40,-1,1)*170),dt(4,we(y.bank,-1,1)*26),ve[4].y=je(ve[4].y,we(-y.yaw*.5,-.3,.3),Le),ve[5].x=Ht,dt(6,-135+270*(.25+.62*y.thr)*(Oe?.1:1)),dt(7,-135+270*(.42+.26*y.thr));let Se=1-g.hull/yt[g.kind].hull;dt(8,-135+270*(.66+Se*.3)),dt(9,-135+270*(.68-Se*.5)),dt(10,-135+270*(.86-g.t*4e-4));let ut=new Date;ve[11].x=ut.getMinutes()/60*6.2832,ve[11].y=(ut.getHours()%12/12+ut.getMinutes()/720)*6.2832,s.u.uAtt.value.set(Math.asin(we(Ze.y,-1,1)),y.bank),s.u.uWarn.value.set(Se>.62&&g.t%.6<.3?1:.04,g.rockets>0?1:.04)},Os=(Q,ve,de,Ge)=>{for(let Ze=0;Ze<ve.n;Ze++)Q.beginPath(),Q.arc(de*.78+((ve.n-1)/2-Ze)*78,Ge*.6,29,0,7),Q.fillStyle=Ze<g.got?"#7dffb0":"rgba(125,255,176,.13)",Q.fill(),Q.strokeStyle="#7dffb0",Q.lineWidth=5,Q.stroke()},fr=()=>{let Q=yt[g.kind];if(g.mode==="menu"){s.words.forEach(Se=>{Se.visible=!1});return}s.words.forEach(Se=>{Se.visible=!0});let ve=(Se,ut,xt)=>{let Dt=Se.createLinearGradient(0,0,0,xt);Dt.addColorStop(0,"#26282a"),Dt.addColorStop(1,"#121314"),Se.fillStyle=Dt,Se.beginPath(),Se.roundRect(2,2,ut-4,xt-4,22),Se.fill(),Se.strokeStyle="#5e6058",Se.lineWidth=5,Se.stroke();for(let[kt,Ct]of[[20,20],[ut-20,20],[20,xt-20],[ut-20,xt-20]])Se.fillStyle="#8b887d",Se.beginPath(),Se.arc(kt,Ct,8,0,7),Se.fill(),Se.strokeStyle="#222",Se.lineWidth=3,Se.beginPath(),Se.moveTo(kt-5,Ct-4),Se.lineTo(kt+5,Ct+4),Se.stroke()},de="#e9e2c8",Ge=(Se,ut,xt,Dt,kt,Ct=74,jt=124)=>{let Kn=[...Dt],bi=Kn.reduce((ss,Bs)=>ss+(Bs==="."?24:Ct+6),0),Qn=ut-bi/2;for(let ss of Kn){if(ss==="."){Se.fillStyle=de,Se.beginPath(),Se.arc(Qn+11,xt+jt/2-12,7,0,7),Se.fill(),Qn+=24;continue}let Bs=Se.createLinearGradient(0,xt-jt/2,0,xt+jt/2);Bs.addColorStop(0,"#77715c"),Bs.addColorStop(.3,"#f3ecd2"),Bs.addColorStop(.7,"#e6dcbb"),Bs.addColorStop(1,"#6a6450"),Se.fillStyle=Bs,Se.fillRect(Qn,xt-jt/2,Ct,jt),Se.fillStyle=kt,di(Se,jt*.86),Se.textAlign="center",Se.fillText(ss,Qn+Ct/2,xt+5),Qn+=Ct+6}},Ze=(g.togo/1e3).toFixed(1),Yt=g.togo<5e3,Ht=g.mission===3?b.works.part:hi(g.mission)?b.lands[g.mission].part:0;s.words[0].draw([Ze,g.left,Yt,g.mission,Ht,g.free&&g.kills,g.free&&g.score,g.order?.id,g.got].join(),(Se,ut,xt)=>{if(ve(Se,ut,xt),Se.fillStyle=de,di(Se,44),g.free){let kt=g.order;Se.fillText(kt?kt.name:"\u05DE\u05D8\u05E8\u05D5\u05EA",ut*.78,xt*.21),Se.fillText("\u05E0\u05D9\u05E7\u05D5\u05D3",ut*.32,xt*.21),kt?Os(Se,kt,ut,xt):Ge(Se,ut*.78,xt*.6,String(g.kills),"#1b1a16");let Ct=String(Math.round(g.score)),jt=Ct.length>4?4.2/Ct.length:1;Ge(Se,ut*.32,xt*.6,Ct,"#1b1a16",74*jt,124*Math.max(.6,jt));return}let Dt=hi(g.mission)?5:g.mission;if(Se.fillText(g.soft&&g.order?g.order.name:["","\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD","\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA","\u05DE\u05D8\u05E8\u05D5\u05EA","\u05D0\u05D5\u05E0\u05D9\u05D5\u05EA","\u05DE\u05D8\u05E8\u05D5\u05EA"][Dt],ut*.78,xt*.21),Se.fillText(["","\u05E7\u05F4\u05DE \u05DC\u05D2\u05E9\u05E8","\u05E7\u05F4\u05DE \u05DC\u05EA\u05D7\u05E0\u05D4","\u05D0\u05D7\u05D5\u05D6 \u05D4\u05E8\u05D5\u05E1","\u05E7\u05F4\u05DE \u05DC\u05D7\u05D5\u05E3","\u05D0\u05D7\u05D5\u05D6 \u05E0\u05E7\u05D9"][Dt],ut*.32,xt*.21),Dt===3||Dt===5){g.soft&&g.order?Os(Se,g.order,ut,xt):Ge(Se,ut*.78,xt*.6,String(g.left),"#1b1a16"),Ge(Se,ut*.32,xt*.6,String(Ht),"#1b1a16");return}Ge(Se,ut*.78,xt*.6,String(g.left),"#1b1a16"),Ge(Se,ut*.32,xt*.6,Ze.padStart(4,"0"),Yt?"#b3220f":"#1b1a16")});let Oe=Math.round(we(g.hull/Q.hull)*24),Le=Math.round(g.heat*24),dt=Math.round((g.power||0)*24);s.words[1].draw([Oe,Le,dt,g.heavy>0,g.rockets,g.lives,g.jam>0].join(),(Se,ut,xt)=>{ve(Se,ut,xt);let Dt=(kt,Ct,jt,Kn)=>{Se.fillStyle=de,di(Se,42),Se.textAlign="right",Se.fillText(kt,ut-38,Ct);let bi=40,Qn=ut-210;Se.fillStyle="#060707",Se.fillRect(bi,Ct-19,Qn,36);for(let ss=0;ss<24;ss++)Se.fillStyle=ss<jt?Kn:"rgba(233,226,200,.10)",Se.fillRect(bi+Qn-(ss+1)*Qn/24+2,Ct-15,Qn/24-4,28)};Dt("\u05DE\u05D8\u05D5\u05E1",xt*.16,Oe,Oe>14?"#b9cf8a":Oe>7?"#f0b83f":"#f0573a"),Dt("\u05D7\u05D5\u05DD",xt*.36,Le,g.jam>0?"#ff4a2a":"#e9964a"),Dt("\u05DB\u05D5\u05D7",xt*.56,dt,g.heavy>0?"#fff3b0":"#6fc7ff"),Se.fillStyle=de,di(Se,42),Se.textAlign="right",Se.fillText("\u05E8\u05E7\u05D8\u05D5\u05EA",ut-38,xt*.81);for(let kt=0;kt<Q.rockets;kt++){let Ct=ut-208-kt*34,jt=xt*.81;Se.fillStyle=kt<g.rockets?"#f0b83f":"rgba(233,226,200,.16)",Se.beginPath(),Se.moveTo(Ct,jt-34),Se.quadraticCurveTo(Ct+11,jt-20,Ct+10,jt-6),Se.lineTo(Ct+10,jt+18),Se.lineTo(Ct+15,jt+32),Se.lineTo(Ct-15,jt+32),Se.lineTo(Ct-10,jt+18),Se.lineTo(Ct-10,jt-6),Se.quadraticCurveTo(Ct-11,jt-20,Ct,jt-34),Se.fill()}for(let kt=0;kt<Math.max(0,g.lives);kt++){let Ct=52+kt*38,jt=xt*.81;Se.fillStyle=de,Se.fillRect(Ct-15,jt-7,30,9),Se.fillRect(Ct-3,jt-22,6,42),Se.fillRect(Ct-8,jt+13,16,6)}Se.textAlign="center"})},Xn=Z(),E=Z(),te=Z(),be=()=>{if(h.begin(),c.visible=!1,l.mode!=="fly"||g.falling)return h.end();ye.copy(xn.getWorldQuaternion(Ue)),te.set(0,0,-1).applyQuaternion(y.q),Xn.set(1,0,0).applyQuaternion(y.q),E.set(0,1,0).applyQuaternion(y.q);let Q=null,ve=1e9,de=Oe=>b.fun.want(Oe)?.3:1,Ge=[];for(let Oe of g.foes){if(Oe.state==="fall"||Oe.state==="gone")continue;k.copy(Oe.p).sub(y.p),Oe.car&&(k.y+=Oe.ground?1.2:2.5);let Le=k.length(),dt=k.dot(te)/Le;if(Oe.ground)dt>.5&&Le<1700&&g.mark!==Oe&&Le>140&&Ge.push([Le*de(Oe),k.clone().addScaledVector(E,5+Le*.012).normalize(),b.fun.want(Oe)?"#7dffb0":""]),g.mark===Oe&&Le>120&&h.put(1,k.clone().divideScalar(Le),we(5/Le,.012,.1),"#ffc94d",ye,.95),Le*de(Oe)*(dt>.7?1:2.2)<ve&&(ve=Le*de(Oe)*(dt>.7?1:2.2),Q={f:Oe,d:Le,fr:dt,dir:k.clone().divideScalar(Le)});else if(Oe.site){k.y+=yt[Oe.k].mid[1],dt>.5&&g.mark!==Oe&&Le>160&&Ge.push([(Le+(Oe.extra?900:0))*de(Oe),k.clone().addScaledVector(E,yt[Oe.k].mid[1]*1.25+4+Le*.008).normalize(),b.fun.want(Oe)?"#7dffb0":Oe.k==="nest"||Oe.k==="des"||Oe.k==="bunk"||Oe.k==="v2"?"#ff6a4a":"#ffd45e"]),g.mark===Oe&&Le>150&&h.put(1,k.clone().normalize(),we(yt[Oe.k].span*.62/Le,.014,.2),"#ffc94d",ye,.95);let Se=(Le*(dt>.7?1:2.2)+(Oe.extra?500:0))*de(Oe);Se<ve&&(ve=Se,Q={f:Oe,d:Le,fr:dt,dir:k.clone().normalize()})}else if(Oe.car)dt>.2&&(g.mark===Oe?Le>190:Oe.k==="flak"?Le>150&&Le<1700:Oe.k==="loco"&&Le>330)&&h.put(1,k.clone().divideScalar(Le),we(9/Le,.009,.1),Oe.k==="flak"?"#ff6a4a":"#ffc94d",ye,g.mark===Oe?.95:.6),Le*de(Oe)<ve&&(ve=Le*de(Oe),Q={f:Oe,d:Le,fr:dt,dir:k.clone().divideScalar(Le)});else if(Oe.big||Le<2500){let Se=we(yt[Oe.k].span*1.25/Le,.01,.3);dt>.2&&(Le>330||g.mark===Oe&&Le>190)&&h.put(1,k.clone().divideScalar(Le),Se,Oe.big?"#ffc94d":"#ff6a4a",ye,g.mark===Oe?.95:.55);let ut=Le*de(Oe)*(Oe.big?1:.45)*(dt>.75?1:1.5);ut<ve&&(ve=ut,Q={f:Oe,d:Le,fr:dt,dir:k.clone().divideScalar(Le)})}}if(g.free||g.mission>2)for(let[Oe,Le,dt]of Ge.sort((Se,ut)=>Se[0]-ut[0]).slice(0,7))h.put(3,Le,.0075,dt||"#ffd45e",ye,we(1.25-Oe/1900,.4,.95));let Ze=g.lead;if(Ze&&Ze.r<1150&&h.put(0,Ze.dir,.016,Ze.an<b.L().help*na&&Ze.r<(Ze.f.big?1e3:480)?"#ff4a2a":"#ffffff",ye,1),Ze&&Ze.r<1150){let Oe=1-(Ze.f.wound||0);h.put(5,Ze.dir,.025,Oe>.6?"#ffffff":Oe>.3?"#ffc94d":"#ff5a3a",ye,.9,0,40,we(Oe)),g.bite>.05&&h.put(6,Ze.dir,.021+(1-g.bite)*.008,"#ffffff",ye,g.bite)}if(g.hurt>.05&&g.from){pe.copy(g.from).sub(y.p);let Oe=pe.dot(Xn),Le=pe.dot(E);h.put(7,te,.23,"#ff3a22",y.q,g.hurt*.9,Math.atan2(-Oe,Le))}if(Q)if(Q.fr<.86){let Oe=Q.dir.dot(Xn),Le=Q.dir.dot(E),dt=Math.hypot(Oe,Le)||1,Se=b.fun.want(Q.f);(!g.mark||Se&&!b.fun.want(g.mark))&&h.put(2,k.copy(te).addScaledVector(Xn,Oe/dt*.21).addScaledVector(E,Le/dt*.21).normalize(),.036,Se?"#7dffb0":Q.f.big?"#ffc94d":"#ff6a4a",y.q,.95,Math.atan2(-Oe,Le))}else{let Oe=g.mark?{dir:k.copy(g.mark.p).sub(y.p).normalize().clone(),d:g.mark.p.distanceTo(y.p)}:Q;if(Oe.d>180){let Le=Oe.d>950?(Oe.d/1e3).toFixed(1)+" \u05E7\u05F4\u05DE":Math.round(Oe.d/10)*10+" \u05DE\u05F3";c.draw(Le,(Se,ut,xt)=>{di(Se,52),Se.lineWidth=9,Se.strokeStyle="rgba(8,12,18,.7)",Se.strokeText(Le,ut/2,xt/2),Se.fillStyle="#fff",Se.fillText(Le,ut/2,xt/2)}),c.visible=!0;let dt=we(yt[Q.f.k].span*1.25/Oe.d,.01,.3);c.position.copy(Oe.dir).multiplyScalar(40).addScaledVector(pe.set(0,1,0).applyQuaternion(ye),-(dt+.014)*40),c.quaternion.copy(ye),c.scale.setScalar(3.4)}}{k.copy(b.mate.p).sub(y.p);let Oe=k.length();Oe>60&&Oe<1500&&k.dot(te)/Oe>.3&&h.put(3,k.divideScalar(Oe).clone().addScaledVector(E,.02),.007,"#8fd0ff",ye,.75)}if(ie.aimed&&!fn.xr.isPresenting&&h.put(4,me,.021,"#ffffff",ye,.8),g.free||g.mission===3||hi(g.mission))return h.end();let Yt=k.copy((g.mission===2||g.mission===4)&&b.T.ready?b.T.R.spot(b.T.R.end,pe):b.BRIDGE).sub(y.p),Ht=Yt.length();Yt.dot(te)/Ht>.3&&g.togo<12e3&&h.put(3,Yt.divideScalar(Ht).clone(),.012,"#6fd0ff",ye,.9),h.end()},Ke=new Set(JSON.parse(localStorage.getItem("air-told")||"[]")),mt=Q=>{Ke.has(Q)||(Ke.add(Q),localStorage.setItem("air-told",JSON.stringify([...Ke])))},Re=0,ne=(Q,ve)=>{if(l.mode!=="fly"||g.falling)return;let de=(Yt,Ht,Oe)=>ve?Yt:cn?Oe:Ht;if(Math.abs(ie.x)>.3&&mt("fly"),ie.thr&&mt("speed"),g.shots>12&&mt("gun"),g.rocketed&&mt("rocket"),g.spin>0&&mt("roll"),(Re-=Q)>0||x>-.6||g.t<5)return;let Ge=g.lead?.r??9999,Ze=[["grab",ve,"\u05DC\u05EA\u05E4\u05D5\u05E1 \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7: \u05DC\u05DC\u05D7\u05D5\u05E5 \u05E2\u05DC \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D1\u05D9\u05D3 \u05D9\u05DE\u05D9\u05DF \u05D5\u05DC\u05D4\u05D6\u05D9\u05D6"],["same",ve&&!!se,"\u05D1\u05D0\u05D5\u05EA\u05D4 \u05D9\u05D3: \u05D4\u05D3\u05E7 \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 A \u05D0\u05D5 B \u05E8\u05E7\u05D8\u05D5\u05EA"],["fly",g.t>5,de("\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D4\u05D6\u05D9\u05D6 \u05D0\u05EA \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA")],["gun",Ge<800,de("\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05D0\u05E9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC")],["rocket",g.mission>1?Ge<1e3:Ge<420&&Ke.has("gun"),de("A \u05D0\u05D5 B: \u05E8\u05E7\u05D8\u05D4","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D4","\u05E8\u05E7\u05D8\u05D4: \u05E4\u05D9\u05E6\u05D5\u05E5 \u05D2\u05D3\u05D5\u05DC")],["speed",g.t>16&&Ke.has("gun"),de("\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","W \u05D5-S: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05EA \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA")],["roll",g.hurt>0&&Ke.has("gun"),de("\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! X \u05D1\u05D9\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! Q: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! \u05D2\u05DC\u05D2\u05D5\u05DC: \u05DC\u05D4\u05EA\u05D7\u05DE\u05E7")]].find(([Yt,Ht])=>Ht&&!Ke.has(Yt));Ze&&(Ze[0]==="same"&&mt("same"),_(Ze[2],Ze[0]==="grab"||Ze[0]==="same"?4:2.6,"#bfe6ff"),Re=7)},ot=0,Je=+(localStorage.getItem("air-scale")||1),Lt=1,Mt=1,pt=0,Jt=null,Qt=0,L=0,ee=0,ge=0,re=0,he=0,Ve=0,it=Z(),Xe=new URLSearchParams(location.search).has("fps");function tt(Q){let ve=Q-Qt,de=we(ve/1e3||.014,.001,.045);Qt=Q;let Ge=fn.xr.isPresenting;if(Ge&&(re++,(he+=ve)>2e3)){let Le=re/he*1e3;Xe&&_(`${Math.round(Le)}`,1.2),Le<64&&l.mode==="fly"&&(t.share>.45?t.share-=.2:ot<1?ot=1:++Ve>3&&(Ve=0,localStorage.setItem("air-scale",Math.max(.7,Je-.1).toFixed(2)))),re=he=0}if(M-=de,lt(de,Ge),!l.paused){if(L+=de,xi.uT.value=L,Lt=g.slow>0?.34:1,g.slow=(g.slow||0)-de,Lt<1&&Mt>.95&&Ne.slow(),Mt=je(Mt,Lt,en(de,Lt<1?22:5)),g.lead&&!ie.aimed&&g.lead.r<900&&g.lead.an<5*na){let Le=je(.5,1,we(g.lead.an/(5*na)));ie.x*=Le,ie.y*=Le}if(b.update(de*Mt,ie),(g.mission===2||g.mission===9)&&b.T.ready&&l.mode==="fly"&&b.T.head){let Le=b.T.head;Ne.train(Le.state==="fly"?k.copy(Le.p).sub(y.p):null,Le.v)}else Ne.train(null);r.wind(y.vel,l.mode==="fly"?we((y.v-60)/110):.4)}let Ze=g.shake*(Ge?.35:1)+g.rough*(Ge?.12:.35);if(it.set(V(-1,1),V(-1,1),V(-1,1)).multiplyScalar(l.paused?0:Ze*.008+(y.pull>3?.001:3e-4)),l.paused||(it.z+=g.kick*(Ge?.0035:.01),it.y+=g.kick*.0016),Ge){!Jt&&xn.position.lengthSq()>.001&&(k.set(0,0,-1).applyQuaternion(xn.quaternion),Jt={p:xn.position.clone(),y:Math.atan2(-k.x,-k.z)});let Le=Jt||{p:Z(0,1.6,0),y:0};ye.setFromAxisAngle(xe,-Le.y),ki.quaternion.copy(y.q).multiply(ye),ki.position.copy(Le.p).applyQuaternion(ki.quaternion).multiplyScalar(-1).add(it)}else{ki.quaternion.copy(y.q),ki.position.copy(it),xn.position.set(0,0,0),Te.copy(me).applyQuaternion(Ie.copy(y.q).invert());let Le=ie.aimed&&l.mode==="fly"?we(Math.atan2(Te.x,-Te.z),-.6,.6)*.5:ie.x*.1,dt=ie.aimed&&l.mode==="fly"?we(Math.atan2(Te.y,-Te.z),-.6,.6)*.45:ie.y*.06,Se=en(de,7);j.x=je(j.x,l.mode==="fly"?-Le:0,Se),j.y=je(j.y,l.mode==="fly"?dt:-.03,Se),xn.rotation.set(j.y-.045,j.x+it.x*1.2,it.y,"YXZ"),Ee.KeyC&&(xn.rotation.y+=Math.PI*.8)}g.mission>1&&ki.position.addScaledVector(pe.set(0,1,0).applyQuaternion(y.q),.05),ki.updateMatrixWorld(!0),xn.isXR=Ge,xi.uO.value.copy(y.p),Me.makeRotationFromQuaternion(y.q);let Yt=t.inside(y.p);xi.uWhite.value=Yt*Yt*.03,Yt>.3&&(g.shake=Math.max(g.shake,.14*Yt)),xi.uGlow.value.setRGB(1,.62,.3).multiplyScalar(Math.max(0,g.flash-.35)*.9),s.pose(Me,y.q,ie.x,ie.aimed?ie.y:bt,.5+.5*(g.lever||0)),s.u.uFlash.value=Math.min(1.4,g.flash),s.sight.uHit.value=g.lead&&g.lead.an<b.L().help*na&&g.lead.r<(g.lead.f.big?1e3:480)?1:0,Bi(de),fr(),$n(de,Ge);let Ht=n.own[g.kind],Oe=yt[g.kind].eye;if(Ce.copy(Me).multiply(Ye.makeTranslation(-Oe[0],-Oe[1]-.06,-Oe[2])),Ht.matrix.copy(Ce),Ht.matrixWorldNeedsUpdate=!0,Ht.material.uniforms.uSoot.value=we(1-g.hull/yt[g.kind].hull-.3),n.begin(),b.draw(),r.flush(),l.mode==="menu"&&(Ue.setFromAxisAngle(xe,.62+Math.sin(L*.35)*.22).premultiply(y.q).multiply(ye.setFromAxisAngle(k.set(0,0,1),.32+Math.sin(L*.5)*.12)),pe.set(Math.sin(L*.4)*.6,6.1+Math.sin(L*.7)*.25,-19).applyQuaternion(y.q).add(y.p),k.set(...yt[g.kind].props[0].slice(0,2),0).applyQuaternion(Ue),pe.sub(k),n.put(g.kind,pe,Ue,y.p,{fine:!0})),n.spin(g.kind,Ce),n.end(),l.paused||r.update(de*Mt,y.p,t.h),t.update(de,y.p,xn),b.train.ready&&b.train.R.update(y.p,xn),be(),u.visible=l.mode!=="fly",u.visible&&(u.paint(g,d,l),k.set(0,l.mode==="menu"?-.12:.05,Ge?-2.5:-2.05).applyQuaternion(y.q),u.position.copy(k),u.quaternion.copy(y.q),!Ge&&xn.aspect<1.62&&u.position.copy(k.multiplyScalar(1.62/xn.aspect))),rt.visible=ft.visible=!1,Ge&&u.visible){let Le=We(z,Rt);if(Le?.visible){Le.updateMatrixWorld(!0),_e.ray.origin.setFromMatrixPosition(Le.matrixWorld),_e.ray.direction.set(0,0,-1).transformDirection(Le.matrixWorld);let dt=st(_e.ray);rt.position.copy(_e.ray.origin),rt.quaternion.setFromRotationMatrix(Le.matrixWorld),rt.scale.z=dt===null?1.2:Ae.distanceTo(_e.ray.origin),rt.visible=!0,dt!==null&&(ft.visible=!0,ft.position.copy(Ae),ft.quaternion.copy(u.quaternion),dt&&!(P.stick>0)&&(dt!==d&&(S(.25,20),Ne.hover()),d=dt))}}if(l.paused||v.draw(de,{v:y.v,mark:g.mission>1?0:ta[g.level].slow,lever:g.lever||0,moving:l.mode==="fly"&&(ie.thr||p.id!==null),on:l.mode==="fly",xr:Ge,half:Math.tan(xn.fov*na/2)*xn.aspect},Le=>{l.mode==="fly"&&(Ne.hover(),S(Le===0||Math.abs(Le)===10?.7:.3,Le===0?45:18))}),ne(de,Ge),x-=de,f.visible=x>0&&!u.visible,f.visible){f.position.set(0,Ge?1.15:.98,-4.4).applyQuaternion(y.q),f.quaternion.copy(y.q),f.material.uniforms.a.value=we(x*3);{let Le=o-x;f.scale.setScalar(1+.35*Math.exp(-Le*14)-.06*Math.exp(-Le*5))}}O.material.uniforms.d.value=g.dark,O.material.uniforms.h.value=g.hurt,O.material.uniforms.g.value=we((y.pull-5)*.22,0,.7),O.visible=g.dark>.002||g.hurt>.002||y.pull>5,te.set(0,0,-1).applyQuaternion(xn.getWorldQuaternion(ye)),E.set(0,1,0).applyQuaternion(ye),Ne.ears(te,E),Ne.air(l.mode==="fly"&&!l.paused?Math.max(g.rough*.8,we(g.shake)*.3,xi.uWhite.value>.004?.4:0):0,l.mode==="fly"&&!l.paused&&!g.falling&&g.hull<yt[g.kind].hull*.3),(pt-=de)<0&&(pt=.06,Ne.others(l.paused||l.mode!=="fly"?[]:g.foes.filter(Le=>Le.state!=="gone"&&!Le.car).map(Le=>({d:Le.p.distanceToSquared(y.p),f:Le})).sort((Le,dt)=>Le.d-dt.d).slice(0,3).filter(Le=>Le.d<49e4).map(({f:Le})=>({big:Le.big,p:Le.p.clone().sub(y.p),v:(Le.vel&&Le.state==="fall"?Le.vel:Le.v2||Le.v).clone().sub(y.vel)})))),Ne.fly(.45+y.thr*.5,y.thr,y.v,y.pull,l.mode==="fly"&&g.hull<yt[g.kind].hull*.38?1:0,l.paused?.15:g.falling?.5:1),Ge&&l.mode==="fly"&&Math.random()<.2&&S(.04+y.thr*.05,16),J&&(J.hidden=!(cn&&j.on&&l.mode==="fly")),Ge||(Be.style.cursor=l.mode==="fly"?"none":Be.style.cursor==="none"?"":Be.style.cursor),(!ln||ee++%(ot?5:2)===0)&&s.shade(y.q),fn.render(vn,xn)}let gt=["\u05DC\u05D4\u05D7\u05D6\u05D9\u05E7 \u05D0\u05EA \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D1\u05D9\u05D3 \u05D9\u05DE\u05D9\u05DF: \u05EA\u05D5\u05E4\u05E1\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7. \u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05DC\u05D9\u05DA: \u05DC\u05DE\u05E2\u05DC\u05D4, \u05DC\u05D3\u05D7\u05D5\u05E3: \u05DC\u05DE\u05D8\u05D4","\u05D1\u05D0\u05D5\u05EA\u05D4 \u05D9\u05D3: \u05D4\u05D3\u05E7 \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 A \u05D0\u05D5 B \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 X \u05D1\u05D9\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05E7\u05D3\u05D9\u05DE\u05D4 \u05DE\u05D4\u05E8, \u05D0\u05D7\u05D5\u05E8\u05D4 \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],St=["\u05D4\u05E2\u05DB\u05D1\u05E8: \u05DC\u05D0\u05DF \u05DC\u05D8\u05D5\u05E1 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA","W \u05DE\u05D4\u05E8, S \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 Q: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA \xB7 P: \u05D4\u05E4\u05E1\u05E7\u05D4","C: \u05DE\u05D1\u05D8 \u05DC\u05D0\u05D7\u05D5\u05E8 \xB7 \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05D7\u05E6\u05D9\u05DD, \u05E8\u05D5\u05D5\u05D7, \u05D5-X \u05D0\u05D5 Enter \u05DC\u05E8\u05E7\u05D8\u05D5\u05EA","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],qt=["\u05D0\u05E6\u05D1\u05E2 \u05D1\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA","\u05DE\u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \u05D5\u05E8\u05E7\u05D8\u05D5\u05EA \xB7 \u05DC\u05DE\u05E2\u05DC\u05D4 \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D2\u05DC\u05D2\u05D5\u05DC","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],ht="\u05D4\u05E8\u05E7\u05D8\u05D5\u05EA \u05D4\u05DF \u05D4\u05E0\u05E9\u05E7 \u05D4\u05E2\u05D9\u05E7\u05E8\u05D9. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D7\u05D6\u05D9\u05E7 \u05D0\u05EA \u05D4\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D5\u05DC\u05D9\u05E8\u05D5\u05EA \u05DB\u05DE\u05D4 \u05D1\u05E8\u05E6\u05E3",Vt=Q=>[...Q.slice(0,-1),ht],nn=Q=>{l.dev=Q;let ve=g.mission>1&&g.mission!==9,de=g.mission===9||hi(g.mission)&&g.fun,Ge=Q==="vr"?gt:cn?qt:St;l.help=de?[...Ge.slice(0,-1),"\u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA. \u05DC\u05E8\u05D3\u05D5\u05E3, \u05DC\u05D9\u05E8\u05D5\u05EA \u05D5\u05DC\u05D9\u05D4\u05E0\u05D5\u05EA"]:ve?Vt(Ge):Ge,l.how=Q==="vr"?"\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05EA\u05E4\u05D5\u05E1 \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \xB7 \u05D4\u05D3\u05E7: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 A \u05D0\u05D5 B: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 X \u05D1\u05D9\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D2\u05DC\u05D2\u05D5\u05DC \xB7 \u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA":cn?"\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D9\u05E8\u05D9 \u05D5\u05E8\u05E7\u05D8\u05D5\u05EA":"\u05E2\u05DB\u05D1\u05E8: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC"};nn("pc"),u.pics=n.photos(fn),u.map=t.photo(),u.map2=t.photo2(),u.map3=t.photo3(),u.map4=t.photo4(),hi(g.mission)&&(u.place=jr[g.mission].chart()),u.visible=f.visible=c.visible=!1,fn.setAnimationLoop(tt),In("say").textContent="\u05D0\u05EA\u05D4 \u05D1\u05EA\u05D0 \u05D4\u05D8\u05D9\u05D9\u05E1. \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD, \u05E8\u05DB\u05D1\u05EA, \u05DE\u05E4\u05E2\u05DC, \u05E6\u05D9, \u05E9\u05D9\u05E9\u05D4 \u05D9\u05E2\u05D3\u05D9\u05DD \u05DC\u05E0\u05E7\u05D5\u05EA, \u05D0\u05D5 \u05D8\u05D9\u05E1\u05D4 \u05D7\u05D5\u05E4\u05E9\u05D9\u05EA.",In("pc").disabled=!1;for(let[Q,ve]of[["day",0],["eve",1]])In(Q).classList.toggle("on",!!ve===Va),In(Q).onclick=()=>{if(!!ve!==Va){try{localStorage.setItem("air-eve",ve?"1":"0")}catch{}location.reload()}};let sn=Q=>{In("page").hidden=!Q,In("page").style.display=Q?"":"none"};In("pc").onclick=()=>{Ne.start(),j.on=!0,nn("pc"),sn(!1),cn&&document.documentElement.requestFullscreen?.()?.then?.(()=>screen.orientation?.lock?.("landscape")?.catch?.(()=>{}))?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(In("vr").hidden=!1,In("vr").disabled=!1,In("vr").onclick=async()=>{Ne.start();let Q;try{Q=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]})}catch(ve){return Oi(ve)}sn(!1),j.on=!1,Jt=null,nn("vr"),Q.addEventListener("end",()=>{sn(!0),th(),l.mode==="fly"&&W()}),Q.addEventListener("visibilitychange",()=>{Q.visibilityState==="hidden"&&W()}),fn.xr.setFramebufferScaleFactor(Je);try{await fn.xr.setSession(Q),fn.xr.setFoveation(1)}catch(ve){Oi(ve),Q.end().catch(()=>{});return}try{Q.supportedFrameRates?.includes(72)&&Q.updateTargetFrameRate(72)?.catch?.(()=>{})}catch{}fn.xr.getReferenceSpace()?.addEventListener?.("reset",()=>{Jt=null})}),window.air={pick:R,TH:v,get R(){return b.train.R},sound:Ne,r:fn,scene:vn,cam:xn,rig:ki,W:t,C:s,F:b,G:g,me:y,S:l,fx:r,U:xi,pc:j,keys:Ee,H:a,HOLD:_i,B:u,inp:ie,aim:me,press:G,pause:W,tick:tt,dress:I,craft:n,V:Z,home:()=>Jt,over:()=>d}})().catch(i=>{In("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
