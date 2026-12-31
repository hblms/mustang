(()=>{var iu=0,Dl=1,su=2;var Pr=1,ru=2,Js=3,oi=0,nn=1,It=2,hs=0,pn=1,Nl=2,Ul=3,Fl=4,vn=5;var ds=100,au=101,ou=102,lu=103,cu=104,uu=200,Ir=201,hu=202,du=203,Ol=204,$s=205,fu=206,pu=207,mu=208,gu=209,vu=210,xu=211,_u=212,yu=213,Mu=214,Ta=0,Ea=1,Aa=2,Vs=3,Ra=4,Ca=5,Pa=6,Ia=7,Bl=0,bu=1,Su=2,kn=0,zl=1,kl=2,Hl=3,Vl=4,Gl=5,Wl=6,ql=7;var Xl=300,Si=301,Gi=302,Lr=303,Dr=304,Gs=1e3,ni=1001,La=1002,Wt=1003,to=1004;var Yl=1005;var an=1006,wu=1007;var fs=1008;var xn=1009,Zl=1010,Jl=1011,Ks=1012,no=1013,In=1014,Ln=1015,Dn=1016,io=1017,so=1018,ps=1020,$l=35902,Kl=35899,Ql=1021,jl=1022,Kn=1023,si=1026,li=1027,Nr=1028,ro=1029,Wi=1030,ao=1031;var oo=1033,Ur=33776,Fr=33777,Or=33778,Br=33779,lo=35840,co=35841,uo=35842,ho=35843,fo=36196,po=37492,mo=37496,go=37488,vo=37489,zr=37490,xo=37491,_o=37808,yo=37809,Mo=37810,bo=37811,So=37812,wo=37813,To=37814,Eo=37815,Ao=37816,Ro=37817,Co=37818,Po=37819,Io=37820,Lo=37821,Do=36492,No=36494,Uo=36495,Fo=36283,Oo=36284,kr=36285,Bo=36286;var fr=2300,Da=2301,Sa=2302,El=2303,Al=2400,Rl=2401,Cl=2402;var Tu=3200;var ec=0,Eu=1,wi="",Zt="srgb",pr="srgb-linear",mr="linear",Rt="srgb";var wa=7680;var Au=519,Ru=512,Cu=513,Pu=514,Hr=515,Iu=516,Lu=517,tc=518,nc=519,Du=35044,Nn=35048;var ic="300 es",On=2e3,gr=2001;function Zh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Jh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jh.Float16Array=Float16Array);function $h(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nu(){let i=vr("canvas");return i.style.display="block",i}var Ic={},Ws=null;function sc(...i){let e="THREE."+i.shift();Ws?Ws("log",e,...i):console.log(e,...i)}function Uu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ut(...i){i=Uu(i);let e="THREE."+i.shift();if(Ws)Ws("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=Uu(i);let e="THREE."+i.shift();if(Ws)Ws("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ii(...i){let e=i.join(" ");e in Ic||(Ic[e]=!0,ut(...i))}function Fu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ou={[Ta]:Ta,[Aa]:Pa,[Ra]:Ra,[Vs]:Ca,[Ea]:Ea,[Pa]:Aa,[Ia]:Ia,[Ca]:Vs},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var il=Math.PI/180,Na=180/Math.PI;function Vr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function Mt(i,e,t){return Math.max(e,Math.min(t,i))}function Kh(i,e){return(i%e+e)%e}function sl(i,e,t){return(1-t)*i+t*e}function zo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function rc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function jh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=rc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ft=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let c=n[s+0],h=n[s+1],d=n[s+2],u=n[s+3],o=r[a+0],v=r[a+1],_=r[a+2],y=r[a+3];if(u!==y||c!==o||h!==v||d!==_){let m=c*o+h*v+d*_+u*y;m<0&&(o=-o,v=-v,_=-_,y=-y,m=-m);let p=1-l;if(m<.9995){let M=Math.acos(m),E=Math.sin(M);p=Math.sin(p*M)/E,l=Math.sin(l*M)/E,c=c*p+o*l,h=h*p+v*l,d=d*p+_*l,u=u*p+y*l}else{c=c*p+o*l,h=h*p+v*l,d=d*p+_*l,u=u*p+y*l;let M=1/Math.sqrt(c*c+h*h+d*d+u*u);c*=M,h*=M,d*=M,u*=M}}e[t]=c,e[t+1]=h,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a],o=r[a+1],v=r[a+2],_=r[a+3];return e[t]=l*_+d*u+c*v-h*o,e[t+1]=c*_+d*o+h*u-l*v,e[t+2]=h*_+d*v+l*o-c*u,e[t+3]=d*_-l*u-c*o-h*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,h=l(n/2),d=l(s/2),u=l(r/2),o=c(n/2),v=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=o*d*u+h*v*_,this._y=h*v*u-o*d*_,this._z=h*d*_+o*v*u,this._w=h*d*u-o*v*_;break;case"YXZ":this._x=o*d*u+h*v*_,this._y=h*v*u-o*d*_,this._z=h*d*_-o*v*u,this._w=h*d*u+o*v*_;break;case"ZXY":this._x=o*d*u-h*v*_,this._y=h*v*u+o*d*_,this._z=h*d*_+o*v*u,this._w=h*d*u-o*v*_;break;case"ZYX":this._x=o*d*u-h*v*_,this._y=h*v*u+o*d*_,this._z=h*d*_-o*v*u,this._w=h*d*u+o*v*_;break;case"YZX":this._x=o*d*u+h*v*_,this._y=h*v*u+o*d*_,this._z=h*d*_-o*v*u,this._w=h*d*u-o*v*_;break;case"XZY":this._x=o*d*u-h*v*_,this._y=h*v*u-o*d*_,this._z=h*d*_+o*v*u,this._w=h*d*u+o*v*_;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],h=t[2],d=t[6],u=t[10],o=n+l+u;if(o>0){let v=.5/Math.sqrt(o+1);this._w=.25/v,this._x=(d-c)*v,this._y=(r-h)*v,this._z=(a-s)*v}else if(n>l&&n>u){let v=2*Math.sqrt(1+n-l-u);this._w=(d-c)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+h)/v}else if(l>u){let v=2*Math.sqrt(1+l-n-u);this._w=(r-h)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(c+d)/v}else{let v=2*Math.sqrt(1+u-n-l);this._w=(a-s)/v,this._x=(r+h)/v,this._y=(c+d)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,h=t._z,d=t._w;return this._x=n*d+a*l+s*h-r*c,this._y=s*d+a*c+r*l-n*h,this._z=r*d+a*h+n*c-s*l,this._w=a*d-n*l-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let h=Math.acos(l),d=Math.sin(h);c=Math.sin(c*h)/d,t=Math.sin(t*h)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},le=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,h=2*(a*s-l*n),d=2*(l*t-r*s),u=2*(r*n-a*t);return this.x=t+c*h+a*u-l*d,this.y=n+c*d+l*h-r*u,this.z=s+c*u+r*d-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rl.copy(this).projectOnVector(e),this.sub(rl)}reflect(e){return this.sub(rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rl=new le,Lc=new bt,dt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,h)}set(e,t,n,s,r,a,l,c,h){let d=this.elements;return d[0]=e,d[1]=s,d[2]=l,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],c=n[6],h=n[1],d=n[4],u=n[7],o=n[2],v=n[5],_=n[8],y=s[0],m=s[3],p=s[6],M=s[1],E=s[4],x=s[7],T=s[2],S=s[5],f=s[8];return r[0]=a*y+l*M+c*T,r[3]=a*m+l*E+c*S,r[6]=a*p+l*x+c*f,r[1]=h*y+d*M+u*T,r[4]=h*m+d*E+u*S,r[7]=h*p+d*x+u*f,r[2]=o*y+v*M+_*T,r[5]=o*m+v*E+_*S,r[8]=o*p+v*x+_*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],h=e[7],d=e[8];return t*a*d-t*l*h-n*r*d+n*l*c+s*r*h-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],h=e[7],d=e[8],u=d*a-l*h,o=l*c-d*r,v=h*r-a*c,_=t*u+n*o+s*v;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=u*y,e[1]=(s*h-d*n)*y,e[2]=(l*n-s*a)*y,e[3]=o*y,e[4]=(d*t-s*c)*y,e[5]=(s*r-l*t)*y,e[6]=v*y,e[7]=(n*c-h*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*l)+a+e,-s*h,s*c,-s*(-h*a+c*l)+l+t,0,0,1),this}scale(e,t){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(al.makeScale(e,t)),this}rotate(e){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(al.makeRotation(-e)),this}translate(e,t){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},al=new dt,Dc=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nc=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ed(){let i={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[pr]:{primaries:e,whitePoint:n,transfer:mr,toXYZ:Dc,fromXYZ:Nc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:Dc,fromXYZ:Nc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var yt=ed();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rs,Ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=vr("canvas")),Rs.width=e.width,Rs.height=e.height;let s=Rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},td=0,qs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(ol(s[a].image)):r.push(ol(s[a]))}else r=ol(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var nd=0,ll=new le,on=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ni,s=ni,r=an,a=fs,l=Kn,c=xn,h=i.DEFAULT_ANISOTROPY,d=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Vr(),this.name="",this.source=new qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ll).x}get height(){return this.source.getSize(ll).y}get depth(){return this.source.getSize(ll).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gs:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case La:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gs:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case La:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Xl;on.DEFAULT_ANISOTROPY=1;var Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],d=c[4],u=c[8],o=c[1],v=c[5],_=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(d-o)<.01&&Math.abs(u-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+o)<.1&&Math.abs(u+y)<.1&&Math.abs(_+m)<.1&&Math.abs(h+v+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(h+1)/2,x=(v+1)/2,T=(p+1)/2,S=(d+o)/4,f=(u+y)/4,A=(_+m)/4;return E>x&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=f/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=f/r,s=A/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-_)*(m-_)+(u-y)*(u-y)+(o-d)*(o-d));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(u-y)/M,this.z=(o-d)/M,this.w=Math.acos((h+v+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fa=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xr=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,c,h,d,u,o,v,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,h,d,u,o,v,_,y,m)}set(e,t,n,s,r,a,l,c,h,d,u,o,v,_,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=c,p[2]=h,p[6]=d,p[10]=u,p[14]=o,p[3]=v,p[7]=_,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Cs.setFromMatrixColumn(e,0).length(),r=1/Cs.setFromMatrixColumn(e,1).length(),a=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let o=a*d,v=a*u,_=l*d,y=l*u;t[0]=c*d,t[4]=-c*u,t[8]=h,t[1]=v+_*h,t[5]=o-y*h,t[9]=-l*c,t[2]=y-o*h,t[6]=_+v*h,t[10]=a*c}else if(e.order==="YXZ"){let o=c*d,v=c*u,_=h*d,y=h*u;t[0]=o+y*l,t[4]=_*l-v,t[8]=a*h,t[1]=a*u,t[5]=a*d,t[9]=-l,t[2]=v*l-_,t[6]=y+o*l,t[10]=a*c}else if(e.order==="ZXY"){let o=c*d,v=c*u,_=h*d,y=h*u;t[0]=o-y*l,t[4]=-a*u,t[8]=_+v*l,t[1]=v+_*l,t[5]=a*d,t[9]=y-o*l,t[2]=-a*h,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let o=a*d,v=a*u,_=l*d,y=l*u;t[0]=c*d,t[4]=_*h-v,t[8]=o*h+y,t[1]=c*u,t[5]=y*h+o,t[9]=v*h-_,t[2]=-h,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let o=a*c,v=a*h,_=l*c,y=l*h;t[0]=c*d,t[4]=y-o*u,t[8]=_*u+v,t[1]=u,t[5]=a*d,t[9]=-l*d,t[2]=-h*d,t[6]=v*u+_,t[10]=o-y*u}else if(e.order==="XZY"){let o=a*c,v=a*h,_=l*c,y=l*h;t[0]=c*d,t[4]=-u,t[8]=h*d,t[1]=o*u+y,t[5]=a*d,t[9]=v*u-_,t[2]=_*u-v,t[6]=l*d,t[10]=y*u+o}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(id,e,sd)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Li.crossVectors(n,En),Li.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Li.crossVectors(n,En)),Li.normalize(),Qr.crossVectors(En,Li),s[0]=Li.x,s[4]=Qr.x,s[8]=En.x,s[1]=Li.y,s[5]=Qr.y,s[9]=En.y,s[2]=Li.z,s[6]=Qr.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],c=n[8],h=n[12],d=n[1],u=n[5],o=n[9],v=n[13],_=n[2],y=n[6],m=n[10],p=n[14],M=n[3],E=n[7],x=n[11],T=n[15],S=s[0],f=s[4],A=s[8],D=s[12],P=s[1],V=s[5],k=s[9],F=s[13],q=s[2],W=s[6],Q=s[10],C=s[14],H=s[3],$=s[7],G=s[11],de=s[15];return r[0]=a*S+l*P+c*q+h*H,r[4]=a*f+l*V+c*W+h*$,r[8]=a*A+l*k+c*Q+h*G,r[12]=a*D+l*F+c*C+h*de,r[1]=d*S+u*P+o*q+v*H,r[5]=d*f+u*V+o*W+v*$,r[9]=d*A+u*k+o*Q+v*G,r[13]=d*D+u*F+o*C+v*de,r[2]=_*S+y*P+m*q+p*H,r[6]=_*f+y*V+m*W+p*$,r[10]=_*A+y*k+m*Q+p*G,r[14]=_*D+y*F+m*C+p*de,r[3]=M*S+E*P+x*q+T*H,r[7]=M*f+E*V+x*W+T*$,r[11]=M*A+E*k+x*Q+T*G,r[15]=M*D+E*F+x*C+T*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],h=e[13],d=e[2],u=e[6],o=e[10],v=e[14],_=e[3],y=e[7],m=e[11],p=e[15],M=c*v-h*o,E=l*v-h*u,x=l*o-c*u,T=a*v-h*d,S=a*o-c*d,f=a*u-l*d;return t*(y*M-m*E+p*x)-n*(_*M-m*T+p*S)+s*(_*E-y*T+p*f)-r*(_*x-y*S+m*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10];return t*(a*d-l*h)-n*(r*d-l*c)+s*(r*h-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],h=e[7],d=e[8],u=e[9],o=e[10],v=e[11],_=e[12],y=e[13],m=e[14],p=e[15],M=t*l-n*a,E=t*c-s*a,x=t*h-r*a,T=n*c-s*l,S=n*h-r*l,f=s*h-r*c,A=d*y-u*_,D=d*m-o*_,P=d*p-v*_,V=u*m-o*y,k=u*p-v*y,F=o*p-v*m,q=M*F-E*k+x*V+T*P-S*D+f*A;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/q;return e[0]=(l*F-c*k+h*V)*W,e[1]=(s*k-n*F-r*V)*W,e[2]=(y*f-m*S+p*T)*W,e[3]=(o*S-u*f-v*T)*W,e[4]=(c*P-a*F-h*D)*W,e[5]=(t*F-s*P+r*D)*W,e[6]=(m*x-_*f-p*E)*W,e[7]=(d*f-o*x+v*E)*W,e[8]=(a*k-l*P+h*A)*W,e[9]=(n*P-t*k-r*A)*W,e[10]=(_*S-y*x+p*M)*W,e[11]=(u*x-d*S-v*M)*W,e[12]=(l*D-a*V-c*A)*W,e[13]=(t*V-n*D+s*A)*W,e[14]=(y*E-_*T-m*M)*W,e[15]=(d*T-u*E+o*M)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,c=e.z,h=r*a,d=r*l;return this.set(h*a+n,h*l-s*c,h*c+s*l,0,h*l+s*c,d*l+n,d*c-s*a,0,h*c-s*l,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,h=r+r,d=a+a,u=l+l,o=r*h,v=r*d,_=r*u,y=a*d,m=a*u,p=l*u,M=c*h,E=c*d,x=c*u,T=n.x,S=n.y,f=n.z;return s[0]=(1-(y+p))*T,s[1]=(v+x)*T,s[2]=(_-E)*T,s[3]=0,s[4]=(v-x)*S,s[5]=(1-(o+p))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(_+E)*f,s[9]=(m-M)*f,s[10]=(1-(o+y))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Cs.set(s[0],s[1],s[2]).length(),l=Cs.set(s[4],s[5],s[6]).length(),c=Cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let h=1/a,d=1/l,u=1/c;return qn.elements[0]*=h,qn.elements[1]*=h,qn.elements[2]*=h,qn.elements[4]*=d,qn.elements[5]*=d,qn.elements[6]*=d,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,t.setFromRotationMatrix(qn),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,s,r,a,l=On,c=!1){let h=this.elements,d=2*r/(t-e),u=2*r/(n-s),o=(t+e)/(t-e),v=(n+s)/(n-s),_,y;if(c)_=r/(a-r),y=a*r/(a-r);else if(l===On)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(l===gr)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=o,h[12]=0,h[1]=0,h[5]=u,h[9]=v,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=On,c=!1){let h=this.elements,d=2/(t-e),u=2/(n-s),o=-(t+e)/(t-e),v=-(n+s)/(n-s),_,y;if(c)_=1/(a-r),y=a/(a-r);else if(l===On)_=-2/(a-r),y=-(a+r)/(a-r);else if(l===gr)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=0,h[12]=o,h[1]=0,h[5]=u,h[9]=0,h[13]=v,h[2]=0,h[6]=0,h[10]=_,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cs=new le,qn=new lt,id=new le(0,0,0),sd=new le(1,1,1),Li=new le,Qr=new le,En=new le,Uc=new lt,Fc=new bt,Sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],h=s[5],d=s[9],u=s[2],o=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(o,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,v),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-u,v),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(o,v),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,v));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(o,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,v),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rd=0,Oc=new le,Ps=new bt,gi=new lt,jr=new le,cr=new le,ad=new le,od=new bt,Bc=new le(1,0,0),zc=new le(0,1,0),kc=new le(0,0,1),Hc={type:"added"},ld={type:"removed"},Is={type:"childadded",child:null},cl={type:"childremoved",child:null},ul=!0,hl=!0,Bn=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new le,t=new Sn,n=new bt,s=new le(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new dt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=ul,this.matrixWorldAutoUpdate=hl,this.matrixWorldNeedsUpdate=!1,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(Bc,e)}rotateY(e){return this.rotateOnAxis(zc,e)}rotateZ(e){return this.rotateOnAxis(kc,e)}translateOnAxis(e,t){return Oc.copy(e).applyQuaternion(this.quaternion),this.position.add(Oc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bc,e)}translateY(e){return this.translateOnAxis(zc,e)}translateZ(e){return this.translateOnAxis(kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jr.copy(e):jr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(cr,jr,this.up):gi.lookAt(jr,cr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(gi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hc),Is.child=e,this.dispatchEvent(Is),Is.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ld),cl.child=e,this.dispatchEvent(cl),cl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hc),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,ad),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,od,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let u=c[h];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),h=a(e.textures),d=a(e.images),u=a(e.shapes),o=a(e.skeletons),v=a(e.animations),_=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),o.length>0&&(n.skeletons=o),v.length>0&&(n.animations=v),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){let c=[];for(let h in l){let d=l[h];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ul}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ul=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hl=e}};Bn.DEFAULT_UP=new le(0,1,0);var Cn=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},cd={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(h,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],o=d.position.distanceTo(u.position),v=.02,_=.005;h.inputState.pinching&&o>v+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&o<=v-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(cd)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},es={h:0,s:0,l:0};function dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=Kh(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=dl(a,r,e+1/3),this.g=dl(a,r,e),this.b=dl(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=Bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return yt.workingToColorSpace(dn.copy(this),e),Math.round(Mt(dn.r*255,0,255))*65536+Math.round(Mt(dn.g*255,0,255))*256+Math.round(Mt(dn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,h,d=(l+a)/2;if(l===a)c=0,h=0;else{let u=a-l;switch(h=d<=.5?u/(a+l):u/(2-a-l),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=d,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Zt){yt.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(es),Xn.s===0&&(Xn.h=es.h),es.s===0&&(es.h=Xn.h);let n=sl(Xn.h,es.h,t),s=sl(Xn.s,es.s,t),r=sl(Xn.l,es.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new pt;pt.NAMES=Bu;var Jn=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new le,vi=new le,fl=new le,xi=new le,Ls=new le,Ds=new le,Vc=new le,pl=new le,ml=new le,gl=new le,vl=new Dt,xl=new Dt,_l=new Dt,_r=class i{constructor(e=new le,t=new le,n=new le){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),vi.subVectors(n,t),fl.subVectors(e,t);let a=Yn.dot(Yn),l=Yn.dot(vi),c=Yn.dot(fl),h=vi.dot(vi),d=vi.dot(fl),u=a*h-l*l;if(u===0)return r.set(0,0,0),null;let o=1/u,v=(h*c-l*d)*o,_=(a*d-l*c)*o;return r.set(1-v-_,_,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,r,a,l,c){return this.getBarycoord(e,t,n,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(a,xi.y),c.addScaledVector(l,xi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return vl.setScalar(0),xl.setScalar(0),_l.setScalar(0),vl.fromBufferAttribute(e,t),xl.fromBufferAttribute(e,n),_l.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vl,r.x),a.addScaledVector(xl,r.y),a.addScaledVector(_l,r.z),a}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),vi.subVectors(e,t),Yn.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Yn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Ls.subVectors(s,n),Ds.subVectors(r,n),pl.subVectors(e,n);let c=Ls.dot(pl),h=Ds.dot(pl);if(c<=0&&h<=0)return t.copy(n);ml.subVectors(e,s);let d=Ls.dot(ml),u=Ds.dot(ml);if(d>=0&&u<=d)return t.copy(s);let o=c*u-d*h;if(o<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(n).addScaledVector(Ls,a);gl.subVectors(e,r);let v=Ls.dot(gl),_=Ds.dot(gl);if(_>=0&&v<=_)return t.copy(r);let y=v*h-c*_;if(y<=0&&h>=0&&_<=0)return l=h/(h-_),t.copy(n).addScaledVector(Ds,l);let m=d*_-v*u;if(m<=0&&u-d>=0&&v-_>=0)return Vc.subVectors(r,s),l=(u-d)/(u-d+(v-_)),t.copy(s).addScaledVector(Vc,l);let p=1/(m+y+o);return a=y*p,l=o*p,t.copy(n).addScaledVector(Ls,a).addScaledVector(Ds,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fi=class{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ur),ta.subVectors(this.max,ur),Ns.subVectors(e.a,ur),Us.subVectors(e.b,ur),Fs.subVectors(e.c,ur),!yl(ud,Ns,Us,Fs,ta)))return!1;Di.subVectors(Us,Ns),Ni.subVectors(Fs,Us),ts.subVectors(Ns,Fs);let t=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-ts.z,ts.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,ts.z,0,-ts.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-ts.y,ts.x,0];return yl(t,Ns,Us,Fs,ta)?(na.crossVectors(Di,Ni),t=[na.x,na.y,na.z],yl(t,Ns,Us,Fs,ta)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new le,new le,new le,new le,new le,new le,new le,new le],Zn=new le,ea=new Fi,Ns=new le,Us=new le,Fs=new le,Di=new le,Ni=new le,ts=new le,ur=new le,ta=new le,na=new le,ns=new le,ud=[1,0,0,0,1,0,0,0,1];function yl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ns.fromArray(i,r);let l=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=e.dot(ns),h=t.dot(ns),d=n.dot(ns);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>l)return!1}return!0}var Yt=new le,ia=new ft,hd=0,Lt=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Du,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?rc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ia.fromBufferAttribute(this,t),ia.applyMatrix3(e),this.setXY(t,ia.x,ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jh(e,this.array)}};var rs=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var as=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},dd=new Fi,hr=new le,Ml=new le,Oi=class{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);let t=hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(Ml)),this.expandByPoint(hr.copy(e.center).sub(Ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fd=0,Fn=new lt,bl=new Bn,Os=new le,An=new Fi,dr=new Fi,ei=new le,sa=new le,ra=new le,Ct=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zh(e)?as:rs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return bl.lookAt(e),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(sa.addVectors(this.boundingBox.min,An.min),ra.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(sa),this.boundingBox.expandByPoint(ra)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];dr.setFromBufferAttribute(l),this.morphTargetsRelative?(sa.addVectors(An.min,dr.min),ra.addVectors(An.max,dr.max),An.expandByPoint(sa),An.expandByPoint(ra)):(An.expandByPoint(dr.min),An.expandByPoint(dr.max))}An.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ei.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ei));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let h=0,d=l.count;h<d;h++)ei.fromBufferAttribute(l,h),c&&(Os.fromBufferAttribute(e,h),ei.add(Os)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],h=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new le,c[D]=new le;let d=new le,u=new le,o=new le,v=new ft,_=new ft,y=new ft,m=new le,p=new le;function M(D,P,V){h[D]=h[P]=h[V]=1,d.fromBufferAttribute(n,D),u.fromBufferAttribute(n,P),o.fromBufferAttribute(n,V),v.fromBufferAttribute(r,D),_.fromBufferAttribute(r,P),y.fromBufferAttribute(r,V),u.sub(d),o.sub(d),_.sub(v),y.sub(v);let k=1/(_.x*y.y-y.x*_.y);isFinite(k)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(o,-_.y).multiplyScalar(k),p.copy(o).multiplyScalar(_.x).addScaledVector(u,-y.x).multiplyScalar(k),l[D].add(m),l[P].add(m),l[V].add(m),c[D].add(p),c[P].add(p),c[V].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,P=E.length;D<P;++D){let V=E[D],k=V.start,F=V.count;for(let q=k,W=Math.min(e.count,k+F);q<W;q+=3)M(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let x=new le,T=new le,S=new le,f=new le;function A(D){S.fromBufferAttribute(s,D),f.copy(S);let P=l[D];x.copy(P),x.sub(S.multiplyScalar(S.dot(P))).normalize(),x.lengthSq()===0&&(Math.abs(f.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(f,x).normalize()),T.crossVectors(f,P);let k=T.dot(c[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,k)}for(let D=0,P=n.count;D<P;++D)h[D]&&A(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let o=0,v=n.count;o<v;o++)n.setXYZ(o,0,0,0);let s=new le,r=new le,a=new le,l=new le,c=new le,h=new le,d=new le,u=new le;if(e)for(let o=0,v=e.count;o<v;o+=3){let _=e.getX(o+0),y=e.getX(o+1),m=e.getX(o+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,m),l.add(d),c.add(d),h.add(d),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let o=0,v=t.count;o<v;o+=3)s.fromBufferAttribute(t,o+0),r.fromBufferAttribute(t,o+1),a.fromBufferAttribute(t,o+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(o+0,d.x,d.y,d.z),n.setXYZ(o+1,d.x,d.y,d.z),n.setXYZ(o+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(l,c){let h=l.array,d=l.itemSize,u=l.normalized,o=new h.constructor(c.length*d),v=0,_=0;for(let y=0,m=c.length;y<m;y++){l.isInterleavedBufferAttribute?v=c[y]*l.data.stride+l.offset:v=c[y]*d;for(let p=0;p<d;p++)o[_++]=h[v++]}return new Lt(o,d,u)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],h=e(c,n);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let c=[],h=r[l];for(let d=0,u=h.length;d<u;d++){let o=h[d],v=e(o,n);c.push(v)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let u=0,o=h.length;u<o;u++){let v=h[u];d.push(v.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(t))}let r=e.morphAttributes;for(let h in r){let d=[],u=r[h];for(let o=0,v=u.length;o<v;o++)d.push(u[o].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,d=a.length;h<d;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sl=new le,pd=new le,md=new dt,Rn=class{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sl.subVectors(n,t).cross(pd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Sl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||md.getNormalMatrix(e),s=this.coplanarPoint(Sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gd=0,os=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=pn,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=$s,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Au,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var yi=new le,wl=new le,aa=new le,oa=new le,yr=class{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wl.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),oa.copy(this.origin).sub(wl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(aa),l=oa.dot(this.direction),c=-oa.dot(aa),h=oa.lengthSq(),d=Math.abs(1-a*a),u,o,v,_;if(d>0)if(u=a*c-l,o=a*l-c,_=r*d,u>=0)if(o>=-_)if(o<=_){let y=1/d;u*=y,o*=y,v=u*(u+a*o+2*l)+o*(a*u+o+2*c)+h}else o=r,u=Math.max(0,-(a*o+l)),v=-u*u+o*(o+2*c)+h;else o=-r,u=Math.max(0,-(a*o+l)),v=-u*u+o*(o+2*c)+h;else o<=-_?(u=Math.max(0,-(-a*r+l)),o=u>0?-r:Math.min(Math.max(-r,-c),r),v=-u*u+o*(o+2*c)+h):o<=_?(u=0,o=Math.min(Math.max(-r,-c),r),v=o*(o+2*c)+h):(u=Math.max(0,-(a*r+l)),o=u>0?r:Math.min(Math.max(-r,-c),r),v=-u*u+o*(o+2*c)+h);else o=a>0?-r:r,u=Math.max(0,-(a*o+l)),v=-u*u+o*(o+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wl).addScaledVector(aa,o),v}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,c,h=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,o=this.origin;return h>=0?(n=(e.min.x-o.x)*h,s=(e.max.x-o.x)*h):(n=(e.max.x-o.x)*h,s=(e.min.x-o.x)*h),d>=0?(r=(e.min.y-o.y)*d,a=(e.max.y-o.y)*d):(r=(e.max.y-o.y)*d,a=(e.min.y-o.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-o.z)*u,c=(e.max.z-o.z)*u):(l=(e.max.z-o.z)*u,c=(e.min.z-o.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,c=l.x,h=l.y,d=l.z,u=e.x-a.x,o=e.y-a.y,v=e.z-a.z,_=t.x-a.x,y=t.y-a.y,m=t.z-a.z,p=n.x-a.x,M=n.y-a.y,E=n.z-a.z,x=Math.abs(c),T=Math.abs(h),S=Math.abs(d),f,A,D,P,V,k,F,q,W,Q,C,H;if(x>=T&&x>=S?(D=c,k=u,W=_,H=p,c>=0?(f=h,A=d,P=o,V=v,F=y,q=m,Q=M,C=E):(f=d,A=h,P=v,V=o,F=m,q=y,Q=E,C=M)):T>=S?(D=h,k=o,W=y,H=M,h>=0?(f=d,A=c,P=v,V=u,F=m,q=_,Q=E,C=p):(f=c,A=d,P=u,V=v,F=_,q=m,Q=p,C=E)):(D=d,k=v,W=m,H=E,d>=0?(f=c,A=h,P=u,V=o,F=_,q=y,Q=p,C=M):(f=h,A=c,P=o,V=u,F=y,q=_,Q=M,C=p)),D===0)return null;let $=f/D,G=A/D,de=1/D,Re=P-$*k,ce=V-G*k,Z=F-$*W,Y=q-G*W,ee=Q-$*H,we=C-G*H,O=ee*Y-we*Z,ne=Re*we-ce*ee,me=Z*ce-Y*Re;if(s){if(O<0||ne<0||me<0)return null}else if((O<0||ne<0||me<0)&&(O>0||ne>0||me>0))return null;let Ce=O+ne+me;if(Ce===0)return null;let Fe=de*(O*k+ne*W+me*H);return(Ce>0?Fe<0:Fe>0)?null:this.at(Fe/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ls=class extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gc=new lt,is=new yr,la=new Oi,Wc=new le,ca=new le,ua=new le,ha=new le,qc=new le,Xc=new le,Yc=new le,da=new ft,fa=new ft,pa=new ft,Tl=new Dt,ma=new Dt,Zc=new le,ga=new le,ct=class extends Bn{constructor(e=new Ct,t=new ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){ma.setScalar(0);for(let h=0,d=a.length;h<d;h++){let u=c[h];u!==0&&(Tl.fromBufferAttribute(a[h],t),l?ma.addScaledVector(Tl,u):ma.addScaledVector(Tl.sub(n),u))}n.add(ma)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(la.containsPoint(is.origin)===!1&&(is.intersectSphere(la,Wc)===null||is.origin.distanceToSquared(Wc)>(e.far-e.near)**2))&&(Gc.copy(r).invert(),is.copy(e.ray).applyMatrix4(Gc),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,o=r.groups,v=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,y=o.length;_<y;_++){let m=o[_],p=a[m.materialIndex],M=Math.max(m.start,v.start),E=Math.min(l.count,Math.min(m.start+m.count,v.start+v.count));for(let x=M,T=E;x<T;x+=3){let S=l.getX(x),f=l.getX(x+1),A=l.getX(x+2);s=va(this,p,e,n,h,d,u,S,f,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,v.start),y=Math.min(l.count,v.start+v.count);for(let m=_,p=y;m<p;m+=3){let M=l.getX(m),E=l.getX(m+1),x=l.getX(m+2);s=va(this,a,e,n,h,d,u,M,E,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,y=o.length;_<y;_++){let m=o[_],p=a[m.materialIndex],M=Math.max(m.start,v.start),E=Math.min(c.count,Math.min(m.start+m.count,v.start+v.count));for(let x=M,T=E;x<T;x+=3){let S=x,f=x+1,A=x+2;s=va(this,p,e,n,h,d,u,S,f,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,v.start),y=Math.min(c.count,v.start+v.count);for(let m=_,p=y;m<p;m+=3){let M=m,E=m+1,x=m+2;s=va(this,a,e,n,h,d,u,M,E,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function vd(i,e,t,n,s,r,a,l){let c;if(e.side===nn?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,e.side===oi,l),c===null)return null;ga.copy(l),ga.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(ga);return h<t.near||h>t.far?null:{distance:h,point:ga.clone(),object:i}}function va(i,e,t,n,s,r,a,l,c,h){i.getVertexAttribute("position",l,ca),i.getVertexAttribute("position",c,ua),i.getVertexAttribute("position",h,ha);let d=vd(i,e,t,n,ca,ua,ha,Zc);if(d){let u=new le;_r.getBarycoord(Zc,ca,ua,ha,u),s&&(i.getVertexAttribute("uv",l,da),i.getVertexAttribute("uv",c,fa),i.getVertexAttribute("uv",h,pa),d.uv=new ft().addScaledVector(da,u.x).addScaledVector(fa,u.y).addScaledVector(pa,u.z)),r&&(i.getVertexAttribute("uv1",l,da),i.getVertexAttribute("uv1",c,fa),i.getVertexAttribute("uv1",h,pa),d.uv1=new ft().addScaledVector(da,u.x).addScaledVector(fa,u.y).addScaledVector(pa,u.z)),a&&(i.getVertexAttribute("normal",l,qc),i.getVertexAttribute("normal",c,Xc),i.getVertexAttribute("normal",h,Yc),d.normal=new le().addScaledVector(qc,u.x).addScaledVector(Xc,u.y).addScaledVector(Yc,u.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let o={a:l,b:c,c:h,normal:new le,materialIndex:0};_r.getNormal(ca,ua,ha,o.normal),d.face=o,d.barycoord=u}return d}var Ba=class extends on{constructor(e=null,t=1,n=1,s,r,a,l,c,h=Wt,d=Wt,u,o){super(null,a,l,c,h,d,s,r,u,o),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tn=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ss=new Oi,xd=new ft(.5,.5),xa=new le,bi=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],h=r[3],d=r[4],u=r[5],o=r[6],v=r[7],_=r[8],y=r[9],m=r[10],p=r[11],M=r[12],E=r[13],x=r[14],T=r[15];if(s[0].setComponents(h-a,v-d,p-_,T-M).normalize(),s[1].setComponents(h+a,v+d,p+_,T+M).normalize(),s[2].setComponents(h+l,v+u,p+y,T+E).normalize(),s[3].setComponents(h-l,v-u,p-y,T-E).normalize(),n)s[4].setComponents(c,o,m,x).normalize(),s[5].setComponents(h-c,v-o,p-m,T-x).normalize();else if(s[4].setComponents(h-c,v-o,p-m,T-x).normalize(),t===On)s[5].setComponents(h+c,v+o,p+m,T+x).normalize();else if(t===gr)s[5].setComponents(c,o,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);let t=xd.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jc=new lt,za=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bi),n[s].setFromProjectionMatrix(Jc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Mr=class extends on{constructor(e=[],t=Si,n,s,r,a,l,c,h,d){super(e,t,n,s,r,a,l,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bi=class extends on{constructor(e,t,n,s,r,a,l,c,h){super(e,t,n,s,r,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $n=class extends on{constructor(e,t,n=In,s,r,a,l=Wt,c=Wt,h,d=si,u=1){if(d!==si&&d!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let o={width:e,height:t,depth:u};super(o,s,r,a,l,c,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},br=class extends $n{constructor(e,t=In,n=Si,s,r,a=Wt,l=Wt,c,h=si){let d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,l,c,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sr=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ai=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],d=[],u=[],o=0,v=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(u,2));function _(y,m,p,M,E,x,T,S,f,A,D){let P=x/f,V=T/A,k=x/2,F=T/2,q=S/2,W=f+1,Q=A+1,C=0,H=0,$=new le;for(let G=0;G<Q;G++){let de=G*V-F;for(let Re=0;Re<W;Re++){let ce=Re*P-k;$[y]=ce*M,$[m]=de*E,$[p]=q,h.push($.x,$.y,$.z),$[y]=0,$[m]=0,$[p]=S>0?1:-1,d.push($.x,$.y,$.z),u.push(Re/f),u.push(1-G/A),C+=1}}for(let G=0;G<A;G++)for(let de=0;de<f;de++){let Re=o+de+W*G,ce=o+de+W*(G+1),Z=o+(de+1)+W*(G+1),Y=o+(de+1)+W*G;c.push(Re,ce,Y),c.push(ce,Z,Y),H+=6}l.addGroup(v,H,D),v+=H,o+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},wr=class i extends Ct{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],c=[],h=[],d=t/2,u=Math.PI/2*e,o=t,v=2*u+o,_=n*2+r,y=s+1,m=new le,p=new le;for(let M=0;M<=_;M++){let E=0,x=0,T=0,S=0;if(M<=n){let D=M/n,P=D*Math.PI/2;x=-d-e*Math.cos(P),T=e*Math.sin(P),S=-e*Math.cos(P),E=D*u}else if(M<=n+r){let D=(M-n)/r;x=-d+D*t,T=e,S=0,E=u+D*o}else{let D=(M-n-r)/n,P=D*Math.PI/2;x=d+e*Math.sin(P),T=e*Math.cos(P),S=e*Math.sin(P),E=u+o+D*u}let f=Math.max(0,Math.min(1,E/v)),A=0;M===0?A=-.5/s:M===_&&(A=.5/s);for(let D=0;D<=s;D++){let P=D/s,V=P*Math.PI*2,k=Math.sin(V),F=Math.cos(V);p.x=-T*F,p.y=x,p.z=T*k,l.push(p.x,p.y,p.z),m.set(-T*F,S,T*k),m.normalize(),c.push(m.x,m.y,m.z),h.push(P+A,f)}if(M>0){let D=(M-1)*y;for(let P=0;P<s;P++){let V=D+P,k=D+P+1,F=M*y+P,q=M*y+P+1;a.push(V,k,F),a.push(k,q,F)}}}this.setIndex(a),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Tr=class i extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],c=[],h=new le,d=new ft;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,o=3;u<=t;u++,o+=3){let v=n+u/t*s;h.x=e*Math.cos(v),h.y=e*Math.sin(v),a.push(h.x,h.y,h.z),l.push(0,0,1),d.x=(a[o]/e+1)/2,d.y=(a[o+1]/e+1)/2,c.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cs=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],o=[],v=[],_=0,y=[],m=n/2,p=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(v,2));function M(){let x=new le,T=new le,S=0,f=(t-e)/n;for(let A=0;A<=r;A++){let D=[],P=A/r,V=P*(t-e)+e;for(let k=0;k<=s;k++){let F=k/s,q=F*c+l,W=Math.sin(q),Q=Math.cos(q);T.x=V*W,T.y=-P*n+m,T.z=V*Q,u.push(T.x,T.y,T.z),x.set(W,f,Q).normalize(),o.push(x.x,x.y,x.z),v.push(F,1-P),D.push(_++)}y.push(D)}for(let A=0;A<s;A++)for(let D=0;D<r;D++){let P=y[D][A],V=y[D+1][A],k=y[D+1][A+1],F=y[D][A+1];(e>0||D!==0)&&(d.push(P,V,F),S+=3),(t>0||D!==r-1)&&(d.push(V,k,F),S+=3)}h.addGroup(p,S,0),p+=S}function E(x){let T=_,S=new ft,f=new le,A=0,D=x===!0?e:t,P=x===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*P,0),o.push(0,P,0),v.push(.5,.5),_++;let V=_;for(let k=0;k<=s;k++){let q=k/s*c+l,W=Math.cos(q),Q=Math.sin(q);f.x=D*Q,f.y=m*P,f.z=D*W,u.push(f.x,f.y,f.z),o.push(0,P,0),S.x=W*.5+.5,S.y=Q*.5*P+.5,v.push(S.x,S.y),_++}for(let k=0;k<s;k++){let F=T+k,q=V+k;x===!0?d.push(q,q+1,F):d.push(q+1,q,F),A+=3}h.addGroup(p,A,x===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ka=class i extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),h(n),d(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let E=new le,x=new le,T=new le;for(let S=0;S<t.length;S+=3)v(t[S+0],E),v(t[S+1],x),v(t[S+2],T),c(E,x,T,M)}function c(M,E,x,T){let S=T+1,f=[];for(let A=0;A<=S;A++){f[A]=[];let D=M.clone().lerp(x,A/S),P=E.clone().lerp(x,A/S),V=S-A;for(let k=0;k<=V;k++)k===0&&A===S?f[A][k]=D:f[A][k]=D.clone().lerp(P,k/V)}for(let A=0;A<S;A++)for(let D=0;D<2*(S-A)-1;D++){let P=Math.floor(D/2);D%2===0?(o(f[A][P+1]),o(f[A+1][P]),o(f[A][P])):(o(f[A][P+1]),o(f[A+1][P+1]),o(f[A+1][P]))}}function h(M){let E=new le;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(M),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function d(){let M=new le;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let x=m(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;a.push(x,1-T)}_(),u()}function u(){for(let M=0;M<a.length;M+=6){let E=a[M+0],x=a[M+2],T=a[M+4],S=Math.max(E,x,T),f=Math.min(E,x,T);S>.9&&f<.1&&(E<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function o(M){r.push(M.x,M.y,M.z)}function v(M,E){let x=M*3;E.x=e[x+0],E.y=e[x+1],E.z=e[x+2]}function _(){let M=new le,E=new le,x=new le,T=new le,S=new ft,f=new ft,A=new ft;for(let D=0,P=0;D<r.length;D+=9,P+=6){M.set(r[D+0],r[D+1],r[D+2]),E.set(r[D+3],r[D+4],r[D+5]),x.set(r[D+6],r[D+7],r[D+8]),S.set(a[P+0],a[P+1]),f.set(a[P+2],a[P+3]),A.set(a[P+4],a[P+5]),T.copy(M).add(E).add(x).divideScalar(3);let V=m(T);y(S,P+0,M,V),y(f,P+2,E,V),y(A,P+4,x,V)}}function y(M,E,x,T){T<0&&M.x===1&&(a[E]=M.x-1),x.x===0&&x.z===0&&(a[E]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Er=class i extends ka{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var fn=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),c=Math.floor(s),h=l+1,d=c+1,u=e/l,o=t/c,v=[],_=[],y=[],m=[];for(let p=0;p<d;p++){let M=p*o-a;for(let E=0;E<h;E++){let x=E*u-r;_.push(x,-M,0),y.push(0,0,1),m.push(E/l),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<l;M++){let E=M+h*p,x=M+h*(p+1),T=M+1+h*(p+1),S=M+1+h*p;v.push(E,x,S),v.push(x,T,S)}this.setIndex(v),this.setAttribute("position",new ht(_,3)),this.setAttribute("normal",new ht(y,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ar=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),h=0,d=[],u=new le,o=new le,v=[],_=[],y=[],m=[];for(let p=0;p<=n;p++){let M=[],E=p/n,x=a+E*l,T=e*Math.cos(x),S=Math.sqrt(e*e-T*T),f=0;p===0&&a===0?f=.5/t:p===n&&c===Math.PI&&(f=-.5/t);for(let A=0;A<=t;A++){let D=A/t,P=s+D*r;u.x=-S*Math.cos(P),u.y=T,u.z=S*Math.sin(P),_.push(u.x,u.y,u.z),o.copy(u).normalize(),y.push(o.x,o.y,o.z),m.push(D+f,1-E),M.push(h++)}d.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let E=d[p][M+1],x=d[p][M],T=d[p+1][M],S=d[p+1][M+1];(p!==0||a>0)&&v.push(E,x,S),(p!==n-1||c<Math.PI)&&v.push(x,T,S)}this.setIndex(v),this.setAttribute("position",new ht(_,3)),this.setAttribute("normal",new ht(y,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if($c(s))s.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if($c(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=ms(i[t]);for(let s in n)e[s]=n[s]}return e}function $c(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _d(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ac(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var zu={clone:ms,merge:mn},yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=_d(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new le().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ha=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Va=class extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ga=class extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wa=class extends zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Rl:r=e,l=2*t-n;break;case Cl:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rl:a=e,c=2*n-t;break;case Cl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let h=(n-t)*.5,d=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=this._offsetPrev,u=this._offsetNext,o=this._weightPrev,v=this._weightNext,_=(n-t)/(s-t),y=_*_,m=y*_,p=-o*m+2*o*y-o*_,M=(1+o)*m+(-1.5-2*o)*y+(-.5+o)*_+1,E=(-1-v)*m+(1.5+v)*y+.5*_,x=v*m-v*y;for(let T=0;T!==l;++T)r[T]=p*a[d+T]+M*a[h+T]+E*a[c+T]+x*a[u+T];return r}},qa=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=(n-t)/(s-t),u=1-d;for(let o=0;o!==l;++o)r[o]=a[h+o]*u+a[c+o]*d;return r}},Xa=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ya=class extends zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=this.inTangents,u=this.outTangents;if(!d||!u){let _=(n-t)/(s-t),y=1-_;for(let m=0;m!==l;++m)r[m]=a[h+m]*y+a[c+m]*_;return r}let o=l*2,v=e-1;for(let _=0;_!==l;++_){let y=a[h+_],m=a[c+_],p=v*o+_*2,M=u[p],E=u[p+1],x=e*o+_*2,T=d[x],S=d[x+1],f=Sd(n,t,M,T,s);r[_]=ku(f,y,E,S,m)}return r}};function ku(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Sd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=ku(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let c=bd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bs(t,this.TimeBufferType),this.values=Bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bs(e.times,Array),values:Bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),_a(e.settings)&&(n.settings={inTangents:Bs(e.settings.inTangents,Array),outTangents:Bs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ya(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case Da:t=this.InterpolantFactoryMethodLinear;break;case Sa:t=this.InterpolantFactoryMethodSmooth;break;case El:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return Sa;case this.InterpolantFactoryMethodBezier:return El}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;_a(this.settings)&&(Kc(this.settings.inTangents,e),Kc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;_a(this.settings)&&(Qc(this.settings.inTangents,e),Qc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){ot("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){ot("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&$h(s))for(let l=0,c=s.length;l!==c;++l){let h=s[l];if(isNaN(h)){ot("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,h=e[l],d=e[l+1];if(h!==d&&(l!==1||h!==e[0]))if(s)c=!0;else{let u=l*n,o=u-n,v=u+n;for(let _=0;_!==n;++_){let y=t[u+_];if(y!==t[o+_]||y!==t[v+_]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let u=l*n,o=a*n;for(let v=0;v!==n;++v)t[o+v]=t[u+v]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,c=a*n,h=0;h!==n;++h)t[c+h]=t[l+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Qc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Da;var ki=class extends Pn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=fr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Za.prototype.ValueTypeName="color";var Ja=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Ja.prototype.ValueTypeName="number";var $a=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),h=e*l;for(let d=h+l;h!==d;h+=4)bt.slerpFlat(r,0,a,h-l,a,h,c);return r}},Rr=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=fr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="vector";var Qa=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,l),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return h.push(d,u),this},this.removeHandler=function(d){let u=h.indexOf(d);return u!==-1&&h.splice(u,2),this},this.getHandler=function(d){for(let u=0,o=h.length;u<o;u+=2){let v=h[u],_=h[u+1];if(v.global&&(v.lastIndex=0),v.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hu=new Qa,ja=class{constructor(e){this.manager=e!==void 0?e:Hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var ya=new le,Ma=new bt,ti=new le,us=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ya,Ma,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Ma,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ya,Ma,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,Ma,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ui=new le,jc=new ft,eu=new ft,rn=class extends us{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(il*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Na*2*Math.atan(Math.tan(il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,jc,eu),t.subVectors(eu,jc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(il*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Zs=class extends us{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var zn=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var zs=-90,ks=1,Vi=class extends Bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(zs,ks,e,t);s.layers=this.layers,this.add(s);let r=new rn(zs,ks,e,t);r.layers=this.layers,this.add(r);let a=new rn(zs,ks,e,t);a.layers=this.layers,this.add(a);let l=new rn(zs,ks,e,t);l.layers=this.layers,this.add(l);let c=new rn(zs,ks,e,t);c.layers=this.layers,this.add(c);let h=new rn(zs,ks,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,c]=t;for(let h of t)this.remove(h);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,h,d]=this.children,u=e.getRenderTarget(),o=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,o,v),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},eo=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var oc="\\[\\]\\.:\\/",wd=new RegExp("["+oc+"]","g"),lc="[^"+oc+"]",Td="[^"+oc.replace("\\.","")+"]",Ed=/((?:WC+[\/:])*)/.source.replace("WC",lc),Ad=/(WCOD+)?/.source.replace("WCOD",Td),Rd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lc),Cd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lc),Pd=new RegExp("^"+Ed+Ad+Rd+Cd+"$"),Id=["material","materials","bones","map"],ba=["__proto__","constructor","prototype"],Pl=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wd,"")}static parseTrackName(e){let t=Pd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Id.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(ba.includes(n)||ba.includes(t.objectIndex)||ba.includes(s)||ba.includes(r)){ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Pl;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kg=new Float32Array(1);var tu=new lt,Cr=class{constructor(e,t,n=0,s=1/0){this.ray=new yr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tu),this}intersectObject(e,t=!0,n=[]){return Il(e,this,n,t),n.sort(nu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Il(e[s],this,n,t);return n.sort(nu),n}};function nu(i,e){return i.distance-e.distance}function Il(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Il(r[a],e,t,!0)}}var Ll=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function cc(i,e,t,n){let s=Ld(n);switch(t){case Ql:return i*e;case Nr:return i*e/s.components*s.byteLength;case ro:return i*e/s.components*s.byteLength;case Wi:return i*e*2/s.components*s.byteLength;case ao:return i*e*2/s.components*s.byteLength;case jl:return i*e*3/s.components*s.byteLength;case Kn:return i*e*4/s.components*s.byteLength;case oo:return i*e*4/s.components*s.byteLength;case Ur:case Fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:case ho:return Math.max(i,16)*Math.max(e,8)/4;case lo:case uo:return Math.max(i,8)*Math.max(e,8)/2;case fo:case po:case go:case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case mo:case zr:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Do:case No:case Uo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fo:case Oo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case kr:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ld(i){switch(i){case xn:case Zl:return{byteLength:1,components:1};case Ks:case Jl:case Dn:return{byteLength:2,components:1};case io:case so:return{byteLength:2,components:4};case In:case no:case Ln:return{byteLength:4,components:1};case $l:case Kl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ch(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kd(i){let e=new WeakMap;function t(c,h){let d=c.array,u=c.usage,o=d.byteLength,v=i.createBuffer();i.bindBuffer(h,v),i.bufferData(h,d,u),c.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=i.HALF_FLOAT;else if(d instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:v,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:o}}function n(c,h,d){let u=h.array,o=h.updateRanges;if(i.bindBuffer(d,c),o.length===0)i.bufferSubData(d,0,u);else{o.sort(s);let v=0;for(let _=1;_<o.length;_++){let y=o[v],m=o[_];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++v,o[v]=m)}o.length=v+1;for(let _=0,y=o.length;_<y;_++){let m=o[_];i.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=e.get(c);h&&(i.deleteBuffer(h.buffer),e.delete(c))}function l(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=e.get(c);if(d===void 0)e.set(c,t(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,h),d.version=c.version}}return{get:r,remove:a,update:l}}var Hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vd=`#ifdef USE_ALPHAHASH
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
#endif`,Gd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yd=`#ifdef USE_AOMAP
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
#endif`,Zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jd=`#ifdef USE_BATCHING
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
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ef=`#ifdef USE_IRIDESCENCE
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
#endif`,tf=`#ifdef USE_BUMPMAP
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
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hf=`#define PI 3.141592653589793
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
} // validated`,df=`vec3 transformedNormal = objectNormal;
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
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",xf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_f=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rf=`#ifdef USE_GRADIENTMAP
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
}`,Cf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,If=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Df=`#ifdef USE_ANISOTROPY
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
#endif`,Nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ff=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bf=`PhysicalMaterial material;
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
#endif`,zf=`uniform sampler2D dfgLUT;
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
}`,kf=`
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kf=`#if defined( USE_POINTS_UV )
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
#endif`,Qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tp=`#if defined( USE_MORPHCOLORS )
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
#endif`,np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`#ifdef USE_MORPHTARGETS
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
#endif`,sp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,up=`#ifdef USE_NORMALMAP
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
#endif`,hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ep=`float getShadowMask() {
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
}`,Ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vp=`uniform sampler2D t2D;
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform float backgroundBlurriness;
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`#include <common>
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
}`,Zp=`#if DEPTH_PACKING == 3200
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
}`,Jp=`#define DISTANCE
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
}`,$p=`#define DISTANCE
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#define LAMBERT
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define MATCAP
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
}`,am=`#define MATCAP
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
}`,om=`#define NORMAL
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
}`,lm=`#define NORMAL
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
}`,cm=`#define PHONG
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
}`,um=`#define PHONG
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
}`,hm=`#define STANDARD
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
}`,dm=`#define STANDARD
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
}`,fm=`#define TOON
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
}`,pm=`#define TOON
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
}`,mm=`uniform float size;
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
}`,gm=`uniform vec3 diffuse;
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
}`,vm=`#include <common>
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
}`,xm=`uniform vec3 color;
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
}`,_m=`uniform float rotation;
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
}`,ym=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Hd,alphahash_pars_fragment:Vd,alphamap_fragment:Gd,alphamap_pars_fragment:Wd,alphatest_fragment:qd,alphatest_pars_fragment:Xd,aomap_fragment:Yd,aomap_pars_fragment:Zd,batching_pars_vertex:Jd,batching_vertex:$d,begin_vertex:Kd,beginnormal_vertex:Qd,bsdfs:jd,iridescence_fragment:ef,bumpmap_pars_fragment:tf,clipping_planes_fragment:nf,clipping_planes_pars_fragment:sf,clipping_planes_pars_vertex:rf,clipping_planes_vertex:af,color_fragment:of,color_pars_fragment:lf,color_pars_vertex:cf,color_vertex:uf,common:hf,defaultnormal_vertex:df,displacementmap_pars_vertex:ff,displacementmap_vertex:pf,emissivemap_fragment:mf,emissivemap_pars_fragment:gf,colorspace_fragment:vf,colorspace_pars_fragment:xf,envmap_fragment:_f,envmap_common_pars_fragment:yf,envmap_pars_fragment:Mf,envmap_pars_vertex:bf,envmap_physical_pars_fragment:Df,envmap_vertex:Sf,fog_vertex:wf,fog_pars_vertex:Tf,fog_fragment:Ef,fog_pars_fragment:Af,gradientmap_pars_fragment:Rf,lightmap_pars_fragment:Cf,lights_lambert_fragment:Pf,lights_lambert_pars_fragment:If,lights_pars_begin:Lf,lights_toon_fragment:Nf,lights_toon_pars_fragment:Uf,lights_phong_fragment:Ff,lights_phong_pars_fragment:Of,lights_physical_fragment:Bf,lights_physical_pars_fragment:zf,lights_fragment_begin:kf,lights_fragment_maps:Hf,lights_fragment_end:Vf,lightprobes_pars_fragment:Gf,logdepthbuf_fragment:Wf,logdepthbuf_pars_fragment:qf,logdepthbuf_pars_vertex:Xf,logdepthbuf_vertex:Yf,map_fragment:Zf,map_pars_fragment:Jf,map_particle_fragment:$f,map_particle_pars_fragment:Kf,metalnessmap_fragment:Qf,metalnessmap_pars_fragment:jf,morphinstance_vertex:ep,morphcolor_vertex:tp,morphnormal_vertex:np,morphtarget_pars_vertex:ip,morphtarget_vertex:sp,normal_fragment_begin:rp,normal_fragment_maps:ap,normal_pars_fragment:op,normal_pars_vertex:lp,normal_vertex:cp,normalmap_pars_fragment:up,clearcoat_normal_fragment_begin:hp,clearcoat_normal_fragment_maps:dp,clearcoat_pars_fragment:fp,iridescence_pars_fragment:pp,opaque_fragment:mp,packing:gp,premultiplied_alpha_fragment:vp,project_vertex:xp,dithering_fragment:_p,dithering_pars_fragment:yp,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:bp,shadowmap_pars_fragment:Sp,shadowmap_pars_vertex:wp,shadowmap_vertex:Tp,shadowmask_pars_fragment:Ep,skinbase_vertex:Ap,skinning_pars_vertex:Rp,skinning_vertex:Cp,skinnormal_vertex:Pp,specularmap_fragment:Ip,specularmap_pars_fragment:Lp,tonemapping_fragment:Dp,tonemapping_pars_fragment:Np,transmission_fragment:Up,transmission_pars_fragment:Fp,uv_pars_fragment:Op,uv_pars_vertex:Bp,uv_vertex:zp,worldpos_vertex:kp,background_vert:Hp,background_frag:Vp,backgroundCube_vert:Gp,backgroundCube_frag:Wp,cube_vert:qp,cube_frag:Xp,depth_vert:Yp,depth_frag:Zp,distance_vert:Jp,distance_frag:$p,equirect_vert:Kp,equirect_frag:Qp,linedashed_vert:jp,linedashed_frag:em,meshbasic_vert:tm,meshbasic_frag:nm,meshlambert_vert:im,meshlambert_frag:sm,meshmatcap_vert:rm,meshmatcap_frag:am,meshnormal_vert:om,meshnormal_frag:lm,meshphong_vert:cm,meshphong_frag:um,meshphysical_vert:hm,meshphysical_frag:dm,meshtoon_vert:fm,meshtoon_frag:pm,points_vert:mm,points_frag:gm,shadow_vert:vm,shadow_frag:xm,sprite_vert:_m,sprite_frag:ym},gs=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Mr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:hs});r.uniforms.tEquirect.value=t;let a=new ct(s,r),l=t.minFilter;return t.minFilter===fs&&(t.minFilter=an),new Vi(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Vo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vi(1,10,null),this._boxMesh=new ct(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Si||e.mapping===Gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Go(i,e,t){return new gs(i,{minFilter:fs,generateMipmaps:e,type:Dn,colorSpace:pr,depthBuffer:t})}function js(i,e,t){return new $t({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:nn,blending:hs,depthTest:!1,depthWrite:!1})}function Vu(i){return js(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gu(i){return js(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Mm=256,Wu=256,bm=512,dc=class{constructor(e){this._cubeMapGenerator=new Vo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(zo(6/r),16),Mm),l=Math.min(2*a,Wu),c=2/l,h=2/a,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Go(a,!1,!1),n.texture.minFilter=an);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Sm());let o=this._blurMaterial.uniforms;return o.envMap.value=u.texture,o.falloff.value=-.5/(d*d),o.level.value=Math.log2(u.width/l),o.sourceSize.value=l,o.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Si||e.mapping===Gi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(zo(s),Wu),bm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Go(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Sm(){return js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ze={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},ui={basic:{uniforms:mn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:mn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:mn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:mn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:mn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new pt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:mn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:mn([Ze.points,Ze.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:mn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:mn([Ze.common,Ze.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:mn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:mn([Ze.sprite,Ze.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:mn([Ze.common,Ze.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:mn([Ze.lights,Ze.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};ui.physical={uniforms:mn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var ko={r:0,b:0,g:0},wm=new lt,uh=new dt;uh.set(-1,0,0,0,1,0,0,0,1);function Tm(i,e,t,n,s,r){let a=new pt(0),l=s===!0?0:1,c,h,d=null,u=0,o=null,v=new WeakMap,_=null;function y(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let f=S.mapping;(f===Si||f===Gi||f===Lr||f===Dr)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(T):S=e.get(S)}return S}function m(T){let S=T.background,f=v.get(T);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},v.set(T,f));let A=T.backgroundBlurriness;if(f.texture!==S||f.version!==S.pmremVersion||f.blurriness!==A){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new dc(i)),f.renderTarget=_.fromTexture(S,A,f.renderTarget),f.texture!==S&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),S.addEventListener("dispose",f.onTextureDispose),f.texture=S),f.version=S.pmremVersion,f.blurriness=A}return f.renderTarget.texture}function p(T){let S=!1,f=y(T);f===null?E(a,l):f&&f.isColor&&(E(f,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,S){let f=y(S);f&&f.isCubeTexture?(h===void 0&&(h=new ct(new ai(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:ms(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=f,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(S.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(uh),h.material.toneMapped=yt.getTransfer(f.colorSpace)!==Rt,(d!==f||u!==f.version||o!==i.toneMapping)&&(h.material.needsUpdate=!0,d=f,u=f.version,o=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new ct(new fn(2,2),new $t({name:"BackgroundMaterial",uniforms:ms(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=yt.getTransfer(f.colorSpace)!==Rt,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||u!==f.version||o!==i.toneMapping)&&(c.material.needsUpdate=!0,d=f,u=f.version,o=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function E(T,S){T.getRGB(ko,ac(i)),t.buffers.color.setClear(ko.r,ko.g,ko.b,S,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),v=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),l=S,E(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,E(a,l)},render:p,addToRenderList:M,dispose:x}}function Em(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=o(null),r=s,a=!1;function l(V,k,F,q,W){let Q=!1,C=u(V,q,F,k);r!==C&&(r=C,h(r.object)),Q=v(V,q,F,W),Q&&_(V,q,F,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,x(V,k,F,q),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function h(V){return i.bindVertexArray(V)}function d(V){return i.deleteVertexArray(V)}function u(V,k,F,q){let W=q.wireframe===!0,Q=n[k.id];Q===void 0&&(Q={},n[k.id]=Q);let C=V.isInstancedMesh===!0?V.id:0,H=Q[C];H===void 0&&(H={},Q[C]=H);let $=H[F.id];$===void 0&&($={},H[F.id]=$);let G=$[W];return G===void 0&&(G=o(c()),$[W]=G),G}function o(V){let k=[],F=[],q=[];for(let W=0;W<t;W++)k[W]=0,F[W]=0,q[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:q,object:V,attributes:{},index:null}}function v(V,k,F,q){let W=r.attributes,Q=k.attributes,C=0,H=F.getAttributes();for(let $ in H)if(H[$].location>=0){let de=W[$],Re=Q[$];if(Re===void 0&&($==="instanceMatrix"&&V.instanceMatrix&&(Re=V.instanceMatrix),$==="instanceColor"&&V.instanceColor&&(Re=V.instanceColor)),de===void 0||de.attribute!==Re||Re&&de.data!==Re.data)return!0;C++}return r.attributesNum!==C||r.index!==q}function _(V,k,F,q){let W={},Q=k.attributes,C=0,H=F.getAttributes();for(let $ in H)if(H[$].location>=0){let de=Q[$];de===void 0&&($==="instanceMatrix"&&V.instanceMatrix&&(de=V.instanceMatrix),$==="instanceColor"&&V.instanceColor&&(de=V.instanceColor));let Re={};Re.attribute=de,de&&de.data&&(Re.data=de.data),W[$]=Re,C++}r.attributes=W,r.attributesNum=C,r.index=q}function y(){let V=r.newAttributes;for(let k=0,F=V.length;k<F;k++)V[k]=0}function m(V){p(V,0)}function p(V,k){let F=r.newAttributes,q=r.enabledAttributes,W=r.attributeDivisors;F[V]=1,q[V]===0&&(i.enableVertexAttribArray(V),q[V]=1),W[V]!==k&&(i.vertexAttribDivisor(V,k),W[V]=k)}function M(){let V=r.newAttributes,k=r.enabledAttributes;for(let F=0,q=k.length;F<q;F++)k[F]!==V[F]&&(i.disableVertexAttribArray(F),k[F]=0)}function E(V,k,F,q,W,Q,C){C===!0?i.vertexAttribIPointer(V,k,F,W,Q):i.vertexAttribPointer(V,k,F,q,W,Q)}function x(V,k,F,q){y();let W=q.attributes,Q=F.getAttributes(),C=k.defaultAttributeValues;for(let H in Q){let $=Q[H];if($.location>=0){let G=W[H];if(G===void 0&&(H==="instanceMatrix"&&V.instanceMatrix&&(G=V.instanceMatrix),H==="instanceColor"&&V.instanceColor&&(G=V.instanceColor)),G!==void 0){let de=G.normalized,Re=G.itemSize,ce=e.get(G);if(ce===void 0)continue;let Z=ce.buffer,Y=ce.type,ee=ce.bytesPerElement,we=Y===i.INT||Y===i.UNSIGNED_INT||G.gpuType===no;if(G.isInterleavedBufferAttribute){let O=G.data,ne=O.isInterleavedBuffer===!0?O.stride:O.itemSize,me=G.offset;if(O.isInstancedInterleavedBuffer||O.isInstancedBufferAttribute){for(let Ce=0;Ce<$.locationSize;Ce++)p($.location+Ce,O.meshPerAttribute);V.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Ce=0;Ce<$.locationSize;Ce++)m($.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ce=0;Ce<$.locationSize;Ce++)E($.location+Ce,Re/$.locationSize,Y,de,ne*ee,(me+Re/$.locationSize*Ce)*ee,we)}else{if(G.isInstancedBufferAttribute){for(let O=0;O<$.locationSize;O++)p($.location+O,G.meshPerAttribute);V.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let O=0;O<$.locationSize;O++)m($.location+O);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let O=0;O<$.locationSize;O++)E($.location+O,Re/$.locationSize,Y,de,Re*ee,Re/$.locationSize*O*ee,we)}}else if(C!==void 0){let de=C[H];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv($.location,de);break;case 3:i.vertexAttrib3fv($.location,de);break;case 4:i.vertexAttrib4fv($.location,de);break;default:i.vertexAttrib1fv($.location,de)}}}}M()}function T(){D();for(let V in n){let k=n[V];for(let F in k){let q=k[F];for(let W in q){let Q=q[W];for(let C in Q)d(Q[C].object),delete Q[C];delete q[W]}}delete n[V]}}function S(V){if(n[V.id]===void 0)return;let k=n[V.id];for(let F in k){let q=k[F];for(let W in q){let Q=q[W];for(let C in Q)d(Q[C].object),delete Q[C];delete q[W]}}delete n[V.id]}function f(V){for(let k in n){let F=n[k];for(let q in F){let W=F[q];if(W[V.id]===void 0)continue;let Q=W[V.id];for(let C in Q)d(Q[C].object),delete Q[C];delete W[V.id]}}}function A(V){for(let k in n){let F=n[k],q=V.isInstancedMesh===!0?V.id:0,W=F[q];if(W!==void 0){for(let Q in W){let C=W[Q];for(let H in C)d(C[H].object),delete C[H];delete W[Q]}delete F[q],Object.keys(F).length===0&&delete n[k]}}}function D(){P(),a=!0,r!==s&&(r=s,h(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:A,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function Am(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function l(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let o=0;for(let v=0;v<d;v++)o+=h[v];t.update(o,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Rm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Kn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let A=f===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==xn&&f!==Ln&&!A&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",d=c(h);d!==h&&(ut("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),o=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:o,reversedDepthBuffer:u,maxTextures:v,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:x,maxSamples:T,samples:S}}function Cm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Rn,l=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,o){let v=u.length!==0||o||n!==0||s;return s=o,n=u.length,v},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,o){t=d(u,o,0)},this.setState=function(u,o,v){let _=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?d(null):h();else{let M=r?0:n,E=M*4,x=p.clippingState||null;c.value=x,x=d(_,o,E,v);for(let T=0;T!==E;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,o,v,_){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,_!==!0||m===null){let p=v+y*4,M=o.matrixWorldInverse;l.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,x=v;E!==y;++E,x+=4)a.copy(u[E]).applyMatrix4(M,l),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var qu=256,Pm=3,Im=20,hh=256,dh=16,Lm=3,Dm=new le,Nm=new pt,Wo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=Dm}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,o=c.autoClearColor,v=c.autoClearDepth,_=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(Nm));let m=new Vi(n,s,d);return m.position.copy(l),m.update(c,e),c.autoClear=u,c.autoClearColor=o,c.autoClearDepth=v,c.autoClearStencil=_,e.background=y,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qu,zo(e))}_fromTexture(e,t){e.mapping===Si||e.mapping===Gi?this._setSize(e.image.length===0?qu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Go(e,!1,!1),n=Math.log2(e)-Pm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Go(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Um(),this._integrationMaterial=Fm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/dh);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-Lm)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(hh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Om());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Um(){return js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hh}u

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
	`)}function Fm(){return js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dh}},`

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
	`)}function Om(){return js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Im}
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
	`)}function Bm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(o,v=!1){return o==null?null:v?a(o):r(o)}function r(o){if(o&&o.isTexture){let v=o.mapping;if(v===Lr||v===Dr)if(e.has(o)){let _=e.get(o).texture;return l(_,o.mapping)}else{let _=o.image;if(_&&_.height>0){let y=new gs(_.height);return y.fromEquirectangularTexture(i,o),e.set(o,y),o.addEventListener("dispose",h),l(y.texture,o.mapping)}else return null}}return o}function a(o){if(o&&o.isTexture&&o.isPMREMTexture!==!0){let v=o.mapping,_=v===Lr||v===Dr,y=v===Si||v===Gi;if(_||y){let m=t.get(o),p=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return n===null&&(n=new Wo(i)),m=_?n.fromEquirectangular(o,m):n.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,t.set(o,m),m.texture;if(m!==void 0)return m.texture;{let M=o.image;return _&&M&&M.height>0||y&&M&&c(M)?(n===null&&(n=new Wo(i)),m=_?n.fromEquirectangular(o):n.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,t.set(o,m),o.addEventListener("dispose",d),m.texture):null}}}return o}function l(o,v){return v===Lr?o.mapping=Si:v===Dr&&(o.mapping=Gi),o}function c(o){let v=0,_=6;for(let y=0;y<_;y++)o[y]!==void 0&&v++;return v===_}function h(o){let v=o.target;v.removeEventListener("dispose",h);let _=e.get(v);_!==void 0&&(e.delete(v),_.dispose())}function d(o){let v=o.target;v.removeEventListener("dispose",d);let _=t.get(v);_!==void 0&&(t.delete(v),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function zm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function km(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function l(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",l),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(e.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function h(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function d(_){let y=_.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function u(_){let y=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let M=y!==null?y.count:m.count-1,E=m.count>=65535?as:rs,x=new E(Math.ceil(M/3)*6,1),T=x.array;if(y!==null){let f=y.array;p=y.version;for(let A=0,D=0;A<M;A+=3){let P=f[A+0],V=f[A+1],k=f[A+2];T[D++]=P,T[D++]=V,T[D++]=V,T[D++]=k,T[D++]=k,T[D++]=P}}else{p=m.version;for(let f=0,A=0;f<M;f+=3){let D=f+0,P=f+1,V=f+2;T[A++]=D,T[A++]=P,T[A++]=P,T[A++]=V,T[A++]=V,T[A++]=D}}x.version=p;let S=r.get(_);S&&e.remove(S),r.set(_,x)}function o(_){let y=r.get(_);if(y){let m=_.index;m!==null&&y.version<m.version&&u(_)}else u(_);return r.get(_)}function v(){for(let _ in s){let y=s[_].deref();y!==void 0&&c(y)}}return{get:h,update:d,getWireframeAttribute:o,dispose:v}}function Hm(i,e,t){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function c(u,o){i.drawElements(n,o,r,u*a),t.update(o,n,1)}function h(u,o,v){v!==0&&(i.drawElementsInstanced(n,o,r,u*a,v),t.update(o,n,v))}function d(u,o,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,u,0,v);let y=0;for(let m=0;m<v;m++)y+=o[m];t.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function Vm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gm(i,e,t){let n=new WeakMap,s=new Dt;function r(a,l,c){let h=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=d!==void 0?d.length:0,o=n.get(l);if(o===void 0||o.count!==u){let D=function(){f.dispose(),n.delete(l),l.removeEventListener("dispose",D)};o!==void 0&&o.texture.dispose();let v=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],E=0;v===!0&&(E=1),_===!0&&(E=2),y===!0&&(E=3);let x=l.attributes.position.count*E,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*T*4*u),f=new xr(S,x,T,u);f.type=Ln,f.needsUpdate=!0;let A=E*4;for(let P=0;P<u;P++){let V=m[P],k=p[P],F=M[P],q=x*T*4*P;for(let W=0;W<V.count;W++){let Q=W*A;v===!0&&(s.fromBufferAttribute(V,W),S[q+Q+0]=s.x,S[q+Q+1]=s.y,S[q+Q+2]=s.z,S[q+Q+3]=0),_===!0&&(s.fromBufferAttribute(k,W),S[q+Q+4]=s.x,S[q+Q+5]=s.y,S[q+Q+6]=s.z,S[q+Q+7]=0),y===!0&&(s.fromBufferAttribute(F,W),S[q+Q+8]=s.x,S[q+Q+9]=s.y,S[q+Q+10]=s.z,S[q+Q+11]=F.itemSize===4?s.w:1)}}o={count:u,texture:f,size:new ft(x,T)},n.set(l,o),l.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let y=0;y<h.length;y++)v+=h[y];let _=l.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",o.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",o.size)}return{update:r}}function Wm(i,e,t,n,s){let r=new WeakMap;function a(h){let d=s.render.frame,u=h.geometry,o=e.get(h,u);if(r.get(o)!==d&&(e.update(o),r.set(o,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==d&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let v=h.skeleton;r.get(v)!==d&&(v.update(),r.set(v,d))}return o}function l(){r=new WeakMap}function c(h){let d=h.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:l}}var qm={[zl]:"LINEAR_TONE_MAPPING",[kl]:"REINHARD_TONE_MAPPING",[Hl]:"CINEON_TONE_MAPPING",[Vl]:"ACES_FILMIC_TONE_MAPPING",[Wl]:"AGX_TONE_MAPPING",[ql]:"NEUTRAL_TONE_MAPPING",[Gl]:"CUSTOM_TONE_MAPPING"};function Xm(i,e,t,n,s,r){let a=new ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,d=new Ct;d.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new ht([0,2,0,0,2,0],2));let u=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),o=new ct(d,u),v=new Zs(-1,1,1,-1,0,1),_=null,y=null,m=!1,p,M=null,E=[],x=!1,T=performance.now();this.setSize=function(S,f){a.setSize(S,f),l!==null&&l.setSize(S,f),c!==null&&c.setSize(S,f);for(let A=0;A<E.length;A++){let D=E[A];D.setSize&&D.setSize(S,f)}},this.setEffects=function(S){E=S,x=E.length>0&&E[0].isRenderPass===!0;let f=a.width,A=a.height;E.length>0&&l===null&&(l=new ln(f,A,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),c=new ln(f,A,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(P=>P.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&h===null&&(h=new $n(f,A),r===!0&&(h.format=li,h.type=ps)),a.dispose(),a.depthTexture=D?h:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let P=0;P<E.length;P++){let V=E[P];V.setSize&&V.setSize(f,A),D&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(h)}},this.begin=function(S,f){if(m||S.toneMapping===kn&&E.length===0)return!1;if(M=f,f!==null){let A=f.width,D=f.height;(a.width!==A||a.height!==D)&&this.setSize(A,D)}return x===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=kn,!0},this.hasRenderPass=function(){return x},this.end=function(S){S.toneMapping=p,m=!0;let f=performance.now(),A=(f-T)/1e3;T=f;let D=a,P=l;for(let V=0;V<E.length;V++){let k=E[V];k.enabled!==!1&&(k.render(S,P,D,A),k.needsSwap!==!1&&(D=P,P=P===l?c:l))}if(_!==S.outputColorSpace||y!==S.toneMapping){_=S.outputColorSpace,y=S.toneMapping,u.defines={},yt.getTransfer(_)===Rt&&(u.defines.SRGB_TRANSFER="");let V=qm[y];V&&(u.defines[V]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(M),S.render(o,v),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),d.dispose(),u.dispose()}}var fh=new on,ph=new $n(1,1),mh=new br(1),gh=new xr,vh=new Oa,xh=new Mr,Xu=[],Yu=[],Zu=new Float32Array(16),Ju=new Float32Array(9),$u=new Float32Array(4);function er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xu[s];if(r===void 0&&(r=new Float32Array(s),Xu[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xo(i,e){let t=Yu[e];t===void 0&&(t=new Int32Array(e),Yu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ym(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function Jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function Km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;$u.set(n),i.uniformMatrix2fv(this.addr,!1,$u),Qt(t,n)}}function Qm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;Ju.set(n),i.uniformMatrix3fv(this.addr,!1,Ju),Qt(t,n)}}function jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;Zu.set(n),i.uniformMatrix4fv(this.addr,!1,Zu),Qt(t,n)}}function e0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function t0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function s0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function r0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function a0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function o0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function Yo(i){return i.version===0&&(i.compareFunction=nc,i.needsUpdate=!0),i}function l0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yo(ph):r=fh,t.setTexture2D(e||r,s)}function c0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||vh,s)}function u0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yo(mh):r=xh,t.setTextureCube(e||r,s)}function h0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||gh,s)}function d0(i){switch(i){case 5126:return Ym;case 35664:return Zm;case 35665:return Jm;case 35666:return $m;case 35674:return Km;case 35675:return Qm;case 35676:return jm;case 5124:case 35670:return e0;case 35667:case 35671:return t0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return u0;case 36289:case 36303:case 36311:case 36292:return h0}}function f0(i,e){i.uniform1fv(this.addr,e)}function p0(i,e){let t=er(e,this.size,2);i.uniform2fv(this.addr,t)}function m0(i,e){let t=er(e,this.size,3);i.uniform3fv(this.addr,t)}function g0(i,e){let t=er(e,this.size,4);i.uniform4fv(this.addr,t)}function v0(i,e){let t=er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function x0(i,e){let t=er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _0(i,e){let t=er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function y0(i,e){i.uniform1iv(this.addr,e)}function M0(i,e){i.uniform2iv(this.addr,e)}function b0(i,e){i.uniform3iv(this.addr,e)}function S0(i,e){i.uniform4iv(this.addr,e)}function w0(i,e){i.uniform1uiv(this.addr,e)}function T0(i,e){i.uniform2uiv(this.addr,e)}function E0(i,e){i.uniform3uiv(this.addr,e)}function A0(i,e){i.uniform4uiv(this.addr,e)}function R0(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yo(ph):a=fh;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function C0(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||vh,r[a])}function P0(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yo(mh):a=xh;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function I0(i,e,t){let n=this.cache,s=e.length,r=Xo(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||gh,r[a])}function L0(i){switch(i){case 5126:return f0;case 35664:return p0;case 35665:return m0;case 35666:return g0;case 35674:return v0;case 35675:return x0;case 35676:return _0;case 5124:case 35670:return y0;case 35667:case 35671:return M0;case 35668:case 35672:return b0;case 35669:case 35673:return S0;case 5125:return w0;case 36294:return T0;case 36295:return E0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return R0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return P0;case 36289:case 36303:case 36311:case 36292:return I0}}var fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d0(t.type)}},pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L0(t.type)}},mc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},uc=/(\w+)(\])?(\[|\.)?/g;function Ku(i,e){i.seq.push(e),i.map[e.id]=e}function D0(i,e,t){let n=i.name,s=n.length;for(uc.lastIndex=0;;){let r=uc.exec(n),a=uc.lastIndex,l=r[1],c=r[2]==="]",h=r[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===s){Ku(t,h===void 0?new fc(l,i,e):new pc(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new mc(l),Ku(t,u)),t=u}}}var Qs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);D0(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Qu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var N0=37297,U0=0;function F0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var ju=new dt;function O0(i){yt._getMatrix(ju,yt.workingColorSpace,i);let e=`mat3( ${ju.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case mr:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function eh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+F0(i.getShaderSource(e),l)}else return r}function B0(i,e){let t=O0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var z0={[zl]:"Linear",[kl]:"Reinhard",[Hl]:"Cineon",[Vl]:"ACESFilmic",[Wl]:"AgX",[ql]:"Neutral",[Gl]:"Custom"};function k0(i,e){let t=z0[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ho=new le;function H0(){yt.getLuminanceCoefficients(Ho);let i=Ho.x.toFixed(4),e=Ho.y.toFixed(4),t=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function G0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function W0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Wr(i){return i!==""}function th(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function nh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function gc(i){return i.replace(q0,X0)}function X0(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gc(t)}var Y0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ih(i){return i.replace(Y0,Z0)}function Z0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var J0={[Pr]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function $0(i){return J0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var K0={[Gi]:"ENVMAP_MODE_REFRACTION"};function Q0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":K0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var j0={[Bl]:"ENVMAP_BLENDING_MULTIPLY",[bu]:"ENVMAP_BLENDING_MIX",[Su]:"ENVMAP_BLENDING_ADD"};function eg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":j0[i.combine]||"ENVMAP_BLENDING_NONE"}function tg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=$0(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Q0(t),u=eg(t),o=V0(t),v=G0(r),_=s.createProgram(),y,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Wr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Wr).join(`
`),m.length>0&&(m+=`
`)):(y=[sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),m=[sh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?mt.tonemapping_pars_fragment:"",t.toneMapping!==kn?k0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,B0("linearToOutputTexel",t.outputColorSpace),H0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),a=gc(a),a=th(a,t),a=nh(a,t),l=gc(l),l=th(l,t),l=nh(l,t),a=ih(a),l=ih(l),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[o,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+y+a,E=p+m+l,x=Qu(s,s.VERTEX_SHADER,M),T=Qu(s,s.FRAGMENT_SHADER,E);s.attachShader(_,x),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(P){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(x)||"",F=s.getShaderInfoLog(T)||"",q=V.trim(),W=k.trim(),Q=F.trim(),C=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,x,T);else{let $=eh(s,x,"vertex"),G=eh(s,T,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+$+`
`+G)}else q!==""?ut("WebGLProgram: Program Info Log:",q):(W===""||Q==="")&&(H=!1);H&&(P.diagnostics={runnable:C,programLog:q,vertexShader:{log:W,prefix:y},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(x),s.deleteShader(T),f=new Qs(s,_),A=W0(s,_)}let f;this.getUniforms=function(){return f===void 0&&S(this),f};let A;this.getAttributes=function(){return A===void 0&&S(this),A};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,N0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=T,this}var ng=0,vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xc(e),t.set(e,n)),n}},xc=class{constructor(e){this.id=ng++,this.code=e,this.usedTimes=0}};function ig(i){return i===Wi||i===zr||i===kr}function sg(i,e,t,n,s,r){let a=new Xs,l=new vc,c=new Set,h=[],d=new Map,u=n.logarithmicDepthBuffer,o={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return c.add(f),f===0?"uv":`uv${f}`}function _(f,A,D,P,V,k){let F=P.fog,q=V.geometry,W=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?P.environment:null,Q=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,C=e.get(f.envMap||W,Q),H=o[f.type],$=n.precision;f.precision!==null&&($=n.getMaxPrecision(f.precision),$!==f.precision&&ut("WebGLProgram.getParameters:",f.precision,"not supported, using",$,"instead."));let G=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,de=G!==void 0?G.length:0,Re=0;q.morphAttributes.position!==void 0&&(Re=1),q.morphAttributes.normal!==void 0&&(Re=2),q.morphAttributes.color!==void 0&&(Re=3);let ce,Z,Y,ee;if(H){let ge=ui[H];ce=ge.vertexShader,Z=ge.fragmentShader}else{ce=f.vertexShader,Z=f.fragmentShader;let ge=l.getVertexShaderStage(f),Ke=l.getFragmentShaderStage(f);l.update(f,ge,Ke),Y=ge.id,ee=Ke.id}let we=i.getRenderTarget(),O=i.state.buffers.depth.getReversed(),ne=V.isInstancedMesh===!0,me=V.isBatchedMesh===!0,Ce=!!f.map,Fe=!!f.matcap,re=!!C,he=re&&C.isPMREMTexture===!0,Ne=!!f.aoMap,ae=!!f.lightMap,Se=!!f.bumpMap&&f.wireframe===!1,Oe=!!f.normalMap,Ye=!!f.displacementMap,qe=!!f.emissiveMap,ke=!!f.metalnessMap,nt=!!f.roughnessMap,vt=f.anisotropy>0,z=f.clearcoat>0,tt=f.diffuseRoughness>0,st=f.dispersion>0,Et=f.retroreflectivity>0,Ve=f.iridescence>0,Pt=f.sheen>0,je=f.transmission>0,it=vt&&!!f.anisotropyMap,L=z&&!!f.clearcoatMap,b=z&&!!f.clearcoatNormalMap,ie=z&&!!f.clearcoatRoughnessMap,Me=tt&&!!f.diffuseRoughnessMap,oe=Ve&&!!f.iridescenceMap,_e=Ve&&!!f.iridescenceThicknessMap,be=Pt&&!!f.sheenColorMap,se=Pt&&!!f.sheenRoughnessMap,fe=!!f.specularMap,ye=!!f.specularColorMap,g=!!f.specularIntensityMap,w=je&&!!f.transmissionMap,U=je&&!!f.thicknessMap,j=!!f.gradientMap,pe=!!f.alphaMap,X=f.alphaTest>0,B=!!f.alphaHash,Te=!!f.extensions,te=kn;f.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(te=i.toneMapping);let He=he?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,Ie={shaderID:H,shaderType:f.type,shaderName:f.name,vertexShader:ce,fragmentShader:Z,defines:f.defines,customVertexShaderID:Y,customFragmentShaderID:ee,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:$,batching:me,batchingColor:me&&V._colorsTexture!==null,instancing:ne,instancingColor:ne&&V.instanceColor!==null,instancingMorph:ne&&V.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ce,matcap:Fe,envMap:re,envMapMode:re&&C.mapping,envMapPMREM:he,envMapMaxLod:he?He.length-1:null,envMapSize:he?He[0].width:null,aoMap:Ne,lightMap:ae,bumpMap:Se,normalMap:Oe,displacementMap:Ye,emissiveMap:qe,normalMapObjectSpace:Oe&&f.normalMapType===Eu,normalMapTangentSpace:Oe&&f.normalMapType===ec,packedNormalMap:Oe&&f.normalMapType===ec&&ig(f.normalMap.format),metalnessMap:ke,roughnessMap:nt,anisotropy:vt,anisotropyMap:it,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:ie,diffuseRoughness:tt,diffuseRoughnessMap:Me,dispersion:st,retroreflection:Et,iridescence:Ve,iridescenceMap:oe,iridescenceThicknessMap:_e,sheen:Pt,sheenColorMap:be,sheenRoughnessMap:se,specularMap:fe,specularColorMap:ye,specularIntensityMap:g,transmission:je,transmissionMap:w,thicknessMap:U,gradientMap:j,opaque:f.transparent===!1&&f.blending===pn&&f.alphaToCoverage===!1,alphaMap:pe,alphaTest:X,alphaHash:B,combine:f.combine,mapUv:Ce&&v(f.map.channel),aoMapUv:Ne&&v(f.aoMap.channel),lightMapUv:ae&&v(f.lightMap.channel),bumpMapUv:Se&&v(f.bumpMap.channel),normalMapUv:Oe&&v(f.normalMap.channel),displacementMapUv:Ye&&v(f.displacementMap.channel),emissiveMapUv:qe&&v(f.emissiveMap.channel),metalnessMapUv:ke&&v(f.metalnessMap.channel),roughnessMapUv:nt&&v(f.roughnessMap.channel),anisotropyMapUv:it&&v(f.anisotropyMap.channel),clearcoatMapUv:L&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:b&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&v(f.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:be&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:se&&v(f.sheenRoughnessMap.channel),specularMapUv:fe&&v(f.specularMap.channel),specularColorMapUv:ye&&v(f.specularColorMap.channel),specularIntensityMapUv:g&&v(f.specularIntensityMap.channel),transmissionMapUv:w&&v(f.transmissionMap.channel),thicknessMapUv:U&&v(f.thicknessMap.channel),alphaMapUv:pe&&v(f.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Oe||vt),vertexNormals:!!q.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!q.attributes.uv&&(Ce||pe),fog:!!F,useFog:f.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||q.attributes.normal===void 0&&Oe===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:O,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Re,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ce&&f.map.isVideoTexture===!0&&yt.getTransfer(f.map.colorSpace)===Rt,decodeVideoTextureEmissive:qe&&f.emissiveMap.isVideoTexture===!0&&yt.getTransfer(f.emissiveMap.colorSpace)===Rt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===It,flipSided:f.side===nn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Te&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&f.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function y(f){let A=[];if(f.shaderID?A.push(f.shaderID):(A.push(f.customVertexShaderID),A.push(f.customFragmentShaderID)),f.defines!==void 0)for(let D in f.defines)A.push(D),A.push(f.defines[D]);return f.isRawShaderMaterial===!1&&(m(A,f),p(A,f)),A.push(f.customProgramCacheKey),A.join()}function m(f,A){f.push(A.precision),f.push(A.outputColorSpace),f.push(A.envMapMode),f.push(A.envMapPMREM),f.push(A.envMapMaxLod),f.push(A.envMapSize),f.push(A.mapUv),f.push(A.alphaMapUv),f.push(A.lightMapUv),f.push(A.aoMapUv),f.push(A.bumpMapUv),f.push(A.normalMapUv),f.push(A.displacementMapUv),f.push(A.emissiveMapUv),f.push(A.metalnessMapUv),f.push(A.roughnessMapUv),f.push(A.anisotropyMapUv),f.push(A.clearcoatMapUv),f.push(A.clearcoatNormalMapUv),f.push(A.clearcoatRoughnessMapUv),f.push(A.diffuseRoughnessMapUv),f.push(A.iridescenceMapUv),f.push(A.iridescenceThicknessMapUv),f.push(A.sheenColorMapUv),f.push(A.sheenRoughnessMapUv),f.push(A.specularMapUv),f.push(A.specularColorMapUv),f.push(A.specularIntensityMapUv),f.push(A.transmissionMapUv),f.push(A.thicknessMapUv),f.push(A.combine),f.push(A.fogExp2),f.push(A.sizeAttenuation),f.push(A.morphTargetsCount),f.push(A.numSunLights),f.push(A.numDirLights),f.push(A.numPointLights),f.push(A.numSpotLights),f.push(A.numSpotLightMaps),f.push(A.numHemiLights),f.push(A.numRectAreaLights),f.push(A.numSunLightShadows),f.push(A.numDirLightShadows),f.push(A.numPointLightShadows),f.push(A.numSpotLightShadows),f.push(A.numSpotLightShadowsWithMaps),f.push(A.numLightProbeGrids),f.push(A.shadowMapType),f.push(A.toneMapping),f.push(A.numClippingPlanes),f.push(A.numClipIntersection),f.push(A.depthPacking)}function p(f,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function M(f){let A=o[f.type],D;if(A){let P=ui[A];D=zu.clone(P.uniforms)}else D=f.uniforms;return D}function E(f,A){let D=d.get(A);return D!==void 0?++D.usedTimes:(D=new tg(i,A,f,s),h.push(D),d.set(A,D)),D}function x(f){if(--f.usedTimes===0){let A=h.indexOf(f);h[A]=h[h.length-1],h.pop(),d.delete(f.cacheKey),f.destroy()}}function T(f){l.remove(f)}function S(){l.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:M,acquireProgram:E,releaseProgram:x,releaseShaderCache:T,programs:h,dispose:S}}function rg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ag(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function rh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ah(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(o){let v=0;return o.isInstancedMesh&&(v+=2),o.isSkinnedMesh&&(v+=1),v}function l(o,v,_,y,m,p){let M=i[e];return M===void 0?(M={id:o.id,object:o,geometry:v,material:_,materialVariant:a(o),groupOrder:y,renderOrder:o.renderOrder,z:m,group:p},i[e]=M):(M.id=o.id,M.object=o,M.geometry=v,M.material=_,M.materialVariant=a(o),M.groupOrder=y,M.renderOrder=o.renderOrder,M.z=m,M.group=p),e++,M}function c(o,v,_,y,m,p,M){M.reversedDepth===!0&&(m=-m);let E=l(o,v,_,y,m,p);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):t.push(E)}function h(o,v,_,y,m,p){let M=l(o,v,_,y,m,p);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):t.unshift(M)}function d(o,v){t.length>1&&t.sort(o||ag),n.length>1&&n.sort(v||rh),s.length>1&&s.sort(v||rh)}function u(){for(let o=e,v=i.length;o<v;o++){let _=i[o];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:u,sort:d}}function og(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ah,i.set(n,[a])):s>=r.length?(a=new ah,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function lg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new le,color:new pt};break;case"SpotLight":t={position:new le,direction:new le,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new le,halfWidth:new le,halfHeight:new le};break}return i[e.id]=t,t}}}function cg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ug=0;function hg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dg(i){let e=new lg,t=cg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new le,r=new lt,a=new lt;function l(h){let d=0,u=0,o=0,v=0,_=0,y=0,m=0,p=0,M=0,E=0,x=0,T=0,S=0,f=0,A=0,D=0;h.sort(hg);for(let V=0,k=h.length;V<k;V++){let F=h[V],q=F.color,W=F.intensity,Q=F.distance,C=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Wi?C=F.shadow.map.texture:C=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)d+=q.r*W,u+=q.g*W,o+=q.b*W;else if(F.isSunLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let $=F.shadow,G=t.get(F);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[_]=G,n.sunShadowMap[_]=C;let de=$.getViewportCount();for(let Re=0;Re<de;Re++)n.sunShadowMatrix[y+Re]=$.getMatrix(Re),n.sunShadowCascade[y+Re]=$._cascadeData[Re];y+=de,_++}n.sun[v]=H,v++}else if(F.isDirectionalLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let $=F.shadow,G=t.get(F);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=C,n.directionalShadowMatrix[m]=F.shadow.matrix,T++}n.directional[m]=H,m++}else if(F.isSpotLight){let H=e.get(F);H.position.setFromMatrixPosition(F.matrixWorld),H.color.copy(q).multiplyScalar(W),H.distance=Q,H.coneCos=Math.cos(F.angle),H.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),H.decay=F.decay,n.spot[M]=H;let $=F.shadow;if(F.map&&(n.spotLightMap[A]=F.map,A++,$.updateMatrices(F),F.castShadow&&D++),n.spotLightMatrix[M]=$.matrix,F.castShadow){let G=t.get(F);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[M]=G,n.spotShadowMap[M]=C,f++}M++}else if(F.isRectAreaLight){let H=e.get(F);H.color.copy(q).multiplyScalar(W),H.halfWidth.set(F.width*.5,0,0),H.halfHeight.set(0,F.height*.5,0),n.rectArea[E]=H,E++}else if(F.isPointLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),H.distance=F.distance,H.decay=F.decay,F.castShadow){let $=F.shadow,G=t.get(F);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=C,n.pointShadowMatrix[p]=F.shadow.matrix,S++}n.point[p]=H,p++}else if(F.isHemisphereLight){let H=e.get(F);H.skyColor.copy(F.color).multiplyScalar(W),H.groundColor.copy(F.groundColor).multiplyScalar(W),n.hemi[x]=H,x++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=o;let P=n.hash;(P.sunLength!==v||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==M||P.rectAreaLength!==E||P.hemiLength!==x||P.numSunShadows!==_||P.numDirectionalShadows!==T||P.numPointShadows!==S||P.numSpotShadows!==f||P.numSpotMaps!==A)&&(n.sun.length=v,n.directional.length=m,n.spot.length=M,n.rectArea.length=E,n.point.length=p,n.hemi.length=x,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+A-D,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=D,P.sunLength=v,P.directionalLength=m,P.pointLength=p,P.spotLength=M,P.rectAreaLength=E,P.hemiLength=x,P.numSunShadows=_,P.numDirectionalShadows=T,P.numPointShadows=S,P.numSpotShadows=f,P.numSpotMaps=A,n.version=ug++)}function c(h,d){let u=0,o=0,v=0,_=0,y=0,m=0,p=d.matrixWorldInverse;for(let M=0,E=h.length;M<E;M++){let x=h[M];if(x.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(p),u++}else if(x.isDirectionalLight){let T=n.directional[o];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),o++}else if(x.isSpotLight){let T=n.spot[_];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),_++}else if(x.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let T=n.point[v];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),v++}else if(x.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:n}}function oh(i){let e=new dg(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){n.push(u)}function c(){e.setup(t),s.sort((u,o)=>u.priority-o.priority||u.id-o.id)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l}}function fg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new oh(i),e.set(s,[l])):r>=a.length?(l=new oh(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var pg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mg=`uniform sampler2D shadow_pass;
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
}`,gg=[new le(1,0,0),new le(-1,0,0),new le(0,1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1)],vg=[new le(0,-1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1),new le(0,-1,0),new le(0,-1,0)],lh=new lt,Gr=new le,hc=new le;function xg(i,e,t){let n=new bi,s=new ft,r=new ft,a=new Dt,l=new Va,c=new Ga,h={},d=t.maxTextureSize,u={[oi]:nn,[nn]:oi,[It]:It},o=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:pg,fragmentShader:mg}),v=o.clone();v.defines.HORIZONTAL_PASS=1;let _=new Ct;_.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ct(_,o),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let p=this.type;this.render=function(S,f,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===ru&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),k=i.state;k.setBlending(hs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=p!==this.type;F&&f.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(W=>W.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,W=S.length;q<W;q++){let Q=S[q],C=Q.shadow;if(C===void 0){ut("WebGLShadowMap:",Q,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let H=C.getFrameExtents();s.multiply(H),r.copy(C.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/H.x),s.x=r.x*H.x,C.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/H.y),s.y=r.y*H.y,C.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(C.camera._reversedDepth=$,C.map===null||F===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Js){if(Q.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new ln(s.x,s.y,{format:Wi,type:Dn,minFilter:an,magFilter:an,generateMipmaps:!1}),C.map.texture.name=Q.name+".shadowMap",C.map.depthTexture=new $n(s.x,s.y,Ln),C.map.depthTexture.name=Q.name+".shadowMapDepth",C.map.depthTexture.format=si,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Wt,C.map.depthTexture.magFilter=Wt}else Q.isPointLight?(C.map=new gs(s.x),C.map.depthTexture=new br(s.x,In)):(C.map=new ln(s.x,s.y),C.map.depthTexture=new $n(s.x,s.y,In)),C.map.depthTexture.name=Q.name+".shadowMap",C.map.depthTexture.format=si,this.type===Pr?(C.map.depthTexture.compareFunction=$?tc:Hr,C.map.depthTexture.minFilter=an,C.map.depthTexture.magFilter=an):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Wt,C.map.depthTexture.magFilter=Wt);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);let G=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();Q.isPointLight!==!0&&C.updateMatrices(Q,A);let de=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:A.layers;for(let Re=0;Re<G;Re++){let ce=C.getCamera(Re);if(Q.isPointLight){let Z=C.camera,Y=C.matrix,ee=Q.distance||Z.far;ee!==Z.far&&(Z.far=ee,Z.updateProjectionMatrix()),Gr.setFromMatrixPosition(Q.matrixWorld),Z.position.copy(Gr),hc.copy(Z.position),hc.add(gg[Re]),Z.up.copy(vg[Re]),Z.lookAt(hc),Z.updateMatrixWorld(),Y.makeTranslation(-Gr.x,-Gr.y,-Gr.z),lh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),C._frustum.setFromProjectionMatrix(lh,Z.coordinateSystem,Z.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)i.setRenderTarget(C.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(C.map),i.clear());let Z=C.getViewport(Re);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),k.viewport(a)}n=C.getFrustum(Re),x(f,A,ce,Q,de,this.type)}C.isPointLightShadow!==!0&&this.type===Js&&M(C,A),C.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,P,V)};function M(S,f){let A=e.update(y);o.defines.VSM_SAMPLES!==S.blurSamples&&(o.defines.VSM_SAMPLES=S.blurSamples,v.defines.VSM_SAMPLES=S.blurSamples,o.needsUpdate=!0,v.needsUpdate=!0),S.mapPass===null?S.mapPass=new ln(s.x,s.y,{format:Wi,type:Dn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),o.uniforms.shadow_pass.value=S.map.depthTexture,o.uniforms.resolution.value.set(S.map.width,S.map.height),o.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(f,null,A,o,y,null),v.uniforms.shadow_pass.value=S.mapPass.texture,v.uniforms.resolution.value.set(S.map.width,S.map.height),v.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(f,null,A,v,y,null)}function E(S,f,A,D){let P=null,V=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(V!==void 0)P=V;else if(P=A.isPointLight===!0?c:l,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let k=P.uuid,F=f.uuid,q=h[k];q===void 0&&(q={},h[k]=q);let W=q[F];W===void 0&&(W=P.clone(),q[F]=W,f.addEventListener("dispose",T)),P=W}if(P.visible=f.visible,P.wireframe=f.wireframe,D===Js?P.side=f.shadowSide!==null?f.shadowSide:f.side:P.side=f.shadowSide!==null?f.shadowSide:u[f.side],P.alphaMap=f.alphaMap,P.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,P.map=f.map,P.clipShadows=f.clipShadows,P.clippingPlanes=f.clippingPlanes,P.clipIntersection=f.clipIntersection,P.displacementMap=f.displacementMap,P.displacementScale=f.displacementScale,P.displacementBias=f.displacementBias,P.wireframeLinewidth=f.wireframeLinewidth,P.linewidth=f.linewidth,A.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=i.properties.get(P);k.light=A}return P}function x(S,f,A,D,P,V){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&V===Js)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let q=e.update(S),W=S.material;if(Array.isArray(W)){let Q=q.groups;for(let C=0,H=Q.length;C<H;C++){let $=Q[C],G=W[$.materialIndex];if(G&&G.visible){let de=E(S,G,D,V);S.onBeforeShadow(i,S,f,A,q,de,$),i.renderBufferDirect(A,null,q,de,S,$),S.onAfterShadow(i,S,f,A,q,de,$)}}}else if(W.visible){let Q=E(S,W,D,V);S.onBeforeShadow(i,S,f,A,q,Q,null),i.renderBufferDirect(A,null,q,Q,S,null),S.onAfterShadow(i,S,f,A,q,Q,null)}}let F=S.children;for(let q=0,W=F.length;q<W;q++)x(F[q],f,A,D,P,V)}function T(S){S.target.removeEventListener("dispose",T);for(let A in h){let D=h[A],P=S.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function _g(i,e){function t(){let w=!1,U=new Dt,j=null,pe=new Dt(0,0,0,0);return{setMask:function(X){j!==X&&!w&&(i.colorMask(X,X,X,X),j=X)},setLocked:function(X){w=X},setClear:function(X,B,Te,te,He){He===!0&&(X*=te,B*=te,Te*=te),U.set(X,B,Te,te),pe.equals(U)===!1&&(i.clearColor(X,B,Te,te),pe.copy(U))},reset:function(){w=!1,j=null,pe.set(-1,0,0,0)}}}function n(){let w=!1,U=!1,j=null,pe=null,X=null;return{setReversed:function(B){if(U!==B){let Te=e.get("EXT_clip_control");B?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),U=B;let te=X;X=null,this.setClear(te)}},getReversed:function(){return U},setTest:function(B){B?O(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(B){j!==B&&!w&&(i.depthMask(B),j=B)},setFunc:function(B){if(U&&(B=Ou[B]),pe!==B){switch(B){case Ta:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Pa:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=B}},setLocked:function(B){w=B},setClear:function(B){X!==B&&(X=B,U&&(B=1-B),i.clearDepth(B))},reset:function(){w=!1,j=null,pe=null,X=null,U=!1}}}function s(){let w=!1,U=null,j=null,pe=null,X=null,B=null,Te=null,te=null,He=null;return{setTest:function(Ie){w||(Ie?O(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(Ie){U!==Ie&&!w&&(i.stencilMask(Ie),U=Ie)},setFunc:function(Ie,ge,Ke){(j!==Ie||pe!==ge||X!==Ke)&&(i.stencilFunc(Ie,ge,Ke),j=Ie,pe=ge,X=Ke)},setOp:function(Ie,ge,Ke){(B!==Ie||Te!==ge||te!==Ke)&&(i.stencilOp(Ie,ge,Ke),B=Ie,Te=ge,te=Ke)},setLocked:function(Ie){w=Ie},setClear:function(Ie){He!==Ie&&(i.clearStencil(Ie),He=Ie)},reset:function(){w=!1,U=null,j=null,pe=null,X=null,B=null,Te=null,te=null,He=null}}}let r=new t,a=new n,l=new s,c={},h=new WeakMap,d={},u={},o={},v=new WeakMap,_=[],y=null,m=!1,p=null,M=null,E=null,x=null,T=null,S=null,f=null,A=new pt(0,0,0),D=0,P=!1,V=null,k=null,F=null,q=null,W=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,H=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec($)[1]),C=H>=1):$.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),C=H>=2);let G=null,de={},Re=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),Z=new Dt().fromArray(Re),Y=new Dt().fromArray(ce);function ee(w,U,j,pe){let X=new Uint8Array(4),B=i.createTexture();i.bindTexture(w,B),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<j;Te++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(U,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,X):i.texImage2D(U+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,X);return B}let we={};we[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),O(i.DEPTH_TEST),a.setFunc(Vs),Oe(!1),Ye(Dl),O(i.CULL_FACE),ae(hs);function O(w){d[w]!==!0&&(i.enable(w),d[w]=!0)}function ne(w){d[w]!==!1&&(i.disable(w),d[w]=!1)}function me(w,U){return w===i.FRAMEBUFFER?o[i.DRAW_FRAMEBUFFER]===U&&o[i.READ_FRAMEBUFFER]===U?!1:(i.bindFramebuffer(i.FRAMEBUFFER,U),o[i.DRAW_FRAMEBUFFER]=U,o[i.READ_FRAMEBUFFER]=U,!0):o[w]===U?!1:(i.bindFramebuffer(w,U),o[w]=U,!0)}function Ce(w){return w===i.FRAMEBUFFER&&(w=i.DRAW_FRAMEBUFFER),o[w]||null}function Fe(w,U){let j=_,pe=!1;if(w){j=v.get(U),j===void 0&&(j=[],v.set(U,j));let X=w.textures;if(j.length!==X.length||j[0]!==i.COLOR_ATTACHMENT0){for(let B=0,Te=X.length;B<Te;B++)j[B]=i.COLOR_ATTACHMENT0+B;j.length=X.length,pe=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,pe=!0);pe&&i.drawBuffers(j)}function re(w){return y!==w?(i.useProgram(w),y=w,!0):!1}let he={[ds]:i.FUNC_ADD,[au]:i.FUNC_SUBTRACT,[ou]:i.FUNC_REVERSE_SUBTRACT};he[lu]=i.MIN,he[cu]=i.MAX;let Ne={[uu]:i.ZERO,[Ir]:i.ONE,[hu]:i.SRC_COLOR,[Ol]:i.SRC_ALPHA,[vu]:i.SRC_ALPHA_SATURATE,[mu]:i.DST_COLOR,[fu]:i.DST_ALPHA,[du]:i.ONE_MINUS_SRC_COLOR,[$s]:i.ONE_MINUS_SRC_ALPHA,[gu]:i.ONE_MINUS_DST_COLOR,[pu]:i.ONE_MINUS_DST_ALPHA,[xu]:i.CONSTANT_COLOR,[_u]:i.ONE_MINUS_CONSTANT_COLOR,[yu]:i.CONSTANT_ALPHA,[Mu]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(w,U,j,pe,X,B,Te,te,He,Ie){if(w===hs){m===!0&&(ne(i.BLEND),m=!1);return}if(m===!1&&(O(i.BLEND),m=!0),w!==vn){if(w!==p||Ie!==P){if((M!==ds||T!==ds)&&(i.blendEquation(i.FUNC_ADD),M=ds,T=ds),Ie)switch(w){case pn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",w);break}else switch(w){case pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ul:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",w);break}E=null,x=null,S=null,f=null,A.set(0,0,0),D=0,p=w,P=Ie}return}X=X||U,B=B||j,Te=Te||pe,(U!==M||X!==T)&&(i.blendEquationSeparate(he[U],he[X]),M=U,T=X),(j!==E||pe!==x||B!==S||Te!==f)&&(i.blendFuncSeparate(Ne[j],Ne[pe],Ne[B],Ne[Te]),E=j,x=pe,S=B,f=Te),(te.equals(A)===!1||He!==D)&&(i.blendColor(te.r,te.g,te.b,He),A.copy(te),D=He),p=w,P=!1}function Se(w,U){w.side===It?ne(i.CULL_FACE):O(i.CULL_FACE);let j=w.side===nn;U&&(j=!j),Oe(j),w.blending===pn&&w.transparent===!1?ae(hs):ae(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let pe=w.stencilWrite;l.setTest(pe),pe&&(l.setMask(w.stencilWriteMask),l.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),l.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),ke(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(w){V!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),V=w)}function Ye(w){w!==iu?(O(i.CULL_FACE),w!==k&&(w===Dl?i.cullFace(i.BACK):w===su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),k=w}function qe(w){w!==F&&(C&&i.lineWidth(w),F=w)}function ke(w,U,j){w?(O(i.POLYGON_OFFSET_FILL),(q!==U||W!==j)&&(q=U,W=j,a.getReversed()&&(U=-U,j=-j),i.polygonOffset(U,j))):ne(i.POLYGON_OFFSET_FILL)}function nt(w){w?O(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function vt(w){w===void 0&&(w=i.TEXTURE0+Q-1),G!==w&&(i.activeTexture(w),G=w)}function z(w,U,j){j===void 0&&(G===null?j=i.TEXTURE0+Q-1:j=G);let pe=de[j];pe===void 0&&(pe={type:void 0,texture:void 0},de[j]=pe),(pe.type!==w||pe.texture!==U)&&(G!==j&&(i.activeTexture(j),G=j),i.bindTexture(w,U||we[w]),pe.type=w,pe.texture=U)}function tt(){let w=de[G];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(w){ot("WebGLState:",w)}}function Et(){try{i.compressedTexImage3D(...arguments)}catch(w){ot("WebGLState:",w)}}function Ve(){try{i.texSubImage2D(...arguments)}catch(w){ot("WebGLState:",w)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(w){ot("WebGLState:",w)}}function je(){try{i.compressedTexSubImage2D(...arguments)}catch(w){ot("WebGLState:",w)}}function it(){try{i.compressedTexSubImage3D(...arguments)}catch(w){ot("WebGLState:",w)}}function L(){try{i.texStorage2D(...arguments)}catch(w){ot("WebGLState:",w)}}function b(){try{i.texStorage3D(...arguments)}catch(w){ot("WebGLState:",w)}}function ie(){try{i.texImage2D(...arguments)}catch(w){ot("WebGLState:",w)}}function Me(){try{i.texImage3D(...arguments)}catch(w){ot("WebGLState:",w)}}function oe(w){return u[w]!==void 0?u[w]:i.getParameter(w)}function _e(w,U){u[w]!==U&&(i.pixelStorei(w,U),u[w]=U)}function be(w){Z.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),Z.copy(w))}function se(w){Y.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),Y.copy(w))}function fe(w,U){let j=h.get(U);j===void 0&&(j=new WeakMap,h.set(U,j));let pe=j.get(w);pe===void 0&&(pe=i.getUniformBlockIndex(U,w.name),i.uniformBlockBinding(U,pe,pe),j.set(w,pe))}function ye(w,U,j){let X=h.get(U).get(w);c[X]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,X,j),c[X]=j)}function g(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},G=null,de={},o={},c={},v=new WeakMap,_=[],y=null,m=!1,p=null,M=null,E=null,x=null,T=null,S=null,f=null,A=new pt(0,0,0),D=0,P=!1,V=null,k=null,F=null,q=null,W=null,Z.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:O,disable:ne,bindFramebuffer:me,getBoundFramebuffer:Ce,drawBuffers:Fe,useProgram:re,setBlending:ae,setMaterial:Se,setFlipSided:Oe,setCullFace:Ye,setLineWidth:qe,setPolygonOffset:ke,setScissorTest:nt,activeTexture:vt,bindTexture:z,unbindTexture:tt,compressedTexImage2D:st,compressedTexImage3D:Et,texImage2D:ie,texImage3D:Me,pixelStorei:_e,getParameter:oe,updateUBOMapping:fe,uniformBlockBinding:ye,texStorage2D:L,texStorage3D:b,texSubImage2D:Ve,texSubImage3D:Pt,compressedTexSubImage2D:je,compressedTexSubImage3D:it,scissor:be,viewport:se,reset:g}}function yg(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ft,d=new WeakMap,u=new Set,o,v=new WeakMap,_=new Set,y=new FinalizationRegistry(L=>_.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,b){return m?new OffscreenCanvas(L,b):vr("canvas")}function M(L,b,ie){let Me=1,oe=it(L);if((oe.width>ie||oe.height>ie)&&(Me=ie/Math.max(oe.width,oe.height)),Me<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let _e=Math.floor(Me*oe.width),be=Math.floor(Me*oe.height);o===void 0&&(o=p(_e,be));let se=b?p(_e,be):o;return se.width=_e,se.height=be,se.getContext("2d").drawImage(L,0,0,_e,be),ut("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+_e+"x"+be+")."),se}else return"data"in L&&ut("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),L;return L}function E(L){return L.type===Ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function x(L){i.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,b,ie,Me,oe,_e=!1){if(L!==null){if(i[L]!==void 0)return i[L];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let be;Me&&(be=e.get("EXT_texture_norm16"),be||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=b;if(b===i.RED&&(ie===i.FLOAT&&(se=i.R32F),ie===i.HALF_FLOAT&&(se=i.R16F),ie===i.UNSIGNED_BYTE&&(se=i.R8),ie===i.UNSIGNED_SHORT&&be&&(se=be.R16_EXT),ie===i.SHORT&&be&&(se=be.R16_SNORM_EXT)),b===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(se=i.R8UI),ie===i.UNSIGNED_SHORT&&(se=i.R16UI),ie===i.UNSIGNED_INT&&(se=i.R32UI),ie===i.BYTE&&(se=i.R8I),ie===i.SHORT&&(se=i.R16I),ie===i.INT&&(se=i.R32I)),b===i.RG&&(ie===i.FLOAT&&(se=i.RG32F),ie===i.HALF_FLOAT&&(se=i.RG16F),ie===i.UNSIGNED_BYTE&&(se=i.RG8),ie===i.UNSIGNED_SHORT&&be&&(se=be.RG16_EXT),ie===i.SHORT&&be&&(se=be.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(se=i.RG8UI),ie===i.UNSIGNED_SHORT&&(se=i.RG16UI),ie===i.UNSIGNED_INT&&(se=i.RG32UI),ie===i.BYTE&&(se=i.RG8I),ie===i.SHORT&&(se=i.RG16I),ie===i.INT&&(se=i.RG32I)),b===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(se=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(se=i.RGB16UI),ie===i.UNSIGNED_INT&&(se=i.RGB32UI),ie===i.BYTE&&(se=i.RGB8I),ie===i.SHORT&&(se=i.RGB16I),ie===i.INT&&(se=i.RGB32I)),b===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),ie===i.UNSIGNED_INT&&(se=i.RGBA32UI),ie===i.BYTE&&(se=i.RGBA8I),ie===i.SHORT&&(se=i.RGBA16I),ie===i.INT&&(se=i.RGBA32I)),b===i.RGB&&(ie===i.UNSIGNED_SHORT&&be&&(se=be.RGB16_EXT),ie===i.SHORT&&be&&(se=be.RGB16_SNORM_EXT),ie===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),b===i.RGBA){let fe=_e?mr:yt.getTransfer(oe);ie===i.FLOAT&&(se=i.RGBA32F),ie===i.HALF_FLOAT&&(se=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(se=fe===Rt?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT&&be&&(se=be.RGBA16_EXT),ie===i.SHORT&&be&&(se=be.RGBA16_SNORM_EXT),ie===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function f(L,b){let ie;return L?b===null||b===In||b===ps?ie=i.DEPTH24_STENCIL8:b===Ln?ie=i.DEPTH32F_STENCIL8:b===Ks&&(ie=i.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===In||b===ps?ie=i.DEPTH_COMPONENT24:b===Ln?ie=i.DEPTH_COMPONENT32F:b===Ks&&(ie=i.DEPTH_COMPONENT16),ie}function A(L,b){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==Wt&&L.minFilter!==an?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function D(L){let b=new WeakRef(L);n.get(L).__ref=b,_.add(b),y.register(L,b,b)}function P(L){let b=n.get(L).__ref;b!==void 0&&(_.delete(b),y.unregister(b))}function V(L){F(L.target)}function k(L){q(L.target)}function F(L){L.removeEventListener("dispose",V),P(L),Q(L),L.isVideoTexture&&d.delete(L),L.isHTMLTexture&&u.delete(L)}function q(L){L.removeEventListener("dispose",k),P(L),H(L)}function W(){for(let L of _){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?q(b):F(b))}_.clear(),u.clear()}function Q(L){let b=n.get(L);if(b.__webglInit===void 0)return;let ie=L.source,Me=v.get(ie);if(Me){let oe=Me[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&C(L),Object.keys(Me).length===0&&v.delete(ie)}n.remove(L)}function C(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let ie=L.source,Me=v.get(ie);delete Me[b.__cacheKey],a.memory.textures--}function H(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let ie=L.depthTexture;if(ie&&ie.renderTarget===L&&F(ie),L.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(b.__webglFramebuffer[oe]))for(let _e=0;_e<b.__webglFramebuffer[oe].length;_e++)i.deleteFramebuffer(b.__webglFramebuffer[oe][_e]);else i.deleteFramebuffer(b.__webglFramebuffer[oe]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[oe])}else{if(Array.isArray(b.__webglFramebuffer))for(let oe=0;oe<b.__webglFramebuffer.length;oe++)i.deleteFramebuffer(b.__webglFramebuffer[oe]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let oe=0;oe<b.__webglColorRenderbuffer.length;oe++)b.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[oe]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Me=L.textures;for(let oe=0,_e=Me.length;oe<_e;oe++){let be=n.get(Me[oe]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(Me[oe])}n.remove(L)}let $=0;function G(){$=0}function de(){return $}function Re(L){$=L}function ce(){let L=$;return L>=s.maxTextures&&ut("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,L}function Z(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function Y(L,b){let ie=n.get(L);if(L.isVideoTexture&&Pt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&ie.__version!==L.version){let Me=L.image;if(Me===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(ie,L,b);return}}else L.isExternalTexture&&(ie.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+b)}function ee(L,b){let ie=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ie.__version!==L.version){ae(ie,L,b);return}else L.isExternalTexture&&(ie.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+b)}function we(L,b){let ie=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ie.__version!==L.version){ae(ie,L,b);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+b)}function O(L,b){let ie=n.get(L);if(L.version>0&&ie.__version!==L.version){Se(ie,L,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+b)}let ne={[Gs]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},me={[Wt]:i.NEAREST,[to]:i.NEAREST_MIPMAP_NEAREST,[Yl]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[wu]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},Ce={[Ru]:i.NEVER,[nc]:i.ALWAYS,[Cu]:i.LESS,[Hr]:i.LEQUAL,[Pu]:i.EQUAL,[tc]:i.GEQUAL,[Iu]:i.GREATER,[Lu]:i.NOTEQUAL};function Fe(L,b){let ie=b.magFilter,Me=b.minFilter;if(b.type===Ln&&b.format!==si&&b.format!==li&&e.has("OES_texture_float_linear")===!1&&((ie!==Wt||Me!==Wt&&Me!==to)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ie=Wt,Me=Me!==Wt&&Me!==an&&b.mipmaps.length>0?to:Wt),i.texParameteri(L,i.TEXTURE_WRAP_S,ne[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ne[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ne[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,me[ie]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,me[Me]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ce[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wt||b.minFilter!==Yl&&b.minFilter!==fs||b.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function re(L,b){let ie=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",V),D(b));let Me=b.source,oe=v.get(Me);oe===void 0&&(oe={},v.set(Me,oe));let _e=Z(b);if(_e!==L.__cacheKey){oe[_e]===void 0&&(oe[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ie=!0),oe[_e].usedTimes++;let be=oe[L.__cacheKey];be!==void 0&&(oe[L.__cacheKey].usedTimes--,be.usedTimes===0&&C(b)),L.__cacheKey=_e,L.__webglTexture=oe[_e].texture}return ie}function he(L,b,ie){return Math.floor(Math.floor(L/ie)/b)}function Ne(L,b,ie,Me){let _e=L.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,ie,Me,b.data);else{_e.sort((g,w)=>g.start-w.start);let be=0;for(let g=1;g<_e.length;g++){let w=_e[be],U=_e[g],j=w.start+w.count,pe=he(U.start,b.width,4),X=he(w.start,b.width,4);U.start<=j+1&&pe===X&&he(U.start+U.count-1,b.width,4)===pe?w.count=Math.max(w.count,U.start+U.count-w.start):(++be,_e[be]=U)}_e.length=be+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let g=0,w=_e.length;g<w;g++){let U=_e[g],j=Math.floor(U.start/4),pe=Math.ceil(U.count/4),X=j%b.width,B=Math.floor(j/b.width),Te=pe,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,X,B,Te,te,ie,Me,b.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function ae(L,b,ie){let Me=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Me=i.TEXTURE_3D);let oe=re(L,b),_e=b.source;t.bindTexture(Me,L.__webglTexture,i.TEXTURE0+ie);let be=n.get(_e);if(_e.version!==be.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+ie),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let te=yt.getPrimaries(yt.workingColorSpace),He=b.colorSpace===wi?null:yt.getPrimaries(b.colorSpace),Ie=b.colorSpace===wi||te===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let fe=M(b.image,!1,s.maxTextureSize);fe=je(b,fe);let ye=r.convert(b.format,b.colorSpace),g=r.convert(b.type),w=S(b.internalFormat,ye,g,b.normalized,b.colorSpace,b.isVideoTexture);Fe(Me,b);let U,j=b.mipmaps,pe=b.isVideoTexture!==!0,X=be.__version===void 0||oe===!0,B=_e.dataReady,Te=A(b,fe);if(b.isDepthTexture)w=f(b.format===li,b.type),X&&(pe?t.texStorage2D(i.TEXTURE_2D,1,w,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,w,fe.width,fe.height,0,ye,g,null));else if(b.isDataTexture)if(j.length>0){pe&&X&&t.texStorage2D(i.TEXTURE_2D,Te,w,j[0].width,j[0].height);for(let te=0,He=j.length;te<He;te++)U=j[te],pe?B&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,U.width,U.height,ye,g,U.data):t.texImage2D(i.TEXTURE_2D,te,w,U.width,U.height,0,ye,g,U.data);b.generateMipmaps=!1}else pe?(X&&t.texStorage2D(i.TEXTURE_2D,Te,w,fe.width,fe.height),B&&Ne(b,fe,ye,g)):t.texImage2D(i.TEXTURE_2D,0,w,fe.width,fe.height,0,ye,g,fe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){pe&&X&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,w,j[0].width,j[0].height,fe.depth);for(let te=0,He=j.length;te<He;te++)if(U=j[te],b.format!==Kn)if(ye!==null)if(pe){if(B)if(b.layerUpdates.size>0){let Ie=cc(U.width,U.height,b.format,b.type);for(let ge of b.layerUpdates){let Ke=U.data.subarray(ge*Ie/U.data.BYTES_PER_ELEMENT,(ge+1)*Ie/U.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ge,U.width,U.height,1,ye,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,U.width,U.height,fe.depth,ye,U.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,w,U.width,U.height,fe.depth,0,U.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,U.width,U.height,fe.depth,ye,g,U.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,w,U.width,U.height,fe.depth,0,ye,g,U.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{pe&&X&&t.texStorage2D(i.TEXTURE_2D,Te,w,j[0].width,j[0].height);for(let te=0,He=j.length;te<He;te++)U=j[te],b.format!==Kn?ye!==null?pe?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,U.width,U.height,ye,U.data):t.compressedTexImage2D(i.TEXTURE_2D,te,w,U.width,U.height,0,U.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?B&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,U.width,U.height,ye,g,U.data):t.texImage2D(i.TEXTURE_2D,te,w,U.width,U.height,0,ye,g,U.data)}else if(b.isDataArrayTexture)if(pe){if(X&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,w,fe.width,fe.height,fe.depth),B)if(b.layerUpdates.size>0){let te=cc(fe.width,fe.height,b.format,b.type);for(let He of b.layerUpdates){let Ie=fe.data.subarray(He*te/fe.data.BYTES_PER_ELEMENT,(He+1)*te/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,fe.width,fe.height,1,ye,g,Ie)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,ye,g,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,w,fe.width,fe.height,fe.depth,0,ye,g,fe.data);else if(b.isData3DTexture)pe?(X&&t.texStorage3D(i.TEXTURE_3D,Te,w,fe.width,fe.height,fe.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,ye,g,fe.data)):t.texImage3D(i.TEXTURE_3D,0,w,fe.width,fe.height,fe.depth,0,ye,g,fe.data);else if(b.isFramebufferTexture){if(X)if(pe)t.texStorage2D(i.TEXTURE_2D,Te,w,fe.width,fe.height);else{let te=fe.width,He=fe.height;for(let Ie=0;Ie<Te;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,w,te,He,0,ye,g,null),te>>=1,He>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),fe.hasAttribute("drawable")||fe.setAttribute("drawable",""),fe.parentNode!==te){te.appendChild(fe),u.add(b),te.onpaint=Ke=>{let rt=Ke.changedElements;for(let Ot of u)rt.includes(Ot.image)&&(Ot.needsUpdate=!0)},te.requestPaint();return}let He;try{He=te.getElementImageDefaultSize(fe)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;te.requestPaint();return}let Ie=Math.ceil(He.width),ge=Math.ceil(He.height);if(Ie===0||ge===0)return;(X||L.__width!==Ie||L.__height!==ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ie,ge,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Ie,L.__height=ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,fe,{width:Ie,height:ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(j.length>0){if(pe&&X){let te=it(j[0]);t.texStorage2D(i.TEXTURE_2D,Te,w,te.width,te.height)}for(let te=0,He=j.length;te<He;te++)U=j[te],pe?B&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ye,g,U):t.texImage2D(i.TEXTURE_2D,te,w,ye,g,U);b.generateMipmaps=!1}else if(pe){if(X){let te=it(fe);t.texStorage2D(i.TEXTURE_2D,Te,w,te.width,te.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,g,fe)}else t.texImage2D(i.TEXTURE_2D,0,w,ye,g,fe);E(b)&&b.mipmapsAutoUpdate===!0&&x(Me),be.__version=_e.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Se(L,b,ie){if(b.image.length!==6)return;let Me=re(L,b),oe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+ie);let _e=n.get(oe);if(oe.version!==_e.__version||Me===!0){t.activeTexture(i.TEXTURE0+ie);let be=yt.getPrimaries(yt.workingColorSpace),se=b.colorSpace===wi?null:yt.getPrimaries(b.colorSpace),fe=b.colorSpace===wi||be===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let ye=b.isCompressedTexture||b.image[0].isCompressedTexture,g=b.image[0]&&b.image[0].isDataTexture,w=[];for(let ge=0;ge<6;ge++)!ye&&!g?w[ge]=M(b.image[ge],!0,s.maxCubemapSize):w[ge]=g?b.image[ge].image:b.image[ge],w[ge]=je(b,w[ge]);let U=w[0],j=r.convert(b.format,b.colorSpace),pe=r.convert(b.type),X=S(b.internalFormat,j,pe,b.normalized,b.colorSpace),B=b.isVideoTexture!==!0,Te=_e.__version===void 0||Me===!0,te=oe.dataReady,He=A(b,U);Fe(i.TEXTURE_CUBE_MAP,b);let Ie;if(b.isDepthTexture){if(X=f(b.format===li,b.type),Te)if(B)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,X,U.width,U.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,X,U.width,U.height,0,j,pe,null)}else if(ye){B&&Te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,X,U.width,U.height);for(let ge=0;ge<6;ge++){Ie=w[ge].mipmaps;for(let Ke=0;Ke<Ie.length;Ke++){let rt=Ie[Ke];b.format!==Kn?j!==null?B?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,0,0,rt.width,rt.height,j,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,X,rt.width,rt.height,0,rt.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,0,0,rt.width,rt.height,j,pe,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,X,rt.width,rt.height,0,j,pe,rt.data)}}}else{if(Ie=b.mipmaps,B&&Te){Ie.length>0&&He++;let ge=it(w[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,X,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(g){B?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,w[ge].width,w[ge].height,j,pe,w[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,X,w[ge].width,w[ge].height,0,j,pe,w[ge].data);for(let Ke=0;Ke<Ie.length;Ke++){let Ot=Ie[Ke].image[ge].image;B?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,0,0,Ot.width,Ot.height,j,pe,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,X,Ot.width,Ot.height,0,j,pe,Ot.data)}}else{B?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,j,pe,w[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,X,j,pe,w[ge]);for(let Ke=0;Ke<Ie.length;Ke++){let rt=Ie[Ke];B?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,0,0,j,pe,rt.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,X,j,pe,rt.image[ge])}}}E(b)&&b.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),_e.__version=oe.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Oe(L,b,ie,Me,oe,_e){let be=r.convert(ie.format,ie.colorSpace),se=r.convert(ie.type),fe=S(ie.internalFormat,be,se,ie.normalized,ie.colorSpace),ye=n.get(b),g=n.get(ie);if(g.__renderTarget=b,!ye.__hasExternalTextures){let w=Math.max(1,b.width>>_e),U=Math.max(1,b.height>>_e);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,_e,fe,w,U,b.depth,0,be,se,null):t.texImage2D(oe,_e,fe,w,U,0,be,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Ve(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,oe,g.__webglTexture,0,Et(b)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,oe,g.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(L,b,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let Me=b.depthTexture,oe=Me&&Me.isDepthTexture?Me.type:null,_e=f(b.stencilBuffer,oe),be=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ve(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(b),_e,b.width,b.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(b),_e,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,_e,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,L)}else{let Me=b.textures;for(let oe=0;oe<Me.length;oe++){let _e=Me[oe],be=r.convert(_e.format,_e.colorSpace),se=r.convert(_e.type),fe=S(_e.internalFormat,be,se,_e.normalized,_e.colorSpace);Ve(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(b),fe,b.width,b.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(b),fe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,fe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(L,b,ie){let Me=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(b.depthTexture);oe.__renderTarget=b;let _e=Me?b.depthTexture.image[0]:b.depthTexture.image;(!oe.__webglTexture||_e.width!==b.width||_e.height!==b.height)&&(_e.width=b.width,_e.height=b.height,b.depthTexture.needsUpdate=!0),Me?O(b.depthTexture,0):Y(b.depthTexture,0);let be=oe.__webglTexture,se=Et(b),fe=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+ie:i.TEXTURE_2D,ye=b.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===si)Ve(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,fe,be,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ye,fe,be,0);else if(b.depthTexture.format===li)Ve(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,fe,be,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ye,fe,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(L){let b=n.get(L),ie=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let Me=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Me){let oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Me.removeEventListener("dispose",oe)};Me.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=Me}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(ie)for(let Me=0;Me<6;Me++)qe(b.__webglFramebuffer[Me],L,Me);else L.texture.mipmaps.length>0?qe(b.__webglFramebuffer[0],L,0):qe(b.__webglFramebuffer,L,0);else if(ie){b.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Me]),b.__webglDepthbuffer[Me]===void 0)b.__webglDepthbuffer[Me]=i.createRenderbuffer(),Ye(b.__webglDepthbuffer[Me],L,!1);else{let oe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=b.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,_e)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ye(b.__webglDepthbuffer,L,!1);else{let oe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(L,b,ie){let Me=n.get(L);b!==void 0&&Oe(Me.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&ke(L)}function vt(L){let b=L.texture,ie=n.get(L),Me=n.get(b);L.addEventListener("dispose",k),D(L);let oe=L.textures,_e=L.isWebGLCubeRenderTarget===!0,be=oe.length>1;if(be||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=b.version,a.memory.textures++),_e){ie.__webglFramebuffer=[];for(let se=0;se<6;se++)if(b.mipmaps.length>0){ie.__webglFramebuffer[se]=[];for(let fe=0;fe<b.mipmaps.length;fe++)ie.__webglFramebuffer[se][fe]=i.createFramebuffer()}else ie.__webglFramebuffer[se]=i.createFramebuffer()}else{if(b.mipmaps.length>0){ie.__webglFramebuffer=[];for(let se=0;se<b.mipmaps.length;se++)ie.__webglFramebuffer[se]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(be)for(let se=0,fe=oe.length;se<fe;se++){let ye=n.get(oe[se]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Ve(L)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let se=0;se<oe.length;se++){let fe=oe[se];ie.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[se]);let ye=r.convert(fe.format,fe.colorSpace),g=r.convert(fe.type),w=S(fe.internalFormat,ye,g,fe.normalized,fe.colorSpace,L.isXRRenderTarget===!0),U=Et(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,U,w,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,ie.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(ie.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,b);for(let se=0;se<6;se++)if(b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)Oe(ie.__webglFramebuffer[se][fe],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,fe);else Oe(ie.__webglFramebuffer[se],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);E(b)?x(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(be){for(let se=0,fe=oe.length;se<fe;se++){let ye=oe[se],g=n.get(ye),w=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(w=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(w,g.__webglTexture),Fe(w,ye),Oe(ie.__webglFramebuffer,L,ye,i.COLOR_ATTACHMENT0+se,w,0),E(ye)&&x(w)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(se=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,Me.__webglTexture),Fe(se,b),b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)Oe(ie.__webglFramebuffer[fe],L,b,i.COLOR_ATTACHMENT0,se,fe);else Oe(ie.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,se,0);E(b)?x(se):b.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&ke(L)}function z(L){let b=L.textures;for(let ie=0,Me=b.length;ie<Me;ie++){let oe=b[ie];if(E(oe)&&oe.mipmapsAutoUpdate===!0){let _e=T(L),be=n.get(oe).__webglTexture;t.bindTexture(_e,be),x(_e),t.unbindTexture()}}}let tt=[];function st(L){if(L.samples>0){if(Ve(L)===!1){let b=L.textures,ie=L.width,Me=L.height,oe=i.COLOR_BUFFER_BIT,_e=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(L),se=b.length>1;if(se)for(let ye=0;ye<b.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ye=0;ye<b.length;ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[ye]);let g=n.get(b[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,g,0)}i.blitFramebuffer(0,0,ie,Me,0,0,ie,Me,oe,i.NEAREST),c===!0&&(tt.length=0,tt.push(i.COLOR_ATTACHMENT0+ye),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&tt.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let ye=0;ye<b.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,be.__webglColorRenderbuffer[ye]);let g=n.get(b[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,g,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Et(L){return Math.min(s.maxSamples,L.samples)}function Ve(L){let b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(L){let b=a.render.frame;d.get(L)!==b&&(d.set(L,b),L.update())}function je(L,b){let ie=L.colorSpace,Me=L.format,oe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ie!==pr&&ie!==wi&&(yt.getTransfer(ie)===Rt?(Me!==Kn||oe!==xn)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",ie)),b}function it(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=ce,this.resetTextureUnits=G,this.getTextureUnits=de,this.setTextureUnits=Re,this.setTexture2D=Y,this.setTexture2DArray=ee,this.setTexture3D=we,this.setTextureCube=O,this.rebindTextures=nt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Ve,this.dispose=W}function Mg(i,e){function t(n,s=wi){let r,a=yt.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===so)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zl)return i.BYTE;if(n===Jl)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===no)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===Ql)return i.ALPHA;if(n===jl)return i.RGB;if(n===Kn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===Nr)return i.RED;if(n===ro)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===ao)return i.RG_INTEGER;if(n===oo)return i.RGBA_INTEGER;if(n===Ur||n===Fr||n===Or||n===Br)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lo||n===co||n===uo||n===ho)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fo||n===po||n===mo||n===go||n===vo||n===zr||n===xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fo||n===po)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===go)return r.COMPRESSED_R11_EAC;if(n===vo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zr)return r.COMPRESSED_RG11_EAC;if(n===xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===yo||n===Mo||n===bo||n===So||n===wo||n===To||n===Eo||n===Ao||n===Ro||n===Co||n===Po||n===Io||n===Lo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===So)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===To)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ao)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ro)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Co)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Po)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Io)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Do||n===No||n===Uo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Do)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fo||n===Oo||n===kr||n===Bo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sg=`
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

}`,_c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $t({vertexShader:bg,fragmentShader:Sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yc=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,h=null,d=null,u=null,o=null,v=null,_=null,y=typeof XRWebGLBinding<"u",m=new _c,p={},M=t.getContextAttributes(),E=null,x=null,T=[],S=[],f=new ft,A=null,D=null,P=new rn;P.viewport=new Dt;let V=new rn;V.viewport=new Dt;let k=[P,V],F=new eo,q=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Y=T[Z];return Y===void 0&&(Y=new Ys,T[Z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(Z){let Y=T[Z];return Y===void 0&&(Y=new Ys,T[Z]=Y),Y.getGripSpace()},this.getHand=function(Z){let Y=T[Z];return Y===void 0&&(Y=new Ys,T[Z]=Y),Y.getHandSpace()};function Q(Z){let Y=S.indexOf(Z.inputSource);if(Y===-1)return;let ee=T[Y];ee!==void 0&&(ee.update(Z.inputSource,Z.frame,h||a),ee.dispatchEvent({type:Z.type,data:Z.inputSource}))}function C(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",H);for(let Z=0;Z<T.length;Z++){let Y=S[Z];Y!==null&&(S[Z]=null,T[Z].disconnect(Y))}q=null,W=null,m.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(E),v=null,o=null,u=null,s=null,x=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(f.width,f.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return o!==null?o:v},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",C),s.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,we=null,O=null;M.depth&&(O=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=M.stencil?li:si,we=M.stencil?ps:In);let ne={colorFormat:t.RGBA8,depthFormat:O,scaleFactor:r};u=this.getBinding(),o=u.createProjectionLayer(ne),s.updateRenderState({layers:[o]}),e.setPixelRatio(1),e.setSize(o.textureWidth,o.textureHeight,!1),x=new ln(o.textureWidth,o.textureHeight,{format:Kn,type:xn,depthTexture:new $n(o.textureWidth,o.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:o.ignoreDepthValues===!1,resolveStencilBuffer:o.ignoreDepthValues===!1,storeMultisampledDepthBuffer:o.ignoreDepthValues===!1,storeMultisampledStencilBuffer:o.ignoreDepthValues===!1})}else{let ee={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),x=new ln(v.framebufferWidth,v.framebufferHeight,{format:Kn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(l),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Z){for(let Y=0;Y<Z.removed.length;Y++){let ee=Z.removed[Y],we=S.indexOf(ee);we>=0&&(S[we]=null,T[we].disconnect(ee))}for(let Y=0;Y<Z.added.length;Y++){let ee=Z.added[Y],we=S.indexOf(ee);if(we===-1){for(let ne=0;ne<T.length;ne++)if(ne>=S.length){S.push(ee),we=ne;break}else if(S[ne]===null){S[ne]=ee,we=ne;break}if(we===-1)break}let O=T[we];O&&O.connect(ee)}}function $(Z,Y){Y===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Y.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Y=Z.near,ee=Z.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(ee=m.depthFar)),F.near=V.near=P.near=Y,F.far=V.far=P.far=ee,(q!==F.near||W!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),q=F.near,W=F.far),F.layers.mask=Z.layers.mask|6,P.layers.mask=F.layers.mask&-5,V.layers.mask=F.layers.mask&-3;let we=Z.parent,O=F.cameras;$(F,we);for(let ne=0;ne<O.length;ne++)$(O[ne],we);F.projectionMatrix.copy(P.projectionMatrix),F.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),G(Z,F,we)};function G(Z,Y,ee){ee===null?Z.matrix.copy(Y.matrixWorld):(Z.matrix.copy(ee.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Y.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Y.projectionMatrix),Z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Na*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(o===null&&v===null))return c},this.setFoveation=function(Z){c=Z,o!==null&&(o.fixedFoveation=Z),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Z){return p[Z]};let de=null;function Re(Z,Y){if(d=Y.getViewerPose(h||a),_=Y,d!==null){let ee=d.views;v!==null&&(e.setRenderTargetFramebuffer(x,v.framebuffer),e.setRenderTarget(x));let we=!1;ee.length!==F.cameras.length&&(F.cameras.length=0,we=!0);for(let Ce=0;Ce<ee.length;Ce++){let Fe=ee[Ce],re=null;if(v!==null)re=v.getViewport(Fe);else{let Ne=u.getViewSubImage(o,Fe);re=Ne.viewport,Ce===0&&(e.setRenderTargetTextures(x,Ne.colorTexture,Ne.depthStencilTexture),e.setRenderTarget(x))}let he=k[Ce];he===void 0&&(he=new rn,he.layers.enable(Ce),he.viewport=new Dt,k[Ce]=he),he.matrix.fromArray(Fe.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(Fe.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(re.x,re.y,re.width,re.height),Ce===0&&(F.matrix.copy(he.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),we===!0&&F.cameras.push(he)}let O=s.enabledFeatures;if(O&&O.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Ce=u.getDepthInformation(ee[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,s.renderState)}if(O&&O.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Ce=0;Ce<ee.length;Ce++){let Fe=ee[Ce].camera;if(Fe){let re=p[Fe];re||(re=new Sr,p[Fe]=re);let he=u.getCameraImage(Fe);re.sourceTexture=he}}}}for(let ee=0;ee<T.length;ee++){let we=S[ee],O=T[ee];we!==null&&O!==void 0&&O.update(we,Y,h||a)}de&&de(Z,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),_=null}let ce=new ch;ce.setAnimationLoop(Re),this.setAnimationLoop=function(Z){de=Z},this.dispose=function(){}}},wg=new lt,_h=new dt;_h.set(-1,0,0,0,1,0,0,0,1);function Tg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ac(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,E,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),o(m,p),p.isMeshPhysicalMaterial&&v(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?c(m,p,M,E):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),E=M.envMap,x=M.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_h),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function o(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function v(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Eg(i,e,t,n){let s={},r={};function a(M,E){let x=E.program;n.uniformBlockBinding(M,x,s[M.id])}function l(M,E){let x=s[M.id];x===void 0&&(_(M),x=c(M),s[M.id]=x,M.addEventListener("dispose",m));let T=E.program;n.updateUBOMapping(M,T);let S=e.render.frame;r[M.id]!==S&&(h(M),r[M.id]=S)}function c(M){let E=i.createBuffer(),x=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,x,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function h(M){let E=s[M.id],x=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,f=x.length;S<f;S++){let A=x[S];if(Array.isArray(A))for(let D=0,P=A.length;D<P;D++)d(A[D],S,D,T);else d(A,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,E,x,T){if(o(M,E,x,T)===!0){let S=M.__offset,f=M.value;if(Array.isArray(f)){let A=0;for(let D=0;D<f.length;D++){let P=f[D],V=y(P,!0);u(P,M.__data,A),A+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function u(M,E,x){typeof M=="number"||typeof M=="boolean"?E[x]=M:M.isMatrix3?(E[x]=M.elements[0],E[x+1]=M.elements[1],E[x+2]=M.elements[2],E[x+3]=0,E[x+4]=M.elements[3],E[x+5]=M.elements[4],E[x+6]=M.elements[5],E[x+7]=0,E[x+8]=M.elements[6],E[x+9]=M.elements[7],E[x+10]=M.elements[8],E[x+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-x),x):M.toArray(E,x)}function o(M,E,x,T){let S=M.value,f=E+"_"+x;if(Array.isArray(S)){T[f]===void 0&&(T[f]=[]);let A=T[f],D=!1;for(let P=0;P<S.length;P++)v(S[P],A,P)===!0&&(D=!0);return D}return v(S,T,f)}function v(M,E,x){if(E[x]===void 0)return typeof M=="number"||typeof M=="boolean"?E[x]=M:ArrayBuffer.isView(M)?E[x]=M.slice():E[x]=M.clone(),!0;{let T=E[x];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return E[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function _(M){let E=M.uniforms,x=0,T=16;for(let f=0,A=E.length;f<A;f++){let D=Array.isArray(E[f])?E[f]:[E[f]];for(let P=0,V=D.length;P<V;P++){let k=D[P],F=Array.isArray(k.value)?k.value:[k.value],q=Array.isArray(E[f])||Array.isArray(k.value),W=x;for(let C=0,H=F.length;C<H;C++){let $=F[C],G=y($,q),de=x%T,Re=de%G.boundary,ce=de+Re;x+=Re,ce!==0&&T-ce<G.storage&&(x+=T-ce),C===0&&(W=x),x+=G.storage}let Q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Q((x-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let S=x%T;return S>0&&(x+=T-S),M.__size=x,M.__cache={},this}function y(M,E){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(M){let E=M.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:l,dispose:p}}var Ag=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function Rg(){return ci===null&&(ci=new Ba(Ag,16,16,Wi,Dn),ci.name="DFG_LUT",ci.minFilter=an,ci.magFilter=an,ci.wrapS=ni,ci.wrapT=ni,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var qo=class{constructor(e={}){let{canvas:t=Nu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:o=!1,outputBufferType:v=xn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=v,m=new Set([oo,ao,ro]),p=new Set([xn,In,Ks,ps,io,so]),M=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,f=[],A=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,V=!1,k=null,F=null,q=null,W=null;this._outputColorSpace=Zt;let Q=0,C=0,H=null,$=-1,G=null,de=new Dt,Re=new Dt,ce=null,Z=new pt(0),Y=0,ee=t.width,we=t.height,O=1,ne=null,me=null,Ce=new Dt(0,0,ee,we),Fe=new Dt(0,0,ee,we),re=!1,he=new bi,Ne=new za,ae=!1,Se=!1,Oe=new lt,Ye=new le,qe=new Dt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function vt(){return H===null?O:1}let z=n;function tt(R,N){return t.getContext(R,N)}let st,Et,Ve,Pt,je,it,L,b,ie,Me,oe,_e,be,se,fe,ye,g,w,U,j,pe,X,B;try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ge,!1),z===null){let N="webgl2";if(z=tt(N,R),z===null)throw tt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(R){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),ot("WebGLRenderer: "+R.message),R}function Te(){st=new zm(z),st.init(),pe=new Mg(z,st),Et=new Rm(z,st,e,pe),Ve=new _g(z,st),Et.reversedDepthBuffer&&o&&Ve.buffers.depth.setReversed(!0),F=z.createFramebuffer(),q=z.createFramebuffer(),W=z.createFramebuffer(),Pt=new Vm(z),je=new rg,it=new yg(z,st,Ve,je,Et,pe,Pt),L=new Bm(P),b=new kd(z),X=new Em(z,b),ie=new km(z,b,Pt,X),Me=new Wm(z,ie,b,X,Pt),w=new Gm(z,Et,it),fe=new Cm(je),oe=new sg(P,L,st,Et,X,fe),_e=new Tg(P,je),be=new og,se=new fg(st),g=new Tm(P,L,Ve,Me,_,c),ye=new xg(P,Me,Et),B=new Eg(z,Pt,Et,Ve),U=new Am(z,st,Pt),j=new Hm(z,st,Pt),Pt.programs=oe.programs,P.capabilities=Et,P.extensions=st,P.properties=je,P.renderLists=be,P.shadowMap=ye,P.state=Ve,P.info=Pt}y!==xn&&(D=new Xm(y,t.width,t.height,l,s,r));let te=new yc(P,z);this.xr=te,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=st.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=st.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R===void 0||R===O||(O=R,this.setSize(ee,we,!1))},this.getSize=function(R){return R.set(ee,we)},this.setSize=function(R,N,J=!0){if(te.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=R,we=N,t.width=Math.floor(R*O),t.height=Math.floor(N*O),J===!0&&(t.style.width=R+"px",t.style.height=N+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,R,N)},this.getDrawingBufferSize=function(R){return R.set(ee*O,we*O).floor()},this.setDrawingBufferSize=function(R,N,J){ee=R,we=N,O=J,t.width=Math.floor(R*J),t.height=Math.floor(N*J),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,R,N)},this.setEffects=function(R){if(y===xn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let N=0;N<R.length;N++)if(R[N].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(de)},this.getViewport=function(R){return R.copy(Ce)},this.setViewport=function(R,N,J,K){R.isVector4?Ce.set(R.x,R.y,R.z,R.w):Ce.set(R,N,J,K),Ve.viewport(de.copy(Ce).multiplyScalar(vt()).round())},this.getScissor=function(R){return R.copy(Fe)},this.setScissor=function(R,N,J,K){R.isVector4?Fe.set(R.x,R.y,R.z,R.w):Fe.set(R,N,J,K),Ve.scissor(Re.copy(Fe).multiplyScalar(vt()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(R){Ve.setScissorTest(re=R)},this.setOpaqueSort=function(R){ne=R},this.setTransparentSort=function(R){me=R},this.getClearColor=function(R){return R.copy(g.getClearColor())},this.setClearColor=function(){g.setClearColor(...arguments)},this.getClearAlpha=function(){return g.getClearAlpha()},this.setClearAlpha=function(){g.setClearAlpha(...arguments)},this.clear=function(R=!0,N=!0,J=!0){let K=0;if(R){let I=!1;if(H!==null){let ve=H.texture.format;I=m.has(ve)}if(I){let ve=H.texture.type,Ae=p.has(ve),Pe=g.getClearColor(),ze=g.getClearAlpha(),Ge=Pe.r,We=Pe.g,$e=Pe.b;Ae?(M[0]=Ge,M[1]=We,M[2]=$e,M[3]=ze,z.clearBufferuiv(z.COLOR,0,M)):(E[0]=Ge,E[1]=We,E[2]=$e,E[3]=ze,z.clearBufferiv(z.COLOR,0,E))}else K|=z.COLOR_BUFFER_BIT}N&&(K|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),k=R},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),D!==null&&D.dispose(),g.dispose(),be.dispose(),se.dispose(),it.dispose(),je.dispose(),L.dispose(),Me.dispose(),ie.dispose(),X.dispose(),B.dispose(),oe.dispose(),te.dispose(),te.removeEventListener("sessionstart",Mn),te.removeEventListener("sessionend",bn),mi.stop()};function He(R){R.preventDefault(),sc("WebGLRenderer: Context Lost."),V=!0}function Ie(){sc("WebGLRenderer: Context Restored."),V=!1;let R=Pt.autoReset,N=ye.enabled,J=ye.autoUpdate,K=ye.needsUpdate,I=ye.type;Te(),Pt.autoReset=R,ye.enabled=N,ye.autoUpdate=J,ye.needsUpdate=K,ye.type=I}function ge(R){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ke(R){let N=R.target;N.removeEventListener("dispose",Ke),rt(N)}function rt(R){Ot(R),je.remove(R)}function Ot(R){let N=je.get(R).programs;N!==void 0&&(N.forEach(function(J){oe.releaseProgram(J)}),(R.isShaderMaterial||R.isNodeMaterial)&&oe.releaseShaderCache(R))}this.renderBufferDirect=function(R,N,J,K,I,ve){N===null&&(N=ke);let Ae=I.isMesh&&I.matrixWorld.determinantAffine()<0,Pe=xe(R,N,J,K,I);Ve.setMaterial(K,Ae);let ze=J.index,Ge=1;if(K.wireframe===!0){if(ze=ie.getWireframeAttribute(J),ze===void 0)return;Ge=2}let We=J.drawRange,$e=J.attributes.position,Je=We.start*Ge,at=(We.start+We.count)*Ge;ve!==null&&(Je=Math.max(Je,ve.start*Ge),at=Math.min(at,(ve.start+ve.count)*Ge)),ze!==null?(Je=Math.max(Je,0),at=Math.min(at,ze.count)):$e!=null&&(Je=Math.max(Je,0),at=Math.min(at,$e.count));let wt=at-Je;if(wt<0||wt===1/0)return;X.setup(I,K,Pe,J,ze);let gt,Ut=U;if(ze!==null&&(gt=b.get(ze),Ut=j,Ut.setIndex(gt)),I.isMesh)K.wireframe===!0?(Ve.setLineWidth(K.wireframeLinewidth*vt()),Ut.setMode(z.LINES)):Ut.setMode(z.TRIANGLES);else if(I.isLine){let cn=K.linewidth;cn===void 0&&(cn=1),Ve.setLineWidth(cn*vt()),I.isLineSegments?Ut.setMode(z.LINES):I.isLineLoop?Ut.setMode(z.LINE_LOOP):Ut.setMode(z.LINE_STRIP)}else I.isPoints?Ut.setMode(z.POINTS):I.isSprite&&Ut.setMode(z.TRIANGLES);if(I.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Ut.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let cn=I._multiDrawStarts,Qe=I._multiDrawCounts,gn=I._multiDrawCount,At=ze?b.get(ze).bytesPerElement:1,Qi=je.get(K).currentProgram.getUniforms();for(let un=0;un<gn;un++)Qi.setValue(z,"_gl_DrawID",un),Ut.render(cn[un]/At,Qe[un])}else if(I.isInstancedMesh)Ut.renderInstances(Je,wt,I.count);else if(J.isInstancedBufferGeometry){let cn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Qe=Math.min(J.instanceCount,cn);Ut.renderInstances(Je,wt,Qe)}else Ut.render(Je,wt)};function _n(R,N,J,K){k!==null&&R.isNodeMaterial&&k.setObject(K,R),ae===!0&&fe.setState(R,J,!1),R.transparent===!0&&R.side===It&&R.forceSinglePass===!1?(R.side=nn,R.needsUpdate=!0,Ki(R,N,K),R.side=oi,R.needsUpdate=!0,Ki(R,N,K),R.side=It):Ki(R,N,K)}this.compile=function(R,N,J=null){J===null&&(J=R),k!==null&&k.renderStart(R,N,J),S=se.get(J),S.init(N),A.push(S),J.traverseVisible(function(I){I.isLight&&I.layers.test(N.layers)&&(S.pushLight(I),I.castShadow&&S.pushShadow(I))}),R!==J&&R.traverseVisible(function(I){I.isLight&&I.layers.test(N.layers)&&(S.pushLight(I),I.castShadow&&S.pushShadow(I))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),Se=this.localClippingEnabled,ae=fe.init(this.clippingPlanes,Se),ae===!0&&fe.setGlobalState(this.clippingPlanes,N),k!==null&&ye.render(S.state.shadowsArray,J,N);let K=new Set;return R.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let ve=I.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){let Pe=ve[Ae];_n(Pe,J,N,I),K.add(Pe)}else _n(ve,J,N,I),K.add(ve)}),S=A.pop(),k!==null&&k.renderEnd(),K},this.compileAsync=function(R,N,J=null){let K=this.compile(R,N,J);return new Promise(I=>{function ve(){if(K.forEach(function(Ae){let ze=je.get(Ae).currentProgram;(ze===void 0||ze.isReady())&&K.delete(Ae)}),K.size===0){I(R);return}setTimeout(ve,10)}st.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let yn=null;function kt(R){yn&&yn(R)}function Mn(){mi.stop()}function bn(){mi.start()}let mi=new ch;mi.setAnimationLoop(kt),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(R){yn=R,te.setAnimationLoop(R),R===null?mi.stop():mi.start()},te.addEventListener("sessionstart",Mn),te.addEventListener("sessionend",bn),this.render=function(R,N){if(N!==void 0&&N.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;k!==null&&k.renderStart(R,N);let J=te.enabled===!0&&te.isPresenting===!0,K=D!==null&&(H===null||J)&&D.begin(P,H);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(N),N=te.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,N,H),S=se.get(R,A.length),S.init(N),S.state.textureUnits=it.getTextureUnits(),A.push(S),Oe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ne.setFromArrayCamera(N):he.setFromProjectionMatrix(Oe,On,N.reversedDepth),Se=this.localClippingEnabled,ae=fe.init(this.clippingPlanes,Se),T=be.get(R,f.length),T.init(),f.push(T),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Ae=P.xr.getDepthSensingMesh();Ae!==null&&ws(Ae,N,-1/0,P.sortObjects)}ws(R,N,0,P.sortObjects),T.finish(),k!==null&&k.updateLights(S.state.lightsArray),P.sortObjects===!0&&T.sort(ne,me),nt=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,nt&&g.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),ae===!0&&fe.beginShadows();let I=S.state.shadowsArray;if(ye.render(I,R,N),ae===!0&&fe.endShadows(),(K&&D.hasRenderPass())===!1){let Ae=T.opaque,Pe=T.transmissive;if(S.setupLights(),N.isArrayCamera){let ze=N.cameras;if(Pe.length>0)for(let Ge=0,We=ze.length;Ge<We;Ge++){let $e=ze[Ge];Ts(Ae,Pe,R,$e)}nt&&g.render(R);for(let Ge=0,We=ze.length;Ge<We;Ge++){let $e=ze[Ge];lr(T,R,$e,$e.viewport)}}else Pe.length>0&&Ts(Ae,Pe,R,N),nt&&g.render(R),lr(T,R,N)}H!==null&&C===0&&(it.updateMultisampleRenderTarget(H),it.updateRenderTargetMipmap(H)),K&&D.end(P),R.isScene===!0&&R.onAfterRender(P,R,N),X.resetDefaultState(),$=-1,G=null,A.pop(),A.length>0?(S=A[A.length-1],it.setTextureUnits(S.state.textureUnits),ae===!0&&fe.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,f.pop(),f.length>0?T=f[f.length-1]:T=null,k!==null&&k.renderEnd()};function ws(R,N,J,K){if(R.visible===!1)return;if(R.layers.test(N.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(N);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Ae=N.isArrayCamera?Ne:he;if(!R.frustumCulled||R.intersectsFrustum(Ae)){K&&qe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Oe);let Pe=Me.update(R),ze=R.material;ze.visible&&T.push(R,Pe,ze,J,qe.z,null,N)}}else if(R.isMesh||R.isLine||R.isPoints){let Ae=N.isArrayCamera?Ne:he;if(!R.frustumCulled||R.intersectsFrustum(Ae)){let Pe=Me.update(R),ze=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),qe.copy(R.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),qe.copy(Pe.boundingSphere.center)),qe.applyMatrix4(R.matrixWorld).applyMatrix4(Oe)),Array.isArray(ze)){let Ge=Pe.groups;for(let We=0,$e=Ge.length;We<$e;We++){let Je=Ge[We],at=ze[Je.materialIndex];at&&at.visible&&T.push(R,Pe,at,J,qe.z,Je,N)}}else ze.visible&&T.push(R,Pe,ze,J,qe.z,null,N)}}}let ve=R.children;for(let Ae=0,Pe=ve.length;Ae<Pe;Ae++)ws(ve[Ae],N,J,K)}function lr(R,N,J,K){let{opaque:I,transmissive:ve,transparent:Ae}=R;S.setupLightsView(J),ae===!0&&fe.setGlobalState(P.clippingPlanes,J),K&&Ve.viewport(de.copy(K)),I.length>0&&$i(I,N,J),ve.length>0&&$i(ve,N,J),Ae.length>0&&$i(Ae,N,J),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function Ts(R,N,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[K.id]===void 0){let Je=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[K.id]=new ln(1,1,{generateMipmaps:!0,type:Je?Dn:xn,minFilter:fs,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let ve=S.state.transmissionRenderTarget[K.id],Ae=K.viewport||de;ve.setSize(Ae.z*P.transmissionResolutionScale,Ae.w*P.transmissionResolutionScale);let Pe=P.getRenderTarget(),ze=P.getActiveCubeFace(),Ge=P.getActiveMipmapLevel();P.setRenderTarget(ve),P.getClearColor(Z),Y=P.getClearAlpha(),Y<1&&P.setClearColor(16777215,.5),P.clear(),nt&&g.render(J);let We=P.toneMapping;P.toneMapping=kn;let $e=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),S.setupLightsView(K),ae===!0&&fe.setGlobalState(P.clippingPlanes,K),$i(R,J,K),it.updateMultisampleRenderTarget(ve),it.updateRenderTargetMipmap(ve),st.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let at=0,wt=N.length;at<wt;at++){let gt=N[at],{object:Ut,geometry:cn,material:Qe,group:gn}=gt;if(Qe.side===It&&Ut.layers.test(K.layers)){let At=Qe.side;Qe.side=nn,Qe.needsUpdate=!0,Es(Ut,J,K,cn,Qe,gn),Qe.side=At,Qe.needsUpdate=!0,Je=!0}}Je===!0&&(it.updateMultisampleRenderTarget(ve),it.updateRenderTargetMipmap(ve))}P.setRenderTarget(Pe,ze,Ge),P.setClearColor(Z,Y),$e!==void 0&&(K.viewport=$e),P.toneMapping=We}function $i(R,N,J){let K=N.isScene===!0?N.overrideMaterial:null;for(let I=0,ve=R.length;I<ve;I++){let Ae=R[I],{object:Pe,geometry:ze,group:Ge}=Ae,We=Ae.material;We.allowOverride===!0&&K!==null&&(We=K),Pe.layers.test(J.layers)&&Es(Pe,N,J,ze,We,Ge)}}function Es(R,N,J,K,I,ve){k!==null&&I.isNodeMaterial&&k.setObject(R,I),R.onBeforeRender(P,N,J,K,I,ve),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),I.onBeforeRender(P,N,J,K,R,ve),I.transparent===!0&&I.side===It&&I.forceSinglePass===!1?(I.side=nn,I.needsUpdate=!0,P.renderBufferDirect(J,N,K,I,R,ve),I.side=oi,I.needsUpdate=!0,P.renderBufferDirect(J,N,K,I,R,ve),I.side=It):P.renderBufferDirect(J,N,K,I,R,ve),R.onAfterRender(P,N,J,K,I,ve)}function $r(R){let N=0;for(let J of R)J.texture!==null&&N++;return N}function Ki(R,N,J){N.isScene!==!0&&(N=ke);let K=je.get(R),I=S.state.lights,ve=S.state.shadowsArray,Ae=I.state.version,Pe=oe.getParameters(R,I.state,ve,N,J,S.state.lightProbeGridArray),ze=oe.getProgramCacheKey(Pe),Ge=K.programs;K.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?N.environment:null,K.fog=N.fog;let We=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;K.envMap=L.get(R.envMap||K.environment,We),K.envMapRotation=K.environment!==null&&R.envMap===null?N.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",Ke),Ge=new Map,K.programs=Ge,K.programVariants=new Map);let $e=Ge.get(ze);if($e!==void 0){if(K.currentProgram===$e&&K.lightsStateVersion===Ae)return As(R,Pe),$e}else Pe.uniforms=oe.getUniforms(R),k!==null&&R.isNodeMaterial&&k.build(R,J,Pe),R.onBeforeCompile(Pe,P),$e=oe.acquireProgram(Pe,ze),Ge.set(ze,$e),K.uniforms=Pe.uniforms;let Je=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Je.clippingPlanes=fe.uniform),As(R,Pe),K.needsLights=Be(R),K.lightsStateVersion=Ae,K.needsLights&&(Je.ambientLightColor.value=I.state.ambient,Je.sunLights.value=I.state.sun,Je.sunLightShadows.value=I.state.sunShadow,Je.directionalLights.value=I.state.directional,Je.directionalLightShadows.value=I.state.directionalShadow,Je.spotLights.value=I.state.spot,Je.spotLightShadows.value=I.state.spotShadow,Je.rectAreaLights.value=I.state.rectArea,Je.ltc_1.value=I.state.rectAreaLTC1,Je.ltc_2.value=I.state.rectAreaLTC2,Je.pointLights.value=I.state.point,Je.pointLightShadows.value=I.state.pointShadow,Je.hemisphereLights.value=I.state.hemi,Je.sunShadowMatrix.value=I.state.sunShadowMatrix,Je.sunShadowCascade.value=I.state.sunShadowCascade,Je.directionalShadowMatrix.value=I.state.directionalShadowMatrix,Je.spotLightMatrix.value=I.state.spotLightMatrix,Je.spotLightMap.value=I.state.spotLightMap,Je.pointShadowMatrix.value=I.state.pointShadowMatrix),K.numLightProbeGrids=$r(S.state.lightProbeGridArray),K.currentProgram=$e,K.uniformsList=null,$e}function nl(R,N,J,K,I){let ve=je.get(R),Ae=ve.currentProgram.id+","+K+","+I,Pe=ve.programVariants.get(Ae);return Pe===void 0?(Pe=Ki(R,N,J),ve.programVariants.set(Ae,Pe)):(ve.currentProgram=Pe,ve.uniformsList=null,ve.outputColorSpace=K,ve.toneMapping=I),Pe}function Pi(R){if(R.uniformsList===null){let N=R.currentProgram.getUniforms();R.uniformsList=Qs.seqWithValue(N.seq,R.uniforms)}return R.uniformsList}function As(R,N){let J=je.get(R);J.outputColorSpace=N.outputColorSpace,J.batching=N.batching,J.batchingColor=N.batchingColor,J.instancing=N.instancing,J.instancingColor=N.instancingColor,J.instancingMorph=N.instancingMorph,J.skinning=N.skinning,J.morphTargets=N.morphTargets,J.morphNormals=N.morphNormals,J.morphColors=N.morphColors,J.morphTargetsCount=N.morphTargetsCount,J.numClippingPlanes=N.numClippingPlanes,J.numIntersection=N.numClipIntersection,J.vertexAlphas=N.vertexAlphas,J.vertexTangents=N.vertexTangents,J.toneMapping=N.toneMapping}function xe(R,N,J,K,I){N.isScene!==!0&&(N=ke),it.resetTextureUnits();let ve=N.fog,Ae=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?N.environment:null,Pe=H===null?P.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:yt.workingColorSpace,ze=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ge=L.get(K.envMap||Ae,ze),We=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,$e=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Je=!!J.morphAttributes.position,at=!!J.morphAttributes.normal,wt=!!J.morphAttributes.color,gt=kn;K.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(gt=P.toneMapping);let Ut=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,cn=Ut!==void 0?Ut.length:0,Qe=je.get(K),gn=S.state.lights;if(ae===!0&&(Se===!0||R!==G)){let Bt=R===G&&K.id===$;fe.setState(K,R,Bt)}let At=!1,Qi=!1;K.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==gn.state.version||I.isBatchedMesh&&Qe.batching===!1||!I.isBatchedMesh&&Qe.batching===!0||I.isBatchedMesh&&Qe.batchingColor===!0&&I._colorsTexture===null||I.isBatchedMesh&&Qe.batchingColor===!1&&I._colorsTexture!==null||I.isInstancedMesh&&Qe.instancing===!1||!I.isInstancedMesh&&Qe.instancing===!0||I.isSkinnedMesh&&Qe.skinning===!1||!I.isSkinnedMesh&&Qe.skinning===!0||I.isInstancedMesh&&Qe.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Qe.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Qe.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Qe.instancingMorph===!1&&I.morphTexture!==null||Qe.envMap!==Ge||K.fog===!0&&Qe.fog!==ve||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==fe.numPlanes||Qe.numIntersection!==fe.numIntersection)||Qe.vertexAlphas!==We||Qe.vertexTangents!==$e||Qe.morphTargets!==Je||Qe.morphNormals!==at||Qe.morphColors!==wt||Qe.morphTargetsCount!==cn||Qe.numLightProbeGrids!==$r(S.state.lightProbeGridArray)?At=!0:(Qe.outputColorSpace!==Pe||Qe.toneMapping!==gt)&&(Qi=!0):(At=!0,Qe.__version=K.version);let un=Qe.currentProgram;(At===!0||Qi===!0)&&(un=Qi===!0?nl(K,N,I,Pe,gt):Ki(K,N,I),k&&K.isNodeMaterial&&k.onUpdateProgram(K,un,Qe));let Kr=!1,Ii=!1,ji=!1,St=un.getUniforms(),en=Qe.uniforms;if(Ve.useProgram(un.program)&&(Kr=!0,Ii=!0,ji=!0),K.id!==$&&($=K.id,Ii=!0),Kr||G!==R){Ve.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),St.setValue(z,"projectionMatrix",R.projectionMatrix),St.setValue(z,"viewMatrix",R.matrixWorldInverse);let Jt=St.map.cameraPosition;Jt!==void 0&&Jt.setValue(z,Ye.setFromMatrixPosition(R.matrixWorld)),Et.logarithmicDepthBuffer&&St.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&St.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),G!==R&&(G=R,Ii=!0,ji=!0)}if(Qe.needsLights&&(gn.state.sunShadowMap.length>0&&St.setValue(z,"sunShadowMap",gn.state.sunShadowMap,it),gn.state.directionalShadowMap.length>0&&St.setValue(z,"directionalShadowMap",gn.state.directionalShadowMap,it),gn.state.spotShadowMap.length>0&&St.setValue(z,"spotShadowMap",gn.state.spotShadowMap,it),gn.state.pointShadowMap.length>0&&St.setValue(z,"pointShadowMap",gn.state.pointShadowMap,it)),I.isSkinnedMesh){St.setOptional(z,I,"bindMatrix"),St.setOptional(z,I,"bindMatrixInverse");let Bt=I.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),St.setValue(z,"boneTexture",Bt.boneTexture,it))}I.isBatchedMesh&&(St.setOptional(z,I,"batchingTexture"),St.setValue(z,"batchingTexture",I._matricesTexture,it),St.setOptional(z,I,"batchingIdTexture"),St.setValue(z,"batchingIdTexture",I._indirectTexture,it),St.setOptional(z,I,"batchingColorTexture"),I._colorsTexture!==null&&St.setValue(z,"batchingColorTexture",I._colorsTexture,it));let Wn=J.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&w.update(I,J,un),(Ii||Qe.receiveShadow!==I.receiveShadow)&&(Qe.receiveShadow=I.receiveShadow,St.setValue(z,"receiveShadow",I.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&N.environment!==null&&(en.envMapIntensity.value=N.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Rg()),Ii){if(St.setValue(z,"toneMappingExposure",P.toneMappingExposure),Qe.needsLights&&De(en,ji),ve&&K.fog===!0&&_e.refreshFogUniforms(en,ve),_e.refreshMaterialUniforms(en,K,O,we,S.state.transmissionRenderTarget[R.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){let Bt=x,Jt=0;for(let jn of S.state.lightProbeGridArray)jn.texture!==null&&(Bt.textures[Jt]=jn.texture,Bt.min[Jt]=jn.boundingBox.min,Bt.max[Jt]=jn.boundingBox.max,Bt.resolution[Jt]=jn.resolution,Bt.intensity[Jt]=jn.intensity,Jt++);for(let jn in Bt)Bt[jn].length=Jt;en.probesSH.value=Bt.textures,en.probesMin.value=Bt.min,en.probesMax.value=Bt.max,en.probesResolution.value=Bt.resolution,en.probesIntensity.value=Bt.intensity}Qs.upload(z,Pi(Qe),en,it)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Qs.upload(z,Pi(Qe),en,it),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&St.setValue(z,"center",I.center),St.setValue(z,"modelViewMatrix",I.modelViewMatrix),St.setValue(z,"normalMatrix",I.normalMatrix),St.setValue(z,"modelMatrix",I.matrixWorld),K.uniformsGroups!==void 0){let Bt=K.uniformsGroups;for(let Jt=0,jn=Bt.length;Jt<jn;Jt++){let Pc=Bt[Jt];B.update(Pc,un),B.bind(Pc,un)}}return un}function De(R,N){R.ambientLightColor.needsUpdate=N,R.sunLights.needsUpdate=N,R.sunLightShadows.needsUpdate=N,R.directionalLights.needsUpdate=N,R.directionalLightShadows.needsUpdate=N,R.pointLights.needsUpdate=N,R.pointLightShadows.needsUpdate=N,R.spotLights.needsUpdate=N,R.spotLightShadows.needsUpdate=N,R.rectAreaLights.needsUpdate=N,R.hemisphereLights.needsUpdate=N}function Be(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,N,J){let K=je.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),je.get(R.texture).__webglTexture=N,je.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,N){let J=je.get(R);J.__webglFramebuffer=N,J.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(R,N=0,J=0){H=R,Q=N,C=J;let K=null,I=!1,ve=!1;if(R){let Pe=je.get(R);if(Pe.__useDefaultFramebuffer!==void 0){Ve.bindFramebuffer(z.FRAMEBUFFER,Pe.__webglFramebuffer),de.copy(R.viewport),Re.copy(R.scissor),ce=R.scissorTest,Ve.viewport(de),Ve.scissor(Re),Ve.setScissorTest(ce),$=-1;return}else if(Pe.__webglFramebuffer===void 0)it.setupRenderTarget(R);else if(Pe.__hasExternalTextures)it.rebindTextures(R,je.get(R.texture).__webglTexture,je.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let We=R.depthTexture;if(Pe.__boundDepthTexture!==We){if(We!==null&&je.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(R)}}let ze=R.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(ve=!0);let Ge=je.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[N])?K=Ge[N][J]:K=Ge[N],I=!0):R.samples>0&&it.useMultisampledRTT(R)===!1?K=je.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?K=Ge[J]:K=Ge,de.copy(R.viewport),Re.copy(R.scissor),ce=R.scissorTest}else de.copy(Ce).multiplyScalar(O).round(),Re.copy(Fe).multiplyScalar(O).round(),ce=re;if(J!==0&&(K=F),Ve.bindFramebuffer(z.FRAMEBUFFER,K)&&Ve.drawBuffers(R,K),Ve.viewport(de),Ve.scissor(Re),Ve.setScissorTest(ce),I){let Pe=je.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+N,Pe.__webglTexture,J)}else if(ve){let Pe=N;for(let ze=0;ze<R.textures.length;ze++){let Ge=je.get(R.textures[ze]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+ze,Ge.__webglTexture,J,Pe)}}else if(R!==null&&J!==0){let Pe=je.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pe.__webglTexture,J)}$=-1};function et(R){let N=je.get(R);return(N.__readFormat!==R.format||N.__readType!==R.type)&&(N.__readFormat=R.format,N.__readType=R.type,N.__formatReadable=Et.textureFormatReadable(R.format),N.__typeReadable=Et.textureTypeReadable(R.type)),N}this.readRenderTargetPixels=function(R,N,J,K,I,ve,Ae,Pe=0){if(!(R&&R.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=je.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(ze=ze[Ae]),Array.isArray(ze)&&(ze=ze[0]),ze){let Ge=Ve.getBoundFramebuffer(z.READ_FRAMEBUFFER);Ve.bindFramebuffer(z.READ_FRAMEBUFFER,ze);try{let We=R.textures[Pe],$e=We.format,Je=We.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe);let at=et(We);if(at.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=R.width-K&&J>=0&&J<=R.height-I&&z.readPixels(N,J,K,I,pe.convert($e),pe.convert(Je),ve)}finally{Ve.bindFramebuffer(z.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,N,J,K,I,ve,Ae,Pe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=je.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(ze=ze[Ae]),Array.isArray(ze)&&(ze=ze[0]),ze)if(N>=0&&N<=R.width-K&&J>=0&&J<=R.height-I){let Ge=Ve.getBoundFramebuffer(z.READ_FRAMEBUFFER);Ve.bindFramebuffer(z.READ_FRAMEBUFFER,ze);let We=R.textures[Pe],$e=We.format,Je=We.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe);let at=et(We);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,wt),z.bufferData(z.PIXEL_PACK_BUFFER,ve.byteLength,z.STREAM_READ),z.readPixels(N,J,K,I,pe.convert($e),pe.convert(Je),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Ve.bindFramebuffer(z.READ_FRAMEBUFFER,Ge);let gt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Fu(z,gt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,wt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ve),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(wt),z.deleteSync(gt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,N=null,J=0){let K=Math.pow(2,-J),I=Math.floor(R.image.width*K),ve=Math.floor(R.image.height*K),Ae=N!==null?N.x:0,Pe=N!==null?N.y:0;it.setTexture2D(R,0),Ve.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Ae,Pe,I,ve),Ve.unbindTexture()},this.copyTextureToTexture=function(R,N,J=null,K=null,I=0,ve=0){let Ae,Pe,ze,Ge,We,$e,Je,at,wt,gt=R.isCompressedTexture?R.mipmaps[ve]:R.image;if(J!==null)Ae=J.max.x-J.min.x,Pe=J.max.y-J.min.y,ze=J.isBox3?J.max.z-J.min.z:1,Ge=J.min.x,We=J.min.y,$e=J.isBox3?J.min.z:0;else{let St=Math.pow(2,-I);Ae=Math.floor(R.width*St),Pe=Math.floor(R.height*St),R.isDataArrayTexture?ze=gt.depth:R.isData3DTexture?ze=Math.floor(gt.depth*St):ze=1,Ge=0,We=0,$e=0}K!==null?(Je=K.x,at=K.y,wt=K.z):(Je=0,at=0,wt=0);let Ut=pe.convert(N.format),cn=pe.convert(N.type),Qe;N.isData3DTexture?(it.setTexture3D(N,0),Qe=z.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(it.setTexture2DArray(N,0),Qe=z.TEXTURE_2D_ARRAY):(it.setTexture2D(N,0),Qe=z.TEXTURE_2D),Ve.activeTexture(z.TEXTURE0),Ve.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,N.flipY),Ve.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Ve.pixelStorei(z.UNPACK_ALIGNMENT,N.unpackAlignment);let gn=Ve.getParameter(z.UNPACK_ROW_LENGTH),At=Ve.getParameter(z.UNPACK_IMAGE_HEIGHT),Qi=Ve.getParameter(z.UNPACK_SKIP_PIXELS),un=Ve.getParameter(z.UNPACK_SKIP_ROWS),Kr=Ve.getParameter(z.UNPACK_SKIP_IMAGES);Ve.pixelStorei(z.UNPACK_ROW_LENGTH,gt.width),Ve.pixelStorei(z.UNPACK_IMAGE_HEIGHT,gt.height),Ve.pixelStorei(z.UNPACK_SKIP_PIXELS,Ge),Ve.pixelStorei(z.UNPACK_SKIP_ROWS,We),Ve.pixelStorei(z.UNPACK_SKIP_IMAGES,$e);let Ii=R.isDataArrayTexture||R.isData3DTexture,ji=N.isDataArrayTexture||N.isData3DTexture;if(R.isDepthTexture){let St=je.get(R),en=je.get(N),Wn=je.get(St.__renderTarget),Bt=je.get(en.__renderTarget);Ve.bindFramebuffer(z.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Jt=0;Jt<ze;Jt++)Ii&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,je.get(R).__webglTexture,I,$e+Jt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,je.get(N).__webglTexture,ve,wt+Jt)),z.blitFramebuffer(Ge,We,Ge+Ae,We+Pe,Je,at,Je+Ae,at+Pe,z.DEPTH_BUFFER_BIT,z.NEAREST);Ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(I!==0||R.isRenderTargetTexture||je.has(R)){let St=je.get(R),en=je.get(N);Ve.bindFramebuffer(z.READ_FRAMEBUFFER,q),Ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,W);for(let Wn=0;Wn<ze;Wn++)Ii?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.__webglTexture,I,$e+Wn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,I),ji?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,en.__webglTexture,ve,wt+Wn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,en.__webglTexture,ve),I!==0?z.blitFramebuffer(Ge,We,Ge+Ae,We+Pe,Je,at,Je+Ae,at+Pe,z.COLOR_BUFFER_BIT,z.NEAREST):ji?z.copyTexSubImage3D(Qe,ve,Je,at,wt+Wn,Ge,We,Ae,Pe):z.copyTexSubImage2D(Qe,ve,Je,at,Ge,We,Ae,Pe);Ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ji?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(Qe,ve,Je,at,wt,Ae,Pe,ze,Ut,cn,gt.data):N.isCompressedArrayTexture?z.compressedTexSubImage3D(Qe,ve,Je,at,wt,gt.width,gt.height,ze,Ut,gt.data):z.texSubImage3D(Qe,ve,Je,at,wt,Ae,Pe,ze,Ut,cn,gt):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ve,Je,at,Ae,Pe,Ut,cn,gt.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ve,Je,at,gt.width,gt.height,Ut,gt.data):z.texSubImage2D(z.TEXTURE_2D,ve,Je,at,Ae,Pe,Ut,cn,gt);Ve.pixelStorei(z.UNPACK_ROW_LENGTH,gn),Ve.pixelStorei(z.UNPACK_IMAGE_HEIGHT,At),Ve.pixelStorei(z.UNPACK_SKIP_PIXELS,Qi),Ve.pixelStorei(z.UNPACK_SKIP_ROWS,un),Ve.pixelStorei(z.UNPACK_SKIP_IMAGES,Kr),ve===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&z.generateMipmap(Qe),Ve.unbindTexture()},this.initRenderTarget=function(R){je.get(R).__webglFramebuffer===void 0&&it.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?it.setTextureCube(R,0):R.isData3DTexture?it.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?it.setTexture2DArray(R,0):it.setTexture2D(R,0),Ve.unbindTexture()},this.resetState=function(){Q=0,C=0,H=null,Ve.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var yh=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;mt.common+=`
`+yh;mt.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var ue=(i=0,e=0,t=0)=>new le(i,e,t),Le=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),xt=(i,e,t)=>i+(e-i)*t,Ee=(i=0,e=1)=>i+Math.random()*(e-i),jt=(i,e)=>1-Math.exp(-i*e),qt=/OculusBrowser|Quest|Pico/i.test(navigator.userAgent),Ht=!qt&&matchMedia("(pointer: coarse)").matches,tr=!qt&&!Ht,Cg={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},Mh={},nr=async i=>{let e=await fetch("assets/"+i);if(!e.ok)throw Error(i);return e},Zo=async(i="shapes.bin")=>{let e=await nr(i),t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=4+n+(4-n%4)%4;for(let a in s)Mh[a]={...s[a],buf:t,start:r}},qr=(i,e)=>{let t=Mh[i],n=t[e];return new Cg[n[0]](t.buf,t.start+n[1],n[2])},Ti=(i,e)=>{let t=e?new zn:new Ct;return t.setAttribute("position",new Lt(qr(i,"pos"),3)),t.setAttribute("nor",new Lt(qr(i,"nor"),4,!0)),t.setAttribute("mat",new Lt(qr(i,"mat"),4,!0)),t.setAttribute("uv",new Lt(qr(i,"uv"),2)),t.setIndex(new Lt(qr(i,"idx"),1)),t},wn=async(i,{srgb:e=!0,repeat:t=!1,size:n=0,aniso:s=8}={})=>{let r=await(await nr(i)).blob(),a={colorSpaceConversion:"none",premultiplyAlpha:"none"};n&&Object.assign(a,{resizeWidth:n[0]||n,resizeHeight:n[1]||n,resizeQuality:"high"});let l=new on(await createImageBitmap(r,a));return l.flipY=!1,e&&(l.colorSpace=Zt),t&&(l.wrapS=l.wrapT=Gs),l.anisotropy=s,l.needsUpdate=!0,l},Ei=ue(-.5,.52,.36).normalize(),Hn={uSun:{value:Ei},uO:{value:ue()},uT:{value:0},uWhite:{value:0},uGlow:{value:new pt(0,0,0)}},Pg=`uniform vec3 uSun,uO,uGlow; uniform float uT,uWhite;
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
`,Tt=(i,e,t,n={})=>new $t({side:n.side??oi,transparent:!!n.blend,depthWrite:n.write??!n.blend,depthTest:n.test??!0,blending:n.blend||pn,...n.blend===vn?{blendSrc:Ir,blendDst:$s,blendSrcAlpha:Ir,blendDstAlpha:$s}:{},uniforms:{...Hn,...n.u},vertexShader:`uniform vec3 uO; uniform float uT; varying vec3 vP; ${i} ${n.vdef||""} void main(){ ${e} gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); ${n.vend||""} }`,fragmentShader:`${n.prec||""}${Pg} varying vec3 vP; ${i}
#include <common>
${n.def||""}
void main(){ vec3 c=vec3(0.); float al=1.; ${t} gl_FragColor=vec4(c,al);
${n.data?"":"#include <colorspace_fragment>"}
${n.end||""} }`}),qi=(i,e)=>{let t=new zn,n=new fn(1,1),s={g:t};t.index=n.index,t.setAttribute("position",n.attributes.position);for(let[r,a]of Object.entries(e))s[r]=new tn(new Float32Array(i*a),a),s[r].setUsage(Nn),t.setAttribute(r,s[r]);return t.instanceCount=0,s},Xi="gl_FragColor.rgb*=gl_FragColor.a;";var Ai=ue(3226,8,3533),Ig=1500;async function bh(i,e,t){let n=await(await nr("land.bin")).arrayBuffer(),s=new Int16Array(n,0,257*257),r=new Int16Array(n,257*257*2,16641),a=24576,l=98304;e();let c=(Y,ee,we,O,ne)=>{let me=Le((O/we+.5)*(ee-1),0,ee-1.001),Ce=Le((ne/we+.5)*(ee-1),0,ee-1.001),Fe=Math.floor(me),re=Math.floor(Ce),he=me-Fe,Ne=Ce-re,ae=re*ee+Fe;return((Y[ae]*(1-he)+Y[ae+1]*he)*(1-Ne)+(Y[ae+ee]*(1-he)+Y[ae+ee+1]*he)*Ne)/10},h=(Y,ee)=>Math.abs(Y)<a/2&&Math.abs(ee)<a/2?c(s,257,a,Y,ee):c(r,129,l,Y,ee),d=new ct(new Ar(1,48,32),Tt("","vP=position*100.;","vec3 d=normalize(vP); c=sky(d); float s=dot(d,uSun); c+=vec3(1.,.9,.72)*(smoothstep(.99955,.9998,s)*26.+pow(max(s,0.),900.)*2.2+pow(max(s,0.),120.)*.35); if(d.y>.02){ vec2 q=d.xz/(d.y+.16); float n=ns(vec3(q*vec2(1.1,3.2)+vec2(4.,1.),1.))*.55+ns(vec3(q*vec2(2.7,8.)+7.,4.))*.3+ns(vec3(q*vec2(6.,19.)+3.,2.))*.15; float w=smoothstep(.52,.86,n+.16*ns(vec3(q*.55,9.)))*smoothstep(.03,.3,d.y)*.42; c=mix(c,vec3(1.05,1.05,1.06)+vec3(.5,.35,.2)*pow(max(s,0.),6.),w); } c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:nn,write:!1,data:!tr||t.lightSky,vend:"gl_Position.z=gl_Position.w*.99999;"}));if(d.renderOrder=-4,d.frustumCulled=!1,i.add(d),!tr||t.lightSky){let Y=new gs(1024,{type:Dn}),ee=new Jn,we=new Vi(1,1e3,Y),O=d.material;ee.add(d),we.update(t,ee),i.add(d),O.dispose(),d.material=Tt("","vP=position*100.;","vec3 d=normalize(vP); c=textureCube(uC,d).rgb; float s=dot(d,uSun); c+=vec3(1.,.9,.72)*smoothstep(.99955,.9998,s)*26.; c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:nn,write:!1,vend:"gl_Position.z=gl_Position.w*.99999;",def:"uniform samplerCube uC;",u:{uC:{value:Y.texture}}})}let u=(()=>{let Y=77;return()=>(Y=Y*16807%2147483647)/2147483647})(),o=[],v=(Y,ee,we,O)=>{let ne=Ig+(u()-.5)*180;for(let me=0;me<O;me++){let Ce=u()*6.28,Fe=me?we*(.35+.5*u()):0,re=we*(me?.62+.5*u():1.15);o.push({x:Y+Math.cos(Ce)*Fe,z:ee+Math.sin(Ce)*Fe,y:ne+re*.23,s:re,id:Math.floor(u()*8),m:u()<.5?-1:1})}},_=qt||Ht?52:84;for(let Y=0;Y<_;Y++){let ee=u(),we=xt(-10500,5200,ee)+(u()-.5)*13e3,O=xt(-11200,5600,ee)+(u()-.5)*13e3,ne=Math.abs((we+9200)*.7-(O+9900)*.62);v(we,O,420+u()*780*(ne<700?.55:1),qt?2+Math.floor(u()*2):3+Math.floor(u()*3))}for(let Y=0;Y<(tr?130:70);Y++){let ee=u()*6.28,we=15e3+u()*26e3;v(Math.cos(ee)*we-2e3,Math.sin(ee)*we-2e3,1100+u()*2100,1+(u()<.4))}let y=36e3,m=document.createElement("canvas");m.width=m.height=1024;let p=m.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,1024,1024);for(let Y of o){let ee=(Y.y-60)/Ei.y,we=((Y.x-Ei.x*ee)/y+.5)*1024,O=((Y.z-Ei.z*ee)/y+.5)*1024,ne=Y.s*.4/y*1024,me=p.createRadialGradient(we,O,ne*.25,we,O,ne);me.addColorStop(0,"rgba(0,0,0,.62)"),me.addColorStop(.7,"rgba(0,0,0,.38)"),me.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=me,p.fillRect(we-ne,O-ne,ne*2,ne*2)}let M=new Bi(m);M.flipY=!1;let E=qt||Ht,x=(Y,ee)=>wn("land_"+Y+".webp",{size:ee,aniso:E?4:12}).then(we=>(e(),we)),[T,S,f,A,D,P]=await Promise.all([x("nw",Ht?2048:0),x("se",Ht?2048:0),x("ne",0),x("sw",E?2048:0),x("far",E?1024:0),x("mid",E?2048:0)]),V=`vec3 w=vP+uO; vec3 t=texture2D(uA,vU).rgb; float d=length(vP); float n1=ns(vec3(w.xz*.09,1.)), n2=ns(vec3(w.xz*.41,3.)); float k=1.-smoothstep(400.,3200.,d); t*=1.+k*((n1-.5)*.34+(n2-.5)*.42); float sh=mix(1.,texture2D(uS,w.xz/${y}.+.5).r,step(abs(w.x),${y/2}.)*step(abs(w.z),${y/2}.)); float l=dot(t,vec3(.3,.5,.2)); float water=smoothstep(.0,.03,t.b-t.r*1.1)*smoothstep(.14,.05,l)*uW*.16; { float fo=smoothstep(.0,.03,t.b-t.r*1.05)*smoothstep(.17,.07,l); t=mix(t,vec3(l)*vec3(.62,1.08,.50),fo*.75); } vec3 r=reflect(normalize(vP),vec3(0.,1.,0.)); c=t*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*1.08; c=mix(c,vec3(.02,.05,.07)+sky(r)*(.12+.88*pow(1.-max(r.y,0.),5.))+vec3(5.,4.3,3.2)*pow(max(dot(r,uSun),0.),260.)*sh,water*.8); c=air(c,vP);`,k=(Y,ee,we,O,ne,me,Ce,Fe=1)=>{let re=[],he=[],Ne=[];for(let Oe=0;Oe<=ne;Oe++)for(let Ye=0;Ye<=ne;Ye++){let qe=ee+Ye/ne*O,ke=we+Oe/ne*O;re.push(qe,me(qe,ke),ke),he.push(Ye/ne,Oe/ne)}for(let Oe=0;Oe<ne;Oe++)for(let Ye=0;Ye<ne;Ye++){let qe=ee+(Ye+.5)/ne*O,ke=we+(Oe+.5)/ne*O;if(Ce&&Math.abs(qe)<Ce&&Math.abs(ke)<Ce)continue;let nt=Oe*(ne+1)+Ye;Ne.push(nt,nt+ne+1,nt+1,nt+1,nt+ne+1,nt+ne+2)}let ae=new Ct;ae.setAttribute("position",new ht(re,3)),ae.setAttribute("uv",new ht(he,2)),ae.setIndex(Ne);let Se=new ct(ae,Tt("varying vec2 vU;","vP=position-uO; vU=uv;",V,{def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:Y},uS:{value:M},uW:{value:Fe}},vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*1.1,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}));return Se.frustumCulled=!1,Se.renderOrder=-5,Se.box=[ue(ee+O/2,60,we+O/2),O*.72],i.add(Se),Se},F=a/2,q=E?48:96,W=[k(T,-F,-F,F,q,h),k(f,0,-F,F,q,h),k(A,-F,0,F,q,h),k(S,0,0,F,q,h),k(P,-a,-a,a*2,64,(Y,ee)=>h(Y,ee)-(Math.abs(Y)<=F+10&&Math.abs(ee)<=F+10?4:0),F,0),k(D,-l/2,-l/2,l,64,(Y,ee)=>h(Y,ee)-(Math.abs(Y)<=a+10&&Math.abs(ee)<=a+10?9:0),a,0)],[Q,C]=await Promise.all([wn("clouds_a.webp",{srgb:!1}),wn("clouds_b.webp",{srgb:!1})]);e();let H=qi(o.length,{iP:4,iD:2}),$=new ct(H.g,Tt("varying vec2 vU,vS; varying vec3 vL; varying float vA;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); vP=q+(r*position.x+o*position.y)*iP.w; vec2 u=position.xy*vec2(iD.y,-1.)*.985+.5; vU=(vec2(mod(iD.x,4.),floor(iD.x/4.))+u)/vec2(4.,2.); vL=vec3(dot(uSun,r)*iD.y,dot(uSun,o),dot(uSun,f)); float d=length(q); vA=smoothstep(iP.w*.10,iP.w*.55,d);","vec4 a=texture2D(uA,vU); al=a.a*vA; if(al<.006) discard; vec3 b=texture2D(uB,vU).rgb; vec3 w=vL*vL; float s=w.x*(vL.x>0.?a.r:a.g)+w.y*(vL.y>0.?a.b:b.r)+w.z*(vL.z>0.?b.g:b.b); vec3 d=normalize(vP); float fw=pow(max(dot(d,uSun),0.),6.); c=vec3(1.62,1.46,1.24)*s*(1.+fw*.8*(1.-a.a))+vec3(.30,.38,.52)*(a.b*.75+.25)+vec3(.13,.14,.11)*b.r; c=air(c,vP);",{blend:vn,vdef:"attribute vec4 iP; attribute vec2 iD; uniform vec3 uSun;",def:"uniform sampler2D uA,uB;",u:{uA:{value:Q},uB:{value:C}},end:Xi}));$.frustumCulled=!1,$.renderOrder=2,i.add($);let G=0,de=new bi,Re=new lt,ce=new Oi,Z={h,C:o,skin:V,shade:M,photo2(){let ne=Object.assign(document.createElement("canvas"),{width:720,height:720}),me=ne.getContext("2d"),Ce=(ae,Se)=>[(ae- -6200)/10600*720,(Se-700)/10600*720],Fe=F/10600*720;for(let[ae,Se,Oe]of[[A,-F,0],[S,0,0]])me.drawImage(ae.image,...Ce(Se,Oe),Fe+1,Fe+1);me.globalCompositeOperation="saturation",me.fillStyle="#777",me.globalAlpha=.75,me.fillRect(0,0,720,720),me.globalAlpha=.55,me.globalCompositeOperation="soft-light",me.fillStyle="#ffe9b8",me.fillRect(0,0,720,720),me.globalAlpha=.26,me.globalCompositeOperation="screen",me.fillStyle="#e8d6a8",me.fillRect(0,0,720,720),me.globalAlpha=1,me.globalCompositeOperation="source-over";let re=[[-3700,6190],[-3157,6096],[-2550,6319],[1160,6266],[2172,5461],[2870,4895]].map(ae=>Ce(...ae));me.strokeStyle="#c3240f",me.lineWidth=9,me.lineCap="round",me.setLineDash([24,17]),me.beginPath(),re.forEach((ae,Se)=>Se?me.lineTo(...ae):me.moveTo(...ae)),me.stroke(),me.setLineDash([]);let he=re[0],Ne=re[5];me.lineWidth=10,me.beginPath(),me.ellipse(Ne[0]+14,Ne[1]-12,40,36,.3,.2,6.6),me.stroke(),me.fillStyle="#c3240f";for(let ae=0;ae<4;ae++)me.fillRect(he[0]-26-ae*36,he[1]-15-(ae===0?8:0),30,30+(ae===0?8:0));return{c:ne,a:[he[0]-20,he[1]],b:Ne,N:720}},share:1,clouds:$,photo(){let ne=Object.assign(document.createElement("canvas"),{width:720,height:720}),me=ne.getContext("2d"),Ce=(Ne,ae)=>[(Ne- -11200)/17200*720,(ae- -11600)/17200*720],Fe=F/17200*720;for(let[Ne,ae,Se]of[[T,-F,-F],[f,0,-F],[A,-F,0],[S,0,0]])me.drawImage(Ne.image,...Ce(ae,Se),Fe+1,Fe+1);me.globalCompositeOperation="saturation",me.fillStyle="#777",me.globalAlpha=.75,me.fillRect(0,0,720,720),me.globalAlpha=.55,me.globalCompositeOperation="soft-light",me.fillStyle="#ffe9b8",me.fillRect(0,0,720,720),me.globalAlpha=.26,me.globalCompositeOperation="screen",me.fillStyle="#e8d6a8",me.fillRect(0,0,720,720),me.globalAlpha=1,me.globalCompositeOperation="source-over";let re=Ce(-9200,-9900),he=Ce(Ai.x,Ai.z);return me.strokeStyle="#c3240f",me.lineWidth=9,me.lineCap="round",me.setLineDash([26,20]),me.beginPath(),me.moveTo(...re),me.lineTo(he[0]-40,he[1]-43),me.stroke(),me.setLineDash([]),me.lineWidth=10,me.beginPath(),me.ellipse(he[0],he[1],50,44,.3,.2,6.6),me.stroke(),me.save(),me.translate(re[0]+30,re[1]+32),me.rotate(Math.atan2(he[1]-re[1],he[0]-re[0])),me.fillStyle="#c3240f",me.fillRect(-9,-48,18,96),me.fillRect(-44,-8,84,16),me.fillRect(-46,-20,13,40),me.restore(),{c:ne,a:re,b:he,N:720}},inside(Y){let ee=0;for(let we of o){let O=Y.x-we.x,ne=Y.z-we.z,me=we.s*.33;if(Math.abs(O)>me||Math.abs(ne)>me)continue;let Ce=(Y.y-we.y+we.s*.02)*1.35,Fe=Math.hypot(O,Ce,ne)/me;Fe<1&&(ee=Math.max(ee,Math.min(1,(1-Fe)*2.6)))}return ee},update(Y,ee,we){Re.multiplyMatrices(we.projectionMatrix,we.matrixWorldInverse),de.setFromProjectionMatrix(Re);for(let ne of W)ce.center.copy(ne.box[0]).sub(ee),ce.radius=ne.box[1],ne.visible=we.isXR?!0:de.intersectsSphere(ce);if(d.position.set(0,0,0),G-- >0)return;G=6;for(let ne of o)ne.d=(ne.x-ee.x)**2+(ne.y-ee.y)**2+(ne.z-ee.z)**2;o.sort((ne,me)=>me.d-ne.d);let O=0;for(let ne of o)Z.share<1&&(ne.id*37+Math.round(ne.s))%100>Z.share*100||(H.iP.setXYZW(O,ne.x,ne.y,ne.z,ne.s),H.iD.setXY(O++,ne.id,ne.m));H.g.instanceCount=O,H.iP.needsUpdate=H.iD.needsUpdate=!0}};return Z}var _t={loco:{car:!0,name:"\u05D4\u05E7\u05D8\u05E8",len:28.4,span:15,mid:[0,3,-3],hits:[[0,2.9,-4.4,1.6,2,9.3,"body"],[0,2.4,9.3,1.75,2,4.7,"body"]]},box:{car:!0,len:13,span:7,mid:[0,2.7,0],hits:[[0,2.5,0,1.75,2.2,6.1,"body"]]},fuel:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.7,0,1.6,2,6.1,"body"]]},flat:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.5,0,1.9,2,6.1,"body"]]},flak:{car:!0,len:13,span:7,mid:[0,3,0],hits:[[0,2.5,0,1.8,2.2,6.1,"body"]]},p51:{props:[[0,-.2,-2.91,1.42]],eye:[0,.52,.7],name:"\u05DE\u05D5\u05E1\u05D8\u05E0\u05D2 P-51",max:190,roll:1.75,turn:.92,hull:100,rockets:6,guns:[[-2.45,-.95,-1.2],[-2.2,-.95,-1.2],[2.2,-.95,-1.2],[2.45,-.95,-1.2]],note:"\u05D4\u05DE\u05D4\u05D9\u05E8 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#16181a"},spit:{props:[[0,2.03,-4.33,1.55]],eye:[0,2.72,.02],name:"\u05E1\u05E4\u05D9\u05D8\u05E4\u05D9\u05D9\u05E8",max:172,roll:2.25,turn:1.12,hull:85,rockets:4,guns:[[-2.1,-.95,-2.2],[2.1,-.95,-2.2],[-3.1,-.9,-1.4],[3.1,-.9,-1.4]],note:"\u05D4\u05D6\u05E8\u05D9\u05D6 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#1a1613"},f6f:{props:[[0,2.43,-3.68,1.98]],eye:[0,3.6,.16],name:"\u05D4\u05DC\u05E7\u05D8 F6F",max:160,roll:1.5,turn:.86,hull:150,rockets:8,guns:[[-2.6,-1.35,-1.4],[-2.3,-1.35,-1.4],[2.3,-1.35,-1.4],[2.6,-1.35,-1.4]],note:"\u05D4\u05D7\u05D6\u05E7 \u05D1\u05D9\u05D5\u05EA\u05E8, 8 \u05E8\u05E7\u05D8\u05D5\u05EA",blade:"#121314"},fw:{props:[[0,.19,-2.55,1.65]],eng:[[0,.2,-2]],span:5.25,len:[-2.6,5],hits:[[0,.35,.9,.75,.85,3.6,"body"],[0,-.1,-.2,5.1,.4,1.1,"wing"]],mid:[0,.2,.5],hp:28},bf:{props:[[0,1.87,-3.47,1.5]],eng:[[0,1.9,-2.6]],span:4.96,len:[-3.8,4.9],hits:[[0,2,.2,.7,.85,4,"body"],[0,1.65,-.7,4.9,.4,1.1,"wing"]],mid:[0,1.9,0],hp:24},he:{props:[[-2.71,-.46,-7.72,1.68],[2.63,-.46,-7.72,1.68]],eng:[[-2.7,-.4,-6],[2.65,-.4,-6]],span:11.3,len:[-8.8,8.2],hits:[[-2.7,-.4,-5.6,.95,.95,2.1,"e0"],[2.65,-.4,-5.6,.95,.95,2.1,"e1"],[0,.5,0,1.05,1.35,8.3,"body"],[-6.2,.1,-3.6,5.2,.5,1.9,"w0"],[6.2,.1,-3.6,5.2,.5,1.9,"w1"]],mid:[0,.2,0],guns:[[0,2.1,-.4],[0,-1.3,0]]},ju:{props:[[-2.69,-.2,-5.98,1.84],[2.69,-.2,-5.98,1.84]],eng:[[-2.7,-.1,-4.6],[2.7,-.1,-4.6]],span:10,len:[-6.7,7.8],hits:[[-2.7,-.15,-4,.95,.95,2.2,"e0"],[2.7,-.15,-4,.95,.95,2.2,"e1"],[0,.3,.5,1,1.2,7.2,"body"],[-5.8,.2,-1.6,4.6,.5,2,"w0"],[5.8,.2,-1.6,4.6,.5,2,"w1"]],mid:[0,.2,0],guns:[[0,1.4,-3],[0,-1,-3]]}},Jo=i=>`vec4 q=texture2D(uA,vU); vec3 t=q.rgb; vec3 n=normalize(gl_FrontFacing?vN:-vN); float g=vM.y, n1=ns(vL*3.1), n2=ns(vL*vec3(21.,21.,7.)); t*=.90+.2*n1; t=mix(t,t*.72,smoothstep(.62,.9,n2)*.5); float soot=vD.y*smoothstep(1.4,.2,abs(vS))*(.55+.45*n1); t=mix(t,vec3(.012),clamp(soot,0.,.93)); float bright=dot(t,vec3(.33)); ${i?"float olive=smoothstep(.25,.5,vD.w+uUp)*smoothstep(.42,.36,abs(vL.x))*step(vL.z,uZ); t=mix(t,vec3(.062,.068,.034)*(.75+.5*n1),olive*.96);":""} float ro=mix(${i?".42,.55":".40,.52"},n2); vec3 f0=vec3(.045)+t*smoothstep(.45,.75,bright)*.25; if(g>.5){ t=vec3(.02,.03,.035); ro=.08; f0=vec3(.16); } c=lit(vP,n,t,ro,f0,vA,1.)+vec3(1.,.8,.5)*vD.z; ${i?"":"c=air(c,vP);"}`;async function Sh(i,e){let t=Object.keys(_t).filter(M=>!_t[M].car),n={},s={};await Promise.all(t.map(async M=>{n[M]=await wn(M+".webp",{size:qt&&M in{p51:1,spit:1,f6f:1}?1024:0}),e()}));let r="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; float part=floor(mat.x*255.+.5); vM=vec2(part,mat.y); vD=dm; vS=uE.y>.5?min(abs(position.x-uE.x),abs(position.x+uE.x))+max(0.,uE.z-position.z)*.2:position.x*1.5;",a="float br=floor(dm.x+.5); bool off=dm.w>.5?abs(part-dm.w)>.5:((part>.5&&part<1.5&&mod(br,2.)>.5)||(part>1.5&&br>1.5)); if(off) gl_Position=vec4(2.,2.,2.,0.);",l={};for(let M of t){let E=_t[M],x={uA:{value:n[M]},uE:{value:ue(E.eng?.length===2?2.7:0,E.eng?.length===2?1:0,E.eng?.[0][2]||0)}};l[M]=["","_low"].map(T=>{let S=Ti(M+T,!0),f=14,A={};for(let P of["r0","r1","r2","dm"])A[P]=new tn(new Float32Array(f*4),4),A[P].setUsage(Nn),S.setAttribute(P,A[P]);S.instanceCount=0;let D=new ct(S,Tt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",r,Jo(!1),{side:It,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm; uniform vec3 uE;",def:"uniform sampler2D uA;",u:x,vend:a}));return D.frustumCulled=!1,D.renderOrder=-6,i.add(D),{g:S,t:A,m:D,n:0,N:f}})}let c=qi(48,{r0:4,r1:4,r2:4,col:4}),h=new ct(c.g,Tt("varying vec2 vU; varying vec4 vC;","mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position*2.,1.)).xyz; vU=position.xy*2.; vC=col;","float r=length(vU); if(r>1.||r<.07) discard; float a=atan(vU.y,vU.x); float b=.5+.5*cos(a*3.+vC.w); float w=mix(.075,.26,pow(b,3.)*(.5+.5*sin(uT*2.1+vC.w))); w*=smoothstep(1.,.96,r)*(.55+.45*smoothstep(.95,.2,r)); vec3 v=normalize(vP); c=mix(vC.rgb,vec3(.85,.62,.06),smoothstep(.90,.92,r)); c=c*(vec3(.5,.6,.75)+SC*.5)+SC*.35*pow(abs(sin(a+uT*.7)),40.)*.35; al=w; c=air(c,vP);",{blend:pn,side:It,vdef:"attribute vec4 r0,r1,r2,col;"}));h.frustumCulled=!1,h.renderOrder=4,i.add(h);let d=0,u=new lt,o=ue(1,1,1),v=ue(),_=new lt,y=(M,E,x)=>{let T=x.elements;M.r0.setXYZW(E,T[0],T[4],T[8],T[12]),M.r1.setXYZW(E,T[1],T[5],T[9],T[13]),M.r2.setXYZW(E,T[2],T[6],T[10],T[14])},m=new pt("#1a1a1a"),p={};for(let M of["p51","spit","f6f"]){let E=new ct(Ti(M+"_own"),Tt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=vec4(0.,uSoot*smoothstep(1.2,-2.5,position.z),0.,nor.y); vS=position.x*.8;",Jo(!0),{vdef:"attribute vec4 nor,mat; uniform float uSoot;",def:"uniform sampler2D uA; uniform float uUp,uZ;",u:{uA:{value:n[M]},uSoot:{value:0},uUp:{value:0},uZ:{value:M==="p51"?0:-99}}}));E.frustumCulled=!1,E.visible=!1,E.matrixAutoUpdate=!1,E.renderOrder=-19,i.add(E),p[M]=E}return{own:p,map:n,photos(M){let E={},S=new ln(640,380,{samples:4}),f=new Jn,A=new rn(17,640/380,1,200),D=new Uint8Array(640*380*4),P=new pt,V=M.getClearAlpha();M.getClearColor(P);let k=ue(),F=new bt().setFromEuler(new Sn(.85,-2.45,.12,"YXZ")),q=Hn.uO.value.clone();Hn.uO.value.set(0,0,0);for(let W of["p51","spit","f6f"]){let Q=ue(..._t[W].props[0].slice(0,2),.8).applyQuaternion(F);this.begin(),this.put(W,ue(0,0,W==="f6f"?-29:-26).sub(Q),F,k,{fine:!0}),this.end();let C=[l[W][0].m,h];for(let de of C)f.add(de);M.setRenderTarget(S),M.setClearColor(0,0),M.clear(),M.render(f,A),M.readRenderTargetPixels(S,0,0,640,380,D);for(let de of C)i.add(de);let H=Object.assign(document.createElement("canvas"),{width:640,height:380}),$=H.getContext("2d"),G=$.createImageData(640,380);for(let de=0;de<380;de++)G.data.set(D.subarray((379-de)*640*4,(380-de)*640*4),de*640*4);for(let de=0;de<G.data.length;de++)de%4<3&&(G.data[de]=255*(G.data[de]/255)**.72);$.putImageData(G,0,0),E[W]=H}return M.setRenderTarget(null),M.setClearColor(P,V),Hn.uO.value.copy(q),S.dispose(),E},begin(){for(let M in l)for(let E of l[M])E.n=0;d=0},put(M,E,x,T,S={}){v.copy(E).sub(T);let f=v.length(),A=l[M][f<(qt?260:480)||S.fine?0:1];A.n>=A.N||(u.compose(v,x,o),y(A.t,A.n,u),A.t.dm.setXYZW(A.n++,S.broken||0,S.soot||0,S.flash||0,S.only||0),S.only||_t[M].props.forEach((D,P)=>{S.dead?.[P]||d>=48||(_.makeScale(D[3],D[3],D[3]).setPosition(D[0],D[1],D[2]).premultiply(u),y(c,d,_),c.col.setXYZW(d++,.03,.03,.03,(E.x*.01+P*2)%6))}))},spin(M,E){let x=_t[M].props[0];_.makeScale(x[3],x[3],x[3]).setPosition(x[0],x[1],x[2]-.02).premultiply(E),d<48&&(y(c,d,_),c.col.setXYZW(d++,.02,.02,.02,1))},end(){for(let M in l)for(let E of l[M]){E.g.instanceCount=E.n,E.m.visible=E.n>0;for(let x in E.t)E.t[x].needsUpdate=!0}c.g.instanceCount=d;for(let M of["r0","r1","r2","col"])c[M].needsUpdate=!0}}}var Yi=(i,e,t="")=>i.font=`${t} ${e}px Secular, sans-serif`,Lg=()=>{let i=document.createElement("canvas");i.width=i.height=2048;let e=i.getContext("2d"),t=512;e.fillStyle="#0b0c0d",e.fillRect(0,0,2048,2048),e.textAlign="center",e.textBaseline="middle";let n="#dfe6c4",s=(a,l)=>{let c=a%4*t+t/2,h=Math.floor(a/4)*t+t/2;e.save(),e.translate(c,h);let d=e.createRadialGradient(0,-60,30,0,0,260);d.addColorStop(0,"#1b1d1f"),d.addColorStop(1,"#0a0b0c"),e.fillStyle=d,e.beginPath(),e.arc(0,0,254,0,7),e.fill();let{a0:u=-135,a1:o=135,n:v=10,sub:_=5,from:y=0,by:m=1,size:p=52,bands:M=[],name:E="",unit:x=""}=l;for(let[T,S,f]of M){e.strokeStyle=f,e.lineWidth=14,e.beginPath();let A=D=>(u+(o-u)*D-90)*Math.PI/180;e.arc(0,0,238,A(T),A(S)),e.stroke()}e.strokeStyle=n;for(let T=0;T<=v*_&&!(l.full&&T===v*_);T++){let S=(u+(o-u)*T/(v*_))*Math.PI/180,f=T%_===0;e.lineWidth=f?9:4,e.beginPath(),e.moveTo(Math.sin(S)*244,-Math.cos(S)*244),e.lineTo(Math.sin(S)*(f?204:222),-Math.cos(S)*(f?204:222)),e.stroke(),f&&!(l.skip&&T/_%2)&&(e.fillStyle=n,Yi(e,p),e.fillText(String(Math.round((y+m*T/_)*10)/10),Math.sin(S)*160,-Math.cos(S)*160+4))}e.fillStyle="#b8bda5",Yi(e,32),e.fillText(E,0,l.ny??78),Yi(e,25),e.fillText(x,0,(l.ny??78)+36),l.more?.(),e.restore()};s(0,{a0:-150,a1:150,n:8,from:0,by:100,size:46,name:"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",unit:"\u05E7\u05DE\u05F4\u05E9",bands:[[.75,1,"#a5281c"],[.2,.6,"#3f7d46"]]}),s(1,{a0:0,a1:360,n:10,sub:5,full:1,name:"\u05D2\u05D5\u05D1\u05D4",unit:"\xD7100 \u05DE\u05F3",ny:66}),s(3,{a0:-170,a1:170,n:8,sub:4,from:-40,by:10,size:40,name:"\u05D8\u05D9\u05E4\u05D5\u05E1",unit:"\u05DE\u05F3 \u05DC\u05E9\u05E0\u05D9\u05D9\u05D4",ny:56}),s(4,{a0:-40,a1:40,n:2,sub:2,from:0,by:0,size:1,name:"",more(){e.fillStyle="#d9dcc8",e.strokeStyle="#d9dcc8",e.lineWidth=6,e.strokeRect(-120,96,240,50),Yi(e,40),e.fillText("L",-170,-60),e.fillText("R",170,-60),Yi(e,28),e.fillText("\u05E4\u05E0\u05D9\u05D9\u05D4",0,30)}}),s(6,{n:6,from:10,by:10,name:"\u05DC\u05D7\u05E5",unit:"\u05D0\u05D9\u05E0\u05E5\u05F3",bands:[[.55,.8,"#3f7d46"],[.9,1,"#a5281c"]]}),s(7,{n:5,from:0,by:10,name:"\u05E1\u05DC\u05F4\u05D3",unit:"\xD7100",bands:[[.4,.6,"#3f7d46"]]}),s(8,{n:4,from:0,by:40,size:62,name:"\u05DE\u05D9\u05DD",unit:"\xB0C",bands:[[.6,.78,"#3f7d46"],[.85,1,"#a5281c"]]}),s(9,{n:4,from:0,by:25,size:62,name:"\u05E9\u05DE\u05DF",unit:"",bands:[[.5,.8,"#3f7d46"]]}),s(10,{n:4,sub:2,from:0,by:25,size:62,name:"\u05D3\u05DC\u05E7",unit:"%"}),s(11,{a0:0,a1:360,n:12,full:1,skip:1,size:58,name:"",unit:""});{e.save(),e.translate(t*1.5,t*1.5),e.fillStyle="#101214",e.beginPath(),e.arc(0,0,254,0,7),e.fill(),e.strokeStyle=e.fillStyle=n;for(let a=0;a<72;a++){let l=a*5*Math.PI/180;e.save(),e.rotate(l),e.lineWidth=a%2?4:7,e.beginPath(),e.moveTo(0,-244),e.lineTo(0,a%2?-226:-212),e.stroke(),a%6===0&&(Yi(e,a%18?46:66),e.fillText(["N","3","6","E","12","15","S","21","24","W","30","33"][a/6],0,-172)),e.restore()}e.restore()}["GUNS","SIGHT","PITOT","FUEL","LIGHTS","RADIO","PUMP","ROCKETS"].forEach((a,l)=>{e.fillStyle="#111",e.fillRect(1024+l%4*256,1536+Math.floor(l/4)*64,256,64),e.fillStyle="#d6d2bd",Yi(e,44),e.fillText(a,1152+l%4*256,1570+Math.floor(l/4)*64)}),["THROTTLE","ELECTRIC"].forEach((a,l)=>{let c=1024+l*512;e.fillStyle="#16171a",e.fillRect(c,1664,512,128),e.strokeStyle="#8d897d",e.lineWidth=5,e.strokeRect(c+12,1676,488,104),e.fillStyle="#d6d2bd",Yi(e,62),e.fillText(a,c+256,1732)});let r=new Bi(i);return r.flipY=!1,r.colorSpace=Zt,r.anisotropy=8,r},ir=(i,e,t,n={})=>{let s=Object.assign(document.createElement("canvas"),{width:t,height:Math.round(t*e/i)}),r=s.getContext("2d"),a=new Bi(s);a.colorSpace=Zt,a.anisotropy=8;let l=new ct(new fn(i,e),new $t({transparent:!0,depthTest:n.test??!1,depthWrite:!1,uniforms:{t:{value:a},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float a; varying vec2 u; void main(){ vec4 c=texture2D(t,u); c.rgb=mix(c.rgb*12.92,1.055*pow(c.rgb,vec3(.41667))-.055,step(.0031308,c.rgb)); gl_FragColor=vec4(c.rgb,c.a*a); }"})),c="";return l.draw=(h,d)=>{h=String(h),h!==c&&(c=h,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,s.width,s.height),r.direction="rtl",r.textAlign="center",r.textBaseline="middle",d(r,s.width,s.height),a.needsUpdate=!0)},l.cv=s,l},$o={p51:{in:"#5d6a3c",out:"#aeb2ae"},spit:{in:"#6d7f68",out:"#54452f"},f6f:{in:"#4d5b3a",out:"#22344a"}};async function wh(i,e){let t=new Cn;t.matrixAutoUpdate=!1,i.add(t);let n=Lg(),s=qt?1024:2048,r=new ln(s,s,{depthBuffer:!0,format:Nr,type:xn});r.depthTexture=new $n(s,s,In),r.depthTexture.compareFunction=Hr,r.depthTexture.magFilter=r.depthTexture.minFilter=an;let a={uM:{value:new lt},uSh:{value:r.depthTexture},uShM:{value:new lt},uF:{value:n},uN:{value:Array.from({length:12},()=>new ft)},uAtt:{value:new ft},uIn:{value:new pt($o.p51.in)},uOut:{value:new pt($o.p51.out)},uFlash:{value:0},uWarn:{value:new ft}},l="varying vec3 vN,vL; varying vec2 vU; varying vec4 vM; varying float vA;",c="vec4 l=modelMatrix*vec4(position,1.); vL=l.xyz; vP=(uM*l).xyz; vN=mat3(uM)*mat3(modelMatrix)*nor.xyz; vU=uv; vM=mat; vA=nor.w;",h=`vec3 n=normalize(gl_FrontFacing?vN:-vN); float k=floor(vM.a*255.+.5); vec3 t=vM.rgb*vM.rgb; float ro=.6; vec3 f0=vec3(.035); float g1=ns(vL*17.), g2=ns(vL*90.), g3=${qt?"fract(sin(dot(floor(vL.xy*420.),vec2(12.9,78.2)))*43758.5)*.4+.3":"ns(vL*420.)"};
    if(k==5.) { t=uIn*(.86+.24*g1); ro=.62; } if(k==7.) { t=uOut*(.8+.24*g1); ro=.5; }
    if(k==0.||k==5.||k==7.){ float w=smoothstep(.70,.86,g2*.55+g1*.5)*.75; t=mix(t,vec3(.34,.34,.32),w); ro=mix(ro,.36,w); f0=mix(f0,vec3(.4),w); t*=.93+.12*g3; }
    if(k==1.){ ${qt?"n=normalize(n+(vec3(g2,g3,g1)-.5)*.2);":"n=normalize(n+(vec3(ns(vL*900.),ns(vL*900.+7.),ns(vL*900.+13.))-.5)*.35);"} t*=.85+.4*g2; ro=.55; f0=vec3(.04); } if(k==2.){ f0=t*.85; t*=.25; ro=.30+.2*g2; } if(k==3.){ t*=.7+.55*g1*g2+.2*g3; ro=.5+.2*g1; }
    vec3 em=vec3(0.); if(k==6.){ float on=vM.r>vM.g?uWarn.x:uWarn.y; em=t*on*4.; ro=.15; }
    vec4 q=uShM*vec4(vL,1.); vec3 s=q.xyz*.5+.5; float nl=dot(n,uSun), sh=1.; if(s.x>.001&&s.x<.999&&s.y>.001&&s.y<.999&&s.z<1.){ float b=.0016+.0022*(1.-clamp(nl,0.,1.)), e=${(1.1/(qt?1024:2048)).toFixed(6)}; sh=(texture(uSh,vec3(s.xy+vec2(-e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(-e,e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,e),s.z-b)))*.25; }
    if(k==4.){ vec2 u2=vU; vec2 cell=floor(vU*4.); float id=cell.y*4.+cell.x; vec2 p=(fract(vU*4.)*2.-1.)*vec2(1.,-1.); float r=length(p); vec3 lum=vec3(.86,.88,.72);
      if(cell.y<2.5){ if(id==5.){ float a=-uN[5].x, cs=cos(a), sn=sin(a); vec2 w=mat2(cs,sn,-sn,cs)*p; u2=(cell+(w*vec2(1.,-1.)*.5+.5))*.25; } t=textureGrad(uF,u2,dFdx(vU),dFdy(vU)).rgb;
        if(id==2.){ float cs=cos(uAtt.y), sn=sin(uAtt.y); vec2 w=mat2(cs,-sn,sn,cs)*p; float y=w.y+uAtt.x*.95; float aa=fwidth(y); t=mix(vec3(.13,.075,.035),vec3(.10,.24,.42),smoothstep(-aa,aa,y)); t=mix(t,lum,smoothstep(.016+aa,.016,abs(y))); for(int i=-2;i<3;i++) if(i!=0) t=mix(t,lum,smoothstep(.01+aa,.01,abs(y-float(i)*.22))*step(abs(w.x),.24)); t=mix(t,vec3(1.,.72,.1),smoothstep(.03,.02,abs(p.y))*step(.12,abs(p.x))*step(abs(p.x),.55)); t=mix(t,vec3(1.,.72,.1),smoothstep(.055,.045,r)); t*=smoothstep(1.,.93,r); }
        else { vec2 N; for(int i=0;i<12;i++) if(float(i)==id) N=uN[i]; float aa=fwidth(p.x)*1.2; if(id==5.){ t=mix(t,vec3(1.,.72,.1),smoothstep(.03+aa,.03,abs(p.x))*step(.35,p.y)); } else { vec2 d=vec2(sin(N.x),cos(N.x)); float al2=dot(p,d), w=abs(dot(p,vec2(d.y,-d.x))); float wd=mix(.055,.014,clamp(al2/.86,0.,1.)); if(id==1.||id==11.){ vec2 e=vec2(sin(N.y),cos(N.y)); float a2=dot(p,e), w2=abs(dot(p,vec2(e.y,-e.x))); t=mix(t,lum,smoothstep(.07+aa,.07,w2)*step(0.,a2)*step(a2,.5)); } float nd=smoothstep(wd+aa,wd,w)*step(-.2,al2)*step(al2,.88); t*=1.-.5*smoothstep(wd*2.+.05,wd,abs(dot(p-vec2(.03,-.04),vec2(d.y,-d.x))))*step(-.2,al2)*step(al2,.88); t=mix(t,lum,nd); t=mix(t,vec3(.02),smoothstep(.095+aa,.095,r)); if(id==4.){ vec2 bq=p-vec2(N.y,-.47+N.y*N.y*.3); t=mix(t,vec3(.03),smoothstep(.09,.08,length(bq))); t+=.3*smoothstep(.04,.0,length(bq-vec2(-.02,.03))); } } }
        em=t*.10; ro=.06; f0=vec3(.05); t*=.8; } else { t=texture2D(uF,vU).rgb; ro=.5; } }
    c=lit(vP,n,t,ro,f0*(k==4.?1.:vA*vA),vA*.72,sh*smoothstep(-.02,.12,nl))+em+t*vec3(1.,.62,.25)*uFlash*smoothstep(.2,-.9,vL.z)*max(0.,n.y*.5+.6)*1.6; c=mix(c,vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.08,1.,.86),smoothstep(-.34,-.75,vL.y)*(k==5.?.25:.8));`,d=Tt(l,c,h,{side:It,prec:`precision highp sampler2DShadow; uniform sampler2DShadow uSh;
`,vdef:"attribute vec4 nor,mat; uniform mat4 uM;",def:"uniform sampler2D uF; uniform mat4 uShM; uniform vec2 uN[12]; uniform vec2 uAtt,uWarn; uniform vec3 uIn,uOut; uniform float uFlash;",u:a}),u=C=>{let H=new ct(Ti(C),d);return H.frustumCulled=!1,H.visible=!0,H.renderOrder=-20,i.add(H),H},o=u("cab"),v={p51:u("cab_p51"),spit:u("cab_spit"),f6f:u("cab_f6f")},_={a:u("cab_stick"),b:u("cab_spade")},y=u("cab_lever");y.position.set(-.327,-.56,-.36);for(let C in _)_[C].position.set(0,-.93,-.3);let m=new $t({side:It,uniforms:{m:a.uShM},vertexShader:"uniform mat4 m; void main(){ gl_Position=m*modelMatrix*vec4(position,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),p=new Jn,M=[o,v.p51,v.spit,v.f6f,_.a,_.b,y].map(C=>{let H=new ct(C.geometry,m);return H.frustumCulled=!1,H.matrixAutoUpdate=!1,p.add(H),[C,H]}),E=new Zs(-1.05,1.05,1.05,-1.05,.1,4),x=ue(),T=new bt,S=new us,f=new Ct;{let C=[-.13,-.262,-1.06],H=[.13,-.262,-1.06],$=[.13,.165,-.66],G=[-.13,.165,-.66],de=[-.372,-.36,-.5],Re=[.372,-.36,-.5],ce=[-.2,.2,-.5],Z=[.2,.2,-.5],Y=[[C,H,$],[C,$,G],[de,C,G],[de,G,ce],[H,Re,Z],[H,Z,$]];f.setAttribute("position",new ht(Y.flat(2),3)),f.computeVertexNormals()}let A=Array.from({length:6},()=>new Dt(0,0,0,0)),D=new ct(f,Tt("varying vec3 vN,vL;","vL=position; vP=(uM*vec4(position,1.)).xyz; vN=mat3(uM)*normal;","vec3 v=normalize(vP), n=normalize(vN); if(dot(n,v)>0.) n=-n; float s=max(dot(v,uSun),0.); float f=.02+.4*pow(1.-abs(dot(n,v)),4.); float scr=smoothstep(.80,.98,ns(vL*vec3(240.,14.,14.)))*pow(s,3.)*.5+pow(s,24.)*.10*(.6+.8*ns(vL*60.)); c=sky(reflect(v,n))*f+SC*scr*.5; al=f*.5+scr*.10; for(int i=0;i<6;i++){ vec4 h=uH[i]; if(h.w<.5) continue; vec2 q=(vL-h.xyz).xy*vec2(1.,1.35); float r=length(q), a=atan(q.y,q.x); float ray=pow(abs(sin(a*4.5+h.w*7.+sin(r*90.+h.w)*.10)),26.)*smoothstep(.075,.01,r)+pow(abs(sin(a*7.+h.w*3.)),40.)*smoothstep(.045,.01,r); float ring=smoothstep(.0016,.0,abs(r-.020-.004*sin(a*5.+h.w)))*.7; float hole=smoothstep(.0085,.0065,r), rim=smoothstep(.016,.008,r); float k=clamp(ray*.5+ring+rim*.8,0.,1.); c=mix(c,vec3(.75,.85,.95)*(.5+s),k); al=max(al,k*.75); c=mix(c,vec3(.02),hole); al=mix(al,.35,hole); }",{side:It,blend:vn,vdef:"uniform mat4 uM;",def:"uniform vec4 uH[6];",u:{uM:a.uM,uH:{value:A}},end:Xi}));D.frustumCulled=!1,D.renderOrder=8,i.add(D);let P=0,V={uM:a.uM,uI:{value:new lt},uOn:{value:1},uHit:{value:0}},k=new ct(new fn(.118,.135),Tt("varying vec3 vL; varying vec2 vU;","vL=(modelMatrix*vec4(position,1.)).xyz; vP=(uM*vec4(vL,1.)).xyz; vU=uv;","vec3 e=(uI*vec4(cameraPosition,1.)).xyz, d=normalize(vL-e); vec2 q=d.xy/-d.z; float r=length(q), w=fwidth(q.x)*.9+.0004; float a=atan(q.y,q.x); float k=smoothstep(w,0.,abs(r-.052))*step(.18,abs(sin(a*2.)))+smoothstep(w*1.9+.0008,w*.6,r)+smoothstep(w,0.,abs(q.y))*step(.058,abs(q.x))*step(abs(q.x),.074)+smoothstep(w,0.,abs(q.x))*step(-.074,q.y)*step(q.y,-.058); vec3 am=mix(vec3(3.4,1.35,.18),vec3(4.,.25,.1),uHit); vec2 b=abs(vU-.5)*2.; float edge=smoothstep(.93,1.,max(b.x,b.y)); c=am*k*1.5+am*exp(-r*r*520.)*.03+vec3(.5,.6,.62)*edge*.5+sky(vec3(d.x,abs(d.y),d.z))*.03; al=clamp(k,0.,1.)*.5+edge*.35+.05;",{side:It,blend:vn,vdef:"uniform mat4 uM;",def:"uniform mat4 uI; uniform float uHit;",u:V,end:Xi}));k.position.set(0,-.083,-.655),k.rotation.x=-.6,k.frustumCulled=!1,k.renderOrder=9,i.add(k);let F=[-1,1].map(C=>{let H=ir(.152,.068,640,{test:!0});return H.position.set(C*.205,-.2025,-.6495),H.rotation.set(-.12,-C*.22,0,"YXZ"),H.renderOrder=3,t.add(H),H}),q="p51",W=new lt,Q={u:a,cab:o,fr:v,stick:_,lever:y,words:F,glass:D,sight:V,G:t,get kind(){return q},dress(C){q=C;for(let H in v)v[H].visible=H===C;_.a.visible=C!=="spit",_.b.visible=C==="spit",a.uIn.value.set($o[C].in),a.uOut.value.set($o[C].out)},hole(){let C=A[P++%6],H=Math.random(),$=(Math.random()-.5)*.22;C.set($,xt(-.24,.14,H),xt(-1.06,-.66,H),1+Math.random()*5)},whole(){for(let C of A)C.w=0;P=0},pose(C,H,$,G,de){a.uM.value.copy(C),V.uI.value.copy(C).invert(),t.matrix.copy(C),t.matrixWorldNeedsUpdate=!0;for(let Re in _)_[Re].rotation.set(G*.24,0,-$*.3);y.rotation.x=xt(.55,-.6,de)},shade(C){T.copy(C).invert(),x.copy(Ei).applyQuaternion(T),E.position.copy(x).multiplyScalar(2).add(ue(0,-.35,-.25)),E.up.set(Math.abs(x.y)>.9?1:0,Math.abs(x.y)>.9?0:1,0),E.lookAt(0,-.35,-.25),E.updateMatrixWorld(!0),a.uShM.value.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse);for(let[G,de]of M)de.visible=G.visible,G.updateMatrixWorld(),de.matrix.copy(G.matrixWorld),de.matrixWorldNeedsUpdate=!0;let H=e.getRenderTarget(),$=e.xr.enabled;e.xr.enabled=!1,e.setRenderTarget(r),e.clear(),e.render(p,S),e.setRenderTarget(H),e.xr.enabled=$}};return Q.dress("p51"),Q}async function Th(i){let e=await wn("boom.webp",{srgb:!1,aniso:2}),t=qt||Ht,n=160,s=qi(n,{a0:3,a1:3,tc:4}),r=new ct(s.g,Tt("varying vec2 vU; varying vec4 vC;","vec3 a=a0-uO,b=a1-uO, m=mix(a,b,position.y+.5), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=tc.w*(.020+length(m)*.0013); vP=m+s*position.x*w*2.+d*(position.y*w*.5); vU=position.xy*2.; vC=tc;","float x=abs(vU.x), y=vU.y*.5+.5; float core=smoothstep(.34,.06,x), glow=exp(-x*x*5.)*.35; float k=(core+glow)*smoothstep(0.,.35,y)*smoothstep(1.,.93,y)*smoothstep(5.,40.,length(vP)); c=mix(vC.rgb,vec3(1.,.95,.8),core*.65)*k*5.; al=k*.35;",{blend:vn,vdef:"attribute vec3 a0,a1; attribute vec4 tc;",end:Xi.replace("gl_FragColor.a","1.")}));r.frustumCulled=!1,r.renderOrder=7,i.add(r);let a=t?210:420,l=qi(a,{iP:4,iD:4,iC:4}),c=new ct(l.g,Tt("varying vec2 vU; varying vec4 vD,vC; varying vec3 vL;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,.001),f)), o=cross(f,r); float cs=cos(iD.y),sn=sin(iD.y); vec2 p=mat2(cs,sn,-sn,cs)*position.xy; vP=q+(r*p.x+o*p.y)*iP.w; vU=position.xy*2.; vD=iD; vC=iC; vL=vec3(dot(uSun,r*cs+o*sn),dot(uSun,-r*sn+o*cs),dot(uSun,f));",`float l=length(vU); if(l>1.4||(vD.w<1.5&&l>1.)) discard;
    if(vD.w>2.5){ float g=max(0.,exp(-l*l*4.5)-.011); float k=pow(g,7.); c=(vC.rgb*g*g*1.1+mix(vC.rgb,vec3(1.,.95,.8),.6)*k*7.)*vD.z; al=0.; } else if(vD.w>1.5){ float f=clamp(vD.x,0.,.999)*63., i=floor(f); vec2 u=vec2(vU.x,-vU.y)*.49+.5; vec4 a=texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+u)*.125), b=texture2D(uB,(vec2(mod(i+1.,8.),floor((i+1.)/8.+.001))+u)*.125), t=mix(a,b,f-i); if(t.a<.01) discard; float g=t.g; c=mix(vec3(.05,.042,.036),vec3(.16,.15,.14),smoothstep(.2,.9,vD.x))*(SC*pow(t.r,1.35)*.62+vec3(.36,.47,.66)*t.b*.8)+vec3(pow(g,1.5)*11.,pow(g,2.1)*6.4,pow(g,3.8)*3.); al=t.a*vD.z; c=air(c,vP); }
    else { float n=ns(vec3(vU*1.9+vD.y*7.,vD.x*2.+vD.y))*.62+ns(vec3(vU*4.7+vD.y*3.,vD.x*3.))*.38; if(vD.w>.5){ float y=l; al=smoothstep(.12,.8,(1.-l)*1.1+(n-.5)*1.5)*vD.z; vec3 h=mix(vec3(3.2,.42,.04),vec3(9.,4.6,1.3),smoothstep(.35,.95,al*(1.2-vD.x*.8))); c=h*al; al*=.55; c/=max(al,.01); }
      else { al=smoothstep(.10,.78,(1.-l)*1.15+(n-.5)*1.05)*vD.z; if(al<.008) discard; vec3 nn=normalize(vec3(vU*1.1+(n-.5)*1.3,sqrt(max(0.,1.-l*l))+.25)); float d=clamp(dot(nn,vL)*.6+.45,0.,1.); c=vC.rgb*(SC*d*.55+vec3(.36,.47,.66)*.8)+vec3(1.4,.4,.08)*vC.a*smoothstep(.45,.0,l)*n; } c=air(c,vP); }`,{blend:vn,vdef:"attribute vec4 iP,iD,iC; uniform vec3 uSun;",def:"uniform sampler2D uB;",u:{uB:{value:e}},end:"gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(1.))*(vD.w>2.5?1.:gl_FragColor.a);"}));c.frustumCulled=!1,c.renderOrder=6,i.add(c);let h=[],d=t?70:140,u=new zn,o=new ai(1,.06,.6).toNonIndexed();u.setAttribute("position",o.attributes.position),u.setAttribute("nor",o.attributes.normal);let v={};for(let ce of["r0","r1","r2"])v[ce]=new tn(new Float32Array(d*4),4),v[ce].setUsage(Nn),u.setAttribute(ce,v[ce]);u.instanceCount=0;let _=new ct(u,Tt("varying vec3 vN;","vec4 q=vec4(position,1.); vP=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); vN=vec3(dot(r0.xyz,nor),dot(r1.xyz,nor),dot(r2.xyz,nor));","c=air(lit(vP,normalize(vN),vec3(.07,.075,.07),.4,vec3(.25),1.,1.),vP);",{vdef:"attribute vec3 nor; attribute vec4 r0,r1,r2;"}));_.frustumCulled=!1,i.add(_);let y=Array.from({length:d},()=>({t:0,p:ue(),v:ue(),q:new bt,a:ue(),w:0,s:1,hot:0})),m=0,p=t?12:22,M=t?40:64,E=new Ct,x=new Lt(new Float32Array(p*M*2*3),3),T=new Lt(new Float32Array(p*M*2*3),3),S=new Lt(new Float32Array(p*M*2*4),4),f=new Lt(new Float32Array(p*M*2*3),3),A=[];for(let ce=0;ce<p;ce++)for(let Z=0;Z+1<M;Z++){let Y=(ce*M+Z)*2;A.push(Y,Y+1,Y+2,Y+2,Y+1,Y+3)}for(let[ce,Z]of[["position",x],["dir",T],["rd",S],["rc",f]])Z.setUsage(Nn),E.setAttribute(ce,Z);E.setIndex(A);let D=new ct(E,Tt("varying vec4 vD; varying vec3 vC;","vec3 q=position-uO; vec3 s=cross(normalize(dir),-normalize(q)); s/=max(length(s),.12); vP=q+s*rd.x*rd.y; vD=rd; vC=rc;","float n=ns(vec3(vD.x*1.6,vD.w*.09,1.))*.6+ns(vec3(vD.x*3.7,vD.w*.23,5.))*.4; float e=1.-abs(vD.x); al=smoothstep(.02,.75,e+(n-.5)*.95)*vD.z*smoothstep(5.,45.,length(vP)); if(al<.006) discard; float d=clamp(.55-vD.x*.0+(n-.5)*.7,0.,1.); c=vC*(SC*d*.6+vec3(.36,.47,.66)*.75); c=air(c,vP);",{side:It,blend:vn,vdef:"attribute vec3 dir,rc; attribute vec4 rd;",end:Xi}));D.frustumCulled=!1,D.renderOrder=5,i.add(D);let P=Array.from({length:p},()=>({on:!1,k:[],used:!1,age:0})),V=t?34:60,k=qi(V,{iS:4}),F={uV:{value:ue()},uK:{value:0}},q=new ct(k.g,Tt("varying vec2 vU; varying float vA;","vec3 o=mod(iS.xyz*90.-uO,90.)-45.; vec3 d=normalize(uV+vec3(0.,0.,.001)); float L=length(uV)*.028; vec3 s=normalize(cross(d,-normalize(o+d*.01))); vP=o+d*(position.y*L)+s*position.x*(.010+.0011*length(o)); vU=position.xy*2.; float r=length(o); vA=smoothstep(4.,11.,r)*smoothstep(44.,26.,r)*iS.w*uK;","al=vA*(1.-vU.x*vU.x)*(1.-abs(vU.y)); if(al<.004) discard; c=vec3(.95,.97,1.);",{blend:pn,vdef:"attribute vec4 iS; uniform vec3 uV; uniform float uK;",u:F}));for(let ce=0;ce<V;ce++)k.iS.setXYZW(ce,Math.random(),Math.random(),Math.random(),Ee(.15,.5));k.g.instanceCount=V,q.frustumCulled=!1,q.renderOrder=4,i.add(q);let W=[];{let ce=[],Z=[],Y=[],ee=(Fe,re,he,Ne,ae)=>{let Se=ue().crossVectors(ue().subVectors(re,Fe),ue().subVectors(he,Fe)).normalize();for(let Oe of[Fe,re,he])ce.push(Oe.x,Oe.y,Oe.z),Z.push(Se.x,Se.y,Se.z),Y.push(...Ne)},O=(Fe,re)=>{let he=Fe/18*6.2832,Ne=Math.sin(re*1.5)*3.7*(1-.05*Math.abs(Math.sin(he*18/2))*re),ae=Math.cos(re*1.5)*2.7+5.4;return ue(Math.cos(he)*Ne,ae,Math.sin(he)*Ne)};for(let Fe=0;Fe<18;Fe++)for(let re=0;re<5;re++){let he=Fe%3?[.78,.76,.68]:[.66,.64,.56],Ne=O(Fe,re/5+.02),ae=O(Fe+1,re/5+.02),Se=O(Fe,(re+1)/5),Oe=O(Fe+1,(re+1)/5);ee(Ne,ae,Se,he),ee(ae,Oe,Se,he)}for(let Fe=0;Fe<18;Fe+=2){let re=O(Fe,1),he=ue(-re.z,0,re.x).normalize().multiplyScalar(.018);ee(re.clone().add(he),re.clone().sub(he),ue(Fe<18/2?.16:-.16,.55,0),[.6,.58,.5])}let ne=[[.21,.62,.15,0,0,0,.1],[.13,.15,.13,0,.44,0,0],[.08,.5,.09,-.12,-.52,.02,.12],[.08,.5,.09,.12,-.52,.05,-.1],[.07,.46,.07,-.23,.34,0,.35],[.07,.46,.07,.23,.34,0,-.35]];for(let[Fe,re,he,Ne,ae,Se,Oe]of ne){let Ye=new wr(Fe*.8,re,3,8).rotateZ(Oe).translate(Ne,ae,Se).toNonIndexed(),qe=Ye.attributes.position;for(let ke=0;ke<qe.count;ke+=3)ee(...[0,1,2].map(nt=>ue(qe.getX(ke+nt),qe.getY(ke+nt),qe.getZ(ke+nt))),ae>.4&&Fe>.1?[.12,.08,.05]:[.13,.13,.11])}let me=new Ct;me.setAttribute("position",new ht(ce,3)),me.setAttribute("nor",new ht(Z,3)),me.setAttribute("col",new ht(Y,3));let Ce=Tt("varying vec3 vN,vC;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor; vC=col;","vec3 n=normalize(gl_FrontFacing?vN:-vN); c=lit(vP,n,vC,.8,vec3(.03),1.,1.); c+=vC*SC*max(0.,-dot(n,uSun))*.28; c=air(c,vP);",{side:It,vdef:"attribute vec3 nor,col;"});for(let Fe=0;Fe<8;Fe++){let re=new ct(me,Ce);re.visible=!1,re.frustumCulled=!1,i.add(re),W.push({o:re,t:0,p:ue(),v:ue(),s:0})}}let Q=new Bn,C=ue(),H=ue(),$=new bt,G=new lt,de=0,Re={begin(){de=0},wind(ce,Z){F.uV.value.copy(ce),F.uK.value=Z},tracer(ce,Z,Y,ee,we=1){de>=n||(s.a0.setXYZ(de,ce.x-Z.x*Y,ce.y-Z.y*Y,ce.z-Z.z*Y),s.a1.setXYZ(de,ce.x,ce.y,ce.z),s.tc.setXYZW(de++,ee[0],ee[1],ee[2],we))},puff(ce,Z,Y,ee,we,O={}){h.length>=a-1&&h.shift(),h.push({p:ce.clone(),v:Z?Z.clone():ue(),s0:Y,s1:ee,life:we,t:0,a:O.a??.6,r:Ee(0,6.28),k:O.kind||0,c:O.c||[.05,.047,.045],hot:O.hot||0,up:O.up||0,drag:O.drag??.8,fix:O.fix})},glow(ce,Z,Y,ee=1,we=.07){Re.puff(ce,null,Z,Z*.6,we,{kind:3,c:Y,a:ee})},chunk(ce,Z,Y,ee=.4,we=18){for(let O=0;O<Y;O++){let ne=y[m++%d];ne.t=Ee(2,5),ne.p.copy(ce),ne.v.copy(Z).multiplyScalar(Ee(.7,1)).add(C.randomDirection().multiplyScalar(Ee(.2,1)*we)),ne.a.randomDirection(),ne.w=Ee(4,16),ne.s=ee*Ee(.35,1.4),ne.hot=Math.random()<.2?1:0}},spark(ce,Z,Y=3){for(let ee=0;ee<Y;ee++)Re.puff(ce,C.randomDirection().multiplyScalar(Ee(8,26)).add(Z),Ee(.5,1),.15,Ee(.1,.28),{kind:3,c:[1,.62,.2],a:.8,drag:2});Re.glow(ce,Ee(2,3.4),[1,.72,.32],.9,.06),Math.random()<.5&&Re.puff(ce,Z,.5,Ee(2,3.4),.5,{c:[.16,.16,.16],a:.4})},boom(ce,Z,Y=1){let ee=H.copy(Z).multiplyScalar(.45).clone();Re.puff(ce,ee,17*Y,30*Y,2.6+Y*.5,{kind:2,a:1,drag:.9}),Re.puff(ce,ee,11*Y,20*Y,1.8,{kind:2,a:1,drag:1}),Re.L[Re.L.length-1].p.add(C.randomDirection().multiplyScalar(5*Y)),Re.glow(ce,95*Y,[1,.66,.32],1,.16),Re.glow(ce,34*Y,[1,.9,.7],1,.11);for(let we=0;we<6*Y;we++)Re.puff(ce,C.randomDirection().multiplyScalar(Ee(12,34)*Y).add(ee),Ee(2,4)*Y,Ee(8,15)*Y,Ee(2,4.2),{c:[.045,.042,.04],a:.7,hot:1,drag:1.3});for(let we=0;we<9*Y;we++)Re.puff(ce,C.randomDirection().multiplyScalar(Ee(30,75)*Y).add(ee),Ee(.45,.95),.2,Ee(.5,1.3),{kind:3,c:[1,.55,.15],a:.7,drag:1});Re.chunk(ce,Z,Math.round(12*Y),.9*Y,34)},flak(ce){Re.puff(ce,null,5,10,.5,{kind:1,a:.9}),Re.glow(ce,40,[1,.7,.4],.8,.09);for(let Z=0;Z<3;Z++)Re.puff(ce,C.randomDirection().multiplyScalar(7),6,Ee(16,24),Ee(5,8),{c:[.03,.03,.032],a:.8})},trail(ce={}){let Z=P.find(Y=>!Y.on);return Z||(Z=P.filter(Y=>!Y.used).sort((Y,ee)=>ee.age-Y.age)[0]),Z?(Object.assign(Z,{on:!0,used:!0,k:[],age:0,w0:ce.w0??.7,w1:ce.w1??9,life:ce.life??9,a:ce.a??.8,c:ce.c||[.04,.038,.037],gap:ce.gap??14,id:Math.random()*90,len:0}),Z):null},lay(ce,Z,Y=1){if(!ce)return;let ee=ce.k[0];(!ee||ee.p.distanceTo(Z)>ce.gap)&&(ee&&(ce.len+=ce.gap),ce.k.unshift({p:Z.clone(),t:0,s:ce.len,a:Y}),ce.k.length>M-1&&ce.k.pop()),ce.tip=(ce.tip||ue()).copy(Z),ce.now=Y},drop(ce){ce&&(ce.used=!1)},jump(ce,Z){let Y=W.find(ee=>ee.t<=0);Y&&(Y.t=45,Y.p.copy(ce),Y.v.copy(Z),Y.s=0,Y.a=Ee(0,6))},clear(){for(let ce of W)ce.t=0;h.length=0;for(let ce of P)ce.on=ce.used=!1,ce.k.length=0;for(let ce of y)ce.t=0},L:h,update(ce,Z,Y){s.g.instanceCount=de,r.visible=de>0,s.a0.needsUpdate=s.a1.needsUpdate=s.tc.needsUpdate=!0;for(let O=h.length-1;O>=0;O--){let ne=h[O];if(ne.t+=ce/ne.life,ne.t>=1){h.splice(O,1);continue}ne.v.multiplyScalar(Math.exp(-ne.drag*ce)),ne.v.y+=ne.up*ce,ne.p.addScaledVector(ne.v,ce),ne.fix&&ne.p.add(ne.fix),ne.z=ne.p.distanceToSquared(Z)}h.sort((O,ne)=>ne.z-O.z);let ee=0;for(let O of h){let ne=O.k===2?xt(O.s0,O.s1,O.t):xt(O.s0,O.s1,1-(1-O.t)**2.2),me=O.k===3?Le((Math.sqrt(O.z)-ne*.9)/(ne*(O.life>.4?60:3)+1)):Le((Math.sqrt(O.z)-ne*.15)/(ne*.6));l.iP.setXYZW(ee,O.p.x,O.p.y,O.p.z,ne),l.iD.setXYZW(ee,O.t,O.r,O.a*me*(O.k===2?Math.min(1,(1-O.t)*4):O.k===3?1-O.t:Math.min(1,O.t*9)*Math.min(1,(1-O.t)*1.6)),O.k),l.iC.setXYZW(ee++,O.c[0],O.c[1],O.c[2],O.hot*Math.max(0,1-O.t*3))}l.g.instanceCount=ee,c.visible=ee>0,l.iP.needsUpdate=l.iD.needsUpdate=l.iC.needsUpdate=!0,ee=0;for(let O of y){if(O.t<=0)continue;O.t-=ce,O.v.y-=9.8*ce,O.v.multiplyScalar(1-.35*ce),O.p.addScaledVector(O.v,ce),O.q.premultiply($.setFromAxisAngle(O.a,O.w*ce)),O.hot&&Math.random()<.3&&Re.puff(O.p,null,.7,2.4,.8,{a:.4}),G.compose(C.copy(O.p).sub(Z),O.q,H.set(O.s,O.s,O.s));let ne=G.elements;v.r0.setXYZW(ee,ne[0],ne[4],ne[8],ne[12]),v.r1.setXYZW(ee,ne[1],ne[5],ne[9],ne[13]),v.r2.setXYZW(ee++,ne[2],ne[6],ne[10],ne[14])}u.instanceCount=ee,_.visible=ee>0;for(let O in v)v[O].needsUpdate=!0;for(let O of W){if(O.o.visible=O.t>0,O.t<=0)continue;O.t-=ce;let ne=Le((45-O.t-.9)/.9);O.v.y-=9.8*ce,O.v.multiplyScalar(Math.exp(-ce*xt(.25,1.7,ne))),O.p.addScaledVector(O.v,ce),O.p.y<Y(O.p.x,O.p.z)&&(O.t=0);let me=Math.sin(O.t*1.3+O.a)*.16,Ce=xt(.12,1,ne);O.o.position.copy(O.p).sub(Z),O.o.rotation.set(me,O.a,me*.7),O.o.scale.set(Ce,1,Ce)}let we=!1;P.forEach((O,ne)=>{if(!O.on){if(O.shown){for(let Ce=0;Ce<M*2;Ce++)S.setXYZW(ne*M*2+Ce,0,0,0,0);O.shown=!1,we=!0}return}O.age+=ce;for(let Ce of O.k)Ce.t+=ce;for(;O.k.length&&O.k[O.k.length-1].t>O.life;)O.k.pop();if(!O.k.length&&!O.used){O.on=!1;return}we=O.shown=!0;let me=O.k.length;for(let Ce=0;Ce<M;Ce++){let Fe=(ne*M+Ce)*2,re=Ce===0&&O.used&&O.tip?{p:O.tip,t:0,s:O.len+(O.k[0]?O.k[0].p.distanceTo(O.tip):0),a:O.now}:O.k[Math.min(me-1,O.used?Ce-1:Ce)];if(!re){S.setXYZW(Fe,0,0,0,0),S.setXYZW(Fe+1,0,0,0,0);continue}let he=O.k[Math.min(me-1,(O.used?Ce-1:Ce)+1)]||re,Ne=O.k[Math.max(0,(O.used?Ce-1:Ce)-1)]||re;C.copy(Ne.p).sub(he.p),C.lengthSq()<.01&&C.copy(re.p).sub(he.p),C.lengthSq()<.01&&C.set(0,1,0);let ae=re.t/O.life,Se=xt(O.w0,O.w1,Math.sqrt(ae)),Oe=Ce>=me?0:O.a*re.a*Math.min(1,(1-ae)*1.5)*(Ce===me-1?0:1);for(let Ye of[0,1])x.setXYZ(Fe+Ye,re.p.x,re.p.y,re.p.z),T.setXYZ(Fe+Ye,C.x,C.y,C.z),S.setXYZW(Fe+Ye,Ye*2-1,Se,Oe,re.s+O.id),f.setXYZ(Fe+Ye,O.c[0],O.c[1],O.c[2])}}),D.visible=P.some(O=>O.on),we&&(x.needsUpdate=T.needsUpdate=S.needsUpdate=f.needsUpdate=!0)}};return Re}var Dg=["engine","cabin","fire","gun","guntail","rocket","boom1","boom2","boom3"],Ng=["start","bandits","six","kill1","kill2","kill3","wing","fighter","half","near","last","hurt","smoke","win","lose","down","again","rockets","t_start","t_half","t_near","t_last","t_hurt","t_loco","t_fuel","t_hit1","t_hit2","t_flak","t_bomb","t_win","t_lose"],Ug=[...Dg,...Ng.map(i=>"radio/"+i)].map(i=>[i,fetch(`assets/${i}.mp3`).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null)]),hi,Eh=0,Xr,Ko,Qo=[],Ah=0,Rh=0,Mc,Vn,Ue,Nt,Yr,xs,di={},jo,bc,Sc,Ch,sr,Ph=0,Ih=null,wc=0,vs,Ri=(i,e,t,n,s=Nt)=>{let r=Ue.createBufferSource(),a=Ue.createBiquadFilter(),l=Ue.createGain();return r.buffer=i,r.loop=!0,t&&(r.loopStart=e,r.loopEnd=t),a.type="lowpass",a.frequency.value=6e3,l.gain.value=n,r.connect(a).connect(l).connect(s),r.start(0,e),{s:r,g:l.gain,f:a.frequency,r:r.playbackRate,stop(){try{r.stop()}catch{}}}},rr=(i,e=30)=>{let t=Ue.createPanner();return t.panningModel="equalpower",t.distanceModel="inverse",t.refDistance=e,t.rolloffFactor=1,t.positionX.value=i.x,t.positionY.value=i.y,t.positionZ.value=i.z,t.connect(Nt),t},Zi=(i,e,t=1,n=Nt,s=0,r=0,a)=>{let l=di[i];if(!Ue||!l||wc>26)return null;let c=Ue.createBufferSource(),h=Ue.createGain();if(c.buffer=l,c.playbackRate.value=t,h.gain.value=e,s){let d=Ue.createBiquadFilter();d.type="lowpass",d.frequency.value=s,c.connect(d).connect(h)}else c.connect(h);return h.connect(n),wc++,c.onended=()=>{wc--,h.disconnect()},c.start(0,r,a),c},Ji=(i,e=70,t=28,n=.3)=>{let s=Ue.currentTime,r=Ue.createOscillator(),a=Ue.createGain();r.frequency.setValueAtTime(e,s),r.frequency.exponentialRampToValueAtTime(t,s+n),a.gain.setValueAtTime(i,s),a.gain.exponentialRampToValueAtTime(.001,s+n),r.connect(a).connect(Nt),r.start(s),r.stop(s+n)},Gn=(i,e,t,n,s,r="bandpass")=>{let a=Ue.currentTime,l=Ue.createBufferSource(),c=Ue.createBiquadFilter(),h=Ue.createGain();l.buffer=xs,c.type=r,c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(t,a+n),h.gain.setValueAtTime(s,a),h.gain.exponentialRampToValueAtTime(.001,a+n),l.connect(c).connect(h).connect(i),l.start(a,Math.random()*2),l.stop(a+n)},Fg=()=>{let e=Ue.createBuffer(1,8192,Ue.sampleRate),t=e.getChannelData(0),n=0;for(let s=0;s<12;s++){let r=(s+Ee(-.05,.05))/12*8192,a=[1,.72,.9,.68,.95,.75,1,.66,.86,.74,.93,.7][s];for(let l=0;l<8192*.3;l++){let c=l/682.6666666666666;t[Math.floor(r+l+8192)%8192]+=a*(Math.exp(-c*2.4)*Math.sin(c*5.6+Math.exp(-c*4)*2.5)+.3*Math.exp(-c*5)*(Math.random()*2-1))}}for(let s of t)n=Math.max(n,Math.abs(s));for(let s=0;s<8192;s++)t[s]/=n;return e},Xe={get tap(){return{X:Ue,out:Nt,end:Ue&&Xe.last}},async start(){if(Ue)return Ue.resume();Ue=new AudioContext;let i=Ue.createDynamicsCompressor(),e=Ue.createDynamicsCompressor(),t=Ue.createGain();i.threshold.value=-12,i.ratio.value=2.5,i.attack.value=.012,i.release.value=.18,e.threshold.value=-5,e.knee.value=0,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,t.gain.value=.72,Nt=Ue.createGain(),Nt.gain.value=.9,Nt.connect(i).connect(e).connect(t).connect(Ue.destination),Xe.last=t;let n=(c,h,d,u=0)=>{let o=Math.floor(Ue.sampleRate*c),v=Ue.createBuffer(2,o,Ue.sampleRate),_=Ue.createConvolver(),y=Ue.createGain();for(let m of[0,1]){let p=v.getChannelData(m),M=0;for(let E=0;E<o;E++){let x=E/o;M+=(Math.random()*2-1-M)*(1-h*(.4+x*.6)),p[E]=E<u*Ue.sampleRate?0:M*(1-x)**3}}return _.buffer=v,y.gain.value=d,y.connect(_).connect(Nt),y};Xr=n(.22,.35,.5),Ko=n(2.6,.93,1.1,.05),Yr=Ue.createGain(),Yr.connect(e),xs=Ue.createBuffer(1,Ue.sampleRate*3,Ue.sampleRate);let s=xs.getChannelData(0);for(let c=0;c<s.length;c++)s[c]=Math.random()*2-1;vs=Ue.createGain(),vs.connect(Nt),Mc=Ri(xs,0,0,0),Mc.f.value=90,Vn=(c,h,d,u="sine",o=0,v=Nt,_)=>{let y=Ue.currentTime+o,m=Ue.createOscillator(),p=Ue.createGain();m.type=u,m.frequency.setValueAtTime(c,y),_&&m.frequency.exponentialRampToValueAtTime(_,y+h),p.gain.setValueAtTime(1e-4,y),p.gain.linearRampToValueAtTime(d,y+.004),p.gain.exponentialRampToValueAtTime(1e-4,y+h),m.connect(p).connect(v),m.start(y),m.stop(y+h+.02)},Sc=Ri(xs,0,0,0);let r=Ue.createWaveShaper(),a=new Float32Array(257);for(let c=0;c<257;c++)a[c]=Math.tanh((c/128-1)*1.8);r.curve=a;let l=Ue.createGain();l.gain.value=.55,r.connect(l).connect(vs),jo=Ri(Fg(),0,0,0,r);for(let[c,h]of Ug)h.then(d=>d&&Ue.decodeAudioData(d.slice(0)).then(u=>{di[c]=u,c==="cabin"&&(bc=Ri(u,.1,9.1,0,vs)),c==="engine"&&(Xe.rec=Ri(u,.1,6.9,0,vs)),c==="fire"&&(Ch=Ri(u,.1,6.1,0))},()=>{}))},ears(i,e){if(!Ue)return;let t=Ue.listener;t.forwardX?(t.forwardX.value=i.x,t.forwardY.value=i.y,t.forwardZ.value=i.z,t.upX.value=e.x,t.upY.value=e.y,t.upZ.value=e.z):t.setOrientation(i.x,i.y,i.z,e.x,e.y,e.z)},fly(i,e,t,n,s,r=1){if(!Ue)return;let a=Ue.currentTime,l=.12;if(jo.r.setTargetAtTime((1500+i*1500)/120*8192/Ue.sampleRate,a,l),jo.g.setTargetAtTime(r*(.055+e*.085),a,l),jo.f.setTargetAtTime(700+e*2600+i*700,a,l),Xe.rec?.g.setTargetAtTime(r*(.055+e*.055),a,l),Xe.rec?.f.setTargetAtTime(2500+e*5e3,a,l),Xe.rec?.r.setTargetAtTime(.72+i*.42,a,l),bc?.g.setTargetAtTime(r*.13,a,l),bc?.r.setTargetAtTime(.8+i*.35,a,l),Sc.g.setTargetAtTime(r*Le((t-60)/160)**1.6*.1+r*Le(Math.abs(n)-1.5,0,5)*.03,a,.1),Sc.f.setTargetAtTime(420+t*9,a,.1),Ch?.g.setTargetAtTime(s*.22,a,.2),r===1&&Math.abs(n)>3.4&&a>Rh){Rh=a+Ee(.35,1.1);let c=Ee(95,210);Vn(c,Ee(.12,.3),.05,"sawtooth",0,Xr,c*Ee(.8,1.3))}},air(i,e){if(!Ue)return;let t=Ue.currentTime;if(Mc?.g.setTargetAtTime(i*1.5,t,.05),e&&t>Ah){Ah=t+.85;for(let n of[0,.16])Vn(720,.1,.05,"square",n)}},others(i){if(!Ue||!di.engine)return;for(;Qo.length<3;){let t=Ue.createPanner();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=38,t.rolloffFactor=1.25,t.connect(Nt);let n=Ri(di.engine,.1+Qo.length*.4,6.9,0,t);Qo.push({n:t,l:n})}let e=Ue.currentTime;Qo.forEach(({n:t,l:n},s)=>{let r=i[s];if(n.g.setTargetAtTime(r?.75:0,e,.15),!r)return;let a=Math.hypot(r.p.x,r.p.y,r.p.z)||1;t.positionX.setTargetAtTime(r.p.x,e,.03),t.positionY.setTargetAtTime(r.p.y,e,.03),t.positionZ.setTargetAtTime(r.p.z,e,.03);let l=-(r.v.x*r.p.x+r.v.y*r.p.y+r.v.z*r.p.z)/a;n.r.setTargetAtTime((r.big?.82:1.15)*Le(340/(340-Le(l,-220,220)),.6,2.2),e,.06),n.f.setTargetAtTime(Le(7e3-a*12,700,7e3),e,.1)})},guns(i){if(!(!Ue||!di.gun)){if(i&&!sr)sr=[[1.12,1],[1.27,.8],[.81,.9]].map(([e,t],n)=>{let s=Ue.createBiquadFilter();s.type="highshelf",s.frequency.value=2600,s.gain.value=n===2?0:11,s.connect(Nt);let r=Ri(di.gun,.0035,.4575,0,s);return r.g.setValueAtTime(t*.92,Ue.currentTime),r.r.value=e,r.f.value=n===2?1500:15e3,r}),Zi("gun",.9,1,Xr,0,0,.3),Ji(1.1,120,42,.16);else if(!i&&sr){for(let e of sr)e.g.setTargetAtTime(0,Ue.currentTime,.012),setTimeout(()=>e.stop(),120);sr=null,Zi("guntail",1.3,1),Zi("guntail",.7,.8,Ko);for(let e=0;e<5;e++)Vn(Ee(2600,5200),.07,.022,"triangle",.08+e*Ee(.03,.07),Xr)}sr?vs.gain.setTargetAtTime(.35,Ue.currentTime,.03):vs.gain.setTargetAtTime(1,Ue.currentTime,.3)}},knock(){Ue&&(Ji(.85,130,48,.06),Gn(Xr,5200,1800,.03,.5))},bite(){Ue&&(Vn(1500,.035,.13,"triangle",0,Nt,700),Gn(Nt,5200,2600,.03,.28))},down(){Ue&&(Ji(1.2,105,24,.7),Vn(392,.5,.05,"triangle",.05),Vn(587,.8,.05,"triangle",.16))},switch(i=!0){Ue&&(Gn(Nt,i?4200:3e3,1500,.022,.5),Vn(i?340:260,.045,.12,"square",.004,Nt,120))},hover(){Ue&&Gn(Nt,3e3,2200,.014,.13)},slow(){Ue&&(Vn(150,1.1,.16,"sine",0,Nt,38),Gn(Nt,900,120,.9,.25,"lowpass"))},train(i,e=0){if(!Ue||!xs)return;if(!hi){let n=Ue.createPanner();n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=55,n.rolloffFactor=1.3,n.connect(Nt),hi={n,l:Ri(xs,0,0,0,n)},hi.l.f.value=900}let t=Ue.currentTime;if(!i||Math.hypot(i.x,i.y,i.z)>1500)return void hi.l.g.setTargetAtTime(0,t,.2);hi.n.positionX.setTargetAtTime(i.x,t,.03),hi.n.positionY.setTargetAtTime(i.y,t,.03),hi.n.positionZ.setTargetAtTime(i.z,t,.03),t>Eh&&(Eh=t+Le(3.2/Math.max(e,1),.16,1),hi.l.g.cancelScheduledValues(t),hi.l.g.setTargetAtTime(1.5,t,.012),hi.l.g.setTargetAtTime(.22,t+.06,.05))},whistle(i){if(!Ue)return;let e=rr(i.clone().setLength(Math.min(i.length(),260)),120);for(let[t,n]of[[0,.5],[.75,1.5]])for(let s of[415,523,622])Vn(s,n,.22,"triangle",t,e,s*.97),Vn(s*2,n,.05,"sine",t,e,s*1.94)},steam(i){Ue&&Gn(rr(i,90),5200,2400,1.8,1.1,"highpass")},bomb(i){Ue&&(Ji(.9,90,40,.15),Vn(1750,Le(i,.8,6),.07,"sine",.1,Nt,520))},hit(i){if(!Ue)return;let e=rr(i,90);Gn(e,3400,1300,.07,.7)},clang(i=1){if(Ue){Gn(Nt,2600,500,.16,.9*i),Ji(.8*i,160,60,.16);for(let e of[830,1270,2110]){let t=Ue.currentTime,n=Ue.createOscillator(),s=Ue.createGain();n.type="triangle",n.frequency.value=e*Ee(.9,1.1),s.gain.setValueAtTime(.1*i,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(s).connect(Nt),n.start(t),n.stop(t+.3)}}},whizz(i){Ue&&Gn(rr(i,6),2600,700,.16,.8)},rocket(){Ue&&(Zi("rocket",1.9,.8),Zi("rocket",.8,.6,Ko),Ji(1.2,150,36,.35),Gn(Nt,1800,260,.9,.7,"lowpass"),Ji(.7,90,34,.3))},boom(i,e=1){if(!Ue)return;let t=Math.hypot(i.x,i.y,i.z),n=Le(9e3-t*6,700,9e3),s=rr(i,130*e);setTimeout(()=>{Zi(t<500?"boom3":"boom1",1.9*e,Ee(.72,.92),s,n),Zi("boom2",1.5,Ee(.9,1.15),s,n);let r=Ue.createGain();r.gain.value=Le(1.1-t/1100,.15,1),r.connect(Ko),Zi("boom1",.8*e,Ee(.6,.75),r),t<260&&Gn(s,7e3,900,.12,1.6*e,"highpass"),t<450&&Ji((1-t/450)*1.2,62,22,.8)},Math.min(900,t/700*1e3))},pass(i){if(!Ue||!di.engine)return;let e=rr(i,45),t=Ue.createBufferSource(),n=Ue.createGain(),s=Ue.currentTime;t.buffer=di.engine,t.playbackRate.setValueAtTime(1.75,s),t.playbackRate.exponentialRampToValueAtTime(1.05,s+.8),n.gain.setValueAtTime(.01,s),n.gain.linearRampToValueAtTime(2.2,s+.3),n.gain.exponentialRampToValueAtTime(.001,s+1.7),t.connect(n).connect(e),t.start(s,.5),t.stop(s+1.8)},say(i,e){if(!Ue||!di["radio/"+i])return;let t=Ue.currentTime;if(t<Ph&&!e)return;try{e&&Ih?.stop()}catch{}let n=di["radio/"+i],s=Ue.createBufferSource();s.buffer=n,s.connect(Yr),Yr.gain.value=1,Gn(Yr,2400,1900,.05,.35),s.start(t+.05),Ph=t+n.duration+1.2,Ih=s,Nt.gain.setTargetAtTime(.62,t,.05),Nt.gain.setTargetAtTime(.9,t+n.duration,.2)},beep(i=880,e=.09,t=.16){if(!Ue)return;let n=Ue.currentTime,s=Ue.createOscillator(),r=Ue.createGain();s.frequency.value=i,r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(r).connect(Nt),s.start(n),s.stop(n+e)},quiet(){Ue?.suspend()},loud(){Ue?.resume()}};var Lh=ue(0,1,0),Dh={loco:"loco",tiger:"tiger",bomb:"bomb",box:"cars",fuel:"cars",flat:"cars",flak:"cars",gun:"cars"};async function Uh(i){await Zo("train.bin");let e={};await Promise.all(["loco","tiger","bomb","cars"].map(async l=>{e[l]=await wn(l+".webp")}));let t="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=dm; vS=0.;",n={},s=new lt,r=ue(1,1,1),a=ue();for(let l in Dh)n[l]=(["loco","tiger","gun","bomb"].includes(l)?["","_low"]:[""]).map(c=>{let h=Ti(l+c,!0),d=12,u={};for(let v of["r0","r1","r2","dm"])u[v]=new tn(new Float32Array(d*4),4),u[v].setUsage(Nn),h.setAttribute(v,u[v]);h.instanceCount=0;let o=new ct(h,Tt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",t,Jo(!1),{side:It,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm;",def:"uniform sampler2D uA;",u:{uA:{value:e[Dh[l]]}}}));return o.frustumCulled=!1,o.renderOrder=-6,o.visible=!1,i.add(o),{g:h,t:u,m:o,n:0,N:d}});return{begin(){for(let l in n)for(let c of n[l])c.n=0},put(l,c,h,d,u={}){a.copy(c).sub(d);let o=a.length(),v=n[l],_=v[o<(qt?230:480)?0:v.length-1];if(_.n>=_.N)return;s.compose(a,h,r);let y=s.elements,m=_.n++;_.t.r0.setXYZW(m,y[0],y[4],y[8],y[12]),_.t.r1.setXYZW(m,y[1],y[5],y[9],y[13]),_.t.r2.setXYZW(m,y[2],y[6],y[10],y[14]),_.t.dm.setXYZW(m,0,u.soot||0,u.flash||0,0)},end(){for(let l in n)for(let c of n[l])if(c.g.instanceCount=c.n,c.m.visible=c.n>0,c.n)for(let h in c.t)c.t[h].needsUpdate=!0}}}var Nh={loco:120,flak:30,box:38,fuel:22,flat:48},Og={L:"loco",F:"flak",B:"box",T:"fuel",P:"flat"},Tc=6400;function Fh(i){let{G:e,me:t,fx:n,on:s,W:r,L:a,shake:l,after:c,shoot:h,fires:d}=i,u=ue(),o=ue(),v=ue(),_=ue(),y=new bt,m=new lt,p=null,M=null,E=[],x=null,T=!1,S=!1,f=0,A=0,D=0,P=0,V=()=>W.cars,k=C=>C.state==="fly",F=C=>_t[C.k].len/2,q=C=>{let H=F(C)*.62;p.spot(C.s+H,u),p.spot(C.s-H,o),C.p.copy(u).add(o).multiplyScalar(.5),C.fw.copy(u).sub(o).normalize(),m.lookAt(o.set(0,0,0),C.fw,Lh),C.q.setFromRotationMatrix(m),C.v>1&&C.q.multiply(y.setFromAxisAngle(o.set(0,0,1),Math.sin(e.t*3.1+C.i*1.7)*.006)),C.qi.copy(C.q).invert(),C.v2.copy(C.fw).multiplyScalar(C.v)},W={cars:[],get R(){return p},get ready(){return!!p},wrecks:()=>E,equip(C,H){p=C,M=H},get stock(){return M},get head(){return W.cars[0]},get tail(){return W.cars[W.cars.length-1]},dir(C){let H=W.cars.find(k)||W.cars[0];return C.copy(H.fw).setY(0).normalize()},start(){n.clear(),E=[],x=null,T=S=!1,f=0,P=0,p.clean();let C=[...a().cars].map($=>Og[$]),H=p.end-Tc;return W.cars=C.map(($,G)=>{G&&(H-=F({k:C[G-1]})+F({k:$})+.35);let de={k:$,i:G,s:H,v:a().rail,car:!0,big:!0,p:ue(),v2:ue(),fw:ue(),q:new bt,qi:new bt,aimq:new bt,state:"fly",wound:0,flash:0,soot:0,gun:Ee(2,4),burst:0,seed:Ee(0,9),free:!1};return q(de),de}),e.togo=Tc,W.cars},nearest(C){let H=null,$=1e9;for(let G of W.cars)if(k(G)){let de=G.p.distanceTo(C);de<$&&($=de,H=G)}return H&&{f:H,r:$}},dist(C,H){u.copy(H).sub(C.p).applyQuaternion(C.qi);let $=F(C);return u.z-=Le(u.z,-$,$),u.y-=Le(u.y,0,4),u.length()},hurt(C,H,$){k(C)&&(C.flash=.5,C.wound+=H/(Nh[C.k]*a().tough),C.soot=Le(C.wound*.8),C.wound>.45&&!C.burning&&(C.burning=!0,e.score+=100,C.k==="loco"&&Xe.steam?.(u.copy(C.p).sub(t.p))),C.wound>=1&&W.kill(C))},kill(C){if(!k(C))return;C.state="gone",C.burst=0,e.left--,e.kills++,e.down++,e.run=e.t-(e.lastKill??-99)<9?(e.run||1)+1:1,e.lastKill=e.t,e.score+={loco:2500,fuel:1e3,box:800,flat:1200,flak:1e3}[C.k]*Math.min(e.run,5),Xe.down(),s.pulse(.9,160);let H=C.p.distanceTo(t.p),$=o.copy(C.p).add(ue(0,3,0)).clone(),G=C.v2.clone().multiplyScalar(.5),de={fuel:3,box:2.5,loco:2.4,flat:1.7,flak:1.5}[C.k];if(H<700&&(C.k==="fuel"||C.k==="loco"||!e.left)&&(e.slow=Math.max(e.slow||0,e.left?.55:1.6)),n.boom($,G,de),Xe.boom(u.copy($).sub(t.p),C.k==="flak"?1.1:1.7),l($,420),p.hole(C.p,6+de*2.4),d.push({p:C.p.clone(),t:70,n:0,k:C.k==="fuel"?1.5:.85}),C.k==="fuel")for(let Y=0;Y<4;Y++){let ee=$.clone().addScaledVector(C.fw,Ee(-9,9)).add(ue(Ee(-5,5),Ee(3,14),Ee(-5,5)));c(.12+Y*.13,()=>n.boom(ee,ue(0,9,0),Ee(1.3,2.1)))}if(C.k==="box")for(let Y=0;Y<5;Y++)c(.2+Y*Ee(.16,.3),()=>{let ee=C.p.clone().add(ue(Ee(-7,7),Ee(2,10),Ee(-7,7)));n.boom(ee,ue(0,6,0),Ee(.5,.95)),Xe.boom(u.copy(ee).sub(t.p),.7),n.spark(ee,ue(0,20,0),8)});if(C.k==="loco")for(let Y=0;Y<16;Y++)n.puff($,ue(Ee(-14,14),Ee(12,34),Ee(-14,14)),4,Ee(22,40),Ee(3,7),{c:[.62,.64,.66],a:.75,drag:1.1});let Re=(Y,ee,we=0)=>{let O=Math.random()<.5?-1:1;E.push({k:Y,p:C.p.clone().add(ue(0,we,0)),q:C.q.clone(),v:C.v2.clone().multiplyScalar(.8).add(ue(-C.fw.z,0,C.fw.x).multiplyScalar(O*Ee(2,6))).add(ue(0,ee,0)),ax:C.fw.clone(),w:O*Ee(.8,2),rest:!1,h:Y==="gun"||Y==="tiger"?.3:1.1,t:0})};Re(C.k,C.k==="loco"?3.5:Ee(8,14)),C.k==="flat"&&Re("tiger",Ee(9,14),1.6),C.k==="flak"&&Re("gun",Ee(14,20),1.6);let ce={fuel:.7,box:.5,loco:.25,flat:.15,flak:.2}[C.k];for(let Y of W.cars)if(k(Y)&&Math.abs(Y.i-C.i)<=1){let ee=Math.min(ce*(Y.k==="loco"?.4:1),C.k==="fuel"?1:.92-Y.wound)*Nh[Y.k]*a().tough;ee>0&&c(.28,()=>W.hurt(Y,ee,C.p))}let Z=W.cars[C.i+1];Z&&(Z.free=!0),C.k==="loco"?(e.stopped=!0,x&&(n.drop(x),x=null),s.shout(e.left?"\u05D4\u05E7\u05D8\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3! \u05D4\u05E8\u05DB\u05D1\u05EA \u05E0\u05E2\u05E6\u05E8\u05EA":"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!",2.4,"#ffd45e"),Xe.say("t_loco",!0)):(s.shout(e.left?{fuel:"\u05DE\u05DB\u05DC\u05D9\u05EA \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D4!",box:"\u05E7\u05E8\u05D5\u05DF \u05EA\u05D7\u05DE\u05D5\u05E9\u05EA \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!",flat:"\u05D8\u05E0\u05E7 \u05D4\u05D5\u05E9\u05DE\u05D3!",flak:"\u05EA\u05D5\u05EA\u05D7 \u05E0\u05F4\u05DE \u05D4\u05D5\u05E9\u05DE\u05D3!"}[C.k]+` \u05E0\u05E9\u05D0\u05E8\u05D5 ${e.left}`:"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!",1.9,"#ffd45e"),e.left===1?Xe.say("t_last",!0):e.left&&Xe.say(C.k==="fuel"?"t_fuel":C.k==="flak"?"t_flak":f++%2?"t_hit2":"t_hit1")),e.run>1&&e.left&&c(.7,()=>s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][e.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.2,"#ff8a4a"))},update(C,H){D-=C;let $=W.cars[0];for(let G of W.cars){if(!k(G))continue;G.flash=Math.max(0,G.flash-C*5);let de=W.cars[G.i-1];G.i?!G.free&&k(de)?(G.s=de.s-F(de)-F(G)-.35,G.v=de.v):(G.v=Math.max(0,G.v-C*3.6),G.s+=G.v*C,G.v>2&&Math.random()<C*14&&n.puff(o.copy(G.p).add(ue(Ee(-1.5,1.5),.3,Ee(-3,3))),ue(Ee(-3,3),Ee(2,6),Ee(-3,3)),.35,.1,.3,{kind:3,c:[1,.6,.2],a:.8})):(G.v+=Le(a().rail-G.v,-C*4,C*1.5),G.s+=G.v*C),(G.v||G.dirty!==!1)&&(q(G),G.dirty=G.v>0),G.burning&&Math.random()<C*16&&(o.set(Ee(-1,1),3.2,Ee(-4,4)).applyQuaternion(G.q).add(G.p),n.puff(o,u.set(0,Ee(3,6),0).addScaledVector(G.v2,.7),1.6,4.5,Ee(.35,.6),{kind:1,a:1,drag:.3}),Math.random()<.4&&n.puff(o,u.set(1,6,0).addScaledVector(G.v2,.5),2,12,3.5,{a:.55})),G.k==="flak"&&Q(G,C,H)}if($&&k($)){if(o.set(0,5.2,-9.9).applyQuaternion($.q).add($.p),!x&&(x=n.trail({w0:2.6,w1:50,life:28,a:1,c:[.04,.04,.043],gap:13}),x))for(let G=30;G>0;G--){let de=G*13/Math.max($.v,5);p.spot($.s+9.9-G*13,u),u.y+=7+de*4.6,n.lay(x,u),x.k[0].t=de}if(x){for(let G of x.k)G.p.y+=C*4.6,G.p.x+=C*.8;u.copy(o).y+=2+Math.sin(e.t*9)*.25,n.lay(x,u,.85+.15*Math.sin(e.t*9))}if((A-=C)<0){A=.22,n.puff(o,u.set(Ee(-1,1),11,Ee(-1,1)).addScaledVector($.v2,.8),.9,Ee(6,9),1.9,{c:[.16,.16,.165],a:.6,drag:1.2});for(let G of[-1,1])Math.random()<.5&&n.puff(o.set(G*1.9,.9,-8).applyQuaternion($.q).add($.p),u.set(G*5,.8,0).applyQuaternion($.q).addScaledVector($.v2,.9),.5,3,.8,{c:[.7,.72,.74],a:.4,drag:1.6})}e.togo=Math.max(0,p.end-$.s)}if(e.mode==="fly"&&!e.closing&&(!T&&!e.stopped&&e.togo<Tc/2&&(T=!0,Xe.say("t_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05EA\u05D7\u05E0\u05D4",1.8)),!S&&!e.stopped&&e.togo<1300&&(S=!0,Xe.say("t_near",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DB\u05DE\u05E2\u05D8 \u05D1\u05EA\u05D7\u05E0\u05D4!",2.2,"#ff9a7a"),Xe.whistle?.(u.copy($.p).sub(t.p))),!e.stopped&&e.togo<=5?(Xe.say("t_lose",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D2\u05D9\u05E2\u05D4 \u05DC\u05EA\u05D7\u05E0\u05D4",3,"#ff9a7a"),i.finish(!1)):e.left<=0&&i.finish(!0)),H&&D<0){for(let G of W.cars)if(k(G)&&(u.copy(t.p).sub(G.p),u.y<17&&Math.hypot(u.x,u.z)<12)){D=9,e.score+=300,e.shake=Math.max(e.shake,.35),s.pulse(.8,180),s.shout("\u05DE\u05E2\u05D1\u05E8 \u05E0\u05DE\u05D5\u05DA! +300",1.2,"#7dffb0");break}}for(let G of E){if(G.t+=C,G.rest)continue;G.v.y-=9.8*1.3*C,G.p.addScaledVector(G.v,C),G.q.premultiply(y.setFromAxisAngle(G.ax,G.w*C));let de=r.h(G.p.x,G.p.z)+G.h;G.p.y<de?(G.p.y=de,G.v.y<-5?(n.puff(G.p,ue(0,6,0),5,17,2.6,{c:[.24,.19,.14],a:.55}),G.v.y*=-.22,G.w*=.5):(G.v.y=0,G.w*=Math.exp(-C*5)),G.v.x*=Math.exp(-C*2.4),G.v.z*=Math.exp(-C*2.4),G.v.lengthSq()<.4&&G.t>2&&(G.rest=!0)):Math.random()<C*14&&n.puff(G.p,u.copy(G.v).multiplyScalar(.6),1.4,5,.5,{kind:1,a:.9})}},draw(C){if(p){if(p.begin(),M.begin(),W.cars.length)for(let H of W.cars){if(!k(H))continue;M.put(H.k,H.p,H.q,C,H),H.k==="flat"&&M.put("tiger",u.set(0,1.55,0).applyQuaternion(H.q).add(H.p),H.q,C,H),H.k==="flak"&&M.put("gun",u.set(0,1.5,0).applyQuaternion(H.q).add(H.p),H.aimq,C,H);let $=Math.atan2(H.fw.x,H.fw.z);_.copy(H.p),_.y-=.18,_.x+=1.6,_.z-=1.15,p.shadow(_,$,3.3,F(H)+.3,.62)}for(let H of E)M.put(H.k,H.p,H.q,C,{soot:1})}},last(){M?.end()},hide(){M&&(M.begin(),M.end())}},Q=(C,H,$)=>{u.copy(t.p).sub(C.p);let G=u.length(),de=Math.atan2(-u.x,-u.z);if(y.setFromAxisAngle(Lh,de),C.aimq.slerp(y,jt(H,3.2)),C.gun-=H,C.flash>0&&(C.gun=Math.max(C.gun,1.6),C.burst=0),!$||e.calm>0||G>950||G<90||C.gun>0)return;if(!C.burst){if(e.guns>=(e.level>1?2:1)||e.rest>0)return;C.burst=Math.round(Ee(8,13))}e.guns++,C.gun=.075,--C.burst<=0&&(C.burst=0,C.gun=Ee(3,6),e.rest=[2.2,1.5,.8][e.level]);let Re=C.burst%2?1:-1;if(v.set(Re*.62,3.9+(C.burst%4>1?.4:0),-2.2).applyQuaternion(C.aimq).add(C.p),h(v,C.v2,640,a().aim*1.5,.55,"flak"),C.burst===1&&G<800&&t.p.y-C.p.y>90){o.copy(t.p).addScaledVector(t.vel,1.1).add(_.randomDirection().multiplyScalar(75));let ce=o.clone();c(.8,()=>n.flak(ce))}};return W}var Vt=ue(0,1,0),ar=Math.PI/180,Ec=2250,_s=18370,el=ue(12442,0,13517).normalize(),Gt=el.clone(),Ci=ue(),ys=new bt,Oh=830,Zr=i=>{Gt.copy(i),Ci.crossVectors(Gt,Vt).normalize(),ys.setFromAxisAngle(Vt,Math.atan2(-Gt.x,-Gt.z))};Zr(el);var or=[{name:"\u05E7\u05DC",n:6,waves:4,pair:1,aim:3.4,hurt:.55,lives:4,help:5,need:[44,12],slow:66,cars:"LFBTPBBFPT",rail:15,tough:.75},{name:"\u05E8\u05D2\u05D9\u05DC",n:8,waves:4,pair:2,aim:2.5,hurt:.9,lives:3,help:4,need:[58,16],slow:72,cars:"LFBTPBFPBTBPBF",rail:17,tough:1},{name:"\u05E7\u05E9\u05D4",n:9,waves:5,pair:2,aim:2.1,hurt:1,lives:3,help:2.8,need:[76,21],slow:77,cars:"LFBTPBFPBTPFBBTPF",rail:20,tough:1.25}],Bg=[[0,0,0],[-42,-5,36],[42,6,40],[-96,14,84],[96,-12,78],[-140,9,126],[140,-6,122],[-54,22,118],[54,-20,124]];function Bh(i,e,t,n){let s=ue(),r=ue(),a=ue(),l=ue(),c=new bt,h=new bt,d=new lt,u={p:ue(),q:ys.clone(),v:130,vel:ue(),roll:0,pit:0,yaw:0,thr:.75,pull:1,bank:0},o={mission:1,bombs:2,mode:"menu",kind:"p51",level:1,t:0,hull:100,heat:0,jam:0,rockets:6,lives:3,kills:0,down:0,left:0,togo:_s,foes:[],score:0,shots:0,hits:0,mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,calm:0},v=[],_=[],y=[],m=[],p=[],M=0,E=0,x=0,T=0,S=0,f=ue(),A=[],D,P,V=0,k=0,F=null,q=()=>o.mission===2,W=()=>or[o.level],Q=()=>_t[o.kind],C=(g,w)=>A.push([g,w]),H=(g,w)=>w.set(0,0,-1).applyQuaternion(g),$=()=>{v=[],_=[],y=[],o.drop=null,o.stopped=!1,o.bombLoad=0,m=[],p.length=0,A=[],t.clear(),F=null,o.tips=null,o.slow=0,o.run=0,o.lastKill=-99,o.lever=0,Object.assign(o,{falling:0,rest:4,foes:[],mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,heat:0,jam:0})},G=(g=1e3)=>{q()?(Zr(be.dir(s)),f.copy((be.nearest(u.p)?.f||be.head).p),u.p.copy(f).addScaledVector(Gt,-1250).addScaledVector(Ci,-620).addScaledVector(Vt,250)):u.p.copy(f).addScaledVector(Gt,-g).addScaledVector(Vt,95),u.q.copy(ys),q()&&(d.lookAt(u.p,s.copy(f).add(ue(0,30,0)),Vt),u.q.setFromRotationMatrix(d)),u.v=150,u.roll=u.pit=u.yaw=0,o.hull=Q().hull,o.rockets=q()?Math.min(4,Q().rockets):Q().rockets,o.bombs=2,o.heat=0,o.calm=3,F&&(t.drop(F),F=null)},de=g=>{let w=g>2&&g<7?"ju":"he",U=Bg[g];return{k:w,big:!0,slot:U,p:ue(),v:ue(),q:ys.clone(),qi:new bt,hp:{body:120,e0:27,e1:27,w0:62,w1:62},dead:[!1,!1],burn:[0,0],soot:0,flash:0,broken:0,seed:Ee(0,9),gun:Ee(1,4),trails:[null,null],state:"fly"}},Re=(g,w)=>({k:g,big:!1,p:ue().copy(u.p).setY(Math.max(u.p.y,i.h(u.p.x,u.p.z)+260)).addScaledVector(Gt,1500+w*120).addScaledVector(Ci,(w?1:-1)*190).addScaledVector(Vt,130),v:Gt.clone().multiplyScalar(-1),sp:150,q:new bt().setFromAxisAngle(Vt,Math.atan2(Gt.x,Gt.z)),qi:new bt,hp:{body:_t[g].hp,wing:20},dead:[!1],burn:[0],soot:0,flash:0,broken:0,seed:Ee(0,9),gun:0,trails:[null],state:"come",st:0,side:w?1:-1,bank:0}),ce=()=>{if($(),be.R?.show(q()),q())return Z();Zr(el),be.hide(),T=0,S=6,D=P=!1,k=0,f.copy(Ai).addScaledVector(Gt,-_s).setY(Ec),Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,togo:_s,lives:W().lives,won:!1,planes:1}),o.foes=Array.from({length:W().n},(g,w)=>de(w)),o.left=o.all=W().n,G(),st(),tt.n=0,C(1.2,()=>{Xe.say("start",!0),n.shout("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05EA \u05DB\u05D5\u05DC\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D2\u05E9\u05E8!",3.6)})},Z=()=>{T=0,S=24,Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:W().lives,won:!1,planes:1}),o.foes=[...be.start()],o.left=o.all=o.foes.length,G(),o.calm=5,st(),tt.n=0,C(1.2,()=>{Xe.say("t_start",!0),n.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05D5\u05EA\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05EA\u05D7\u05E0\u05D4!",3.6),Xe.whistle?.(s.copy(be.head.p).sub(u.p))})},Y=()=>{$(),be.R?.show(!1),be.hide(),Zr(el),f.copy(Ai).addScaledVector(Gt,-_s).setY(Ec),o.mode="menu",G(1500)},ee=()=>{let g=["kill1","kill2","kill3"][k++%3];Xe.say(g)},we=(g,w)=>{if(!(g.state==="fall"||g.state==="gone")){if(g.how=w,o.down+=g.big?1:0,o.kills++,o.run=o.t-(o.lastKill??-99)<11?(o.run||1)+1:1,o.lastKill=o.t,o.score+=(g.big?1e3:600)*o.run,Xe.down(),o.left===1&&g.big?o.slow=1.5:g.p.distanceTo(u.p)<320&&w!=="fall"&&(o.slow=Math.max(o.slow||0,.5)),g.big?(o.left--,n.shout(o.left?`\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC! \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.left}`:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5!",2.2,"#ffd45e"),o.left===1?Xe.say("last",!0):o.left&&(w==="wing"?Xe.say("wing"):ee())):(n.shout("\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.6,"#ffd45e"),Xe.say("fighter")),o.run>1&&o.left&&C(.75,()=>n.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][o.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.3,"#ff8a4a")),n.pulse(.7,120),w==="blow"){t.boom(g.p,g.v2||g.v,g.big?2.1:1.1),Xe.boom(s.copy(g.p).sub(u.p),g.big?1.5:1),ne(g.p,g.big?260:140);for(let U of[1,2])m.push(O(g,U,26));if(g.state="gone",g.big)for(let U of o.foes)U!==g&&U.big&&U.state==="fly"&&U.p.distanceTo(g.p)<34&&me(U,"body",16,U.p);g.trails.forEach(U=>t.drop(U));return}if(g.state="fall",g.ft=0,g.big)for(let U=0,j=2+Math.floor(Ee(0,3));U<j;U++)C(.7+U*.55+Ee(0,.4),()=>{g.state==="fall"&&t.jump(l.set(0,-1.5,1).applyQuaternion(g.q).add(g.p),g.vel)});if(g.spin=ue(Ee(-.25,-.12),Ee(-.2,.2),Ee(.3,.9)*(Math.random()<.5?-1:1)),w==="wing"){let U=g.broken===1?1:2;m.push(O(g,U,9)),g.spin.z=(U===1?1:-1)*Ee(2.2,3.4),g.spin.x=-.35,t.boom(a.set((U===1?-1:1)*_t[g.k].span*.45,0,_t[g.k].eng[0][2]+2).applyQuaternion(g.q).add(g.p),g.v2||g.v,.75),Xe.boom(s.copy(g.p).sub(u.p),.9)}g.vel=(g.v2||g.v).clone(),g.trails[0]||(g.trails[0]=t.trail({w0:g.big?1.3:.8,w1:g.big?17:10,life:13,a:.85}))}},O=(g,w,U)=>({k:g.k,p:g.p.clone(),q:g.q.clone(),v:(g.v2||g.v).clone().multiplyScalar(.75).add(ue((w===1?-1:1)*U,Ee(4,12),0).applyQuaternion(g.q)),a:ue().randomDirection(),w:Ee(2,5),only:w,t:9}),ne=(g,w)=>{let U=Le(1-g.distanceTo(u.p)/w);o.shake=Math.max(o.shake,U),o.flash=Math.max(o.flash,U*1.4),U>.1&&n.pulse(U,200)},me=(g,w,U,j)=>{if(g.car)return be.hurt(g,U,j);if(g.flash=.5,g.state==="fall"){g.extra=(g.extra||0)+U,g.extra>(g.big?22:8)&&g.ft>.5&&(t.boom(g.p,g.vel,g.big?1.8:1),Xe.boom(s.copy(g.p).sub(u.p),1.2),ne(g.p,200),o.score+=200,g.trails.forEach(X=>t.drop(X)),g.state="gone");return}let pe=U/W().need[g.big?0:1];if(g.wound=(g.wound||0)+pe,g.last=w,g.big){let X=w==="e1"||w==="w1"?1:w==="e0"||w==="w0"||Math.random()<.5?0:1;w[0]==="e"&&(g.eng=(g.eng||0)+pe),!g.trails[X]&&g.wound>.22&&!g.trails[1-X]&&(g.trails[X]=t.trail({w0:.7,w1:8,life:7,a:.55,c:[.3,.3,.3]})),!g.burn[0]&&!g.burn[1]&&(g.eng>.22||g.wound>.55)&&(g.dead[X]=!0,g.burn[X]=.01,g.soot=1,o.score+=150,t.boom(a.set(..._t[g.k].eng[X]).applyQuaternion(g.q).add(g.p),g.v2,.42),Xe.boom(s.copy(g.p).sub(u.p),.55),t.drop(g.trails[X]),g.trails[X]=t.trail({w0:1,w1:13,life:10,a:.8}))}else!g.trails[0]&&g.wound>.3&&(g.trails[0]=t.trail({w0:.5,w1:6,life:5,a:.6,c:[.2,.2,.2]}),g.soot=.5);g.wound>=1&&Ce(g)},Ce=g=>{let w=g.last||"body";w[0]==="w"||Math.random()<.2?(g.broken=w==="w0"?1:w==="w1"?2:Math.random()<.5?1:2,we(g,"wing")):we(g,w==="body"&&Math.random()<.65?"blow":"fall")},Fe=(g,w,U,j)=>{s.copy(w).sub(g.p);let pe=_t[g.k].span+4+j;r.copy(U).sub(w);let X=r.length(),B=Le(-s.dot(r)/(X*X));if(a.copy(s).addScaledVector(r,B).lengthSq()>pe*pe)return null;s.applyQuaternion(g.qi),r.applyQuaternion(g.qi);let Te=null,te=2;for(let He of _t[g.k].hits){let Ie=0,ge=1;for(let Ke=0;Ke<3;Ke++){let rt=s.getComponent(Ke)-He[Ke],Ot=r.getComponent(Ke),_n=He[Ke+3]+j;if(Math.abs(Ot)<1e-6){Math.abs(rt)>_n&&(Ie=9);continue}let yn=(-_n-rt)/Ot,kt=(_n-rt)/Ot;yn>kt&&([yn,kt]=[kt,yn]),Ie=Math.max(Ie,yn),ge=Math.min(ge,kt)}Ie<=ge&&Ie<te&&!(He[6]==="w0"&&g.broken===1)&&!(He[6]==="w1"&&g.broken===2)&&(te=Ie,Te=He[6])}return Te&&[Te,te]},re=(g,w,U="")=>{o.calm>0||o.mode!=="fly"||o.falling||o.immune||(o.hull-=g*W().hurt,(o.by??={})[U]=(o.by[U]||0)+g*W().hurt,o.hurt=1,o.from=w,o.shake=Math.max(o.shake,.28),Xe.clang(.6+g*.1),n.pulse(.8,70),Math.random()<.35&&n.hole(),o.hull<Q().hull*.35&&!o.warned?(o.warned=!0,Xe.say("smoke",!0),n.shout("\u05D4\u05DE\u05D8\u05D5\u05E1 \u05E2\u05E9\u05DF! \u05DC\u05D4\u05EA\u05E8\u05D7\u05E7 \u05E8\u05D2\u05E2",2,"#ff9a7a")):o.hull<Q().hull*.8&&!o.told&&(o.told=!0,Xe.say(q()?"t_hurt":"hurt")),o.hull<=0&&he())},he=()=>{o.falling=.01,Xe.say("down",!0),n.shout("\u05E0\u05E4\u05D2\u05E2\u05EA!",2,"#ff8a6a"),t.boom(s.copy(u.p).addScaledVector(H(u.q,r),9).add(ue(0,-2,0)),u.vel,.6),Xe.boom(ue(0,-2,-9),1.2),o.shake=1},Ne=()=>{if(o.falling=0,o.lives--,o.warned=o.told=!1,n.whole(),o.lives<=0){ae(!1,"\u05D0\u05D6\u05DC\u05D5 \u05D4\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD"),o.dark=1,G(1800);return}G(850),o.dark=1,o.calm=5,Xe.say("again",!0),n.shout(`\u05DE\u05D8\u05D5\u05E1 \u05D7\u05D3\u05E9. \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.lives}`,2.4)},ae=(g,w="")=>{if(o.mode==="end"||o.closing)return;o.closing=!0,o.won=g,o.why=w;let U=()=>{o.closing=!1,o.mode="end",g&&(o.score+=Math.round(o.togo/1e3)*250+o.lives*500);let j="air-best-"+(q()?"t":"")+o.level;o.best=+(localStorage.getItem(j)||0),o.record=o.score>o.best,o.record&&localStorage.setItem(j,o.best=o.score),n.end()};g?(Xe.say(q()?"t_win":"win",!0),C(5,U)):C(w?1.2:7,U)},Se=()=>{o.bombed=!0,Xe.say("lose",!0),n.shout("\u05D4\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8",3,"#ff9a7a");let g=o.left;for(let w=0;w<4+g*3;w++)C(2.2+w*.28+Ee(0,.2),()=>{let U=Ai.clone().add(ue(Ee(-190,190),0,Ee(-190,190)));U.y=i.h(U.x,U.z)+6,t.boom(U,ue(),3.4),Xe.boom(s.copy(U).sub(u.p),1.6),w%3===0&&p.push({p:U,t:50,n:0,k:2.4})});ae(!1)},Oe=(g,w)=>{let U=g.slot,j=o.t*.5+g.seed;r.copy(f).addScaledVector(Ci,U[0]+Math.sin(j*.9)*2.5).addScaledVector(Vt,U[1]+Math.sin(j*1.3)*2).addScaledVector(Gt,-U[2]),g.v2===void 0&&(g.p.copy(r),g.v2=ue(),g.lag=0);let pe=(g.burn[0]>0)+(g.burn[1]>0);if(g.lag+=pe*w*5,r.addScaledVector(Gt,-g.lag).addScaledVector(Vt,-g.lag*.5),g.v2.copy(r).sub(g.p).divideScalar(Math.max(w,.001)).clampLength(0,130),g.p.copy(r),c.setFromAxisAngle(s.set(0,0,1),Math.sin(j*.7)*.035+(g.burn[0]>0?.13:0)-(g.burn[1]>0?.13:0)),g.q.copy(ys).multiply(c),g.qi.copy(g.q).invert(),g.trails.forEach((B,Te)=>{B&&!g.burn[Te]&&t.lay(B,a.set(..._t[g.k].eng[Te]).applyQuaternion(g.q).add(g.p))}),g.burn.forEach((B,Te)=>{if(!B||g.state!=="fly")return;g.burn[Te]+=w;let te=_t[g.k].eng[Te];a.set(...te).applyQuaternion(g.q).add(g.p),qe(a,g.v2,2.5,w),qe(r.copy(a).addScaledVector(g.v2,-.035),g.v2,3.1,w),t.lay(g.trails[Te],a),g.wound+=w*.06,g.wound>=1&&g.state==="fly"&&(g.last=Te?"w1":"w0",Ce(g))}),g.state!=="fly"||o.mode!=="fly"||o.falling)return;let X=g.p.distanceTo(u.p);if(g.gun-=w,g.flash>0&&(g.gun=Math.max(g.gun,2.2),g.burst=0),g.gun<0&&X<430&&(g.burst||o.guns<(o.level>1?2:1)&&o.rest<0)){o.guns++,g.burst=g.burst||Math.round(Ee(5,9)),g.gun=.1,--g.burst<=0&&(g.burst=0,g.gun=Ee(4,8),o.rest=[2.6,1.7,.9][o.level]);let B=u.p.y>g.p.y,Te=_t[g.k].guns[B?0:1];a.set(...Te).applyQuaternion(g.q).add(g.p),Ye(a,g.v2,720,W().aim*1.7,.4)}},Ye=(g,w,U,j,pe,X="gunner")=>{let B=g.distanceTo(u.p),Te=B/U;r.copy(u.p).addScaledVector(u.vel,Te).addScaledVector(w,-Te).sub(g).normalize();let te=j*ar*xt(1,.62,Le(o.t/200));r.add(l.randomDirection().multiplyScalar(te*Math.sqrt(Math.random()))).normalize(),v.push({p:g.clone(),o:g.clone(),v:r.clone().multiplyScalar(U).add(w),t:1.15,foe:!0,dmg:pe,by:X}),t.glow(g,2.2,[1,.75,.4],.7,.05)},qe=(g,w,U,j)=>{Math.random()<j*34&&t.puff(g,s.copy(w).multiplyScalar(.82),U*.9,U*2.6,Ee(.22,.4),{kind:1,a:1,drag:.3})},ke=ue(),nt=ue(),vt=ue(),z=(g,w)=>{g.st+=w;let U=nt.copy(u.p).sub(g.p),j=U.length(),pe=H(u.q,vt),X=ke,B=150,Te=.95,te=-U.dot(pe)/Math.max(j,1);if(g.state==="come"){X.copy(U).addScaledVector(u.vel,j/700*.4).addScaledVector(Vt,j<420?26:0).addScaledVector(Ci,j<420?g.side*24:0).normalize(),B=135;let ge=g.v.dot(U)/j;if(g.gun-=w,j<720&&j>110&&ge>.985&&g.gun<0&&o.mode==="fly"&&!o.falling){g.gun=.075;for(let Ke of[-1,1])Ye(r.set(Ke*1.8,0,-3).applyQuaternion(g.q).add(g.p).clone(),s.copy(g.v).multiplyScalar(g.sp),780,W().aim*1.05,1.1,"fighter")}(j<120||te<0||g.st>16)&&(g.state="over",g.st=0,j<220&&Xe.pass(s.copy(g.p).sub(u.p)))}else if(g.state==="over"){X.copy(u.p).addScaledVector(pe,380).addScaledVector(r.set(1,0,0).applyQuaternion(u.q),g.side*90).addScaledVector(Vt,25).sub(g.p);let ge=X.length();X.divideScalar(ge),B=u.v+Le(ge*.2,20,95),Te=2.3,te>.86&&j>190&&g.st>1.5&&(g.state="tease",g.st=0),g.st>3&&te<-.2&&!o.six&&(o.six=1,Xe.say("six"))}else if(g.state==="tease"){let ge=g.st*1.15+g.seed;X.copy(pe).setY(Le(pe.y,-.35,.35)),X.addScaledVector(r.set(1,0,0).applyQuaternion(u.q).setY(0),Math.sin(ge)*(.34+o.level*.08)).addScaledVector(Vt,Math.sin(ge*.73)*.26),r.copy(u.p).addScaledVector(pe,175).sub(g.p),X.addScaledVector(r,.0022).normalize(),B=u.v+Le((175-j)*.3,-28,60),Te=1.05,g.st>11+g.seed*.5&&(g.state="away",g.st=0)}else X.copy(Gt).lerp(pe,.5).addScaledVector(Vt,.34).addScaledVector(Ci,g.side*.3).normalize(),B=u.v+85,Te=1.1,(j>1e3||g.st>11)&&(g.state="come",g.st=0);g.p.y-i.h(g.p.x,g.p.z)<(q()?120:350)&&(X.y=Math.max(X.y,.35),X.normalize()),g.sp+=Le(B-g.sp,-45*w,60*w);let Ie=g.v.angleTo(X);if(Ie>1e-4){r.crossVectors(g.v,X),r.lengthSq()<1e-8&&r.copy(Vt),r.normalize();let ge=Math.min(Ie,Te*w);g.v.applyAxisAngle(r,ge).normalize();let Ke=r.dot(Vt);g.bank=xt(g.bank,Le(Ke*Math.min(Ie*3,1.3)*1.15,-1.35,1.35),jt(w,3.4))}g.p.addScaledVector(g.v,g.sp*w),g.v2=(g.v2||ue()).copy(g.v).multiplyScalar(g.sp),d.lookAt(ue(),g.v,Vt),c.setFromRotationMatrix(d).multiply(h.setFromAxisAngle(s.set(0,0,1),g.bank)),g.q.slerp(c,jt(w,9)),g.qi.copy(g.q).invert(),g.trails[0]&&t.lay(g.trails[0],a.set(..._t[g.k].eng[0]).applyQuaternion(g.q).add(g.p))},tt={p:ue(),v:ue(0,0,-1),v2:ue(),q:ys.clone(),sp:130,bank:0,st:0,to:null,gun:0,got:0,n:0,k:"p51"},st=()=>{tt.k=o.kind==="p51"?"spit":"p51",tt.p.copy(u.p).addScaledVector(Gt,60).addScaledVector(Ci,46),tt.v.copy(Gt),tt.q.copy(ys),tt.sp=u.v,tt.to=null,tt.st=0},Et=g=>{let w=tt,U=H(u.q,vt);if(w.st+=g,w.to&&(w.to.state==="gone"||w.to.state==="fall"||w.st>13)&&(w.to=null,w.st=0),!w.to&&w.st>(w.n?15:9)&&o.mode==="fly"&&!o.closing){let te=o.foes.filter(Ie=>Ie.state!=="fall"&&Ie.state!=="gone"&&(!Ie.big||o.left>2)&&Ie!==o.mark),He=te.filter(Ie=>!Ie.big);w.to=He[0]||te[Math.floor(Math.random()*te.length)]||null,w.st=0,w.n++,w.to&&n.shout(w.to.big?"\u05DE\u05E1\u05E4\u05E8 2 \u05EA\u05D5\u05E7\u05E3 \u05DE\u05E4\u05E6\u05D9\u05E5!":"\u05DE\u05E1\u05E4\u05E8 2 \u05E2\u05DC \u05DE\u05D8\u05D5\u05E1 \u05D4\u05E7\u05E8\u05D1!",1.6,"#a9dcff")}let j,pe=1.15;if(w.to){let te=w.to,He=te.p.distanceTo(w.p);ke.copy(te.p).addScaledVector(te.v2||te.v,He/830).sub(w.p),te.big&&He<120&&ke.addScaledVector(Vt,70),ke.normalize(),j=Le((te.v2||Gt).length()+(He-150)*.3,80,190),He<520&&He>90&&w.v.dot(ke)>.992&&(w.gun-=g)<0&&(w.gun=.07,w.side=-(w.side||1),v.push({p:r.set(w.side*2.2,-.4,-2).applyQuaternion(w.q).add(w.p).clone(),o:ue(),v:ke.clone().add(l.randomDirection().multiplyScalar(.012)).normalize().multiplyScalar(830).add(w.v2),t:1.1,n:w.n,mate:!0}),w.n+=2)}else{nt.copy(u.p).addScaledVector(u.vel,.9).addScaledVector(U,34).addScaledVector(r.set(1,0,0).applyQuaternion(u.q).setY(0).normalize(),48).addScaledVector(Vt,5),ke.copy(nt).sub(w.p);let te=ke.length(),He=ke.dot(U);ke.addScaledVector(U,130).normalize(),j=Le(u.v+He*.35-u.v*.3,60,230),pe=1.6+Le(te/300),te>2600&&st()}w.p.y-i.h(w.p.x,w.p.z)<(q()?95:260)&&(ke.y=Math.max(ke.y,.3),ke.normalize()),s.copy(w.p).sub(u.p);let B=s.length();B<24&&ke.addScaledVector(s.divideScalar(B||1),1.2).normalize(),w.sp+=Le(j-w.sp,-40*g,45*g);let Te=w.v.angleTo(ke);Te>1e-4&&(r.crossVectors(w.v,ke),r.lengthSq()>1e-9&&(r.normalize(),w.v.applyAxisAngle(r,Math.min(Te,pe*g)).normalize(),w.bank=xt(w.bank,Le(r.dot(Vt)*Math.min(Te*3,1.2),-1.2,1.2),jt(g,2.6)))),w.p.addScaledVector(w.v,w.sp*g),w.v2.copy(w.v).multiplyScalar(w.sp),d.lookAt(s.set(0,0,0),w.v,Vt),c.setFromRotationMatrix(d).multiply(h.setFromAxisAngle(s.set(0,0,1),w.bank)),w.q.slerp(c,jt(g,7))},Ve=(g,w)=>{if(g.ft+=w,g.vel.y-=9.8*w*(g.how==="wing"?1:.72),g.vel.multiplyScalar(Math.exp(-w*.045)),g.p.addScaledVector(g.vel,w),c.setFromAxisAngle(s.set(0,0,1),g.spin.z*w),g.q.multiply(c),d.lookAt(ue(),g.vel,Vt),h.setFromRotationMatrix(d),g.how!=="wing")g.q.slerp(h,w*.35);else{r.copy(g.vel).normalize();let X=H(g.q,s);h.setFromUnitVectors(X,r),g.q.premultiply(c.identity().slerp(h,w*.6))}g.qi.copy(g.q).invert(),g.soot=1;let U=g.big?2.1:1.2,j=_t[g.k].eng[g.broken===2&&_t[g.k].eng[1]?1:0];a.set(...j).applyQuaternion(g.q).add(g.p),qe(a,g.vel,U,w),qe(a,g.vel,U,w),t.lay(g.trails[0],a),g.trails[1]&&t.lay(g.trails[1],r.set(..._t[g.k].eng[1]||j).applyQuaternion(g.q).add(g.p));let pe=i.h(g.p.x,g.p.z);(g.p.y<pe+3||g.ft>45)&&(g.p.y=pe+4,t.boom(g.p,ue(),g.big?3:1.8),Xe.boom(s.copy(g.p).sub(u.p),1.2),p.push({p:g.p.clone(),t:45,n:0,k:g.big?2:1.2}),g.trails.forEach(X=>t.drop(X)),g.state="gone")},Pt=()=>{let g=null,w=9,U=H(u.q,a).clone();o.mark=null;for(let j of o.foes){if(j.state==="fall"||j.state==="gone")continue;let pe=_t[j.k],X=j.big?[[...pe.mid],...(pe.eng||[]).filter((B,Te)=>!j.dead[Te])]:[pe.mid];for(let B of X){let Te=l.set(...B).applyQuaternion(j.q).add(j.p),te=Te.distanceTo(u.p);if(te>1300)continue;let He=te/Oh;r.copy(Te).addScaledVector(j.v2||j.v,He).addScaledVector(u.vel,-He).sub(u.p);let Ie=r.clone().normalize(),ge=Ie.angleTo(U),Ke=ge/ar+te*.0012+(B===X[0]&&j.big?.25:0);ge<14*ar&&Ke<w+8&&(!g||Ke<g.s)&&(g={f:j,r:te,an:ge,s:Ke,dir:Ie,at:r.clone(),p:Te.clone()})}}return g?(o.mark=g.f,o.lead=g):o.lead=null,g},je=(g,w)=>{let U=Pt(),j=o.jam>0;if(o.firing=w.fire&&!j&&!o.falling,o.heat=Le(o.heat+(o.firing?g/7.5:-g/3.2)),o.heat>=1&&(o.jam=1.6,n.shout("\u05D4\u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \u05D4\u05EA\u05D7\u05DE\u05DE\u05D5",1.2,"#ffb08a")),o.jam-=g,M-=g,o.firing){for(o.flash=Math.max(o.flash,.16+Math.random()*.16),o.shake=Math.max(o.shake,.1);M<0;){M+=1/24,E=(E+1)%4;let pe=Q().guns[[0,3,1,2][E]],X=s.set(...pe).applyQuaternion(u.q).add(u.p).clone(),B=H(u.q,r).clone(),Te=B;if(U&&U.r<1100){let ge=W().help*ar;Te=U.an<=ge?U.dir.clone():B.clone().lerp(U.dir,ge/U.an*.9).normalize(),U.an>ge*2.6&&(Te=B)}let te=U&&Te!==B?U.r:420,Ie=u.p.clone().addScaledVector(Te,te).sub(X).normalize().add(l.randomDirection().multiplyScalar(.0022)).normalize().multiplyScalar(Oh).add(u.vel);v.push({p:X,o:X.clone(),v:Ie,t:1.25,n:o.shots++}),o.kick=1,E%2&&Xe.knock(),t.glow(X.clone().addScaledVector(B,1.2),Ee(.4,.85),[1,.6,.22],.8,.035),it(X,B)}n.pulse(.45,24)}else M=Math.max(M,0);if(Xe.guns(o.firing),x-=g,w.rocket&&x<0&&o.rockets>0&&!o.falling){x=.55,o.rockets--;let pe=o.rockets%2?1:-1,X=s.set(pe*3,-1.3,-1.5).applyQuaternion(u.q).add(u.p).clone();_.push({p:X,v:u.vel.clone().addScaledVector(H(u.q,r),30),t:0,tr:t.trail({w0:.5,w1:5,life:4,a:.6,c:[.7,.7,.68],gap:10}),aim:U&&U.r<1200&&U.an<9*ar?U.f:null}),Xe.rocket(),Math.random()<.3&&Xe.say("rockets"),n.pulse(1,160),o.shake=Math.max(o.shake,.3)}o.rockets<(q()?Math.min(4,Q().rockets):Q().rockets)&&(o.load=(o.load||0)+g)>14&&(o.load=0,o.rockets++)},it=(g,w)=>{let U=t.L[t.L.length-1];U&&U.v.copy(u.vel)},L=(g,w)=>{let U=Q(),j=s.set(1,0,0).applyQuaternion(u.q),pe=j.y,X=r.set(0,1,0).applyQuaternion(u.q),B=H(u.q,a),Te=Math.sqrt(1-Math.min(1,B.y*B.y));u.bank=Math.atan2(-pe,X.y);let te,He=w.y*U.turn,Ie=0;w.free?(te=w.x*U.roll,Ie=Math.sin(u.bank)*.28*Te):(te=Le((w.x*1.25-u.bank)*3,-U.roll,U.roll)*fe(Te),Ie=Math.sin(u.bank)*.62*U.turn*Te*Le(Math.abs(w.x)*1.5+.15),!w.aimed&&Math.abs(w.y)<.06&&Te>.3&&!(q()&&B.y<0&&(o.lead||o.t<9)&&u.p.y-i.h(u.p.x,u.p.z)>90)&&(He=-Math.asin(Le(B.y,-1,1))*.32)),o.falling&&(te=Math.sin(o.falling*3)*.5,He=-.22,Ie=.05);let ge=u.p.y-i.h(u.p.x,u.p.z);if(o.alt=ge,q()&&!o.falling){let kt=u.p.y+u.vel.y*1.15-i.h(u.p.x+u.vel.x*1.15,u.p.z+u.vel.z*1.15),Mn=Le((52-Math.min(kt,ge))/34);Mn>0&&B.y<.22&&(He=Math.max(He,Mn*1.5*Le((.22-B.y)*4))),ge<13&&(u.p.y+=13-ge,B.y<0&&(u.pit=Math.max(u.pit,1)),o.shake=Math.max(o.shake,.4),re(g*14,null,"land"))}else if(ge<420&&!o.falling){let kt=Le((420-ge)/260),Mn=-B.y;Mn>-.2&&(He=Math.max(He,kt*(1.1*Le(Mn*3+.5)))),ge<45&&(u.p.y+=45-ge,re(g*30,null,"land")),(!o.low||o.t-o.low>5)&&ge<300&&(o.low=o.t,n.shout("\u05DC\u05DE\u05E9\u05D5\u05DA \u05DC\u05DE\u05E2\u05DC\u05D4!",1.2,"#ff9a7a"))}o.spin=(o.spin??-9)-g,o.spin>0?(te=o.spinWay*6.283/.95,He*=.3,o.immune=!0):o.immune=!1;let Ke=jt(g,6.5);u.roll+=(te-u.roll)*Ke,u.pit+=(He-u.pit)*Ke,u.yaw+=((w.yaw||0)*.35-u.yaw)*Ke,c.setFromAxisAngle(s.set(0,0,1),-u.roll*g),u.q.multiply(c),c.setFromAxisAngle(s.set(1,0,0),u.pit*g),u.q.multiply(c),c.setFromAxisAngle(s.set(0,1,0),-u.yaw*g),u.q.multiply(c),c.setFromAxisAngle(Vt,-Ie*g),u.q.premultiply(c).normalize();let rt=U.max*.8,Ot=o.lead;{let kt=1e9,Mn=W().slow;for(let bn of o.foes)bn.big&&bn.state==="fly"&&(kt=Math.min(kt,bn.p.distanceTo(u.p)));kt<1500&&(rt=Math.min(rt,Mn+14+Le((kt-180)/1300)*75)),Ot&&Ot.r<900&&Ot.an<16*ar&&!o.falling&&(rt=Le((Ot.f.v2||u.vel).length()+(Ot.r-(Ot.f.big?125:130))*(Ot.f.big?.11:.2),56,U.max))}if(q()&&!o.falling){let kt=se.nearest(u.p);kt&&(rt=s.copy(kt.f.p).sub(u.p).dot(H(u.q,r))/kt.r>.3?Le(82+(kt.r-250)*.075,82,U.max*.82):112)}let _n=o.lever||0;_n>0&&(rt=xt(rt,U.max*1.08,_n)),_n<0&&(rt=xt(rt,50,-_n)),w.thr?o.lever=Le(_n+w.thr*g*1.1,-1,1):Math.abs(_n)<.12&&(o.lever=0),o.mode!=="fly"&&(rt=125),u.thr=xt(u.thr,Le((rt-48)/(U.max-48)+(rt-u.v)*.02),jt(g,3)),u.v+=Le((rt-u.v)*.9,-38,28)*g-9.8*B.y*.55*g,u.v=Le(u.v,48,U.max*1.3),u.vel.copy(H(u.q,a)).multiplyScalar(u.v),u.p.addScaledVector(u.vel,g);let yn=Math.hypot(u.pit,Ie)*u.v/9.8+1;u.pull=xt(u.pull,yn,jt(g,5))},b=9.8*1.5,ie=()=>{if(o.drop=null,!q()||o.falling||o.mode!=="fly")return;let g=s.set(0,-1.5,0).applyQuaternion(u.q).add(u.p),w=r.copy(u.vel),U=0;for(;U<9&&(g.addScaledVector(w,.1),w.y-=b*.1,!(g.y<i.h(g.x,g.z)+1));U+=.1);if(U>=9)return;let j=null;for(let pe of be.cars)if(pe.state==="fly"){let X=be.dist(pe,a.copy(g).addScaledVector(pe.v2,-U));X<19&&(!j||X<j.r)&&(j={f:pe,r:X})}s.copy(u.p),o.drop={p:(o.dropP||=ue()).copy(g),t:U,hot:!!j}},Me=(g,w)=>{ie(),o.bombT=(o.bombT||0)-g,o.bombs<2&&(o.bombLoad+=g)>9&&(o.bombLoad=0,o.bombs++),!(!q()||!w.bomb||o.bombT>0||o.bombs<1||o.falling)&&(o.bombT=.7,o.bombs--,o.bombed1=!0,y.push({p:s.set(0,-1.6,0).applyQuaternion(u.q).add(u.p).clone(),v:u.vel.clone(),q:u.q.clone(),hot:o.drop?.hot,t:0}),Xe.bomb?.(o.drop?.t||3),Math.random()<.4&&Xe.say("t_bomb"),n.pulse(1,140),o.shake=Math.max(o.shake,.25))},oe=g=>{for(let w=y.length-1;w>=0;w--){let U=y[w];U.t+=g,U.v.y-=b*g,U.p.addScaledVector(U.v,g),d.lookAt(ue(),U.v,Vt),c.setFromRotationMatrix(d),U.q.slerp(c,jt(g,2.5));let j=U.p.y<i.h(U.p.x,U.p.z)+1;for(let X of be.cars)X.state==="fly"&&be.dist(X,U.p)<2.4&&(j=!0);if(!j&&U.t<14)continue;y.splice(w,1);let pe=ue(U.p.x,i.h(U.p.x,U.p.z)+3,U.p.z);t.boom(pe,ue(0,10,0),2.7),Xe.boom(s.copy(pe).sub(u.p),1.9),ne(pe,380),be.R.hole(pe,11),_e(pe,16,1);for(let X of be.cars)if(X.state==="fly"){let B=be.dist(X,pe);B<34&&be.hurt(X,95*(1.12-B/34),pe)}}},_e=(g,w,U)=>{for(let j=0;j<w;j++)t.puff(g,ue(Ee(-13,13)*U,Ee(9,34)*U,Ee(-13,13)*U),2*U,Ee(8,15)*U,Ee(1.4,3),{c:[.17,.125,.085],a:.75,drag:1.4})},be=Fh({G:o,me:u,fx:t,on:n,W:i,L:W,shake:ne,after:C,shoot:(...g)=>Ye(...g),fires:p,finish:(...g)=>ae(...g)}),se=be,fe=g=>Le((g-.15)/.4),ye={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1};return Y(),{T:be,G:o,me:u,start:ce,menu:Y,lead:f,H:Gt,SIDE:Ci,BRIDGE:Ai,get shots(){return v},kill:we,hurt:me,ouch:re,finish:ae,spin(g){return o.mode!=="fly"||o.falling||o.spin>-1.2?!1:(o.spin=.95,o.spinWay=g,!0)},update(g,w){o.t+=g,t.begin();for(let X=A.length-1;X>=0;X--)if((A[X][0]-=g)<=0){let B=A.splice(X,1)[0][1];B()}let U=o.mode==="fly"&&!o.falling;U||(w={...ye}),o.mode==="menu"&&(f.addScaledVector(Gt,0),(u.p.distanceTo(Ai)<5e3||u.p.z>2e3)&&u.p.copy(f).addScaledVector(Gt,-1500),w.x=Math.sin(o.t*.16)*.12),L(g,w),o.calm-=g,o.shake=Math.max(0,o.shake-g*2.4),o.bite=Math.max(0,(o.bite||0)-g*7),o.kick=Math.max(0,(o.kick||0)-g*16),o.rough=0;for(let X of o.foes)if(X.state==="fly"||X.state==="tease"){s.copy(X.p).sub(u.p);let B=s.length(),Te=s.dot(H(u.q,r))/B,te=X.big?150:90;B<te&&Te>.93&&(o.rough=Math.max(o.rough,(1-B/te)*(X.big?1:.6)))}if(o.hurt=Math.max(0,o.hurt-g*1.6),o.flash=Math.max(0,o.flash-g*7),o.dark=Math.max(0,o.dark-g*.9),o.falling&&(o.falling+=g,o.dark=Le((o.falling-1.7)/.8),o.falling>2.7&&Ne()),q()&&o.mode!=="menu")Zr(be.dir(s)),be.update(g,U),f.copy(be.head.p);else if(o.mode==="fly"||o.mode==="end"){f.addScaledVector(Gt,W().slow*g),!o.closing&&o.mode==="fly"&&(o.togo=Math.max(0,_s-f.distanceTo(s.copy(Ai).addScaledVector(Gt,-_s).setY(Ec))),o.togo<_s/2&&!D&&(D=!0,Xe.say("half",!0),n.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D2\u05E9\u05E8",1.8)),o.togo<3600&&!P&&(P=!0,Xe.say("near",!0),n.shout("\u05D4\u05DD \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D2\u05E9\u05E8!",2.2,"#ff9a7a")),P&&Math.random()<g*3&&o.togo<3600&&t.flak(s.copy(f).addScaledVector(Gt,Ee(60,300)).addScaledVector(Ci,Ee(-200,200)).addScaledVector(Vt,Ee(-90,60)).clone()),o.left>0&&o.togo<300?Se():o.left<=0&&ae(!0));let X=o.foes.filter(B=>!B.big&&B.state!=="gone"&&B.state!=="fall").length;if(o.mode==="fly"&&!o.closing&&!X&&T<W().waves-(q()?1:0)&&(S-=g)<0&&o.left>1){let B=T++%2?"bf":"fw";for(let Te=0;Te<W().pair;Te++)o.foes.push(Re(B,Te));S=q()?26:12,Xe.say("bandits",!0),n.shout("\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DC\u05E4\u05E0\u05D9\u05DD!",1.8,"#ff9a7a")}}if(o.mode!=="menu"&&Et(g),U&&!o.closing){for(let X of o.foes)if(X.big&&!X.car&&X.state==="fly"){s.copy(u.p).sub(X.p).applyQuaternion(X.qi);let B=Math.abs(s.z),Te=Math.hypot(Math.max(0,Math.abs(s.x)-9),s.y);X.passT=(X.passT||0)-g,B<7&&Te<17&&u.v>W().slow+22&&X.passT<0&&(X.passT=12,o.score+=300,o.slow=Math.max(o.slow||0,.45),o.shake=Math.max(o.shake,.35),Xe.pass(r.copy(X.p).sub(u.p)),n.pulse(.8,180),n.shout("\u05DE\u05E2\u05D1\u05E8 \u05E6\u05DE\u05D5\u05D3! +300",1.2,"#7dffb0"))}}o.guns=0,o.rest=(o.rest??0)-g;for(let X of o.foes)X.burst&&o.guns++;for(let X of o.foes)if(X.flash=Math.max(0,X.flash-g*5),X.state!=="gone"&&(X.car||(X.state==="fall"?Ve(X,g):X.big?Oe(X,g):z(X,g)),U&&X.state!=="gone"&&X.p.distanceToSquared(u.p)<900)){let B=Fe(X,s.copy(u.p).clone(),r.copy(u.p).addScaledVector(u.vel,g).clone(),1.6);B&&o.calm<0&&(re(34/W().hurt,X.p,"ram"),o.mode==="fly"&&(o.calm=1.2),me(X,B[0],24,u.p),t.spark(s.copy(u.p).addScaledVector(H(u.q,r),5).clone(),u.vel,8),u.pit+=.5)}o.foes.length>14&&(o.foes=o.foes.filter(X=>X.state!=="gone"||X.big)),oe(g),o.mode==="fly"?(je(g,w),Me(g,w)):(o.drop=null,o.firing=!1,o.lead=o.mark=null,Xe.guns(!1)),V-=g;for(let X=v.length-1;X>=0;X--){let B=v[X];B.t-=g,B.o.copy(B.p),B.p.addScaledVector(B.v,g);let Te=B.t<0;if(B.foe){s.copy(B.p).sub(B.o);let te=s.length(),He=Le(r.copy(u.p).sub(B.o).dot(s)/(te*te)),Ie=r.copy(B.o).addScaledVector(s,He).distanceTo(u.p);Ie<2.3&&U?(re(B.dmg*Ee(2.2,4),B.o.clone().addScaledVector(B.v,-1),B.by),t.spark(s.copy(u.p).addScaledVector(H(u.q,r),3).add(ue(Ee(-2,2),-.7,0).applyQuaternion(u.q)).clone(),u.vel,3),Te=!0):Ie<9&&!B.near&&(B.near=!0,Math.random()<.5&&Xe.whizz(r.sub(u.p)))}else for(let te of o.foes){if(te.state==="gone")continue;let He=Fe(te,B.o,B.p,te.big?1.1:1.9);if(He&&B.mate){t.spark(l.copy(B.p).clone(),te.v2||te.vel||te.v,1),(!te.big||o.left>1)&&me(te,He[0],te.big?.5:.9,B.p),Te=!0;break}if(He){let Ie=l.copy(B.o).lerp(B.p,Math.min(1,He[1])).clone();t.spark(Ie,te.v2||te.vel||te.v,2),o.bite=1,V<0&&(V=.075,Xe.bite(),Xe.hit(s.copy(Ie).sub(u.p))),Math.random()<.16&&t.chunk(Ie,te.v2||te.vel||te.v,1,.5,12),o.hits++,o.score+=5,me(te,He[0],1,Ie),Te=!0;break}}if(Te){v.splice(X,1);continue}if(q()&&!B.foe&&B.p.y<i.h(B.p.x,B.p.z)){B.p.y=i.h(B.p.x,B.p.z)+.5,B.n%2?t.puff(B.p,ue(Ee(-2,2),Ee(5,11),Ee(-2,2)),.5,Ee(2.5,4.5),Ee(.5,.9),{c:[.24,.19,.13],a:.6,drag:1.5}):t.glow(B.p,1.6,[1,.7,.35],.7,.05),v.splice(X,1);continue}(B.foe||B.n%2===0)&&t.tracer(B.p,B.v,B.foe?.026:.022,B.foe?[.55,1,.45]:[1,.42,.1],B.foe?1.1:1)}for(let X=_.length-1;X>=0;X--){let B=_[X];B.t+=g;let Te=B.v.length(),te=B.aim;te&&te.state!=="gone"&&te.state!=="fall"&&(s.copy(te.p).addScaledVector(te.v2||te.v,te.p.distanceTo(B.p)/620).sub(B.p).normalize(),B.v.normalize().lerp(s,jt(g,2.6)).normalize().multiplyScalar(Te)),B.v.addScaledVector(r.copy(B.v).normalize(),(Te<560?420:0)*g);let He=B.p.clone();B.p.addScaledVector(B.v,g),t.lay(B.tr,B.p),t.puff(B.p,s.copy(B.v).multiplyScalar(.9),.6,1.1,.08,{kind:3,c:[1,.7,.35],a:.9});let Ie=B.t>3.2||B.p.y<i.h(B.p.x,B.p.z);for(let ge of o.foes)if(ge.state!=="gone"&&Fe(ge,He,B.p,ge.car?1.2:5)){Ie=!0;break}if(Ie&&q()&&B.p.y<i.h(B.p.x,B.p.z)+4&&(B.p.y=i.h(B.p.x,B.p.z)+2,be.R.hole(B.p,4.5),_e(B.p,7,.6)),Ie){t.boom(B.p,s.copy(B.v).multiplyScalar(.12).clone(),1.25),Xe.boom(s.copy(B.p).sub(u.p),1.1),ne(B.p,150);for(let ge of o.foes){if(ge.state==="gone"||ge.state==="fall")continue;if(ge.car){let rt=be.dist(ge,B.p);rt<15&&be.hurt(ge,34*(1.15-rt/15),B.p);continue}let Ke=ge.p.distanceTo(B.p);if(Ke<26){let rt=s.copy(B.p).sub(ge.p).applyQuaternion(ge.qi).x;ge.big?(me(ge,rt<0?"e0":"e1",30,B.p),ge.state==="fly"&&me(ge,rt<0?"w0":"w1",26*(1.35-Ke/26),B.p),ge.state==="fly"&&me(ge,"body",24,B.p)):me(ge,"body",60,B.p)}}t.drop(B.tr),_.splice(X,1)}}for(let X=m.length-1;X>=0;X--){let B=m[X];B.t-=g,B.v.y-=9.8*g,B.v.multiplyScalar(Math.exp(-g*.35)),B.p.addScaledVector(B.v,g),B.q.premultiply(c.setFromAxisAngle(B.a,B.w*g)),Math.random()<g*20&&qe(B.p,B.v,1.2,.1),B.t<0&&m.splice(X,1)}for(let X=p.length-1;X>=0;X--){let B=p[X];B.t-=g,B.n-=g,B.n<0&&(B.n=.75,t.puff(B.p,ue(6,17,3),16*B.k,75*B.k,15,{a:.6,drag:.03,c:[.05,.048,.046],hot:.6})),B.t<0&&p.splice(X,1)}let j=o.mode==="fly"&&!o.falling&&u.pull>3.1;j&&!o.tips&&(o.tips=[0,1].map(()=>t.trail({w0:.1,w1:1.1,life:1.5,a:.55,c:[.8,.82,.85],gap:6}))),o.tips&&(o.tips.forEach((X,B)=>{j?t.lay(X,s.set((B?1:-1)*5.3,-.8,.3).applyQuaternion(u.q).add(u.p),Le((u.pull-3.1)*.8)):t.drop(X)}),j||(o.tips=null));let pe=1-o.hull/Q().hull;o.mode==="fly"&&pe>.62&&(F||(F=t.trail({w0:1,w1:8,life:5,a:.5})),t.lay(F,s.set(0,-.5,4).applyQuaternion(u.q).add(u.p)),Math.random()<g*22&&t.puff(s.set(Ee(-.4,.4),-.75,-3).applyQuaternion(u.q).add(u.p),r.copy(u.vel).multiplyScalar(.86),.5,1.8,.4,{a:.3*pe,drag:0})),o.mode==="fly"&&(o.hull=Math.min(Q().hull,o.hull+(o.hurt<=0?g*1.1:0)))},mate:tt,draw(){if(o.mode!=="menu"&&e.put(tt.k,tt.p,tt.q,u.p,{}),q()&&o.mode!=="menu"){be.draw(u.p);for(let g of y)be.stock.put("bomb",g.p,g.q,u.p,{});be.last()}for(let g of o.foes)g.state!=="gone"&&!g.car&&e.put(g.k,g.p,g.q,u.p,g);for(let g of m)e.put(g.k,g.p,g.q,u.p,{only:g.only,soot:.7})}}}async function zh(i){let e=Ti("glove"),t=await wn("glove.webp"),n=e.attributes.position,s=e.attributes.normal,r=n.count,a=.0082,l=[],c=h=>{let d=new Float32Array(r*3),u=ue(),o=-3.4,v=8.1,_=3.15;for(let y=0;y<r;y++){let m=n.getX(y),p=n.getY(y),M=n.getZ(y),E=Le((m-3.1)/1.3)*Le((p+13)/3)*(p<1.4?1:0)*(p>-13?1:0);if(m>3.6+Math.max(0,(p+4)*.12)&&p<1.5&&p>-12.5&&h>0){let T=1.25*h*Le((m-3.2)/1.6),S=m-3.2,f=M-v+.5,A=Math.cos(T),D=Math.sin(T);m=3.2+S*A-f*D*.4,M=v-.5+S*D+f*A,p=xt(p,p*.55-5.4,h*Le((m-2.6)/1.4))}else if(p>o){let T=(p-o)*h,S=Math.min(3.3,T/_),f=v+_-M,A=o+Math.sin(S)*f,D=v+_-Math.cos(S)*f;p=h<.02?p:A,M=h<.02?M:D}d[y*3]=m,d[y*3+1]=p-o,d[y*3+2]=M-v-_}return d};for(let h of[!1,!0]){let d=new Ct,u=E=>{if(h)for(let x=0;x<E.length;x+=3)E[x]*=-1;return E},o=u(c(1)),v=u(c(.12));d.setAttribute("position",new Lt(o,3)),d.setAttribute("open",new Lt(v,3)),d.setAttribute("uv",e.attributes.uv);let _=e.index.array.slice();if(h)for(let E=0;E<_.length;E+=3)[_[E],_[E+1]]=[_[E+1],_[E]];d.setIndex(new Lt(_,1));{let E=new Map,x=[],T=new Int32Array(r);for(let P=0;P<r;P++){let V=[n.getX(P),n.getY(P),n.getZ(P)].map(F=>Math.round(F*200)).join(),k=E.get(V);k===void 0&&(E.set(V,k=x.length),x.push(ue())),T[P]=k}let S=ue(),f=ue(),A=ue();for(let P=0;P<_.length;P+=3){S.fromArray(o,_[P]*3),f.fromArray(o,_[P+1]*3).sub(S),A.fromArray(o,_[P+2]*3).sub(S),f.cross(A);for(let V=0;V<3;V++)x[T[_[P+V]]].add(f)}let D=new Float32Array(r*3);for(let P=0;P<r;P++)x[T[P]].clone().normalize().toArray(D,P*3);d.setAttribute("normal",new Lt(D,3))}let y={uH:{value:new lt},uOp:{value:0},uA:{value:t},uM:{value:new lt},u0:{value:ue()},u1:{value:ue()},u2:{value:ue()}},m=new ct(d,Tt("varying vec3 vN; varying vec2 vU;",`vec3 p=mix(position,open,uOp)*${a}; vec4 w=uH*vec4(p,1.); vP=(uM*w).xyz; vN=mat3(uM)*mat3(uH)*normal; vU=uv;`,"vec3 t=texture2D(uA,vU).rgb; float l=dot(t,vec3(.3,.5,.2)), w=ns(vec3(vU*23.,1.)); t=mix(vec3(.10,.048,.02),vec3(.27,.145,.065),smoothstep(.0,.55,l+w*.16)); c=lit(vP,normalize(vN),t,.52,vec3(.04),.75,.8);",{vdef:"attribute vec3 open; uniform mat4 uH,uM; uniform float uOp;",def:"uniform sampler2D uA;",u:y}));m.frustumCulled=!1,i.add(m);let p=new cs(1,1,1,18,34,!0),M=new ct(p,Tt("varying vec3 vN,vO;","float t=position.y+.5, a=atan(position.x,position.z); vec3 A=mix(u0,u1,t), B=mix(u1,u2,t); vec3 q=mix(A,B,t), T=normalize(mix(u1-u0,u2-u1,t)), X=normalize(cross(T,vec3(.01,1.,.02))), Y=cross(X,T); float r=mix(.043,.072,smoothstep(0.,.45,t)); r=mix(r,.086,smoothstep(.6,1.,t)); r*=1.+.055*sin(t*52.+sin(a*2.)*1.6)*(1.-t*.4)+.03*sin(t*31.-a*3.); r=mix(.05,r,smoothstep(0.,.045,t)); vec3 d=X*sin(a)+Y*cos(a); vP=(uM*vec4(q+d*r,1.)).xyz; vN=mat3(uM)*normalize(d-T*.16*cos(t*52.+sin(a*2.)*1.6)); vO=vec3(a,t,0.);","float w=ns(vec3(vO.x*3.,vO.y*26.,1.)), g=ns(vec3(vO.x*30.,vO.y*200.,4.)); vec3 ab=mix(vec3(.075,.036,.018),vec3(.20,.105,.048),w*.7+g*.3); if(vO.y<.13) ab=vec3(.05,.03,.018)*(.6+.8*step(.5,fract(vO.x*14.))); c=lit(vP,normalize(vN),ab,.5,vec3(.04),.7,.75);",{vdef:"uniform vec3 u0,u1,u2; uniform mat4 uM;",u:y,side:It}));M.frustumCulled=!1,i.add(M),l.push({left:h,hand:m,sleeve:M,u:y})}return l}var Un=(i,e)=>i.font=`${e}px Secular, sans-serif`;function kh(i){let e=[],t=new fn(2,2);for(let s=0;s<16;s++){let r=new ct(t,new $t({transparent:!0,depthTest:!1,depthWrite:!1,blending:pn,uniforms:{v:{value:1},k:{value:0},col:{value:new pt},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k,a,v; uniform vec3 col; varying vec2 u; float L(float d,float w){ float e=fwidth(d); return smoothstep(w+e,w-e,abs(d)); }
    void main(){ float r=length(u), x=0.; if(k<.5) x=max(L(r-.72,.055),smoothstep(.13,.09,r)); else if(k<1.5){ vec2 q=abs(u); float b=max(q.x,q.y); x=L(b-.86,.035)*step(.52,min(q.x,q.y)); } else if(k<2.5){ vec2 q=vec2(abs(u.x),u.y); float d=max(dot(q-vec2(0.,.8),normalize(vec2(1.,.62))),-(q.y+.55)-0.); float d2=dot(q-vec2(0.,.05),normalize(vec2(1.,.62))); x=smoothstep(.03,-.03,d)*smoothstep(-.03,.03,d2); } else if(k<3.5) x=smoothstep(.5,.4,abs(u.x)+abs(u.y)); else if(k<4.5) x=L(r-.6,.045); else if(k<5.5){ float an=atan(u.x,u.y)/6.2832+.5; x=max(L(r-.9,.05)*step(an,v),L(r-.9,.05)*.22); } else if(k<6.5){ vec2 q=abs(u); x=L(q.x-q.y,.075)*step(.45,q.x)*step(q.x,.95); } else if(k>7.5){ x=max(L(r-.82,.07),max(L(u.x,.045),L(u.y,.045))*step(.32,r)*step(r,.82)); x=max(x,smoothstep(.15,.10,r)); } else x=smoothstep(.09,.0,abs(r-.86))*smoothstep(.45,.15,abs(atan(u.x,u.y))); float s=x; if(s*a<.01) discard; gl_FragColor=vec4(col,s*a); }`}));r.renderOrder=20,r.frustumCulled=!1,r.visible=!1,i.add(r),e.push(r)}let n=0;return{begin(){n=0},put(s,r,a,l,c,h=1,d=0,u=40,o=1){if(n>=e.length)return;let v=e[n++];v.visible=!0,v.position.copy(r).multiplyScalar(u),v.scale.setScalar(a*u),v.quaternion.copy(c),d&&v.rotateZ(d),v.material.uniforms.k.value=s,v.material.uniforms.col.value.set(l),v.material.uniforms.a.value=h,v.material.uniforms.v.value=o},end(){for(let s=n;s<e.length;s++)e[s].visible=!1}}}var fi=1600,Ms=1e3,bs=[2.72,1.7];function Hh(){let i=ir(bs[0],bs[1],fi),e=[];i.renderOrder=30;let t="menu",n="#26241c",s="#a8260f",r="rgba(38,36,28,.62)",a=(o,v,_,y,m,p=n,M="center")=>{Un(o,m),o.textAlign=M,o.fillStyle=p,o.fillText(v,_,y)},l=Object.assign(document.createElement("canvas"),{width:fi,height:Ms});{let o=l.getContext("2d");o.fillStyle="#3b2c1d",o.beginPath(),o.roundRect(4,4,fi-8,Ms-8,34),o.fill(),o.strokeStyle="#1f160d",o.lineWidth=8,o.stroke(),o.save(),o.shadowColor="rgba(0,0,0,.55)",o.shadowBlur=22,o.shadowOffsetY=6;let v=o.createLinearGradient(0,0,fi,Ms);v.addColorStop(0,"#e6dabb"),v.addColorStop(.6,"#dccfab"),v.addColorStop(1,"#cdbd93"),o.fillStyle=v,o.fillRect(34,34,fi-68,Ms-68),o.restore();for(let y=0;y<5200;y++)o.fillStyle=`rgba(${y%2?"90,70,35":"255,250,230"},${Math.random()*.11})`,o.fillRect(34+Math.random()*(fi-70),34+Math.random()*(Ms-70),1+Math.random()*3,1+Math.random()*3);o.strokeStyle="rgba(90,65,30,.13)",o.lineWidth=3;for(let y of[fi/3,fi*2/3])o.beginPath(),o.moveTo(y,34),o.lineTo(y+3,Ms-34),o.stroke();let _=o.createLinearGradient(0,0,0,62);_.addColorStop(0,"#c9c6bb"),_.addColorStop(1,"#6f6c62"),o.fillStyle=_,o.beginPath(),o.roundRect(fi/2-150,0,300,46,12),o.fill()}let c=(o,v,_,y,m,p,M,E)=>{e.push([v,_,y,m,p]),o.fillStyle=E?"rgba(255,252,238,.85)":M?"rgba(255,250,232,.6)":"rgba(255,250,232,.26)",o.fillRect(_,y,m,p),o.strokeStyle=E?n:"rgba(38,36,28,.45)",o.lineWidth=E?6:3,o.strokeRect(_,y,m,p),M&&(o.strokeStyle=s,o.lineWidth=8,o.lineJoin="round",o.beginPath(),o.moveTo(_-7,y-4),o.lineTo(_+m+5,y-7),o.lineTo(_+m+7,y+p+5),o.lineTo(_-5,y+p+7),o.lineTo(_-8,y-12),o.stroke(),p>200&&(o.lineWidth=11,o.lineCap="round",o.beginPath(),o.moveTo(_+22,y+36),o.lineTo(_+38,y+54),o.lineTo(_+70,y+14),o.stroke()))},h=(o,v,_,y,m,p,M,E,x)=>{e.push([v,_,y,m,p]),o.save(),o.shadowColor="rgba(0,0,0,.4)",o.shadowBlur=x?20:8,o.shadowOffsetY=5,o.fillStyle=x?"#c93217":s,o.beginPath(),o.roundRect(_,y,m,p,14),o.fill(),o.restore(),o.strokeStyle="rgba(255,240,205,.6)",o.lineWidth=4,o.beginPath(),o.roundRect(_+9,y+9,m-18,p-18,8),o.stroke(),a(o,M,_+m/2,y+p/2+4,E,"#fff4da")},d=(o,v,_,y)=>{o.save(),o.translate(v,_),o.transform(1,-.05,-.2,1,0,0),o.direction="ltr",o.lineJoin="round",Un(o,y),o.textAlign="right",o.strokeStyle=n,o.lineWidth=y*.17,o.strokeText("Mustang",0,0),o.fillStyle="#f0b429",o.fillText("Mustang",0,0),o.restore(),o.direction="rtl"},u=(o,v,_,y,m,p)=>{o.save(),o.translate(_,y),o.rotate(-.16),o.globalAlpha=.82,Un(o,m);let M=o.measureText(v).width+m*.9;o.strokeStyle=p,o.lineWidth=m*.09,o.strokeRect(-M/2,-m*.78,M,m*1.5),a(o,v,0,m*.05,m,p),o.restore()};return i.paint=(o,v,_)=>i.draw([t=_.mode,o.kind,o.level,v,_.flip,_.how,o.score,o.mission,_.wait].join(),(y,m,p)=>{e.length=0;let M=o.mission===2;if(y.drawImage(l,0,0),t==="menu"){d(y,m-84,132,104),[["1","\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",832],["2","\u05D4\u05E8\u05DB\u05D1\u05EA",622]].forEach(([E,x,T])=>{c(y,"mission:"+E,T,66,190,78,o.mission===+E,v==="mission:"+E),a(y,x,T+95,107,38)}),a(y,"\u05DE\u05E9\u05D9\u05DE\u05D4 3, \u05D4\u05E2\u05D9\u05E8: \u05D1\u05E7\u05E8\u05D5\u05D1",822,172,25,r);{let E=M?i.map2:i.map;y.save(),y.translate(330,392),y.rotate(-.028),y.shadowColor="rgba(0,0,0,.45)",y.shadowBlur=16,y.shadowOffsetY=6,y.fillStyle="#f7f2e2",y.fillRect(-258,-300,516,600),y.shadowColor="transparent";let x=484;if(E){y.drawImage(E.c,-x/2,-284,x,x);let T=D=>[D[0]/E.N*x-x/2,D[1]/E.N*x-284],S=(D,P,V)=>{Un(y,34);let k=y.measureText(D).width;y.fillStyle="rgba(247,242,226,.88)",y.fillRect(P-k/2-10,V-24,k+20,46),a(y,D,P,V+2,34,s)},f=T(E.a),A=T(E.b);M?(S("\u05D4\u05E8\u05DB\u05D1\u05EA",f[0]+30,f[1]+52),S("\u05D4\u05EA\u05D7\u05E0\u05D4",A[0]-6,A[1]-62)):(S("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",f[0]+150,f[1]+6),S("\u05D4\u05D2\u05E9\u05E8",A[0]+6,A[1]+62))}a(y,M?"\u05D4\u05DE\u05E1\u05D9\u05DC\u05D4 \u05DC\u05E0\u05D5\u05D9\u05D1\u05D5\u05E8\u05D2, 1944":"\u05D4\u05D3\u05E0\u05D5\u05D1\u05D4, 1944",0,250,36,n),y.restore()}["p51","spit","f6f"].forEach((E,x)=>{let T=_t[E],S=292,f=m-70-(x+1)*S-x*22,A=200,D=o.kind===E;c(y,"kind:"+E,f,A,S,350,D,v==="kind:"+E),i.pics&&y.drawImage(i.pics[E],f+4,A+6,S-8,(S-8)*380/640),a(y,T.name,f+S/2,A+196,38),[["\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",T.max/190],["\u05D6\u05E8\u05D9\u05D6\u05D5\u05EA",(T.roll/2.25+T.turn/1.12)/2],["\u05D7\u05D5\u05D6\u05E7",T.hull/150]].forEach(([P,V],k)=>{let F=A+240+k*36;a(y,P,f+S-22,F,28,n,"right");for(let q=0;q<5;q++)y.beginPath(),y.arc(f+S-140-q*27,F-1,9,0,7),y.fillStyle=q<Math.round(V*5)?n:"rgba(38,36,28,.18)",y.fill()})}),or.forEach((E,x)=>{let S=m-70-(x+1)*292-x*22,f=592;c(y,"level:"+x,S,f,292,92,o.level===x,v==="level:"+x),a(y,E.name,S+292-24,f+48,46,n,"right"),a(y,M?`${E.cars.length} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA`:`${E.n} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD`,S+24,f+48,32,r,"left")}),h(y,"go",m-70-920,726,920,122,M&&_.wait?"\u05D4\u05E8\u05DB\u05D1\u05EA \u05D1\u05D3\u05E8\u05DA\u2026":"\u05DC\u05D4\u05DE\u05E8\u05D9\u05D0",78,v==="go"),c(y,"flip",90,726,480,122,!1,v==="flip"),a(y,"\u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D0\u05DC\u05D9\u05DA:",330,768,32,r),a(y,_.flip?"\u05D4\u05D0\u05E3 \u05D9\u05D5\u05E8\u05D3":"\u05D4\u05D0\u05E3 \u05E2\u05D5\u05DC\u05D4",330,814,40),a(y,_.how,m/2,912,34,n)}else{let E=t==="end";d(y,m-80,120,84),a(y,E?"\u05D3\u05D5\u05D7 \u05DE\u05E9\u05D9\u05DE\u05D4":"\u05D4\u05E4\u05E1\u05E7\u05D4",m/2-40,130,88,n),E?(a(y,M?o.won?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4":o.why||`${o.left} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05EA\u05D7\u05E0\u05D4`:o.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5, \u05D4\u05D2\u05E9\u05E8 \u05E0\u05D9\u05E6\u05DC":o.why||`${o.left} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8`,m/2-40,214,44,r),[[M?"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DE\u05D3\u05D5":"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",`${o.all-o.left} \u05DE\u05EA\u05D5\u05DA ${o.all}`],["\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",o.kills-(o.all-o.left)],["\u05E4\u05D2\u05D9\u05E2\u05D5\u05EA",o.shots?Math.round(o.hits/o.shots*100)+"%":"0%"],["\u05E0\u05D9\u05E7\u05D5\u05D3",o.score.toLocaleString("en")],["\u05E9\u05D9\u05D0",o.record?"\u05E9\u05D9\u05D0 \u05D7\u05D3\u05E9!":(o.best||0).toLocaleString("en")]].forEach(([x,T],S)=>{let f=312+S*82;a(y,x,m-190,f,46,n,"right"),a(y,String(T),640,f,50,S===4&&o.record?s:n,"left"),y.strokeStyle="rgba(38,36,28,.3)",y.lineWidth=2,y.beginPath(),y.moveTo(630,f+38),y.lineTo(m-180,f+38),y.stroke()}),u(y,o.won?"\u05D4\u05D5\u05E9\u05DC\u05DE\u05D4":"\u05E0\u05DB\u05E9\u05DC\u05D4",360,470,104,o.won?"#3d6a2c":s)):[..._.help].forEach((x,T)=>{Un(y,44);let S=y.measureText(x).width;a(y,x,m/2,290+T*84,Math.min(44,44*(m-200)/S))}),h(y,E?"go":"on",m/2+20,760,640,130,E?"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD":"\u05DC\u05D4\u05DE\u05E9\u05D9\u05DA",68,v===(E?"go":"on")),c(y,"menu",m/2-660,760,640,130,!1,v==="menu"),a(y,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",m/2-340,828,56)}}),i.at=(o,v)=>{let _=(o/bs[0]+.5)*fi,y=(.5-v/bs[1])*Ms;return e.find(([,m,p,M,E])=>_>m&&_<m+M&&y>p&&y<p+E)?.[0]||""},i.hot=e,i.next=(o,v,_)=>{let y=e.find(x=>x[0]===o);if(!y)return e.find(x=>x[0]==="go"||x[0]==="on")?.[0]||"";let m=y[1]+y[3]/2,p=y[2]+y[4]/2,M=o,E=1e9;for(let x of e){if(x===y)continue;let T=x[1]+x[3]/2-m,S=x[2]+x[4]/2-p,f=T*v+S*_,A=Math.abs(T*_)+Math.abs(S*v);if(f<40)continue;let D=f+A*1.6;D<E&&(E=D,M=x[0])}return M},i}var Wh=new Float64Array(1),Vh=new Int32Array(Wh.buffer);function qh(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let S of n)s+=S.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,l=e*.5,c=Math.pow(10,Math.log10(1/e)),h=l*c,d=new Float64Array(r*s),u=0;for(let S of n){let f=S.itemSize;for(let A=0;A<r;A++)for(let D=0;D<f;D++){let P=Math.trunc(S.getComponent(A,D)*c+h)+0;d[A*s+u+D]=P===P?P:.5}u+=f}let o=1;for(;o<r*2;)o<<=1;let v=o-1,_=new Uint32Array(o).fill(4294967295),y=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),p=new Uint32Array(a),M=0;for(let S=0;S<a;S++){let f=t?t.getX(S):S,A=y[f];if(A===4294967295){let D=f*s,P=-2128831035;for(let k=0;k<s;k++)Wh[0]=d[D+k],P^=Vh[0]^Vh[1],P=Math.imul(P,2654435761),P^=P>>>16;P=Math.imul(P,2246822507),P^=P>>>13,P=Math.imul(P,3266489909),P^=P>>>16;let V=P&v;for(;;){let k=_[V];if(k===4294967295){m[M]=f,A=M++,_[V]=f;break}let F=k*s,q=!0;for(let W=0;W<s;W++)if(d[F+W]!==d[D+W]){q=!1;break}if(q){A=y[k];break}V=V+1&v}y[f]=A}p[S]=A}let E=m.subarray(0,M),x=new Map,T=i.clone();for(let S in i.attributes)T.setAttribute(S,Gh(i.attributes[S],E,x));for(let S in i.morphAttributes)T.morphAttributes[S]=i.morphAttributes[S].map(f=>Gh(f,E,x));return T.setIndex(M>65535?new as(p.buffer,1):new rs(p,1)),T}function Gh(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let c=new s.array.constructor(e.length*r);for(let h=0;h<e.length;h++)for(let d=0;d<r;d++)c[h*r+d]=s.array[e[h]*r+d];a=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let l=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return l.name=i.name,n||(l.gpuType=i.gpuType),l}var Rc=i=>282*i+418*i*i*i,zg=i=>{let e=Le(i/700,-1,1);for(let t=0;t<7;t++)e-=(Rc(e)-i)/(282+1254*e*e);return e},Ac=(i,e,t)=>{let n=Le((t-i)/(e-i));return n*n*(3-2*n)},Xh=i=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${i},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`;async function Yh(i,e){let t=qt||Ht,n=await(await nr("rail.bin")).arrayBuffer(),s=new DataView(n).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s))),a=4+s,l=re=>{let he=new Int16Array(n,a,re);return a+=re*2,he},c=re=>{let he=new Uint8Array(n,a,re);return a+=re,he},{X0:h,X1:d,PIECES:u}=r,o=Float32Array.from(l(r.line),re=>re/4),v=Float32Array.from(l(r.route*2),re=>re/5),_=l(r.houses*6),y=l(r.trees*2),m=c(r.trees),p=c(r.trees*3),M=(d-h)/u,E=await Promise.all(Array.from({length:u},(re,he)=>wn(`rail_${he}.webp`,{aniso:t?4:12,size:Ht?[1024,512]:0}))),x=new Cn;x.visible=!1,i.add(x);let T=(re,he,Ne)=>(re.frustumCulled=!1,re.renderOrder=he,re.box=Ne,x.add(re),re),S=e.h,f=r.line,A=re=>{let he=Le((re-h)/(d-h)*(f-1),0,f-1.001),Ne=Math.floor(he);return xt(o[Ne],o[Ne+1],he-Ne)},D=Float32Array.from({length:f},(re,he)=>S(h+he/(f-1)*(d-h),o[he])),P=D.map((re,he)=>{let Ne=0,ae=0;for(let Se=-18;Se<=18;Se++){let Oe=Math.exp(-Se*Se/120);Ne+=D[Le(he+Se,0,f-1)]*Oe,ae+=Oe}return Ne/ae}),V=re=>{let he=Le((re-h)/(d-h)*(f-1),0,f-1.001),Ne=Math.floor(he);return xt(P[Ne],P[Ne+1],he-Ne)},k=(re,he)=>{let Ne=S(re,he);if(re<h||re>d)return Ne;let ae=Math.abs(he-A(re));return ae>160?Ne:xt(Ne,V(re),Ac(160,14,ae)*Ac(h,h+200,re)*Ac(d,d-200,re))},F=t?34:68,q=t?26:44;E.forEach((re,he)=>{let Ne=[],ae=[],Se=[];for(let Ye=0;Ye<=q;Ye++)for(let qe=0;qe<=F;qe++){let ke=h+(he+qe/F)*M,nt=Ye/q*2-1,vt=A(ke)+Rc(nt);Ne.push(ke,k(ke,vt),vt),ae.push(qe/F,Ye/q)}for(let Ye=0;Ye<q;Ye++)for(let qe=0;qe<F;qe++){let ke=Ye*(F+1)+qe;Se.push(ke,ke+F+1,ke+1,ke+1,ke+F+1,ke+F+2)}let Oe=new Ct;Oe.setAttribute("position",new ht(Ne,3)),Oe.setAttribute("uv",new ht(ae,2)),Oe.setIndex(Se),T(new ct(Oe,Tt("varying vec2 vU;","vP=position-uO; vU=uv;",e.skin+(t?" c*=1.+(1.-smoothstep(60.,420.,d))*(ns(vec3(w.xz*2.3,5.))-.5)*.6;":"").concat(t?"":" { float q=1.-smoothstep(60.,420.,d); if(q>0.) c*=1.+q*((ns(vec3(w.xz*2.3,5.))-.5)*.5+(ns(vec3(w.xz*.9,2.))-.5)*.3); }")+` al=smoothstep(1.,.88,abs(vU.y*2.-1.))*smoothstep(${h}.,${h+160}.,w.x)*smoothstep(${d}.,${d-160}.,w.x);`,{blend:pn,write:!0,def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:re},uS:{value:e.shade},uW:{value:0}},vend:Xh("1.012")})),-5,[ue(h+(he+.5)*M,20,A(h+(he+.5)*M)),1e3])});let W=(r.route-1)*10,Q=(re,he)=>{let Ne=Le(re/10,0,r.route-1.001),ae=Math.floor(Ne),Se=Ne-ae;return he.x=xt(v[ae*2],v[ae*2+2],Se),he.z=xt(v[ae*2+1],v[ae*2+3],Se),he.y=V(he.x)+.72,he};{let re=[],he=[],Ne=[],ae=[[-4.4,-.5],[-2.5,.42],[2.5,.42],[4.4,-.5]],Se=ue(),Oe=ue();for(let qe=0;qe<r.route;qe++){Q(qe*10-5,Se),Q(qe*10+5,Oe);let ke=Oe.x-Se.x,nt=Oe.z-Se.z,vt=Math.hypot(ke,nt)||1;Q(qe*10,Se);for(let[z,tt]of ae)re.push(Se.x-nt/vt*z,Se.y-.72+tt,Se.z+ke/vt*z),he.push(z,qe*10);if(qe)for(let z=0;z<3;z++){let tt=(qe-1)*4+z;Ne.push(tt,tt+4,tt+1,tt+1,tt+4,tt+5)}}let Ye=new Ct;Ye.setAttribute("position",new ht(re,3)),Ye.setAttribute("uv",new ht(he,2)),Ye.setIndex(Ne),T(new ct(Ye,Tt("varying vec2 vU;","vP=position-uO; vU=uv;","vec3 w=vP+uO; float d=length(vP), n=ns(w*3.1), n2=ns(w*.35); vec3 t=mix(vec3(.13,.115,.10),vec3(.25,.23,.205),n*.6+n2*.4); float fw=fwidth(vU.y), sl=smoothstep(.0,.06+fw,.21-abs(fract(vU.y/.72)-.5)*.72)*step(abs(vU.x),1.62); sl=mix(sl,.5*step(abs(vU.x),1.62),smoothstep(.25,.8,fw)); t=mix(t,vec3(.085,.062,.045)*(.7+.6*n),sl*.85); t=mix(t,vec3(.07,.055,.045),smoothstep(.5,.0,abs(abs(vU.x)-.9))*.45); float fx=fwidth(vU.x), r=smoothstep(.075+fx,.075-fx*.3,abs(abs(vU.x)-.9))*min(1.,.16/(fx+.001)); vec3 v=normalize(vP), rf=reflect(v,vec3(0.,1.,0.)); c=t*(SC*uSun.y*.62+vec3(.36,.47,.66)*.9); c=mix(c,vec3(.16,.15,.15)*SC*.5+sky(rf)*.55+SC*pow(max(dot(rf,uSun),0.),40.)*.8,r); c=air(c,vP);",{side:It,vend:Xh("1.004")})),-5)}let C=new Map,H=re=>{let he=new Er(1,re);return he.deleteAttribute("normal"),he.deleteAttribute("uv"),qh(he,.001)},$=tr?[H(2),H(1),H(0)]:[H(1),H(0)];for(let re=0;re<r.trees;re++){let he=y[re*2]/5,Ne=y[re*2+1]/5,ae=Math.floor((he-h)/380)*2+(Math.abs(Ne-A(he))>260?1:0);(C.get(ae)||C.set(ae,[]).get(ae)).push(re)}let G=Tt("varying vec3 vN,vC,vL; varying float vH;","float id=fract(iT.x*.731+iT.z*.317), dark=dot(iC,vec3(.33)); float cone=step(.66-smoothstep(.34,.2,dark)*.3,id); vec3 p=position; float k=.72+.56*ns(p*2.3+iT.xzy*.7); p*=k; float t=clamp(p.y*.5+.5,0.,1.); vec3 q=mix(vec3(p.x*1.04,p.y*1.12+1.02,p.z*1.04),vec3(p.x*mix(1.0,.16,t),t*3.7,p.z*mix(1.0,.16,t)),cone); vP=vec3(iT.x,iT.y,iT.z)+q*iT.w-uO; vN=normalize(mix(position,vec3(position.x,.45,position.z),cone)); vL=position*2.+id*9.; vH=mix(p.y*.5+.5,t*.8+.2,cone); vec2 su=(iT.xz)/36000.+.5; float sh=texture2D(uS,su).r; vC=pow(iC*(.86+.26*fract(id*7.3)),vec3(2.2))*vec3(1.04,1.,.72)*mix(vec3(.34,.42,.50),vec3(1.95,1.76,1.40),sh);",(t?"float n=smoothstep(.2,.8,ns(vL*3.6)); vec3 N=normalize(normalize(vN)+(n-.5)*.8); float nl=clamp(dot(N,uSun)*.7+.30,0.,1.); c=vC*(.18+1.25*nl)*(.22+.85*clamp(vH,0.,1.))*(.45+.92*n);":"float far=smoothstep(160.,700.,length(vP)); float n=ns(vL*2.4)*.45+ns(vL*6.3)*.35+ns(vL*15.)*.2; n=mix(smoothstep(.22,.78,n),.5,far*.5); vec3 N=normalize(normalize(vN)+(vec3(ns(vL*4.),ns(vL*4.+7.),ns(vL*4.+13.))-.5)*1.3); float nl=clamp(dot(N,uSun)*.7+.30,0.,1.); c=vC*(.16+1.25*nl)*(.22+.85*clamp(vH,0.,1.))*(.38+1.05*n); ")+"c+=vC*pow(max(dot(normalize(vP),uSun),0.),4.)*.5; c=air(c,vP);",{vdef:"attribute vec4 iT; attribute vec3 iC; uniform sampler2D uS; float h2(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); } float ns(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h2(i),h2(i+vec3(1,0,0)),f.x),mix(h2(i+vec3(0,1,0)),h2(i+vec3(1,1,0)),f.x),f.y),mix(mix(h2(i+vec3(0,0,1)),h2(i+vec3(1,0,1)),f.x),mix(h2(i+vec3(0,1,1)),h2(i+vec3(1,1,1)),f.x),f.y),f.z); }",u:{uS:{value:e.shade}}}),de=[];for(let re of C.values()){let he=new Float32Array(re.length*4),Ne=new Uint8Array(re.length*3),ae=ue();re.forEach((Ye,qe)=>{let ke=y[Ye*2]/5,nt=y[Ye*2+1]/5;he.set([ke,k(ke,nt),nt,m[Ye]/16*(t?1.24:1)],qe*4),Ne.set(p.subarray(Ye*3,Ye*3+3),qe*3),ae.x+=ke/re.length,ae.z+=nt/re.length});let Se=new tn(he,4),Oe=new tn(Ne,3,!0);de.push({c:ae.setY(20),n:re.length,m:$.map(Ye=>{let qe=new zn;return qe.setAttribute("position",Ye.attributes.position),qe.setIndex(Ye.index),qe.setAttribute("iT",Se),qe.setAttribute("iC",Oe),T(new ct(qe,G),-6)})})}{let re=Array.from({length:u},()=>({p:[],n:[],t:[],k:[],ix:[]})),he=ue(),Ne=ue(),ae=ue();for(let Se=0;Se<r.houses;Se++){let[Oe,Ye,qe,ke,nt,vt]=[_[Se*6]/5,_[Se*6+1]/5,_[Se*6+2]/20,_[Se*6+3]/20,_[Se*6+4]/1e3,_[Se*6+5]],z=Le(Math.floor((Oe-h)/M),0,u-1),tt=re[z],st=Math.cos(nt),Et=Math.sin(nt),Ve=k(Oe,Ye)-.4,Pt=Se*7919%101/101,je=qe*ke,it=vt===1?je>2500?9:6.5:vt===2?9:je<45?2.7:4.3+Pt*1.7,L=vt===1?0:vt===2?ke*.75:Math.min(je<45?1.2:6,ke*.42),b=(ye,g,w)=>[Oe+ye*st-w*Et,Ve+g,Ye+ye*Et+w*st],ie=([ye,,g])=>[(ye-h)/M-z,(zg(g-A(ye))+1)/2],Me=(ye,g,w)=>{let U=tt.p.length/3;he.set(...ye[0]),Ne.set(...ye[1]).sub(he),ae.set(...ye[2]).sub(he),Ne.cross(ae).normalize(),ye.forEach((j,pe)=>{tt.p.push(...j),tt.n.push(Ne.x,Ne.y,Ne.z),tt.t.push(...w?w[pe]:ie(j)),tt.k.push(g)});for(let j=1;j+1<ye.length;j++)tt.ix.push(U,U+j,U+j+1)},oe=qe/2,_e=ke/2,be=vt===0?1+Pt*.98:2.05+Pt*.4,se=it+.4,fe=.5;if(Me([b(-oe,0,_e),b(oe,0,_e),b(oe,se,_e),b(-oe,se,_e)],be,[[0,0],[qe,0],[qe,se],[0,se]]),Me([b(oe,0,-_e),b(-oe,0,-_e),b(-oe,se,-_e),b(oe,se,-_e)],be,[[0,0],[qe,0],[qe,se],[0,se]]),L){Me([b(oe,0,_e),b(oe,0,-_e),b(oe,se,-_e),b(oe,se+L,0),b(oe,se,_e)],be,[[0,0],[ke,0],[ke,se],[_e,se+L],[0,se]]),Me([b(-oe,0,-_e),b(-oe,0,_e),b(-oe,se,_e),b(-oe,se+L,0),b(-oe,se,-_e)],be,[[0,0],[ke,0],[ke,se],[_e,se+L],[0,se]]);let ye=L/_e*fe;Me([b(-oe-fe,se-ye,_e+fe),b(oe+fe,se-ye,_e+fe),b(oe+fe,se+L,0),b(-oe-fe,se+L,0)],0),Me([b(oe+fe,se-ye,-_e-fe),b(-oe-fe,se-ye,-_e-fe),b(-oe-fe,se+L,0),b(oe+fe,se+L,0)],0)}else Me([b(oe,0,_e),b(oe,0,-_e),b(oe,se,-_e),b(oe,se,_e)],be,[[0,0],[ke,0],[ke,se],[0,se]]),Me([b(-oe,0,-_e),b(-oe,0,_e),b(-oe,se,_e),b(-oe,se,-_e)],be,[[0,0],[ke,0],[ke,se],[0,se]]),Me([b(-oe,se,_e),b(oe,se,_e),b(oe,se,-_e),b(-oe,se,-_e)],0);if(vt===2){let ye=Math.min(3.4,_e*.8),g=27,w=-oe+ye,U=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let j=0;j<4;j++){let[pe,X]=U[j],[B,Te]=U[(j+1)%4];Me([b(w+pe*ye,0,X*ye),b(w+B*ye,0,Te*ye),b(w+B*ye,g,Te*ye),b(w+pe*ye,g,X*ye)],2.1,[[0,0],[ye*2,0],[ye*2,g],[0,g]]),Me([b(w+pe*ye*1.12,g-.3,X*ye*1.12),b(w+B*ye*1.12,g-.3,Te*ye*1.12),b(w,g+15,0)],3,[[0,0],[1,0],[.5,1]])}}}re.forEach((Se,Oe)=>{if(!Se.ix.length)return;let Ye=new Ct;Ye.setAttribute("position",new ht(Se.p,3)),Ye.setAttribute("nor",new ht(Se.n,3)),Ye.setAttribute("uv",new ht(Se.t,2)),Ye.setAttribute("k",new ht(Se.k,1)),Ye.setIndex(Se.ix),T(new ct(Ye,Tt("varying vec2 vU; varying vec3 vN; varying float vK;","vP=position-uO; vU=uv; vN=nor; vK=k;","vec3 w=vP+uO, n=normalize(vN); float nl=max(dot(n,uSun),0.), sh=texture2D(uS,w.xz/36000.+.5).r; if(vK<.5){ c=texture2D(uA,vU).rgb*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*(.62+.62*nl)*(.86+.28*ns(w*vec3(1.7,5.,1.7))); } else if(vK>2.5){ c=vec3(.10,.115,.12)*(SC*nl*.8*sh+vec3(.36,.47,.66)); } else { float r=fract(vK); vec3 t=mix(vec3(.62,.56,.43),mix(vec3(.66,.63,.58),vec3(.55,.42,.27),step(.75,r)),step(.35,r)); t*=.84+.2*ns(w*.8)-.25*smoothstep(1.4,.2,vU.y); vec2 q=vec2(fract(vU.x/2.7),fract((vU.y-.55)/2.75)); float f=max(fwidth(vU.x),fwidth(vU.y)), e=.02+f*.35; float wi=smoothstep(.17-e,.17+e,.5-abs(q.x-.5)-.17)*smoothstep(-e,e,.24-abs(q.y-.5))*smoothstep(1.6,.4,f); if(vK>2.){ t=mix(vec3(.36,.35,.32),vec3(.55,.50,.40),step(.2,r))*(.8+.25*ns(w*.8))*(1.-.12*smoothstep(.0,.12,abs(fract(vU.x/1.2)-.5)-.40)*smoothstep(1.,.2,f)); wi=0.; } t=mix(t,vec3(.05,.06,.07),wi*.85); c=t*(SC*nl*.62*sh+vec3(.36,.47,.66)*.72+vec3(.05,.06,.035)); } c=air(c,vP);",{side:It,vdef:"attribute vec3 nor; attribute float k;",def:"uniform sampler2D uA,uS;",u:{uA:{value:E[Oe]},uS:{value:e.shade}}})),-6,[ue(h+(Oe+.5)*M,10,A(h+(Oe+.5)*M)),1e3])})}{let re=[[.16,8.4,.16,0,4.2],[2.3,.13,.13,0,7.9],[1.8,.13,.13,0,7.2]],he=[],Ne=[];for(let[qe,ke,nt,,vt]of re){let z=new ai(qe*1.3,ke,nt*1.3).toNonIndexed();z.translate(0,vt,0),he.push(...z.attributes.position.array),Ne.push(...z.attributes.normal.array)}let ae=new zn;ae.setAttribute("position",new ht(he,3)),ae.setAttribute("nor",new ht(Ne,3));let Se=[],Oe=ue(),Ye=ue();for(let qe=60;qe<W-60;qe+=52){Q(qe-4,Oe),Q(qe+4,Ye);let ke=Math.atan2(Ye.x-Oe.x,Ye.z-Oe.z);Q(qe,Oe);let nt=Oe.x-Math.cos(ke)*6.6,vt=Oe.z+Math.sin(ke)*6.6;Se.push(nt,k(nt,vt),vt,ke)}ae.setAttribute("iT",new tn(new Float32Array(Se),4)),T(new ct(ae,Tt("varying vec3 vN;","float s=sin(iT.w),k=cos(iT.w); mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*position+iT.xyz-uO; vN=R*nor;","c=vec3(.13,.10,.075)*(SC*max(dot(normalize(vN),uSun),0.)*.7+vec3(.36,.47,.66)*.8); c=air(c,vP);",{vdef:"attribute vec3 nor; attribute vec4 iT;"})),-6)}let Re=60,ce=new zn,Z=new fn(2,2),Y=new tn(new Float32Array(Re*4),4),ee=new tn(new Float32Array(Re*4),4);ce.setIndex(Z.index),ce.setAttribute("position",Z.attributes.position),Y.setUsage(Nn),ee.setUsage(Nn),ce.setAttribute("iA",Y),ce.setAttribute("iB",ee);let we=T(new ct(ce,Tt("varying vec2 vU; varying float vK;","vec2 f=vec2(sin(iB.x),cos(iB.x)); vP=iA.xyz-uO+vec3(f.x*position.y*iB.z+f.y*position.x*iB.y,0.,f.y*position.y*iB.z-f.x*position.x*iB.y); vU=position.xy; vK=iB.w; ","if(vK<0.){ vec3 w=vP+uO; float r=length(vU)+(ns(w*.45)-.5)*.5+(ns(w*1.6)-.5)*.2; al=smoothstep(.95,.35,r)*.92; c=mix(vec3(.012),vec3(.09,.066,.045),smoothstep(.30,.62,r)); c=air(c,vP)*al; } else { vec2 q=abs(vU); al=smoothstep(1.,.62,q.x)*smoothstep(1.,.9,q.y)*vK; c=vec3(0.); }",{side:It,blend:vn,vdef:"attribute vec4 iA,iB;",end:"gl_FragColor.rgb*=gl_FragColor.a>0.?1.:0.;"})),-4),O=[],ne=0,me=ue(),Ce=ue();return{G:x,h:k,spot:Q,mid:A,level:V,side:Rc,LEN:W,end:r.end*10,maps:E,SUN:Ei,show(re){x.visible=re,e.h=re?k:S},get on(){return x.visible},hole(re,he){O.unshift([re.x,k(re.x,re.z)+.25,re.z,Math.random()*6,he]),O.length=Math.min(O.length,26)},clean(){O.length=0},begin(){ne=0},shadow(re,he,Ne,ae,Se){ne>=Re||(Y.setXYZW(ne,re.x,re.y,re.z,0),ee.setXYZW(ne++,he,Ne,ae,Se))},update(re,he){if(!x.visible)return;for(let ae of O){if(ne>=Re)break;Y.setXYZW(ne,ae[0],ae[1],ae[2],0),ee.setXYZW(ne++,ae[3],ae[4],ae[4],-1)}ce.instanceCount=ne,we.visible=ne>0,Y.needsUpdate=ee.needsUpdate=!0,he.getWorldDirection(Ce);let Ne=(ae,Se)=>{me.copy(ae).sub(re);let Oe=me.length();return Oe<Se*1.6||me.dot(Ce)>Oe*.42-Se};for(let ae of x.children)ae.box&&(ae.visible=Ne(ae.box[0],ae.box[1]));for(let ae of de){let Se=me.copy(ae.c).sub(re).length(),Oe=Se<(t?2700:6e3)&&Ne(ae.c,420),Ye=t?Se<400?0:1:Se<430?0:Se<1300?1:2,qe=t?Le(1.02-Se/2600,.3,.62)*(.45+.55*e.share):1;ae.m.forEach((ke,nt)=>{ke.visible=Oe&&nt===Ye,ke.geometry.instanceCount=Math.ceil(ae.n*qe)})}}}}var sn=i=>document.getElementById(i),Ft=new qo({antialias:!0,powerPreference:"high-performance"}),Tn=new Jn,Xt=new rn(68,innerWidth/innerHeight,.07,9e4),pi=new Cn,Jr=Math.PI/180;Ft.toneMapping=kn;Ft.lightSky=new URLSearchParams(location.search).has("light");Ft.outputColorSpace=Zt;Ft.setPixelRatio(Math.min(devicePixelRatio,1.5));Ft.xr.enabled=!0;Ft.xr.setReferenceSpaceType("local-floor");Ft.xr.setFoveation(1);document.body.prepend(Ft.domElement);Tn.add(pi);pi.add(Xt);var Cc=()=>{if(Ft.xr.isPresenting)return;let i=innerWidth/innerHeight;Xt.aspect=i,Xt.fov=i>1?68:90,Xt.updateProjectionMatrix(),Ft.setSize(innerWidth,innerHeight)};Cc();addEventListener("resize",Cc);var tl=[],Ss=i=>{let e=String(i?.message||i).slice(0,300);if(tl.length>3||tl.includes(e))return;tl.push(e),console.error(i);let t=sn("fault")||sn("page").appendChild(Object.assign(document.createElement("p"),{id:"fault",dir:"ltr"}));t.style.cssText="font:15px/1.4 monospace;color:#ffb0a0",t.textContent=tl.join(" | ")};Ft.debug.onShaderError=(i,e,t,n)=>Ss("shader: "+(i.getShaderInfoLog(t)||"")+(i.getShaderInfoLog(n)||"")+(i.getProgramInfoLog(e)||""));Ft.domElement.addEventListener("webglcontextlost",()=>Ss("graphics memory lost"));addEventListener("error",i=>Ss(i.error||i.message));addEventListener("unhandledrejection",i=>Ss(i.reason));(async()=>{let i=0,e=()=>{sn("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.min(99,Math.round(++i/17*100))}%`};await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]),await Zo(),e();let[t,n,s,r,a]=await Promise.all([bh(Tn,e,Ft),Sh(Tn,e),wh(Tn,Ft),Th(Tn),zh(Tn)]),l={mode:"menu",flip:localStorage.getItem("air-flip")==="1",how:"",help:[],paused:!1},c=kh(Tn),h=Hh(),d=ir(3.2,.52,1280),u=ir(1,.3,256);Tn.add(h,d,u),d.renderOrder=28,u.renderOrder=21;let o=1,v=0,_="go",y=()=>{},m=!1,p=0,M=(xe,De=1.8,Be="#ffffff",et=!1)=>{let R=et&&m&&v>0;m=et,d.draw(xe+Be,(N,J,K)=>{N.shadowColor="rgba(0,0,0,.6)",N.shadowBlur=18,Un(N,118);let I=N.measureText(xe).width;I>J*.94&&Un(N,118*J*.94/I),N.lineJoin="round",N.lineWidth=16,N.strokeStyle="rgba(8,12,18,.85)",N.strokeText(xe,J/2,K/2),N.shadowBlur=0,N.fillStyle=Be,N.fillText(xe,J/2,K/2)}),v=De,o=R?De+3:De},E=Bh(t,n,r,{shout:M,pulse:(xe,De)=>y(xe,De),hole:()=>s.hole(),whole:()=>s.whole(),end:()=>{l.mode="end",_="go",S=.7,document.exitPointerLock?.()}}),x=E.G,T=E.me,S=0,f=null,A=()=>f||=(l.wait=!0,Promise.all([Yh(Tn,t),Uh(Tn)]).then(([xe,De])=>{E.T.equip(xe,De),l.wait=!1}).catch(xe=>{f=null,l.wait=!1,l.lost=!0,Ss(xe)})),D=xe=>{x.kind=xe,s.dress(xe);for(let De in n.own)n.own[De].visible=De===xe};D(localStorage.getItem("air-kind")in{p51:1,spit:1,f6f:1}?localStorage.getItem("air-kind"):"p51"),x.level=Le(+(localStorage.getItem("air-level")??0),0,2);let P=xe=>{x.mission=xe,localStorage.setItem("air-mission",xe),xe===2&&A(),sn("bbomb").hidden=xe!==2};P(localStorage.getItem("air-mission")==="2"?2:1);let V=new ct(new fn(2,2),new $t({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{d:{value:0},h:{value:0},g:{value:0}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform float d,h,g; varying vec2 u; void main(){ float r=length(u); float p=h*smoothstep(.55,1.35,r)*.75, q=g*smoothstep(.45,1.2,r); float a=1.-(1.-d)*(1.-p)*(1.-q); gl_FragColor=vec4(vec3(.5,.02,.0)*p*(1.-d)/max(a,.001),a); }"}));V.renderOrder=40,V.frustumCulled=!1,Tn.add(V);let k=xe=>{if(!xe||S>0)return;Xe.switch(xe!=="menu");let[De,Be]=xe.split(":");if(De==="kind")D(Be),localStorage.setItem("air-kind",Be);else if(De==="mission")P(+Be),Pi(l.dev);else if(De==="level")x.level=+Be,localStorage.setItem("air-level",Be);else if(De==="flip")l.flip=!l.flip,localStorage.setItem("air-flip",l.flip?1:0);else if(De==="go"){if(x.mission===2&&!E.T.ready){A(),S=.3;return}Pi(l.dev),l.mode="fly",l.paused=!1,s.whole(),E.start(),C.set(0,0,-1).applyQuaternion(T.q),q(),S=.4}else De==="on"?(l.mode="fly",l.paused=!1,Xe.loud(),q(),S=.3):De==="menu"&&(l.mode="menu",l.paused=!1,Xe.loud(),s.whole(),E.menu(),_="go",S=.3)},F=()=>{l.mode==="fly"&&(l.mode="pause",l.paused=!0,_="on",S=.3,Xe.guns(!1),document.exitPointerLock?.())},q=()=>{Q.on&&!Ht&&Ft.domElement.requestPointerLock?.()?.catch?.(()=>{})},W={},Q={on:!1,fire:!1,rocket:!1,bomb:!1,mx:0,my:0,look:0,x:0,y:0,held:!1},C=ue(0,0,-1),H=new Cr,$=ue(),G=new Rn;addEventListener("keydown",xe=>{if(!xe.repeat&&(W[xe.code]=!0,!!Q.on&&(xe.code==="KeyP"&&(l.paused?k("on"):F()),xe.code==="KeyQ"&&E.spin(-1)&&Xe.whizz(ue(-3,0,0)),xe.code==="KeyE"&&E.spin(1)&&Xe.whizz(ue(3,0,0)),l.mode!=="fly"))){let De={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[xe.code];De&&(_=h.next(_,...De)),(xe.code==="Enter"||xe.code==="Space")&&k(_)}}),addEventListener("keyup",xe=>{W[xe.code]=!1}),addEventListener("blur",()=>{for(let xe in W)W[xe]=!1;Q.fire=Q.rocket=Q.bomb=!1});let de=Ft.domElement;de.addEventListener("contextmenu",xe=>xe.preventDefault());let Re=(xe,De)=>(H.setFromCamera({x:xe/innerWidth*2-1,y:1-De/innerHeight*2},Xt),ce(H.ray)),ce=xe=>{if(h.updateMatrixWorld(!0),G.setFromNormalAndCoplanarPoint(ue(0,0,1).transformDirection(h.matrixWorld),ue().setFromMatrixPosition(h.matrixWorld)),!xe.intersectPlane(G,$))return null;let De=h.worldToLocal($.clone());return Math.abs(De.x)<bs[0]/2&&Math.abs(De.y)<bs[1]/2?h.at(De.x,De.y):null};de.addEventListener("mousemove",xe=>{if(!Ht){if(document.pointerLockElement)Q.mx+=xe.movementX,Q.my+=xe.movementY;else if(l.mode!=="fly"){let De=Re(xe.clientX,xe.clientY);De&&De!==_&&Xe.hover(),De&&(_=De),de.style.cursor=De?"pointer":""}}}),de.addEventListener("mousedown",xe=>{if(!(Ht||!Q.on)){if(l.mode!=="fly"){let De=Re(xe.clientX,xe.clientY);De&&k(De);return}if(!document.pointerLockElement)return q();xe.button===1?(xe.preventDefault(),Q.bomb=!0):xe.button===2?Q.rocket=!0:Q.fire=!0}}),addEventListener("mouseup",xe=>{xe.button===1?Q.bomb=!1:xe.button===2?Q.rocket=!1:Q.fire=!1}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&l.mode==="fly"&&Q.on&&!Ht&&F()});let Z={id:null,x:0,y:0,sx:0,sy:0},Y=sn("pad");de.addEventListener("touchstart",xe=>{xe.preventDefault();for(let De of xe.changedTouches)if(l.mode!=="fly"){let Be=Re(De.clientX,De.clientY);Be&&k(Be)}else Z.id===null&&Object.assign(Z,{id:De.identifier,x:De.clientX,y:De.clientY,sx:0,sy:0})},{passive:!1}),de.addEventListener("touchmove",xe=>{xe.preventDefault();for(let De of xe.changedTouches)if(De.identifier===Z.id){let Be=Math.min(innerWidth,innerHeight)*.17;Z.sx=Le((De.clientX-Z.x)/Be,-1,1),Z.sy=Le((De.clientY-Z.y)/Be,-1,1)}},{passive:!1});for(let xe of["touchend","touchcancel"])de.addEventListener(xe,De=>{for(let Be of De.changedTouches)Be.identifier===Z.id&&(Z.id=null,Z.sx=Z.sy=0)});for(let[xe,De]of[["bfire","fire"],["brock","rocket"],["bbomb","bomb"]]){sn(xe).addEventListener("touchstart",Be=>{Be.preventDefault(),Q[De]=!0},{passive:!1});for(let Be of["touchend","touchcancel"])sn(xe).addEventListener(Be,()=>{Q[De]=!1})}sn("broll").addEventListener("touchstart",xe=>{xe.preventDefault(),E.spin(Z.sx<0?-1:1)},{passive:!1}),sn("bstop").addEventListener("touchstart",xe=>{xe.preventDefault(),F()},{passive:!1});let ee=xe=>[0,1].map(De=>{let Be=Ft.xr[xe](De);return Be.addEventListener("connected",et=>{Be.userData.side=et.data.handedness,Be.userData.src=et.data}),Be.addEventListener("disconnected",()=>{Be.userData.side=Be.userData.src=null}),pi.add(Be),Be}),we=ee("getControllerGrip"),O=ee("getController"),ne=(xe,De=we)=>De.find(Be=>Be.userData.side===xe),me=xe=>ne(xe)?.userData.src?.gamepad;y=(xe,De)=>{for(let Be of["left","right"])me(Be)?.hapticActuators?.[0]?.pulse?.(Le(xe),De)};let Ce=new ct(new cs(.0025,.0025,1,6).rotateX(Math.PI/2).translate(0,0,-.5),new ls({color:"#ffd98a",transparent:!0,opacity:.75,depthTest:!1})),Fe=new ct(new Tr(.016,20),new ls({color:"#ffffff",depthTest:!1}));Ce.renderOrder=31,Fe.renderOrder=32,Ce.visible=Fe.visible=!1,Tn.add(Ce,Fe);let re="right",he={},Ne=null,ae={x:0,y:0,yaw:0,thr:0,bomb:!1,fire:!1,rocket:!1,aimed:!1},Se=new bt,Oe=new bt,Ye=new bt,qe=new bt,ke=new lt,nt=new lt,vt=new lt,z=ue(),tt=ue(),st=ue(),Et=ue(1,1,1),Ve=new Sn(0,0,0,"YXZ"),Pt=ue(0,1,0),je=xe=>Math.abs(xe)<.12?0:(xe-Math.sign(xe)*.12)/.88,it=(xe,De)=>{Object.assign(ae,{x:0,y:0,yaw:0,thr:0,bomb:!1,fire:!1,rocket:!1,aimed:!1});let Be=0;if(De){let et=me("left"),R=me("right"),N=!!R?.buttons[4]?.pressed,J=!!R?.buttons[5]?.pressed,K=!!et?.buttons[5]?.pressed||!!et?.buttons[4]?.pressed,I=(R?.buttons[0]?.value||0)>.5,ve=(et?.buttons[0]?.value||0)>.5,Ae=je(R?.axes[2]||0),Pe=je(R?.axes[3]||0),ze=je(et?.axes[2]||0),Ge=je(et?.axes[3]||0),We=ne("right");if((R?.buttons[1]?.value||0)>.5&&We&&l.mode==="fly"?(Se.copy(We.quaternion),Ne||(Ne=Se.clone().invert()),Oe.copy(Ne).premultiply(Se),z.set(0,1,0).applyQuaternion(Oe),ge&&z.applyQuaternion(qe.setFromAxisAngle(Pt,-ge.y)),Ae=Le(Math.atan2(z.x,z.y)/.55,-1,1),Pe=Le(Math.atan2(z.z,z.y)/.45,-1,1),Math.abs(Ae)<.07&&(Ae=0),Math.abs(Pe)<.07&&(Pe=0)):Ne=null,l.mode==="fly"){ae.x=Ae,Be=Pe,ae.yaw=ze,ae.thr=-Ge,ae.fire=I,ae.rocket=ve;let $e=x.mission===2;ae.bomb=$e&&(N||(et?.buttons[1]?.value||0)>.5);let Je=!!R?.buttons[3]?.pressed||N&&!$e||J;Je&&!he.k&&E.spin(Ae<0||J&&!N?-1:1)&&Xe.whizz(ue(2,0,0)),he.k=Je,K&&!he.y&&F()}else{I&&!he.tr&&(re==="right"?k(_):re="right"),ve&&!he.tl&&(re==="left"?k(_):re="left");let $e=Math.abs(Ae)>Math.abs(ze)?Ae:ze,Je=Math.abs(Pe)>Math.abs(Ge)?Pe:Ge,at=Math.max(Math.abs($e),Math.abs(Je))>.6;at&&!he.big&&(_=Math.abs($e)>Math.abs(Je)?h.next(_,Math.sign($e),0):h.next(_,0,Math.sign(Je)),he.stick=3),he.big=at,K&&!he.y&&l.mode==="pause"&&k("on")}Object.assign(he,{tr:I,tl:ve,y:K}),he.stick=(he.stick||0)-xe}else if(Q.on){ae.thr=(W.KeyW?1:0)-(W.KeyS?1:0),ae.yaw=(W.KeyD?1:0)-(W.KeyA?1:0),ae.fire=Q.fire||!!W.Space,ae.rocket=Q.rocket||!!W.KeyX,ae.bomb=Q.bomb||!!W.KeyF;let et=(W.ArrowRight?1:0)-(W.ArrowLeft?1:0),R=(W.ArrowDown?1:0)-(W.ArrowUp?1:0);if(Ht)ae.x=Math.sign(Z.sx)*Math.abs(Z.sx)**1.4,Be=Math.sign(Z.sy)*Math.abs(Z.sy)**1.4;else if(et||R)Q.kx=xt(Q.kx||0,et,jt(xe,7)),Q.ky=xt(Q.ky||0,R,jt(xe,7)),ae.x=Q.kx,Be=Q.ky,C.set(0,0,-1).applyQuaternion(T.q);else{Q.kx=Q.ky=0;let N=z.set(1,0,0).applyQuaternion(Xt.getWorldQuaternion(Se)),J=tt.set(0,1,0).applyQuaternion(Se),K=.0021*(l.flip?-1:1);C.addScaledVector(N,Q.mx*.0021).addScaledVector(J,-Q.my*K).normalize(),st.copy(C).applyQuaternion(Ye.copy(T.q).invert()),Math.acos(Le(-st.z,-1,1))>.62&&(st.set(st.x,st.y,0).normalize().multiplyScalar(Math.sin(.62)),st.z=-Math.cos(.62),C.copy(st).applyQuaternion(T.q));let ve=Math.atan2(st.x,-st.z),Ae=Math.atan2(st.y,-st.z),Pe=Math.abs(ve)<.02?0:ve;ae.x=Le(Pe*3.4,-1,1),ae.y=Le(Ae*4.2,-.8,1),ae.yaw=Le(ve*5,-1,1),ae.aimed=!0}}Q.mx=Q.my=0,ae.aimed||(ae.y=Le(Be*(l.flip?-1:1),-1,1)),(S>0||l.mode!=="fly")&&(ae.fire=ae.rocket=ae.bomb=!1)},L={right:new lt().makeBasis(ue(0,1,0),ue(0,0,-1),ue(-1,0,0)),left:new lt().makeBasis(ue(0,-1,0),ue(0,0,-1),ue(1,0,0)),flat:new lt().makeBasis(ue(-1,0,0),ue(0,0,-1),ue(0,-1,0))},b=[0,0],ie=ue(),Me=ue(),oe=(xe,De)=>{a.forEach((Be,et)=>{let R=Be.left?"left":"right",N=ne(R),J=Be.left?s.lever:s.stick.a.visible?s.stick.a:s.stick.b;J.updateMatrix(),nt.copy(J.matrix).multiply(vt.makeTranslation(...Be.left?_e.left:_e.right)).multiply(vt.makeRotationFromEuler(Be.left?_e.le:_e.re)).multiply(Be.left?L.flat:L.right),nt.decompose(ie,Se,st);let K=0;De&&N?.visible&&N.position.lengthSq()>.001&&(N.updateMatrixWorld(!0),vt.copy(ke).invert().multiply(N.matrixWorld).multiply(L[R]).decompose(Me,Oe,st),K=ie.distanceTo(Me)>.4||l.mode!=="fly"?1:0),b[et]=xt(b[et],K,jt(xe,9)),b[et]>.01&&(ie.lerp(Me,b[et]),Se.slerp(Oe,b[et]));let I=Be.u;I.uM.value=ke,I.uH.value.compose(ie,Se,Et),I.uOp.value=b[et]*.6,I.u0.value.set(0,-.116,-.025).applyMatrix4(I.uH.value);let ve=Be.left?-1:1;I.u2.value.set(ve*.2,-.27,.1),I.u1.value.copy(I.u2.value).add(I.u0.value).multiplyScalar(.5).add(z.set(ve*.13,-.12,.05))})},_e={right:ue(0,.425,.031),left:ue(.022,.15,0),re:new Sn(-.12,.25,0),le:new Sn(.25,0,0)},be=xe=>{let De=s.u.uN.value,Be=T.v*3.6,et=Math.max(0,T.p.y-0),R=z.set(0,0,-1).applyQuaternion(T.q),N=T.vel.y,J=Math.atan2(R.x,-R.z),K=x.falling?1:0,I=jt(xe,6),ve=(ze,Ge)=>{De[ze].x+=(Ge*Jr-De[ze].x)*I};ve(0,-150+300*Le(Be/800)),De[1].x=et%1e3/1e3*6.2832,De[1].y=et/1e4*6.2832,ve(3,Le(N/40,-1,1)*170),ve(4,Le(T.bank,-1,1)*26),De[4].y=xt(De[4].y,Le(-T.yaw*.5,-.3,.3),I),De[5].x=J,ve(6,-135+270*(.25+.62*T.thr)*(K?.1:1)),ve(7,-135+270*(.42+.26*T.thr));let Ae=1-x.hull/_t[x.kind].hull;ve(8,-135+270*(.66+Ae*.3)),ve(9,-135+270*(.68-Ae*.5)),ve(10,-135+270*(.86-x.t*4e-4));let Pe=new Date;De[11].x=Pe.getMinutes()/60*6.2832,De[11].y=(Pe.getHours()%12/12+Pe.getMinutes()/720)*6.2832,s.u.uAtt.value.set(Math.asin(Le(R.y,-1,1)),T.bank),s.u.uWarn.value.set(Ae>.62&&x.t%.6<.3?1:.04,x.rockets>0?1:.04)},se=()=>{let xe=_t[x.kind];if(x.mode==="menu"){s.words.forEach(I=>{I.visible=!1});return}s.words.forEach(I=>{I.visible=!0});let De=(I,ve,Ae)=>{let Pe=I.createLinearGradient(0,0,0,Ae);Pe.addColorStop(0,"#26282a"),Pe.addColorStop(1,"#121314"),I.fillStyle=Pe,I.beginPath(),I.roundRect(2,2,ve-4,Ae-4,22),I.fill(),I.strokeStyle="#5e6058",I.lineWidth=5,I.stroke();for(let[ze,Ge]of[[20,20],[ve-20,20],[20,Ae-20],[ve-20,Ae-20]])I.fillStyle="#8b887d",I.beginPath(),I.arc(ze,Ge,8,0,7),I.fill(),I.strokeStyle="#222",I.lineWidth=3,I.beginPath(),I.moveTo(ze-5,Ge-4),I.lineTo(ze+5,Ge+4),I.stroke()},Be="#e9e2c8",et=(I,ve,Ae,Pe,ze,Ge=74,We=124)=>{let $e=[...Pe],Je=$e.reduce((wt,gt)=>wt+(gt==="."?24:Ge+6),0),at=ve-Je/2;for(let wt of $e){if(wt==="."){I.fillStyle=Be,I.beginPath(),I.arc(at+11,Ae+We/2-12,7,0,7),I.fill(),at+=24;continue}let gt=I.createLinearGradient(0,Ae-We/2,0,Ae+We/2);gt.addColorStop(0,"#77715c"),gt.addColorStop(.3,"#f3ecd2"),gt.addColorStop(.7,"#e6dcbb"),gt.addColorStop(1,"#6a6450"),I.fillStyle=gt,I.fillRect(at,Ae-We/2,Ge,We),I.fillStyle=ze,Un(I,We*.86),I.textAlign="center",I.fillText(wt,at+Ge/2,Ae+5),at+=Ge+6}},R=(x.togo/1e3).toFixed(1),N=x.togo<5e3;s.words[0].draw([R,x.left,N,x.mission].join(),(I,ve,Ae)=>{De(I,ve,Ae),I.fillStyle=Be,Un(I,44);let Pe=x.mission===2;I.fillText(Pe?"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA":"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",ve*.78,Ae*.21),I.fillText(Pe?"\u05E7\u05F4\u05DE \u05DC\u05EA\u05D7\u05E0\u05D4":"\u05E7\u05F4\u05DE \u05DC\u05D2\u05E9\u05E8",ve*.32,Ae*.21),et(I,ve*.78,Ae*.6,String(x.left),"#1b1a16"),et(I,ve*.32,Ae*.6,R.padStart(4,"0"),N?"#b3220f":"#1b1a16")});let J=Math.round(Le(x.hull/xe.hull)*24),K=Math.round(x.heat*24);s.words[1].draw([J,K,x.rockets,x.lives,x.jam>0,x.mission,x.bombs].join(),(I,ve,Ae)=>{De(I,ve,Ae);let Pe=(Ge,We,$e,Je)=>{I.fillStyle=Be,Un(I,42),I.textAlign="right",I.fillText(Ge,ve-38,We);let at=40,wt=ve-210;I.fillStyle="#060707",I.fillRect(at,We-19,wt,36);for(let gt=0;gt<24;gt++)I.fillStyle=gt<$e?Je:"rgba(233,226,200,.10)",I.fillRect(at+wt-(gt+1)*wt/24+2,We-15,wt/24-4,28)};Pe("\u05DE\u05D8\u05D5\u05E1",Ae*.21,J,J>14?"#b9cf8a":J>7?"#f0b83f":"#f0573a"),Pe("\u05D7\u05D5\u05DD",Ae*.43,K,x.jam>0?"#ff4a2a":"#e9964a"),I.fillStyle=Be,Un(I,42),I.textAlign="right",I.fillText("\u05E8\u05E7\u05D8\u05D5\u05EA",ve-38,Ae*.72);let ze=x.mission===2;if(ze)for(let Ge=0;Ge<2;Ge++){let We=214+Ge*42,$e=Ae*.71;I.fillStyle=Ge<x.bombs?"#c9d18a":"rgba(233,226,200,.16)",I.beginPath(),I.ellipse(We,$e+6,15,26,0,0,7),I.fill(),I.fillRect(We-5,$e-32,10,16),I.fillRect(We-15,$e-34,30,8)}for(let Ge=0;Ge<(ze?Math.min(4,xe.rockets):xe.rockets);Ge++){let We=ve-208-Ge*34,$e=Ae*.71;I.fillStyle=Ge<x.rockets?"#f0b83f":"rgba(233,226,200,.16)",I.beginPath(),I.moveTo(We,$e-34),I.quadraticCurveTo(We+11,$e-20,We+10,$e-6),I.lineTo(We+10,$e+18),I.lineTo(We+15,$e+32),I.lineTo(We-15,$e+32),I.lineTo(We-10,$e+18),I.lineTo(We-10,$e-6),I.quadraticCurveTo(We-11,$e-20,We,$e-34),I.fill()}for(let Ge=0;Ge<Math.max(0,x.lives);Ge++){let We=52+Ge*38,$e=Ae*.71;I.fillStyle=Be,I.fillRect(We-15,$e-7,30,9),I.fillRect(We-3,$e-22,6,42),I.fillRect(We-8,$e+13,16,6)}I.textAlign="center"})},fe=ue(),ye=ue(),g=ue(),w=()=>{if(c.begin(),u.visible=!1,l.mode!=="fly"||x.falling)return c.end();Se.copy(Xt.getWorldQuaternion(Oe)),g.set(0,0,-1).applyQuaternion(T.q),fe.set(1,0,0).applyQuaternion(T.q),ye.set(0,1,0).applyQuaternion(T.q);let xe=null,De=1e9;for(let N of x.foes){if(N.state==="fall"||N.state==="gone")continue;z.copy(N.p).sub(T.p),N.car&&(z.y+=2.5);let J=z.length(),K=z.dot(g)/J;if(N.car)K>.2&&(x.mark===N?J>190:N.k==="flak"?J>150&&J<1700:N.k==="loco"&&J>330)&&c.put(1,z.clone().divideScalar(J),Le(9/J,.009,.1),N.k==="flak"?"#ff6a4a":"#ffc94d",Se,x.mark===N?.95:.6),J<De&&(De=J,xe={f:N,d:J,fr:K,dir:z.clone().divideScalar(J)});else if(N.big||J<2500){let I=Le(_t[N.k].span*1.25/J,.01,.3);K>.2&&(J>330||x.mark===N&&J>190)&&c.put(1,z.clone().divideScalar(J),I,N.big?"#ffc94d":"#ff6a4a",Se,x.mark===N?.95:.55);let ve=J*(N.big?1:.45)*(K>.75?1:1.5);ve<De&&(De=ve,xe={f:N,d:J,fr:K,dir:z.clone().divideScalar(J)})}}let Be=x.lead;if(Be&&Be.r<1150&&c.put(0,Be.dir,.016,Be.an<or[x.level].help*Jr&&Be.r<(Be.f.big?1e3:480)?"#ff4a2a":"#ffffff",Se,1),Be&&Be.r<1150){let N=1-(Be.f.wound||0);c.put(5,Be.dir,.025,N>.6?"#ffffff":N>.3?"#ffc94d":"#ff5a3a",Se,.9,0,40,Le(N)),x.bite>.05&&c.put(6,Be.dir,.021+(1-x.bite)*.008,"#ffffff",Se,x.bite)}if(x.hurt>.05&&x.from){tt.copy(x.from).sub(T.p);let N=tt.dot(fe),J=tt.dot(ye);c.put(7,g,.23,"#ff3a22",T.q,x.hurt*.9,Math.atan2(-N,J))}if(xe)if(xe.fr<.86){let N=xe.dir.dot(fe),J=xe.dir.dot(ye),K=Math.hypot(N,J)||1;x.mark||c.put(2,z.copy(g).addScaledVector(fe,N/K*.21).addScaledVector(ye,J/K*.21).normalize(),.036,xe.f.big?"#ffc94d":"#ff6a4a",T.q,.95,Math.atan2(-N,J))}else{let N=x.mark?{dir:z.copy(x.mark.p).sub(T.p).normalize().clone(),d:x.mark.p.distanceTo(T.p)}:xe;if(N.d>180){let J=N.d>950?(N.d/1e3).toFixed(1)+" \u05E7\u05F4\u05DE":Math.round(N.d/10)*10+" \u05DE\u05F3";u.draw(J,(I,ve,Ae)=>{Un(I,52),I.lineWidth=9,I.strokeStyle="rgba(8,12,18,.7)",I.strokeText(J,ve/2,Ae/2),I.fillStyle="#fff",I.fillText(J,ve/2,Ae/2)}),u.visible=!0;let K=Le(_t[xe.f.k].span*1.25/N.d,.01,.3);u.position.copy(N.dir).multiplyScalar(40).addScaledVector(tt.set(0,1,0).applyQuaternion(Se),-(K+.014)*40),u.quaternion.copy(Se),u.scale.setScalar(3.4)}}{z.copy(E.mate.p).sub(T.p);let N=z.length();N>60&&N<1500&&z.dot(g)/N>.3&&c.put(3,z.divideScalar(N).clone().addScaledVector(ye,.02),.007,"#8fd0ff",Se,.75)}if(x.drop&&x.bombs>0){z.copy(x.drop.p).sub(T.p);let N=z.length();c.put(8,z.divideScalar(N).clone(),x.drop.hot?.036:.029,x.drop.hot?"#ff3a22":"#8fe0ff",Se,x.drop.hot?1:.85)}let et=z.copy(x.mission===2&&E.T.ready?E.T.R.spot(E.T.R.end,tt):E.BRIDGE).sub(T.p),R=et.length();et.dot(g)/R>.3&&x.togo<12e3&&c.put(3,et.divideScalar(R).clone(),.012,"#6fd0ff",Se,.9),ae.aimed&&!Ft.xr.isPresenting&&c.put(4,C,.021,"#ffffff",Se,.8),c.end()},U=new Set(JSON.parse(localStorage.getItem("air-told")||"[]")),j=xe=>{U.has(xe)||(U.add(xe),localStorage.setItem("air-told",JSON.stringify([...U])))},pe=0,X=(xe,De)=>{if(l.mode!=="fly"||x.falling)return;let Be=(N,J,K)=>De?N:Ht?K:J;if(Math.abs(ae.x)>.3&&j("fly"),ae.thr&&j("speed"),x.shots>12&&j("gun"),x.rockets<_t[x.kind].rockets&&j("rocket"),x.spin>0&&j("roll"),x.bombed1&&j("bomb"),(pe-=xe)>0||v>-.6||x.t<5)return;let et=x.lead?.r??9999,R=[["fly",x.t>5,Be("\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D4\u05D6\u05D9\u05D6 \u05D0\u05EA \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA")],["gun",et<800,Be("\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05D0\u05E9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC")],["rocket",et<420&&U.has("gun"),Be("\u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D4","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D4","\u05E8\u05E7\u05D8\u05D4: \u05E4\u05D9\u05E6\u05D5\u05E5 \u05D2\u05D3\u05D5\u05DC")],["bomb",x.mission===2&&x.drop?.hot&&x.bombs>0,Be("\u05D4\u05E2\u05D9\u05D2\u05D5\u05DC \u05D0\u05D3\u05D5\u05DD: A, \u05DC\u05D4\u05D8\u05D9\u05DC \u05E4\u05E6\u05E6\u05D4!","\u05D4\u05E2\u05D9\u05D2\u05D5\u05DC \u05D0\u05D3\u05D5\u05DD: F, \u05DC\u05D4\u05D8\u05D9\u05DC \u05E4\u05E6\u05E6\u05D4!","\u05D4\u05E2\u05D9\u05D2\u05D5\u05DC \u05D0\u05D3\u05D5\u05DD: \u05DC\u05D4\u05D8\u05D9\u05DC \u05E4\u05E6\u05E6\u05D4!")],["speed",x.t>16&&U.has("gun"),Be("\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","W \u05D5-S: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","")],["roll",x.hurt>0&&U.has("gun"),Be(x.mission===2?"\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! B: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA":"\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! A: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! \u05D2\u05DC\u05D2\u05D5\u05DC: \u05DC\u05D4\u05EA\u05D7\u05DE\u05E7")]].find(([N,J])=>J&&!U.has(N)&&!(Ht&&N==="speed"));R&&(M(R[2],2.6,"#bfe6ff"),pe=7)},B=0,Te=+(localStorage.getItem("air-scale")||1),te=1,He=1,Ie=0,ge=null,Ke=0,rt=0,Ot=0,_n=0,yn=0,kt=0,Mn=0,bn=ue(),mi=new URLSearchParams(location.search).has("fps");function ws(xe){let De=xe-Ke,Be=Le(De/1e3||.014,.001,.045);Ke=xe;let et=Ft.xr.isPresenting;if(et&&(yn++,(kt+=De)>2e3)){let I=yn/kt*1e3;mi&&M(`${Math.round(I)}`,1.2),I<64&&l.mode==="fly"&&(t.share>.45?t.share-=.2:B<1?B=1:++Mn>3&&(Mn=0,localStorage.setItem("air-scale",Math.max(.7,Te-.1).toFixed(2)))),yn=kt=0}if(S-=Be,it(Be,et),!l.paused){if(rt+=Be,Hn.uT.value=rt,te=x.slow>0?.34:1,x.slow=(x.slow||0)-Be,te<1&&He>.95&&Xe.slow(),He=xt(He,te,jt(Be,te<1?22:5)),x.lead&&!ae.aimed&&x.lead.r<900&&x.lead.an<5*Jr){let I=xt(.5,1,Le(x.lead.an/(5*Jr)));ae.x*=I,ae.y*=I}if(E.update(Be*He,ae),x.mission===2&&E.T.ready&&l.mode==="fly"&&E.T.head){let I=E.T.head;Xe.train(I.state==="fly"?z.copy(I.p).sub(T.p):null,I.v)}else Xe.train(null);r.wind(T.vel,l.mode==="fly"?Le((T.v-60)/110):.4)}let R=x.shake*(et?.35:1)+x.rough*(et?.12:.35);if(bn.set(Ee(-1,1),Ee(-1,1),Ee(-1,1)).multiplyScalar(l.paused?0:R*.008+(T.pull>3?.001:3e-4)),l.paused||(bn.z+=x.kick*(et?.0035:.01),bn.y+=x.kick*.0016),et){!ge&&Xt.position.lengthSq()>.001&&(z.set(0,0,-1).applyQuaternion(Xt.quaternion),ge={p:Xt.position.clone(),y:Math.atan2(-z.x,-z.z)});let I=ge||{p:ue(0,1.6,0),y:0};Se.setFromAxisAngle(Pt,-I.y),pi.quaternion.copy(T.q).multiply(Se),pi.position.copy(I.p).applyQuaternion(pi.quaternion).multiplyScalar(-1).add(bn)}else{pi.quaternion.copy(T.q),pi.position.copy(bn),Xt.position.set(0,0,0),st.copy(C).applyQuaternion(Ye.copy(T.q).invert());let I=ae.aimed&&l.mode==="fly"?Le(Math.atan2(st.x,-st.z),-.6,.6)*.5:ae.x*.1,ve=ae.aimed&&l.mode==="fly"?Le(Math.atan2(st.y,-st.z),-.6,.6)*.45:ae.y*.06,Ae=jt(Be,7);Q.x=xt(Q.x,l.mode==="fly"?-I:0,Ae),Q.y=xt(Q.y,l.mode==="fly"?ve:-.03,Ae),Xt.rotation.set(Q.y-.045,Q.x+bn.x*1.2,bn.y,"YXZ"),W.KeyC&&(Xt.rotation.y+=Math.PI*.8)}pi.updateMatrixWorld(!0),Xt.isXR=et,Hn.uO.value.copy(T.p),ke.makeRotationFromQuaternion(T.q);let N=t.inside(T.p);Hn.uWhite.value=N*N*.03,N>.3&&(x.shake=Math.max(x.shake,.14*N)),Hn.uGlow.value.setRGB(1,.62,.3).multiplyScalar(Math.max(0,x.flash-.35)*.9),s.pose(ke,T.q,ae.x,(ae.aimed,ae.y),T.thr),s.u.uFlash.value=Math.min(1.4,x.flash),s.sight.uHit.value=x.lead&&x.lead.an<or[x.level].help*Jr&&x.lead.r<(x.lead.f.big?1e3:480)?1:0,be(Be),se(),oe(Be,et);let J=n.own[x.kind],K=_t[x.kind].eye;if(nt.copy(ke).multiply(vt.makeTranslation(-K[0],-K[1]-.06,-K[2])),J.matrix.copy(nt),J.matrixWorldNeedsUpdate=!0,J.material.uniforms.uSoot.value=Le(1-x.hull/_t[x.kind].hull-.3),n.begin(),E.draw(),l.mode==="menu"&&(Oe.setFromAxisAngle(Pt,.62+Math.sin(rt*.35)*.22).premultiply(T.q).multiply(Se.setFromAxisAngle(z.set(0,0,1),.32+Math.sin(rt*.5)*.12)),tt.set(Math.sin(rt*.4)*.6,6.1+Math.sin(rt*.7)*.25,-19).applyQuaternion(T.q).add(T.p),z.set(..._t[x.kind].props[0].slice(0,2),0).applyQuaternion(Oe),tt.sub(z),n.put(x.kind,tt,Oe,T.p,{fine:!0})),n.spin(x.kind,nt),n.end(),l.paused||r.update(Be*He,T.p,t.h),t.update(Be,T.p,Xt),E.T.ready&&E.T.R.update(T.p,Xt),w(),h.visible=l.mode!=="fly",h.visible&&(h.paint(x,_,l),z.set(0,l.mode==="menu"?-.12:.05,et?-2.5:-2.05).applyQuaternion(T.q),h.position.copy(z),h.quaternion.copy(T.q),!et&&Xt.aspect<1.62&&h.position.copy(z.multiplyScalar(1.62/Xt.aspect))),Ce.visible=Fe.visible=!1,et&&h.visible){let I=ne(re,O);if(I?.visible){I.updateMatrixWorld(!0),H.ray.origin.setFromMatrixPosition(I.matrixWorld),H.ray.direction.set(0,0,-1).transformDirection(I.matrixWorld);let ve=ce(H.ray);Ce.position.copy(H.ray.origin),Ce.quaternion.setFromRotationMatrix(I.matrixWorld),Ce.scale.z=ve===null?1.2:$.distanceTo(H.ray.origin),Ce.visible=!0,ve!==null&&(Fe.visible=!0,Fe.position.copy($),Fe.quaternion.copy(h.quaternion),ve&&!(he.stick>0)&&(ve!==_&&(y(.25,20),Xe.hover()),_=ve))}}if(l.mode==="fly"&&ae.thr&&!x.falling&&(v<.5||m||(x.lever||0)!==p)){let I=p=x.lever||0;M(I===0||Math.abs(I)<.12?"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA: \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA":I<0?`\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA: ${I<-.95?"\u05D4\u05DB\u05D9 \u05DC\u05D0\u05D8":"\u05DC\u05D0\u05D8"}  ${Math.round(-I*10)}/10`:`\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA: ${I>.95?"\u05D4\u05DB\u05D9 \u05DE\u05D4\u05E8":"\u05DE\u05D4\u05E8"}  ${Math.round(I*10)}/10`,1,"#bfe6ff",!0)}if(X(Be,et),v-=Be,d.visible=v>0&&!h.visible,d.visible){d.position.set(0,et?1.15:.98,-4.4).applyQuaternion(T.q),d.quaternion.copy(T.q),d.material.uniforms.a.value=Le(v*3);{let I=o-v;d.scale.setScalar(1+.35*Math.exp(-I*14)-.06*Math.exp(-I*5))}}V.material.uniforms.d.value=x.dark,V.material.uniforms.h.value=x.hurt,V.material.uniforms.g.value=Le((T.pull-5)*.22,0,.7),V.visible=x.dark>.002||x.hurt>.002||T.pull>5,g.set(0,0,-1).applyQuaternion(Xt.getWorldQuaternion(Se)),ye.set(0,1,0).applyQuaternion(Se),Xe.ears(g,ye),Xe.air(l.mode==="fly"&&!l.paused?Math.max(x.rough*.8,Le(x.shake)*.3,Hn.uWhite.value>.004?.4:0):0,l.mode==="fly"&&!l.paused&&!x.falling&&x.hull<_t[x.kind].hull*.3),(Ie-=Be)<0&&(Ie=.06,Xe.others(l.paused||l.mode!=="fly"?[]:x.foes.filter(I=>I.state!=="gone"&&!I.car).map(I=>({d:I.p.distanceToSquared(T.p),f:I})).sort((I,ve)=>I.d-ve.d).slice(0,3).filter(I=>I.d<49e4).map(({f:I})=>({big:I.big,p:I.p.clone().sub(T.p),v:(I.vel&&I.state==="fall"?I.vel:I.v2||I.v).clone().sub(T.vel)})))),Xe.fly(.45+T.thr*.5,T.thr,T.v,T.pull,l.mode==="fly"&&x.hull<_t[x.kind].hull*.38?1:0,l.paused?.15:x.falling?.5:1),et&&l.mode==="fly"&&Math.random()<.2&&y(.04+T.thr*.05,16),Y&&(Y.hidden=!(Ht&&Q.on&&l.mode==="fly")),et||(de.style.cursor=l.mode==="fly"?"none":de.style.cursor==="none"?"":de.style.cursor),(!qt||Ot++%(B?5:2)===0)&&s.shade(T.q),Ft.render(Tn,Xt)}let lr=["\u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9: \u05D4\u05D9\u05D2\u05D5\u05D9. \u05D0\u05D5 \u05DC\u05DC\u05D7\u05D5\u05E5 \u05E2\u05DC \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D4\u05D9\u05DE\u05E0\u05D9\u05EA \u05D5\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05D9\u05D3 \u05DB\u05DE\u05D5 \u05E1\u05D8\u05D9\u05E7 \u05D0\u05DE\u05D9\u05EA\u05D9","\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA","\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05E7\u05D3\u05D9\u05DE\u05D4 \u05DE\u05D4\u05E8, \u05D0\u05D7\u05D5\u05E8\u05D4 \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 A \u05D0\u05D5 B: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],Ts=["\u05D4\u05E2\u05DB\u05D1\u05E8: \u05DC\u05D0\u05DF \u05DC\u05D8\u05D5\u05E1 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA","W \u05DE\u05D4\u05E8, S \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA \xB7 P: \u05D4\u05E4\u05E1\u05E7\u05D4","C: \u05DE\u05D1\u05D8 \u05DC\u05D0\u05D7\u05D5\u05E8 \xB7 \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05D7\u05E6\u05D9\u05DD, \u05E8\u05D5\u05D5\u05D7 \u05D5-X","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],$i=["\u05D0\u05E6\u05D1\u05E2 \u05D1\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D4\u05D9\u05D2\u05D5\u05D9","\u05D4\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD, \u05E8\u05E7\u05D8\u05D5\u05EA \u05D5\u05D2\u05DC\u05D2\u05D5\u05DC","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],Es="\u05D4\u05E2\u05D9\u05D2\u05D5\u05DC \u05D4\u05EA\u05DB\u05D5\u05DC \u05DE\u05E8\u05D0\u05D4 \u05D0\u05D9\u05E4\u05D4 \u05EA\u05D9\u05E4\u05D5\u05DC \u05D4\u05E4\u05E6\u05E6\u05D4. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05DC\u05D4\u05D8\u05D9\u05DC",$r=[lr[0],"\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 A: \u05E4\u05E6\u05E6\u05D4","\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05E7\u05D3\u05D9\u05DE\u05D4 \u05DE\u05D4\u05E8, \u05D0\u05D7\u05D5\u05E8\u05D4 \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 B: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA",Es],Ki=[Ts[0],"F \u05D0\u05D5 \u05D4\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D4\u05D0\u05DE\u05E6\u05E2\u05D9: \u05E4\u05E6\u05E6\u05D4",Ts[1],Es],nl=[$i[0],"\u05D4\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD, \u05E8\u05E7\u05D8\u05D5\u05EA, \u05E4\u05E6\u05E6\u05D4 \u05D5\u05D2\u05DC\u05D2\u05D5\u05DC",Es],Pi=xe=>{l.dev=xe;let De=x.mission===2;l.help=xe==="vr"?De?$r:lr:Ht?De?nl:$i:De?Ki:Ts,l.how=De?xe==="vr"?"\u05E1\u05D8\u05D9\u05E7 \u05D9\u05DE\u05E0\u05D9: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \xB7 \u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 A: \u05E4\u05E6\u05E6\u05D4 \xB7 B: \u05D2\u05DC\u05D2\u05D5\u05DC":Ht?"\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D9\u05E8\u05D9, \u05E8\u05E7\u05D8\u05D5\u05EA \u05D5\u05E4\u05E6\u05E6\u05D4":"\u05E2\u05DB\u05D1\u05E8: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 F: \u05E4\u05E6\u05E6\u05D4 \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC":xe==="vr"?"\u05E1\u05D8\u05D9\u05E7 \u05D9\u05DE\u05E0\u05D9: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \xB7 \u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 A: \u05D2\u05DC\u05D2\u05D5\u05DC":Ht?"\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D9\u05E8\u05D9 \u05D5\u05E8\u05E7\u05D8\u05D5\u05EA":"\u05E2\u05DB\u05D1\u05E8: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC"};Pi("pc"),h.pics=n.photos(Ft),h.map=t.photo(),h.map2=t.photo2(),h.visible=d.visible=u.visible=!1,Ft.setAnimationLoop(ws),sn("say").textContent="\u05D0\u05EA\u05D4 \u05D1\u05EA\u05D0 \u05D4\u05D8\u05D9\u05D9\u05E1. \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05EA \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD, \u05D0\u05D5 \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05EA \u05D4\u05E8\u05DB\u05D1\u05EA.",sn("pc").disabled=!1;let As=xe=>{sn("page").hidden=!xe,sn("page").style.display=xe?"":"none"};sn("pc").onclick=()=>{Xe.start(),Q.on=!0,Pi("pc"),As(!1),Ht&&document.documentElement.requestFullscreen?.()?.then?.(()=>screen.orientation?.lock?.("landscape")?.catch?.(()=>{}))?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(sn("vr").hidden=!1,sn("vr").disabled=!1,sn("vr").onclick=async()=>{Xe.start();let xe;try{xe=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]})}catch(De){return Ss(De)}As(!1),Q.on=!1,ge=null,Pi("vr"),xe.addEventListener("end",()=>{As(!0),Cc(),l.mode==="fly"&&F()}),xe.addEventListener("visibilitychange",()=>{xe.visibilityState==="hidden"&&F()}),Ft.xr.setFramebufferScaleFactor(Te);try{await Ft.xr.setSession(xe),Ft.xr.setFoveation(1)}catch(De){Ss(De),xe.end().catch(()=>{});return}try{xe.supportedFrameRates?.includes(72)&&xe.updateTargetFrameRate(72)?.catch?.(()=>{})}catch{}Ft.xr.getReferenceSpace()?.addEventListener?.("reset",()=>{ge=null})}),window.air={pick:P,get R(){return E.T.R},sound:Xe,r:Ft,scene:Tn,cam:Xt,rig:pi,W:t,C:s,F:E,G:x,me:T,S:l,fx:r,U:Hn,pc:Q,keys:W,H:a,HOLD:_e,B:h,inp:ae,aim:C,press:k,pause:F,tick:ws,dress:D,craft:n,V:ue,home:()=>ge,over:()=>_}})().catch(i=>{sn("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
