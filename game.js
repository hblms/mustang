(()=>{var cu=0,Ol=1,uu=2;var Cr=1,hu=2,Xs=3,oi=0,rn=1,It=2,ls=0,mn=1,Bl=2,zl=3,kl=4,xn=5;var cs=100,du=101,fu=102,pu=103,mu=104,gu=200,Pr=201,vu=202,xu=203,Hl=204,Ys=205,_u=206,yu=207,Mu=208,Su=209,bu=210,wu=211,Tu=212,Eu=213,Au=214,Aa=0,Ra=1,Ca=2,zs=3,Pa=4,Ia=5,La=6,Da=7,Vl=0,Ru=1,Cu=2,On=0,Gl=1,Wl=2,ql=3,Xl=4,Yl=5,Zl=6,Jl=7;var $l=300,bi=301,Hi=302,Ir=303,Lr=304,ks=1e3,ti=1001,Na=1002,Vt=1003,io=1004;var Kl=1005;var on=1006,Pu=1007;var us=1008;var _n=1009,Ql=1010,jl=1011,Zs=1012,so=1013,Rn=1014,Cn=1015,Pn=1016,ro=1017,ao=1018,hs=1020,ec=35902,tc=35899,nc=1021,ic=1022,Jn=1023,ii=1026,li=1027,Dr=1028,oo=1029,Vi=1030,lo=1031;var co=1033,Nr=33776,Ur=33777,Fr=33778,Or=33779,uo=35840,ho=35841,fo=35842,po=35843,mo=36196,go=37492,vo=37496,xo=37488,_o=37489,Br=37490,yo=37491,Mo=37808,So=37809,bo=37810,wo=37811,To=37812,Eo=37813,Ao=37814,Ro=37815,Co=37816,Po=37817,Io=37818,Lo=37819,Do=37820,No=37821,Uo=36492,Fo=36494,Oo=36495,Bo=36283,zo=36284,zr=36285,ko=36286;var dr=2300,Ua=2301,Ta=2302,Pl=2303,Il=2400,Ll=2401,Dl=2402;var Iu=3200;var sc=0,Lu=1,wi="",Kt="srgb",fr="srgb-linear",pr="linear",Rt="srgb";var Ea=7680;var Du=519,Nu=512,Uu=513,Fu=514,kr=515,Ou=516,Bu=517,rc=518,ac=519,zu=35044,In=35048;var oc="300 es",Nn=2e3,mr=2001;function td(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var nd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nd.Float16Array=Float16Array);function id(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ku(){let i=gr("canvas");return i.style.display="block",i}var Oc={},Hs=null;function lc(...i){let e="THREE."+i.shift();Hs?Hs("log",e,...i):console.log(e,...i)}function Hu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ct(...i){i=Hu(i);let e="THREE."+i.shift();if(Hs)Hs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=Hu(i);let e="THREE."+i.shift();if(Hs)Hs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ni(...i){let e=i.join(" ");e in Oc||(Oc[e]=!0,ct(...i))}function Vu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gu={[Aa]:Aa,[Ca]:La,[Pa]:Pa,[zs]:Ia,[Ra]:Ra,[La]:Ca,[Da]:Da,[Ia]:zs},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ol=Math.PI/180,Fa=180/Math.PI;function Hr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function sd(i,e){return(i%e+e)%e}function ll(i,e,t){return(1-t)*i+t*e}function Ho(i){return Math.pow(2,Math.floor(Math.log2(i)))}function cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ad(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=cc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var pt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let c=n[s+0],h=n[s+1],d=n[s+2],u=n[s+3],o=r[a+0],g=r[a+1],v=r[a+2],y=r[a+3];if(u!==y||c!==o||h!==g||d!==v){let m=c*o+h*g+d*v+u*y;m<0&&(o=-o,g=-g,v=-v,y=-y,m=-m);let p=1-l;if(m<.9995){let M=Math.acos(m),E=Math.sin(M);p=Math.sin(p*M)/E,l=Math.sin(l*M)/E,c=c*p+o*l,h=h*p+g*l,d=d*p+v*l,u=u*p+y*l}else{c=c*p+o*l,h=h*p+g*l,d=d*p+v*l,u=u*p+y*l;let M=1/Math.sqrt(c*c+h*h+d*d+u*u);c*=M,h*=M,d*=M,u*=M}}e[t]=c,e[t+1]=h,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a],o=r[a+1],g=r[a+2],v=r[a+3];return e[t]=l*v+d*u+c*g-h*o,e[t+1]=c*v+d*o+h*u-l*g,e[t+2]=h*v+d*g+l*o-c*u,e[t+3]=d*v-l*u-c*o-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,h=l(n/2),d=l(s/2),u=l(r/2),o=c(n/2),g=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=o*d*u+h*g*v,this._y=h*g*u-o*d*v,this._z=h*d*v+o*g*u,this._w=h*d*u-o*g*v;break;case"YXZ":this._x=o*d*u+h*g*v,this._y=h*g*u-o*d*v,this._z=h*d*v-o*g*u,this._w=h*d*u+o*g*v;break;case"ZXY":this._x=o*d*u-h*g*v,this._y=h*g*u+o*d*v,this._z=h*d*v+o*g*u,this._w=h*d*u-o*g*v;break;case"ZYX":this._x=o*d*u-h*g*v,this._y=h*g*u+o*d*v,this._z=h*d*v-o*g*u,this._w=h*d*u+o*g*v;break;case"YZX":this._x=o*d*u+h*g*v,this._y=h*g*u+o*d*v,this._z=h*d*v-o*g*u,this._w=h*d*u-o*g*v;break;case"XZY":this._x=o*d*u-h*g*v,this._y=h*g*u-o*d*v,this._z=h*d*v+o*g*u,this._w=h*d*u+o*g*v;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],h=t[2],d=t[6],u=t[10],o=n+l+u;if(o>0){let g=.5/Math.sqrt(o+1);this._w=.25/g,this._x=(d-c)*g,this._y=(r-h)*g,this._z=(a-s)*g}else if(n>l&&n>u){let g=2*Math.sqrt(1+n-l-u);this._w=(d-c)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+h)/g}else if(l>u){let g=2*Math.sqrt(1+l-n-u);this._w=(r-h)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(c+d)/g}else{let g=2*Math.sqrt(1+u-n-l);this._w=(a-s)/g,this._x=(r+h)/g,this._y=(c+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,h=t._z,d=t._w;return this._x=n*d+a*l+s*h-r*c,this._y=s*d+a*c+r*l-n*h,this._z=r*d+a*h+n*c-s*l,this._w=a*d-n*l-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let h=Math.acos(l),d=Math.sin(h);c=Math.sin(c*h)/d,t=Math.sin(t*h)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ae=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,h=2*(a*s-l*n),d=2*(l*t-r*s),u=2*(r*n-a*t);return this.x=t+c*h+a*u-l*d,this.y=n+c*d+l*h-r*u,this.z=s+c*u+r*d-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cl.copy(this).projectOnVector(e),this.sub(cl)}reflect(e){return this.sub(cl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new ae,Bc=new bt,ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,h)}set(e,t,n,s,r,a,l,c,h){let d=this.elements;return d[0]=e,d[1]=s,d[2]=l,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],c=n[6],h=n[1],d=n[4],u=n[7],o=n[2],g=n[5],v=n[8],y=s[0],m=s[3],p=s[6],M=s[1],E=s[4],x=s[7],T=s[2],S=s[5],f=s[8];return r[0]=a*y+l*M+c*T,r[3]=a*m+l*E+c*S,r[6]=a*p+l*x+c*f,r[1]=h*y+d*M+u*T,r[4]=h*m+d*E+u*S,r[7]=h*p+d*x+u*f,r[2]=o*y+g*M+v*T,r[5]=o*m+g*E+v*S,r[8]=o*p+g*x+v*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],h=e[7],d=e[8];return t*a*d-t*l*h-n*r*d+n*l*c+s*r*h-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],h=e[7],d=e[8],u=d*a-l*h,o=l*c-d*r,g=h*r-a*c,v=t*u+n*o+s*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return e[0]=u*y,e[1]=(s*h-d*n)*y,e[2]=(l*n-s*a)*y,e[3]=o*y,e[4]=(d*t-s*c)*y,e[5]=(s*r-l*t)*y,e[6]=g*y,e[7]=(n*c-h*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*l)+a+e,-s*h,s*c,-s*(-h*a+c*l)+l+t,0,0,1),this}scale(e,t){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ul.makeScale(e,t)),this}rotate(e){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ul.makeRotation(-e)),this}translate(e,t){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ul=new ft,zc=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function od(){let i={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Rt&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fr]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:zc,fromXYZ:kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:zc,fromXYZ:kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}var _t=od();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,Oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=gr("canvas")),Ts.width=e.width,Ts.height=e.height;let s=Ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=gr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ld=0,Vs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(hl(s[a].image)):r.push(hl(s[a]))}else r=hl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}var cd=0,dl=new ae,ln=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,s=ti,r=on,a=us,l=Jn,c=_n,h=i.DEFAULT_ANISOTROPY,d=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Hr(),this.name="",this.source=new Vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(dl).x}get height(){return this.source.getSize(dl).y}get depth(){return this.source.getSize(dl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ks:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ks:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=$l;ln.DEFAULT_ANISOTROPY=1;var Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],d=c[4],u=c[8],o=c[1],g=c[5],v=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(d-o)<.01&&Math.abs(u-y)<.01&&Math.abs(v-m)<.01){if(Math.abs(d+o)<.1&&Math.abs(u+y)<.1&&Math.abs(v+m)<.1&&Math.abs(h+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(h+1)/2,x=(g+1)/2,T=(p+1)/2,S=(d+o)/4,f=(u+y)/4,A=(v+m)/4;return E>x&&E>T?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=f/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=f/r,s=A/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-v)*(m-v)+(u-y)*(u-y)+(o-d)*(o-d));return Math.abs(M)<.001&&(M=1),this.x=(m-v)/M,this.y=(u-y)/M,this.z=(o-d)/M,this.w=Math.acos((h+g+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vr=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,c,h,d,u,o,g,v,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,h,d,u,o,g,v,y,m)}set(e,t,n,s,r,a,l,c,h,d,u,o,g,v,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=c,p[2]=h,p[6]=d,p[10]=u,p[14]=o,p[3]=g,p[7]=v,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Es.setFromMatrixColumn(e,0).length(),r=1/Es.setFromMatrixColumn(e,1).length(),a=1/Es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let o=a*d,g=a*u,v=l*d,y=l*u;t[0]=c*d,t[4]=-c*u,t[8]=h,t[1]=g+v*h,t[5]=o-y*h,t[9]=-l*c,t[2]=y-o*h,t[6]=v+g*h,t[10]=a*c}else if(e.order==="YXZ"){let o=c*d,g=c*u,v=h*d,y=h*u;t[0]=o+y*l,t[4]=v*l-g,t[8]=a*h,t[1]=a*u,t[5]=a*d,t[9]=-l,t[2]=g*l-v,t[6]=y+o*l,t[10]=a*c}else if(e.order==="ZXY"){let o=c*d,g=c*u,v=h*d,y=h*u;t[0]=o-y*l,t[4]=-a*u,t[8]=v+g*l,t[1]=g+v*l,t[5]=a*d,t[9]=y-o*l,t[2]=-a*h,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let o=a*d,g=a*u,v=l*d,y=l*u;t[0]=c*d,t[4]=v*h-g,t[8]=o*h+y,t[1]=c*u,t[5]=y*h+o,t[9]=g*h-v,t[2]=-h,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let o=a*c,g=a*h,v=l*c,y=l*h;t[0]=c*d,t[4]=y-o*u,t[8]=v*u+g,t[1]=u,t[5]=a*d,t[9]=-l*d,t[2]=-h*d,t[6]=g*u+v,t[10]=o-y*u}else if(e.order==="XZY"){let o=a*c,g=a*h,v=l*c,y=l*h;t[0]=c*d,t[4]=-u,t[8]=h*d,t[1]=o*u+y,t[5]=a*d,t[9]=g*u-v,t[2]=v*u-g,t[6]=l*d,t[10]=y*u+o}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ud,e,hd)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ii.crossVectors(n,bn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ii.crossVectors(n,bn)),Ii.normalize(),ea.crossVectors(bn,Ii),s[0]=Ii.x,s[4]=ea.x,s[8]=bn.x,s[1]=Ii.y,s[5]=ea.y,s[9]=bn.y,s[2]=Ii.z,s[6]=ea.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],c=n[8],h=n[12],d=n[1],u=n[5],o=n[9],g=n[13],v=n[2],y=n[6],m=n[10],p=n[14],M=n[3],E=n[7],x=n[11],T=n[15],S=s[0],f=s[4],A=s[8],N=s[12],P=s[1],G=s[5],k=s[9],F=s[13],q=s[2],X=s[6],j=s[10],C=s[14],V=s[3],K=s[7],W=s[11],he=s[15];return r[0]=a*S+l*P+c*q+h*V,r[4]=a*f+l*G+c*X+h*K,r[8]=a*A+l*k+c*j+h*W,r[12]=a*N+l*F+c*C+h*he,r[1]=d*S+u*P+o*q+g*V,r[5]=d*f+u*G+o*X+g*K,r[9]=d*A+u*k+o*j+g*W,r[13]=d*N+u*F+o*C+g*he,r[2]=v*S+y*P+m*q+p*V,r[6]=v*f+y*G+m*X+p*K,r[10]=v*A+y*k+m*j+p*W,r[14]=v*N+y*F+m*C+p*he,r[3]=M*S+E*P+x*q+T*V,r[7]=M*f+E*G+x*X+T*K,r[11]=M*A+E*k+x*j+T*W,r[15]=M*N+E*F+x*C+T*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],h=e[13],d=e[2],u=e[6],o=e[10],g=e[14],v=e[3],y=e[7],m=e[11],p=e[15],M=c*g-h*o,E=l*g-h*u,x=l*o-c*u,T=a*g-h*d,S=a*o-c*d,f=a*u-l*d;return t*(y*M-m*E+p*x)-n*(v*M-m*T+p*S)+s*(v*E-y*T+p*f)-r*(v*x-y*S+m*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10];return t*(a*d-l*h)-n*(r*d-l*c)+s*(r*h-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],h=e[7],d=e[8],u=e[9],o=e[10],g=e[11],v=e[12],y=e[13],m=e[14],p=e[15],M=t*l-n*a,E=t*c-s*a,x=t*h-r*a,T=n*c-s*l,S=n*h-r*l,f=s*h-r*c,A=d*y-u*v,N=d*m-o*v,P=d*p-g*v,G=u*m-o*y,k=u*p-g*y,F=o*p-g*m,q=M*F-E*k+x*G+T*P-S*N+f*A;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/q;return e[0]=(l*F-c*k+h*G)*X,e[1]=(s*k-n*F-r*G)*X,e[2]=(y*f-m*S+p*T)*X,e[3]=(o*S-u*f-g*T)*X,e[4]=(c*P-a*F-h*N)*X,e[5]=(t*F-s*P+r*N)*X,e[6]=(m*x-v*f-p*E)*X,e[7]=(d*f-o*x+g*E)*X,e[8]=(a*k-l*P+h*A)*X,e[9]=(n*P-t*k-r*A)*X,e[10]=(v*S-y*x+p*M)*X,e[11]=(u*x-d*S-g*M)*X,e[12]=(l*N-a*G-c*A)*X,e[13]=(t*G-n*N+s*A)*X,e[14]=(y*E-v*T-m*M)*X,e[15]=(d*T-u*E+o*M)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,c=e.z,h=r*a,d=r*l;return this.set(h*a+n,h*l-s*c,h*c+s*l,0,h*l+s*c,d*l+n,d*c-s*a,0,h*c-s*l,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,h=r+r,d=a+a,u=l+l,o=r*h,g=r*d,v=r*u,y=a*d,m=a*u,p=l*u,M=c*h,E=c*d,x=c*u,T=n.x,S=n.y,f=n.z;return s[0]=(1-(y+p))*T,s[1]=(g+x)*T,s[2]=(v-E)*T,s[3]=0,s[4]=(g-x)*S,s[5]=(1-(o+p))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(v+E)*f,s[9]=(m-M)*f,s[10]=(1-(o+y))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Es.set(s[0],s[1],s[2]).length(),l=Es.set(s[4],s[5],s[6]).length(),c=Es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let h=1/a,d=1/l,u=1/c;return Gn.elements[0]*=h,Gn.elements[1]*=h,Gn.elements[2]*=h,Gn.elements[4]*=d,Gn.elements[5]*=d,Gn.elements[6]*=d,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,t.setFromRotationMatrix(Gn),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,s,r,a,l=Nn,c=!1){let h=this.elements,d=2*r/(t-e),u=2*r/(n-s),o=(t+e)/(t-e),g=(n+s)/(n-s),v,y;if(c)v=r/(a-r),y=a*r/(a-r);else if(l===Nn)v=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(l===mr)v=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=o,h[12]=0,h[1]=0,h[5]=u,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Nn,c=!1){let h=this.elements,d=2/(t-e),u=2/(n-s),o=-(t+e)/(t-e),g=-(n+s)/(n-s),v,y;if(c)v=1/(a-r),y=a/(a-r);else if(l===Nn)v=-2/(a-r),y=-(a+r)/(a-r);else if(l===mr)v=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=0,h[12]=o,h[1]=0,h[5]=u,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=v,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Es=new ae,Gn=new lt,ud=new ae(0,0,0),hd=new ae(1,1,1),Ii=new ae,ea=new ae,bn=new ae,Hc=new lt,Vc=new bt,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],h=s[5],d=s[9],u=s[2],o=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(o,h),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-u,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(o,g),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(o,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dd=0,Gc=new ae,As=new bt,gi=new lt,ta=new ae,lr=new ae,fd=new ae,pd=new bt,Wc=new ae(1,0,0),qc=new ae(0,1,0),Xc=new ae(0,0,1),Yc={type:"added"},md={type:"removed"},Rs={type:"childadded",child:null},fl={type:"childremoved",child:null},pl=!0,ml=!0,Un=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ae,t=new yn,n=new bt,s=new ae(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new ft}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=pl,this.matrixWorldAutoUpdate=ml,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(Wc,e)}rotateY(e){return this.rotateOnAxis(qc,e)}rotateZ(e){return this.rotateOnAxis(Xc,e)}translateOnAxis(e,t){return Gc.copy(e).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wc,e)}translateY(e){return this.translateOnAxis(qc,e)}translateZ(e){return this.translateOnAxis(Xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ta.copy(e):ta.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(lr,ta,this.up):gi.lookAt(ta,lr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),As.setFromRotationMatrix(gi),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yc),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(md),fl.child=e,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yc),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let u=c[h];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),h=a(e.textures),d=a(e.images),u=a(e.shapes),o=a(e.skeletons),g=a(e.animations),v=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),o.length>0&&(n.skeletons=o),g.length>0&&(n.animations=g),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(l){let c=[];for(let h in l){let d=l[h];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ml=e}};Un.DEFAULT_UP=new ae(0,1,0);var En=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},gd={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(h,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],o=d.position.distanceTo(u.position),g=.02,v=.005;h.inputState.pinching&&o>g+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&o<=g-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(gd)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=sd(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gl(a,r,e+1/3),this.g=gl(a,r,e),this.b=gl(a,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=Wu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return _t.workingToColorSpace(pn.copy(this),e),Math.round(yt(pn.r*255,0,255))*65536+Math.round(yt(pn.g*255,0,255))*256+Math.round(yt(pn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,h,d=(l+a)/2;if(l===a)c=0,h=0;else{let u=a-l;switch(h=d<=.5?u/(a+l):u/(2-a-l),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=d,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Kt){_t.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(Ki),Wn.s===0&&(Wn.h=Ki.h),Ki.s===0&&(Ki.h=Wn.h);let n=ll(Wn.h,Ki.h,t),s=ll(Wn.s,Ki.s,t),r=ll(Wn.l,Ki.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new mt;mt.NAMES=Wu;var Yn=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new ae,vi=new ae,vl=new ae,xi=new ae,Cs=new ae,Ps=new ae,Zc=new ae,xl=new ae,_l=new ae,yl=new ae,Ml=new Dt,Sl=new Dt,bl=new Dt,xr=class i{constructor(e=new ae,t=new ae,n=new ae){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),vi.subVectors(n,t),vl.subVectors(e,t);let a=qn.dot(qn),l=qn.dot(vi),c=qn.dot(vl),h=vi.dot(vi),d=vi.dot(vl),u=a*h-l*l;if(u===0)return r.set(0,0,0),null;let o=1/u,g=(h*c-l*d)*o,v=(a*d-l*c)*o;return r.set(1-g-v,v,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,r,a,l,c){return this.getBarycoord(e,t,n,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(a,xi.y),c.addScaledVector(l,xi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ml.setScalar(0),Sl.setScalar(0),bl.setScalar(0),Ml.fromBufferAttribute(e,t),Sl.fromBufferAttribute(e,n),bl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ml,r.x),a.addScaledVector(Sl,r.y),a.addScaledVector(bl,r.z),a}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),vi.subVectors(e,t),qn.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),qn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Cs.subVectors(s,n),Ps.subVectors(r,n),xl.subVectors(e,n);let c=Cs.dot(xl),h=Ps.dot(xl);if(c<=0&&h<=0)return t.copy(n);_l.subVectors(e,s);let d=Cs.dot(_l),u=Ps.dot(_l);if(d>=0&&u<=d)return t.copy(s);let o=c*u-d*h;if(o<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(n).addScaledVector(Cs,a);yl.subVectors(e,r);let g=Cs.dot(yl),v=Ps.dot(yl);if(v>=0&&g<=v)return t.copy(r);let y=g*h-c*v;if(y<=0&&h>=0&&v<=0)return l=h/(h-v),t.copy(n).addScaledVector(Ps,l);let m=d*v-g*u;if(m<=0&&u-d>=0&&g-v>=0)return Zc.subVectors(r,s),l=(u-d)/(u-d+(g-v)),t.copy(s).addScaledVector(Zc,l);let p=1/(m+y+o);return a=y*p,l=o*p,t.copy(n).addScaledVector(Cs,a).addScaledVector(Ps,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ui=class{constructor(e=new ae(1/0,1/0,1/0),t=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(cr),ia.subVectors(this.max,cr),Is.subVectors(e.a,cr),Ls.subVectors(e.b,cr),Ds.subVectors(e.c,cr),!wl(vd,Is,Ls,Ds,ia)))return!1;Li.subVectors(Ls,Is),Di.subVectors(Ds,Ls),Qi.subVectors(Is,Ds);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Qi.z,Qi.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Qi.z,0,-Qi.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Qi.y,Qi.x,0];return wl(t,Is,Ls,Ds,ia)?(sa.crossVectors(Li,Di),t=[sa.x,sa.y,sa.z],wl(t,Is,Ls,Ds,ia)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],Xn=new ae,na=new Ui,Is=new ae,Ls=new ae,Ds=new ae,Li=new ae,Di=new ae,Qi=new ae,cr=new ae,ia=new ae,sa=new ae,ji=new ae,vd=[1,0,0,0,1,0,0,0,1];function wl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ji.fromArray(i,r);let l=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),c=e.dot(ji),h=t.dot(ji),d=n.dot(ji);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>l)return!1}return!0}var $t=new ae,ra=new pt,xd=0,Lt=class extends si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zu,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ad(e,this.array)}};var ns=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var is=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},_d=new Ui,ur=new ae,Tl=new ae,Fi=class{constructor(e=new ae,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_d.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(Tl)),this.expandByPoint(ur.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yd=0,Dn=new lt,El=new Un,Ns=new ae,wn=new Ui,hr=new Ui,jn=new ae,aa=new ae,oa=new ae,Ct=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(td(e)?is:ns)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return El.lookAt(e),El.updateMatrix(),this.applyMatrix4(El.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(aa.addVectors(this.boundingBox.min,wn.min),oa.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(aa),this.boundingBox.expandByPoint(oa)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];hr.setFromBufferAttribute(l),this.morphTargetsRelative?(aa.addVectors(wn.min,hr.min),oa.addVectors(wn.max,hr.max),wn.expandByPoint(aa),wn.expandByPoint(oa)):(wn.expandByPoint(hr.min),wn.expandByPoint(hr.max))}wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)jn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let h=0,d=l.count;h<d;h++)jn.fromBufferAttribute(l,h),c&&(Ns.fromBufferAttribute(e,h),jn.add(Ns)),s=Math.max(s,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],h=new Uint8Array(n.count);for(let N=0;N<n.count;N++)l[N]=new ae,c[N]=new ae;let d=new ae,u=new ae,o=new ae,g=new pt,v=new pt,y=new pt,m=new ae,p=new ae;function M(N,P,G){h[N]=h[P]=h[G]=1,d.fromBufferAttribute(n,N),u.fromBufferAttribute(n,P),o.fromBufferAttribute(n,G),g.fromBufferAttribute(r,N),v.fromBufferAttribute(r,P),y.fromBufferAttribute(r,G),u.sub(d),o.sub(d),v.sub(g),y.sub(g);let k=1/(v.x*y.y-y.x*v.y);isFinite(k)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(o,-v.y).multiplyScalar(k),p.copy(o).multiplyScalar(v.x).addScaledVector(u,-y.x).multiplyScalar(k),l[N].add(m),l[P].add(m),l[G].add(m),c[N].add(p),c[P].add(p),c[G].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let N=0,P=E.length;N<P;++N){let G=E[N],k=G.start,F=G.count;for(let q=k,X=Math.min(e.count,k+F);q<X;q+=3)M(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let x=new ae,T=new ae,S=new ae,f=new ae;function A(N){S.fromBufferAttribute(s,N),f.copy(S);let P=l[N];x.copy(P),x.sub(S.multiplyScalar(S.dot(P))).normalize(),x.lengthSq()===0&&(Math.abs(f.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(f,x).normalize()),T.crossVectors(f,P);let k=T.dot(c[N])<0?-1:1;a.setXYZW(N,x.x,x.y,x.z,k)}for(let N=0,P=n.count;N<P;++N)h[N]&&A(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let o=0,g=n.count;o<g;o++)n.setXYZ(o,0,0,0);let s=new ae,r=new ae,a=new ae,l=new ae,c=new ae,h=new ae,d=new ae,u=new ae;if(e)for(let o=0,g=e.count;o<g;o+=3){let v=e.getX(o+0),y=e.getX(o+1),m=e.getX(o+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,m),l.add(d),c.add(d),h.add(d),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let o=0,g=t.count;o<g;o+=3)s.fromBufferAttribute(t,o+0),r.fromBufferAttribute(t,o+1),a.fromBufferAttribute(t,o+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(o+0,d.x,d.y,d.z),n.setXYZ(o+1,d.x,d.y,d.z),n.setXYZ(o+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jn.fromBufferAttribute(e,t),jn.normalize(),e.setXYZ(t,jn.x,jn.y,jn.z)}toNonIndexed(){function e(l,c){let h=l.array,d=l.itemSize,u=l.normalized,o=new h.constructor(c.length*d),g=0,v=0;for(let y=0,m=c.length;y<m;y++){l.isInterleavedBufferAttribute?g=c[y]*l.data.stride+l.offset:g=c[y]*d;for(let p=0;p<d;p++)o[v++]=h[g++]}return new Lt(o,d,u)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],h=e(c,n);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let c=[],h=r[l];for(let d=0,u=h.length;d<u;d++){let o=h[d],g=e(o,n);c.push(g)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let u=0,o=h.length;u<o;u++){let g=h[u];d.push(g.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(t))}let r=e.morphAttributes;for(let h in r){let d=[],u=r[h];for(let o=0,g=u.length;o<g;o++)d.push(u[o].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,d=a.length;h<d;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Al=new ae,Md=new ae,Sd=new ft,Tn=class{constructor(e=new ae(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Al.subVectors(n,t).cross(Md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Al),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sd.getNormalMatrix(e),s=this.coplanarPoint(Al).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},bd=0,ss=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=mn,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Ys,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var yi=new ae,Rl=new ae,la=new ae,ca=new ae,_r=class{constructor(e=new ae,t=new ae(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Rl.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),ca.copy(this.origin).sub(Rl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(la),l=ca.dot(this.direction),c=-ca.dot(la),h=ca.lengthSq(),d=Math.abs(1-a*a),u,o,g,v;if(d>0)if(u=a*c-l,o=a*l-c,v=r*d,u>=0)if(o>=-v)if(o<=v){let y=1/d;u*=y,o*=y,g=u*(u+a*o+2*l)+o*(a*u+o+2*c)+h}else o=r,u=Math.max(0,-(a*o+l)),g=-u*u+o*(o+2*c)+h;else o=-r,u=Math.max(0,-(a*o+l)),g=-u*u+o*(o+2*c)+h;else o<=-v?(u=Math.max(0,-(-a*r+l)),o=u>0?-r:Math.min(Math.max(-r,-c),r),g=-u*u+o*(o+2*c)+h):o<=v?(u=0,o=Math.min(Math.max(-r,-c),r),g=o*(o+2*c)+h):(u=Math.max(0,-(a*r+l)),o=u>0?r:Math.min(Math.max(-r,-c),r),g=-u*u+o*(o+2*c)+h);else o=a>0?-r:r,u=Math.max(0,-(a*o+l)),g=-u*u+o*(o+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rl).addScaledVector(la,o),g}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,c,h=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,o=this.origin;return h>=0?(n=(e.min.x-o.x)*h,s=(e.max.x-o.x)*h):(n=(e.max.x-o.x)*h,s=(e.min.x-o.x)*h),d>=0?(r=(e.min.y-o.y)*d,a=(e.max.y-o.y)*d):(r=(e.max.y-o.y)*d,a=(e.min.y-o.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(l=(e.min.z-o.z)*u,c=(e.max.z-o.z)*u):(l=(e.max.z-o.z)*u,c=(e.min.z-o.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,c=l.x,h=l.y,d=l.z,u=e.x-a.x,o=e.y-a.y,g=e.z-a.z,v=t.x-a.x,y=t.y-a.y,m=t.z-a.z,p=n.x-a.x,M=n.y-a.y,E=n.z-a.z,x=Math.abs(c),T=Math.abs(h),S=Math.abs(d),f,A,N,P,G,k,F,q,X,j,C,V;if(x>=T&&x>=S?(N=c,k=u,X=v,V=p,c>=0?(f=h,A=d,P=o,G=g,F=y,q=m,j=M,C=E):(f=d,A=h,P=g,G=o,F=m,q=y,j=E,C=M)):T>=S?(N=h,k=o,X=y,V=M,h>=0?(f=d,A=c,P=g,G=u,F=m,q=v,j=E,C=p):(f=c,A=d,P=u,G=g,F=v,q=m,j=p,C=E)):(N=d,k=g,X=m,V=E,d>=0?(f=c,A=h,P=u,G=o,F=v,q=y,j=p,C=M):(f=h,A=c,P=o,G=u,F=y,q=v,j=M,C=p)),N===0)return null;let K=f/N,W=A/N,he=1/N,Ee=P-K*k,ce=G-W*k,J=F-K*X,Z=q-W*X,ne=j-K*V,Se=C-W*V,B=ne*Z-Se*J,ie=Ee*Se-ce*ne,fe=J*ce-Z*Ee;if(s){if(B<0||ie<0||fe<0)return null}else if((B<0||ie<0||fe<0)&&(B>0||ie>0||fe>0))return null;let Ae=B+ie+fe;if(Ae===0)return null;let Fe=he*(B*k+ie*X+fe*V);return(Ae>0?Fe<0:Fe>0)?null:this.at(Fe/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rs=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jc=new lt,es=new _r,ua=new Fi,$c=new ae,ha=new ae,da=new ae,fa=new ae,Kc=new ae,Qc=new ae,jc=new ae,pa=new pt,ma=new pt,ga=new pt,Cl=new Dt,va=new Dt,eu=new ae,xa=new ae,it=class extends Un{constructor(e=new Ct,t=new rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){va.setScalar(0);for(let h=0,d=a.length;h<d;h++){let u=c[h];u!==0&&(Cl.fromBufferAttribute(a[h],t),l?va.addScaledVector(Cl,u):va.addScaledVector(Cl.sub(n),u))}n.add(va)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(ua.containsPoint(es.origin)===!1&&(es.intersectSphere(ua,$c)===null||es.origin.distanceToSquared($c)>(e.far-e.near)**2))&&(Jc.copy(r).invert(),es.copy(e.ray).applyMatrix4(Jc),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,o=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let v=0,y=o.length;v<y;v++){let m=o[v],p=a[m.materialIndex],M=Math.max(m.start,g.start),E=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let x=M,T=E;x<T;x+=3){let S=l.getX(x),f=l.getX(x+1),A=l.getX(x+2);s=_a(this,p,e,n,h,d,u,S,f,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let m=v,p=y;m<p;m+=3){let M=l.getX(m),E=l.getX(m+1),x=l.getX(m+2);s=_a(this,a,e,n,h,d,u,M,E,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,y=o.length;v<y;v++){let m=o[v],p=a[m.materialIndex],M=Math.max(m.start,g.start),E=Math.min(c.count,Math.min(m.start+m.count,g.start+g.count));for(let x=M,T=E;x<T;x+=3){let S=x,f=x+1,A=x+2;s=_a(this,p,e,n,h,d,u,S,f,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,g.start),y=Math.min(c.count,g.start+g.count);for(let m=v,p=y;m<p;m+=3){let M=m,E=m+1,x=m+2;s=_a(this,a,e,n,h,d,u,M,E,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function wd(i,e,t,n,s,r,a,l){let c;if(e.side===rn?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,e.side===oi,l),c===null)return null;xa.copy(l),xa.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(xa);return h<t.near||h>t.far?null:{distance:h,point:xa.clone(),object:i}}function _a(i,e,t,n,s,r,a,l,c,h){i.getVertexAttribute("position",l,ha),i.getVertexAttribute("position",c,da),i.getVertexAttribute("position",h,fa);let d=wd(i,e,t,n,ha,da,fa,eu);if(d){let u=new ae;xr.getBarycoord(eu,ha,da,fa,u),s&&(i.getVertexAttribute("uv",l,pa),i.getVertexAttribute("uv",c,ma),i.getVertexAttribute("uv",h,ga),d.uv=new pt().addScaledVector(pa,u.x).addScaledVector(ma,u.y).addScaledVector(ga,u.z)),r&&(i.getVertexAttribute("uv1",l,pa),i.getVertexAttribute("uv1",c,ma),i.getVertexAttribute("uv1",h,ga),d.uv1=new pt().addScaledVector(pa,u.x).addScaledVector(ma,u.y).addScaledVector(ga,u.z)),a&&(i.getVertexAttribute("normal",l,Kc),i.getVertexAttribute("normal",c,Qc),i.getVertexAttribute("normal",h,jc),d.normal=new ae().addScaledVector(Kc,u.x).addScaledVector(Qc,u.y).addScaledVector(jc,u.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let o={a:l,b:c,c:h,normal:new ae,materialIndex:0};xr.getNormal(ha,da,fa,o.normal),d.face=o,d.barycoord=u}return d}var ka=class extends ln{constructor(e=null,t=1,n=1,s,r,a,l,c,h=Vt,d=Vt,u,o){super(null,a,l,c,h,d,s,r,u,o),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ts=new Fi,Td=new pt(.5,.5),ya=new ae,Si=class{constructor(e=new Tn,t=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],h=r[3],d=r[4],u=r[5],o=r[6],g=r[7],v=r[8],y=r[9],m=r[10],p=r[11],M=r[12],E=r[13],x=r[14],T=r[15];if(s[0].setComponents(h-a,g-d,p-v,T-M).normalize(),s[1].setComponents(h+a,g+d,p+v,T+M).normalize(),s[2].setComponents(h+l,g+u,p+y,T+E).normalize(),s[3].setComponents(h-l,g-u,p-y,T-E).normalize(),n)s[4].setComponents(c,o,m,x).normalize(),s[5].setComponents(h-c,g-o,p-m,T-x).normalize();else if(s[4].setComponents(h-c,g-o,p-m,T-x).normalize(),t===Nn)s[5].setComponents(h+c,g+o,p+m,T+x).normalize();else if(t===mr)s[5].setComponents(c,o,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=Td.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tu=new lt,Ha=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];tu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Si),n[s].setFromProjectionMatrix(tu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Si),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var yr=class extends ln{constructor(e=[],t=bi,n,s,r,a,l,c,h,d){super(e,t,n,s,r,a,l,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ri=class extends ln{constructor(e,t,n,s,r,a,l,c,h){super(e,t,n,s,r,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zn=class extends ln{constructor(e,t,n=Rn,s,r,a,l=Vt,c=Vt,h,d=ii,u=1){if(d!==ii&&d!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let o={width:e,height:t,depth:u};super(o,s,r,a,l,c,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Mr=class extends Zn{constructor(e,t=Rn,n=bi,s,r,a=Vt,l=Vt,c,h=ii){let d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,l,c,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sr=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ai=class i extends Ct{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],d=[],u=[],o=0,g=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(u,2));function v(y,m,p,M,E,x,T,S,f,A,N){let P=x/f,G=T/A,k=x/2,F=T/2,q=S/2,X=f+1,j=A+1,C=0,V=0,K=new ae;for(let W=0;W<j;W++){let he=W*G-F;for(let Ee=0;Ee<X;Ee++){let ce=Ee*P-k;K[y]=ce*M,K[m]=he*E,K[p]=q,h.push(K.x,K.y,K.z),K[y]=0,K[m]=0,K[p]=S>0?1:-1,d.push(K.x,K.y,K.z),u.push(Ee/f),u.push(1-W/A),C+=1}}for(let W=0;W<A;W++)for(let he=0;he<f;he++){let Ee=o+he+X*W,ce=o+he+X*(W+1),J=o+(he+1)+X*(W+1),Z=o+(he+1)+X*W;c.push(Ee,ce,Z),c.push(ce,J,Z),V+=6}l.addGroup(g,V,N),g+=V,o+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},br=class i extends Ct{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],c=[],h=[],d=t/2,u=Math.PI/2*e,o=t,g=2*u+o,v=n*2+r,y=s+1,m=new ae,p=new ae;for(let M=0;M<=v;M++){let E=0,x=0,T=0,S=0;if(M<=n){let N=M/n,P=N*Math.PI/2;x=-d-e*Math.cos(P),T=e*Math.sin(P),S=-e*Math.cos(P),E=N*u}else if(M<=n+r){let N=(M-n)/r;x=-d+N*t,T=e,S=0,E=u+N*o}else{let N=(M-n-r)/n,P=N*Math.PI/2;x=d+e*Math.sin(P),T=e*Math.cos(P),S=e*Math.sin(P),E=u+o+N*u}let f=Math.max(0,Math.min(1,E/g)),A=0;M===0?A=-.5/s:M===v&&(A=.5/s);for(let N=0;N<=s;N++){let P=N/s,G=P*Math.PI*2,k=Math.sin(G),F=Math.cos(G);p.x=-T*F,p.y=x,p.z=T*k,l.push(p.x,p.y,p.z),m.set(-T*F,S,T*k),m.normalize(),c.push(m.x,m.y,m.z),h.push(P+A,f)}if(M>0){let N=(M-1)*y;for(let P=0;P<s;P++){let G=N+P,k=N+P+1,F=M*y+P,q=M*y+P+1;a.push(G,k,F),a.push(k,q,F)}}}this.setIndex(a),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},wr=class i extends Ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],c=[],h=new ae,d=new pt;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,o=3;u<=t;u++,o+=3){let g=n+u/t*s;h.x=e*Math.cos(g),h.y=e*Math.sin(g),a.push(h.x,h.y,h.z),l.push(0,0,1),d.x=(a[o]/e+1)/2,d.y=(a[o+1]/e+1)/2,c.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},as=class i extends Ct{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],o=[],g=[],v=0,y=[],m=n/2,p=0;M(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(g,2));function M(){let x=new ae,T=new ae,S=0,f=(t-e)/n;for(let A=0;A<=r;A++){let N=[],P=A/r,G=P*(t-e)+e;for(let k=0;k<=s;k++){let F=k/s,q=F*c+l,X=Math.sin(q),j=Math.cos(q);T.x=G*X,T.y=-P*n+m,T.z=G*j,u.push(T.x,T.y,T.z),x.set(X,f,j).normalize(),o.push(x.x,x.y,x.z),g.push(F,1-P),N.push(v++)}y.push(N)}for(let A=0;A<s;A++)for(let N=0;N<r;N++){let P=y[N][A],G=y[N+1][A],k=y[N+1][A+1],F=y[N][A+1];(e>0||N!==0)&&(d.push(P,G,F),S+=3),(t>0||N!==r-1)&&(d.push(G,k,F),S+=3)}h.addGroup(p,S,0),p+=S}function E(x){let T=v,S=new pt,f=new ae,A=0,N=x===!0?e:t,P=x===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*P,0),o.push(0,P,0),g.push(.5,.5),v++;let G=v;for(let k=0;k<=s;k++){let q=k/s*c+l,X=Math.cos(q),j=Math.sin(q);f.x=N*j,f.y=m*P,f.z=N*X,u.push(f.x,f.y,f.z),o.push(0,P,0),S.x=X*.5+.5,S.y=j*.5*P+.5,g.push(S.x,S.y),v++}for(let k=0;k<s;k++){let F=T+k,q=G+k;x===!0?d.push(q,q+1,F):d.push(q+1,q,F),A+=3}h.addGroup(p,A,x===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Va=class i extends Ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),h(n),d(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let E=new ae,x=new ae,T=new ae;for(let S=0;S<t.length;S+=3)g(t[S+0],E),g(t[S+1],x),g(t[S+2],T),c(E,x,T,M)}function c(M,E,x,T){let S=T+1,f=[];for(let A=0;A<=S;A++){f[A]=[];let N=M.clone().lerp(x,A/S),P=E.clone().lerp(x,A/S),G=S-A;for(let k=0;k<=G;k++)k===0&&A===S?f[A][k]=N:f[A][k]=N.clone().lerp(P,k/G)}for(let A=0;A<S;A++)for(let N=0;N<2*(S-A)-1;N++){let P=Math.floor(N/2);N%2===0?(o(f[A][P+1]),o(f[A+1][P]),o(f[A][P])):(o(f[A][P+1]),o(f[A+1][P+1]),o(f[A+1][P]))}}function h(M){let E=new ae;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(M),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function d(){let M=new ae;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let x=m(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;a.push(x,1-T)}v(),u()}function u(){for(let M=0;M<a.length;M+=6){let E=a[M+0],x=a[M+2],T=a[M+4],S=Math.max(E,x,T),f=Math.min(E,x,T);S>.9&&f<.1&&(E<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function o(M){r.push(M.x,M.y,M.z)}function g(M,E){let x=M*3;E.x=e[x+0],E.y=e[x+1],E.z=e[x+2]}function v(){let M=new ae,E=new ae,x=new ae,T=new ae,S=new pt,f=new pt,A=new pt;for(let N=0,P=0;N<r.length;N+=9,P+=6){M.set(r[N+0],r[N+1],r[N+2]),E.set(r[N+3],r[N+4],r[N+5]),x.set(r[N+6],r[N+7],r[N+8]),S.set(a[P+0],a[P+1]),f.set(a[P+2],a[P+3]),A.set(a[P+4],a[P+5]),T.copy(M).add(E).add(x).divideScalar(3);let G=m(T);y(S,P+0,M,G),y(f,P+2,E,G),y(A,P+4,x,G)}}function y(M,E,x,T){T<0&&M.x===1&&(a[E]=M.x-1),x.x===0&&x.z===0&&(a[E]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Tr=class i extends Va{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var sn=class i extends Ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),c=Math.floor(s),h=l+1,d=c+1,u=e/l,o=t/c,g=[],v=[],y=[],m=[];for(let p=0;p<d;p++){let M=p*o-a;for(let E=0;E<h;E++){let x=E*u-r;v.push(x,-M,0),y.push(0,0,1),m.push(E/l),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<l;M++){let E=M+h*p,x=M+h*(p+1),T=M+1+h*(p+1),S=M+1+h*p;g.push(E,x,S),g.push(x,T,S)}this.setIndex(g),this.setAttribute("position",new ut(v,3)),this.setAttribute("normal",new ut(y,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Er=class i extends Ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),h=0,d=[],u=new ae,o=new ae,g=[],v=[],y=[],m=[];for(let p=0;p<=n;p++){let M=[],E=p/n,x=a+E*l,T=e*Math.cos(x),S=Math.sqrt(e*e-T*T),f=0;p===0&&a===0?f=.5/t:p===n&&c===Math.PI&&(f=-.5/t);for(let A=0;A<=t;A++){let N=A/t,P=s+N*r;u.x=-S*Math.cos(P),u.y=T,u.z=S*Math.sin(P),v.push(u.x,u.y,u.z),o.copy(u).normalize(),y.push(o.x,o.y,o.z),m.push(N+f,1-E),M.push(h++)}d.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let E=d[p][M+1],x=d[p][M],T=d[p+1][M],S=d[p+1][M+1];(p!==0||a>0)&&g.push(E,x,S),(p!==n-1||c<Math.PI)&&g.push(x,T,S)}this.setIndex(g),this.setAttribute("position",new ut(v,3)),this.setAttribute("normal",new ut(y,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(nu(s))s.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(nu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=ds(i[t]);for(let s in n)e[s]=n[s]}return e}function nu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ed(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var qu={clone:ds,merge:gn},Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=Ed(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ga=class extends Jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Wa=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qa=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xa=class extends Oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Il,endingEnd:Il}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Ll:r=e,l=2*t-n;break;case Dl:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ll:a=e,c=2*n-t;break;case Dl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let h=(n-t)*.5,d=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=this._offsetPrev,u=this._offsetNext,o=this._weightPrev,g=this._weightNext,v=(n-t)/(s-t),y=v*v,m=y*v,p=-o*m+2*o*y-o*v,M=(1+o)*m+(-1.5-2*o)*y+(-.5+o)*v+1,E=(-1-g)*m+(1.5+g)*y+.5*v,x=g*m-g*y;for(let T=0;T!==l;++T)r[T]=p*a[d+T]+M*a[h+T]+E*a[c+T]+x*a[u+T];return r}},Ya=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=(n-t)/(s-t),u=1-d;for(let o=0;o!==l;++o)r[o]=a[h+o]*u+a[c+o]*d;return r}},Za=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ja=class extends Oi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,d=this.inTangents,u=this.outTangents;if(!d||!u){let v=(n-t)/(s-t),y=1-v;for(let m=0;m!==l;++m)r[m]=a[h+m]*y+a[c+m]*v;return r}let o=l*2,g=e-1;for(let v=0;v!==l;++v){let y=a[h+v],m=a[c+v],p=g*o+v*2,M=u[p],E=u[p+1],x=e*o+v*2,T=d[x],S=d[x+1],f=Pd(n,t,M,T,s);r[v]=Xu(f,y,E,S,m)}return r}};function Xu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Pd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Xu(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let c=Cd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var An=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Us(t,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Us(e.times,Array),values:Us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ma(e.settings)&&(n.settings={inTangents:Us(e.settings.inTangents,Array),outTangents:Us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case dr:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case Ta:t=this.InterpolantFactoryMethodSmooth;break;case Pl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ct("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Ta;case this.InterpolantFactoryMethodBezier:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ma(this.settings)&&(iu(this.settings.inTangents,e),iu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ma(this.settings)&&(su(this.settings.inTangents,e),su(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){ot("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){ot("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&id(s))for(let l=0,c=s.length;l!==c;++l){let h=s[l];if(isNaN(h)){ot("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ta,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,h=e[l],d=e[l+1];if(h!==d&&(l!==1||h!==e[0]))if(s)c=!0;else{let u=l*n,o=u-n,g=u+n;for(let v=0;v!==n;++v){let y=t[u+v];if(y!==t[o+v]||y!==t[g+v]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let u=l*n,o=a*n;for(let g=0;g!==n;++g)t[o+g]=t[u+g]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,c=a*n,h=0;h!==n;++h)t[c+h]=t[l+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function iu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function su(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Ua;var Bi=class extends An{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=dr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};$a.prototype.ValueTypeName="color";var Ka=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="number";var Qa=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),h=e*l;for(let d=h+l;h!==d;h+=4)bt.slerpFlat(r,0,a,h-l,a,h,c);return r}},Ar=class extends An{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends An{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=dr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};ja.prototype.ValueTypeName="vector";var eo=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,l),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return h.push(d,u),this},this.removeHandler=function(d){let u=h.indexOf(d);return u!==-1&&h.splice(u,2),this},this.getHandler=function(d){for(let u=0,o=h.length;u<o;u+=2){let g=h[u],v=h[u+1];if(g.global&&(g.lastIndex=0),g.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yu=new eo,to=class{constructor(e){this.manager=e!==void 0?e:Yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};to.DEFAULT_MATERIAL_NAME="__DEFAULT";var Sa=new ae,ba=new bt,ei=new ae,os=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sa,ba,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Sa,ba,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,ba,ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ni=new ae,ru=new pt,au=new pt,an=class extends os{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ol*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,ru,au),t.subVectors(au,ru)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ol*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var qs=class extends os{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Fn=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Fs=-90,Os=1,ki=class extends Un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Fs,Os,e,t);s.layers=this.layers,this.add(s);let r=new an(Fs,Os,e,t);r.layers=this.layers,this.add(r);let a=new an(Fs,Os,e,t);a.layers=this.layers,this.add(a);let l=new an(Fs,Os,e,t);l.layers=this.layers,this.add(l);let c=new an(Fs,Os,e,t);c.layers=this.layers,this.add(c);let h=new an(Fs,Os,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,c]=t;for(let h of t)this.remove(h);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,h,d]=this.children,u=e.getRenderTarget(),o=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,o,g),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},no=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var hc="\\[\\]\\.:\\/",Id=new RegExp("["+hc+"]","g"),dc="[^"+hc+"]",Ld="[^"+hc.replace("\\.","")+"]",Dd=/((?:WC+[\/:])*)/.source.replace("WC",dc),Nd=/(WCOD+)?/.source.replace("WCOD",Ld),Ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),Fd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),Od=new RegExp("^"+Dd+Nd+Ud+Fd+"$"),Bd=["material","materials","bones","map"],wa=["__proto__","constructor","prototype"],Nl=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Id,"")}static parseTrackName(e){let t=Od.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(wa.includes(n)||wa.includes(t.objectIndex)||wa.includes(s)||wa.includes(r)){ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Nl;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zg=new Float32Array(1);var ou=new lt,Rr=class{constructor(e,t,n=0,s=1/0){this.ray=new _r(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ou.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ou),this}intersectObject(e,t=!0,n=[]){return Ul(e,this,n,t),n.sort(lu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ul(e[s],this,n,t);return n.sort(lu),n}};function lu(i,e){return i.distance-e.distance}function Ul(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Ul(r[a],e,t,!0)}}var Fl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function fc(i,e,t,n){let s=zd(n);switch(t){case nc:return i*e;case Dr:return i*e/s.components*s.byteLength;case oo:return i*e/s.components*s.byteLength;case Vi:return i*e*2/s.components*s.byteLength;case lo:return i*e*2/s.components*s.byteLength;case ic:return i*e*3/s.components*s.byteLength;case Jn:return i*e*4/s.components*s.byteLength;case co:return i*e*4/s.components*s.byteLength;case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:case po:return Math.max(i,16)*Math.max(e,8)/4;case uo:case fo:return Math.max(i,8)*Math.max(e,8)/2;case mo:case go:case xo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vo:case Br:case yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case No:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Uo:case Fo:case Oo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bo:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zr:case ko:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zd(i){switch(i){case _n:case Ql:return{byteLength:1,components:1};case Zs:case jl:case Pn:return{byteLength:2,components:1};case ro:case ao:return{byteLength:2,components:4};case Rn:case so:case Cn:return{byteLength:4,components:1};case ec:case tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function mh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yd(i){let e=new WeakMap;function t(c,h){let d=c.array,u=c.usage,o=d.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,d,u),c.onUploadCallback();let v;if(d instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)v=i.HALF_FLOAT;else if(d instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=i.SHORT;else if(d instanceof Uint32Array)v=i.UNSIGNED_INT;else if(d instanceof Int32Array)v=i.INT;else if(d instanceof Int8Array)v=i.BYTE;else if(d instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:o}}function n(c,h,d){let u=h.array,o=h.updateRanges;if(i.bindBuffer(d,c),o.length===0)i.bufferSubData(d,0,u);else{o.sort(s);let g=0;for(let v=1;v<o.length;v++){let y=o[g],m=o[v];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++g,o[g]=m)}o.length=g+1;for(let v=0,y=o.length;v<y;v++){let m=o[v];i.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=e.get(c);h&&(i.deleteBuffer(h.buffer),e.delete(c))}function l(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=e.get(c);if(d===void 0)e.set(c,t(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,h),d.version=c.version}}return{get:r,remove:a,update:l}}var Zd=`#ifdef USE_ALPHAHASH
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
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bf=`#ifdef USE_EMISSIVEMAP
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
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sm=`uniform float size;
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
}`,bm=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Zd,alphahash_pars_fragment:Jd,alphamap_fragment:$d,alphamap_pars_fragment:Kd,alphatest_fragment:Qd,alphatest_pars_fragment:jd,aomap_fragment:ef,aomap_pars_fragment:tf,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:rf,beginnormal_vertex:af,bsdfs:of,iridescence_fragment:lf,bumpmap_pars_fragment:cf,clipping_planes_fragment:uf,clipping_planes_pars_fragment:hf,clipping_planes_pars_vertex:df,clipping_planes_vertex:ff,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:vf,common:xf,defaultnormal_vertex:_f,displacementmap_pars_vertex:yf,displacementmap_vertex:Mf,emissivemap_fragment:Sf,emissivemap_pars_fragment:bf,colorspace_fragment:wf,colorspace_pars_fragment:Tf,envmap_fragment:Ef,envmap_common_pars_fragment:Af,envmap_pars_fragment:Rf,envmap_pars_vertex:Cf,envmap_physical_pars_fragment:kf,envmap_vertex:Pf,fog_vertex:If,fog_pars_vertex:Lf,fog_fragment:Df,fog_pars_fragment:Nf,gradientmap_pars_fragment:Uf,lightmap_pars_fragment:Ff,lights_lambert_fragment:Of,lights_lambert_pars_fragment:Bf,lights_pars_begin:zf,lights_toon_fragment:Hf,lights_toon_pars_fragment:Vf,lights_phong_fragment:Gf,lights_phong_pars_fragment:Wf,lights_physical_fragment:qf,lights_physical_pars_fragment:Xf,lights_fragment_begin:Yf,lights_fragment_maps:Zf,lights_fragment_end:Jf,lightprobes_pars_fragment:$f,logdepthbuf_fragment:Kf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:jf,logdepthbuf_vertex:ep,map_fragment:tp,map_pars_fragment:np,map_particle_fragment:ip,map_particle_pars_fragment:sp,metalnessmap_fragment:rp,metalnessmap_pars_fragment:ap,morphinstance_vertex:op,morphcolor_vertex:lp,morphnormal_vertex:cp,morphtarget_pars_vertex:up,morphtarget_vertex:hp,normal_fragment_begin:dp,normal_fragment_maps:fp,normal_pars_fragment:pp,normal_pars_vertex:mp,normal_vertex:gp,normalmap_pars_fragment:vp,clearcoat_normal_fragment_begin:xp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:yp,iridescence_pars_fragment:Mp,opaque_fragment:Sp,packing:bp,premultiplied_alpha_fragment:wp,project_vertex:Tp,dithering_fragment:Ep,dithering_pars_fragment:Ap,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Cp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Ip,shadowmap_vertex:Lp,shadowmask_pars_fragment:Dp,skinbase_vertex:Np,skinning_pars_vertex:Up,skinning_vertex:Fp,skinnormal_vertex:Op,specularmap_fragment:Bp,specularmap_pars_fragment:zp,tonemapping_fragment:kp,tonemapping_pars_fragment:Hp,transmission_fragment:Vp,transmission_pars_fragment:Gp,uv_pars_fragment:Wp,uv_pars_vertex:qp,uv_vertex:Xp,worldpos_vertex:Yp,background_vert:Zp,background_frag:Jp,backgroundCube_vert:$p,backgroundCube_frag:Kp,cube_vert:Qp,cube_frag:jp,depth_vert:em,depth_frag:tm,distance_vert:nm,distance_frag:im,equirect_vert:sm,equirect_frag:rm,linedashed_vert:am,linedashed_frag:om,meshbasic_vert:lm,meshbasic_frag:cm,meshlambert_vert:um,meshlambert_frag:hm,meshmatcap_vert:dm,meshmatcap_frag:fm,meshnormal_vert:pm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:vm,meshphysical_vert:xm,meshphysical_frag:_m,meshtoon_vert:ym,meshtoon_frag:Mm,points_vert:Sm,points_frag:bm,shadow_vert:wm,shadow_frag:Tm,sprite_vert:Em,sprite_frag:Am},fs=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new yr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ls});r.uniforms.tEquirect.value=t;let a=new it(s,r),l=t.minFilter;return t.minFilter===us&&(t.minFilter=on),new ki(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Wo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ki(1,10,null),this._boxMesh=new it(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===bi||e.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ju(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qo(i,e,t){return new fs(i,{minFilter:us,generateMipmaps:e,type:Pn,colorSpace:fr,depthBuffer:t})}function $s(i,e,t){return new Jt({name:i,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:rn,blending:ls,depthTest:!1,depthWrite:!1})}function Zu(i){return $s(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ju(i){return $s(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Rm=256,$u=256,Cm=512,gc=class{constructor(e){this._cubeMapGenerator=new Wo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ho(6/r),16),Rm),l=Math.min(2*a,$u),c=2/l,h=2/a,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=qo(a,!1,!1),n.texture.minFilter=on);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Pm());let o=this._blurMaterial.uniforms;return o.envMap.value=u.texture,o.falloff.value=-.5/(d*d),o.level.value=Math.log2(u.width/l),o.sourceSize.value=l,o.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===bi||e.mapping===Hi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ho(s),$u),Cm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Pm(){return $s("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},ui={basic:{uniforms:gn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:gn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:gn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:gn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:gn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new mt(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:gn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:gn([We.points,We.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:gn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:gn([We.common,We.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:gn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:gn([We.sprite,We.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:gn([We.common,We.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:gn([We.lights,We.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};ui.physical={uniforms:gn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Vo={r:0,b:0,g:0},Im=new lt,gh=new ft;gh.set(-1,0,0,0,1,0,0,0,1);function Lm(i,e,t,n,s,r){let a=new mt(0),l=s===!0?0:1,c,h,d=null,u=0,o=null,g=new WeakMap,v=null;function y(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let f=S.mapping;(f===bi||f===Hi||f===Ir||f===Lr)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(T):S=e.get(S)}return S}function m(T){let S=T.background,f=g.get(T);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},g.set(T,f));let A=T.backgroundBlurriness;if(f.texture!==S||f.version!==S.pmremVersion||f.blurriness!==A){let N=S.image;if(!(N&&(S.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;v===null&&(v=new gc(i)),f.renderTarget=v.fromTexture(S,A,f.renderTarget),f.texture!==S&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),S.addEventListener("dispose",f.onTextureDispose),f.texture=S),f.version=S.pmremVersion,f.blurriness=A}return f.renderTarget.texture}function p(T){let S=!1,f=y(T);f===null?E(a,l):f&&f.isColor&&(E(f,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(T,S){let f=y(S);f&&f.isCubeTexture?(h===void 0&&(h=new it(new ai(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:ds(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=f,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Im.makeRotationFromEuler(S.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(gh),h.material.toneMapped=_t.getTransfer(f.colorSpace)!==Rt,(d!==f||u!==f.version||o!==i.toneMapping)&&(h.material.needsUpdate=!0,d=f,u=f.version,o=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new it(new sn(2,2),new Jt({name:"BackgroundMaterial",uniforms:ds(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=_t.getTransfer(f.colorSpace)!==Rt,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||u!==f.version||o!==i.toneMapping)&&(c.material.needsUpdate=!0,d=f,u=f.version,o=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function E(T,S){T.getRGB(Vo,uc(i)),t.buffers.color.setClear(Vo.r,Vo.g,Vo.b,S,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),g=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),l=S,E(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,E(a,l)},render:p,addToRenderList:M,dispose:x}}function Dm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=o(null),r=s,a=!1;function l(G,k,F,q,X){let j=!1,C=u(G,q,F,k);r!==C&&(r=C,h(r.object)),j=g(G,q,F,X),j&&v(G,q,F,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,x(G,k,F,q),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function h(G){return i.bindVertexArray(G)}function d(G){return i.deleteVertexArray(G)}function u(G,k,F,q){let X=q.wireframe===!0,j=n[k.id];j===void 0&&(j={},n[k.id]=j);let C=G.isInstancedMesh===!0?G.id:0,V=j[C];V===void 0&&(V={},j[C]=V);let K=V[F.id];K===void 0&&(K={},V[F.id]=K);let W=K[X];return W===void 0&&(W=o(c()),K[X]=W),W}function o(G){let k=[],F=[],q=[];for(let X=0;X<t;X++)k[X]=0,F[X]=0,q[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:q,object:G,attributes:{},index:null}}function g(G,k,F,q){let X=r.attributes,j=k.attributes,C=0,V=F.getAttributes();for(let K in V)if(V[K].location>=0){let he=X[K],Ee=j[K];if(Ee===void 0&&(K==="instanceMatrix"&&G.instanceMatrix&&(Ee=G.instanceMatrix),K==="instanceColor"&&G.instanceColor&&(Ee=G.instanceColor)),he===void 0||he.attribute!==Ee||Ee&&he.data!==Ee.data)return!0;C++}return r.attributesNum!==C||r.index!==q}function v(G,k,F,q){let X={},j=k.attributes,C=0,V=F.getAttributes();for(let K in V)if(V[K].location>=0){let he=j[K];he===void 0&&(K==="instanceMatrix"&&G.instanceMatrix&&(he=G.instanceMatrix),K==="instanceColor"&&G.instanceColor&&(he=G.instanceColor));let Ee={};Ee.attribute=he,he&&he.data&&(Ee.data=he.data),X[K]=Ee,C++}r.attributes=X,r.attributesNum=C,r.index=q}function y(){let G=r.newAttributes;for(let k=0,F=G.length;k<F;k++)G[k]=0}function m(G){p(G,0)}function p(G,k){let F=r.newAttributes,q=r.enabledAttributes,X=r.attributeDivisors;F[G]=1,q[G]===0&&(i.enableVertexAttribArray(G),q[G]=1),X[G]!==k&&(i.vertexAttribDivisor(G,k),X[G]=k)}function M(){let G=r.newAttributes,k=r.enabledAttributes;for(let F=0,q=k.length;F<q;F++)k[F]!==G[F]&&(i.disableVertexAttribArray(F),k[F]=0)}function E(G,k,F,q,X,j,C){C===!0?i.vertexAttribIPointer(G,k,F,X,j):i.vertexAttribPointer(G,k,F,q,X,j)}function x(G,k,F,q){y();let X=q.attributes,j=F.getAttributes(),C=k.defaultAttributeValues;for(let V in j){let K=j[V];if(K.location>=0){let W=X[V];if(W===void 0&&(V==="instanceMatrix"&&G.instanceMatrix&&(W=G.instanceMatrix),V==="instanceColor"&&G.instanceColor&&(W=G.instanceColor)),W!==void 0){let he=W.normalized,Ee=W.itemSize,ce=e.get(W);if(ce===void 0)continue;let J=ce.buffer,Z=ce.type,ne=ce.bytesPerElement,Se=Z===i.INT||Z===i.UNSIGNED_INT||W.gpuType===so;if(W.isInterleavedBufferAttribute){let B=W.data,ie=B.isInterleavedBuffer===!0?B.stride:B.itemSize,fe=W.offset;if(B.isInstancedInterleavedBuffer||B.isInstancedBufferAttribute){for(let Ae=0;Ae<K.locationSize;Ae++)p(K.location+Ae,B.meshPerAttribute);G.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Ae=0;Ae<K.locationSize;Ae++)m(K.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ae=0;Ae<K.locationSize;Ae++)E(K.location+Ae,Ee/K.locationSize,Z,he,ie*ne,(fe+Ee/K.locationSize*Ae)*ne,Se)}else{if(W.isInstancedBufferAttribute){for(let B=0;B<K.locationSize;B++)p(K.location+B,W.meshPerAttribute);G.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let B=0;B<K.locationSize;B++)m(K.location+B);i.bindBuffer(i.ARRAY_BUFFER,J);for(let B=0;B<K.locationSize;B++)E(K.location+B,Ee/K.locationSize,Z,he,Ee*ne,Ee/K.locationSize*B*ne,Se)}}else if(C!==void 0){let he=C[V];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(K.location,he);break;case 3:i.vertexAttrib3fv(K.location,he);break;case 4:i.vertexAttrib4fv(K.location,he);break;default:i.vertexAttrib1fv(K.location,he)}}}}M()}function T(){N();for(let G in n){let k=n[G];for(let F in k){let q=k[F];for(let X in q){let j=q[X];for(let C in j)d(j[C].object),delete j[C];delete q[X]}}delete n[G]}}function S(G){if(n[G.id]===void 0)return;let k=n[G.id];for(let F in k){let q=k[F];for(let X in q){let j=q[X];for(let C in j)d(j[C].object),delete j[C];delete q[X]}}delete n[G.id]}function f(G){for(let k in n){let F=n[k];for(let q in F){let X=F[q];if(X[G.id]===void 0)continue;let j=X[G.id];for(let C in j)d(j[C].object),delete j[C];delete X[G.id]}}}function A(G){for(let k in n){let F=n[k],q=G.isInstancedMesh===!0?G.id:0,X=F[q];if(X!==void 0){for(let j in X){let C=X[j];for(let V in C)d(C[V].object),delete C[V];delete X[j]}delete F[q],Object.keys(F).length===0&&delete n[k]}}}function N(){P(),a=!0,r!==s&&(r=s,h(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:N,resetDefaultState:P,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:A,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function Nm(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function l(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let o=0;for(let g=0;g<d;g++)o+=h[g];t.update(o,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Um(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Jn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let A=f===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==_n&&f!==Cn&&!A&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",d=c(h);d!==h&&(ct("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),o=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:o,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:x,maxSamples:T,samples:S}}function Fm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Tn,l=new ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,o){let g=u.length!==0||o||n!==0||s;return s=o,n=u.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,o){t=d(u,o,0)},this.setState=function(u,o,g){let v=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||v===null||v.length===0||r&&!m)r?d(null):h();else{let M=r?0:n,E=M*4,x=p.clippingState||null;c.value=x,x=d(v,o,E,g);for(let T=0;T!==E;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,o,g,v){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,v!==!0||m===null){let p=g+y*4,M=o.matrixWorldInverse;l.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,x=g;E!==y;++E,x+=4)a.copy(u[E]).applyMatrix4(M,l),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Ku=256,Om=3,Bm=20,vh=256,xh=16,zm=3,km=new ae,Hm=new mt,Xo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Wo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=km}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,o=c.autoClearColor,g=c.autoClearDepth,v=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(Hm));let m=new ki(n,s,d);return m.position.copy(l),m.update(c,e),c.autoClear=u,c.autoClearColor=o,c.autoClearDepth=g,c.autoClearStencil=v,e.background=y,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ku,Ho(e))}_fromTexture(e,t){e.mapping===bi||e.mapping===Hi?this._setSize(e.image.length===0?Ku:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=qo(e,!1,!1),n=Math.log2(e)-Om;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=qo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Vm(),this._integrationMaterial=Gm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xh);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-zm)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(vh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Vm(){return $s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Gm(){return $s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xh}},`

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
	`)}function Wm(){return $s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function qm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(o,g=!1){return o==null?null:g?a(o):r(o)}function r(o){if(o&&o.isTexture){let g=o.mapping;if(g===Ir||g===Lr)if(e.has(o)){let v=e.get(o).texture;return l(v,o.mapping)}else{let v=o.image;if(v&&v.height>0){let y=new fs(v.height);return y.fromEquirectangularTexture(i,o),e.set(o,y),o.addEventListener("dispose",h),l(y.texture,o.mapping)}else return null}}return o}function a(o){if(o&&o.isTexture&&o.isPMREMTexture!==!0){let g=o.mapping,v=g===Ir||g===Lr,y=g===bi||g===Hi;if(v||y){let m=t.get(o),p=m!==void 0?m.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return n===null&&(n=new Xo(i)),m=v?n.fromEquirectangular(o,m):n.fromCubemap(o,m),m.texture.pmremVersion=o.pmremVersion,t.set(o,m),m.texture;if(m!==void 0)return m.texture;{let M=o.image;return v&&M&&M.height>0||y&&M&&c(M)?(n===null&&(n=new Xo(i)),m=v?n.fromEquirectangular(o):n.fromCubemap(o),m.texture.pmremVersion=o.pmremVersion,t.set(o,m),o.addEventListener("dispose",d),m.texture):null}}}return o}function l(o,g){return g===Ir?o.mapping=bi:g===Lr&&(o.mapping=Hi),o}function c(o){let g=0,v=6;for(let y=0;y<v;y++)o[y]!==void 0&&g++;return g===v}function h(o){let g=o.target;g.removeEventListener("dispose",h);let v=e.get(g);v!==void 0&&(e.delete(g),v.dispose())}function d(o){let g=o.target;g.removeEventListener("dispose",d);let v=t.get(g);v!==void 0&&(t.delete(g),v.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Xm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function Ym(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function l(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",l),delete s[v.id],a.unregister(v);let y=r.get(v);y&&(e.remove(y),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function h(v,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function d(v){let y=v.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function u(v){let y=v.index,m=v.attributes.position,p=0;if(m===void 0)return;let M=y!==null?y.count:m.count-1,E=m.count>=65535?is:ns,x=new E(Math.ceil(M/3)*6,1),T=x.array;if(y!==null){let f=y.array;p=y.version;for(let A=0,N=0;A<M;A+=3){let P=f[A+0],G=f[A+1],k=f[A+2];T[N++]=P,T[N++]=G,T[N++]=G,T[N++]=k,T[N++]=k,T[N++]=P}}else{p=m.version;for(let f=0,A=0;f<M;f+=3){let N=f+0,P=f+1,G=f+2;T[A++]=N,T[A++]=P,T[A++]=P,T[A++]=G,T[A++]=G,T[A++]=N}}x.version=p;let S=r.get(v);S&&e.remove(S),r.set(v,x)}function o(v){let y=r.get(v);if(y){let m=v.index;m!==null&&y.version<m.version&&u(v)}else u(v);return r.get(v)}function g(){for(let v in s){let y=s[v].deref();y!==void 0&&c(y)}}return{get:h,update:d,getWireframeAttribute:o,dispose:g}}function Zm(i,e,t){let n;function s(u){n=u}let r,a;function l(u){r=u.type,a=u.bytesPerElement}function c(u,o){i.drawElements(n,o,r,u*a),t.update(o,n,1)}function h(u,o,g){g!==0&&(i.drawElementsInstanced(n,o,r,u*a,g),t.update(o,n,g))}function d(u,o,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,u,0,g);let y=0;for(let m=0;m<g;m++)y+=o[m];t.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function Jm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $m(i,e,t){let n=new WeakMap,s=new Dt;function r(a,l,c){let h=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=d!==void 0?d.length:0,o=n.get(l);if(o===void 0||o.count!==u){let N=function(){f.dispose(),n.delete(l),l.removeEventListener("dispose",N)};o!==void 0&&o.texture.dispose();let g=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],E=0;g===!0&&(E=1),v===!0&&(E=2),y===!0&&(E=3);let x=l.attributes.position.count*E,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*T*4*u),f=new vr(S,x,T,u);f.type=Cn,f.needsUpdate=!0;let A=E*4;for(let P=0;P<u;P++){let G=m[P],k=p[P],F=M[P],q=x*T*4*P;for(let X=0;X<G.count;X++){let j=X*A;g===!0&&(s.fromBufferAttribute(G,X),S[q+j+0]=s.x,S[q+j+1]=s.y,S[q+j+2]=s.z,S[q+j+3]=0),v===!0&&(s.fromBufferAttribute(k,X),S[q+j+4]=s.x,S[q+j+5]=s.y,S[q+j+6]=s.z,S[q+j+7]=0),y===!0&&(s.fromBufferAttribute(F,X),S[q+j+8]=s.x,S[q+j+9]=s.y,S[q+j+10]=s.z,S[q+j+11]=F.itemSize===4?s.w:1)}}o={count:u,texture:f,size:new pt(x,T)},n.set(l,o),l.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let y=0;y<h.length;y++)g+=h[y];let v=l.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",o.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",o.size)}return{update:r}}function Km(i,e,t,n,s){let r=new WeakMap;function a(h){let d=s.render.frame,u=h.geometry,o=e.get(h,u);if(r.get(o)!==d&&(e.update(o),r.set(o,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==d&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return o}function l(){r=new WeakMap}function c(h){let d=h.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:l}}var Qm={[Gl]:"LINEAR_TONE_MAPPING",[Wl]:"REINHARD_TONE_MAPPING",[ql]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Zl]:"AGX_TONE_MAPPING",[Jl]:"NEUTRAL_TONE_MAPPING",[Yl]:"CUSTOM_TONE_MAPPING"};function jm(i,e,t,n,s,r){let a=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,d=new Ct;d.setAttribute("position",new ut([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new ut([0,2,0,0,2,0],2));let u=new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),o=new it(d,u),g=new qs(-1,1,1,-1,0,1),v=null,y=null,m=!1,p,M=null,E=[],x=!1,T=performance.now();this.setSize=function(S,f){a.setSize(S,f),l!==null&&l.setSize(S,f),c!==null&&c.setSize(S,f);for(let A=0;A<E.length;A++){let N=E[A];N.setSize&&N.setSize(S,f)}},this.setEffects=function(S){E=S,x=E.length>0&&E[0].isRenderPass===!0;let f=a.width,A=a.height;E.length>0&&l===null&&(l=new cn(f,A,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),c=new cn(f,A,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&E.some(P=>P.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&h===null&&(h=new Zn(f,A),r===!0&&(h.format=li,h.type=hs)),a.dispose(),a.depthTexture=N?h:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let P=0;P<E.length;P++){let G=E[P];G.setSize&&G.setSize(f,A),N&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(h)}},this.begin=function(S,f){if(m||S.toneMapping===On&&E.length===0)return!1;if(M=f,f!==null){let A=f.width,N=f.height;(a.width!==A||a.height!==N)&&this.setSize(A,N)}return x===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=On,!0},this.hasRenderPass=function(){return x},this.end=function(S){S.toneMapping=p,m=!0;let f=performance.now(),A=(f-T)/1e3;T=f;let N=a,P=l;for(let G=0;G<E.length;G++){let k=E[G];k.enabled!==!1&&(k.render(S,P,N,A),k.needsSwap!==!1&&(N=P,P=P===l?c:l))}if(v!==S.outputColorSpace||y!==S.toneMapping){v=S.outputColorSpace,y=S.toneMapping,u.defines={},_t.getTransfer(v)===Rt&&(u.defines.SRGB_TRANSFER="");let G=Qm[y];G&&(u.defines[G]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=N.texture,S.setRenderTarget(M),S.render(o,g),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),d.dispose(),u.dispose()}}var _h=new ln,yh=new Zn(1,1),Mh=new Mr(1),Sh=new vr,bh=new za,wh=new yr,Qu=[],ju=[],eh=new Float32Array(16),th=new Float32Array(9),nh=new Float32Array(4);function Ks(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Qu[s];if(r===void 0&&(r=new Float32Array(s),Qu[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zo(i,e){let t=ju[e];t===void 0&&(t=new Int32Array(e),ju[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function e0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function t0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function s0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;nh.set(n),i.uniformMatrix2fv(this.addr,!1,nh),en(t,n)}}function r0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;th.set(n),i.uniformMatrix3fv(this.addr,!1,th),en(t,n)}}function a0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;eh.set(n),i.uniformMatrix4fv(this.addr,!1,eh),en(t,n)}}function o0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function l0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function u0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function h0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function d0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function f0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function Jo(i){return i.version===0&&(i.compareFunction=ac,i.needsUpdate=!0),i}function m0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Jo(yh):r=_h,t.setTexture2D(e||r,s)}function g0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bh,s)}function v0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Jo(Mh):r=wh,t.setTextureCube(e||r,s)}function x0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sh,s)}function _0(i){switch(i){case 5126:return e0;case 35664:return t0;case 35665:return n0;case 35666:return i0;case 35674:return s0;case 35675:return r0;case 35676:return a0;case 5124:case 35670:return o0;case 35667:case 35671:return l0;case 35668:case 35672:return c0;case 35669:case 35673:return u0;case 5125:return h0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return x0}}function y0(i,e){i.uniform1fv(this.addr,e)}function M0(i,e){let t=Ks(e,this.size,2);i.uniform2fv(this.addr,t)}function S0(i,e){let t=Ks(e,this.size,3);i.uniform3fv(this.addr,t)}function b0(i,e){let t=Ks(e,this.size,4);i.uniform4fv(this.addr,t)}function w0(i,e){let t=Ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function T0(i,e){let t=Ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function E0(i,e){let t=Ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function A0(i,e){i.uniform1iv(this.addr,e)}function R0(i,e){i.uniform2iv(this.addr,e)}function C0(i,e){i.uniform3iv(this.addr,e)}function P0(i,e){i.uniform4iv(this.addr,e)}function I0(i,e){i.uniform1uiv(this.addr,e)}function L0(i,e){i.uniform2uiv(this.addr,e)}function D0(i,e){i.uniform3uiv(this.addr,e)}function N0(i,e){i.uniform4uiv(this.addr,e)}function U0(i,e,t){let n=this.cache,s=e.length,r=Zo(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Jo(yh):a=_h;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function F0(i,e,t){let n=this.cache,s=e.length,r=Zo(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bh,r[a])}function O0(i,e,t){let n=this.cache,s=e.length,r=Zo(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Jo(Mh):a=wh;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function B0(i,e,t){let n=this.cache,s=e.length,r=Zo(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sh,r[a])}function z0(i){switch(i){case 5126:return y0;case 35664:return M0;case 35665:return S0;case 35666:return b0;case 35674:return w0;case 35675:return T0;case 35676:return E0;case 5124:case 35670:return A0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return P0;case 5125:return I0;case 36294:return L0;case 36295:return D0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return B0}}var vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_0(t.type)}},xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z0(t.type)}},_c=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function ih(i,e){i.seq.push(e),i.map[e.id]=e}function k0(i,e,t){let n=i.name,s=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),a=pc.lastIndex,l=r[1],c=r[2]==="]",h=r[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===s){ih(t,h===void 0?new vc(l,i,e):new xc(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new _c(l),ih(t,u)),t=u}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);k0(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function sh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var H0=37297,V0=0;function G0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var rh=new ft;function W0(i){_t._getMatrix(rh,_t.workingColorSpace,i);let e=`mat3( ${rh.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case pr:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ah(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+G0(i.getShaderSource(e),l)}else return r}function q0(i,e){let t=W0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var X0={[Gl]:"Linear",[Wl]:"Reinhard",[ql]:"Cineon",[Xl]:"ACESFilmic",[Zl]:"AgX",[Jl]:"Neutral",[Yl]:"Custom"};function Y0(i,e){let t=X0[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Go=new ae;function Z0(){_t.getLuminanceCoefficients(Go);let i=Go.x.toFixed(4),e=Go.y.toFixed(4),t=Go.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function $0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function K0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Gr(i){return i!==""}function oh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Q0=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(Q0,j0)}function j0(i,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yc(t)}var eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(i){return i.replace(eg,tg)}function tg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var ng={[Cr]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function ig(i){return ng[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sg={[Hi]:"ENVMAP_MODE_REFRACTION"};function rg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":sg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ag={[Vl]:"ENVMAP_BLENDING_MULTIPLY",[Ru]:"ENVMAP_BLENDING_MIX",[Cu]:"ENVMAP_BLENDING_ADD"};function og(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ag[i.combine]||"ENVMAP_BLENDING_NONE"}function lg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=ig(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=rg(t),u=og(t),o=J0(t),g=$0(r),v=s.createProgram(),y,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Gr).join(`
`),m.length>0&&(m+=`
`)):(y=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),m=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?gt.tonemapping_pars_fragment:"",t.toneMapping!==On?Y0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,q0("linearToOutputTexel",t.outputColorSpace),Z0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gr).join(`
`)),a=yc(a),a=oh(a,t),a=lh(a,t),l=yc(l),l=oh(l,t),l=lh(l,t),a=ch(a),l=ch(l),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[o,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+y+a,E=p+m+l,x=sh(s,s.VERTEX_SHADER,M),T=sh(s,s.FRAGMENT_SHADER,E);s.attachShader(v,x),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(P){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(v)||"",k=s.getShaderInfoLog(x)||"",F=s.getShaderInfoLog(T)||"",q=G.trim(),X=k.trim(),j=F.trim(),C=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,x,T);else{let K=ah(s,x,"vertex"),W=ah(s,T,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+K+`
`+W)}else q!==""?ct("WebGLProgram: Program Info Log:",q):(X===""||j==="")&&(V=!1);V&&(P.diagnostics={runnable:C,programLog:q,vertexShader:{log:X,prefix:y},fragmentShader:{log:j,prefix:m}})}s.deleteShader(x),s.deleteShader(T),f=new Js(s,v),A=K0(s,v)}let f;this.getUniforms=function(){return f===void 0&&S(this),f};let A;this.getAttributes=function(){return A===void 0&&S(this),A};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(v,H0)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=V0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=T,this}var cg=0,Mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sc(e),t.set(e,n)),n}},Sc=class{constructor(e){this.id=cg++,this.code=e,this.usedTimes=0}};function ug(i){return i===Vi||i===Br||i===zr}function hg(i,e,t,n,s,r){let a=new Gs,l=new Mc,c=new Set,h=[],d=new Map,u=n.logarithmicDepthBuffer,o={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(f){return c.add(f),f===0?"uv":`uv${f}`}function v(f,A,N,P,G,k){let F=P.fog,q=G.geometry,X=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?P.environment:null,j=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,C=e.get(f.envMap||X,j),V=o[f.type],K=n.precision;f.precision!==null&&(K=n.getMaxPrecision(f.precision),K!==f.precision&&ct("WebGLProgram.getParameters:",f.precision,"not supported, using",K,"instead."));let W=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,he=W!==void 0?W.length:0,Ee=0;q.morphAttributes.position!==void 0&&(Ee=1),q.morphAttributes.normal!==void 0&&(Ee=2),q.morphAttributes.color!==void 0&&(Ee=3);let ce,J,Z,ne;if(V){let De=ui[V];ce=De.vertexShader,J=De.fragmentShader}else{ce=f.vertexShader,J=f.fragmentShader;let De=l.getVertexShaderStage(f),rt=l.getFragmentShaderStage(f);l.update(f,De,rt),Z=De.id,ne=rt.id}let Se=i.getRenderTarget(),B=i.state.buffers.depth.getReversed(),ie=G.isInstancedMesh===!0,fe=G.isBatchedMesh===!0,Ae=!!f.map,Fe=!!f.matcap,re=!!C,de=re&&C.isPMREMTexture===!0,Ne=!!f.aoMap,le=!!f.lightMap,Me=!!f.bumpMap&&f.wireframe===!1,Oe=!!f.normalMap,Ge=!!f.displacementMap,He=!!f.emissiveMap,Be=!!f.metalnessMap,tt=!!f.roughnessMap,xt=f.anisotropy>0,z=f.clearcoat>0,et=f.diffuseRoughness>0,st=f.dispersion>0,Et=f.retroreflectivity>0,ke=f.iridescence>0,Pt=f.sheen>0,Qe=f.transmission>0,nt=xt&&!!f.anisotropyMap,D=z&&!!f.clearcoatMap,b=z&&!!f.clearcoatNormalMap,Q=z&&!!f.clearcoatRoughnessMap,ye=et&&!!f.diffuseRoughnessMap,oe=ke&&!!f.iridescenceMap,me=ke&&!!f.iridescenceThicknessMap,_=Pt&&!!f.sheenColorMap,I=Pt&&!!f.sheenRoughnessMap,O=!!f.specularMap,ee=!!f.specularColorMap,_e=!!f.specularIntensityMap,R=Qe&&!!f.transmissionMap,L=Qe&&!!f.thicknessMap,te=!!f.gradientMap,se=!!f.alphaMap,ve=f.alphaTest>0,xe=!!f.alphaHash,Te=!!f.extensions,ge=On;f.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(ge=i.toneMapping);let Xe=de?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,qe={shaderID:V,shaderType:f.type,shaderName:f.name,vertexShader:ce,fragmentShader:J,defines:f.defines,customVertexShaderID:Z,customFragmentShaderID:ne,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:K,batching:fe,batchingColor:fe&&G._colorsTexture!==null,instancing:ie,instancingColor:ie&&G.instanceColor!==null,instancingMorph:ie&&G.morphTexture!==null,outputColorSpace:Se===null?i.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ae,matcap:Fe,envMap:re,envMapMode:re&&C.mapping,envMapPMREM:de,envMapMaxLod:de?Xe.length-1:null,envMapSize:de?Xe[0].width:null,aoMap:Ne,lightMap:le,bumpMap:Me,normalMap:Oe,displacementMap:Ge,emissiveMap:He,normalMapObjectSpace:Oe&&f.normalMapType===Lu,normalMapTangentSpace:Oe&&f.normalMapType===sc,packedNormalMap:Oe&&f.normalMapType===sc&&ug(f.normalMap.format),metalnessMap:Be,roughnessMap:tt,anisotropy:xt,anisotropyMap:nt,clearcoat:z,clearcoatMap:D,clearcoatNormalMap:b,clearcoatRoughnessMap:Q,diffuseRoughness:et,diffuseRoughnessMap:ye,dispersion:st,retroreflection:Et,iridescence:ke,iridescenceMap:oe,iridescenceThicknessMap:me,sheen:Pt,sheenColorMap:_,sheenRoughnessMap:I,specularMap:O,specularColorMap:ee,specularIntensityMap:_e,transmission:Qe,transmissionMap:R,thicknessMap:L,gradientMap:te,opaque:f.transparent===!1&&f.blending===mn&&f.alphaToCoverage===!1,alphaMap:se,alphaTest:ve,alphaHash:xe,combine:f.combine,mapUv:Ae&&g(f.map.channel),aoMapUv:Ne&&g(f.aoMap.channel),lightMapUv:le&&g(f.lightMap.channel),bumpMapUv:Me&&g(f.bumpMap.channel),normalMapUv:Oe&&g(f.normalMap.channel),displacementMapUv:Ge&&g(f.displacementMap.channel),emissiveMapUv:He&&g(f.emissiveMap.channel),metalnessMapUv:Be&&g(f.metalnessMap.channel),roughnessMapUv:tt&&g(f.roughnessMap.channel),anisotropyMapUv:nt&&g(f.anisotropyMap.channel),clearcoatMapUv:D&&g(f.clearcoatMap.channel),clearcoatNormalMapUv:b&&g(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&g(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&g(f.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&g(f.iridescenceMap.channel),iridescenceThicknessMapUv:me&&g(f.iridescenceThicknessMap.channel),sheenColorMapUv:_&&g(f.sheenColorMap.channel),sheenRoughnessMapUv:I&&g(f.sheenRoughnessMap.channel),specularMapUv:O&&g(f.specularMap.channel),specularColorMapUv:ee&&g(f.specularColorMap.channel),specularIntensityMapUv:_e&&g(f.specularIntensityMap.channel),transmissionMapUv:R&&g(f.transmissionMap.channel),thicknessMapUv:L&&g(f.thicknessMap.channel),alphaMapUv:se&&g(f.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Oe||xt),vertexNormals:!!q.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!q.attributes.uv&&(Ae||se),fog:!!F,useFog:f.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||q.attributes.normal===void 0&&Oe===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:B,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Ee,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:Ae&&f.map.isVideoTexture===!0&&_t.getTransfer(f.map.colorSpace)===Rt,decodeVideoTextureEmissive:He&&f.emissiveMap.isVideoTexture===!0&&_t.getTransfer(f.emissiveMap.colorSpace)===Rt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===It,flipSided:f.side===rn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Te&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&f.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function y(f){let A=[];if(f.shaderID?A.push(f.shaderID):(A.push(f.customVertexShaderID),A.push(f.customFragmentShaderID)),f.defines!==void 0)for(let N in f.defines)A.push(N),A.push(f.defines[N]);return f.isRawShaderMaterial===!1&&(m(A,f),p(A,f)),A.push(f.customProgramCacheKey),A.join()}function m(f,A){f.push(A.precision),f.push(A.outputColorSpace),f.push(A.envMapMode),f.push(A.envMapPMREM),f.push(A.envMapMaxLod),f.push(A.envMapSize),f.push(A.mapUv),f.push(A.alphaMapUv),f.push(A.lightMapUv),f.push(A.aoMapUv),f.push(A.bumpMapUv),f.push(A.normalMapUv),f.push(A.displacementMapUv),f.push(A.emissiveMapUv),f.push(A.metalnessMapUv),f.push(A.roughnessMapUv),f.push(A.anisotropyMapUv),f.push(A.clearcoatMapUv),f.push(A.clearcoatNormalMapUv),f.push(A.clearcoatRoughnessMapUv),f.push(A.diffuseRoughnessMapUv),f.push(A.iridescenceMapUv),f.push(A.iridescenceThicknessMapUv),f.push(A.sheenColorMapUv),f.push(A.sheenRoughnessMapUv),f.push(A.specularMapUv),f.push(A.specularColorMapUv),f.push(A.specularIntensityMapUv),f.push(A.transmissionMapUv),f.push(A.thicknessMapUv),f.push(A.combine),f.push(A.fogExp2),f.push(A.sizeAttenuation),f.push(A.morphTargetsCount),f.push(A.numSunLights),f.push(A.numDirLights),f.push(A.numPointLights),f.push(A.numSpotLights),f.push(A.numSpotLightMaps),f.push(A.numHemiLights),f.push(A.numRectAreaLights),f.push(A.numSunLightShadows),f.push(A.numDirLightShadows),f.push(A.numPointLightShadows),f.push(A.numSpotLightShadows),f.push(A.numSpotLightShadowsWithMaps),f.push(A.numLightProbeGrids),f.push(A.shadowMapType),f.push(A.toneMapping),f.push(A.numClippingPlanes),f.push(A.numClipIntersection),f.push(A.depthPacking)}function p(f,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function M(f){let A=o[f.type],N;if(A){let P=ui[A];N=qu.clone(P.uniforms)}else N=f.uniforms;return N}function E(f,A){let N=d.get(A);return N!==void 0?++N.usedTimes:(N=new lg(i,A,f,s),h.push(N),d.set(A,N)),N}function x(f){if(--f.usedTimes===0){let A=h.indexOf(f);h[A]=h[h.length-1],h.pop(),d.delete(f.cacheKey),f.destroy()}}function T(f){l.remove(f)}function S(){l.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:M,acquireProgram:E,releaseProgram:x,releaseShaderCache:T,programs:h,dispose:S}}function dg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function fg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(o){let g=0;return o.isInstancedMesh&&(g+=2),o.isSkinnedMesh&&(g+=1),g}function l(o,g,v,y,m,p){let M=i[e];return M===void 0?(M={id:o.id,object:o,geometry:g,material:v,materialVariant:a(o),groupOrder:y,renderOrder:o.renderOrder,z:m,group:p},i[e]=M):(M.id=o.id,M.object=o,M.geometry=g,M.material=v,M.materialVariant=a(o),M.groupOrder=y,M.renderOrder=o.renderOrder,M.z=m,M.group=p),e++,M}function c(o,g,v,y,m,p,M){M.reversedDepth===!0&&(m=-m);let E=l(o,g,v,y,m,p);v.transmission>0?n.push(E):v.transparent===!0?s.push(E):t.push(E)}function h(o,g,v,y,m,p){let M=l(o,g,v,y,m,p);v.transmission>0?n.unshift(M):v.transparent===!0?s.unshift(M):t.unshift(M)}function d(o,g){t.length>1&&t.sort(o||fg),n.length>1&&n.sort(g||hh),s.length>1&&s.sort(g||hh)}function u(){for(let o=e,g=i.length;o<g;o++){let v=i[o];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:u,sort:d}}function pg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new dh,i.set(n,[a])):s>=r.length?(a=new dh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function mg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ae,color:new mt};break;case"SpotLight":t={position:new ae,direction:new ae,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ae,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ae,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return i[e.id]=t,t}}}function gg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var vg=0;function xg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _g(i){let e=new mg,t=gg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ae,r=new lt,a=new lt;function l(h){let d=0,u=0,o=0,g=0,v=0,y=0,m=0,p=0,M=0,E=0,x=0,T=0,S=0,f=0,A=0,N=0;h.sort(xg);for(let G=0,k=h.length;G<k;G++){let F=h[G],q=F.color,X=F.intensity,j=F.distance,C=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Vi?C=F.shadow.map.texture:C=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)d+=q.r*X,u+=q.g*X,o+=q.b*X;else if(F.isSunLight){let V=e.get(F);if(V.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let K=F.shadow,W=t.get(F);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[v]=W,n.sunShadowMap[v]=C;let he=K.getViewportCount();for(let Ee=0;Ee<he;Ee++)n.sunShadowMatrix[y+Ee]=K.getMatrix(Ee),n.sunShadowCascade[y+Ee]=K._cascadeData[Ee];y+=he,v++}n.sun[g]=V,g++}else if(F.isDirectionalLight){let V=e.get(F);if(V.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let K=F.shadow,W=t.get(F);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=C,n.directionalShadowMatrix[m]=F.shadow.matrix,T++}n.directional[m]=V,m++}else if(F.isSpotLight){let V=e.get(F);V.position.setFromMatrixPosition(F.matrixWorld),V.color.copy(q).multiplyScalar(X),V.distance=j,V.coneCos=Math.cos(F.angle),V.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),V.decay=F.decay,n.spot[M]=V;let K=F.shadow;if(F.map&&(n.spotLightMap[A]=F.map,A++,K.updateMatrices(F),F.castShadow&&N++),n.spotLightMatrix[M]=K.matrix,F.castShadow){let W=t.get(F);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.spotShadow[M]=W,n.spotShadowMap[M]=C,f++}M++}else if(F.isRectAreaLight){let V=e.get(F);V.color.copy(q).multiplyScalar(X),V.halfWidth.set(F.width*.5,0,0),V.halfHeight.set(0,F.height*.5,0),n.rectArea[E]=V,E++}else if(F.isPointLight){let V=e.get(F);if(V.color.copy(F.color).multiplyScalar(F.intensity),V.distance=F.distance,V.decay=F.decay,F.castShadow){let K=F.shadow,W=t.get(F);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,n.pointShadow[p]=W,n.pointShadowMap[p]=C,n.pointShadowMatrix[p]=F.shadow.matrix,S++}n.point[p]=V,p++}else if(F.isHemisphereLight){let V=e.get(F);V.skyColor.copy(F.color).multiplyScalar(X),V.groundColor.copy(F.groundColor).multiplyScalar(X),n.hemi[x]=V,x++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=o;let P=n.hash;(P.sunLength!==g||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==M||P.rectAreaLength!==E||P.hemiLength!==x||P.numSunShadows!==v||P.numDirectionalShadows!==T||P.numPointShadows!==S||P.numSpotShadows!==f||P.numSpotMaps!==A)&&(n.sun.length=g,n.directional.length=m,n.spot.length=M,n.rectArea.length=E,n.point.length=p,n.hemi.length=x,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+A-N,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=N,P.sunLength=g,P.directionalLength=m,P.pointLength=p,P.spotLength=M,P.rectAreaLength=E,P.hemiLength=x,P.numSunShadows=v,P.numDirectionalShadows=T,P.numPointShadows=S,P.numSpotShadows=f,P.numSpotMaps=A,n.version=vg++)}function c(h,d){let u=0,o=0,g=0,v=0,y=0,m=0,p=d.matrixWorldInverse;for(let M=0,E=h.length;M<E;M++){let x=h[M];if(x.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(p),u++}else if(x.isDirectionalLight){let T=n.directional[o];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),o++}else if(x.isSpotLight){let T=n.spot[v];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),v++}else if(x.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let T=n.point[g];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),g++}else if(x.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:n}}function fh(i){let e=new _g(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function l(u){n.push(u)}function c(){e.setup(t),s.sort((u,o)=>u.priority-o.priority||u.id-o.id)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l}}function yg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new fh(i),e.set(s,[l])):r>=a.length?(l=new fh(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sg=`uniform sampler2D shadow_pass;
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
}`,bg=[new ae(1,0,0),new ae(-1,0,0),new ae(0,1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1)],wg=[new ae(0,-1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,-1,0),new ae(0,-1,0)],ph=new lt,Vr=new ae,mc=new ae;function Tg(i,e,t){let n=new Si,s=new pt,r=new pt,a=new Dt,l=new Wa,c=new qa,h={},d=t.maxTextureSize,u={[oi]:rn,[rn]:oi,[It]:It},o=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Mg,fragmentShader:Sg}),g=o.clone();g.defines.HORIZONTAL_PASS=1;let v=new Ct;v.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new it(v,o),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cr;let p=this.type;this.render=function(S,f,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===hu&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cr);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ls),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=p!==this.type;F&&f.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(X=>X.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,X=S.length;q<X;q++){let j=S[q],C=j.shadow;if(C===void 0){ct("WebGLShadowMap:",j,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let V=C.getFrameExtents();s.multiply(V),r.copy(C.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/V.x),s.x=r.x*V.x,C.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/V.y),s.y=r.y*V.y,C.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(C.camera._reversedDepth=K,C.map===null||F===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Xs){if(j.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new cn(s.x,s.y,{format:Vi,type:Pn,minFilter:on,magFilter:on,generateMipmaps:!1}),C.map.texture.name=j.name+".shadowMap",C.map.depthTexture=new Zn(s.x,s.y,Cn),C.map.depthTexture.name=j.name+".shadowMapDepth",C.map.depthTexture.format=ii,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Vt,C.map.depthTexture.magFilter=Vt}else j.isPointLight?(C.map=new fs(s.x),C.map.depthTexture=new Mr(s.x,Rn)):(C.map=new cn(s.x,s.y),C.map.depthTexture=new Zn(s.x,s.y,Rn)),C.map.depthTexture.name=j.name+".shadowMap",C.map.depthTexture.format=ii,this.type===Cr?(C.map.depthTexture.compareFunction=K?rc:kr,C.map.depthTexture.minFilter=on,C.map.depthTexture.magFilter=on):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Vt,C.map.depthTexture.magFilter=Vt);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);let W=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();j.isPointLight!==!0&&C.updateMatrices(j,A);let he=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:A.layers;for(let Ee=0;Ee<W;Ee++){let ce=C.getCamera(Ee);if(j.isPointLight){let J=C.camera,Z=C.matrix,ne=j.distance||J.far;ne!==J.far&&(J.far=ne,J.updateProjectionMatrix()),Vr.setFromMatrixPosition(j.matrixWorld),J.position.copy(Vr),mc.copy(J.position),mc.add(bg[Ee]),J.up.copy(wg[Ee]),J.lookAt(mc),J.updateMatrixWorld(),Z.makeTranslation(-Vr.x,-Vr.y,-Vr.z),ph.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),C._frustum.setFromProjectionMatrix(ph,J.coordinateSystem,J.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)i.setRenderTarget(C.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(C.map),i.clear());let J=C.getViewport(Ee);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),k.viewport(a)}n=C.getFrustum(Ee),x(f,A,ce,j,he,this.type)}C.isPointLightShadow!==!0&&this.type===Xs&&M(C,A),C.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(N,P,G)};function M(S,f){let A=e.update(y);o.defines.VSM_SAMPLES!==S.blurSamples&&(o.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,o.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new cn(s.x,s.y,{format:Vi,type:Pn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),o.uniforms.shadow_pass.value=S.map.depthTexture,o.uniforms.resolution.value.set(S.map.width,S.map.height),o.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(f,null,A,o,y,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(f,null,A,g,y,null)}function E(S,f,A,N){let P=null,G=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(G!==void 0)P=G;else if(P=A.isPointLight===!0?c:l,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let k=P.uuid,F=f.uuid,q=h[k];q===void 0&&(q={},h[k]=q);let X=q[F];X===void 0&&(X=P.clone(),q[F]=X,f.addEventListener("dispose",T)),P=X}if(P.visible=f.visible,P.wireframe=f.wireframe,N===Xs?P.side=f.shadowSide!==null?f.shadowSide:f.side:P.side=f.shadowSide!==null?f.shadowSide:u[f.side],P.alphaMap=f.alphaMap,P.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,P.map=f.map,P.clipShadows=f.clipShadows,P.clippingPlanes=f.clippingPlanes,P.clipIntersection=f.clipIntersection,P.displacementMap=f.displacementMap,P.displacementScale=f.displacementScale,P.displacementBias=f.displacementBias,P.wireframeLinewidth=f.wireframeLinewidth,P.linewidth=f.linewidth,A.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=i.properties.get(P);k.light=A}return P}function x(S,f,A,N,P,G){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&G===Xs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let q=e.update(S),X=S.material;if(Array.isArray(X)){let j=q.groups;for(let C=0,V=j.length;C<V;C++){let K=j[C],W=X[K.materialIndex];if(W&&W.visible){let he=E(S,W,N,G);S.onBeforeShadow(i,S,f,A,q,he,K),i.renderBufferDirect(A,null,q,he,S,K),S.onAfterShadow(i,S,f,A,q,he,K)}}}else if(X.visible){let j=E(S,X,N,G);S.onBeforeShadow(i,S,f,A,q,j,null),i.renderBufferDirect(A,null,q,j,S,null),S.onAfterShadow(i,S,f,A,q,j,null)}}let F=S.children;for(let q=0,X=F.length;q<X;q++)x(F[q],f,A,N,P,G)}function T(S){S.target.removeEventListener("dispose",T);for(let A in h){let N=h[A],P=S.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function Eg(i,e){function t(){let R=!1,L=new Dt,te=null,se=new Dt(0,0,0,0);return{setMask:function(ve){te!==ve&&!R&&(i.colorMask(ve,ve,ve,ve),te=ve)},setLocked:function(ve){R=ve},setClear:function(ve,xe,Te,ge,Xe){Xe===!0&&(ve*=ge,xe*=ge,Te*=ge),L.set(ve,xe,Te,ge),se.equals(L)===!1&&(i.clearColor(ve,xe,Te,ge),se.copy(L))},reset:function(){R=!1,te=null,se.set(-1,0,0,0)}}}function n(){let R=!1,L=!1,te=null,se=null,ve=null;return{setReversed:function(xe){if(L!==xe){let Te=e.get("EXT_clip_control");xe?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),L=xe;let ge=ve;ve=null,this.setClear(ge)}},getReversed:function(){return L},setTest:function(xe){xe?B(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(xe){te!==xe&&!R&&(i.depthMask(xe),te=xe)},setFunc:function(xe){if(L&&(xe=Gu[xe]),se!==xe){switch(xe){case Aa:i.depthFunc(i.NEVER);break;case Ra:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case Pa:i.depthFunc(i.EQUAL);break;case Ia:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=xe}},setLocked:function(xe){R=xe},setClear:function(xe){ve!==xe&&(ve=xe,L&&(xe=1-xe),i.clearDepth(xe))},reset:function(){R=!1,te=null,se=null,ve=null,L=!1}}}function s(){let R=!1,L=null,te=null,se=null,ve=null,xe=null,Te=null,ge=null,Xe=null;return{setTest:function(qe){R||(qe?B(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(qe){L!==qe&&!R&&(i.stencilMask(qe),L=qe)},setFunc:function(qe,De,rt){(te!==qe||se!==De||ve!==rt)&&(i.stencilFunc(qe,De,rt),te=qe,se=De,ve=rt)},setOp:function(qe,De,rt){(xe!==qe||Te!==De||ge!==rt)&&(i.stencilOp(qe,De,rt),xe=qe,Te=De,ge=rt)},setLocked:function(qe){R=qe},setClear:function(qe){Xe!==qe&&(i.clearStencil(qe),Xe=qe)},reset:function(){R=!1,L=null,te=null,se=null,ve=null,xe=null,Te=null,ge=null,Xe=null}}}let r=new t,a=new n,l=new s,c={},h=new WeakMap,d={},u={},o={},g=new WeakMap,v=[],y=null,m=!1,p=null,M=null,E=null,x=null,T=null,S=null,f=null,A=new mt(0,0,0),N=0,P=!1,G=null,k=null,F=null,q=null,X=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,V=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(K)[1]),C=V>=1):K.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),C=V>=2);let W=null,he={},Ee=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),J=new Dt().fromArray(Ee),Z=new Dt().fromArray(ce);function ne(R,L,te,se){let ve=new Uint8Array(4),xe=i.createTexture();i.bindTexture(R,xe),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<te;Te++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(L,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(L+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return xe}let Se={};Se[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Se[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Se[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),B(i.DEPTH_TEST),a.setFunc(zs),Oe(!1),Ge(Ol),B(i.CULL_FACE),le(ls);function B(R){d[R]!==!0&&(i.enable(R),d[R]=!0)}function ie(R){d[R]!==!1&&(i.disable(R),d[R]=!1)}function fe(R,L){return R===i.FRAMEBUFFER?o[i.DRAW_FRAMEBUFFER]===L&&o[i.READ_FRAMEBUFFER]===L?!1:(i.bindFramebuffer(i.FRAMEBUFFER,L),o[i.DRAW_FRAMEBUFFER]=L,o[i.READ_FRAMEBUFFER]=L,!0):o[R]===L?!1:(i.bindFramebuffer(R,L),o[R]=L,!0)}function Ae(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),o[R]||null}function Fe(R,L){let te=v,se=!1;if(R){te=g.get(L),te===void 0&&(te=[],g.set(L,te));let ve=R.textures;if(te.length!==ve.length||te[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Te=ve.length;xe<Te;xe++)te[xe]=i.COLOR_ATTACHMENT0+xe;te.length=ve.length,se=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,se=!0);se&&i.drawBuffers(te)}function re(R){return y!==R?(i.useProgram(R),y=R,!0):!1}let de={[cs]:i.FUNC_ADD,[du]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};de[pu]=i.MIN,de[mu]=i.MAX;let Ne={[gu]:i.ZERO,[Pr]:i.ONE,[vu]:i.SRC_COLOR,[Hl]:i.SRC_ALPHA,[bu]:i.SRC_ALPHA_SATURATE,[Mu]:i.DST_COLOR,[_u]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[Ys]:i.ONE_MINUS_SRC_ALPHA,[Su]:i.ONE_MINUS_DST_COLOR,[yu]:i.ONE_MINUS_DST_ALPHA,[wu]:i.CONSTANT_COLOR,[Tu]:i.ONE_MINUS_CONSTANT_COLOR,[Eu]:i.CONSTANT_ALPHA,[Au]:i.ONE_MINUS_CONSTANT_ALPHA};function le(R,L,te,se,ve,xe,Te,ge,Xe,qe){if(R===ls){m===!0&&(ie(i.BLEND),m=!1);return}if(m===!1&&(B(i.BLEND),m=!0),R!==xn){if(R!==p||qe!==P){if((M!==cs||T!==cs)&&(i.blendEquation(i.FUNC_ADD),M=cs,T=cs),qe)switch(R){case mn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",R);break}else switch(R){case mn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",R);break}E=null,x=null,S=null,f=null,A.set(0,0,0),N=0,p=R,P=qe}return}ve=ve||L,xe=xe||te,Te=Te||se,(L!==M||ve!==T)&&(i.blendEquationSeparate(de[L],de[ve]),M=L,T=ve),(te!==E||se!==x||xe!==S||Te!==f)&&(i.blendFuncSeparate(Ne[te],Ne[se],Ne[xe],Ne[Te]),E=te,x=se,S=xe,f=Te),(ge.equals(A)===!1||Xe!==N)&&(i.blendColor(ge.r,ge.g,ge.b,Xe),A.copy(ge),N=Xe),p=R,P=!1}function Me(R,L){R.side===It?ie(i.CULL_FACE):B(i.CULL_FACE);let te=R.side===rn;L&&(te=!te),Oe(te),R.blending===mn&&R.transparent===!1?le(ls):le(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let se=R.stencilWrite;l.setTest(se),se&&(l.setMask(R.stencilWriteMask),l.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),l.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Be(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(R){G!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),G=R)}function Ge(R){R!==cu?(B(i.CULL_FACE),R!==k&&(R===Ol?i.cullFace(i.BACK):R===uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),k=R}function He(R){R!==F&&(C&&i.lineWidth(R),F=R)}function Be(R,L,te){R?(B(i.POLYGON_OFFSET_FILL),(q!==L||X!==te)&&(q=L,X=te,a.getReversed()&&(L=-L,te=-te),i.polygonOffset(L,te))):ie(i.POLYGON_OFFSET_FILL)}function tt(R){R?B(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function xt(R){R===void 0&&(R=i.TEXTURE0+j-1),W!==R&&(i.activeTexture(R),W=R)}function z(R,L,te){te===void 0&&(W===null?te=i.TEXTURE0+j-1:te=W);let se=he[te];se===void 0&&(se={type:void 0,texture:void 0},he[te]=se),(se.type!==R||se.texture!==L)&&(W!==te&&(i.activeTexture(te),W=te),i.bindTexture(R,L||Se[R]),se.type=R,se.texture=L)}function et(){let R=he[W];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function st(){try{i.compressedTexImage2D(...arguments)}catch(R){ot("WebGLState:",R)}}function Et(){try{i.compressedTexImage3D(...arguments)}catch(R){ot("WebGLState:",R)}}function ke(){try{i.texSubImage2D(...arguments)}catch(R){ot("WebGLState:",R)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(R){ot("WebGLState:",R)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(R){ot("WebGLState:",R)}}function nt(){try{i.compressedTexSubImage3D(...arguments)}catch(R){ot("WebGLState:",R)}}function D(){try{i.texStorage2D(...arguments)}catch(R){ot("WebGLState:",R)}}function b(){try{i.texStorage3D(...arguments)}catch(R){ot("WebGLState:",R)}}function Q(){try{i.texImage2D(...arguments)}catch(R){ot("WebGLState:",R)}}function ye(){try{i.texImage3D(...arguments)}catch(R){ot("WebGLState:",R)}}function oe(R){return u[R]!==void 0?u[R]:i.getParameter(R)}function me(R,L){u[R]!==L&&(i.pixelStorei(R,L),u[R]=L)}function _(R){J.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),J.copy(R))}function I(R){Z.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),Z.copy(R))}function O(R,L){let te=h.get(L);te===void 0&&(te=new WeakMap,h.set(L,te));let se=te.get(R);se===void 0&&(se=i.getUniformBlockIndex(L,R.name),i.uniformBlockBinding(L,se,se),te.set(R,se))}function ee(R,L,te){let ve=h.get(L).get(R);c[ve]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,te),c[ve]=te)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},W=null,he={},o={},c={},g=new WeakMap,v=[],y=null,m=!1,p=null,M=null,E=null,x=null,T=null,S=null,f=null,A=new mt(0,0,0),N=0,P=!1,G=null,k=null,F=null,q=null,X=null,J.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:B,disable:ie,bindFramebuffer:fe,getBoundFramebuffer:Ae,drawBuffers:Fe,useProgram:re,setBlending:le,setMaterial:Me,setFlipSided:Oe,setCullFace:Ge,setLineWidth:He,setPolygonOffset:Be,setScissorTest:tt,activeTexture:xt,bindTexture:z,unbindTexture:et,compressedTexImage2D:st,compressedTexImage3D:Et,texImage2D:Q,texImage3D:ye,pixelStorei:me,getParameter:oe,updateUBOMapping:O,uniformBlockBinding:ee,texStorage2D:D,texStorage3D:b,texSubImage2D:ke,texSubImage3D:Pt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:nt,scissor:_,viewport:I,reset:_e}}function Ag(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new pt,d=new WeakMap,u=new Set,o,g=new WeakMap,v=new Set,y=new FinalizationRegistry(D=>v.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,b){return m?new OffscreenCanvas(D,b):gr("canvas")}function M(D,b,Q){let ye=1,oe=nt(D);if((oe.width>Q||oe.height>Q)&&(ye=Q/Math.max(oe.width,oe.height)),ye<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let me=Math.floor(ye*oe.width),_=Math.floor(ye*oe.height);o===void 0&&(o=p(me,_));let I=b?p(me,_):o;return I.width=me,I.height=_,I.getContext("2d").drawImage(D,0,0,me,_),ct("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+me+"x"+_+")."),I}else return"data"in D&&ct("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),D;return D}function E(D){return D.type===Cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function x(D){i.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(D,b,Q,ye,oe,me=!1){if(D!==null){if(i[D]!==void 0)return i[D];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let _;ye&&(_=e.get("EXT_texture_norm16"),_||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let I=b;if(b===i.RED&&(Q===i.FLOAT&&(I=i.R32F),Q===i.HALF_FLOAT&&(I=i.R16F),Q===i.UNSIGNED_BYTE&&(I=i.R8),Q===i.UNSIGNED_SHORT&&_&&(I=_.R16_EXT),Q===i.SHORT&&_&&(I=_.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(I=i.R8UI),Q===i.UNSIGNED_SHORT&&(I=i.R16UI),Q===i.UNSIGNED_INT&&(I=i.R32UI),Q===i.BYTE&&(I=i.R8I),Q===i.SHORT&&(I=i.R16I),Q===i.INT&&(I=i.R32I)),b===i.RG&&(Q===i.FLOAT&&(I=i.RG32F),Q===i.HALF_FLOAT&&(I=i.RG16F),Q===i.UNSIGNED_BYTE&&(I=i.RG8),Q===i.UNSIGNED_SHORT&&_&&(I=_.RG16_EXT),Q===i.SHORT&&_&&(I=_.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(I=i.RG8UI),Q===i.UNSIGNED_SHORT&&(I=i.RG16UI),Q===i.UNSIGNED_INT&&(I=i.RG32UI),Q===i.BYTE&&(I=i.RG8I),Q===i.SHORT&&(I=i.RG16I),Q===i.INT&&(I=i.RG32I)),b===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(I=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(I=i.RGB16UI),Q===i.UNSIGNED_INT&&(I=i.RGB32UI),Q===i.BYTE&&(I=i.RGB8I),Q===i.SHORT&&(I=i.RGB16I),Q===i.INT&&(I=i.RGB32I)),b===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(I=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(I=i.RGBA16UI),Q===i.UNSIGNED_INT&&(I=i.RGBA32UI),Q===i.BYTE&&(I=i.RGBA8I),Q===i.SHORT&&(I=i.RGBA16I),Q===i.INT&&(I=i.RGBA32I)),b===i.RGB&&(Q===i.UNSIGNED_SHORT&&_&&(I=_.RGB16_EXT),Q===i.SHORT&&_&&(I=_.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(I=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(I=i.R11F_G11F_B10F)),b===i.RGBA){let O=me?pr:_t.getTransfer(oe);Q===i.FLOAT&&(I=i.RGBA32F),Q===i.HALF_FLOAT&&(I=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(I=O===Rt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&_&&(I=_.RGBA16_EXT),Q===i.SHORT&&_&&(I=_.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(I=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(I=i.RGB5_A1)}return(I===i.R16F||I===i.R32F||I===i.RG16F||I===i.RG32F||I===i.RGBA16F||I===i.RGBA32F)&&e.get("EXT_color_buffer_float"),I}function f(D,b){let Q;return D?b===null||b===Rn||b===hs?Q=i.DEPTH24_STENCIL8:b===Cn?Q=i.DEPTH32F_STENCIL8:b===Zs&&(Q=i.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Rn||b===hs?Q=i.DEPTH_COMPONENT24:b===Cn?Q=i.DEPTH_COMPONENT32F:b===Zs&&(Q=i.DEPTH_COMPONENT16),Q}function A(D,b){return E(D)===!0||D.isFramebufferTexture&&D.minFilter!==Vt&&D.minFilter!==on?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function N(D){let b=new WeakRef(D);n.get(D).__ref=b,v.add(b),y.register(D,b,b)}function P(D){let b=n.get(D).__ref;b!==void 0&&(v.delete(b),y.unregister(b))}function G(D){F(D.target)}function k(D){q(D.target)}function F(D){D.removeEventListener("dispose",G),P(D),j(D),D.isVideoTexture&&d.delete(D),D.isHTMLTexture&&u.delete(D)}function q(D){D.removeEventListener("dispose",k),P(D),V(D)}function X(){for(let D of v){let b=D.deref();b!==void 0&&(b.isRenderTarget===!0?q(b):F(b))}v.clear(),u.clear()}function j(D){let b=n.get(D);if(b.__webglInit===void 0)return;let Q=D.source,ye=g.get(Q);if(ye){let oe=ye[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&C(D),Object.keys(ye).length===0&&g.delete(Q)}n.remove(D)}function C(D){let b=n.get(D);i.deleteTexture(b.__webglTexture);let Q=D.source,ye=g.get(Q);delete ye[b.__cacheKey],a.memory.textures--}function V(D){let b=n.get(D);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Q=D.depthTexture;if(Q&&Q.renderTarget===D&&F(Q),D.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(b.__webglFramebuffer[oe]))for(let me=0;me<b.__webglFramebuffer[oe].length;me++)i.deleteFramebuffer(b.__webglFramebuffer[oe][me]);else i.deleteFramebuffer(b.__webglFramebuffer[oe]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[oe])}else{if(Array.isArray(b.__webglFramebuffer))for(let oe=0;oe<b.__webglFramebuffer.length;oe++)i.deleteFramebuffer(b.__webglFramebuffer[oe]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let oe=0;oe<b.__webglColorRenderbuffer.length;oe++)b.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[oe]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ye=D.textures;for(let oe=0,me=ye.length;oe<me;oe++){let _=n.get(ye[oe]);_.__webglTexture&&(i.deleteTexture(_.__webglTexture),a.memory.textures--),n.remove(ye[oe])}n.remove(D)}let K=0;function W(){K=0}function he(){return K}function Ee(D){K=D}function ce(){let D=K;return D>=s.maxTextures&&ct("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,D}function J(D){let b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.mipmapsAutoUpdate),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function Z(D,b){let Q=n.get(D);if(D.isVideoTexture&&Pt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Q.__version!==D.version){let ye=D.image;if(ye===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{le(Q,D,b);return}}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+b)}function ne(D,b){let Q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){le(Q,D,b);return}else D.isExternalTexture&&(Q.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+b)}function Se(D,b){let Q=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Q.__version!==D.version){le(Q,D,b);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+b)}function B(D,b){let Q=n.get(D);if(D.version>0&&Q.__version!==D.version){Me(Q,D,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+b)}let ie={[ks]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Na]:i.MIRRORED_REPEAT},fe={[Vt]:i.NEAREST,[io]:i.NEAREST_MIPMAP_NEAREST,[Kl]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[Pu]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},Ae={[Nu]:i.NEVER,[ac]:i.ALWAYS,[Uu]:i.LESS,[kr]:i.LEQUAL,[Fu]:i.EQUAL,[rc]:i.GEQUAL,[Ou]:i.GREATER,[Bu]:i.NOTEQUAL};function Fe(D,b){let Q=b.magFilter,ye=b.minFilter;if(b.type===Cn&&b.format!==ii&&b.format!==li&&e.has("OES_texture_float_linear")===!1&&((Q!==Vt||ye!==Vt&&ye!==io)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Vt,ye=ye!==Vt&&ye!==on&&b.mipmaps.length>0?io:Vt),i.texParameteri(D,i.TEXTURE_WRAP_S,ie[b.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ie[b.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ie[b.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,fe[Q]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,fe[ye]),b.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Vt||b.minFilter!==Kl&&b.minFilter!==us||b.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function re(D,b){let Q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",G),N(b));let ye=b.source,oe=g.get(ye);oe===void 0&&(oe={},g.set(ye,oe));let me=J(b);if(me!==D.__cacheKey){oe[me]===void 0&&(oe[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),oe[me].usedTimes++;let _=oe[D.__cacheKey];_!==void 0&&(oe[D.__cacheKey].usedTimes--,_.usedTimes===0&&C(b)),D.__cacheKey=me,D.__webglTexture=oe[me].texture}return Q}function de(D,b,Q){return Math.floor(Math.floor(D/Q)/b)}function Ne(D,b,Q,ye){let me=D.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Q,ye,b.data);else{me.sort((_e,R)=>_e.start-R.start);let _=0;for(let _e=1;_e<me.length;_e++){let R=me[_],L=me[_e],te=R.start+R.count,se=de(L.start,b.width,4),ve=de(R.start,b.width,4);L.start<=te+1&&se===ve&&de(L.start+L.count-1,b.width,4)===se?R.count=Math.max(R.count,L.start+L.count-R.start):(++_,me[_]=L)}me.length=_+1;let I=t.getParameter(i.UNPACK_ROW_LENGTH),O=t.getParameter(i.UNPACK_SKIP_PIXELS),ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let _e=0,R=me.length;_e<R;_e++){let L=me[_e],te=Math.floor(L.start/4),se=Math.ceil(L.count/4),ve=te%b.width,xe=Math.floor(te/b.width),Te=se,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(i.TEXTURE_2D,0,ve,xe,Te,ge,Q,ye,b.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,I),t.pixelStorei(i.UNPACK_SKIP_PIXELS,O),t.pixelStorei(i.UNPACK_SKIP_ROWS,ee)}}function le(D,b,Q){let ye=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ye=i.TEXTURE_3D);let oe=re(D,b),me=b.source;t.bindTexture(ye,D.__webglTexture,i.TEXTURE0+Q);let _=n.get(me);if(me.version!==_.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ge=_t.getPrimaries(_t.workingColorSpace),Xe=b.colorSpace===wi?null:_t.getPrimaries(b.colorSpace),qe=b.colorSpace===wi||ge===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let O=M(b.image,!1,s.maxTextureSize);O=Qe(b,O);let ee=r.convert(b.format,b.colorSpace),_e=r.convert(b.type),R=S(b.internalFormat,ee,_e,b.normalized,b.colorSpace,b.isVideoTexture);Fe(ye,b);let L,te=b.mipmaps,se=b.isVideoTexture!==!0,ve=_.__version===void 0||oe===!0,xe=me.dataReady,Te=A(b,O);if(b.isDepthTexture)R=f(b.format===li,b.type),ve&&(se?t.texStorage2D(i.TEXTURE_2D,1,R,O.width,O.height):t.texImage2D(i.TEXTURE_2D,0,R,O.width,O.height,0,ee,_e,null));else if(b.isDataTexture)if(te.length>0){se&&ve&&t.texStorage2D(i.TEXTURE_2D,Te,R,te[0].width,te[0].height);for(let ge=0,Xe=te.length;ge<Xe;ge++)L=te[ge],se?xe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,L.width,L.height,ee,_e,L.data):t.texImage2D(i.TEXTURE_2D,ge,R,L.width,L.height,0,ee,_e,L.data);b.generateMipmaps=!1}else se?(ve&&t.texStorage2D(i.TEXTURE_2D,Te,R,O.width,O.height),xe&&Ne(b,O,ee,_e)):t.texImage2D(i.TEXTURE_2D,0,R,O.width,O.height,0,ee,_e,O.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){se&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,R,te[0].width,te[0].height,O.depth);for(let ge=0,Xe=te.length;ge<Xe;ge++)if(L=te[ge],b.format!==Jn)if(ee!==null)if(se){if(xe)if(b.layerUpdates.size>0){let qe=fc(L.width,L.height,b.format,b.type);for(let De of b.layerUpdates){let rt=L.data.subarray(De*qe/L.data.BYTES_PER_ELEMENT,(De+1)*qe/L.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,De,L.width,L.height,1,ee,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,L.width,L.height,O.depth,ee,L.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,R,L.width,L.height,O.depth,0,L.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,L.width,L.height,O.depth,ee,_e,L.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,R,L.width,L.height,O.depth,0,ee,_e,L.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{se&&ve&&t.texStorage2D(i.TEXTURE_2D,Te,R,te[0].width,te[0].height);for(let ge=0,Xe=te.length;ge<Xe;ge++)L=te[ge],b.format!==Jn?ee!==null?se?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,L.width,L.height,ee,L.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,R,L.width,L.height,0,L.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?xe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,L.width,L.height,ee,_e,L.data):t.texImage2D(i.TEXTURE_2D,ge,R,L.width,L.height,0,ee,_e,L.data)}else if(b.isDataArrayTexture)if(se){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,R,O.width,O.height,O.depth),xe)if(b.layerUpdates.size>0){let ge=fc(O.width,O.height,b.format,b.type);for(let Xe of b.layerUpdates){let qe=O.data.subarray(Xe*ge/O.data.BYTES_PER_ELEMENT,(Xe+1)*ge/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,O.width,O.height,1,ee,_e,qe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,ee,_e,O.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,R,O.width,O.height,O.depth,0,ee,_e,O.data);else if(b.isData3DTexture)se?(ve&&t.texStorage3D(i.TEXTURE_3D,Te,R,O.width,O.height,O.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,ee,_e,O.data)):t.texImage3D(i.TEXTURE_3D,0,R,O.width,O.height,O.depth,0,ee,_e,O.data);else if(b.isFramebufferTexture){if(ve)if(se)t.texStorage2D(i.TEXTURE_2D,Te,R,O.width,O.height);else{let ge=O.width,Xe=O.height;for(let qe=0;qe<Te;qe++)t.texImage2D(i.TEXTURE_2D,qe,R,ge,Xe,0,ee,_e,null),ge>>=1,Xe>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ge=i.canvas;if(ge.getAttribute("content")!=="drawable"&&ge.setAttribute("content","drawable"),O.hasAttribute("drawable")||O.setAttribute("drawable",""),O.parentNode!==ge){ge.appendChild(O),u.add(b),ge.onpaint=rt=>{let ht=rt.changedElements;for(let Wt of u)ht.includes(Wt.image)&&(Wt.needsUpdate=!0)},ge.requestPaint();return}let Xe;try{Xe=ge.getElementImageDefaultSize(O)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;ge.requestPaint();return}let qe=Math.ceil(Xe.width),De=Math.ceil(Xe.height);if(qe===0||De===0)return;(ve||D.__width!==qe||D.__height!==De)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qe,De,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=qe,D.__height=De),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,O,{width:qe,height:De}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(te.length>0){if(se&&ve){let ge=nt(te[0]);t.texStorage2D(i.TEXTURE_2D,Te,R,ge.width,ge.height)}for(let ge=0,Xe=te.length;ge<Xe;ge++)L=te[ge],se?xe&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ee,_e,L):t.texImage2D(i.TEXTURE_2D,ge,R,ee,_e,L);b.generateMipmaps=!1}else if(se){if(ve){let ge=nt(O);t.texStorage2D(i.TEXTURE_2D,Te,R,ge.width,ge.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee,_e,O)}else t.texImage2D(i.TEXTURE_2D,0,R,ee,_e,O);E(b)&&b.mipmapsAutoUpdate===!0&&x(ye),_.__version=me.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Me(D,b,Q){if(b.image.length!==6)return;let ye=re(D,b),oe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Q);let me=n.get(oe);if(oe.version!==me.__version||ye===!0){t.activeTexture(i.TEXTURE0+Q);let _=_t.getPrimaries(_t.workingColorSpace),I=b.colorSpace===wi?null:_t.getPrimaries(b.colorSpace),O=b.colorSpace===wi||_===I?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let ee=b.isCompressedTexture||b.image[0].isCompressedTexture,_e=b.image[0]&&b.image[0].isDataTexture,R=[];for(let De=0;De<6;De++)!ee&&!_e?R[De]=M(b.image[De],!0,s.maxCubemapSize):R[De]=_e?b.image[De].image:b.image[De],R[De]=Qe(b,R[De]);let L=R[0],te=r.convert(b.format,b.colorSpace),se=r.convert(b.type),ve=S(b.internalFormat,te,se,b.normalized,b.colorSpace),xe=b.isVideoTexture!==!0,Te=me.__version===void 0||ye===!0,ge=oe.dataReady,Xe=A(b,L);Fe(i.TEXTURE_CUBE_MAP,b);let qe;if(b.isDepthTexture){if(ve=f(b.format===li,b.type),Te)if(xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,L.width,L.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ve,L.width,L.height,0,te,se,null)}else if(ee){xe&&Te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,ve,L.width,L.height);for(let De=0;De<6;De++){qe=R[De].mipmaps;for(let rt=0;rt<qe.length;rt++){let ht=qe[rt];b.format!==Jn?te!==null?xe?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,rt,0,0,ht.width,ht.height,te,ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,rt,ve,ht.width,ht.height,0,ht.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,rt,0,0,ht.width,ht.height,te,se,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,rt,ve,ht.width,ht.height,0,te,se,ht.data)}}}else{if(qe=b.mipmaps,xe&&Te){qe.length>0&&Xe++;let De=nt(R[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,ve,De.width,De.height)}for(let De=0;De<6;De++)if(_e){xe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,R[De].width,R[De].height,te,se,R[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ve,R[De].width,R[De].height,0,te,se,R[De].data);for(let rt=0;rt<qe.length;rt++){let Wt=qe[rt].image[De].image;xe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,rt+1,0,0,Wt.width,Wt.height,te,se,Wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,rt+1,ve,Wt.width,Wt.height,0,te,se,Wt.data)}}else{xe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,te,se,R[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ve,te,se,R[De]);for(let rt=0;rt<qe.length;rt++){let ht=qe[rt];xe?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,rt+1,0,0,te,se,ht.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,rt+1,ve,te,se,ht.image[De])}}}E(b)&&b.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),me.__version=oe.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Oe(D,b,Q,ye,oe,me){let _=r.convert(Q.format,Q.colorSpace),I=r.convert(Q.type),O=S(Q.internalFormat,_,I,Q.normalized,Q.colorSpace),ee=n.get(b),_e=n.get(Q);if(_e.__renderTarget=b,!ee.__hasExternalTextures){let R=Math.max(1,b.width>>me),L=Math.max(1,b.height>>me);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,me,O,R,L,b.depth,0,_,I,null):t.texImage2D(oe,me,O,R,L,0,_,I,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),ke(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,oe,_e.__webglTexture,0,Et(b)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,oe,_e.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(D,b,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,D),b.depthBuffer){let ye=b.depthTexture,oe=ye&&ye.isDepthTexture?ye.type:null,me=f(b.stencilBuffer,oe),_=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ke(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(b),me,b.width,b.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(b),me,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,me,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_,i.RENDERBUFFER,D)}else{let ye=b.textures;for(let oe=0;oe<ye.length;oe++){let me=ye[oe],_=r.convert(me.format,me.colorSpace),I=r.convert(me.type),O=S(me.internalFormat,_,I,me.normalized,me.colorSpace);ke(b)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(b),O,b.width,b.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(b),O,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,O,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(D,b,Q){let ye=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(b.depthTexture);oe.__renderTarget=b;let me=ye?b.depthTexture.image[0]:b.depthTexture.image;(!oe.__webglTexture||me.width!==b.width||me.height!==b.height)&&(me.width=b.width,me.height=b.height,b.depthTexture.needsUpdate=!0),ye?B(b.depthTexture,0):Z(b.depthTexture,0);let _=oe.__webglTexture,I=Et(b),O=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,ee=b.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ii)ke(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,O,_,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,ee,O,_,0);else if(b.depthTexture.format===li)ke(b)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,O,_,0,I):i.framebufferTexture2D(i.FRAMEBUFFER,ee,O,_,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(D){let b=n.get(D),Q=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){let ye=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ye){let oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ye.removeEventListener("dispose",oe)};ye.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=ye}if(D.depthTexture&&!b.__autoAllocateDepthBuffer)if(Q)for(let ye=0;ye<6;ye++)He(b.__webglFramebuffer[ye],D,ye);else D.texture.mipmaps.length>0?He(b.__webglFramebuffer[0],D,0):He(b.__webglFramebuffer,D,0);else if(Q){b.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ye]),b.__webglDepthbuffer[ye]===void 0)b.__webglDepthbuffer[ye]=i.createRenderbuffer(),Ge(b.__webglDepthbuffer[ye],D,!1);else{let oe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,me)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ge(b.__webglDepthbuffer,D,!1);else{let oe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(D,b,Q){let ye=n.get(D);b!==void 0&&Oe(ye.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Be(D)}function xt(D){let b=D.texture,Q=n.get(D),ye=n.get(b);D.addEventListener("dispose",k),N(D);let oe=D.textures,me=D.isWebGLCubeRenderTarget===!0,_=oe.length>1;if(_||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=b.version,a.memory.textures++),me){Q.__webglFramebuffer=[];for(let I=0;I<6;I++)if(b.mipmaps.length>0){Q.__webglFramebuffer[I]=[];for(let O=0;O<b.mipmaps.length;O++)Q.__webglFramebuffer[I][O]=i.createFramebuffer()}else Q.__webglFramebuffer[I]=i.createFramebuffer()}else{if(b.mipmaps.length>0){Q.__webglFramebuffer=[];for(let I=0;I<b.mipmaps.length;I++)Q.__webglFramebuffer[I]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(_)for(let I=0,O=oe.length;I<O;I++){let ee=n.get(oe[I]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&ke(D)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let I=0;I<oe.length;I++){let O=oe[I];Q.__webglColorRenderbuffer[I]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[I]);let ee=r.convert(O.format,O.colorSpace),_e=r.convert(O.type),R=S(O.internalFormat,ee,_e,O.normalized,O.colorSpace,D.isXRRenderTarget===!0),L=Et(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,R,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,Q.__webglColorRenderbuffer[I])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(Q.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,b);for(let I=0;I<6;I++)if(b.mipmaps.length>0)for(let O=0;O<b.mipmaps.length;O++)Oe(Q.__webglFramebuffer[I][O],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,O);else Oe(Q.__webglFramebuffer[I],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);E(b)?x(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(_){for(let I=0,O=oe.length;I<O;I++){let ee=oe[I],_e=n.get(ee),R=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(R=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(R,_e.__webglTexture),Fe(R,ee),Oe(Q.__webglFramebuffer,D,ee,i.COLOR_ATTACHMENT0+I,R,0),E(ee)&&x(R)}t.unbindTexture()}else{let I=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(I=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,ye.__webglTexture),Fe(I,b),b.mipmaps.length>0)for(let O=0;O<b.mipmaps.length;O++)Oe(Q.__webglFramebuffer[O],D,b,i.COLOR_ATTACHMENT0,I,O);else Oe(Q.__webglFramebuffer,D,b,i.COLOR_ATTACHMENT0,I,0);E(b)?x(I):b.mipmaps.length>0&&i.texParameteri(I,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Be(D)}function z(D){let b=D.textures;for(let Q=0,ye=b.length;Q<ye;Q++){let oe=b[Q];if(E(oe)&&oe.mipmapsAutoUpdate===!0){let me=T(D),_=n.get(oe).__webglTexture;t.bindTexture(me,_),x(me),t.unbindTexture()}}}let et=[];function st(D){if(D.samples>0){if(ke(D)===!1){let b=D.textures,Q=D.width,ye=D.height,oe=i.COLOR_BUFFER_BIT,me=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_=n.get(D),I=b.length>1;if(I)for(let ee=0;ee<b.length;ee++)t.bindFramebuffer(i.FRAMEBUFFER,_.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_.__webglFramebuffer);for(let ee=0;ee<b.length;ee++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),I){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_.__webglColorRenderbuffer[ee]);let _e=n.get(b[ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,Q,ye,0,0,Q,ye,oe,i.NEAREST),c===!0&&(et.length=0,et.push(i.COLOR_ATTACHMENT0+ee),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&et.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),I)for(let ee=0;ee<b.length;ee++){t.bindFramebuffer(i.FRAMEBUFFER,_.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,_.__webglColorRenderbuffer[ee]);let _e=n.get(b[ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let b=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Et(D){return Math.min(s.maxSamples,D.samples)}function ke(D){let b=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(D){let b=a.render.frame;d.get(D)!==b&&(d.set(D,b),D.update())}function Qe(D,b){let Q=D.colorSpace,ye=D.format,oe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Q!==fr&&Q!==wi&&(_t.getTransfer(Q)===Rt?(ye!==Jn||oe!==_n)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",Q)),b}function nt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=ce,this.resetTextureUnits=W,this.getTextureUnits=he,this.setTextureUnits=Ee,this.setTexture2D=Z,this.setTexture2DArray=ne,this.setTexture3D=Se,this.setTextureCube=B,this.rebindTextures=tt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=ke,this.dispose=X}function Rg(i,e){function t(n,s=wi){let r,a=_t.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===ro)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ql)return i.BYTE;if(n===jl)return i.SHORT;if(n===Zs)return i.UNSIGNED_SHORT;if(n===so)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===nc)return i.ALPHA;if(n===ic)return i.RGB;if(n===Jn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===Dr)return i.RED;if(n===oo)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===lo)return i.RG_INTEGER;if(n===co)return i.RGBA_INTEGER;if(n===Nr||n===Ur||n===Fr||n===Or)if(a===Rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uo||n===ho||n===fo||n===po)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mo||n===go||n===vo||n===xo||n===_o||n===Br||n===yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mo||n===go)return a===Rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xo)return r.COMPRESSED_R11_EAC;if(n===_o)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Br)return r.COMPRESSED_RG11_EAC;if(n===yo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mo||n===So||n===bo||n===wo||n===To||n===Eo||n===Ao||n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do||n===No)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===So)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===To)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ao)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ro)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Co)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Po)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Io)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lo)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Do)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===No)return a===Rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uo||n===Fo||n===Oo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Uo)return a===Rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bo||n===zo||n===zr||n===ko)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Cg=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jt({vertexShader:Cg,fragmentShader:Pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends si{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,h=null,d=null,u=null,o=null,g=null,v=null,y=typeof XRWebGLBinding<"u",m=new bc,p={},M=t.getContextAttributes(),E=null,x=null,T=[],S=[],f=new pt,A=null,N=null,P=new an;P.viewport=new Dt;let G=new an;G.viewport=new Dt;let k=[P,G],F=new no,q=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Z=T[J];return Z===void 0&&(Z=new Ws,T[J]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(J){let Z=T[J];return Z===void 0&&(Z=new Ws,T[J]=Z),Z.getGripSpace()},this.getHand=function(J){let Z=T[J];return Z===void 0&&(Z=new Ws,T[J]=Z),Z.getHandSpace()};function j(J){let Z=S.indexOf(J.inputSource);if(Z===-1)return;let ne=T[Z];ne!==void 0&&(ne.update(J.inputSource,J.frame,h||a),ne.dispatchEvent({type:J.type,data:J.inputSource}))}function C(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",V);for(let J=0;J<T.length;J++){let Z=S[J];Z!==null&&(S[J]=null,T[J].disconnect(Z))}q=null,X=null,m.reset();for(let J in p)delete p[J];if(e.setRenderTarget(E),g=null,o=null,u=null,s=null,x=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(f.width,f.height,!1),N!==null){let J=N.camera;J.fov=N.fov,J.zoom=N.zoom,J.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){l=J,n.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return o!==null?o:g},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",C),s.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,Se=null,B=null;M.depth&&(B=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=M.stencil?li:ii,Se=M.stencil?hs:Rn);let ie={colorFormat:t.RGBA8,depthFormat:B,scaleFactor:r};u=this.getBinding(),o=u.createProjectionLayer(ie),s.updateRenderState({layers:[o]}),e.setPixelRatio(1),e.setSize(o.textureWidth,o.textureHeight,!1),x=new cn(o.textureWidth,o.textureHeight,{format:Jn,type:_n,depthTexture:new Zn(o.textureWidth,o.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:o.ignoreDepthValues===!1,resolveStencilBuffer:o.ignoreDepthValues===!1,storeMultisampledDepthBuffer:o.ignoreDepthValues===!1,storeMultisampledStencilBuffer:o.ignoreDepthValues===!1})}else{let ne={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),x=new cn(g.framebufferWidth,g.framebufferHeight,{format:Jn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(l),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(J){for(let Z=0;Z<J.removed.length;Z++){let ne=J.removed[Z],Se=S.indexOf(ne);Se>=0&&(S[Se]=null,T[Se].disconnect(ne))}for(let Z=0;Z<J.added.length;Z++){let ne=J.added[Z],Se=S.indexOf(ne);if(Se===-1){for(let ie=0;ie<T.length;ie++)if(ie>=S.length){S.push(ne),Se=ie;break}else if(S[ie]===null){S[ie]=ne,Se=ie;break}if(Se===-1)break}let B=T[Se];B&&B.connect(ne)}}function K(J,Z){Z===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Z.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let Z=J.near,ne=J.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),F.near=G.near=P.near=Z,F.far=G.far=P.far=ne,(q!==F.near||X!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),q=F.near,X=F.far),F.layers.mask=J.layers.mask|6,P.layers.mask=F.layers.mask&-5,G.layers.mask=F.layers.mask&-3;let Se=J.parent,B=F.cameras;K(F,Se);for(let ie=0;ie<B.length;ie++)K(B[ie],Se);F.projectionMatrix.copy(P.projectionMatrix),F.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&J.isPerspectiveCamera&&(N={camera:J,fov:J.fov,zoom:J.zoom}),W(J,F,Se)};function W(J,Z,ne){ne===null?J.matrix.copy(Z.matrixWorld):(J.matrix.copy(ne.matrixWorld),J.matrix.invert(),J.matrix.multiply(Z.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Z.projectionMatrix),J.projectionMatrixInverse.copy(Z.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Fa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(o===null&&g===null))return c},this.setFoveation=function(J){c=J,o!==null&&(o.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(J){return p[J]};let he=null;function Ee(J,Z){if(d=Z.getViewerPose(h||a),v=Z,d!==null){let ne=d.views;g!==null&&(e.setRenderTargetFramebuffer(x,g.framebuffer),e.setRenderTarget(x));let Se=!1;ne.length!==F.cameras.length&&(F.cameras.length=0,Se=!0);for(let Ae=0;Ae<ne.length;Ae++){let Fe=ne[Ae],re=null;if(g!==null)re=g.getViewport(Fe);else{let Ne=u.getViewSubImage(o,Fe);re=Ne.viewport,Ae===0&&(e.setRenderTargetTextures(x,Ne.colorTexture,Ne.depthStencilTexture),e.setRenderTarget(x))}let de=k[Ae];de===void 0&&(de=new an,de.layers.enable(Ae),de.viewport=new Dt,k[Ae]=de),de.matrix.fromArray(Fe.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(Fe.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(re.x,re.y,re.width,re.height),Ae===0&&(F.matrix.copy(de.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Se===!0&&F.cameras.push(de)}let B=s.enabledFeatures;if(B&&B.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let Ae=u.getDepthInformation(ne[0]);Ae&&Ae.isValid&&Ae.texture&&m.init(Ae,s.renderState)}if(B&&B.includes("camera-access")&&y){e.state.unbindTexture(),u=n.getBinding();for(let Ae=0;Ae<ne.length;Ae++){let Fe=ne[Ae].camera;if(Fe){let re=p[Fe];re||(re=new Sr,p[Fe]=re);let de=u.getCameraImage(Fe);re.sourceTexture=de}}}}for(let ne=0;ne<T.length;ne++){let Se=S[ne],B=T[ne];Se!==null&&B!==void 0&&B.update(Se,Z,h||a)}he&&he(J,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),v=null}let ce=new mh;ce.setAnimationLoop(Ee),this.setAnimationLoop=function(J){he=J},this.dispose=function(){}}},Ig=new lt,Th=new ft;Th.set(-1,0,0,0,1,0,0,0,1);function Lg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,uc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,E,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),o(m,p),p.isMeshPhysicalMaterial&&g(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),v(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?c(m,p,M,E):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),E=M.envMap,x=M.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(x)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Th),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function o(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dg(i,e,t,n){let s={},r={};function a(M,E){let x=E.program;n.uniformBlockBinding(M,x,s[M.id])}function l(M,E){let x=s[M.id];x===void 0&&(v(M),x=c(M),s[M.id]=x,M.addEventListener("dispose",m));let T=E.program;n.updateUBOMapping(M,T);let S=e.render.frame;r[M.id]!==S&&(h(M),r[M.id]=S)}function c(M){let E=i.createBuffer(),x=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,x,T),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function h(M){let E=s[M.id],x=M.uniforms,T=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,f=x.length;S<f;S++){let A=x[S];if(Array.isArray(A))for(let N=0,P=A.length;N<P;N++)d(A[N],S,N,T);else d(A,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,E,x,T){if(o(M,E,x,T)===!0){let S=M.__offset,f=M.value;if(Array.isArray(f)){let A=0;for(let N=0;N<f.length;N++){let P=f[N],G=y(P,!0);u(P,M.__data,A),A+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else u(f,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function u(M,E,x){typeof M=="number"||typeof M=="boolean"?E[x]=M:M.isMatrix3?(E[x]=M.elements[0],E[x+1]=M.elements[1],E[x+2]=M.elements[2],E[x+3]=0,E[x+4]=M.elements[3],E[x+5]=M.elements[4],E[x+6]=M.elements[5],E[x+7]=0,E[x+8]=M.elements[6],E[x+9]=M.elements[7],E[x+10]=M.elements[8],E[x+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-x),x):M.toArray(E,x)}function o(M,E,x,T){let S=M.value,f=E+"_"+x;if(Array.isArray(S)){T[f]===void 0&&(T[f]=[]);let A=T[f],N=!1;for(let P=0;P<S.length;P++)g(S[P],A,P)===!0&&(N=!0);return N}return g(S,T,f)}function g(M,E,x){if(E[x]===void 0)return typeof M=="number"||typeof M=="boolean"?E[x]=M:ArrayBuffer.isView(M)?E[x]=M.slice():E[x]=M.clone(),!0;{let T=E[x];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return E[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function v(M){let E=M.uniforms,x=0,T=16;for(let f=0,A=E.length;f<A;f++){let N=Array.isArray(E[f])?E[f]:[E[f]];for(let P=0,G=N.length;P<G;P++){let k=N[P],F=Array.isArray(k.value)?k.value:[k.value],q=Array.isArray(E[f])||Array.isArray(k.value),X=x;for(let C=0,V=F.length;C<V;C++){let K=F[C],W=y(K,q),he=x%T,Ee=he%W.boundary,ce=he+Ee;x+=Ee,ce!==0&&T-ce<W.storage&&(x+=T-ce),C===0&&(X=x),x+=W.storage}let j=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new j((x-X)/Float32Array.BYTES_PER_ELEMENT),k.__offset=X}}let S=x%T;return S>0&&(x+=T-S),M.__size=x,M.__cache={},this}function y(M,E){let x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(M){let E=M.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:l,dispose:p}}var Ng=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function Ug(){return ci===null&&(ci=new ka(Ng,16,16,Vi,Pn),ci.name="DFG_LUT",ci.minFilter=on,ci.magFilter=on,ci.wrapS=ti,ci.wrapT=ti,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var Yo=class{constructor(e={}){let{canvas:t=ku(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:o=!1,outputBufferType:g=_n}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let y=g,m=new Set([co,lo,oo]),p=new Set([_n,Rn,Zs,hs,ro,ao]),M=new Uint32Array(4),E=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,f=[],A=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,G=!1,k=null,F=null,q=null,X=null;this._outputColorSpace=Kt;let j=0,C=0,V=null,K=-1,W=null,he=new Dt,Ee=new Dt,ce=null,J=new mt(0),Z=0,ne=t.width,Se=t.height,B=1,ie=null,fe=null,Ae=new Dt(0,0,ne,Se),Fe=new Dt(0,0,ne,Se),re=!1,de=new Si,Ne=new Ha,le=!1,Me=!1,Oe=new lt,Ge=new ae,He=new Dt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function xt(){return V===null?B:1}let z=n;function et(w,H){return t.getContext(w,H)}let st,Et,ke,Pt,Qe,nt,D,b,Q,ye,oe,me,_,I,O,ee,_e,R,L,te,se,ve,xe;try{let w={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",De,!1),z===null){let H="webgl2";if(z=et(H,w),z===null)throw et(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(w){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",De,!1),ot("WebGLRenderer: "+w.message),w}function Te(){st=new Xm(z),st.init(),se=new Rg(z,st),Et=new Um(z,st,e,se),ke=new Eg(z,st),Et.reversedDepthBuffer&&o&&ke.buffers.depth.setReversed(!0),F=z.createFramebuffer(),q=z.createFramebuffer(),X=z.createFramebuffer(),Pt=new Jm(z),Qe=new dg,nt=new Ag(z,st,ke,Qe,Et,se,Pt),D=new qm(P),b=new Yd(z),ve=new Dm(z,b),Q=new Ym(z,b,Pt,ve),ye=new Km(z,Q,b,ve,Pt),R=new $m(z,Et,nt),O=new Fm(Qe),oe=new hg(P,D,st,Et,ve,O),me=new Lg(P,Qe),_=new pg,I=new yg(st),_e=new Lm(P,D,ke,ye,v,c),ee=new Tg(P,ye,Et),xe=new Dg(z,Pt,Et,ke),L=new Nm(z,st,Pt),te=new Zm(z,st,Pt),Pt.programs=oe.programs,P.capabilities=Et,P.extensions=st,P.properties=Qe,P.renderLists=_,P.shadowMap=ee,P.state=ke,P.info=Pt}y!==_n&&(N=new jm(y,t.width,t.height,l,s,r));let ge=new wc(P,z);this.xr=ge,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=st.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=st.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(w){w===void 0||w===B||(B=w,this.setSize(ne,Se,!1))},this.getSize=function(w){return w.set(ne,Se)},this.setSize=function(w,H,U=!0){if(ge.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=w,Se=H,t.width=Math.floor(w*B),t.height=Math.floor(H*B),U===!0&&(t.style.width=w+"px",t.style.height=H+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(ne*B,Se*B).floor()},this.setDrawingBufferSize=function(w,H,U){ne=w,Se=H,B=U,t.width=Math.floor(w*U),t.height=Math.floor(H*U),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,w,H)},this.setEffects=function(w){if(y===_n){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let H=0;H<w.length;H++)if(w[H].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(he)},this.getViewport=function(w){return w.copy(Ae)},this.setViewport=function(w,H,U,Y){w.isVector4?Ae.set(w.x,w.y,w.z,w.w):Ae.set(w,H,U,Y),ke.viewport(he.copy(Ae).multiplyScalar(xt()).round())},this.getScissor=function(w){return w.copy(Fe)},this.setScissor=function(w,H,U,Y){w.isVector4?Fe.set(w.x,w.y,w.z,w.w):Fe.set(w,H,U,Y),ke.scissor(Ee.copy(Fe).multiplyScalar(xt()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(w){ke.setScissorTest(re=w)},this.setOpaqueSort=function(w){ie=w},this.setTransparentSort=function(w){fe=w},this.getClearColor=function(w){return w.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(w=!0,H=!0,U=!0){let Y=0;if(w){let $=!1;if(V!==null){let Re=V.texture.format;$=m.has(Re)}if($){let Re=V.texture.type,ze=p.has(Re),be=_e.getClearColor(),Ie=_e.getClearAlpha(),Je=be.r,je=be.g,at=be.b;ze?(M[0]=Je,M[1]=je,M[2]=at,M[3]=Ie,z.clearBufferuiv(z.COLOR,0,M)):(E[0]=Je,E[1]=je,E[2]=at,E[3]=Ie,z.clearBufferiv(z.COLOR,0,E))}else Y|=z.COLOR_BUFFER_BIT}H&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),U&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),k=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",De,!1),N!==null&&N.dispose(),_e.dispose(),_.dispose(),I.dispose(),nt.dispose(),Qe.dispose(),D.dispose(),ye.dispose(),Q.dispose(),ve.dispose(),xe.dispose(),oe.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",ar),ge.removeEventListener("sessionend",Kn),mi.stop()};function Xe(w){w.preventDefault(),lc("WebGLRenderer: Context Lost."),G=!0}function qe(){lc("WebGLRenderer: Context Restored."),G=!1;let w=Pt.autoReset,H=ee.enabled,U=ee.autoUpdate,Y=ee.needsUpdate,$=ee.type;Te(),Pt.autoReset=w,ee.enabled=H,ee.autoUpdate=U,ee.needsUpdate=Y,ee.type=$}function De(w){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function rt(w){let H=w.target;H.removeEventListener("dispose",rt),ht(H)}function ht(w){Wt(w),Qe.remove(w)}function Wt(w){let H=Qe.get(w).programs;H!==void 0&&(H.forEach(function(U){oe.releaseProgram(U)}),(w.isShaderMaterial||w.isNodeMaterial)&&oe.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,U,Y,$,Re){H===null&&(H=Be);let ze=$.isMesh&&$.matrixWorld.determinantAffine()<0,be=Le(w,H,U,Y,$);ke.setMaterial(Y,ze);let Ie=U.index,Je=1;if(Y.wireframe===!0){if(Ie=Q.getWireframeAttribute(U),Ie===void 0)return;Je=2}let je=U.drawRange,at=U.attributes.position,Ze=je.start*Je,dt=(je.start+je.count)*Je;Re!==null&&(Ze=Math.max(Ze,Re.start*Je),dt=Math.min(dt,(Re.start+Re.count)*Je)),Ie!==null?(Ze=Math.max(Ze,0),dt=Math.min(dt,Ie.count)):at!=null&&(Ze=Math.max(Ze,0),dt=Math.min(dt,at.count));let qt=dt-Ze;if(qt<0||qt===1/0)return;ve.setup($,Y,be,U,Ie);let Ot,Nt=L;if(Ie!==null&&(Ot=b.get(Ie),Nt=te,Nt.setIndex(Ot)),$.isMesh)Y.wireframe===!0?(ke.setLineWidth(Y.wireframeLinewidth*xt()),Nt.setMode(z.LINES)):Nt.setMode(z.TRIANGLES);else if($.isLine){let hn=Y.linewidth;hn===void 0&&(hn=1),ke.setLineWidth(hn*xt()),$.isLineSegments?Nt.setMode(z.LINES):$.isLineLoop?Nt.setMode(z.LINE_LOOP):Nt.setMode(z.LINE_STRIP)}else $.isPoints?Nt.setMode(z.POINTS):$.isSprite&&Nt.setMode(z.TRIANGLES);if($.isBatchedMesh)if(st.get("WEBGL_multi_draw"))Nt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let hn=$._multiDrawStarts,Ke=$._multiDrawCounts,vn=$._multiDrawCount,At=Ie?b.get(Ie).bytesPerElement:1,Ji=Qe.get(Y).currentProgram.getUniforms();for(let dn=0;dn<vn;dn++)Ji.setValue(z,"_gl_DrawID",dn),Nt.render(hn[dn]/At,Ke[dn])}else if($.isInstancedMesh)Nt.renderInstances(Ze,qt,$.count);else if(U.isInstancedBufferGeometry){let hn=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,Ke=Math.min(U.instanceCount,hn);Nt.renderInstances(Ze,qt,Ke)}else Nt.render(Ze,qt)};function Yi(w,H,U,Y){k!==null&&w.isNodeMaterial&&k.setObject(Y,w),le===!0&&O.setState(w,U,!1),w.transparent===!0&&w.side===It&&w.forceSinglePass===!1?(w.side=rn,w.needsUpdate=!0,Hn(w,H,Y),w.side=oi,w.needsUpdate=!0,Hn(w,H,Y),w.side=It):Hn(w,H,Y)}this.compile=function(w,H,U=null){U===null&&(U=w),k!==null&&k.renderStart(w,H,U),S=I.get(U),S.init(H),A.push(S),U.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),w!==U&&w.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(S.pushLight($),$.castShadow&&S.pushShadow($))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),Me=this.localClippingEnabled,le=O.init(this.clippingPlanes,Me),le===!0&&O.setGlobalState(this.clippingPlanes,H),k!==null&&ee.render(S.state.shadowsArray,U,H);let Y=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Re=$.material;if(Re)if(Array.isArray(Re))for(let ze=0;ze<Re.length;ze++){let be=Re[ze];Yi(be,U,H,$),Y.add(be)}else Yi(Re,U,H,$),Y.add(Re)}),S=A.pop(),k!==null&&k.renderEnd(),Y},this.compileAsync=function(w,H,U=null){let Y=this.compile(w,H,U);return new Promise($=>{function Re(){if(Y.forEach(function(ze){let Ie=Qe.get(ze).currentProgram;(Ie===void 0||Ie.isReady())&&Y.delete(ze)}),Y.size===0){$(w);return}setTimeout(Re,10)}st.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Zi=null;function rr(w){Zi&&Zi(w)}function ar(){mi.stop()}function Kn(){mi.start()}let mi=new mh;mi.setAnimationLoop(rr),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(w){Zi=w,ge.setAnimationLoop(w),w===null?mi.stop():mi.start()},ge.addEventListener("sessionstart",ar),ge.addEventListener("sessionend",Kn),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;k!==null&&k.renderStart(w,H);let U=ge.enabled===!0&&ge.isPresenting===!0,Y=N!==null&&(V===null||U)&&N.begin(P,V);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(H),H=ge.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,H,V),S=I.get(w,A.length),S.init(H),S.state.textureUnits=nt.getTextureUnits(),A.push(S),Oe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ne.setFromArrayCamera(H):de.setFromProjectionMatrix(Oe,Nn,H.reversedDepth),Me=this.localClippingEnabled,le=O.init(this.clippingPlanes,Me),T=_.get(w,f.length),T.init(),f.push(T),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let ze=P.xr.getDepthSensingMesh();ze!==null&&bs(ze,H,-1/0,P.sortObjects)}bs(w,H,0,P.sortObjects),T.finish(),k!==null&&k.updateLights(S.state.lightsArray),P.sortObjects===!0&&T.sort(ie,fe),tt=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,tt&&_e.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),le===!0&&O.beginShadows();let $=S.state.shadowsArray;if(ee.render($,w,H),le===!0&&O.endShadows(),(Y&&N.hasRenderPass())===!1){let ze=T.opaque,be=T.transmissive;if(S.setupLights(),H.isArrayCamera){let Ie=H.cameras;if(be.length>0)for(let Je=0,je=Ie.length;Je<je;Je++){let at=Ie[Je];$r(ze,be,w,at)}tt&&_e.render(w);for(let Je=0,je=Ie.length;Je<je;Je++){let at=Ie[Je];Jr(T,w,at,at.viewport)}}else be.length>0&&$r(ze,be,w,H),tt&&_e.render(w),Jr(T,w,H)}V!==null&&C===0&&(nt.updateMultisampleRenderTarget(V),nt.updateRenderTargetMipmap(V)),Y&&N.end(P),w.isScene===!0&&w.onAfterRender(P,w,H),ve.resetDefaultState(),K=-1,W=null,A.pop(),A.length>0?(S=A[A.length-1],nt.setTextureUnits(S.state.textureUnits),le===!0&&O.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,f.pop(),f.length>0?T=f[f.length-1]:T=null,k!==null&&k.renderEnd()};function bs(w,H,U,Y){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)U=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let ze=H.isArrayCamera?Ne:de;if(!w.frustumCulled||w.intersectsFrustum(ze)){Y&&He.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Oe);let be=ye.update(w),Ie=w.material;Ie.visible&&T.push(w,be,Ie,U,He.z,null,H)}}else if(w.isMesh||w.isLine||w.isPoints){let ze=H.isArrayCamera?Ne:de;if(!w.frustumCulled||w.intersectsFrustum(ze)){let be=ye.update(w),Ie=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),He.copy(w.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),He.copy(be.boundingSphere.center)),He.applyMatrix4(w.matrixWorld).applyMatrix4(Oe)),Array.isArray(Ie)){let Je=be.groups;for(let je=0,at=Je.length;je<at;je++){let Ze=Je[je],dt=Ie[Ze.materialIndex];dt&&dt.visible&&T.push(w,be,dt,U,He.z,Ze,H)}}else Ie.visible&&T.push(w,be,Ie,U,He.z,null,H)}}}let Re=w.children;for(let ze=0,be=Re.length;ze<be;ze++)bs(Re[ze],H,U,Y)}function Jr(w,H,U,Y){let{opaque:$,transmissive:Re,transparent:ze}=w;S.setupLightsView(U),le===!0&&O.setGlobalState(P.clippingPlanes,U),Y&&ke.viewport(he.copy(Y)),$.length>0&&ws($,H,U),Re.length>0&&ws(Re,H,U),ze.length>0&&ws(ze,H,U),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function $r(w,H,U,Y){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){let Ze=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new cn(1,1,{generateMipmaps:!0,type:Ze?Pn:_n,minFilter:us,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let Re=S.state.transmissionRenderTarget[Y.id],ze=Y.viewport||he;Re.setSize(ze.z*P.transmissionResolutionScale,ze.w*P.transmissionResolutionScale);let be=P.getRenderTarget(),Ie=P.getActiveCubeFace(),Je=P.getActiveMipmapLevel();P.setRenderTarget(Re),P.getClearColor(J),Z=P.getClearAlpha(),Z<1&&P.setClearColor(16777215,.5),P.clear(),tt&&_e.render(U);let je=P.toneMapping;P.toneMapping=On;let at=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),le===!0&&O.setGlobalState(P.clippingPlanes,Y),ws(w,U,Y),nt.updateMultisampleRenderTarget(Re),nt.updateRenderTargetMipmap(Re),st.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let dt=0,qt=H.length;dt<qt;dt++){let Ot=H[dt],{object:Nt,geometry:hn,material:Ke,group:vn}=Ot;if(Ke.side===It&&Nt.layers.test(Y.layers)){let At=Ke.side;Ke.side=rn,Ke.needsUpdate=!0,Kr(Nt,U,Y,hn,Ke,vn),Ke.side=At,Ke.needsUpdate=!0,Ze=!0}}Ze===!0&&(nt.updateMultisampleRenderTarget(Re),nt.updateRenderTargetMipmap(Re))}P.setRenderTarget(be,Ie,Je),P.setClearColor(J,Z),at!==void 0&&(Y.viewport=at),P.toneMapping=je}function ws(w,H,U){let Y=H.isScene===!0?H.overrideMaterial:null;for(let $=0,Re=w.length;$<Re;$++){let ze=w[$],{object:be,geometry:Ie,group:Je}=ze,je=ze.material;je.allowOverride===!0&&Y!==null&&(je=Y),be.layers.test(U.layers)&&Kr(be,H,U,Ie,je,Je)}}function Kr(w,H,U,Y,$,Re){k!==null&&$.isNodeMaterial&&k.setObject(w,$),w.onBeforeRender(P,H,U,Y,$,Re),w.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(P,H,U,Y,w,Re),$.transparent===!0&&$.side===It&&$.forceSinglePass===!1?($.side=rn,$.needsUpdate=!0,P.renderBufferDirect(U,H,Y,$,w,Re),$.side=oi,$.needsUpdate=!0,P.renderBufferDirect(U,H,Y,$,w,Re),$.side=It):P.renderBufferDirect(U,H,Y,$,w,Re),w.onAfterRender(P,H,U,Y,$,Re)}function Qr(w){let H=0;for(let U of w)U.texture!==null&&H++;return H}function Hn(w,H,U){H.isScene!==!0&&(H=Be);let Y=Qe.get(w),$=S.state.lights,Re=S.state.shadowsArray,ze=$.state.version,be=oe.getParameters(w,$.state,Re,H,U,S.state.lightProbeGridArray),Ie=oe.getProgramCacheKey(be),Je=Y.programs;Y.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let je=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;Y.envMap=D.get(w.envMap||Y.environment,je),Y.envMapRotation=Y.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,Je===void 0&&(w.addEventListener("dispose",rt),Je=new Map,Y.programs=Je,Y.programVariants=new Map);let at=Je.get(Ie);if(at!==void 0){if(Y.currentProgram===at&&Y.lightsStateVersion===ze)return Pe(w,be),at}else be.uniforms=oe.getUniforms(w),k!==null&&w.isNodeMaterial&&k.build(w,U,be),w.onBeforeCompile(be,P),at=oe.acquireProgram(be,Ie),Je.set(Ie,at),Y.uniforms=be.uniforms;let Ze=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ze.clippingPlanes=O.uniform),Pe(w,be),Y.needsLights=St(w),Y.lightsStateVersion=ze,Y.needsLights&&(Ze.ambientLightColor.value=$.state.ambient,Ze.sunLights.value=$.state.sun,Ze.sunLightShadows.value=$.state.sunShadow,Ze.directionalLights.value=$.state.directional,Ze.directionalLightShadows.value=$.state.directionalShadow,Ze.spotLights.value=$.state.spot,Ze.spotLightShadows.value=$.state.spotShadow,Ze.rectAreaLights.value=$.state.rectArea,Ze.ltc_1.value=$.state.rectAreaLTC1,Ze.ltc_2.value=$.state.rectAreaLTC2,Ze.pointLights.value=$.state.point,Ze.pointLightShadows.value=$.state.pointShadow,Ze.hemisphereLights.value=$.state.hemi,Ze.sunShadowMatrix.value=$.state.sunShadowMatrix,Ze.sunShadowCascade.value=$.state.sunShadowCascade,Ze.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ze.spotLightMatrix.value=$.state.spotLightMatrix,Ze.spotLightMap.value=$.state.spotLightMap,Ze.pointShadowMatrix.value=$.state.pointShadowMatrix),Y.numLightProbeGrids=Qr(S.state.lightProbeGridArray),Y.currentProgram=at,Y.uniformsList=null,at}function or(w,H,U,Y,$){let Re=Qe.get(w),ze=Re.currentProgram.id+","+Y+","+$,be=Re.programVariants.get(ze);return be===void 0?(be=Hn(w,H,U),Re.programVariants.set(ze,be)):(Re.currentProgram=be,Re.uniformsList=null,Re.outputColorSpace=Y,Re.toneMapping=$),be}function pe(w){if(w.uniformsList===null){let H=w.currentProgram.getUniforms();w.uniformsList=Js.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function Pe(w,H){let U=Qe.get(w);U.outputColorSpace=H.outputColorSpace,U.batching=H.batching,U.batchingColor=H.batchingColor,U.instancing=H.instancing,U.instancingColor=H.instancingColor,U.instancingMorph=H.instancingMorph,U.skinning=H.skinning,U.morphTargets=H.morphTargets,U.morphNormals=H.morphNormals,U.morphColors=H.morphColors,U.morphTargetsCount=H.morphTargetsCount,U.numClippingPlanes=H.numClippingPlanes,U.numIntersection=H.numClipIntersection,U.vertexAlphas=H.vertexAlphas,U.vertexTangents=H.vertexTangents,U.toneMapping=H.toneMapping}function Le(w,H,U,Y,$){H.isScene!==!0&&(H=Be),nt.resetTextureUnits();let Re=H.fog,ze=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,be=V===null?P.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:_t.workingColorSpace,Ie=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Je=D.get(Y.envMap||ze,Ie),je=Y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,at=!!U.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ze=!!U.morphAttributes.position,dt=!!U.morphAttributes.normal,qt=!!U.morphAttributes.color,Ot=On;Y.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ot=P.toneMapping);let Nt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,hn=Nt!==void 0?Nt.length:0,Ke=Qe.get(Y),vn=S.state.lights;if(le===!0&&(Me===!0||w!==W)){let Bt=w===W&&Y.id===K;O.setState(Y,w,Bt)}let At=!1,Ji=!1;Y.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==vn.state.version||$.isBatchedMesh&&Ke.batching===!1||!$.isBatchedMesh&&Ke.batching===!0||$.isBatchedMesh&&Ke.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ke.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ke.instancing===!1||!$.isInstancedMesh&&Ke.instancing===!0||$.isSkinnedMesh&&Ke.skinning===!1||!$.isSkinnedMesh&&Ke.skinning===!0||$.isInstancedMesh&&Ke.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ke.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ke.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ke.instancingMorph===!1&&$.morphTexture!==null||Ke.envMap!==Je||Y.fog===!0&&Ke.fog!==Re||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==O.numPlanes||Ke.numIntersection!==O.numIntersection)||Ke.vertexAlphas!==je||Ke.vertexTangents!==at||Ke.morphTargets!==Ze||Ke.morphNormals!==dt||Ke.morphColors!==qt||Ke.morphTargetsCount!==hn||Ke.numLightProbeGrids!==Qr(S.state.lightProbeGridArray)?At=!0:(Ke.outputColorSpace!==be||Ke.toneMapping!==Ot)&&(Ji=!0):(At=!0,Ke.__version=Y.version);let dn=Ke.currentProgram;(At===!0||Ji===!0)&&(dn=Ji===!0?or(Y,H,$,be,Ot):Hn(Y,H,$),k&&Y.isNodeMaterial&&k.onUpdateProgram(Y,dn,Ke));let jr=!1,Pi=!1,$i=!1,wt=dn.getUniforms(),tn=Ke.uniforms;if(ke.useProgram(dn.program)&&(jr=!0,Pi=!0,$i=!0),Y.id!==K&&(K=Y.id,Pi=!0),jr||W!==w){ke.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),wt.setValue(z,"projectionMatrix",w.projectionMatrix),wt.setValue(z,"viewMatrix",w.matrixWorldInverse);let Qt=wt.map.cameraPosition;Qt!==void 0&&Qt.setValue(z,Ge.setFromMatrixPosition(w.matrixWorld)),Et.logarithmicDepthBuffer&&wt.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&wt.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),W!==w&&(W=w,Pi=!0,$i=!0)}if(Ke.needsLights&&(vn.state.sunShadowMap.length>0&&wt.setValue(z,"sunShadowMap",vn.state.sunShadowMap,nt),vn.state.directionalShadowMap.length>0&&wt.setValue(z,"directionalShadowMap",vn.state.directionalShadowMap,nt),vn.state.spotShadowMap.length>0&&wt.setValue(z,"spotShadowMap",vn.state.spotShadowMap,nt),vn.state.pointShadowMap.length>0&&wt.setValue(z,"pointShadowMap",vn.state.pointShadowMap,nt)),$.isSkinnedMesh){wt.setOptional(z,$,"bindMatrix"),wt.setOptional(z,$,"bindMatrixInverse");let Bt=$.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),wt.setValue(z,"boneTexture",Bt.boneTexture,nt))}$.isBatchedMesh&&(wt.setOptional(z,$,"batchingTexture"),wt.setValue(z,"batchingTexture",$._matricesTexture,nt),wt.setOptional(z,$,"batchingIdTexture"),wt.setValue(z,"batchingIdTexture",$._indirectTexture,nt),wt.setOptional(z,$,"batchingColorTexture"),$._colorsTexture!==null&&wt.setValue(z,"batchingColorTexture",$._colorsTexture,nt));let Vn=U.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&R.update($,U,dn),(Pi||Ke.receiveShadow!==$.receiveShadow)&&(Ke.receiveShadow=$.receiveShadow,wt.setValue(z,"receiveShadow",$.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(tn.envMapIntensity.value=H.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=Ug()),Pi){if(wt.setValue(z,"toneMappingExposure",P.toneMappingExposure),Ke.needsLights&&$e(tn,$i),Re&&Y.fog===!0&&me.refreshFogUniforms(tn,Re),me.refreshMaterialUniforms(tn,Y,B,Se,S.state.transmissionRenderTarget[w.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let Bt=x,Qt=0;for(let Qn of S.state.lightProbeGridArray)Qn.texture!==null&&(Bt.textures[Qt]=Qn.texture,Bt.min[Qt]=Qn.boundingBox.min,Bt.max[Qt]=Qn.boundingBox.max,Bt.resolution[Qt]=Qn.resolution,Bt.intensity[Qt]=Qn.intensity,Qt++);for(let Qn in Bt)Bt[Qn].length=Qt;tn.probesSH.value=Bt.textures,tn.probesMin.value=Bt.min,tn.probesMax.value=Bt.max,tn.probesResolution.value=Bt.resolution,tn.probesIntensity.value=Bt.intensity}Js.upload(z,pe(Ke),tn,nt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Js.upload(z,pe(Ke),tn,nt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&wt.setValue(z,"center",$.center),wt.setValue(z,"modelViewMatrix",$.modelViewMatrix),wt.setValue(z,"normalMatrix",$.normalMatrix),wt.setValue(z,"modelMatrix",$.matrixWorld),Y.uniformsGroups!==void 0){let Bt=Y.uniformsGroups;for(let Qt=0,Qn=Bt.length;Qt<Qn;Qt++){let Fc=Bt[Qt];xe.update(Fc,dn),xe.bind(Fc,dn)}}return dn}function $e(w,H){w.ambientLightColor.needsUpdate=H,w.sunLights.needsUpdate=H,w.sunLightShadows.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function St(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(w,H,U){let Y=Qe.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Qe.get(w.texture).__webglTexture=H,Qe.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:U,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,H){let U=Qe.get(w);U.__webglFramebuffer=H,U.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,U=0){V=w,j=H,C=U;let Y=null,$=!1,Re=!1;if(w){let be=Qe.get(w);if(be.__useDefaultFramebuffer!==void 0){ke.bindFramebuffer(z.FRAMEBUFFER,be.__webglFramebuffer),he.copy(w.viewport),Ee.copy(w.scissor),ce=w.scissorTest,ke.viewport(he),ke.scissor(Ee),ke.setScissorTest(ce),K=-1;return}else if(be.__webglFramebuffer===void 0)nt.setupRenderTarget(w);else if(be.__hasExternalTextures)nt.rebindTextures(w,Qe.get(w.texture).__webglTexture,Qe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let je=w.depthTexture;if(be.__boundDepthTexture!==je){if(je!==null&&Qe.has(je)&&(w.width!==je.image.width||w.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(w)}}let Ie=w.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Re=!0);let Je=Qe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Je[H])?Y=Je[H][U]:Y=Je[H],$=!0):w.samples>0&&nt.useMultisampledRTT(w)===!1?Y=Qe.get(w).__webglMultisampledFramebuffer:Array.isArray(Je)?Y=Je[U]:Y=Je,he.copy(w.viewport),Ee.copy(w.scissor),ce=w.scissorTest}else he.copy(Ae).multiplyScalar(B).round(),Ee.copy(Fe).multiplyScalar(B).round(),ce=re;if(U!==0&&(Y=F),ke.bindFramebuffer(z.FRAMEBUFFER,Y)&&ke.drawBuffers(w,Y),ke.viewport(he),ke.scissor(Ee),ke.setScissorTest(ce),$){let be=Qe.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+H,be.__webglTexture,U)}else if(Re){let be=H;for(let Ie=0;Ie<w.textures.length;Ie++){let Je=Qe.get(w.textures[Ie]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ie,Je.__webglTexture,U,be)}}else if(w!==null&&U!==0){let be=Qe.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,be.__webglTexture,U)}K=-1};function Ye(w){let H=Qe.get(w);return(H.__readFormat!==w.format||H.__readType!==w.type)&&(H.__readFormat=w.format,H.__readType=w.type,H.__formatReadable=Et.textureFormatReadable(w.format),H.__typeReadable=Et.textureTypeReadable(w.type)),H}this.readRenderTargetPixels=function(w,H,U,Y,$,Re,ze,be=0){if(!(w&&w.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ze!==void 0&&(Ie=Ie[ze]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Je=ke.getBoundFramebuffer(z.READ_FRAMEBUFFER);ke.bindFramebuffer(z.READ_FRAMEBUFFER,Ie);try{let je=w.textures[be],at=je.format,Ze=je.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);let dt=Ye(je);if(dt.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-Y&&U>=0&&U<=w.height-$&&z.readPixels(H,U,Y,$,se.convert(at),se.convert(Ze),Re)}finally{ke.bindFramebuffer(z.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(w,H,U,Y,$,Re,ze,be=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ze!==void 0&&(Ie=Ie[ze]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(H>=0&&H<=w.width-Y&&U>=0&&U<=w.height-$){let Je=ke.getBoundFramebuffer(z.READ_FRAMEBUFFER);ke.bindFramebuffer(z.READ_FRAMEBUFFER,Ie);let je=w.textures[be],at=je.format,Ze=je.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+be);let dt=Ye(je);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,qt),z.bufferData(z.PIXEL_PACK_BUFFER,Re.byteLength,z.STREAM_READ),z.readPixels(H,U,Y,$,se.convert(at),se.convert(Ze),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ke.bindFramebuffer(z.READ_FRAMEBUFFER,Je);let Ot=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Vu(z,Ot,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,qt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Re),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(qt),z.deleteSync(Ot),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,H=null,U=0){let Y=Math.pow(2,-U),$=Math.floor(w.image.width*Y),Re=Math.floor(w.image.height*Y),ze=H!==null?H.x:0,be=H!==null?H.y:0;nt.setTexture2D(w,0),ke.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,U,0,0,ze,be,$,Re),ke.unbindTexture()},this.copyTextureToTexture=function(w,H,U=null,Y=null,$=0,Re=0){let ze,be,Ie,Je,je,at,Ze,dt,qt,Ot=w.isCompressedTexture?w.mipmaps[Re]:w.image;if(U!==null)ze=U.max.x-U.min.x,be=U.max.y-U.min.y,Ie=U.isBox3?U.max.z-U.min.z:1,Je=U.min.x,je=U.min.y,at=U.isBox3?U.min.z:0;else{let wt=Math.pow(2,-$);ze=Math.floor(w.width*wt),be=Math.floor(w.height*wt),w.isDataArrayTexture?Ie=Ot.depth:w.isData3DTexture?Ie=Math.floor(Ot.depth*wt):Ie=1,Je=0,je=0,at=0}Y!==null?(Ze=Y.x,dt=Y.y,qt=Y.z):(Ze=0,dt=0,qt=0);let Nt=se.convert(H.format),hn=se.convert(H.type),Ke;H.isData3DTexture?(nt.setTexture3D(H,0),Ke=z.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(nt.setTexture2DArray(H,0),Ke=z.TEXTURE_2D_ARRAY):(nt.setTexture2D(H,0),Ke=z.TEXTURE_2D),ke.activeTexture(z.TEXTURE0),ke.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,H.flipY),ke.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ke.pixelStorei(z.UNPACK_ALIGNMENT,H.unpackAlignment);let vn=ke.getParameter(z.UNPACK_ROW_LENGTH),At=ke.getParameter(z.UNPACK_IMAGE_HEIGHT),Ji=ke.getParameter(z.UNPACK_SKIP_PIXELS),dn=ke.getParameter(z.UNPACK_SKIP_ROWS),jr=ke.getParameter(z.UNPACK_SKIP_IMAGES);ke.pixelStorei(z.UNPACK_ROW_LENGTH,Ot.width),ke.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ot.height),ke.pixelStorei(z.UNPACK_SKIP_PIXELS,Je),ke.pixelStorei(z.UNPACK_SKIP_ROWS,je),ke.pixelStorei(z.UNPACK_SKIP_IMAGES,at);let Pi=w.isDataArrayTexture||w.isData3DTexture,$i=H.isDataArrayTexture||H.isData3DTexture;if(w.isDepthTexture){let wt=Qe.get(w),tn=Qe.get(H),Vn=Qe.get(wt.__renderTarget),Bt=Qe.get(tn.__renderTarget);ke.bindFramebuffer(z.READ_FRAMEBUFFER,Vn.__webglFramebuffer),ke.bindFramebuffer(z.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Qt=0;Qt<Ie;Qt++)Pi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qe.get(w).__webglTexture,$,at+Qt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qe.get(H).__webglTexture,Re,qt+Qt)),z.blitFramebuffer(Je,je,Je+ze,je+be,Ze,dt,Ze+ze,dt+be,z.DEPTH_BUFFER_BIT,z.NEAREST);ke.bindFramebuffer(z.READ_FRAMEBUFFER,null),ke.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||Qe.has(w)){let wt=Qe.get(w),tn=Qe.get(H);ke.bindFramebuffer(z.READ_FRAMEBUFFER,q),ke.bindFramebuffer(z.DRAW_FRAMEBUFFER,X);for(let Vn=0;Vn<Ie;Vn++)Pi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,wt.__webglTexture,$,at+Vn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,wt.__webglTexture,$),$i?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,tn.__webglTexture,Re,qt+Vn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,tn.__webglTexture,Re),$!==0?z.blitFramebuffer(Je,je,Je+ze,je+be,Ze,dt,Ze+ze,dt+be,z.COLOR_BUFFER_BIT,z.NEAREST):$i?z.copyTexSubImage3D(Ke,Re,Ze,dt,qt+Vn,Je,je,ze,be):z.copyTexSubImage2D(Ke,Re,Ze,dt,Je,je,ze,be);ke.bindFramebuffer(z.READ_FRAMEBUFFER,null),ke.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else $i?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Ke,Re,Ze,dt,qt,ze,be,Ie,Nt,hn,Ot.data):H.isCompressedArrayTexture?z.compressedTexSubImage3D(Ke,Re,Ze,dt,qt,Ot.width,Ot.height,Ie,Nt,Ot.data):z.texSubImage3D(Ke,Re,Ze,dt,qt,ze,be,Ie,Nt,hn,Ot):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Re,Ze,dt,ze,be,Nt,hn,Ot.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Re,Ze,dt,Ot.width,Ot.height,Nt,Ot.data):z.texSubImage2D(z.TEXTURE_2D,Re,Ze,dt,ze,be,Nt,hn,Ot);ke.pixelStorei(z.UNPACK_ROW_LENGTH,vn),ke.pixelStorei(z.UNPACK_IMAGE_HEIGHT,At),ke.pixelStorei(z.UNPACK_SKIP_PIXELS,Ji),ke.pixelStorei(z.UNPACK_SKIP_ROWS,dn),ke.pixelStorei(z.UNPACK_SKIP_IMAGES,jr),Re===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&z.generateMipmap(Ke),ke.unbindTexture()},this.initRenderTarget=function(w){Qe.get(w).__webglFramebuffer===void 0&&nt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?nt.setTextureCube(w,0):w.isData3DTexture?nt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?nt.setTexture2DArray(w,0):nt.setTexture2D(w,0),ke.unbindTexture()},this.resetState=function(){j=0,C=0,V=null,ke.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var Eh=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;gt.common+=`
`+Eh;gt.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var ue=(i=0,e=0,t=0)=>new ae(i,e,t),Ce=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),vt=(i,e,t)=>i+(e-i)*t,we=(i=0,e=1)=>i+Math.random()*(e-i),Xt=(i,e)=>1-Math.exp(-i*e),Yt=/OculusBrowser|Quest|Pico/i.test(navigator.userAgent),Zt=!Yt&&matchMedia("(pointer: coarse)").matches,Qs=!Yt&&!Zt,Fg={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},Ah={},js=async i=>{let e=await fetch("assets/"+i);if(!e.ok)throw Error(i);return e},$o=async(i="shapes.bin")=>{let e=await js(i),t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=4+n+(4-n%4)%4;for(let a in s)Ah[a]={...s[a],buf:t,start:r}},Wr=(i,e)=>{let t=Ah[i],n=t[e];return new Fg[n[0]](t.buf,t.start+n[1],n[2])},Ti=(i,e)=>{let t=e?new Fn:new Ct;return t.setAttribute("position",new Lt(Wr(i,"pos"),3)),t.setAttribute("nor",new Lt(Wr(i,"nor"),4,!0)),t.setAttribute("mat",new Lt(Wr(i,"mat"),4,!0)),t.setAttribute("uv",new Lt(Wr(i,"uv"),2)),t.setIndex(new Lt(Wr(i,"idx"),1)),t},Mn=async(i,{srgb:e=!0,repeat:t=!1,size:n=0,aniso:s=8}={})=>{let r=await(await js(i)).blob(),a={colorSpaceConversion:"none",premultiplyAlpha:"none"};n&&Object.assign(a,{resizeWidth:n[0]||n,resizeHeight:n[1]||n,resizeQuality:"high"});let l=new ln(await createImageBitmap(r,a));return l.flipY=!1,e&&(l.colorSpace=Kt),t&&(l.wrapS=l.wrapT=ks),l.anisotropy=s,l.needsUpdate=!0,l},Ei=ue(-.5,.52,.36).normalize(),zn={uSun:{value:Ei},uO:{value:ue()},uT:{value:0},uWhite:{value:0},uGlow:{value:new mt(0,0,0)}},Og=`uniform vec3 uSun,uO,uGlow; uniform float uT,uWhite;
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
`,Tt=(i,e,t,n={})=>new Jt({side:n.side??oi,transparent:!!n.blend,depthWrite:n.write??!n.blend,depthTest:n.test??!0,blending:n.blend||mn,...n.blend===xn?{blendSrc:Pr,blendDst:Ys,blendSrcAlpha:Pr,blendDstAlpha:Ys}:{},uniforms:{...zn,...n.u},vertexShader:`uniform vec3 uO; uniform float uT; varying vec3 vP; ${i} ${n.vdef||""} void main(){ ${e} gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); ${n.vend||""} }`,fragmentShader:`${n.prec||""}${Og} varying vec3 vP; ${i}
#include <common>
${n.def||""}
void main(){ vec3 c=vec3(0.); float al=1.; ${t} gl_FragColor=vec4(c,al);
${n.data?"":"#include <colorspace_fragment>"}
${n.end||""} }`}),Gi=(i,e)=>{let t=new Fn,n=new sn(1,1),s={g:t};t.index=n.index,t.setAttribute("position",n.attributes.position);for(let[r,a]of Object.entries(e))s[r]=new nn(new Float32Array(i*a),a),s[r].setUsage(In),t.setAttribute(r,s[r]);return t.instanceCount=0,s},Wi="gl_FragColor.rgb*=gl_FragColor.a;";var Ai=ue(3226,8,3533),Bg=1500;async function Rh(i,e,t){let n=await(await js("land.bin")).arrayBuffer(),s=new Int16Array(n,0,257*257),r=new Int16Array(n,257*257*2,16641),a=24576,l=98304;e();let c=(Z,ne,Se,B,ie)=>{let fe=Ce((B/Se+.5)*(ne-1),0,ne-1.001),Ae=Ce((ie/Se+.5)*(ne-1),0,ne-1.001),Fe=Math.floor(fe),re=Math.floor(Ae),de=fe-Fe,Ne=Ae-re,le=re*ne+Fe;return((Z[le]*(1-de)+Z[le+1]*de)*(1-Ne)+(Z[le+ne]*(1-de)+Z[le+ne+1]*de)*Ne)/10},h=(Z,ne)=>Math.abs(Z)<a/2&&Math.abs(ne)<a/2?c(s,257,a,Z,ne):c(r,129,l,Z,ne),d=new it(new Er(1,48,32),Tt("","vP=position*100.;","vec3 d=normalize(vP); c=sky(d); float s=dot(d,uSun); c+=vec3(1.,.9,.72)*(smoothstep(.99955,.9998,s)*26.+pow(max(s,0.),900.)*2.2+pow(max(s,0.),120.)*.35); if(d.y>.02){ vec2 q=d.xz/(d.y+.16); float n=ns(vec3(q*vec2(1.1,3.2)+vec2(4.,1.),1.))*.55+ns(vec3(q*vec2(2.7,8.)+7.,4.))*.3+ns(vec3(q*vec2(6.,19.)+3.,2.))*.15; float w=smoothstep(.52,.86,n+.16*ns(vec3(q*.55,9.)))*smoothstep(.03,.3,d.y)*.42; c=mix(c,vec3(1.05,1.05,1.06)+vec3(.5,.35,.2)*pow(max(s,0.),6.),w); } c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:rn,write:!1,data:!Qs||t.lightSky,vend:"gl_Position.z=gl_Position.w*.99999;"}));if(d.renderOrder=-4,d.frustumCulled=!1,i.add(d),!Qs||t.lightSky){let Z=new fs(1024,{type:Pn}),ne=new Yn,Se=new ki(1,1e3,Z),B=d.material;ne.add(d),Se.update(t,ne),i.add(d),B.dispose(),d.material=Tt("","vP=position*100.;","vec3 d=normalize(vP); c=textureCube(uC,d).rgb; float s=dot(d,uSun); c+=vec3(1.,.9,.72)*smoothstep(.99955,.9998,s)*26.; c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:rn,write:!1,vend:"gl_Position.z=gl_Position.w*.99999;",def:"uniform samplerCube uC;",u:{uC:{value:Z.texture}}})}let u=(()=>{let Z=77;return()=>(Z=Z*16807%2147483647)/2147483647})(),o=[],g=(Z,ne,Se,B)=>{let ie=Bg+(u()-.5)*180;for(let fe=0;fe<B;fe++){let Ae=u()*6.28,Fe=fe?Se*(.35+.5*u()):0,re=Se*(fe?.62+.5*u():1.15);o.push({x:Z+Math.cos(Ae)*Fe,z:ne+Math.sin(Ae)*Fe,y:ie+re*.23,s:re,id:Math.floor(u()*8),m:u()<.5?-1:1})}},v=Yt||Zt?52:84;for(let Z=0;Z<v;Z++){let ne=u(),Se=vt(-10500,5200,ne)+(u()-.5)*13e3,B=vt(-11200,5600,ne)+(u()-.5)*13e3,ie=Math.abs((Se+9200)*.7-(B+9900)*.62);g(Se,B,420+u()*780*(ie<700?.55:1),Yt?2+Math.floor(u()*2):3+Math.floor(u()*3))}for(let Z=0;Z<(Qs?130:70);Z++){let ne=u()*6.28,Se=15e3+u()*26e3;g(Math.cos(ne)*Se-2e3,Math.sin(ne)*Se-2e3,1100+u()*2100,1+(u()<.4))}let y=36e3,m=document.createElement("canvas");m.width=m.height=1024;let p=m.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,1024,1024);for(let Z of o){let ne=(Z.y-60)/Ei.y,Se=((Z.x-Ei.x*ne)/y+.5)*1024,B=((Z.z-Ei.z*ne)/y+.5)*1024,ie=Z.s*.4/y*1024,fe=p.createRadialGradient(Se,B,ie*.25,Se,B,ie);fe.addColorStop(0,"rgba(0,0,0,.62)"),fe.addColorStop(.7,"rgba(0,0,0,.38)"),fe.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=fe,p.fillRect(Se-ie,B-ie,ie*2,ie*2)}let M=new ri(m);M.flipY=!1;let E=Yt||Zt,x=(Z,ne)=>Mn("land_"+Z+".webp",{size:ne,aniso:E?4:12}).then(Se=>(e(),Se)),[T,S,f,A,N,P]=await Promise.all([x("nw",Zt?2048:0),x("se",Zt?2048:0),x("ne",0),x("sw",E?2048:0),x("far",E?1024:0),x("mid",E?2048:0)]),G=`vec3 w=vP+uO; vec3 t=texture2D(uA,vU).rgb; float d=length(vP); float n1=ns(vec3(w.xz*.09,1.)), n2=ns(vec3(w.xz*.41,3.)); float k=1.-smoothstep(400.,3200.,d); t*=1.+k*((n1-.5)*.34+(n2-.5)*.42); float sh=mix(1.,texture2D(uS,w.xz/${y}.+.5).r,step(abs(w.x),${y/2}.)*step(abs(w.z),${y/2}.)); float l=dot(t,vec3(.3,.5,.2)); float water=smoothstep(.0,.03,t.b-t.r*1.1)*smoothstep(.14,.05,l)*uW*.16; { float fo=smoothstep(.0,.03,t.b-t.r*1.05)*smoothstep(.17,.07,l); t=mix(t,vec3(l)*vec3(.62,1.08,.50),fo*.75); } vec3 r=reflect(normalize(vP),vec3(0.,1.,0.)); c=t*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*1.08; c=mix(c,vec3(.02,.05,.07)+sky(r)*(.12+.88*pow(1.-max(r.y,0.),5.))+vec3(5.,4.3,3.2)*pow(max(dot(r,uSun),0.),260.)*sh,water*.8); c=air(c,vP);`,k=(Z,ne,Se,B,ie,fe,Ae,Fe=1)=>{let re=[],de=[],Ne=[];for(let Oe=0;Oe<=ie;Oe++)for(let Ge=0;Ge<=ie;Ge++){let He=ne+Ge/ie*B,Be=Se+Oe/ie*B;re.push(He,fe(He,Be),Be),de.push(Ge/ie,Oe/ie)}for(let Oe=0;Oe<ie;Oe++)for(let Ge=0;Ge<ie;Ge++){let He=ne+(Ge+.5)/ie*B,Be=Se+(Oe+.5)/ie*B;if(Ae&&Math.abs(He)<Ae&&Math.abs(Be)<Ae)continue;let tt=Oe*(ie+1)+Ge;Ne.push(tt,tt+ie+1,tt+1,tt+1,tt+ie+1,tt+ie+2)}let le=new Ct;le.setAttribute("position",new ut(re,3)),le.setAttribute("uv",new ut(de,2)),le.setIndex(Ne);let Me=new it(le,Tt("varying vec2 vU;","vP=position-uO; vU=uv;",G,{def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:Z},uS:{value:M},uW:{value:Fe}},vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*1.1,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}));return Me.frustumCulled=!1,Me.renderOrder=-5,Me.box=[ue(ne+B/2,60,Se+B/2),B*.72],i.add(Me),Me},F=a/2,q=E?48:96,X=[k(T,-F,-F,F,q,h),k(f,0,-F,F,q,h),k(A,-F,0,F,q,h),k(S,0,0,F,q,h),k(P,-a,-a,a*2,64,(Z,ne)=>h(Z,ne)-(Math.abs(Z)<=F+10&&Math.abs(ne)<=F+10?4:0),F,0),k(N,-l/2,-l/2,l,64,(Z,ne)=>h(Z,ne)-(Math.abs(Z)<=a+10&&Math.abs(ne)<=a+10?9:0),a,0)],[j,C]=await Promise.all([Mn("clouds_a.webp",{srgb:!1}),Mn("clouds_b.webp",{srgb:!1})]);e();let V=Gi(o.length,{iP:4,iD:2}),K=new it(V.g,Tt("varying vec2 vU,vS; varying vec3 vL; varying float vA;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); vP=q+(r*position.x+o*position.y)*iP.w; vec2 u=position.xy*vec2(iD.y,-1.)*.985+.5; vU=(vec2(mod(iD.x,4.),floor(iD.x/4.))+u)/vec2(4.,2.); vL=vec3(dot(uSun,r)*iD.y,dot(uSun,o),dot(uSun,f)); float d=length(q); vA=smoothstep(iP.w*.10,iP.w*.55,d);","vec4 a=texture2D(uA,vU); al=a.a*vA; if(al<.006) discard; vec3 b=texture2D(uB,vU).rgb; vec3 w=vL*vL; float s=w.x*(vL.x>0.?a.r:a.g)+w.y*(vL.y>0.?a.b:b.r)+w.z*(vL.z>0.?b.g:b.b); vec3 d=normalize(vP); float fw=pow(max(dot(d,uSun),0.),6.); c=vec3(1.62,1.46,1.24)*s*(1.+fw*.8*(1.-a.a))+vec3(.30,.38,.52)*(a.b*.75+.25)+vec3(.13,.14,.11)*b.r; c=air(c,vP);",{blend:xn,vdef:"attribute vec4 iP; attribute vec2 iD; uniform vec3 uSun;",def:"uniform sampler2D uA,uB;",u:{uA:{value:j},uB:{value:C}},end:Wi}));K.frustumCulled=!1,K.renderOrder=2,i.add(K);let W=0,he=new Si,Ee=new lt,ce=new Fi,J={h,C:o,skin:G,shade:M,photo2(){let ie=Object.assign(document.createElement("canvas"),{width:720,height:720}),fe=ie.getContext("2d"),Ae=(le,Me)=>[(le- -6200)/10600*720,(Me-700)/10600*720],Fe=F/10600*720;for(let[le,Me,Oe]of[[A,-F,0],[S,0,0]])fe.drawImage(le.image,...Ae(Me,Oe),Fe+1,Fe+1);fe.globalCompositeOperation="saturation",fe.fillStyle="#777",fe.globalAlpha=.75,fe.fillRect(0,0,720,720),fe.globalAlpha=.55,fe.globalCompositeOperation="soft-light",fe.fillStyle="#ffe9b8",fe.fillRect(0,0,720,720),fe.globalAlpha=.26,fe.globalCompositeOperation="screen",fe.fillStyle="#e8d6a8",fe.fillRect(0,0,720,720),fe.globalAlpha=1,fe.globalCompositeOperation="source-over";let re=[[-3700,6190],[-3157,6096],[-2550,6319],[1160,6266],[2172,5461],[2870,4895]].map(le=>Ae(...le));fe.strokeStyle="#c3240f",fe.lineWidth=9,fe.lineCap="round",fe.setLineDash([24,17]),fe.beginPath(),re.forEach((le,Me)=>Me?fe.lineTo(...le):fe.moveTo(...le)),fe.stroke(),fe.setLineDash([]);let de=re[0],Ne=re[5];fe.lineWidth=10,fe.beginPath(),fe.ellipse(Ne[0]+14,Ne[1]-12,40,36,.3,.2,6.6),fe.stroke(),fe.fillStyle="#c3240f";for(let le=0;le<4;le++)fe.fillRect(de[0]-26-le*36,de[1]-15-(le===0?8:0),30,30+(le===0?8:0));return{c:ie,a:[de[0]-20,de[1]],b:Ne,N:720}},share:1,clouds:K,photo(){let ie=Object.assign(document.createElement("canvas"),{width:720,height:720}),fe=ie.getContext("2d"),Ae=(Ne,le)=>[(Ne- -11200)/17200*720,(le- -11600)/17200*720],Fe=F/17200*720;for(let[Ne,le,Me]of[[T,-F,-F],[f,0,-F],[A,-F,0],[S,0,0]])fe.drawImage(Ne.image,...Ae(le,Me),Fe+1,Fe+1);fe.globalCompositeOperation="saturation",fe.fillStyle="#777",fe.globalAlpha=.75,fe.fillRect(0,0,720,720),fe.globalAlpha=.55,fe.globalCompositeOperation="soft-light",fe.fillStyle="#ffe9b8",fe.fillRect(0,0,720,720),fe.globalAlpha=.26,fe.globalCompositeOperation="screen",fe.fillStyle="#e8d6a8",fe.fillRect(0,0,720,720),fe.globalAlpha=1,fe.globalCompositeOperation="source-over";let re=Ae(-9200,-9900),de=Ae(Ai.x,Ai.z);return fe.strokeStyle="#c3240f",fe.lineWidth=9,fe.lineCap="round",fe.setLineDash([26,20]),fe.beginPath(),fe.moveTo(...re),fe.lineTo(de[0]-40,de[1]-43),fe.stroke(),fe.setLineDash([]),fe.lineWidth=10,fe.beginPath(),fe.ellipse(de[0],de[1],50,44,.3,.2,6.6),fe.stroke(),fe.save(),fe.translate(re[0]+30,re[1]+32),fe.rotate(Math.atan2(de[1]-re[1],de[0]-re[0])),fe.fillStyle="#c3240f",fe.fillRect(-9,-48,18,96),fe.fillRect(-44,-8,84,16),fe.fillRect(-46,-20,13,40),fe.restore(),{c:ie,a:re,b:de,N:720}},inside(Z){let ne=0;for(let Se of o){let B=Z.x-Se.x,ie=Z.z-Se.z,fe=Se.s*.33;if(Math.abs(B)>fe||Math.abs(ie)>fe)continue;let Ae=(Z.y-Se.y+Se.s*.02)*1.35,Fe=Math.hypot(B,Ae,ie)/fe;Fe<1&&(ne=Math.max(ne,Math.min(1,(1-Fe)*2.6)))}return ne},update(Z,ne,Se){Ee.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),he.setFromProjectionMatrix(Ee);for(let ie of X)ce.center.copy(ie.box[0]).sub(ne),ce.radius=ie.box[1],ie.visible=Se.isXR?!0:he.intersectsSphere(ce);if(d.position.set(0,0,0),W-- >0)return;W=6;for(let ie of o)ie.d=(ie.x-ne.x)**2+(ie.y-ne.y)**2+(ie.z-ne.z)**2;o.sort((ie,fe)=>fe.d-ie.d);let B=0;for(let ie of o)J.share<1&&(ie.id*37+Math.round(ie.s))%100>J.share*100||(V.iP.setXYZW(B,ie.x,ie.y,ie.z,ie.s),V.iD.setXY(B++,ie.id,ie.m));V.g.instanceCount=B,V.iP.needsUpdate=V.iD.needsUpdate=!0}};return J}var Mt={loco:{car:!0,name:"\u05D4\u05E7\u05D8\u05E8",len:28.4,span:15,mid:[0,3,-3],hits:[[0,2.9,-4.4,1.6,2,9.3,"body"],[0,2.4,9.3,1.75,2,4.7,"body"]]},box:{car:!0,len:13,span:7,mid:[0,2.7,0],hits:[[0,2.5,0,1.75,2.2,6.1,"body"]]},fuel:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.7,0,1.6,2,6.1,"body"]]},flat:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.5,0,1.9,2,6.1,"body"]]},flak:{car:!0,len:13,span:7,mid:[0,3,0],hits:[[0,2.5,0,1.8,2.2,6.1,"body"]]},p51:{props:[[0,-.2,-2.91,1.42]],eye:[0,.52,.7],name:"\u05DE\u05D5\u05E1\u05D8\u05E0\u05D2 P-51",max:190,roll:1.75,turn:.92,hull:100,rockets:6,guns:[[-2.45,-.95,-1.2],[-2.2,-.95,-1.2],[2.2,-.95,-1.2],[2.45,-.95,-1.2]],note:"\u05D4\u05DE\u05D4\u05D9\u05E8 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#16181a"},spit:{props:[[0,2.03,-4.33,1.55]],eye:[0,2.72,.02],name:"\u05E1\u05E4\u05D9\u05D8\u05E4\u05D9\u05D9\u05E8",max:172,roll:2.25,turn:1.12,hull:85,rockets:4,guns:[[-2.1,-.95,-2.2],[2.1,-.95,-2.2],[-3.1,-.9,-1.4],[3.1,-.9,-1.4]],note:"\u05D4\u05D6\u05E8\u05D9\u05D6 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#1a1613"},f6f:{props:[[0,2.43,-3.68,1.98]],eye:[0,3.6,.16],name:"\u05D4\u05DC\u05E7\u05D8 F6F",max:160,roll:1.5,turn:.86,hull:150,rockets:8,guns:[[-2.6,-1.35,-1.4],[-2.3,-1.35,-1.4],[2.3,-1.35,-1.4],[2.6,-1.35,-1.4]],note:"\u05D4\u05D7\u05D6\u05E7 \u05D1\u05D9\u05D5\u05EA\u05E8, 8 \u05E8\u05E7\u05D8\u05D5\u05EA",blade:"#121314"},fw:{props:[[0,.19,-2.55,1.65]],eng:[[0,.2,-2]],span:5.25,len:[-2.6,5],hits:[[0,.35,.9,.75,.85,3.6,"body"],[0,-.1,-.2,5.1,.4,1.1,"wing"]],mid:[0,.2,.5],hp:28},bf:{props:[[0,1.87,-3.47,1.5]],eng:[[0,1.9,-2.6]],span:4.96,len:[-3.8,4.9],hits:[[0,2,.2,.7,.85,4,"body"],[0,1.65,-.7,4.9,.4,1.1,"wing"]],mid:[0,1.9,0],hp:24},he:{props:[[-2.71,-.46,-7.72,1.68],[2.63,-.46,-7.72,1.68]],eng:[[-2.7,-.4,-6],[2.65,-.4,-6]],span:11.3,len:[-8.8,8.2],hits:[[-2.7,-.4,-5.6,.95,.95,2.1,"e0"],[2.65,-.4,-5.6,.95,.95,2.1,"e1"],[0,.5,0,1.05,1.35,8.3,"body"],[-6.2,.1,-3.6,5.2,.5,1.9,"w0"],[6.2,.1,-3.6,5.2,.5,1.9,"w1"]],mid:[0,.2,0],guns:[[0,2.1,-.4],[0,-1.3,0]]},ju:{props:[[-2.69,-.2,-5.98,1.84],[2.69,-.2,-5.98,1.84]],eng:[[-2.7,-.1,-4.6],[2.7,-.1,-4.6]],span:10,len:[-6.7,7.8],hits:[[-2.7,-.15,-4,.95,.95,2.2,"e0"],[2.7,-.15,-4,.95,.95,2.2,"e1"],[0,.3,.5,1,1.2,7.2,"body"],[-5.8,.2,-1.6,4.6,.5,2,"w0"],[5.8,.2,-1.6,4.6,.5,2,"w1"]],mid:[0,.2,0],guns:[[0,1.4,-3],[0,-1,-3]]}},Ko=i=>`vec4 q=texture2D(uA,vU); vec3 t=q.rgb; vec3 n=normalize(gl_FrontFacing?vN:-vN); float g=vM.y, n1=ns(vL*3.1), n2=ns(vL*vec3(21.,21.,7.)); t*=.90+.2*n1; t=mix(t,t*.72,smoothstep(.62,.9,n2)*.5); float soot=vD.y*smoothstep(1.4,.2,abs(vS))*(.55+.45*n1); t=mix(t,vec3(.012),clamp(soot,0.,.93)); float bright=dot(t,vec3(.33)); ${i?"float olive=smoothstep(.25,.5,vD.w+uUp)*smoothstep(.42,.36,abs(vL.x))*step(vL.z,uZ); t=mix(t,vec3(.062,.068,.034)*(.75+.5*n1),olive*.96);":""} float ro=mix(${i?".42,.55":".40,.52"},n2); vec3 f0=vec3(.045)+t*smoothstep(.45,.75,bright)*.25; if(g>.5){ t=vec3(.02,.03,.035); ro=.08; f0=vec3(.16); } c=lit(vP,n,t,ro,f0,vA,1.)+vec3(1.,.8,.5)*vD.z; ${i?"":"c=air(c,vP);"}`;async function Ch(i,e){let t=Object.keys(Mt).filter(M=>!Mt[M].car),n={},s={};await Promise.all(t.map(async M=>{n[M]=await Mn(M+".webp",{size:Yt&&M in{p51:1,spit:1,f6f:1}?1024:0}),e()}));let r="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; float part=floor(mat.x*255.+.5); vM=vec2(part,mat.y); vD=dm; vS=uE.y>.5?min(abs(position.x-uE.x),abs(position.x+uE.x))+max(0.,uE.z-position.z)*.2:position.x*1.5;",a="float br=floor(dm.x+.5); bool off=dm.w>.5?abs(part-dm.w)>.5:((part>.5&&part<1.5&&mod(br,2.)>.5)||(part>1.5&&br>1.5)); if(off) gl_Position=vec4(2.,2.,2.,0.);",l={};for(let M of t){let E=Mt[M],x={uA:{value:n[M]},uE:{value:ue(E.eng?.length===2?2.7:0,E.eng?.length===2?1:0,E.eng?.[0][2]||0)}};l[M]=["","_low"].map(T=>{let S=Ti(M+T,!0),f=14,A={};for(let P of["r0","r1","r2","dm"])A[P]=new nn(new Float32Array(f*4),4),A[P].setUsage(In),S.setAttribute(P,A[P]);S.instanceCount=0;let N=new it(S,Tt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",r,Ko(!1),{side:It,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm; uniform vec3 uE;",def:"uniform sampler2D uA;",u:x,vend:a}));return N.frustumCulled=!1,N.renderOrder=-6,i.add(N),{g:S,t:A,m:N,n:0,N:f}})}let c=Gi(48,{r0:4,r1:4,r2:4,col:4}),h=new it(c.g,Tt("varying vec2 vU; varying vec4 vC;","mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position*2.,1.)).xyz; vU=position.xy*2.; vC=col;","float r=length(vU); if(r>1.||r<.07) discard; float a=atan(vU.y,vU.x); float b=.5+.5*cos(a*3.+vC.w); float w=mix(.075,.26,pow(b,3.)*(.5+.5*sin(uT*2.1+vC.w))); w*=smoothstep(1.,.96,r)*(.55+.45*smoothstep(.95,.2,r)); vec3 v=normalize(vP); c=mix(vC.rgb,vec3(.85,.62,.06),smoothstep(.90,.92,r)); c=c*(vec3(.5,.6,.75)+SC*.5)+SC*.35*pow(abs(sin(a+uT*.7)),40.)*.35; al=w; c=air(c,vP);",{blend:mn,side:It,vdef:"attribute vec4 r0,r1,r2,col;"}));h.frustumCulled=!1,h.renderOrder=4,i.add(h);let d=0,u=new lt,o=ue(1,1,1),g=ue(),v=new lt,y=(M,E,x)=>{let T=x.elements;M.r0.setXYZW(E,T[0],T[4],T[8],T[12]),M.r1.setXYZW(E,T[1],T[5],T[9],T[13]),M.r2.setXYZW(E,T[2],T[6],T[10],T[14])},m=new mt("#1a1a1a"),p={};for(let M of["p51","spit","f6f"]){let E=new it(Ti(M+"_own"),Tt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=vec4(0.,uSoot*smoothstep(1.2,-2.5,position.z),0.,nor.y); vS=position.x*.8;",Ko(!0),{vdef:"attribute vec4 nor,mat; uniform float uSoot;",def:"uniform sampler2D uA; uniform float uUp,uZ;",u:{uA:{value:n[M]},uSoot:{value:0},uUp:{value:0},uZ:{value:M==="p51"?0:-99}}}));E.frustumCulled=!1,E.visible=!1,E.matrixAutoUpdate=!1,E.renderOrder=-19,i.add(E),p[M]=E}return{own:p,map:n,photos(M){let E={},S=new cn(640,380,{samples:4}),f=new Yn,A=new an(17,640/380,1,200),N=new Uint8Array(640*380*4),P=new mt,G=M.getClearAlpha();M.getClearColor(P);let k=ue(),F=new bt().setFromEuler(new yn(.85,-2.45,.12,"YXZ")),q=zn.uO.value.clone();zn.uO.value.set(0,0,0);for(let X of["p51","spit","f6f"]){let j=ue(...Mt[X].props[0].slice(0,2),.8).applyQuaternion(F);this.begin(),this.put(X,ue(0,0,X==="f6f"?-29:-26).sub(j),F,k,{fine:!0}),this.end();let C=[l[X][0].m,h];for(let he of C)f.add(he);M.setRenderTarget(S),M.setClearColor(0,0),M.clear(),M.render(f,A),M.readRenderTargetPixels(S,0,0,640,380,N);for(let he of C)i.add(he);let V=Object.assign(document.createElement("canvas"),{width:640,height:380}),K=V.getContext("2d"),W=K.createImageData(640,380);for(let he=0;he<380;he++)W.data.set(N.subarray((379-he)*640*4,(380-he)*640*4),he*640*4);for(let he=0;he<W.data.length;he++)he%4<3&&(W.data[he]=255*(W.data[he]/255)**.72);K.putImageData(W,0,0),E[X]=V}return M.setRenderTarget(null),M.setClearColor(P,G),zn.uO.value.copy(q),S.dispose(),E},begin(){for(let M in l)for(let E of l[M])E.n=0;d=0},put(M,E,x,T,S={}){g.copy(E).sub(T);let f=g.length(),A=l[M][f<(Yt?260:480)||S.fine?0:1];A.n>=A.N||(u.compose(g,x,o),y(A.t,A.n,u),A.t.dm.setXYZW(A.n++,S.broken||0,S.soot||0,S.flash||0,S.only||0),S.only||Mt[M].props.forEach((N,P)=>{S.dead?.[P]||d>=48||(v.makeScale(N[3],N[3],N[3]).setPosition(N[0],N[1],N[2]).premultiply(u),y(c,d,v),c.col.setXYZW(d++,.03,.03,.03,(E.x*.01+P*2)%6))}))},spin(M,E){let x=Mt[M].props[0];v.makeScale(x[3],x[3],x[3]).setPosition(x[0],x[1],x[2]-.02).premultiply(E),d<48&&(y(c,d,v),c.col.setXYZW(d++,.02,.02,.02,1))},end(){for(let M in l)for(let E of l[M]){E.g.instanceCount=E.n,E.m.visible=E.n>0;for(let x in E.t)E.t[x].needsUpdate=!0}c.g.instanceCount=d;for(let M of["r0","r1","r2","col"])c[M].needsUpdate=!0}}}var qi=(i,e,t="")=>i.font=`${t} ${e}px Secular, sans-serif`,zg=()=>{let i=document.createElement("canvas");i.width=i.height=2048;let e=i.getContext("2d"),t=512;e.fillStyle="#0b0c0d",e.fillRect(0,0,2048,2048),e.textAlign="center",e.textBaseline="middle";let n="#dfe6c4",s=(a,l)=>{let c=a%4*t+t/2,h=Math.floor(a/4)*t+t/2;e.save(),e.translate(c,h);let d=e.createRadialGradient(0,-60,30,0,0,260);d.addColorStop(0,"#1b1d1f"),d.addColorStop(1,"#0a0b0c"),e.fillStyle=d,e.beginPath(),e.arc(0,0,254,0,7),e.fill();let{a0:u=-135,a1:o=135,n:g=10,sub:v=5,from:y=0,by:m=1,size:p=52,bands:M=[],name:E="",unit:x=""}=l;for(let[T,S,f]of M){e.strokeStyle=f,e.lineWidth=14,e.beginPath();let A=N=>(u+(o-u)*N-90)*Math.PI/180;e.arc(0,0,238,A(T),A(S)),e.stroke()}e.strokeStyle=n;for(let T=0;T<=g*v&&!(l.full&&T===g*v);T++){let S=(u+(o-u)*T/(g*v))*Math.PI/180,f=T%v===0;e.lineWidth=f?9:4,e.beginPath(),e.moveTo(Math.sin(S)*244,-Math.cos(S)*244),e.lineTo(Math.sin(S)*(f?204:222),-Math.cos(S)*(f?204:222)),e.stroke(),f&&!(l.skip&&T/v%2)&&(e.fillStyle=n,qi(e,p),e.fillText(String(Math.round((y+m*T/v)*10)/10),Math.sin(S)*160,-Math.cos(S)*160+4))}e.fillStyle="#b8bda5",qi(e,32),e.fillText(E,0,l.ny??78),qi(e,25),e.fillText(x,0,(l.ny??78)+36),l.more?.(),e.restore()};s(0,{a0:-150,a1:150,n:8,from:0,by:100,size:46,name:"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",unit:"\u05E7\u05DE\u05F4\u05E9",bands:[[.75,1,"#a5281c"],[.2,.6,"#3f7d46"]]}),s(1,{a0:0,a1:360,n:10,sub:5,full:1,name:"\u05D2\u05D5\u05D1\u05D4",unit:"\xD7100 \u05DE\u05F3",ny:66}),s(3,{a0:-170,a1:170,n:8,sub:4,from:-40,by:10,size:40,name:"\u05D8\u05D9\u05E4\u05D5\u05E1",unit:"\u05DE\u05F3 \u05DC\u05E9\u05E0\u05D9\u05D9\u05D4",ny:56}),s(4,{a0:-40,a1:40,n:2,sub:2,from:0,by:0,size:1,name:"",more(){e.fillStyle="#d9dcc8",e.strokeStyle="#d9dcc8",e.lineWidth=6,e.strokeRect(-120,96,240,50),qi(e,40),e.fillText("L",-170,-60),e.fillText("R",170,-60),qi(e,28),e.fillText("\u05E4\u05E0\u05D9\u05D9\u05D4",0,30)}}),s(6,{n:6,from:10,by:10,name:"\u05DC\u05D7\u05E5",unit:"\u05D0\u05D9\u05E0\u05E5\u05F3",bands:[[.55,.8,"#3f7d46"],[.9,1,"#a5281c"]]}),s(7,{n:5,from:0,by:10,name:"\u05E1\u05DC\u05F4\u05D3",unit:"\xD7100",bands:[[.4,.6,"#3f7d46"]]}),s(8,{n:4,from:0,by:40,size:62,name:"\u05DE\u05D9\u05DD",unit:"\xB0C",bands:[[.6,.78,"#3f7d46"],[.85,1,"#a5281c"]]}),s(9,{n:4,from:0,by:25,size:62,name:"\u05E9\u05DE\u05DF",unit:"",bands:[[.5,.8,"#3f7d46"]]}),s(10,{n:4,sub:2,from:0,by:25,size:62,name:"\u05D3\u05DC\u05E7",unit:"%"}),s(11,{a0:0,a1:360,n:12,full:1,skip:1,size:58,name:"",unit:""});{e.save(),e.translate(t*1.5,t*1.5),e.fillStyle="#101214",e.beginPath(),e.arc(0,0,254,0,7),e.fill(),e.strokeStyle=e.fillStyle=n;for(let a=0;a<72;a++){let l=a*5*Math.PI/180;e.save(),e.rotate(l),e.lineWidth=a%2?4:7,e.beginPath(),e.moveTo(0,-244),e.lineTo(0,a%2?-226:-212),e.stroke(),a%6===0&&(qi(e,a%18?46:66),e.fillText(["N","3","6","E","12","15","S","21","24","W","30","33"][a/6],0,-172)),e.restore()}e.restore()}["GUNS","SIGHT","PITOT","FUEL","LIGHTS","RADIO","PUMP","ROCKETS"].forEach((a,l)=>{e.fillStyle="#111",e.fillRect(1024+l%4*256,1536+Math.floor(l/4)*64,256,64),e.fillStyle="#d6d2bd",qi(e,44),e.fillText(a,1152+l%4*256,1570+Math.floor(l/4)*64)}),["THROTTLE","ELECTRIC"].forEach((a,l)=>{let c=1024+l*512;e.fillStyle="#16171a",e.fillRect(c,1664,512,128),e.strokeStyle="#8d897d",e.lineWidth=5,e.strokeRect(c+12,1676,488,104),e.fillStyle="#d6d2bd",qi(e,62),e.fillText(a,c+256,1732)});let r=new ri(i);return r.flipY=!1,r.colorSpace=Kt,r.anisotropy=8,r},er=(i,e,t,n={})=>{let s=Object.assign(document.createElement("canvas"),{width:t,height:Math.round(t*e/i)}),r=s.getContext("2d"),a=new ri(s);a.colorSpace=Kt,a.anisotropy=8;let l=new it(new sn(i,e),new Jt({transparent:!0,depthTest:n.test??!1,depthWrite:!1,uniforms:{t:{value:a},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float a; varying vec2 u; void main(){ vec4 c=texture2D(t,u); c.rgb=mix(c.rgb*12.92,1.055*pow(c.rgb,vec3(.41667))-.055,step(.0031308,c.rgb)); gl_FragColor=vec4(c.rgb,c.a*a); }"})),c="";return l.draw=(h,d)=>{h=String(h),h!==c&&(c=h,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,s.width,s.height),r.direction="rtl",r.textAlign="center",r.textBaseline="middle",d(r,s.width,s.height),a.needsUpdate=!0)},l.cv=s,l},Qo={p51:{in:"#5d6a3c",out:"#aeb2ae"},spit:{in:"#6d7f68",out:"#54452f"},f6f:{in:"#4d5b3a",out:"#22344a"}};async function Ph(i,e){let t=new En;t.matrixAutoUpdate=!1,i.add(t);let n=zg(),s=Yt?1024:2048,r=new cn(s,s,{depthBuffer:!0,format:Dr,type:_n});r.depthTexture=new Zn(s,s,Rn),r.depthTexture.compareFunction=kr,r.depthTexture.magFilter=r.depthTexture.minFilter=on;let a={uM:{value:new lt},uSh:{value:r.depthTexture},uShM:{value:new lt},uF:{value:n},uN:{value:Array.from({length:12},()=>new pt)},uAtt:{value:new pt},uIn:{value:new mt(Qo.p51.in)},uOut:{value:new mt(Qo.p51.out)},uFlash:{value:0},uWarn:{value:new pt}},l="varying vec3 vN,vL; varying vec2 vU; varying vec4 vM; varying float vA;",c="vec4 l=modelMatrix*vec4(position,1.); vL=l.xyz; vP=(uM*l).xyz; vN=mat3(uM)*mat3(modelMatrix)*nor.xyz; vU=uv; vM=mat; vA=nor.w;",h=`vec3 n=normalize(gl_FrontFacing?vN:-vN); float k=floor(vM.a*255.+.5); vec3 t=vM.rgb*vM.rgb; float ro=.6; vec3 f0=vec3(.035); float g1=ns(vL*17.), g2=ns(vL*90.), g3=${Yt?"fract(sin(dot(floor(vL.xy*420.),vec2(12.9,78.2)))*43758.5)*.4+.3":"ns(vL*420.)"};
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
`,vdef:"attribute vec4 nor,mat; uniform mat4 uM;",def:"uniform sampler2D uF; uniform mat4 uShM; uniform vec2 uN[12]; uniform vec2 uAtt,uWarn; uniform vec3 uIn,uOut; uniform float uFlash;",u:a}),u=C=>{let V=new it(Ti(C),d);return V.frustumCulled=!1,V.visible=!0,V.renderOrder=-20,i.add(V),V},o=u("cab"),g={p51:u("cab_p51"),spit:u("cab_spit"),f6f:u("cab_f6f")},v={a:u("cab_stick"),b:u("cab_spade")},y=u("cab_lever");y.position.set(-.327,-.56,-.36);for(let C in v)v[C].position.set(0,-.93,-.3);let m=new Jt({side:It,uniforms:{m:a.uShM},vertexShader:"uniform mat4 m; void main(){ gl_Position=m*modelMatrix*vec4(position,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),p=new Yn,M=[o,g.p51,g.spit,g.f6f,v.a,v.b,y].map(C=>{let V=new it(C.geometry,m);return V.frustumCulled=!1,V.matrixAutoUpdate=!1,p.add(V),[C,V]}),E=new qs(-1.05,1.05,1.05,-1.05,.1,4),x=ue(),T=new bt,S=new os,f=new Ct;{let C=[-.13,-.262,-1.06],V=[.13,-.262,-1.06],K=[.13,.165,-.66],W=[-.13,.165,-.66],he=[-.372,-.36,-.5],Ee=[.372,-.36,-.5],ce=[-.2,.2,-.5],J=[.2,.2,-.5],Z=[[C,V,K],[C,K,W],[he,C,W],[he,W,ce],[V,Ee,J],[V,J,K]];f.setAttribute("position",new ut(Z.flat(2),3)),f.computeVertexNormals()}let A=Array.from({length:6},()=>new Dt(0,0,0,0)),N=new it(f,Tt("varying vec3 vN,vL;","vL=position; vP=(uM*vec4(position,1.)).xyz; vN=mat3(uM)*normal;","vec3 v=normalize(vP), n=normalize(vN); if(dot(n,v)>0.) n=-n; float s=max(dot(v,uSun),0.); float f=.02+.4*pow(1.-abs(dot(n,v)),4.); float scr=smoothstep(.80,.98,ns(vL*vec3(240.,14.,14.)))*pow(s,3.)*.5+pow(s,24.)*.10*(.6+.8*ns(vL*60.)); c=sky(reflect(v,n))*f+SC*scr*.5; al=f*.5+scr*.10; for(int i=0;i<6;i++){ vec4 h=uH[i]; if(h.w<.5) continue; vec2 q=(vL-h.xyz).xy*vec2(1.,1.35); float r=length(q), a=atan(q.y,q.x); float ray=pow(abs(sin(a*4.5+h.w*7.+sin(r*90.+h.w)*.10)),26.)*smoothstep(.075,.01,r)+pow(abs(sin(a*7.+h.w*3.)),40.)*smoothstep(.045,.01,r); float ring=smoothstep(.0016,.0,abs(r-.020-.004*sin(a*5.+h.w)))*.7; float hole=smoothstep(.0085,.0065,r), rim=smoothstep(.016,.008,r); float k=clamp(ray*.5+ring+rim*.8,0.,1.); c=mix(c,vec3(.75,.85,.95)*(.5+s),k); al=max(al,k*.75); c=mix(c,vec3(.02),hole); al=mix(al,.35,hole); }",{side:It,blend:xn,vdef:"uniform mat4 uM;",def:"uniform vec4 uH[6];",u:{uM:a.uM,uH:{value:A}},end:Wi}));N.frustumCulled=!1,N.renderOrder=8,i.add(N);let P=0,G={uM:a.uM,uI:{value:new lt},uOn:{value:1},uHit:{value:0}},k=new it(new sn(.118,.135),Tt("varying vec3 vL; varying vec2 vU;","vL=(modelMatrix*vec4(position,1.)).xyz; vP=(uM*vec4(vL,1.)).xyz; vU=uv;","vec3 e=(uI*vec4(cameraPosition,1.)).xyz, d=normalize(vL-e); vec2 q=d.xy/-d.z; float r=length(q), w=fwidth(q.x)*.9+.0004; float a=atan(q.y,q.x); float k=smoothstep(w,0.,abs(r-.052))*step(.18,abs(sin(a*2.)))+smoothstep(w*1.9+.0008,w*.6,r)+smoothstep(w,0.,abs(q.y))*step(.058,abs(q.x))*step(abs(q.x),.074)+smoothstep(w,0.,abs(q.x))*step(-.074,q.y)*step(q.y,-.058); vec3 am=mix(vec3(3.4,1.35,.18),vec3(4.,.25,.1),uHit); vec2 b=abs(vU-.5)*2.; float edge=smoothstep(.93,1.,max(b.x,b.y)); c=am*k*1.5+am*exp(-r*r*520.)*.03+vec3(.5,.6,.62)*edge*.5+sky(vec3(d.x,abs(d.y),d.z))*.03; al=clamp(k,0.,1.)*.5+edge*.35+.05;",{side:It,blend:xn,vdef:"uniform mat4 uM;",def:"uniform mat4 uI; uniform float uHit;",u:G,end:Wi}));k.position.set(0,-.083,-.655),k.rotation.x=-.6,k.frustumCulled=!1,k.renderOrder=9,i.add(k);let F=[-1,1].map(C=>{let V=er(.152,.068,640,{test:!0});return V.position.set(C*.205,-.2025,-.6495),V.rotation.set(-.12,-C*.22,0,"YXZ"),V.renderOrder=3,t.add(V),V}),q="p51",X=new lt,j={u:a,cab:o,fr:g,stick:v,lever:y,words:F,glass:N,sight:G,G:t,get kind(){return q},dress(C){q=C;for(let V in g)g[V].visible=V===C;v.a.visible=C!=="spit",v.b.visible=C==="spit",a.uIn.value.set(Qo[C].in),a.uOut.value.set(Qo[C].out)},hole(){let C=A[P++%6],V=Math.random(),K=(Math.random()-.5)*.22;C.set(K,vt(-.24,.14,V),vt(-1.06,-.66,V),1+Math.random()*5)},whole(){for(let C of A)C.w=0;P=0},pose(C,V,K,W,he){a.uM.value.copy(C),G.uI.value.copy(C).invert(),t.matrix.copy(C),t.matrixWorldNeedsUpdate=!0;for(let Ee in v)v[Ee].rotation.set(W*.24,0,-K*.3);y.rotation.x=vt(.55,-.6,he)},shade(C){T.copy(C).invert(),x.copy(Ei).applyQuaternion(T),E.position.copy(x).multiplyScalar(2).add(ue(0,-.35,-.25)),E.up.set(Math.abs(x.y)>.9?1:0,Math.abs(x.y)>.9?0:1,0),E.lookAt(0,-.35,-.25),E.updateMatrixWorld(!0),a.uShM.value.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse);for(let[W,he]of M)he.visible=W.visible,W.updateMatrixWorld(),he.matrix.copy(W.matrixWorld),he.matrixWorldNeedsUpdate=!0;let V=e.getRenderTarget(),K=e.xr.enabled;e.xr.enabled=!1,e.setRenderTarget(r),e.clear(),e.render(p,S),e.setRenderTarget(V),e.xr.enabled=K}};return j.dress("p51"),j}async function Ih(i){let e=await Mn("boom.webp",{srgb:!1,aniso:2}),t=Yt||Zt,n=160,s=Gi(n,{a0:3,a1:3,tc:4}),r=new it(s.g,Tt("varying vec2 vU; varying vec4 vC;","vec3 a=a0-uO,b=a1-uO, m=mix(a,b,position.y+.5), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=tc.w*(.020+length(m)*.0013); vP=m+s*position.x*w*2.+d*(position.y*w*.5); vU=position.xy*2.; vC=tc;","float x=abs(vU.x), y=vU.y*.5+.5; float core=smoothstep(.34,.06,x), glow=exp(-x*x*5.)*.35; float k=(core+glow)*smoothstep(0.,.35,y)*smoothstep(1.,.93,y)*smoothstep(5.,40.,length(vP)); c=mix(vC.rgb,vec3(1.,.95,.8),core*.65)*k*5.; al=k*.35;",{blend:xn,vdef:"attribute vec3 a0,a1; attribute vec4 tc;",end:Wi.replace("gl_FragColor.a","1.")}));r.frustumCulled=!1,r.renderOrder=7,i.add(r);let a=t?210:420,l=Gi(a,{iP:4,iD:4,iC:4}),c=new it(l.g,Tt("varying vec2 vU; varying vec4 vD,vC; varying vec3 vL;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,.001),f)), o=cross(f,r); float cs=cos(iD.y),sn=sin(iD.y); vec2 p=mat2(cs,sn,-sn,cs)*position.xy; vP=q+(r*p.x+o*p.y)*iP.w; vU=position.xy*2.; vD=iD; vC=iC; vL=vec3(dot(uSun,r*cs+o*sn),dot(uSun,-r*sn+o*cs),dot(uSun,f));",`float l=length(vU); if(l>1.4||(vD.w<1.5&&l>1.)) discard;
    if(vD.w>2.5){ float g=max(0.,exp(-l*l*4.5)-.011); float k=pow(g,7.); c=(vC.rgb*g*g*1.1+mix(vC.rgb,vec3(1.,.95,.8),.6)*k*7.)*vD.z; al=0.; } else if(vD.w>1.5){ float f=clamp(vD.x,0.,.999)*63., i=floor(f); vec2 u=vec2(vU.x,-vU.y)*.49+.5; vec4 a=texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+u)*.125), b=texture2D(uB,(vec2(mod(i+1.,8.),floor((i+1.)/8.+.001))+u)*.125), t=mix(a,b,f-i); if(t.a<.01) discard; float g=t.g; c=mix(vec3(.05,.042,.036),vec3(.16,.15,.14),smoothstep(.2,.9,vD.x))*(SC*pow(t.r,1.35)*.62+vec3(.36,.47,.66)*t.b*.8)+vec3(pow(g,1.5)*11.,pow(g,2.1)*6.4,pow(g,3.8)*3.); al=t.a*vD.z; c=air(c,vP); }
    else { float n=ns(vec3(vU*1.9+vD.y*7.,vD.x*2.+vD.y))*.62+ns(vec3(vU*4.7+vD.y*3.,vD.x*3.))*.38; if(vD.w>.5){ float y=l; al=smoothstep(.12,.8,(1.-l)*1.1+(n-.5)*1.5)*vD.z; vec3 h=mix(vec3(3.2,.42,.04),vec3(9.,4.6,1.3),smoothstep(.35,.95,al*(1.2-vD.x*.8))); c=h*al; al*=.55; c/=max(al,.01); }
      else { al=smoothstep(.10,.78,(1.-l)*1.15+(n-.5)*1.05)*vD.z; if(al<.008) discard; vec3 nn=normalize(vec3(vU*1.1+(n-.5)*1.3,sqrt(max(0.,1.-l*l))+.25)); float d=clamp(dot(nn,vL)*.6+.45,0.,1.); c=vC.rgb*(SC*d*.55+vec3(.36,.47,.66)*.8)+vec3(1.4,.4,.08)*vC.a*smoothstep(.45,.0,l)*n; } c=air(c,vP); }`,{blend:xn,vdef:"attribute vec4 iP,iD,iC; uniform vec3 uSun;",def:"uniform sampler2D uB;",u:{uB:{value:e}},end:"gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(1.))*(vD.w>2.5?1.:gl_FragColor.a);"}));c.frustumCulled=!1,c.renderOrder=6,i.add(c);let h=[],d=t?70:140,u=new Fn,o=new ai(1,.06,.6).toNonIndexed();u.setAttribute("position",o.attributes.position),u.setAttribute("nor",o.attributes.normal);let g={};for(let ce of["r0","r1","r2"])g[ce]=new nn(new Float32Array(d*4),4),g[ce].setUsage(In),u.setAttribute(ce,g[ce]);u.instanceCount=0;let v=new it(u,Tt("varying vec3 vN;","vec4 q=vec4(position,1.); vP=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); vN=vec3(dot(r0.xyz,nor),dot(r1.xyz,nor),dot(r2.xyz,nor));","c=air(lit(vP,normalize(vN),vec3(.07,.075,.07),.4,vec3(.25),1.,1.),vP);",{vdef:"attribute vec3 nor; attribute vec4 r0,r1,r2;"}));v.frustumCulled=!1,i.add(v);let y=Array.from({length:d},()=>({t:0,p:ue(),v:ue(),q:new bt,a:ue(),w:0,s:1,hot:0})),m=0,p=t?12:22,M=t?40:64,E=new Ct,x=new Lt(new Float32Array(p*M*2*3),3),T=new Lt(new Float32Array(p*M*2*3),3),S=new Lt(new Float32Array(p*M*2*4),4),f=new Lt(new Float32Array(p*M*2*3),3),A=[];for(let ce=0;ce<p;ce++)for(let J=0;J+1<M;J++){let Z=(ce*M+J)*2;A.push(Z,Z+1,Z+2,Z+2,Z+1,Z+3)}for(let[ce,J]of[["position",x],["dir",T],["rd",S],["rc",f]])J.setUsage(In),E.setAttribute(ce,J);E.setIndex(A);let N=new it(E,Tt("varying vec4 vD; varying vec3 vC;","vec3 q=position-uO; vec3 s=cross(normalize(dir),-normalize(q)); s/=max(length(s),.12); vP=q+s*rd.x*rd.y; vD=rd; vC=rc;","float n=ns(vec3(vD.x*1.6,vD.w*.09,1.))*.6+ns(vec3(vD.x*3.7,vD.w*.23,5.))*.4; float e=1.-abs(vD.x); al=smoothstep(.02,.75,e+(n-.5)*.95)*vD.z*smoothstep(5.,45.,length(vP)); if(al<.006) discard; float d=clamp(.55-vD.x*.0+(n-.5)*.7,0.,1.); c=vC*(SC*d*.6+vec3(.36,.47,.66)*.75); c=air(c,vP);",{side:It,blend:xn,vdef:"attribute vec3 dir,rc; attribute vec4 rd;",end:Wi}));N.frustumCulled=!1,N.renderOrder=5,i.add(N);let P=Array.from({length:p},()=>({on:!1,k:[],used:!1,age:0})),G=t?34:60,k=Gi(G,{iS:4}),F={uV:{value:ue()},uK:{value:0}},q=new it(k.g,Tt("varying vec2 vU; varying float vA;","vec3 o=mod(iS.xyz*90.-uO,90.)-45.; vec3 d=normalize(uV+vec3(0.,0.,.001)); float L=length(uV)*.028; vec3 s=normalize(cross(d,-normalize(o+d*.01))); vP=o+d*(position.y*L)+s*position.x*(.010+.0011*length(o)); vU=position.xy*2.; float r=length(o); vA=smoothstep(4.,11.,r)*smoothstep(44.,26.,r)*iS.w*uK;","al=vA*(1.-vU.x*vU.x)*(1.-abs(vU.y)); if(al<.004) discard; c=vec3(.95,.97,1.);",{blend:mn,vdef:"attribute vec4 iS; uniform vec3 uV; uniform float uK;",u:F}));for(let ce=0;ce<G;ce++)k.iS.setXYZW(ce,Math.random(),Math.random(),Math.random(),we(.15,.5));k.g.instanceCount=G,q.frustumCulled=!1,q.renderOrder=4,i.add(q);let X=[];{let ce=[],J=[],Z=[],ne=(Fe,re,de,Ne,le)=>{let Me=ue().crossVectors(ue().subVectors(re,Fe),ue().subVectors(de,Fe)).normalize();for(let Oe of[Fe,re,de])ce.push(Oe.x,Oe.y,Oe.z),J.push(Me.x,Me.y,Me.z),Z.push(...Ne)},B=(Fe,re)=>{let de=Fe/18*6.2832,Ne=Math.sin(re*1.5)*3.7*(1-.05*Math.abs(Math.sin(de*18/2))*re),le=Math.cos(re*1.5)*2.7+5.4;return ue(Math.cos(de)*Ne,le,Math.sin(de)*Ne)};for(let Fe=0;Fe<18;Fe++)for(let re=0;re<5;re++){let de=Fe%3?[.78,.76,.68]:[.66,.64,.56],Ne=B(Fe,re/5+.02),le=B(Fe+1,re/5+.02),Me=B(Fe,(re+1)/5),Oe=B(Fe+1,(re+1)/5);ne(Ne,le,Me,de),ne(le,Oe,Me,de)}for(let Fe=0;Fe<18;Fe+=2){let re=B(Fe,1),de=ue(-re.z,0,re.x).normalize().multiplyScalar(.018);ne(re.clone().add(de),re.clone().sub(de),ue(Fe<18/2?.16:-.16,.55,0),[.6,.58,.5])}let ie=[[.21,.62,.15,0,0,0,.1],[.13,.15,.13,0,.44,0,0],[.08,.5,.09,-.12,-.52,.02,.12],[.08,.5,.09,.12,-.52,.05,-.1],[.07,.46,.07,-.23,.34,0,.35],[.07,.46,.07,.23,.34,0,-.35]];for(let[Fe,re,de,Ne,le,Me,Oe]of ie){let Ge=new br(Fe*.8,re,3,8).rotateZ(Oe).translate(Ne,le,Me).toNonIndexed(),He=Ge.attributes.position;for(let Be=0;Be<He.count;Be+=3)ne(...[0,1,2].map(tt=>ue(He.getX(Be+tt),He.getY(Be+tt),He.getZ(Be+tt))),le>.4&&Fe>.1?[.12,.08,.05]:[.13,.13,.11])}let fe=new Ct;fe.setAttribute("position",new ut(ce,3)),fe.setAttribute("nor",new ut(J,3)),fe.setAttribute("col",new ut(Z,3));let Ae=Tt("varying vec3 vN,vC;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor; vC=col;","vec3 n=normalize(gl_FrontFacing?vN:-vN); c=lit(vP,n,vC,.8,vec3(.03),1.,1.); c+=vC*SC*max(0.,-dot(n,uSun))*.28; c=air(c,vP);",{side:It,vdef:"attribute vec3 nor,col;"});for(let Fe=0;Fe<8;Fe++){let re=new it(fe,Ae);re.visible=!1,re.frustumCulled=!1,i.add(re),X.push({o:re,t:0,p:ue(),v:ue(),s:0})}}let j=new Un,C=ue(),V=ue(),K=new bt,W=new lt,he=0,Ee={begin(){he=0},wind(ce,J){F.uV.value.copy(ce),F.uK.value=J},tracer(ce,J,Z,ne,Se=1){he>=n||(s.a0.setXYZ(he,ce.x-J.x*Z,ce.y-J.y*Z,ce.z-J.z*Z),s.a1.setXYZ(he,ce.x,ce.y,ce.z),s.tc.setXYZW(he++,ne[0],ne[1],ne[2],Se))},puff(ce,J,Z,ne,Se,B={}){h.length>=a-1&&h.shift(),h.push({p:ce.clone(),v:J?J.clone():ue(),s0:Z,s1:ne,life:Se,t:0,a:B.a??.6,r:we(0,6.28),k:B.kind||0,c:B.c||[.05,.047,.045],hot:B.hot||0,up:B.up||0,drag:B.drag??.8,fix:B.fix})},glow(ce,J,Z,ne=1,Se=.07){Ee.puff(ce,null,J,J*.6,Se,{kind:3,c:Z,a:ne})},chunk(ce,J,Z,ne=.4,Se=18){for(let B=0;B<Z;B++){let ie=y[m++%d];ie.t=we(2,5),ie.p.copy(ce),ie.v.copy(J).multiplyScalar(we(.7,1)).add(C.randomDirection().multiplyScalar(we(.2,1)*Se)),ie.a.randomDirection(),ie.w=we(4,16),ie.s=ne*we(.35,1.4),ie.hot=Math.random()<.2?1:0}},spark(ce,J,Z=3){for(let ne=0;ne<Z;ne++)Ee.puff(ce,C.randomDirection().multiplyScalar(we(8,26)).add(J),we(.5,1),.15,we(.1,.28),{kind:3,c:[1,.62,.2],a:.8,drag:2});Ee.glow(ce,we(2,3.4),[1,.72,.32],.9,.06),Math.random()<.5&&Ee.puff(ce,J,.5,we(2,3.4),.5,{c:[.16,.16,.16],a:.4})},boom(ce,J,Z=1){let ne=V.copy(J).multiplyScalar(.45).clone();Ee.puff(ce,ne,17*Z,30*Z,2.6+Z*.5,{kind:2,a:1,drag:.9}),Ee.puff(ce,ne,11*Z,20*Z,1.8,{kind:2,a:1,drag:1}),Ee.L[Ee.L.length-1].p.add(C.randomDirection().multiplyScalar(5*Z)),Ee.glow(ce,95*Z,[1,.66,.32],1,.16),Ee.glow(ce,34*Z,[1,.9,.7],1,.11);for(let Se=0;Se<6*Z;Se++)Ee.puff(ce,C.randomDirection().multiplyScalar(we(12,34)*Z).add(ne),we(2,4)*Z,we(8,15)*Z,we(2,4.2),{c:[.045,.042,.04],a:.7,hot:1,drag:1.3});for(let Se=0;Se<9*Z;Se++)Ee.puff(ce,C.randomDirection().multiplyScalar(we(30,75)*Z).add(ne),we(.45,.95),.2,we(.5,1.3),{kind:3,c:[1,.55,.15],a:.7,drag:1});Ee.chunk(ce,J,Math.round(12*Z),.9*Z,34)},flak(ce){Ee.puff(ce,null,5,10,.5,{kind:1,a:.9}),Ee.glow(ce,40,[1,.7,.4],.8,.09);for(let J=0;J<3;J++)Ee.puff(ce,C.randomDirection().multiplyScalar(7),6,we(16,24),we(5,8),{c:[.03,.03,.032],a:.8})},trail(ce={}){let J=P.find(Z=>!Z.on);return J||(J=P.filter(Z=>!Z.used).sort((Z,ne)=>ne.age-Z.age)[0]),J?(Object.assign(J,{on:!0,used:!0,k:[],age:0,w0:ce.w0??.7,w1:ce.w1??9,life:ce.life??9,a:ce.a??.8,c:ce.c||[.04,.038,.037],gap:ce.gap??14,id:Math.random()*90,len:0}),J):null},lay(ce,J,Z=1){if(!ce)return;let ne=ce.k[0];(!ne||ne.p.distanceTo(J)>ce.gap)&&(ne&&(ce.len+=ce.gap),ce.k.unshift({p:J.clone(),t:0,s:ce.len,a:Z}),ce.k.length>M-1&&ce.k.pop()),ce.tip=(ce.tip||ue()).copy(J),ce.now=Z},drop(ce){ce&&(ce.used=!1)},jump(ce,J){let Z=X.find(ne=>ne.t<=0);Z&&(Z.t=45,Z.p.copy(ce),Z.v.copy(J),Z.s=0,Z.a=we(0,6))},clear(){for(let ce of X)ce.t=0;h.length=0;for(let ce of P)ce.on=ce.used=!1,ce.k.length=0;for(let ce of y)ce.t=0},L:h,update(ce,J,Z){s.g.instanceCount=he,r.visible=he>0,s.a0.needsUpdate=s.a1.needsUpdate=s.tc.needsUpdate=!0;for(let B=h.length-1;B>=0;B--){let ie=h[B];if(ie.t+=ce/ie.life,ie.t>=1){h.splice(B,1);continue}ie.v.multiplyScalar(Math.exp(-ie.drag*ce)),ie.v.y+=ie.up*ce,ie.p.addScaledVector(ie.v,ce),ie.fix&&ie.p.add(ie.fix),ie.z=ie.p.distanceToSquared(J)}h.sort((B,ie)=>ie.z-B.z);let ne=0;for(let B of h){let ie=B.k===2?vt(B.s0,B.s1,B.t):vt(B.s0,B.s1,1-(1-B.t)**2.2),fe=B.k===3?Ce((Math.sqrt(B.z)-ie*.9)/(ie*(B.life>.4?60:3)+1)):Ce((Math.sqrt(B.z)-ie*.15)/(ie*.6));l.iP.setXYZW(ne,B.p.x,B.p.y,B.p.z,ie),l.iD.setXYZW(ne,B.t,B.r,B.a*fe*(B.k===2?Math.min(1,(1-B.t)*4):B.k===3?1-B.t:Math.min(1,B.t*9)*Math.min(1,(1-B.t)*1.6)),B.k),l.iC.setXYZW(ne++,B.c[0],B.c[1],B.c[2],B.hot*Math.max(0,1-B.t*3))}l.g.instanceCount=ne,c.visible=ne>0,l.iP.needsUpdate=l.iD.needsUpdate=l.iC.needsUpdate=!0,ne=0;for(let B of y){if(B.t<=0)continue;B.t-=ce,B.v.y-=9.8*ce,B.v.multiplyScalar(1-.35*ce),B.p.addScaledVector(B.v,ce),B.q.premultiply(K.setFromAxisAngle(B.a,B.w*ce)),B.hot&&Math.random()<.3&&Ee.puff(B.p,null,.7,2.4,.8,{a:.4}),W.compose(C.copy(B.p).sub(J),B.q,V.set(B.s,B.s,B.s));let ie=W.elements;g.r0.setXYZW(ne,ie[0],ie[4],ie[8],ie[12]),g.r1.setXYZW(ne,ie[1],ie[5],ie[9],ie[13]),g.r2.setXYZW(ne++,ie[2],ie[6],ie[10],ie[14])}u.instanceCount=ne,v.visible=ne>0;for(let B in g)g[B].needsUpdate=!0;for(let B of X){if(B.o.visible=B.t>0,B.t<=0)continue;B.t-=ce;let ie=Ce((45-B.t-.9)/.9);B.v.y-=9.8*ce,B.v.multiplyScalar(Math.exp(-ce*vt(.25,1.7,ie))),B.p.addScaledVector(B.v,ce),B.p.y<Z(B.p.x,B.p.z)&&(B.t=0);let fe=Math.sin(B.t*1.3+B.a)*.16,Ae=vt(.12,1,ie);B.o.position.copy(B.p).sub(J),B.o.rotation.set(fe,B.a,fe*.7),B.o.scale.set(Ae,1,Ae)}let Se=!1;P.forEach((B,ie)=>{if(!B.on){if(B.shown){for(let Ae=0;Ae<M*2;Ae++)S.setXYZW(ie*M*2+Ae,0,0,0,0);B.shown=!1,Se=!0}return}B.age+=ce;for(let Ae of B.k)Ae.t+=ce;for(;B.k.length&&B.k[B.k.length-1].t>B.life;)B.k.pop();if(!B.k.length&&!B.used){B.on=!1;return}Se=B.shown=!0;let fe=B.k.length;for(let Ae=0;Ae<M;Ae++){let Fe=(ie*M+Ae)*2,re=Ae===0&&B.used&&B.tip?{p:B.tip,t:0,s:B.len+(B.k[0]?B.k[0].p.distanceTo(B.tip):0),a:B.now}:B.k[Math.min(fe-1,B.used?Ae-1:Ae)];if(!re){S.setXYZW(Fe,0,0,0,0),S.setXYZW(Fe+1,0,0,0,0);continue}let de=B.k[Math.min(fe-1,(B.used?Ae-1:Ae)+1)]||re,Ne=B.k[Math.max(0,(B.used?Ae-1:Ae)-1)]||re;C.copy(Ne.p).sub(de.p),C.lengthSq()<.01&&C.copy(re.p).sub(de.p),C.lengthSq()<.01&&C.set(0,1,0);let le=re.t/B.life,Me=vt(B.w0,B.w1,Math.sqrt(le)),Oe=Ae>=fe?0:B.a*re.a*Math.min(1,(1-le)*1.5)*(Ae===fe-1?0:1);for(let Ge of[0,1])x.setXYZ(Fe+Ge,re.p.x,re.p.y,re.p.z),T.setXYZ(Fe+Ge,C.x,C.y,C.z),S.setXYZW(Fe+Ge,Ge*2-1,Me,Oe,re.s+B.id),f.setXYZ(Fe+Ge,B.c[0],B.c[1],B.c[2])}}),N.visible=P.some(B=>B.on),Se&&(x.needsUpdate=T.needsUpdate=S.needsUpdate=f.needsUpdate=!0)}};return Ee}var kg=["engine","cabin","fire","gun","guntail","rocket","boom1","boom2","boom3"],Hg=["start","bandits","six","kill1","kill2","kill3","wing","fighter","half","near","last","hurt","smoke","win","lose","down","again","rockets","t_start","t_half","t_near","t_last","t_hurt","t_loco","t_fuel","t_hit1","t_hit2","t_flak","t_win","t_lose"],Vg=[...kg,...Hg.map(i=>"radio/"+i)].map(i=>[i,fetch(`assets/${i}.mp3`).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null)]),hi,Lh=0,qr,jo,el=[],Dh=0,Nh=0,Tc,$n,Ue,Ut,Xr,gs,di={},tl,Ec,Ac,Uh,tr,Fh=0,Oh=null,Rc=0,ps,Ri=(i,e,t,n,s=Ut)=>{let r=Ue.createBufferSource(),a=Ue.createBiquadFilter(),l=Ue.createGain();return r.buffer=i,r.loop=!0,t&&(r.loopStart=e,r.loopEnd=t),a.type="lowpass",a.frequency.value=6e3,l.gain.value=n,r.connect(a).connect(l).connect(s),r.start(0,e),{s:r,g:l.gain,f:a.frequency,r:r.playbackRate,stop(){try{r.stop()}catch{}}}},nr=(i,e=30)=>{let t=Ue.createPanner();return t.panningModel="equalpower",t.distanceModel="inverse",t.refDistance=e,t.rolloffFactor=1,t.positionX.value=i.x,t.positionY.value=i.y,t.positionZ.value=i.z,t.connect(Ut),t},Xi=(i,e,t=1,n=Ut,s=0,r=0,a)=>{let l=di[i];if(!Ue||!l||Rc>26)return null;let c=Ue.createBufferSource(),h=Ue.createGain();if(c.buffer=l,c.playbackRate.value=t,h.gain.value=e,s){let d=Ue.createBiquadFilter();d.type="lowpass",d.frequency.value=s,c.connect(d).connect(h)}else c.connect(h);return h.connect(n),Rc++,c.onended=()=>{Rc--,h.disconnect()},c.start(0,r,a),c},ms=(i,e=70,t=28,n=.3)=>{let s=Ue.currentTime,r=Ue.createOscillator(),a=Ue.createGain();r.frequency.setValueAtTime(e,s),r.frequency.exponentialRampToValueAtTime(t,s+n),a.gain.setValueAtTime(i,s),a.gain.exponentialRampToValueAtTime(.001,s+n),r.connect(a).connect(Ut),r.start(s),r.stop(s+n)},kn=(i,e,t,n,s,r="bandpass")=>{let a=Ue.currentTime,l=Ue.createBufferSource(),c=Ue.createBiquadFilter(),h=Ue.createGain();l.buffer=gs,c.type=r,c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(t,a+n),h.gain.setValueAtTime(s,a),h.gain.exponentialRampToValueAtTime(.001,a+n),l.connect(c).connect(h).connect(i),l.start(a,Math.random()*2),l.stop(a+n)},Gg=()=>{let e=Ue.createBuffer(1,8192,Ue.sampleRate),t=e.getChannelData(0),n=0;for(let s=0;s<12;s++){let r=(s+we(-.05,.05))/12*8192,a=[1,.72,.9,.68,.95,.75,1,.66,.86,.74,.93,.7][s];for(let l=0;l<8192*.3;l++){let c=l/682.6666666666666;t[Math.floor(r+l+8192)%8192]+=a*(Math.exp(-c*2.4)*Math.sin(c*5.6+Math.exp(-c*4)*2.5)+.3*Math.exp(-c*5)*(Math.random()*2-1))}}for(let s of t)n=Math.max(n,Math.abs(s));for(let s=0;s<8192;s++)t[s]/=n;return e},Ve={get tap(){return{X:Ue,out:Ut,end:Ue&&Ve.last}},async start(){if(Ue)return Ue.resume();Ue=new AudioContext;let i=Ue.createDynamicsCompressor(),e=Ue.createDynamicsCompressor(),t=Ue.createGain();i.threshold.value=-12,i.ratio.value=2.5,i.attack.value=.012,i.release.value=.18,e.threshold.value=-5,e.knee.value=0,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,t.gain.value=.72,Ut=Ue.createGain(),Ut.gain.value=.9,Ut.connect(i).connect(e).connect(t).connect(Ue.destination),Ve.last=t;let n=(c,h,d,u=0)=>{let o=Math.floor(Ue.sampleRate*c),g=Ue.createBuffer(2,o,Ue.sampleRate),v=Ue.createConvolver(),y=Ue.createGain();for(let m of[0,1]){let p=g.getChannelData(m),M=0;for(let E=0;E<o;E++){let x=E/o;M+=(Math.random()*2-1-M)*(1-h*(.4+x*.6)),p[E]=E<u*Ue.sampleRate?0:M*(1-x)**3}}return v.buffer=g,y.gain.value=d,y.connect(v).connect(Ut),y};qr=n(.22,.35,.5),jo=n(2.6,.93,1.1,.05),Xr=Ue.createGain(),Xr.connect(e),gs=Ue.createBuffer(1,Ue.sampleRate*3,Ue.sampleRate);let s=gs.getChannelData(0);for(let c=0;c<s.length;c++)s[c]=Math.random()*2-1;ps=Ue.createGain(),ps.connect(Ut),Tc=Ri(gs,0,0,0),Tc.f.value=90,$n=(c,h,d,u="sine",o=0,g=Ut,v)=>{let y=Ue.currentTime+o,m=Ue.createOscillator(),p=Ue.createGain();m.type=u,m.frequency.setValueAtTime(c,y),v&&m.frequency.exponentialRampToValueAtTime(v,y+h),p.gain.setValueAtTime(1e-4,y),p.gain.linearRampToValueAtTime(d,y+.004),p.gain.exponentialRampToValueAtTime(1e-4,y+h),m.connect(p).connect(g),m.start(y),m.stop(y+h+.02)},Ac=Ri(gs,0,0,0);let r=Ue.createWaveShaper(),a=new Float32Array(257);for(let c=0;c<257;c++)a[c]=Math.tanh((c/128-1)*1.8);r.curve=a;let l=Ue.createGain();l.gain.value=.55,r.connect(l).connect(ps),tl=Ri(Gg(),0,0,0,r);for(let[c,h]of Vg)h.then(d=>d&&Ue.decodeAudioData(d.slice(0)).then(u=>{di[c]=u,c==="cabin"&&(Ec=Ri(u,.1,9.1,0,ps)),c==="engine"&&(Ve.rec=Ri(u,.1,6.9,0,ps)),c==="fire"&&(Uh=Ri(u,.1,6.1,0))},()=>{}))},ears(i,e){if(!Ue)return;let t=Ue.listener;t.forwardX?(t.forwardX.value=i.x,t.forwardY.value=i.y,t.forwardZ.value=i.z,t.upX.value=e.x,t.upY.value=e.y,t.upZ.value=e.z):t.setOrientation(i.x,i.y,i.z,e.x,e.y,e.z)},fly(i,e,t,n,s,r=1){if(!Ue)return;let a=Ue.currentTime,l=.12;if(tl.r.setTargetAtTime((1500+i*1500)/120*8192/Ue.sampleRate,a,l),tl.g.setTargetAtTime(r*(.055+e*.085),a,l),tl.f.setTargetAtTime(700+e*2600+i*700,a,l),Ve.rec?.g.setTargetAtTime(r*(.055+e*.055),a,l),Ve.rec?.f.setTargetAtTime(2500+e*5e3,a,l),Ve.rec?.r.setTargetAtTime(.72+i*.42,a,l),Ec?.g.setTargetAtTime(r*.13,a,l),Ec?.r.setTargetAtTime(.8+i*.35,a,l),Ac.g.setTargetAtTime(r*Ce((t-60)/160)**1.6*.1+r*Ce(Math.abs(n)-1.5,0,5)*.03,a,.1),Ac.f.setTargetAtTime(420+t*9,a,.1),Uh?.g.setTargetAtTime(s*.22,a,.2),r===1&&Math.abs(n)>3.4&&a>Nh){Nh=a+we(.35,1.1);let c=we(95,210);$n(c,we(.12,.3),.05,"sawtooth",0,qr,c*we(.8,1.3))}},air(i,e){if(!Ue)return;let t=Ue.currentTime;if(Tc?.g.setTargetAtTime(i*1.5,t,.05),e&&t>Dh){Dh=t+.85;for(let n of[0,.16])$n(720,.1,.05,"square",n)}},others(i){if(!Ue||!di.engine)return;for(;el.length<3;){let t=Ue.createPanner();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=38,t.rolloffFactor=1.25,t.connect(Ut);let n=Ri(di.engine,.1+el.length*.4,6.9,0,t);el.push({n:t,l:n})}let e=Ue.currentTime;el.forEach(({n:t,l:n},s)=>{let r=i[s];if(n.g.setTargetAtTime(r?.75:0,e,.15),!r)return;let a=Math.hypot(r.p.x,r.p.y,r.p.z)||1;t.positionX.setTargetAtTime(r.p.x,e,.03),t.positionY.setTargetAtTime(r.p.y,e,.03),t.positionZ.setTargetAtTime(r.p.z,e,.03);let l=-(r.v.x*r.p.x+r.v.y*r.p.y+r.v.z*r.p.z)/a;n.r.setTargetAtTime((r.big?.82:1.15)*Ce(340/(340-Ce(l,-220,220)),.6,2.2),e,.06),n.f.setTargetAtTime(Ce(7e3-a*12,700,7e3),e,.1)})},guns(i){if(!(!Ue||!di.gun)){if(i&&!tr)tr=[[1.12,1],[1.27,.8],[.81,.9]].map(([e,t],n)=>{let s=Ue.createBiquadFilter();s.type="highshelf",s.frequency.value=2600,s.gain.value=n===2?0:11,s.connect(Ut);let r=Ri(di.gun,.0035,.4575,0,s);return r.g.setValueAtTime(t*.92,Ue.currentTime),r.r.value=e,r.f.value=n===2?1500:15e3,r}),Xi("gun",.9,1,qr,0,0,.3),ms(1.1,120,42,.16);else if(!i&&tr){for(let e of tr)e.g.setTargetAtTime(0,Ue.currentTime,.012),setTimeout(()=>e.stop(),120);tr=null,Xi("guntail",1.3,1),Xi("guntail",.7,.8,jo);for(let e=0;e<5;e++)$n(we(2600,5200),.07,.022,"triangle",.08+e*we(.03,.07),qr)}tr?ps.gain.setTargetAtTime(.35,Ue.currentTime,.03):ps.gain.setTargetAtTime(1,Ue.currentTime,.3)}},knock(){Ue&&(ms(.85,130,48,.06),kn(qr,5200,1800,.03,.5))},bite(){Ue&&($n(1500,.035,.13,"triangle",0,Ut,700),kn(Ut,5200,2600,.03,.28))},down(){Ue&&(ms(1.2,105,24,.7),$n(392,.5,.05,"triangle",.05),$n(587,.8,.05,"triangle",.16))},switch(i=!0){Ue&&(kn(Ut,i?4200:3e3,1500,.022,.5),$n(i?340:260,.045,.12,"square",.004,Ut,120))},hover(){Ue&&kn(Ut,3e3,2200,.014,.13)},slow(){Ue&&($n(150,1.1,.16,"sine",0,Ut,38),kn(Ut,900,120,.9,.25,"lowpass"))},train(i,e=0){if(!Ue||!gs)return;if(!hi){let n=Ue.createPanner();n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=55,n.rolloffFactor=1.3,n.connect(Ut),hi={n,l:Ri(gs,0,0,0,n)},hi.l.f.value=900}let t=Ue.currentTime;if(!i||Math.hypot(i.x,i.y,i.z)>1500)return void hi.l.g.setTargetAtTime(0,t,.2);hi.n.positionX.setTargetAtTime(i.x,t,.03),hi.n.positionY.setTargetAtTime(i.y,t,.03),hi.n.positionZ.setTargetAtTime(i.z,t,.03),t>Lh&&(Lh=t+Ce(3.2/Math.max(e,1),.16,1),hi.l.g.cancelScheduledValues(t),hi.l.g.setTargetAtTime(1.5,t,.012),hi.l.g.setTargetAtTime(.22,t+.06,.05))},whistle(i){if(!Ue)return;let e=nr(i.clone().setLength(Math.min(i.length(),260)),120);for(let[t,n]of[[0,.5],[.75,1.5]])for(let s of[415,523,622])$n(s,n,.22,"triangle",t,e,s*.97),$n(s*2,n,.05,"sine",t,e,s*1.94)},steam(i){Ue&&kn(nr(i,90),5200,2400,1.8,1.1,"highpass")},hit(i){if(!Ue)return;let e=nr(i,90);kn(e,3400,1300,.07,.7)},clang(i=1){if(Ue){kn(Ut,2600,500,.16,.9*i),ms(.8*i,160,60,.16);for(let e of[830,1270,2110]){let t=Ue.currentTime,n=Ue.createOscillator(),s=Ue.createGain();n.type="triangle",n.frequency.value=e*we(.9,1.1),s.gain.setValueAtTime(.1*i,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(s).connect(Ut),n.start(t),n.stop(t+.3)}}},whizz(i){Ue&&kn(nr(i,6),2600,700,.16,.8)},rocket(){Ue&&(Xi("rocket",1.9,.8),Xi("rocket",.8,.6,jo),ms(1.2,150,36,.35),kn(Ut,1800,260,.9,.7,"lowpass"),ms(.7,90,34,.3))},boom(i,e=1){if(!Ue)return;let t=Math.hypot(i.x,i.y,i.z),n=Ce(9e3-t*6,700,9e3),s=nr(i,130*e);setTimeout(()=>{Xi(t<500?"boom3":"boom1",1.9*e,we(.72,.92),s,n),Xi("boom2",1.5,we(.9,1.15),s,n);let r=Ue.createGain();r.gain.value=Ce(1.1-t/1100,.15,1),r.connect(jo),Xi("boom1",.8*e,we(.6,.75),r),t<260&&kn(s,7e3,900,.12,1.6*e,"highpass"),t<450&&ms((1-t/450)*1.2,62,22,.8)},Math.min(900,t/700*1e3))},pass(i){if(!Ue||!di.engine)return;let e=nr(i,45),t=Ue.createBufferSource(),n=Ue.createGain(),s=Ue.currentTime;t.buffer=di.engine,t.playbackRate.setValueAtTime(1.75,s),t.playbackRate.exponentialRampToValueAtTime(1.05,s+.8),n.gain.setValueAtTime(.01,s),n.gain.linearRampToValueAtTime(2.2,s+.3),n.gain.exponentialRampToValueAtTime(.001,s+1.7),t.connect(n).connect(e),t.start(s,.5),t.stop(s+1.8)},say(i,e){if(!Ue||!di["radio/"+i])return;let t=Ue.currentTime;if(t<Fh&&!e)return;try{e&&Oh?.stop()}catch{}let n=di["radio/"+i],s=Ue.createBufferSource();s.buffer=n,s.connect(Xr),Xr.gain.value=1,kn(Xr,2400,1900,.05,.35),s.start(t+.05),Fh=t+n.duration+1.2,Oh=s,Ut.gain.setTargetAtTime(.62,t,.05),Ut.gain.setTargetAtTime(.9,t+n.duration,.2)},beep(i=880,e=.09,t=.16){if(!Ue)return;let n=Ue.currentTime,s=Ue.createOscillator(),r=Ue.createGain();s.frequency.value=i,r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(r).connect(Ut),s.start(n),s.stop(n+e)},quiet(){Ue?.suspend()},loud(){Ue?.resume()}};var Bh=ue(0,1,0),zh={loco:"loco",tiger:"tiger",box:"cars",fuel:"cars",flat:"cars",flak:"cars",gun:"cars"};async function Hh(i){await $o("train.bin");let e={};await Promise.all(["loco","tiger","cars"].map(async l=>{e[l]=await Mn(l+".webp")}));let t="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=dm; vS=0.;",n={},s=new lt,r=ue(1,1,1),a=ue();for(let l in zh)n[l]=(["loco","tiger","gun"].includes(l)?["","_low"]:[""]).map(c=>{let h=Ti(l+c,!0),d=12,u={};for(let g of["r0","r1","r2","dm"])u[g]=new nn(new Float32Array(d*4),4),u[g].setUsage(In),h.setAttribute(g,u[g]);h.instanceCount=0;let o=new it(h,Tt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",t,Ko(!1),{side:It,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm;",def:"uniform sampler2D uA;",u:{uA:{value:e[zh[l]]}}}));return o.frustumCulled=!1,o.renderOrder=-6,o.visible=!1,i.add(o),{g:h,t:u,m:o,n:0,N:d}});return{begin(){for(let l in n)for(let c of n[l])c.n=0},put(l,c,h,d,u={}){a.copy(c).sub(d);let o=a.length(),g=n[l],v=g[o<(Yt?230:480)?0:g.length-1];if(v.n>=v.N)return;s.compose(a,h,r);let y=s.elements,m=v.n++;v.t.r0.setXYZW(m,y[0],y[4],y[8],y[12]),v.t.r1.setXYZW(m,y[1],y[5],y[9],y[13]),v.t.r2.setXYZW(m,y[2],y[6],y[10],y[14]),v.t.dm.setXYZW(m,0,u.soot||0,u.flash||0,0)},end(){for(let l in n)for(let c of n[l])if(c.g.instanceCount=c.n,c.m.visible=c.n>0,c.n)for(let h in c.t)c.t[h].needsUpdate=!0}}}var kh={loco:120,flak:30,box:38,fuel:22,flat:48},Wg={L:"loco",F:"flak",B:"box",T:"fuel",P:"flat"},Cc=6400;function Vh(i){let{G:e,me:t,fx:n,on:s,W:r,L:a,shake:l,after:c,shoot:h,fires:d}=i,u=ue(),o=ue(),g=ue(),v=ue(),y=new bt,m=new lt,p=null,M=null,E=[],x=null,T=!1,S=!1,f=0,A=0,N=0,P=0,G=()=>X.cars,k=C=>C.state==="fly",F=C=>Mt[C.k].len/2,q=C=>{let V=F(C)*.62;p.spot(C.s+V,u),p.spot(C.s-V,o),C.p.copy(u).add(o).multiplyScalar(.5),C.fw.copy(u).sub(o).normalize(),m.lookAt(o.set(0,0,0),C.fw,Bh),C.q.setFromRotationMatrix(m),C.v>1&&C.q.multiply(y.setFromAxisAngle(o.set(0,0,1),Math.sin(e.t*3.1+C.i*1.7)*.006)),C.qi.copy(C.q).invert(),C.v2.copy(C.fw).multiplyScalar(C.v)},X={cars:[],get R(){return p},get ready(){return!!p},wrecks:()=>E,equip(C,V){p=C,M=V},get stock(){return M},get head(){return X.cars[0]},get tail(){return X.cars[X.cars.length-1]},dir(C){let V=X.cars.find(k)||X.cars[0];return C.copy(V.fw).setY(0).normalize()},start(){n.clear(),E=[],x=null,T=S=!1,f=0,P=0,p.clean();let C=[...a().cars].map(K=>Wg[K]),V=p.end-Cc;return X.cars=C.map((K,W)=>{W&&(V-=F({k:C[W-1]})+F({k:K})+.35);let he={k:K,i:W,s:V,v:a().rail,car:!0,big:!0,p:ue(),v2:ue(),fw:ue(),q:new bt,qi:new bt,aimq:new bt,state:"fly",wound:0,flash:0,soot:0,gun:we(2,4),burst:0,seed:we(0,9),free:!1};return q(he),he}),e.togo=Cc,X.cars},nearest(C){let V=null,K=1e9;for(let W of X.cars)if(k(W)){let he=W.p.distanceTo(C);he<K&&(K=he,V=W)}return V&&{f:V,r:K}},dist(C,V){u.copy(V).sub(C.p).applyQuaternion(C.qi);let K=F(C);return u.z-=Ce(u.z,-K,K),u.y-=Ce(u.y,0,4),u.length()},hurt(C,V,K){k(C)&&(C.flash=.5,C.wound+=V/(kh[C.k]*a().tough),C.soot=Ce(C.wound*.8),C.wound>.45&&!C.burning&&(C.burning=!0,e.score+=100,C.k==="loco"&&Ve.steam?.(u.copy(C.p).sub(t.p))),C.wound>=1&&X.kill(C))},kill(C){if(!k(C))return;C.state="gone",C.burst=0,e.left--,e.kills++,e.down++,e.run=e.t-(e.lastKill??-99)<9?(e.run||1)+1:1,e.lastKill=e.t,e.score+={loco:2500,fuel:1e3,box:800,flat:1200,flak:1e3}[C.k]*Math.min(e.run,5),Ve.down(),s.pulse(.9,160);let V=C.p.distanceTo(t.p),K=o.copy(C.p).add(ue(0,3,0)).clone(),W=C.v2.clone().multiplyScalar(.5),he={fuel:3,box:2.5,loco:2.4,flat:1.7,flak:1.5}[C.k];if(V<700&&(C.k==="fuel"||C.k==="loco"||!e.left)&&(e.slow=Math.max(e.slow||0,e.left?.55:1.6)),n.boom(K,W,he),Ve.boom(u.copy(K).sub(t.p),C.k==="flak"?1.1:1.7),l(K,420),p.hole(C.p,6+he*2.4),d.push({p:C.p.clone(),t:70,n:0,k:C.k==="fuel"?1.5:.85}),C.k==="fuel")for(let Z=0;Z<4;Z++){let ne=K.clone().addScaledVector(C.fw,we(-9,9)).add(ue(we(-5,5),we(3,14),we(-5,5)));c(.12+Z*.13,()=>n.boom(ne,ue(0,9,0),we(1.3,2.1)))}if(C.k==="box")for(let Z=0;Z<5;Z++)c(.2+Z*we(.16,.3),()=>{let ne=C.p.clone().add(ue(we(-7,7),we(2,10),we(-7,7)));n.boom(ne,ue(0,6,0),we(.5,.95)),Ve.boom(u.copy(ne).sub(t.p),.7),n.spark(ne,ue(0,20,0),8)});if(C.k==="loco")for(let Z=0;Z<16;Z++)n.puff(K,ue(we(-14,14),we(12,34),we(-14,14)),4,we(22,40),we(3,7),{c:[.62,.64,.66],a:.75,drag:1.1});let Ee=(Z,ne,Se=0)=>{let B=Math.random()<.5?-1:1;E.push({k:Z,p:C.p.clone().add(ue(0,Se,0)),q:C.q.clone(),v:C.v2.clone().multiplyScalar(.8).add(ue(-C.fw.z,0,C.fw.x).multiplyScalar(B*we(2,6))).add(ue(0,ne,0)),ax:C.fw.clone(),w:B*we(.8,2),rest:!1,h:Z==="gun"||Z==="tiger"?.3:1.1,t:0})};Ee(C.k,C.k==="loco"?3.5:we(8,14)),C.k==="flat"&&Ee("tiger",we(9,14),1.6),C.k==="flak"&&Ee("gun",we(14,20),1.6);let ce={fuel:.7,box:.5,loco:.25,flat:.15,flak:.2}[C.k];for(let Z of X.cars)if(k(Z)&&Math.abs(Z.i-C.i)<=1){let ne=Math.min(ce*(Z.k==="loco"?.4:1),C.k==="fuel"?1:.92-Z.wound)*kh[Z.k]*a().tough;ne>0&&c(.28,()=>X.hurt(Z,ne,C.p))}let J=X.cars[C.i+1];J&&(J.free=!0),C.k==="loco"?(e.stopped=!0,x&&(n.drop(x),x=null),s.shout(e.left?"\u05D4\u05E7\u05D8\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3! \u05D4\u05E8\u05DB\u05D1\u05EA \u05E0\u05E2\u05E6\u05E8\u05EA":"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!",2.4,"#ffd45e"),Ve.say("t_loco",!0)):(s.shout(e.left?{fuel:"\u05DE\u05DB\u05DC\u05D9\u05EA \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D4!",box:"\u05E7\u05E8\u05D5\u05DF \u05EA\u05D7\u05DE\u05D5\u05E9\u05EA \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!",flat:"\u05D8\u05E0\u05E7 \u05D4\u05D5\u05E9\u05DE\u05D3!",flak:"\u05EA\u05D5\u05EA\u05D7 \u05E0\u05F4\u05DE \u05D4\u05D5\u05E9\u05DE\u05D3!"}[C.k]+` \u05E0\u05E9\u05D0\u05E8\u05D5 ${e.left}`:"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!",1.9,"#ffd45e"),e.left===1?Ve.say("t_last",!0):e.left&&Ve.say(C.k==="fuel"?"t_fuel":C.k==="flak"?"t_flak":f++%2?"t_hit2":"t_hit1")),e.run>1&&e.left&&c(.7,()=>s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][e.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.2,"#ff8a4a"))},update(C,V){N-=C;let K=X.cars[0];for(let W of X.cars){if(!k(W))continue;W.flash=Math.max(0,W.flash-C*5);let he=X.cars[W.i-1];W.i?!W.free&&k(he)?(W.s=he.s-F(he)-F(W)-.35,W.v=he.v):(W.v=Math.max(0,W.v-C*3.6),W.s+=W.v*C,W.v>2&&Math.random()<C*14&&n.puff(o.copy(W.p).add(ue(we(-1.5,1.5),.3,we(-3,3))),ue(we(-3,3),we(2,6),we(-3,3)),.35,.1,.3,{kind:3,c:[1,.6,.2],a:.8})):(W.v+=Ce(a().rail-W.v,-C*4,C*1.5),W.s+=W.v*C),(W.v||W.dirty!==!1)&&(q(W),W.dirty=W.v>0),W.burning&&Math.random()<C*16&&(o.set(we(-1,1),3.2,we(-4,4)).applyQuaternion(W.q).add(W.p),n.puff(o,u.set(0,we(3,6),0).addScaledVector(W.v2,.7),1.6,4.5,we(.35,.6),{kind:1,a:1,drag:.3}),Math.random()<.4&&n.puff(o,u.set(1,6,0).addScaledVector(W.v2,.5),2,12,3.5,{a:.55})),W.k==="flak"&&j(W,C,V)}if(K&&k(K)){if(o.set(0,5.2,-9.9).applyQuaternion(K.q).add(K.p),!x&&(x=n.trail({w0:2.6,w1:50,life:28,a:1,c:[.04,.04,.043],gap:13}),x))for(let W=30;W>0;W--){let he=W*13/Math.max(K.v,5);p.spot(K.s+9.9-W*13,u),u.y+=7+he*4.6,n.lay(x,u),x.k[0].t=he}if(x){for(let W of x.k)W.p.y+=C*4.6,W.p.x+=C*.8;u.copy(o).y+=2+Math.sin(e.t*9)*.25,n.lay(x,u,.85+.15*Math.sin(e.t*9))}if((A-=C)<0){A=.22,n.puff(o,u.set(we(-1,1),11,we(-1,1)).addScaledVector(K.v2,.8),.9,we(6,9),1.9,{c:[.16,.16,.165],a:.6,drag:1.2});for(let W of[-1,1])Math.random()<.5&&n.puff(o.set(W*1.9,.9,-8).applyQuaternion(K.q).add(K.p),u.set(W*5,.8,0).applyQuaternion(K.q).addScaledVector(K.v2,.9),.5,3,.8,{c:[.7,.72,.74],a:.4,drag:1.6})}e.togo=Math.max(0,p.end-K.s)}if(e.mode==="fly"&&!e.closing&&(!T&&!e.stopped&&e.togo<Cc/2&&(T=!0,Ve.say("t_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05EA\u05D7\u05E0\u05D4",1.8)),!S&&!e.stopped&&e.togo<1300&&(S=!0,Ve.say("t_near",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DB\u05DE\u05E2\u05D8 \u05D1\u05EA\u05D7\u05E0\u05D4!",2.2,"#ff9a7a"),Ve.whistle?.(u.copy(K.p).sub(t.p))),!e.stopped&&e.togo<=5?(Ve.say("t_lose",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D2\u05D9\u05E2\u05D4 \u05DC\u05EA\u05D7\u05E0\u05D4",3,"#ff9a7a"),i.finish(!1)):e.left<=0&&i.finish(!0)),V&&N<0){for(let W of X.cars)if(k(W)&&(u.copy(t.p).sub(W.p),u.y<17&&Math.hypot(u.x,u.z)<12)){N=9,e.score+=300,e.shake=Math.max(e.shake,.35),s.pulse(.8,180),s.shout("\u05DE\u05E2\u05D1\u05E8 \u05E0\u05DE\u05D5\u05DA! +300",1.2,"#7dffb0");break}}for(let W of E){if(W.t+=C,W.rest)continue;W.v.y-=9.8*1.3*C,W.p.addScaledVector(W.v,C),W.q.premultiply(y.setFromAxisAngle(W.ax,W.w*C));let he=r.h(W.p.x,W.p.z)+W.h;W.p.y<he?(W.p.y=he,W.v.y<-5?(n.puff(W.p,ue(0,6,0),5,17,2.6,{c:[.24,.19,.14],a:.55}),W.v.y*=-.22,W.w*=.5):(W.v.y=0,W.w*=Math.exp(-C*5)),W.v.x*=Math.exp(-C*2.4),W.v.z*=Math.exp(-C*2.4),W.v.lengthSq()<.4&&W.t>2&&(W.rest=!0)):Math.random()<C*14&&n.puff(W.p,u.copy(W.v).multiplyScalar(.6),1.4,5,.5,{kind:1,a:.9})}},draw(C){if(p){if(p.begin(),M.begin(),X.cars.length)for(let V of X.cars){if(!k(V))continue;M.put(V.k,V.p,V.q,C,V),V.k==="flat"&&M.put("tiger",u.set(0,1.55,0).applyQuaternion(V.q).add(V.p),V.q,C,V),V.k==="flak"&&M.put("gun",u.set(0,1.5,0).applyQuaternion(V.q).add(V.p),V.aimq,C,V);let K=Math.atan2(V.fw.x,V.fw.z);v.copy(V.p),v.y-=.18,v.x+=1.6,v.z-=1.15,p.shadow(v,K,3.3,F(V)+.3,.62)}for(let V of E)M.put(V.k,V.p,V.q,C,{soot:1})}},last(){M?.end()},hide(){M&&(M.begin(),M.end())}},j=(C,V,K)=>{u.copy(t.p).sub(C.p);let W=u.length(),he=Math.atan2(-u.x,-u.z);if(y.setFromAxisAngle(Bh,he),C.aimq.slerp(y,Xt(V,3.2)),C.gun-=V,C.flash>0&&(C.gun=Math.max(C.gun,1.6),C.burst=0),!K||e.calm>0||W>950||W<90||C.gun>0)return;if(!C.burst){if(e.guns>=(e.level>1?2:1)||e.rest>0)return;C.burst=Math.round(we(8,13))}e.guns++,C.gun=.075,--C.burst<=0&&(C.burst=0,C.gun=we(3,6),e.rest=[2.2,1.5,.8][e.level]);let Ee=C.burst%2?1:-1;if(g.set(Ee*.62,3.9+(C.burst%4>1?.4:0),-2.2).applyQuaternion(C.aimq).add(C.p),h(g,C.v2,640,a().aim*1.5,.55,"flak"),C.burst===1&&W<800&&t.p.y-C.p.y>90){o.copy(t.p).addScaledVector(t.vel,1.1).add(v.randomDirection().multiplyScalar(75));let ce=o.clone();c(.8,()=>n.flak(ce))}};return X}var Gt=ue(0,1,0),ir=Math.PI/180,Pc=2250,vs=18370,nl=ue(12442,0,13517).normalize(),kt=nl.clone(),Ci=ue(),xs=new bt,Gh=830,Yr=i=>{kt.copy(i),Ci.crossVectors(kt,Gt).normalize(),xs.setFromAxisAngle(Gt,Math.atan2(-kt.x,-kt.z))};Yr(nl);var _s=[{name:"\u05E7\u05DC",n:6,waves:4,pair:1,aim:3.4,hurt:.55,lives:4,help:5,need:[44,12],slow:66,cars:"LFBTPBBFPT",rail:15,tough:.75},{name:"\u05E8\u05D2\u05D9\u05DC",n:8,waves:4,pair:2,aim:2.5,hurt:.9,lives:3,help:4,need:[58,16],slow:72,cars:"LFBTPBFPBTBPBF",rail:17,tough:1},{name:"\u05E7\u05E9\u05D4",n:9,waves:5,pair:2,aim:2.1,hurt:1,lives:3,help:2.8,need:[76,21],slow:77,cars:"LFBTPBFPBTPFBBTPF",rail:20,tough:1.25}],qg=[[0,0,0],[-42,-5,36],[42,6,40],[-96,14,84],[96,-12,78],[-140,9,126],[140,-6,122],[-54,22,118],[54,-20,124]];function Wh(i,e,t,n){let s=ue(),r=ue(),a=ue(),l=ue(),c=new bt,h=new bt,d=new lt,u={p:ue(),q:xs.clone(),v:130,vel:ue(),roll:0,pit:0,yaw:0,thr:.75,pull:1,bank:0},o={mission:1,mode:"menu",kind:"p51",level:1,t:0,hull:100,heat:0,jam:0,rockets:6,lives:3,kills:0,down:0,left:0,togo:vs,foes:[],score:0,shots:0,hits:0,mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,calm:0},g=[],v=[],y=[],m=[],p=[],M=0,E=0,x=0,T=0,S=0,f=ue(),A=[],N,P,G=0,k=0,F=null,q=()=>o.mission===2,X=()=>_s[o.level],j=()=>Mt[o.kind],C=(_,I)=>A.push([_,I]),V=(_,I)=>I.set(0,0,-1).applyQuaternion(_),K=()=>{g=[],v=[],o.stopped=!1,m=[],p.length=0,A=[],t.clear(),F=null,o.tips=null,o.slow=0,o.run=0,o.lastKill=-99,o.lever=0,Object.assign(o,{falling:0,rest:4,foes:[],mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,heat:0,jam:0})},W=(_=1e3)=>{q()?(Yr(Q.dir(s)),f.copy((Q.nearest(u.p)?.f||Q.head).p),u.p.copy(f).addScaledVector(kt,-1250).addScaledVector(Ci,-620).addScaledVector(Gt,250)):u.p.copy(f).addScaledVector(kt,-_).addScaledVector(Gt,95),u.q.copy(xs),q()&&(d.lookAt(u.p,s.copy(f).add(ue(0,30,0)),Gt),u.q.setFromRotationMatrix(d)),u.v=150,u.roll=u.pit=u.yaw=0,o.hull=j().hull,o.rockets=j().rockets,o.heat=0,o.calm=3,F&&(t.drop(F),F=null)},he=_=>{let I=_>2&&_<7?"ju":"he",O=qg[_];return{k:I,big:!0,slot:O,p:ue(),v:ue(),q:xs.clone(),qi:new bt,hp:{body:120,e0:27,e1:27,w0:62,w1:62},dead:[!1,!1],burn:[0,0],soot:0,flash:0,broken:0,seed:we(0,9),gun:we(1,4),trails:[null,null],state:"fly"}},Ee=(_,I)=>({k:_,big:!1,p:ue().copy(u.p).setY(Math.max(u.p.y,i.h(u.p.x,u.p.z)+260)).addScaledVector(kt,1500+I*120).addScaledVector(Ci,(I?1:-1)*190).addScaledVector(Gt,130),v:kt.clone().multiplyScalar(-1),sp:150,q:new bt().setFromAxisAngle(Gt,Math.atan2(kt.x,kt.z)),qi:new bt,hp:{body:Mt[_].hp,wing:20},dead:[!1],burn:[0],soot:0,flash:0,broken:0,seed:we(0,9),gun:0,trails:[null],state:"come",st:0,side:I?1:-1,bank:0}),ce=()=>{if(K(),Q.R?.show(q()),q())return J();Yr(nl),Q.hide(),T=0,S=6,N=P=!1,k=0,f.copy(Ai).addScaledVector(kt,-vs).setY(Pc),Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,togo:vs,lives:X().lives,won:!1,planes:1}),o.foes=Array.from({length:X().n},(_,I)=>he(I)),o.left=o.all=X().n,W(),st(),et.n=0,C(1.2,()=>{Ve.say("start",!0),n.shout("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05EA \u05DB\u05D5\u05DC\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D2\u05E9\u05E8!",3.6)})},J=()=>{T=0,S=24,Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:X().lives,won:!1,planes:1}),o.foes=[...Q.start()],o.left=o.all=o.foes.length,W(),o.calm=5,st(),et.n=0,C(1.2,()=>{Ve.say("t_start",!0),n.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05D5\u05EA\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05EA\u05D7\u05E0\u05D4!",3.6),Ve.whistle?.(s.copy(Q.head.p).sub(u.p))})},Z=()=>{K(),Q.R?.show(!1),Q.hide(),Yr(nl),f.copy(Ai).addScaledVector(kt,-vs).setY(Pc),o.mode="menu",W(1500)},ne=()=>{let _=["kill1","kill2","kill3"][k++%3];Ve.say(_)},Se=(_,I)=>{if(!(_.state==="fall"||_.state==="gone")){if(_.how=I,o.down+=_.big?1:0,o.kills++,o.run=o.t-(o.lastKill??-99)<11?(o.run||1)+1:1,o.lastKill=o.t,o.score+=(_.big?1e3:600)*o.run,Ve.down(),o.left===1&&_.big?o.slow=1.5:_.p.distanceTo(u.p)<320&&I!=="fall"&&(o.slow=Math.max(o.slow||0,.5)),_.big?(o.left--,n.shout(o.left?`\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC! \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.left}`:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5!",2.2,"#ffd45e"),o.left===1?Ve.say("last",!0):o.left&&(I==="wing"?Ve.say("wing"):ne())):(n.shout("\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.6,"#ffd45e"),Ve.say("fighter")),o.run>1&&o.left&&C(.75,()=>n.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][o.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.3,"#ff8a4a")),n.pulse(.7,120),I==="blow"){t.boom(_.p,_.v2||_.v,_.big?2.1:1.1),Ve.boom(s.copy(_.p).sub(u.p),_.big?1.5:1),ie(_.p,_.big?260:140);for(let O of[1,2])m.push(B(_,O,26));if(_.state="gone",_.big)for(let O of o.foes)O!==_&&O.big&&O.state==="fly"&&O.p.distanceTo(_.p)<34&&fe(O,"body",16,O.p);_.trails.forEach(O=>t.drop(O));return}if(_.state="fall",_.ft=0,_.big)for(let O=0,ee=2+Math.floor(we(0,3));O<ee;O++)C(.7+O*.55+we(0,.4),()=>{_.state==="fall"&&t.jump(l.set(0,-1.5,1).applyQuaternion(_.q).add(_.p),_.vel)});if(_.spin=ue(we(-.25,-.12),we(-.2,.2),we(.3,.9)*(Math.random()<.5?-1:1)),I==="wing"){let O=_.broken===1?1:2;m.push(B(_,O,9)),_.spin.z=(O===1?1:-1)*we(2.2,3.4),_.spin.x=-.35,t.boom(a.set((O===1?-1:1)*Mt[_.k].span*.45,0,Mt[_.k].eng[0][2]+2).applyQuaternion(_.q).add(_.p),_.v2||_.v,.75),Ve.boom(s.copy(_.p).sub(u.p),.9)}_.vel=(_.v2||_.v).clone(),_.trails[0]||(_.trails[0]=t.trail({w0:_.big?1.3:.8,w1:_.big?17:10,life:13,a:.85}))}},B=(_,I,O)=>({k:_.k,p:_.p.clone(),q:_.q.clone(),v:(_.v2||_.v).clone().multiplyScalar(.75).add(ue((I===1?-1:1)*O,we(4,12),0).applyQuaternion(_.q)),a:ue().randomDirection(),w:we(2,5),only:I,t:9}),ie=(_,I)=>{let O=Ce(1-_.distanceTo(u.p)/I);o.shake=Math.max(o.shake,O),o.flash=Math.max(o.flash,O*1.4),O>.1&&n.pulse(O,200)},fe=(_,I,O,ee)=>{if(_.car)return Q.hurt(_,O,ee);if(_.flash=.5,_.state==="fall"){_.extra=(_.extra||0)+O,_.extra>(_.big?22:8)&&_.ft>.5&&(t.boom(_.p,_.vel,_.big?1.8:1),Ve.boom(s.copy(_.p).sub(u.p),1.2),ie(_.p,200),o.score+=200,_.trails.forEach(R=>t.drop(R)),_.state="gone");return}let _e=O/X().need[_.big?0:1];if(_.wound=(_.wound||0)+_e,_.last=I,_.big){let R=I==="e1"||I==="w1"?1:I==="e0"||I==="w0"||Math.random()<.5?0:1;I[0]==="e"&&(_.eng=(_.eng||0)+_e),!_.trails[R]&&_.wound>.22&&!_.trails[1-R]&&(_.trails[R]=t.trail({w0:.7,w1:8,life:7,a:.55,c:[.3,.3,.3]})),!_.burn[0]&&!_.burn[1]&&(_.eng>.22||_.wound>.55)&&(_.dead[R]=!0,_.burn[R]=.01,_.soot=1,o.score+=150,t.boom(a.set(...Mt[_.k].eng[R]).applyQuaternion(_.q).add(_.p),_.v2,.42),Ve.boom(s.copy(_.p).sub(u.p),.55),t.drop(_.trails[R]),_.trails[R]=t.trail({w0:1,w1:13,life:10,a:.8}))}else!_.trails[0]&&_.wound>.3&&(_.trails[0]=t.trail({w0:.5,w1:6,life:5,a:.6,c:[.2,.2,.2]}),_.soot=.5);_.wound>=1&&Ae(_)},Ae=_=>{let I=_.last||"body";I[0]==="w"||Math.random()<.2?(_.broken=I==="w0"?1:I==="w1"?2:Math.random()<.5?1:2,Se(_,"wing")):Se(_,I==="body"&&Math.random()<.65?"blow":"fall")},Fe=(_,I,O,ee)=>{s.copy(I).sub(_.p);let _e=Mt[_.k].span+4+ee;r.copy(O).sub(I);let R=r.length(),L=Ce(-s.dot(r)/(R*R));if(a.copy(s).addScaledVector(r,L).lengthSq()>_e*_e)return null;s.applyQuaternion(_.qi),r.applyQuaternion(_.qi);let te=null,se=2;for(let ve of Mt[_.k].hits){let xe=0,Te=1;for(let ge=0;ge<3;ge++){let Xe=s.getComponent(ge)-ve[ge],qe=r.getComponent(ge),De=ve[ge+3]+ee;if(Math.abs(qe)<1e-6){Math.abs(Xe)>De&&(xe=9);continue}let rt=(-De-Xe)/qe,ht=(De-Xe)/qe;rt>ht&&([rt,ht]=[ht,rt]),xe=Math.max(xe,rt),Te=Math.min(Te,ht)}xe<=Te&&xe<se&&!(ve[6]==="w0"&&_.broken===1)&&!(ve[6]==="w1"&&_.broken===2)&&(se=xe,te=ve[6])}return te&&[te,se]},re=(_,I,O="")=>{o.calm>0||o.mode!=="fly"||o.falling||o.immune||(o.hull-=_*X().hurt,(o.by??={})[O]=(o.by[O]||0)+_*X().hurt,o.hurt=1,o.from=I,o.shake=Math.max(o.shake,.28),Ve.clang(.6+_*.1),n.pulse(.8,70),Math.random()<.35&&n.hole(),o.hull<j().hull*.35&&!o.warned?(o.warned=!0,Ve.say("smoke",!0),n.shout("\u05D4\u05DE\u05D8\u05D5\u05E1 \u05E2\u05E9\u05DF! \u05DC\u05D4\u05EA\u05E8\u05D7\u05E7 \u05E8\u05D2\u05E2",2,"#ff9a7a")):o.hull<j().hull*.8&&!o.told&&(o.told=!0,Ve.say(q()?"t_hurt":"hurt")),o.hull<=0&&de())},de=()=>{o.falling=.01,Ve.say("down",!0),n.shout("\u05E0\u05E4\u05D2\u05E2\u05EA!",2,"#ff8a6a"),t.boom(s.copy(u.p).addScaledVector(V(u.q,r),9).add(ue(0,-2,0)),u.vel,.6),Ve.boom(ue(0,-2,-9),1.2),o.shake=1},Ne=()=>{if(o.falling=0,o.lives--,o.warned=o.told=!1,n.whole(),o.lives<=0){le(!1,"\u05D0\u05D6\u05DC\u05D5 \u05D4\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD"),o.dark=1,W(1800);return}W(850),o.dark=1,o.calm=5,Ve.say("again",!0),n.shout(`\u05DE\u05D8\u05D5\u05E1 \u05D7\u05D3\u05E9. \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.lives}`,2.4)},le=(_,I="")=>{if(o.mode==="end"||o.closing)return;o.closing=!0,o.won=_,o.why=I;let O=()=>{o.closing=!1,o.mode="end",_&&(o.score+=Math.round(o.togo/1e3)*250+o.lives*500);let ee="air-best-"+(q()?"t":"")+o.level;o.best=+(localStorage.getItem(ee)||0),o.record=o.score>o.best,o.record&&localStorage.setItem(ee,o.best=o.score),n.end()};_?(Ve.say(q()?"t_win":"win",!0),C(5,O)):C(I?1.2:7,O)},Me=()=>{o.bombed=!0,Ve.say("lose",!0),n.shout("\u05D4\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8",3,"#ff9a7a");let _=o.left;for(let I=0;I<4+_*3;I++)C(2.2+I*.28+we(0,.2),()=>{let O=Ai.clone().add(ue(we(-190,190),0,we(-190,190)));O.y=i.h(O.x,O.z)+6,t.boom(O,ue(),3.4),Ve.boom(s.copy(O).sub(u.p),1.6),I%3===0&&p.push({p:O,t:50,n:0,k:2.4})});le(!1)},Oe=(_,I)=>{let O=_.slot,ee=o.t*.5+_.seed;r.copy(f).addScaledVector(Ci,O[0]+Math.sin(ee*.9)*2.5).addScaledVector(Gt,O[1]+Math.sin(ee*1.3)*2).addScaledVector(kt,-O[2]),_.v2===void 0&&(_.p.copy(r),_.v2=ue(),_.lag=0);let _e=(_.burn[0]>0)+(_.burn[1]>0);if(_.lag+=_e*I*5,r.addScaledVector(kt,-_.lag).addScaledVector(Gt,-_.lag*.5),_.v2.copy(r).sub(_.p).divideScalar(Math.max(I,.001)).clampLength(0,130),_.p.copy(r),c.setFromAxisAngle(s.set(0,0,1),Math.sin(ee*.7)*.035+(_.burn[0]>0?.13:0)-(_.burn[1]>0?.13:0)),_.q.copy(xs).multiply(c),_.qi.copy(_.q).invert(),_.trails.forEach((L,te)=>{L&&!_.burn[te]&&t.lay(L,a.set(...Mt[_.k].eng[te]).applyQuaternion(_.q).add(_.p))}),_.burn.forEach((L,te)=>{if(!L||_.state!=="fly")return;_.burn[te]+=I;let se=Mt[_.k].eng[te];a.set(...se).applyQuaternion(_.q).add(_.p),He(a,_.v2,2.5,I),He(r.copy(a).addScaledVector(_.v2,-.035),_.v2,3.1,I),t.lay(_.trails[te],a),_.wound+=I*.06,_.wound>=1&&_.state==="fly"&&(_.last=te?"w1":"w0",Ae(_))}),_.state!=="fly"||o.mode!=="fly"||o.falling)return;let R=_.p.distanceTo(u.p);if(_.gun-=I,_.flash>0&&(_.gun=Math.max(_.gun,2.2),_.burst=0),_.gun<0&&R<430&&(_.burst||o.guns<(o.level>1?2:1)&&o.rest<0)){o.guns++,_.burst=_.burst||Math.round(we(5,9)),_.gun=.1,--_.burst<=0&&(_.burst=0,_.gun=we(4,8),o.rest=[2.6,1.7,.9][o.level]);let L=u.p.y>_.p.y,te=Mt[_.k].guns[L?0:1];a.set(...te).applyQuaternion(_.q).add(_.p),Ge(a,_.v2,720,X().aim*1.7,.4)}},Ge=(_,I,O,ee,_e,R="gunner")=>{let L=_.distanceTo(u.p),te=L/O;r.copy(u.p).addScaledVector(u.vel,te).addScaledVector(I,-te).sub(_).normalize();let se=ee*ir*vt(1,.62,Ce(o.t/200));r.add(l.randomDirection().multiplyScalar(se*Math.sqrt(Math.random()))).normalize(),g.push({p:_.clone(),o:_.clone(),v:r.clone().multiplyScalar(O).add(I),t:1.15,foe:!0,dmg:_e,by:R}),t.glow(_,2.2,[1,.75,.4],.7,.05)},He=(_,I,O,ee)=>{Math.random()<ee*34&&t.puff(_,s.copy(I).multiplyScalar(.82),O*.9,O*2.6,we(.22,.4),{kind:1,a:1,drag:.3})},Be=ue(),tt=ue(),xt=ue(),z=(_,I)=>{_.st+=I;let O=tt.copy(u.p).sub(_.p),ee=O.length(),_e=V(u.q,xt),R=Be,L=150,te=.95,se=-O.dot(_e)/Math.max(ee,1);if(_.state==="come"){R.copy(O).addScaledVector(u.vel,ee/700*.4).addScaledVector(Gt,ee<420?26:0).addScaledVector(Ci,ee<420?_.side*24:0).normalize(),L=135;let Te=_.v.dot(O)/ee;if(_.gun-=I,ee<720&&ee>110&&Te>.985&&_.gun<0&&o.mode==="fly"&&!o.falling){_.gun=.075;for(let ge of[-1,1])Ge(r.set(ge*1.8,0,-3).applyQuaternion(_.q).add(_.p).clone(),s.copy(_.v).multiplyScalar(_.sp),780,X().aim*1.05,1.1,"fighter")}(ee<120||se<0||_.st>16)&&(_.state="over",_.st=0,ee<220&&Ve.pass(s.copy(_.p).sub(u.p)))}else if(_.state==="over"){R.copy(u.p).addScaledVector(_e,380).addScaledVector(r.set(1,0,0).applyQuaternion(u.q),_.side*90).addScaledVector(Gt,25).sub(_.p);let Te=R.length();R.divideScalar(Te),L=u.v+Ce(Te*.2,20,95),te=2.3,se>.86&&ee>190&&_.st>1.5&&(_.state="tease",_.st=0),_.st>3&&se<-.2&&!o.six&&(o.six=1,Ve.say("six"))}else if(_.state==="tease"){let Te=_.st*1.15+_.seed;R.copy(_e).setY(Ce(_e.y,-.35,.35)),R.addScaledVector(r.set(1,0,0).applyQuaternion(u.q).setY(0),Math.sin(Te)*(.34+o.level*.08)).addScaledVector(Gt,Math.sin(Te*.73)*.26),r.copy(u.p).addScaledVector(_e,175).sub(_.p),R.addScaledVector(r,.0022).normalize(),L=u.v+Ce((175-ee)*.3,-28,60),te=1.05,_.st>11+_.seed*.5&&(_.state="away",_.st=0)}else R.copy(kt).lerp(_e,.5).addScaledVector(Gt,.34).addScaledVector(Ci,_.side*.3).normalize(),L=u.v+85,te=1.1,(ee>1e3||_.st>11)&&(_.state="come",_.st=0);_.p.y-i.h(_.p.x,_.p.z)<(q()?120:350)&&(R.y=Math.max(R.y,.35),R.normalize()),_.sp+=Ce(L-_.sp,-45*I,60*I);let xe=_.v.angleTo(R);if(xe>1e-4){r.crossVectors(_.v,R),r.lengthSq()<1e-8&&r.copy(Gt),r.normalize();let Te=Math.min(xe,te*I);_.v.applyAxisAngle(r,Te).normalize();let ge=r.dot(Gt);_.bank=vt(_.bank,Ce(ge*Math.min(xe*3,1.3)*1.15,-1.35,1.35),Xt(I,3.4))}_.p.addScaledVector(_.v,_.sp*I),_.v2=(_.v2||ue()).copy(_.v).multiplyScalar(_.sp),d.lookAt(ue(),_.v,Gt),c.setFromRotationMatrix(d).multiply(h.setFromAxisAngle(s.set(0,0,1),_.bank)),_.q.slerp(c,Xt(I,9)),_.qi.copy(_.q).invert(),_.trails[0]&&t.lay(_.trails[0],a.set(...Mt[_.k].eng[0]).applyQuaternion(_.q).add(_.p))},et={p:ue(),v:ue(0,0,-1),v2:ue(),q:xs.clone(),sp:130,bank:0,st:0,to:null,gun:0,got:0,n:0,k:"p51"},st=()=>{et.k=o.kind==="p51"?"spit":"p51",et.p.copy(u.p).addScaledVector(kt,60).addScaledVector(Ci,46),et.v.copy(kt),et.q.copy(xs),et.sp=u.v,et.to=null,et.st=0},Et=_=>{let I=et,O=V(u.q,xt);if(I.st+=_,I.to&&(I.to.state==="gone"||I.to.state==="fall"||I.st>13)&&(I.to=null,I.st=0),!I.to&&I.st>(I.n?15:9)&&o.mode==="fly"&&!o.closing){let se=o.foes.filter(xe=>xe.state!=="fall"&&xe.state!=="gone"&&(!xe.big||o.left>2)&&xe!==o.mark),ve=se.filter(xe=>!xe.big);I.to=ve[0]||se[Math.floor(Math.random()*se.length)]||null,I.st=0,I.n++,I.to&&n.shout(I.to.big?"\u05DE\u05E1\u05E4\u05E8 2 \u05EA\u05D5\u05E7\u05E3 \u05DE\u05E4\u05E6\u05D9\u05E5!":"\u05DE\u05E1\u05E4\u05E8 2 \u05E2\u05DC \u05DE\u05D8\u05D5\u05E1 \u05D4\u05E7\u05E8\u05D1!",1.6,"#a9dcff")}let ee,_e=1.15;if(I.to){let se=I.to,ve=se.p.distanceTo(I.p);Be.copy(se.p).addScaledVector(se.v2||se.v,ve/830).sub(I.p),se.big&&ve<120&&Be.addScaledVector(Gt,70),Be.normalize(),ee=Ce((se.v2||kt).length()+(ve-150)*.3,80,190),ve<520&&ve>90&&I.v.dot(Be)>.992&&(I.gun-=_)<0&&(I.gun=.07,I.side=-(I.side||1),g.push({p:r.set(I.side*2.2,-.4,-2).applyQuaternion(I.q).add(I.p).clone(),o:ue(),v:Be.clone().add(l.randomDirection().multiplyScalar(.012)).normalize().multiplyScalar(830).add(I.v2),t:1.1,n:I.n,mate:!0}),I.n+=2)}else{tt.copy(u.p).addScaledVector(u.vel,.9).addScaledVector(O,34).addScaledVector(r.set(1,0,0).applyQuaternion(u.q).setY(0).normalize(),48).addScaledVector(Gt,5),Be.copy(tt).sub(I.p);let se=Be.length(),ve=Be.dot(O);Be.addScaledVector(O,130).normalize(),ee=Ce(u.v+ve*.35-u.v*.3,60,230),_e=1.6+Ce(se/300),se>2600&&st()}I.p.y-i.h(I.p.x,I.p.z)<(q()?95:260)&&(Be.y=Math.max(Be.y,.3),Be.normalize()),s.copy(I.p).sub(u.p);let L=s.length();L<24&&Be.addScaledVector(s.divideScalar(L||1),1.2).normalize(),I.sp+=Ce(ee-I.sp,-40*_,45*_);let te=I.v.angleTo(Be);te>1e-4&&(r.crossVectors(I.v,Be),r.lengthSq()>1e-9&&(r.normalize(),I.v.applyAxisAngle(r,Math.min(te,_e*_)).normalize(),I.bank=vt(I.bank,Ce(r.dot(Gt)*Math.min(te*3,1.2),-1.2,1.2),Xt(_,2.6)))),I.p.addScaledVector(I.v,I.sp*_),I.v2.copy(I.v).multiplyScalar(I.sp),d.lookAt(s.set(0,0,0),I.v,Gt),c.setFromRotationMatrix(d).multiply(h.setFromAxisAngle(s.set(0,0,1),I.bank)),I.q.slerp(c,Xt(_,7))},ke=(_,I)=>{if(_.ft+=I,_.vel.y-=9.8*I*(_.how==="wing"?1:.72),_.vel.multiplyScalar(Math.exp(-I*.045)),_.p.addScaledVector(_.vel,I),c.setFromAxisAngle(s.set(0,0,1),_.spin.z*I),_.q.multiply(c),d.lookAt(ue(),_.vel,Gt),h.setFromRotationMatrix(d),_.how!=="wing")_.q.slerp(h,I*.35);else{r.copy(_.vel).normalize();let R=V(_.q,s);h.setFromUnitVectors(R,r),_.q.premultiply(c.identity().slerp(h,I*.6))}_.qi.copy(_.q).invert(),_.soot=1;let O=_.big?2.1:1.2,ee=Mt[_.k].eng[_.broken===2&&Mt[_.k].eng[1]?1:0];a.set(...ee).applyQuaternion(_.q).add(_.p),He(a,_.vel,O,I),He(a,_.vel,O,I),t.lay(_.trails[0],a),_.trails[1]&&t.lay(_.trails[1],r.set(...Mt[_.k].eng[1]||ee).applyQuaternion(_.q).add(_.p));let _e=i.h(_.p.x,_.p.z);(_.p.y<_e+3||_.ft>45)&&(_.p.y=_e+4,t.boom(_.p,ue(),_.big?3:1.8),Ve.boom(s.copy(_.p).sub(u.p),1.2),p.push({p:_.p.clone(),t:45,n:0,k:_.big?2:1.2}),_.trails.forEach(R=>t.drop(R)),_.state="gone")},Pt=()=>{let _=null,I=9,O=V(u.q,a).clone();o.mark=null;for(let ee of o.foes){if(ee.state==="fall"||ee.state==="gone")continue;let _e=Mt[ee.k],R=ee.big?[[..._e.mid],...(_e.eng||[]).filter((L,te)=>!ee.dead[te])]:[_e.mid];for(let L of R){let te=l.set(...L).applyQuaternion(ee.q).add(ee.p),se=te.distanceTo(u.p);if(se>1300)continue;let ve=se/Gh;r.copy(te).addScaledVector(ee.v2||ee.v,ve).addScaledVector(u.vel,-ve).sub(u.p);let xe=r.clone().normalize(),Te=xe.angleTo(O),ge=Te/ir+se*.0012+(L===R[0]&&ee.big?.25:0);Te<14*ir&&ge<I+8&&(!_||ge<_.s)&&(_={f:ee,r:se,an:Te,s:ge,dir:xe,at:r.clone(),p:te.clone()})}}return _?(o.mark=_.f,o.lead=_):o.lead=null,_},Qe=(_,I)=>{let O=Pt(),ee=o.jam>0;if(o.firing=I.fire&&!ee&&!o.falling,o.heat=Ce(o.heat+(o.firing?_/7.5:-_/3.2)),o.heat>=1&&(o.jam=1.6,n.shout("\u05D4\u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \u05D4\u05EA\u05D7\u05DE\u05DE\u05D5",1.2,"#ffb08a")),o.jam-=_,M-=_,o.firing){for(o.flash=Math.max(o.flash,.16+Math.random()*.16),o.shake=Math.max(o.shake,.1);M<0;){M+=1/24,E=(E+1)%4;let _e=j().guns[[0,3,1,2][E]],R=s.set(..._e).applyQuaternion(u.q).add(u.p).clone(),L=V(u.q,r).clone(),te=L;if(O&&O.r<1100){let Te=X().help*ir;te=O.an<=Te?O.dir.clone():L.clone().lerp(O.dir,Te/O.an*.9).normalize(),O.an>Te*2.6&&(te=L)}let se=O&&te!==L?O.r:420,xe=u.p.clone().addScaledVector(te,se).sub(R).normalize().add(l.randomDirection().multiplyScalar(.0022)).normalize().multiplyScalar(Gh).add(u.vel);g.push({p:R,o:R.clone(),v:xe,t:1.25,n:o.shots++}),o.kick=1,E%2&&Ve.knock(),t.glow(R.clone().addScaledVector(L,1.2),we(.4,.85),[1,.6,.22],.8,.035),nt(R,L)}n.pulse(.45,24)}else M=Math.max(M,0);if(Ve.guns(o.firing),x-=_,I.rocket&&x<0&&o.rockets>0&&!o.falling){x=q()?.3:.55,o.rockets--,o.rocketed=!0;let _e=o.rockets%2?1:-1,R=s.set(_e*3,-1.3,-1.5).applyQuaternion(u.q).add(u.p).clone();v.push({p:R,v:u.vel.clone().addScaledVector(V(u.q,r),30),t:0,tr:t.trail({w0:.5,w1:5,life:4,a:.6,c:[.7,.7,.68],gap:10}),aim:O&&O.r<1200&&O.an<9*ir?O.f:null}),Ve.rocket(),Math.random()<.3&&Ve.say("rockets"),n.pulse(1,160),o.shake=Math.max(o.shake,.3)}o.rockets<j().rockets&&(o.load=(o.load||0)+_)>(q()?4:14)&&(o.load=0,o.rockets++)},nt=(_,I)=>{let O=t.L[t.L.length-1];O&&O.v.copy(u.vel)},D=(_,I)=>{let O=j(),ee=s.set(1,0,0).applyQuaternion(u.q),_e=ee.y,R=r.set(0,1,0).applyQuaternion(u.q),L=V(u.q,a),te=Math.sqrt(1-Math.min(1,L.y*L.y));u.bank=Math.atan2(-_e,R.y);let se,ve=I.y*O.turn,xe=0;I.free?(se=I.x*O.roll,xe=Math.sin(u.bank)*.28*te):(se=Ce((I.x*1.25-u.bank)*3,-O.roll,O.roll)*oe(te),xe=Math.sin(u.bank)*.62*O.turn*te*Ce(Math.abs(I.x)*1.5+.15),!I.aimed&&Math.abs(I.y)<.06&&te>.3&&!(q()&&L.y<0&&(o.lead||o.t<9)&&u.p.y-i.h(u.p.x,u.p.z)>90)&&(ve=-Math.asin(Ce(L.y,-1,1))*.32)),o.falling&&(se=Math.sin(o.falling*3)*.5,ve=-.22,xe=.05);let Te=u.p.y-i.h(u.p.x,u.p.z);if(o.alt=Te,q()&&!o.falling){let ht=u.p.y+u.vel.y*1.15-i.h(u.p.x+u.vel.x*1.15,u.p.z+u.vel.z*1.15),Wt=Ce((52-Math.min(ht,Te))/34);Wt>0&&L.y<.22&&(ve=Math.max(ve,Wt*1.5*Ce((.22-L.y)*4))),Te<13&&(u.p.y+=13-Te,L.y<0&&(u.pit=Math.max(u.pit,1)),o.shake=Math.max(o.shake,.4),re(_*14,null,"land"))}else if(Te<420&&!o.falling){let ht=Ce((420-Te)/260),Wt=-L.y;Wt>-.2&&(ve=Math.max(ve,ht*(1.1*Ce(Wt*3+.5)))),Te<45&&(u.p.y+=45-Te,re(_*30,null,"land")),(!o.low||o.t-o.low>5)&&Te<300&&(o.low=o.t,n.shout("\u05DC\u05DE\u05E9\u05D5\u05DA \u05DC\u05DE\u05E2\u05DC\u05D4!",1.2,"#ff9a7a"))}o.spin=(o.spin??-9)-_,o.spin>0?(se=o.spinWay*6.283/.95,ve*=.3,o.immune=!0):o.immune=!1;let ge=Xt(_,6.5);u.roll+=(se-u.roll)*ge,u.pit+=(ve-u.pit)*ge,u.yaw+=((I.yaw||0)*.35-u.yaw)*ge,c.setFromAxisAngle(s.set(0,0,1),-u.roll*_),u.q.multiply(c),c.setFromAxisAngle(s.set(1,0,0),u.pit*_),u.q.multiply(c),c.setFromAxisAngle(s.set(0,1,0),-u.yaw*_),u.q.multiply(c),c.setFromAxisAngle(Gt,-xe*_),u.q.premultiply(c).normalize();let Xe=O.max*.8,qe=o.lead;{let ht=1e9,Wt=X().slow;for(let Yi of o.foes)Yi.big&&Yi.state==="fly"&&(ht=Math.min(ht,Yi.p.distanceTo(u.p)));ht<1500&&(Xe=Math.min(Xe,Wt+14+Ce((ht-180)/1300)*75)),qe&&qe.r<900&&qe.an<16*ir&&!o.falling&&(Xe=Ce((qe.f.v2||u.vel).length()+(qe.r-(qe.f.big?125:130))*(qe.f.big?.11:.2),56,O.max))}if(q()&&!o.falling){let ht=ye.nearest(u.p);ht&&(Xe=s.copy(ht.f.p).sub(u.p).dot(V(u.q,r))/ht.r>.3?Ce(82+(ht.r-250)*.075,82,O.max*.82):112)}let De=o.lever||0;De>0&&(Xe=vt(Xe,O.max*1.08,De)),De<0&&(Xe=vt(Xe,50,-De)),I.thr?o.lever=Ce(De+I.thr*_*1.1,-1,1):Math.abs(De)<.12&&(o.lever=0),o.mode!=="fly"&&(Xe=125),u.thr=vt(u.thr,Ce((Xe-48)/(O.max-48)+(Xe-u.v)*.02),Xt(_,3)),u.v+=Ce((Xe-u.v)*.9,-38,28)*_-9.8*L.y*.55*_,u.v=Ce(u.v,48,O.max*1.3),u.vel.copy(V(u.q,a)).multiplyScalar(u.v),u.p.addScaledVector(u.vel,_);let rt=Math.hypot(u.pit,xe)*u.v/9.8+1;u.pull=vt(u.pull,rt,Xt(_,5))},b=(_,I,O)=>{for(let ee=0;ee<I;ee++)t.puff(_,ue(we(-13,13)*O,we(9,34)*O,we(-13,13)*O),2*O,we(8,15)*O,we(1.4,3),{c:[.17,.125,.085],a:.75,drag:1.4})},Q=Vh({G:o,me:u,fx:t,on:n,W:i,L:X,shake:ie,after:C,shoot:(..._)=>Ge(..._),fires:p,finish:(..._)=>le(..._)}),ye=Q,oe=_=>Ce((_-.15)/.4),me={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1};return Z(),{T:Q,G:o,me:u,start:ce,menu:Z,lead:f,H:kt,SIDE:Ci,BRIDGE:Ai,get shots(){return g},kill:Se,hurt:fe,ouch:re,finish:le,spin(_){return o.mode!=="fly"||o.falling||o.spin>-1.2?!1:(o.spin=.95,o.spinWay=_,!0)},update(_,I){o.t+=_,t.begin();for(let R=A.length-1;R>=0;R--)if((A[R][0]-=_)<=0){let L=A.splice(R,1)[0][1];L()}let O=o.mode==="fly"&&!o.falling;O||(I={...me}),o.mode==="menu"&&(f.addScaledVector(kt,0),(u.p.distanceTo(Ai)<5e3||u.p.z>2e3)&&u.p.copy(f).addScaledVector(kt,-1500),I.x=Math.sin(o.t*.16)*.12),D(_,I),o.calm-=_,o.shake=Math.max(0,o.shake-_*2.4),o.bite=Math.max(0,(o.bite||0)-_*7),o.kick=Math.max(0,(o.kick||0)-_*16),o.rough=0;for(let R of o.foes)if(R.state==="fly"||R.state==="tease"){s.copy(R.p).sub(u.p);let L=s.length(),te=s.dot(V(u.q,r))/L,se=R.big?150:90;L<se&&te>.93&&(o.rough=Math.max(o.rough,(1-L/se)*(R.big?1:.6)))}if(o.hurt=Math.max(0,o.hurt-_*1.6),o.flash=Math.max(0,o.flash-_*7),o.dark=Math.max(0,o.dark-_*.9),o.falling&&(o.falling+=_,o.dark=Ce((o.falling-1.7)/.8),o.falling>2.7&&Ne()),q()&&o.mode!=="menu")Yr(Q.dir(s)),Q.update(_,O),f.copy(Q.head.p);else if(o.mode==="fly"||o.mode==="end"){f.addScaledVector(kt,X().slow*_),!o.closing&&o.mode==="fly"&&(o.togo=Math.max(0,vs-f.distanceTo(s.copy(Ai).addScaledVector(kt,-vs).setY(Pc))),o.togo<vs/2&&!N&&(N=!0,Ve.say("half",!0),n.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D2\u05E9\u05E8",1.8)),o.togo<3600&&!P&&(P=!0,Ve.say("near",!0),n.shout("\u05D4\u05DD \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D2\u05E9\u05E8!",2.2,"#ff9a7a")),P&&Math.random()<_*3&&o.togo<3600&&t.flak(s.copy(f).addScaledVector(kt,we(60,300)).addScaledVector(Ci,we(-200,200)).addScaledVector(Gt,we(-90,60)).clone()),o.left>0&&o.togo<300?Me():o.left<=0&&le(!0));let R=o.foes.filter(L=>!L.big&&L.state!=="gone"&&L.state!=="fall").length;if(o.mode==="fly"&&!o.closing&&!R&&T<X().waves-(q()?1:0)&&(S-=_)<0&&o.left>1){let L=T++%2?"bf":"fw";for(let te=0;te<X().pair;te++)o.foes.push(Ee(L,te));S=q()?26:12,Ve.say("bandits",!0),n.shout("\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DC\u05E4\u05E0\u05D9\u05DD!",1.8,"#ff9a7a")}}if(o.mode!=="menu"&&Et(_),O&&!o.closing){for(let R of o.foes)if(R.big&&!R.car&&R.state==="fly"){s.copy(u.p).sub(R.p).applyQuaternion(R.qi);let L=Math.abs(s.z),te=Math.hypot(Math.max(0,Math.abs(s.x)-9),s.y);R.passT=(R.passT||0)-_,L<7&&te<17&&u.v>X().slow+22&&R.passT<0&&(R.passT=12,o.score+=300,o.slow=Math.max(o.slow||0,.45),o.shake=Math.max(o.shake,.35),Ve.pass(r.copy(R.p).sub(u.p)),n.pulse(.8,180),n.shout("\u05DE\u05E2\u05D1\u05E8 \u05E6\u05DE\u05D5\u05D3! +300",1.2,"#7dffb0"))}}o.guns=0,o.rest=(o.rest??0)-_;for(let R of o.foes)R.burst&&o.guns++;for(let R of o.foes)if(R.flash=Math.max(0,R.flash-_*5),R.state!=="gone"&&(R.car||(R.state==="fall"?ke(R,_):R.big?Oe(R,_):z(R,_)),O&&R.state!=="gone"&&R.p.distanceToSquared(u.p)<900)){let L=Fe(R,s.copy(u.p).clone(),r.copy(u.p).addScaledVector(u.vel,_).clone(),1.6);L&&o.calm<0&&(re(34/X().hurt,R.p,"ram"),o.mode==="fly"&&(o.calm=1.2),fe(R,L[0],24,u.p),t.spark(s.copy(u.p).addScaledVector(V(u.q,r),5).clone(),u.vel,8),u.pit+=.5)}o.foes.length>14&&(o.foes=o.foes.filter(R=>R.state!=="gone"||R.big)),o.mode==="fly"?Qe(_,I):(o.firing=!1,o.lead=o.mark=null,Ve.guns(!1)),G-=_;for(let R=g.length-1;R>=0;R--){let L=g[R];L.t-=_,L.o.copy(L.p),L.p.addScaledVector(L.v,_);let te=L.t<0;if(L.foe){s.copy(L.p).sub(L.o);let se=s.length(),ve=Ce(r.copy(u.p).sub(L.o).dot(s)/(se*se)),xe=r.copy(L.o).addScaledVector(s,ve).distanceTo(u.p);xe<2.3&&O?(re(L.dmg*we(2.2,4),L.o.clone().addScaledVector(L.v,-1),L.by),t.spark(s.copy(u.p).addScaledVector(V(u.q,r),3).add(ue(we(-2,2),-.7,0).applyQuaternion(u.q)).clone(),u.vel,3),te=!0):xe<9&&!L.near&&(L.near=!0,Math.random()<.5&&Ve.whizz(r.sub(u.p)))}else for(let se of o.foes){if(se.state==="gone")continue;let ve=Fe(se,L.o,L.p,se.big?1.1:1.9);if(ve&&L.mate){t.spark(l.copy(L.p).clone(),se.v2||se.vel||se.v,1),(!se.big||o.left>1)&&fe(se,ve[0],se.big?.5:.9,L.p),te=!0;break}if(ve){let xe=l.copy(L.o).lerp(L.p,Math.min(1,ve[1])).clone();t.spark(xe,se.v2||se.vel||se.v,2),o.bite=1,G<0&&(G=.075,Ve.bite(),Ve.hit(s.copy(xe).sub(u.p))),Math.random()<.16&&t.chunk(xe,se.v2||se.vel||se.v,1,.5,12),o.hits++,o.score+=5,fe(se,ve[0],1,xe),te=!0;break}}if(te){g.splice(R,1);continue}if(q()&&!L.foe&&L.p.y<i.h(L.p.x,L.p.z)){L.p.y=i.h(L.p.x,L.p.z)+.5,L.n%2?t.puff(L.p,ue(we(-2,2),we(5,11),we(-2,2)),.5,we(2.5,4.5),we(.5,.9),{c:[.24,.19,.13],a:.6,drag:1.5}):t.glow(L.p,1.6,[1,.7,.35],.7,.05),g.splice(R,1);continue}(L.foe||L.n%2===0)&&t.tracer(L.p,L.v,L.foe?.026:.022,L.foe?[.55,1,.45]:[1,.42,.1],L.foe?1.1:1)}for(let R=v.length-1;R>=0;R--){let L=v[R];L.t+=_;let te=L.v.length(),se=L.aim;se&&se.state!=="gone"&&se.state!=="fall"&&(s.copy(se.p).addScaledVector(se.v2||se.v,se.p.distanceTo(L.p)/620).sub(L.p).normalize(),L.v.normalize().lerp(s,Xt(_,2.6)).normalize().multiplyScalar(te)),L.v.addScaledVector(r.copy(L.v).normalize(),(te<560?420:0)*_);let ve=L.p.clone();L.p.addScaledVector(L.v,_),t.lay(L.tr,L.p),t.puff(L.p,s.copy(L.v).multiplyScalar(.9),.6,1.1,.08,{kind:3,c:[1,.7,.35],a:.9});let xe=L.t>3.2||L.p.y<i.h(L.p.x,L.p.z);for(let Te of o.foes)if(Te.state!=="gone"&&Fe(Te,ve,L.p,Te.car?1.2:5)){xe=!0;break}if(xe&&q()&&L.p.y<i.h(L.p.x,L.p.z)+4&&(L.p.y=i.h(L.p.x,L.p.z)+2,Q.R.hole(L.p,7),b(L.p,11,.8)),xe){t.boom(L.p,s.copy(L.v).multiplyScalar(.12).clone(),q()?1.9:1.25),Ve.boom(s.copy(L.p).sub(u.p),q()?1.5:1.1),ie(L.p,q()?300:150);for(let Te of o.foes){if(Te.state==="gone"||Te.state==="fall")continue;if(Te.car){let Xe=Q.dist(Te,L.p);Xe<15&&Q.hurt(Te,52*(1.15-Xe/15),L.p);continue}let ge=Te.p.distanceTo(L.p);if(ge<26){let Xe=s.copy(L.p).sub(Te.p).applyQuaternion(Te.qi).x;Te.big?(fe(Te,Xe<0?"e0":"e1",30,L.p),Te.state==="fly"&&fe(Te,Xe<0?"w0":"w1",26*(1.35-ge/26),L.p),Te.state==="fly"&&fe(Te,"body",24,L.p)):fe(Te,"body",60,L.p)}}t.drop(L.tr),v.splice(R,1)}}for(let R=m.length-1;R>=0;R--){let L=m[R];L.t-=_,L.v.y-=9.8*_,L.v.multiplyScalar(Math.exp(-_*.35)),L.p.addScaledVector(L.v,_),L.q.premultiply(c.setFromAxisAngle(L.a,L.w*_)),Math.random()<_*20&&He(L.p,L.v,1.2,.1),L.t<0&&m.splice(R,1)}for(let R=p.length-1;R>=0;R--){let L=p[R];L.t-=_,L.n-=_,L.n<0&&(L.n=.75,t.puff(L.p,ue(6,17,3),16*L.k,75*L.k,15,{a:.6,drag:.03,c:[.05,.048,.046],hot:.6})),L.t<0&&p.splice(R,1)}let ee=o.mode==="fly"&&!o.falling&&u.pull>3.1;ee&&!o.tips&&(o.tips=[0,1].map(()=>t.trail({w0:.1,w1:1.1,life:1.5,a:.55,c:[.8,.82,.85],gap:6}))),o.tips&&(o.tips.forEach((R,L)=>{ee?t.lay(R,s.set((L?1:-1)*5.3,-.8,.3).applyQuaternion(u.q).add(u.p),Ce((u.pull-3.1)*.8)):t.drop(R)}),ee||(o.tips=null));let _e=1-o.hull/j().hull;o.mode==="fly"&&_e>.62&&(F||(F=t.trail({w0:1,w1:8,life:5,a:.5})),t.lay(F,s.set(0,-.5,4).applyQuaternion(u.q).add(u.p)),Math.random()<_*22&&t.puff(s.set(we(-.4,.4),-.75,-3).applyQuaternion(u.q).add(u.p),r.copy(u.vel).multiplyScalar(.86),.5,1.8,.4,{a:.3*_e,drag:0})),o.mode==="fly"&&(o.hull=Math.min(j().hull,o.hull+(o.hurt<=0?_*1.1:0)))},mate:et,draw(){o.mode!=="menu"&&e.put(et.k,et.p,et.q,u.p,{}),q()&&o.mode!=="menu"&&(Q.draw(u.p),Q.last());for(let _ of o.foes)_.state!=="gone"&&!_.car&&e.put(_.k,_.p,_.q,u.p,_);for(let _ of m)e.put(_.k,_.p,_.q,u.p,{only:_.only,soot:.7})}}}async function qh(i){let e=Ti("glove"),t=await Mn("glove.webp"),n=e.attributes.position,s=e.attributes.normal,r=n.count,a=.0082,l=[],c=h=>{let d=new Float32Array(r*3),u=ue(),o=-3.4,g=8.1,v=3.15;for(let y=0;y<r;y++){let m=n.getX(y),p=n.getY(y),M=n.getZ(y),E=Ce((m-3.1)/1.3)*Ce((p+13)/3)*(p<1.4?1:0)*(p>-13?1:0);if(m>3.6+Math.max(0,(p+4)*.12)&&p<1.5&&p>-12.5&&h>0){let T=1.25*h*Ce((m-3.2)/1.6),S=m-3.2,f=M-g+.5,A=Math.cos(T),N=Math.sin(T);m=3.2+S*A-f*N*.4,M=g-.5+S*N+f*A,p=vt(p,p*.55-5.4,h*Ce((m-2.6)/1.4))}else if(p>o){let T=(p-o)*h,S=Math.min(3.3,T/v),f=g+v-M,A=o+Math.sin(S)*f,N=g+v-Math.cos(S)*f;p=h<.02?p:A,M=h<.02?M:N}d[y*3]=m,d[y*3+1]=p-o,d[y*3+2]=M-g-v}return d};for(let h of[!1,!0]){let d=new Ct,u=E=>{if(h)for(let x=0;x<E.length;x+=3)E[x]*=-1;return E},o=u(c(1)),g=u(c(.12));d.setAttribute("position",new Lt(o,3)),d.setAttribute("open",new Lt(g,3)),d.setAttribute("uv",e.attributes.uv);let v=e.index.array.slice();if(h)for(let E=0;E<v.length;E+=3)[v[E],v[E+1]]=[v[E+1],v[E]];d.setIndex(new Lt(v,1));{let E=new Map,x=[],T=new Int32Array(r);for(let P=0;P<r;P++){let G=[n.getX(P),n.getY(P),n.getZ(P)].map(F=>Math.round(F*200)).join(),k=E.get(G);k===void 0&&(E.set(G,k=x.length),x.push(ue())),T[P]=k}let S=ue(),f=ue(),A=ue();for(let P=0;P<v.length;P+=3){S.fromArray(o,v[P]*3),f.fromArray(o,v[P+1]*3).sub(S),A.fromArray(o,v[P+2]*3).sub(S),f.cross(A);for(let G=0;G<3;G++)x[T[v[P+G]]].add(f)}let N=new Float32Array(r*3);for(let P=0;P<r;P++)x[T[P]].clone().normalize().toArray(N,P*3);d.setAttribute("normal",new Lt(N,3))}let y={uH:{value:new lt},uOp:{value:0},uA:{value:t},uM:{value:new lt},u0:{value:ue()},u1:{value:ue()},u2:{value:ue()}},m=new it(d,Tt("varying vec3 vN; varying vec2 vU;",`vec3 p=mix(position,open,uOp)*${a}; vec4 w=uH*vec4(p,1.); vP=(uM*w).xyz; vN=mat3(uM)*mat3(uH)*normal; vU=uv;`,"vec3 t=texture2D(uA,vU).rgb; float l=dot(t,vec3(.3,.5,.2)), w=ns(vec3(vU*23.,1.)); t=mix(vec3(.10,.048,.02),vec3(.27,.145,.065),smoothstep(.0,.55,l+w*.16)); c=lit(vP,normalize(vN),t,.52,vec3(.04),.75,.8);",{vdef:"attribute vec3 open; uniform mat4 uH,uM; uniform float uOp;",def:"uniform sampler2D uA;",u:y}));m.frustumCulled=!1,i.add(m);let p=new as(1,1,1,18,34,!0),M=new it(p,Tt("varying vec3 vN,vO;","float t=position.y+.5, a=atan(position.x,position.z); vec3 A=mix(u0,u1,t), B=mix(u1,u2,t); vec3 q=mix(A,B,t), T=normalize(mix(u1-u0,u2-u1,t)), X=normalize(cross(T,vec3(.01,1.,.02))), Y=cross(X,T); float r=mix(.043,.072,smoothstep(0.,.45,t)); r=mix(r,.086,smoothstep(.6,1.,t)); r*=1.+.055*sin(t*52.+sin(a*2.)*1.6)*(1.-t*.4)+.03*sin(t*31.-a*3.); r=mix(.05,r,smoothstep(0.,.045,t)); vec3 d=X*sin(a)+Y*cos(a); vP=(uM*vec4(q+d*r,1.)).xyz; vN=mat3(uM)*normalize(d-T*.16*cos(t*52.+sin(a*2.)*1.6)); vO=vec3(a,t,0.);","float w=ns(vec3(vO.x*3.,vO.y*26.,1.)), g=ns(vec3(vO.x*30.,vO.y*200.,4.)); vec3 ab=mix(vec3(.075,.036,.018),vec3(.20,.105,.048),w*.7+g*.3); if(vO.y<.13) ab=vec3(.05,.03,.018)*(.6+.8*step(.5,fract(vO.x*14.))); c=lit(vP,normalize(vN),ab,.5,vec3(.04),.7,.75);",{vdef:"uniform vec3 u0,u1,u2; uniform mat4 uM;",u:y,side:It}));M.frustumCulled=!1,i.add(M),l.push({left:h,hand:m,sleeve:M,u:y})}return l}var Ln=(i,e)=>i.font=`${e}px Secular, sans-serif`;function Xh(i){let e=[],t=new sn(2,2);for(let s=0;s<16;s++){let r=new it(t,new Jt({transparent:!0,depthTest:!1,depthWrite:!1,blending:mn,uniforms:{v:{value:1},k:{value:0},col:{value:new mt},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k,a,v; uniform vec3 col; varying vec2 u; float L(float d,float w){ float e=fwidth(d); return smoothstep(w+e,w-e,abs(d)); }
    void main(){ float r=length(u), x=0.; if(k<.5) x=max(L(r-.72,.055),smoothstep(.13,.09,r)); else if(k<1.5){ vec2 q=abs(u); float b=max(q.x,q.y); x=L(b-.86,.035)*step(.52,min(q.x,q.y)); } else if(k<2.5){ vec2 q=vec2(abs(u.x),u.y); float d=max(dot(q-vec2(0.,.8),normalize(vec2(1.,.62))),-(q.y+.55)-0.); float d2=dot(q-vec2(0.,.05),normalize(vec2(1.,.62))); x=smoothstep(.03,-.03,d)*smoothstep(-.03,.03,d2); } else if(k<3.5) x=smoothstep(.5,.4,abs(u.x)+abs(u.y)); else if(k<4.5) x=L(r-.6,.045); else if(k<5.5){ float an=atan(u.x,u.y)/6.2832+.5; x=max(L(r-.9,.05)*step(an,v),L(r-.9,.05)*.22); } else if(k<6.5){ vec2 q=abs(u); x=L(q.x-q.y,.075)*step(.45,q.x)*step(q.x,.95); } else if(k>7.5){ x=max(L(r-.82,.07),max(L(u.x,.045),L(u.y,.045))*step(.32,r)*step(r,.82)); x=max(x,smoothstep(.15,.10,r)); } else x=smoothstep(.09,.0,abs(r-.86))*smoothstep(.45,.15,abs(atan(u.x,u.y))); float s=x; if(s*a<.01) discard; gl_FragColor=vec4(col,s*a); }`}));r.renderOrder=20,r.frustumCulled=!1,r.visible=!1,i.add(r),e.push(r)}let n=0;return{begin(){n=0},put(s,r,a,l,c,h=1,d=0,u=40,o=1){if(n>=e.length)return;let g=e[n++];g.visible=!0,g.position.copy(r).multiplyScalar(u),g.scale.setScalar(a*u),g.quaternion.copy(c),d&&g.rotateZ(d),g.material.uniforms.k.value=s,g.material.uniforms.col.value.set(l),g.material.uniforms.a.value=h,g.material.uniforms.v.value=o},end(){for(let s=n;s<e.length;s++)e[s].visible=!1}}}var fi=1600,ys=1e3,Ms=[2.72,1.7];function Yh(){let i=er(Ms[0],Ms[1],fi),e=[];i.renderOrder=30;let t="menu",n="#26241c",s="#a8260f",r="rgba(38,36,28,.62)",a=(o,g,v,y,m,p=n,M="center")=>{Ln(o,m),o.textAlign=M,o.fillStyle=p,o.fillText(g,v,y)},l=Object.assign(document.createElement("canvas"),{width:fi,height:ys});{let o=l.getContext("2d");o.fillStyle="#3b2c1d",o.beginPath(),o.roundRect(4,4,fi-8,ys-8,34),o.fill(),o.strokeStyle="#1f160d",o.lineWidth=8,o.stroke(),o.save(),o.shadowColor="rgba(0,0,0,.55)",o.shadowBlur=22,o.shadowOffsetY=6;let g=o.createLinearGradient(0,0,fi,ys);g.addColorStop(0,"#e6dabb"),g.addColorStop(.6,"#dccfab"),g.addColorStop(1,"#cdbd93"),o.fillStyle=g,o.fillRect(34,34,fi-68,ys-68),o.restore();for(let y=0;y<5200;y++)o.fillStyle=`rgba(${y%2?"90,70,35":"255,250,230"},${Math.random()*.11})`,o.fillRect(34+Math.random()*(fi-70),34+Math.random()*(ys-70),1+Math.random()*3,1+Math.random()*3);o.strokeStyle="rgba(90,65,30,.13)",o.lineWidth=3;for(let y of[fi/3,fi*2/3])o.beginPath(),o.moveTo(y,34),o.lineTo(y+3,ys-34),o.stroke();let v=o.createLinearGradient(0,0,0,62);v.addColorStop(0,"#c9c6bb"),v.addColorStop(1,"#6f6c62"),o.fillStyle=v,o.beginPath(),o.roundRect(fi/2-150,0,300,46,12),o.fill()}let c=(o,g,v,y,m,p,M,E)=>{e.push([g,v,y,m,p]),o.fillStyle=E?"rgba(255,252,238,.85)":M?"rgba(255,250,232,.6)":"rgba(255,250,232,.26)",o.fillRect(v,y,m,p),o.strokeStyle=E?n:"rgba(38,36,28,.45)",o.lineWidth=E?6:3,o.strokeRect(v,y,m,p),M&&(o.strokeStyle=s,o.lineWidth=8,o.lineJoin="round",o.beginPath(),o.moveTo(v-7,y-4),o.lineTo(v+m+5,y-7),o.lineTo(v+m+7,y+p+5),o.lineTo(v-5,y+p+7),o.lineTo(v-8,y-12),o.stroke(),p>200&&(o.lineWidth=11,o.lineCap="round",o.beginPath(),o.moveTo(v+22,y+36),o.lineTo(v+38,y+54),o.lineTo(v+70,y+14),o.stroke()))},h=(o,g,v,y,m,p,M,E,x)=>{e.push([g,v,y,m,p]),o.save(),o.shadowColor="rgba(0,0,0,.4)",o.shadowBlur=x?20:8,o.shadowOffsetY=5,o.fillStyle=x?"#c93217":s,o.beginPath(),o.roundRect(v,y,m,p,14),o.fill(),o.restore(),o.strokeStyle="rgba(255,240,205,.6)",o.lineWidth=4,o.beginPath(),o.roundRect(v+9,y+9,m-18,p-18,8),o.stroke(),a(o,M,v+m/2,y+p/2+4,E,"#fff4da")},d=(o,g,v,y)=>{o.save(),o.translate(g,v),o.transform(1,-.05,-.2,1,0,0),o.direction="ltr",o.lineJoin="round",Ln(o,y),o.textAlign="right",o.strokeStyle=n,o.lineWidth=y*.17,o.strokeText("Mustang",0,0),o.fillStyle="#f0b429",o.fillText("Mustang",0,0),o.restore(),o.direction="rtl"},u=(o,g,v,y,m,p)=>{o.save(),o.translate(v,y),o.rotate(-.16),o.globalAlpha=.82,Ln(o,m);let M=o.measureText(g).width+m*.9;o.strokeStyle=p,o.lineWidth=m*.09,o.strokeRect(-M/2,-m*.78,M,m*1.5),a(o,g,0,m*.05,m,p),o.restore()};return i.paint=(o,g,v)=>i.draw([t=v.mode,o.kind,o.level,g,v.flip,v.how,o.score,o.mission,v.wait].join(),(y,m,p)=>{e.length=0;let M=o.mission===2;if(y.drawImage(l,0,0),t==="menu"){d(y,m-84,132,104),[["1","\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",832],["2","\u05D4\u05E8\u05DB\u05D1\u05EA",622]].forEach(([E,x,T])=>{c(y,"mission:"+E,T,66,190,78,o.mission===+E,g==="mission:"+E),a(y,x,T+95,107,38)}),a(y,"\u05DE\u05E9\u05D9\u05DE\u05D4 3, \u05D4\u05E2\u05D9\u05E8: \u05D1\u05E7\u05E8\u05D5\u05D1",822,172,25,r);{let E=M?i.map2:i.map;y.save(),y.translate(330,392),y.rotate(-.028),y.shadowColor="rgba(0,0,0,.45)",y.shadowBlur=16,y.shadowOffsetY=6,y.fillStyle="#f7f2e2",y.fillRect(-258,-300,516,600),y.shadowColor="transparent";let x=484;if(E){y.drawImage(E.c,-x/2,-284,x,x);let T=N=>[N[0]/E.N*x-x/2,N[1]/E.N*x-284],S=(N,P,G)=>{Ln(y,34);let k=y.measureText(N).width;y.fillStyle="rgba(247,242,226,.88)",y.fillRect(P-k/2-10,G-24,k+20,46),a(y,N,P,G+2,34,s)},f=T(E.a),A=T(E.b);M?(S("\u05D4\u05E8\u05DB\u05D1\u05EA",f[0]+30,f[1]+52),S("\u05D4\u05EA\u05D7\u05E0\u05D4",A[0]-6,A[1]-62)):(S("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",f[0]+150,f[1]+6),S("\u05D4\u05D2\u05E9\u05E8",A[0]+6,A[1]+62))}a(y,M?"\u05D4\u05DE\u05E1\u05D9\u05DC\u05D4 \u05DC\u05E0\u05D5\u05D9\u05D1\u05D5\u05E8\u05D2, 1944":"\u05D4\u05D3\u05E0\u05D5\u05D1\u05D4, 1944",0,250,36,n),y.restore()}["p51","spit","f6f"].forEach((E,x)=>{let T=Mt[E],S=292,f=m-70-(x+1)*S-x*22,A=200,N=o.kind===E;c(y,"kind:"+E,f,A,S,350,N,g==="kind:"+E),i.pics&&y.drawImage(i.pics[E],f+4,A+6,S-8,(S-8)*380/640),a(y,T.name,f+S/2,A+196,38),[["\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",T.max/190],["\u05D6\u05E8\u05D9\u05D6\u05D5\u05EA",(T.roll/2.25+T.turn/1.12)/2],["\u05D7\u05D5\u05D6\u05E7",T.hull/150]].forEach(([P,G],k)=>{let F=A+240+k*36;a(y,P,f+S-22,F,28,n,"right");for(let q=0;q<5;q++)y.beginPath(),y.arc(f+S-140-q*27,F-1,9,0,7),y.fillStyle=q<Math.round(G*5)?n:"rgba(38,36,28,.18)",y.fill()})}),_s.forEach((E,x)=>{let S=m-70-(x+1)*292-x*22,f=592;c(y,"level:"+x,S,f,292,92,o.level===x,g==="level:"+x),a(y,E.name,S+292-24,f+48,46,n,"right"),a(y,M?`${E.cars.length} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA`:`${E.n} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD`,S+24,f+48,32,r,"left")}),h(y,"go",m-70-920,726,920,122,M&&v.wait?"\u05D4\u05E8\u05DB\u05D1\u05EA \u05D1\u05D3\u05E8\u05DA\u2026":"\u05DC\u05D4\u05DE\u05E8\u05D9\u05D0",78,g==="go"),c(y,"flip",90,726,480,122,!1,g==="flip"),a(y,"\u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D0\u05DC\u05D9\u05DA:",330,768,32,r),a(y,v.flip?"\u05D4\u05D0\u05E3 \u05D9\u05D5\u05E8\u05D3":"\u05D4\u05D0\u05E3 \u05E2\u05D5\u05DC\u05D4",330,814,40),a(y,v.how,m/2,912,34,n)}else{let E=t==="end";d(y,m-80,120,84),a(y,E?"\u05D3\u05D5\u05D7 \u05DE\u05E9\u05D9\u05DE\u05D4":"\u05D4\u05E4\u05E1\u05E7\u05D4",m/2-40,130,88,n),E?(a(y,M?o.won?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4":o.why||`${o.left} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05EA\u05D7\u05E0\u05D4`:o.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5, \u05D4\u05D2\u05E9\u05E8 \u05E0\u05D9\u05E6\u05DC":o.why||`${o.left} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8`,m/2-40,214,44,r),[[M?"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DE\u05D3\u05D5":"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",`${o.all-o.left} \u05DE\u05EA\u05D5\u05DA ${o.all}`],["\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",o.kills-(o.all-o.left)],["\u05E4\u05D2\u05D9\u05E2\u05D5\u05EA",o.shots?Math.round(o.hits/o.shots*100)+"%":"0%"],["\u05E0\u05D9\u05E7\u05D5\u05D3",o.score.toLocaleString("en")],["\u05E9\u05D9\u05D0",o.record?"\u05E9\u05D9\u05D0 \u05D7\u05D3\u05E9!":(o.best||0).toLocaleString("en")]].forEach(([x,T],S)=>{let f=312+S*82;a(y,x,m-190,f,46,n,"right"),a(y,String(T),640,f,50,S===4&&o.record?s:n,"left"),y.strokeStyle="rgba(38,36,28,.3)",y.lineWidth=2,y.beginPath(),y.moveTo(630,f+38),y.lineTo(m-180,f+38),y.stroke()}),u(y,o.won?"\u05D4\u05D5\u05E9\u05DC\u05DE\u05D4":"\u05E0\u05DB\u05E9\u05DC\u05D4",360,470,104,o.won?"#3d6a2c":s)):[...v.help].forEach((x,T)=>{Ln(y,44);let S=y.measureText(x).width;a(y,x,m/2,290+T*84,Math.min(44,44*(m-200)/S))}),h(y,E?"go":"on",m/2+20,760,640,130,E?"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD":"\u05DC\u05D4\u05DE\u05E9\u05D9\u05DA",68,g===(E?"go":"on")),c(y,"menu",m/2-660,760,640,130,!1,g==="menu"),a(y,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",m/2-340,828,56)}}),i.at=(o,g)=>{let v=(o/Ms[0]+.5)*fi,y=(.5-g/Ms[1])*ys;return e.find(([,m,p,M,E])=>v>m&&v<m+M&&y>p&&y<p+E)?.[0]||""},i.hot=e,i.next=(o,g,v)=>{let y=e.find(x=>x[0]===o);if(!y)return e.find(x=>x[0]==="go"||x[0]==="on")?.[0]||"";let m=y[1]+y[3]/2,p=y[2]+y[4]/2,M=o,E=1e9;for(let x of e){if(x===y)continue;let T=x[1]+x[3]/2-m,S=x[2]+x[4]/2-p,f=T*g+S*v,A=Math.abs(T*v)+Math.abs(S*g);if(f<40)continue;let N=f+A*1.6;N<E&&(E=N,M=x[0])}return M},i}var $h=new Float64Array(1),Zh=new Int32Array($h.buffer);function Kh(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let S of n)s+=S.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,l=e*.5,c=Math.pow(10,Math.log10(1/e)),h=l*c,d=new Float64Array(r*s),u=0;for(let S of n){let f=S.itemSize;for(let A=0;A<r;A++)for(let N=0;N<f;N++){let P=Math.trunc(S.getComponent(A,N)*c+h)+0;d[A*s+u+N]=P===P?P:.5}u+=f}let o=1;for(;o<r*2;)o<<=1;let g=o-1,v=new Uint32Array(o).fill(4294967295),y=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),p=new Uint32Array(a),M=0;for(let S=0;S<a;S++){let f=t?t.getX(S):S,A=y[f];if(A===4294967295){let N=f*s,P=-2128831035;for(let k=0;k<s;k++)$h[0]=d[N+k],P^=Zh[0]^Zh[1],P=Math.imul(P,2654435761),P^=P>>>16;P=Math.imul(P,2246822507),P^=P>>>13,P=Math.imul(P,3266489909),P^=P>>>16;let G=P&g;for(;;){let k=v[G];if(k===4294967295){m[M]=f,A=M++,v[G]=f;break}let F=k*s,q=!0;for(let X=0;X<s;X++)if(d[F+X]!==d[N+X]){q=!1;break}if(q){A=y[k];break}G=G+1&g}y[f]=A}p[S]=A}let E=m.subarray(0,M),x=new Map,T=i.clone();for(let S in i.attributes)T.setAttribute(S,Jh(i.attributes[S],E,x));for(let S in i.morphAttributes)T.morphAttributes[S]=i.morphAttributes[S].map(f=>Jh(f,E,x));return T.setIndex(M>65535?new is(p.buffer,1):new ns(p,1)),T}function Jh(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let c=new s.array.constructor(e.length*r);for(let h=0;h<e.length;h++)for(let d=0;d<r;d++)c[h*r+d]=s.array[e[h]*r+d];a=n?new s.constructor(c,r,s.meshPerAttribute):new i.constructor(c,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let l=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return l.name=i.name,n||(l.gpuType=i.gpuType),l}var Lc=i=>282*i+418*i*i*i,Xg=i=>{let e=Ce(i/700,-1,1);for(let t=0;t<7;t++)e-=(Lc(e)-i)/(282+1254*e*e);return e},Ic=(i,e,t)=>{let n=Ce((t-i)/(e-i));return n*n*(3-2*n)},Qh=i=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${i},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`;async function jh(i,e){let t=Yt||Zt,n=await(await js("rail.bin")).arrayBuffer(),s=new DataView(n).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s))),a=4+s,l=re=>{let de=new Int16Array(n,a,re);return a+=re*2,de},c=re=>{let de=new Uint8Array(n,a,re);return a+=re,de},{X0:h,X1:d,PIECES:u}=r,o=Float32Array.from(l(r.line),re=>re/4),g=Float32Array.from(l(r.route*2),re=>re/5),v=l(r.houses*6),y=l(r.trees*2),m=c(r.trees),p=c(r.trees*3),M=(d-h)/u,E=await Promise.all(Array.from({length:u},(re,de)=>Mn(`rail_${de}.webp`,{aniso:t?4:12,size:Zt?[1024,512]:0}))),x=new En;x.visible=!1,i.add(x);let T=(re,de,Ne)=>(re.frustumCulled=!1,re.renderOrder=de,re.box=Ne,x.add(re),re),S=e.h,f=r.line,A=re=>{let de=Ce((re-h)/(d-h)*(f-1),0,f-1.001),Ne=Math.floor(de);return vt(o[Ne],o[Ne+1],de-Ne)},N=Float32Array.from({length:f},(re,de)=>S(h+de/(f-1)*(d-h),o[de])),P=N.map((re,de)=>{let Ne=0,le=0;for(let Me=-18;Me<=18;Me++){let Oe=Math.exp(-Me*Me/120);Ne+=N[Ce(de+Me,0,f-1)]*Oe,le+=Oe}return Ne/le}),G=re=>{let de=Ce((re-h)/(d-h)*(f-1),0,f-1.001),Ne=Math.floor(de);return vt(P[Ne],P[Ne+1],de-Ne)},k=(re,de)=>{let Ne=S(re,de);if(re<h||re>d)return Ne;let le=Math.abs(de-A(re));return le>160?Ne:vt(Ne,G(re),Ic(160,14,le)*Ic(h,h+200,re)*Ic(d,d-200,re))},F=t?34:68,q=t?26:44;E.forEach((re,de)=>{let Ne=[],le=[],Me=[];for(let Ge=0;Ge<=q;Ge++)for(let He=0;He<=F;He++){let Be=h+(de+He/F)*M,tt=Ge/q*2-1,xt=A(Be)+Lc(tt);Ne.push(Be,k(Be,xt),xt),le.push(He/F,Ge/q)}for(let Ge=0;Ge<q;Ge++)for(let He=0;He<F;He++){let Be=Ge*(F+1)+He;Me.push(Be,Be+F+1,Be+1,Be+1,Be+F+1,Be+F+2)}let Oe=new Ct;Oe.setAttribute("position",new ut(Ne,3)),Oe.setAttribute("uv",new ut(le,2)),Oe.setIndex(Me),T(new it(Oe,Tt("varying vec2 vU;","vP=position-uO; vU=uv;",e.skin+(t?" c*=1.+(1.-smoothstep(60.,420.,d))*(ns(vec3(w.xz*2.3,5.))-.5)*.6;":"").concat(t?"":" { float q=1.-smoothstep(60.,420.,d); if(q>0.) c*=1.+q*((ns(vec3(w.xz*2.3,5.))-.5)*.5+(ns(vec3(w.xz*.9,2.))-.5)*.3); }")+` al=smoothstep(1.,.88,abs(vU.y*2.-1.))*smoothstep(${h}.,${h+160}.,w.x)*smoothstep(${d}.,${d-160}.,w.x);`,{blend:mn,write:!0,def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:re},uS:{value:e.shade},uW:{value:0}},vend:Qh("1.012")})),-5,[ue(h+(de+.5)*M,20,A(h+(de+.5)*M)),1e3])});let X=(r.route-1)*10,j=(re,de)=>{let Ne=Ce(re/10,0,r.route-1.001),le=Math.floor(Ne),Me=Ne-le;return de.x=vt(g[le*2],g[le*2+2],Me),de.z=vt(g[le*2+1],g[le*2+3],Me),de.y=G(de.x)+.72,de};{let re=[],de=[],Ne=[],le=[[-4.4,-.5],[-2.5,.42],[2.5,.42],[4.4,-.5]],Me=ue(),Oe=ue();for(let He=0;He<r.route;He++){j(He*10-5,Me),j(He*10+5,Oe);let Be=Oe.x-Me.x,tt=Oe.z-Me.z,xt=Math.hypot(Be,tt)||1;j(He*10,Me);for(let[z,et]of le)re.push(Me.x-tt/xt*z,Me.y-.72+et,Me.z+Be/xt*z),de.push(z,He*10);if(He)for(let z=0;z<3;z++){let et=(He-1)*4+z;Ne.push(et,et+4,et+1,et+1,et+4,et+5)}}let Ge=new Ct;Ge.setAttribute("position",new ut(re,3)),Ge.setAttribute("uv",new ut(de,2)),Ge.setIndex(Ne),T(new it(Ge,Tt("varying vec2 vU;","vP=position-uO; vU=uv;","vec3 w=vP+uO; float d=length(vP), n=ns(w*3.1), n2=ns(w*.35); vec3 t=mix(vec3(.13,.115,.10),vec3(.25,.23,.205),n*.6+n2*.4); float fw=fwidth(vU.y), sl=smoothstep(.0,.06+fw,.21-abs(fract(vU.y/.72)-.5)*.72)*step(abs(vU.x),1.62); sl=mix(sl,.5*step(abs(vU.x),1.62),smoothstep(.25,.8,fw)); t=mix(t,vec3(.085,.062,.045)*(.7+.6*n),sl*.85); t=mix(t,vec3(.07,.055,.045),smoothstep(.5,.0,abs(abs(vU.x)-.9))*.45); float fx=fwidth(vU.x), r=smoothstep(.075+fx,.075-fx*.3,abs(abs(vU.x)-.9))*min(1.,.16/(fx+.001)); vec3 v=normalize(vP), rf=reflect(v,vec3(0.,1.,0.)); c=t*(SC*uSun.y*.62+vec3(.36,.47,.66)*.9); c=mix(c,vec3(.16,.15,.15)*SC*.5+sky(rf)*.55+SC*pow(max(dot(rf,uSun),0.),40.)*.8,r); c=air(c,vP);",{side:It,vend:Qh("1.004")})),-5)}let C=new Map,V=re=>{let de=new Tr(1,re);return de.deleteAttribute("normal"),de.deleteAttribute("uv"),Kh(de,.001)},K=Qs?[V(2),V(1),V(0)]:[V(1),V(0)];for(let re=0;re<r.trees;re++){let de=y[re*2]/5,Ne=y[re*2+1]/5,le=Math.floor((de-h)/380)*2+(Math.abs(Ne-A(de))>260?1:0);(C.get(le)||C.set(le,[]).get(le)).push(re)}let W=Tt("varying vec3 vN,vC,vL; varying float vH;","float id=fract(iT.x*.731+iT.z*.317), dark=dot(iC,vec3(.33)); float cone=step(.66-smoothstep(.34,.2,dark)*.3,id); vec3 p=position; float k=.72+.56*ns(p*2.3+iT.xzy*.7); p*=k; float t=clamp(p.y*.5+.5,0.,1.); vec3 q=mix(vec3(p.x*1.04,p.y*1.12+1.02,p.z*1.04),vec3(p.x*mix(1.0,.16,t),t*3.7,p.z*mix(1.0,.16,t)),cone); vP=vec3(iT.x,iT.y,iT.z)+q*iT.w-uO; vN=normalize(mix(position,vec3(position.x,.45,position.z),cone)); vL=position*2.+id*9.; vH=mix(p.y*.5+.5,t*.8+.2,cone); vec2 su=(iT.xz)/36000.+.5; float sh=texture2D(uS,su).r; vC=pow(iC*(.86+.26*fract(id*7.3)),vec3(2.2))*vec3(1.04,1.,.72)*mix(vec3(.34,.42,.50),vec3(1.95,1.76,1.40),sh);",(t?"float n=smoothstep(.2,.8,ns(vL*3.6)); vec3 N=normalize(normalize(vN)+(n-.5)*.8); float nl=clamp(dot(N,uSun)*.7+.30,0.,1.); c=vC*(.18+1.25*nl)*(.22+.85*clamp(vH,0.,1.))*(.45+.92*n);":"float far=smoothstep(160.,700.,length(vP)); float n=ns(vL*2.4)*.45+ns(vL*6.3)*.35+ns(vL*15.)*.2; n=mix(smoothstep(.22,.78,n),.5,far*.5); vec3 N=normalize(normalize(vN)+(vec3(ns(vL*4.),ns(vL*4.+7.),ns(vL*4.+13.))-.5)*1.3); float nl=clamp(dot(N,uSun)*.7+.30,0.,1.); c=vC*(.16+1.25*nl)*(.22+.85*clamp(vH,0.,1.))*(.38+1.05*n); ")+"c+=vC*pow(max(dot(normalize(vP),uSun),0.),4.)*.5; c=air(c,vP);",{vdef:"attribute vec4 iT; attribute vec3 iC; uniform sampler2D uS; float h2(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); } float ns(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h2(i),h2(i+vec3(1,0,0)),f.x),mix(h2(i+vec3(0,1,0)),h2(i+vec3(1,1,0)),f.x),f.y),mix(mix(h2(i+vec3(0,0,1)),h2(i+vec3(1,0,1)),f.x),mix(h2(i+vec3(0,1,1)),h2(i+vec3(1,1,1)),f.x),f.y),f.z); }",u:{uS:{value:e.shade}}}),he=[];for(let re of C.values()){let de=new Float32Array(re.length*4),Ne=new Uint8Array(re.length*3),le=ue();re.forEach((Ge,He)=>{let Be=y[Ge*2]/5,tt=y[Ge*2+1]/5;de.set([Be,k(Be,tt),tt,m[Ge]/16*(t?1.24:1)],He*4),Ne.set(p.subarray(Ge*3,Ge*3+3),He*3),le.x+=Be/re.length,le.z+=tt/re.length});let Me=new nn(de,4),Oe=new nn(Ne,3,!0);he.push({c:le.setY(20),n:re.length,m:K.map(Ge=>{let He=new Fn;return He.setAttribute("position",Ge.attributes.position),He.setIndex(Ge.index),He.setAttribute("iT",Me),He.setAttribute("iC",Oe),T(new it(He,W),-6)})})}{let re=Array.from({length:u},()=>({p:[],n:[],t:[],k:[],ix:[]})),de=ue(),Ne=ue(),le=ue();for(let Me=0;Me<r.houses;Me++){let[Oe,Ge,He,Be,tt,xt]=[v[Me*6]/5,v[Me*6+1]/5,v[Me*6+2]/20,v[Me*6+3]/20,v[Me*6+4]/1e3,v[Me*6+5]],z=Ce(Math.floor((Oe-h)/M),0,u-1),et=re[z],st=Math.cos(tt),Et=Math.sin(tt),ke=k(Oe,Ge)-.4,Pt=Me*7919%101/101,Qe=He*Be,nt=xt===1?Qe>2500?9:6.5:xt===2?9:Qe<45?2.7:4.3+Pt*1.7,D=xt===1?0:xt===2?Be*.75:Math.min(Qe<45?1.2:6,Be*.42),b=(ee,_e,R)=>[Oe+ee*st-R*Et,ke+_e,Ge+ee*Et+R*st],Q=([ee,,_e])=>[(ee-h)/M-z,(Xg(_e-A(ee))+1)/2],ye=(ee,_e,R)=>{let L=et.p.length/3;de.set(...ee[0]),Ne.set(...ee[1]).sub(de),le.set(...ee[2]).sub(de),Ne.cross(le).normalize(),ee.forEach((te,se)=>{et.p.push(...te),et.n.push(Ne.x,Ne.y,Ne.z),et.t.push(...R?R[se]:Q(te)),et.k.push(_e)});for(let te=1;te+1<ee.length;te++)et.ix.push(L,L+te,L+te+1)},oe=He/2,me=Be/2,_=xt===0?1+Pt*.98:2.05+Pt*.4,I=nt+.4,O=.5;if(ye([b(-oe,0,me),b(oe,0,me),b(oe,I,me),b(-oe,I,me)],_,[[0,0],[He,0],[He,I],[0,I]]),ye([b(oe,0,-me),b(-oe,0,-me),b(-oe,I,-me),b(oe,I,-me)],_,[[0,0],[He,0],[He,I],[0,I]]),D){ye([b(oe,0,me),b(oe,0,-me),b(oe,I,-me),b(oe,I+D,0),b(oe,I,me)],_,[[0,0],[Be,0],[Be,I],[me,I+D],[0,I]]),ye([b(-oe,0,-me),b(-oe,0,me),b(-oe,I,me),b(-oe,I+D,0),b(-oe,I,-me)],_,[[0,0],[Be,0],[Be,I],[me,I+D],[0,I]]);let ee=D/me*O;ye([b(-oe-O,I-ee,me+O),b(oe+O,I-ee,me+O),b(oe+O,I+D,0),b(-oe-O,I+D,0)],0),ye([b(oe+O,I-ee,-me-O),b(-oe-O,I-ee,-me-O),b(-oe-O,I+D,0),b(oe+O,I+D,0)],0)}else ye([b(oe,0,me),b(oe,0,-me),b(oe,I,-me),b(oe,I,me)],_,[[0,0],[Be,0],[Be,I],[0,I]]),ye([b(-oe,0,-me),b(-oe,0,me),b(-oe,I,me),b(-oe,I,-me)],_,[[0,0],[Be,0],[Be,I],[0,I]]),ye([b(-oe,I,me),b(oe,I,me),b(oe,I,-me),b(-oe,I,-me)],0);if(xt===2){let ee=Math.min(3.4,me*.8),_e=27,R=-oe+ee,L=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let te=0;te<4;te++){let[se,ve]=L[te],[xe,Te]=L[(te+1)%4];ye([b(R+se*ee,0,ve*ee),b(R+xe*ee,0,Te*ee),b(R+xe*ee,_e,Te*ee),b(R+se*ee,_e,ve*ee)],2.1,[[0,0],[ee*2,0],[ee*2,_e],[0,_e]]),ye([b(R+se*ee*1.12,_e-.3,ve*ee*1.12),b(R+xe*ee*1.12,_e-.3,Te*ee*1.12),b(R,_e+15,0)],3,[[0,0],[1,0],[.5,1]])}}}re.forEach((Me,Oe)=>{if(!Me.ix.length)return;let Ge=new Ct;Ge.setAttribute("position",new ut(Me.p,3)),Ge.setAttribute("nor",new ut(Me.n,3)),Ge.setAttribute("uv",new ut(Me.t,2)),Ge.setAttribute("k",new ut(Me.k,1)),Ge.setIndex(Me.ix),T(new it(Ge,Tt("varying vec2 vU; varying vec3 vN; varying float vK;","vP=position-uO; vU=uv; vN=nor; vK=k;","vec3 w=vP+uO, n=normalize(vN); float nl=max(dot(n,uSun),0.), sh=texture2D(uS,w.xz/36000.+.5).r; if(vK<.5){ c=texture2D(uA,vU).rgb*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*(.62+.62*nl)*(.86+.28*ns(w*vec3(1.7,5.,1.7))); } else if(vK>2.5){ c=vec3(.10,.115,.12)*(SC*nl*.8*sh+vec3(.36,.47,.66)); } else { float r=fract(vK); vec3 t=mix(vec3(.62,.56,.43),mix(vec3(.66,.63,.58),vec3(.55,.42,.27),step(.75,r)),step(.35,r)); t*=.84+.2*ns(w*.8)-.25*smoothstep(1.4,.2,vU.y); vec2 q=vec2(fract(vU.x/2.7),fract((vU.y-.55)/2.75)); float f=max(fwidth(vU.x),fwidth(vU.y)), e=.02+f*.35; float wi=smoothstep(.17-e,.17+e,.5-abs(q.x-.5)-.17)*smoothstep(-e,e,.24-abs(q.y-.5))*smoothstep(1.6,.4,f); if(vK>2.){ t=mix(vec3(.36,.35,.32),vec3(.55,.50,.40),step(.2,r))*(.8+.25*ns(w*.8))*(1.-.12*smoothstep(.0,.12,abs(fract(vU.x/1.2)-.5)-.40)*smoothstep(1.,.2,f)); wi=0.; } t=mix(t,vec3(.05,.06,.07),wi*.85); c=t*(SC*nl*.62*sh+vec3(.36,.47,.66)*.72+vec3(.05,.06,.035)); } c=air(c,vP);",{side:It,vdef:"attribute vec3 nor; attribute float k;",def:"uniform sampler2D uA,uS;",u:{uA:{value:E[Oe]},uS:{value:e.shade}}})),-6,[ue(h+(Oe+.5)*M,10,A(h+(Oe+.5)*M)),1e3])})}{let re=[[.16,8.4,.16,0,4.2],[2.3,.13,.13,0,7.9],[1.8,.13,.13,0,7.2]],de=[],Ne=[];for(let[He,Be,tt,,xt]of re){let z=new ai(He*1.3,Be,tt*1.3).toNonIndexed();z.translate(0,xt,0),de.push(...z.attributes.position.array),Ne.push(...z.attributes.normal.array)}let le=new Fn;le.setAttribute("position",new ut(de,3)),le.setAttribute("nor",new ut(Ne,3));let Me=[],Oe=ue(),Ge=ue();for(let He=60;He<X-60;He+=52){j(He-4,Oe),j(He+4,Ge);let Be=Math.atan2(Ge.x-Oe.x,Ge.z-Oe.z);j(He,Oe);let tt=Oe.x-Math.cos(Be)*6.6,xt=Oe.z+Math.sin(Be)*6.6;Me.push(tt,k(tt,xt),xt,Be)}le.setAttribute("iT",new nn(new Float32Array(Me),4)),T(new it(le,Tt("varying vec3 vN;","float s=sin(iT.w),k=cos(iT.w); mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*position+iT.xyz-uO; vN=R*nor;","c=vec3(.13,.10,.075)*(SC*max(dot(normalize(vN),uSun),0.)*.7+vec3(.36,.47,.66)*.8); c=air(c,vP);",{vdef:"attribute vec3 nor; attribute vec4 iT;"})),-6)}let Ee=60,ce=new Fn,J=new sn(2,2),Z=new nn(new Float32Array(Ee*4),4),ne=new nn(new Float32Array(Ee*4),4);ce.setIndex(J.index),ce.setAttribute("position",J.attributes.position),Z.setUsage(In),ne.setUsage(In),ce.setAttribute("iA",Z),ce.setAttribute("iB",ne);let Se=T(new it(ce,Tt("varying vec2 vU; varying float vK;","vec2 f=vec2(sin(iB.x),cos(iB.x)); vP=iA.xyz-uO+vec3(f.x*position.y*iB.z+f.y*position.x*iB.y,0.,f.y*position.y*iB.z-f.x*position.x*iB.y); vU=position.xy; vK=iB.w; ","if(vK<0.){ vec3 w=vP+uO; float r=length(vU)+(ns(w*.45)-.5)*.5+(ns(w*1.6)-.5)*.2; al=smoothstep(.95,.35,r)*.92; c=mix(vec3(.012),vec3(.09,.066,.045),smoothstep(.30,.62,r)); c=air(c,vP)*al; } else { vec2 q=abs(vU); al=smoothstep(1.,.62,q.x)*smoothstep(1.,.9,q.y)*vK; c=vec3(0.); }",{side:It,blend:xn,vdef:"attribute vec4 iA,iB;",end:"gl_FragColor.rgb*=gl_FragColor.a>0.?1.:0.;"})),-4),B=[],ie=0,fe=ue(),Ae=ue();return{G:x,h:k,spot:j,mid:A,level:G,side:Lc,LEN:X,end:r.end*10,maps:E,SUN:Ei,show(re){x.visible=re,e.h=re?k:S},get on(){return x.visible},hole(re,de){B.unshift([re.x,k(re.x,re.z)+.25,re.z,Math.random()*6,de]),B.length=Math.min(B.length,26)},clean(){B.length=0},begin(){ie=0},shadow(re,de,Ne,le,Me){ie>=Ee||(Z.setXYZW(ie,re.x,re.y,re.z,0),ne.setXYZW(ie++,de,Ne,le,Me))},update(re,de){if(!x.visible)return;for(let le of B){if(ie>=Ee)break;Z.setXYZW(ie,le[0],le[1],le[2],0),ne.setXYZW(ie++,le[3],le[4],le[4],-1)}ce.instanceCount=ie,Se.visible=ie>0,Z.needsUpdate=ne.needsUpdate=!0,de.getWorldDirection(Ae);let Ne=(le,Me)=>{fe.copy(le).sub(re);let Oe=fe.length();return Oe<Me*1.6||fe.dot(Ae)>Oe*.42-Me};for(let le of x.children)le.box&&(le.visible=Ne(le.box[0],le.box[1]));for(let le of he){let Me=fe.copy(le.c).sub(re).length(),Oe=Me<(t?2700:6e3)&&Ne(le.c,420),Ge=t?Me<400?0:1:Me<430?0:Me<1300?1:2,He=t?Ce(1.02-Me/2600,.3,.62)*(.45+.55*e.share):1;le.m.forEach((Be,tt)=>{Be.visible=Oe&&tt===Ge,Be.geometry.instanceCount=Math.ceil(le.n*He)})}}}}var sl=1024,Zr=704,il=(i,e)=>i.font=`${e}px Secular, sans-serif`,rl=100,Dc=700,Nc=i=>Ce((i-rl)/(Dc-rl),-.04,1.04)*300-150,Yg=()=>{let i=Object.assign(document.createElement("canvas"),{width:sl,height:1024}),e=i.getContext("2d");e.textAlign="center",e.textBaseline="middle";let t=e.createLinearGradient(0,0,0,Zr);t.addColorStop(0,"#33363a"),t.addColorStop(.5,"#1d1f22"),t.addColorStop(1,"#141517"),e.fillStyle=t,e.beginPath(),e.roundRect(4,4,262,Zr-8,44),e.fill(),e.strokeStyle="#5b5f63",e.lineWidth=7,e.stroke(),e.fillStyle="#050506",e.beginPath(),e.roundRect(120,104,32,496,16),e.fill(),e.strokeStyle="#6d7176",e.lineWidth=4,e.stroke();for(let a=0;a<=10;a++){let l=152+a*40,c=a%5===0;e.strokeStyle=c?"#dfe6c4":"#7d8071",e.lineWidth=c?8:4;for(let h of[-1,1])e.beginPath(),e.moveTo(136+h*34,l),e.lineTo(136+h*(c?72:54),l),e.stroke()}e.fillStyle="#fff",il(e,64),e.fillText("\u05DE\u05D4\u05E8",136,58),e.fillText("\u05DC\u05D0\u05D8",136,650),e.save(),e.translate(660,352);let n=e.createLinearGradient(-300,-300,300,300);n.addColorStop(0,"#8b9094"),n.addColorStop(.45,"#33363a"),n.addColorStop(1,"#16181a"),e.fillStyle=n,e.beginPath(),e.arc(0,0,346,0,7),e.fill();let s=e.createRadialGradient(0,-70,30,0,0,320);s.addColorStop(0,"#1d2023"),s.addColorStop(1,"#08090a"),e.fillStyle=s,e.beginPath(),e.arc(0,0,316,0,7),e.fill(),e.strokeStyle=e.fillStyle="#eef2d8";for(let a=rl;a<=Dc;a+=20){let l=Nc(a)*Math.PI/180,c=a%100===0;e.lineWidth=c?12:5,e.beginPath(),e.moveTo(Math.sin(l)*272,-Math.cos(l)*272),e.lineTo(Math.sin(l)*(c?232:252),-Math.cos(l)*(c?232:252)),e.stroke(),c&&a>rl&&a<Dc&&(il(e,62),e.fillText(a,Math.sin(l)*184,-Math.cos(l)*184+4))}il(e,36),e.fillStyle="#b8bda5",e.fillText("\u05E7\u05DE\u05F4\u05E9",0,262),e.restore(),e.fillStyle="#fff",il(e,150);for(let a=0;a<10;a++)e.fillText(a,50+a*100,790);let r=new ri(i);return r.flipY=!1,r.anisotropy=8,r};function ed(i){let e={t:{value:Yg()},n:{value:0},k:{value:0},tr:{value:0},b:{value:-9},d:{value:new ae},s:{value:0},lit:{value:0}},t=new it(new sn(1,Zr/sl),new Jt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 u; void main(){ u=vec2(uv.x*1024.,(1.-uv.y)*704.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D t; uniform float n,k,tr,b,s,lit; uniform vec3 d; varying vec2 u;
    void main(){ float w=fwidth(u.y)*.8+.5; vec4 c=texture2D(t,u/1024.); vec3 up=vec3(.35,1.,.42), dn=vec3(1.,.55,.16), go=tr>0.?up:dn; float g=min(1.,abs(tr)); vec2 p=u-vec2(660.,352.); float r=length(p);
      if(u.x<275.){ float on=u.y<100.?smoothstep(.1,.3,k):u.y>610.?smoothstep(.1,.3,-k):-1.; if(on>=0.) c.rgb=mix(c.rgb,mix(vec3(.72),(u.y<100.?up:dn)*1.15,on),smoothstep(.35,.7,c.r));
        float y=352.-k*200.; vec3 kc=k>.01?up:k<-.01?dn:vec3(.92); float in1=smoothstep(w,-w,abs(u.x-136.)-11.)*step(min(y,352.),u.y)*step(u.y,max(y,352.)); c.rgb=mix(c.rgb,kc,in1);
        vec2 q=abs(u-vec2(136.,y))-vec2(74.,16.); float e=length(max(q,0.))+min(max(q.x,q.y),0.)-20.; c.rgb*=1.-.6*smoothstep(26.,0.,e); float sh=clamp(.5-(u.y-y)/72.,0.,1.); vec3 kn=mix(vec3(.30,.02,.01),vec3(.95,.16,.09),sh)+.35*smoothstep(.72,.9,sh); kn=mix(kn,vec3(1.),.8*smoothstep(3.+w,3.,abs(u.y-y))); c.rgb=mix(c.rgb,kn,smoothstep(w,-w,e)); }
      else if(r<330.){ float a=atan(p.x,-p.y); float arc=smoothstep(w,-w,abs(r-294.)-15.); c.rgb=mix(c.rgb,vec3(.07),arc*step(abs(a),2.62)); c.rgb=mix(c.rgb,mix(vec3(.55,.80,.95),go,g),arc*step(-2.62,a)*step(a,n));
        if(b>-5.){ vec2 x=vec2(sin(b),-cos(b)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))); float z=max(ac-(al-262.)*.62,al-318.); c.rgb=mix(c.rgb,vec3(0.),smoothstep(6.+w,6.,z)); c.rgb=mix(c.rgb,vec3(1.,.79,.2),smoothstep(w,-w,z)); }
        vec2 q=p-vec2(0.,176.); float i=floor(q.x/74.+1.5); if(i>=0.&&i<3.&&abs(q.y)<56.){ float v=i<.5?d.x:i<1.5?d.y:d.z; vec2 f=vec2((q.x/74.+1.5-i)*100.,q.y/.74); c.rgb=mix(c.rgb,mix(vec3(1.),go,g*.8),textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).r*step(.5,textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).a)); }
        vec2 h=vec2(abs(p.x),(p.y+88.)*sign(tr)); float ch=0.; for(int j=0;j<3;j++){ float jj=float(j), z=abs(h.y+(jj-1.)*34.-h.x*.62+16.)-8.; ch=max(ch,smoothstep(w,-w,z)*step(h.x,52.)*(.35+.65*step(abs(mod(s,3.)-jj-.5),.5))); } c.rgb=mix(c.rgb,go,ch*smoothstep(.15,.5,g));
        vec2 x=vec2(sin(n),-cos(n)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))), nd=max(ac-mix(13.,4.,clamp(al/270.,0.,1.)),max(al-272.,-al-50.)); c.rgb*=1.-.5*smoothstep(16.,0.,nd); c.rgb=mix(c.rgb,vec3(1.,.36,.16),smoothstep(w,-w,nd)); c.rgb=mix(c.rgb,vec3(.13),smoothstep(w,-w,r-30.)); }
      c.rgb*=1.+.25*lit; if(c.a<.02) discard; gl_FragColor=c; }`}));t.renderOrder=4,t.frustumCulled=!1,i.add(t);let n=0,s=0,r=0,a=0,l=0,c=new ae,h=(d,u,o)=>(c.set(d/sl-.5,(.5-u/Zr)*Zr/sl,0).applyMatrix4(t.matrixWorld).project(o),[(c.x+1)/2*innerWidth,(1-c.y)/2*innerHeight]);return{mesh:t,u:e,finger(d,u,o){if(!t.visible)return 0;let[g,v]=h(136,20,o),[y,m]=h(136,684,o),p=Math.max(26,(m-v)*.26);return Math.abs(d-(g+y)/2)<p&&u>v-10&&u<m+10?(m-v)*400/664:0},draw(d,{v:u,mark:o,lever:g,moving:v,on:y,half:m,xr:p},M){if(t.visible=y,!y){n=u,s=0;return}let E=u*3.6;s=vt(s,(u-n)/Math.max(d,.004),Xt(d,5)),n=u,e.tr.value=Ce(s/7,-1,1)*(Math.abs(s)>.9?1:0),e.s.value=(e.s.value+d*7)%3,e.n.value=vt(e.n.value,Nc(E)*Math.PI/180,Xt(d,12)),e.b.value=o?Nc(o*3.6)*Math.PI/180:-9,e.k.value=g;let x=Math.round(Ce(E,0,999)/5)*5;e.d.value.set(Math.floor(x/100),Math.floor(x/10)%10,x%10);let T=Math.round(g*10);T!==a&&(a=T,M(T)),l=v?1.2:l-d,r=vt(r,l>0?1:0,Xt(d,9)),e.lit.value=r;let S=(p?.142:.176)*(1+.3*r),f=m*.43-S/2-.004,A=Ce((.25-f)/.06);t.scale.setScalar(S),p?t.position.set(-.215+.017*r,-.062+.016*r,-.43):t.position.set(-Math.min(.274+.016*r,f),-.106+.075*A+.028*r,-.43),t.rotation.set(-.2,.42,0,"YXZ")}}}var un=i=>document.getElementById(i),Ft=new Yo({antialias:!0,powerPreference:"high-performance"}),Sn=new Yn,Ht=new an(68,innerWidth/innerHeight,.07,9e4),pi=new En,sr=Math.PI/180;Ft.toneMapping=On;Ft.lightSky=new URLSearchParams(location.search).has("light");Ft.outputColorSpace=Kt;Ft.setPixelRatio(Math.min(devicePixelRatio,1.5));Ft.xr.enabled=!0;Ft.xr.setReferenceSpaceType("local-floor");Ft.xr.setFoveation(1);document.body.prepend(Ft.domElement);Sn.add(pi);pi.add(Ht);var Uc=()=>{if(Ft.xr.isPresenting)return;let i=innerWidth/innerHeight;Ht.aspect=i,Ht.fov=i>1?68:90,Ht.updateProjectionMatrix(),Ft.setSize(innerWidth,innerHeight)};Uc();addEventListener("resize",Uc);var al=[],Ss=i=>{let e=String(i?.message||i).slice(0,300);if(al.length>3||al.includes(e))return;al.push(e),console.error(i);let t=un("fault")||un("page").appendChild(Object.assign(document.createElement("p"),{id:"fault",dir:"ltr"}));t.style.cssText="font:15px/1.4 monospace;color:#ffb0a0",t.textContent=al.join(" | ")};Ft.debug.onShaderError=(i,e,t,n)=>Ss("shader: "+(i.getShaderInfoLog(t)||"")+(i.getShaderInfoLog(n)||"")+(i.getProgramInfoLog(e)||""));Ft.domElement.addEventListener("webglcontextlost",()=>Ss("graphics memory lost"));addEventListener("error",i=>Ss(i.error||i.message));addEventListener("unhandledrejection",i=>Ss(i.reason));(async()=>{let i=0,e=()=>{un("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.min(99,Math.round(++i/17*100))}%`};await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]),await $o(),e();let[t,n,s,r,a]=await Promise.all([Rh(Sn,e,Ft),Ch(Sn,e),Ph(Sn,Ft),Ih(Sn),qh(Sn)]),l={mode:"menu",flip:localStorage.getItem("air-flip")==="1",how:"",help:[],paused:!1},c=Xh(Sn),h=Yh(),d=er(3.2,.52,1280),u=er(1,.3,256);Sn.add(h,d,u),d.renderOrder=28,u.renderOrder=21;let o=1,g=0,v="go",y=()=>{},m=ed(s.G),p={id:null,way:0,y:0,from:0},M=(pe,Pe=1.8,Le="#ffffff")=>{d.draw(pe+Le,($e,St,Ye)=>{$e.shadowColor="rgba(0,0,0,.6)",$e.shadowBlur=18,Ln($e,118);let w=$e.measureText(pe).width;w>St*.94&&Ln($e,118*St*.94/w),$e.lineJoin="round",$e.lineWidth=16,$e.strokeStyle="rgba(8,12,18,.85)",$e.strokeText(pe,St/2,Ye/2),$e.shadowBlur=0,$e.fillStyle=Le,$e.fillText(pe,St/2,Ye/2)}),g=o=Pe},E=Wh(t,n,r,{shout:M,pulse:(pe,Pe)=>y(pe,Pe),hole:()=>s.hole(),whole:()=>s.whole(),end:()=>{l.mode="end",v="go",S=.7,document.exitPointerLock?.()}}),x=E.G,T=E.me,S=0,f=null,A=()=>f||=(l.wait=!0,Promise.all([jh(Sn,t),Hh(Sn)]).then(([pe,Pe])=>{E.T.equip(pe,Pe),l.wait=!1}).catch(pe=>{f=null,l.wait=!1,l.lost=!0,Ss(pe)})),N=pe=>{x.kind=pe,s.dress(pe);for(let Pe in n.own)n.own[Pe].visible=Pe===pe};N(localStorage.getItem("air-kind")in{p51:1,spit:1,f6f:1}?localStorage.getItem("air-kind"):"p51"),x.level=Ce(+(localStorage.getItem("air-level")??0),0,2);let P=pe=>{x.mission=pe,localStorage.setItem("air-mission",pe),pe===2&&A()};P(localStorage.getItem("air-mission")==="2"?2:1);let G=new it(new sn(2,2),new Jt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{d:{value:0},h:{value:0},g:{value:0}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform float d,h,g; varying vec2 u; void main(){ float r=length(u); float p=h*smoothstep(.55,1.35,r)*.75, q=g*smoothstep(.45,1.2,r); float a=1.-(1.-d)*(1.-p)*(1.-q); gl_FragColor=vec4(vec3(.5,.02,.0)*p*(1.-d)/max(a,.001),a); }"}));G.renderOrder=40,G.frustumCulled=!1,Sn.add(G);let k=pe=>{if(!pe||S>0)return;Ve.switch(pe!=="menu");let[Pe,Le]=pe.split(":");if(Pe==="kind")N(Le),localStorage.setItem("air-kind",Le);else if(Pe==="mission")P(+Le),Hn(l.dev);else if(Pe==="level")x.level=+Le,localStorage.setItem("air-level",Le);else if(Pe==="flip")l.flip=!l.flip,localStorage.setItem("air-flip",l.flip?1:0);else if(Pe==="go"){if(x.mission===2&&!E.T.ready){A(),S=.3;return}Hn(l.dev),l.mode="fly",l.paused=!1,s.whole(),E.start(),C.set(0,0,-1).applyQuaternion(T.q),q(),S=.4}else Pe==="on"?(l.mode="fly",l.paused=!1,Ve.loud(),q(),S=.3):Pe==="menu"&&(l.mode="menu",l.paused=!1,Ve.loud(),s.whole(),E.menu(),v="go",S=.3)},F=()=>{l.mode==="fly"&&(l.mode="pause",l.paused=!0,v="on",S=.3,Ve.guns(!1),document.exitPointerLock?.())},q=()=>{j.on&&!Zt&&Ft.domElement.requestPointerLock?.()?.catch?.(()=>{})},X={},j={on:!1,fire:!1,rocket:!1,mx:0,my:0,look:0,x:0,y:0,held:!1},C=ue(0,0,-1),V=new Rr,K=ue(),W=new Tn;addEventListener("keydown",pe=>{if(!pe.repeat&&(X[pe.code]=!0,!!j.on&&(pe.code==="KeyP"&&(l.paused?k("on"):F()),pe.code==="KeyQ"&&E.spin(-1)&&Ve.whizz(ue(-3,0,0)),pe.code==="KeyE"&&E.spin(1)&&Ve.whizz(ue(3,0,0)),l.mode!=="fly"))){let Pe={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[pe.code];Pe&&(v=h.next(v,...Pe)),(pe.code==="Enter"||pe.code==="Space")&&k(v)}}),addEventListener("keyup",pe=>{X[pe.code]=!1}),addEventListener("blur",()=>{for(let pe in X)X[pe]=!1;j.fire=j.rocket=!1});let he=Ft.domElement;he.addEventListener("contextmenu",pe=>pe.preventDefault());let Ee=(pe,Pe)=>(V.setFromCamera({x:pe/innerWidth*2-1,y:1-Pe/innerHeight*2},Ht),ce(V.ray)),ce=pe=>{if(h.updateMatrixWorld(!0),W.setFromNormalAndCoplanarPoint(ue(0,0,1).transformDirection(h.matrixWorld),ue().setFromMatrixPosition(h.matrixWorld)),!pe.intersectPlane(W,K))return null;let Pe=h.worldToLocal(K.clone());return Math.abs(Pe.x)<Ms[0]/2&&Math.abs(Pe.y)<Ms[1]/2?h.at(Pe.x,Pe.y):null};he.addEventListener("mousemove",pe=>{if(!Zt){if(document.pointerLockElement)j.mx+=pe.movementX,j.my+=pe.movementY;else if(l.mode!=="fly"){let Pe=Ee(pe.clientX,pe.clientY);Pe&&Pe!==v&&Ve.hover(),Pe&&(v=Pe),he.style.cursor=Pe?"pointer":""}}}),he.addEventListener("mousedown",pe=>{if(!(Zt||!j.on)){if(l.mode!=="fly"){let Pe=Ee(pe.clientX,pe.clientY);Pe&&k(Pe);return}if(!document.pointerLockElement)return q();pe.button===2?j.rocket=!0:j.fire=!0}}),addEventListener("mouseup",pe=>{pe.button===2?j.rocket=!1:j.fire=!1}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&l.mode==="fly"&&j.on&&!Zt&&F()});let J={id:null,x:0,y:0,sx:0,sy:0},Z=un("pad");he.addEventListener("touchstart",pe=>{pe.preventDefault();for(let Pe of pe.changedTouches)if(l.mode!=="fly"){let Le=Ee(Pe.clientX,Pe.clientY);Le&&k(Le)}else p.id===null&&(p.way=m.finger(Pe.clientX,Pe.clientY,Ht))?Object.assign(p,{id:Pe.identifier,y:Pe.clientY,from:x.lever||0}):J.id===null&&Object.assign(J,{id:Pe.identifier,x:Pe.clientX,y:Pe.clientY,sx:0,sy:0})},{passive:!1});for(let pe of["touchend","touchcancel"])he.addEventListener(pe,Pe=>{for(let Le of Pe.changedTouches)Le.identifier===p.id&&(p.id=null)});he.addEventListener("touchmove",pe=>{pe.preventDefault();for(let Pe of pe.changedTouches)if(Pe.identifier===p.id){let Le=Ce(p.from+(p.y-Pe.clientY)/(p.way/2),-1,1);x.lever=Math.abs(Le)<.12?0:Le,te("speed")}else if(Pe.identifier===J.id){let Le=Math.min(innerWidth,innerHeight)*.17;J.sx=Ce((Pe.clientX-J.x)/Le,-1,1),J.sy=Ce((Pe.clientY-J.y)/Le,-1,1)}},{passive:!1});for(let pe of["touchend","touchcancel"])he.addEventListener(pe,Pe=>{for(let Le of Pe.changedTouches)Le.identifier===J.id&&(J.id=null,J.sx=J.sy=0)});for(let[pe,Pe]of[["bfire","fire"],["brock","rocket"]]){un(pe).addEventListener("touchstart",Le=>{Le.preventDefault(),j[Pe]=!0},{passive:!1});for(let Le of["touchend","touchcancel"])un(pe).addEventListener(Le,()=>{j[Pe]=!1})}un("broll").addEventListener("touchstart",pe=>{pe.preventDefault(),E.spin(J.sx<0?-1:1)},{passive:!1}),un("bstop").addEventListener("touchstart",pe=>{pe.preventDefault(),F()},{passive:!1});let ne=pe=>[0,1].map(Pe=>{let Le=Ft.xr[pe](Pe);return Le.addEventListener("connected",$e=>{Le.userData.side=$e.data.handedness,Le.userData.src=$e.data}),Le.addEventListener("disconnected",()=>{Le.userData.side=Le.userData.src=null}),pi.add(Le),Le}),Se=ne("getControllerGrip"),B=ne("getController"),ie=(pe,Pe=Se)=>Pe.find(Le=>Le.userData.side===pe),fe=pe=>ie(pe)?.userData.src?.gamepad;y=(pe,Pe)=>{for(let Le of["left","right"])fe(Le)?.hapticActuators?.[0]?.pulse?.(Ce(pe),Pe)};let Ae=new it(new as(.0025,.0025,1,6).rotateX(Math.PI/2).translate(0,0,-.5),new rs({color:"#ffd98a",transparent:!0,opacity:.75,depthTest:!1})),Fe=new it(new wr(.016,20),new rs({color:"#ffffff",depthTest:!1}));Ae.renderOrder=31,Fe.renderOrder=32,Ae.visible=Fe.visible=!1,Sn.add(Ae,Fe);let re="right",de={},Ne=null,le={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1},Me=new bt,Oe=new bt,Ge=new bt,He=new bt,Be=new lt,tt=new lt,xt=new lt,z=ue(),et=ue(),st=ue(),Et=ue(1,1,1),ke=new yn(0,0,0,"YXZ"),Pt=ue(0,1,0),Qe=pe=>Math.abs(pe)<.12?0:(pe-Math.sign(pe)*.12)/.88,nt=(pe,Pe)=>{Object.assign(le,{x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1});let Le=0;if(Pe){let $e=fe("left"),St=fe("right"),Ye=!!St?.buttons[4]?.pressed,w=!!St?.buttons[5]?.pressed,H=!!$e?.buttons[5]?.pressed||!!$e?.buttons[4]?.pressed,U=(St?.buttons[0]?.value||0)>.5,Y=($e?.buttons[0]?.value||0)>.5,$=Qe(St?.axes[2]||0),Re=Qe(St?.axes[3]||0),ze=Qe($e?.axes[2]||0),be=Qe($e?.axes[3]||0),Ie=ie("right");if((St?.buttons[1]?.value||0)>.5&&Ie&&l.mode==="fly"?(Me.copy(Ie.quaternion),Ne||(Ne=Me.clone().invert()),Oe.copy(Ne).premultiply(Me),z.set(0,1,0).applyQuaternion(Oe),De&&z.applyQuaternion(He.setFromAxisAngle(Pt,-De.y)),$=Ce(Math.atan2(z.x,z.y)/.55,-1,1),Re=Ce(Math.atan2(z.z,z.y)/.45,-1,1),Math.abs($)<.07&&($=0),Math.abs(Re)<.07&&(Re=0)):Ne=null,l.mode==="fly"){le.x=$,Le=Re,le.yaw=ze,le.thr=-be,le.fire=U,le.rocket=Y;let Je=!!St?.buttons[3]?.pressed||Ye||w;Je&&!de.k&&E.spin($<0||w&&!Ye?-1:1)&&Ve.whizz(ue(2,0,0)),de.k=Je,H&&!de.y&&F()}else{U&&!de.tr&&(re==="right"?k(v):re="right"),Y&&!de.tl&&(re==="left"?k(v):re="left");let Je=Math.abs($)>Math.abs(ze)?$:ze,je=Math.abs(Re)>Math.abs(be)?Re:be,at=Math.max(Math.abs(Je),Math.abs(je))>.6;at&&!de.big&&(v=Math.abs(Je)>Math.abs(je)?h.next(v,Math.sign(Je),0):h.next(v,0,Math.sign(je)),de.stick=3),de.big=at,H&&!de.y&&l.mode==="pause"&&k("on")}Object.assign(de,{tr:U,tl:Y,y:H}),de.stick=(de.stick||0)-pe}else if(j.on){le.thr=(X.KeyW?1:0)-(X.KeyS?1:0),le.yaw=(X.KeyD?1:0)-(X.KeyA?1:0),le.fire=j.fire||!!X.Space,le.rocket=j.rocket||!!X.KeyX;let $e=(X.ArrowRight?1:0)-(X.ArrowLeft?1:0),St=(X.ArrowDown?1:0)-(X.ArrowUp?1:0);if(Zt)le.x=Math.sign(J.sx)*Math.abs(J.sx)**1.4,Le=Math.sign(J.sy)*Math.abs(J.sy)**1.4;else if($e||St)j.kx=vt(j.kx||0,$e,Xt(pe,7)),j.ky=vt(j.ky||0,St,Xt(pe,7)),le.x=j.kx,Le=j.ky,C.set(0,0,-1).applyQuaternion(T.q);else{j.kx=j.ky=0;let Ye=z.set(1,0,0).applyQuaternion(Ht.getWorldQuaternion(Me)),w=et.set(0,1,0).applyQuaternion(Me),H=.0021*(l.flip?-1:1);C.addScaledVector(Ye,j.mx*.0021).addScaledVector(w,-j.my*H).normalize(),st.copy(C).applyQuaternion(Ge.copy(T.q).invert()),Math.acos(Ce(-st.z,-1,1))>.62&&(st.set(st.x,st.y,0).normalize().multiplyScalar(Math.sin(.62)),st.z=-Math.cos(.62),C.copy(st).applyQuaternion(T.q));let Y=Math.atan2(st.x,-st.z),$=Math.atan2(st.y,-st.z),Re=Math.abs(Y)<.02?0:Y;le.x=Ce(Re*3.4,-1,1),le.y=Ce($*4.2,-.8,1),le.yaw=Ce(Y*5,-1,1),le.aimed=!0}}j.mx=j.my=0,le.aimed||(le.y=Ce(Le*(l.flip?-1:1),-1,1)),(S>0||l.mode!=="fly")&&(le.fire=le.rocket=!1)},D={right:new lt().makeBasis(ue(0,1,0),ue(0,0,-1),ue(-1,0,0)),left:new lt().makeBasis(ue(0,-1,0),ue(0,0,-1),ue(1,0,0)),flat:new lt().makeBasis(ue(-1,0,0),ue(0,0,-1),ue(0,-1,0))},b=[0,0],Q=ue(),ye=ue(),oe=(pe,Pe)=>{a.forEach((Le,$e)=>{let St=Le.left?"left":"right",Ye=ie(St),w=Le.left?s.lever:s.stick.a.visible?s.stick.a:s.stick.b;w.updateMatrix(),tt.copy(w.matrix).multiply(xt.makeTranslation(...Le.left?me.left:me.right)).multiply(xt.makeRotationFromEuler(Le.left?me.le:me.re)).multiply(Le.left?D.flat:D.right),tt.decompose(Q,Me,st);let H=0;Pe&&Ye?.visible&&Ye.position.lengthSq()>.001&&(Ye.updateMatrixWorld(!0),xt.copy(Be).invert().multiply(Ye.matrixWorld).multiply(D[St]).decompose(ye,Oe,st),H=Q.distanceTo(ye)>.4||l.mode!=="fly"?1:0),b[$e]=vt(b[$e],H,Xt(pe,9)),b[$e]>.01&&(Q.lerp(ye,b[$e]),Me.slerp(Oe,b[$e]));let U=Le.u;U.uM.value=Be,U.uH.value.compose(Q,Me,Et),U.uOp.value=b[$e]*.6,U.u0.value.set(0,-.116,-.025).applyMatrix4(U.uH.value);let Y=Le.left?-1:1;U.u2.value.set(Y*.2,-.27,.1),U.u1.value.copy(U.u2.value).add(U.u0.value).multiplyScalar(.5).add(z.set(Y*.13,-.12,.05))})},me={right:ue(0,.425,.031),left:ue(.022,.15,0),re:new yn(-.12,.25,0),le:new yn(.25,0,0)},_=pe=>{let Pe=s.u.uN.value,Le=T.v*3.6,$e=Math.max(0,T.p.y-0),St=z.set(0,0,-1).applyQuaternion(T.q),Ye=T.vel.y,w=Math.atan2(St.x,-St.z),H=x.falling?1:0,U=Xt(pe,6),Y=(ze,be)=>{Pe[ze].x+=(be*sr-Pe[ze].x)*U};Y(0,-150+300*Ce(Le/800)),Pe[1].x=$e%1e3/1e3*6.2832,Pe[1].y=$e/1e4*6.2832,Y(3,Ce(Ye/40,-1,1)*170),Y(4,Ce(T.bank,-1,1)*26),Pe[4].y=vt(Pe[4].y,Ce(-T.yaw*.5,-.3,.3),U),Pe[5].x=w,Y(6,-135+270*(.25+.62*T.thr)*(H?.1:1)),Y(7,-135+270*(.42+.26*T.thr));let $=1-x.hull/Mt[x.kind].hull;Y(8,-135+270*(.66+$*.3)),Y(9,-135+270*(.68-$*.5)),Y(10,-135+270*(.86-x.t*4e-4));let Re=new Date;Pe[11].x=Re.getMinutes()/60*6.2832,Pe[11].y=(Re.getHours()%12/12+Re.getMinutes()/720)*6.2832,s.u.uAtt.value.set(Math.asin(Ce(St.y,-1,1)),T.bank),s.u.uWarn.value.set($>.62&&x.t%.6<.3?1:.04,x.rockets>0?1:.04)},I=()=>{let pe=Mt[x.kind];if(x.mode==="menu"){s.words.forEach(U=>{U.visible=!1});return}s.words.forEach(U=>{U.visible=!0});let Pe=(U,Y,$)=>{let Re=U.createLinearGradient(0,0,0,$);Re.addColorStop(0,"#26282a"),Re.addColorStop(1,"#121314"),U.fillStyle=Re,U.beginPath(),U.roundRect(2,2,Y-4,$-4,22),U.fill(),U.strokeStyle="#5e6058",U.lineWidth=5,U.stroke();for(let[ze,be]of[[20,20],[Y-20,20],[20,$-20],[Y-20,$-20]])U.fillStyle="#8b887d",U.beginPath(),U.arc(ze,be,8,0,7),U.fill(),U.strokeStyle="#222",U.lineWidth=3,U.beginPath(),U.moveTo(ze-5,be-4),U.lineTo(ze+5,be+4),U.stroke()},Le="#e9e2c8",$e=(U,Y,$,Re,ze,be=74,Ie=124)=>{let Je=[...Re],je=Je.reduce((Ze,dt)=>Ze+(dt==="."?24:be+6),0),at=Y-je/2;for(let Ze of Je){if(Ze==="."){U.fillStyle=Le,U.beginPath(),U.arc(at+11,$+Ie/2-12,7,0,7),U.fill(),at+=24;continue}let dt=U.createLinearGradient(0,$-Ie/2,0,$+Ie/2);dt.addColorStop(0,"#77715c"),dt.addColorStop(.3,"#f3ecd2"),dt.addColorStop(.7,"#e6dcbb"),dt.addColorStop(1,"#6a6450"),U.fillStyle=dt,U.fillRect(at,$-Ie/2,be,Ie),U.fillStyle=ze,Ln(U,Ie*.86),U.textAlign="center",U.fillText(Ze,at+be/2,$+5),at+=be+6}},St=(x.togo/1e3).toFixed(1),Ye=x.togo<5e3;s.words[0].draw([St,x.left,Ye,x.mission].join(),(U,Y,$)=>{Pe(U,Y,$),U.fillStyle=Le,Ln(U,44);let Re=x.mission===2;U.fillText(Re?"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA":"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",Y*.78,$*.21),U.fillText(Re?"\u05E7\u05F4\u05DE \u05DC\u05EA\u05D7\u05E0\u05D4":"\u05E7\u05F4\u05DE \u05DC\u05D2\u05E9\u05E8",Y*.32,$*.21),$e(U,Y*.78,$*.6,String(x.left),"#1b1a16"),$e(U,Y*.32,$*.6,St.padStart(4,"0"),Ye?"#b3220f":"#1b1a16")});let w=Math.round(Ce(x.hull/pe.hull)*24),H=Math.round(x.heat*24);s.words[1].draw([w,H,x.rockets,x.lives,x.jam>0].join(),(U,Y,$)=>{Pe(U,Y,$);let Re=(ze,be,Ie,Je)=>{U.fillStyle=Le,Ln(U,42),U.textAlign="right",U.fillText(ze,Y-38,be);let je=40,at=Y-210;U.fillStyle="#060707",U.fillRect(je,be-19,at,36);for(let Ze=0;Ze<24;Ze++)U.fillStyle=Ze<Ie?Je:"rgba(233,226,200,.10)",U.fillRect(je+at-(Ze+1)*at/24+2,be-15,at/24-4,28)};Re("\u05DE\u05D8\u05D5\u05E1",$*.21,w,w>14?"#b9cf8a":w>7?"#f0b83f":"#f0573a"),Re("\u05D7\u05D5\u05DD",$*.43,H,x.jam>0?"#ff4a2a":"#e9964a"),U.fillStyle=Le,Ln(U,42),U.textAlign="right",U.fillText("\u05E8\u05E7\u05D8\u05D5\u05EA",Y-38,$*.72);for(let ze=0;ze<pe.rockets;ze++){let be=Y-208-ze*34,Ie=$*.71;U.fillStyle=ze<x.rockets?"#f0b83f":"rgba(233,226,200,.16)",U.beginPath(),U.moveTo(be,Ie-34),U.quadraticCurveTo(be+11,Ie-20,be+10,Ie-6),U.lineTo(be+10,Ie+18),U.lineTo(be+15,Ie+32),U.lineTo(be-15,Ie+32),U.lineTo(be-10,Ie+18),U.lineTo(be-10,Ie-6),U.quadraticCurveTo(be-11,Ie-20,be,Ie-34),U.fill()}for(let ze=0;ze<Math.max(0,x.lives);ze++){let be=52+ze*38,Ie=$*.71;U.fillStyle=Le,U.fillRect(be-15,Ie-7,30,9),U.fillRect(be-3,Ie-22,6,42),U.fillRect(be-8,Ie+13,16,6)}U.textAlign="center"})},O=ue(),ee=ue(),_e=ue(),R=()=>{if(c.begin(),u.visible=!1,l.mode!=="fly"||x.falling)return c.end();Me.copy(Ht.getWorldQuaternion(Oe)),_e.set(0,0,-1).applyQuaternion(T.q),O.set(1,0,0).applyQuaternion(T.q),ee.set(0,1,0).applyQuaternion(T.q);let pe=null,Pe=1e9;for(let Ye of x.foes){if(Ye.state==="fall"||Ye.state==="gone")continue;z.copy(Ye.p).sub(T.p),Ye.car&&(z.y+=2.5);let w=z.length(),H=z.dot(_e)/w;if(Ye.car)H>.2&&(x.mark===Ye?w>190:Ye.k==="flak"?w>150&&w<1700:Ye.k==="loco"&&w>330)&&c.put(1,z.clone().divideScalar(w),Ce(9/w,.009,.1),Ye.k==="flak"?"#ff6a4a":"#ffc94d",Me,x.mark===Ye?.95:.6),w<Pe&&(Pe=w,pe={f:Ye,d:w,fr:H,dir:z.clone().divideScalar(w)});else if(Ye.big||w<2500){let U=Ce(Mt[Ye.k].span*1.25/w,.01,.3);H>.2&&(w>330||x.mark===Ye&&w>190)&&c.put(1,z.clone().divideScalar(w),U,Ye.big?"#ffc94d":"#ff6a4a",Me,x.mark===Ye?.95:.55);let Y=w*(Ye.big?1:.45)*(H>.75?1:1.5);Y<Pe&&(Pe=Y,pe={f:Ye,d:w,fr:H,dir:z.clone().divideScalar(w)})}}let Le=x.lead;if(Le&&Le.r<1150&&c.put(0,Le.dir,.016,Le.an<_s[x.level].help*sr&&Le.r<(Le.f.big?1e3:480)?"#ff4a2a":"#ffffff",Me,1),Le&&Le.r<1150){let Ye=1-(Le.f.wound||0);c.put(5,Le.dir,.025,Ye>.6?"#ffffff":Ye>.3?"#ffc94d":"#ff5a3a",Me,.9,0,40,Ce(Ye)),x.bite>.05&&c.put(6,Le.dir,.021+(1-x.bite)*.008,"#ffffff",Me,x.bite)}if(x.hurt>.05&&x.from){et.copy(x.from).sub(T.p);let Ye=et.dot(O),w=et.dot(ee);c.put(7,_e,.23,"#ff3a22",T.q,x.hurt*.9,Math.atan2(-Ye,w))}if(pe)if(pe.fr<.86){let Ye=pe.dir.dot(O),w=pe.dir.dot(ee),H=Math.hypot(Ye,w)||1;x.mark||c.put(2,z.copy(_e).addScaledVector(O,Ye/H*.21).addScaledVector(ee,w/H*.21).normalize(),.036,pe.f.big?"#ffc94d":"#ff6a4a",T.q,.95,Math.atan2(-Ye,w))}else{let Ye=x.mark?{dir:z.copy(x.mark.p).sub(T.p).normalize().clone(),d:x.mark.p.distanceTo(T.p)}:pe;if(Ye.d>180){let w=Ye.d>950?(Ye.d/1e3).toFixed(1)+" \u05E7\u05F4\u05DE":Math.round(Ye.d/10)*10+" \u05DE\u05F3";u.draw(w,(U,Y,$)=>{Ln(U,52),U.lineWidth=9,U.strokeStyle="rgba(8,12,18,.7)",U.strokeText(w,Y/2,$/2),U.fillStyle="#fff",U.fillText(w,Y/2,$/2)}),u.visible=!0;let H=Ce(Mt[pe.f.k].span*1.25/Ye.d,.01,.3);u.position.copy(Ye.dir).multiplyScalar(40).addScaledVector(et.set(0,1,0).applyQuaternion(Me),-(H+.014)*40),u.quaternion.copy(Me),u.scale.setScalar(3.4)}}{z.copy(E.mate.p).sub(T.p);let Ye=z.length();Ye>60&&Ye<1500&&z.dot(_e)/Ye>.3&&c.put(3,z.divideScalar(Ye).clone().addScaledVector(ee,.02),.007,"#8fd0ff",Me,.75)}let $e=z.copy(x.mission===2&&E.T.ready?E.T.R.spot(E.T.R.end,et):E.BRIDGE).sub(T.p),St=$e.length();$e.dot(_e)/St>.3&&x.togo<12e3&&c.put(3,$e.divideScalar(St).clone(),.012,"#6fd0ff",Me,.9),le.aimed&&!Ft.xr.isPresenting&&c.put(4,C,.021,"#ffffff",Me,.8),c.end()},L=new Set(JSON.parse(localStorage.getItem("air-told")||"[]")),te=pe=>{L.has(pe)||(L.add(pe),localStorage.setItem("air-told",JSON.stringify([...L])))},se=0,ve=(pe,Pe)=>{if(l.mode!=="fly"||x.falling)return;let Le=(Ye,w,H)=>Pe?Ye:Zt?H:w;if(Math.abs(le.x)>.3&&te("fly"),le.thr&&te("speed"),x.shots>12&&te("gun"),x.rocketed&&te("rocket"),x.spin>0&&te("roll"),(se-=pe)>0||g>-.6||x.t<5)return;let $e=x.lead?.r??9999,St=[["fly",x.t>5,Le("\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D4\u05D6\u05D9\u05D6 \u05D0\u05EA \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA")],["gun",$e<800,Le("\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05D0\u05E9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC")],["rocket",x.mission===2?$e<1e3:$e<420&&L.has("gun"),Le("\u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D4","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D4","\u05E8\u05E7\u05D8\u05D4: \u05E4\u05D9\u05E6\u05D5\u05E5 \u05D2\u05D3\u05D5\u05DC")],["speed",x.t>16&&L.has("gun"),Le("\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","W \u05D5-S: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05EA \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA")],["roll",x.hurt>0&&L.has("gun"),Le("\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! A: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! \u05D2\u05DC\u05D2\u05D5\u05DC: \u05DC\u05D4\u05EA\u05D7\u05DE\u05E7")]].find(([Ye,w])=>w&&!L.has(Ye));St&&(M(St[2],2.6,"#bfe6ff"),se=7)},xe=0,Te=+(localStorage.getItem("air-scale")||1),ge=1,Xe=1,qe=0,De=null,rt=0,ht=0,Wt=0,Yi=0,Zi=0,rr=0,ar=0,Kn=ue(),mi=new URLSearchParams(location.search).has("fps");function bs(pe){let Pe=pe-rt,Le=Ce(Pe/1e3||.014,.001,.045);rt=pe;let $e=Ft.xr.isPresenting;if($e&&(Zi++,(rr+=Pe)>2e3)){let U=Zi/rr*1e3;mi&&M(`${Math.round(U)}`,1.2),U<64&&l.mode==="fly"&&(t.share>.45?t.share-=.2:xe<1?xe=1:++ar>3&&(ar=0,localStorage.setItem("air-scale",Math.max(.7,Te-.1).toFixed(2)))),Zi=rr=0}if(S-=Le,nt(Le,$e),!l.paused){if(ht+=Le,zn.uT.value=ht,ge=x.slow>0?.34:1,x.slow=(x.slow||0)-Le,ge<1&&Xe>.95&&Ve.slow(),Xe=vt(Xe,ge,Xt(Le,ge<1?22:5)),x.lead&&!le.aimed&&x.lead.r<900&&x.lead.an<5*sr){let U=vt(.5,1,Ce(x.lead.an/(5*sr)));le.x*=U,le.y*=U}if(E.update(Le*Xe,le),x.mission===2&&E.T.ready&&l.mode==="fly"&&E.T.head){let U=E.T.head;Ve.train(U.state==="fly"?z.copy(U.p).sub(T.p):null,U.v)}else Ve.train(null);r.wind(T.vel,l.mode==="fly"?Ce((T.v-60)/110):.4)}let St=x.shake*($e?.35:1)+x.rough*($e?.12:.35);if(Kn.set(we(-1,1),we(-1,1),we(-1,1)).multiplyScalar(l.paused?0:St*.008+(T.pull>3?.001:3e-4)),l.paused||(Kn.z+=x.kick*($e?.0035:.01),Kn.y+=x.kick*.0016),$e){!De&&Ht.position.lengthSq()>.001&&(z.set(0,0,-1).applyQuaternion(Ht.quaternion),De={p:Ht.position.clone(),y:Math.atan2(-z.x,-z.z)});let U=De||{p:ue(0,1.6,0),y:0};Me.setFromAxisAngle(Pt,-U.y),pi.quaternion.copy(T.q).multiply(Me),pi.position.copy(U.p).applyQuaternion(pi.quaternion).multiplyScalar(-1).add(Kn)}else{pi.quaternion.copy(T.q),pi.position.copy(Kn),Ht.position.set(0,0,0),st.copy(C).applyQuaternion(Ge.copy(T.q).invert());let U=le.aimed&&l.mode==="fly"?Ce(Math.atan2(st.x,-st.z),-.6,.6)*.5:le.x*.1,Y=le.aimed&&l.mode==="fly"?Ce(Math.atan2(st.y,-st.z),-.6,.6)*.45:le.y*.06,$=Xt(Le,7);j.x=vt(j.x,l.mode==="fly"?-U:0,$),j.y=vt(j.y,l.mode==="fly"?Y:-.03,$),Ht.rotation.set(j.y-.045,j.x+Kn.x*1.2,Kn.y,"YXZ"),X.KeyC&&(Ht.rotation.y+=Math.PI*.8)}pi.updateMatrixWorld(!0),Ht.isXR=$e,zn.uO.value.copy(T.p),Be.makeRotationFromQuaternion(T.q);let Ye=t.inside(T.p);zn.uWhite.value=Ye*Ye*.03,Ye>.3&&(x.shake=Math.max(x.shake,.14*Ye)),zn.uGlow.value.setRGB(1,.62,.3).multiplyScalar(Math.max(0,x.flash-.35)*.9),s.pose(Be,T.q,le.x,(le.aimed,le.y),.5+.5*(x.lever||0)),s.u.uFlash.value=Math.min(1.4,x.flash),s.sight.uHit.value=x.lead&&x.lead.an<_s[x.level].help*sr&&x.lead.r<(x.lead.f.big?1e3:480)?1:0,_(Le),I(),oe(Le,$e);let w=n.own[x.kind],H=Mt[x.kind].eye;if(tt.copy(Be).multiply(xt.makeTranslation(-H[0],-H[1]-.06,-H[2])),w.matrix.copy(tt),w.matrixWorldNeedsUpdate=!0,w.material.uniforms.uSoot.value=Ce(1-x.hull/Mt[x.kind].hull-.3),n.begin(),E.draw(),l.mode==="menu"&&(Oe.setFromAxisAngle(Pt,.62+Math.sin(ht*.35)*.22).premultiply(T.q).multiply(Me.setFromAxisAngle(z.set(0,0,1),.32+Math.sin(ht*.5)*.12)),et.set(Math.sin(ht*.4)*.6,6.1+Math.sin(ht*.7)*.25,-19).applyQuaternion(T.q).add(T.p),z.set(...Mt[x.kind].props[0].slice(0,2),0).applyQuaternion(Oe),et.sub(z),n.put(x.kind,et,Oe,T.p,{fine:!0})),n.spin(x.kind,tt),n.end(),l.paused||r.update(Le*Xe,T.p,t.h),t.update(Le,T.p,Ht),E.T.ready&&E.T.R.update(T.p,Ht),R(),h.visible=l.mode!=="fly",h.visible&&(h.paint(x,v,l),z.set(0,l.mode==="menu"?-.12:.05,$e?-2.5:-2.05).applyQuaternion(T.q),h.position.copy(z),h.quaternion.copy(T.q),!$e&&Ht.aspect<1.62&&h.position.copy(z.multiplyScalar(1.62/Ht.aspect))),Ae.visible=Fe.visible=!1,$e&&h.visible){let U=ie(re,B);if(U?.visible){U.updateMatrixWorld(!0),V.ray.origin.setFromMatrixPosition(U.matrixWorld),V.ray.direction.set(0,0,-1).transformDirection(U.matrixWorld);let Y=ce(V.ray);Ae.position.copy(V.ray.origin),Ae.quaternion.setFromRotationMatrix(U.matrixWorld),Ae.scale.z=Y===null?1.2:K.distanceTo(V.ray.origin),Ae.visible=!0,Y!==null&&(Fe.visible=!0,Fe.position.copy(K),Fe.quaternion.copy(h.quaternion),Y&&!(de.stick>0)&&(Y!==v&&(y(.25,20),Ve.hover()),v=Y))}}if(l.paused||m.draw(Le,{v:T.v,mark:x.mission===2?0:_s[x.level].slow,lever:x.lever||0,moving:l.mode==="fly"&&(le.thr||p.id!==null),on:l.mode==="fly",xr:$e,half:Math.tan(Ht.fov*sr/2)*Ht.aspect},U=>{l.mode==="fly"&&(Ve.hover(),y(U===0||Math.abs(U)===10?.7:.3,U===0?45:18))}),ve(Le,$e),g-=Le,d.visible=g>0&&!h.visible,d.visible){d.position.set(0,$e?1.15:.98,-4.4).applyQuaternion(T.q),d.quaternion.copy(T.q),d.material.uniforms.a.value=Ce(g*3);{let U=o-g;d.scale.setScalar(1+.35*Math.exp(-U*14)-.06*Math.exp(-U*5))}}G.material.uniforms.d.value=x.dark,G.material.uniforms.h.value=x.hurt,G.material.uniforms.g.value=Ce((T.pull-5)*.22,0,.7),G.visible=x.dark>.002||x.hurt>.002||T.pull>5,_e.set(0,0,-1).applyQuaternion(Ht.getWorldQuaternion(Me)),ee.set(0,1,0).applyQuaternion(Me),Ve.ears(_e,ee),Ve.air(l.mode==="fly"&&!l.paused?Math.max(x.rough*.8,Ce(x.shake)*.3,zn.uWhite.value>.004?.4:0):0,l.mode==="fly"&&!l.paused&&!x.falling&&x.hull<Mt[x.kind].hull*.3),(qe-=Le)<0&&(qe=.06,Ve.others(l.paused||l.mode!=="fly"?[]:x.foes.filter(U=>U.state!=="gone"&&!U.car).map(U=>({d:U.p.distanceToSquared(T.p),f:U})).sort((U,Y)=>U.d-Y.d).slice(0,3).filter(U=>U.d<49e4).map(({f:U})=>({big:U.big,p:U.p.clone().sub(T.p),v:(U.vel&&U.state==="fall"?U.vel:U.v2||U.v).clone().sub(T.vel)})))),Ve.fly(.45+T.thr*.5,T.thr,T.v,T.pull,l.mode==="fly"&&x.hull<Mt[x.kind].hull*.38?1:0,l.paused?.15:x.falling?.5:1),$e&&l.mode==="fly"&&Math.random()<.2&&y(.04+T.thr*.05,16),Z&&(Z.hidden=!(Zt&&j.on&&l.mode==="fly")),$e||(he.style.cursor=l.mode==="fly"?"none":he.style.cursor==="none"?"":he.style.cursor),(!Yt||Wt++%(xe?5:2)===0)&&s.shade(T.q),Ft.render(Sn,Ht)}let Jr=["\u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9: \u05D4\u05D9\u05D2\u05D5\u05D9. \u05D0\u05D5 \u05DC\u05DC\u05D7\u05D5\u05E5 \u05E2\u05DC \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D4\u05D9\u05DE\u05E0\u05D9\u05EA \u05D5\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05D9\u05D3 \u05DB\u05DE\u05D5 \u05E1\u05D8\u05D9\u05E7 \u05D0\u05DE\u05D9\u05EA\u05D9","\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA","\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05E7\u05D3\u05D9\u05DE\u05D4 \u05DE\u05D4\u05E8, \u05D0\u05D7\u05D5\u05E8\u05D4 \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 A \u05D0\u05D5 B: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],$r=["\u05D4\u05E2\u05DB\u05D1\u05E8: \u05DC\u05D0\u05DF \u05DC\u05D8\u05D5\u05E1 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA","W \u05DE\u05D4\u05E8, S \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA \xB7 P: \u05D4\u05E4\u05E1\u05E7\u05D4","C: \u05DE\u05D1\u05D8 \u05DC\u05D0\u05D7\u05D5\u05E8 \xB7 \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05D7\u05E6\u05D9\u05DD, \u05E8\u05D5\u05D5\u05D7 \u05D5-X","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],ws=["\u05D0\u05E6\u05D1\u05E2 \u05D1\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA","\u05D4\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD, \u05E8\u05E7\u05D8\u05D5\u05EA \u05D5\u05D2\u05DC\u05D2\u05D5\u05DC","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],Kr="\u05E8\u05E7\u05D8\u05D4 \u05DE\u05E4\u05D5\u05E6\u05E6\u05EA \u05E7\u05E8\u05D5\u05DF. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D7\u05D6\u05D9\u05E7 \u05D0\u05EA \u05D4\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D5\u05DC\u05D9\u05E8\u05D5\u05EA \u05DB\u05DE\u05D4 \u05D1\u05E8\u05E6\u05E3",Qr=pe=>[...pe.slice(0,-1),Kr],Hn=pe=>{l.dev=pe;let Pe=x.mission===2,Le=pe==="vr"?Jr:Zt?ws:$r;l.help=Pe?Qr(Le):Le,l.how=pe==="vr"?"\u05E1\u05D8\u05D9\u05E7 \u05D9\u05DE\u05E0\u05D9: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \xB7 \u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 A: \u05D2\u05DC\u05D2\u05D5\u05DC":Zt?"\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D9\u05E8\u05D9 \u05D5\u05E8\u05E7\u05D8\u05D5\u05EA":"\u05E2\u05DB\u05D1\u05E8: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC"};Hn("pc"),h.pics=n.photos(Ft),h.map=t.photo(),h.map2=t.photo2(),h.visible=d.visible=u.visible=!1,Ft.setAnimationLoop(bs),un("say").textContent="\u05D0\u05EA\u05D4 \u05D1\u05EA\u05D0 \u05D4\u05D8\u05D9\u05D9\u05E1. \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05EA \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD, \u05D0\u05D5 \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05EA \u05D4\u05E8\u05DB\u05D1\u05EA.",un("pc").disabled=!1;let or=pe=>{un("page").hidden=!pe,un("page").style.display=pe?"":"none"};un("pc").onclick=()=>{Ve.start(),j.on=!0,Hn("pc"),or(!1),Zt&&document.documentElement.requestFullscreen?.()?.then?.(()=>screen.orientation?.lock?.("landscape")?.catch?.(()=>{}))?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(un("vr").hidden=!1,un("vr").disabled=!1,un("vr").onclick=async()=>{Ve.start();let pe;try{pe=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]})}catch(Pe){return Ss(Pe)}or(!1),j.on=!1,De=null,Hn("vr"),pe.addEventListener("end",()=>{or(!0),Uc(),l.mode==="fly"&&F()}),pe.addEventListener("visibilitychange",()=>{pe.visibilityState==="hidden"&&F()}),Ft.xr.setFramebufferScaleFactor(Te);try{await Ft.xr.setSession(pe),Ft.xr.setFoveation(1)}catch(Pe){Ss(Pe),pe.end().catch(()=>{});return}try{pe.supportedFrameRates?.includes(72)&&pe.updateTargetFrameRate(72)?.catch?.(()=>{})}catch{}Ft.xr.getReferenceSpace()?.addEventListener?.("reset",()=>{De=null})}),window.air={pick:P,TH:m,get R(){return E.T.R},sound:Ve,r:Ft,scene:Sn,cam:Ht,rig:pi,W:t,C:s,F:E,G:x,me:T,S:l,fx:r,U:zn,pc:j,keys:X,H:a,HOLD:me,B:h,inp:le,aim:C,press:k,pause:F,tick:bs,dress:N,craft:n,V:ue,home:()=>De,over:()=>v}})().catch(i=>{un("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
