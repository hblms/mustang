(()=>{var cu=0,Ol=1,uu=2;var Ir=1,hu=2,$s=3,li=0,sn=1,It=2,hs=0,pn=1,Bl=2,zl=3,kl=4,vn=5;var ds=100,du=101,fu=102,pu=103,mu=104,gu=200,Lr=201,vu=202,xu=203,Hl=204,Ks=205,_u=206,yu=207,Mu=208,bu=209,Su=210,wu=211,Tu=212,Eu=213,Au=214,Ea=0,Aa=1,Ra=2,Gs=3,Ca=4,Pa=5,Ia=6,La=7,Vl=0,Ru=1,Cu=2,kn=0,Gl=1,Wl=2,ql=3,Xl=4,Yl=5,Zl=6,Jl=7;var $l=300,wi=301,Gi=302,Dr=303,Nr=304,Ws=1e3,ni=1001,Da=1002,Wt=1003,no=1004;var Kl=1005;var on=1006,Pu=1007;var fs=1008;var xn=1009,Ql=1010,jl=1011,Qs=1012,io=1013,In=1014,Ln=1015,Dn=1016,so=1017,ro=1018,ps=1020,ec=35902,tc=35899,nc=1021,ic=1022,Qn=1023,si=1026,ci=1027,Ur=1028,ao=1029,Wi=1030,oo=1031;var lo=1033,Fr=33776,Or=33777,Br=33778,zr=33779,co=35840,uo=35841,ho=35842,fo=35843,po=36196,mo=37492,go=37496,vo=37488,xo=37489,kr=37490,_o=37491,yo=37808,Mo=37809,bo=37810,So=37811,wo=37812,To=37813,Eo=37814,Ao=37815,Ro=37816,Co=37817,Po=37818,Io=37819,Lo=37820,Do=37821,No=36492,Uo=36494,Fo=36495,Oo=36283,Bo=36284,Hr=36285,zo=36286;var pr=2300,Na=2301,wa=2302,Pl=2303,Il=2400,Ll=2401,Dl=2402;var Iu=3200;var sc=0,Lu=1,Ti="",$t="srgb",mr="srgb-linear",gr="linear",Rt="srgb";var Ta=7680;var Du=519,Nu=512,Uu=513,Fu=514,Vr=515,Ou=516,Bu=517,rc=518,ac=519,zu=35044,Nn=35048;var oc="300 es",On=2e3,vr=2001;function td(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var nd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nd.Float16Array=Float16Array);function id(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ku(){let i=xr("canvas");return i.style.display="block",i}var Oc={},qs=null;function lc(...i){let e="THREE."+i.shift();qs?qs("log",e,...i):console.log(e,...i)}function Hu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ut(...i){i=Hu(i);let e="THREE."+i.shift();if(qs)qs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=Hu(i);let e="THREE."+i.shift();if(qs)qs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ii(...i){let e=i.join(" ");e in Oc||(Oc[e]=!0,ut(...i))}function Vu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gu={[Ea]:Ea,[Ra]:Ia,[Ca]:Ca,[Gs]:Pa,[Aa]:Aa,[Ia]:Ra,[La]:La,[Pa]:Gs},ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ol=Math.PI/180,Ua=180/Math.PI;function Gr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function Mt(i,e,t){return Math.max(e,Math.min(t,i))}function sd(i,e){return(i%e+e)%e}function ll(i,e,t){return(1-t)*i+t*e}function ko(i){return Math.pow(2,Math.floor(Math.log2(i)))}function cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ad(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ft=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let c=n[s+0],h=n[s+1],d=n[s+2],u=n[s+3],o=r[a+0],v=r[a+1],_=r[a+2],y=r[a+3];if(u!==y||c!==o||h!==v||d!==_){let m=c*o+h*v+d*_+u*y;m<0&&(o=-o,v=-v,_=-_,y=-y,m=-m);let p=1-l;if(m<.9995){let M=Math.acos(m),E=Math.sin(M);p=Math.sin(p*M)/E,l=Math.sin(l*M)/E,c=c*p+o*l,h=h*p+v*l,d=d*p+_*l,u=u*p+y*l}else{c=c*p+o*l,h=h*p+v*l,d=d*p+_*l,u=u*p+y*l;let M=1/Math.sqrt(c*c+h*h+d*d+u*u);c*=M,h*=M,d*=M,u*=M}}e[t]=c,e[t+1]=h,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a],o=r[a+1],v=r[a+2],_=r[a+3];return e[t]=l*_+d*u+c*v-h*o,e[t+1]=c*_+d*o+h*u-l*v,e[t+2]=h*_+d*v+l*o-c*u,e[t+3]=d*_-l*u-c*o-h*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,h=l(n/2),d=l(s/2),u=l(r/2),o=c(n/2),v=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=o*d*u+h*v*_,this._y=h*v*u-o*d*_,this._z=h*d*_+o*v*u,this._w=h*d*u-o*v*_;break;case"YXZ":this._x=o*d*u+h*v*_,this._y=h*v*u-o*d*_,this._z=h*d*_-o*v*u,this._w=h*d*u+o*v*_;break;case"ZXY":this._x=o*d*u-h*v*_,this._y=h*v*u+o*d*_,this._z=h*d*_+o*v*u,this._w=h*d*u-o*v*_;break;case"ZYX":this._x=o*d*u-h*v*_,this._y=h*v*u+o*d*_,this._z=h*d*_-o*v*u,this._w=h*d*u+o*v*_;break;case"YZX":this._x=o*d*u+h*v*_,this._y=h*v*u+o*d*_,this._z=h*d*_-o*v*u,this._w=h*d*u-o*v*_;break;case"XZY":this._x=o*d*u-h*v*_,this._y=h*v*u-o*d*_,this._z=h*d*_+o*v*u,this._w=h*d*u+o*v*_;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],h=t[2],d=t[6],u=t[10],o=n+l+u;if(o>0){let v=.5/Math.sqrt(o+1);this._w=.25/v,this._x=(d-c)*v,this._y=(r-h)*v,this._z=(a-s)*v}else if(n>l&&n>u){let v=2*Math.sqrt(1+n-l-u);this._w=(d-c)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+h)/v}else if(l>u){let v=2*Math.sqrt(1+l-n-u);this._w=(r-h)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(c+d)/v}else{let v=2*Math.sqrt(1+u-n-l);this._w=(a-s)/v,this._x=(r+h)/v,this._y=(c+d)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,h=t._z,d=t._w;return this._x=n*d+a*l+s*h-r*c,this._y=s*d+a*c+r*l-n*h,this._z=r*d+a*h+n*c-s*l,this._w=a*d-n*l-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let h=Math.acos(l),d=Math.sin(h);c=Math.sin(c*h)/d,t=Math.sin(t*h)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ae=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,h=2*(a*s-l*n),d=2*(l*t-r*s),u=2*(r*n-a*t);return this.x=t+c*h+a*u-l*d,this.y=n+c*d+l*h-r*u,this.z=s+c*u+r*d-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cl.copy(this).projectOnVector(e),this.sub(cl)}reflect(e){return this.sub(cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new ae,Bc=new bt,dt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,h)}set(e,t,n,s,r,a,l,c,h){let d=this.elements;return d[0]=e,d[1]=s,d[2]=l,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],c=n[6],h=n[1],d=n[4],u=n[7],o=n[2],v=n[5],_=n[8],y=s[0],m=s[3],p=s[6],M=s[1],E=s[4],g=s[7],T=s[2],b=s[5],f=s[8];return r[0]=a*y+l*M+c*T,r[3]=a*m+l*E+c*b,r[6]=a*p+l*g+c*f,r[1]=h*y+d*M+u*T,r[4]=h*m+d*E+u*b,r[7]=h*p+d*g+u*f,r[2]=o*y+v*M+_*T,r[5]=o*m+v*E+_*b,r[8]=o*p+v*g+_*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],h=e[7],d=e[8];return t*a*d-t*l*h-n*r*d+n*l*c+s*r*h-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],h=e[7],d=e[8],u=d*a-l*h,o=l*c-d*r,v=h*r-a*c,_=t*u+n*o+s*v;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=u*y,e[1]=(s*h-d*n)*y,e[2]=(l*n-s*a)*y,e[3]=o*y,e[4]=(d*t-s*c)*y,e[5]=(s*r-l*t)*y,e[6]=v*y,e[7]=(n*c-h*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*l)+a+e,-s*h,s*c,-s*(-h*a+c*l)+l+t,0,0,1),this}scale(e,t){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ul.makeScale(e,t)),this}rotate(e){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ul.makeRotation(-e)),this}translate(e,t){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ul=new dt,zc=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function od(){let i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ti?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:zc,fromXYZ:kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:zc,fromXYZ:kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),i}var yt=od();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Cs,Fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cs===void 0&&(Cs=xr("canvas")),Cs.width=e.width,Cs.height=e.height;let s=Cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Cs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ld=0,Xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Gr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(hl(s[a].image)):r.push(hl(s[a]))}else r=hl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var cd=0,dl=new ae,ln=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ni,s=ni,r=on,a=fs,l=Qn,c=xn,h=i.DEFAULT_ANISOTROPY,d=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Gr(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ws:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ws:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=$l;ln.DEFAULT_ANISOTROPY=1;var Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],d=c[4],u=c[8],o=c[1],v=c[5],_=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(d-o)<.01&&Math.abs(u-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+o)<.1&&Math.abs(u+y)<.1&&Math.abs(_+m)<.1&&Math.abs(h+v+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(h+1)/2,g=(v+1)/2,T=(p+1)/2,b=(d+o)/4,f=(u+y)/4,A=(_+m)/4;return E>g&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=b/n,r=f/n):g>T?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=b/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=f/r,s=A/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-_)*(m-_)+(u-y)*(u-y)+(o-d)*(o-d));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(u-y)/M,this.z=(o-d)/M,this.w=Math.acos((h+v+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oa=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Oa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_r=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ct=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,c,h,d,u,o,v,_,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,h,d,u,o,v,_,y,m)}set(e,t,n,s,r,a,l,c,h,d,u,o,v,_,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=c,p[2]=h,p[6]=d,p[10]=u,p[14]=o,p[3]=v,p[7]=_,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),a=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let o=a*d,v=a*u,_=l*d,y=l*u;t[0]=c*d,t[4]=-c*u,t[8]=h,t[1]=v+_*h,t[5]=o-y*h,t[9]=-l*c,t[2]=y-o*h,t[6]=_+v*h,t[10]=a*c}else if(e.order==="YXZ"){let o=c*d,v=c*u,_=h*d,y=h*u;t[0]=o+y*l,t[4]=_*l-v,t[8]=a*h,t[1]=a*u,t[5]=a*d,t[9]=-l,t[2]=v*l-_,t[6]=y+o*l,t[10]=a*c}else if(e.order==="ZXY"){let o=c*d,v=c*u,_=h*d,y=h*u;t[0]=o-y*l,t[4]=-a*u,t[8]=_+v*l,t[1]=v+_*l,t[5]=a*d,t[9]=y-o*l,t[2]=-a*h,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let o=a*d,v=a*u,_=l*d,y=l*u;t[0]=c*d,t[4]=_*h-v,t[8]=o*h+y,t[1]=c*u,t[5]=y*h+o,t[9]=v*h-_,t[2]=-h,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let o=a*c,v=a*h,_=l*c,y=l*h;t[0]=c*d,t[4]=y-o*u,t[8]=_*u+v,t[1]=u,t[5]=a*d,t[9]=-l*d,t[2]=-h*d,t[6]=v*u+_,t[10]=o-y*u}else if(e.order==="XZY"){let o=a*c,v=a*h,_=l*c,y=l*h;t[0]=c*d,t[4]=-u,t[8]=h*d,t[1]=o*u+y,t[5]=a*d,t[9]=v*u-_,t[2]=_*u-v,t[6]=l*d,t[10]=y*u+o}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ud,e,hd)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Di.crossVectors(n,En),Di.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Di.crossVectors(n,En)),Di.normalize(),jr.crossVectors(En,Di),s[0]=Di.x,s[4]=jr.x,s[8]=En.x,s[1]=Di.y,s[5]=jr.y,s[9]=En.y,s[2]=Di.z,s[6]=jr.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],c=n[8],h=n[12],d=n[1],u=n[5],o=n[9],v=n[13],_=n[2],y=n[6],m=n[10],p=n[14],M=n[3],E=n[7],g=n[11],T=n[15],b=s[0],f=s[4],A=s[8],D=s[12],P=s[1],V=s[5],k=s[9],F=s[13],q=s[2],W=s[6],K=s[10],C=s[14],H=s[3],$=s[7],G=s[11],he=s[15];return r[0]=a*b+l*P+c*q+h*H,r[4]=a*f+l*V+c*W+h*$,r[8]=a*A+l*k+c*K+h*G,r[12]=a*D+l*F+c*C+h*he,r[1]=d*b+u*P+o*q+v*H,r[5]=d*f+u*V+o*W+v*$,r[9]=d*A+u*k+o*K+v*G,r[13]=d*D+u*F+o*C+v*he,r[2]=_*b+y*P+m*q+p*H,r[6]=_*f+y*V+m*W+p*$,r[10]=_*A+y*k+m*K+p*G,r[14]=_*D+y*F+m*C+p*he,r[3]=M*b+E*P+g*q+T*H,r[7]=M*f+E*V+g*W+T*$,r[11]=M*A+E*k+g*K+T*G,r[15]=M*D+E*F+g*C+T*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],h=e[13],d=e[2],u=e[6],o=e[10],v=e[14],_=e[3],y=e[7],m=e[11],p=e[15],M=c*v-h*o,E=l*v-h*u,g=l*o-c*u,T=a*v-h*d,b=a*o-c*d,f=a*u-l*d;return t*(y*M-m*E+p*g)-n*(_*M-m*T+p*b)+s*(_*E-y*T+p*f)-r*(_*g-y*b+m*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10];return t*(a*d-l*h)-n*(r*d-l*c)+s*(r*h-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],h=e[7],d=e[8],u=e[9],o=e[10],v=e[11],_=e[12],y=e[13],m=e[14],p=e[15],M=t*l-n*a,E=t*c-s*a,g=t*h-r*a,T=n*c-s*l,b=n*h-r*l,f=s*h-r*c,A=d*y-u*_,D=d*m-o*_,P=d*p-v*_,V=u*m-o*y,k=u*p-v*y,F=o*p-v*m,q=M*F-E*k+g*V+T*P-b*D+f*A;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/q;return e[0]=(l*F-c*k+h*V)*W,e[1]=(s*k-n*F-r*V)*W,e[2]=(y*f-m*b+p*T)*W,e[3]=(o*b-u*f-v*T)*W,e[4]=(c*P-a*F-h*D)*W,e[5]=(t*F-s*P+r*D)*W,e[6]=(m*g-_*f-p*E)*W,e[7]=(d*f-o*g+v*E)*W,e[8]=(a*k-l*P+h*A)*W,e[9]=(n*P-t*k-r*A)*W,e[10]=(_*b-y*g+p*M)*W,e[11]=(u*g-d*b-v*M)*W,e[12]=(l*D-a*V-c*A)*W,e[13]=(t*V-n*D+s*A)*W,e[14]=(y*E-_*T-m*M)*W,e[15]=(d*T-u*E+o*M)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,c=e.z,h=r*a,d=r*l;return this.set(h*a+n,h*l-s*c,h*c+s*l,0,h*l+s*c,d*l+n,d*c-s*a,0,h*c-s*l,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,h=r+r,d=a+a,u=l+l,o=r*h,v=r*d,_=r*u,y=a*d,m=a*u,p=l*u,M=c*h,E=c*d,g=c*u,T=n.x,b=n.y,f=n.z;return s[0]=(1-(y+p))*T,s[1]=(v+g)*T,s[2]=(_-E)*T,s[3]=0,s[4]=(v-g)*b,s[5]=(1-(o+p))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(_+E)*f,s[9]=(m-M)*f,s[10]=(1-(o+y))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ps.set(s[0],s[1],s[2]).length(),l=Ps.set(s[4],s[5],s[6]).length(),c=Ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xn.copy(this);let h=1/a,d=1/l,u=1/c;return Xn.elements[0]*=h,Xn.elements[1]*=h,Xn.elements[2]*=h,Xn.elements[4]*=d,Xn.elements[5]*=d,Xn.elements[6]*=d,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,t.setFromRotationMatrix(Xn),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,s,r,a,l=On,c=!1){let h=this.elements,d=2*r/(t-e),u=2*r/(n-s),o=(t+e)/(t-e),v=(n+s)/(n-s),_,y;if(c)_=r/(a-r),y=a*r/(a-r);else if(l===On)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(l===vr)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=o,h[12]=0,h[1]=0,h[5]=u,h[9]=v,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=On,c=!1){let h=this.elements,d=2/(t-e),u=2/(n-s),o=-(t+e)/(t-e),v=-(n+s)/(n-s),_,y;if(c)_=1/(a-r),y=a/(a-r);else if(l===On)_=-2/(a-r),y=-(a+r)/(a-r);else if(l===vr)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=0,h[12]=o,h[1]=0,h[5]=u,h[9]=0,h[13]=v,h[2]=0,h[6]=0,h[10]=_,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ps=new ae,Xn=new ct,ud=new ae(0,0,0),hd=new ae(1,1,1),Di=new ae,jr=new ae,En=new ae,Hc=new ct,Vc=new bt,Sn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],h=s[5],d=s[9],u=s[2],o=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(o,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,v),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-u,v),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(o,v),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,v));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(o,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,v),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dd=0,Gc=new ae,Is=new bt,vi=new ct,ea=new ae,ur=new ae,fd=new ae,pd=new bt,Wc=new ae(1,0,0),qc=new ae(0,1,0),Xc=new ae(0,0,1),Yc={type:"added"},md={type:"removed"},Ls={type:"childadded",child:null},fl={type:"childremoved",child:null},pl=!0,ml=!0,Bn=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ae,t=new Sn,n=new bt,s=new ae(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new dt}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=pl,this.matrixWorldAutoUpdate=ml,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(Wc,e)}rotateY(e){return this.rotateOnAxis(qc,e)}rotateZ(e){return this.rotateOnAxis(Xc,e)}translateOnAxis(e,t){return Gc.copy(e).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wc,e)}translateY(e){return this.translateOnAxis(qc,e)}translateZ(e){return this.translateOnAxis(Xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ea.copy(e):ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(ur,ea,this.up):vi.lookAt(ea,ur,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(vi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yc),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(md),fl.child=e,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yc),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let u=c[h];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),h=a(e.textures),d=a(e.images),u=a(e.shapes),o=a(e.skeletons),v=a(e.animations),_=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),o.length>0&&(n.skeletons=o),v.length>0&&(n.animations=v),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){let c=[];for(let h in l){let d=l[h];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml=e}};Bn.DEFAULT_UP=new ae(0,1,0);var Cn=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gd={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(h,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],o=d.position.distanceTo(u.position),v=.02,_=.005;h.inputState.pinching&&o>v+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&o<=v-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(gd)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},es={h:0,s:0,l:0};function gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var pt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=sd(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gl(a,r,e+1/3),this.g=gl(a,r,e),this.b=gl(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=$t){function n(r){r!==void 0&&parseFloat(r)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$t){let n=Wu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return yt.workingToColorSpace(fn.copy(this),e),Math.round(Mt(fn.r*255,0,255))*65536+Math.round(Mt(fn.g*255,0,255))*256+Math.round(Mt(fn.b*255,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,h,d=(l+a)/2;if(l===a)c=0,h=0;else{let u=a-l;switch(h=d<=.5?u/(a+l):u/(2-a-l),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=d,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=$t){yt.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==$t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(es),Yn.s===0&&(Yn.h=es.h),es.s===0&&(es.h=Yn.h);let n=ll(Yn.h,es.h,t),s=ll(Yn.s,es.s,t),r=ll(Yn.l,es.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new pt;pt.NAMES=Wu;var $n=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new ae,xi=new ae,vl=new ae,_i=new ae,Ds=new ae,Ns=new ae,Zc=new ae,xl=new ae,_l=new ae,yl=new ae,Ml=new Dt,bl=new Dt,Sl=new Dt,yr=class i{constructor(e=new ae,t=new ae,n=new ae){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),xi.subVectors(n,t),vl.subVectors(e,t);let a=Zn.dot(Zn),l=Zn.dot(xi),c=Zn.dot(vl),h=xi.dot(xi),d=xi.dot(vl),u=a*h-l*l;if(u===0)return r.set(0,0,0),null;let o=1/u,v=(h*c-l*d)*o,_=(a*d-l*c)*o;return r.set(1-v-_,_,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,s,r,a,l,c){return this.getBarycoord(e,t,n,s,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(a,_i.y),c.addScaledVector(l,_i.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ml.setScalar(0),bl.setScalar(0),Sl.setScalar(0),Ml.fromBufferAttribute(e,t),bl.fromBufferAttribute(e,n),Sl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ml,r.x),a.addScaledVector(bl,r.y),a.addScaledVector(Sl,r.z),a}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),xi.subVectors(e,t),Zn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Zn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Ds.subVectors(s,n),Ns.subVectors(r,n),xl.subVectors(e,n);let c=Ds.dot(xl),h=Ns.dot(xl);if(c<=0&&h<=0)return t.copy(n);_l.subVectors(e,s);let d=Ds.dot(_l),u=Ns.dot(_l);if(d>=0&&u<=d)return t.copy(s);let o=c*u-d*h;if(o<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(n).addScaledVector(Ds,a);yl.subVectors(e,r);let v=Ds.dot(yl),_=Ns.dot(yl);if(_>=0&&v<=_)return t.copy(r);let y=v*h-c*_;if(y<=0&&h>=0&&_<=0)return l=h/(h-_),t.copy(n).addScaledVector(Ns,l);let m=d*_-v*u;if(m<=0&&u-d>=0&&v-_>=0)return Zc.subVectors(r,s),l=(u-d)/(u-d+(v-_)),t.copy(s).addScaledVector(Zc,l);let p=1/(m+y+o);return a=y*p,l=o*p,t.copy(n).addScaledVector(Ds,a).addScaledVector(Ns,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Oi=class{constructor(e=new ae(1/0,1/0,1/0),t=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(hr),na.subVectors(this.max,hr),Us.subVectors(e.a,hr),Fs.subVectors(e.b,hr),Os.subVectors(e.c,hr),!wl(vd,Us,Fs,Os,na)))return!1;Ni.subVectors(Fs,Us),Ui.subVectors(Os,Fs),ts.subVectors(Us,Os);let t=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-ts.z,ts.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,ts.z,0,-ts.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-ts.y,ts.x,0];return wl(t,Us,Fs,Os,na)?(ia.crossVectors(Ni,Ui),t=[ia.x,ia.y,ia.z],wl(t,Us,Fs,Os,na)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],Jn=new ae,ta=new Oi,Us=new ae,Fs=new ae,Os=new ae,Ni=new ae,Ui=new ae,ts=new ae,hr=new ae,na=new ae,ia=new ae,ns=new ae,vd=[1,0,0,0,1,0,0,0,1];function wl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ns.fromArray(i,r);let l=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),c=e.dot(ns),h=t.dot(ns),d=n.dot(ns);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>l)return!1}return!0}var Jt=new ae,sa=new ft,xd=0,Lt=class extends ri{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zu,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix3(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyMatrix4(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.applyNormalMatrix(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jt.fromBufferAttribute(this,t),Jt.transformDirection(e),this.setXYZ(t,Jt.x,Jt.y,Jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ad(e,this.array)}};var rs=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var as=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},_d=new Oi,dr=new ae,Tl=new ae,Bi=class{constructor(e=new ae,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_d.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(Tl)),this.expandByPoint(dr.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yd=0,Fn=new ct,El=new Bn,Bs=new ae,An=new Oi,fr=new Oi,ei=new ae,ra=new ae,aa=new ae,Ct=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(td(e)?as:rs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return El.lookAt(e),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(ra.addVectors(this.boundingBox.min,An.min),aa.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(ra),this.boundingBox.expandByPoint(aa)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];fr.setFromBufferAttribute(l),this.morphTargetsRelative?(ra.addVectors(An.min,fr.min),aa.addVectors(An.max,fr.max),An.expandByPoint(ra),An.expandByPoint(aa)):(An.expandByPoint(fr.min),An.expandByPoint(fr.max))}An.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ei.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ei));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let h=0,d=l.count;h<d;h++)ei.fromBufferAttribute(l,h),c&&(Bs.fromBufferAttribute(e,h),ei.add(Bs)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],h=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new ae,c[D]=new ae;let d=new ae,u=new ae,o=new ae,v=new ft,_=new ft,y=new ft,m=new ae,p=new ae;function M(D,P,V){h[D]=h[P]=h[V]=1,d.fromBufferAttribute(n,D),u.fromBufferAttribute(n,P),o.fromBufferAttribute(n,V),v.fromBufferAttribute(r,D),_.fromBufferAttribute(r,P),y.fromBufferAttribute(r,V),u.sub(d),o.sub(d),_.sub(v),y.sub(v);let k=1/(_.x*y.y-y.x*_.y);isFinite(k)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(o,-_.y).multiplyScalar(k),p.copy(o).multiplyScalar(_.x).addScaledVector(u,-y.x).multiplyScalar(k),l[D].add(m),l[P].add(m),l[V].add(m),c[D].add(p),c[P].add(p),c[V].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,P=E.length;D<P;++D){let V=E[D],k=V.start,F=V.count;for(let q=k,W=Math.min(e.count,k+F);q<W;q+=3)M(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let g=new ae,T=new ae,b=new ae,f=new ae;function A(D){b.fromBufferAttribute(s,D),f.copy(b);let P=l[D];g.copy(P),g.sub(b.multiplyScalar(b.dot(P))).normalize(),g.lengthSq()===0&&(Math.abs(f.x)<.9?g.set(1,0,0):g.set(0,1,0),g.crossVectors(f,g).normalize()),T.crossVectors(f,P);let k=T.dot(c[D])<0?-1:1;a.setXYZW(D,g.x,g.y,g.z,k)}for(let D=0,P=n.count;D<P;++D)h[D]&&A(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let o=0,v=n.count;o<v;o++)n.setXYZ(o,0,0,0);let s=new ae,r=new ae,a=new ae,l=new ae,c=new ae,h=new ae,d=new ae,u=new ae;if(e)for(let o=0,v=e.count;o<v;o+=3){let _=e.getX(o+0),y=e.getX(o+1),m=e.getX(o+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,m),l.add(d),c.add(d),h.add(d),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let o=0,v=t.count;o<v;o+=3)s.fromBufferAttribute(t,o+0),r.fromBufferAttribute(t,o+1),a.fromBufferAttribute(t,o+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(o+0,d.x,d.y,d.z),n.setXYZ(o+1,d.x,d.y,d.z),n.setXYZ(o+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ei.fromBufferAttribute(e,t),ei.normalize(),e.setXYZ(t,ei.x,ei.y,ei.z)}toNonIndexed(){function e(l,c){let h=l.array,d=l.itemSize,u=l.normalized,o=new h.constructor(c.length*d),v=0,_=0;for(let y=0,m=c.length;y<m;y++){l.isInterleavedBufferAttribute?v=c[y]*l.data.stride+l.offset:v=c[y]*d;for(let p=0;p<d;p++)o[_++]=h[v++]}return new Lt(o,d,u)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],h=e(c,n);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let c=[],h=r[l];for(let d=0,u=h.length;d<u;d++){let o=h[d],v=e(o,n);c.push(v)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let u=0,o=h.length;u<o;u++){let v=h[u];d.push(v.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(t))}let r=e.morphAttributes;for(let h in r){let d=[],u=r[h];for(let o=0,v=u.length;o<v;o++)d.push(u[o].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,d=a.length;h<d;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Al=new ae,Md=new ae,bd=new dt,Rn=class{constructor(e=new ae(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Al.subVectors(n,t).cross(Md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Al),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bd.getNormalMatrix(e),s=this.coplanarPoint(Al).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sd=0,os=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Gr(),this.name="",this.type="Material",this.blending=pn,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Ks,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Mi=new ae,Rl=new ae,oa=new ae,la=new ae,Mr=class{constructor(e=new ae,t=new ae(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Rl.copy(e).add(t).multiplyScalar(.5),oa.copy(t).sub(e).normalize(),la.copy(this.origin).sub(Rl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oa),l=la.dot(this.direction),c=-la.dot(oa),h=la.lengthSq(),d=Math.abs(1-a*a),u,o,v,_;if(d>0)if(u=a*c-l,o=a*l-c,_=r*d,u>=0)if(o>=-_)if(o<=_){let y=1/d;u*=y,o*=y,v=u*(u+a*o+2*l)+o*(a*u+o+2*c)+h}else o=r,u=Math.max(0,-(a*o+l)),v=-u*u+o*(o+2*c)+h;else o=-r,u=Math.max(0,-(a*o+l)),v=-u*u+o*(o+2*c)+h;else o<=-_?(u=Math.max(0,-(-a*r+l)),o=u>0?-r:Math.min(Math.max(-r,-c),r),v=-u*u+o*(o+2*c)+h):o<=_?(u=0,o=Math.min(Math.max(-r,-c),r),v=o*(o+2*c)+h):(u=Math.max(0,-(a*r+l)),o=u>0?r:Math.min(Math.max(-r,-c),r),v=-u*u+o*(o+2*c)+h);else o=a>0?-r:r,u=Math.max(0,-(a*o+l)),v=-u*u+o*(o+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rl).addScaledVector(oa,o),v}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,c,h=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,o=this.origin;return h>=0?(n=(e.min.x-o.x)*h,s=(e.max.x-o.x)*h):(n=(e.max.x-o.x)*h,s=(e.min.x-o.x)*h),d>=0?(r=(e.min.y-o.y)*d,a=(e.max.y-o.y)*d):(r=(e.max.y-o.y)*d,a=(e.min.y-o.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-o.z)*u,c=(e.max.z-o.z)*u):(l=(e.max.z-o.z)*u,c=(e.min.z-o.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,c=l.x,h=l.y,d=l.z,u=e.x-a.x,o=e.y-a.y,v=e.z-a.z,_=t.x-a.x,y=t.y-a.y,m=t.z-a.z,p=n.x-a.x,M=n.y-a.y,E=n.z-a.z,g=Math.abs(c),T=Math.abs(h),b=Math.abs(d),f,A,D,P,V,k,F,q,W,K,C,H;if(g>=T&&g>=b?(D=c,k=u,W=_,H=p,c>=0?(f=h,A=d,P=o,V=v,F=y,q=m,K=M,C=E):(f=d,A=h,P=v,V=o,F=m,q=y,K=E,C=M)):T>=b?(D=h,k=o,W=y,H=M,h>=0?(f=d,A=c,P=v,V=u,F=m,q=_,K=E,C=p):(f=c,A=d,P=u,V=v,F=_,q=m,K=p,C=E)):(D=d,k=v,W=m,H=E,d>=0?(f=c,A=h,P=u,V=o,F=_,q=y,K=p,C=M):(f=h,A=c,P=o,V=u,F=y,q=_,K=M,C=p)),D===0)return null;let $=f/D,G=A/D,he=1/D,Re=P-$*k,ce=V-G*k,Z=F-$*W,Y=q-G*W,ee=K-$*H,we=C-G*H,O=ee*Y-we*Z,ne=Re*we-ce*ee,me=Z*ce-Y*Re;if(s){if(O<0||ne<0||me<0)return null}else if((O<0||ne<0||me<0)&&(O>0||ne>0||me>0))return null;let Ce=O+ne+me;if(Ce===0)return null;let Oe=he*(O*k+ne*W+me*H);return(Ce>0?Oe<0:Oe>0)?null:this.at(Oe/Ce,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ls=class extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jc=new ct,is=new Mr,ca=new Bi,$c=new ae,ua=new ae,ha=new ae,da=new ae,Kc=new ae,Qc=new ae,jc=new ae,fa=new ft,pa=new ft,ma=new ft,Cl=new Dt,ga=new Dt,eu=new ae,va=new ae,st=class extends Bn{constructor(e=new Ct,t=new ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){ga.setScalar(0);for(let h=0,d=a.length;h<d;h++){let u=c[h];u!==0&&(Cl.fromBufferAttribute(a[h],t),l?ga.addScaledVector(Cl,u):ga.addScaledVector(Cl.sub(n),u))}n.add(ga)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(r),is.copy(e.ray).recast(e.near),!(ca.containsPoint(is.origin)===!1&&(is.intersectSphere(ca,$c)===null||is.origin.distanceToSquared($c)>(e.far-e.near)**2))&&(Jc.copy(r).invert(),is.copy(e.ray).applyMatrix4(Jc),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,is)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,o=r.groups,v=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,y=o.length;_<y;_++){let m=o[_],p=a[m.materialIndex],M=Math.max(m.start,v.start),E=Math.min(l.count,Math.min(m.start+m.count,v.start+v.count));for(let g=M,T=E;g<T;g+=3){let b=l.getX(g),f=l.getX(g+1),A=l.getX(g+2);s=xa(this,p,e,n,h,d,u,b,f,A),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,v.start),y=Math.min(l.count,v.start+v.count);for(let m=_,p=y;m<p;m+=3){let M=l.getX(m),E=l.getX(m+1),g=l.getX(m+2);s=xa(this,a,e,n,h,d,u,M,E,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,y=o.length;_<y;_++){let m=o[_],p=a[m.materialIndex],M=Math.max(m.start,v.start),E=Math.min(c.count,Math.min(m.start+m.count,v.start+v.count));for(let g=M,T=E;g<T;g+=3){let b=g,f=g+1,A=g+2;s=xa(this,p,e,n,h,d,u,b,f,A),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,v.start),y=Math.min(c.count,v.start+v.count);for(let m=_,p=y;m<p;m+=3){let M=m,E=m+1,g=m+2;s=xa(this,a,e,n,h,d,u,M,E,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function wd(i,e,t,n,s,r,a,l){let c;if(e.side===sn?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,e.side===li,l),c===null)return null;va.copy(l),va.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(va);return h<t.near||h>t.far?null:{distance:h,point:va.clone(),object:i}}function xa(i,e,t,n,s,r,a,l,c,h){i.getVertexAttribute("position",l,ua),i.getVertexAttribute("position",c,ha),i.getVertexAttribute("position",h,da);let d=wd(i,e,t,n,ua,ha,da,eu);if(d){let u=new ae;yr.getBarycoord(eu,ua,ha,da,u),s&&(i.getVertexAttribute("uv",l,fa),i.getVertexAttribute("uv",c,pa),i.getVertexAttribute("uv",h,ma),d.uv=new ft().addScaledVector(fa,u.x).addScaledVector(pa,u.y).addScaledVector(ma,u.z)),r&&(i.getVertexAttribute("uv1",l,fa),i.getVertexAttribute("uv1",c,pa),i.getVertexAttribute("uv1",h,ma),d.uv1=new ft().addScaledVector(fa,u.x).addScaledVector(pa,u.y).addScaledVector(ma,u.z)),a&&(i.getVertexAttribute("normal",l,Kc),i.getVertexAttribute("normal",c,Qc),i.getVertexAttribute("normal",h,jc),d.normal=new ae().addScaledVector(Kc,u.x).addScaledVector(Qc,u.y).addScaledVector(jc,u.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let o={a:l,b:c,c:h,normal:new ae,materialIndex:0};yr.getNormal(ua,ha,da,o.normal),d.face=o,d.barycoord=u}return d}var za=class extends ln{constructor(e=null,t=1,n=1,s,r,a,l,c,h=Wt,d=Wt,u,o){super(null,a,l,c,h,d,s,r,u,o),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tn=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ss=new Bi,Td=new ft(.5,.5),_a=new ae,Si=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],h=r[3],d=r[4],u=r[5],o=r[6],v=r[7],_=r[8],y=r[9],m=r[10],p=r[11],M=r[12],E=r[13],g=r[14],T=r[15];if(s[0].setComponents(h-a,v-d,p-_,T-M).normalize(),s[1].setComponents(h+a,v+d,p+_,T+M).normalize(),s[2].setComponents(h+l,v+u,p+y,T+E).normalize(),s[3].setComponents(h-l,v-u,p-y,T-E).normalize(),n)s[4].setComponents(c,o,m,g).normalize(),s[5].setComponents(h-c,v-o,p-m,T-g).normalize();else if(s[4].setComponents(h-c,v-o,p-m,T-g).normalize(),t===On)s[5].setComponents(h+c,v+o,p+m,T+g).normalize();else if(t===vr)s[5].setComponents(c,o,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(e){ss.center.set(0,0,0);let t=Td.distanceTo(e.center);return ss.radius=.7071067811865476+t,ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_a.x=s.normal.x>0?e.max.x:e.min.x,_a.y=s.normal.y>0?e.max.y:e.min.y,_a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tu=new ct,ka=class i{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(tu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Si),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var br=class extends ln{constructor(e=[],t=wi,n,s,r,a,l,c,h,d){super(e,t,n,s,r,a,l,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ai=class extends ln{constructor(e,t,n,s,r,a,l,c,h){super(e,t,n,s,r,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Kn=class extends ln{constructor(e,t,n=In,s,r,a,l=Wt,c=Wt,h,d=si,u=1){if(d!==si&&d!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let o={width:e,height:t,depth:u};super(o,s,r,a,l,c,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sr=class extends Kn{constructor(e,t=In,n=wi,s,r,a=Wt,l=Wt,c,h=si){let d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,l,c,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wr=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oi=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],d=[],u=[],o=0,v=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(u,2));function _(y,m,p,M,E,g,T,b,f,A,D){let P=g/f,V=T/A,k=g/2,F=T/2,q=b/2,W=f+1,K=A+1,C=0,H=0,$=new ae;for(let G=0;G<K;G++){let he=G*V-F;for(let Re=0;Re<W;Re++){let ce=Re*P-k;$[y]=ce*M,$[m]=he*E,$[p]=q,h.push($.x,$.y,$.z),$[y]=0,$[m]=0,$[p]=b>0?1:-1,d.push($.x,$.y,$.z),u.push(Re/f),u.push(1-G/A),C+=1}}for(let G=0;G<A;G++)for(let he=0;he<f;he++){let Re=o+he+W*G,ce=o+he+W*(G+1),Z=o+(he+1)+W*(G+1),Y=o+(he+1)+W*G;c.push(Re,ce,Y),c.push(ce,Z,Y),H+=6}l.addGroup(v,H,D),v+=H,o+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Tr=class i extends Ct{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],c=[],h=[],d=t/2,u=Math.PI/2*e,o=t,v=2*u+o,_=n*2+r,y=s+1,m=new ae,p=new ae;for(let M=0;M<=_;M++){let E=0,g=0,T=0,b=0;if(M<=n){let D=M/n,P=D*Math.PI/2;g=-d-e*Math.cos(P),T=e*Math.sin(P),b=-e*Math.cos(P),E=D*u}else if(M<=n+r){let D=(M-n)/r;g=-d+D*t,T=e,b=0,E=u+D*o}else{let D=(M-n-r)/n,P=D*Math.PI/2;g=d+e*Math.sin(P),T=e*Math.cos(P),b=e*Math.sin(P),E=u+o+D*u}let f=Math.max(0,Math.min(1,E/v)),A=0;M===0?A=-.5/s:M===_&&(A=.5/s);for(let D=0;D<=s;D++){let P=D/s,V=P*Math.PI*2,k=Math.sin(V),F=Math.cos(V);p.x=-T*F,p.y=g,p.z=T*k,l.push(p.x,p.y,p.z),m.set(-T*F,b,T*k),m.normalize(),c.push(m.x,m.y,m.z),h.push(P+A,f)}if(M>0){let D=(M-1)*y;for(let P=0;P<s;P++){let V=D+P,k=D+P+1,F=M*y+P,q=M*y+P+1;a.push(V,k,F),a.push(k,q,F)}}}this.setIndex(a),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Er=class i extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],c=[],h=new ae,d=new ft;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,o=3;u<=t;u++,o+=3){let v=n+u/t*s;h.x=e*Math.cos(v),h.y=e*Math.sin(v),a.push(h.x,h.y,h.z),l.push(0,0,1),d.x=(a[o]/e+1)/2,d.y=(a[o+1]/e+1)/2,c.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cs=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],o=[],v=[],_=0,y=[],m=n/2,p=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(v,2));function M(){let g=new ae,T=new ae,b=0,f=(t-e)/n;for(let A=0;A<=r;A++){let D=[],P=A/r,V=P*(t-e)+e;for(let k=0;k<=s;k++){let F=k/s,q=F*c+l,W=Math.sin(q),K=Math.cos(q);T.x=V*W,T.y=-P*n+m,T.z=V*K,u.push(T.x,T.y,T.z),g.set(W,f,K).normalize(),o.push(g.x,g.y,g.z),v.push(F,1-P),D.push(_++)}y.push(D)}for(let A=0;A<s;A++)for(let D=0;D<r;D++){let P=y[D][A],V=y[D+1][A],k=y[D+1][A+1],F=y[D][A+1];(e>0||D!==0)&&(d.push(P,V,F),b+=3),(t>0||D!==r-1)&&(d.push(V,k,F),b+=3)}h.addGroup(p,b,0),p+=b}function E(g){let T=_,b=new ft,f=new ae,A=0,D=g===!0?e:t,P=g===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*P,0),o.push(0,P,0),v.push(.5,.5),_++;let V=_;for(let k=0;k<=s;k++){let q=k/s*c+l,W=Math.cos(q),K=Math.sin(q);f.x=D*K,f.y=m*P,f.z=D*W,u.push(f.x,f.y,f.z),o.push(0,P,0),b.x=W*.5+.5,b.y=K*.5*P+.5,v.push(b.x,b.y),_++}for(let k=0;k<s;k++){let F=T+k,q=V+k;g===!0?d.push(q,q+1,F):d.push(q+1,q,F),A+=3}h.addGroup(p,A,g===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ha=class i extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),h(n),d(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let E=new ae,g=new ae,T=new ae;for(let b=0;b<t.length;b+=3)v(t[b+0],E),v(t[b+1],g),v(t[b+2],T),c(E,g,T,M)}function c(M,E,g,T){let b=T+1,f=[];for(let A=0;A<=b;A++){f[A]=[];let D=M.clone().lerp(g,A/b),P=E.clone().lerp(g,A/b),V=b-A;for(let k=0;k<=V;k++)k===0&&A===b?f[A][k]=D:f[A][k]=D.clone().lerp(P,k/V)}for(let A=0;A<b;A++)for(let D=0;D<2*(b-A)-1;D++){let P=Math.floor(D/2);D%2===0?(o(f[A][P+1]),o(f[A+1][P]),o(f[A][P])):(o(f[A][P+1]),o(f[A+1][P+1]),o(f[A+1][P]))}}function h(M){let E=new ae;for(let g=0;g<r.length;g+=3)E.x=r[g+0],E.y=r[g+1],E.z=r[g+2],E.normalize().multiplyScalar(M),r[g+0]=E.x,r[g+1]=E.y,r[g+2]=E.z}function d(){let M=new ae;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let g=m(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;a.push(g,1-T)}_(),u()}function u(){for(let M=0;M<a.length;M+=6){let E=a[M+0],g=a[M+2],T=a[M+4],b=Math.max(E,g,T),f=Math.min(E,g,T);b>.9&&f<.1&&(E<.2&&(a[M+0]+=1),g<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function o(M){r.push(M.x,M.y,M.z)}function v(M,E){let g=M*3;E.x=e[g+0],E.y=e[g+1],E.z=e[g+2]}function _(){let M=new ae,E=new ae,g=new ae,T=new ae,b=new ft,f=new ft,A=new ft;for(let D=0,P=0;D<r.length;D+=9,P+=6){M.set(r[D+0],r[D+1],r[D+2]),E.set(r[D+3],r[D+4],r[D+5]),g.set(r[D+6],r[D+7],r[D+8]),b.set(a[P+0],a[P+1]),f.set(a[P+2],a[P+3]),A.set(a[P+4],a[P+5]),T.copy(M).add(E).add(g).divideScalar(3);let V=m(T);y(b,P+0,M,V),y(f,P+2,E,V),y(A,P+4,g,V)}}function y(M,E,g,T){T<0&&M.x===1&&(a[E]=M.x-1),g.x===0&&g.z===0&&(a[E]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ar=class i extends Ha{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var nn=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),c=Math.floor(s),h=l+1,d=c+1,u=e/l,o=t/c,v=[],_=[],y=[],m=[];for(let p=0;p<d;p++){let M=p*o-a;for(let E=0;E<h;E++){let g=E*u-r;_.push(g,-M,0),y.push(0,0,1),m.push(E/l),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<l;M++){let E=M+h*p,g=M+h*(p+1),T=M+1+h*(p+1),b=M+1+h*p;v.push(E,g,b),v.push(g,T,b)}this.setIndex(v),this.setAttribute("position",new ht(_,3)),this.setAttribute("normal",new ht(y,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rr=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),h=0,d=[],u=new ae,o=new ae,v=[],_=[],y=[],m=[];for(let p=0;p<=n;p++){let M=[],E=p/n,g=a+E*l,T=e*Math.cos(g),b=Math.sqrt(e*e-T*T),f=0;p===0&&a===0?f=.5/t:p===n&&c===Math.PI&&(f=-.5/t);for(let A=0;A<=t;A++){let D=A/t,P=s+D*r;u.x=-b*Math.cos(P),u.y=T,u.z=b*Math.sin(P),_.push(u.x,u.y,u.z),o.copy(u).normalize(),y.push(o.x,o.y,o.z),m.push(D+f,1-E),M.push(h++)}d.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let E=d[p][M+1],g=d[p][M],T=d[p+1][M],b=d[p+1][M+1];(p!==0||a>0)&&v.push(E,g,b),(p!==n-1||c<Math.PI)&&v.push(g,T,b)}this.setIndex(v),this.setAttribute("position",new ht(_,3)),this.setAttribute("normal",new ht(y,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(nu(s))s.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(nu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=ms(i[t]);for(let s in n)e[s]=n[s]}return e}function nu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ed(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var qu={clone:ms,merge:mn},Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=Ed(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Va=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ga=class extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wa=class extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ya(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Il,endingEnd:Il}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Ll:r=e,l=2*t-n;break;case Dl:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ll:a=e,c=2*n-t;break;case Dl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let h=(n-t)*.5,d=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=this._offsetPrev,u=this._offsetNext,o=this._weightPrev,v=this._weightNext,_=(n-t)/(s-t),y=_*_,m=y*_,p=-o*m+2*o*y-o*_,M=(1+o)*m+(-1.5-2*o)*y+(-.5+o)*_+1,E=(-1-v)*m+(1.5+v)*y+.5*_,g=v*m-v*y;for(let T=0;T!==l;++T)r[T]=p*a[d+T]+M*a[h+T]+E*a[c+T]+g*a[u+T];return r}},Xa=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=(n-t)/(s-t),u=1-d;for(let o=0;o!==l;++o)r[o]=a[h+o]*u+a[c+o]*d;return r}},Ya=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Za=class extends zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=this.inTangents,u=this.outTangents;if(!d||!u){let _=(n-t)/(s-t),y=1-_;for(let m=0;m!==l;++m)r[m]=a[h+m]*y+a[c+m]*_;return r}let o=l*2,v=e-1;for(let _=0;_!==l;++_){let y=a[h+_],m=a[c+_],p=v*o+_*2,M=u[p],E=u[p+1],g=e*o+_*2,T=d[g],b=d[g+1],f=Pd(n,t,M,T,s);r[_]=Xu(f,y,E,b,m)}return r}};function Xu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Pd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Xu(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let c=Cd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zs(t,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zs(e.times,Array),values:zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ya(e.settings)&&(n.settings={inTangents:zs(e.settings.inTangents,Array),outTangents:zs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Za(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case Na:t=this.InterpolantFactoryMethodLinear;break;case wa:t=this.InterpolantFactoryMethodSmooth;break;case Pl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ya(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ya(this.settings)&&(su(this.settings.inTangents,e),su(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){lt("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){lt("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&id(s))for(let l=0,c=s.length;l!==c;++l){let h=s[l];if(isNaN(h)){lt("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wa,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,h=e[l],d=e[l+1];if(h!==d&&(l!==1||h!==e[0]))if(s)c=!0;else{let u=l*n,o=u-n,v=u+n;for(let _=0;_!==n;++_){let y=t[u+_];if(y!==t[o+_]||y!==t[v+_]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let u=l*n,o=a*n;for(let v=0;v!==n;++v)t[o+v]=t[u+v]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,c=a*n,h=0;h!==n;++h)t[c+h]=t[l+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function iu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function su(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Na;var ki=class extends Pn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=pr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Ja.prototype.ValueTypeName="color";var $a=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};$a.prototype.ValueTypeName="number";var Ka=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),h=e*l;for(let d=h+l;h!==d;h+=4)bt.slerpFlat(r,0,a,h-l,a,h,c);return r}},Cr=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=pr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Qa.prototype.ValueTypeName="vector";var ja=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,l),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return h.push(d,u),this},this.removeHandler=function(d){let u=h.indexOf(d);return u!==-1&&h.splice(u,2),this},this.getHandler=function(d){for(let u=0,o=h.length;u<o;u+=2){let v=h[u],_=h[u+1];if(v.global&&(v.lastIndex=0),v.test(d))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yu=new ja,eo=class{constructor(e){this.manager=e!==void 0?e:Yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ma=new ae,ba=new bt,ti=new ae,us=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ma,ba,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,ba,ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ma,ba,ti),ti.x===1&&ti.y===1&&ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ma,ba,ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fi=new ae,ru=new ft,au=new ft,an=class extends us{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ol*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,ru,au),t.subVectors(au,ru)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ol*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Js=class extends us{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var zn=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ks=-90,Hs=1,Vi=class extends Bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(ks,Hs,e,t);s.layers=this.layers,this.add(s);let r=new an(ks,Hs,e,t);r.layers=this.layers,this.add(r);let a=new an(ks,Hs,e,t);a.layers=this.layers,this.add(a);let l=new an(ks,Hs,e,t);l.layers=this.layers,this.add(l);let c=new an(ks,Hs,e,t);c.layers=this.layers,this.add(c);let h=new an(ks,Hs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,c]=t;for(let h of t)this.remove(h);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,h,d]=this.children,u=e.getRenderTarget(),o=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,o,v),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},to=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var hc="\\[\\]\\.:\\/",Id=new RegExp("["+hc+"]","g"),dc="[^"+hc+"]",Ld="[^"+hc.replace("\\.","")+"]",Dd=/((?:WC+[\/:])*)/.source.replace("WC",dc),Nd=/(WCOD+)?/.source.replace("WCOD",Ld),Ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),Fd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),Od=new RegExp("^"+Dd+Nd+Ud+Fd+"$"),Bd=["material","materials","bones","map"],Sa=["__proto__","constructor","prototype"],Nl=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Id,"")}static parseTrackName(e){let t=Od.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sa.includes(n)||Sa.includes(t.objectIndex)||Sa.includes(s)||Sa.includes(r)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Nl;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zg=new Float32Array(1);var ou=new ct,Pr=class{constructor(e,t,n=0,s=1/0){this.ray=new Mr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ou.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ou),this}intersectObject(e,t=!0,n=[]){return Ul(e,this,n,t),n.sort(lu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ul(e[s],this,n,t);return n.sort(lu),n}};function lu(i,e){return i.distance-e.distance}function Ul(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Ul(r[a],e,t,!0)}}var Fl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function fc(i,e,t,n){let s=zd(n);switch(t){case nc:return i*e;case Ur:return i*e/s.components*s.byteLength;case ao:return i*e/s.components*s.byteLength;case Wi:return i*e*2/s.components*s.byteLength;case oo:return i*e*2/s.components*s.byteLength;case ic:return i*e*3/s.components*s.byteLength;case Qn:return i*e*4/s.components*s.byteLength;case lo:return i*e*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uo:case fo:return Math.max(i,16)*Math.max(e,8)/4;case co:case ho:return Math.max(i,8)*Math.max(e,8)/2;case po:case mo:case vo:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case go:case kr:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case No:case Uo:case Fo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oo:case Bo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Hr:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zd(i){switch(i){case xn:case Ql:return{byteLength:1,components:1};case Qs:case jl:case Dn:return{byteLength:2,components:1};case so:case ro:return{byteLength:2,components:4};case In:case io:case Ln:return{byteLength:4,components:1};case ec:case tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function mh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yd(i){let e=new WeakMap;function t(c,h){let d=c.array,u=c.usage,o=d.byteLength,v=i.createBuffer();i.bindBuffer(h,v),i.bufferData(h,d,u),c.onUploadCallback();let _;if(d instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)_=i.HALF_FLOAT;else if(d instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=i.SHORT;else if(d instanceof Uint32Array)_=i.UNSIGNED_INT;else if(d instanceof Int32Array)_=i.INT;else if(d instanceof Int8Array)_=i.BYTE;else if(d instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:v,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:o}}function n(c,h,d){let u=h.array,o=h.updateRanges;if(i.bindBuffer(d,c),o.length===0)i.bufferSubData(d,0,u);else{o.sort(s);let v=0;for(let _=1;_<o.length;_++){let y=o[v],m=o[_];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++v,o[v]=m)}o.length=v+1;for(let _=0,y=o.length;_<y;_++){let m=o[_];i.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=e.get(c);h&&(i.deleteBuffer(h.buffer),e.delete(c))}function l(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=e.get(c);if(d===void 0)e.set(c,t(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,h),d.version=c.version}}return{get:r,remove:a,update:l}}var Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jd=`#ifdef USE_ALPHAHASH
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
#endif`,$d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ef=`#ifdef USE_AOMAP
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
#endif`,tf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nf=`#ifdef USE_BATCHING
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
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lf=`#ifdef USE_IRIDESCENCE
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
#endif`,cf=`#ifdef USE_BUMPMAP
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xf=`#define PI 3.141592653589793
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
} // validated`,_f=`vec3 transformedNormal = objectNormal;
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
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ef=`#ifdef USE_ENVMAP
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
#endif`,Af=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Uf=`#ifdef USE_GRADIENTMAP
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
}`,Ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kf=`#ifdef USE_ANISOTROPY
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
#endif`,Hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qf=`PhysicalMaterial material;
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
#endif`,Xf=`uniform sampler2D dfgLUT;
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
}`,Yf=`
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$f=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sp=`#if defined( USE_POINTS_UV )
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
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lp=`#if defined( USE_MORPHCOLORS )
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
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`#ifdef USE_MORPHTARGETS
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
#endif`,hp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vp=`#ifdef USE_NORMALMAP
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
#endif`,xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ep=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dp=`float getShadowMask() {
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
}`,Np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jp=`uniform sampler2D t2D;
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`uniform float backgroundBlurriness;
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,tm=`#if DEPTH_PACKING == 3200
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
}`,nm=`#define DISTANCE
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
}`,im=`#define DISTANCE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,um=`#define LAMBERT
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
}`,hm=`#define LAMBERT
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
}`,dm=`#define MATCAP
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
}`,fm=`#define MATCAP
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
}`,pm=`#define NORMAL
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
}`,mm=`#define NORMAL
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
}`,gm=`#define PHONG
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
}`,vm=`#define PHONG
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
}`,xm=`#define STANDARD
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
}`,_m=`#define STANDARD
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
}`,ym=`#define TOON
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
}`,Mm=`#define TOON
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
}`,bm=`uniform float size;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Tm=`uniform vec3 color;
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
}`,Em=`uniform float rotation;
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
}`,Am=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Zd,alphahash_pars_fragment:Jd,alphamap_fragment:$d,alphamap_pars_fragment:Kd,alphatest_fragment:Qd,alphatest_pars_fragment:jd,aomap_fragment:ef,aomap_pars_fragment:tf,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:rf,beginnormal_vertex:af,bsdfs:of,iridescence_fragment:lf,bumpmap_pars_fragment:cf,clipping_planes_fragment:uf,clipping_planes_pars_fragment:hf,clipping_planes_pars_vertex:df,clipping_planes_vertex:ff,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:vf,common:xf,defaultnormal_vertex:_f,displacementmap_pars_vertex:yf,displacementmap_vertex:Mf,emissivemap_fragment:bf,emissivemap_pars_fragment:Sf,colorspace_fragment:wf,colorspace_pars_fragment:Tf,envmap_fragment:Ef,envmap_common_pars_fragment:Af,envmap_pars_fragment:Rf,envmap_pars_vertex:Cf,envmap_physical_pars_fragment:kf,envmap_vertex:Pf,fog_vertex:If,fog_pars_vertex:Lf,fog_fragment:Df,fog_pars_fragment:Nf,gradientmap_pars_fragment:Uf,lightmap_pars_fragment:Ff,lights_lambert_fragment:Of,lights_lambert_pars_fragment:Bf,lights_pars_begin:zf,lights_toon_fragment:Hf,lights_toon_pars_fragment:Vf,lights_phong_fragment:Gf,lights_phong_pars_fragment:Wf,lights_physical_fragment:qf,lights_physical_pars_fragment:Xf,lights_fragment_begin:Yf,lights_fragment_maps:Zf,lights_fragment_end:Jf,lightprobes_pars_fragment:$f,logdepthbuf_fragment:Kf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:jf,logdepthbuf_vertex:ep,map_fragment:tp,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:ap,morphinstance_vertex:op,morphcolor_vertex:lp,morphnormal_vertex:cp,morphtarget_pars_vertex:up,morphtarget_vertex:hp,normal_fragment_begin:dp,normal_fragment_maps:fp,normal_pars_fragment:pp,normal_pars_vertex:mp,normal_vertex:gp,normalmap_pars_fragment:vp,clearcoat_normal_fragment_begin:xp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:yp,iridescence_pars_fragment:Mp,opaque_fragment:bp,packing:Sp,premultiplied_alpha_fragment:wp,project_vertex:Tp,dithering_fragment:Ep,dithering_pars_fragment:Ap,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Ip,shadowmap_vertex:Lp,shadowmask_pars_fragment:Dp,skinbase_vertex:Np,skinning_pars_vertex:Up,skinning_vertex:Fp,skinnormal_vertex:Op,specularmap_fragment:Bp,specularmap_pars_fragment:zp,tonemapping_fragment:kp,tonemapping_pars_fragment:Hp,transmission_fragment:Vp,transmission_pars_fragment:Gp,uv_pars_fragment:Wp,uv_pars_vertex:qp,uv_vertex:Xp,worldpos_vertex:Yp,background_vert:Zp,background_frag:Jp,backgroundCube_vert:$p,backgroundCube_frag:Kp,cube_vert:Qp,cube_frag:jp,depth_vert:em,depth_frag:tm,distance_vert:nm,distance_frag:im,equirect_vert:sm,equirect_frag:rm,linedashed_vert:am,linedashed_frag:om,meshbasic_vert:lm,meshbasic_frag:cm,meshlambert_vert:um,meshlambert_frag:hm,meshmatcap_vert:dm,meshmatcap_frag:fm,meshnormal_vert:pm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:vm,meshphysical_vert:xm,meshphysical_frag:_m,meshtoon_vert:ym,meshtoon_frag:Mm,points_vert:bm,points_frag:Sm,shadow_vert:wm,shadow_frag:Tm,sprite_vert:Em,sprite_frag:Am},gs=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:hs});r.uniforms.tEquirect.value=t;let a=new st(s,r),l=t.minFilter;return t.minFilter===fs&&(t.minFilter=on),new Vi(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Go=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vi(1,10,null),this._boxMesh=new st(new oi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===wi||e.mapping===Gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wo(i,e,t){return new gs(i,{minFilter:fs,generateMipmaps:e,type:Dn,colorSpace:mr,depthBuffer:t})}function er(i,e,t){return new Zt({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:sn,blending:hs,depthTest:!1,depthWrite:!1})}function Zu(i){return er(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ju(i){return er(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Rm=256,$u=256,Cm=512,gc=class{constructor(e){this._cubeMapGenerator=new Go(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ko(6/r),16),Rm),l=Math.min(2*a,$u),c=2/l,h=2/a,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Wo(a,!1,!1),n.texture.minFilter=on);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Pm());let o=this._blurMaterial.uniforms;return o.envMap.value=u.texture,o.falloff.value=-.5/(d*d),o.level.value=Math.log2(u.width/l),o.sourceSize.value=l,o.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===wi||e.mapping===Gi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ko(s),$u),Cm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Pm(){return er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ze={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},hi={basic:{uniforms:mn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:mn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:mn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:mn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:mn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new pt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:mn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:mn([Ze.points,Ze.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:mn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:mn([Ze.common,Ze.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:mn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:mn([Ze.sprite,Ze.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:mn([Ze.common,Ze.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:mn([Ze.lights,Ze.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};hi.physical={uniforms:mn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Ho={r:0,b:0,g:0},Im=new ct,gh=new dt;gh.set(-1,0,0,0,1,0,0,0,1);function Lm(i,e,t,n,s,r){let a=new pt(0),l=s===!0?0:1,c,h,d=null,u=0,o=null,v=new WeakMap,_=null;function y(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let f=b.mapping;(f===wi||f===Gi||f===Dr||f===Nr)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(T):b=e.get(b)}return b}function m(T){let b=T.background,f=v.get(T);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},v.set(T,f));let A=T.backgroundBlurriness;if(f.texture!==b||f.version!==b.pmremVersion||f.blurriness!==A){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new gc(i)),f.renderTarget=_.fromTexture(b,A,f.renderTarget),f.texture!==b&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),b.addEventListener("dispose",f.onTextureDispose),f.texture=b),f.version=b.pmremVersion,f.blurriness=A}return f.renderTarget.texture}function p(T){let b=!1,f=y(T);f===null?E(a,l):f&&f.isColor&&(E(f,1),b=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,b){let f=y(b);f&&f.isCubeTexture?(h===void 0&&(h=new st(new oi(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:ms(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=f,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(b.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(gh),h.material.toneMapped=yt.getTransfer(f.colorSpace)!==Rt,(d!==f||u!==f.version||o!==i.toneMapping)&&(h.material.needsUpdate=!0,d=f,u=f.version,o=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new st(new nn(2,2),new Zt({name:"BackgroundMaterial",uniforms:ms(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=yt.getTransfer(f.colorSpace)!==Rt,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||u!==f.version||o!==i.toneMapping)&&(c.material.needsUpdate=!0,d=f,u=f.version,o=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function E(T,b){T.getRGB(Ho,uc(i)),t.buffers.color.setClear(Ho.r,Ho.g,Ho.b,b,r)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),v=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),l=b,E(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,E(a,l)},render:p,addToRenderList:M,dispose:g}}function Dm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=o(null),r=s,a=!1;function l(V,k,F,q,W){let K=!1,C=u(V,q,F,k);r!==C&&(r=C,h(r.object)),K=v(V,q,F,W),K&&_(V,q,F,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,g(V,k,F,q),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function h(V){return i.bindVertexArray(V)}function d(V){return i.deleteVertexArray(V)}function u(V,k,F,q){let W=q.wireframe===!0,K=n[k.id];K===void 0&&(K={},n[k.id]=K);let C=V.isInstancedMesh===!0?V.id:0,H=K[C];H===void 0&&(H={},K[C]=H);let $=H[F.id];$===void 0&&($={},H[F.id]=$);let G=$[W];return G===void 0&&(G=o(c()),$[W]=G),G}function o(V){let k=[],F=[],q=[];for(let W=0;W<t;W++)k[W]=0,F[W]=0,q[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:q,object:V,attributes:{},index:null}}function v(V,k,F,q){let W=r.attributes,K=k.attributes,C=0,H=F.getAttributes();for(let $ in H)if(H[$].location>=0){let he=W[$],Re=K[$];if(Re===void 0&&($==="instanceMatrix"&&V.instanceMatrix&&(Re=V.instanceMatrix),$==="instanceColor"&&V.instanceColor&&(Re=V.instanceColor)),he===void 0||he.attribute!==Re||Re&&he.data!==Re.data)return!0;C++}return r.attributesNum!==C||r.index!==q}function _(V,k,F,q){let W={},K=k.attributes,C=0,H=F.getAttributes();for(let $ in H)if(H[$].location>=0){let he=K[$];he===void 0&&($==="instanceMatrix"&&V.instanceMatrix&&(he=V.instanceMatrix),$==="instanceColor"&&V.instanceColor&&(he=V.instanceColor));let Re={};Re.attribute=he,he&&he.data&&(Re.data=he.data),W[$]=Re,C++}r.attributes=W,r.attributesNum=C,r.index=q}function y(){let V=r.newAttributes;for(let k=0,F=V.length;k<F;k++)V[k]=0}function m(V){p(V,0)}function p(V,k){let F=r.newAttributes,q=r.enabledAttributes,W=r.attributeDivisors;F[V]=1,q[V]===0&&(i.enableVertexAttribArray(V),q[V]=1),W[V]!==k&&(i.vertexAttribDivisor(V,k),W[V]=k)}function M(){let V=r.newAttributes,k=r.enabledAttributes;for(let F=0,q=k.length;F<q;F++)k[F]!==V[F]&&(i.disableVertexAttribArray(F),k[F]=0)}function E(V,k,F,q,W,K,C){C===!0?i.vertexAttribIPointer(V,k,F,W,K):i.vertexAttribPointer(V,k,F,q,W,K)}function g(V,k,F,q){y();let W=q.attributes,K=F.getAttributes(),C=k.defaultAttributeValues;for(let H in K){let $=K[H];if($.location>=0){let G=W[H];if(G===void 0&&(H==="instanceMatrix"&&V.instanceMatrix&&(G=V.instanceMatrix),H==="instanceColor"&&V.instanceColor&&(G=V.instanceColor)),G!==void 0){let he=G.normalized,Re=G.itemSize,ce=e.get(G);if(ce===void 0)continue;let Z=ce.buffer,Y=ce.type,ee=ce.bytesPerElement,we=Y===i.INT||Y===i.UNSIGNED_INT||G.gpuType===io;if(G.isInterleavedBufferAttribute){let O=G.data,ne=O.isInterleavedBuffer===!0?O.stride:O.itemSize,me=G.offset;if(O.isInstancedInterleavedBuffer||O.isInstancedBufferAttribute){for(let Ce=0;Ce<$.locationSize;Ce++)p($.location+Ce,O.meshPerAttribute);V.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Ce=0;Ce<$.locationSize;Ce++)m($.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ce=0;Ce<$.locationSize;Ce++)E($.location+Ce,Re/$.locationSize,Y,he,ne*ee,(me+Re/$.locationSize*Ce)*ee,we)}else{if(G.isInstancedBufferAttribute){for(let O=0;O<$.locationSize;O++)p($.location+O,G.meshPerAttribute);V.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let O=0;O<$.locationSize;O++)m($.location+O);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let O=0;O<$.locationSize;O++)E($.location+O,Re/$.locationSize,Y,he,Re*ee,Re/$.locationSize*O*ee,we)}}else if(C!==void 0){let he=C[H];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv($.location,he);break;case 3:i.vertexAttrib3fv($.location,he);break;case 4:i.vertexAttrib4fv($.location,he);break;default:i.vertexAttrib1fv($.location,he)}}}}M()}function T(){D();for(let V in n){let k=n[V];for(let F in k){let q=k[F];for(let W in q){let K=q[W];for(let C in K)d(K[C].object),delete K[C];delete q[W]}}delete n[V]}}function b(V){if(n[V.id]===void 0)return;let k=n[V.id];for(let F in k){let q=k[F];for(let W in q){let K=q[W];for(let C in K)d(K[C].object),delete K[C];delete q[W]}}delete n[V.id]}function f(V){for(let k in n){let F=n[k];for(let q in F){let W=F[q];if(W[V.id]===void 0)continue;let K=W[V.id];for(let C in K)d(K[C].object),delete K[C];delete W[V.id]}}}function A(V){for(let k in n){let F=n[k],q=V.isInstancedMesh===!0?V.id:0,W=F[q];if(W!==void 0){for(let K in W){let C=W[K];for(let H in C)d(C[H].object),delete C[H];delete W[K]}delete F[q],Object.keys(F).length===0&&delete n[k]}}}function D(){P(),a=!0,r!==s&&(r=s,h(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:A,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function Nm(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function l(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let o=0;for(let v=0;v<d;v++)o+=h[v];t.update(o,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Um(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Qn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let A=f===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==xn&&f!==Ln&&!A&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",d=c(h);d!==h&&(ut("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),o=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:o,reversedDepthBuffer:u,maxTextures:v,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:g,maxSamples:T,samples:b}}function Fm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Rn,l=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,o){let v=u.length!==0||o||n!==0||s;return s=o,n=u.length,v},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,o){t=d(u,o,0)},this.setState=function(u,o,v){let _=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!m)r?d(null):h();else{let M=r?0:n,E=M*4,g=p.clippingState||null;c.value=g,g=d(_,o,E,v);for(let T=0;T!==E;++T)g[T]=t[T];p.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,o,v,_){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,_!==!0||m===null){let p=v+y*4,M=o.matrixWorldInverse;l.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,g=v;E!==y;++E,g+=4)a.copy(u[E]).applyMatrix4(M,l),a.normal.toArray(m,g),m[g+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Ku=256,Om=3,Bm=20,vh=256,xh=16,zm=3,km=new ae,Hm=new pt,qo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Go(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=km}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,o=c.autoClearColor,v=c.autoClearDepth,_=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(Hm));let m=new Vi(n,s,d);return m.position.copy(l),m.update(c,e),c.autoClear=u,c.autoClearColor=o,c.autoClearDepth=v,c.autoClearStencil=_,e.background=y,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ku,ko(e))}_fromTexture(e,t){e.mapping===wi||e.mapping===Gi?this._setSize(e.image.length===0?Ku:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Wo(e,!1,!1),n=Math.log2(e)-Om;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Vm(),this._integrationMaterial=Gm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xh);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-zm)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(vh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Vm(){return er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vh}u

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
	`)}function Gm(){return er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xh}},`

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
	`)}function Wm(){return er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bm}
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
	`)}function qm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(o,v=!1){return o==null?null:v?a(o):r(o)}function r(o){if(o&&o.isTexture){let v=o.mapping;if(v===Dr||v===Nr)if(e.has(o)){let _=e.get(o).texture;return l(_,o.mapping)}else{let _=o.image;if(_&&_.height>0){let y=new gs(_.height);return y.fromEquirectangularTexture(i,o),e.set(o,y),o.addEventListener("dispose",h),l(y.texture,o.mapping)}else return null}}return o}function a(o){if(o&&o.isTexture&&o.isPMREMTexture!==!0){let v=o.mapping,_=v===Dr||v===Nr,y=v===wi||v===Gi;if(_||y){let m=t.get(o),p=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return n===null&&(n=new qo(i)),m=_?n.fromEquirectangular(o,m):n.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,t.set(o,m),m.texture;if(m!==void 0)return m.texture;{let M=o.image;return _&&M&&M.height>0||y&&M&&c(M)?(n===null&&(n=new qo(i)),m=_?n.fromEquirectangular(o):n.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,t.set(o,m),o.addEventListener("dispose",d),m.texture):null}}}return o}function l(o,v){return v===Dr?o.mapping=wi:v===Nr&&(o.mapping=Gi),o}function c(o){let v=0,_=6;for(let y=0;y<_;y++)o[y]!==void 0&&v++;return v===_}function h(o){let v=o.target;v.removeEventListener("dispose",h);let _=e.get(v);_!==void 0&&(e.delete(v),_.dispose())}function d(o){let v=o.target;v.removeEventListener("dispose",d);let _=t.get(v);_!==void 0&&(t.delete(v),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Xm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function Ym(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function l(_){c(_.target)}function c(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",l),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(e.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function h(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function d(_){let y=_.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function u(_){let y=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let M=y!==null?y.count:m.count-1,E=m.count>=65535?as:rs,g=new E(Math.ceil(M/3)*6,1),T=g.array;if(y!==null){let f=y.array;p=y.version;for(let A=0,D=0;A<M;A+=3){let P=f[A+0],V=f[A+1],k=f[A+2];T[D++]=P,T[D++]=V,T[D++]=V,T[D++]=k,T[D++]=k,T[D++]=P}}else{p=m.version;for(let f=0,A=0;f<M;f+=3){let D=f+0,P=f+1,V=f+2;T[A++]=D,T[A++]=P,T[A++]=P,T[A++]=V,T[A++]=V,T[A++]=D}}g.version=p;let b=r.get(_);b&&e.remove(b),r.set(_,g)}function o(_){let y=r.get(_);if(y){let m=_.index;m!==null&&y.version<m.version&&u(_)}else u(_);return r.get(_)}function v(){for(let _ in s){let y=s[_].deref();y!==void 0&&c(y)}}return{get:h,update:d,getWireframeAttribute:o,dispose:v}}function Zm(i,e,t){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function c(u,o){i.drawElements(n,o,r,u*a),t.update(o,n,1)}function h(u,o,v){v!==0&&(i.drawElementsInstanced(n,o,r,u*a,v),t.update(o,n,v))}function d(u,o,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,u,0,v);let y=0;for(let m=0;m<v;m++)y+=o[m];t.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function Jm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $m(i,e,t){let n=new WeakMap,s=new Dt;function r(a,l,c){let h=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=d!==void 0?d.length:0,o=n.get(l);if(o===void 0||o.count!==u){let D=function(){f.dispose(),n.delete(l),l.removeEventListener("dispose",D)};o!==void 0&&o.texture.dispose();let v=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],E=0;v===!0&&(E=1),_===!0&&(E=2),y===!0&&(E=3);let g=l.attributes.position.count*E,T=1;g>e.maxTextureSize&&(T=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let b=new Float32Array(g*T*4*u),f=new _r(b,g,T,u);f.type=Ln,f.needsUpdate=!0;let A=E*4;for(let P=0;P<u;P++){let V=m[P],k=p[P],F=M[P],q=g*T*4*P;for(let W=0;W<V.count;W++){let K=W*A;v===!0&&(s.fromBufferAttribute(V,W),b[q+K+0]=s.x,b[q+K+1]=s.y,b[q+K+2]=s.z,b[q+K+3]=0),_===!0&&(s.fromBufferAttribute(k,W),b[q+K+4]=s.x,b[q+K+5]=s.y,b[q+K+6]=s.z,b[q+K+7]=0),y===!0&&(s.fromBufferAttribute(F,W),b[q+K+8]=s.x,b[q+K+9]=s.y,b[q+K+10]=s.z,b[q+K+11]=F.itemSize===4?s.w:1)}}o={count:u,texture:f,size:new ft(g,T)},n.set(l,o),l.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let y=0;y<h.length;y++)v+=h[y];let _=l.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",o.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",o.size)}return{update:r}}function Km(i,e,t,n,s){let r=new WeakMap;function a(h){let d=s.render.frame,u=h.geometry,o=e.get(h,u);if(r.get(o)!==d&&(e.update(o),r.set(o,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==d&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let v=h.skeleton;r.get(v)!==d&&(v.update(),r.set(v,d))}return o}function l(){r=new WeakMap}function c(h){let d=h.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:l}}var Qm={[Gl]:"LINEAR_TONE_MAPPING",[Wl]:"REINHARD_TONE_MAPPING",[ql]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Zl]:"AGX_TONE_MAPPING",[Jl]:"NEUTRAL_TONE_MAPPING",[Yl]:"CUSTOM_TONE_MAPPING"};function jm(i,e,t,n,s,r){let a=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,d=new Ct;d.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new ht([0,2,0,0,2,0],2));let u=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),o=new st(d,u),v=new Js(-1,1,1,-1,0,1),_=null,y=null,m=!1,p,M=null,E=[],g=!1,T=performance.now();this.setSize=function(b,f){a.setSize(b,f),l!==null&&l.setSize(b,f),c!==null&&c.setSize(b,f);for(let A=0;A<E.length;A++){let D=E[A];D.setSize&&D.setSize(b,f)}},this.setEffects=function(b){E=b,g=E.length>0&&E[0].isRenderPass===!0;let f=a.width,A=a.height;E.length>0&&l===null&&(l=new cn(f,A,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),c=new cn(f,A,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(P=>P.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&h===null&&(h=new Kn(f,A),r===!0&&(h.format=ci,h.type=ps)),a.dispose(),a.depthTexture=D?h:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let P=0;P<E.length;P++){let V=E[P];V.setSize&&V.setSize(f,A),D&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(h)}},this.begin=function(b,f){if(m||b.toneMapping===kn&&E.length===0)return!1;if(M=f,f!==null){let A=f.width,D=f.height;(a.width!==A||a.height!==D)&&this.setSize(A,D)}return g===!1&&b.setRenderTarget(a),p=b.toneMapping,b.toneMapping=kn,!0},this.hasRenderPass=function(){return g},this.end=function(b){b.toneMapping=p,m=!0;let f=performance.now(),A=(f-T)/1e3;T=f;let D=a,P=l;for(let V=0;V<E.length;V++){let k=E[V];k.enabled!==!1&&(k.render(b,P,D,A),k.needsSwap!==!1&&(D=P,P=P===l?c:l))}if(_!==b.outputColorSpace||y!==b.toneMapping){_=b.outputColorSpace,y=b.toneMapping,u.defines={},yt.getTransfer(_)===Rt&&(u.defines.SRGB_TRANSFER="");let V=Qm[y];V&&(u.defines[V]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(M),b.render(o,v),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),d.dispose(),u.dispose()}}var _h=new ln,yh=new Kn(1,1),Mh=new Sr(1),bh=new _r,Sh=new Ba,wh=new br,Qu=[],ju=[],eh=new Float32Array(16),th=new Float32Array(9),nh=new Float32Array(4);function tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qu[s];if(r===void 0&&(r=new Float32Array(s),Qu[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yo(i,e){let t=ju[e];t===void 0&&(t=new Int32Array(e),ju[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function e0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function t0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),jt(t,e)}}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),jt(t,e)}}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),jt(t,e)}}function s0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;nh.set(n),i.uniformMatrix2fv(this.addr,!1,nh),jt(t,n)}}function r0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;th.set(n),i.uniformMatrix3fv(this.addr,!1,th),jt(t,n)}}function a0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),jt(t,e)}else{if(Qt(t,n))return;eh.set(n),i.uniformMatrix4fv(this.addr,!1,eh),jt(t,n)}}function o0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function l0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),jt(t,e)}}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),jt(t,e)}}function u0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),jt(t,e)}}function h0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function d0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),jt(t,e)}}function f0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),jt(t,e)}}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),jt(t,e)}}function Zo(i){return i.version===0&&(i.compareFunction=ac,i.needsUpdate=!0),i}function m0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zo(yh):r=_h,t.setTexture2D(e||r,s)}function g0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Sh,s)}function v0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zo(Mh):r=wh,t.setTextureCube(e||r,s)}function x0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bh,s)}function _0(i){switch(i){case 5126:return e0;case 35664:return t0;case 35665:return n0;case 35666:return i0;case 35674:return s0;case 35675:return r0;case 35676:return a0;case 5124:case 35670:return o0;case 35667:case 35671:return l0;case 35668:case 35672:return c0;case 35669:case 35673:return u0;case 5125:return h0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return x0}}function y0(i,e){i.uniform1fv(this.addr,e)}function M0(i,e){let t=tr(e,this.size,2);i.uniform2fv(this.addr,t)}function b0(i,e){let t=tr(e,this.size,3);i.uniform3fv(this.addr,t)}function S0(i,e){let t=tr(e,this.size,4);i.uniform4fv(this.addr,t)}function w0(i,e){let t=tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function T0(i,e){let t=tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function E0(i,e){let t=tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function A0(i,e){i.uniform1iv(this.addr,e)}function R0(i,e){i.uniform2iv(this.addr,e)}function C0(i,e){i.uniform3iv(this.addr,e)}function P0(i,e){i.uniform4iv(this.addr,e)}function I0(i,e){i.uniform1uiv(this.addr,e)}function L0(i,e){i.uniform2uiv(this.addr,e)}function D0(i,e){i.uniform3uiv(this.addr,e)}function N0(i,e){i.uniform4uiv(this.addr,e)}function U0(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Zo(yh):a=_h;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function F0(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Sh,r[a])}function O0(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Zo(Mh):a=wh;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function B0(i,e,t){let n=this.cache,s=e.length,r=Yo(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bh,r[a])}function z0(i){switch(i){case 5126:return y0;case 35664:return M0;case 35665:return b0;case 35666:return S0;case 35674:return w0;case 35675:return T0;case 35676:return E0;case 5124:case 35670:return A0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return P0;case 5125:return I0;case 36294:return L0;case 36295:return D0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return B0}}var vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_0(t.type)}},xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z0(t.type)}},_c=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function ih(i,e){i.seq.push(e),i.map[e.id]=e}function k0(i,e,t){let n=i.name,s=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),a=pc.lastIndex,l=r[1],c=r[2]==="]",h=r[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===s){ih(t,h===void 0?new vc(l,i,e):new xc(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new _c(l),ih(t,u)),t=u}}}var js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);k0(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function sh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var H0=37297,V0=0;function G0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var rh=new dt;function W0(i){yt._getMatrix(rh,yt.workingColorSpace,i);let e=`mat3( ${rh.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case gr:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ah(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+G0(i.getShaderSource(e),l)}else return r}function q0(i,e){let t=W0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var X0={[Gl]:"Linear",[Wl]:"Reinhard",[ql]:"Cineon",[Xl]:"ACESFilmic",[Zl]:"AgX",[Jl]:"Neutral",[Yl]:"Custom"};function Y0(i,e){let t=X0[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vo=new ae;function Z0(){yt.getLuminanceCoefficients(Vo);let i=Vo.x.toFixed(4),e=Vo.y.toFixed(4),t=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function $0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function qr(i){return i!==""}function oh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(Q0,j0)}function j0(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yc(t)}var eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(i){return i.replace(eg,tg)}function tg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var ng={[Ir]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function ig(i){return ng[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sg={[Gi]:"ENVMAP_MODE_REFRACTION"};function rg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ag={[Vl]:"ENVMAP_BLENDING_MULTIPLY",[Ru]:"ENVMAP_BLENDING_MIX",[Cu]:"ENVMAP_BLENDING_ADD"};function og(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ag[i.combine]||"ENVMAP_BLENDING_NONE"}function lg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=ig(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=rg(t),u=og(t),o=J0(t),v=$0(r),_=s.createProgram(),y,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(qr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(qr).join(`
`),m.length>0&&(m+=`
`)):(y=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),m=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?mt.tonemapping_pars_fragment:"",t.toneMapping!==kn?Y0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,q0("linearToOutputTexel",t.outputColorSpace),Z0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),a=yc(a),a=oh(a,t),a=lh(a,t),l=yc(l),l=oh(l,t),l=lh(l,t),a=ch(a),l=ch(l),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[o,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+y+a,E=p+m+l,g=sh(s,s.VERTEX_SHADER,M),T=sh(s,s.FRAGMENT_SHADER,E);s.attachShader(_,g),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(P){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(_)||"",k=s.getShaderInfoLog(g)||"",F=s.getShaderInfoLog(T)||"",q=V.trim(),W=k.trim(),K=F.trim(),C=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,g,T);else{let $=ah(s,g,"vertex"),G=ah(s,T,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+$+`
`+G)}else q!==""?ut("WebGLProgram: Program Info Log:",q):(W===""||K==="")&&(H=!1);H&&(P.diagnostics={runnable:C,programLog:q,vertexShader:{log:W,prefix:y},fragmentShader:{log:K,prefix:m}})}s.deleteShader(g),s.deleteShader(T),f=new js(s,_),A=K0(s,_)}let f;this.getUniforms=function(){return f===void 0&&b(this),f};let A;this.getAttributes=function(){return A===void 0&&b(this),A};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,H0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=g,this.fragmentShader=T,this}var cg=0,Mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bc(e),t.set(e,n)),n}},bc=class{constructor(e){this.id=cg++,this.code=e,this.usedTimes=0}};function ug(i){return i===Wi||i===kr||i===Hr}function hg(i,e,t,n,s,r){let a=new Ys,l=new Mc,c=new Set,h=[],d=new Map,u=n.logarithmicDepthBuffer,o={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return c.add(f),f===0?"uv":`uv${f}`}function _(f,A,D,P,V,k){let F=P.fog,q=V.geometry,W=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?P.environment:null,K=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,C=e.get(f.envMap||W,K),H=o[f.type],$=n.precision;f.precision!==null&&($=n.getMaxPrecision(f.precision),$!==f.precision&&ut("WebGLProgram.getParameters:",f.precision,"not supported, using",$,"instead."));let G=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,he=G!==void 0?G.length:0,Re=0;q.morphAttributes.position!==void 0&&(Re=1),q.morphAttributes.normal!==void 0&&(Re=2),q.morphAttributes.color!==void 0&&(Re=3);let ce,Z,Y,ee;if(H){let ge=hi[H];ce=ge.vertexShader,Z=ge.fragmentShader}else{ce=f.vertexShader,Z=f.fragmentShader;let ge=l.getVertexShaderStage(f),Ke=l.getFragmentShaderStage(f);l.update(f,ge,Ke),Y=ge.id,ee=Ke.id}let we=i.getRenderTarget(),O=i.state.buffers.depth.getReversed(),ne=V.isInstancedMesh===!0,me=V.isBatchedMesh===!0,Ce=!!f.map,Oe=!!f.matcap,re=!!C,de=re&&C.isPMREMTexture===!0,Ue=!!f.aoMap,oe=!!f.lightMap,Se=!!f.bumpMap&&f.wireframe===!1,Be=!!f.normalMap,Ye=!!f.displacementMap,Xe=!!f.emissiveMap,ke=!!f.metalnessMap,nt=!!f.roughnessMap,xt=f.anisotropy>0,z=f.clearcoat>0,tt=f.diffuseRoughness>0,rt=f.dispersion>0,Et=f.retroreflectivity>0,Ve=f.iridescence>0,Pt=f.sheen>0,et=f.transmission>0,it=xt&&!!f.anisotropyMap,L=z&&!!f.clearcoatMap,S=z&&!!f.clearcoatNormalMap,ie=z&&!!f.clearcoatRoughnessMap,Me=tt&&!!f.diffuseRoughnessMap,le=Ve&&!!f.iridescenceMap,_e=Ve&&!!f.iridescenceThicknessMap,be=Pt&&!!f.sheenColorMap,se=Pt&&!!f.sheenRoughnessMap,fe=!!f.specularMap,ye=!!f.specularColorMap,x=!!f.specularIntensityMap,w=et&&!!f.transmissionMap,N=et&&!!f.thicknessMap,j=!!f.gradientMap,pe=!!f.alphaMap,X=f.alphaTest>0,B=!!f.alphaHash,Te=!!f.extensions,te=kn;f.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(te=i.toneMapping);let He=de?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,Le={shaderID:H,shaderType:f.type,shaderName:f.name,vertexShader:ce,fragmentShader:Z,defines:f.defines,customVertexShaderID:Y,customFragmentShaderID:ee,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:$,batching:me,batchingColor:me&&V._colorsTexture!==null,instancing:ne,instancingColor:ne&&V.instanceColor!==null,instancingMorph:ne&&V.morphTexture!==null,outputColorSpace:we===null?i.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ce,matcap:Oe,envMap:re,envMapMode:re&&C.mapping,envMapPMREM:de,envMapMaxLod:de?He.length-1:null,envMapSize:de?He[0].width:null,aoMap:Ue,lightMap:oe,bumpMap:Se,normalMap:Be,displacementMap:Ye,emissiveMap:Xe,normalMapObjectSpace:Be&&f.normalMapType===Lu,normalMapTangentSpace:Be&&f.normalMapType===sc,packedNormalMap:Be&&f.normalMapType===sc&&ug(f.normalMap.format),metalnessMap:ke,roughnessMap:nt,anisotropy:xt,anisotropyMap:it,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:S,clearcoatRoughnessMap:ie,diffuseRoughness:tt,diffuseRoughnessMap:Me,dispersion:rt,retroreflection:Et,iridescence:Ve,iridescenceMap:le,iridescenceThicknessMap:_e,sheen:Pt,sheenColorMap:be,sheenRoughnessMap:se,specularMap:fe,specularColorMap:ye,specularIntensityMap:x,transmission:et,transmissionMap:w,thicknessMap:N,gradientMap:j,opaque:f.transparent===!1&&f.blending===pn&&f.alphaToCoverage===!1,alphaMap:pe,alphaTest:X,alphaHash:B,combine:f.combine,mapUv:Ce&&v(f.map.channel),aoMapUv:Ue&&v(f.aoMap.channel),lightMapUv:oe&&v(f.lightMap.channel),bumpMapUv:Se&&v(f.bumpMap.channel),normalMapUv:Be&&v(f.normalMap.channel),displacementMapUv:Ye&&v(f.displacementMap.channel),emissiveMapUv:Xe&&v(f.emissiveMap.channel),metalnessMapUv:ke&&v(f.metalnessMap.channel),roughnessMapUv:nt&&v(f.roughnessMap.channel),anisotropyMapUv:it&&v(f.anisotropyMap.channel),clearcoatMapUv:L&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:S&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&v(f.diffuseRoughnessMap.channel),iridescenceMapUv:le&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:be&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:se&&v(f.sheenRoughnessMap.channel),specularMapUv:fe&&v(f.specularMap.channel),specularColorMapUv:ye&&v(f.specularColorMap.channel),specularIntensityMapUv:x&&v(f.specularIntensityMap.channel),transmissionMapUv:w&&v(f.transmissionMap.channel),thicknessMapUv:N&&v(f.thicknessMap.channel),alphaMapUv:pe&&v(f.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Be||xt),vertexNormals:!!q.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!q.attributes.uv&&(Ce||pe),fog:!!F,useFog:f.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||q.attributes.normal===void 0&&Be===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:O,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Re,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:te,decodeVideoTexture:Ce&&f.map.isVideoTexture===!0&&yt.getTransfer(f.map.colorSpace)===Rt,decodeVideoTextureEmissive:Xe&&f.emissiveMap.isVideoTexture===!0&&yt.getTransfer(f.emissiveMap.colorSpace)===Rt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===It,flipSided:f.side===sn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Te&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&f.extensions.multiDraw===!0||me)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function y(f){let A=[];if(f.shaderID?A.push(f.shaderID):(A.push(f.customVertexShaderID),A.push(f.customFragmentShaderID)),f.defines!==void 0)for(let D in f.defines)A.push(D),A.push(f.defines[D]);return f.isRawShaderMaterial===!1&&(m(A,f),p(A,f)),A.push(f.customProgramCacheKey),A.join()}function m(f,A){f.push(A.precision),f.push(A.outputColorSpace),f.push(A.envMapMode),f.push(A.envMapPMREM),f.push(A.envMapMaxLod),f.push(A.envMapSize),f.push(A.mapUv),f.push(A.alphaMapUv),f.push(A.lightMapUv),f.push(A.aoMapUv),f.push(A.bumpMapUv),f.push(A.normalMapUv),f.push(A.displacementMapUv),f.push(A.emissiveMapUv),f.push(A.metalnessMapUv),f.push(A.roughnessMapUv),f.push(A.anisotropyMapUv),f.push(A.clearcoatMapUv),f.push(A.clearcoatNormalMapUv),f.push(A.clearcoatRoughnessMapUv),f.push(A.diffuseRoughnessMapUv),f.push(A.iridescenceMapUv),f.push(A.iridescenceThicknessMapUv),f.push(A.sheenColorMapUv),f.push(A.sheenRoughnessMapUv),f.push(A.specularMapUv),f.push(A.specularColorMapUv),f.push(A.specularIntensityMapUv),f.push(A.transmissionMapUv),f.push(A.thicknessMapUv),f.push(A.combine),f.push(A.fogExp2),f.push(A.sizeAttenuation),f.push(A.morphTargetsCount),f.push(A.numSunLights),f.push(A.numDirLights),f.push(A.numPointLights),f.push(A.numSpotLights),f.push(A.numSpotLightMaps),f.push(A.numHemiLights),f.push(A.numRectAreaLights),f.push(A.numSunLightShadows),f.push(A.numDirLightShadows),f.push(A.numPointLightShadows),f.push(A.numSpotLightShadows),f.push(A.numSpotLightShadowsWithMaps),f.push(A.numLightProbeGrids),f.push(A.shadowMapType),f.push(A.toneMapping),f.push(A.numClippingPlanes),f.push(A.numClipIntersection),f.push(A.depthPacking)}function p(f,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function M(f){let A=o[f.type],D;if(A){let P=hi[A];D=qu.clone(P.uniforms)}else D=f.uniforms;return D}function E(f,A){let D=d.get(A);return D!==void 0?++D.usedTimes:(D=new lg(i,A,f,s),h.push(D),d.set(A,D)),D}function g(f){if(--f.usedTimes===0){let A=h.indexOf(f);h[A]=h[h.length-1],h.pop(),d.delete(f.cacheKey),f.destroy()}}function T(f){l.remove(f)}function b(){l.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:M,acquireProgram:E,releaseProgram:g,releaseShaderCache:T,programs:h,dispose:b}}function dg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function fg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(o){let v=0;return o.isInstancedMesh&&(v+=2),o.isSkinnedMesh&&(v+=1),v}function l(o,v,_,y,m,p){let M=i[e];return M===void 0?(M={id:o.id,object:o,geometry:v,material:_,materialVariant:a(o),groupOrder:y,renderOrder:o.renderOrder,z:m,group:p},i[e]=M):(M.id=o.id,M.object=o,M.geometry=v,M.material=_,M.materialVariant=a(o),M.groupOrder=y,M.renderOrder=o.renderOrder,M.z=m,M.group=p),e++,M}function c(o,v,_,y,m,p,M){M.reversedDepth===!0&&(m=-m);let E=l(o,v,_,y,m,p);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):t.push(E)}function h(o,v,_,y,m,p){let M=l(o,v,_,y,m,p);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):t.unshift(M)}function d(o,v){t.length>1&&t.sort(o||fg),n.length>1&&n.sort(v||hh),s.length>1&&s.sort(v||hh)}function u(){for(let o=e,v=i.length;o<v;o++){let _=i[o];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:u,sort:d}}function pg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new dh,i.set(n,[a])):s>=r.length?(a=new dh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function mg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ae,color:new pt};break;case"SpotLight":t={position:new ae,direction:new ae,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ae,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ae,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return i[e.id]=t,t}}}function gg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var vg=0;function xg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _g(i){let e=new mg,t=gg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ae,r=new ct,a=new ct;function l(h){let d=0,u=0,o=0,v=0,_=0,y=0,m=0,p=0,M=0,E=0,g=0,T=0,b=0,f=0,A=0,D=0;h.sort(xg);for(let V=0,k=h.length;V<k;V++){let F=h[V],q=F.color,W=F.intensity,K=F.distance,C=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Wi?C=F.shadow.map.texture:C=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)d+=q.r*W,u+=q.g*W,o+=q.b*W;else if(F.isSunLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let $=F.shadow,G=t.get(F);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[_]=G,n.sunShadowMap[_]=C;let he=$.getViewportCount();for(let Re=0;Re<he;Re++)n.sunShadowMatrix[y+Re]=$.getMatrix(Re),n.sunShadowCascade[y+Re]=$._cascadeData[Re];y+=he,_++}n.sun[v]=H,v++}else if(F.isDirectionalLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let $=F.shadow,G=t.get(F);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.directionalShadow[m]=G,n.directionalShadowMap[m]=C,n.directionalShadowMatrix[m]=F.shadow.matrix,T++}n.directional[m]=H,m++}else if(F.isSpotLight){let H=e.get(F);H.position.setFromMatrixPosition(F.matrixWorld),H.color.copy(q).multiplyScalar(W),H.distance=K,H.coneCos=Math.cos(F.angle),H.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),H.decay=F.decay,n.spot[M]=H;let $=F.shadow;if(F.map&&(n.spotLightMap[A]=F.map,A++,$.updateMatrices(F),F.castShadow&&D++),n.spotLightMatrix[M]=$.matrix,F.castShadow){let G=t.get(F);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,n.spotShadow[M]=G,n.spotShadowMap[M]=C,f++}M++}else if(F.isRectAreaLight){let H=e.get(F);H.color.copy(q).multiplyScalar(W),H.halfWidth.set(F.width*.5,0,0),H.halfHeight.set(0,F.height*.5,0),n.rectArea[E]=H,E++}else if(F.isPointLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),H.distance=F.distance,H.decay=F.decay,F.castShadow){let $=F.shadow,G=t.get(F);G.shadowIntensity=$.intensity,G.shadowBias=$.bias,G.shadowNormalBias=$.normalBias,G.shadowRadius=$.radius,G.shadowMapSize=$.mapSize,G.shadowCameraNear=$.camera.near,G.shadowCameraFar=$.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=C,n.pointShadowMatrix[p]=F.shadow.matrix,b++}n.point[p]=H,p++}else if(F.isHemisphereLight){let H=e.get(F);H.skyColor.copy(F.color).multiplyScalar(W),H.groundColor.copy(F.groundColor).multiplyScalar(W),n.hemi[g]=H,g++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=o;let P=n.hash;(P.sunLength!==v||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==M||P.rectAreaLength!==E||P.hemiLength!==g||P.numSunShadows!==_||P.numDirectionalShadows!==T||P.numPointShadows!==b||P.numSpotShadows!==f||P.numSpotMaps!==A)&&(n.sun.length=v,n.directional.length=m,n.spot.length=M,n.rectArea.length=E,n.point.length=p,n.hemi.length=g,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+A-D,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=D,P.sunLength=v,P.directionalLength=m,P.pointLength=p,P.spotLength=M,P.rectAreaLength=E,P.hemiLength=g,P.numSunShadows=_,P.numDirectionalShadows=T,P.numPointShadows=b,P.numSpotShadows=f,P.numSpotMaps=A,n.version=vg++)}function c(h,d){let u=0,o=0,v=0,_=0,y=0,m=0,p=d.matrixWorldInverse;for(let M=0,E=h.length;M<E;M++){let g=h[M];if(g.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(g.matrixWorld),T.direction.transformDirection(p),u++}else if(g.isDirectionalLight){let T=n.directional[o];T.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),o++}else if(g.isSpotLight){let T=n.spot[_];T.position.setFromMatrixPosition(g.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),_++}else if(g.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(g.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(g.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(g.width*.5,0,0),T.halfHeight.set(0,g.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(g.isPointLight){let T=n.point[v];T.position.setFromMatrixPosition(g.matrixWorld),T.position.applyMatrix4(p),v++}else if(g.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(g.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:n}}function fh(i){let e=new _g(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){n.push(u)}function c(){e.setup(t),s.sort((u,o)=>u.priority-o.priority||u.id-o.id)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l}}function yg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new fh(i),e.set(s,[l])):r>=a.length?(l=new fh(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`,Sg=[new ae(1,0,0),new ae(-1,0,0),new ae(0,1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1)],wg=[new ae(0,-1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,-1,0),new ae(0,-1,0)],ph=new ct,Wr=new ae,mc=new ae;function Tg(i,e,t){let n=new Si,s=new ft,r=new ft,a=new Dt,l=new Ga,c=new Wa,h={},d=t.maxTextureSize,u={[li]:sn,[sn]:li,[It]:It},o=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:Mg,fragmentShader:bg}),v=o.clone();v.defines.HORIZONTAL_PASS=1;let _=new Ct;_.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new st(_,o),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ir;let p=this.type;this.render=function(b,f,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===hu&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ir);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),k=i.state;k.setBlending(hs),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=p!==this.type;F&&f.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(W=>W.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,W=b.length;q<W;q++){let K=b[q],C=K.shadow;if(C===void 0){ut("WebGLShadowMap:",K,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let H=C.getFrameExtents();s.multiply(H),r.copy(C.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/H.x),s.x=r.x*H.x,C.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/H.y),s.y=r.y*H.y,C.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(C.camera._reversedDepth=$,C.map===null||F===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===$s){if(K.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new cn(s.x,s.y,{format:Wi,type:Dn,minFilter:on,magFilter:on,generateMipmaps:!1}),C.map.texture.name=K.name+".shadowMap",C.map.depthTexture=new Kn(s.x,s.y,Ln),C.map.depthTexture.name=K.name+".shadowMapDepth",C.map.depthTexture.format=si,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Wt,C.map.depthTexture.magFilter=Wt}else K.isPointLight?(C.map=new gs(s.x),C.map.depthTexture=new Sr(s.x,In)):(C.map=new cn(s.x,s.y),C.map.depthTexture=new Kn(s.x,s.y,In)),C.map.depthTexture.name=K.name+".shadowMap",C.map.depthTexture.format=si,this.type===Ir?(C.map.depthTexture.compareFunction=$?rc:Vr,C.map.depthTexture.minFilter=on,C.map.depthTexture.magFilter=on):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Wt,C.map.depthTexture.magFilter=Wt);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);let G=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();K.isPointLight!==!0&&C.updateMatrices(K,A);let he=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:A.layers;for(let Re=0;Re<G;Re++){let ce=C.getCamera(Re);if(K.isPointLight){let Z=C.camera,Y=C.matrix,ee=K.distance||Z.far;ee!==Z.far&&(Z.far=ee,Z.updateProjectionMatrix()),Wr.setFromMatrixPosition(K.matrixWorld),Z.position.copy(Wr),mc.copy(Z.position),mc.add(Sg[Re]),Z.up.copy(wg[Re]),Z.lookAt(mc),Z.updateMatrixWorld(),Y.makeTranslation(-Wr.x,-Wr.y,-Wr.z),ph.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),C._frustum.setFromProjectionMatrix(ph,Z.coordinateSystem,Z.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)i.setRenderTarget(C.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(C.map),i.clear());let Z=C.getViewport(Re);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),k.viewport(a)}n=C.getFrustum(Re),g(f,A,ce,K,he,this.type)}C.isPointLightShadow!==!0&&this.type===$s&&M(C,A),C.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,P,V)};function M(b,f){let A=e.update(y);o.defines.VSM_SAMPLES!==b.blurSamples&&(o.defines.VSM_SAMPLES=b.blurSamples,v.defines.VSM_SAMPLES=b.blurSamples,o.needsUpdate=!0,v.needsUpdate=!0),b.mapPass===null?b.mapPass=new cn(s.x,s.y,{format:Wi,type:Dn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),o.uniforms.shadow_pass.value=b.map.depthTexture,o.uniforms.resolution.value.set(b.map.width,b.map.height),o.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(f,null,A,o,y,null),v.uniforms.shadow_pass.value=b.mapPass.texture,v.uniforms.resolution.value.set(b.map.width,b.map.height),v.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(f,null,A,v,y,null)}function E(b,f,A,D){let P=null,V=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(V!==void 0)P=V;else if(P=A.isPointLight===!0?c:l,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let k=P.uuid,F=f.uuid,q=h[k];q===void 0&&(q={},h[k]=q);let W=q[F];W===void 0&&(W=P.clone(),q[F]=W,f.addEventListener("dispose",T)),P=W}if(P.visible=f.visible,P.wireframe=f.wireframe,D===$s?P.side=f.shadowSide!==null?f.shadowSide:f.side:P.side=f.shadowSide!==null?f.shadowSide:u[f.side],P.alphaMap=f.alphaMap,P.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,P.map=f.map,P.clipShadows=f.clipShadows,P.clippingPlanes=f.clippingPlanes,P.clipIntersection=f.clipIntersection,P.displacementMap=f.displacementMap,P.displacementScale=f.displacementScale,P.displacementBias=f.displacementBias,P.wireframeLinewidth=f.wireframeLinewidth,P.linewidth=f.linewidth,A.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=i.properties.get(P);k.light=A}return P}function g(b,f,A,D,P,V){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&V===$s)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let q=e.update(b),W=b.material;if(Array.isArray(W)){let K=q.groups;for(let C=0,H=K.length;C<H;C++){let $=K[C],G=W[$.materialIndex];if(G&&G.visible){let he=E(b,G,D,V);b.onBeforeShadow(i,b,f,A,q,he,$),i.renderBufferDirect(A,null,q,he,b,$),b.onAfterShadow(i,b,f,A,q,he,$)}}}else if(W.visible){let K=E(b,W,D,V);b.onBeforeShadow(i,b,f,A,q,K,null),i.renderBufferDirect(A,null,q,K,b,null),b.onAfterShadow(i,b,f,A,q,K,null)}}let F=b.children;for(let q=0,W=F.length;q<W;q++)g(F[q],f,A,D,P,V)}function T(b){b.target.removeEventListener("dispose",T);for(let A in h){let D=h[A],P=b.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function Eg(i,e){function t(){let w=!1,N=new Dt,j=null,pe=new Dt(0,0,0,0);return{setMask:function(X){j!==X&&!w&&(i.colorMask(X,X,X,X),j=X)},setLocked:function(X){w=X},setClear:function(X,B,Te,te,He){He===!0&&(X*=te,B*=te,Te*=te),N.set(X,B,Te,te),pe.equals(N)===!1&&(i.clearColor(X,B,Te,te),pe.copy(N))},reset:function(){w=!1,j=null,pe.set(-1,0,0,0)}}}function n(){let w=!1,N=!1,j=null,pe=null,X=null;return{setReversed:function(B){if(N!==B){let Te=e.get("EXT_clip_control");B?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),N=B;let te=X;X=null,this.setClear(te)}},getReversed:function(){return N},setTest:function(B){B?O(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(B){j!==B&&!w&&(i.depthMask(B),j=B)},setFunc:function(B){if(N&&(B=Gu[B]),pe!==B){switch(B){case Ea:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case Ra:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case Ca:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case Ia:i.depthFunc(i.GREATER);break;case La:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=B}},setLocked:function(B){w=B},setClear:function(B){X!==B&&(X=B,N&&(B=1-B),i.clearDepth(B))},reset:function(){w=!1,j=null,pe=null,X=null,N=!1}}}function s(){let w=!1,N=null,j=null,pe=null,X=null,B=null,Te=null,te=null,He=null;return{setTest:function(Le){w||(Le?O(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(Le){N!==Le&&!w&&(i.stencilMask(Le),N=Le)},setFunc:function(Le,ge,Ke){(j!==Le||pe!==ge||X!==Ke)&&(i.stencilFunc(Le,ge,Ke),j=Le,pe=ge,X=Ke)},setOp:function(Le,ge,Ke){(B!==Le||Te!==ge||te!==Ke)&&(i.stencilOp(Le,ge,Ke),B=Le,Te=ge,te=Ke)},setLocked:function(Le){w=Le},setClear:function(Le){He!==Le&&(i.clearStencil(Le),He=Le)},reset:function(){w=!1,N=null,j=null,pe=null,X=null,B=null,Te=null,te=null,He=null}}}let r=new t,a=new n,l=new s,c={},h=new WeakMap,d={},u={},o={},v=new WeakMap,_=[],y=null,m=!1,p=null,M=null,E=null,g=null,T=null,b=null,f=null,A=new pt(0,0,0),D=0,P=!1,V=null,k=null,F=null,q=null,W=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,H=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec($)[1]),C=H>=1):$.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),C=H>=2);let G=null,he={},Re=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),Z=new Dt().fromArray(Re),Y=new Dt().fromArray(ce);function ee(w,N,j,pe){let X=new Uint8Array(4),B=i.createTexture();i.bindTexture(w,B),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<j;Te++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(N,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,X):i.texImage2D(N+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,X);return B}let we={};we[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),O(i.DEPTH_TEST),a.setFunc(Gs),Be(!1),Ye(Ol),O(i.CULL_FACE),oe(hs);function O(w){d[w]!==!0&&(i.enable(w),d[w]=!0)}function ne(w){d[w]!==!1&&(i.disable(w),d[w]=!1)}function me(w,N){return w===i.FRAMEBUFFER?o[i.DRAW_FRAMEBUFFER]===N&&o[i.READ_FRAMEBUFFER]===N?!1:(i.bindFramebuffer(i.FRAMEBUFFER,N),o[i.DRAW_FRAMEBUFFER]=N,o[i.READ_FRAMEBUFFER]=N,!0):o[w]===N?!1:(i.bindFramebuffer(w,N),o[w]=N,!0)}function Ce(w){return w===i.FRAMEBUFFER&&(w=i.DRAW_FRAMEBUFFER),o[w]||null}function Oe(w,N){let j=_,pe=!1;if(w){j=v.get(N),j===void 0&&(j=[],v.set(N,j));let X=w.textures;if(j.length!==X.length||j[0]!==i.COLOR_ATTACHMENT0){for(let B=0,Te=X.length;B<Te;B++)j[B]=i.COLOR_ATTACHMENT0+B;j.length=X.length,pe=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,pe=!0);pe&&i.drawBuffers(j)}function re(w){return y!==w?(i.useProgram(w),y=w,!0):!1}let de={[ds]:i.FUNC_ADD,[du]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};de[pu]=i.MIN,de[mu]=i.MAX;let Ue={[gu]:i.ZERO,[Lr]:i.ONE,[vu]:i.SRC_COLOR,[Hl]:i.SRC_ALPHA,[Su]:i.SRC_ALPHA_SATURATE,[Mu]:i.DST_COLOR,[_u]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[Ks]:i.ONE_MINUS_SRC_ALPHA,[bu]:i.ONE_MINUS_DST_COLOR,[yu]:i.ONE_MINUS_DST_ALPHA,[wu]:i.CONSTANT_COLOR,[Tu]:i.ONE_MINUS_CONSTANT_COLOR,[Eu]:i.CONSTANT_ALPHA,[Au]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(w,N,j,pe,X,B,Te,te,He,Le){if(w===hs){m===!0&&(ne(i.BLEND),m=!1);return}if(m===!1&&(O(i.BLEND),m=!0),w!==vn){if(w!==p||Le!==P){if((M!==ds||T!==ds)&&(i.blendEquation(i.FUNC_ADD),M=ds,T=ds),Le)switch(w){case pn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",w);break}else switch(w){case pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",w);break}E=null,g=null,b=null,f=null,A.set(0,0,0),D=0,p=w,P=Le}return}X=X||N,B=B||j,Te=Te||pe,(N!==M||X!==T)&&(i.blendEquationSeparate(de[N],de[X]),M=N,T=X),(j!==E||pe!==g||B!==b||Te!==f)&&(i.blendFuncSeparate(Ue[j],Ue[pe],Ue[B],Ue[Te]),E=j,g=pe,b=B,f=Te),(te.equals(A)===!1||He!==D)&&(i.blendColor(te.r,te.g,te.b,He),A.copy(te),D=He),p=w,P=!1}function Se(w,N){w.side===It?ne(i.CULL_FACE):O(i.CULL_FACE);let j=w.side===sn;N&&(j=!j),Be(j),w.blending===pn&&w.transparent===!1?oe(hs):oe(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),a.setFunc(w.depthFunc),a.setTest(w.depthTest),a.setMask(w.depthWrite),r.setMask(w.colorWrite);let pe=w.stencilWrite;l.setTest(pe),pe&&(l.setMask(w.stencilWriteMask),l.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),l.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),ke(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(w){V!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),V=w)}function Ye(w){w!==cu?(O(i.CULL_FACE),w!==k&&(w===Ol?i.cullFace(i.BACK):w===uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),k=w}function Xe(w){w!==F&&(C&&i.lineWidth(w),F=w)}function ke(w,N,j){w?(O(i.POLYGON_OFFSET_FILL),(q!==N||W!==j)&&(q=N,W=j,a.getReversed()&&(N=-N,j=-j),i.polygonOffset(N,j))):ne(i.POLYGON_OFFSET_FILL)}function nt(w){w?O(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function xt(w){w===void 0&&(w=i.TEXTURE0+K-1),G!==w&&(i.activeTexture(w),G=w)}function z(w,N,j){j===void 0&&(G===null?j=i.TEXTURE0+K-1:j=G);let pe=he[j];pe===void 0&&(pe={type:void 0,texture:void 0},he[j]=pe),(pe.type!==w||pe.texture!==N)&&(G!==j&&(i.activeTexture(j),G=j),i.bindTexture(w,N||we[w]),pe.type=w,pe.texture=N)}function tt(){let w=he[G];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function rt(){try{i.compressedTexImage2D(...arguments)}catch(w){lt("WebGLState:",w)}}function Et(){try{i.compressedTexImage3D(...arguments)}catch(w){lt("WebGLState:",w)}}function Ve(){try{i.texSubImage2D(...arguments)}catch(w){lt("WebGLState:",w)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(w){lt("WebGLState:",w)}}function et(){try{i.compressedTexSubImage2D(...arguments)}catch(w){lt("WebGLState:",w)}}function it(){try{i.compressedTexSubImage3D(...arguments)}catch(w){lt("WebGLState:",w)}}function L(){try{i.texStorage2D(...arguments)}catch(w){lt("WebGLState:",w)}}function S(){try{i.texStorage3D(...arguments)}catch(w){lt("WebGLState:",w)}}function ie(){try{i.texImage2D(...arguments)}catch(w){lt("WebGLState:",w)}}function Me(){try{i.texImage3D(...arguments)}catch(w){lt("WebGLState:",w)}}function le(w){return u[w]!==void 0?u[w]:i.getParameter(w)}function _e(w,N){u[w]!==N&&(i.pixelStorei(w,N),u[w]=N)}function be(w){Z.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),Z.copy(w))}function se(w){Y.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),Y.copy(w))}function fe(w,N){let j=h.get(N);j===void 0&&(j=new WeakMap,h.set(N,j));let pe=j.get(w);pe===void 0&&(pe=i.getUniformBlockIndex(N,w.name),i.uniformBlockBinding(N,pe,pe),j.set(w,pe))}function ye(w,N,j){let X=h.get(N).get(w);c[X]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,X,j),c[X]=j)}function x(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},G=null,he={},o={},c={},v=new WeakMap,_=[],y=null,m=!1,p=null,M=null,E=null,g=null,T=null,b=null,f=null,A=new pt(0,0,0),D=0,P=!1,V=null,k=null,F=null,q=null,W=null,Z.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:O,disable:ne,bindFramebuffer:me,getBoundFramebuffer:Ce,drawBuffers:Oe,useProgram:re,setBlending:oe,setMaterial:Se,setFlipSided:Be,setCullFace:Ye,setLineWidth:Xe,setPolygonOffset:ke,setScissorTest:nt,activeTexture:xt,bindTexture:z,unbindTexture:tt,compressedTexImage2D:rt,compressedTexImage3D:Et,texImage2D:ie,texImage3D:Me,pixelStorei:_e,getParameter:le,updateUBOMapping:fe,uniformBlockBinding:ye,texStorage2D:L,texStorage3D:S,texSubImage2D:Ve,texSubImage3D:Pt,compressedTexSubImage2D:et,compressedTexSubImage3D:it,scissor:be,viewport:se,reset:x}}function Ag(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ft,d=new WeakMap,u=new Set,o,v=new WeakMap,_=new Set,y=new FinalizationRegistry(L=>_.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,S){return m?new OffscreenCanvas(L,S):xr("canvas")}function M(L,S,ie){let Me=1,le=it(L);if((le.width>ie||le.height>ie)&&(Me=ie/Math.max(le.width,le.height)),Me<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let _e=Math.floor(Me*le.width),be=Math.floor(Me*le.height);o===void 0&&(o=p(_e,be));let se=S?p(_e,be):o;return se.width=_e,se.height=be,se.getContext("2d").drawImage(L,0,0,_e,be),ut("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+_e+"x"+be+")."),se}else return"data"in L&&ut("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function E(L){return L.type===Ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function g(L){i.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,S,ie,Me,le,_e=!1){if(L!==null){if(i[L]!==void 0)return i[L];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let be;Me&&(be=e.get("EXT_texture_norm16"),be||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=S;if(S===i.RED&&(ie===i.FLOAT&&(se=i.R32F),ie===i.HALF_FLOAT&&(se=i.R16F),ie===i.UNSIGNED_BYTE&&(se=i.R8),ie===i.UNSIGNED_SHORT&&be&&(se=be.R16_EXT),ie===i.SHORT&&be&&(se=be.R16_SNORM_EXT)),S===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(se=i.R8UI),ie===i.UNSIGNED_SHORT&&(se=i.R16UI),ie===i.UNSIGNED_INT&&(se=i.R32UI),ie===i.BYTE&&(se=i.R8I),ie===i.SHORT&&(se=i.R16I),ie===i.INT&&(se=i.R32I)),S===i.RG&&(ie===i.FLOAT&&(se=i.RG32F),ie===i.HALF_FLOAT&&(se=i.RG16F),ie===i.UNSIGNED_BYTE&&(se=i.RG8),ie===i.UNSIGNED_SHORT&&be&&(se=be.RG16_EXT),ie===i.SHORT&&be&&(se=be.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(se=i.RG8UI),ie===i.UNSIGNED_SHORT&&(se=i.RG16UI),ie===i.UNSIGNED_INT&&(se=i.RG32UI),ie===i.BYTE&&(se=i.RG8I),ie===i.SHORT&&(se=i.RG16I),ie===i.INT&&(se=i.RG32I)),S===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(se=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(se=i.RGB16UI),ie===i.UNSIGNED_INT&&(se=i.RGB32UI),ie===i.BYTE&&(se=i.RGB8I),ie===i.SHORT&&(se=i.RGB16I),ie===i.INT&&(se=i.RGB32I)),S===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),ie===i.UNSIGNED_INT&&(se=i.RGBA32UI),ie===i.BYTE&&(se=i.RGBA8I),ie===i.SHORT&&(se=i.RGBA16I),ie===i.INT&&(se=i.RGBA32I)),S===i.RGB&&(ie===i.UNSIGNED_SHORT&&be&&(se=be.RGB16_EXT),ie===i.SHORT&&be&&(se=be.RGB16_SNORM_EXT),ie===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),S===i.RGBA){let fe=_e?gr:yt.getTransfer(le);ie===i.FLOAT&&(se=i.RGBA32F),ie===i.HALF_FLOAT&&(se=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(se=fe===Rt?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT&&be&&(se=be.RGBA16_EXT),ie===i.SHORT&&be&&(se=be.RGBA16_SNORM_EXT),ie===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function f(L,S){let ie;return L?S===null||S===In||S===ps?ie=i.DEPTH24_STENCIL8:S===Ln?ie=i.DEPTH32F_STENCIL8:S===Qs&&(ie=i.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===In||S===ps?ie=i.DEPTH_COMPONENT24:S===Ln?ie=i.DEPTH_COMPONENT32F:S===Qs&&(ie=i.DEPTH_COMPONENT16),ie}function A(L,S){return E(L)===!0||L.isFramebufferTexture&&L.minFilter!==Wt&&L.minFilter!==on?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function D(L){let S=new WeakRef(L);n.get(L).__ref=S,_.add(S),y.register(L,S,S)}function P(L){let S=n.get(L).__ref;S!==void 0&&(_.delete(S),y.unregister(S))}function V(L){F(L.target)}function k(L){q(L.target)}function F(L){L.removeEventListener("dispose",V),P(L),K(L),L.isVideoTexture&&d.delete(L),L.isHTMLTexture&&u.delete(L)}function q(L){L.removeEventListener("dispose",k),P(L),H(L)}function W(){for(let L of _){let S=L.deref();S!==void 0&&(S.isRenderTarget===!0?q(S):F(S))}_.clear(),u.clear()}function K(L){let S=n.get(L);if(S.__webglInit===void 0)return;let ie=L.source,Me=v.get(ie);if(Me){let le=Me[S.__cacheKey];le.usedTimes--,le.usedTimes===0&&C(L),Object.keys(Me).length===0&&v.delete(ie)}n.remove(L)}function C(L){let S=n.get(L);i.deleteTexture(S.__webglTexture);let ie=L.source,Me=v.get(ie);delete Me[S.__cacheKey],a.memory.textures--}function H(L){let S=n.get(L);S.__depthDisposeCallback&&S.__depthDisposeCallback();let ie=L.depthTexture;if(ie&&ie.renderTarget===L&&F(ie),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(S.__webglFramebuffer[le]))for(let _e=0;_e<S.__webglFramebuffer[le].length;_e++)i.deleteFramebuffer(S.__webglFramebuffer[le][_e]);else i.deleteFramebuffer(S.__webglFramebuffer[le]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[le])}else{if(Array.isArray(S.__webglFramebuffer))for(let le=0;le<S.__webglFramebuffer.length;le++)i.deleteFramebuffer(S.__webglFramebuffer[le]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let le=0;le<S.__webglColorRenderbuffer.length;le++)S.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[le]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Me=L.textures;for(let le=0,_e=Me.length;le<_e;le++){let be=n.get(Me[le]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(Me[le])}n.remove(L)}let $=0;function G(){$=0}function he(){return $}function Re(L){$=L}function ce(){let L=$;return L>=s.maxTextures&&ut("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,L}function Z(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.mipmapsAutoUpdate),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function Y(L,S){let ie=n.get(L);if(L.isVideoTexture&&Pt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&ie.__version!==L.version){let Me=L.image;if(Me===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(ie,L,S);return}}else L.isExternalTexture&&(ie.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+S)}function ee(L,S){let ie=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ie.__version!==L.version){oe(ie,L,S);return}else L.isExternalTexture&&(ie.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+S)}function we(L,S){let ie=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ie.__version!==L.version){oe(ie,L,S);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+S)}function O(L,S){let ie=n.get(L);if(L.version>0&&ie.__version!==L.version){Se(ie,L,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+S)}let ne={[Ws]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Da]:i.MIRRORED_REPEAT},me={[Wt]:i.NEAREST,[no]:i.NEAREST_MIPMAP_NEAREST,[Kl]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[Pu]:i.LINEAR_MIPMAP_NEAREST,[fs]:i.LINEAR_MIPMAP_LINEAR},Ce={[Nu]:i.NEVER,[ac]:i.ALWAYS,[Uu]:i.LESS,[Vr]:i.LEQUAL,[Fu]:i.EQUAL,[rc]:i.GEQUAL,[Ou]:i.GREATER,[Bu]:i.NOTEQUAL};function Oe(L,S){let ie=S.magFilter,Me=S.minFilter;if(S.type===Ln&&S.format!==si&&S.format!==ci&&e.has("OES_texture_float_linear")===!1&&((ie!==Wt||Me!==Wt&&Me!==no)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ie=Wt,Me=Me!==Wt&&Me!==on&&S.mipmaps.length>0?no:Wt),i.texParameteri(L,i.TEXTURE_WRAP_S,ne[S.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ne[S.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ne[S.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,me[ie]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,me[Me]),S.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ce[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Wt||S.minFilter!==Kl&&S.minFilter!==fs||S.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function re(L,S){let ie=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",V),D(S));let Me=S.source,le=v.get(Me);le===void 0&&(le={},v.set(Me,le));let _e=Z(S);if(_e!==L.__cacheKey){le[_e]===void 0&&(le[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ie=!0),le[_e].usedTimes++;let be=le[L.__cacheKey];be!==void 0&&(le[L.__cacheKey].usedTimes--,be.usedTimes===0&&C(S)),L.__cacheKey=_e,L.__webglTexture=le[_e].texture}return ie}function de(L,S,ie){return Math.floor(Math.floor(L/ie)/S)}function Ue(L,S,ie,Me){let _e=L.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,ie,Me,S.data);else{_e.sort((x,w)=>x.start-w.start);let be=0;for(let x=1;x<_e.length;x++){let w=_e[be],N=_e[x],j=w.start+w.count,pe=de(N.start,S.width,4),X=de(w.start,S.width,4);N.start<=j+1&&pe===X&&de(N.start+N.count-1,S.width,4)===pe?w.count=Math.max(w.count,N.start+N.count-w.start):(++be,_e[be]=N)}_e.length=be+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let x=0,w=_e.length;x<w;x++){let N=_e[x],j=Math.floor(N.start/4),pe=Math.ceil(N.count/4),X=j%S.width,B=Math.floor(j/S.width),Te=pe,te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,X,B,Te,te,ie,Me,S.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function oe(L,S,ie){let Me=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Me=i.TEXTURE_3D);let le=re(L,S),_e=S.source;t.bindTexture(Me,L.__webglTexture,i.TEXTURE0+ie);let be=n.get(_e);if(_e.version!==be.__version||le===!0){if(t.activeTexture(i.TEXTURE0+ie),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let te=yt.getPrimaries(yt.workingColorSpace),He=S.colorSpace===Ti?null:yt.getPrimaries(S.colorSpace),Le=S.colorSpace===Ti||te===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let fe=M(S.image,!1,s.maxTextureSize);fe=et(S,fe);let ye=r.convert(S.format,S.colorSpace),x=r.convert(S.type),w=b(S.internalFormat,ye,x,S.normalized,S.colorSpace,S.isVideoTexture);Oe(Me,S);let N,j=S.mipmaps,pe=S.isVideoTexture!==!0,X=be.__version===void 0||le===!0,B=_e.dataReady,Te=A(S,fe);if(S.isDepthTexture)w=f(S.format===ci,S.type),X&&(pe?t.texStorage2D(i.TEXTURE_2D,1,w,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,w,fe.width,fe.height,0,ye,x,null));else if(S.isDataTexture)if(j.length>0){pe&&X&&t.texStorage2D(i.TEXTURE_2D,Te,w,j[0].width,j[0].height);for(let te=0,He=j.length;te<He;te++)N=j[te],pe?B&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,N.width,N.height,ye,x,N.data):t.texImage2D(i.TEXTURE_2D,te,w,N.width,N.height,0,ye,x,N.data);S.generateMipmaps=!1}else pe?(X&&t.texStorage2D(i.TEXTURE_2D,Te,w,fe.width,fe.height),B&&Ue(S,fe,ye,x)):t.texImage2D(i.TEXTURE_2D,0,w,fe.width,fe.height,0,ye,x,fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){pe&&X&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,w,j[0].width,j[0].height,fe.depth);for(let te=0,He=j.length;te<He;te++)if(N=j[te],S.format!==Qn)if(ye!==null)if(pe){if(B)if(S.layerUpdates.size>0){let Le=fc(N.width,N.height,S.format,S.type);for(let ge of S.layerUpdates){let Ke=N.data.subarray(ge*Le/N.data.BYTES_PER_ELEMENT,(ge+1)*Le/N.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,ge,N.width,N.height,1,ye,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,N.width,N.height,fe.depth,ye,N.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,w,N.width,N.height,fe.depth,0,N.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,N.width,N.height,fe.depth,ye,x,N.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,w,N.width,N.height,fe.depth,0,ye,x,N.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{pe&&X&&t.texStorage2D(i.TEXTURE_2D,Te,w,j[0].width,j[0].height);for(let te=0,He=j.length;te<He;te++)N=j[te],S.format!==Qn?ye!==null?pe?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,N.width,N.height,ye,N.data):t.compressedTexImage2D(i.TEXTURE_2D,te,w,N.width,N.height,0,N.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?B&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,N.width,N.height,ye,x,N.data):t.texImage2D(i.TEXTURE_2D,te,w,N.width,N.height,0,ye,x,N.data)}else if(S.isDataArrayTexture)if(pe){if(X&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,w,fe.width,fe.height,fe.depth),B)if(S.layerUpdates.size>0){let te=fc(fe.width,fe.height,S.format,S.type);for(let He of S.layerUpdates){let Le=fe.data.subarray(He*te/fe.data.BYTES_PER_ELEMENT,(He+1)*te/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,fe.width,fe.height,1,ye,x,Le)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,ye,x,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,w,fe.width,fe.height,fe.depth,0,ye,x,fe.data);else if(S.isData3DTexture)pe?(X&&t.texStorage3D(i.TEXTURE_3D,Te,w,fe.width,fe.height,fe.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,ye,x,fe.data)):t.texImage3D(i.TEXTURE_3D,0,w,fe.width,fe.height,fe.depth,0,ye,x,fe.data);else if(S.isFramebufferTexture){if(X)if(pe)t.texStorage2D(i.TEXTURE_2D,Te,w,fe.width,fe.height);else{let te=fe.width,He=fe.height;for(let Le=0;Le<Te;Le++)t.texImage2D(i.TEXTURE_2D,Le,w,te,He,0,ye,x,null),te>>=1,He>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let te=i.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),fe.hasAttribute("drawable")||fe.setAttribute("drawable",""),fe.parentNode!==te){te.appendChild(fe),u.add(S),te.onpaint=Ke=>{let at=Ke.changedElements;for(let Ot of u)at.includes(Ot.image)&&(Ot.needsUpdate=!0)},te.requestPaint();return}let He;try{He=te.getElementImageDefaultSize(fe)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;te.requestPaint();return}let Le=Math.ceil(He.width),ge=Math.ceil(He.height);if(Le===0||ge===0)return;(X||L.__width!==Le||L.__height!==ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Le,ge,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Le,L.__height=ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,fe,{width:Le,height:ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(j.length>0){if(pe&&X){let te=it(j[0]);t.texStorage2D(i.TEXTURE_2D,Te,w,te.width,te.height)}for(let te=0,He=j.length;te<He;te++)N=j[te],pe?B&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ye,x,N):t.texImage2D(i.TEXTURE_2D,te,w,ye,x,N);S.generateMipmaps=!1}else if(pe){if(X){let te=it(fe);t.texStorage2D(i.TEXTURE_2D,Te,w,te.width,te.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,x,fe)}else t.texImage2D(i.TEXTURE_2D,0,w,ye,x,fe);E(S)&&S.mipmapsAutoUpdate===!0&&g(Me),be.__version=_e.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Se(L,S,ie){if(S.image.length!==6)return;let Me=re(L,S),le=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+ie);let _e=n.get(le);if(le.version!==_e.__version||Me===!0){t.activeTexture(i.TEXTURE0+ie);let be=yt.getPrimaries(yt.workingColorSpace),se=S.colorSpace===Ti?null:yt.getPrimaries(S.colorSpace),fe=S.colorSpace===Ti||be===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let ye=S.isCompressedTexture||S.image[0].isCompressedTexture,x=S.image[0]&&S.image[0].isDataTexture,w=[];for(let ge=0;ge<6;ge++)!ye&&!x?w[ge]=M(S.image[ge],!0,s.maxCubemapSize):w[ge]=x?S.image[ge].image:S.image[ge],w[ge]=et(S,w[ge]);let N=w[0],j=r.convert(S.format,S.colorSpace),pe=r.convert(S.type),X=b(S.internalFormat,j,pe,S.normalized,S.colorSpace),B=S.isVideoTexture!==!0,Te=_e.__version===void 0||Me===!0,te=le.dataReady,He=A(S,N);Oe(i.TEXTURE_CUBE_MAP,S);let Le;if(S.isDepthTexture){if(X=f(S.format===ci,S.type),Te)if(B)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,X,N.width,N.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,X,N.width,N.height,0,j,pe,null)}else if(ye){B&&Te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,X,N.width,N.height);for(let ge=0;ge<6;ge++){Le=w[ge].mipmaps;for(let Ke=0;Ke<Le.length;Ke++){let at=Le[Ke];S.format!==Qn?j!==null?B?te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,0,0,at.width,at.height,j,at.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,X,at.width,at.height,0,at.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,0,0,at.width,at.height,j,pe,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke,X,at.width,at.height,0,j,pe,at.data)}}}else{if(Le=S.mipmaps,B&&Te){Le.length>0&&He++;let ge=it(w[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,X,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(x){B?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,w[ge].width,w[ge].height,j,pe,w[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,X,w[ge].width,w[ge].height,0,j,pe,w[ge].data);for(let Ke=0;Ke<Le.length;Ke++){let Ot=Le[Ke].image[ge].image;B?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,0,0,Ot.width,Ot.height,j,pe,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,X,Ot.width,Ot.height,0,j,pe,Ot.data)}}else{B?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,j,pe,w[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,X,j,pe,w[ge]);for(let Ke=0;Ke<Le.length;Ke++){let at=Le[Ke];B?te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,0,0,j,pe,at.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ke+1,X,j,pe,at.image[ge])}}}E(S)&&S.mipmapsAutoUpdate===!0&&g(i.TEXTURE_CUBE_MAP),_e.__version=le.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Be(L,S,ie,Me,le,_e){let be=r.convert(ie.format,ie.colorSpace),se=r.convert(ie.type),fe=b(ie.internalFormat,be,se,ie.normalized,ie.colorSpace),ye=n.get(S),x=n.get(ie);if(x.__renderTarget=S,!ye.__hasExternalTextures){let w=Math.max(1,S.width>>_e),N=Math.max(1,S.height>>_e);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,_e,fe,w,N,S.depth,0,be,se,null):t.texImage2D(le,_e,fe,w,N,0,be,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Ve(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,le,x.__webglTexture,0,Et(S)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,le,x.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(L,S,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,L),S.depthBuffer){let Me=S.depthTexture,le=Me&&Me.isDepthTexture?Me.type:null,_e=f(S.stencilBuffer,le),be=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ve(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(S),_e,S.width,S.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(S),_e,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,_e,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,L)}else{let Me=S.textures;for(let le=0;le<Me.length;le++){let _e=Me[le],be=r.convert(_e.format,_e.colorSpace),se=r.convert(_e.type),fe=b(_e.internalFormat,be,se,_e.normalized,_e.colorSpace);Ve(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(S),fe,S.width,S.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(S),fe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,fe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xe(L,S,ie){let Me=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(S.depthTexture);le.__renderTarget=S;let _e=Me?S.depthTexture.image[0]:S.depthTexture.image;(!le.__webglTexture||_e.width!==S.width||_e.height!==S.height)&&(_e.width=S.width,_e.height=S.height,S.depthTexture.needsUpdate=!0),Me?O(S.depthTexture,0):Y(S.depthTexture,0);let be=le.__webglTexture,se=Et(S),fe=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+ie:i.TEXTURE_2D,ye=S.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===si)Ve(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,fe,be,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ye,fe,be,0);else if(S.depthTexture.format===ci)Ve(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,fe,be,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ye,fe,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(L){let S=n.get(L),ie=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let Me=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Me){let le=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Me.removeEventListener("dispose",le)};Me.addEventListener("dispose",le),S.__depthDisposeCallback=le}S.__boundDepthTexture=Me}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(ie)for(let Me=0;Me<6;Me++)Xe(S.__webglFramebuffer[Me],L,Me);else L.texture.mipmaps.length>0?Xe(S.__webglFramebuffer[0],L,0):Xe(S.__webglFramebuffer,L,0);else if(ie){S.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Me]),S.__webglDepthbuffer[Me]===void 0)S.__webglDepthbuffer[Me]=i.createRenderbuffer(),Ye(S.__webglDepthbuffer[Me],L,!1);else{let le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,_e)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ye(S.__webglDepthbuffer,L,!1);else{let le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(L,S,ie){let Me=n.get(L);S!==void 0&&Be(Me.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&ke(L)}function xt(L){let S=L.texture,ie=n.get(L),Me=n.get(S);L.addEventListener("dispose",k),D(L);let le=L.textures,_e=L.isWebGLCubeRenderTarget===!0,be=le.length>1;if(be||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=S.version,a.memory.textures++),_e){ie.__webglFramebuffer=[];for(let se=0;se<6;se++)if(S.mipmaps.length>0){ie.__webglFramebuffer[se]=[];for(let fe=0;fe<S.mipmaps.length;fe++)ie.__webglFramebuffer[se][fe]=i.createFramebuffer()}else ie.__webglFramebuffer[se]=i.createFramebuffer()}else{if(S.mipmaps.length>0){ie.__webglFramebuffer=[];for(let se=0;se<S.mipmaps.length;se++)ie.__webglFramebuffer[se]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(be)for(let se=0,fe=le.length;se<fe;se++){let ye=n.get(le[se]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Ve(L)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let se=0;se<le.length;se++){let fe=le[se];ie.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[se]);let ye=r.convert(fe.format,fe.colorSpace),x=r.convert(fe.type),w=b(fe.internalFormat,ye,x,fe.normalized,fe.colorSpace,L.isXRRenderTarget===!0),N=Et(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,N,w,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,ie.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(ie.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,S);for(let se=0;se<6;se++)if(S.mipmaps.length>0)for(let fe=0;fe<S.mipmaps.length;fe++)Be(ie.__webglFramebuffer[se][fe],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,fe);else Be(ie.__webglFramebuffer[se],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);E(S)?g(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(be){for(let se=0,fe=le.length;se<fe;se++){let ye=le[se],x=n.get(ye),w=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(w=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(w,x.__webglTexture),Oe(w,ye),Be(ie.__webglFramebuffer,L,ye,i.COLOR_ATTACHMENT0+se,w,0),E(ye)&&g(w)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(se=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,Me.__webglTexture),Oe(se,S),S.mipmaps.length>0)for(let fe=0;fe<S.mipmaps.length;fe++)Be(ie.__webglFramebuffer[fe],L,S,i.COLOR_ATTACHMENT0,se,fe);else Be(ie.__webglFramebuffer,L,S,i.COLOR_ATTACHMENT0,se,0);E(S)?g(se):S.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&ke(L)}function z(L){let S=L.textures;for(let ie=0,Me=S.length;ie<Me;ie++){let le=S[ie];if(E(le)&&le.mipmapsAutoUpdate===!0){let _e=T(L),be=n.get(le).__webglTexture;t.bindTexture(_e,be),g(_e),t.unbindTexture()}}}let tt=[];function rt(L){if(L.samples>0){if(Ve(L)===!1){let S=L.textures,ie=L.width,Me=L.height,le=i.COLOR_BUFFER_BIT,_e=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(L),se=S.length>1;if(se)for(let ye=0;ye<S.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ye=0;ye<S.length;ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[ye]);let x=n.get(S[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,x,0)}i.blitFramebuffer(0,0,ie,Me,0,0,ie,Me,le,i.NEAREST),c===!0&&(tt.length=0,tt.push(i.COLOR_ATTACHMENT0+ye),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&tt.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let ye=0;ye<S.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,be.__webglColorRenderbuffer[ye]);let x=n.get(S[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,x,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let S=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Et(L){return Math.min(s.maxSamples,L.samples)}function Ve(L){let S=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Pt(L){let S=a.render.frame;d.get(L)!==S&&(d.set(L,S),L.update())}function et(L,S){let ie=L.colorSpace,Me=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ie!==mr&&ie!==Ti&&(yt.getTransfer(ie)===Rt?(Me!==Qn||le!==xn)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",ie)),S}function it(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=ce,this.resetTextureUnits=G,this.getTextureUnits=he,this.setTextureUnits=Re,this.setTexture2D=Y,this.setTexture2DArray=ee,this.setTexture3D=we,this.setTextureCube=O,this.rebindTextures=nt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=Ve,this.dispose=W}function Rg(i,e){function t(n,s=Ti){let r,a=yt.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===so)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ql)return i.BYTE;if(n===jl)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===io)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===nc)return i.ALPHA;if(n===ic)return i.RGB;if(n===Qn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===Ur)return i.RED;if(n===ao)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===oo)return i.RG_INTEGER;if(n===lo)return i.RGBA_INTEGER;if(n===Fr||n===Or||n===Br||n===zr)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===co||n===uo||n===ho||n===fo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===po||n===mo||n===go||n===vo||n===xo||n===kr||n===_o)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===po||n===mo)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===go)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vo)return r.COMPRESSED_R11_EAC;if(n===xo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===kr)return r.COMPRESSED_RG11_EAC;if(n===_o)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yo||n===Mo||n===bo||n===So||n===wo||n===To||n===Eo||n===Ao||n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===So)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===To)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ao)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ro)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Co)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Po)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Io)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Do)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===Uo||n===Fo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===No)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oo||n===Bo||n===Hr||n===zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pg=`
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

}`,Sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:Cg,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,h=null,d=null,u=null,o=null,v=null,_=null,y=typeof XRWebGLBinding<"u",m=new Sc,p={},M=t.getContextAttributes(),E=null,g=null,T=[],b=[],f=new ft,A=null,D=null,P=new an;P.viewport=new Dt;let V=new an;V.viewport=new Dt;let k=[P,V],F=new to,q=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Y=T[Z];return Y===void 0&&(Y=new Zs,T[Z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(Z){let Y=T[Z];return Y===void 0&&(Y=new Zs,T[Z]=Y),Y.getGripSpace()},this.getHand=function(Z){let Y=T[Z];return Y===void 0&&(Y=new Zs,T[Z]=Y),Y.getHandSpace()};function K(Z){let Y=b.indexOf(Z.inputSource);if(Y===-1)return;let ee=T[Y];ee!==void 0&&(ee.update(Z.inputSource,Z.frame,h||a),ee.dispatchEvent({type:Z.type,data:Z.inputSource}))}function C(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",H);for(let Z=0;Z<T.length;Z++){let Y=b[Z];Y!==null&&(b[Z]=null,T[Z].disconnect(Y))}q=null,W=null,m.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(E),v=null,o=null,u=null,s=null,g=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(f.width,f.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return o!==null?o:v},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",C),s.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,we=null,O=null;M.depth&&(O=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=M.stencil?ci:si,we=M.stencil?ps:In);let ne={colorFormat:t.RGBA8,depthFormat:O,scaleFactor:r};u=this.getBinding(),o=u.createProjectionLayer(ne),s.updateRenderState({layers:[o]}),e.setPixelRatio(1),e.setSize(o.textureWidth,o.textureHeight,!1),g=new cn(o.textureWidth,o.textureHeight,{format:Qn,type:xn,depthTexture:new Kn(o.textureWidth,o.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:o.ignoreDepthValues===!1,resolveStencilBuffer:o.ignoreDepthValues===!1,storeMultisampledDepthBuffer:o.ignoreDepthValues===!1,storeMultisampledStencilBuffer:o.ignoreDepthValues===!1})}else{let ee={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),g=new cn(v.framebufferWidth,v.framebufferHeight,{format:Qn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(l),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Z){for(let Y=0;Y<Z.removed.length;Y++){let ee=Z.removed[Y],we=b.indexOf(ee);we>=0&&(b[we]=null,T[we].disconnect(ee))}for(let Y=0;Y<Z.added.length;Y++){let ee=Z.added[Y],we=b.indexOf(ee);if(we===-1){for(let ne=0;ne<T.length;ne++)if(ne>=b.length){b.push(ee),we=ne;break}else if(b[ne]===null){b[ne]=ee,we=ne;break}if(we===-1)break}let O=T[we];O&&O.connect(ee)}}function $(Z,Y){Y===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Y.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Y=Z.near,ee=Z.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(ee=m.depthFar)),F.near=V.near=P.near=Y,F.far=V.far=P.far=ee,(q!==F.near||W!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),q=F.near,W=F.far),F.layers.mask=Z.layers.mask|6,P.layers.mask=F.layers.mask&-5,V.layers.mask=F.layers.mask&-3;let we=Z.parent,O=F.cameras;$(F,we);for(let ne=0;ne<O.length;ne++)$(O[ne],we);F.projectionMatrix.copy(P.projectionMatrix),F.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),G(Z,F,we)};function G(Z,Y,ee){ee===null?Z.matrix.copy(Y.matrixWorld):(Z.matrix.copy(ee.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Y.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Y.projectionMatrix),Z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ua*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(o===null&&v===null))return c},this.setFoveation=function(Z){c=Z,o!==null&&(o.fixedFoveation=Z),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(Z){return p[Z]};let he=null;function Re(Z,Y){if(d=Y.getViewerPose(h||a),_=Y,d!==null){let ee=d.views;v!==null&&(e.setRenderTargetFramebuffer(g,v.framebuffer),e.setRenderTarget(g));let we=!1;ee.length!==F.cameras.length&&(F.cameras.length=0,we=!0);for(let Ce=0;Ce<ee.length;Ce++){let Oe=ee[Ce],re=null;if(v!==null)re=v.getViewport(Oe);else{let Ue=u.getViewSubImage(o,Oe);re=Ue.viewport,Ce===0&&(e.setRenderTargetTextures(g,Ue.colorTexture,Ue.depthStencilTexture),e.setRenderTarget(g))}let de=k[Ce];de===void 0&&(de=new an,de.layers.enable(Ce),de.viewport=new Dt,k[Ce]=de),de.matrix.fromArray(Oe.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(Oe.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(re.x,re.y,re.width,re.height),Ce===0&&(F.matrix.copy(de.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),we===!0&&F.cameras.push(de)}let O=s.enabledFeatures;if(O&&O.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Ce=u.getDepthInformation(ee[0]);Ce&&Ce.isValid&&Ce.texture&&m.init(Ce,s.renderState)}if(O&&O.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Ce=0;Ce<ee.length;Ce++){let Oe=ee[Ce].camera;if(Oe){let re=p[Oe];re||(re=new wr,p[Oe]=re);let de=u.getCameraImage(Oe);re.sourceTexture=de}}}}for(let ee=0;ee<T.length;ee++){let we=b[ee],O=T[ee];we!==null&&O!==void 0&&O.update(we,Y,h||a)}he&&he(Z,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),_=null}let ce=new mh;ce.setAnimationLoop(Re),this.setAnimationLoop=function(Z){he=Z},this.dispose=function(){}}},Ig=new ct,Th=new dt;Th.set(-1,0,0,0,1,0,0,0,1);function Lg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,uc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,E,g){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),o(m,p),p.isMeshPhysicalMaterial&&v(m,p,g)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?c(m,p,M,E):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),E=M.envMap,g=M.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(g)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Th),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function o(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function v(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dg(i,e,t,n){let s={},r={};function a(M,E){let g=E.program;n.uniformBlockBinding(M,g,s[M.id])}function l(M,E){let g=s[M.id];g===void 0&&(_(M),g=c(M),s[M.id]=g,M.addEventListener("dispose",m));let T=E.program;n.updateUBOMapping(M,T);let b=e.render.frame;r[M.id]!==b&&(h(M),r[M.id]=b)}function c(M){let E=i.createBuffer(),g=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,g,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function h(M){let E=s[M.id],g=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let b=0,f=g.length;b<f;b++){let A=g[b];if(Array.isArray(A))for(let D=0,P=A.length;D<P;D++)d(A[D],b,D,T);else d(A,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,E,g,T){if(o(M,E,g,T)===!0){let b=M.__offset,f=M.value;if(Array.isArray(f)){let A=0;for(let D=0;D<f.length;D++){let P=f[D],V=y(P,!0);u(P,M.__data,A),A+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function u(M,E,g){typeof M=="number"||typeof M=="boolean"?E[g]=M:M.isMatrix3?(E[g]=M.elements[0],E[g+1]=M.elements[1],E[g+2]=M.elements[2],E[g+3]=0,E[g+4]=M.elements[3],E[g+5]=M.elements[4],E[g+6]=M.elements[5],E[g+7]=0,E[g+8]=M.elements[6],E[g+9]=M.elements[7],E[g+10]=M.elements[8],E[g+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-g),g):M.toArray(E,g)}function o(M,E,g,T){let b=M.value,f=E+"_"+g;if(Array.isArray(b)){T[f]===void 0&&(T[f]=[]);let A=T[f],D=!1;for(let P=0;P<b.length;P++)v(b[P],A,P)===!0&&(D=!0);return D}return v(b,T,f)}function v(M,E,g){if(E[g]===void 0)return typeof M=="number"||typeof M=="boolean"?E[g]=M:ArrayBuffer.isView(M)?E[g]=M.slice():E[g]=M.clone(),!0;{let T=E[g];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return E[g]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function _(M){let E=M.uniforms,g=0,T=16;for(let f=0,A=E.length;f<A;f++){let D=Array.isArray(E[f])?E[f]:[E[f]];for(let P=0,V=D.length;P<V;P++){let k=D[P],F=Array.isArray(k.value)?k.value:[k.value],q=Array.isArray(E[f])||Array.isArray(k.value),W=g;for(let C=0,H=F.length;C<H;C++){let $=F[C],G=y($,q),he=g%T,Re=he%G.boundary,ce=he+Re;g+=Re,ce!==0&&T-ce<G.storage&&(g+=T-ce),C===0&&(W=g),g+=G.storage}let K=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new K((g-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let b=g%T;return b>0&&(g+=T-b),M.__size=g,M.__cache={},this}function y(M,E){let g={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(g.boundary=4,g.storage=4):M.isVector2?(g.boundary=8,g.storage=8):M.isVector3||M.isColor?(g.boundary=16,g.storage=12):M.isVector4?(g.boundary=16,g.storage=16):M.isMatrix3?(g.boundary=16,g.storage=48):M.isMatrix4?(g.boundary=16,g.storage=64):M.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(g.boundary=16,g.storage=M.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function m(M){let E=M.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:l,dispose:p}}var Ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function Ug(){return ui===null&&(ui=new za(Ng,16,16,Wi,Dn),ui.name="DFG_LUT",ui.minFilter=on,ui.magFilter=on,ui.wrapS=ni,ui.wrapT=ni,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var Xo=class{constructor(e={}){let{canvas:t=ku(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:o=!1,outputBufferType:v=xn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=v,m=new Set([lo,oo,ao]),p=new Set([xn,In,Qs,ps,so,ro]),M=new Uint32Array(4),E=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,f=[],A=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,V=!1,k=null,F=null,q=null,W=null;this._outputColorSpace=$t;let K=0,C=0,H=null,$=-1,G=null,he=new Dt,Re=new Dt,ce=null,Z=new pt(0),Y=0,ee=t.width,we=t.height,O=1,ne=null,me=null,Ce=new Dt(0,0,ee,we),Oe=new Dt(0,0,ee,we),re=!1,de=new Si,Ue=new ka,oe=!1,Se=!1,Be=new ct,Ye=new ae,Xe=new Dt,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function xt(){return H===null?O:1}let z=n;function tt(R,U){return t.getContext(R,U)}let rt,Et,Ve,Pt,et,it,L,S,ie,Me,le,_e,be,se,fe,ye,x,w,N,j,pe,X,B;try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",ge,!1),z===null){let U="webgl2";if(z=tt(U,R),z===null)throw tt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(R){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),lt("WebGLRenderer: "+R.message),R}function Te(){rt=new Xm(z),rt.init(),pe=new Rg(z,rt),Et=new Um(z,rt,e,pe),Ve=new Eg(z,rt),Et.reversedDepthBuffer&&o&&Ve.buffers.depth.setReversed(!0),F=z.createFramebuffer(),q=z.createFramebuffer(),W=z.createFramebuffer(),Pt=new Jm(z),et=new dg,it=new Ag(z,rt,Ve,et,Et,pe,Pt),L=new qm(P),S=new Yd(z),X=new Dm(z,S),ie=new Ym(z,S,Pt,X),Me=new Km(z,ie,S,X,Pt),w=new $m(z,Et,it),fe=new Fm(et),le=new hg(P,L,rt,Et,X,fe),_e=new Lg(P,et),be=new pg,se=new yg(rt),x=new Lm(P,L,Ve,Me,_,c),ye=new Tg(P,Me,Et),B=new Dg(z,Pt,Et,Ve),N=new Nm(z,rt,Pt),j=new Zm(z,rt,Pt),Pt.programs=le.programs,P.capabilities=Et,P.extensions=rt,P.properties=et,P.renderLists=be,P.shadowMap=ye,P.state=Ve,P.info=Pt}y!==xn&&(D=new jm(y,t.width,t.height,l,s,r));let te=new wc(P,z);this.xr=te,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=rt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=rt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R===void 0||R===O||(O=R,this.setSize(ee,we,!1))},this.getSize=function(R){return R.set(ee,we)},this.setSize=function(R,U,J=!0){if(te.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=R,we=U,t.width=Math.floor(R*O),t.height=Math.floor(U*O),J===!0&&(t.style.width=R+"px",t.style.height=U+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,R,U)},this.getDrawingBufferSize=function(R){return R.set(ee*O,we*O).floor()},this.setDrawingBufferSize=function(R,U,J){ee=R,we=U,O=J,t.width=Math.floor(R*J),t.height=Math.floor(U*J),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,R,U)},this.setEffects=function(R){if(y===xn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let U=0;U<R.length;U++)if(R[U].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(he)},this.getViewport=function(R){return R.copy(Ce)},this.setViewport=function(R,U,J,Q){R.isVector4?Ce.set(R.x,R.y,R.z,R.w):Ce.set(R,U,J,Q),Ve.viewport(he.copy(Ce).multiplyScalar(xt()).round())},this.getScissor=function(R){return R.copy(Oe)},this.setScissor=function(R,U,J,Q){R.isVector4?Oe.set(R.x,R.y,R.z,R.w):Oe.set(R,U,J,Q),Ve.scissor(Re.copy(Oe).multiplyScalar(xt()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(R){Ve.setScissorTest(re=R)},this.setOpaqueSort=function(R){ne=R},this.setTransparentSort=function(R){me=R},this.getClearColor=function(R){return R.copy(x.getClearColor())},this.setClearColor=function(){x.setClearColor(...arguments)},this.getClearAlpha=function(){return x.getClearAlpha()},this.setClearAlpha=function(){x.setClearAlpha(...arguments)},this.clear=function(R=!0,U=!0,J=!0){let Q=0;if(R){let I=!1;if(H!==null){let ve=H.texture.format;I=m.has(ve)}if(I){let ve=H.texture.type,Ae=p.has(ve),Pe=x.getClearColor(),ze=x.getClearAlpha(),Ge=Pe.r,We=Pe.g,$e=Pe.b;Ae?(M[0]=Ge,M[1]=We,M[2]=$e,M[3]=ze,z.clearBufferuiv(z.COLOR,0,M)):(E[0]=Ge,E[1]=We,E[2]=$e,E[3]=ze,z.clearBufferiv(z.COLOR,0,E))}else Q|=z.COLOR_BUFFER_BIT}U&&(Q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(Q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),k=R},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),D!==null&&D.dispose(),x.dispose(),be.dispose(),se.dispose(),it.dispose(),et.dispose(),L.dispose(),Me.dispose(),ie.dispose(),X.dispose(),B.dispose(),le.dispose(),te.dispose(),te.removeEventListener("sessionstart",Mn),te.removeEventListener("sessionend",bn),gi.stop()};function He(R){R.preventDefault(),lc("WebGLRenderer: Context Lost."),V=!0}function Le(){lc("WebGLRenderer: Context Restored."),V=!1;let R=Pt.autoReset,U=ye.enabled,J=ye.autoUpdate,Q=ye.needsUpdate,I=ye.type;Te(),Pt.autoReset=R,ye.enabled=U,ye.autoUpdate=J,ye.needsUpdate=Q,ye.type=I}function ge(R){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ke(R){let U=R.target;U.removeEventListener("dispose",Ke),at(U)}function at(R){Ot(R),et.remove(R)}function Ot(R){let U=et.get(R).programs;U!==void 0&&(U.forEach(function(J){le.releaseProgram(J)}),(R.isShaderMaterial||R.isNodeMaterial)&&le.releaseShaderCache(R))}this.renderBufferDirect=function(R,U,J,Q,I,ve){U===null&&(U=ke);let Ae=I.isMesh&&I.matrixWorld.determinantAffine()<0,Pe=xe(R,U,J,Q,I);Ve.setMaterial(Q,Ae);let ze=J.index,Ge=1;if(Q.wireframe===!0){if(ze=ie.getWireframeAttribute(J),ze===void 0)return;Ge=2}let We=J.drawRange,$e=J.attributes.position,Je=We.start*Ge,ot=(We.start+We.count)*Ge;ve!==null&&(Je=Math.max(Je,ve.start*Ge),ot=Math.min(ot,(ve.start+ve.count)*Ge)),ze!==null?(Je=Math.max(Je,0),ot=Math.min(ot,ze.count)):$e!=null&&(Je=Math.max(Je,0),ot=Math.min(ot,$e.count));let wt=ot-Je;if(wt<0||wt===1/0)return;X.setup(I,Q,Pe,J,ze);let vt,Ut=N;if(ze!==null&&(vt=S.get(ze),Ut=j,Ut.setIndex(vt)),I.isMesh)Q.wireframe===!0?(Ve.setLineWidth(Q.wireframeLinewidth*xt()),Ut.setMode(z.LINES)):Ut.setMode(z.TRIANGLES);else if(I.isLine){let un=Q.linewidth;un===void 0&&(un=1),Ve.setLineWidth(un*xt()),I.isLineSegments?Ut.setMode(z.LINES):I.isLineLoop?Ut.setMode(z.LINE_LOOP):Ut.setMode(z.LINE_STRIP)}else I.isPoints?Ut.setMode(z.POINTS):I.isSprite&&Ut.setMode(z.TRIANGLES);if(I.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Ut.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let un=I._multiDrawStarts,je=I._multiDrawCounts,gn=I._multiDrawCount,At=ze?S.get(ze).bytesPerElement:1,Qi=et.get(Q).currentProgram.getUniforms();for(let hn=0;hn<gn;hn++)Qi.setValue(z,"_gl_DrawID",hn),Ut.render(un[hn]/At,je[hn])}else if(I.isInstancedMesh)Ut.renderInstances(Je,wt,I.count);else if(J.isInstancedBufferGeometry){let un=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,je=Math.min(J.instanceCount,un);Ut.renderInstances(Je,wt,je)}else Ut.render(Je,wt)};function _n(R,U,J,Q){k!==null&&R.isNodeMaterial&&k.setObject(Q,R),oe===!0&&fe.setState(R,J,!1),R.transparent===!0&&R.side===It&&R.forceSinglePass===!1?(R.side=sn,R.needsUpdate=!0,Ki(R,U,Q),R.side=li,R.needsUpdate=!0,Ki(R,U,Q),R.side=It):Ki(R,U,Q)}this.compile=function(R,U,J=null){J===null&&(J=R),k!==null&&k.renderStart(R,U,J),b=se.get(J),b.init(U),A.push(b),J.traverseVisible(function(I){I.isLight&&I.layers.test(U.layers)&&(b.pushLight(I),I.castShadow&&b.pushShadow(I))}),R!==J&&R.traverseVisible(function(I){I.isLight&&I.layers.test(U.layers)&&(b.pushLight(I),I.castShadow&&b.pushShadow(I))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),Se=this.localClippingEnabled,oe=fe.init(this.clippingPlanes,Se),oe===!0&&fe.setGlobalState(this.clippingPlanes,U),k!==null&&ye.render(b.state.shadowsArray,J,U);let Q=new Set;return R.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let ve=I.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){let Pe=ve[Ae];_n(Pe,J,U,I),Q.add(Pe)}else _n(ve,J,U,I),Q.add(ve)}),b=A.pop(),k!==null&&k.renderEnd(),Q},this.compileAsync=function(R,U,J=null){let Q=this.compile(R,U,J);return new Promise(I=>{function ve(){if(Q.forEach(function(Ae){let ze=et.get(Ae).currentProgram;(ze===void 0||ze.isReady())&&Q.delete(Ae)}),Q.size===0){I(R);return}setTimeout(ve,10)}rt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let yn=null;function kt(R){yn&&yn(R)}function Mn(){gi.stop()}function bn(){gi.start()}let gi=new mh;gi.setAnimationLoop(kt),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(R){yn=R,te.setAnimationLoop(R),R===null?gi.stop():gi.start()},te.addEventListener("sessionstart",Mn),te.addEventListener("sessionend",bn),this.render=function(R,U){if(U!==void 0&&U.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;k!==null&&k.renderStart(R,U);let J=te.enabled===!0&&te.isPresenting===!0,Q=D!==null&&(H===null||J)&&D.begin(P,H);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(U),U=te.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,U,H),b=se.get(R,A.length),b.init(U),b.state.textureUnits=it.getTextureUnits(),A.push(b),Be.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ue.setFromArrayCamera(U):de.setFromProjectionMatrix(Be,On,U.reversedDepth),Se=this.localClippingEnabled,oe=fe.init(this.clippingPlanes,Se),T=be.get(R,f.length),T.init(),f.push(T),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let Ae=P.xr.getDepthSensingMesh();Ae!==null&&Ts(Ae,U,-1/0,P.sortObjects)}Ts(R,U,0,P.sortObjects),T.finish(),k!==null&&k.updateLights(b.state.lightsArray),P.sortObjects===!0&&T.sort(ne,me),nt=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,nt&&x.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),oe===!0&&fe.beginShadows();let I=b.state.shadowsArray;if(ye.render(I,R,U),oe===!0&&fe.endShadows(),(Q&&D.hasRenderPass())===!1){let Ae=T.opaque,Pe=T.transmissive;if(b.setupLights(),U.isArrayCamera){let ze=U.cameras;if(Pe.length>0)for(let Ge=0,We=ze.length;Ge<We;Ge++){let $e=ze[Ge];Es(Ae,Pe,R,$e)}nt&&x.render(R);for(let Ge=0,We=ze.length;Ge<We;Ge++){let $e=ze[Ge];cr(T,R,$e,$e.viewport)}}else Pe.length>0&&Es(Ae,Pe,R,U),nt&&x.render(R),cr(T,R,U)}H!==null&&C===0&&(it.updateMultisampleRenderTarget(H),it.updateRenderTargetMipmap(H)),Q&&D.end(P),R.isScene===!0&&R.onAfterRender(P,R,U),X.resetDefaultState(),$=-1,G=null,A.pop(),A.length>0?(b=A[A.length-1],it.setTextureUnits(b.state.textureUnits),oe===!0&&fe.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,f.pop(),f.length>0?T=f[f.length-1]:T=null,k!==null&&k.renderEnd()};function Ts(R,U,J,Q){if(R.visible===!1)return;if(R.layers.test(U.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(U);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Ae=U.isArrayCamera?Ue:de;if(!R.frustumCulled||R.intersectsFrustum(Ae)){Q&&Xe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Be);let Pe=Me.update(R),ze=R.material;ze.visible&&T.push(R,Pe,ze,J,Xe.z,null,U)}}else if(R.isMesh||R.isLine||R.isPoints){let Ae=U.isArrayCamera?Ue:de;if(!R.frustumCulled||R.intersectsFrustum(Ae)){let Pe=Me.update(R),ze=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Xe.copy(R.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Xe.copy(Pe.boundingSphere.center)),Xe.applyMatrix4(R.matrixWorld).applyMatrix4(Be)),Array.isArray(ze)){let Ge=Pe.groups;for(let We=0,$e=Ge.length;We<$e;We++){let Je=Ge[We],ot=ze[Je.materialIndex];ot&&ot.visible&&T.push(R,Pe,ot,J,Xe.z,Je,U)}}else ze.visible&&T.push(R,Pe,ze,J,Xe.z,null,U)}}}let ve=R.children;for(let Ae=0,Pe=ve.length;Ae<Pe;Ae++)Ts(ve[Ae],U,J,Q)}function cr(R,U,J,Q){let{opaque:I,transmissive:ve,transparent:Ae}=R;b.setupLightsView(J),oe===!0&&fe.setGlobalState(P.clippingPlanes,J),Q&&Ve.viewport(he.copy(Q)),I.length>0&&$i(I,U,J),ve.length>0&&$i(ve,U,J),Ae.length>0&&$i(Ae,U,J),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function Es(R,U,J,Q){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Q.id]===void 0){let Je=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Q.id]=new cn(1,1,{generateMipmaps:!0,type:Je?Dn:xn,minFilter:fs,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let ve=b.state.transmissionRenderTarget[Q.id],Ae=Q.viewport||he;ve.setSize(Ae.z*P.transmissionResolutionScale,Ae.w*P.transmissionResolutionScale);let Pe=P.getRenderTarget(),ze=P.getActiveCubeFace(),Ge=P.getActiveMipmapLevel();P.setRenderTarget(ve),P.getClearColor(Z),Y=P.getClearAlpha(),Y<1&&P.setClearColor(16777215,.5),P.clear(),nt&&x.render(J);let We=P.toneMapping;P.toneMapping=kn;let $e=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),b.setupLightsView(Q),oe===!0&&fe.setGlobalState(P.clippingPlanes,Q),$i(R,J,Q),it.updateMultisampleRenderTarget(ve),it.updateRenderTargetMipmap(ve),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ot=0,wt=U.length;ot<wt;ot++){let vt=U[ot],{object:Ut,geometry:un,material:je,group:gn}=vt;if(je.side===It&&Ut.layers.test(Q.layers)){let At=je.side;je.side=sn,je.needsUpdate=!0,As(Ut,J,Q,un,je,gn),je.side=At,je.needsUpdate=!0,Je=!0}}Je===!0&&(it.updateMultisampleRenderTarget(ve),it.updateRenderTargetMipmap(ve))}P.setRenderTarget(Pe,ze,Ge),P.setClearColor(Z,Y),$e!==void 0&&(Q.viewport=$e),P.toneMapping=We}function $i(R,U,J){let Q=U.isScene===!0?U.overrideMaterial:null;for(let I=0,ve=R.length;I<ve;I++){let Ae=R[I],{object:Pe,geometry:ze,group:Ge}=Ae,We=Ae.material;We.allowOverride===!0&&Q!==null&&(We=Q),Pe.layers.test(J.layers)&&As(Pe,U,J,ze,We,Ge)}}function As(R,U,J,Q,I,ve){k!==null&&I.isNodeMaterial&&k.setObject(R,I),R.onBeforeRender(P,U,J,Q,I,ve),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),I.onBeforeRender(P,U,J,Q,R,ve),I.transparent===!0&&I.side===It&&I.forceSinglePass===!1?(I.side=sn,I.needsUpdate=!0,P.renderBufferDirect(J,U,Q,I,R,ve),I.side=li,I.needsUpdate=!0,P.renderBufferDirect(J,U,Q,I,R,ve),I.side=It):P.renderBufferDirect(J,U,Q,I,R,ve),R.onAfterRender(P,U,J,Q,I,ve)}function Kr(R){let U=0;for(let J of R)J.texture!==null&&U++;return U}function Ki(R,U,J){U.isScene!==!0&&(U=ke);let Q=et.get(R),I=b.state.lights,ve=b.state.shadowsArray,Ae=I.state.version,Pe=le.getParameters(R,I.state,ve,U,J,b.state.lightProbeGridArray),ze=le.getProgramCacheKey(Pe),Ge=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?U.environment:null,Q.fog=U.fog;let We=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=L.get(R.envMap||Q.environment,We),Q.envMapRotation=Q.environment!==null&&R.envMap===null?U.environmentRotation:R.envMapRotation,Ge===void 0&&(R.addEventListener("dispose",Ke),Ge=new Map,Q.programs=Ge,Q.programVariants=new Map);let $e=Ge.get(ze);if($e!==void 0){if(Q.currentProgram===$e&&Q.lightsStateVersion===Ae)return Rs(R,Pe),$e}else Pe.uniforms=le.getUniforms(R),k!==null&&R.isNodeMaterial&&k.build(R,J,Pe),R.onBeforeCompile(Pe,P),$e=le.acquireProgram(Pe,ze),Ge.set(ze,$e),Q.uniforms=Pe.uniforms;let Je=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Je.clippingPlanes=fe.uniform),Rs(R,Pe),Q.needsLights=Ne(R),Q.lightsStateVersion=Ae,Q.needsLights&&(Je.ambientLightColor.value=I.state.ambient,Je.sunLights.value=I.state.sun,Je.sunLightShadows.value=I.state.sunShadow,Je.directionalLights.value=I.state.directional,Je.directionalLightShadows.value=I.state.directionalShadow,Je.spotLights.value=I.state.spot,Je.spotLightShadows.value=I.state.spotShadow,Je.rectAreaLights.value=I.state.rectArea,Je.ltc_1.value=I.state.rectAreaLTC1,Je.ltc_2.value=I.state.rectAreaLTC2,Je.pointLights.value=I.state.point,Je.pointLightShadows.value=I.state.pointShadow,Je.hemisphereLights.value=I.state.hemi,Je.sunShadowMatrix.value=I.state.sunShadowMatrix,Je.sunShadowCascade.value=I.state.sunShadowCascade,Je.directionalShadowMatrix.value=I.state.directionalShadowMatrix,Je.spotLightMatrix.value=I.state.spotLightMatrix,Je.spotLightMap.value=I.state.spotLightMap,Je.pointShadowMatrix.value=I.state.pointShadowMatrix),Q.numLightProbeGrids=Kr(b.state.lightProbeGridArray),Q.currentProgram=$e,Q.uniformsList=null,$e}function al(R,U,J,Q,I){let ve=et.get(R),Ae=ve.currentProgram.id+","+Q+","+I,Pe=ve.programVariants.get(Ae);return Pe===void 0?(Pe=Ki(R,U,J),ve.programVariants.set(Ae,Pe)):(ve.currentProgram=Pe,ve.uniformsList=null,ve.outputColorSpace=Q,ve.toneMapping=I),Pe}function Ii(R){if(R.uniformsList===null){let U=R.currentProgram.getUniforms();R.uniformsList=js.seqWithValue(U.seq,R.uniforms)}return R.uniformsList}function Rs(R,U){let J=et.get(R);J.outputColorSpace=U.outputColorSpace,J.batching=U.batching,J.batchingColor=U.batchingColor,J.instancing=U.instancing,J.instancingColor=U.instancingColor,J.instancingMorph=U.instancingMorph,J.skinning=U.skinning,J.morphTargets=U.morphTargets,J.morphNormals=U.morphNormals,J.morphColors=U.morphColors,J.morphTargetsCount=U.morphTargetsCount,J.numClippingPlanes=U.numClippingPlanes,J.numIntersection=U.numClipIntersection,J.vertexAlphas=U.vertexAlphas,J.vertexTangents=U.vertexTangents,J.toneMapping=U.toneMapping}function xe(R,U,J,Q,I){U.isScene!==!0&&(U=ke),it.resetTextureUnits();let ve=U.fog,Ae=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?U.environment:null,Pe=H===null?P.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:yt.workingColorSpace,ze=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ge=L.get(Q.envMap||Ae,ze),We=Q.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,$e=!!J.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Je=!!J.morphAttributes.position,ot=!!J.morphAttributes.normal,wt=!!J.morphAttributes.color,vt=kn;Q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(vt=P.toneMapping);let Ut=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,un=Ut!==void 0?Ut.length:0,je=et.get(Q),gn=b.state.lights;if(oe===!0&&(Se===!0||R!==G)){let Bt=R===G&&Q.id===$;fe.setState(Q,R,Bt)}let At=!1,Qi=!1;Q.version===je.__version?je.needsLights&&je.lightsStateVersion!==gn.state.version||I.isBatchedMesh&&je.batching===!1||!I.isBatchedMesh&&je.batching===!0||I.isBatchedMesh&&je.batchingColor===!0&&I._colorsTexture===null||I.isBatchedMesh&&je.batchingColor===!1&&I._colorsTexture!==null||I.isInstancedMesh&&je.instancing===!1||!I.isInstancedMesh&&je.instancing===!0||I.isSkinnedMesh&&je.skinning===!1||!I.isSkinnedMesh&&je.skinning===!0||I.isInstancedMesh&&je.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&je.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&je.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&je.instancingMorph===!1&&I.morphTexture!==null||je.envMap!==Ge||Q.fog===!0&&je.fog!==ve||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==fe.numPlanes||je.numIntersection!==fe.numIntersection)||je.vertexAlphas!==We||je.vertexTangents!==$e||je.morphTargets!==Je||je.morphNormals!==ot||je.morphColors!==wt||je.morphTargetsCount!==un||je.numLightProbeGrids!==Kr(b.state.lightProbeGridArray)?At=!0:(je.outputColorSpace!==Pe||je.toneMapping!==vt)&&(Qi=!0):(At=!0,je.__version=Q.version);let hn=je.currentProgram;(At===!0||Qi===!0)&&(hn=Qi===!0?al(Q,U,I,Pe,vt):Ki(Q,U,I),k&&Q.isNodeMaterial&&k.onUpdateProgram(Q,hn,je));let Qr=!1,Li=!1,ji=!1,St=hn.getUniforms(),en=je.uniforms;if(Ve.useProgram(hn.program)&&(Qr=!0,Li=!0,ji=!0),Q.id!==$&&($=Q.id,Li=!0),Qr||G!==R){Ve.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),St.setValue(z,"projectionMatrix",R.projectionMatrix),St.setValue(z,"viewMatrix",R.matrixWorldInverse);let Kt=St.map.cameraPosition;Kt!==void 0&&Kt.setValue(z,Ye.setFromMatrixPosition(R.matrixWorld)),Et.logarithmicDepthBuffer&&St.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&St.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),G!==R&&(G=R,Li=!0,ji=!0)}if(je.needsLights&&(gn.state.sunShadowMap.length>0&&St.setValue(z,"sunShadowMap",gn.state.sunShadowMap,it),gn.state.directionalShadowMap.length>0&&St.setValue(z,"directionalShadowMap",gn.state.directionalShadowMap,it),gn.state.spotShadowMap.length>0&&St.setValue(z,"spotShadowMap",gn.state.spotShadowMap,it),gn.state.pointShadowMap.length>0&&St.setValue(z,"pointShadowMap",gn.state.pointShadowMap,it)),I.isSkinnedMesh){St.setOptional(z,I,"bindMatrix"),St.setOptional(z,I,"bindMatrixInverse");let Bt=I.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),St.setValue(z,"boneTexture",Bt.boneTexture,it))}I.isBatchedMesh&&(St.setOptional(z,I,"batchingTexture"),St.setValue(z,"batchingTexture",I._matricesTexture,it),St.setOptional(z,I,"batchingIdTexture"),St.setValue(z,"batchingIdTexture",I._indirectTexture,it),St.setOptional(z,I,"batchingColorTexture"),I._colorsTexture!==null&&St.setValue(z,"batchingColorTexture",I._colorsTexture,it));let qn=J.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&w.update(I,J,hn),(Li||je.receiveShadow!==I.receiveShadow)&&(je.receiveShadow=I.receiveShadow,St.setValue(z,"receiveShadow",I.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&U.environment!==null&&(en.envMapIntensity.value=U.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Ug()),Li){if(St.setValue(z,"toneMappingExposure",P.toneMappingExposure),je.needsLights&&De(en,ji),ve&&Q.fog===!0&&_e.refreshFogUniforms(en,ve),_e.refreshMaterialUniforms(en,Q,O,we,b.state.transmissionRenderTarget[R.id]),je.needsLights&&je.numLightProbeGrids>0){let Bt=g,Kt=0;for(let jn of b.state.lightProbeGridArray)jn.texture!==null&&(Bt.textures[Kt]=jn.texture,Bt.min[Kt]=jn.boundingBox.min,Bt.max[Kt]=jn.boundingBox.max,Bt.resolution[Kt]=jn.resolution,Bt.intensity[Kt]=jn.intensity,Kt++);for(let jn in Bt)Bt[jn].length=Kt;en.probesSH.value=Bt.textures,en.probesMin.value=Bt.min,en.probesMax.value=Bt.max,en.probesResolution.value=Bt.resolution,en.probesIntensity.value=Bt.intensity}js.upload(z,Ii(je),en,it)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(js.upload(z,Ii(je),en,it),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&St.setValue(z,"center",I.center),St.setValue(z,"modelViewMatrix",I.modelViewMatrix),St.setValue(z,"normalMatrix",I.normalMatrix),St.setValue(z,"modelMatrix",I.matrixWorld),Q.uniformsGroups!==void 0){let Bt=Q.uniformsGroups;for(let Kt=0,jn=Bt.length;Kt<jn;Kt++){let Fc=Bt[Kt];B.update(Fc,hn),B.bind(Fc,hn)}}return hn}function De(R,U){R.ambientLightColor.needsUpdate=U,R.sunLights.needsUpdate=U,R.sunLightShadows.needsUpdate=U,R.directionalLights.needsUpdate=U,R.directionalLightShadows.needsUpdate=U,R.pointLights.needsUpdate=U,R.pointLightShadows.needsUpdate=U,R.spotLights.needsUpdate=U,R.spotLightShadows.needsUpdate=U,R.rectAreaLights.needsUpdate=U,R.hemisphereLights.needsUpdate=U}function Ne(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,U,J){let Q=et.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),et.get(R.texture).__webglTexture=U,et.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:J,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,U){let J=et.get(R);J.__webglFramebuffer=U,J.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(R,U=0,J=0){H=R,K=U,C=J;let Q=null,I=!1,ve=!1;if(R){let Pe=et.get(R);if(Pe.__useDefaultFramebuffer!==void 0){Ve.bindFramebuffer(z.FRAMEBUFFER,Pe.__webglFramebuffer),he.copy(R.viewport),Re.copy(R.scissor),ce=R.scissorTest,Ve.viewport(he),Ve.scissor(Re),Ve.setScissorTest(ce),$=-1;return}else if(Pe.__webglFramebuffer===void 0)it.setupRenderTarget(R);else if(Pe.__hasExternalTextures)it.rebindTextures(R,et.get(R.texture).__webglTexture,et.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let We=R.depthTexture;if(Pe.__boundDepthTexture!==We){if(We!==null&&et.has(We)&&(R.width!==We.image.width||R.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(R)}}let ze=R.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(ve=!0);let Ge=et.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[U])?Q=Ge[U][J]:Q=Ge[U],I=!0):R.samples>0&&it.useMultisampledRTT(R)===!1?Q=et.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?Q=Ge[J]:Q=Ge,he.copy(R.viewport),Re.copy(R.scissor),ce=R.scissorTest}else he.copy(Ce).multiplyScalar(O).round(),Re.copy(Oe).multiplyScalar(O).round(),ce=re;if(J!==0&&(Q=F),Ve.bindFramebuffer(z.FRAMEBUFFER,Q)&&Ve.drawBuffers(R,Q),Ve.viewport(he),Ve.scissor(Re),Ve.setScissorTest(ce),I){let Pe=et.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,Pe.__webglTexture,J)}else if(ve){let Pe=U;for(let ze=0;ze<R.textures.length;ze++){let Ge=et.get(R.textures[ze]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+ze,Ge.__webglTexture,J,Pe)}}else if(R!==null&&J!==0){let Pe=et.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pe.__webglTexture,J)}$=-1};function Qe(R){let U=et.get(R);return(U.__readFormat!==R.format||U.__readType!==R.type)&&(U.__readFormat=R.format,U.__readType=R.type,U.__formatReadable=Et.textureFormatReadable(R.format),U.__typeReadable=Et.textureTypeReadable(R.type)),U}this.readRenderTargetPixels=function(R,U,J,Q,I,ve,Ae,Pe=0){if(!(R&&R.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=et.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(ze=ze[Ae]),Array.isArray(ze)&&(ze=ze[0]),ze){let Ge=Ve.getBoundFramebuffer(z.READ_FRAMEBUFFER);Ve.bindFramebuffer(z.READ_FRAMEBUFFER,ze);try{let We=R.textures[Pe],$e=We.format,Je=We.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe);let ot=Qe(We);if(ot.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=R.width-Q&&J>=0&&J<=R.height-I&&z.readPixels(U,J,Q,I,pe.convert($e),pe.convert(Je),ve)}finally{Ve.bindFramebuffer(z.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(R,U,J,Q,I,ve,Ae,Pe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=et.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ae!==void 0&&(ze=ze[Ae]),Array.isArray(ze)&&(ze=ze[0]),ze)if(U>=0&&U<=R.width-Q&&J>=0&&J<=R.height-I){let Ge=Ve.getBoundFramebuffer(z.READ_FRAMEBUFFER);Ve.bindFramebuffer(z.READ_FRAMEBUFFER,ze);let We=R.textures[Pe],$e=We.format,Je=We.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe);let ot=Qe(We);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,wt),z.bufferData(z.PIXEL_PACK_BUFFER,ve.byteLength,z.STREAM_READ),z.readPixels(U,J,Q,I,pe.convert($e),pe.convert(Je),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Ve.bindFramebuffer(z.READ_FRAMEBUFFER,Ge);let vt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Vu(z,vt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,wt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ve),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(wt),z.deleteSync(vt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,U=null,J=0){let Q=Math.pow(2,-J),I=Math.floor(R.image.width*Q),ve=Math.floor(R.image.height*Q),Ae=U!==null?U.x:0,Pe=U!==null?U.y:0;it.setTexture2D(R,0),Ve.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Ae,Pe,I,ve),Ve.unbindTexture()},this.copyTextureToTexture=function(R,U,J=null,Q=null,I=0,ve=0){let Ae,Pe,ze,Ge,We,$e,Je,ot,wt,vt=R.isCompressedTexture?R.mipmaps[ve]:R.image;if(J!==null)Ae=J.max.x-J.min.x,Pe=J.max.y-J.min.y,ze=J.isBox3?J.max.z-J.min.z:1,Ge=J.min.x,We=J.min.y,$e=J.isBox3?J.min.z:0;else{let St=Math.pow(2,-I);Ae=Math.floor(R.width*St),Pe=Math.floor(R.height*St),R.isDataArrayTexture?ze=vt.depth:R.isData3DTexture?ze=Math.floor(vt.depth*St):ze=1,Ge=0,We=0,$e=0}Q!==null?(Je=Q.x,ot=Q.y,wt=Q.z):(Je=0,ot=0,wt=0);let Ut=pe.convert(U.format),un=pe.convert(U.type),je;U.isData3DTexture?(it.setTexture3D(U,0),je=z.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(it.setTexture2DArray(U,0),je=z.TEXTURE_2D_ARRAY):(it.setTexture2D(U,0),je=z.TEXTURE_2D),Ve.activeTexture(z.TEXTURE0),Ve.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,U.flipY),Ve.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Ve.pixelStorei(z.UNPACK_ALIGNMENT,U.unpackAlignment);let gn=Ve.getParameter(z.UNPACK_ROW_LENGTH),At=Ve.getParameter(z.UNPACK_IMAGE_HEIGHT),Qi=Ve.getParameter(z.UNPACK_SKIP_PIXELS),hn=Ve.getParameter(z.UNPACK_SKIP_ROWS),Qr=Ve.getParameter(z.UNPACK_SKIP_IMAGES);Ve.pixelStorei(z.UNPACK_ROW_LENGTH,vt.width),Ve.pixelStorei(z.UNPACK_IMAGE_HEIGHT,vt.height),Ve.pixelStorei(z.UNPACK_SKIP_PIXELS,Ge),Ve.pixelStorei(z.UNPACK_SKIP_ROWS,We),Ve.pixelStorei(z.UNPACK_SKIP_IMAGES,$e);let Li=R.isDataArrayTexture||R.isData3DTexture,ji=U.isDataArrayTexture||U.isData3DTexture;if(R.isDepthTexture){let St=et.get(R),en=et.get(U),qn=et.get(St.__renderTarget),Bt=et.get(en.__renderTarget);Ve.bindFramebuffer(z.READ_FRAMEBUFFER,qn.__webglFramebuffer),Ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Kt=0;Kt<ze;Kt++)Li&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,et.get(R).__webglTexture,I,$e+Kt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,et.get(U).__webglTexture,ve,wt+Kt)),z.blitFramebuffer(Ge,We,Ge+Ae,We+Pe,Je,ot,Je+Ae,ot+Pe,z.DEPTH_BUFFER_BIT,z.NEAREST);Ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(I!==0||R.isRenderTargetTexture||et.has(R)){let St=et.get(R),en=et.get(U);Ve.bindFramebuffer(z.READ_FRAMEBUFFER,q),Ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,W);for(let qn=0;qn<ze;qn++)Li?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.__webglTexture,I,$e+qn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,I),ji?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,en.__webglTexture,ve,wt+qn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,en.__webglTexture,ve),I!==0?z.blitFramebuffer(Ge,We,Ge+Ae,We+Pe,Je,ot,Je+Ae,ot+Pe,z.COLOR_BUFFER_BIT,z.NEAREST):ji?z.copyTexSubImage3D(je,ve,Je,ot,wt+qn,Ge,We,Ae,Pe):z.copyTexSubImage2D(je,ve,Je,ot,Ge,We,Ae,Pe);Ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ji?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(je,ve,Je,ot,wt,Ae,Pe,ze,Ut,un,vt.data):U.isCompressedArrayTexture?z.compressedTexSubImage3D(je,ve,Je,ot,wt,vt.width,vt.height,ze,Ut,vt.data):z.texSubImage3D(je,ve,Je,ot,wt,Ae,Pe,ze,Ut,un,vt):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ve,Je,ot,Ae,Pe,Ut,un,vt.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ve,Je,ot,vt.width,vt.height,Ut,vt.data):z.texSubImage2D(z.TEXTURE_2D,ve,Je,ot,Ae,Pe,Ut,un,vt);Ve.pixelStorei(z.UNPACK_ROW_LENGTH,gn),Ve.pixelStorei(z.UNPACK_IMAGE_HEIGHT,At),Ve.pixelStorei(z.UNPACK_SKIP_PIXELS,Qi),Ve.pixelStorei(z.UNPACK_SKIP_ROWS,hn),Ve.pixelStorei(z.UNPACK_SKIP_IMAGES,Qr),ve===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&z.generateMipmap(je),Ve.unbindTexture()},this.initRenderTarget=function(R){et.get(R).__webglFramebuffer===void 0&&it.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?it.setTextureCube(R,0):R.isData3DTexture?it.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?it.setTexture2DArray(R,0):it.setTexture2D(R,0),Ve.unbindTexture()},this.resetState=function(){K=0,C=0,H=null,Ve.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var Eh=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;mt.common+=`
`+Eh;mt.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var ue=(i=0,e=0,t=0)=>new ae(i,e,t),Ie=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),gt=(i,e,t)=>i+(e-i)*t,Ee=(i=0,e=1)=>i+Math.random()*(e-i),qt=(i,e)=>1-Math.exp(-i*e),Yt=/OculusBrowser|Quest|Pico/i.test(navigator.userAgent),Xt=!Yt&&matchMedia("(pointer: coarse)").matches,nr=!Yt&&!Xt,Fg={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},Ah={},ir=async i=>{let e=await fetch("assets/"+i);if(!e.ok)throw Error(i);return e},Jo=async(i="shapes.bin")=>{let e=await ir(i),t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=4+n+(4-n%4)%4;for(let a in s)Ah[a]={...s[a],buf:t,start:r}},Xr=(i,e)=>{let t=Ah[i],n=t[e];return new Fg[n[0]](t.buf,t.start+n[1],n[2])},Ei=(i,e)=>{let t=e?new zn:new Ct;return t.setAttribute("position",new Lt(Xr(i,"pos"),3)),t.setAttribute("nor",new Lt(Xr(i,"nor"),4,!0)),t.setAttribute("mat",new Lt(Xr(i,"mat"),4,!0)),t.setAttribute("uv",new Lt(Xr(i,"uv"),2)),t.setIndex(new Lt(Xr(i,"idx"),1)),t},wn=async(i,{srgb:e=!0,repeat:t=!1,size:n=0,aniso:s=8}={})=>{let r=await(await ir(i)).blob(),a={colorSpaceConversion:"none",premultiplyAlpha:"none"};n&&Object.assign(a,{resizeWidth:n[0]||n,resizeHeight:n[1]||n,resizeQuality:"high"});let l=new ln(await createImageBitmap(r,a));return l.flipY=!1,e&&(l.colorSpace=$t),t&&(l.wrapS=l.wrapT=Ws),l.anisotropy=s,l.needsUpdate=!0,l},Ai=ue(-.5,.52,.36).normalize(),Vn={uSun:{value:Ai},uO:{value:ue()},uT:{value:0},uWhite:{value:0},uGlow:{value:new pt(0,0,0)}},Og=`uniform vec3 uSun,uO,uGlow; uniform float uT,uWhite;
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
`,Tt=(i,e,t,n={})=>new Zt({side:n.side??li,transparent:!!n.blend,depthWrite:n.write??!n.blend,depthTest:n.test??!0,blending:n.blend||pn,...n.blend===vn?{blendSrc:Lr,blendDst:Ks,blendSrcAlpha:Lr,blendDstAlpha:Ks}:{},uniforms:{...Vn,...n.u},vertexShader:`uniform vec3 uO; uniform float uT; varying vec3 vP; ${i} ${n.vdef||""} void main(){ ${e} gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); ${n.vend||""} }`,fragmentShader:`${n.prec||""}${Og} varying vec3 vP; ${i}
#include <common>
${n.def||""}
void main(){ vec3 c=vec3(0.); float al=1.; ${t} gl_FragColor=vec4(c,al);
${n.data?"":"#include <colorspace_fragment>"}
${n.end||""} }`}),qi=(i,e)=>{let t=new zn,n=new nn(1,1),s={g:t};t.index=n.index,t.setAttribute("position",n.attributes.position);for(let[r,a]of Object.entries(e))s[r]=new tn(new Float32Array(i*a),a),s[r].setUsage(Nn),t.setAttribute(r,s[r]);return t.instanceCount=0,s},Xi="gl_FragColor.rgb*=gl_FragColor.a;";var Ri=ue(3226,8,3533),Bg=1500;async function Rh(i,e,t){let n=await(await ir("land.bin")).arrayBuffer(),s=new Int16Array(n,0,257*257),r=new Int16Array(n,257*257*2,16641),a=24576,l=98304;e();let c=(Y,ee,we,O,ne)=>{let me=Ie((O/we+.5)*(ee-1),0,ee-1.001),Ce=Ie((ne/we+.5)*(ee-1),0,ee-1.001),Oe=Math.floor(me),re=Math.floor(Ce),de=me-Oe,Ue=Ce-re,oe=re*ee+Oe;return((Y[oe]*(1-de)+Y[oe+1]*de)*(1-Ue)+(Y[oe+ee]*(1-de)+Y[oe+ee+1]*de)*Ue)/10},h=(Y,ee)=>Math.abs(Y)<a/2&&Math.abs(ee)<a/2?c(s,257,a,Y,ee):c(r,129,l,Y,ee),d=new st(new Rr(1,48,32),Tt("","vP=position*100.;","vec3 d=normalize(vP); c=sky(d); float s=dot(d,uSun); c+=vec3(1.,.9,.72)*(smoothstep(.99955,.9998,s)*26.+pow(max(s,0.),900.)*2.2+pow(max(s,0.),120.)*.35); if(d.y>.02){ vec2 q=d.xz/(d.y+.16); float n=ns(vec3(q*vec2(1.1,3.2)+vec2(4.,1.),1.))*.55+ns(vec3(q*vec2(2.7,8.)+7.,4.))*.3+ns(vec3(q*vec2(6.,19.)+3.,2.))*.15; float w=smoothstep(.52,.86,n+.16*ns(vec3(q*.55,9.)))*smoothstep(.03,.3,d.y)*.42; c=mix(c,vec3(1.05,1.05,1.06)+vec3(.5,.35,.2)*pow(max(s,0.),6.),w); } c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:sn,write:!1,data:!nr||t.lightSky,vend:"gl_Position.z=gl_Position.w*.99999;"}));if(d.renderOrder=-4,d.frustumCulled=!1,i.add(d),!nr||t.lightSky){let Y=new gs(1024,{type:Dn}),ee=new $n,we=new Vi(1,1e3,Y),O=d.material;ee.add(d),we.update(t,ee),i.add(d),O.dispose(),d.material=Tt("","vP=position*100.;","vec3 d=normalize(vP); c=textureCube(uC,d).rgb; float s=dot(d,uSun); c+=vec3(1.,.9,.72)*smoothstep(.99955,.9998,s)*26.; c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:sn,write:!1,vend:"gl_Position.z=gl_Position.w*.99999;",def:"uniform samplerCube uC;",u:{uC:{value:Y.texture}}})}let u=(()=>{let Y=77;return()=>(Y=Y*16807%2147483647)/2147483647})(),o=[],v=(Y,ee,we,O)=>{let ne=Bg+(u()-.5)*180;for(let me=0;me<O;me++){let Ce=u()*6.28,Oe=me?we*(.35+.5*u()):0,re=we*(me?.62+.5*u():1.15);o.push({x:Y+Math.cos(Ce)*Oe,z:ee+Math.sin(Ce)*Oe,y:ne+re*.23,s:re,id:Math.floor(u()*8),m:u()<.5?-1:1})}},_=Yt||Xt?52:84;for(let Y=0;Y<_;Y++){let ee=u(),we=gt(-10500,5200,ee)+(u()-.5)*13e3,O=gt(-11200,5600,ee)+(u()-.5)*13e3,ne=Math.abs((we+9200)*.7-(O+9900)*.62);v(we,O,420+u()*780*(ne<700?.55:1),Yt?2+Math.floor(u()*2):3+Math.floor(u()*3))}for(let Y=0;Y<(nr?130:70);Y++){let ee=u()*6.28,we=15e3+u()*26e3;v(Math.cos(ee)*we-2e3,Math.sin(ee)*we-2e3,1100+u()*2100,1+(u()<.4))}let y=36e3,m=document.createElement("canvas");m.width=m.height=1024;let p=m.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,1024,1024);for(let Y of o){let ee=(Y.y-60)/Ai.y,we=((Y.x-Ai.x*ee)/y+.5)*1024,O=((Y.z-Ai.z*ee)/y+.5)*1024,ne=Y.s*.4/y*1024,me=p.createRadialGradient(we,O,ne*.25,we,O,ne);me.addColorStop(0,"rgba(0,0,0,.62)"),me.addColorStop(.7,"rgba(0,0,0,.38)"),me.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=me,p.fillRect(we-ne,O-ne,ne*2,ne*2)}let M=new ai(m);M.flipY=!1;let E=Yt||Xt,g=(Y,ee)=>wn("land_"+Y+".webp",{size:ee,aniso:E?4:12}).then(we=>(e(),we)),[T,b,f,A,D,P]=await Promise.all([g("nw",Xt?2048:0),g("se",Xt?2048:0),g("ne",0),g("sw",E?2048:0),g("far",E?1024:0),g("mid",E?2048:0)]),V=`vec3 w=vP+uO; vec3 t=texture2D(uA,vU).rgb; float d=length(vP); float n1=ns(vec3(w.xz*.09,1.)), n2=ns(vec3(w.xz*.41,3.)); float k=1.-smoothstep(400.,3200.,d); t*=1.+k*((n1-.5)*.34+(n2-.5)*.42); float sh=mix(1.,texture2D(uS,w.xz/${y}.+.5).r,step(abs(w.x),${y/2}.)*step(abs(w.z),${y/2}.)); float l=dot(t,vec3(.3,.5,.2)); float water=smoothstep(.0,.03,t.b-t.r*1.1)*smoothstep(.14,.05,l)*uW*.16; { float fo=smoothstep(.0,.03,t.b-t.r*1.05)*smoothstep(.17,.07,l); t=mix(t,vec3(l)*vec3(.62,1.08,.50),fo*.75); } vec3 r=reflect(normalize(vP),vec3(0.,1.,0.)); c=t*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*1.08; c=mix(c,vec3(.02,.05,.07)+sky(r)*(.12+.88*pow(1.-max(r.y,0.),5.))+vec3(5.,4.3,3.2)*pow(max(dot(r,uSun),0.),260.)*sh,water*.8); c=air(c,vP);`,k=(Y,ee,we,O,ne,me,Ce,Oe=1)=>{let re=[],de=[],Ue=[];for(let Be=0;Be<=ne;Be++)for(let Ye=0;Ye<=ne;Ye++){let Xe=ee+Ye/ne*O,ke=we+Be/ne*O;re.push(Xe,me(Xe,ke),ke),de.push(Ye/ne,Be/ne)}for(let Be=0;Be<ne;Be++)for(let Ye=0;Ye<ne;Ye++){let Xe=ee+(Ye+.5)/ne*O,ke=we+(Be+.5)/ne*O;if(Ce&&Math.abs(Xe)<Ce&&Math.abs(ke)<Ce)continue;let nt=Be*(ne+1)+Ye;Ue.push(nt,nt+ne+1,nt+1,nt+1,nt+ne+1,nt+ne+2)}let oe=new Ct;oe.setAttribute("position",new ht(re,3)),oe.setAttribute("uv",new ht(de,2)),oe.setIndex(Ue);let Se=new st(oe,Tt("varying vec2 vU;","vP=position-uO; vU=uv;",V,{def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:Y},uS:{value:M},uW:{value:Oe}},vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*1.1,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}));return Se.frustumCulled=!1,Se.renderOrder=-5,Se.box=[ue(ee+O/2,60,we+O/2),O*.72],i.add(Se),Se},F=a/2,q=E?48:96,W=[k(T,-F,-F,F,q,h),k(f,0,-F,F,q,h),k(A,-F,0,F,q,h),k(b,0,0,F,q,h),k(P,-a,-a,a*2,64,(Y,ee)=>h(Y,ee)-(Math.abs(Y)<=F+10&&Math.abs(ee)<=F+10?4:0),F,0),k(D,-l/2,-l/2,l,64,(Y,ee)=>h(Y,ee)-(Math.abs(Y)<=a+10&&Math.abs(ee)<=a+10?9:0),a,0)],[K,C]=await Promise.all([wn("clouds_a.webp",{srgb:!1}),wn("clouds_b.webp",{srgb:!1})]);e();let H=qi(o.length,{iP:4,iD:2}),$=new st(H.g,Tt("varying vec2 vU,vS; varying vec3 vL; varying float vA;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); vP=q+(r*position.x+o*position.y)*iP.w; vec2 u=position.xy*vec2(iD.y,-1.)*.985+.5; vU=(vec2(mod(iD.x,4.),floor(iD.x/4.))+u)/vec2(4.,2.); vL=vec3(dot(uSun,r)*iD.y,dot(uSun,o),dot(uSun,f)); float d=length(q); vA=smoothstep(iP.w*.10,iP.w*.55,d);","vec4 a=texture2D(uA,vU); al=a.a*vA; if(al<.006) discard; vec3 b=texture2D(uB,vU).rgb; vec3 w=vL*vL; float s=w.x*(vL.x>0.?a.r:a.g)+w.y*(vL.y>0.?a.b:b.r)+w.z*(vL.z>0.?b.g:b.b); vec3 d=normalize(vP); float fw=pow(max(dot(d,uSun),0.),6.); c=vec3(1.62,1.46,1.24)*s*(1.+fw*.8*(1.-a.a))+vec3(.30,.38,.52)*(a.b*.75+.25)+vec3(.13,.14,.11)*b.r; c=air(c,vP);",{blend:vn,vdef:"attribute vec4 iP; attribute vec2 iD; uniform vec3 uSun;",def:"uniform sampler2D uA,uB;",u:{uA:{value:K},uB:{value:C}},end:Xi}));$.frustumCulled=!1,$.renderOrder=2,i.add($);let G=0,he=new Si,Re=new ct,ce=new Bi,Z={h,C:o,skin:V,shade:M,photo2(){let ne=Object.assign(document.createElement("canvas"),{width:720,height:720}),me=ne.getContext("2d"),Ce=(oe,Se)=>[(oe- -6200)/10600*720,(Se-700)/10600*720],Oe=F/10600*720;for(let[oe,Se,Be]of[[A,-F,0],[b,0,0]])me.drawImage(oe.image,...Ce(Se,Be),Oe+1,Oe+1);me.globalCompositeOperation="saturation",me.fillStyle="#777",me.globalAlpha=.75,me.fillRect(0,0,720,720),me.globalAlpha=.55,me.globalCompositeOperation="soft-light",me.fillStyle="#ffe9b8",me.fillRect(0,0,720,720),me.globalAlpha=.26,me.globalCompositeOperation="screen",me.fillStyle="#e8d6a8",me.fillRect(0,0,720,720),me.globalAlpha=1,me.globalCompositeOperation="source-over";let re=[[-3700,6190],[-3157,6096],[-2550,6319],[1160,6266],[2172,5461],[2870,4895]].map(oe=>Ce(...oe));me.strokeStyle="#c3240f",me.lineWidth=9,me.lineCap="round",me.setLineDash([24,17]),me.beginPath(),re.forEach((oe,Se)=>Se?me.lineTo(...oe):me.moveTo(...oe)),me.stroke(),me.setLineDash([]);let de=re[0],Ue=re[5];me.lineWidth=10,me.beginPath(),me.ellipse(Ue[0]+14,Ue[1]-12,40,36,.3,.2,6.6),me.stroke(),me.fillStyle="#c3240f";for(let oe=0;oe<4;oe++)me.fillRect(de[0]-26-oe*36,de[1]-15-(oe===0?8:0),30,30+(oe===0?8:0));return{c:ne,a:[de[0]-20,de[1]],b:Ue,N:720}},share:1,clouds:$,photo(){let ne=Object.assign(document.createElement("canvas"),{width:720,height:720}),me=ne.getContext("2d"),Ce=(Ue,oe)=>[(Ue- -11200)/17200*720,(oe- -11600)/17200*720],Oe=F/17200*720;for(let[Ue,oe,Se]of[[T,-F,-F],[f,0,-F],[A,-F,0],[b,0,0]])me.drawImage(Ue.image,...Ce(oe,Se),Oe+1,Oe+1);me.globalCompositeOperation="saturation",me.fillStyle="#777",me.globalAlpha=.75,me.fillRect(0,0,720,720),me.globalAlpha=.55,me.globalCompositeOperation="soft-light",me.fillStyle="#ffe9b8",me.fillRect(0,0,720,720),me.globalAlpha=.26,me.globalCompositeOperation="screen",me.fillStyle="#e8d6a8",me.fillRect(0,0,720,720),me.globalAlpha=1,me.globalCompositeOperation="source-over";let re=Ce(-9200,-9900),de=Ce(Ri.x,Ri.z);return me.strokeStyle="#c3240f",me.lineWidth=9,me.lineCap="round",me.setLineDash([26,20]),me.beginPath(),me.moveTo(...re),me.lineTo(de[0]-40,de[1]-43),me.stroke(),me.setLineDash([]),me.lineWidth=10,me.beginPath(),me.ellipse(de[0],de[1],50,44,.3,.2,6.6),me.stroke(),me.save(),me.translate(re[0]+30,re[1]+32),me.rotate(Math.atan2(de[1]-re[1],de[0]-re[0])),me.fillStyle="#c3240f",me.fillRect(-9,-48,18,96),me.fillRect(-44,-8,84,16),me.fillRect(-46,-20,13,40),me.restore(),{c:ne,a:re,b:de,N:720}},inside(Y){let ee=0;for(let we of o){let O=Y.x-we.x,ne=Y.z-we.z,me=we.s*.33;if(Math.abs(O)>me||Math.abs(ne)>me)continue;let Ce=(Y.y-we.y+we.s*.02)*1.35,Oe=Math.hypot(O,Ce,ne)/me;Oe<1&&(ee=Math.max(ee,Math.min(1,(1-Oe)*2.6)))}return ee},update(Y,ee,we){Re.multiplyMatrices(we.projectionMatrix,we.matrixWorldInverse),he.setFromProjectionMatrix(Re);for(let ne of W)ce.center.copy(ne.box[0]).sub(ee),ce.radius=ne.box[1],ne.visible=we.isXR?!0:he.intersectsSphere(ce);if(d.position.set(0,0,0),G-- >0)return;G=6;for(let ne of o)ne.d=(ne.x-ee.x)**2+(ne.y-ee.y)**2+(ne.z-ee.z)**2;o.sort((ne,me)=>me.d-ne.d);let O=0;for(let ne of o)Z.share<1&&(ne.id*37+Math.round(ne.s))%100>Z.share*100||(H.iP.setXYZW(O,ne.x,ne.y,ne.z,ne.s),H.iD.setXY(O++,ne.id,ne.m));H.g.instanceCount=O,H.iP.needsUpdate=H.iD.needsUpdate=!0}};return Z}var _t={loco:{car:!0,name:"\u05D4\u05E7\u05D8\u05E8",len:28.4,span:15,mid:[0,3,-3],hits:[[0,2.9,-4.4,1.6,2,9.3,"body"],[0,2.4,9.3,1.75,2,4.7,"body"]]},box:{car:!0,len:13,span:7,mid:[0,2.7,0],hits:[[0,2.5,0,1.75,2.2,6.1,"body"]]},fuel:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.7,0,1.6,2,6.1,"body"]]},flat:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.5,0,1.9,2,6.1,"body"]]},flak:{car:!0,len:13,span:7,mid:[0,3,0],hits:[[0,2.5,0,1.8,2.2,6.1,"body"]]},p51:{props:[[0,-.2,-2.91,1.42]],eye:[0,.52,.7],name:"\u05DE\u05D5\u05E1\u05D8\u05E0\u05D2 P-51",max:190,roll:1.75,turn:.92,hull:100,rockets:6,guns:[[-2.45,-.95,-1.2],[-2.2,-.95,-1.2],[2.2,-.95,-1.2],[2.45,-.95,-1.2]],note:"\u05D4\u05DE\u05D4\u05D9\u05E8 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#16181a"},spit:{props:[[0,2.03,-4.33,1.55]],eye:[0,2.72,.02],name:"\u05E1\u05E4\u05D9\u05D8\u05E4\u05D9\u05D9\u05E8",max:172,roll:2.25,turn:1.12,hull:85,rockets:4,guns:[[-2.1,-.95,-2.2],[2.1,-.95,-2.2],[-3.1,-.9,-1.4],[3.1,-.9,-1.4]],note:"\u05D4\u05D6\u05E8\u05D9\u05D6 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#1a1613"},f6f:{props:[[0,2.43,-3.68,1.98]],eye:[0,3.6,.16],name:"\u05D4\u05DC\u05E7\u05D8 F6F",max:160,roll:1.5,turn:.86,hull:150,rockets:8,guns:[[-2.6,-1.35,-1.4],[-2.3,-1.35,-1.4],[2.3,-1.35,-1.4],[2.6,-1.35,-1.4]],note:"\u05D4\u05D7\u05D6\u05E7 \u05D1\u05D9\u05D5\u05EA\u05E8, 8 \u05E8\u05E7\u05D8\u05D5\u05EA",blade:"#121314"},fw:{props:[[0,.19,-2.55,1.65]],eng:[[0,.2,-2]],span:5.25,len:[-2.6,5],hits:[[0,.35,.9,.75,.85,3.6,"body"],[0,-.1,-.2,5.1,.4,1.1,"wing"]],mid:[0,.2,.5],hp:28},bf:{props:[[0,1.87,-3.47,1.5]],eng:[[0,1.9,-2.6]],span:4.96,len:[-3.8,4.9],hits:[[0,2,.2,.7,.85,4,"body"],[0,1.65,-.7,4.9,.4,1.1,"wing"]],mid:[0,1.9,0],hp:24},he:{props:[[-2.71,-.46,-7.72,1.68],[2.63,-.46,-7.72,1.68]],eng:[[-2.7,-.4,-6],[2.65,-.4,-6]],span:11.3,len:[-8.8,8.2],hits:[[-2.7,-.4,-5.6,.95,.95,2.1,"e0"],[2.65,-.4,-5.6,.95,.95,2.1,"e1"],[0,.5,0,1.05,1.35,8.3,"body"],[-6.2,.1,-3.6,5.2,.5,1.9,"w0"],[6.2,.1,-3.6,5.2,.5,1.9,"w1"]],mid:[0,.2,0],guns:[[0,2.1,-.4],[0,-1.3,0]]},ju:{props:[[-2.69,-.2,-5.98,1.84],[2.69,-.2,-5.98,1.84]],eng:[[-2.7,-.1,-4.6],[2.7,-.1,-4.6]],span:10,len:[-6.7,7.8],hits:[[-2.7,-.15,-4,.95,.95,2.2,"e0"],[2.7,-.15,-4,.95,.95,2.2,"e1"],[0,.3,.5,1,1.2,7.2,"body"],[-5.8,.2,-1.6,4.6,.5,2,"w0"],[5.8,.2,-1.6,4.6,.5,2,"w1"]],mid:[0,.2,0],guns:[[0,1.4,-3],[0,-1,-3]]}},$o=i=>`vec4 q=texture2D(uA,vU); vec3 t=q.rgb; vec3 n=normalize(gl_FrontFacing?vN:-vN); float g=vM.y, n1=ns(vL*3.1), n2=ns(vL*vec3(21.,21.,7.)); t*=.90+.2*n1; t=mix(t,t*.72,smoothstep(.62,.9,n2)*.5); float soot=vD.y*smoothstep(1.4,.2,abs(vS))*(.55+.45*n1); t=mix(t,vec3(.012),clamp(soot,0.,.93)); float bright=dot(t,vec3(.33)); ${i?"float olive=smoothstep(.25,.5,vD.w+uUp)*smoothstep(.42,.36,abs(vL.x))*step(vL.z,uZ); t=mix(t,vec3(.062,.068,.034)*(.75+.5*n1),olive*.96);":""} float ro=mix(${i?".42,.55":".40,.52"},n2); vec3 f0=vec3(.045)+t*smoothstep(.45,.75,bright)*.25; if(g>.5){ t=vec3(.02,.03,.035); ro=.08; f0=vec3(.16); } c=lit(vP,n,t,ro,f0,vA,1.)+vec3(1.,.8,.5)*vD.z; ${i?"":"c=air(c,vP);"}`;async function Ch(i,e){let t=Object.keys(_t).filter(M=>!_t[M].car),n={},s={};await Promise.all(t.map(async M=>{n[M]=await wn(M+".webp",{size:Yt&&M in{p51:1,spit:1,f6f:1}?1024:0}),e()}));let r="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; float part=floor(mat.x*255.+.5); vM=vec2(part,mat.y); vD=dm; vS=uE.y>.5?min(abs(position.x-uE.x),abs(position.x+uE.x))+max(0.,uE.z-position.z)*.2:position.x*1.5;",a="float br=floor(dm.x+.5); bool off=dm.w>.5?abs(part-dm.w)>.5:((part>.5&&part<1.5&&mod(br,2.)>.5)||(part>1.5&&br>1.5)); if(off) gl_Position=vec4(2.,2.,2.,0.);",l={};for(let M of t){let E=_t[M],g={uA:{value:n[M]},uE:{value:ue(E.eng?.length===2?2.7:0,E.eng?.length===2?1:0,E.eng?.[0][2]||0)}};l[M]=["","_low"].map(T=>{let b=Ei(M+T,!0),f=14,A={};for(let P of["r0","r1","r2","dm"])A[P]=new tn(new Float32Array(f*4),4),A[P].setUsage(Nn),b.setAttribute(P,A[P]);b.instanceCount=0;let D=new st(b,Tt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",r,$o(!1),{side:It,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm; uniform vec3 uE;",def:"uniform sampler2D uA;",u:g,vend:a}));return D.frustumCulled=!1,D.renderOrder=-6,i.add(D),{g:b,t:A,m:D,n:0,N:f}})}let c=qi(48,{r0:4,r1:4,r2:4,col:4}),h=new st(c.g,Tt("varying vec2 vU; varying vec4 vC;","mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position*2.,1.)).xyz; vU=position.xy*2.; vC=col;","float r=length(vU); if(r>1.||r<.07) discard; float a=atan(vU.y,vU.x); float b=.5+.5*cos(a*3.+vC.w); float w=mix(.075,.26,pow(b,3.)*(.5+.5*sin(uT*2.1+vC.w))); w*=smoothstep(1.,.96,r)*(.55+.45*smoothstep(.95,.2,r)); vec3 v=normalize(vP); c=mix(vC.rgb,vec3(.85,.62,.06),smoothstep(.90,.92,r)); c=c*(vec3(.5,.6,.75)+SC*.5)+SC*.35*pow(abs(sin(a+uT*.7)),40.)*.35; al=w; c=air(c,vP);",{blend:pn,side:It,vdef:"attribute vec4 r0,r1,r2,col;"}));h.frustumCulled=!1,h.renderOrder=4,i.add(h);let d=0,u=new ct,o=ue(1,1,1),v=ue(),_=new ct,y=(M,E,g)=>{let T=g.elements;M.r0.setXYZW(E,T[0],T[4],T[8],T[12]),M.r1.setXYZW(E,T[1],T[5],T[9],T[13]),M.r2.setXYZW(E,T[2],T[6],T[10],T[14])},m=new pt("#1a1a1a"),p={};for(let M of["p51","spit","f6f"]){let E=new st(Ei(M+"_own"),Tt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=vec4(0.,uSoot*smoothstep(1.2,-2.5,position.z),0.,nor.y); vS=position.x*.8;",$o(!0),{vdef:"attribute vec4 nor,mat; uniform float uSoot;",def:"uniform sampler2D uA; uniform float uUp,uZ;",u:{uA:{value:n[M]},uSoot:{value:0},uUp:{value:0},uZ:{value:M==="p51"?0:-99}}}));E.frustumCulled=!1,E.visible=!1,E.matrixAutoUpdate=!1,E.renderOrder=-19,i.add(E),p[M]=E}return{own:p,map:n,photos(M){let E={},b=new cn(640,380,{samples:4}),f=new $n,A=new an(17,640/380,1,200),D=new Uint8Array(640*380*4),P=new pt,V=M.getClearAlpha();M.getClearColor(P);let k=ue(),F=new bt().setFromEuler(new Sn(.85,-2.45,.12,"YXZ")),q=Vn.uO.value.clone();Vn.uO.value.set(0,0,0);for(let W of["p51","spit","f6f"]){let K=ue(..._t[W].props[0].slice(0,2),.8).applyQuaternion(F);this.begin(),this.put(W,ue(0,0,W==="f6f"?-29:-26).sub(K),F,k,{fine:!0}),this.end();let C=[l[W][0].m,h];for(let he of C)f.add(he);M.setRenderTarget(b),M.setClearColor(0,0),M.clear(),M.render(f,A),M.readRenderTargetPixels(b,0,0,640,380,D);for(let he of C)i.add(he);let H=Object.assign(document.createElement("canvas"),{width:640,height:380}),$=H.getContext("2d"),G=$.createImageData(640,380);for(let he=0;he<380;he++)G.data.set(D.subarray((379-he)*640*4,(380-he)*640*4),he*640*4);for(let he=0;he<G.data.length;he++)he%4<3&&(G.data[he]=255*(G.data[he]/255)**.72);$.putImageData(G,0,0),E[W]=H}return M.setRenderTarget(null),M.setClearColor(P,V),Vn.uO.value.copy(q),b.dispose(),E},begin(){for(let M in l)for(let E of l[M])E.n=0;d=0},put(M,E,g,T,b={}){v.copy(E).sub(T);let f=v.length(),A=l[M][f<(Yt?260:480)||b.fine?0:1];A.n>=A.N||(u.compose(v,g,o),y(A.t,A.n,u),A.t.dm.setXYZW(A.n++,b.broken||0,b.soot||0,b.flash||0,b.only||0),b.only||_t[M].props.forEach((D,P)=>{b.dead?.[P]||d>=48||(_.makeScale(D[3],D[3],D[3]).setPosition(D[0],D[1],D[2]).premultiply(u),y(c,d,_),c.col.setXYZW(d++,.03,.03,.03,(E.x*.01+P*2)%6))}))},spin(M,E){let g=_t[M].props[0];_.makeScale(g[3],g[3],g[3]).setPosition(g[0],g[1],g[2]-.02).premultiply(E),d<48&&(y(c,d,_),c.col.setXYZW(d++,.02,.02,.02,1))},end(){for(let M in l)for(let E of l[M]){E.g.instanceCount=E.n,E.m.visible=E.n>0;for(let g in E.t)E.t[g].needsUpdate=!0}c.g.instanceCount=d;for(let M of["r0","r1","r2","col"])c[M].needsUpdate=!0}}}var Yi=(i,e,t="")=>i.font=`${t} ${e}px Secular, sans-serif`,zg=()=>{let i=document.createElement("canvas");i.width=i.height=2048;let e=i.getContext("2d"),t=512;e.fillStyle="#0b0c0d",e.fillRect(0,0,2048,2048),e.textAlign="center",e.textBaseline="middle";let n="#dfe6c4",s=(a,l)=>{let c=a%4*t+t/2,h=Math.floor(a/4)*t+t/2;e.save(),e.translate(c,h);let d=e.createRadialGradient(0,-60,30,0,0,260);d.addColorStop(0,"#1b1d1f"),d.addColorStop(1,"#0a0b0c"),e.fillStyle=d,e.beginPath(),e.arc(0,0,254,0,7),e.fill();let{a0:u=-135,a1:o=135,n:v=10,sub:_=5,from:y=0,by:m=1,size:p=52,bands:M=[],name:E="",unit:g=""}=l;for(let[T,b,f]of M){e.strokeStyle=f,e.lineWidth=14,e.beginPath();let A=D=>(u+(o-u)*D-90)*Math.PI/180;e.arc(0,0,238,A(T),A(b)),e.stroke()}e.strokeStyle=n;for(let T=0;T<=v*_&&!(l.full&&T===v*_);T++){let b=(u+(o-u)*T/(v*_))*Math.PI/180,f=T%_===0;e.lineWidth=f?9:4,e.beginPath(),e.moveTo(Math.sin(b)*244,-Math.cos(b)*244),e.lineTo(Math.sin(b)*(f?204:222),-Math.cos(b)*(f?204:222)),e.stroke(),f&&!(l.skip&&T/_%2)&&(e.fillStyle=n,Yi(e,p),e.fillText(String(Math.round((y+m*T/_)*10)/10),Math.sin(b)*160,-Math.cos(b)*160+4))}e.fillStyle="#b8bda5",Yi(e,32),e.fillText(E,0,l.ny??78),Yi(e,25),e.fillText(g,0,(l.ny??78)+36),l.more?.(),e.restore()};s(0,{a0:-150,a1:150,n:8,from:0,by:100,size:46,name:"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",unit:"\u05E7\u05DE\u05F4\u05E9",bands:[[.75,1,"#a5281c"],[.2,.6,"#3f7d46"]]}),s(1,{a0:0,a1:360,n:10,sub:5,full:1,name:"\u05D2\u05D5\u05D1\u05D4",unit:"\xD7100 \u05DE\u05F3",ny:66}),s(3,{a0:-170,a1:170,n:8,sub:4,from:-40,by:10,size:40,name:"\u05D8\u05D9\u05E4\u05D5\u05E1",unit:"\u05DE\u05F3 \u05DC\u05E9\u05E0\u05D9\u05D9\u05D4",ny:56}),s(4,{a0:-40,a1:40,n:2,sub:2,from:0,by:0,size:1,name:"",more(){e.fillStyle="#d9dcc8",e.strokeStyle="#d9dcc8",e.lineWidth=6,e.strokeRect(-120,96,240,50),Yi(e,40),e.fillText("L",-170,-60),e.fillText("R",170,-60),Yi(e,28),e.fillText("\u05E4\u05E0\u05D9\u05D9\u05D4",0,30)}}),s(6,{n:6,from:10,by:10,name:"\u05DC\u05D7\u05E5",unit:"\u05D0\u05D9\u05E0\u05E5\u05F3",bands:[[.55,.8,"#3f7d46"],[.9,1,"#a5281c"]]}),s(7,{n:5,from:0,by:10,name:"\u05E1\u05DC\u05F4\u05D3",unit:"\xD7100",bands:[[.4,.6,"#3f7d46"]]}),s(8,{n:4,from:0,by:40,size:62,name:"\u05DE\u05D9\u05DD",unit:"\xB0C",bands:[[.6,.78,"#3f7d46"],[.85,1,"#a5281c"]]}),s(9,{n:4,from:0,by:25,size:62,name:"\u05E9\u05DE\u05DF",unit:"",bands:[[.5,.8,"#3f7d46"]]}),s(10,{n:4,sub:2,from:0,by:25,size:62,name:"\u05D3\u05DC\u05E7",unit:"%"}),s(11,{a0:0,a1:360,n:12,full:1,skip:1,size:58,name:"",unit:""});{e.save(),e.translate(t*1.5,t*1.5),e.fillStyle="#101214",e.beginPath(),e.arc(0,0,254,0,7),e.fill(),e.strokeStyle=e.fillStyle=n;for(let a=0;a<72;a++){let l=a*5*Math.PI/180;e.save(),e.rotate(l),e.lineWidth=a%2?4:7,e.beginPath(),e.moveTo(0,-244),e.lineTo(0,a%2?-226:-212),e.stroke(),a%6===0&&(Yi(e,a%18?46:66),e.fillText(["N","3","6","E","12","15","S","21","24","W","30","33"][a/6],0,-172)),e.restore()}e.restore()}["GUNS","SIGHT","PITOT","FUEL","LIGHTS","RADIO","PUMP","ROCKETS"].forEach((a,l)=>{e.fillStyle="#111",e.fillRect(1024+l%4*256,1536+Math.floor(l/4)*64,256,64),e.fillStyle="#d6d2bd",Yi(e,44),e.fillText(a,1152+l%4*256,1570+Math.floor(l/4)*64)}),["THROTTLE","ELECTRIC"].forEach((a,l)=>{let c=1024+l*512;e.fillStyle="#16171a",e.fillRect(c,1664,512,128),e.strokeStyle="#8d897d",e.lineWidth=5,e.strokeRect(c+12,1676,488,104),e.fillStyle="#d6d2bd",Yi(e,62),e.fillText(a,c+256,1732)});let r=new ai(i);return r.flipY=!1,r.colorSpace=$t,r.anisotropy=8,r},sr=(i,e,t,n={})=>{let s=Object.assign(document.createElement("canvas"),{width:t,height:Math.round(t*e/i)}),r=s.getContext("2d"),a=new ai(s);a.colorSpace=$t,a.anisotropy=8;let l=new st(new nn(i,e),new Zt({transparent:!0,depthTest:n.test??!1,depthWrite:!1,uniforms:{t:{value:a},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float a; varying vec2 u; void main(){ vec4 c=texture2D(t,u); c.rgb=mix(c.rgb*12.92,1.055*pow(c.rgb,vec3(.41667))-.055,step(.0031308,c.rgb)); gl_FragColor=vec4(c.rgb,c.a*a); }"})),c="";return l.draw=(h,d)=>{h=String(h),h!==c&&(c=h,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,s.width,s.height),r.direction="rtl",r.textAlign="center",r.textBaseline="middle",d(r,s.width,s.height),a.needsUpdate=!0)},l.cv=s,l},Ko={p51:{in:"#5d6a3c",out:"#aeb2ae"},spit:{in:"#6d7f68",out:"#54452f"},f6f:{in:"#4d5b3a",out:"#22344a"}};async function Ph(i,e){let t=new Cn;t.matrixAutoUpdate=!1,i.add(t);let n=zg(),s=Yt?1024:2048,r=new cn(s,s,{depthBuffer:!0,format:Ur,type:xn});r.depthTexture=new Kn(s,s,In),r.depthTexture.compareFunction=Vr,r.depthTexture.magFilter=r.depthTexture.minFilter=on;let a={uM:{value:new ct},uSh:{value:r.depthTexture},uShM:{value:new ct},uF:{value:n},uN:{value:Array.from({length:12},()=>new ft)},uAtt:{value:new ft},uIn:{value:new pt(Ko.p51.in)},uOut:{value:new pt(Ko.p51.out)},uFlash:{value:0},uWarn:{value:new ft}},l="varying vec3 vN,vL; varying vec2 vU; varying vec4 vM; varying float vA;",c="vec4 l=modelMatrix*vec4(position,1.); vL=l.xyz; vP=(uM*l).xyz; vN=mat3(uM)*mat3(modelMatrix)*nor.xyz; vU=uv; vM=mat; vA=nor.w;",h=`vec3 n=normalize(gl_FrontFacing?vN:-vN); float k=floor(vM.a*255.+.5); vec3 t=vM.rgb*vM.rgb; float ro=.6; vec3 f0=vec3(.035); float g1=ns(vL*17.), g2=ns(vL*90.), g3=${Yt?"fract(sin(dot(floor(vL.xy*420.),vec2(12.9,78.2)))*43758.5)*.4+.3":"ns(vL*420.)"};
    if(k==5.) { t=uIn*(.86+.24*g1); ro=.62; } if(k==7.) { t=uOut*(.8+.24*g1); ro=.5; }
    if(k==0.||k==5.||k==7.){ float w=smoothstep(.70,.86,g2*.55+g1*.5)*.75; t=mix(t,vec3(.34,.34,.32),w); ro=mix(ro,.36,w); f0=mix(f0,vec3(.4),w); t*=.93+.12*g3; }
    if(k==1.){ ${Yt?"n=normalize(n+(vec3(g2,g3,g1)-.5)*.2);":"n=normalize(n+(vec3(ns(vL*900.),ns(vL*900.+7.),ns(vL*900.+13.))-.5)*.35);"} t*=.85+.4*g2; ro=.55; f0=vec3(.04); } if(k==2.){ f0=t*.85; t*=.25; ro=.30+.2*g2; } if(k==3.){ t*=.7+.55*g1*g2+.2*g3; ro=.5+.2*g1; }
    vec3 em=vec3(0.); if(k==6.){ float on=vM.r>vM.g?uWarn.x:uWarn.y; em=t*on*4.; ro=.15; }
    vec4 q=uShM*vec4(vL,1.); vec3 s=q.xyz*.5+.5; float nl=dot(n,uSun), sh=1.; if(s.x>.001&&s.x<.999&&s.y>.001&&s.y<.999&&s.z<1.){ float b=.0016+.0022*(1.-clamp(nl,0.,1.)), e=${(1.1/(Yt?1024:2048)).toFixed(6)}; sh=(texture(uSh,vec3(s.xy+vec2(-e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(-e,e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,e),s.z-b)))*.25; }
    if(k==4.){ vec2 u2=vU; vec2 cell=floor(vU*4.); float id=cell.y*4.+cell.x; vec2 p=(fract(vU*4.)*2.-1.)*vec2(1.,-1.); float r=length(p); vec3 lum=vec3(.86,.88,.72);
      if(cell.y<2.5){ if(id==5.){ float a=-uN[5].x, cs=cos(a), sn=sin(a); vec2 w=mat2(cs,sn,-sn,cs)*p; u2=(cell+(w*vec2(1.,-1.)*.5+.5))*.25; } t=textureGrad(uF,u2,dFdx(vU),dFdy(vU)).rgb;
        if(id==2.){ float cs=cos(uAtt.y), sn=sin(uAtt.y); vec2 w=mat2(cs,-sn,sn,cs)*p; float y=w.y+uAtt.x*.95; float aa=fwidth(y); t=mix(vec3(.13,.075,.035),vec3(.10,.24,.42),smoothstep(-aa,aa,y)); t=mix(t,lum,smoothstep(.016+aa,.016,abs(y))); for(int i=-2;i<3;i++) if(i!=0) t=mix(t,lum,smoothstep(.01+aa,.01,abs(y-float(i)*.22))*step(abs(w.x),.24)); t=mix(t,vec3(1.,.72,.1),smoothstep(.03,.02,abs(p.y))*step(.12,abs(p.x))*step(abs(p.x),.55)); t=mix(t,vec3(1.,.72,.1),smoothstep(.055,.045,r)); t*=smoothstep(1.,.93,r); }
        else { vec2 N; for(int i=0;i<12;i++) if(float(i)==id) N=uN[i]; float aa=fwidth(p.x)*1.2; if(id==5.){ t=mix(t,vec3(1.,.72,.1),smoothstep(.03+aa,.03,abs(p.x))*step(.35,p.y)); } else { vec2 d=vec2(sin(N.x),cos(N.x)); float al2=dot(p,d), w=abs(dot(p,vec2(d.y,-d.x))); float wd=mix(.055,.014,clamp(al2/.86,0.,1.)); if(id==1.||id==11.){ vec2 e=vec2(sin(N.y),cos(N.y)); float a2=dot(p,e), w2=abs(dot(p,vec2(e.y,-e.x))); t=mix(t,lum,smoothstep(.07+aa,.07,w2)*step(0.,a2)*step(a2,.5)); } float nd=smoothstep(wd+aa,wd,w)*step(-.2,al2)*step(al2,.88); t*=1.-.5*smoothstep(wd*2.+.05,wd,abs(dot(p-vec2(.03,-.04),vec2(d.y,-d.x))))*step(-.2,al2)*step(al2,.88); t=mix(t,lum,nd); t=mix(t,vec3(.02),smoothstep(.095+aa,.095,r)); if(id==4.){ vec2 bq=p-vec2(N.y,-.47+N.y*N.y*.3); t=mix(t,vec3(.03),smoothstep(.09,.08,length(bq))); t+=.3*smoothstep(.04,.0,length(bq-vec2(-.02,.03))); } } }
        em=t*.10; ro=.06; f0=vec3(.05); t*=.8; } else { t=texture2D(uF,vU).rgb; ro=.5; } }
    c=lit(vP,n,t,ro,f0*(k==4.?1.:vA*vA),vA*.72,sh*smoothstep(-.02,.12,nl))+em+t*vec3(1.,.62,.25)*uFlash*smoothstep(.2,-.9,vL.z)*max(0.,n.y*.5+.6)*1.6; c=mix(c,vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.08,1.,.86),smoothstep(-.34,-.75,vL.y)*(k==5.?.25:.8));`,d=Tt(l,c,h,{side:It,prec:`precision highp sampler2DShadow; uniform sampler2DShadow uSh;
`,vdef:"attribute vec4 nor,mat; uniform mat4 uM;",def:"uniform sampler2D uF; uniform mat4 uShM; uniform vec2 uN[12]; uniform vec2 uAtt,uWarn; uniform vec3 uIn,uOut; uniform float uFlash;",u:a}),u=C=>{let H=new st(Ei(C),d);return H.frustumCulled=!1,H.visible=!0,H.renderOrder=-20,i.add(H),H},o=u("cab"),v={p51:u("cab_p51"),spit:u("cab_spit"),f6f:u("cab_f6f")},_={a:u("cab_stick"),b:u("cab_spade")},y=u("cab_lever");y.position.set(-.327,-.56,-.36);for(let C in _)_[C].position.set(0,-.93,-.3);let m=new Zt({side:It,uniforms:{m:a.uShM},vertexShader:"uniform mat4 m; void main(){ gl_Position=m*modelMatrix*vec4(position,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),p=new $n,M=[o,v.p51,v.spit,v.f6f,_.a,_.b,y].map(C=>{let H=new st(C.geometry,m);return H.frustumCulled=!1,H.matrixAutoUpdate=!1,p.add(H),[C,H]}),E=new Js(-1.05,1.05,1.05,-1.05,.1,4),g=ue(),T=new bt,b=new us,f=new Ct;{let C=[-.13,-.262,-1.06],H=[.13,-.262,-1.06],$=[.13,.165,-.66],G=[-.13,.165,-.66],he=[-.372,-.36,-.5],Re=[.372,-.36,-.5],ce=[-.2,.2,-.5],Z=[.2,.2,-.5],Y=[[C,H,$],[C,$,G],[he,C,G],[he,G,ce],[H,Re,Z],[H,Z,$]];f.setAttribute("position",new ht(Y.flat(2),3)),f.computeVertexNormals()}let A=Array.from({length:6},()=>new Dt(0,0,0,0)),D=new st(f,Tt("varying vec3 vN,vL;","vL=position; vP=(uM*vec4(position,1.)).xyz; vN=mat3(uM)*normal;","vec3 v=normalize(vP), n=normalize(vN); if(dot(n,v)>0.) n=-n; float s=max(dot(v,uSun),0.); float f=.02+.4*pow(1.-abs(dot(n,v)),4.); float scr=smoothstep(.80,.98,ns(vL*vec3(240.,14.,14.)))*pow(s,3.)*.5+pow(s,24.)*.10*(.6+.8*ns(vL*60.)); c=sky(reflect(v,n))*f+SC*scr*.5; al=f*.5+scr*.10; for(int i=0;i<6;i++){ vec4 h=uH[i]; if(h.w<.5) continue; vec2 q=(vL-h.xyz).xy*vec2(1.,1.35); float r=length(q), a=atan(q.y,q.x); float ray=pow(abs(sin(a*4.5+h.w*7.+sin(r*90.+h.w)*.10)),26.)*smoothstep(.075,.01,r)+pow(abs(sin(a*7.+h.w*3.)),40.)*smoothstep(.045,.01,r); float ring=smoothstep(.0016,.0,abs(r-.020-.004*sin(a*5.+h.w)))*.7; float hole=smoothstep(.0085,.0065,r), rim=smoothstep(.016,.008,r); float k=clamp(ray*.5+ring+rim*.8,0.,1.); c=mix(c,vec3(.75,.85,.95)*(.5+s),k); al=max(al,k*.75); c=mix(c,vec3(.02),hole); al=mix(al,.35,hole); }",{side:It,blend:vn,vdef:"uniform mat4 uM;",def:"uniform vec4 uH[6];",u:{uM:a.uM,uH:{value:A}},end:Xi}));D.frustumCulled=!1,D.renderOrder=8,i.add(D);let P=0,V={uM:a.uM,uI:{value:new ct},uOn:{value:1},uHit:{value:0}},k=new st(new nn(.118,.135),Tt("varying vec3 vL; varying vec2 vU;","vL=(modelMatrix*vec4(position,1.)).xyz; vP=(uM*vec4(vL,1.)).xyz; vU=uv;","vec3 e=(uI*vec4(cameraPosition,1.)).xyz, d=normalize(vL-e); vec2 q=d.xy/-d.z; float r=length(q), w=fwidth(q.x)*.9+.0004; float a=atan(q.y,q.x); float k=smoothstep(w,0.,abs(r-.052))*step(.18,abs(sin(a*2.)))+smoothstep(w*1.9+.0008,w*.6,r)+smoothstep(w,0.,abs(q.y))*step(.058,abs(q.x))*step(abs(q.x),.074)+smoothstep(w,0.,abs(q.x))*step(-.074,q.y)*step(q.y,-.058); vec3 am=mix(vec3(3.4,1.35,.18),vec3(4.,.25,.1),uHit); vec2 b=abs(vU-.5)*2.; float edge=smoothstep(.93,1.,max(b.x,b.y)); c=am*k*1.5+am*exp(-r*r*520.)*.03+vec3(.5,.6,.62)*edge*.5+sky(vec3(d.x,abs(d.y),d.z))*.03; al=clamp(k,0.,1.)*.5+edge*.35+.05;",{side:It,blend:vn,vdef:"uniform mat4 uM;",def:"uniform mat4 uI; uniform float uHit;",u:V,end:Xi}));k.position.set(0,-.083,-.655),k.rotation.x=-.6,k.frustumCulled=!1,k.renderOrder=9,i.add(k);let F=[-1,1].map(C=>{let H=sr(.152,.068,640,{test:!0});return H.position.set(C*.205,-.2025,-.6495),H.rotation.set(-.12,-C*.22,0,"YXZ"),H.renderOrder=3,t.add(H),H}),q="p51",W=new ct,K={u:a,cab:o,fr:v,stick:_,lever:y,words:F,glass:D,sight:V,G:t,get kind(){return q},dress(C){q=C;for(let H in v)v[H].visible=H===C;_.a.visible=C!=="spit",_.b.visible=C==="spit",a.uIn.value.set(Ko[C].in),a.uOut.value.set(Ko[C].out)},hole(){let C=A[P++%6],H=Math.random(),$=(Math.random()-.5)*.22;C.set($,gt(-.24,.14,H),gt(-1.06,-.66,H),1+Math.random()*5)},whole(){for(let C of A)C.w=0;P=0},pose(C,H,$,G,he){a.uM.value.copy(C),V.uI.value.copy(C).invert(),t.matrix.copy(C),t.matrixWorldNeedsUpdate=!0;for(let Re in _)_[Re].rotation.set(G*.24,0,-$*.3);y.rotation.x=gt(.55,-.6,he)},shade(C){T.copy(C).invert(),g.copy(Ai).applyQuaternion(T),E.position.copy(g).multiplyScalar(2).add(ue(0,-.35,-.25)),E.up.set(Math.abs(g.y)>.9?1:0,Math.abs(g.y)>.9?0:1,0),E.lookAt(0,-.35,-.25),E.updateMatrixWorld(!0),a.uShM.value.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse);for(let[G,he]of M)he.visible=G.visible,G.updateMatrixWorld(),he.matrix.copy(G.matrixWorld),he.matrixWorldNeedsUpdate=!0;let H=e.getRenderTarget(),$=e.xr.enabled;e.xr.enabled=!1,e.setRenderTarget(r),e.clear(),e.render(p,b),e.setRenderTarget(H),e.xr.enabled=$}};return K.dress("p51"),K}async function Ih(i){let e=await wn("boom.webp",{srgb:!1,aniso:2}),t=Yt||Xt,n=160,s=qi(n,{a0:3,a1:3,tc:4}),r=new st(s.g,Tt("varying vec2 vU; varying vec4 vC;","vec3 a=a0-uO,b=a1-uO, m=mix(a,b,position.y+.5), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=tc.w*(.020+length(m)*.0013); vP=m+s*position.x*w*2.+d*(position.y*w*.5); vU=position.xy*2.; vC=tc;","float x=abs(vU.x), y=vU.y*.5+.5; float core=smoothstep(.34,.06,x), glow=exp(-x*x*5.)*.35; float k=(core+glow)*smoothstep(0.,.35,y)*smoothstep(1.,.93,y)*smoothstep(5.,40.,length(vP)); c=mix(vC.rgb,vec3(1.,.95,.8),core*.65)*k*5.; al=k*.35;",{blend:vn,vdef:"attribute vec3 a0,a1; attribute vec4 tc;",end:Xi.replace("gl_FragColor.a","1.")}));r.frustumCulled=!1,r.renderOrder=7,i.add(r);let a=t?210:420,l=qi(a,{iP:4,iD:4,iC:4}),c=new st(l.g,Tt("varying vec2 vU; varying vec4 vD,vC; varying vec3 vL;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,.001),f)), o=cross(f,r); float cs=cos(iD.y),sn=sin(iD.y); vec2 p=mat2(cs,sn,-sn,cs)*position.xy; vP=q+(r*p.x+o*p.y)*iP.w; vU=position.xy*2.; vD=iD; vC=iC; vL=vec3(dot(uSun,r*cs+o*sn),dot(uSun,-r*sn+o*cs),dot(uSun,f));",`float l=length(vU); if(l>1.4||(vD.w<1.5&&l>1.)) discard;
    if(vD.w>2.5){ float g=max(0.,exp(-l*l*4.5)-.011); float k=pow(g,7.); c=(vC.rgb*g*g*1.1+mix(vC.rgb,vec3(1.,.95,.8),.6)*k*7.)*vD.z; al=0.; } else if(vD.w>1.5){ float f=clamp(vD.x,0.,.999)*63., i=floor(f); vec2 u=vec2(vU.x,-vU.y)*.49+.5; vec4 a=texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+u)*.125), b=texture2D(uB,(vec2(mod(i+1.,8.),floor((i+1.)/8.+.001))+u)*.125), t=mix(a,b,f-i); if(t.a<.01) discard; float g=t.g; c=mix(vec3(.05,.042,.036),vec3(.16,.15,.14),smoothstep(.2,.9,vD.x))*(SC*pow(t.r,1.35)*.62+vec3(.36,.47,.66)*t.b*.8)+vec3(pow(g,1.5)*11.,pow(g,2.1)*6.4,pow(g,3.8)*3.); al=t.a*vD.z; c=air(c,vP); }
    else { float n=ns(vec3(vU*1.9+vD.y*7.,vD.x*2.+vD.y))*.62+ns(vec3(vU*4.7+vD.y*3.,vD.x*3.))*.38; if(vD.w>.5){ float y=l; al=smoothstep(.12,.8,(1.-l)*1.1+(n-.5)*1.5)*vD.z; vec3 h=mix(vec3(3.2,.42,.04),vec3(9.,4.6,1.3),smoothstep(.35,.95,al*(1.2-vD.x*.8))); c=h*al; al*=.55; c/=max(al,.01); }
      else { al=smoothstep(.10,.78,(1.-l)*1.15+(n-.5)*1.05)*vD.z; if(al<.008) discard; vec3 nn=normalize(vec3(vU*1.1+(n-.5)*1.3,sqrt(max(0.,1.-l*l))+.25)); float d=clamp(dot(nn,vL)*.6+.45,0.,1.); c=vC.rgb*(SC*d*.55+vec3(.36,.47,.66)*.8)+vec3(1.4,.4,.08)*vC.a*smoothstep(.45,.0,l)*n; } c=air(c,vP); }`,{blend:vn,vdef:"attribute vec4 iP,iD,iC; uniform vec3 uSun;",def:"uniform sampler2D uB;",u:{uB:{value:e}},end:"gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(1.))*(vD.w>2.5?1.:gl_FragColor.a);"}));c.frustumCulled=!1,c.renderOrder=6,i.add(c);let h=[],d=t?70:140,u=new zn,o=new oi(1,.06,.6).toNonIndexed();u.setAttribute("position",o.attributes.position),u.setAttribute("nor",o.attributes.normal);let v={};for(let ce of["r0","r1","r2"])v[ce]=new tn(new Float32Array(d*4),4),v[ce].setUsage(Nn),u.setAttribute(ce,v[ce]);u.instanceCount=0;let _=new st(u,Tt("varying vec3 vN;","vec4 q=vec4(position,1.); vP=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); vN=vec3(dot(r0.xyz,nor),dot(r1.xyz,nor),dot(r2.xyz,nor));","c=air(lit(vP,normalize(vN),vec3(.07,.075,.07),.4,vec3(.25),1.,1.),vP);",{vdef:"attribute vec3 nor; attribute vec4 r0,r1,r2;"}));_.frustumCulled=!1,i.add(_);let y=Array.from({length:d},()=>({t:0,p:ue(),v:ue(),q:new bt,a:ue(),w:0,s:1,hot:0})),m=0,p=t?12:22,M=t?40:64,E=new Ct,g=new Lt(new Float32Array(p*M*2*3),3),T=new Lt(new Float32Array(p*M*2*3),3),b=new Lt(new Float32Array(p*M*2*4),4),f=new Lt(new Float32Array(p*M*2*3),3),A=[];for(let ce=0;ce<p;ce++)for(let Z=0;Z+1<M;Z++){let Y=(ce*M+Z)*2;A.push(Y,Y+1,Y+2,Y+2,Y+1,Y+3)}for(let[ce,Z]of[["position",g],["dir",T],["rd",b],["rc",f]])Z.setUsage(Nn),E.setAttribute(ce,Z);E.setIndex(A);let D=new st(E,Tt("varying vec4 vD; varying vec3 vC;","vec3 q=position-uO; vec3 s=cross(normalize(dir),-normalize(q)); s/=max(length(s),.12); vP=q+s*rd.x*rd.y; vD=rd; vC=rc;","float n=ns(vec3(vD.x*1.6,vD.w*.09,1.))*.6+ns(vec3(vD.x*3.7,vD.w*.23,5.))*.4; float e=1.-abs(vD.x); al=smoothstep(.02,.75,e+(n-.5)*.95)*vD.z*smoothstep(5.,45.,length(vP)); if(al<.006) discard; float d=clamp(.55-vD.x*.0+(n-.5)*.7,0.,1.); c=vC*(SC*d*.6+vec3(.36,.47,.66)*.75); c=air(c,vP);",{side:It,blend:vn,vdef:"attribute vec3 dir,rc; attribute vec4 rd;",end:Xi}));D.frustumCulled=!1,D.renderOrder=5,i.add(D);let P=Array.from({length:p},()=>({on:!1,k:[],used:!1,age:0})),V=t?34:60,k=qi(V,{iS:4}),F={uV:{value:ue()},uK:{value:0}},q=new st(k.g,Tt("varying vec2 vU; varying float vA;","vec3 o=mod(iS.xyz*90.-uO,90.)-45.; vec3 d=normalize(uV+vec3(0.,0.,.001)); float L=length(uV)*.028; vec3 s=normalize(cross(d,-normalize(o+d*.01))); vP=o+d*(position.y*L)+s*position.x*(.010+.0011*length(o)); vU=position.xy*2.; float r=length(o); vA=smoothstep(4.,11.,r)*smoothstep(44.,26.,r)*iS.w*uK;","al=vA*(1.-vU.x*vU.x)*(1.-abs(vU.y)); if(al<.004) discard; c=vec3(.95,.97,1.);",{blend:pn,vdef:"attribute vec4 iS; uniform vec3 uV; uniform float uK;",u:F}));for(let ce=0;ce<V;ce++)k.iS.setXYZW(ce,Math.random(),Math.random(),Math.random(),Ee(.15,.5));k.g.instanceCount=V,q.frustumCulled=!1,q.renderOrder=4,i.add(q);let W=[];{let ce=[],Z=[],Y=[],ee=(Oe,re,de,Ue,oe)=>{let Se=ue().crossVectors(ue().subVectors(re,Oe),ue().subVectors(de,Oe)).normalize();for(let Be of[Oe,re,de])ce.push(Be.x,Be.y,Be.z),Z.push(Se.x,Se.y,Se.z),Y.push(...Ue)},O=(Oe,re)=>{let de=Oe/18*6.2832,Ue=Math.sin(re*1.5)*3.7*(1-.05*Math.abs(Math.sin(de*18/2))*re),oe=Math.cos(re*1.5)*2.7+5.4;return ue(Math.cos(de)*Ue,oe,Math.sin(de)*Ue)};for(let Oe=0;Oe<18;Oe++)for(let re=0;re<5;re++){let de=Oe%3?[.78,.76,.68]:[.66,.64,.56],Ue=O(Oe,re/5+.02),oe=O(Oe+1,re/5+.02),Se=O(Oe,(re+1)/5),Be=O(Oe+1,(re+1)/5);ee(Ue,oe,Se,de),ee(oe,Be,Se,de)}for(let Oe=0;Oe<18;Oe+=2){let re=O(Oe,1),de=ue(-re.z,0,re.x).normalize().multiplyScalar(.018);ee(re.clone().add(de),re.clone().sub(de),ue(Oe<18/2?.16:-.16,.55,0),[.6,.58,.5])}let ne=[[.21,.62,.15,0,0,0,.1],[.13,.15,.13,0,.44,0,0],[.08,.5,.09,-.12,-.52,.02,.12],[.08,.5,.09,.12,-.52,.05,-.1],[.07,.46,.07,-.23,.34,0,.35],[.07,.46,.07,.23,.34,0,-.35]];for(let[Oe,re,de,Ue,oe,Se,Be]of ne){let Ye=new Tr(Oe*.8,re,3,8).rotateZ(Be).translate(Ue,oe,Se).toNonIndexed(),Xe=Ye.attributes.position;for(let ke=0;ke<Xe.count;ke+=3)ee(...[0,1,2].map(nt=>ue(Xe.getX(ke+nt),Xe.getY(ke+nt),Xe.getZ(ke+nt))),oe>.4&&Oe>.1?[.12,.08,.05]:[.13,.13,.11])}let me=new Ct;me.setAttribute("position",new ht(ce,3)),me.setAttribute("nor",new ht(Z,3)),me.setAttribute("col",new ht(Y,3));let Ce=Tt("varying vec3 vN,vC;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor; vC=col;","vec3 n=normalize(gl_FrontFacing?vN:-vN); c=lit(vP,n,vC,.8,vec3(.03),1.,1.); c+=vC*SC*max(0.,-dot(n,uSun))*.28; c=air(c,vP);",{side:It,vdef:"attribute vec3 nor,col;"});for(let Oe=0;Oe<8;Oe++){let re=new st(me,Ce);re.visible=!1,re.frustumCulled=!1,i.add(re),W.push({o:re,t:0,p:ue(),v:ue(),s:0})}}let K=new Bn,C=ue(),H=ue(),$=new bt,G=new ct,he=0,Re={begin(){he=0},wind(ce,Z){F.uV.value.copy(ce),F.uK.value=Z},tracer(ce,Z,Y,ee,we=1){he>=n||(s.a0.setXYZ(he,ce.x-Z.x*Y,ce.y-Z.y*Y,ce.z-Z.z*Y),s.a1.setXYZ(he,ce.x,ce.y,ce.z),s.tc.setXYZW(he++,ee[0],ee[1],ee[2],we))},puff(ce,Z,Y,ee,we,O={}){h.length>=a-1&&h.shift(),h.push({p:ce.clone(),v:Z?Z.clone():ue(),s0:Y,s1:ee,life:we,t:0,a:O.a??.6,r:Ee(0,6.28),k:O.kind||0,c:O.c||[.05,.047,.045],hot:O.hot||0,up:O.up||0,drag:O.drag??.8,fix:O.fix})},glow(ce,Z,Y,ee=1,we=.07){Re.puff(ce,null,Z,Z*.6,we,{kind:3,c:Y,a:ee})},chunk(ce,Z,Y,ee=.4,we=18){for(let O=0;O<Y;O++){let ne=y[m++%d];ne.t=Ee(2,5),ne.p.copy(ce),ne.v.copy(Z).multiplyScalar(Ee(.7,1)).add(C.randomDirection().multiplyScalar(Ee(.2,1)*we)),ne.a.randomDirection(),ne.w=Ee(4,16),ne.s=ee*Ee(.35,1.4),ne.hot=Math.random()<.2?1:0}},spark(ce,Z,Y=3){for(let ee=0;ee<Y;ee++)Re.puff(ce,C.randomDirection().multiplyScalar(Ee(8,26)).add(Z),Ee(.5,1),.15,Ee(.1,.28),{kind:3,c:[1,.62,.2],a:.8,drag:2});Re.glow(ce,Ee(2,3.4),[1,.72,.32],.9,.06),Math.random()<.5&&Re.puff(ce,Z,.5,Ee(2,3.4),.5,{c:[.16,.16,.16],a:.4})},boom(ce,Z,Y=1){let ee=H.copy(Z).multiplyScalar(.45).clone();Re.puff(ce,ee,17*Y,30*Y,2.6+Y*.5,{kind:2,a:1,drag:.9}),Re.puff(ce,ee,11*Y,20*Y,1.8,{kind:2,a:1,drag:1}),Re.L[Re.L.length-1].p.add(C.randomDirection().multiplyScalar(5*Y)),Re.glow(ce,95*Y,[1,.66,.32],1,.16),Re.glow(ce,34*Y,[1,.9,.7],1,.11);for(let we=0;we<6*Y;we++)Re.puff(ce,C.randomDirection().multiplyScalar(Ee(12,34)*Y).add(ee),Ee(2,4)*Y,Ee(8,15)*Y,Ee(2,4.2),{c:[.045,.042,.04],a:.7,hot:1,drag:1.3});for(let we=0;we<9*Y;we++)Re.puff(ce,C.randomDirection().multiplyScalar(Ee(30,75)*Y).add(ee),Ee(.45,.95),.2,Ee(.5,1.3),{kind:3,c:[1,.55,.15],a:.7,drag:1});Re.chunk(ce,Z,Math.round(12*Y),.9*Y,34)},flak(ce){Re.puff(ce,null,5,10,.5,{kind:1,a:.9}),Re.glow(ce,40,[1,.7,.4],.8,.09);for(let Z=0;Z<3;Z++)Re.puff(ce,C.randomDirection().multiplyScalar(7),6,Ee(16,24),Ee(5,8),{c:[.03,.03,.032],a:.8})},trail(ce={}){let Z=P.find(Y=>!Y.on);return Z||(Z=P.filter(Y=>!Y.used).sort((Y,ee)=>ee.age-Y.age)[0]),Z?(Object.assign(Z,{on:!0,used:!0,k:[],age:0,w0:ce.w0??.7,w1:ce.w1??9,life:ce.life??9,a:ce.a??.8,c:ce.c||[.04,.038,.037],gap:ce.gap??14,id:Math.random()*90,len:0}),Z):null},lay(ce,Z,Y=1){if(!ce)return;let ee=ce.k[0];(!ee||ee.p.distanceTo(Z)>ce.gap)&&(ee&&(ce.len+=ce.gap),ce.k.unshift({p:Z.clone(),t:0,s:ce.len,a:Y}),ce.k.length>M-1&&ce.k.pop()),ce.tip=(ce.tip||ue()).copy(Z),ce.now=Y},drop(ce){ce&&(ce.used=!1)},jump(ce,Z){let Y=W.find(ee=>ee.t<=0);Y&&(Y.t=45,Y.p.copy(ce),Y.v.copy(Z),Y.s=0,Y.a=Ee(0,6))},clear(){for(let ce of W)ce.t=0;h.length=0;for(let ce of P)ce.on=ce.used=!1,ce.k.length=0;for(let ce of y)ce.t=0},L:h,update(ce,Z,Y){s.g.instanceCount=he,r.visible=he>0,s.a0.needsUpdate=s.a1.needsUpdate=s.tc.needsUpdate=!0;for(let O=h.length-1;O>=0;O--){let ne=h[O];if(ne.t+=ce/ne.life,ne.t>=1){h.splice(O,1);continue}ne.v.multiplyScalar(Math.exp(-ne.drag*ce)),ne.v.y+=ne.up*ce,ne.p.addScaledVector(ne.v,ce),ne.fix&&ne.p.add(ne.fix),ne.z=ne.p.distanceToSquared(Z)}h.sort((O,ne)=>ne.z-O.z);let ee=0;for(let O of h){let ne=O.k===2?gt(O.s0,O.s1,O.t):gt(O.s0,O.s1,1-(1-O.t)**2.2),me=O.k===3?Ie((Math.sqrt(O.z)-ne*.9)/(ne*(O.life>.4?60:3)+1)):Ie((Math.sqrt(O.z)-ne*.15)/(ne*.6));l.iP.setXYZW(ee,O.p.x,O.p.y,O.p.z,ne),l.iD.setXYZW(ee,O.t,O.r,O.a*me*(O.k===2?Math.min(1,(1-O.t)*4):O.k===3?1-O.t:Math.min(1,O.t*9)*Math.min(1,(1-O.t)*1.6)),O.k),l.iC.setXYZW(ee++,O.c[0],O.c[1],O.c[2],O.hot*Math.max(0,1-O.t*3))}l.g.instanceCount=ee,c.visible=ee>0,l.iP.needsUpdate=l.iD.needsUpdate=l.iC.needsUpdate=!0,ee=0;for(let O of y){if(O.t<=0)continue;O.t-=ce,O.v.y-=9.8*ce,O.v.multiplyScalar(1-.35*ce),O.p.addScaledVector(O.v,ce),O.q.premultiply($.setFromAxisAngle(O.a,O.w*ce)),O.hot&&Math.random()<.3&&Re.puff(O.p,null,.7,2.4,.8,{a:.4}),G.compose(C.copy(O.p).sub(Z),O.q,H.set(O.s,O.s,O.s));let ne=G.elements;v.r0.setXYZW(ee,ne[0],ne[4],ne[8],ne[12]),v.r1.setXYZW(ee,ne[1],ne[5],ne[9],ne[13]),v.r2.setXYZW(ee++,ne[2],ne[6],ne[10],ne[14])}u.instanceCount=ee,_.visible=ee>0;for(let O in v)v[O].needsUpdate=!0;for(let O of W){if(O.o.visible=O.t>0,O.t<=0)continue;O.t-=ce;let ne=Ie((45-O.t-.9)/.9);O.v.y-=9.8*ce,O.v.multiplyScalar(Math.exp(-ce*gt(.25,1.7,ne))),O.p.addScaledVector(O.v,ce),O.p.y<Y(O.p.x,O.p.z)&&(O.t=0);let me=Math.sin(O.t*1.3+O.a)*.16,Ce=gt(.12,1,ne);O.o.position.copy(O.p).sub(Z),O.o.rotation.set(me,O.a,me*.7),O.o.scale.set(Ce,1,Ce)}let we=!1;P.forEach((O,ne)=>{if(!O.on){if(O.shown){for(let Ce=0;Ce<M*2;Ce++)b.setXYZW(ne*M*2+Ce,0,0,0,0);O.shown=!1,we=!0}return}O.age+=ce;for(let Ce of O.k)Ce.t+=ce;for(;O.k.length&&O.k[O.k.length-1].t>O.life;)O.k.pop();if(!O.k.length&&!O.used){O.on=!1;return}we=O.shown=!0;let me=O.k.length;for(let Ce=0;Ce<M;Ce++){let Oe=(ne*M+Ce)*2,re=Ce===0&&O.used&&O.tip?{p:O.tip,t:0,s:O.len+(O.k[0]?O.k[0].p.distanceTo(O.tip):0),a:O.now}:O.k[Math.min(me-1,O.used?Ce-1:Ce)];if(!re){b.setXYZW(Oe,0,0,0,0),b.setXYZW(Oe+1,0,0,0,0);continue}let de=O.k[Math.min(me-1,(O.used?Ce-1:Ce)+1)]||re,Ue=O.k[Math.max(0,(O.used?Ce-1:Ce)-1)]||re;C.copy(Ue.p).sub(de.p),C.lengthSq()<.01&&C.copy(re.p).sub(de.p),C.lengthSq()<.01&&C.set(0,1,0);let oe=re.t/O.life,Se=gt(O.w0,O.w1,Math.sqrt(oe)),Be=Ce>=me?0:O.a*re.a*Math.min(1,(1-oe)*1.5)*(Ce===me-1?0:1);for(let Ye of[0,1])g.setXYZ(Oe+Ye,re.p.x,re.p.y,re.p.z),T.setXYZ(Oe+Ye,C.x,C.y,C.z),b.setXYZW(Oe+Ye,Ye*2-1,Se,Be,re.s+O.id),f.setXYZ(Oe+Ye,O.c[0],O.c[1],O.c[2])}}),D.visible=P.some(O=>O.on),we&&(g.needsUpdate=T.needsUpdate=b.needsUpdate=f.needsUpdate=!0)}};return Re}var kg=["engine","cabin","fire","gun","guntail","rocket","boom1","boom2","boom3"],Hg=["start","bandits","six","kill1","kill2","kill3","wing","fighter","half","near","last","hurt","smoke","win","lose","down","again","rockets","t_start","t_half","t_near","t_last","t_hurt","t_loco","t_fuel","t_hit1","t_hit2","t_flak","t_bomb","t_win","t_lose"],Vg=[...kg,...Hg.map(i=>"radio/"+i)].map(i=>[i,fetch(`assets/${i}.mp3`).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null)]),di,Lh=0,Yr,Qo,jo=[],Dh=0,Nh=0,Tc,Gn,Fe,Nt,Zr,xs,fi={},el,Ec,Ac,Uh,rr,Fh=0,Oh=null,Rc=0,vs,Ci=(i,e,t,n,s=Nt)=>{let r=Fe.createBufferSource(),a=Fe.createBiquadFilter(),l=Fe.createGain();return r.buffer=i,r.loop=!0,t&&(r.loopStart=e,r.loopEnd=t),a.type="lowpass",a.frequency.value=6e3,l.gain.value=n,r.connect(a).connect(l).connect(s),r.start(0,e),{s:r,g:l.gain,f:a.frequency,r:r.playbackRate,stop(){try{r.stop()}catch{}}}},ar=(i,e=30)=>{let t=Fe.createPanner();return t.panningModel="equalpower",t.distanceModel="inverse",t.refDistance=e,t.rolloffFactor=1,t.positionX.value=i.x,t.positionY.value=i.y,t.positionZ.value=i.z,t.connect(Nt),t},Zi=(i,e,t=1,n=Nt,s=0,r=0,a)=>{let l=fi[i];if(!Fe||!l||Rc>26)return null;let c=Fe.createBufferSource(),h=Fe.createGain();if(c.buffer=l,c.playbackRate.value=t,h.gain.value=e,s){let d=Fe.createBiquadFilter();d.type="lowpass",d.frequency.value=s,c.connect(d).connect(h)}else c.connect(h);return h.connect(n),Rc++,c.onended=()=>{Rc--,h.disconnect()},c.start(0,r,a),c},Ji=(i,e=70,t=28,n=.3)=>{let s=Fe.currentTime,r=Fe.createOscillator(),a=Fe.createGain();r.frequency.setValueAtTime(e,s),r.frequency.exponentialRampToValueAtTime(t,s+n),a.gain.setValueAtTime(i,s),a.gain.exponentialRampToValueAtTime(.001,s+n),r.connect(a).connect(Nt),r.start(s),r.stop(s+n)},Wn=(i,e,t,n,s,r="bandpass")=>{let a=Fe.currentTime,l=Fe.createBufferSource(),c=Fe.createBiquadFilter(),h=Fe.createGain();l.buffer=xs,c.type=r,c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(t,a+n),h.gain.setValueAtTime(s,a),h.gain.exponentialRampToValueAtTime(.001,a+n),l.connect(c).connect(h).connect(i),l.start(a,Math.random()*2),l.stop(a+n)},Gg=()=>{let e=Fe.createBuffer(1,8192,Fe.sampleRate),t=e.getChannelData(0),n=0;for(let s=0;s<12;s++){let r=(s+Ee(-.05,.05))/12*8192,a=[1,.72,.9,.68,.95,.75,1,.66,.86,.74,.93,.7][s];for(let l=0;l<8192*.3;l++){let c=l/682.6666666666666;t[Math.floor(r+l+8192)%8192]+=a*(Math.exp(-c*2.4)*Math.sin(c*5.6+Math.exp(-c*4)*2.5)+.3*Math.exp(-c*5)*(Math.random()*2-1))}}for(let s of t)n=Math.max(n,Math.abs(s));for(let s=0;s<8192;s++)t[s]/=n;return e},qe={get tap(){return{X:Fe,out:Nt,end:Fe&&qe.last}},async start(){if(Fe)return Fe.resume();Fe=new AudioContext;let i=Fe.createDynamicsCompressor(),e=Fe.createDynamicsCompressor(),t=Fe.createGain();i.threshold.value=-12,i.ratio.value=2.5,i.attack.value=.012,i.release.value=.18,e.threshold.value=-5,e.knee.value=0,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,t.gain.value=.72,Nt=Fe.createGain(),Nt.gain.value=.9,Nt.connect(i).connect(e).connect(t).connect(Fe.destination),qe.last=t;let n=(c,h,d,u=0)=>{let o=Math.floor(Fe.sampleRate*c),v=Fe.createBuffer(2,o,Fe.sampleRate),_=Fe.createConvolver(),y=Fe.createGain();for(let m of[0,1]){let p=v.getChannelData(m),M=0;for(let E=0;E<o;E++){let g=E/o;M+=(Math.random()*2-1-M)*(1-h*(.4+g*.6)),p[E]=E<u*Fe.sampleRate?0:M*(1-g)**3}}return _.buffer=v,y.gain.value=d,y.connect(_).connect(Nt),y};Yr=n(.22,.35,.5),Qo=n(2.6,.93,1.1,.05),Zr=Fe.createGain(),Zr.connect(e),xs=Fe.createBuffer(1,Fe.sampleRate*3,Fe.sampleRate);let s=xs.getChannelData(0);for(let c=0;c<s.length;c++)s[c]=Math.random()*2-1;vs=Fe.createGain(),vs.connect(Nt),Tc=Ci(xs,0,0,0),Tc.f.value=90,Gn=(c,h,d,u="sine",o=0,v=Nt,_)=>{let y=Fe.currentTime+o,m=Fe.createOscillator(),p=Fe.createGain();m.type=u,m.frequency.setValueAtTime(c,y),_&&m.frequency.exponentialRampToValueAtTime(_,y+h),p.gain.setValueAtTime(1e-4,y),p.gain.linearRampToValueAtTime(d,y+.004),p.gain.exponentialRampToValueAtTime(1e-4,y+h),m.connect(p).connect(v),m.start(y),m.stop(y+h+.02)},Ac=Ci(xs,0,0,0);let r=Fe.createWaveShaper(),a=new Float32Array(257);for(let c=0;c<257;c++)a[c]=Math.tanh((c/128-1)*1.8);r.curve=a;let l=Fe.createGain();l.gain.value=.55,r.connect(l).connect(vs),el=Ci(Gg(),0,0,0,r);for(let[c,h]of Vg)h.then(d=>d&&Fe.decodeAudioData(d.slice(0)).then(u=>{fi[c]=u,c==="cabin"&&(Ec=Ci(u,.1,9.1,0,vs)),c==="engine"&&(qe.rec=Ci(u,.1,6.9,0,vs)),c==="fire"&&(Uh=Ci(u,.1,6.1,0))},()=>{}))},ears(i,e){if(!Fe)return;let t=Fe.listener;t.forwardX?(t.forwardX.value=i.x,t.forwardY.value=i.y,t.forwardZ.value=i.z,t.upX.value=e.x,t.upY.value=e.y,t.upZ.value=e.z):t.setOrientation(i.x,i.y,i.z,e.x,e.y,e.z)},fly(i,e,t,n,s,r=1){if(!Fe)return;let a=Fe.currentTime,l=.12;if(el.r.setTargetAtTime((1500+i*1500)/120*8192/Fe.sampleRate,a,l),el.g.setTargetAtTime(r*(.055+e*.085),a,l),el.f.setTargetAtTime(700+e*2600+i*700,a,l),qe.rec?.g.setTargetAtTime(r*(.055+e*.055),a,l),qe.rec?.f.setTargetAtTime(2500+e*5e3,a,l),qe.rec?.r.setTargetAtTime(.72+i*.42,a,l),Ec?.g.setTargetAtTime(r*.13,a,l),Ec?.r.setTargetAtTime(.8+i*.35,a,l),Ac.g.setTargetAtTime(r*Ie((t-60)/160)**1.6*.1+r*Ie(Math.abs(n)-1.5,0,5)*.03,a,.1),Ac.f.setTargetAtTime(420+t*9,a,.1),Uh?.g.setTargetAtTime(s*.22,a,.2),r===1&&Math.abs(n)>3.4&&a>Nh){Nh=a+Ee(.35,1.1);let c=Ee(95,210);Gn(c,Ee(.12,.3),.05,"sawtooth",0,Yr,c*Ee(.8,1.3))}},air(i,e){if(!Fe)return;let t=Fe.currentTime;if(Tc?.g.setTargetAtTime(i*1.5,t,.05),e&&t>Dh){Dh=t+.85;for(let n of[0,.16])Gn(720,.1,.05,"square",n)}},others(i){if(!Fe||!fi.engine)return;for(;jo.length<3;){let t=Fe.createPanner();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=38,t.rolloffFactor=1.25,t.connect(Nt);let n=Ci(fi.engine,.1+jo.length*.4,6.9,0,t);jo.push({n:t,l:n})}let e=Fe.currentTime;jo.forEach(({n:t,l:n},s)=>{let r=i[s];if(n.g.setTargetAtTime(r?.75:0,e,.15),!r)return;let a=Math.hypot(r.p.x,r.p.y,r.p.z)||1;t.positionX.setTargetAtTime(r.p.x,e,.03),t.positionY.setTargetAtTime(r.p.y,e,.03),t.positionZ.setTargetAtTime(r.p.z,e,.03);let l=-(r.v.x*r.p.x+r.v.y*r.p.y+r.v.z*r.p.z)/a;n.r.setTargetAtTime((r.big?.82:1.15)*Ie(340/(340-Ie(l,-220,220)),.6,2.2),e,.06),n.f.setTargetAtTime(Ie(7e3-a*12,700,7e3),e,.1)})},guns(i){if(!(!Fe||!fi.gun)){if(i&&!rr)rr=[[1.12,1],[1.27,.8],[.81,.9]].map(([e,t],n)=>{let s=Fe.createBiquadFilter();s.type="highshelf",s.frequency.value=2600,s.gain.value=n===2?0:11,s.connect(Nt);let r=Ci(fi.gun,.0035,.4575,0,s);return r.g.setValueAtTime(t*.92,Fe.currentTime),r.r.value=e,r.f.value=n===2?1500:15e3,r}),Zi("gun",.9,1,Yr,0,0,.3),Ji(1.1,120,42,.16);else if(!i&&rr){for(let e of rr)e.g.setTargetAtTime(0,Fe.currentTime,.012),setTimeout(()=>e.stop(),120);rr=null,Zi("guntail",1.3,1),Zi("guntail",.7,.8,Qo);for(let e=0;e<5;e++)Gn(Ee(2600,5200),.07,.022,"triangle",.08+e*Ee(.03,.07),Yr)}rr?vs.gain.setTargetAtTime(.35,Fe.currentTime,.03):vs.gain.setTargetAtTime(1,Fe.currentTime,.3)}},knock(){Fe&&(Ji(.85,130,48,.06),Wn(Yr,5200,1800,.03,.5))},bite(){Fe&&(Gn(1500,.035,.13,"triangle",0,Nt,700),Wn(Nt,5200,2600,.03,.28))},down(){Fe&&(Ji(1.2,105,24,.7),Gn(392,.5,.05,"triangle",.05),Gn(587,.8,.05,"triangle",.16))},switch(i=!0){Fe&&(Wn(Nt,i?4200:3e3,1500,.022,.5),Gn(i?340:260,.045,.12,"square",.004,Nt,120))},hover(){Fe&&Wn(Nt,3e3,2200,.014,.13)},slow(){Fe&&(Gn(150,1.1,.16,"sine",0,Nt,38),Wn(Nt,900,120,.9,.25,"lowpass"))},train(i,e=0){if(!Fe||!xs)return;if(!di){let n=Fe.createPanner();n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=55,n.rolloffFactor=1.3,n.connect(Nt),di={n,l:Ci(xs,0,0,0,n)},di.l.f.value=900}let t=Fe.currentTime;if(!i||Math.hypot(i.x,i.y,i.z)>1500)return void di.l.g.setTargetAtTime(0,t,.2);di.n.positionX.setTargetAtTime(i.x,t,.03),di.n.positionY.setTargetAtTime(i.y,t,.03),di.n.positionZ.setTargetAtTime(i.z,t,.03),t>Lh&&(Lh=t+Ie(3.2/Math.max(e,1),.16,1),di.l.g.cancelScheduledValues(t),di.l.g.setTargetAtTime(1.5,t,.012),di.l.g.setTargetAtTime(.22,t+.06,.05))},whistle(i){if(!Fe)return;let e=ar(i.clone().setLength(Math.min(i.length(),260)),120);for(let[t,n]of[[0,.5],[.75,1.5]])for(let s of[415,523,622])Gn(s,n,.22,"triangle",t,e,s*.97),Gn(s*2,n,.05,"sine",t,e,s*1.94)},steam(i){Fe&&Wn(ar(i,90),5200,2400,1.8,1.1,"highpass")},bomb(i){Fe&&(Ji(.9,90,40,.15),Gn(1750,Ie(i,.8,6),.07,"sine",.1,Nt,520))},hit(i){if(!Fe)return;let e=ar(i,90);Wn(e,3400,1300,.07,.7)},clang(i=1){if(Fe){Wn(Nt,2600,500,.16,.9*i),Ji(.8*i,160,60,.16);for(let e of[830,1270,2110]){let t=Fe.currentTime,n=Fe.createOscillator(),s=Fe.createGain();n.type="triangle",n.frequency.value=e*Ee(.9,1.1),s.gain.setValueAtTime(.1*i,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(s).connect(Nt),n.start(t),n.stop(t+.3)}}},whizz(i){Fe&&Wn(ar(i,6),2600,700,.16,.8)},rocket(){Fe&&(Zi("rocket",1.9,.8),Zi("rocket",.8,.6,Qo),Ji(1.2,150,36,.35),Wn(Nt,1800,260,.9,.7,"lowpass"),Ji(.7,90,34,.3))},boom(i,e=1){if(!Fe)return;let t=Math.hypot(i.x,i.y,i.z),n=Ie(9e3-t*6,700,9e3),s=ar(i,130*e);setTimeout(()=>{Zi(t<500?"boom3":"boom1",1.9*e,Ee(.72,.92),s,n),Zi("boom2",1.5,Ee(.9,1.15),s,n);let r=Fe.createGain();r.gain.value=Ie(1.1-t/1100,.15,1),r.connect(Qo),Zi("boom1",.8*e,Ee(.6,.75),r),t<260&&Wn(s,7e3,900,.12,1.6*e,"highpass"),t<450&&Ji((1-t/450)*1.2,62,22,.8)},Math.min(900,t/700*1e3))},pass(i){if(!Fe||!fi.engine)return;let e=ar(i,45),t=Fe.createBufferSource(),n=Fe.createGain(),s=Fe.currentTime;t.buffer=fi.engine,t.playbackRate.setValueAtTime(1.75,s),t.playbackRate.exponentialRampToValueAtTime(1.05,s+.8),n.gain.setValueAtTime(.01,s),n.gain.linearRampToValueAtTime(2.2,s+.3),n.gain.exponentialRampToValueAtTime(.001,s+1.7),t.connect(n).connect(e),t.start(s,.5),t.stop(s+1.8)},say(i,e){if(!Fe||!fi["radio/"+i])return;let t=Fe.currentTime;if(t<Fh&&!e)return;try{e&&Oh?.stop()}catch{}let n=fi["radio/"+i],s=Fe.createBufferSource();s.buffer=n,s.connect(Zr),Zr.gain.value=1,Wn(Zr,2400,1900,.05,.35),s.start(t+.05),Fh=t+n.duration+1.2,Oh=s,Nt.gain.setTargetAtTime(.62,t,.05),Nt.gain.setTargetAtTime(.9,t+n.duration,.2)},beep(i=880,e=.09,t=.16){if(!Fe)return;let n=Fe.currentTime,s=Fe.createOscillator(),r=Fe.createGain();s.frequency.value=i,r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(r).connect(Nt),s.start(n),s.stop(n+e)},quiet(){Fe?.suspend()},loud(){Fe?.resume()}};var Bh=ue(0,1,0),zh={loco:"loco",tiger:"tiger",bomb:"bomb",box:"cars",fuel:"cars",flat:"cars",flak:"cars",gun:"cars"};async function Hh(i){await Jo("train.bin");let e={};await Promise.all(["loco","tiger","bomb","cars"].map(async l=>{e[l]=await wn(l+".webp")}));let t="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=dm; vS=0.;",n={},s=new ct,r=ue(1,1,1),a=ue();for(let l in zh)n[l]=(["loco","tiger","gun","bomb"].includes(l)?["","_low"]:[""]).map(c=>{let h=Ei(l+c,!0),d=12,u={};for(let v of["r0","r1","r2","dm"])u[v]=new tn(new Float32Array(d*4),4),u[v].setUsage(Nn),h.setAttribute(v,u[v]);h.instanceCount=0;let o=new st(h,Tt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",t,$o(!1),{side:It,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm;",def:"uniform sampler2D uA;",u:{uA:{value:e[zh[l]]}}}));return o.frustumCulled=!1,o.renderOrder=-6,o.visible=!1,i.add(o),{g:h,t:u,m:o,n:0,N:d}});return{begin(){for(let l in n)for(let c of n[l])c.n=0},put(l,c,h,d,u={}){a.copy(c).sub(d);let o=a.length(),v=n[l],_=v[o<(Yt?230:480)?0:v.length-1];if(_.n>=_.N)return;s.compose(a,h,r);let y=s.elements,m=_.n++;_.t.r0.setXYZW(m,y[0],y[4],y[8],y[12]),_.t.r1.setXYZW(m,y[1],y[5],y[9],y[13]),_.t.r2.setXYZW(m,y[2],y[6],y[10],y[14]),_.t.dm.setXYZW(m,0,u.soot||0,u.flash||0,0)},end(){for(let l in n)for(let c of n[l])if(c.g.instanceCount=c.n,c.m.visible=c.n>0,c.n)for(let h in c.t)c.t[h].needsUpdate=!0}}}var kh={loco:120,flak:30,box:38,fuel:22,flat:48},Wg={L:"loco",F:"flak",B:"box",T:"fuel",P:"flat"},Cc=6400;function Vh(i){let{G:e,me:t,fx:n,on:s,W:r,L:a,shake:l,after:c,shoot:h,fires:d}=i,u=ue(),o=ue(),v=ue(),_=ue(),y=new bt,m=new ct,p=null,M=null,E=[],g=null,T=!1,b=!1,f=0,A=0,D=0,P=0,V=()=>W.cars,k=C=>C.state==="fly",F=C=>_t[C.k].len/2,q=C=>{let H=F(C)*.62;p.spot(C.s+H,u),p.spot(C.s-H,o),C.p.copy(u).add(o).multiplyScalar(.5),C.fw.copy(u).sub(o).normalize(),m.lookAt(o.set(0,0,0),C.fw,Bh),C.q.setFromRotationMatrix(m),C.v>1&&C.q.multiply(y.setFromAxisAngle(o.set(0,0,1),Math.sin(e.t*3.1+C.i*1.7)*.006)),C.qi.copy(C.q).invert(),C.v2.copy(C.fw).multiplyScalar(C.v)},W={cars:[],get R(){return p},get ready(){return!!p},wrecks:()=>E,equip(C,H){p=C,M=H},get stock(){return M},get head(){return W.cars[0]},get tail(){return W.cars[W.cars.length-1]},dir(C){let H=W.cars.find(k)||W.cars[0];return C.copy(H.fw).setY(0).normalize()},start(){n.clear(),E=[],g=null,T=b=!1,f=0,P=0,p.clean();let C=[...a().cars].map($=>Wg[$]),H=p.end-Cc;return W.cars=C.map(($,G)=>{G&&(H-=F({k:C[G-1]})+F({k:$})+.35);let he={k:$,i:G,s:H,v:a().rail,car:!0,big:!0,p:ue(),v2:ue(),fw:ue(),q:new bt,qi:new bt,aimq:new bt,state:"fly",wound:0,flash:0,soot:0,gun:Ee(2,4),burst:0,seed:Ee(0,9),free:!1};return q(he),he}),e.togo=Cc,W.cars},nearest(C){let H=null,$=1e9;for(let G of W.cars)if(k(G)){let he=G.p.distanceTo(C);he<$&&($=he,H=G)}return H&&{f:H,r:$}},dist(C,H){u.copy(H).sub(C.p).applyQuaternion(C.qi);let $=F(C);return u.z-=Ie(u.z,-$,$),u.y-=Ie(u.y,0,4),u.length()},hurt(C,H,$){k(C)&&(C.flash=.5,C.wound+=H/(kh[C.k]*a().tough),C.soot=Ie(C.wound*.8),C.wound>.45&&!C.burning&&(C.burning=!0,e.score+=100,C.k==="loco"&&qe.steam?.(u.copy(C.p).sub(t.p))),C.wound>=1&&W.kill(C))},kill(C){if(!k(C))return;C.state="gone",C.burst=0,e.left--,e.kills++,e.down++,e.run=e.t-(e.lastKill??-99)<9?(e.run||1)+1:1,e.lastKill=e.t,e.score+={loco:2500,fuel:1e3,box:800,flat:1200,flak:1e3}[C.k]*Math.min(e.run,5),qe.down(),s.pulse(.9,160);let H=C.p.distanceTo(t.p),$=o.copy(C.p).add(ue(0,3,0)).clone(),G=C.v2.clone().multiplyScalar(.5),he={fuel:3,box:2.5,loco:2.4,flat:1.7,flak:1.5}[C.k];if(H<700&&(C.k==="fuel"||C.k==="loco"||!e.left)&&(e.slow=Math.max(e.slow||0,e.left?.55:1.6)),n.boom($,G,he),qe.boom(u.copy($).sub(t.p),C.k==="flak"?1.1:1.7),l($,420),p.hole(C.p,6+he*2.4),d.push({p:C.p.clone(),t:70,n:0,k:C.k==="fuel"?1.5:.85}),C.k==="fuel")for(let Y=0;Y<4;Y++){let ee=$.clone().addScaledVector(C.fw,Ee(-9,9)).add(ue(Ee(-5,5),Ee(3,14),Ee(-5,5)));c(.12+Y*.13,()=>n.boom(ee,ue(0,9,0),Ee(1.3,2.1)))}if(C.k==="box")for(let Y=0;Y<5;Y++)c(.2+Y*Ee(.16,.3),()=>{let ee=C.p.clone().add(ue(Ee(-7,7),Ee(2,10),Ee(-7,7)));n.boom(ee,ue(0,6,0),Ee(.5,.95)),qe.boom(u.copy(ee).sub(t.p),.7),n.spark(ee,ue(0,20,0),8)});if(C.k==="loco")for(let Y=0;Y<16;Y++)n.puff($,ue(Ee(-14,14),Ee(12,34),Ee(-14,14)),4,Ee(22,40),Ee(3,7),{c:[.62,.64,.66],a:.75,drag:1.1});let Re=(Y,ee,we=0)=>{let O=Math.random()<.5?-1:1;E.push({k:Y,p:C.p.clone().add(ue(0,we,0)),q:C.q.clone(),v:C.v2.clone().multiplyScalar(.8).add(ue(-C.fw.z,0,C.fw.x).multiplyScalar(O*Ee(2,6))).add(ue(0,ee,0)),ax:C.fw.clone(),w:O*Ee(.8,2),rest:!1,h:Y==="gun"||Y==="tiger"?.3:1.1,t:0})};Re(C.k,C.k==="loco"?3.5:Ee(8,14)),C.k==="flat"&&Re("tiger",Ee(9,14),1.6),C.k==="flak"&&Re("gun",Ee(14,20),1.6);let ce={fuel:.7,box:.5,loco:.25,flat:.15,flak:.2}[C.k];for(let Y of W.cars)if(k(Y)&&Math.abs(Y.i-C.i)<=1){let ee=Math.min(ce*(Y.k==="loco"?.4:1),C.k==="fuel"?1:.92-Y.wound)*kh[Y.k]*a().tough;ee>0&&c(.28,()=>W.hurt(Y,ee,C.p))}let Z=W.cars[C.i+1];Z&&(Z.free=!0),C.k==="loco"?(e.stopped=!0,g&&(n.drop(g),g=null),s.shout(e.left?"\u05D4\u05E7\u05D8\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3! \u05D4\u05E8\u05DB\u05D1\u05EA \u05E0\u05E2\u05E6\u05E8\u05EA":"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!",2.4,"#ffd45e"),qe.say("t_loco",!0)):(s.shout(e.left?{fuel:"\u05DE\u05DB\u05DC\u05D9\u05EA \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D4!",box:"\u05E7\u05E8\u05D5\u05DF \u05EA\u05D7\u05DE\u05D5\u05E9\u05EA \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!",flat:"\u05D8\u05E0\u05E7 \u05D4\u05D5\u05E9\u05DE\u05D3!",flak:"\u05EA\u05D5\u05EA\u05D7 \u05E0\u05F4\u05DE \u05D4\u05D5\u05E9\u05DE\u05D3!"}[C.k]+` \u05E0\u05E9\u05D0\u05E8\u05D5 ${e.left}`:"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!",1.9,"#ffd45e"),e.left===1?qe.say("t_last",!0):e.left&&qe.say(C.k==="fuel"?"t_fuel":C.k==="flak"?"t_flak":f++%2?"t_hit2":"t_hit1")),e.run>1&&e.left&&c(.7,()=>s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][e.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.2,"#ff8a4a"))},update(C,H){D-=C;let $=W.cars[0];for(let G of W.cars){if(!k(G))continue;G.flash=Math.max(0,G.flash-C*5);let he=W.cars[G.i-1];G.i?!G.free&&k(he)?(G.s=he.s-F(he)-F(G)-.35,G.v=he.v):(G.v=Math.max(0,G.v-C*3.6),G.s+=G.v*C,G.v>2&&Math.random()<C*14&&n.puff(o.copy(G.p).add(ue(Ee(-1.5,1.5),.3,Ee(-3,3))),ue(Ee(-3,3),Ee(2,6),Ee(-3,3)),.35,.1,.3,{kind:3,c:[1,.6,.2],a:.8})):(G.v+=Ie(a().rail-G.v,-C*4,C*1.5),G.s+=G.v*C),(G.v||G.dirty!==!1)&&(q(G),G.dirty=G.v>0),G.burning&&Math.random()<C*16&&(o.set(Ee(-1,1),3.2,Ee(-4,4)).applyQuaternion(G.q).add(G.p),n.puff(o,u.set(0,Ee(3,6),0).addScaledVector(G.v2,.7),1.6,4.5,Ee(.35,.6),{kind:1,a:1,drag:.3}),Math.random()<.4&&n.puff(o,u.set(1,6,0).addScaledVector(G.v2,.5),2,12,3.5,{a:.55})),G.k==="flak"&&K(G,C,H)}if($&&k($)){if(o.set(0,5.2,-9.9).applyQuaternion($.q).add($.p),!g&&(g=n.trail({w0:2.6,w1:50,life:28,a:1,c:[.04,.04,.043],gap:13}),g))for(let G=30;G>0;G--){let he=G*13/Math.max($.v,5);p.spot($.s+9.9-G*13,u),u.y+=7+he*4.6,n.lay(g,u),g.k[0].t=he}if(g){for(let G of g.k)G.p.y+=C*4.6,G.p.x+=C*.8;u.copy(o).y+=2+Math.sin(e.t*9)*.25,n.lay(g,u,.85+.15*Math.sin(e.t*9))}if((A-=C)<0){A=.22,n.puff(o,u.set(Ee(-1,1),11,Ee(-1,1)).addScaledVector($.v2,.8),.9,Ee(6,9),1.9,{c:[.16,.16,.165],a:.6,drag:1.2});for(let G of[-1,1])Math.random()<.5&&n.puff(o.set(G*1.9,.9,-8).applyQuaternion($.q).add($.p),u.set(G*5,.8,0).applyQuaternion($.q).addScaledVector($.v2,.9),.5,3,.8,{c:[.7,.72,.74],a:.4,drag:1.6})}e.togo=Math.max(0,p.end-$.s)}if(e.mode==="fly"&&!e.closing&&(!T&&!e.stopped&&e.togo<Cc/2&&(T=!0,qe.say("t_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05EA\u05D7\u05E0\u05D4",1.8)),!b&&!e.stopped&&e.togo<1300&&(b=!0,qe.say("t_near",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DB\u05DE\u05E2\u05D8 \u05D1\u05EA\u05D7\u05E0\u05D4!",2.2,"#ff9a7a"),qe.whistle?.(u.copy($.p).sub(t.p))),!e.stopped&&e.togo<=5?(qe.say("t_lose",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D2\u05D9\u05E2\u05D4 \u05DC\u05EA\u05D7\u05E0\u05D4",3,"#ff9a7a"),i.finish(!1)):e.left<=0&&i.finish(!0)),H&&D<0){for(let G of W.cars)if(k(G)&&(u.copy(t.p).sub(G.p),u.y<17&&Math.hypot(u.x,u.z)<12)){D=9,e.score+=300,e.shake=Math.max(e.shake,.35),s.pulse(.8,180),s.shout("\u05DE\u05E2\u05D1\u05E8 \u05E0\u05DE\u05D5\u05DA! +300",1.2,"#7dffb0");break}}for(let G of E){if(G.t+=C,G.rest)continue;G.v.y-=9.8*1.3*C,G.p.addScaledVector(G.v,C),G.q.premultiply(y.setFromAxisAngle(G.ax,G.w*C));let he=r.h(G.p.x,G.p.z)+G.h;G.p.y<he?(G.p.y=he,G.v.y<-5?(n.puff(G.p,ue(0,6,0),5,17,2.6,{c:[.24,.19,.14],a:.55}),G.v.y*=-.22,G.w*=.5):(G.v.y=0,G.w*=Math.exp(-C*5)),G.v.x*=Math.exp(-C*2.4),G.v.z*=Math.exp(-C*2.4),G.v.lengthSq()<.4&&G.t>2&&(G.rest=!0)):Math.random()<C*14&&n.puff(G.p,u.copy(G.v).multiplyScalar(.6),1.4,5,.5,{kind:1,a:.9})}},draw(C){if(p){if(p.begin(),M.begin(),W.cars.length)for(let H of W.cars){if(!k(H))continue;M.put(H.k,H.p,H.q,C,H),H.k==="flat"&&M.put("tiger",u.set(0,1.55,0).applyQuaternion(H.q).add(H.p),H.q,C,H),H.k==="flak"&&M.put("gun",u.set(0,1.5,0).applyQuaternion(H.q).add(H.p),H.aimq,C,H);let $=Math.atan2(H.fw.x,H.fw.z);_.copy(H.p),_.y-=.18,_.x+=1.6,_.z-=1.15,p.shadow(_,$,3.3,F(H)+.3,.62)}for(let H of E)M.put(H.k,H.p,H.q,C,{soot:1})}},last(){M?.end()},hide(){M&&(M.begin(),M.end())}},K=(C,H,$)=>{u.copy(t.p).sub(C.p);let G=u.length(),he=Math.atan2(-u.x,-u.z);if(y.setFromAxisAngle(Bh,he),C.aimq.slerp(y,qt(H,3.2)),C.gun-=H,C.flash>0&&(C.gun=Math.max(C.gun,1.6),C.burst=0),!$||e.calm>0||G>950||G<90||C.gun>0)return;if(!C.burst){if(e.guns>=(e.level>1?2:1)||e.rest>0)return;C.burst=Math.round(Ee(8,13))}e.guns++,C.gun=.075,--C.burst<=0&&(C.burst=0,C.gun=Ee(3,6),e.rest=[2.2,1.5,.8][e.level]);let Re=C.burst%2?1:-1;if(v.set(Re*.62,3.9+(C.burst%4>1?.4:0),-2.2).applyQuaternion(C.aimq).add(C.p),h(v,C.v2,640,a().aim*1.5,.55,"flak"),C.burst===1&&G<800&&t.p.y-C.p.y>90){o.copy(t.p).addScaledVector(t.vel,1.1).add(_.randomDirection().multiplyScalar(75));let ce=o.clone();c(.8,()=>n.flak(ce))}};return W}var Ht=ue(0,1,0),or=Math.PI/180,Pc=2250,_s=18370,tl=ue(12442,0,13517).normalize(),Vt=tl.clone(),Pi=ue(),ys=new bt,Gh=830,Jr=i=>{Vt.copy(i),Pi.crossVectors(Vt,Ht).normalize(),ys.setFromAxisAngle(Ht,Math.atan2(-Vt.x,-Vt.z))};Jr(tl);var Ms=[{name:"\u05E7\u05DC",n:6,waves:4,pair:1,aim:3.4,hurt:.55,lives:4,help:5,need:[44,12],slow:66,cars:"LFBTPBBFPT",rail:15,tough:.75},{name:"\u05E8\u05D2\u05D9\u05DC",n:8,waves:4,pair:2,aim:2.5,hurt:.9,lives:3,help:4,need:[58,16],slow:72,cars:"LFBTPBFPBTBPBF",rail:17,tough:1},{name:"\u05E7\u05E9\u05D4",n:9,waves:5,pair:2,aim:2.1,hurt:1,lives:3,help:2.8,need:[76,21],slow:77,cars:"LFBTPBFPBTPFBBTPF",rail:20,tough:1.25}],qg=[[0,0,0],[-42,-5,36],[42,6,40],[-96,14,84],[96,-12,78],[-140,9,126],[140,-6,122],[-54,22,118],[54,-20,124]];function Wh(i,e,t,n){let s=ue(),r=ue(),a=ue(),l=ue(),c=new bt,h=new bt,d=new ct,u={p:ue(),q:ys.clone(),v:130,vel:ue(),roll:0,pit:0,yaw:0,thr:.75,pull:1,bank:0},o={mission:1,bombs:2,mode:"menu",kind:"p51",level:1,t:0,hull:100,heat:0,jam:0,rockets:6,lives:3,kills:0,down:0,left:0,togo:_s,foes:[],score:0,shots:0,hits:0,mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,calm:0},v=[],_=[],y=[],m=[],p=[],M=0,E=0,g=0,T=0,b=0,f=ue(),A=[],D,P,V=0,k=0,F=null,q=()=>o.mission===2,W=()=>Ms[o.level],K=()=>_t[o.kind],C=(x,w)=>A.push([x,w]),H=(x,w)=>w.set(0,0,-1).applyQuaternion(x),$=()=>{v=[],_=[],y=[],o.drop=null,o.stopped=!1,o.bombLoad=0,m=[],p.length=0,A=[],t.clear(),F=null,o.tips=null,o.slow=0,o.run=0,o.lastKill=-99,o.lever=0,Object.assign(o,{falling:0,rest:4,foes:[],mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,heat:0,jam:0})},G=(x=1e3)=>{q()?(Jr(be.dir(s)),f.copy((be.nearest(u.p)?.f||be.head).p),u.p.copy(f).addScaledVector(Vt,-1250).addScaledVector(Pi,-620).addScaledVector(Ht,250)):u.p.copy(f).addScaledVector(Vt,-x).addScaledVector(Ht,95),u.q.copy(ys),q()&&(d.lookAt(u.p,s.copy(f).add(ue(0,30,0)),Ht),u.q.setFromRotationMatrix(d)),u.v=150,u.roll=u.pit=u.yaw=0,o.hull=K().hull,o.rockets=q()?Math.min(4,K().rockets):K().rockets,o.bombs=2,o.heat=0,o.calm=3,F&&(t.drop(F),F=null)},he=x=>{let w=x>2&&x<7?"ju":"he",N=qg[x];return{k:w,big:!0,slot:N,p:ue(),v:ue(),q:ys.clone(),qi:new bt,hp:{body:120,e0:27,e1:27,w0:62,w1:62},dead:[!1,!1],burn:[0,0],soot:0,flash:0,broken:0,seed:Ee(0,9),gun:Ee(1,4),trails:[null,null],state:"fly"}},Re=(x,w)=>({k:x,big:!1,p:ue().copy(u.p).setY(Math.max(u.p.y,i.h(u.p.x,u.p.z)+260)).addScaledVector(Vt,1500+w*120).addScaledVector(Pi,(w?1:-1)*190).addScaledVector(Ht,130),v:Vt.clone().multiplyScalar(-1),sp:150,q:new bt().setFromAxisAngle(Ht,Math.atan2(Vt.x,Vt.z)),qi:new bt,hp:{body:_t[x].hp,wing:20},dead:[!1],burn:[0],soot:0,flash:0,broken:0,seed:Ee(0,9),gun:0,trails:[null],state:"come",st:0,side:w?1:-1,bank:0}),ce=()=>{if($(),be.R?.show(q()),q())return Z();Jr(tl),be.hide(),T=0,b=6,D=P=!1,k=0,f.copy(Ri).addScaledVector(Vt,-_s).setY(Pc),Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,togo:_s,lives:W().lives,won:!1,planes:1}),o.foes=Array.from({length:W().n},(x,w)=>he(w)),o.left=o.all=W().n,G(),rt(),tt.n=0,C(1.2,()=>{qe.say("start",!0),n.shout("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05EA \u05DB\u05D5\u05DC\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D2\u05E9\u05E8!",3.6)})},Z=()=>{T=0,b=24,Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:W().lives,won:!1,planes:1}),o.foes=[...be.start()],o.left=o.all=o.foes.length,G(),o.calm=5,rt(),tt.n=0,C(1.2,()=>{qe.say("t_start",!0),n.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05D5\u05EA\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05EA\u05D7\u05E0\u05D4!",3.6),qe.whistle?.(s.copy(be.head.p).sub(u.p))})},Y=()=>{$(),be.R?.show(!1),be.hide(),Jr(tl),f.copy(Ri).addScaledVector(Vt,-_s).setY(Pc),o.mode="menu",G(1500)},ee=()=>{let x=["kill1","kill2","kill3"][k++%3];qe.say(x)},we=(x,w)=>{if(!(x.state==="fall"||x.state==="gone")){if(x.how=w,o.down+=x.big?1:0,o.kills++,o.run=o.t-(o.lastKill??-99)<11?(o.run||1)+1:1,o.lastKill=o.t,o.score+=(x.big?1e3:600)*o.run,qe.down(),o.left===1&&x.big?o.slow=1.5:x.p.distanceTo(u.p)<320&&w!=="fall"&&(o.slow=Math.max(o.slow||0,.5)),x.big?(o.left--,n.shout(o.left?`\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC! \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.left}`:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5!",2.2,"#ffd45e"),o.left===1?qe.say("last",!0):o.left&&(w==="wing"?qe.say("wing"):ee())):(n.shout("\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.6,"#ffd45e"),qe.say("fighter")),o.run>1&&o.left&&C(.75,()=>n.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][o.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.3,"#ff8a4a")),n.pulse(.7,120),w==="blow"){t.boom(x.p,x.v2||x.v,x.big?2.1:1.1),qe.boom(s.copy(x.p).sub(u.p),x.big?1.5:1),ne(x.p,x.big?260:140);for(let N of[1,2])m.push(O(x,N,26));if(x.state="gone",x.big)for(let N of o.foes)N!==x&&N.big&&N.state==="fly"&&N.p.distanceTo(x.p)<34&&me(N,"body",16,N.p);x.trails.forEach(N=>t.drop(N));return}if(x.state="fall",x.ft=0,x.big)for(let N=0,j=2+Math.floor(Ee(0,3));N<j;N++)C(.7+N*.55+Ee(0,.4),()=>{x.state==="fall"&&t.jump(l.set(0,-1.5,1).applyQuaternion(x.q).add(x.p),x.vel)});if(x.spin=ue(Ee(-.25,-.12),Ee(-.2,.2),Ee(.3,.9)*(Math.random()<.5?-1:1)),w==="wing"){let N=x.broken===1?1:2;m.push(O(x,N,9)),x.spin.z=(N===1?1:-1)*Ee(2.2,3.4),x.spin.x=-.35,t.boom(a.set((N===1?-1:1)*_t[x.k].span*.45,0,_t[x.k].eng[0][2]+2).applyQuaternion(x.q).add(x.p),x.v2||x.v,.75),qe.boom(s.copy(x.p).sub(u.p),.9)}x.vel=(x.v2||x.v).clone(),x.trails[0]||(x.trails[0]=t.trail({w0:x.big?1.3:.8,w1:x.big?17:10,life:13,a:.85}))}},O=(x,w,N)=>({k:x.k,p:x.p.clone(),q:x.q.clone(),v:(x.v2||x.v).clone().multiplyScalar(.75).add(ue((w===1?-1:1)*N,Ee(4,12),0).applyQuaternion(x.q)),a:ue().randomDirection(),w:Ee(2,5),only:w,t:9}),ne=(x,w)=>{let N=Ie(1-x.distanceTo(u.p)/w);o.shake=Math.max(o.shake,N),o.flash=Math.max(o.flash,N*1.4),N>.1&&n.pulse(N,200)},me=(x,w,N,j)=>{if(x.car)return be.hurt(x,N,j);if(x.flash=.5,x.state==="fall"){x.extra=(x.extra||0)+N,x.extra>(x.big?22:8)&&x.ft>.5&&(t.boom(x.p,x.vel,x.big?1.8:1),qe.boom(s.copy(x.p).sub(u.p),1.2),ne(x.p,200),o.score+=200,x.trails.forEach(X=>t.drop(X)),x.state="gone");return}let pe=N/W().need[x.big?0:1];if(x.wound=(x.wound||0)+pe,x.last=w,x.big){let X=w==="e1"||w==="w1"?1:w==="e0"||w==="w0"||Math.random()<.5?0:1;w[0]==="e"&&(x.eng=(x.eng||0)+pe),!x.trails[X]&&x.wound>.22&&!x.trails[1-X]&&(x.trails[X]=t.trail({w0:.7,w1:8,life:7,a:.55,c:[.3,.3,.3]})),!x.burn[0]&&!x.burn[1]&&(x.eng>.22||x.wound>.55)&&(x.dead[X]=!0,x.burn[X]=.01,x.soot=1,o.score+=150,t.boom(a.set(..._t[x.k].eng[X]).applyQuaternion(x.q).add(x.p),x.v2,.42),qe.boom(s.copy(x.p).sub(u.p),.55),t.drop(x.trails[X]),x.trails[X]=t.trail({w0:1,w1:13,life:10,a:.8}))}else!x.trails[0]&&x.wound>.3&&(x.trails[0]=t.trail({w0:.5,w1:6,life:5,a:.6,c:[.2,.2,.2]}),x.soot=.5);x.wound>=1&&Ce(x)},Ce=x=>{let w=x.last||"body";w[0]==="w"||Math.random()<.2?(x.broken=w==="w0"?1:w==="w1"?2:Math.random()<.5?1:2,we(x,"wing")):we(x,w==="body"&&Math.random()<.65?"blow":"fall")},Oe=(x,w,N,j)=>{s.copy(w).sub(x.p);let pe=_t[x.k].span+4+j;r.copy(N).sub(w);let X=r.length(),B=Ie(-s.dot(r)/(X*X));if(a.copy(s).addScaledVector(r,B).lengthSq()>pe*pe)return null;s.applyQuaternion(x.qi),r.applyQuaternion(x.qi);let Te=null,te=2;for(let He of _t[x.k].hits){let Le=0,ge=1;for(let Ke=0;Ke<3;Ke++){let at=s.getComponent(Ke)-He[Ke],Ot=r.getComponent(Ke),_n=He[Ke+3]+j;if(Math.abs(Ot)<1e-6){Math.abs(at)>_n&&(Le=9);continue}let yn=(-_n-at)/Ot,kt=(_n-at)/Ot;yn>kt&&([yn,kt]=[kt,yn]),Le=Math.max(Le,yn),ge=Math.min(ge,kt)}Le<=ge&&Le<te&&!(He[6]==="w0"&&x.broken===1)&&!(He[6]==="w1"&&x.broken===2)&&(te=Le,Te=He[6])}return Te&&[Te,te]},re=(x,w,N="")=>{o.calm>0||o.mode!=="fly"||o.falling||o.immune||(o.hull-=x*W().hurt,(o.by??={})[N]=(o.by[N]||0)+x*W().hurt,o.hurt=1,o.from=w,o.shake=Math.max(o.shake,.28),qe.clang(.6+x*.1),n.pulse(.8,70),Math.random()<.35&&n.hole(),o.hull<K().hull*.35&&!o.warned?(o.warned=!0,qe.say("smoke",!0),n.shout("\u05D4\u05DE\u05D8\u05D5\u05E1 \u05E2\u05E9\u05DF! \u05DC\u05D4\u05EA\u05E8\u05D7\u05E7 \u05E8\u05D2\u05E2",2,"#ff9a7a")):o.hull<K().hull*.8&&!o.told&&(o.told=!0,qe.say(q()?"t_hurt":"hurt")),o.hull<=0&&de())},de=()=>{o.falling=.01,qe.say("down",!0),n.shout("\u05E0\u05E4\u05D2\u05E2\u05EA!",2,"#ff8a6a"),t.boom(s.copy(u.p).addScaledVector(H(u.q,r),9).add(ue(0,-2,0)),u.vel,.6),qe.boom(ue(0,-2,-9),1.2),o.shake=1},Ue=()=>{if(o.falling=0,o.lives--,o.warned=o.told=!1,n.whole(),o.lives<=0){oe(!1,"\u05D0\u05D6\u05DC\u05D5 \u05D4\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD"),o.dark=1,G(1800);return}G(850),o.dark=1,o.calm=5,qe.say("again",!0),n.shout(`\u05DE\u05D8\u05D5\u05E1 \u05D7\u05D3\u05E9. \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.lives}`,2.4)},oe=(x,w="")=>{if(o.mode==="end"||o.closing)return;o.closing=!0,o.won=x,o.why=w;let N=()=>{o.closing=!1,o.mode="end",x&&(o.score+=Math.round(o.togo/1e3)*250+o.lives*500);let j="air-best-"+(q()?"t":"")+o.level;o.best=+(localStorage.getItem(j)||0),o.record=o.score>o.best,o.record&&localStorage.setItem(j,o.best=o.score),n.end()};x?(qe.say(q()?"t_win":"win",!0),C(5,N)):C(w?1.2:7,N)},Se=()=>{o.bombed=!0,qe.say("lose",!0),n.shout("\u05D4\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8",3,"#ff9a7a");let x=o.left;for(let w=0;w<4+x*3;w++)C(2.2+w*.28+Ee(0,.2),()=>{let N=Ri.clone().add(ue(Ee(-190,190),0,Ee(-190,190)));N.y=i.h(N.x,N.z)+6,t.boom(N,ue(),3.4),qe.boom(s.copy(N).sub(u.p),1.6),w%3===0&&p.push({p:N,t:50,n:0,k:2.4})});oe(!1)},Be=(x,w)=>{let N=x.slot,j=o.t*.5+x.seed;r.copy(f).addScaledVector(Pi,N[0]+Math.sin(j*.9)*2.5).addScaledVector(Ht,N[1]+Math.sin(j*1.3)*2).addScaledVector(Vt,-N[2]),x.v2===void 0&&(x.p.copy(r),x.v2=ue(),x.lag=0);let pe=(x.burn[0]>0)+(x.burn[1]>0);if(x.lag+=pe*w*5,r.addScaledVector(Vt,-x.lag).addScaledVector(Ht,-x.lag*.5),x.v2.copy(r).sub(x.p).divideScalar(Math.max(w,.001)).clampLength(0,130),x.p.copy(r),c.setFromAxisAngle(s.set(0,0,1),Math.sin(j*.7)*.035+(x.burn[0]>0?.13:0)-(x.burn[1]>0?.13:0)),x.q.copy(ys).multiply(c),x.qi.copy(x.q).invert(),x.trails.forEach((B,Te)=>{B&&!x.burn[Te]&&t.lay(B,a.set(..._t[x.k].eng[Te]).applyQuaternion(x.q).add(x.p))}),x.burn.forEach((B,Te)=>{if(!B||x.state!=="fly")return;x.burn[Te]+=w;let te=_t[x.k].eng[Te];a.set(...te).applyQuaternion(x.q).add(x.p),Xe(a,x.v2,2.5,w),Xe(r.copy(a).addScaledVector(x.v2,-.035),x.v2,3.1,w),t.lay(x.trails[Te],a),x.wound+=w*.06,x.wound>=1&&x.state==="fly"&&(x.last=Te?"w1":"w0",Ce(x))}),x.state!=="fly"||o.mode!=="fly"||o.falling)return;let X=x.p.distanceTo(u.p);if(x.gun-=w,x.flash>0&&(x.gun=Math.max(x.gun,2.2),x.burst=0),x.gun<0&&X<430&&(x.burst||o.guns<(o.level>1?2:1)&&o.rest<0)){o.guns++,x.burst=x.burst||Math.round(Ee(5,9)),x.gun=.1,--x.burst<=0&&(x.burst=0,x.gun=Ee(4,8),o.rest=[2.6,1.7,.9][o.level]);let B=u.p.y>x.p.y,Te=_t[x.k].guns[B?0:1];a.set(...Te).applyQuaternion(x.q).add(x.p),Ye(a,x.v2,720,W().aim*1.7,.4)}},Ye=(x,w,N,j,pe,X="gunner")=>{let B=x.distanceTo(u.p),Te=B/N;r.copy(u.p).addScaledVector(u.vel,Te).addScaledVector(w,-Te).sub(x).normalize();let te=j*or*gt(1,.62,Ie(o.t/200));r.add(l.randomDirection().multiplyScalar(te*Math.sqrt(Math.random()))).normalize(),v.push({p:x.clone(),o:x.clone(),v:r.clone().multiplyScalar(N).add(w),t:1.15,foe:!0,dmg:pe,by:X}),t.glow(x,2.2,[1,.75,.4],.7,.05)},Xe=(x,w,N,j)=>{Math.random()<j*34&&t.puff(x,s.copy(w).multiplyScalar(.82),N*.9,N*2.6,Ee(.22,.4),{kind:1,a:1,drag:.3})},ke=ue(),nt=ue(),xt=ue(),z=(x,w)=>{x.st+=w;let N=nt.copy(u.p).sub(x.p),j=N.length(),pe=H(u.q,xt),X=ke,B=150,Te=.95,te=-N.dot(pe)/Math.max(j,1);if(x.state==="come"){X.copy(N).addScaledVector(u.vel,j/700*.4).addScaledVector(Ht,j<420?26:0).addScaledVector(Pi,j<420?x.side*24:0).normalize(),B=135;let ge=x.v.dot(N)/j;if(x.gun-=w,j<720&&j>110&&ge>.985&&x.gun<0&&o.mode==="fly"&&!o.falling){x.gun=.075;for(let Ke of[-1,1])Ye(r.set(Ke*1.8,0,-3).applyQuaternion(x.q).add(x.p).clone(),s.copy(x.v).multiplyScalar(x.sp),780,W().aim*1.05,1.1,"fighter")}(j<120||te<0||x.st>16)&&(x.state="over",x.st=0,j<220&&qe.pass(s.copy(x.p).sub(u.p)))}else if(x.state==="over"){X.copy(u.p).addScaledVector(pe,380).addScaledVector(r.set(1,0,0).applyQuaternion(u.q),x.side*90).addScaledVector(Ht,25).sub(x.p);let ge=X.length();X.divideScalar(ge),B=u.v+Ie(ge*.2,20,95),Te=2.3,te>.86&&j>190&&x.st>1.5&&(x.state="tease",x.st=0),x.st>3&&te<-.2&&!o.six&&(o.six=1,qe.say("six"))}else if(x.state==="tease"){let ge=x.st*1.15+x.seed;X.copy(pe).setY(Ie(pe.y,-.35,.35)),X.addScaledVector(r.set(1,0,0).applyQuaternion(u.q).setY(0),Math.sin(ge)*(.34+o.level*.08)).addScaledVector(Ht,Math.sin(ge*.73)*.26),r.copy(u.p).addScaledVector(pe,175).sub(x.p),X.addScaledVector(r,.0022).normalize(),B=u.v+Ie((175-j)*.3,-28,60),Te=1.05,x.st>11+x.seed*.5&&(x.state="away",x.st=0)}else X.copy(Vt).lerp(pe,.5).addScaledVector(Ht,.34).addScaledVector(Pi,x.side*.3).normalize(),B=u.v+85,Te=1.1,(j>1e3||x.st>11)&&(x.state="come",x.st=0);x.p.y-i.h(x.p.x,x.p.z)<(q()?120:350)&&(X.y=Math.max(X.y,.35),X.normalize()),x.sp+=Ie(B-x.sp,-45*w,60*w);let Le=x.v.angleTo(X);if(Le>1e-4){r.crossVectors(x.v,X),r.lengthSq()<1e-8&&r.copy(Ht),r.normalize();let ge=Math.min(Le,Te*w);x.v.applyAxisAngle(r,ge).normalize();let Ke=r.dot(Ht);x.bank=gt(x.bank,Ie(Ke*Math.min(Le*3,1.3)*1.15,-1.35,1.35),qt(w,3.4))}x.p.addScaledVector(x.v,x.sp*w),x.v2=(x.v2||ue()).copy(x.v).multiplyScalar(x.sp),d.lookAt(ue(),x.v,Ht),c.setFromRotationMatrix(d).multiply(h.setFromAxisAngle(s.set(0,0,1),x.bank)),x.q.slerp(c,qt(w,9)),x.qi.copy(x.q).invert(),x.trails[0]&&t.lay(x.trails[0],a.set(..._t[x.k].eng[0]).applyQuaternion(x.q).add(x.p))},tt={p:ue(),v:ue(0,0,-1),v2:ue(),q:ys.clone(),sp:130,bank:0,st:0,to:null,gun:0,got:0,n:0,k:"p51"},rt=()=>{tt.k=o.kind==="p51"?"spit":"p51",tt.p.copy(u.p).addScaledVector(Vt,60).addScaledVector(Pi,46),tt.v.copy(Vt),tt.q.copy(ys),tt.sp=u.v,tt.to=null,tt.st=0},Et=x=>{let w=tt,N=H(u.q,xt);if(w.st+=x,w.to&&(w.to.state==="gone"||w.to.state==="fall"||w.st>13)&&(w.to=null,w.st=0),!w.to&&w.st>(w.n?15:9)&&o.mode==="fly"&&!o.closing){let te=o.foes.filter(Le=>Le.state!=="fall"&&Le.state!=="gone"&&(!Le.big||o.left>2)&&Le!==o.mark),He=te.filter(Le=>!Le.big);w.to=He[0]||te[Math.floor(Math.random()*te.length)]||null,w.st=0,w.n++,w.to&&n.shout(w.to.big?"\u05DE\u05E1\u05E4\u05E8 2 \u05EA\u05D5\u05E7\u05E3 \u05DE\u05E4\u05E6\u05D9\u05E5!":"\u05DE\u05E1\u05E4\u05E8 2 \u05E2\u05DC \u05DE\u05D8\u05D5\u05E1 \u05D4\u05E7\u05E8\u05D1!",1.6,"#a9dcff")}let j,pe=1.15;if(w.to){let te=w.to,He=te.p.distanceTo(w.p);ke.copy(te.p).addScaledVector(te.v2||te.v,He/830).sub(w.p),te.big&&He<120&&ke.addScaledVector(Ht,70),ke.normalize(),j=Ie((te.v2||Vt).length()+(He-150)*.3,80,190),He<520&&He>90&&w.v.dot(ke)>.992&&(w.gun-=x)<0&&(w.gun=.07,w.side=-(w.side||1),v.push({p:r.set(w.side*2.2,-.4,-2).applyQuaternion(w.q).add(w.p).clone(),o:ue(),v:ke.clone().add(l.randomDirection().multiplyScalar(.012)).normalize().multiplyScalar(830).add(w.v2),t:1.1,n:w.n,mate:!0}),w.n+=2)}else{nt.copy(u.p).addScaledVector(u.vel,.9).addScaledVector(N,34).addScaledVector(r.set(1,0,0).applyQuaternion(u.q).setY(0).normalize(),48).addScaledVector(Ht,5),ke.copy(nt).sub(w.p);let te=ke.length(),He=ke.dot(N);ke.addScaledVector(N,130).normalize(),j=Ie(u.v+He*.35-u.v*.3,60,230),pe=1.6+Ie(te/300),te>2600&&rt()}w.p.y-i.h(w.p.x,w.p.z)<(q()?95:260)&&(ke.y=Math.max(ke.y,.3),ke.normalize()),s.copy(w.p).sub(u.p);let B=s.length();B<24&&ke.addScaledVector(s.divideScalar(B||1),1.2).normalize(),w.sp+=Ie(j-w.sp,-40*x,45*x);let Te=w.v.angleTo(ke);Te>1e-4&&(r.crossVectors(w.v,ke),r.lengthSq()>1e-9&&(r.normalize(),w.v.applyAxisAngle(r,Math.min(Te,pe*x)).normalize(),w.bank=gt(w.bank,Ie(r.dot(Ht)*Math.min(Te*3,1.2),-1.2,1.2),qt(x,2.6)))),w.p.addScaledVector(w.v,w.sp*x),w.v2.copy(w.v).multiplyScalar(w.sp),d.lookAt(s.set(0,0,0),w.v,Ht),c.setFromRotationMatrix(d).multiply(h.setFromAxisAngle(s.set(0,0,1),w.bank)),w.q.slerp(c,qt(x,7))},Ve=(x,w)=>{if(x.ft+=w,x.vel.y-=9.8*w*(x.how==="wing"?1:.72),x.vel.multiplyScalar(Math.exp(-w*.045)),x.p.addScaledVector(x.vel,w),c.setFromAxisAngle(s.set(0,0,1),x.spin.z*w),x.q.multiply(c),d.lookAt(ue(),x.vel,Ht),h.setFromRotationMatrix(d),x.how!=="wing")x.q.slerp(h,w*.35);else{r.copy(x.vel).normalize();let X=H(x.q,s);h.setFromUnitVectors(X,r),x.q.premultiply(c.identity().slerp(h,w*.6))}x.qi.copy(x.q).invert(),x.soot=1;let N=x.big?2.1:1.2,j=_t[x.k].eng[x.broken===2&&_t[x.k].eng[1]?1:0];a.set(...j).applyQuaternion(x.q).add(x.p),Xe(a,x.vel,N,w),Xe(a,x.vel,N,w),t.lay(x.trails[0],a),x.trails[1]&&t.lay(x.trails[1],r.set(..._t[x.k].eng[1]||j).applyQuaternion(x.q).add(x.p));let pe=i.h(x.p.x,x.p.z);(x.p.y<pe+3||x.ft>45)&&(x.p.y=pe+4,t.boom(x.p,ue(),x.big?3:1.8),qe.boom(s.copy(x.p).sub(u.p),1.2),p.push({p:x.p.clone(),t:45,n:0,k:x.big?2:1.2}),x.trails.forEach(X=>t.drop(X)),x.state="gone")},Pt=()=>{let x=null,w=9,N=H(u.q,a).clone();o.mark=null;for(let j of o.foes){if(j.state==="fall"||j.state==="gone")continue;let pe=_t[j.k],X=j.big?[[...pe.mid],...(pe.eng||[]).filter((B,Te)=>!j.dead[Te])]:[pe.mid];for(let B of X){let Te=l.set(...B).applyQuaternion(j.q).add(j.p),te=Te.distanceTo(u.p);if(te>1300)continue;let He=te/Gh;r.copy(Te).addScaledVector(j.v2||j.v,He).addScaledVector(u.vel,-He).sub(u.p);let Le=r.clone().normalize(),ge=Le.angleTo(N),Ke=ge/or+te*.0012+(B===X[0]&&j.big?.25:0);ge<14*or&&Ke<w+8&&(!x||Ke<x.s)&&(x={f:j,r:te,an:ge,s:Ke,dir:Le,at:r.clone(),p:Te.clone()})}}return x?(o.mark=x.f,o.lead=x):o.lead=null,x},et=(x,w)=>{let N=Pt(),j=o.jam>0;if(o.firing=w.fire&&!j&&!o.falling,o.heat=Ie(o.heat+(o.firing?x/7.5:-x/3.2)),o.heat>=1&&(o.jam=1.6,n.shout("\u05D4\u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \u05D4\u05EA\u05D7\u05DE\u05DE\u05D5",1.2,"#ffb08a")),o.jam-=x,M-=x,o.firing){for(o.flash=Math.max(o.flash,.16+Math.random()*.16),o.shake=Math.max(o.shake,.1);M<0;){M+=1/24,E=(E+1)%4;let pe=K().guns[[0,3,1,2][E]],X=s.set(...pe).applyQuaternion(u.q).add(u.p).clone(),B=H(u.q,r).clone(),Te=B;if(N&&N.r<1100){let ge=W().help*or;Te=N.an<=ge?N.dir.clone():B.clone().lerp(N.dir,ge/N.an*.9).normalize(),N.an>ge*2.6&&(Te=B)}let te=N&&Te!==B?N.r:420,Le=u.p.clone().addScaledVector(Te,te).sub(X).normalize().add(l.randomDirection().multiplyScalar(.0022)).normalize().multiplyScalar(Gh).add(u.vel);v.push({p:X,o:X.clone(),v:Le,t:1.25,n:o.shots++}),o.kick=1,E%2&&qe.knock(),t.glow(X.clone().addScaledVector(B,1.2),Ee(.4,.85),[1,.6,.22],.8,.035),it(X,B)}n.pulse(.45,24)}else M=Math.max(M,0);if(qe.guns(o.firing),g-=x,w.rocket&&g<0&&o.rockets>0&&!o.falling){g=.55,o.rockets--;let pe=o.rockets%2?1:-1,X=s.set(pe*3,-1.3,-1.5).applyQuaternion(u.q).add(u.p).clone();_.push({p:X,v:u.vel.clone().addScaledVector(H(u.q,r),30),t:0,tr:t.trail({w0:.5,w1:5,life:4,a:.6,c:[.7,.7,.68],gap:10}),aim:N&&N.r<1200&&N.an<9*or?N.f:null}),qe.rocket(),Math.random()<.3&&qe.say("rockets"),n.pulse(1,160),o.shake=Math.max(o.shake,.3)}o.rockets<(q()?Math.min(4,K().rockets):K().rockets)&&(o.load=(o.load||0)+x)>14&&(o.load=0,o.rockets++)},it=(x,w)=>{let N=t.L[t.L.length-1];N&&N.v.copy(u.vel)},L=(x,w)=>{let N=K(),j=s.set(1,0,0).applyQuaternion(u.q),pe=j.y,X=r.set(0,1,0).applyQuaternion(u.q),B=H(u.q,a),Te=Math.sqrt(1-Math.min(1,B.y*B.y));u.bank=Math.atan2(-pe,X.y);let te,He=w.y*N.turn,Le=0;w.free?(te=w.x*N.roll,Le=Math.sin(u.bank)*.28*Te):(te=Ie((w.x*1.25-u.bank)*3,-N.roll,N.roll)*fe(Te),Le=Math.sin(u.bank)*.62*N.turn*Te*Ie(Math.abs(w.x)*1.5+.15),!w.aimed&&Math.abs(w.y)<.06&&Te>.3&&!(q()&&B.y<0&&(o.lead||o.t<9)&&u.p.y-i.h(u.p.x,u.p.z)>90)&&(He=-Math.asin(Ie(B.y,-1,1))*.32)),o.falling&&(te=Math.sin(o.falling*3)*.5,He=-.22,Le=.05);let ge=u.p.y-i.h(u.p.x,u.p.z);if(o.alt=ge,q()&&!o.falling){let kt=u.p.y+u.vel.y*1.15-i.h(u.p.x+u.vel.x*1.15,u.p.z+u.vel.z*1.15),Mn=Ie((52-Math.min(kt,ge))/34);Mn>0&&B.y<.22&&(He=Math.max(He,Mn*1.5*Ie((.22-B.y)*4))),ge<13&&(u.p.y+=13-ge,B.y<0&&(u.pit=Math.max(u.pit,1)),o.shake=Math.max(o.shake,.4),re(x*14,null,"land"))}else if(ge<420&&!o.falling){let kt=Ie((420-ge)/260),Mn=-B.y;Mn>-.2&&(He=Math.max(He,kt*(1.1*Ie(Mn*3+.5)))),ge<45&&(u.p.y+=45-ge,re(x*30,null,"land")),(!o.low||o.t-o.low>5)&&ge<300&&(o.low=o.t,n.shout("\u05DC\u05DE\u05E9\u05D5\u05DA \u05DC\u05DE\u05E2\u05DC\u05D4!",1.2,"#ff9a7a"))}o.spin=(o.spin??-9)-x,o.spin>0?(te=o.spinWay*6.283/.95,He*=.3,o.immune=!0):o.immune=!1;let Ke=qt(x,6.5);u.roll+=(te-u.roll)*Ke,u.pit+=(He-u.pit)*Ke,u.yaw+=((w.yaw||0)*.35-u.yaw)*Ke,c.setFromAxisAngle(s.set(0,0,1),-u.roll*x),u.q.multiply(c),c.setFromAxisAngle(s.set(1,0,0),u.pit*x),u.q.multiply(c),c.setFromAxisAngle(s.set(0,1,0),-u.yaw*x),u.q.multiply(c),c.setFromAxisAngle(Ht,-Le*x),u.q.premultiply(c).normalize();let at=N.max*.8,Ot=o.lead;{let kt=1e9,Mn=W().slow;for(let bn of o.foes)bn.big&&bn.state==="fly"&&(kt=Math.min(kt,bn.p.distanceTo(u.p)));kt<1500&&(at=Math.min(at,Mn+14+Ie((kt-180)/1300)*75)),Ot&&Ot.r<900&&Ot.an<16*or&&!o.falling&&(at=Ie((Ot.f.v2||u.vel).length()+(Ot.r-(Ot.f.big?125:130))*(Ot.f.big?.11:.2),56,N.max))}if(q()&&!o.falling){let kt=se.nearest(u.p);kt&&(at=s.copy(kt.f.p).sub(u.p).dot(H(u.q,r))/kt.r>.3?Ie(82+(kt.r-250)*.075,82,N.max*.82):112)}let _n=o.lever||0;_n>0&&(at=gt(at,N.max*1.08,_n)),_n<0&&(at=gt(at,50,-_n)),w.thr?o.lever=Ie(_n+w.thr*x*1.1,-1,1):Math.abs(_n)<.12&&(o.lever=0),o.mode!=="fly"&&(at=125),u.thr=gt(u.thr,Ie((at-48)/(N.max-48)+(at-u.v)*.02),qt(x,3)),u.v+=Ie((at-u.v)*.9,-38,28)*x-9.8*B.y*.55*x,u.v=Ie(u.v,48,N.max*1.3),u.vel.copy(H(u.q,a)).multiplyScalar(u.v),u.p.addScaledVector(u.vel,x);let yn=Math.hypot(u.pit,Le)*u.v/9.8+1;u.pull=gt(u.pull,yn,qt(x,5))},S=9.8*1.5,ie=()=>{if(o.drop=null,!q()||o.falling||o.mode!=="fly")return;let x=s.set(0,-1.5,0).applyQuaternion(u.q).add(u.p),w=r.copy(u.vel),N=0;for(;N<9&&(x.addScaledVector(w,.1),w.y-=S*.1,!(x.y<i.h(x.x,x.z)+1));N+=.1);if(N>=9)return;let j=null;for(let pe of be.cars)if(pe.state==="fly"){let X=be.dist(pe,a.copy(x).addScaledVector(pe.v2,-N));X<19&&(!j||X<j.r)&&(j={f:pe,r:X})}s.copy(u.p),o.drop={p:(o.dropP||=ue()).copy(x),t:N,hot:!!j}},Me=(x,w)=>{ie(),o.bombT=(o.bombT||0)-x,o.bombs<2&&(o.bombLoad+=x)>9&&(o.bombLoad=0,o.bombs++),!(!q()||!w.bomb||o.bombT>0||o.bombs<1||o.falling)&&(o.bombT=.7,o.bombs--,o.bombed1=!0,y.push({p:s.set(0,-1.6,0).applyQuaternion(u.q).add(u.p).clone(),v:u.vel.clone(),q:u.q.clone(),hot:o.drop?.hot,t:0}),qe.bomb?.(o.drop?.t||3),Math.random()<.4&&qe.say("t_bomb"),n.pulse(1,140),o.shake=Math.max(o.shake,.25))},le=x=>{for(let w=y.length-1;w>=0;w--){let N=y[w];N.t+=x,N.v.y-=S*x,N.p.addScaledVector(N.v,x),d.lookAt(ue(),N.v,Ht),c.setFromRotationMatrix(d),N.q.slerp(c,qt(x,2.5));let j=N.p.y<i.h(N.p.x,N.p.z)+1;for(let X of be.cars)X.state==="fly"&&be.dist(X,N.p)<2.4&&(j=!0);if(!j&&N.t<14)continue;y.splice(w,1);let pe=ue(N.p.x,i.h(N.p.x,N.p.z)+3,N.p.z);t.boom(pe,ue(0,10,0),2.7),qe.boom(s.copy(pe).sub(u.p),1.9),ne(pe,380),be.R.hole(pe,11),_e(pe,16,1);for(let X of be.cars)if(X.state==="fly"){let B=be.dist(X,pe);B<34&&be.hurt(X,95*(1.12-B/34),pe)}}},_e=(x,w,N)=>{for(let j=0;j<w;j++)t.puff(x,ue(Ee(-13,13)*N,Ee(9,34)*N,Ee(-13,13)*N),2*N,Ee(8,15)*N,Ee(1.4,3),{c:[.17,.125,.085],a:.75,drag:1.4})},be=Vh({G:o,me:u,fx:t,on:n,W:i,L:W,shake:ne,after:C,shoot:(...x)=>Ye(...x),fires:p,finish:(...x)=>oe(...x)}),se=be,fe=x=>Ie((x-.15)/.4),ye={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1};return Y(),{T:be,G:o,me:u,start:ce,menu:Y,lead:f,H:Vt,SIDE:Pi,BRIDGE:Ri,get shots(){return v},kill:we,hurt:me,ouch:re,finish:oe,spin(x){return o.mode!=="fly"||o.falling||o.spin>-1.2?!1:(o.spin=.95,o.spinWay=x,!0)},update(x,w){o.t+=x,t.begin();for(let X=A.length-1;X>=0;X--)if((A[X][0]-=x)<=0){let B=A.splice(X,1)[0][1];B()}let N=o.mode==="fly"&&!o.falling;N||(w={...ye}),o.mode==="menu"&&(f.addScaledVector(Vt,0),(u.p.distanceTo(Ri)<5e3||u.p.z>2e3)&&u.p.copy(f).addScaledVector(Vt,-1500),w.x=Math.sin(o.t*.16)*.12),L(x,w),o.calm-=x,o.shake=Math.max(0,o.shake-x*2.4),o.bite=Math.max(0,(o.bite||0)-x*7),o.kick=Math.max(0,(o.kick||0)-x*16),o.rough=0;for(let X of o.foes)if(X.state==="fly"||X.state==="tease"){s.copy(X.p).sub(u.p);let B=s.length(),Te=s.dot(H(u.q,r))/B,te=X.big?150:90;B<te&&Te>.93&&(o.rough=Math.max(o.rough,(1-B/te)*(X.big?1:.6)))}if(o.hurt=Math.max(0,o.hurt-x*1.6),o.flash=Math.max(0,o.flash-x*7),o.dark=Math.max(0,o.dark-x*.9),o.falling&&(o.falling+=x,o.dark=Ie((o.falling-1.7)/.8),o.falling>2.7&&Ue()),q()&&o.mode!=="menu")Jr(be.dir(s)),be.update(x,N),f.copy(be.head.p);else if(o.mode==="fly"||o.mode==="end"){f.addScaledVector(Vt,W().slow*x),!o.closing&&o.mode==="fly"&&(o.togo=Math.max(0,_s-f.distanceTo(s.copy(Ri).addScaledVector(Vt,-_s).setY(Pc))),o.togo<_s/2&&!D&&(D=!0,qe.say("half",!0),n.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D2\u05E9\u05E8",1.8)),o.togo<3600&&!P&&(P=!0,qe.say("near",!0),n.shout("\u05D4\u05DD \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D2\u05E9\u05E8!",2.2,"#ff9a7a")),P&&Math.random()<x*3&&o.togo<3600&&t.flak(s.copy(f).addScaledVector(Vt,Ee(60,300)).addScaledVector(Pi,Ee(-200,200)).addScaledVector(Ht,Ee(-90,60)).clone()),o.left>0&&o.togo<300?Se():o.left<=0&&oe(!0));let X=o.foes.filter(B=>!B.big&&B.state!=="gone"&&B.state!=="fall").length;if(o.mode==="fly"&&!o.closing&&!X&&T<W().waves-(q()?1:0)&&(b-=x)<0&&o.left>1){let B=T++%2?"bf":"fw";for(let Te=0;Te<W().pair;Te++)o.foes.push(Re(B,Te));b=q()?26:12,qe.say("bandits",!0),n.shout("\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DC\u05E4\u05E0\u05D9\u05DD!",1.8,"#ff9a7a")}}if(o.mode!=="menu"&&Et(x),N&&!o.closing){for(let X of o.foes)if(X.big&&!X.car&&X.state==="fly"){s.copy(u.p).sub(X.p).applyQuaternion(X.qi);let B=Math.abs(s.z),Te=Math.hypot(Math.max(0,Math.abs(s.x)-9),s.y);X.passT=(X.passT||0)-x,B<7&&Te<17&&u.v>W().slow+22&&X.passT<0&&(X.passT=12,o.score+=300,o.slow=Math.max(o.slow||0,.45),o.shake=Math.max(o.shake,.35),qe.pass(r.copy(X.p).sub(u.p)),n.pulse(.8,180),n.shout("\u05DE\u05E2\u05D1\u05E8 \u05E6\u05DE\u05D5\u05D3! +300",1.2,"#7dffb0"))}}o.guns=0,o.rest=(o.rest??0)-x;for(let X of o.foes)X.burst&&o.guns++;for(let X of o.foes)if(X.flash=Math.max(0,X.flash-x*5),X.state!=="gone"&&(X.car||(X.state==="fall"?Ve(X,x):X.big?Be(X,x):z(X,x)),N&&X.state!=="gone"&&X.p.distanceToSquared(u.p)<900)){let B=Oe(X,s.copy(u.p).clone(),r.copy(u.p).addScaledVector(u.vel,x).clone(),1.6);B&&o.calm<0&&(re(34/W().hurt,X.p,"ram"),o.mode==="fly"&&(o.calm=1.2),me(X,B[0],24,u.p),t.spark(s.copy(u.p).addScaledVector(H(u.q,r),5).clone(),u.vel,8),u.pit+=.5)}o.foes.length>14&&(o.foes=o.foes.filter(X=>X.state!=="gone"||X.big)),le(x),o.mode==="fly"?(et(x,w),Me(x,w)):(o.drop=null,o.firing=!1,o.lead=o.mark=null,qe.guns(!1)),V-=x;for(let X=v.length-1;X>=0;X--){let B=v[X];B.t-=x,B.o.copy(B.p),B.p.addScaledVector(B.v,x);let Te=B.t<0;if(B.foe){s.copy(B.p).sub(B.o);let te=s.length(),He=Ie(r.copy(u.p).sub(B.o).dot(s)/(te*te)),Le=r.copy(B.o).addScaledVector(s,He).distanceTo(u.p);Le<2.3&&N?(re(B.dmg*Ee(2.2,4),B.o.clone().addScaledVector(B.v,-1),B.by),t.spark(s.copy(u.p).addScaledVector(H(u.q,r),3).add(ue(Ee(-2,2),-.7,0).applyQuaternion(u.q)).clone(),u.vel,3),Te=!0):Le<9&&!B.near&&(B.near=!0,Math.random()<.5&&qe.whizz(r.sub(u.p)))}else for(let te of o.foes){if(te.state==="gone")continue;let He=Oe(te,B.o,B.p,te.big?1.1:1.9);if(He&&B.mate){t.spark(l.copy(B.p).clone(),te.v2||te.vel||te.v,1),(!te.big||o.left>1)&&me(te,He[0],te.big?.5:.9,B.p),Te=!0;break}if(He){let Le=l.copy(B.o).lerp(B.p,Math.min(1,He[1])).clone();t.spark(Le,te.v2||te.vel||te.v,2),o.bite=1,V<0&&(V=.075,qe.bite(),qe.hit(s.copy(Le).sub(u.p))),Math.random()<.16&&t.chunk(Le,te.v2||te.vel||te.v,1,.5,12),o.hits++,o.score+=5,me(te,He[0],1,Le),Te=!0;break}}if(Te){v.splice(X,1);continue}if(q()&&!B.foe&&B.p.y<i.h(B.p.x,B.p.z)){B.p.y=i.h(B.p.x,B.p.z)+.5,B.n%2?t.puff(B.p,ue(Ee(-2,2),Ee(5,11),Ee(-2,2)),.5,Ee(2.5,4.5),Ee(.5,.9),{c:[.24,.19,.13],a:.6,drag:1.5}):t.glow(B.p,1.6,[1,.7,.35],.7,.05),v.splice(X,1);continue}(B.foe||B.n%2===0)&&t.tracer(B.p,B.v,B.foe?.026:.022,B.foe?[.55,1,.45]:[1,.42,.1],B.foe?1.1:1)}for(let X=_.length-1;X>=0;X--){let B=_[X];B.t+=x;let Te=B.v.length(),te=B.aim;te&&te.state!=="gone"&&te.state!=="fall"&&(s.copy(te.p).addScaledVector(te.v2||te.v,te.p.distanceTo(B.p)/620).sub(B.p).normalize(),B.v.normalize().lerp(s,qt(x,2.6)).normalize().multiplyScalar(Te)),B.v.addScaledVector(r.copy(B.v).normalize(),(Te<560?420:0)*x);let He=B.p.clone();B.p.addScaledVector(B.v,x),t.lay(B.tr,B.p),t.puff(B.p,s.copy(B.v).multiplyScalar(.9),.6,1.1,.08,{kind:3,c:[1,.7,.35],a:.9});let Le=B.t>3.2||B.p.y<i.h(B.p.x,B.p.z);for(let ge of o.foes)if(ge.state!=="gone"&&Oe(ge,He,B.p,ge.car?1.2:5)){Le=!0;break}if(Le&&q()&&B.p.y<i.h(B.p.x,B.p.z)+4&&(B.p.y=i.h(B.p.x,B.p.z)+2,be.R.hole(B.p,4.5),_e(B.p,7,.6)),Le){t.boom(B.p,s.copy(B.v).multiplyScalar(.12).clone(),1.25),qe.boom(s.copy(B.p).sub(u.p),1.1),ne(B.p,150);for(let ge of o.foes){if(ge.state==="gone"||ge.state==="fall")continue;if(ge.car){let at=be.dist(ge,B.p);at<15&&be.hurt(ge,34*(1.15-at/15),B.p);continue}let Ke=ge.p.distanceTo(B.p);if(Ke<26){let at=s.copy(B.p).sub(ge.p).applyQuaternion(ge.qi).x;ge.big?(me(ge,at<0?"e0":"e1",30,B.p),ge.state==="fly"&&me(ge,at<0?"w0":"w1",26*(1.35-Ke/26),B.p),ge.state==="fly"&&me(ge,"body",24,B.p)):me(ge,"body",60,B.p)}}t.drop(B.tr),_.splice(X,1)}}for(let X=m.length-1;X>=0;X--){let B=m[X];B.t-=x,B.v.y-=9.8*x,B.v.multiplyScalar(Math.exp(-x*.35)),B.p.addScaledVector(B.v,x),B.q.premultiply(c.setFromAxisAngle(B.a,B.w*x)),Math.random()<x*20&&Xe(B.p,B.v,1.2,.1),B.t<0&&m.splice(X,1)}for(let X=p.length-1;X>=0;X--){let B=p[X];B.t-=x,B.n-=x,B.n<0&&(B.n=.75,t.puff(B.p,ue(6,17,3),16*B.k,75*B.k,15,{a:.6,drag:.03,c:[.05,.048,.046],hot:.6})),B.t<0&&p.splice(X,1)}let j=o.mode==="fly"&&!o.falling&&u.pull>3.1;j&&!o.tips&&(o.tips=[0,1].map(()=>t.trail({w0:.1,w1:1.1,life:1.5,a:.55,c:[.8,.82,.85],gap:6}))),o.tips&&(o.tips.forEach((X,B)=>{j?t.lay(X,s.set((B?1:-1)*5.3,-.8,.3).applyQuaternion(u.q).add(u.p),Ie((u.pull-3.1)*.8)):t.drop(X)}),j||(o.tips=null));let pe=1-o.hull/K().hull;o.mode==="fly"&&pe>.62&&(F||(F=t.trail({w0:1,w1:8,life:5,a:.5})),t.lay(F,s.set(0,-.5,4).applyQuaternion(u.q).add(u.p)),Math.random()<x*22&&t.puff(s.set(Ee(-.4,.4),-.75,-3).applyQuaternion(u.q).add(u.p),r.copy(u.vel).multiplyScalar(.86),.5,1.8,.4,{a:.3*pe,drag:0})),o.mode==="fly"&&(o.hull=Math.min(K().hull,o.hull+(o.hurt<=0?x*1.1:0)))},mate:tt,draw(){if(o.mode!=="menu"&&e.put(tt.k,tt.p,tt.q,u.p,{}),q()&&o.mode!=="menu"){be.draw(u.p);for(let x of y)be.stock.put("bomb",x.p,x.q,u.p,{});be.last()}for(let x of o.foes)x.state!=="gone"&&!x.car&&e.put(x.k,x.p,x.q,u.p,x);for(let x of m)e.put(x.k,x.p,x.q,u.p,{only:x.only,soot:.7})}}}async function qh(i){let e=Ei("glove"),t=await wn("glove.webp"),n=e.attributes.position,s=e.attributes.normal,r=n.count,a=.0082,l=[],c=h=>{let d=new Float32Array(r*3),u=ue(),o=-3.4,v=8.1,_=3.15;for(let y=0;y<r;y++){let m=n.getX(y),p=n.getY(y),M=n.getZ(y),E=Ie((m-3.1)/1.3)*Ie((p+13)/3)*(p<1.4?1:0)*(p>-13?1:0);if(m>3.6+Math.max(0,(p+4)*.12)&&p<1.5&&p>-12.5&&h>0){let T=1.25*h*Ie((m-3.2)/1.6),b=m-3.2,f=M-v+.5,A=Math.cos(T),D=Math.sin(T);m=3.2+b*A-f*D*.4,M=v-.5+b*D+f*A,p=gt(p,p*.55-5.4,h*Ie((m-2.6)/1.4))}else if(p>o){let T=(p-o)*h,b=Math.min(3.3,T/_),f=v+_-M,A=o+Math.sin(b)*f,D=v+_-Math.cos(b)*f;p=h<.02?p:A,M=h<.02?M:D}d[y*3]=m,d[y*3+1]=p-o,d[y*3+2]=M-v-_}return d};for(let h of[!1,!0]){let d=new Ct,u=E=>{if(h)for(let g=0;g<E.length;g+=3)E[g]*=-1;return E},o=u(c(1)),v=u(c(.12));d.setAttribute("position",new Lt(o,3)),d.setAttribute("open",new Lt(v,3)),d.setAttribute("uv",e.attributes.uv);let _=e.index.array.slice();if(h)for(let E=0;E<_.length;E+=3)[_[E],_[E+1]]=[_[E+1],_[E]];d.setIndex(new Lt(_,1));{let E=new Map,g=[],T=new Int32Array(r);for(let P=0;P<r;P++){let V=[n.getX(P),n.getY(P),n.getZ(P)].map(F=>Math.round(F*200)).join(),k=E.get(V);k===void 0&&(E.set(V,k=g.length),g.push(ue())),T[P]=k}let b=ue(),f=ue(),A=ue();for(let P=0;P<_.length;P+=3){b.fromArray(o,_[P]*3),f.fromArray(o,_[P+1]*3).sub(b),A.fromArray(o,_[P+2]*3).sub(b),f.cross(A);for(let V=0;V<3;V++)g[T[_[P+V]]].add(f)}let D=new Float32Array(r*3);for(let P=0;P<r;P++)g[T[P]].clone().normalize().toArray(D,P*3);d.setAttribute("normal",new Lt(D,3))}let y={uH:{value:new ct},uOp:{value:0},uA:{value:t},uM:{value:new ct},u0:{value:ue()},u1:{value:ue()},u2:{value:ue()}},m=new st(d,Tt("varying vec3 vN; varying vec2 vU;",`vec3 p=mix(position,open,uOp)*${a}; vec4 w=uH*vec4(p,1.); vP=(uM*w).xyz; vN=mat3(uM)*mat3(uH)*normal; vU=uv;`,"vec3 t=texture2D(uA,vU).rgb; float l=dot(t,vec3(.3,.5,.2)), w=ns(vec3(vU*23.,1.)); t=mix(vec3(.10,.048,.02),vec3(.27,.145,.065),smoothstep(.0,.55,l+w*.16)); c=lit(vP,normalize(vN),t,.52,vec3(.04),.75,.8);",{vdef:"attribute vec3 open; uniform mat4 uH,uM; uniform float uOp;",def:"uniform sampler2D uA;",u:y}));m.frustumCulled=!1,i.add(m);let p=new cs(1,1,1,18,34,!0),M=new st(p,Tt("varying vec3 vN,vO;","float t=position.y+.5, a=atan(position.x,position.z); vec3 A=mix(u0,u1,t), B=mix(u1,u2,t); vec3 q=mix(A,B,t), T=normalize(mix(u1-u0,u2-u1,t)), X=normalize(cross(T,vec3(.01,1.,.02))), Y=cross(X,T); float r=mix(.043,.072,smoothstep(0.,.45,t)); r=mix(r,.086,smoothstep(.6,1.,t)); r*=1.+.055*sin(t*52.+sin(a*2.)*1.6)*(1.-t*.4)+.03*sin(t*31.-a*3.); r=mix(.05,r,smoothstep(0.,.045,t)); vec3 d=X*sin(a)+Y*cos(a); vP=(uM*vec4(q+d*r,1.)).xyz; vN=mat3(uM)*normalize(d-T*.16*cos(t*52.+sin(a*2.)*1.6)); vO=vec3(a,t,0.);","float w=ns(vec3(vO.x*3.,vO.y*26.,1.)), g=ns(vec3(vO.x*30.,vO.y*200.,4.)); vec3 ab=mix(vec3(.075,.036,.018),vec3(.20,.105,.048),w*.7+g*.3); if(vO.y<.13) ab=vec3(.05,.03,.018)*(.6+.8*step(.5,fract(vO.x*14.))); c=lit(vP,normalize(vN),ab,.5,vec3(.04),.7,.75);",{vdef:"uniform vec3 u0,u1,u2; uniform mat4 uM;",u:y,side:It}));M.frustumCulled=!1,i.add(M),l.push({left:h,hand:m,sleeve:M,u:y})}return l}var Un=(i,e)=>i.font=`${e}px Secular, sans-serif`;function Xh(i){let e=[],t=new nn(2,2);for(let s=0;s<16;s++){let r=new st(t,new Zt({transparent:!0,depthTest:!1,depthWrite:!1,blending:pn,uniforms:{v:{value:1},k:{value:0},col:{value:new pt},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k,a,v; uniform vec3 col; varying vec2 u; float L(float d,float w){ float e=fwidth(d); return smoothstep(w+e,w-e,abs(d)); }
    void main(){ float r=length(u), x=0.; if(k<.5) x=max(L(r-.72,.055),smoothstep(.13,.09,r)); else if(k<1.5){ vec2 q=abs(u); float b=max(q.x,q.y); x=L(b-.86,.035)*step(.52,min(q.x,q.y)); } else if(k<2.5){ vec2 q=vec2(abs(u.x),u.y); float d=max(dot(q-vec2(0.,.8),normalize(vec2(1.,.62))),-(q.y+.55)-0.); float d2=dot(q-vec2(0.,.05),normalize(vec2(1.,.62))); x=smoothstep(.03,-.03,d)*smoothstep(-.03,.03,d2); } else if(k<3.5) x=smoothstep(.5,.4,abs(u.x)+abs(u.y)); else if(k<4.5) x=L(r-.6,.045); else if(k<5.5){ float an=atan(u.x,u.y)/6.2832+.5; x=max(L(r-.9,.05)*step(an,v),L(r-.9,.05)*.22); } else if(k<6.5){ vec2 q=abs(u); x=L(q.x-q.y,.075)*step(.45,q.x)*step(q.x,.95); } else if(k>7.5){ x=max(L(r-.82,.07),max(L(u.x,.045),L(u.y,.045))*step(.32,r)*step(r,.82)); x=max(x,smoothstep(.15,.10,r)); } else x=smoothstep(.09,.0,abs(r-.86))*smoothstep(.45,.15,abs(atan(u.x,u.y))); float s=x; if(s*a<.01) discard; gl_FragColor=vec4(col,s*a); }`}));r.renderOrder=20,r.frustumCulled=!1,r.visible=!1,i.add(r),e.push(r)}let n=0;return{begin(){n=0},put(s,r,a,l,c,h=1,d=0,u=40,o=1){if(n>=e.length)return;let v=e[n++];v.visible=!0,v.position.copy(r).multiplyScalar(u),v.scale.setScalar(a*u),v.quaternion.copy(c),d&&v.rotateZ(d),v.material.uniforms.k.value=s,v.material.uniforms.col.value.set(l),v.material.uniforms.a.value=h,v.material.uniforms.v.value=o},end(){for(let s=n;s<e.length;s++)e[s].visible=!1}}}var pi=1600,bs=1e3,Ss=[2.72,1.7];function Yh(){let i=sr(Ss[0],Ss[1],pi),e=[];i.renderOrder=30;let t="menu",n="#26241c",s="#a8260f",r="rgba(38,36,28,.62)",a=(o,v,_,y,m,p=n,M="center")=>{Un(o,m),o.textAlign=M,o.fillStyle=p,o.fillText(v,_,y)},l=Object.assign(document.createElement("canvas"),{width:pi,height:bs});{let o=l.getContext("2d");o.fillStyle="#3b2c1d",o.beginPath(),o.roundRect(4,4,pi-8,bs-8,34),o.fill(),o.strokeStyle="#1f160d",o.lineWidth=8,o.stroke(),o.save(),o.shadowColor="rgba(0,0,0,.55)",o.shadowBlur=22,o.shadowOffsetY=6;let v=o.createLinearGradient(0,0,pi,bs);v.addColorStop(0,"#e6dabb"),v.addColorStop(.6,"#dccfab"),v.addColorStop(1,"#cdbd93"),o.fillStyle=v,o.fillRect(34,34,pi-68,bs-68),o.restore();for(let y=0;y<5200;y++)o.fillStyle=`rgba(${y%2?"90,70,35":"255,250,230"},${Math.random()*.11})`,o.fillRect(34+Math.random()*(pi-70),34+Math.random()*(bs-70),1+Math.random()*3,1+Math.random()*3);o.strokeStyle="rgba(90,65,30,.13)",o.lineWidth=3;for(let y of[pi/3,pi*2/3])o.beginPath(),o.moveTo(y,34),o.lineTo(y+3,bs-34),o.stroke();let _=o.createLinearGradient(0,0,0,62);_.addColorStop(0,"#c9c6bb"),_.addColorStop(1,"#6f6c62"),o.fillStyle=_,o.beginPath(),o.roundRect(pi/2-150,0,300,46,12),o.fill()}let c=(o,v,_,y,m,p,M,E)=>{e.push([v,_,y,m,p]),o.fillStyle=E?"rgba(255,252,238,.85)":M?"rgba(255,250,232,.6)":"rgba(255,250,232,.26)",o.fillRect(_,y,m,p),o.strokeStyle=E?n:"rgba(38,36,28,.45)",o.lineWidth=E?6:3,o.strokeRect(_,y,m,p),M&&(o.strokeStyle=s,o.lineWidth=8,o.lineJoin="round",o.beginPath(),o.moveTo(_-7,y-4),o.lineTo(_+m+5,y-7),o.lineTo(_+m+7,y+p+5),o.lineTo(_-5,y+p+7),o.lineTo(_-8,y-12),o.stroke(),p>200&&(o.lineWidth=11,o.lineCap="round",o.beginPath(),o.moveTo(_+22,y+36),o.lineTo(_+38,y+54),o.lineTo(_+70,y+14),o.stroke()))},h=(o,v,_,y,m,p,M,E,g)=>{e.push([v,_,y,m,p]),o.save(),o.shadowColor="rgba(0,0,0,.4)",o.shadowBlur=g?20:8,o.shadowOffsetY=5,o.fillStyle=g?"#c93217":s,o.beginPath(),o.roundRect(_,y,m,p,14),o.fill(),o.restore(),o.strokeStyle="rgba(255,240,205,.6)",o.lineWidth=4,o.beginPath(),o.roundRect(_+9,y+9,m-18,p-18,8),o.stroke(),a(o,M,_+m/2,y+p/2+4,E,"#fff4da")},d=(o,v,_,y)=>{o.save(),o.translate(v,_),o.transform(1,-.05,-.2,1,0,0),o.direction="ltr",o.lineJoin="round",Un(o,y),o.textAlign="right",o.strokeStyle=n,o.lineWidth=y*.17,o.strokeText("Mustang",0,0),o.fillStyle="#f0b429",o.fillText("Mustang",0,0),o.restore(),o.direction="rtl"},u=(o,v,_,y,m,p)=>{o.save(),o.translate(_,y),o.rotate(-.16),o.globalAlpha=.82,Un(o,m);let M=o.measureText(v).width+m*.9;o.strokeStyle=p,o.lineWidth=m*.09,o.strokeRect(-M/2,-m*.78,M,m*1.5),a(o,v,0,m*.05,m,p),o.restore()};return i.paint=(o,v,_)=>i.draw([t=_.mode,o.kind,o.level,v,_.flip,_.how,o.score,o.mission,_.wait].join(),(y,m,p)=>{e.length=0;let M=o.mission===2;if(y.drawImage(l,0,0),t==="menu"){d(y,m-84,132,104),[["1","\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",832],["2","\u05D4\u05E8\u05DB\u05D1\u05EA",622]].forEach(([E,g,T])=>{c(y,"mission:"+E,T,66,190,78,o.mission===+E,v==="mission:"+E),a(y,g,T+95,107,38)}),a(y,"\u05DE\u05E9\u05D9\u05DE\u05D4 3, \u05D4\u05E2\u05D9\u05E8: \u05D1\u05E7\u05E8\u05D5\u05D1",822,172,25,r);{let E=M?i.map2:i.map;y.save(),y.translate(330,392),y.rotate(-.028),y.shadowColor="rgba(0,0,0,.45)",y.shadowBlur=16,y.shadowOffsetY=6,y.fillStyle="#f7f2e2",y.fillRect(-258,-300,516,600),y.shadowColor="transparent";let g=484;if(E){y.drawImage(E.c,-g/2,-284,g,g);let T=D=>[D[0]/E.N*g-g/2,D[1]/E.N*g-284],b=(D,P,V)=>{Un(y,34);let k=y.measureText(D).width;y.fillStyle="rgba(247,242,226,.88)",y.fillRect(P-k/2-10,V-24,k+20,46),a(y,D,P,V+2,34,s)},f=T(E.a),A=T(E.b);M?(b("\u05D4\u05E8\u05DB\u05D1\u05EA",f[0]+30,f[1]+52),b("\u05D4\u05EA\u05D7\u05E0\u05D4",A[0]-6,A[1]-62)):(b("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",f[0]+150,f[1]+6),b("\u05D4\u05D2\u05E9\u05E8",A[0]+6,A[1]+62))}a(y,M?"\u05D4\u05DE\u05E1\u05D9\u05DC\u05D4 \u05DC\u05E0\u05D5\u05D9\u05D1\u05D5\u05E8\u05D2, 1944":"\u05D4\u05D3\u05E0\u05D5\u05D1\u05D4, 1944",0,250,36,n),y.restore()}["p51","spit","f6f"].forEach((E,g)=>{let T=_t[E],b=292,f=m-70-(g+1)*b-g*22,A=200,D=o.kind===E;c(y,"kind:"+E,f,A,b,350,D,v==="kind:"+E),i.pics&&y.drawImage(i.pics[E],f+4,A+6,b-8,(b-8)*380/640),a(y,T.name,f+b/2,A+196,38),[["\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",T.max/190],["\u05D6\u05E8\u05D9\u05D6\u05D5\u05EA",(T.roll/2.25+T.turn/1.12)/2],["\u05D7\u05D5\u05D6\u05E7",T.hull/150]].forEach(([P,V],k)=>{let F=A+240+k*36;a(y,P,f+b-22,F,28,n,"right");for(let q=0;q<5;q++)y.beginPath(),y.arc(f+b-140-q*27,F-1,9,0,7),y.fillStyle=q<Math.round(V*5)?n:"rgba(38,36,28,.18)",y.fill()})}),Ms.forEach((E,g)=>{let b=m-70-(g+1)*292-g*22,f=592;c(y,"level:"+g,b,f,292,92,o.level===g,v==="level:"+g),a(y,E.name,b+292-24,f+48,46,n,"right"),a(y,M?`${E.cars.length} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA`:`${E.n} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD`,b+24,f+48,32,r,"left")}),h(y,"go",m-70-920,726,920,122,M&&_.wait?"\u05D4\u05E8\u05DB\u05D1\u05EA \u05D1\u05D3\u05E8\u05DA\u2026":"\u05DC\u05D4\u05DE\u05E8\u05D9\u05D0",78,v==="go"),c(y,"flip",90,726,480,122,!1,v==="flip"),a(y,"\u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D0\u05DC\u05D9\u05DA:",330,768,32,r),a(y,_.flip?"\u05D4\u05D0\u05E3 \u05D9\u05D5\u05E8\u05D3":"\u05D4\u05D0\u05E3 \u05E2\u05D5\u05DC\u05D4",330,814,40),a(y,_.how,m/2,912,34,n)}else{let E=t==="end";d(y,m-80,120,84),a(y,E?"\u05D3\u05D5\u05D7 \u05DE\u05E9\u05D9\u05DE\u05D4":"\u05D4\u05E4\u05E1\u05E7\u05D4",m/2-40,130,88,n),E?(a(y,M?o.won?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4":o.why||`${o.left} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05EA\u05D7\u05E0\u05D4`:o.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5, \u05D4\u05D2\u05E9\u05E8 \u05E0\u05D9\u05E6\u05DC":o.why||`${o.left} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8`,m/2-40,214,44,r),[[M?"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DE\u05D3\u05D5":"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",`${o.all-o.left} \u05DE\u05EA\u05D5\u05DA ${o.all}`],["\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",o.kills-(o.all-o.left)],["\u05E4\u05D2\u05D9\u05E2\u05D5\u05EA",o.shots?Math.round(o.hits/o.shots*100)+"%":"0%"],["\u05E0\u05D9\u05E7\u05D5\u05D3",o.score.toLocaleString("en")],["\u05E9\u05D9\u05D0",o.record?"\u05E9\u05D9\u05D0 \u05D7\u05D3\u05E9!":(o.best||0).toLocaleString("en")]].forEach(([g,T],b)=>{let f=312+b*82;a(y,g,m-190,f,46,n,"right"),a(y,String(T),640,f,50,b===4&&o.record?s:n,"left"),y.strokeStyle="rgba(38,36,28,.3)",y.lineWidth=2,y.beginPath(),y.moveTo(630,f+38),y.lineTo(m-180,f+38),y.stroke()}),u(y,o.won?"\u05D4\u05D5\u05E9\u05DC\u05DE\u05D4":"\u05E0\u05DB\u05E9\u05DC\u05D4",360,470,104,o.won?"#3d6a2c":s)):[..._.help].forEach((g,T)=>{Un(y,44);let b=y.measureText(g).width;a(y,g,m/2,290+T*84,Math.min(44,44*(m-200)/b))}),h(y,E?"go":"on",m/2+20,760,640,130,E?"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD":"\u05DC\u05D4\u05DE\u05E9\u05D9\u05DA",68,v===(E?"go":"on")),c(y,"menu",m/2-660,760,640,130,!1,v==="menu"),a(y,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",m/2-340,828,56)}}),i.at=(o,v)=>{let _=(o/Ss[0]+.5)*pi,y=(.5-v/Ss[1])*bs;return e.find(([,m,p,M,E])=>_>m&&_<m+M&&y>p&&y<p+E)?.[0]||""},i.hot=e,i.next=(o,v,_)=>{let y=e.find(g=>g[0]===o);if(!y)return e.find(g=>g[0]==="go"||g[0]==="on")?.[0]||"";let m=y[1]+y[3]/2,p=y[2]+y[4]/2,M=o,E=1e9;for(let g of e){if(g===y)continue;let T=g[1]+g[3]/2-m,b=g[2]+g[4]/2-p,f=T*v+b*_,A=Math.abs(T*_)+Math.abs(b*v);if(f<40)continue;let D=f+A*1.6;D<E&&(E=D,M=g[0])}return M},i}var $h=new Float64Array(1),Zh=new Int32Array($h.buffer);function Kh(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let b of n)s+=b.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,l=e*.5,c=Math.pow(10,Math.log10(1/e)),h=l*c,d=new Float64Array(r*s),u=0;for(let b of n){let f=b.itemSize;for(let A=0;A<r;A++)for(let D=0;D<f;D++){let P=Math.trunc(b.getComponent(A,D)*c+h)+0;d[A*s+u+D]=P===P?P:.5}u+=f}let o=1;for(;o<r*2;)o<<=1;let v=o-1,_=new Uint32Array(o).fill(4294967295),y=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),p=new Uint32Array(a),M=0;for(let b=0;b<a;b++){let f=t?t.getX(b):b,A=y[f];if(A===4294967295){let D=f*s,P=-2128831035;for(let k=0;k<s;k++)$h[0]=d[D+k],P^=Zh[0]^Zh[1],P=Math.imul(P,2654435761),P^=P>>>16;P=Math.imul(P,2246822507),P^=P>>>13,P=Math.imul(P,3266489909),P^=P>>>16;let V=P&v;for(;;){let k=_[V];if(k===4294967295){m[M]=f,A=M++,_[V]=f;break}let F=k*s,q=!0;for(let W=0;W<s;W++)if(d[F+W]!==d[D+W]){q=!1;break}if(q){A=y[k];break}V=V+1&v}y[f]=A}p[b]=A}let E=m.subarray(0,M),g=new Map,T=i.clone();for(let b in i.attributes)T.setAttribute(b,Jh(i.attributes[b],E,g));for(let b in i.morphAttributes)T.morphAttributes[b]=i.morphAttributes[b].map(f=>Jh(f,E,g));return T.setIndex(M>65535?new as(p.buffer,1):new rs(p,1)),T}function Jh(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let c=new s.array.constructor(e.length*r);for(let h=0;h<e.length;h++)for(let d=0;d<r;d++)c[h*r+d]=s.array[e[h]*r+d];a=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let l=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return l.name=i.name,n||(l.gpuType=i.gpuType),l}var Lc=i=>282*i+418*i*i*i,Xg=i=>{let e=Ie(i/700,-1,1);for(let t=0;t<7;t++)e-=(Lc(e)-i)/(282+1254*e*e);return e},Ic=(i,e,t)=>{let n=Ie((t-i)/(e-i));return n*n*(3-2*n)},Qh=i=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${i},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`;async function jh(i,e){let t=Yt||Xt,n=await(await ir("rail.bin")).arrayBuffer(),s=new DataView(n).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s))),a=4+s,l=re=>{let de=new Int16Array(n,a,re);return a+=re*2,de},c=re=>{let de=new Uint8Array(n,a,re);return a+=re,de},{X0:h,X1:d,PIECES:u}=r,o=Float32Array.from(l(r.line),re=>re/4),v=Float32Array.from(l(r.route*2),re=>re/5),_=l(r.houses*6),y=l(r.trees*2),m=c(r.trees),p=c(r.trees*3),M=(d-h)/u,E=await Promise.all(Array.from({length:u},(re,de)=>wn(`rail_${de}.webp`,{aniso:t?4:12,size:Xt?[1024,512]:0}))),g=new Cn;g.visible=!1,i.add(g);let T=(re,de,Ue)=>(re.frustumCulled=!1,re.renderOrder=de,re.box=Ue,g.add(re),re),b=e.h,f=r.line,A=re=>{let de=Ie((re-h)/(d-h)*(f-1),0,f-1.001),Ue=Math.floor(de);return gt(o[Ue],o[Ue+1],de-Ue)},D=Float32Array.from({length:f},(re,de)=>b(h+de/(f-1)*(d-h),o[de])),P=D.map((re,de)=>{let Ue=0,oe=0;for(let Se=-18;Se<=18;Se++){let Be=Math.exp(-Se*Se/120);Ue+=D[Ie(de+Se,0,f-1)]*Be,oe+=Be}return Ue/oe}),V=re=>{let de=Ie((re-h)/(d-h)*(f-1),0,f-1.001),Ue=Math.floor(de);return gt(P[Ue],P[Ue+1],de-Ue)},k=(re,de)=>{let Ue=b(re,de);if(re<h||re>d)return Ue;let oe=Math.abs(de-A(re));return oe>160?Ue:gt(Ue,V(re),Ic(160,14,oe)*Ic(h,h+200,re)*Ic(d,d-200,re))},F=t?34:68,q=t?26:44;E.forEach((re,de)=>{let Ue=[],oe=[],Se=[];for(let Ye=0;Ye<=q;Ye++)for(let Xe=0;Xe<=F;Xe++){let ke=h+(de+Xe/F)*M,nt=Ye/q*2-1,xt=A(ke)+Lc(nt);Ue.push(ke,k(ke,xt),xt),oe.push(Xe/F,Ye/q)}for(let Ye=0;Ye<q;Ye++)for(let Xe=0;Xe<F;Xe++){let ke=Ye*(F+1)+Xe;Se.push(ke,ke+F+1,ke+1,ke+1,ke+F+1,ke+F+2)}let Be=new Ct;Be.setAttribute("position",new ht(Ue,3)),Be.setAttribute("uv",new ht(oe,2)),Be.setIndex(Se),T(new st(Be,Tt("varying vec2 vU;","vP=position-uO; vU=uv;",e.skin+(t?" c*=1.+(1.-smoothstep(60.,420.,d))*(ns(vec3(w.xz*2.3,5.))-.5)*.6;":"").concat(t?"":" { float q=1.-smoothstep(60.,420.,d); if(q>0.) c*=1.+q*((ns(vec3(w.xz*2.3,5.))-.5)*.5+(ns(vec3(w.xz*.9,2.))-.5)*.3); }")+` al=smoothstep(1.,.88,abs(vU.y*2.-1.))*smoothstep(${h}.,${h+160}.,w.x)*smoothstep(${d}.,${d-160}.,w.x);`,{blend:pn,write:!0,def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:re},uS:{value:e.shade},uW:{value:0}},vend:Qh("1.012")})),-5,[ue(h+(de+.5)*M,20,A(h+(de+.5)*M)),1e3])});let W=(r.route-1)*10,K=(re,de)=>{let Ue=Ie(re/10,0,r.route-1.001),oe=Math.floor(Ue),Se=Ue-oe;return de.x=gt(v[oe*2],v[oe*2+2],Se),de.z=gt(v[oe*2+1],v[oe*2+3],Se),de.y=V(de.x)+.72,de};{let re=[],de=[],Ue=[],oe=[[-4.4,-.5],[-2.5,.42],[2.5,.42],[4.4,-.5]],Se=ue(),Be=ue();for(let Xe=0;Xe<r.route;Xe++){K(Xe*10-5,Se),K(Xe*10+5,Be);let ke=Be.x-Se.x,nt=Be.z-Se.z,xt=Math.hypot(ke,nt)||1;K(Xe*10,Se);for(let[z,tt]of oe)re.push(Se.x-nt/xt*z,Se.y-.72+tt,Se.z+ke/xt*z),de.push(z,Xe*10);if(Xe)for(let z=0;z<3;z++){let tt=(Xe-1)*4+z;Ue.push(tt,tt+4,tt+1,tt+1,tt+4,tt+5)}}let Ye=new Ct;Ye.setAttribute("position",new ht(re,3)),Ye.setAttribute("uv",new ht(de,2)),Ye.setIndex(Ue),T(new st(Ye,Tt("varying vec2 vU;","vP=position-uO; vU=uv;","vec3 w=vP+uO; float d=length(vP), n=ns(w*3.1), n2=ns(w*.35); vec3 t=mix(vec3(.13,.115,.10),vec3(.25,.23,.205),n*.6+n2*.4); float fw=fwidth(vU.y), sl=smoothstep(.0,.06+fw,.21-abs(fract(vU.y/.72)-.5)*.72)*step(abs(vU.x),1.62); sl=mix(sl,.5*step(abs(vU.x),1.62),smoothstep(.25,.8,fw)); t=mix(t,vec3(.085,.062,.045)*(.7+.6*n),sl*.85); t=mix(t,vec3(.07,.055,.045),smoothstep(.5,.0,abs(abs(vU.x)-.9))*.45); float fx=fwidth(vU.x), r=smoothstep(.075+fx,.075-fx*.3,abs(abs(vU.x)-.9))*min(1.,.16/(fx+.001)); vec3 v=normalize(vP), rf=reflect(v,vec3(0.,1.,0.)); c=t*(SC*uSun.y*.62+vec3(.36,.47,.66)*.9); c=mix(c,vec3(.16,.15,.15)*SC*.5+sky(rf)*.55+SC*pow(max(dot(rf,uSun),0.),40.)*.8,r); c=air(c,vP);",{side:It,vend:Qh("1.004")})),-5)}let C=new Map,H=re=>{let de=new Ar(1,re);return de.deleteAttribute("normal"),de.deleteAttribute("uv"),Kh(de,.001)},$=nr?[H(2),H(1),H(0)]:[H(1),H(0)];for(let re=0;re<r.trees;re++){let de=y[re*2]/5,Ue=y[re*2+1]/5,oe=Math.floor((de-h)/380)*2+(Math.abs(Ue-A(de))>260?1:0);(C.get(oe)||C.set(oe,[]).get(oe)).push(re)}let G=Tt("varying vec3 vN,vC,vL; varying float vH;","float id=fract(iT.x*.731+iT.z*.317), dark=dot(iC,vec3(.33)); float cone=step(.66-smoothstep(.34,.2,dark)*.3,id); vec3 p=position; float k=.72+.56*ns(p*2.3+iT.xzy*.7); p*=k; float t=clamp(p.y*.5+.5,0.,1.); vec3 q=mix(vec3(p.x*1.04,p.y*1.12+1.02,p.z*1.04),vec3(p.x*mix(1.0,.16,t),t*3.7,p.z*mix(1.0,.16,t)),cone); vP=vec3(iT.x,iT.y,iT.z)+q*iT.w-uO; vN=normalize(mix(position,vec3(position.x,.45,position.z),cone)); vL=position*2.+id*9.; vH=mix(p.y*.5+.5,t*.8+.2,cone); vec2 su=(iT.xz)/36000.+.5; float sh=texture2D(uS,su).r; vC=pow(iC*(.86+.26*fract(id*7.3)),vec3(2.2))*vec3(1.04,1.,.72)*mix(vec3(.34,.42,.50),vec3(1.95,1.76,1.40),sh);",(t?"float n=smoothstep(.2,.8,ns(vL*3.6)); vec3 N=normalize(normalize(vN)+(n-.5)*.8); float nl=clamp(dot(N,uSun)*.7+.30,0.,1.); c=vC*(.18+1.25*nl)*(.22+.85*clamp(vH,0.,1.))*(.45+.92*n);":"float far=smoothstep(160.,700.,length(vP)); float n=ns(vL*2.4)*.45+ns(vL*6.3)*.35+ns(vL*15.)*.2; n=mix(smoothstep(.22,.78,n),.5,far*.5); vec3 N=normalize(normalize(vN)+(vec3(ns(vL*4.),ns(vL*4.+7.),ns(vL*4.+13.))-.5)*1.3); float nl=clamp(dot(N,uSun)*.7+.30,0.,1.); c=vC*(.16+1.25*nl)*(.22+.85*clamp(vH,0.,1.))*(.38+1.05*n); ")+"c+=vC*pow(max(dot(normalize(vP),uSun),0.),4.)*.5; c=air(c,vP);",{vdef:"attribute vec4 iT; attribute vec3 iC; uniform sampler2D uS; float h2(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); } float ns(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h2(i),h2(i+vec3(1,0,0)),f.x),mix(h2(i+vec3(0,1,0)),h2(i+vec3(1,1,0)),f.x),f.y),mix(mix(h2(i+vec3(0,0,1)),h2(i+vec3(1,0,1)),f.x),mix(h2(i+vec3(0,1,1)),h2(i+vec3(1,1,1)),f.x),f.y),f.z); }",u:{uS:{value:e.shade}}}),he=[];for(let re of C.values()){let de=new Float32Array(re.length*4),Ue=new Uint8Array(re.length*3),oe=ue();re.forEach((Ye,Xe)=>{let ke=y[Ye*2]/5,nt=y[Ye*2+1]/5;de.set([ke,k(ke,nt),nt,m[Ye]/16*(t?1.24:1)],Xe*4),Ue.set(p.subarray(Ye*3,Ye*3+3),Xe*3),oe.x+=ke/re.length,oe.z+=nt/re.length});let Se=new tn(de,4),Be=new tn(Ue,3,!0);he.push({c:oe.setY(20),n:re.length,m:$.map(Ye=>{let Xe=new zn;return Xe.setAttribute("position",Ye.attributes.position),Xe.setIndex(Ye.index),Xe.setAttribute("iT",Se),Xe.setAttribute("iC",Be),T(new st(Xe,G),-6)})})}{let re=Array.from({length:u},()=>({p:[],n:[],t:[],k:[],ix:[]})),de=ue(),Ue=ue(),oe=ue();for(let Se=0;Se<r.houses;Se++){let[Be,Ye,Xe,ke,nt,xt]=[_[Se*6]/5,_[Se*6+1]/5,_[Se*6+2]/20,_[Se*6+3]/20,_[Se*6+4]/1e3,_[Se*6+5]],z=Ie(Math.floor((Be-h)/M),0,u-1),tt=re[z],rt=Math.cos(nt),Et=Math.sin(nt),Ve=k(Be,Ye)-.4,Pt=Se*7919%101/101,et=Xe*ke,it=xt===1?et>2500?9:6.5:xt===2?9:et<45?2.7:4.3+Pt*1.7,L=xt===1?0:xt===2?ke*.75:Math.min(et<45?1.2:6,ke*.42),S=(ye,x,w)=>[Be+ye*rt-w*Et,Ve+x,Ye+ye*Et+w*rt],ie=([ye,,x])=>[(ye-h)/M-z,(Xg(x-A(ye))+1)/2],Me=(ye,x,w)=>{let N=tt.p.length/3;de.set(...ye[0]),Ue.set(...ye[1]).sub(de),oe.set(...ye[2]).sub(de),Ue.cross(oe).normalize(),ye.forEach((j,pe)=>{tt.p.push(...j),tt.n.push(Ue.x,Ue.y,Ue.z),tt.t.push(...w?w[pe]:ie(j)),tt.k.push(x)});for(let j=1;j+1<ye.length;j++)tt.ix.push(N,N+j,N+j+1)},le=Xe/2,_e=ke/2,be=xt===0?1+Pt*.98:2.05+Pt*.4,se=it+.4,fe=.5;if(Me([S(-le,0,_e),S(le,0,_e),S(le,se,_e),S(-le,se,_e)],be,[[0,0],[Xe,0],[Xe,se],[0,se]]),Me([S(le,0,-_e),S(-le,0,-_e),S(-le,se,-_e),S(le,se,-_e)],be,[[0,0],[Xe,0],[Xe,se],[0,se]]),L){Me([S(le,0,_e),S(le,0,-_e),S(le,se,-_e),S(le,se+L,0),S(le,se,_e)],be,[[0,0],[ke,0],[ke,se],[_e,se+L],[0,se]]),Me([S(-le,0,-_e),S(-le,0,_e),S(-le,se,_e),S(-le,se+L,0),S(-le,se,-_e)],be,[[0,0],[ke,0],[ke,se],[_e,se+L],[0,se]]);let ye=L/_e*fe;Me([S(-le-fe,se-ye,_e+fe),S(le+fe,se-ye,_e+fe),S(le+fe,se+L,0),S(-le-fe,se+L,0)],0),Me([S(le+fe,se-ye,-_e-fe),S(-le-fe,se-ye,-_e-fe),S(-le-fe,se+L,0),S(le+fe,se+L,0)],0)}else Me([S(le,0,_e),S(le,0,-_e),S(le,se,-_e),S(le,se,_e)],be,[[0,0],[ke,0],[ke,se],[0,se]]),Me([S(-le,0,-_e),S(-le,0,_e),S(-le,se,_e),S(-le,se,-_e)],be,[[0,0],[ke,0],[ke,se],[0,se]]),Me([S(-le,se,_e),S(le,se,_e),S(le,se,-_e),S(-le,se,-_e)],0);if(xt===2){let ye=Math.min(3.4,_e*.8),x=27,w=-le+ye,N=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let j=0;j<4;j++){let[pe,X]=N[j],[B,Te]=N[(j+1)%4];Me([S(w+pe*ye,0,X*ye),S(w+B*ye,0,Te*ye),S(w+B*ye,x,Te*ye),S(w+pe*ye,x,X*ye)],2.1,[[0,0],[ye*2,0],[ye*2,x],[0,x]]),Me([S(w+pe*ye*1.12,x-.3,X*ye*1.12),S(w+B*ye*1.12,x-.3,Te*ye*1.12),S(w,x+15,0)],3,[[0,0],[1,0],[.5,1]])}}}re.forEach((Se,Be)=>{if(!Se.ix.length)return;let Ye=new Ct;Ye.setAttribute("position",new ht(Se.p,3)),Ye.setAttribute("nor",new ht(Se.n,3)),Ye.setAttribute("uv",new ht(Se.t,2)),Ye.setAttribute("k",new ht(Se.k,1)),Ye.setIndex(Se.ix),T(new st(Ye,Tt("varying vec2 vU; varying vec3 vN; varying float vK;","vP=position-uO; vU=uv; vN=nor; vK=k;","vec3 w=vP+uO, n=normalize(vN); float nl=max(dot(n,uSun),0.), sh=texture2D(uS,w.xz/36000.+.5).r; if(vK<.5){ c=texture2D(uA,vU).rgb*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*(.62+.62*nl)*(.86+.28*ns(w*vec3(1.7,5.,1.7))); } else if(vK>2.5){ c=vec3(.10,.115,.12)*(SC*nl*.8*sh+vec3(.36,.47,.66)); } else { float r=fract(vK); vec3 t=mix(vec3(.62,.56,.43),mix(vec3(.66,.63,.58),vec3(.55,.42,.27),step(.75,r)),step(.35,r)); t*=.84+.2*ns(w*.8)-.25*smoothstep(1.4,.2,vU.y); vec2 q=vec2(fract(vU.x/2.7),fract((vU.y-.55)/2.75)); float f=max(fwidth(vU.x),fwidth(vU.y)), e=.02+f*.35; float wi=smoothstep(.17-e,.17+e,.5-abs(q.x-.5)-.17)*smoothstep(-e,e,.24-abs(q.y-.5))*smoothstep(1.6,.4,f); if(vK>2.){ t=mix(vec3(.36,.35,.32),vec3(.55,.50,.40),step(.2,r))*(.8+.25*ns(w*.8))*(1.-.12*smoothstep(.0,.12,abs(fract(vU.x/1.2)-.5)-.40)*smoothstep(1.,.2,f)); wi=0.; } t=mix(t,vec3(.05,.06,.07),wi*.85); c=t*(SC*nl*.62*sh+vec3(.36,.47,.66)*.72+vec3(.05,.06,.035)); } c=air(c,vP);",{side:It,vdef:"attribute vec3 nor; attribute float k;",def:"uniform sampler2D uA,uS;",u:{uA:{value:E[Be]},uS:{value:e.shade}}})),-6,[ue(h+(Be+.5)*M,10,A(h+(Be+.5)*M)),1e3])})}{let re=[[.16,8.4,.16,0,4.2],[2.3,.13,.13,0,7.9],[1.8,.13,.13,0,7.2]],de=[],Ue=[];for(let[Xe,ke,nt,,xt]of re){let z=new oi(Xe*1.3,ke,nt*1.3).toNonIndexed();z.translate(0,xt,0),de.push(...z.attributes.position.array),Ue.push(...z.attributes.normal.array)}let oe=new zn;oe.setAttribute("position",new ht(de,3)),oe.setAttribute("nor",new ht(Ue,3));let Se=[],Be=ue(),Ye=ue();for(let Xe=60;Xe<W-60;Xe+=52){K(Xe-4,Be),K(Xe+4,Ye);let ke=Math.atan2(Ye.x-Be.x,Ye.z-Be.z);K(Xe,Be);let nt=Be.x-Math.cos(ke)*6.6,xt=Be.z+Math.sin(ke)*6.6;Se.push(nt,k(nt,xt),xt,ke)}oe.setAttribute("iT",new tn(new Float32Array(Se),4)),T(new st(oe,Tt("varying vec3 vN;","float s=sin(iT.w),k=cos(iT.w); mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*position+iT.xyz-uO; vN=R*nor;","c=vec3(.13,.10,.075)*(SC*max(dot(normalize(vN),uSun),0.)*.7+vec3(.36,.47,.66)*.8); c=air(c,vP);",{vdef:"attribute vec3 nor; attribute vec4 iT;"})),-6)}let Re=60,ce=new zn,Z=new nn(2,2),Y=new tn(new Float32Array(Re*4),4),ee=new tn(new Float32Array(Re*4),4);ce.setIndex(Z.index),ce.setAttribute("position",Z.attributes.position),Y.setUsage(Nn),ee.setUsage(Nn),ce.setAttribute("iA",Y),ce.setAttribute("iB",ee);let we=T(new st(ce,Tt("varying vec2 vU; varying float vK;","vec2 f=vec2(sin(iB.x),cos(iB.x)); vP=iA.xyz-uO+vec3(f.x*position.y*iB.z+f.y*position.x*iB.y,0.,f.y*position.y*iB.z-f.x*position.x*iB.y); vU=position.xy; vK=iB.w; ","if(vK<0.){ vec3 w=vP+uO; float r=length(vU)+(ns(w*.45)-.5)*.5+(ns(w*1.6)-.5)*.2; al=smoothstep(.95,.35,r)*.92; c=mix(vec3(.012),vec3(.09,.066,.045),smoothstep(.30,.62,r)); c=air(c,vP)*al; } else { vec2 q=abs(vU); al=smoothstep(1.,.62,q.x)*smoothstep(1.,.9,q.y)*vK; c=vec3(0.); }",{side:It,blend:vn,vdef:"attribute vec4 iA,iB;",end:"gl_FragColor.rgb*=gl_FragColor.a>0.?1.:0.;"})),-4),O=[],ne=0,me=ue(),Ce=ue();return{G:g,h:k,spot:K,mid:A,level:V,side:Lc,LEN:W,end:r.end*10,maps:E,SUN:Ai,show(re){g.visible=re,e.h=re?k:b},get on(){return g.visible},hole(re,de){O.unshift([re.x,k(re.x,re.z)+.25,re.z,Math.random()*6,de]),O.length=Math.min(O.length,26)},clean(){O.length=0},begin(){ne=0},shadow(re,de,Ue,oe,Se){ne>=Re||(Y.setXYZW(ne,re.x,re.y,re.z,0),ee.setXYZW(ne++,de,Ue,oe,Se))},update(re,de){if(!g.visible)return;for(let oe of O){if(ne>=Re)break;Y.setXYZW(ne,oe[0],oe[1],oe[2],0),ee.setXYZW(ne++,oe[3],oe[4],oe[4],-1)}ce.instanceCount=ne,we.visible=ne>0,Y.needsUpdate=ee.needsUpdate=!0,de.getWorldDirection(Ce);let Ue=(oe,Se)=>{me.copy(oe).sub(re);let Be=me.length();return Be<Se*1.6||me.dot(Ce)>Be*.42-Se};for(let oe of g.children)oe.box&&(oe.visible=Ue(oe.box[0],oe.box[1]));for(let oe of he){let Se=me.copy(oe.c).sub(re).length(),Be=Se<(t?2700:6e3)&&Ue(oe.c,420),Ye=t?Se<400?0:1:Se<430?0:Se<1300?1:2,Xe=t?Ie(1.02-Se/2600,.3,.62)*(.45+.55*e.share):1;oe.m.forEach((ke,nt)=>{ke.visible=Be&&nt===Ye,ke.geometry.instanceCount=Math.ceil(oe.n*Xe)})}}}}var il=1024,$r=704,nl=(i,e)=>i.font=`${e}px Secular, sans-serif`,sl=100,Dc=700,Nc=i=>Ie((i-sl)/(Dc-sl),-.04,1.04)*300-150,Yg=()=>{let i=Object.assign(document.createElement("canvas"),{width:il,height:1024}),e=i.getContext("2d");e.textAlign="center",e.textBaseline="middle";let t=e.createLinearGradient(0,0,0,$r);t.addColorStop(0,"#33363a"),t.addColorStop(.5,"#1d1f22"),t.addColorStop(1,"#141517"),e.fillStyle=t,e.beginPath(),e.roundRect(4,4,262,$r-8,44),e.fill(),e.strokeStyle="#5b5f63",e.lineWidth=7,e.stroke(),e.fillStyle="#050506",e.beginPath(),e.roundRect(120,104,32,496,16),e.fill(),e.strokeStyle="#6d7176",e.lineWidth=4,e.stroke();for(let a=0;a<=10;a++){let l=152+a*40,c=a%5===0;e.strokeStyle=c?"#dfe6c4":"#7d8071",e.lineWidth=c?8:4;for(let h of[-1,1])e.beginPath(),e.moveTo(136+h*34,l),e.lineTo(136+h*(c?72:54),l),e.stroke()}e.fillStyle="#fff",nl(e,64),e.fillText("\u05DE\u05D4\u05E8",136,58),e.fillText("\u05DC\u05D0\u05D8",136,650),e.save(),e.translate(660,352);let n=e.createLinearGradient(-300,-300,300,300);n.addColorStop(0,"#8b9094"),n.addColorStop(.45,"#33363a"),n.addColorStop(1,"#16181a"),e.fillStyle=n,e.beginPath(),e.arc(0,0,346,0,7),e.fill();let s=e.createRadialGradient(0,-70,30,0,0,320);s.addColorStop(0,"#1d2023"),s.addColorStop(1,"#08090a"),e.fillStyle=s,e.beginPath(),e.arc(0,0,316,0,7),e.fill(),e.strokeStyle=e.fillStyle="#eef2d8";for(let a=sl;a<=Dc;a+=20){let l=Nc(a)*Math.PI/180,c=a%100===0;e.lineWidth=c?12:5,e.beginPath(),e.moveTo(Math.sin(l)*272,-Math.cos(l)*272),e.lineTo(Math.sin(l)*(c?232:252),-Math.cos(l)*(c?232:252)),e.stroke(),c&&a>sl&&a<Dc&&(nl(e,62),e.fillText(a,Math.sin(l)*184,-Math.cos(l)*184+4))}nl(e,36),e.fillStyle="#b8bda5",e.fillText("\u05E7\u05DE\u05F4\u05E9",0,262),e.restore(),e.fillStyle="#fff",nl(e,150);for(let a=0;a<10;a++)e.fillText(a,50+a*100,790);let r=new ai(i);return r.flipY=!1,r.anisotropy=8,r};function ed(i){let e={t:{value:Yg()},n:{value:0},k:{value:0},tr:{value:0},b:{value:-9},d:{value:new ae},s:{value:0},lit:{value:0}},t=new st(new nn(1,$r/il),new Zt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 u; void main(){ u=vec2(uv.x*1024.,(1.-uv.y)*704.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D t; uniform float n,k,tr,b,s,lit; uniform vec3 d; varying vec2 u;
    void main(){ float w=fwidth(u.y)*.8+.5; vec4 c=texture2D(t,u/1024.); vec3 up=vec3(.35,1.,.42), dn=vec3(1.,.55,.16), go=tr>0.?up:dn; float g=min(1.,abs(tr)); vec2 p=u-vec2(660.,352.); float r=length(p);
      if(u.x<275.){ float on=u.y<100.?smoothstep(.1,.3,k):u.y>610.?smoothstep(.1,.3,-k):-1.; if(on>=0.) c.rgb=mix(c.rgb,mix(vec3(.72),(u.y<100.?up:dn)*1.15,on),smoothstep(.35,.7,c.r));
        float y=352.-k*200.; vec3 kc=k>.01?up:k<-.01?dn:vec3(.92); float in1=smoothstep(w,-w,abs(u.x-136.)-11.)*step(min(y,352.),u.y)*step(u.y,max(y,352.)); c.rgb=mix(c.rgb,kc,in1);
        vec2 q=abs(u-vec2(136.,y))-vec2(74.,16.); float e=length(max(q,0.))+min(max(q.x,q.y),0.)-20.; c.rgb*=1.-.6*smoothstep(26.,0.,e); float sh=clamp(.5-(u.y-y)/72.,0.,1.); vec3 kn=mix(vec3(.30,.02,.01),vec3(.95,.16,.09),sh)+.35*smoothstep(.72,.9,sh); kn=mix(kn,vec3(1.),.8*smoothstep(3.+w,3.,abs(u.y-y))); c.rgb=mix(c.rgb,kn,smoothstep(w,-w,e)); }
      else if(r<330.){ float a=atan(p.x,-p.y); float arc=smoothstep(w,-w,abs(r-294.)-15.); c.rgb=mix(c.rgb,vec3(.07),arc*step(abs(a),2.62)); c.rgb=mix(c.rgb,mix(vec3(.55,.80,.95),go,g),arc*step(-2.62,a)*step(a,n));
        if(b>-5.){ vec2 x=vec2(sin(b),-cos(b)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))); float z=max(ac-(al-262.)*.62,al-318.); c.rgb=mix(c.rgb,vec3(0.),smoothstep(6.+w,6.,z)); c.rgb=mix(c.rgb,vec3(1.,.79,.2),smoothstep(w,-w,z)); }
        vec2 q=p-vec2(0.,176.); float i=floor(q.x/74.+1.5); if(i>=0.&&i<3.&&abs(q.y)<56.){ float v=i<.5?d.x:i<1.5?d.y:d.z; vec2 f=vec2((q.x/74.+1.5-i)*100.,q.y/.74); c.rgb=mix(c.rgb,mix(vec3(1.),go,g*.8),textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).r*step(.5,textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).a)); }
        vec2 h=vec2(abs(p.x),(p.y+88.)*sign(tr)); float ch=0.; for(int j=0;j<3;j++){ float jj=float(j), z=abs(h.y+(jj-1.)*34.-h.x*.62+16.)-8.; ch=max(ch,smoothstep(w,-w,z)*step(h.x,52.)*(.35+.65*step(abs(mod(s,3.)-jj-.5),.5))); } c.rgb=mix(c.rgb,go,ch*smoothstep(.15,.5,g));
        vec2 x=vec2(sin(n),-cos(n)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))), nd=max(ac-mix(13.,4.,clamp(al/270.,0.,1.)),max(al-272.,-al-50.)); c.rgb*=1.-.5*smoothstep(16.,0.,nd); c.rgb=mix(c.rgb,vec3(1.,.36,.16),smoothstep(w,-w,nd)); c.rgb=mix(c.rgb,vec3(.13),smoothstep(w,-w,r-30.)); }
      c.rgb*=1.+.25*lit; if(c.a<.02) discard; gl_FragColor=c; }`}));t.renderOrder=4,t.frustumCulled=!1,i.add(t);let n=0,s=0,r=0,a=0,l=0,c=new ae,h=(d,u,o)=>(c.set(d/il-.5,(.5-u/$r)*$r/il,0).applyMatrix4(t.matrixWorld).project(o),[(c.x+1)/2*innerWidth,(1-c.y)/2*innerHeight]);return{mesh:t,u:e,finger(d,u,o){if(!t.visible)return 0;let[v,_]=h(136,20,o),[y,m]=h(136,684,o),p=Math.max(26,(m-_)*.26);return Math.abs(d-(v+y)/2)<p&&u>_-10&&u<m+10?(m-_)*400/664:0},draw(d,{v:u,mark:o,lever:v,moving:_,on:y,half:m,xr:p},M){if(t.visible=y,!y){n=u,s=0;return}let E=u*3.6;s=gt(s,(u-n)/Math.max(d,.004),qt(d,5)),n=u,e.tr.value=Ie(s/7,-1,1)*(Math.abs(s)>.9?1:0),e.s.value=(e.s.value+d*7)%3,e.n.value=gt(e.n.value,Nc(E)*Math.PI/180,qt(d,12)),e.b.value=o?Nc(o*3.6)*Math.PI/180:-9,e.k.value=v;let g=Math.round(Ie(E,0,999)/5)*5;e.d.value.set(Math.floor(g/100),Math.floor(g/10)%10,g%10);let T=Math.round(v*10);T!==a&&(a=T,M(T)),l=_?1.2:l-d,r=gt(r,l>0?1:0,qt(d,9)),e.lit.value=r;let b=(p?.142:.176)*(1+.3*r),f=m*.43-b/2-.004,A=Ie((.25-f)/.06);t.scale.setScalar(b),p?t.position.set(-.215+.017*r,-.062+.016*r,-.43):t.position.set(-Math.min(.274+.016*r,f),-.106+.075*A+.028*r,-.43),t.rotation.set(-.2,.42,0,"YXZ")}}}var rn=i=>document.getElementById(i),Ft=new Xo({antialias:!0,powerPreference:"high-performance"}),Tn=new $n,Gt=new an(68,innerWidth/innerHeight,.07,9e4),mi=new Cn,lr=Math.PI/180;Ft.toneMapping=kn;Ft.lightSky=new URLSearchParams(location.search).has("light");Ft.outputColorSpace=$t;Ft.setPixelRatio(Math.min(devicePixelRatio,1.5));Ft.xr.enabled=!0;Ft.xr.setReferenceSpaceType("local-floor");Ft.xr.setFoveation(1);document.body.prepend(Ft.domElement);Tn.add(mi);mi.add(Gt);var Uc=()=>{if(Ft.xr.isPresenting)return;let i=innerWidth/innerHeight;Gt.aspect=i,Gt.fov=i>1?68:90,Gt.updateProjectionMatrix(),Ft.setSize(innerWidth,innerHeight)};Uc();addEventListener("resize",Uc);var rl=[],ws=i=>{let e=String(i?.message||i).slice(0,300);if(rl.length>3||rl.includes(e))return;rl.push(e),console.error(i);let t=rn("fault")||rn("page").appendChild(Object.assign(document.createElement("p"),{id:"fault",dir:"ltr"}));t.style.cssText="font:15px/1.4 monospace;color:#ffb0a0",t.textContent=rl.join(" | ")};Ft.debug.onShaderError=(i,e,t,n)=>ws("shader: "+(i.getShaderInfoLog(t)||"")+(i.getShaderInfoLog(n)||"")+(i.getProgramInfoLog(e)||""));Ft.domElement.addEventListener("webglcontextlost",()=>ws("graphics memory lost"));addEventListener("error",i=>ws(i.error||i.message));addEventListener("unhandledrejection",i=>ws(i.reason));(async()=>{let i=0,e=()=>{rn("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.min(99,Math.round(++i/17*100))}%`};await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]),await Jo(),e();let[t,n,s,r,a]=await Promise.all([Rh(Tn,e,Ft),Ch(Tn,e),Ph(Tn,Ft),Ih(Tn),qh(Tn)]),l={mode:"menu",flip:localStorage.getItem("air-flip")==="1",how:"",help:[],paused:!1},c=Xh(Tn),h=Yh(),d=sr(3.2,.52,1280),u=sr(1,.3,256);Tn.add(h,d,u),d.renderOrder=28,u.renderOrder=21;let o=1,v=0,_="go",y=()=>{},m=ed(s.G),p={id:null,way:0,y:0,from:0},M=(xe,De=1.8,Ne="#ffffff")=>{d.draw(xe+Ne,(Qe,R,U)=>{Qe.shadowColor="rgba(0,0,0,.6)",Qe.shadowBlur=18,Un(Qe,118);let J=Qe.measureText(xe).width;J>R*.94&&Un(Qe,118*R*.94/J),Qe.lineJoin="round",Qe.lineWidth=16,Qe.strokeStyle="rgba(8,12,18,.85)",Qe.strokeText(xe,R/2,U/2),Qe.shadowBlur=0,Qe.fillStyle=Ne,Qe.fillText(xe,R/2,U/2)}),v=o=De},E=Wh(t,n,r,{shout:M,pulse:(xe,De)=>y(xe,De),hole:()=>s.hole(),whole:()=>s.whole(),end:()=>{l.mode="end",_="go",b=.7,document.exitPointerLock?.()}}),g=E.G,T=E.me,b=0,f=null,A=()=>f||=(l.wait=!0,Promise.all([jh(Tn,t),Hh(Tn)]).then(([xe,De])=>{E.T.equip(xe,De),l.wait=!1}).catch(xe=>{f=null,l.wait=!1,l.lost=!0,ws(xe)})),D=xe=>{g.kind=xe,s.dress(xe);for(let De in n.own)n.own[De].visible=De===xe};D(localStorage.getItem("air-kind")in{p51:1,spit:1,f6f:1}?localStorage.getItem("air-kind"):"p51"),g.level=Ie(+(localStorage.getItem("air-level")??0),0,2);let P=xe=>{g.mission=xe,localStorage.setItem("air-mission",xe),xe===2&&A(),rn("bbomb").hidden=xe!==2};P(localStorage.getItem("air-mission")==="2"?2:1);let V=new st(new nn(2,2),new Zt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{d:{value:0},h:{value:0},g:{value:0}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform float d,h,g; varying vec2 u; void main(){ float r=length(u); float p=h*smoothstep(.55,1.35,r)*.75, q=g*smoothstep(.45,1.2,r); float a=1.-(1.-d)*(1.-p)*(1.-q); gl_FragColor=vec4(vec3(.5,.02,.0)*p*(1.-d)/max(a,.001),a); }"}));V.renderOrder=40,V.frustumCulled=!1,Tn.add(V);let k=xe=>{if(!xe||b>0)return;qe.switch(xe!=="menu");let[De,Ne]=xe.split(":");if(De==="kind")D(Ne),localStorage.setItem("air-kind",Ne);else if(De==="mission")P(+Ne),Ii(l.dev);else if(De==="level")g.level=+Ne,localStorage.setItem("air-level",Ne);else if(De==="flip")l.flip=!l.flip,localStorage.setItem("air-flip",l.flip?1:0);else if(De==="go"){if(g.mission===2&&!E.T.ready){A(),b=.3;return}Ii(l.dev),l.mode="fly",l.paused=!1,s.whole(),E.start(),C.set(0,0,-1).applyQuaternion(T.q),q(),b=.4}else De==="on"?(l.mode="fly",l.paused=!1,qe.loud(),q(),b=.3):De==="menu"&&(l.mode="menu",l.paused=!1,qe.loud(),s.whole(),E.menu(),_="go",b=.3)},F=()=>{l.mode==="fly"&&(l.mode="pause",l.paused=!0,_="on",b=.3,qe.guns(!1),document.exitPointerLock?.())},q=()=>{K.on&&!Xt&&Ft.domElement.requestPointerLock?.()?.catch?.(()=>{})},W={},K={on:!1,fire:!1,rocket:!1,bomb:!1,mx:0,my:0,look:0,x:0,y:0,held:!1},C=ue(0,0,-1),H=new Pr,$=ue(),G=new Rn;addEventListener("keydown",xe=>{if(!xe.repeat&&(W[xe.code]=!0,!!K.on&&(xe.code==="KeyP"&&(l.paused?k("on"):F()),xe.code==="KeyQ"&&E.spin(-1)&&qe.whizz(ue(-3,0,0)),xe.code==="KeyE"&&E.spin(1)&&qe.whizz(ue(3,0,0)),l.mode!=="fly"))){let De={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[xe.code];De&&(_=h.next(_,...De)),(xe.code==="Enter"||xe.code==="Space")&&k(_)}}),addEventListener("keyup",xe=>{W[xe.code]=!1}),addEventListener("blur",()=>{for(let xe in W)W[xe]=!1;K.fire=K.rocket=K.bomb=!1});let he=Ft.domElement;he.addEventListener("contextmenu",xe=>xe.preventDefault());let Re=(xe,De)=>(H.setFromCamera({x:xe/innerWidth*2-1,y:1-De/innerHeight*2},Gt),ce(H.ray)),ce=xe=>{if(h.updateMatrixWorld(!0),G.setFromNormalAndCoplanarPoint(ue(0,0,1).transformDirection(h.matrixWorld),ue().setFromMatrixPosition(h.matrixWorld)),!xe.intersectPlane(G,$))return null;let De=h.worldToLocal($.clone());return Math.abs(De.x)<Ss[0]/2&&Math.abs(De.y)<Ss[1]/2?h.at(De.x,De.y):null};he.addEventListener("mousemove",xe=>{if(!Xt){if(document.pointerLockElement)K.mx+=xe.movementX,K.my+=xe.movementY;else if(l.mode!=="fly"){let De=Re(xe.clientX,xe.clientY);De&&De!==_&&qe.hover(),De&&(_=De),he.style.cursor=De?"pointer":""}}}),he.addEventListener("mousedown",xe=>{if(!(Xt||!K.on)){if(l.mode!=="fly"){let De=Re(xe.clientX,xe.clientY);De&&k(De);return}if(!document.pointerLockElement)return q();xe.button===1?(xe.preventDefault(),K.bomb=!0):xe.button===2?K.rocket=!0:K.fire=!0}}),addEventListener("mouseup",xe=>{xe.button===1?K.bomb=!1:xe.button===2?K.rocket=!1:K.fire=!1}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&l.mode==="fly"&&K.on&&!Xt&&F()});let Z={id:null,x:0,y:0,sx:0,sy:0},Y=rn("pad");he.addEventListener("touchstart",xe=>{xe.preventDefault();for(let De of xe.changedTouches)if(l.mode!=="fly"){let Ne=Re(De.clientX,De.clientY);Ne&&k(Ne)}else p.id===null&&(p.way=m.finger(De.clientX,De.clientY,Gt))?Object.assign(p,{id:De.identifier,y:De.clientY,from:g.lever||0}):Z.id===null&&Object.assign(Z,{id:De.identifier,x:De.clientX,y:De.clientY,sx:0,sy:0})},{passive:!1});for(let xe of["touchend","touchcancel"])he.addEventListener(xe,De=>{for(let Ne of De.changedTouches)Ne.identifier===p.id&&(p.id=null)});he.addEventListener("touchmove",xe=>{xe.preventDefault();for(let De of xe.changedTouches)if(De.identifier===p.id){let Ne=Ie(p.from+(p.y-De.clientY)/(p.way/2),-1,1);g.lever=Math.abs(Ne)<.12?0:Ne,j("speed")}else if(De.identifier===Z.id){let Ne=Math.min(innerWidth,innerHeight)*.17;Z.sx=Ie((De.clientX-Z.x)/Ne,-1,1),Z.sy=Ie((De.clientY-Z.y)/Ne,-1,1)}},{passive:!1});for(let xe of["touchend","touchcancel"])he.addEventListener(xe,De=>{for(let Ne of De.changedTouches)Ne.identifier===Z.id&&(Z.id=null,Z.sx=Z.sy=0)});for(let[xe,De]of[["bfire","fire"],["brock","rocket"],["bbomb","bomb"]]){rn(xe).addEventListener("touchstart",Ne=>{Ne.preventDefault(),K[De]=!0},{passive:!1});for(let Ne of["touchend","touchcancel"])rn(xe).addEventListener(Ne,()=>{K[De]=!1})}rn("broll").addEventListener("touchstart",xe=>{xe.preventDefault(),E.spin(Z.sx<0?-1:1)},{passive:!1}),rn("bstop").addEventListener("touchstart",xe=>{xe.preventDefault(),F()},{passive:!1});let ee=xe=>[0,1].map(De=>{let Ne=Ft.xr[xe](De);return Ne.addEventListener("connected",Qe=>{Ne.userData.side=Qe.data.handedness,Ne.userData.src=Qe.data}),Ne.addEventListener("disconnected",()=>{Ne.userData.side=Ne.userData.src=null}),mi.add(Ne),Ne}),we=ee("getControllerGrip"),O=ee("getController"),ne=(xe,De=we)=>De.find(Ne=>Ne.userData.side===xe),me=xe=>ne(xe)?.userData.src?.gamepad;y=(xe,De)=>{for(let Ne of["left","right"])me(Ne)?.hapticActuators?.[0]?.pulse?.(Ie(xe),De)};let Ce=new st(new cs(.0025,.0025,1,6).rotateX(Math.PI/2).translate(0,0,-.5),new ls({color:"#ffd98a",transparent:!0,opacity:.75,depthTest:!1})),Oe=new st(new Er(.016,20),new ls({color:"#ffffff",depthTest:!1}));Ce.renderOrder=31,Oe.renderOrder=32,Ce.visible=Oe.visible=!1,Tn.add(Ce,Oe);let re="right",de={},Ue=null,oe={x:0,y:0,yaw:0,thr:0,bomb:!1,fire:!1,rocket:!1,aimed:!1},Se=new bt,Be=new bt,Ye=new bt,Xe=new bt,ke=new ct,nt=new ct,xt=new ct,z=ue(),tt=ue(),rt=ue(),Et=ue(1,1,1),Ve=new Sn(0,0,0,"YXZ"),Pt=ue(0,1,0),et=xe=>Math.abs(xe)<.12?0:(xe-Math.sign(xe)*.12)/.88,it=(xe,De)=>{Object.assign(oe,{x:0,y:0,yaw:0,thr:0,bomb:!1,fire:!1,rocket:!1,aimed:!1});let Ne=0;if(De){let Qe=me("left"),R=me("right"),U=!!R?.buttons[4]?.pressed,J=!!R?.buttons[5]?.pressed,Q=!!Qe?.buttons[5]?.pressed||!!Qe?.buttons[4]?.pressed,I=(R?.buttons[0]?.value||0)>.5,ve=(Qe?.buttons[0]?.value||0)>.5,Ae=et(R?.axes[2]||0),Pe=et(R?.axes[3]||0),ze=et(Qe?.axes[2]||0),Ge=et(Qe?.axes[3]||0),We=ne("right");if((R?.buttons[1]?.value||0)>.5&&We&&l.mode==="fly"?(Se.copy(We.quaternion),Ue||(Ue=Se.clone().invert()),Be.copy(Ue).premultiply(Se),z.set(0,1,0).applyQuaternion(Be),ge&&z.applyQuaternion(Xe.setFromAxisAngle(Pt,-ge.y)),Ae=Ie(Math.atan2(z.x,z.y)/.55,-1,1),Pe=Ie(Math.atan2(z.z,z.y)/.45,-1,1),Math.abs(Ae)<.07&&(Ae=0),Math.abs(Pe)<.07&&(Pe=0)):Ue=null,l.mode==="fly"){oe.x=Ae,Ne=Pe,oe.yaw=ze,oe.thr=-Ge,oe.fire=I,oe.rocket=ve;let $e=g.mission===2;oe.bomb=$e&&(U||(Qe?.buttons[1]?.value||0)>.5);let Je=!!R?.buttons[3]?.pressed||U&&!$e||J;Je&&!de.k&&E.spin(Ae<0||J&&!U?-1:1)&&qe.whizz(ue(2,0,0)),de.k=Je,Q&&!de.y&&F()}else{I&&!de.tr&&(re==="right"?k(_):re="right"),ve&&!de.tl&&(re==="left"?k(_):re="left");let $e=Math.abs(Ae)>Math.abs(ze)?Ae:ze,Je=Math.abs(Pe)>Math.abs(Ge)?Pe:Ge,ot=Math.max(Math.abs($e),Math.abs(Je))>.6;ot&&!de.big&&(_=Math.abs($e)>Math.abs(Je)?h.next(_,Math.sign($e),0):h.next(_,0,Math.sign(Je)),de.stick=3),de.big=ot,Q&&!de.y&&l.mode==="pause"&&k("on")}Object.assign(de,{tr:I,tl:ve,y:Q}),de.stick=(de.stick||0)-xe}else if(K.on){oe.thr=(W.KeyW?1:0)-(W.KeyS?1:0),oe.yaw=(W.KeyD?1:0)-(W.KeyA?1:0),oe.fire=K.fire||!!W.Space,oe.rocket=K.rocket||!!W.KeyX,oe.bomb=K.bomb||!!W.KeyF;let Qe=(W.ArrowRight?1:0)-(W.ArrowLeft?1:0),R=(W.ArrowDown?1:0)-(W.ArrowUp?1:0);if(Xt)oe.x=Math.sign(Z.sx)*Math.abs(Z.sx)**1.4,Ne=Math.sign(Z.sy)*Math.abs(Z.sy)**1.4;else if(Qe||R)K.kx=gt(K.kx||0,Qe,qt(xe,7)),K.ky=gt(K.ky||0,R,qt(xe,7)),oe.x=K.kx,Ne=K.ky,C.set(0,0,-1).applyQuaternion(T.q);else{K.kx=K.ky=0;let U=z.set(1,0,0).applyQuaternion(Gt.getWorldQuaternion(Se)),J=tt.set(0,1,0).applyQuaternion(Se),Q=.0021*(l.flip?-1:1);C.addScaledVector(U,K.mx*.0021).addScaledVector(J,-K.my*Q).normalize(),rt.copy(C).applyQuaternion(Ye.copy(T.q).invert()),Math.acos(Ie(-rt.z,-1,1))>.62&&(rt.set(rt.x,rt.y,0).normalize().multiplyScalar(Math.sin(.62)),rt.z=-Math.cos(.62),C.copy(rt).applyQuaternion(T.q));let ve=Math.atan2(rt.x,-rt.z),Ae=Math.atan2(rt.y,-rt.z),Pe=Math.abs(ve)<.02?0:ve;oe.x=Ie(Pe*3.4,-1,1),oe.y=Ie(Ae*4.2,-.8,1),oe.yaw=Ie(ve*5,-1,1),oe.aimed=!0}}K.mx=K.my=0,oe.aimed||(oe.y=Ie(Ne*(l.flip?-1:1),-1,1)),(b>0||l.mode!=="fly")&&(oe.fire=oe.rocket=oe.bomb=!1)},L={right:new ct().makeBasis(ue(0,1,0),ue(0,0,-1),ue(-1,0,0)),left:new ct().makeBasis(ue(0,-1,0),ue(0,0,-1),ue(1,0,0)),flat:new ct().makeBasis(ue(-1,0,0),ue(0,0,-1),ue(0,-1,0))},S=[0,0],ie=ue(),Me=ue(),le=(xe,De)=>{a.forEach((Ne,Qe)=>{let R=Ne.left?"left":"right",U=ne(R),J=Ne.left?s.lever:s.stick.a.visible?s.stick.a:s.stick.b;J.updateMatrix(),nt.copy(J.matrix).multiply(xt.makeTranslation(...Ne.left?_e.left:_e.right)).multiply(xt.makeRotationFromEuler(Ne.left?_e.le:_e.re)).multiply(Ne.left?L.flat:L.right),nt.decompose(ie,Se,rt);let Q=0;De&&U?.visible&&U.position.lengthSq()>.001&&(U.updateMatrixWorld(!0),xt.copy(ke).invert().multiply(U.matrixWorld).multiply(L[R]).decompose(Me,Be,rt),Q=ie.distanceTo(Me)>.4||l.mode!=="fly"?1:0),S[Qe]=gt(S[Qe],Q,qt(xe,9)),S[Qe]>.01&&(ie.lerp(Me,S[Qe]),Se.slerp(Be,S[Qe]));let I=Ne.u;I.uM.value=ke,I.uH.value.compose(ie,Se,Et),I.uOp.value=S[Qe]*.6,I.u0.value.set(0,-.116,-.025).applyMatrix4(I.uH.value);let ve=Ne.left?-1:1;I.u2.value.set(ve*.2,-.27,.1),I.u1.value.copy(I.u2.value).add(I.u0.value).multiplyScalar(.5).add(z.set(ve*.13,-.12,.05))})},_e={right:ue(0,.425,.031),left:ue(.022,.15,0),re:new Sn(-.12,.25,0),le:new Sn(.25,0,0)},be=xe=>{let De=s.u.uN.value,Ne=T.v*3.6,Qe=Math.max(0,T.p.y-0),R=z.set(0,0,-1).applyQuaternion(T.q),U=T.vel.y,J=Math.atan2(R.x,-R.z),Q=g.falling?1:0,I=qt(xe,6),ve=(ze,Ge)=>{De[ze].x+=(Ge*lr-De[ze].x)*I};ve(0,-150+300*Ie(Ne/800)),De[1].x=Qe%1e3/1e3*6.2832,De[1].y=Qe/1e4*6.2832,ve(3,Ie(U/40,-1,1)*170),ve(4,Ie(T.bank,-1,1)*26),De[4].y=gt(De[4].y,Ie(-T.yaw*.5,-.3,.3),I),De[5].x=J,ve(6,-135+270*(.25+.62*T.thr)*(Q?.1:1)),ve(7,-135+270*(.42+.26*T.thr));let Ae=1-g.hull/_t[g.kind].hull;ve(8,-135+270*(.66+Ae*.3)),ve(9,-135+270*(.68-Ae*.5)),ve(10,-135+270*(.86-g.t*4e-4));let Pe=new Date;De[11].x=Pe.getMinutes()/60*6.2832,De[11].y=(Pe.getHours()%12/12+Pe.getMinutes()/720)*6.2832,s.u.uAtt.value.set(Math.asin(Ie(R.y,-1,1)),T.bank),s.u.uWarn.value.set(Ae>.62&&g.t%.6<.3?1:.04,g.rockets>0?1:.04)},se=()=>{let xe=_t[g.kind];if(g.mode==="menu"){s.words.forEach(I=>{I.visible=!1});return}s.words.forEach(I=>{I.visible=!0});let De=(I,ve,Ae)=>{let Pe=I.createLinearGradient(0,0,0,Ae);Pe.addColorStop(0,"#26282a"),Pe.addColorStop(1,"#121314"),I.fillStyle=Pe,I.beginPath(),I.roundRect(2,2,ve-4,Ae-4,22),I.fill(),I.strokeStyle="#5e6058",I.lineWidth=5,I.stroke();for(let[ze,Ge]of[[20,20],[ve-20,20],[20,Ae-20],[ve-20,Ae-20]])I.fillStyle="#8b887d",I.beginPath(),I.arc(ze,Ge,8,0,7),I.fill(),I.strokeStyle="#222",I.lineWidth=3,I.beginPath(),I.moveTo(ze-5,Ge-4),I.lineTo(ze+5,Ge+4),I.stroke()},Ne="#e9e2c8",Qe=(I,ve,Ae,Pe,ze,Ge=74,We=124)=>{let $e=[...Pe],Je=$e.reduce((wt,vt)=>wt+(vt==="."?24:Ge+6),0),ot=ve-Je/2;for(let wt of $e){if(wt==="."){I.fillStyle=Ne,I.beginPath(),I.arc(ot+11,Ae+We/2-12,7,0,7),I.fill(),ot+=24;continue}let vt=I.createLinearGradient(0,Ae-We/2,0,Ae+We/2);vt.addColorStop(0,"#77715c"),vt.addColorStop(.3,"#f3ecd2"),vt.addColorStop(.7,"#e6dcbb"),vt.addColorStop(1,"#6a6450"),I.fillStyle=vt,I.fillRect(ot,Ae-We/2,Ge,We),I.fillStyle=ze,Un(I,We*.86),I.textAlign="center",I.fillText(wt,ot+Ge/2,Ae+5),ot+=Ge+6}},R=(g.togo/1e3).toFixed(1),U=g.togo<5e3;s.words[0].draw([R,g.left,U,g.mission].join(),(I,ve,Ae)=>{De(I,ve,Ae),I.fillStyle=Ne,Un(I,44);let Pe=g.mission===2;I.fillText(Pe?"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA":"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",ve*.78,Ae*.21),I.fillText(Pe?"\u05E7\u05F4\u05DE \u05DC\u05EA\u05D7\u05E0\u05D4":"\u05E7\u05F4\u05DE \u05DC\u05D2\u05E9\u05E8",ve*.32,Ae*.21),Qe(I,ve*.78,Ae*.6,String(g.left),"#1b1a16"),Qe(I,ve*.32,Ae*.6,R.padStart(4,"0"),U?"#b3220f":"#1b1a16")});let J=Math.round(Ie(g.hull/xe.hull)*24),Q=Math.round(g.heat*24);s.words[1].draw([J,Q,g.rockets,g.lives,g.jam>0,g.mission,g.bombs].join(),(I,ve,Ae)=>{De(I,ve,Ae);let Pe=(Ge,We,$e,Je)=>{I.fillStyle=Ne,Un(I,42),I.textAlign="right",I.fillText(Ge,ve-38,We);let ot=40,wt=ve-210;I.fillStyle="#060707",I.fillRect(ot,We-19,wt,36);for(let vt=0;vt<24;vt++)I.fillStyle=vt<$e?Je:"rgba(233,226,200,.10)",I.fillRect(ot+wt-(vt+1)*wt/24+2,We-15,wt/24-4,28)};Pe("\u05DE\u05D8\u05D5\u05E1",Ae*.21,J,J>14?"#b9cf8a":J>7?"#f0b83f":"#f0573a"),Pe("\u05D7\u05D5\u05DD",Ae*.43,Q,g.jam>0?"#ff4a2a":"#e9964a"),I.fillStyle=Ne,Un(I,42),I.textAlign="right",I.fillText("\u05E8\u05E7\u05D8\u05D5\u05EA",ve-38,Ae*.72);let ze=g.mission===2;if(ze)for(let Ge=0;Ge<2;Ge++){let We=214+Ge*42,$e=Ae*.71;I.fillStyle=Ge<g.bombs?"#c9d18a":"rgba(233,226,200,.16)",I.beginPath(),I.ellipse(We,$e+6,15,26,0,0,7),I.fill(),I.fillRect(We-5,$e-32,10,16),I.fillRect(We-15,$e-34,30,8)}for(let Ge=0;Ge<(ze?Math.min(4,xe.rockets):xe.rockets);Ge++){let We=ve-208-Ge*34,$e=Ae*.71;I.fillStyle=Ge<g.rockets?"#f0b83f":"rgba(233,226,200,.16)",I.beginPath(),I.moveTo(We,$e-34),I.quadraticCurveTo(We+11,$e-20,We+10,$e-6),I.lineTo(We+10,$e+18),I.lineTo(We+15,$e+32),I.lineTo(We-15,$e+32),I.lineTo(We-10,$e+18),I.lineTo(We-10,$e-6),I.quadraticCurveTo(We-11,$e-20,We,$e-34),I.fill()}for(let Ge=0;Ge<Math.max(0,g.lives);Ge++){let We=52+Ge*38,$e=Ae*.71;I.fillStyle=Ne,I.fillRect(We-15,$e-7,30,9),I.fillRect(We-3,$e-22,6,42),I.fillRect(We-8,$e+13,16,6)}I.textAlign="center"})},fe=ue(),ye=ue(),x=ue(),w=()=>{if(c.begin(),u.visible=!1,l.mode!=="fly"||g.falling)return c.end();Se.copy(Gt.getWorldQuaternion(Be)),x.set(0,0,-1).applyQuaternion(T.q),fe.set(1,0,0).applyQuaternion(T.q),ye.set(0,1,0).applyQuaternion(T.q);let xe=null,De=1e9;for(let U of g.foes){if(U.state==="fall"||U.state==="gone")continue;z.copy(U.p).sub(T.p),U.car&&(z.y+=2.5);let J=z.length(),Q=z.dot(x)/J;if(U.car)Q>.2&&(g.mark===U?J>190:U.k==="flak"?J>150&&J<1700:U.k==="loco"&&J>330)&&c.put(1,z.clone().divideScalar(J),Ie(9/J,.009,.1),U.k==="flak"?"#ff6a4a":"#ffc94d",Se,g.mark===U?.95:.6),J<De&&(De=J,xe={f:U,d:J,fr:Q,dir:z.clone().divideScalar(J)});else if(U.big||J<2500){let I=Ie(_t[U.k].span*1.25/J,.01,.3);Q>.2&&(J>330||g.mark===U&&J>190)&&c.put(1,z.clone().divideScalar(J),I,U.big?"#ffc94d":"#ff6a4a",Se,g.mark===U?.95:.55);let ve=J*(U.big?1:.45)*(Q>.75?1:1.5);ve<De&&(De=ve,xe={f:U,d:J,fr:Q,dir:z.clone().divideScalar(J)})}}let Ne=g.lead;if(Ne&&Ne.r<1150&&c.put(0,Ne.dir,.016,Ne.an<Ms[g.level].help*lr&&Ne.r<(Ne.f.big?1e3:480)?"#ff4a2a":"#ffffff",Se,1),Ne&&Ne.r<1150){let U=1-(Ne.f.wound||0);c.put(5,Ne.dir,.025,U>.6?"#ffffff":U>.3?"#ffc94d":"#ff5a3a",Se,.9,0,40,Ie(U)),g.bite>.05&&c.put(6,Ne.dir,.021+(1-g.bite)*.008,"#ffffff",Se,g.bite)}if(g.hurt>.05&&g.from){tt.copy(g.from).sub(T.p);let U=tt.dot(fe),J=tt.dot(ye);c.put(7,x,.23,"#ff3a22",T.q,g.hurt*.9,Math.atan2(-U,J))}if(xe)if(xe.fr<.86){let U=xe.dir.dot(fe),J=xe.dir.dot(ye),Q=Math.hypot(U,J)||1;g.mark||c.put(2,z.copy(x).addScaledVector(fe,U/Q*.21).addScaledVector(ye,J/Q*.21).normalize(),.036,xe.f.big?"#ffc94d":"#ff6a4a",T.q,.95,Math.atan2(-U,J))}else{let U=g.mark?{dir:z.copy(g.mark.p).sub(T.p).normalize().clone(),d:g.mark.p.distanceTo(T.p)}:xe;if(U.d>180){let J=U.d>950?(U.d/1e3).toFixed(1)+" \u05E7\u05F4\u05DE":Math.round(U.d/10)*10+" \u05DE\u05F3";u.draw(J,(I,ve,Ae)=>{Un(I,52),I.lineWidth=9,I.strokeStyle="rgba(8,12,18,.7)",I.strokeText(J,ve/2,Ae/2),I.fillStyle="#fff",I.fillText(J,ve/2,Ae/2)}),u.visible=!0;let Q=Ie(_t[xe.f.k].span*1.25/U.d,.01,.3);u.position.copy(U.dir).multiplyScalar(40).addScaledVector(tt.set(0,1,0).applyQuaternion(Se),-(Q+.014)*40),u.quaternion.copy(Se),u.scale.setScalar(3.4)}}{z.copy(E.mate.p).sub(T.p);let U=z.length();U>60&&U<1500&&z.dot(x)/U>.3&&c.put(3,z.divideScalar(U).clone().addScaledVector(ye,.02),.007,"#8fd0ff",Se,.75)}if(g.drop&&g.bombs>0){z.copy(g.drop.p).sub(T.p);let U=z.length();c.put(8,z.divideScalar(U).clone(),g.drop.hot?.036:.029,g.drop.hot?"#ff3a22":"#8fe0ff",Se,g.drop.hot?1:.85)}let Qe=z.copy(g.mission===2&&E.T.ready?E.T.R.spot(E.T.R.end,tt):E.BRIDGE).sub(T.p),R=Qe.length();Qe.dot(x)/R>.3&&g.togo<12e3&&c.put(3,Qe.divideScalar(R).clone(),.012,"#6fd0ff",Se,.9),oe.aimed&&!Ft.xr.isPresenting&&c.put(4,C,.021,"#ffffff",Se,.8),c.end()},N=new Set(JSON.parse(localStorage.getItem("air-told")||"[]")),j=xe=>{N.has(xe)||(N.add(xe),localStorage.setItem("air-told",JSON.stringify([...N])))},pe=0,X=(xe,De)=>{if(l.mode!=="fly"||g.falling)return;let Ne=(U,J,Q)=>De?U:Xt?Q:J;if(Math.abs(oe.x)>.3&&j("fly"),oe.thr&&j("speed"),g.shots>12&&j("gun"),g.rockets<_t[g.kind].rockets&&j("rocket"),g.spin>0&&j("roll"),g.bombed1&&j("bomb"),(pe-=xe)>0||v>-.6||g.t<5)return;let Qe=g.lead?.r??9999,R=[["fly",g.t>5,Ne("\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D4\u05D6\u05D9\u05D6 \u05D0\u05EA \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA")],["gun",Qe<800,Ne("\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05D0\u05E9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC")],["rocket",Qe<420&&N.has("gun"),Ne("\u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D4","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D4","\u05E8\u05E7\u05D8\u05D4: \u05E4\u05D9\u05E6\u05D5\u05E5 \u05D2\u05D3\u05D5\u05DC")],["bomb",g.mission===2&&g.drop?.hot&&g.bombs>0,Ne("\u05D4\u05E2\u05D9\u05D2\u05D5\u05DC \u05D0\u05D3\u05D5\u05DD: A, \u05DC\u05D4\u05D8\u05D9\u05DC \u05E4\u05E6\u05E6\u05D4!","\u05D4\u05E2\u05D9\u05D2\u05D5\u05DC \u05D0\u05D3\u05D5\u05DD: F, \u05DC\u05D4\u05D8\u05D9\u05DC \u05E4\u05E6\u05E6\u05D4!","\u05D4\u05E2\u05D9\u05D2\u05D5\u05DC \u05D0\u05D3\u05D5\u05DD: \u05DC\u05D4\u05D8\u05D9\u05DC \u05E4\u05E6\u05E6\u05D4!")],["speed",g.t>16&&N.has("gun"),Ne("\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","W \u05D5-S: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05EA \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA")],["roll",g.hurt>0&&N.has("gun"),Ne(g.mission===2?"\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! B: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA":"\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! A: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! \u05D2\u05DC\u05D2\u05D5\u05DC: \u05DC\u05D4\u05EA\u05D7\u05DE\u05E7")]].find(([U,J])=>J&&!N.has(U));R&&(M(R[2],2.6,"#bfe6ff"),pe=7)},B=0,Te=+(localStorage.getItem("air-scale")||1),te=1,He=1,Le=0,ge=null,Ke=0,at=0,Ot=0,_n=0,yn=0,kt=0,Mn=0,bn=ue(),gi=new URLSearchParams(location.search).has("fps");function Ts(xe){let De=xe-Ke,Ne=Ie(De/1e3||.014,.001,.045);Ke=xe;let Qe=Ft.xr.isPresenting;if(Qe&&(yn++,(kt+=De)>2e3)){let I=yn/kt*1e3;gi&&M(`${Math.round(I)}`,1.2),I<64&&l.mode==="fly"&&(t.share>.45?t.share-=.2:B<1?B=1:++Mn>3&&(Mn=0,localStorage.setItem("air-scale",Math.max(.7,Te-.1).toFixed(2)))),yn=kt=0}if(b-=Ne,it(Ne,Qe),!l.paused){if(at+=Ne,Vn.uT.value=at,te=g.slow>0?.34:1,g.slow=(g.slow||0)-Ne,te<1&&He>.95&&qe.slow(),He=gt(He,te,qt(Ne,te<1?22:5)),g.lead&&!oe.aimed&&g.lead.r<900&&g.lead.an<5*lr){let I=gt(.5,1,Ie(g.lead.an/(5*lr)));oe.x*=I,oe.y*=I}if(E.update(Ne*He,oe),g.mission===2&&E.T.ready&&l.mode==="fly"&&E.T.head){let I=E.T.head;qe.train(I.state==="fly"?z.copy(I.p).sub(T.p):null,I.v)}else qe.train(null);r.wind(T.vel,l.mode==="fly"?Ie((T.v-60)/110):.4)}let R=g.shake*(Qe?.35:1)+g.rough*(Qe?.12:.35);if(bn.set(Ee(-1,1),Ee(-1,1),Ee(-1,1)).multiplyScalar(l.paused?0:R*.008+(T.pull>3?.001:3e-4)),l.paused||(bn.z+=g.kick*(Qe?.0035:.01),bn.y+=g.kick*.0016),Qe){!ge&&Gt.position.lengthSq()>.001&&(z.set(0,0,-1).applyQuaternion(Gt.quaternion),ge={p:Gt.position.clone(),y:Math.atan2(-z.x,-z.z)});let I=ge||{p:ue(0,1.6,0),y:0};Se.setFromAxisAngle(Pt,-I.y),mi.quaternion.copy(T.q).multiply(Se),mi.position.copy(I.p).applyQuaternion(mi.quaternion).multiplyScalar(-1).add(bn)}else{mi.quaternion.copy(T.q),mi.position.copy(bn),Gt.position.set(0,0,0),rt.copy(C).applyQuaternion(Ye.copy(T.q).invert());let I=oe.aimed&&l.mode==="fly"?Ie(Math.atan2(rt.x,-rt.z),-.6,.6)*.5:oe.x*.1,ve=oe.aimed&&l.mode==="fly"?Ie(Math.atan2(rt.y,-rt.z),-.6,.6)*.45:oe.y*.06,Ae=qt(Ne,7);K.x=gt(K.x,l.mode==="fly"?-I:0,Ae),K.y=gt(K.y,l.mode==="fly"?ve:-.03,Ae),Gt.rotation.set(K.y-.045,K.x+bn.x*1.2,bn.y,"YXZ"),W.KeyC&&(Gt.rotation.y+=Math.PI*.8)}mi.updateMatrixWorld(!0),Gt.isXR=Qe,Vn.uO.value.copy(T.p),ke.makeRotationFromQuaternion(T.q);let U=t.inside(T.p);Vn.uWhite.value=U*U*.03,U>.3&&(g.shake=Math.max(g.shake,.14*U)),Vn.uGlow.value.setRGB(1,.62,.3).multiplyScalar(Math.max(0,g.flash-.35)*.9),s.pose(ke,T.q,oe.x,(oe.aimed,oe.y),.5+.5*(g.lever||0)),s.u.uFlash.value=Math.min(1.4,g.flash),s.sight.uHit.value=g.lead&&g.lead.an<Ms[g.level].help*lr&&g.lead.r<(g.lead.f.big?1e3:480)?1:0,be(Ne),se(),le(Ne,Qe);let J=n.own[g.kind],Q=_t[g.kind].eye;if(nt.copy(ke).multiply(xt.makeTranslation(-Q[0],-Q[1]-.06,-Q[2])),J.matrix.copy(nt),J.matrixWorldNeedsUpdate=!0,J.material.uniforms.uSoot.value=Ie(1-g.hull/_t[g.kind].hull-.3),n.begin(),E.draw(),l.mode==="menu"&&(Be.setFromAxisAngle(Pt,.62+Math.sin(at*.35)*.22).premultiply(T.q).multiply(Se.setFromAxisAngle(z.set(0,0,1),.32+Math.sin(at*.5)*.12)),tt.set(Math.sin(at*.4)*.6,6.1+Math.sin(at*.7)*.25,-19).applyQuaternion(T.q).add(T.p),z.set(..._t[g.kind].props[0].slice(0,2),0).applyQuaternion(Be),tt.sub(z),n.put(g.kind,tt,Be,T.p,{fine:!0})),n.spin(g.kind,nt),n.end(),l.paused||r.update(Ne*He,T.p,t.h),t.update(Ne,T.p,Gt),E.T.ready&&E.T.R.update(T.p,Gt),w(),h.visible=l.mode!=="fly",h.visible&&(h.paint(g,_,l),z.set(0,l.mode==="menu"?-.12:.05,Qe?-2.5:-2.05).applyQuaternion(T.q),h.position.copy(z),h.quaternion.copy(T.q),!Qe&&Gt.aspect<1.62&&h.position.copy(z.multiplyScalar(1.62/Gt.aspect))),Ce.visible=Oe.visible=!1,Qe&&h.visible){let I=ne(re,O);if(I?.visible){I.updateMatrixWorld(!0),H.ray.origin.setFromMatrixPosition(I.matrixWorld),H.ray.direction.set(0,0,-1).transformDirection(I.matrixWorld);let ve=ce(H.ray);Ce.position.copy(H.ray.origin),Ce.quaternion.setFromRotationMatrix(I.matrixWorld),Ce.scale.z=ve===null?1.2:$.distanceTo(H.ray.origin),Ce.visible=!0,ve!==null&&(Oe.visible=!0,Oe.position.copy($),Oe.quaternion.copy(h.quaternion),ve&&!(de.stick>0)&&(ve!==_&&(y(.25,20),qe.hover()),_=ve))}}if(l.paused||m.draw(Ne,{v:T.v,mark:g.mission===2?0:Ms[g.level].slow,lever:g.lever||0,moving:l.mode==="fly"&&(oe.thr||p.id!==null),on:l.mode==="fly",xr:Qe,half:Math.tan(Gt.fov*lr/2)*Gt.aspect},I=>{l.mode==="fly"&&(qe.hover(),y(I===0||Math.abs(I)===10?.7:.3,I===0?45:18))}),X(Ne,Qe),v-=Ne,d.visible=v>0&&!h.visible,d.visible){d.position.set(0,Qe?1.15:.98,-4.4).applyQuaternion(T.q),d.quaternion.copy(T.q),d.material.uniforms.a.value=Ie(v*3);{let I=o-v;d.scale.setScalar(1+.35*Math.exp(-I*14)-.06*Math.exp(-I*5))}}V.material.uniforms.d.value=g.dark,V.material.uniforms.h.value=g.hurt,V.material.uniforms.g.value=Ie((T.pull-5)*.22,0,.7),V.visible=g.dark>.002||g.hurt>.002||T.pull>5,x.set(0,0,-1).applyQuaternion(Gt.getWorldQuaternion(Se)),ye.set(0,1,0).applyQuaternion(Se),qe.ears(x,ye),qe.air(l.mode==="fly"&&!l.paused?Math.max(g.rough*.8,Ie(g.shake)*.3,Vn.uWhite.value>.004?.4:0):0,l.mode==="fly"&&!l.paused&&!g.falling&&g.hull<_t[g.kind].hull*.3),(Le-=Ne)<0&&(Le=.06,qe.others(l.paused||l.mode!=="fly"?[]:g.foes.filter(I=>I.state!=="gone"&&!I.car).map(I=>({d:I.p.distanceToSquared(T.p),f:I})).sort((I,ve)=>I.d-ve.d).slice(0,3).filter(I=>I.d<49e4).map(({f:I})=>({big:I.big,p:I.p.clone().sub(T.p),v:(I.vel&&I.state==="fall"?I.vel:I.v2||I.v).clone().sub(T.vel)})))),qe.fly(.45+T.thr*.5,T.thr,T.v,T.pull,l.mode==="fly"&&g.hull<_t[g.kind].hull*.38?1:0,l.paused?.15:g.falling?.5:1),Qe&&l.mode==="fly"&&Math.random()<.2&&y(.04+T.thr*.05,16),Y&&(Y.hidden=!(Xt&&K.on&&l.mode==="fly")),Qe||(he.style.cursor=l.mode==="fly"?"none":he.style.cursor==="none"?"":he.style.cursor),(!Yt||Ot++%(B?5:2)===0)&&s.shade(T.q),Ft.render(Tn,Gt)}let cr=["\u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9: \u05D4\u05D9\u05D2\u05D5\u05D9. \u05D0\u05D5 \u05DC\u05DC\u05D7\u05D5\u05E5 \u05E2\u05DC \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D4\u05D9\u05DE\u05E0\u05D9\u05EA \u05D5\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05D9\u05D3 \u05DB\u05DE\u05D5 \u05E1\u05D8\u05D9\u05E7 \u05D0\u05DE\u05D9\u05EA\u05D9","\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA","\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05E7\u05D3\u05D9\u05DE\u05D4 \u05DE\u05D4\u05E8, \u05D0\u05D7\u05D5\u05E8\u05D4 \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 A \u05D0\u05D5 B: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],Es=["\u05D4\u05E2\u05DB\u05D1\u05E8: \u05DC\u05D0\u05DF \u05DC\u05D8\u05D5\u05E1 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA","W \u05DE\u05D4\u05E8, S \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA \xB7 P: \u05D4\u05E4\u05E1\u05E7\u05D4","C: \u05DE\u05D1\u05D8 \u05DC\u05D0\u05D7\u05D5\u05E8 \xB7 \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05D7\u05E6\u05D9\u05DD, \u05E8\u05D5\u05D5\u05D7 \u05D5-X","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],$i=["\u05D0\u05E6\u05D1\u05E2 \u05D1\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA","\u05D4\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD, \u05E8\u05E7\u05D8\u05D5\u05EA \u05D5\u05D2\u05DC\u05D2\u05D5\u05DC","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],As="\u05D4\u05E2\u05D9\u05D2\u05D5\u05DC \u05D4\u05EA\u05DB\u05D5\u05DC \u05DE\u05E8\u05D0\u05D4 \u05D0\u05D9\u05E4\u05D4 \u05EA\u05D9\u05E4\u05D5\u05DC \u05D4\u05E4\u05E6\u05E6\u05D4. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05DC\u05D4\u05D8\u05D9\u05DC",Kr=[cr[0],"\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 A: \u05E4\u05E6\u05E6\u05D4","\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05E7\u05D3\u05D9\u05DE\u05D4 \u05DE\u05D4\u05E8, \u05D0\u05D7\u05D5\u05E8\u05D4 \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 B: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA",As],Ki=[Es[0],"F \u05D0\u05D5 \u05D4\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D4\u05D0\u05DE\u05E6\u05E2\u05D9: \u05E4\u05E6\u05E6\u05D4",Es[1],As],al=[$i[0],"\u05D4\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD, \u05E8\u05E7\u05D8\u05D5\u05EA, \u05E4\u05E6\u05E6\u05D4 \u05D5\u05D2\u05DC\u05D2\u05D5\u05DC",As],Ii=xe=>{l.dev=xe;let De=g.mission===2;l.help=xe==="vr"?De?Kr:cr:Xt?De?al:$i:De?Ki:Es,l.how=De?xe==="vr"?"\u05E1\u05D8\u05D9\u05E7 \u05D9\u05DE\u05E0\u05D9: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \xB7 \u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 A: \u05E4\u05E6\u05E6\u05D4 \xB7 B: \u05D2\u05DC\u05D2\u05D5\u05DC":Xt?"\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D9\u05E8\u05D9, \u05E8\u05E7\u05D8\u05D5\u05EA \u05D5\u05E4\u05E6\u05E6\u05D4":"\u05E2\u05DB\u05D1\u05E8: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 F: \u05E4\u05E6\u05E6\u05D4 \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC":xe==="vr"?"\u05E1\u05D8\u05D9\u05E7 \u05D9\u05DE\u05E0\u05D9: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \xB7 \u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 A: \u05D2\u05DC\u05D2\u05D5\u05DC":Xt?"\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D9\u05E8\u05D9 \u05D5\u05E8\u05E7\u05D8\u05D5\u05EA":"\u05E2\u05DB\u05D1\u05E8: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC"};Ii("pc"),h.pics=n.photos(Ft),h.map=t.photo(),h.map2=t.photo2(),h.visible=d.visible=u.visible=!1,Ft.setAnimationLoop(Ts),rn("say").textContent="\u05D0\u05EA\u05D4 \u05D1\u05EA\u05D0 \u05D4\u05D8\u05D9\u05D9\u05E1. \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05EA \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD, \u05D0\u05D5 \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05EA \u05D4\u05E8\u05DB\u05D1\u05EA.",rn("pc").disabled=!1;let Rs=xe=>{rn("page").hidden=!xe,rn("page").style.display=xe?"":"none"};rn("pc").onclick=()=>{qe.start(),K.on=!0,Ii("pc"),Rs(!1),Xt&&document.documentElement.requestFullscreen?.()?.then?.(()=>screen.orientation?.lock?.("landscape")?.catch?.(()=>{}))?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(rn("vr").hidden=!1,rn("vr").disabled=!1,rn("vr").onclick=async()=>{qe.start();let xe;try{xe=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]})}catch(De){return ws(De)}Rs(!1),K.on=!1,ge=null,Ii("vr"),xe.addEventListener("end",()=>{Rs(!0),Uc(),l.mode==="fly"&&F()}),xe.addEventListener("visibilitychange",()=>{xe.visibilityState==="hidden"&&F()}),Ft.xr.setFramebufferScaleFactor(Te);try{await Ft.xr.setSession(xe),Ft.xr.setFoveation(1)}catch(De){ws(De),xe.end().catch(()=>{});return}try{xe.supportedFrameRates?.includes(72)&&xe.updateTargetFrameRate(72)?.catch?.(()=>{})}catch{}Ft.xr.getReferenceSpace()?.addEventListener?.("reset",()=>{ge=null})}),window.air={pick:P,TH:m,get R(){return E.T.R},sound:qe,r:Ft,scene:Tn,cam:Gt,rig:mi,W:t,C:s,F:E,G:g,me:T,S:l,fx:r,U:Vn,pc:K,keys:W,H:a,HOLD:_e,B:h,inp:oe,aim:C,press:k,pause:F,tick:Ts,dress:D,craft:n,V:ue,home:()=>ge,over:()=>_}})().catch(i=>{rn("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
