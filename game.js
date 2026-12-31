(()=>{var bu=0,Zl=1,Mu=2;var zr=1,Su=2,or=3,Ci=0,An=1,Xt=2,As=0,bn=1,$l=2,Jl=3,Kl=4,Bn=5;var Rs=100,wu=101,Tu=102,Eu=103,Au=104,Ru=200,Hr=201,Cu=202,Pu=203,Ql=204,lr=205,Iu=206,Lu=207,Du=208,Nu=209,Uu=210,Fu=211,Ou=212,Bu=213,ku=214,Fa=0,Oa=1,Ba=2,er=3,ka=4,za=5,Ha=6,Va=7,jl=0,zu=1,Hu=2,ri=0,ec=1,tc=2,nc=3,ic=4,sc=5,rc=6,ac=7;var oc=300,Wi=301,os=302,Vr=303,Gr=304,tr=1e3,Si=1001,Ga=1002,mn=1003,fo=1004;var lc=1005;var Cn=1006,Vu=1007;var Cs=1008;var zn=1009,cc=1010,uc=1011,cr=1012,po=1013,Zn=1014,$n=1015,Jn=1016,mo=1017,go=1018,Ps=1020,hc=35902,dc=35899,fc=1021,pc=1022,mi=1023,Ti=1026,Pi=1027,Wr=1028,vo=1029,ls=1030,xo=1031;var yo=1033,qr=33776,Xr=33777,Yr=33778,Zr=33779,_o=35840,bo=35841,Mo=35842,So=35843,wo=36196,To=37492,Eo=37496,Ao=37488,Ro=37489,$r=37490,Co=37491,Po=37808,Io=37809,Lo=37810,Do=37811,No=37812,Uo=37813,Fo=37814,Oo=37815,Bo=37816,ko=37817,zo=37818,Ho=37819,Vo=37820,Go=37821,Wo=36492,qo=36494,Xo=36495,Yo=36283,Zo=36284,Jr=36285,$o=36286;var Sr=2300,Wa=2301,Na=2302,Hl=2303,Vl=2400,Gl=2401,Wl=2402;var Gu=3200;var mc=0,Wu=1,qi="",_n="srgb",wr="srgb-linear",Tr="linear",Jt="srgb";var Ua=7680;var qu=519,Xu=512,Yu=513,Zu=514,Kr=515,$u=516,Ju=517,gc=518,vc=519,Ku=35044,Kn=35048;var xc="300 es",ni=2e3,Er=2001;function bd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Md={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Md.Float16Array=Float16Array);function Sd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qu(){let i=Ar("canvas");return i.style.display="block",i}var $c={},nr=null;function yc(...i){let e="THREE."+i.shift();nr?nr("log",e,...i):console.log(e,...i)}function ju(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Rt(...i){i=ju(i);let e="THREE."+i.shift();if(nr)nr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Tt(...i){i=ju(i);let e="THREE."+i.shift();if(nr)nr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wi(...i){let e=i.join(" ");e in $c||($c[e]=!0,Rt(...i))}function eh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var th={[Fa]:Fa,[Ba]:Ha,[ka]:ka,[er]:za,[Oa]:Oa,[Ha]:Ba,[Va]:Va,[za]:er},Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xl=Math.PI/180,qa=180/Math.PI;function Qr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function Vt(i,e,t){return Math.max(e,Math.min(t,i))}function wd(i,e){return(i%e+e)%e}function yl(i,e,t){return(1-t)*i+t*e}function Jo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Td(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=_c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ed(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=_c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Nt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ct=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let u=n[s+0],h=n[s+1],p=n[s+2],c=n[s+3],o=r[a+0],_=r[a+1],f=r[a+2],T=r[a+3];if(c!==T||u!==o||h!==_||p!==f){let g=u*o+h*_+p*f+c*T;g<0&&(o=-o,_=-_,f=-f,T=-T,g=-g);let d=1-l;if(g<.9995){let x=Math.acos(g),b=Math.sin(x);d=Math.sin(d*x)/b,l=Math.sin(l*x)/b,u=u*d+o*l,h=h*d+_*l,p=p*d+f*l,c=c*d+T*l}else{u=u*d+o*l,h=h*d+_*l,p=p*d+f*l,c=c*d+T*l;let x=1/Math.sqrt(u*u+h*h+p*p+c*c);u*=x,h*=x,p*=x,c*=x}}e[t]=u,e[t+1]=h,e[t+2]=p,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],u=n[s+1],h=n[s+2],p=n[s+3],c=r[a],o=r[a+1],_=r[a+2],f=r[a+3];return e[t]=l*f+p*c+u*_-h*o,e[t+1]=u*f+p*o+h*c-l*_,e[t+2]=h*f+p*_+l*o-u*c,e[t+3]=p*f-l*c-u*o-h*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,u=Math.sin,h=l(n/2),p=l(s/2),c=l(r/2),o=u(n/2),_=u(s/2),f=u(r/2);switch(a){case"XYZ":this._x=o*p*c+h*_*f,this._y=h*_*c-o*p*f,this._z=h*p*f+o*_*c,this._w=h*p*c-o*_*f;break;case"YXZ":this._x=o*p*c+h*_*f,this._y=h*_*c-o*p*f,this._z=h*p*f-o*_*c,this._w=h*p*c+o*_*f;break;case"ZXY":this._x=o*p*c-h*_*f,this._y=h*_*c+o*p*f,this._z=h*p*f+o*_*c,this._w=h*p*c-o*_*f;break;case"ZYX":this._x=o*p*c-h*_*f,this._y=h*_*c+o*p*f,this._z=h*p*f-o*_*c,this._w=h*p*c+o*_*f;break;case"YZX":this._x=o*p*c+h*_*f,this._y=h*_*c+o*p*f,this._z=h*p*f-o*_*c,this._w=h*p*c-o*_*f;break;case"XZY":this._x=o*p*c-h*_*f,this._y=h*_*c-o*p*f,this._z=h*p*f+o*_*c,this._w=h*p*c+o*_*f;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],u=t[9],h=t[2],p=t[6],c=t[10],o=n+l+c;if(o>0){let _=.5/Math.sqrt(o+1);this._w=.25/_,this._x=(p-u)*_,this._y=(r-h)*_,this._z=(a-s)*_}else if(n>l&&n>c){let _=2*Math.sqrt(1+n-l-c);this._w=(p-u)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+h)/_}else if(l>c){let _=2*Math.sqrt(1+l-n-c);this._w=(r-h)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(u+p)/_}else{let _=2*Math.sqrt(1+c-n-l);this._w=(a-s)/_,this._x=(r+h)/_,this._y=(u+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,u=t._y,h=t._z,p=t._w;return this._x=n*p+a*l+s*h-r*u,this._y=s*p+a*u+r*l-n*h,this._z=r*p+a*h+n*u-s*l,this._w=a*p-n*l-s*u-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let u=1-t;if(l<.9995){let h=Math.acos(l),p=Math.sin(h);u=Math.sin(u*h)/p,t=Math.sin(t*h)/p,this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+a*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},le=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,u=e.w,h=2*(a*s-l*n),p=2*(l*t-r*s),c=2*(r*n-a*t);return this.x=t+u*h+a*c-l*p,this.y=n+u*p+l*h-r*c,this.z=s+u*c+r*p-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,u=t.z;return this.x=s*u-r*l,this.y=r*a-n*u,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _l.copy(this).projectOnVector(e),this.sub(_l)}reflect(e){return this.sub(_l.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_l=new le,Jc=new Ct,Pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,u,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,u,h)}set(e,t,n,s,r,a,l,u,h){let p=this.elements;return p[0]=e,p[1]=s,p[2]=l,p[3]=t,p[4]=r,p[5]=u,p[6]=n,p[7]=a,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],u=n[6],h=n[1],p=n[4],c=n[7],o=n[2],_=n[5],f=n[8],T=s[0],g=s[3],d=s[6],x=s[1],b=s[4],v=s[7],y=s[2],M=s[5],m=s[8];return r[0]=a*T+l*x+u*y,r[3]=a*g+l*b+u*M,r[6]=a*d+l*v+u*m,r[1]=h*T+p*x+c*y,r[4]=h*g+p*b+c*M,r[7]=h*d+p*v+c*m,r[2]=o*T+_*x+f*y,r[5]=o*g+_*b+f*M,r[8]=o*d+_*v+f*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],u=e[6],h=e[7],p=e[8];return t*a*p-t*l*h-n*r*p+n*l*u+s*r*h-s*a*u}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],u=e[6],h=e[7],p=e[8],c=p*a-l*h,o=l*u-p*r,_=h*r-a*u,f=t*c+n*o+s*_;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/f;return e[0]=c*T,e[1]=(s*h-p*n)*T,e[2]=(l*n-s*a)*T,e[3]=o*T,e[4]=(p*t-s*u)*T,e[5]=(s*r-l*t)*T,e[6]=_*T,e[7]=(n*u-h*t)*T,e[8]=(a*t-n*r)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let u=Math.cos(r),h=Math.sin(r);return this.set(n*u,n*h,-n*(u*a+h*l)+a+e,-s*h,s*u,-s*(-h*a+u*l)+l+t,0,0,1),this}scale(e,t){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bl.makeScale(e,t)),this}rotate(e){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bl.makeRotation(-e)),this}translate(e,t){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bl=new Pt,Kc=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qc=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){let i={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Jt&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wr]:{primaries:e,whitePoint:n,transfer:Tr,toXYZ:Kc,fromXYZ:Qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:n,transfer:Jt,toXYZ:Kc,fromXYZ:Qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var Ht=Ad();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zs,Xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zs===void 0&&(zs=Ar("canvas")),zs.width=e.width,zs.height=e.height;let s=zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ar("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rd=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Qr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Ml(s[a].image)):r.push(Ml(s[a]))}else r=Ml(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}var Cd=0,Sl=new le,Pn=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Si,s=Si,r=Cn,a=Cs,l=mi,u=zn,h=i.DEFAULT_ANISOTROPY,p=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Qr(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=u,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tr:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case Ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tr:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case Ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=oc;Pn.DEFAULT_ANISOTROPY=1;var tn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Vt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,u=e.elements,h=u[0],p=u[4],c=u[8],o=u[1],_=u[5],f=u[9],T=u[2],g=u[6],d=u[10];if(Math.abs(p-o)<.01&&Math.abs(c-T)<.01&&Math.abs(f-g)<.01){if(Math.abs(p+o)<.1&&Math.abs(c+T)<.1&&Math.abs(f+g)<.1&&Math.abs(h+_+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(h+1)/2,v=(_+1)/2,y=(d+1)/2,M=(p+o)/4,m=(c+T)/4,S=(f+g)/4;return b>v&&b>y?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=m/n):v>y?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=S/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=m/r,s=S/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-f)*(g-f)+(c-T)*(c-T)+(o-p)*(o-p));return Math.abs(x)<.001&&(x=1),this.x=(g-f)/x,this.y=(c-T)/x,this.z=(o-p)/x,this.w=Math.acos((h+_+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this.w=Vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this.w=Vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tn(0,0,e,t),this.scissorTest=!1,this.viewport=new tn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],u=l.images?l.images[0]:l.image;u.width=e,u.height=t,u.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=u.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Rr=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends Pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var bt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,u,h,p,c,o,_,f,T,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,u,h,p,c,o,_,f,T,g)}set(e,t,n,s,r,a,l,u,h,p,c,o,_,f,T,g){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=l,d[13]=u,d[2]=h,d[6]=p,d[10]=c,d[14]=o,d[3]=_,d[7]=f,d[11]=T,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),a=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),u=Math.cos(s),h=Math.sin(s),p=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){let o=a*p,_=a*c,f=l*p,T=l*c;t[0]=u*p,t[4]=-u*c,t[8]=h,t[1]=_+f*h,t[5]=o-T*h,t[9]=-l*u,t[2]=T-o*h,t[6]=f+_*h,t[10]=a*u}else if(e.order==="YXZ"){let o=u*p,_=u*c,f=h*p,T=h*c;t[0]=o+T*l,t[4]=f*l-_,t[8]=a*h,t[1]=a*c,t[5]=a*p,t[9]=-l,t[2]=_*l-f,t[6]=T+o*l,t[10]=a*u}else if(e.order==="ZXY"){let o=u*p,_=u*c,f=h*p,T=h*c;t[0]=o-T*l,t[4]=-a*c,t[8]=f+_*l,t[1]=_+f*l,t[5]=a*p,t[9]=T-o*l,t[2]=-a*h,t[6]=l,t[10]=a*u}else if(e.order==="ZYX"){let o=a*p,_=a*c,f=l*p,T=l*c;t[0]=u*p,t[4]=f*h-_,t[8]=o*h+T,t[1]=u*c,t[5]=T*h+o,t[9]=_*h-f,t[2]=-h,t[6]=l*u,t[10]=a*u}else if(e.order==="YZX"){let o=a*u,_=a*h,f=l*u,T=l*h;t[0]=u*p,t[4]=T-o*c,t[8]=f*c+_,t[1]=c,t[5]=a*p,t[9]=-l*p,t[2]=-h*p,t[6]=_*c+f,t[10]=o-T*c}else if(e.order==="XZY"){let o=a*u,_=a*h,f=l*u,T=l*h;t[0]=u*p,t[4]=-c,t[8]=h*p,t[1]=o*c+T,t[5]=a*p,t[9]=_*c-f,t[2]=f*c-_,t[6]=l*p,t[10]=T*c+o}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pd,e,Id)}lookAt(e,t,n){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Ki.crossVectors(n,Wn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Ki.crossVectors(n,Wn)),Ki.normalize(),ca.crossVectors(Wn,Ki),s[0]=Ki.x,s[4]=ca.x,s[8]=Wn.x,s[1]=Ki.y,s[5]=ca.y,s[9]=Wn.y,s[2]=Ki.z,s[6]=ca.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],u=n[8],h=n[12],p=n[1],c=n[5],o=n[9],_=n[13],f=n[2],T=n[6],g=n[10],d=n[14],x=n[3],b=n[7],v=n[11],y=n[15],M=s[0],m=s[4],S=s[8],C=s[12],E=s[1],O=s[5],U=s[9],F=s[13],k=s[2],Z=s[6],de=s[10],I=s[14],Y=s[3],ee=s[7],V=s[11],re=s[15];return r[0]=a*M+l*E+u*k+h*Y,r[4]=a*m+l*O+u*Z+h*ee,r[8]=a*S+l*U+u*de+h*V,r[12]=a*C+l*F+u*I+h*re,r[1]=p*M+c*E+o*k+_*Y,r[5]=p*m+c*O+o*Z+_*ee,r[9]=p*S+c*U+o*de+_*V,r[13]=p*C+c*F+o*I+_*re,r[2]=f*M+T*E+g*k+d*Y,r[6]=f*m+T*O+g*Z+d*ee,r[10]=f*S+T*U+g*de+d*V,r[14]=f*C+T*F+g*I+d*re,r[3]=x*M+b*E+v*k+y*Y,r[7]=x*m+b*O+v*Z+y*ee,r[11]=x*S+b*U+v*de+y*V,r[15]=x*C+b*F+v*I+y*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],u=e[9],h=e[13],p=e[2],c=e[6],o=e[10],_=e[14],f=e[3],T=e[7],g=e[11],d=e[15],x=u*_-h*o,b=l*_-h*c,v=l*o-u*c,y=a*_-h*p,M=a*o-u*p,m=a*c-l*p;return t*(T*x-g*b+d*v)-n*(f*x-g*y+d*M)+s*(f*b-T*y+d*m)-r*(f*v-T*M+g*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],u=e[2],h=e[6],p=e[10];return t*(a*p-l*h)-n*(r*p-l*u)+s*(r*h-a*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],u=e[6],h=e[7],p=e[8],c=e[9],o=e[10],_=e[11],f=e[12],T=e[13],g=e[14],d=e[15],x=t*l-n*a,b=t*u-s*a,v=t*h-r*a,y=n*u-s*l,M=n*h-r*l,m=s*h-r*u,S=p*T-c*f,C=p*g-o*f,E=p*d-_*f,O=c*g-o*T,U=c*d-_*T,F=o*d-_*g,k=x*F-b*U+v*O+y*E-M*C+m*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/k;return e[0]=(l*F-u*U+h*O)*Z,e[1]=(s*U-n*F-r*O)*Z,e[2]=(T*m-g*M+d*y)*Z,e[3]=(o*M-c*m-_*y)*Z,e[4]=(u*E-a*F-h*C)*Z,e[5]=(t*F-s*E+r*C)*Z,e[6]=(g*v-f*m-d*b)*Z,e[7]=(p*m-o*v+_*b)*Z,e[8]=(a*U-l*E+h*S)*Z,e[9]=(n*E-t*U-r*S)*Z,e[10]=(f*M-T*v+d*x)*Z,e[11]=(c*v-p*M-_*x)*Z,e[12]=(l*C-a*O-u*S)*Z,e[13]=(t*O-n*C+s*S)*Z,e[14]=(T*b-f*y-g*x)*Z,e[15]=(p*y-c*b+o*x)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,u=e.z,h=r*a,p=r*l;return this.set(h*a+n,h*l-s*u,h*u+s*l,0,h*l+s*u,p*l+n,p*u-s*a,0,h*u-s*l,p*u+s*a,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,u=t._w,h=r+r,p=a+a,c=l+l,o=r*h,_=r*p,f=r*c,T=a*p,g=a*c,d=l*c,x=u*h,b=u*p,v=u*c,y=n.x,M=n.y,m=n.z;return s[0]=(1-(T+d))*y,s[1]=(_+v)*y,s[2]=(f-b)*y,s[3]=0,s[4]=(_-v)*M,s[5]=(1-(o+d))*M,s[6]=(g+x)*M,s[7]=0,s[8]=(f+b)*m,s[9]=(g-x)*m,s[10]=(1-(o+T))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Hs.set(s[0],s[1],s[2]).length(),l=Hs.set(s[4],s[5],s[6]).length(),u=Hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ci.copy(this);let h=1/a,p=1/l,c=1/u;return ci.elements[0]*=h,ci.elements[1]*=h,ci.elements[2]*=h,ci.elements[4]*=p,ci.elements[5]*=p,ci.elements[6]*=p,ci.elements[8]*=c,ci.elements[9]*=c,ci.elements[10]*=c,t.setFromRotationMatrix(ci),n.x=a,n.y=l,n.z=u,this}makePerspective(e,t,n,s,r,a,l=ni,u=!1){let h=this.elements,p=2*r/(t-e),c=2*r/(n-s),o=(t+e)/(t-e),_=(n+s)/(n-s),f,T;if(u)f=r/(a-r),T=a*r/(a-r);else if(l===ni)f=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(l===Er)f=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=p,h[4]=0,h[8]=o,h[12]=0,h[1]=0,h[5]=c,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=T,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=ni,u=!1){let h=this.elements,p=2/(t-e),c=2/(n-s),o=-(t+e)/(t-e),_=-(n+s)/(n-s),f,T;if(u)f=1/(a-r),T=a/(a-r);else if(l===ni)f=-2/(a-r),T=-(a+r)/(a-r);else if(l===Er)f=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=p,h[4]=0,h[8]=0,h[12]=o,h[1]=0,h[5]=c,h[9]=0,h[13]=_,h[2]=0,h[6]=0,h[10]=f,h[14]=T,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hs=new le,ci=new bt,Pd=new le(0,0,0),Id=new le(1,1,1),Ki=new le,ca=new le,Wn=new le,jc=new bt,eu=new Ct,On=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],u=s[1],h=s[5],p=s[9],c=s[2],o=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(o,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,_),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-c,_),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(o,_),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(l,_));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(o,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-p,_),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eu.setFromEuler(this),this.setFromQuaternion(eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ld=0,tu=new le,Vs=new Ct,Oi=new bt,ua=new le,yr=new le,Dd=new le,Nd=new Ct,nu=new le(1,0,0),iu=new le(0,1,0),su=new le(0,0,1),ru={type:"added"},Ud={type:"removed"},Gs={type:"childadded",child:null},wl={type:"childremoved",child:null},Tl=!0,El=!0,ii=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new le,t=new On,n=new Ct,s=new le(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Pt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Tl,this.matrixWorldAutoUpdate=El,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(nu,e)}rotateY(e){return this.rotateOnAxis(iu,e)}rotateZ(e){return this.rotateOnAxis(su,e)}translateOnAxis(e,t){return tu.copy(e).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nu,e)}translateY(e){return this.translateOnAxis(iu,e)}translateZ(e){return this.translateOnAxis(su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ua.copy(e):ua.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(yr,ua,this.up):Oi.lookAt(ua,yr,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Oi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ru),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):Tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ud),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ru),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,Dd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,Nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let u=l.shapes;if(Array.isArray(u))for(let h=0,p=u.length;h<p;h++){let c=u[h];r(e.shapes,c)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let u=0,h=this.material.length;u<h;u++)l.push(r(e.materials,this.material[u]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let u=this.animations[l];s.animations.push(r(e.animations,u))}}if(t){let l=a(e.geometries),u=a(e.materials),h=a(e.textures),p=a(e.images),c=a(e.shapes),o=a(e.skeletons),_=a(e.animations),f=a(e.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),c.length>0&&(n.shapes=c),o.length>0&&(n.skeletons=o),_.length>0&&(n.animations=_),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(l){let u=[];for(let h in l){let p=l[h];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),El}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),El=e}};ii.DEFAULT_UP=new le(0,1,0);var Fn=class extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fd={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let T of e.hand.values()){let g=t.getJointPose(T,n),d=this._getHandJoint(h,T);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let p=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],o=p.position.distanceTo(c.position),_=.02,f=.005;h.inputState.pinching&&o>_+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&o<=_-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Fd)))}return l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},gs={h:0,s:0,l:0};function Al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ft=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ht.workingColorSpace){if(e=wd(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Al(a,r,e+1/3),this.g=Al(a,r,e),this.b=Al(a,r,e-1/3)}return Ht.colorSpaceToWorking(this,s),this}setStyle(e,t=_n){function n(r){r!==void 0&&parseFloat(r)<1&&Rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let n=nh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return Ht.workingToColorSpace(Un.copy(this),e),Math.round(Vt(Un.r*255,0,255))*65536+Math.round(Vt(Un.g*255,0,255))*256+Math.round(Vt(Un.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.workingToColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,a=Math.max(n,s,r),l=Math.min(n,s,r),u,h,p=(l+a)/2;if(l===a)u=0,h=0;else{let c=a-l;switch(h=p<=.5?c/(a+l):c/(2-a-l),a){case n:u=(s-r)/c+(s<r?6:0);break;case s:u=(r-n)/c+2;break;case r:u=(n-s)/c+4;break}u/=6}return e.h=u,e.s=h,e.l=p,e}getRGB(e,t=Ht.workingColorSpace){return Ht.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=_n){Ht.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(gs),ui.s===0&&(ui.h=gs.h),gs.s===0&&(gs.h=ui.h);let n=yl(ui.h,gs.h,t),s=yl(ui.s,gs.s,t),r=yl(ui.l,gs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Ft;Ft.NAMES=nh;var fi=class extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new le,Bi=new le,Rl=new le,ki=new le,Ws=new le,qs=new le,au=new le,Cl=new le,Pl=new le,Il=new le,Ll=new tn,Dl=new tn,Nl=new tn,Cr=class i{constructor(e=new le,t=new le,n=new le){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hi.subVectors(s,t),Bi.subVectors(n,t),Rl.subVectors(e,t);let a=hi.dot(hi),l=hi.dot(Bi),u=hi.dot(Rl),h=Bi.dot(Bi),p=Bi.dot(Rl),c=a*h-l*l;if(c===0)return r.set(0,0,0),null;let o=1/c,_=(h*u-l*p)*o,f=(a*p-l*u)*o;return r.set(1-_-f,f,_)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,a,l,u){return this.getBarycoord(e,t,n,s,ki)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,ki.x),u.addScaledVector(a,ki.y),u.addScaledVector(l,ki.z),u)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ll.setScalar(0),Dl.setScalar(0),Nl.setScalar(0),Ll.fromBufferAttribute(e,t),Dl.fromBufferAttribute(e,n),Nl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ll,r.x),a.addScaledVector(Dl,r.y),a.addScaledVector(Nl,r.z),a}static isFrontFacing(e,t,n,s){return hi.subVectors(n,t),Bi.subVectors(e,t),hi.cross(Bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),hi.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Ws.subVectors(s,n),qs.subVectors(r,n),Cl.subVectors(e,n);let u=Ws.dot(Cl),h=qs.dot(Cl);if(u<=0&&h<=0)return t.copy(n);Pl.subVectors(e,s);let p=Ws.dot(Pl),c=qs.dot(Pl);if(p>=0&&c<=p)return t.copy(s);let o=u*c-p*h;if(o<=0&&u>=0&&p<=0&&u-p>0)return a=u/(u-p),t.copy(n).addScaledVector(Ws,a);Il.subVectors(e,r);let _=Ws.dot(Il),f=qs.dot(Il);if(f>=0&&_<=f)return t.copy(r);let T=_*h-u*f;if(T<=0&&h>=0&&f<=0)return l=h/(h-f),t.copy(n).addScaledVector(qs,l);let g=p*f-_*c;if(g<=0&&c-p>=0&&_-f>=0)return au.subVectors(r,s),l=(c-p)/(c-p+(_-f)),t.copy(s).addScaledVector(au,l);let d=1/(g+T+o);return a=T*d,l=o*d,t.copy(n).addScaledVector(Ws,a).addScaledVector(qs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ts=class{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,di):di.fromBufferAttribute(r,a),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_r),da.subVectors(this.max,_r),Xs.subVectors(e.a,_r),Ys.subVectors(e.b,_r),Zs.subVectors(e.c,_r),!Ul(Od,Xs,Ys,Zs,da)))return!1;Qi.subVectors(Ys,Xs),ji.subVectors(Zs,Ys),vs.subVectors(Xs,Zs);let t=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-vs.z,vs.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,vs.z,0,-vs.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-vs.y,vs.x,0];return Ul(t,Xs,Ys,Zs,da)?(fa.crossVectors(Qi,ji),t=[fa.x,fa.y,fa.z],Ul(t,Xs,Ys,Zs,da)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new le,new le,new le,new le,new le,new le,new le,new le],di=new le,ha=new ts,Xs=new le,Ys=new le,Zs=new le,Qi=new le,ji=new le,vs=new le,_r=new le,da=new le,fa=new le,xs=new le,Od=[1,0,0,0,1,0,0,0,1];function Ul(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xs.fromArray(i,r);let l=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),u=e.dot(xs),h=t.dot(xs),p=n.dot(xs);if(Math.max(-Math.max(u,h,p),Math.min(u,h,p))>l)return!1}return!0}var yn=new le,pa=new Nt,Bd=0,en=class extends Ei{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?_c(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Td(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ed(e,this.array)}};var bs=class extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ms=class extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}},kd=new ts,br=new le,Fl=new le,ns=class{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):kd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(Fl)),this.expandByPoint(br.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zd=0,ti=new bt,Ol=new ii,$s=new le,qn=new ts,Mr=new ts,bi=new le,ma=new le,ga=new le,Wt=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bd(e)?Ms:bs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(ma.addVectors(this.boundingBox.min,qn.min),ga.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(ma),this.boundingBox.expandByPoint(ga)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Mr.setFromBufferAttribute(l),this.morphTargetsRelative?(ma.addVectors(qn.min,Mr.min),ga.addVectors(qn.max,Mr.max),qn.expandByPoint(ma),qn.expandByPoint(ga)):(qn.expandByPoint(Mr.min),qn.expandByPoint(Mr.max))}qn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)bi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(bi));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],u=this.morphTargetsRelative;for(let h=0,p=l.count;h<p;h++)bi.fromBufferAttribute(l,h),u&&($s.fromBufferAttribute(e,h),bi.add($s)),s=Math.max(s,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],u=[],h=new Uint8Array(n.count);for(let C=0;C<n.count;C++)l[C]=new le,u[C]=new le;let p=new le,c=new le,o=new le,_=new Nt,f=new Nt,T=new Nt,g=new le,d=new le;function x(C,E,O){h[C]=h[E]=h[O]=1,p.fromBufferAttribute(n,C),c.fromBufferAttribute(n,E),o.fromBufferAttribute(n,O),_.fromBufferAttribute(r,C),f.fromBufferAttribute(r,E),T.fromBufferAttribute(r,O),c.sub(p),o.sub(p),f.sub(_),T.sub(_);let U=1/(f.x*T.y-T.x*f.y);isFinite(U)&&(g.copy(c).multiplyScalar(T.y).addScaledVector(o,-f.y).multiplyScalar(U),d.copy(o).multiplyScalar(f.x).addScaledVector(c,-T.x).multiplyScalar(U),l[C].add(g),l[E].add(g),l[O].add(g),u[C].add(d),u[E].add(d),u[O].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,E=b.length;C<E;++C){let O=b[C],U=O.start,F=O.count;for(let k=U,Z=Math.min(e.count,U+F);k<Z;k+=3)x(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let v=new le,y=new le,M=new le,m=new le;function S(C){M.fromBufferAttribute(s,C),m.copy(M);let E=l[C];v.copy(E),v.sub(M.multiplyScalar(M.dot(E))).normalize(),v.lengthSq()===0&&(Math.abs(m.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(m,v).normalize()),y.crossVectors(m,E);let U=y.dot(u[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,U)}for(let C=0,E=n.count;C<E;++C)h[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let o=0,_=n.count;o<_;o++)n.setXYZ(o,0,0,0);let s=new le,r=new le,a=new le,l=new le,u=new le,h=new le,p=new le,c=new le;if(e)for(let o=0,_=e.count;o<_;o+=3){let f=e.getX(o+0),T=e.getX(o+1),g=e.getX(o+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,T),a.fromBufferAttribute(t,g),p.subVectors(a,r),c.subVectors(s,r),p.cross(c),l.fromBufferAttribute(n,f),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,g),l.add(p),u.add(p),h.add(p),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(T,u.x,u.y,u.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let o=0,_=t.count;o<_;o+=3)s.fromBufferAttribute(t,o+0),r.fromBufferAttribute(t,o+1),a.fromBufferAttribute(t,o+2),p.subVectors(a,r),c.subVectors(s,r),p.cross(c),n.setXYZ(o+0,p.x,p.y,p.z),n.setXYZ(o+1,p.x,p.y,p.z),n.setXYZ(o+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bi.fromBufferAttribute(e,t),bi.normalize(),e.setXYZ(t,bi.x,bi.y,bi.z)}toNonIndexed(){function e(l,u){let h=l.array,p=l.itemSize,c=l.normalized,o=new h.constructor(u.length*p),_=0,f=0;for(let T=0,g=u.length;T<g;T++){l.isInterleavedBufferAttribute?_=u[T]*l.data.stride+l.offset:_=u[T]*p;for(let d=0;d<p;d++)o[f++]=h[_++]}return new en(o,p,c)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let u=s[l],h=e(u,n);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let u=[],h=r[l];for(let p=0,c=h.length;p<c;p++){let o=h[p],_=e(o,n);u.push(_)}t.morphAttributes[l]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let h=n[u];e.data.attributes[u]=h.toJSON(e.data)}let s={},r=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],p=[];for(let c=0,o=h.length;c<o;c++){let _=h[c];p.push(_.toJSON(e.data))}p.length>0&&(s[u]=p,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let p=s[h];this.setAttribute(h,p.clone(t))}let r=e.morphAttributes;for(let h in r){let p=[],c=r[h];for(let o=0,_=c.length;o<_;o++)p.push(c[o].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,p=a.length;h<p;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bl=new le,Hd=new le,Vd=new Pt,Xn=class{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bl.subVectors(n,t).cross(Hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Bl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vd.getNormalMatrix(e),s=this.coplanarPoint(Bl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gd=0,Ss=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Qr(),this.name="",this.type="Material",this.blending=bn,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=lr,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let u=r[l];delete u.metadata,a.push(u)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ft().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hi=new le,kl=new le,va=new le,xa=new le,Pr=class{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){kl.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),xa.copy(this.origin).sub(kl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(va),l=xa.dot(this.direction),u=-xa.dot(va),h=xa.lengthSq(),p=Math.abs(1-a*a),c,o,_,f;if(p>0)if(c=a*u-l,o=a*l-u,f=r*p,c>=0)if(o>=-f)if(o<=f){let T=1/p;c*=T,o*=T,_=c*(c+a*o+2*l)+o*(a*c+o+2*u)+h}else o=r,c=Math.max(0,-(a*o+l)),_=-c*c+o*(o+2*u)+h;else o=-r,c=Math.max(0,-(a*o+l)),_=-c*c+o*(o+2*u)+h;else o<=-f?(c=Math.max(0,-(-a*r+l)),o=c>0?-r:Math.min(Math.max(-r,-u),r),_=-c*c+o*(o+2*u)+h):o<=f?(c=0,o=Math.min(Math.max(-r,-u),r),_=o*(o+2*u)+h):(c=Math.max(0,-(a*r+l)),o=c>0?r:Math.min(Math.max(-r,-u),r),_=-c*c+o*(o+2*u)+h);else o=a>0?-r:r,c=Math.max(0,-(a*o+l)),_=-c*c+o*(o+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(kl).addScaledVector(va,o),_}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,u=n+a;return u<0?null:l<0?this.at(u,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,u,h=1/this.direction.x,p=1/this.direction.y,c=1/this.direction.z,o=this.origin;return h>=0?(n=(e.min.x-o.x)*h,s=(e.max.x-o.x)*h):(n=(e.max.x-o.x)*h,s=(e.min.x-o.x)*h),p>=0?(r=(e.min.y-o.y)*p,a=(e.max.y-o.y)*p):(r=(e.max.y-o.y)*p,a=(e.min.y-o.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),c>=0?(l=(e.min.z-o.z)*c,u=(e.max.z-o.z)*c):(l=(e.max.z-o.z)*c,u=(e.min.z-o.z)*c),n>u||l>s)||((l>n||n!==n)&&(n=l),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,u=l.x,h=l.y,p=l.z,c=e.x-a.x,o=e.y-a.y,_=e.z-a.z,f=t.x-a.x,T=t.y-a.y,g=t.z-a.z,d=n.x-a.x,x=n.y-a.y,b=n.z-a.z,v=Math.abs(u),y=Math.abs(h),M=Math.abs(p),m,S,C,E,O,U,F,k,Z,de,I,Y;if(v>=y&&v>=M?(C=u,U=c,Z=f,Y=d,u>=0?(m=h,S=p,E=o,O=_,F=T,k=g,de=x,I=b):(m=p,S=h,E=_,O=o,F=g,k=T,de=b,I=x)):y>=M?(C=h,U=o,Z=T,Y=x,h>=0?(m=p,S=u,E=_,O=c,F=g,k=f,de=b,I=d):(m=u,S=p,E=c,O=_,F=f,k=g,de=d,I=b)):(C=p,U=_,Z=g,Y=b,p>=0?(m=u,S=h,E=c,O=o,F=f,k=T,de=d,I=x):(m=h,S=u,E=o,O=c,F=T,k=f,de=x,I=d)),C===0)return null;let ee=m/C,V=S/C,re=1/C,Ie=E-ee*U,st=O-V*U,fe=F-ee*Z,L=k-V*Z,X=de-ee*Y,D=I-V*Y,P=X*L-D*fe,B=Ie*D-st*X,te=fe*st-L*Ie;if(s){if(P<0||B<0||te<0)return null}else if((P<0||B<0||te<0)&&(P>0||B>0||te>0))return null;let G=P+B+te;if(G===0)return null;let H=re*(P*U+B*Z+te*Y);return(G>0?H<0:H>0)?null:this.at(H/G,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ws=class extends Ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ou=new bt,ys=new Pr,ya=new ns,lu=new le,_a=new le,ba=new le,Ma=new le,cu=new le,uu=new le,hu=new le,Sa=new Nt,wa=new Nt,Ta=new Nt,zl=new tn,Ea=new tn,du=new le,Aa=new le,ft=class extends ii{constructor(e=new Wt,t=new ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let u=this.morphTargetInfluences;if(a&&u){Ea.setScalar(0);for(let h=0,p=a.length;h<p;h++){let c=u[h];c!==0&&(zl.fromBufferAttribute(a[h],t),l?Ea.addScaledVector(zl,c):Ea.addScaledVector(zl.sub(n),c))}n.add(Ea)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(ya.containsPoint(ys.origin)===!1&&(ys.intersectSphere(ya,lu)===null||ys.origin.distanceToSquared(lu)>(e.far-e.near)**2))&&(ou.copy(r).invert(),ys.copy(e.ray).applyMatrix4(ou),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,u=r.attributes.position,h=r.attributes.uv,p=r.attributes.uv1,c=r.attributes.normal,o=r.groups,_=r.drawRange;if(l!==null)if(Array.isArray(a))for(let f=0,T=o.length;f<T;f++){let g=o[f],d=a[g.materialIndex],x=Math.max(g.start,_.start),b=Math.min(l.count,Math.min(g.start+g.count,_.start+_.count));for(let v=x,y=b;v<y;v+=3){let M=l.getX(v),m=l.getX(v+1),S=l.getX(v+2);s=Ra(this,d,e,n,h,p,c,M,m,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,_.start),T=Math.min(l.count,_.start+_.count);for(let g=f,d=T;g<d;g+=3){let x=l.getX(g),b=l.getX(g+1),v=l.getX(g+2);s=Ra(this,a,e,n,h,p,c,x,b,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(a))for(let f=0,T=o.length;f<T;f++){let g=o[f],d=a[g.materialIndex],x=Math.max(g.start,_.start),b=Math.min(u.count,Math.min(g.start+g.count,_.start+_.count));for(let v=x,y=b;v<y;v+=3){let M=v,m=v+1,S=v+2;s=Ra(this,d,e,n,h,p,c,M,m,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,_.start),T=Math.min(u.count,_.start+_.count);for(let g=f,d=T;g<d;g+=3){let x=g,b=g+1,v=g+2;s=Ra(this,a,e,n,h,p,c,x,b,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Wd(i,e,t,n,s,r,a,l){let u;if(e.side===An?u=n.intersectTriangle(a,r,s,!0,l):u=n.intersectTriangle(s,r,a,e.side===Ci,l),u===null)return null;Aa.copy(l),Aa.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Aa);return h<t.near||h>t.far?null:{distance:h,point:Aa.clone(),object:i}}function Ra(i,e,t,n,s,r,a,l,u,h){i.getVertexAttribute("position",l,_a),i.getVertexAttribute("position",u,ba),i.getVertexAttribute("position",h,Ma);let p=Wd(i,e,t,n,_a,ba,Ma,du);if(p){let c=new le;Cr.getBarycoord(du,_a,ba,Ma,c),s&&(i.getVertexAttribute("uv",l,Sa),i.getVertexAttribute("uv",u,wa),i.getVertexAttribute("uv",h,Ta),p.uv=new Nt().addScaledVector(Sa,c.x).addScaledVector(wa,c.y).addScaledVector(Ta,c.z)),r&&(i.getVertexAttribute("uv1",l,Sa),i.getVertexAttribute("uv1",u,wa),i.getVertexAttribute("uv1",h,Ta),p.uv1=new Nt().addScaledVector(Sa,c.x).addScaledVector(wa,c.y).addScaledVector(Ta,c.z)),a&&(i.getVertexAttribute("normal",l,cu),i.getVertexAttribute("normal",u,uu),i.getVertexAttribute("normal",h,hu),p.normal=new le().addScaledVector(cu,c.x).addScaledVector(uu,c.y).addScaledVector(hu,c.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let o={a:l,b:u,c:h,normal:new le,materialIndex:0};Cr.getNormal(_a,ba,Ma,o.normal),p.face=o,p.barycoord=c}return p}var $a=class extends Pn{constructor(e=null,t=1,n=1,s,r,a,l,u,h=mn,p=mn,c,o){super(null,a,l,u,h,p,s,r,c,o),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class extends en{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var _s=new ns,qd=new Nt(.5,.5),Ca=new le,Gi=class{constructor(e=new Xn,t=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],u=r[2],h=r[3],p=r[4],c=r[5],o=r[6],_=r[7],f=r[8],T=r[9],g=r[10],d=r[11],x=r[12],b=r[13],v=r[14],y=r[15];if(s[0].setComponents(h-a,_-p,d-f,y-x).normalize(),s[1].setComponents(h+a,_+p,d+f,y+x).normalize(),s[2].setComponents(h+l,_+c,d+T,y+b).normalize(),s[3].setComponents(h-l,_-c,d-T,y-b).normalize(),n)s[4].setComponents(u,o,g,v).normalize(),s[5].setComponents(h-u,_-o,d-g,y-v).normalize();else if(s[4].setComponents(h-u,_-o,d-g,y-v).normalize(),t===ni)s[5].setComponents(h+u,_+o,d+g,y+v).normalize();else if(t===Er)s[5].setComponents(u,o,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(e){_s.center.set(0,0,0);let t=qd.distanceTo(e.center);return _s.radius=.7071067811865476+t,_s.applyMatrix4(e.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ca.x=s.normal.x>0?e.max.x:e.min.x,Ca.y=s.normal.y>0?e.max.y:e.min.y,Ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fu=new bt,Ja=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gi),n[s].setFromProjectionMatrix(fu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Gi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ir=class extends Pn{constructor(e=[],t=Wi,n,s,r,a,l,u,h,p){super(e,t,n,s,r,a,l,u,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ai=class extends Pn{constructor(e,t,n,s,r,a,l,u,h){super(e,t,n,s,r,a,l,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends Pn{constructor(e,t,n=Zn,s,r,a,l=mn,u=mn,h,p=Ti,c=1){if(p!==Ti&&p!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let o={width:e,height:t,depth:c};super(o,s,r,a,l,u,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Lr=class extends pi{constructor(e,t=Zn,n=Wi,s,r,a=mn,l=mn,u,h=Ti){let p={width:e,height:e,depth:1},c=[p,p,p,p,p,p];super(e,e,t,n,s,r,a,l,u,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Dr=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ri=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let u=[],h=[],p=[],c=[],o=0,_=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,s,a,2),f("x","z","y",1,-1,e,n,-t,s,a,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(p,3)),this.setAttribute("uv",new gt(c,2));function f(T,g,d,x,b,v,y,M,m,S,C){let E=v/m,O=y/S,U=v/2,F=y/2,k=M/2,Z=m+1,de=S+1,I=0,Y=0,ee=new le;for(let V=0;V<de;V++){let re=V*O-F;for(let Ie=0;Ie<Z;Ie++){let st=Ie*E-U;ee[T]=st*x,ee[g]=re*b,ee[d]=k,h.push(ee.x,ee.y,ee.z),ee[T]=0,ee[g]=0,ee[d]=M>0?1:-1,p.push(ee.x,ee.y,ee.z),c.push(Ie/m),c.push(1-V/S),I+=1}}for(let V=0;V<S;V++)for(let re=0;re<m;re++){let Ie=o+re+Z*V,st=o+re+Z*(V+1),fe=o+(re+1)+Z*(V+1),L=o+(re+1)+Z*V;u.push(Ie,st,L),u.push(st,fe,L),Y+=6}l.addGroup(_,Y,C),_+=Y,o+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Nr=class i extends Wt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],u=[],h=[],p=t/2,c=Math.PI/2*e,o=t,_=2*c+o,f=n*2+r,T=s+1,g=new le,d=new le;for(let x=0;x<=f;x++){let b=0,v=0,y=0,M=0;if(x<=n){let C=x/n,E=C*Math.PI/2;v=-p-e*Math.cos(E),y=e*Math.sin(E),M=-e*Math.cos(E),b=C*c}else if(x<=n+r){let C=(x-n)/r;v=-p+C*t,y=e,M=0,b=c+C*o}else{let C=(x-n-r)/n,E=C*Math.PI/2;v=p+e*Math.sin(E),y=e*Math.cos(E),M=e*Math.sin(E),b=c+o+C*c}let m=Math.max(0,Math.min(1,b/_)),S=0;x===0?S=-.5/s:x===f&&(S=.5/s);for(let C=0;C<=s;C++){let E=C/s,O=E*Math.PI*2,U=Math.sin(O),F=Math.cos(O);d.x=-y*F,d.y=v,d.z=y*U,l.push(d.x,d.y,d.z),g.set(-y*F,M,y*U),g.normalize(),u.push(g.x,g.y,g.z),h.push(E+S,m)}if(x>0){let C=(x-1)*T;for(let E=0;E<s;E++){let O=C+E,U=C+E+1,F=x*T+E,k=x*T+E+1;a.push(O,U,F),a.push(U,k,F)}}}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ur=class i extends Wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],u=[],h=new le,p=new Nt;a.push(0,0,0),l.push(0,0,1),u.push(.5,.5);for(let c=0,o=3;c<=t;c++,o+=3){let _=n+c/t*s;h.x=e*Math.cos(_),h.y=e*Math.sin(_),a.push(h.x,h.y,h.z),l.push(0,0,1),p.x=(a[o]/e+1)/2,p.y=(a[o+1]/e+1)/2,u.push(p.x,p.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ts=class i extends Wt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:u};let h=this;s=Math.floor(s),r=Math.floor(r);let p=[],c=[],o=[],_=[],f=0,T=[],g=n/2,d=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(p),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(_,2));function x(){let v=new le,y=new le,M=0,m=(t-e)/n;for(let S=0;S<=r;S++){let C=[],E=S/r,O=E*(t-e)+e;for(let U=0;U<=s;U++){let F=U/s,k=F*u+l,Z=Math.sin(k),de=Math.cos(k);y.x=O*Z,y.y=-E*n+g,y.z=O*de,c.push(y.x,y.y,y.z),v.set(Z,m,de).normalize(),o.push(v.x,v.y,v.z),_.push(F,1-E),C.push(f++)}T.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let E=T[C][S],O=T[C+1][S],U=T[C+1][S+1],F=T[C][S+1];(e>0||C!==0)&&(p.push(E,O,F),M+=3),(t>0||C!==r-1)&&(p.push(O,U,F),M+=3)}h.addGroup(d,M,0),d+=M}function b(v){let y=f,M=new Nt,m=new le,S=0,C=v===!0?e:t,E=v===!0?1:-1;for(let U=1;U<=s;U++)c.push(0,g*E,0),o.push(0,E,0),_.push(.5,.5),f++;let O=f;for(let U=0;U<=s;U++){let k=U/s*u+l,Z=Math.cos(k),de=Math.sin(k);m.x=C*de,m.y=g*E,m.z=C*Z,c.push(m.x,m.y,m.z),o.push(0,E,0),M.x=Z*.5+.5,M.y=de*.5*E+.5,_.push(M.x,M.y),f++}for(let U=0;U<s;U++){let F=y+U,k=O+U;v===!0?p.push(k,k+1,F):p.push(k+1,k,F),S+=3}h.addGroup(d,S,v===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ka=class i extends Wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),h(n),p(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(x){let b=new le,v=new le,y=new le;for(let M=0;M<t.length;M+=3)_(t[M+0],b),_(t[M+1],v),_(t[M+2],y),u(b,v,y,x)}function u(x,b,v,y){let M=y+1,m=[];for(let S=0;S<=M;S++){m[S]=[];let C=x.clone().lerp(v,S/M),E=b.clone().lerp(v,S/M),O=M-S;for(let U=0;U<=O;U++)U===0&&S===M?m[S][U]=C:m[S][U]=C.clone().lerp(E,U/O)}for(let S=0;S<M;S++)for(let C=0;C<2*(M-S)-1;C++){let E=Math.floor(C/2);C%2===0?(o(m[S][E+1]),o(m[S+1][E]),o(m[S][E])):(o(m[S][E+1]),o(m[S+1][E+1]),o(m[S+1][E]))}}function h(x){let b=new le;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(x),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function p(){let x=new le;for(let b=0;b<r.length;b+=3){x.x=r[b+0],x.y=r[b+1],x.z=r[b+2];let v=g(x)/2/Math.PI+.5,y=d(x)/Math.PI+.5;a.push(v,1-y)}f(),c()}function c(){for(let x=0;x<a.length;x+=6){let b=a[x+0],v=a[x+2],y=a[x+4],M=Math.max(b,v,y),m=Math.min(b,v,y);M>.9&&m<.1&&(b<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),y<.2&&(a[x+4]+=1))}}function o(x){r.push(x.x,x.y,x.z)}function _(x,b){let v=x*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function f(){let x=new le,b=new le,v=new le,y=new le,M=new Nt,m=new Nt,S=new Nt;for(let C=0,E=0;C<r.length;C+=9,E+=6){x.set(r[C+0],r[C+1],r[C+2]),b.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),M.set(a[E+0],a[E+1]),m.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),y.copy(x).add(b).add(v).divideScalar(3);let O=g(y);T(M,E+0,x,O),T(m,E+2,b,O),T(S,E+4,v,O)}}function T(x,b,v,y){y<0&&x.x===1&&(a[b]=x.x-1),v.x===0&&v.z===0&&(a[b]=y/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Fr=class i extends Ka{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var En=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),u=Math.floor(s),h=l+1,p=u+1,c=e/l,o=t/u,_=[],f=[],T=[],g=[];for(let d=0;d<p;d++){let x=d*o-a;for(let b=0;b<h;b++){let v=b*c-r;f.push(v,-x,0),T.push(0,0,1),g.push(b/l),g.push(1-d/u)}}for(let d=0;d<u;d++)for(let x=0;x<l;x++){let b=x+h*d,v=x+h*(d+1),y=x+1+h*(d+1),M=x+1+h*d;_.push(b,v,M),_.push(v,y,M)}this.setIndex(_),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(T,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Or=class i extends Wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(a+l,Math.PI),h=0,p=[],c=new le,o=new le,_=[],f=[],T=[],g=[];for(let d=0;d<=n;d++){let x=[],b=d/n,v=a+b*l,y=e*Math.cos(v),M=Math.sqrt(e*e-y*y),m=0;d===0&&a===0?m=.5/t:d===n&&u===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let C=S/t,E=s+C*r;c.x=-M*Math.cos(E),c.y=y,c.z=M*Math.sin(E),f.push(c.x,c.y,c.z),o.copy(c).normalize(),T.push(o.x,o.y,o.z),g.push(C+m,1-b),x.push(h++)}p.push(x)}for(let d=0;d<n;d++)for(let x=0;x<t;x++){let b=p[d][x+1],v=p[d][x],y=p[d+1][x],M=p[d+1][x+1];(d!==0||a>0)&&_.push(b,v,M),(d!==n-1||u<Math.PI)&&_.push(v,y,M)}this.setIndex(_),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(T,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(pu(s))s.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(pu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function kn(i){let e={};for(let t=0;t<i.length;t++){let n=Is(i[t]);for(let s in n)e[s]=n[s]}return e}function pu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ht.workingColorSpace}var ih={clone:Is,merge:kn},Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=Xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ft().setHex(s.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new le().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qa=class extends xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ja=class extends Ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eo=class extends Ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Js(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},to=class extends is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],u=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Gl:r=e,l=2*t-n;break;case Wl:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Gl:a=e,u=2*n-t;break;case Wl:a=1,u=n+s[1]-s[0];break;default:a=e-1,u=t}let h=(n-t)*.5,p=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(u-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,p=this._offsetPrev,c=this._offsetNext,o=this._weightPrev,_=this._weightNext,f=(n-t)/(s-t),T=f*f,g=T*f,d=-o*g+2*o*T-o*f,x=(1+o)*g+(-1.5-2*o)*T+(-.5+o)*f+1,b=(-1-_)*g+(1.5+_)*T+.5*f,v=_*g-_*T;for(let y=0;y!==l;++y)r[y]=d*a[p+y]+x*a[h+y]+b*a[u+y]+v*a[c+y];return r}},no=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,p=(n-t)/(s-t),c=1-p;for(let o=0;o!==l;++o)r[o]=a[h+o]*c+a[u+o]*p;return r}},io=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},so=class extends is{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,p=this.inTangents,c=this.outTangents;if(!p||!c){let f=(n-t)/(s-t),T=1-f;for(let g=0;g!==l;++g)r[g]=a[h+g]*T+a[u+g]*f;return r}let o=l*2,_=e-1;for(let f=0;f!==l;++f){let T=a[h+f],g=a[u+f],d=_*o+f*2,x=c[d],b=c[d+1],v=e*o+f*2,y=p[v],M=p[v+1],m=Jd(n,t,x,y,s);r[f]=sh(m,T,b,M,g)}return r}};function sh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function $d(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Jd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=sh(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let u=$d(r,e,t,n,s);if(Math.abs(u)<1e-10)break;r=Math.max(0,Math.min(1,r-l/u))}return r}var Yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Js(t,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Js(e.times,Array),values:Js(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Pa(e.settings)&&(n.settings={inTangents:Js(e.settings.inTangents,Array),outTangents:Js(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new so(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sr:t=this.InterpolantFactoryMethodDiscrete;break;case Wa:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth;break;case Hl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Pa(this.settings)&&(mu(this.settings.inTangents,e),mu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Pa(this.settings)&&(gu(this.settings.inTangents,e),gu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let u=n[l];if(typeof u=="number"&&isNaN(u)){Tt("KeyframeTrack: Time is not a valid number.",this,l,u),e=!1;break}if(a!==null&&a>u){Tt("KeyframeTrack: Out of order keys.",this,l,u,a),e=!1;break}a=u}if(s!==void 0&&Sd(s))for(let l=0,u=s.length;l!==u;++l){let h=s[l];if(isNaN(h)){Tt("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=e.length-1,a=1;for(let l=1;l<r;++l){let u=!1,h=e[l],p=e[l+1];if(h!==p&&(l!==1||h!==e[0]))if(s)u=!0;else{let c=l*n,o=c-n,_=c+n;for(let f=0;f!==n;++f){let T=t[c+f];if(T!==t[o+f]||T!==t[_+f]){u=!0;break}}}if(u){if(l!==a){e[a]=e[l];let c=l*n,o=a*n;for(let _=0;_!==n;++_)t[o+_]=t[c+_]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,u=a*n,h=0;h!==n;++h)t[u+h]=t[l+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Wa;var ss=class extends Yn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Sr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};ro.prototype.ValueTypeName="color";var ao=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};ao.prototype.ValueTypeName="number";var oo=class extends is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=(n-t)/(s-t),h=e*l;for(let p=h+l;h!==p;h+=4)Ct.slerpFlat(r,0,a,h-l,a,h,u);return r}},Br=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}};Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends Yn{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Sr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};lo.prototype.ValueTypeName="vector";var co=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,u,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){l++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,l),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,c){return h.push(p,c),this},this.removeHandler=function(p){let c=h.indexOf(p);return c!==-1&&h.splice(c,2),this},this.getHandler=function(p){for(let c=0,o=h.length;c<o;c+=2){let _=h[c],f=h[c+1];if(_.global&&(_.lastIndex=0),_.test(p))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rh=new co,uo=class{constructor(e){this.manager=e!==void 0?e:rh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};uo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ia=new le,La=new Ct,Mi=new le,Es=class extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ia,La,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,Mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ia,La,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,Mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},es=new le,vu=new Nt,xu=new Nt,Rn=class extends Es{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,vu,xu),t.subVectors(xu,vu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/u,t-=a.offsetY*n/h,s*=a.width/u,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ar=class extends Es{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,u=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=p*this.view.offsetY,u=l-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var si=class extends Wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ks=-90,Qs=1,as=class extends ii{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Ks,Qs,e,t);s.layers=this.layers,this.add(s);let r=new Rn(Ks,Qs,e,t);r.layers=this.layers,this.add(r);let a=new Rn(Ks,Qs,e,t);a.layers=this.layers,this.add(a);let l=new Rn(Ks,Qs,e,t);l.layers=this.layers,this.add(l);let u=new Rn(Ks,Qs,e,t);u.layers=this.layers,this.add(u);let h=new Rn(Ks,Qs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,u]=t;for(let h of t)this.remove(h);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,u,h,p]=this.children,c=e.getRenderTarget(),o=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(c,o,_),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},ho=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Mc="\\[\\]\\.:\\/",Kd=new RegExp("["+Mc+"]","g"),Sc="[^"+Mc+"]",Qd="[^"+Mc.replace("\\.","")+"]",jd=/((?:WC+[\/:])*)/.source.replace("WC",Sc),ef=/(WCOD+)?/.source.replace("WCOD",Qd),tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),nf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),sf=new RegExp("^"+jd+ef+tf+nf+"$"),rf=["material","materials","bones","map"],Da=["__proto__","constructor","prototype"],ql=class{constructor(e,t,n){let s=n||cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},cn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kd,"")}static parseTrackName(e){let t=sf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let u=n(l.children);if(u)return u}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Da.includes(n)||Da.includes(t.objectIndex)||Da.includes(s)||Da.includes(r)){Tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===h){h=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;Tt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=ql;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sv=new Float32Array(1);var yu=new bt,kr=class{constructor(e,t,n=0,s=1/0){this.ray=new Pr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new sr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yu),this}intersectObject(e,t=!0,n=[]){return Xl(e,this,n,t),n.sort(_u),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Xl(e[s],this,n,t);return n.sort(_u),n}};function _u(i,e){return i.distance-e.distance}function Xl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Xl(r[a],e,t,!0)}}var Yl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function wc(i,e,t,n){let s=af(n);switch(t){case fc:return i*e;case Wr:return i*e/s.components*s.byteLength;case vo:return i*e/s.components*s.byteLength;case ls:return i*e*2/s.components*s.byteLength;case xo:return i*e*2/s.components*s.byteLength;case pc:return i*e*3/s.components*s.byteLength;case mi:return i*e*4/s.components*s.byteLength;case yo:return i*e*4/s.components*s.byteLength;case qr:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bo:case So:return Math.max(i,16)*Math.max(e,8)/4;case _o:case Mo:return Math.max(i,8)*Math.max(e,8)/2;case wo:case To:case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eo:case $r:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wo:case qo:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yo:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Jr:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function af(i){switch(i){case zn:case cc:return{byteLength:1,components:1};case cr:case uc:case Jn:return{byteLength:2,components:1};case mo:case go:return{byteLength:2,components:4};case Zn:case po:case $n:return{byteLength:4,components:1};case hc:case dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ah(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pf(i){let e=new WeakMap;function t(u,h){let p=u.array,c=u.usage,o=p.byteLength,_=i.createBuffer();i.bindBuffer(h,_),i.bufferData(h,p,c),u.onUploadCallback();let f;if(p instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)f=i.HALF_FLOAT;else if(p instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)f=i.SHORT;else if(p instanceof Uint32Array)f=i.UNSIGNED_INT;else if(p instanceof Int32Array)f=i.INT;else if(p instanceof Int8Array)f=i.BYTE;else if(p instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:f,bytesPerElement:p.BYTES_PER_ELEMENT,version:u.version,size:o}}function n(u,h,p){let c=h.array,o=h.updateRanges;if(i.bindBuffer(p,u),o.length===0)i.bufferSubData(p,0,c);else{o.sort(s);let _=0;for(let f=1;f<o.length;f++){let T=o[_],g=o[f];g.start<=T.start+T.count+1?T.count=Math.max(T.count,g.start+g.count-T.start):(++_,o[_]=g)}o.length=_+1;for(let f=0,T=o.length;f<T;f++){let g=o[f];i.bufferSubData(p,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(u,h){return u.start-h.start}function r(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);let h=e.get(u);h&&(i.deleteBuffer(h.buffer),e.delete(u))}function l(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let c=e.get(u);(!c||c.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let p=e.get(u);if(p===void 0)e.set(u,t(u,h));else if(p.version<u.version){if(p.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,u,h),p.version=u.version}}return{get:r,remove:a,update:l}}var mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gf=`#ifdef USE_ALPHAHASH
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
#endif`,vf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bf=`#ifdef USE_AOMAP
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
#endif`,Mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sf=`#ifdef USE_BATCHING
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
#endif`,wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ef=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Af=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rf=`#ifdef USE_IRIDESCENCE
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
#endif`,Cf=`#ifdef USE_BUMPMAP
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
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bf=`#define PI 3.141592653589793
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
} // validated`,kf=`vec3 transformedNormal = objectNormal;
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
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",qf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tp=`#ifdef USE_GRADIENTMAP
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
}`,np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ap=`#ifdef USE_ANISOTROPY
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
#endif`,op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,dp=`uniform sampler2D dfgLUT;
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
}`,fp=`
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wp=`#if defined( USE_POINTS_UV )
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
#endif`,Tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ap=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Op=`#ifdef USE_NORMALMAP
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
#endif`,Bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jp=`float getShadowMask() {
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
}`,em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mm=`uniform sampler2D t2D;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform float backgroundBlurriness;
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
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
}`,bm=`#if DEPTH_PACKING == 3200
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
}`,Mm=`#define DISTANCE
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
}`,Sm=`#define DISTANCE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`uniform float scale;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Pm=`#define LAMBERT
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
}`,Im=`#define LAMBERT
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
}`,Lm=`#define MATCAP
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
}`,Dm=`#define MATCAP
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
}`,Nm=`#define NORMAL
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
}`,Um=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Om=`#define PHONG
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
}`,Bm=`#define STANDARD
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
}`,km=`#define STANDARD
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
}`,zm=`#define TOON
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
}`,Hm=`#define TOON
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
}`,Vm=`uniform float size;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,qm=`uniform vec3 color;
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
}`,Xm=`uniform float rotation;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:mf,alphahash_pars_fragment:gf,alphamap_fragment:vf,alphamap_pars_fragment:xf,alphatest_fragment:yf,alphatest_pars_fragment:_f,aomap_fragment:bf,aomap_pars_fragment:Mf,batching_pars_vertex:Sf,batching_vertex:wf,begin_vertex:Tf,beginnormal_vertex:Ef,bsdfs:Af,iridescence_fragment:Rf,bumpmap_pars_fragment:Cf,clipping_planes_fragment:Pf,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Lf,clipping_planes_vertex:Df,color_fragment:Nf,color_pars_fragment:Uf,color_pars_vertex:Ff,color_vertex:Of,common:Bf,defaultnormal_vertex:kf,displacementmap_pars_vertex:zf,displacementmap_vertex:Hf,emissivemap_fragment:Vf,emissivemap_pars_fragment:Gf,colorspace_fragment:Wf,colorspace_pars_fragment:qf,envmap_fragment:Xf,envmap_common_pars_fragment:Yf,envmap_pars_fragment:Zf,envmap_pars_vertex:$f,envmap_physical_pars_fragment:ap,envmap_vertex:Jf,fog_vertex:Kf,fog_pars_vertex:Qf,fog_fragment:jf,fog_pars_fragment:ep,gradientmap_pars_fragment:tp,lightmap_pars_fragment:np,lights_lambert_fragment:ip,lights_lambert_pars_fragment:sp,lights_pars_begin:rp,lights_toon_fragment:op,lights_toon_pars_fragment:lp,lights_phong_fragment:cp,lights_phong_pars_fragment:up,lights_physical_fragment:hp,lights_physical_pars_fragment:dp,lights_fragment_begin:fp,lights_fragment_maps:pp,lights_fragment_end:mp,lightprobes_pars_fragment:gp,logdepthbuf_fragment:vp,logdepthbuf_pars_fragment:xp,logdepthbuf_pars_vertex:yp,logdepthbuf_vertex:_p,map_fragment:bp,map_pars_fragment:Mp,map_particle_fragment:Sp,map_particle_pars_fragment:wp,metalnessmap_fragment:Tp,metalnessmap_pars_fragment:Ep,morphinstance_vertex:Ap,morphcolor_vertex:Rp,morphnormal_vertex:Cp,morphtarget_pars_vertex:Pp,morphtarget_vertex:Ip,normal_fragment_begin:Lp,normal_fragment_maps:Dp,normal_pars_fragment:Np,normal_pars_vertex:Up,normal_vertex:Fp,normalmap_pars_fragment:Op,clearcoat_normal_fragment_begin:Bp,clearcoat_normal_fragment_maps:kp,clearcoat_pars_fragment:zp,iridescence_pars_fragment:Hp,opaque_fragment:Vp,packing:Gp,premultiplied_alpha_fragment:Wp,project_vertex:qp,dithering_fragment:Xp,dithering_pars_fragment:Yp,roughnessmap_fragment:Zp,roughnessmap_pars_fragment:$p,shadowmap_pars_fragment:Jp,shadowmap_pars_vertex:Kp,shadowmap_vertex:Qp,shadowmask_pars_fragment:jp,skinbase_vertex:em,skinning_pars_vertex:tm,skinning_vertex:nm,skinnormal_vertex:im,specularmap_fragment:sm,specularmap_pars_fragment:rm,tonemapping_fragment:am,tonemapping_pars_fragment:om,transmission_fragment:lm,transmission_pars_fragment:cm,uv_pars_fragment:um,uv_pars_vertex:hm,uv_vertex:dm,worldpos_vertex:fm,background_vert:pm,background_frag:mm,backgroundCube_vert:gm,backgroundCube_frag:vm,cube_vert:xm,cube_frag:ym,depth_vert:_m,depth_frag:bm,distance_vert:Mm,distance_frag:Sm,equirect_vert:wm,equirect_frag:Tm,linedashed_vert:Em,linedashed_frag:Am,meshbasic_vert:Rm,meshbasic_frag:Cm,meshlambert_vert:Pm,meshlambert_frag:Im,meshmatcap_vert:Lm,meshmatcap_frag:Dm,meshnormal_vert:Nm,meshnormal_frag:Um,meshphong_vert:Fm,meshphong_frag:Om,meshphysical_vert:Bm,meshphysical_frag:km,meshtoon_vert:zm,meshtoon_frag:Hm,points_vert:Vm,points_frag:Gm,shadow_vert:Wm,shadow_frag:qm,sprite_vert:Xm,sprite_frag:Ym},Ls=class extends In{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ir(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:As});r.uniforms.tEquirect.value=t;let a=new ft(s,r),l=t.minFilter;return t.minFilter===Cs&&(t.minFilter=Cn),new as(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},jo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new as(1,10,null),this._boxMesh=new ft(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Wi||e.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=oh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ah(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ah(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function el(i,e,t){return new Ls(i,{minFilter:Cs,generateMipmaps:e,type:Jn,colorSpace:wr,depthBuffer:t})}function hr(i,e,t){return new xn({name:i,uniforms:e,vertexShader:Ot.cube_vert,fragmentShader:t,side:An,blending:As,depthTest:!1,depthWrite:!1})}function ah(i){return hr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function oh(i){return hr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zm=256,lh=256,$m=512,Ac=class{constructor(e){this._cubeMapGenerator=new jo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Jo(6/r),16),Zm),l=Math.min(2*a,lh),u=2/l,h=2/a,p=Math.max(Math.sqrt(Math.max(r*r-h*h/3-u*u/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=el(a,!1,!1),n.texture.minFilter=Cn);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Jm());let o=this._blurMaterial.uniforms;return o.envMap.value=c.texture,o.falloff.value=-.5/(p*p),o.level.value=Math.log2(c.width/l),o.sourceSize.value=l,o.radius.value=a>16?Math.ceil(4*p/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Wi||e.mapping===os?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Jo(s),lh),$m);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=el(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Jm(){return hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var it={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Li={basic:{uniforms:kn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:kn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ft(0)},envMapIntensity:{value:1}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:kn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:kn([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:kn([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:kn([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:kn([it.points,it.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:kn([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:kn([it.common,it.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:kn([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:kn([it.sprite,it.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distance:{uniforms:kn([it.common,it.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distance_vert,fragmentShader:Ot.distance_frag},shadow:{uniforms:kn([it.lights,it.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Li.physical={uniforms:kn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var Ko={r:0,b:0,g:0},Km=new bt,Rh=new Pt;Rh.set(-1,0,0,0,1,0,0,0,1);function Qm(i,e,t,n,s,r){let a=new Ft(0),l=s===!0?0:1,u,h,p=null,c=0,o=null,_=new WeakMap,f=null;function T(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let m=M.mapping;(m===Wi||m===os||m===Vr||m===Gr)&&y.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(y):M=e.get(M)}return M}function g(y){let M=y.background,m=_.get(y);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},_.set(y,m));let S=y.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==S){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;f===null&&(f=new Ac(i)),m.renderTarget=f.fromTexture(M,S,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function d(y){let M=!1,m=T(y);m===null?b(a,l):m&&m.isColor&&(b(m,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,M){let m=T(M);m&&m.isCubeTexture?(h===void 0&&(h=new ft(new Ri(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Is(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Rh),h.material.toneMapped=Ht.getTransfer(m.colorSpace)!==Jt,(p!==m||c!==m.version||o!==i.toneMapping)&&(h.material.needsUpdate=!0,p=m,c=m.version,o=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(u===void 0&&(u=new ft(new En(2,2),new xn({name:"BackgroundMaterial",uniforms:Is(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=m,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.toneMapped=Ht.getTransfer(m.colorSpace)!==Jt,m.matrixAutoUpdate===!0&&m.updateMatrix(),u.material.uniforms.uvTransform.value.copy(m.matrix),(p!==m||c!==m.version||o!==i.toneMapping)&&(u.material.needsUpdate=!0,p=m,c=m.version,o=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function b(y,M){y.getRGB(Ko,bc(i)),t.buffers.color.setClear(Ko.r,Ko.g,Ko.b,M,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),_=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),l=M,b(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,b(a,l)},render:d,addToRenderList:x,dispose:v}}function jm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=o(null),r=s,a=!1;function l(O,U,F,k,Z){let de=!1,I=c(O,k,F,U);r!==I&&(r=I,h(r.object)),de=_(O,k,F,Z),de&&f(O,k,F,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(de||a)&&(a=!1,v(O,U,F,k),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function u(){return i.createVertexArray()}function h(O){return i.bindVertexArray(O)}function p(O){return i.deleteVertexArray(O)}function c(O,U,F,k){let Z=k.wireframe===!0,de=n[U.id];de===void 0&&(de={},n[U.id]=de);let I=O.isInstancedMesh===!0?O.id:0,Y=de[I];Y===void 0&&(Y={},de[I]=Y);let ee=Y[F.id];ee===void 0&&(ee={},Y[F.id]=ee);let V=ee[Z];return V===void 0&&(V=o(u()),ee[Z]=V),V}function o(O){let U=[],F=[],k=[];for(let Z=0;Z<t;Z++)U[Z]=0,F[Z]=0,k[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:F,attributeDivisors:k,object:O,attributes:{},index:null}}function _(O,U,F,k){let Z=r.attributes,de=U.attributes,I=0,Y=F.getAttributes();for(let ee in Y)if(Y[ee].location>=0){let re=Z[ee],Ie=de[ee];if(Ie===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(Ie=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(Ie=O.instanceColor)),re===void 0||re.attribute!==Ie||Ie&&re.data!==Ie.data)return!0;I++}return r.attributesNum!==I||r.index!==k}function f(O,U,F,k){let Z={},de=U.attributes,I=0,Y=F.getAttributes();for(let ee in Y)if(Y[ee].location>=0){let re=de[ee];re===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(re=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(re=O.instanceColor));let Ie={};Ie.attribute=re,re&&re.data&&(Ie.data=re.data),Z[ee]=Ie,I++}r.attributes=Z,r.attributesNum=I,r.index=k}function T(){let O=r.newAttributes;for(let U=0,F=O.length;U<F;U++)O[U]=0}function g(O){d(O,0)}function d(O,U){let F=r.newAttributes,k=r.enabledAttributes,Z=r.attributeDivisors;F[O]=1,k[O]===0&&(i.enableVertexAttribArray(O),k[O]=1),Z[O]!==U&&(i.vertexAttribDivisor(O,U),Z[O]=U)}function x(){let O=r.newAttributes,U=r.enabledAttributes;for(let F=0,k=U.length;F<k;F++)U[F]!==O[F]&&(i.disableVertexAttribArray(F),U[F]=0)}function b(O,U,F,k,Z,de,I){I===!0?i.vertexAttribIPointer(O,U,F,Z,de):i.vertexAttribPointer(O,U,F,k,Z,de)}function v(O,U,F,k){T();let Z=k.attributes,de=F.getAttributes(),I=U.defaultAttributeValues;for(let Y in de){let ee=de[Y];if(ee.location>=0){let V=Z[Y];if(V===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(V=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(V=O.instanceColor)),V!==void 0){let re=V.normalized,Ie=V.itemSize,st=e.get(V);if(st===void 0)continue;let fe=st.buffer,L=st.type,X=st.bytesPerElement,D=L===i.INT||L===i.UNSIGNED_INT||V.gpuType===po;if(V.isInterleavedBufferAttribute){let P=V.data,B=P.isInterleavedBuffer===!0?P.stride:P.itemSize,te=V.offset;if(P.isInstancedInterleavedBuffer||P.isInstancedBufferAttribute){for(let G=0;G<ee.locationSize;G++)d(ee.location+G,P.meshPerAttribute);O.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let G=0;G<ee.locationSize;G++)g(ee.location+G);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let G=0;G<ee.locationSize;G++)b(ee.location+G,Ie/ee.locationSize,L,re,B*X,(te+Ie/ee.locationSize*G)*X,D)}else{if(V.isInstancedBufferAttribute){for(let P=0;P<ee.locationSize;P++)d(ee.location+P,V.meshPerAttribute);O.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let P=0;P<ee.locationSize;P++)g(ee.location+P);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let P=0;P<ee.locationSize;P++)b(ee.location+P,Ie/ee.locationSize,L,re,Ie*X,Ie/ee.locationSize*P*X,D)}}else if(I!==void 0){let re=I[Y];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(ee.location,re);break;case 3:i.vertexAttrib3fv(ee.location,re);break;case 4:i.vertexAttrib4fv(ee.location,re);break;default:i.vertexAttrib1fv(ee.location,re)}}}}x()}function y(){C();for(let O in n){let U=n[O];for(let F in U){let k=U[F];for(let Z in k){let de=k[Z];for(let I in de)p(de[I].object),delete de[I];delete k[Z]}}delete n[O]}}function M(O){if(n[O.id]===void 0)return;let U=n[O.id];for(let F in U){let k=U[F];for(let Z in k){let de=k[Z];for(let I in de)p(de[I].object),delete de[I];delete k[Z]}}delete n[O.id]}function m(O){for(let U in n){let F=n[U];for(let k in F){let Z=F[k];if(Z[O.id]===void 0)continue;let de=Z[O.id];for(let I in de)p(de[I].object),delete de[I];delete Z[O.id]}}}function S(O){for(let U in n){let F=n[U],k=O.isInstancedMesh===!0?O.id:0,Z=F[k];if(Z!==void 0){for(let de in Z){let I=Z[de];for(let Y in I)p(I[Y].object),delete I[Y];delete Z[de]}delete F[k],Object.keys(F).length===0&&delete n[U]}}}function C(){E(),a=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:E,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:T,enableAttribute:g,disableUnusedAttributes:x}}function e0(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,p){p!==0&&(i.drawArraysInstanced(n,u,h,p),t.update(h,n,p))}function l(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,p);let o=0;for(let _=0;_<p;_++)o+=h[_];t.update(o,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function t0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==mi&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(m){let S=m===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==zn&&m!==$n&&!S&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",p=u(h);p!==h&&(Rt("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);let c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),o=t.logarithmicDepthBuffer===!0&&c===!1;t.reversedDepthBuffer===!0&&c===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&c===!0&&Rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:o,reversedDepthBuffer:c,maxTextures:_,maxVertexTextures:f,maxTextureSize:T,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:v,maxSamples:y,samples:M}}function n0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Xn,l=new Pt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(c,o){let _=c.length!==0||o||n!==0||s;return s=o,n=c.length,_},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,o){t=p(c,o,0)},this.setState=function(c,o,_){let f=c.clippingPlanes,T=c.clipIntersection,g=c.clipShadows,d=i.get(c);if(!s||f===null||f.length===0||r&&!g)r?p(null):h();else{let x=r?0:n,b=x*4,v=d.clippingState||null;u.value=v,v=p(f,o,b,_);for(let y=0;y!==b;++y)v[y]=t[y];d.clippingState=v,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=x}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(c,o,_,f){let T=c!==null?c.length:0,g=null;if(T!==0){if(g=u.value,f!==!0||g===null){let d=_+T*4,x=o.matrixWorldInverse;l.getNormalMatrix(x),(g===null||g.length<d)&&(g=new Float32Array(d));for(let b=0,v=_;b!==T;++b,v+=4)a.copy(c[b]).applyMatrix4(x,l),a.normal.toArray(g,v),g[v+3]=a.constant}u.value=g,u.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,g}}var ch=256,i0=3,s0=20,Ch=256,Ph=16,r0=3,a0=new le,o0=new Ft,tl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=a0}=r,u=this._renderer;this._setSize(a);let h=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);let c=u.autoClear,o=u.autoClearColor,_=u.autoClearDepth,f=u.autoClearStencil,T=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,T===null&&(e.background=u.getClearColor(o0));let g=new as(n,s,p);return g.position.copy(l),g.update(u,e),u.autoClear=c,u.autoClearColor=o,u.autoClearDepth=_,u.autoClearStencil=f,e.background=T,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ch,Jo(e))}_fromTexture(e,t){e.mapping===Wi||e.mapping===os?this._setSize(e.image.length===0?ch:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=el(e,!1,!1),n=Math.log2(e)-i0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=el(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=l0(),this._integrationMaterial=c0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ph);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-r0)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let u=l>0?Math.log2(t)+.5*Math.log2(6/(Ch*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=u,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=u0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function l0(){return hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ch}u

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
	`)}function c0(){return hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ph}},`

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
	`)}function u0(){return hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s0}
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
	`)}function h0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(o,_=!1){return o==null?null:_?a(o):r(o)}function r(o){if(o&&o.isTexture){let _=o.mapping;if(_===Vr||_===Gr)if(e.has(o)){let f=e.get(o).texture;return l(f,o.mapping)}else{let f=o.image;if(f&&f.height>0){let T=new Ls(f.height);return T.fromEquirectangularTexture(i,o),e.set(o,T),o.addEventListener("dispose",h),l(T.texture,o.mapping)}else return null}}return o}function a(o){if(o&&o.isTexture&&o.isPMREMTexture!==!0){let _=o.mapping,f=_===Vr||_===Gr,T=_===Wi||_===os;if(f||T){let g=t.get(o),d=g!==void 0?g.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return n===null&&(n=new tl(i)),g=f?n.fromEquirectangular(o,g):n.fromCubemap(o,g),g.texture.pmremVersion=o.pmremVersion,t.set(o,g),g.texture;if(g!==void 0)return g.texture;{let x=o.image;return f&&x&&x.height>0||T&&x&&u(x)?(n===null&&(n=new tl(i)),g=f?n.fromEquirectangular(o):n.fromCubemap(o),g.texture.pmremVersion=o.pmremVersion,t.set(o,g),o.addEventListener("dispose",p),g.texture):null}}}return o}function l(o,_){return _===Vr?o.mapping=Wi:_===Gr&&(o.mapping=os),o}function u(o){let _=0,f=6;for(let T=0;T<f;T++)o[T]!==void 0&&_++;return _===f}function h(o){let _=o.target;_.removeEventListener("dispose",h);let f=e.get(_);f!==void 0&&(e.delete(_),f.dispose())}function p(o){let _=o.target;_.removeEventListener("dispose",p);let f=t.get(_);f!==void 0&&(t.delete(_),f.dispose())}function c(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:c}}function d0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wi("WebGLRenderer: "+n+" extension not supported."),s}}}function f0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function l(f){u(f.target)}function u(f){f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",l),delete s[f.id],a.unregister(f);let T=r.get(f);T&&(e.remove(T),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function h(f,T){return s[T.id]!==void 0||(T.addEventListener("dispose",l),s[T.id]=new WeakRef(T),a.register(T,T.id,T),t.memory.geometries++),T}function p(f){let T=f.attributes;for(let g in T)e.update(T[g],i.ARRAY_BUFFER)}function c(f){let T=f.index,g=f.attributes.position,d=0;if(g===void 0)return;let x=T!==null?T.count:g.count-1,b=g.count>=65535?Ms:bs,v=new b(Math.ceil(x/3)*6,1),y=v.array;if(T!==null){let m=T.array;d=T.version;for(let S=0,C=0;S<x;S+=3){let E=m[S+0],O=m[S+1],U=m[S+2];y[C++]=E,y[C++]=O,y[C++]=O,y[C++]=U,y[C++]=U,y[C++]=E}}else{d=g.version;for(let m=0,S=0;m<x;m+=3){let C=m+0,E=m+1,O=m+2;y[S++]=C,y[S++]=E,y[S++]=E,y[S++]=O,y[S++]=O,y[S++]=C}}v.version=d;let M=r.get(f);M&&e.remove(M),r.set(f,v)}function o(f){let T=r.get(f);if(T){let g=f.index;g!==null&&T.version<g.version&&c(f)}else c(f);return r.get(f)}function _(){for(let f in s){let T=s[f].deref();T!==void 0&&u(T)}}return{get:h,update:p,getWireframeAttribute:o,dispose:_}}function p0(i,e,t){let n;function s(c){n=c}let r,a;function l(c){r=c.type,a=c.bytesPerElement}function u(c,o){i.drawElements(n,o,r,c*a),t.update(o,n,1)}function h(c,o,_){_!==0&&(i.drawElementsInstanced(n,o,r,c*a,_),t.update(o,n,_))}function p(c,o,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,c,0,_);let T=0;for(let g=0;g<_;g++)T+=o[g];t.update(T,n,1)}this.setMode=s,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=p}function m0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function g0(i,e,t){let n=new WeakMap,s=new tn;function r(a,l,u){let h=a.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,c=p!==void 0?p.length:0,o=n.get(l);if(o===void 0||o.count!==c){let C=function(){m.dispose(),n.delete(l),l.removeEventListener("dispose",C)};o!==void 0&&o.texture.dispose();let _=l.morphAttributes.position!==void 0,f=l.morphAttributes.normal!==void 0,T=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],x=l.morphAttributes.color||[],b=0;_===!0&&(b=1),f===!0&&(b=2),T===!0&&(b=3);let v=l.attributes.position.count*b,y=1;v>e.maxTextureSize&&(y=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*y*4*c),m=new Rr(M,v,y,c);m.type=$n,m.needsUpdate=!0;let S=b*4;for(let E=0;E<c;E++){let O=g[E],U=d[E],F=x[E],k=v*y*4*E;for(let Z=0;Z<O.count;Z++){let de=Z*S;_===!0&&(s.fromBufferAttribute(O,Z),M[k+de+0]=s.x,M[k+de+1]=s.y,M[k+de+2]=s.z,M[k+de+3]=0),f===!0&&(s.fromBufferAttribute(U,Z),M[k+de+4]=s.x,M[k+de+5]=s.y,M[k+de+6]=s.z,M[k+de+7]=0),T===!0&&(s.fromBufferAttribute(F,Z),M[k+de+8]=s.x,M[k+de+9]=s.y,M[k+de+10]=s.z,M[k+de+11]=F.itemSize===4?s.w:1)}}o={count:c,texture:m,size:new Nt(v,y)},n.set(l,o),l.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let T=0;T<h.length;T++)_+=h[T];let f=l.morphTargetsRelative?1:1-_;u.getUniforms().setValue(i,"morphTargetBaseInfluence",f),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",o.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",o.size)}return{update:r}}function v0(i,e,t,n,s){let r=new WeakMap;function a(h){let p=s.render.frame,c=h.geometry,o=e.get(h,c);if(r.get(o)!==p&&(e.update(o),r.set(o,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),r.get(h)!==p&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,p))),h.isSkinnedMesh){let _=h.skeleton;r.get(_)!==p&&(_.update(),r.set(_,p))}return o}function l(){r=new WeakMap}function u(h){let p=h.target;p.removeEventListener("dispose",u),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:a,dispose:l}}var x0={[ec]:"LINEAR_TONE_MAPPING",[tc]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[ic]:"ACES_FILMIC_TONE_MAPPING",[rc]:"AGX_TONE_MAPPING",[ac]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};function y0(i,e,t,n,s,r){let a=new In(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,h=null,p=new Wt;p.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new gt([0,2,0,0,2,0],2));let c=new Qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),o=new ft(p,c),_=new ar(-1,1,1,-1,0,1),f=null,T=null,g=!1,d,x=null,b=[],v=!1,y=performance.now();this.setSize=function(M,m){a.setSize(M,m),l!==null&&l.setSize(M,m),u!==null&&u.setSize(M,m);for(let S=0;S<b.length;S++){let C=b[S];C.setSize&&C.setSize(M,m)}},this.setEffects=function(M){b=M,v=b.length>0&&b[0].isRenderPass===!0;let m=a.width,S=a.height;b.length>0&&l===null&&(l=new In(m,S,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),u=new In(m,S,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&b.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&h===null&&(h=new pi(m,S),r===!0&&(h.format=Pi,h.type=Ps)),a.dispose(),a.depthTexture=C?h:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<b.length;E++){let O=b[E];O.setSize&&O.setSize(m,S),C&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(h)}},this.begin=function(M,m){if(g||M.toneMapping===ri&&b.length===0)return!1;if(x=m,m!==null){let S=m.width,C=m.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return v===!1&&M.setRenderTarget(a),d=M.toneMapping,M.toneMapping=ri,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=d,g=!0;let m=performance.now(),S=(m-y)/1e3;y=m;let C=a,E=l;for(let O=0;O<b.length;O++){let U=b[O];U.enabled!==!1&&(U.render(M,E,C,S),U.needsSwap!==!1&&(C=E,E=E===l?u:l))}if(f!==M.outputColorSpace||T!==M.toneMapping){f=M.outputColorSpace,T=M.toneMapping,c.defines={},Ht.getTransfer(f)===Jt&&(c.defines.SRGB_TRANSFER="");let O=x0[T];O&&(c.defines[O]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(x),M.render(o,_),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h!==null&&h.dispose(),p.dispose(),c.dispose()}}var Ih=new Pn,Lh=new pi(1,1),Dh=new Lr(1),Nh=new Rr,Uh=new Za,Fh=new Ir,uh=[],hh=[],dh=new Float32Array(16),fh=new Float32Array(9),ph=new Float32Array(4);function dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=uh[s];if(r===void 0&&(r=new Float32Array(s),uh[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function il(i,e){let t=hh[e];t===void 0&&(t=new Int32Array(e),hh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function b0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2fv(this.addr,e),Sn(t,e)}}function M0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;i.uniform3fv(this.addr,e),Sn(t,e)}}function S0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4fv(this.addr,e),Sn(t,e)}}function w0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;ph.set(n),i.uniformMatrix2fv(this.addr,!1,ph),Sn(t,n)}}function T0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;fh.set(n),i.uniformMatrix3fv(this.addr,!1,fh),Sn(t,n)}}function E0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;dh.set(n),i.uniformMatrix4fv(this.addr,!1,dh),Sn(t,n)}}function A0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function R0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2iv(this.addr,e),Sn(t,e)}}function C0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3iv(this.addr,e),Sn(t,e)}}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4iv(this.addr,e),Sn(t,e)}}function I0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function L0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2uiv(this.addr,e),Sn(t,e)}}function D0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3uiv(this.addr,e),Sn(t,e)}}function N0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4uiv(this.addr,e),Sn(t,e)}}function sl(i){return i.version===0&&(i.compareFunction=vc,i.needsUpdate=!0),i}function U0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sl(Lh):r=Ih,t.setTexture2D(e||r,s)}function F0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Uh,s)}function O0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sl(Dh):r=Fh,t.setTextureCube(e||r,s)}function B0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nh,s)}function k0(i){switch(i){case 5126:return _0;case 35664:return b0;case 35665:return M0;case 35666:return S0;case 35674:return w0;case 35675:return T0;case 35676:return E0;case 5124:case 35670:return A0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return P0;case 5125:return I0;case 36294:return L0;case 36295:return D0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return O0;case 36289:case 36303:case 36311:case 36292:return B0}}function z0(i,e){i.uniform1fv(this.addr,e)}function H0(i,e){let t=dr(e,this.size,2);i.uniform2fv(this.addr,t)}function V0(i,e){let t=dr(e,this.size,3);i.uniform3fv(this.addr,t)}function G0(i,e){let t=dr(e,this.size,4);i.uniform4fv(this.addr,t)}function W0(i,e){let t=dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function q0(i,e){let t=dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function X0(i,e){let t=dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Y0(i,e){i.uniform1iv(this.addr,e)}function Z0(i,e){i.uniform2iv(this.addr,e)}function $0(i,e){i.uniform3iv(this.addr,e)}function J0(i,e){i.uniform4iv(this.addr,e)}function K0(i,e){i.uniform1uiv(this.addr,e)}function Q0(i,e){i.uniform2uiv(this.addr,e)}function j0(i,e){i.uniform3uiv(this.addr,e)}function eg(i,e){i.uniform4uiv(this.addr,e)}function tg(i,e,t){let n=this.cache,s=e.length,r=il(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sl(Lh):a=Ih;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function ng(i,e,t){let n=this.cache,s=e.length,r=il(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Uh,r[a])}function ig(i,e,t){let n=this.cache,s=e.length,r=il(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=sl(Dh):a=Fh;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function sg(i,e,t){let n=this.cache,s=e.length,r=il(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Nh,r[a])}function rg(i){switch(i){case 5126:return z0;case 35664:return H0;case 35665:return V0;case 35666:return G0;case 35674:return W0;case 35675:return q0;case 35676:return X0;case 5124:case 35670:return Y0;case 35667:case 35671:return Z0;case 35668:case 35672:return $0;case 35669:case 35673:return J0;case 5125:return K0;case 36294:return Q0;case 36295:return j0;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}var Rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=k0(t.type)}},Cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rg(t.type)}},Pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function mh(i,e){i.seq.push(e),i.map[e.id]=e}function ag(i,e,t){let n=i.name,s=n.length;for(Tc.lastIndex=0;;){let r=Tc.exec(n),a=Tc.lastIndex,l=r[1],u=r[2]==="]",h=r[3];if(u&&(l=l|0),h===void 0||h==="["&&a+2===s){mh(t,h===void 0?new Rc(l,i,e):new Cc(l,i,e));break}else{let c=t.map[l];c===void 0&&(c=new Pc(l),mh(t,c)),t=c}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);ag(l,u,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],u=n[l.id];u.needsUpdate!==!1&&l.setValue(e,u.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function gh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var og=37297,lg=0;function cg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var vh=new Pt;function ug(i){Ht._getMatrix(vh,Ht.workingColorSpace,i);let e=`mat3( ${vh.elements.map(t=>t.toFixed(4))} )`;switch(Ht.getTransfer(i)){case Tr:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+cg(i.getShaderSource(e),l)}else return r}function hg(i,e){let t=ug(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dg={[ec]:"Linear",[tc]:"Reinhard",[nc]:"Cineon",[ic]:"ACESFilmic",[rc]:"AgX",[ac]:"Neutral",[sc]:"Custom"};function fg(i,e){let t=dg[e];return t===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qo=new le;function pg(){Ht.getLuminanceCoefficients(Qo);let i=Qo.x.toFixed(4),e=Qo.y.toFixed(4),t=Qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function gg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function ea(i){return i!==""}function yh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _h(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(i){return i.replace(xg,yg)}function yg(i,e){let t=Ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ic(t)}var _g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(i){return i.replace(_g,bg)}function bg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Mg={[zr]:"SHADOWMAP_TYPE_PCF",[or]:"SHADOWMAP_TYPE_VSM"};function Sg(i){return Mg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wg={[os]:"ENVMAP_MODE_REFRACTION"};function Tg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Eg={[jl]:"ENVMAP_BLENDING_MULTIPLY",[zu]:"ENVMAP_BLENDING_MIX",[Hu]:"ENVMAP_BLENDING_ADD"};function Ag(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Eg[i.combine]||"ENVMAP_BLENDING_NONE"}function Rg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,u=Sg(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Tg(t),c=Ag(t),o=mg(t),_=gg(r),f=s.createProgram(),T,g,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ea).join(`
`),T.length>0&&(T+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ea).join(`
`),g.length>0&&(g+=`
`)):(T=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),g=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+c:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ri?"#define TONE_MAPPING":"",t.toneMapping!==ri?Ot.tonemapping_pars_fragment:"",t.toneMapping!==ri?fg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,hg("linearToOutputTexel",t.outputColorSpace),pg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),a=Ic(a),a=yh(a,t),a=_h(a,t),l=Ic(l),l=yh(l,t),l=_h(l,t),a=bh(a),l=bh(l),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,T=[o,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,g=["#define varying in",t.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=d+T+a,b=d+g+l,v=gh(s,s.VERTEX_SHADER,x),y=gh(s,s.FRAGMENT_SHADER,b);s.attachShader(f,v),s.attachShader(f,y),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function M(E){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(f)||"",U=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(y)||"",k=O.trim(),Z=U.trim(),de=F.trim(),I=!0,Y=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,v,y);else{let ee=xh(s,v,"vertex"),V=xh(s,y,"fragment");Tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+ee+`
`+V)}else k!==""?Rt("WebGLProgram: Program Info Log:",k):(Z===""||de==="")&&(Y=!1);Y&&(E.diagnostics={runnable:I,programLog:k,vertexShader:{log:Z,prefix:T},fragmentShader:{log:de,prefix:g}})}s.deleteShader(v),s.deleteShader(y),m=new ur(s,f),S=vg(s,f)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(f,og)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lg++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=v,this.fragmentShader=y,this}var Cg=0,Lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dc(e),t.set(e,n)),n}},Dc=class{constructor(e){this.id=Cg++,this.code=e,this.usedTimes=0}};function Pg(i){return i===ls||i===$r||i===Jr}function Ig(i,e,t,n,s,r){let a=new sr,l=new Lc,u=new Set,h=[],p=new Map,c=n.logarithmicDepthBuffer,o={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){return u.add(m),m===0?"uv":`uv${m}`}function f(m,S,C,E,O,U){let F=E.fog,k=O.geometry,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?E.environment:null,de=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,I=e.get(m.envMap||Z,de),Y=o[m.type],ee=n.precision;m.precision!==null&&(ee=n.getMaxPrecision(m.precision),ee!==m.precision&&Rt("WebGLProgram.getParameters:",m.precision,"not supported, using",ee,"instead."));let V=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,re=V!==void 0?V.length:0,Ie=0;k.morphAttributes.position!==void 0&&(Ie=1),k.morphAttributes.normal!==void 0&&(Ie=2),k.morphAttributes.color!==void 0&&(Ie=3);let st,fe,L,X;if(Y){let Je=Li[Y];st=Je.vertexShader,fe=Je.fragmentShader}else{st=m.vertexShader,fe=m.fragmentShader;let Je=l.getVertexShaderStage(m),xt=l.getFragmentShaderStage(m);l.update(m,Je,xt),L=Je.id,X=xt.id}let D=i.getRenderTarget(),P=i.state.buffers.depth.getReversed(),B=O.isInstancedMesh===!0,te=O.isBatchedMesh===!0,G=!!m.map,H=!!m.matcap,ce=!!I,j=ce&&I.isPMREMTexture===!0,pe=!!m.aoMap,Me=!!m.lightMap,ae=!!m.bumpMap&&m.wireframe===!1,Re=!!m.normalMap,Xe=!!m.displacementMap,We=!!m.emissiveMap,et=!!m.metalnessMap,Ke=!!m.roughnessMap,dt=m.anisotropy>0,q=m.clearcoat>0,It=m.diffuseRoughness>0,pt=m.dispersion>0,Ut=m.retroreflectivity>0,ke=m.iridescence>0,ot=m.sheen>0,Qe=m.transmission>0,ht=dt&&!!m.anisotropyMap,N=q&&!!m.clearcoatMap,A=q&&!!m.clearcoatNormalMap,W=q&&!!m.clearcoatRoughnessMap,Ue=It&&!!m.diffuseRoughnessMap,be=ke&&!!m.iridescenceMap,oe=ke&&!!m.iridescenceThicknessMap,xe=ot&&!!m.sheenColorMap,ge=ot&&!!m.sheenRoughnessMap,se=!!m.specularMap,He=!!m.specularColorMap,ze=!!m.specularIntensityMap,z=Qe&&!!m.transmissionMap,ve=Qe&&!!m.thicknessMap,Fe=!!m.gradientMap,Be=!!m.alphaMap,Ee=m.alphaTest>0,Ve=!!m.alphaHash,ct=!!m.extensions,Ne=ri;m.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ne=i.toneMapping);let Lt=j?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,at={shaderID:Y,shaderType:m.type,shaderName:m.name,vertexShader:st,fragmentShader:fe,defines:m.defines,customVertexShaderID:L,customFragmentShaderID:X,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:ee,batching:te,batchingColor:te&&O._colorsTexture!==null,instancing:B,instancingColor:B&&O.instanceColor!==null,instancingMorph:B&&O.morphTexture!==null,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:G,matcap:H,envMap:ce,envMapMode:ce&&I.mapping,envMapPMREM:j,envMapMaxLod:j?Lt.length-1:null,envMapSize:j?Lt[0].width:null,aoMap:pe,lightMap:Me,bumpMap:ae,normalMap:Re,displacementMap:Xe,emissiveMap:We,normalMapObjectSpace:Re&&m.normalMapType===Wu,normalMapTangentSpace:Re&&m.normalMapType===mc,packedNormalMap:Re&&m.normalMapType===mc&&Pg(m.normalMap.format),metalnessMap:et,roughnessMap:Ke,anisotropy:dt,anisotropyMap:ht,clearcoat:q,clearcoatMap:N,clearcoatNormalMap:A,clearcoatRoughnessMap:W,diffuseRoughness:It,diffuseRoughnessMap:Ue,dispersion:pt,retroreflection:Ut,iridescence:ke,iridescenceMap:be,iridescenceThicknessMap:oe,sheen:ot,sheenColorMap:xe,sheenRoughnessMap:ge,specularMap:se,specularColorMap:He,specularIntensityMap:ze,transmission:Qe,transmissionMap:z,thicknessMap:ve,gradientMap:Fe,opaque:m.transparent===!1&&m.blending===bn&&m.alphaToCoverage===!1,alphaMap:Be,alphaTest:Ee,alphaHash:Ve,combine:m.combine,mapUv:G&&_(m.map.channel),aoMapUv:pe&&_(m.aoMap.channel),lightMapUv:Me&&_(m.lightMap.channel),bumpMapUv:ae&&_(m.bumpMap.channel),normalMapUv:Re&&_(m.normalMap.channel),displacementMapUv:Xe&&_(m.displacementMap.channel),emissiveMapUv:We&&_(m.emissiveMap.channel),metalnessMapUv:et&&_(m.metalnessMap.channel),roughnessMapUv:Ke&&_(m.roughnessMap.channel),anisotropyMapUv:ht&&_(m.anisotropyMap.channel),clearcoatMapUv:N&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&_(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ue&&_(m.diffuseRoughnessMap.channel),iridescenceMapUv:be&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:ge&&_(m.sheenRoughnessMap.channel),specularMapUv:se&&_(m.specularMap.channel),specularColorMapUv:He&&_(m.specularColorMap.channel),specularIntensityMapUv:ze&&_(m.specularIntensityMap.channel),transmissionMapUv:z&&_(m.transmissionMap.channel),thicknessMapUv:ve&&_(m.thicknessMap.channel),alphaMapUv:Be&&_(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Re||dt),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!k.attributes.uv&&(G||Be),fog:!!F,useFog:m.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&Re===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:P,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:Ie,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Je=>Je.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ne,decodeVideoTexture:G&&m.map.isVideoTexture===!0&&Ht.getTransfer(m.map.colorSpace)===Jt,decodeVideoTextureEmissive:We&&m.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(m.emissiveMap.colorSpace)===Jt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Xt,flipSided:m.side===An,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ct&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&m.extensions.multiDraw===!0||te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return at.vertexUv1s=u.has(1),at.vertexUv2s=u.has(2),at.vertexUv3s=u.has(3),u.clear(),at}function T(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)S.push(C),S.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(g(S,m),d(S,m)),S.push(m.customProgramCacheKey),S.join()}function g(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function d(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function x(m){let S=o[m.type],C;if(S){let E=Li[S];C=ih.clone(E.uniforms)}else C=m.uniforms;return C}function b(m,S){let C=p.get(S);return C!==void 0?++C.usedTimes:(C=new Rg(i,S,m,s),h.push(C),p.set(S,C)),C}function v(m){if(--m.usedTimes===0){let S=h.indexOf(m);h[S]=h[h.length-1],h.pop(),p.delete(m.cacheKey),m.destroy()}}function y(m){l.remove(m)}function M(){l.dispose()}return{getParameters:f,getProgramCacheKey:T,getUniforms:x,acquireProgram:b,releaseProgram:v,releaseShaderCache:y,programs:h,dispose:M}}function Lg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,u){i.get(a)[l]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Sh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(o){let _=0;return o.isInstancedMesh&&(_+=2),o.isSkinnedMesh&&(_+=1),_}function l(o,_,f,T,g,d){let x=i[e];return x===void 0?(x={id:o.id,object:o,geometry:_,material:f,materialVariant:a(o),groupOrder:T,renderOrder:o.renderOrder,z:g,group:d},i[e]=x):(x.id=o.id,x.object=o,x.geometry=_,x.material=f,x.materialVariant=a(o),x.groupOrder=T,x.renderOrder=o.renderOrder,x.z=g,x.group=d),e++,x}function u(o,_,f,T,g,d,x){x.reversedDepth===!0&&(g=-g);let b=l(o,_,f,T,g,d);f.transmission>0?n.push(b):f.transparent===!0?s.push(b):t.push(b)}function h(o,_,f,T,g,d){let x=l(o,_,f,T,g,d);f.transmission>0?n.unshift(x):f.transparent===!0?s.unshift(x):t.unshift(x)}function p(o,_){t.length>1&&t.sort(o||Dg),n.length>1&&n.sort(_||Sh),s.length>1&&s.sort(_||Sh)}function c(){for(let o=e,_=i.length;o<_;o++){let f=i[o];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:u,unshift:h,finish:c,sort:p}}function Ng(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new wh,i.set(n,[a])):s>=r.length?(a=new wh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ug(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new le,color:new Ft};break;case"SpotLight":t={position:new le,direction:new le,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":t={color:new Ft,position:new le,halfWidth:new le,halfHeight:new le};break}return i[e.id]=t,t}}}function Fg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Og=0;function Bg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function kg(i){let e=new Ug,t=Fg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new le,r=new bt,a=new bt;function l(h){let p=0,c=0,o=0,_=0,f=0,T=0,g=0,d=0,x=0,b=0,v=0,y=0,M=0,m=0,S=0,C=0;h.sort(Bg);for(let O=0,U=h.length;O<U;O++){let F=h[O],k=F.color,Z=F.intensity,de=F.distance,I=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ls?I=F.shadow.map.texture:I=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)p+=k.r*Z,c+=k.g*Z,o+=k.b*Z;else if(F.isSunLight){let Y=e.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ee=F.shadow,V=t.get(F);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[f]=V,n.sunShadowMap[f]=I;let re=ee.getViewportCount();for(let Ie=0;Ie<re;Ie++)n.sunShadowMatrix[T+Ie]=ee.getMatrix(Ie),n.sunShadowCascade[T+Ie]=ee._cascadeData[Ie];T+=re,f++}n.sun[_]=Y,_++}else if(F.isDirectionalLight){let Y=e.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let ee=F.shadow,V=t.get(F);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,n.directionalShadow[g]=V,n.directionalShadowMap[g]=I,n.directionalShadowMatrix[g]=F.shadow.matrix,y++}n.directional[g]=Y,g++}else if(F.isSpotLight){let Y=e.get(F);Y.position.setFromMatrixPosition(F.matrixWorld),Y.color.copy(k).multiplyScalar(Z),Y.distance=de,Y.coneCos=Math.cos(F.angle),Y.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Y.decay=F.decay,n.spot[x]=Y;let ee=F.shadow;if(F.map&&(n.spotLightMap[S]=F.map,S++,ee.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[x]=ee.matrix,F.castShadow){let V=t.get(F);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=I,m++}x++}else if(F.isRectAreaLight){let Y=e.get(F);Y.color.copy(k).multiplyScalar(Z),Y.halfWidth.set(F.width*.5,0,0),Y.halfHeight.set(0,F.height*.5,0),n.rectArea[b]=Y,b++}else if(F.isPointLight){let Y=e.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),Y.distance=F.distance,Y.decay=F.decay,F.castShadow){let ee=F.shadow,V=t.get(F);V.shadowIntensity=ee.intensity,V.shadowBias=ee.bias,V.shadowNormalBias=ee.normalBias,V.shadowRadius=ee.radius,V.shadowMapSize=ee.mapSize,V.shadowCameraNear=ee.camera.near,V.shadowCameraFar=ee.camera.far,n.pointShadow[d]=V,n.pointShadowMap[d]=I,n.pointShadowMatrix[d]=F.shadow.matrix,M++}n.point[d]=Y,d++}else if(F.isHemisphereLight){let Y=e.get(F);Y.skyColor.copy(F.color).multiplyScalar(Z),Y.groundColor.copy(F.groundColor).multiplyScalar(Z),n.hemi[v]=Y,v++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=c,n.ambient[2]=o;let E=n.hash;(E.sunLength!==_||E.directionalLength!==g||E.pointLength!==d||E.spotLength!==x||E.rectAreaLength!==b||E.hemiLength!==v||E.numSunShadows!==f||E.numDirectionalShadows!==y||E.numPointShadows!==M||E.numSpotShadows!==m||E.numSpotMaps!==S)&&(n.sun.length=_,n.directional.length=g,n.spot.length=x,n.rectArea.length=b,n.point.length=d,n.hemi.length=v,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,E.sunLength=_,E.directionalLength=g,E.pointLength=d,E.spotLength=x,E.rectAreaLength=b,E.hemiLength=v,E.numSunShadows=f,E.numDirectionalShadows=y,E.numPointShadows=M,E.numSpotShadows=m,E.numSpotMaps=S,n.version=Og++)}function u(h,p){let c=0,o=0,_=0,f=0,T=0,g=0,d=p.matrixWorldInverse;for(let x=0,b=h.length;x<b;x++){let v=h[x];if(v.isSunLight){let y=n.sun[c];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(d),c++}else if(v.isDirectionalLight){let y=n.directional[o];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),o++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(d),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(d),f++}else if(v.isRectAreaLight){let y=n.rectArea[T];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(d),a.identity(),r.copy(v.matrixWorld),r.premultiply(d),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),T++}else if(v.isPointLight){let y=n.point[_];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(d),_++}else if(v.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(d),g++}}}return{setup:l,setupView:u,state:n}}function Th(i){let e=new kg(i),t=[],n=[],s=[];function r(c){p.camera=c,t.length=0,n.length=0,s.length=0}function a(c){c.isLightProbeGrid?s.push(c):t.push(c)}function l(c){n.push(c)}function u(){e.setup(t),s.sort((c,o)=>c.priority-o.priority||c.id-o.id)}function h(c){e.setupView(t,c)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:u,setupLightsView:h,pushLight:a,pushShadow:l}}function zg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Th(i),e.set(s,[l])):r>=a.length?(l=new Th(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vg=`uniform sampler2D shadow_pass;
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
}`,Gg=[new le(1,0,0),new le(-1,0,0),new le(0,1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1)],Wg=[new le(0,-1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1),new le(0,-1,0),new le(0,-1,0)],Eh=new bt,jr=new le,Ec=new le;function qg(i,e,t){let n=new Gi,s=new Nt,r=new Nt,a=new tn,l=new ja,u=new eo,h={},p=t.maxTextureSize,c={[Ci]:An,[An]:Ci,[Xt]:Xt},o=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Hg,fragmentShader:Vg}),_=o.clone();_.defines.HORIZONTAL_PASS=1;let f=new Wt;f.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new ft(f,o),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zr;let d=this.type;this.render=function(M,m,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Su&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zr);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),U=i.state;U.setBlending(As),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let F=d!==this.type;F&&m.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(Z=>Z.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,Z=M.length;k<Z;k++){let de=M[k],I=de.shadow;if(I===void 0){Rt("WebGLShadowMap:",de,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let Y=I.getFrameExtents();s.multiply(Y),r.copy(I.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/Y.x),s.x=r.x*Y.x,I.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/Y.y),s.y=r.y*Y.y,I.mapSize.y=r.y));let ee=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=ee,I.map===null||F===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===or){if(de.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new In(s.x,s.y,{format:ls,type:Jn,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),I.map.texture.name=de.name+".shadowMap",I.map.depthTexture=new pi(s.x,s.y,$n),I.map.depthTexture.name=de.name+".shadowMapDepth",I.map.depthTexture.format=Ti,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=mn,I.map.depthTexture.magFilter=mn}else de.isPointLight?(I.map=new Ls(s.x),I.map.depthTexture=new Lr(s.x,Zn)):(I.map=new In(s.x,s.y),I.map.depthTexture=new pi(s.x,s.y,Zn)),I.map.depthTexture.name=de.name+".shadowMap",I.map.depthTexture.format=Ti,this.type===zr?(I.map.depthTexture.compareFunction=ee?gc:Kr,I.map.depthTexture.minFilter=Cn,I.map.depthTexture.magFilter=Cn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=mn,I.map.depthTexture.magFilter=mn);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let V=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();de.isPointLight!==!0&&I.updateMatrices(de,S);let re=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:S.layers;for(let Ie=0;Ie<V;Ie++){let st=I.getCamera(Ie);if(de.isPointLight){let fe=I.camera,L=I.matrix,X=de.distance||fe.far;X!==fe.far&&(fe.far=X,fe.updateProjectionMatrix()),jr.setFromMatrixPosition(de.matrixWorld),fe.position.copy(jr),Ec.copy(fe.position),Ec.add(Gg[Ie]),fe.up.copy(Wg[Ie]),fe.lookAt(Ec),fe.updateMatrixWorld(),L.makeTranslation(-jr.x,-jr.y,-jr.z),Eh.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Eh,fe.coordinateSystem,fe.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,Ie),i.clear();else{Ie===0&&(i.setRenderTarget(I.map),i.clear());let fe=I.getViewport(Ie);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),U.viewport(a)}n=I.getFrustum(Ie),v(m,S,st,de,re,this.type)}I.isPointLightShadow!==!0&&this.type===or&&x(I,S),I.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(C,E,O)};function x(M,m){let S=e.update(T);o.defines.VSM_SAMPLES!==M.blurSamples&&(o.defines.VSM_SAMPLES=M.blurSamples,_.defines.VSM_SAMPLES=M.blurSamples,o.needsUpdate=!0,_.needsUpdate=!0),M.mapPass===null?M.mapPass=new In(s.x,s.y,{format:ls,type:Jn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),o.uniforms.shadow_pass.value=M.map.depthTexture,o.uniforms.resolution.value.set(M.map.width,M.map.height),o.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(m,null,S,o,T,null),_.uniforms.shadow_pass.value=M.mapPass.texture,_.uniforms.resolution.value.set(M.map.width,M.map.height),_.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(m,null,S,_,T,null)}function b(M,m,S,C){let E=null,O=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)E=O;else if(E=S.isPointLight===!0?u:l,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=E.uuid,F=m.uuid,k=h[U];k===void 0&&(k={},h[U]=k);let Z=k[F];Z===void 0&&(Z=E.clone(),k[F]=Z,m.addEventListener("dispose",y)),E=Z}if(E.visible=m.visible,E.wireframe=m.wireframe,C===or?E.side=m.shadowSide!==null?m.shadowSide:m.side:E.side=m.shadowSide!==null?m.shadowSide:c[m.side],E.alphaMap=m.alphaMap,E.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,E.map=m.map,E.clipShadows=m.clipShadows,E.clippingPlanes=m.clippingPlanes,E.clipIntersection=m.clipIntersection,E.displacementMap=m.displacementMap,E.displacementScale=m.displacementScale,E.displacementBias=m.displacementBias,E.wireframeLinewidth=m.wireframeLinewidth,E.linewidth=m.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=S}return E}function v(M,m,S,C,E,O){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&O===or)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let k=e.update(M),Z=M.material;if(Array.isArray(Z)){let de=k.groups;for(let I=0,Y=de.length;I<Y;I++){let ee=de[I],V=Z[ee.materialIndex];if(V&&V.visible){let re=b(M,V,C,O);M.onBeforeShadow(i,M,m,S,k,re,ee),i.renderBufferDirect(S,null,k,re,M,ee),M.onAfterShadow(i,M,m,S,k,re,ee)}}}else if(Z.visible){let de=b(M,Z,C,O);M.onBeforeShadow(i,M,m,S,k,de,null),i.renderBufferDirect(S,null,k,de,M,null),M.onAfterShadow(i,M,m,S,k,de,null)}}let F=M.children;for(let k=0,Z=F.length;k<Z;k++)v(F[k],m,S,C,E,O)}function y(M){M.target.removeEventListener("dispose",y);for(let S in h){let C=h[S],E=M.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function Xg(i,e){function t(){let z=!1,ve=new tn,Fe=null,Be=new tn(0,0,0,0);return{setMask:function(Ee){Fe!==Ee&&!z&&(i.colorMask(Ee,Ee,Ee,Ee),Fe=Ee)},setLocked:function(Ee){z=Ee},setClear:function(Ee,Ve,ct,Ne,Lt){Lt===!0&&(Ee*=Ne,Ve*=Ne,ct*=Ne),ve.set(Ee,Ve,ct,Ne),Be.equals(ve)===!1&&(i.clearColor(Ee,Ve,ct,Ne),Be.copy(ve))},reset:function(){z=!1,Fe=null,Be.set(-1,0,0,0)}}}function n(){let z=!1,ve=!1,Fe=null,Be=null,Ee=null;return{setReversed:function(Ve){if(ve!==Ve){let ct=e.get("EXT_clip_control");Ve?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),ve=Ve;let Ne=Ee;Ee=null,this.setClear(Ne)}},getReversed:function(){return ve},setTest:function(Ve){Ve?P(i.DEPTH_TEST):B(i.DEPTH_TEST)},setMask:function(Ve){Fe!==Ve&&!z&&(i.depthMask(Ve),Fe=Ve)},setFunc:function(Ve){if(ve&&(Ve=th[Ve]),Be!==Ve){switch(Ve){case Fa:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Be=Ve}},setLocked:function(Ve){z=Ve},setClear:function(Ve){Ee!==Ve&&(Ee=Ve,ve&&(Ve=1-Ve),i.clearDepth(Ve))},reset:function(){z=!1,Fe=null,Be=null,Ee=null,ve=!1}}}function s(){let z=!1,ve=null,Fe=null,Be=null,Ee=null,Ve=null,ct=null,Ne=null,Lt=null;return{setTest:function(at){z||(at?P(i.STENCIL_TEST):B(i.STENCIL_TEST))},setMask:function(at){ve!==at&&!z&&(i.stencilMask(at),ve=at)},setFunc:function(at,Je,xt){(Fe!==at||Be!==Je||Ee!==xt)&&(i.stencilFunc(at,Je,xt),Fe=at,Be=Je,Ee=xt)},setOp:function(at,Je,xt){(Ve!==at||ct!==Je||Ne!==xt)&&(i.stencilOp(at,Je,xt),Ve=at,ct=Je,Ne=xt)},setLocked:function(at){z=at},setClear:function(at){Lt!==at&&(i.clearStencil(at),Lt=at)},reset:function(){z=!1,ve=null,Fe=null,Be=null,Ee=null,Ve=null,ct=null,Ne=null,Lt=null}}}let r=new t,a=new n,l=new s,u={},h=new WeakMap,p={},c={},o={},_=new WeakMap,f=[],T=null,g=!1,d=null,x=null,b=null,v=null,y=null,M=null,m=null,S=new Ft(0,0,0),C=0,E=!1,O=null,U=null,F=null,k=null,Z=null,de=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,Y=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(ee)[1]),I=Y>=1):ee.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),I=Y>=2);let V=null,re={},Ie=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),fe=new tn().fromArray(Ie),L=new tn().fromArray(st);function X(z,ve,Fe,Be){let Ee=new Uint8Array(4),Ve=i.createTexture();i.bindTexture(z,Ve),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<Fe;ct++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(ve+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Ve}let D={};D[i.TEXTURE_2D]=X(i.TEXTURE_2D,i.TEXTURE_2D,1),D[i.TEXTURE_CUBE_MAP]=X(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[i.TEXTURE_2D_ARRAY]=X(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),D[i.TEXTURE_3D]=X(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),P(i.DEPTH_TEST),a.setFunc(er),Re(!1),Xe(Zl),P(i.CULL_FACE),Me(As);function P(z){p[z]!==!0&&(i.enable(z),p[z]=!0)}function B(z){p[z]!==!1&&(i.disable(z),p[z]=!1)}function te(z,ve){return z===i.FRAMEBUFFER?o[i.DRAW_FRAMEBUFFER]===ve&&o[i.READ_FRAMEBUFFER]===ve?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ve),o[i.DRAW_FRAMEBUFFER]=ve,o[i.READ_FRAMEBUFFER]=ve,!0):o[z]===ve?!1:(i.bindFramebuffer(z,ve),o[z]=ve,!0)}function G(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),o[z]||null}function H(z,ve){let Fe=f,Be=!1;if(z){Fe=_.get(ve),Fe===void 0&&(Fe=[],_.set(ve,Fe));let Ee=z.textures;if(Fe.length!==Ee.length||Fe[0]!==i.COLOR_ATTACHMENT0){for(let Ve=0,ct=Ee.length;Ve<ct;Ve++)Fe[Ve]=i.COLOR_ATTACHMENT0+Ve;Fe.length=Ee.length,Be=!0}}else Fe[0]!==i.BACK&&(Fe[0]=i.BACK,Be=!0);Be&&i.drawBuffers(Fe)}function ce(z){return T!==z?(i.useProgram(z),T=z,!0):!1}let j={[Rs]:i.FUNC_ADD,[wu]:i.FUNC_SUBTRACT,[Tu]:i.FUNC_REVERSE_SUBTRACT};j[Eu]=i.MIN,j[Au]=i.MAX;let pe={[Ru]:i.ZERO,[Hr]:i.ONE,[Cu]:i.SRC_COLOR,[Ql]:i.SRC_ALPHA,[Uu]:i.SRC_ALPHA_SATURATE,[Du]:i.DST_COLOR,[Iu]:i.DST_ALPHA,[Pu]:i.ONE_MINUS_SRC_COLOR,[lr]:i.ONE_MINUS_SRC_ALPHA,[Nu]:i.ONE_MINUS_DST_COLOR,[Lu]:i.ONE_MINUS_DST_ALPHA,[Fu]:i.CONSTANT_COLOR,[Ou]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[ku]:i.ONE_MINUS_CONSTANT_ALPHA};function Me(z,ve,Fe,Be,Ee,Ve,ct,Ne,Lt,at){if(z===As){g===!0&&(B(i.BLEND),g=!1);return}if(g===!1&&(P(i.BLEND),g=!0),z!==Bn){if(z!==d||at!==E){if((x!==Rs||y!==Rs)&&(i.blendEquation(i.FUNC_ADD),x=Rs,y=Rs),at)switch(z){case bn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $l:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Tt("WebGLState: Invalid blending: ",z);break}else switch(z){case bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $l:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:Tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:Tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Tt("WebGLState: Invalid blending: ",z);break}b=null,v=null,M=null,m=null,S.set(0,0,0),C=0,d=z,E=at}return}Ee=Ee||ve,Ve=Ve||Fe,ct=ct||Be,(ve!==x||Ee!==y)&&(i.blendEquationSeparate(j[ve],j[Ee]),x=ve,y=Ee),(Fe!==b||Be!==v||Ve!==M||ct!==m)&&(i.blendFuncSeparate(pe[Fe],pe[Be],pe[Ve],pe[ct]),b=Fe,v=Be,M=Ve,m=ct),(Ne.equals(S)===!1||Lt!==C)&&(i.blendColor(Ne.r,Ne.g,Ne.b,Lt),S.copy(Ne),C=Lt),d=z,E=!1}function ae(z,ve){z.side===Xt?B(i.CULL_FACE):P(i.CULL_FACE);let Fe=z.side===An;ve&&(Fe=!Fe),Re(Fe),z.blending===bn&&z.transparent===!1?Me(As):Me(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Be=z.stencilWrite;l.setTest(Be),Be&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),et(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):B(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(z){O!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),O=z)}function Xe(z){z!==bu?(P(i.CULL_FACE),z!==U&&(z===Zl?i.cullFace(i.BACK):z===Mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):B(i.CULL_FACE),U=z}function We(z){z!==F&&(I&&i.lineWidth(z),F=z)}function et(z,ve,Fe){z?(P(i.POLYGON_OFFSET_FILL),(k!==ve||Z!==Fe)&&(k=ve,Z=Fe,a.getReversed()&&(ve=-ve,Fe=-Fe),i.polygonOffset(ve,Fe))):B(i.POLYGON_OFFSET_FILL)}function Ke(z){z?P(i.SCISSOR_TEST):B(i.SCISSOR_TEST)}function dt(z){z===void 0&&(z=i.TEXTURE0+de-1),V!==z&&(i.activeTexture(z),V=z)}function q(z,ve,Fe){Fe===void 0&&(V===null?Fe=i.TEXTURE0+de-1:Fe=V);let Be=re[Fe];Be===void 0&&(Be={type:void 0,texture:void 0},re[Fe]=Be),(Be.type!==z||Be.texture!==ve)&&(V!==Fe&&(i.activeTexture(Fe),V=Fe),i.bindTexture(z,ve||D[z]),Be.type=z,Be.texture=ve)}function It(){let z=re[V];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(z){Tt("WebGLState:",z)}}function Ut(){try{i.compressedTexImage3D(...arguments)}catch(z){Tt("WebGLState:",z)}}function ke(){try{i.texSubImage2D(...arguments)}catch(z){Tt("WebGLState:",z)}}function ot(){try{i.texSubImage3D(...arguments)}catch(z){Tt("WebGLState:",z)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(z){Tt("WebGLState:",z)}}function ht(){try{i.compressedTexSubImage3D(...arguments)}catch(z){Tt("WebGLState:",z)}}function N(){try{i.texStorage2D(...arguments)}catch(z){Tt("WebGLState:",z)}}function A(){try{i.texStorage3D(...arguments)}catch(z){Tt("WebGLState:",z)}}function W(){try{i.texImage2D(...arguments)}catch(z){Tt("WebGLState:",z)}}function Ue(){try{i.texImage3D(...arguments)}catch(z){Tt("WebGLState:",z)}}function be(z){return c[z]!==void 0?c[z]:i.getParameter(z)}function oe(z,ve){c[z]!==ve&&(i.pixelStorei(z,ve),c[z]=ve)}function xe(z){fe.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),fe.copy(z))}function ge(z){L.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),L.copy(z))}function se(z,ve){let Fe=h.get(ve);Fe===void 0&&(Fe=new WeakMap,h.set(ve,Fe));let Be=Fe.get(z);Be===void 0&&(Be=i.getUniformBlockIndex(ve,z.name),i.uniformBlockBinding(ve,Be,Be),Fe.set(z,Be))}function He(z,ve,Fe){let Ee=h.get(ve).get(z);u[Ee]!==Fe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,Fe),u[Ee]=Fe)}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},c={},V=null,re={},o={},u={},_=new WeakMap,f=[],T=null,g=!1,d=null,x=null,b=null,v=null,y=null,M=null,m=null,S=new Ft(0,0,0),C=0,E=!1,O=null,U=null,F=null,k=null,Z=null,fe.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:P,disable:B,bindFramebuffer:te,getBoundFramebuffer:G,drawBuffers:H,useProgram:ce,setBlending:Me,setMaterial:ae,setFlipSided:Re,setCullFace:Xe,setLineWidth:We,setPolygonOffset:et,setScissorTest:Ke,activeTexture:dt,bindTexture:q,unbindTexture:It,compressedTexImage2D:pt,compressedTexImage3D:Ut,texImage2D:W,texImage3D:Ue,pixelStorei:oe,getParameter:be,updateUBOMapping:se,uniformBlockBinding:He,texStorage2D:N,texStorage3D:A,texSubImage2D:ke,texSubImage3D:ot,compressedTexSubImage2D:Qe,compressedTexSubImage3D:ht,scissor:xe,viewport:ge,reset:ze}}function Yg(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Nt,p=new WeakMap,c=new Set,o,_=new WeakMap,f=new Set,T=new FinalizationRegistry(N=>f.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(N,A){return g?new OffscreenCanvas(N,A):Ar("canvas")}function x(N,A,W){let Ue=1,be=ht(N);if((be.width>W||be.height>W)&&(Ue=W/Math.max(be.width,be.height)),Ue<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let oe=Math.floor(Ue*be.width),xe=Math.floor(Ue*be.height);o===void 0&&(o=d(oe,xe));let ge=A?d(oe,xe):o;return ge.width=oe,ge.height=xe,ge.getContext("2d").drawImage(N,0,0,oe,xe),Rt("WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+oe+"x"+xe+")."),ge}else return"data"in N&&Rt("WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),N;return N}function b(N){return N.type===$n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function v(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(N,A,W,Ue,be,oe=!1){if(N!==null){if(i[N]!==void 0)return i[N];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let xe;Ue&&(xe=e.get("EXT_texture_norm16"),xe||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ge=A;if(A===i.RED&&(W===i.FLOAT&&(ge=i.R32F),W===i.HALF_FLOAT&&(ge=i.R16F),W===i.UNSIGNED_BYTE&&(ge=i.R8),W===i.UNSIGNED_SHORT&&xe&&(ge=xe.R16_EXT),W===i.SHORT&&xe&&(ge=xe.R16_SNORM_EXT)),A===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ge=i.R8UI),W===i.UNSIGNED_SHORT&&(ge=i.R16UI),W===i.UNSIGNED_INT&&(ge=i.R32UI),W===i.BYTE&&(ge=i.R8I),W===i.SHORT&&(ge=i.R16I),W===i.INT&&(ge=i.R32I)),A===i.RG&&(W===i.FLOAT&&(ge=i.RG32F),W===i.HALF_FLOAT&&(ge=i.RG16F),W===i.UNSIGNED_BYTE&&(ge=i.RG8),W===i.UNSIGNED_SHORT&&xe&&(ge=xe.RG16_EXT),W===i.SHORT&&xe&&(ge=xe.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ge=i.RG8UI),W===i.UNSIGNED_SHORT&&(ge=i.RG16UI),W===i.UNSIGNED_INT&&(ge=i.RG32UI),W===i.BYTE&&(ge=i.RG8I),W===i.SHORT&&(ge=i.RG16I),W===i.INT&&(ge=i.RG32I)),A===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ge=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ge=i.RGB16UI),W===i.UNSIGNED_INT&&(ge=i.RGB32UI),W===i.BYTE&&(ge=i.RGB8I),W===i.SHORT&&(ge=i.RGB16I),W===i.INT&&(ge=i.RGB32I)),A===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ge=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ge=i.RGBA16UI),W===i.UNSIGNED_INT&&(ge=i.RGBA32UI),W===i.BYTE&&(ge=i.RGBA8I),W===i.SHORT&&(ge=i.RGBA16I),W===i.INT&&(ge=i.RGBA32I)),A===i.RGB&&(W===i.UNSIGNED_SHORT&&xe&&(ge=xe.RGB16_EXT),W===i.SHORT&&xe&&(ge=xe.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ge=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ge=i.R11F_G11F_B10F)),A===i.RGBA){let se=oe?Tr:Ht.getTransfer(be);W===i.FLOAT&&(ge=i.RGBA32F),W===i.HALF_FLOAT&&(ge=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ge=se===Jt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&xe&&(ge=xe.RGBA16_EXT),W===i.SHORT&&xe&&(ge=xe.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ge=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ge=i.RGB5_A1)}return(ge===i.R16F||ge===i.R32F||ge===i.RG16F||ge===i.RG32F||ge===i.RGBA16F||ge===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function m(N,A){let W;return N?A===null||A===Zn||A===Ps?W=i.DEPTH24_STENCIL8:A===$n?W=i.DEPTH32F_STENCIL8:A===cr&&(W=i.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Zn||A===Ps?W=i.DEPTH_COMPONENT24:A===$n?W=i.DEPTH_COMPONENT32F:A===cr&&(W=i.DEPTH_COMPONENT16),W}function S(N,A){return b(N)===!0||N.isFramebufferTexture&&N.minFilter!==mn&&N.minFilter!==Cn?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function C(N){let A=new WeakRef(N);n.get(N).__ref=A,f.add(A),T.register(N,A,A)}function E(N){let A=n.get(N).__ref;A!==void 0&&(f.delete(A),T.unregister(A))}function O(N){F(N.target)}function U(N){k(N.target)}function F(N){N.removeEventListener("dispose",O),E(N),de(N),N.isVideoTexture&&p.delete(N),N.isHTMLTexture&&c.delete(N)}function k(N){N.removeEventListener("dispose",U),E(N),Y(N)}function Z(){for(let N of f){let A=N.deref();A!==void 0&&(A.isRenderTarget===!0?k(A):F(A))}f.clear(),c.clear()}function de(N){let A=n.get(N);if(A.__webglInit===void 0)return;let W=N.source,Ue=_.get(W);if(Ue){let be=Ue[A.__cacheKey];be.usedTimes--,be.usedTimes===0&&I(N),Object.keys(Ue).length===0&&_.delete(W)}n.remove(N)}function I(N){let A=n.get(N);i.deleteTexture(A.__webglTexture);let W=N.source,Ue=_.get(W);delete Ue[A.__cacheKey],a.memory.textures--}function Y(N){let A=n.get(N);A.__depthDisposeCallback&&A.__depthDisposeCallback();let W=N.depthTexture;if(W&&W.renderTarget===N&&F(W),N.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(A.__webglFramebuffer[be]))for(let oe=0;oe<A.__webglFramebuffer[be].length;oe++)i.deleteFramebuffer(A.__webglFramebuffer[be][oe]);else i.deleteFramebuffer(A.__webglFramebuffer[be]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[be])}else{if(Array.isArray(A.__webglFramebuffer))for(let be=0;be<A.__webglFramebuffer.length;be++)i.deleteFramebuffer(A.__webglFramebuffer[be]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let be=0;be<A.__webglColorRenderbuffer.length;be++)A.__webglColorRenderbuffer[be]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[be]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Ue=N.textures;for(let be=0,oe=Ue.length;be<oe;be++){let xe=n.get(Ue[be]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(Ue[be])}n.remove(N)}let ee=0;function V(){ee=0}function re(){return ee}function Ie(N){ee=N}function st(){let N=ee;return N>=s.maxTextures&&Rt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,N}function fe(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.mipmapsAutoUpdate),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function L(N,A){let W=n.get(N);if(N.isVideoTexture&&ot(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){let Ue=N.image;if(Ue===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ue.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Me(W,N,A);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+A)}function X(N,A){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){Me(W,N,A);return}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+A)}function D(N,A){let W=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){Me(W,N,A);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+A)}function P(N,A){let W=n.get(N);if(N.version>0&&W.__version!==N.version){ae(W,N,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+A)}let B={[tr]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},te={[mn]:i.NEAREST,[fo]:i.NEAREST_MIPMAP_NEAREST,[lc]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[Vu]:i.LINEAR_MIPMAP_NEAREST,[Cs]:i.LINEAR_MIPMAP_LINEAR},G={[Xu]:i.NEVER,[vc]:i.ALWAYS,[Yu]:i.LESS,[Kr]:i.LEQUAL,[Zu]:i.EQUAL,[gc]:i.GEQUAL,[$u]:i.GREATER,[Ju]:i.NOTEQUAL};function H(N,A){let W=A.magFilter,Ue=A.minFilter;if(A.type===$n&&A.format!==Ti&&A.format!==Pi&&e.has("OES_texture_float_linear")===!1&&((W!==mn||Ue!==mn&&Ue!==fo)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=mn,Ue=Ue!==mn&&Ue!==Cn&&A.mipmaps.length>0?fo:mn),i.texParameteri(N,i.TEXTURE_WRAP_S,B[A.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,B[A.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,B[A.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,te[W]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,te[Ue]),A.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,G[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===mn||A.minFilter!==lc&&A.minFilter!==Cs||A.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let be=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,be.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ce(N,A){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",O),C(A));let Ue=A.source,be=_.get(Ue);be===void 0&&(be={},_.set(Ue,be));let oe=fe(A);if(oe!==N.__cacheKey){be[oe]===void 0&&(be[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),be[oe].usedTimes++;let xe=be[N.__cacheKey];xe!==void 0&&(be[N.__cacheKey].usedTimes--,xe.usedTimes===0&&I(A)),N.__cacheKey=oe,N.__webglTexture=be[oe].texture}return W}function j(N,A,W){return Math.floor(Math.floor(N/W)/A)}function pe(N,A,W,Ue){let oe=N.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,W,Ue,A.data);else{oe.sort((ze,z)=>ze.start-z.start);let xe=0;for(let ze=1;ze<oe.length;ze++){let z=oe[xe],ve=oe[ze],Fe=z.start+z.count,Be=j(ve.start,A.width,4),Ee=j(z.start,A.width,4);ve.start<=Fe+1&&Be===Ee&&j(ve.start+ve.count-1,A.width,4)===Be?z.count=Math.max(z.count,ve.start+ve.count-z.start):(++xe,oe[xe]=ve)}oe.length=xe+1;let ge=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),He=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ze=0,z=oe.length;ze<z;ze++){let ve=oe[ze],Fe=Math.floor(ve.start/4),Be=Math.ceil(ve.count/4),Ee=Fe%A.width,Ve=Math.floor(Fe/A.width),ct=Be,Ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(i.TEXTURE_2D,0,Ee,Ve,ct,Ne,W,Ue,A.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ge),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,He)}}function Me(N,A,W){let Ue=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ue=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ue=i.TEXTURE_3D);let be=ce(N,A),oe=A.source;t.bindTexture(Ue,N.__webglTexture,i.TEXTURE0+W);let xe=n.get(oe);if(oe.version!==xe.__version||be===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Ne=Ht.getPrimaries(Ht.workingColorSpace),Lt=A.colorSpace===qi?null:Ht.getPrimaries(A.colorSpace),at=A.colorSpace===qi||Ne===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let se=x(A.image,!1,s.maxTextureSize);se=Qe(A,se);let He=r.convert(A.format,A.colorSpace),ze=r.convert(A.type),z=M(A.internalFormat,He,ze,A.normalized,A.colorSpace,A.isVideoTexture);H(Ue,A);let ve,Fe=A.mipmaps,Be=A.isVideoTexture!==!0,Ee=xe.__version===void 0||be===!0,Ve=oe.dataReady,ct=S(A,se);if(A.isDepthTexture)z=m(A.format===Pi,A.type),Ee&&(Be?t.texStorage2D(i.TEXTURE_2D,1,z,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,z,se.width,se.height,0,He,ze,null));else if(A.isDataTexture)if(Fe.length>0){Be&&Ee&&t.texStorage2D(i.TEXTURE_2D,ct,z,Fe[0].width,Fe[0].height);for(let Ne=0,Lt=Fe.length;Ne<Lt;Ne++)ve=Fe[Ne],Be?Ve&&t.texSubImage2D(i.TEXTURE_2D,Ne,0,0,ve.width,ve.height,He,ze,ve.data):t.texImage2D(i.TEXTURE_2D,Ne,z,ve.width,ve.height,0,He,ze,ve.data);A.generateMipmaps=!1}else Be?(Ee&&t.texStorage2D(i.TEXTURE_2D,ct,z,se.width,se.height),Ve&&pe(A,se,He,ze)):t.texImage2D(i.TEXTURE_2D,0,z,se.width,se.height,0,He,ze,se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Be&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,z,Fe[0].width,Fe[0].height,se.depth);for(let Ne=0,Lt=Fe.length;Ne<Lt;Ne++)if(ve=Fe[Ne],A.format!==mi)if(He!==null)if(Be){if(Ve)if(A.layerUpdates.size>0){let at=wc(ve.width,ve.height,A.format,A.type);for(let Je of A.layerUpdates){let xt=ve.data.subarray(Je*at/ve.data.BYTES_PER_ELEMENT,(Je+1)*at/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ne,0,0,Je,ve.width,ve.height,1,He,xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ne,0,0,0,ve.width,ve.height,se.depth,He,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ne,z,ve.width,ve.height,se.depth,0,ve.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ne,0,0,0,ve.width,ve.height,se.depth,He,ze,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ne,z,ve.width,ve.height,se.depth,0,He,ze,ve.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Be&&Ee&&t.texStorage2D(i.TEXTURE_2D,ct,z,Fe[0].width,Fe[0].height);for(let Ne=0,Lt=Fe.length;Ne<Lt;Ne++)ve=Fe[Ne],A.format!==mi?He!==null?Be?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ne,0,0,ve.width,ve.height,He,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,Ne,z,ve.width,ve.height,0,ve.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?Ve&&t.texSubImage2D(i.TEXTURE_2D,Ne,0,0,ve.width,ve.height,He,ze,ve.data):t.texImage2D(i.TEXTURE_2D,Ne,z,ve.width,ve.height,0,He,ze,ve.data)}else if(A.isDataArrayTexture)if(Be){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,z,se.width,se.height,se.depth),Ve)if(A.layerUpdates.size>0){let Ne=wc(se.width,se.height,A.format,A.type);for(let Lt of A.layerUpdates){let at=se.data.subarray(Lt*Ne/se.data.BYTES_PER_ELEMENT,(Lt+1)*Ne/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Lt,se.width,se.height,1,He,ze,at)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,He,ze,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,se.width,se.height,se.depth,0,He,ze,se.data);else if(A.isData3DTexture)Be?(Ee&&t.texStorage3D(i.TEXTURE_3D,ct,z,se.width,se.height,se.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,He,ze,se.data)):t.texImage3D(i.TEXTURE_3D,0,z,se.width,se.height,se.depth,0,He,ze,se.data);else if(A.isFramebufferTexture){if(Ee)if(Be)t.texStorage2D(i.TEXTURE_2D,ct,z,se.width,se.height);else{let Ne=se.width,Lt=se.height;for(let at=0;at<ct;at++)t.texImage2D(i.TEXTURE_2D,at,z,Ne,Lt,0,He,ze,null),Ne>>=1,Lt>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ne=i.canvas;if(Ne.getAttribute("content")!=="drawable"&&Ne.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==Ne){Ne.appendChild(se),c.add(A),Ne.onpaint=xt=>{let sn=xt.changedElements;for(let jt of c)sn.includes(jt.image)&&(jt.needsUpdate=!0)},Ne.requestPaint();return}let Lt;try{Lt=Ne.getElementImageDefaultSize(se)}catch(xt){if(xt.name!=="InvalidStateError")throw xt;Ne.requestPaint();return}let at=Math.ceil(Lt.width),Je=Math.ceil(Lt.height);if(at===0||Je===0)return;(Ee||N.__width!==at||N.__height!==Je)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,at,Je,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=at,N.__height=Je),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:at,height:Je}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Fe.length>0){if(Be&&Ee){let Ne=ht(Fe[0]);t.texStorage2D(i.TEXTURE_2D,ct,z,Ne.width,Ne.height)}for(let Ne=0,Lt=Fe.length;Ne<Lt;Ne++)ve=Fe[Ne],Be?Ve&&t.texSubImage2D(i.TEXTURE_2D,Ne,0,0,He,ze,ve):t.texImage2D(i.TEXTURE_2D,Ne,z,He,ze,ve);A.generateMipmaps=!1}else if(Be){if(Ee){let Ne=ht(se);t.texStorage2D(i.TEXTURE_2D,ct,z,Ne.width,Ne.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,He,ze,se)}else t.texImage2D(i.TEXTURE_2D,0,z,He,ze,se);b(A)&&A.mipmapsAutoUpdate===!0&&v(Ue),xe.__version=oe.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function ae(N,A,W){if(A.image.length!==6)return;let Ue=ce(N,A),be=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+W);let oe=n.get(be);if(be.version!==oe.__version||Ue===!0){t.activeTexture(i.TEXTURE0+W);let xe=Ht.getPrimaries(Ht.workingColorSpace),ge=A.colorSpace===qi?null:Ht.getPrimaries(A.colorSpace),se=A.colorSpace===qi||xe===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let He=A.isCompressedTexture||A.image[0].isCompressedTexture,ze=A.image[0]&&A.image[0].isDataTexture,z=[];for(let Je=0;Je<6;Je++)!He&&!ze?z[Je]=x(A.image[Je],!0,s.maxCubemapSize):z[Je]=ze?A.image[Je].image:A.image[Je],z[Je]=Qe(A,z[Je]);let ve=z[0],Fe=r.convert(A.format,A.colorSpace),Be=r.convert(A.type),Ee=M(A.internalFormat,Fe,Be,A.normalized,A.colorSpace),Ve=A.isVideoTexture!==!0,ct=oe.__version===void 0||Ue===!0,Ne=be.dataReady,Lt=S(A,ve);H(i.TEXTURE_CUBE_MAP,A);let at;if(A.isDepthTexture){if(Ee=m(A.format===Pi,A.type),ct)if(Ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,ve.width,ve.height);else for(let Je=0;Je<6;Je++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0,Ee,ve.width,ve.height,0,Fe,Be,null)}else if(He){Ve&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Ee,ve.width,ve.height);for(let Je=0;Je<6;Je++){at=z[Je].mipmaps;for(let xt=0;xt<at.length;xt++){let sn=at[xt];A.format!==mi?Fe!==null?Ve?Ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,xt,0,0,sn.width,sn.height,Fe,sn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,xt,Ee,sn.width,sn.height,0,sn.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,xt,0,0,sn.width,sn.height,Fe,Be,sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,xt,Ee,sn.width,sn.height,0,Fe,Be,sn.data)}}}else{if(at=A.mipmaps,Ve&&ct){at.length>0&&Lt++;let Je=ht(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Ee,Je.width,Je.height)}for(let Je=0;Je<6;Je++)if(ze){Ve?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0,0,0,z[Je].width,z[Je].height,Fe,Be,z[Je].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0,Ee,z[Je].width,z[Je].height,0,Fe,Be,z[Je].data);for(let xt=0;xt<at.length;xt++){let jt=at[xt].image[Je].image;Ve?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,xt+1,0,0,jt.width,jt.height,Fe,Be,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,xt+1,Ee,jt.width,jt.height,0,Fe,Be,jt.data)}}else{Ve?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0,0,0,Fe,Be,z[Je]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0,Ee,Fe,Be,z[Je]);for(let xt=0;xt<at.length;xt++){let sn=at[xt];Ve?Ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,xt+1,0,0,Fe,Be,sn.image[Je]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,xt+1,Ee,Fe,Be,sn.image[Je])}}}b(A)&&A.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),oe.__version=be.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function Re(N,A,W,Ue,be,oe){let xe=r.convert(W.format,W.colorSpace),ge=r.convert(W.type),se=M(W.internalFormat,xe,ge,W.normalized,W.colorSpace),He=n.get(A),ze=n.get(W);if(ze.__renderTarget=A,!He.__hasExternalTextures){let z=Math.max(1,A.width>>oe),ve=Math.max(1,A.height>>oe);be===i.TEXTURE_3D||be===i.TEXTURE_2D_ARRAY?t.texImage3D(be,oe,se,z,ve,A.depth,0,xe,ge,null):t.texImage2D(be,oe,se,z,ve,0,xe,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ke(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,be,ze.__webglTexture,0,Ut(A)):(be===i.TEXTURE_2D||be>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ue,be,ze.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(N,A,W){if(i.bindRenderbuffer(i.RENDERBUFFER,N),A.depthBuffer){let Ue=A.depthTexture,be=Ue&&Ue.isDepthTexture?Ue.type:null,oe=m(A.stencilBuffer,be),xe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ke(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(A),oe,A.width,A.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(A),oe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,oe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,N)}else{let Ue=A.textures;for(let be=0;be<Ue.length;be++){let oe=Ue[be],xe=r.convert(oe.format,oe.colorSpace),ge=r.convert(oe.type),se=M(oe.internalFormat,xe,ge,oe.normalized,oe.colorSpace);ke(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut(A),se,A.width,A.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut(A),se,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,se,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(N,A,W){let Ue=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let be=n.get(A.depthTexture);be.__renderTarget=A;let oe=Ue?A.depthTexture.image[0]:A.depthTexture.image;(!be.__webglTexture||oe.width!==A.width||oe.height!==A.height)&&(oe.width=A.width,oe.height=A.height,A.depthTexture.needsUpdate=!0),Ue?P(A.depthTexture,0):L(A.depthTexture,0);let xe=be.__webglTexture,ge=Ut(A),se=Ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,He=A.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ti)ke(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,se,xe,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,He,se,xe,0);else if(A.depthTexture.format===Pi)ke(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,se,xe,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,He,se,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(N){let A=n.get(N),W=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let Ue=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Ue){let be=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Ue.removeEventListener("dispose",be)};Ue.addEventListener("dispose",be),A.__depthDisposeCallback=be}A.__boundDepthTexture=Ue}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if(W)for(let Ue=0;Ue<6;Ue++)We(A.__webglFramebuffer[Ue],N,Ue);else N.texture.mipmaps.length>0?We(A.__webglFramebuffer[0],N,0):We(A.__webglFramebuffer,N,0);else if(W){A.__webglDepthbuffer=[];for(let Ue=0;Ue<6;Ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Ue]),A.__webglDepthbuffer[Ue]===void 0)A.__webglDepthbuffer[Ue]=i.createRenderbuffer(),Xe(A.__webglDepthbuffer[Ue],N,!1);else{let be=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer[Ue];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,oe)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Xe(A.__webglDepthbuffer,N,!1);else{let be=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(N,A,W){let Ue=n.get(N);A!==void 0&&Re(Ue.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&et(N)}function dt(N){let A=N.texture,W=n.get(N),Ue=n.get(A);N.addEventListener("dispose",U),C(N);let be=N.textures,oe=N.isWebGLCubeRenderTarget===!0,xe=be.length>1;if(xe||(Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture()),Ue.__version=A.version,a.memory.textures++),oe){W.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(A.mipmaps.length>0){W.__webglFramebuffer[ge]=[];for(let se=0;se<A.mipmaps.length;se++)W.__webglFramebuffer[ge][se]=i.createFramebuffer()}else W.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(A.mipmaps.length>0){W.__webglFramebuffer=[];for(let ge=0;ge<A.mipmaps.length;ge++)W.__webglFramebuffer[ge]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(xe)for(let ge=0,se=be.length;ge<se;ge++){let He=n.get(be[ge]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&ke(N)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ge=0;ge<be.length;ge++){let se=be[ge];W.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ge]);let He=r.convert(se.format,se.colorSpace),ze=r.convert(se.type),z=M(se.internalFormat,He,ze,se.normalized,se.colorSpace,N.isXRRenderTarget===!0),ve=Ut(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,z,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,W.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(W.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,Ue.__webglTexture),H(i.TEXTURE_CUBE_MAP,A);for(let ge=0;ge<6;ge++)if(A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)Re(W.__webglFramebuffer[ge][se],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,se);else Re(W.__webglFramebuffer[ge],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);b(A)?v(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let ge=0,se=be.length;ge<se;ge++){let He=be[ge],ze=n.get(He),z=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(z=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,ze.__webglTexture),H(z,He),Re(W.__webglFramebuffer,N,He,i.COLOR_ATTACHMENT0+ge,z,0),b(He)&&v(z)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ge=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,Ue.__webglTexture),H(ge,A),A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)Re(W.__webglFramebuffer[se],N,A,i.COLOR_ATTACHMENT0,ge,se);else Re(W.__webglFramebuffer,N,A,i.COLOR_ATTACHMENT0,ge,0);b(A)?v(ge):A.mipmaps.length>0&&i.texParameteri(ge,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&et(N)}function q(N){let A=N.textures;for(let W=0,Ue=A.length;W<Ue;W++){let be=A[W];if(b(be)&&be.mipmapsAutoUpdate===!0){let oe=y(N),xe=n.get(be).__webglTexture;t.bindTexture(oe,xe),v(oe),t.unbindTexture()}}}let It=[];function pt(N){if(N.samples>0){if(ke(N)===!1){let A=N.textures,W=N.width,Ue=N.height,be=i.COLOR_BUFFER_BIT,oe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(N),ge=A.length>1;if(ge)for(let He=0;He<A.length;He++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let He=0;He<A.length;He++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(be|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(be|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[He]);let ze=n.get(A[He]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,W,Ue,0,0,W,Ue,be,i.NEAREST),u===!0&&(It.length=0,It.push(i.COLOR_ATTACHMENT0+He),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&It.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let He=0;He<A.length;He++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,xe.__webglColorRenderbuffer[He]);let ze=n.get(A[He]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&u){let A=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ut(N){return Math.min(s.maxSamples,N.samples)}function ke(N){let A=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ot(N){let A=a.render.frame;p.get(N)!==A&&(p.set(N,A),N.update())}function Qe(N,A){let W=N.colorSpace,Ue=N.format,be=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==wr&&W!==qi&&(Ht.getTransfer(W)===Jt?(Ue!==mi||be!==zn)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Tt("WebGLTextures: Unsupported texture color space:",W)),A}function ht(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=st,this.resetTextureUnits=V,this.getTextureUnits=re,this.setTextureUnits=Ie,this.setTexture2D=L,this.setTexture2DArray=X,this.setTexture3D=D,this.setTextureCube=P,this.rebindTextures=Ke,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=ke,this.dispose=Z}function Zg(i,e){function t(n,s=qi){let r,a=Ht.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cc)return i.BYTE;if(n===uc)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===po)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===fc)return i.ALPHA;if(n===pc)return i.RGB;if(n===mi)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===Wr)return i.RED;if(n===vo)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===xo)return i.RG_INTEGER;if(n===yo)return i.RGBA_INTEGER;if(n===qr||n===Xr||n===Yr||n===Zr)if(a===Jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_o||n===bo||n===Mo||n===So)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===To||n===Eo||n===Ao||n===Ro||n===$r||n===Co)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wo||n===To)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Eo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ao)return r.COMPRESSED_R11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$r)return r.COMPRESSED_RG11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===ko||n===zo||n===Ho||n===Vo||n===Go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Po)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ko)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===qo||n===Xo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yo||n===Zo||n===Jr||n===$o)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var $g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jg=`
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

}`,Nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xn({vertexShader:$g,fragmentShader:Jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new En(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uc=class extends Ei{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",u=1,h=null,p=null,c=null,o=null,_=null,f=null,T=typeof XRWebGLBinding<"u",g=new Nc,d={},x=t.getContextAttributes(),b=null,v=null,y=[],M=[],m=new Nt,S=null,C=null,E=new Rn;E.viewport=new tn;let O=new Rn;O.viewport=new tn;let U=[E,O],F=new ho,k=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let L=y[fe];return L===void 0&&(L=new rr,y[fe]=L),L.getTargetRaySpace()},this.getControllerGrip=function(fe){let L=y[fe];return L===void 0&&(L=new rr,y[fe]=L),L.getGripSpace()},this.getHand=function(fe){let L=y[fe];return L===void 0&&(L=new rr,y[fe]=L),L.getHandSpace()};function de(fe){let L=M.indexOf(fe.inputSource);if(L===-1)return;let X=y[L];X!==void 0&&(X.update(fe.inputSource,fe.frame,h||a),X.dispatchEvent({type:fe.type,data:fe.inputSource}))}function I(){s.removeEventListener("select",de),s.removeEventListener("selectstart",de),s.removeEventListener("selectend",de),s.removeEventListener("squeeze",de),s.removeEventListener("squeezestart",de),s.removeEventListener("squeezeend",de),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",Y);for(let fe=0;fe<y.length;fe++){let L=M[fe];L!==null&&(M[fe]=null,y[fe].disconnect(L))}k=null,Z=null,g.reset();for(let fe in d)delete d[fe];if(e.setRenderTarget(b),_=null,o=null,c=null,s=null,v=null,st.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),C!==null){let fe=C.camera;fe.fov=C.fov,fe.zoom=C.zoom,fe.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){r=fe,n.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){l=fe,n.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(fe){h=fe},this.getBaseLayer=function(){return o!==null?o:_},this.getBinding=function(){return c===null&&T&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(fe){if(s=fe,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",de),s.addEventListener("selectstart",de),s.addEventListener("selectend",de),s.addEventListener("squeeze",de),s.addEventListener("squeezestart",de),s.addEventListener("squeezeend",de),s.addEventListener("end",I),s.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let X=null,D=null,P=null;x.depth&&(P=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=x.stencil?Pi:Ti,D=x.stencil?Ps:Zn);let B={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:r};c=this.getBinding(),o=c.createProjectionLayer(B),s.updateRenderState({layers:[o]}),e.setPixelRatio(1),e.setSize(o.textureWidth,o.textureHeight,!1),v=new In(o.textureWidth,o.textureHeight,{format:mi,type:zn,depthTexture:new pi(o.textureWidth,o.textureHeight,D,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:o.ignoreDepthValues===!1,resolveStencilBuffer:o.ignoreDepthValues===!1,storeMultisampledDepthBuffer:o.ignoreDepthValues===!1,storeMultisampledStencilBuffer:o.ignoreDepthValues===!1})}else{let X={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),v=new In(_.framebufferWidth,_.framebufferHeight,{format:mi,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(u),h=null,a=await s.requestReferenceSpace(l),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(fe){for(let L=0;L<fe.removed.length;L++){let X=fe.removed[L],D=M.indexOf(X);D>=0&&(M[D]=null,y[D].disconnect(X))}for(let L=0;L<fe.added.length;L++){let X=fe.added[L],D=M.indexOf(X);if(D===-1){for(let B=0;B<y.length;B++)if(B>=M.length){M.push(X),D=B;break}else if(M[B]===null){M[B]=X,D=B;break}if(D===-1)break}let P=y[D];P&&P.connect(X)}}function ee(fe,L){L===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(L.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(s===null)return;let L=fe.near,X=fe.far;g.texture!==null&&(g.depthNear>0&&(L=g.depthNear),g.depthFar>0&&(X=g.depthFar)),F.near=O.near=E.near=L,F.far=O.far=E.far=X,(k!==F.near||Z!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,Z=F.far),F.layers.mask=fe.layers.mask|6,E.layers.mask=F.layers.mask&-5,O.layers.mask=F.layers.mask&-3;let D=fe.parent,P=F.cameras;ee(F,D);for(let B=0;B<P.length;B++)ee(P[B],D);F.projectionMatrix.copy(E.projectionMatrix),F.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&fe.isPerspectiveCamera&&(C={camera:fe,fov:fe.fov,zoom:fe.zoom}),V(fe,F,D)};function V(fe,L,X){X===null?fe.matrix.copy(L.matrixWorld):(fe.matrix.copy(X.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(L.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(L.projectionMatrix),fe.projectionMatrixInverse.copy(L.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=qa*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(o===null&&_===null))return u},this.setFoveation=function(fe){u=fe,o!==null&&(o.fixedFoveation=fe),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=fe)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(fe){return d[fe]};let re=null;function Ie(fe,L){if(p=L.getViewerPose(h||a),f=L,p!==null){let X=p.views;_!==null&&(e.setRenderTargetFramebuffer(v,_.framebuffer),e.setRenderTarget(v));let D=!1;X.length!==F.cameras.length&&(F.cameras.length=0,D=!0);for(let G=0;G<X.length;G++){let H=X[G],ce=null;if(_!==null)ce=_.getViewport(H);else{let pe=c.getViewSubImage(o,H);ce=pe.viewport,G===0&&(e.setRenderTargetTextures(v,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(v))}let j=U[G];j===void 0&&(j=new Rn,j.layers.enable(G),j.viewport=new tn,U[G]=j),j.matrix.fromArray(H.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(H.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ce.x,ce.y,ce.width,ce.height),G===0&&(F.matrix.copy(j.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),D===!0&&F.cameras.push(j)}let P=s.enabledFeatures;if(P&&P.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){c=n.getBinding();let G=c.getDepthInformation(X[0]);G&&G.isValid&&G.texture&&g.init(G,s.renderState)}if(P&&P.includes("camera-access")&&T){e.state.unbindTexture(),c=n.getBinding();for(let G=0;G<X.length;G++){let H=X[G].camera;if(H){let ce=d[H];ce||(ce=new Dr,d[H]=ce);let j=c.getCameraImage(H);ce.sourceTexture=j}}}}for(let X=0;X<y.length;X++){let D=M[X],P=y[X];D!==null&&P!==void 0&&P.update(D,L,h||a)}re&&re(fe,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),f=null}let st=new Ah;st.setAnimationLoop(Ie),this.setAnimationLoop=function(fe){re=fe},this.dispose=function(){}}},Kg=new bt,Oh=new Pt;Oh.set(-1,0,0,0,1,0,0,0,1);function Qg(i,e){function t(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,bc(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,x,b,v){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),c(g,d)):d.isMeshPhongMaterial?(r(g,d),p(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),o(g,d),d.isMeshPhysicalMaterial&&_(g,d,v)):d.isMeshMatcapMaterial?(r(g,d),f(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),T(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&l(g,d)):d.isPointsMaterial?u(g,d,x,b):d.isSpriteMaterial?h(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,t(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===An&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,t(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===An&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,t(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,t(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let x=e.get(d),b=x.envMap,v=x.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Oh),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform))}function l(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function u(g,d,x,b){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*x,g.scale.value=b*.5,d.map&&(g.map.value=d.map,t(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,t(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,t(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function p(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function c(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function o(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function _(g,d,x){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===An&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,d){d.matcap&&(g.matcap.value=d.matcap)}function T(g,d){let x=e.get(d).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jg(i,e,t,n){let s={},r={};function a(x,b){let v=b.program;n.uniformBlockBinding(x,v,s[x.id])}function l(x,b){let v=s[x.id];v===void 0&&(f(x),v=u(x),s[x.id]=v,x.addEventListener("dispose",g));let y=b.program;n.updateUBOMapping(x,y);let M=e.render.frame;r[x.id]!==M&&(h(x),r[x.id]=M)}function u(x){let b=i.createBuffer(),v=x.__size,y=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,v,y),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function h(x){let b=s[x.id],v=x.uniforms,y=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,m=v.length;M<m;M++){let S=v[M];if(Array.isArray(S))for(let C=0,E=S.length;C<E;C++)p(S[C],M,C,y);else p(S,M,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(x,b,v,y){if(o(x,b,v,y)===!0){let M=x.__offset,m=x.value;if(Array.isArray(m)){let S=0;for(let C=0;C<m.length;C++){let E=m[C],O=T(E,!0);c(E,x.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else c(m,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function c(x,b,v){typeof x=="number"||typeof x=="boolean"?b[v]=x:x.isMatrix3?(b[v]=x.elements[0],b[v+1]=x.elements[1],b[v+2]=x.elements[2],b[v+3]=0,b[v+4]=x.elements[3],b[v+5]=x.elements[4],b[v+6]=x.elements[5],b[v+7]=0,b[v+8]=x.elements[6],b[v+9]=x.elements[7],b[v+10]=x.elements[8],b[v+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-v),v):x.toArray(b,v)}function o(x,b,v,y){let M=x.value,m=b+"_"+v;if(Array.isArray(M)){y[m]===void 0&&(y[m]=[]);let S=y[m],C=!1;for(let E=0;E<M.length;E++)_(M[E],S,E)===!0&&(C=!0);return C}return _(M,y,m)}function _(x,b,v){if(b[v]===void 0)return typeof x=="number"||typeof x=="boolean"?b[v]=x:ArrayBuffer.isView(x)?b[v]=x.slice():b[v]=x.clone(),!0;{let y=b[v];if(typeof x=="number"||typeof x=="boolean"){if(y!==x)return b[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(y.equals(x)===!1)return y.copy(x),!0}}return!1}function f(x){let b=x.uniforms,v=0,y=16;for(let m=0,S=b.length;m<S;m++){let C=Array.isArray(b[m])?b[m]:[b[m]];for(let E=0,O=C.length;E<O;E++){let U=C[E],F=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(b[m])||Array.isArray(U.value),Z=v;for(let I=0,Y=F.length;I<Y;I++){let ee=F[I],V=T(ee,k),re=v%y,Ie=re%V.boundary,st=re+Ie;v+=Ie,st!==0&&y-st<V.storage&&(v+=y-st),I===0&&(Z=v),v+=V.storage}let de=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new de((v-Z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=Z}}let M=v%y;return M>0&&(v+=y-M),x.__size=v,x.__cache={},this}function T(x,b){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(x){let b=x.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:l,dispose:d}}var ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ii=null;function tv(){return Ii===null&&(Ii=new $a(ev,16,16,ls,Jn),Ii.name="DFG_LUT",Ii.minFilter=Cn,Ii.magFilter=Cn,Ii.wrapS=Si,Ii.wrapT=Si,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}var nl=class{constructor(e={}){let{canvas:t=Qu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:o=!1,outputBufferType:_=zn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let T=_,g=new Set([yo,xo,vo]),d=new Set([zn,Zn,cr,Ps,mo,go]),x=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,M=null,m=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,O=!1,U=null,F=null,k=null,Z=null;this._outputColorSpace=_n;let de=0,I=0,Y=null,ee=-1,V=null,re=new tn,Ie=new tn,st=null,fe=new Ft(0),L=0,X=t.width,D=t.height,P=1,B=null,te=null,G=new tn(0,0,X,D),H=new tn(0,0,X,D),ce=!1,j=new Gi,pe=new Ja,Me=!1,ae=!1,Re=new bt,Xe=new le,We=new tn,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function dt(){return Y===null?P:1}let q=n;function It(R,$){return t.getContext(R,$)}let pt,Ut,ke,ot,Qe,ht,N,A,W,Ue,be,oe,xe,ge,se,He,ze,z,ve,Fe,Be,Ee,Ve;try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Lt,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",Je,!1),q===null){let $="webgl2";if(q=It($,R),q===null)throw It($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(R){throw t.removeEventListener("webglcontextlost",Lt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Je,!1),Tt("WebGLRenderer: "+R.message),R}function ct(){pt=new d0(q),pt.init(),Be=new Zg(q,pt),Ut=new t0(q,pt,e,Be),ke=new Xg(q,pt),Ut.reversedDepthBuffer&&o&&ke.buffers.depth.setReversed(!0),F=q.createFramebuffer(),k=q.createFramebuffer(),Z=q.createFramebuffer(),ot=new m0(q),Qe=new Lg,ht=new Yg(q,pt,ke,Qe,Ut,Be,ot),N=new h0(E),A=new pf(q),Ee=new jm(q,A),W=new f0(q,A,ot,Ee),Ue=new v0(q,W,A,Ee,ot),z=new g0(q,Ut,ht),se=new n0(Qe),be=new Ig(E,N,pt,Ut,Ee,se),oe=new Qg(E,Qe),xe=new Ng,ge=new zg(pt),ze=new Qm(E,N,ke,Ue,f,u),He=new qg(E,Ue,Ut),Ve=new jg(q,ot,Ut,ke),ve=new e0(q,pt,ot),Fe=new p0(q,pt,ot),ot.programs=be.programs,E.capabilities=Ut,E.extensions=pt,E.properties=Qe,E.renderLists=xe,E.shadowMap=He,E.state=ke,E.info=ot}T!==zn&&(C=new y0(T,t.width,t.height,l,s,r));let Ne=new Uc(E,q);this.xr=Ne,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let R=pt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=pt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(R){R===void 0||R===P||(P=R,this.setSize(X,D,!1))},this.getSize=function(R){return R.set(X,D)},this.setSize=function(R,$,ye=!0){if(Ne.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}X=R,D=$,t.width=Math.floor(R*P),t.height=Math.floor($*P),ye===!0&&(t.style.width=R+"px",t.style.height=$+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(X*P,D*P).floor()},this.setDrawingBufferSize=function(R,$,ye){X=R,D=$,P=ye,t.width=Math.floor(R*ye),t.height=Math.floor($*ye),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,R,$)},this.setEffects=function(R){if(T===zn){Tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let $=0;$<R.length;$++)if(R[$].isOutputPass===!0){Rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(re)},this.getViewport=function(R){return R.copy(G)},this.setViewport=function(R,$,ye,ue){R.isVector4?G.set(R.x,R.y,R.z,R.w):G.set(R,$,ye,ue),ke.viewport(re.copy(G).multiplyScalar(dt()).round())},this.getScissor=function(R){return R.copy(H)},this.setScissor=function(R,$,ye,ue){R.isVector4?H.set(R.x,R.y,R.z,R.w):H.set(R,$,ye,ue),ke.scissor(Ie.copy(H).multiplyScalar(dt()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(R){ke.setScissorTest(ce=R)},this.setOpaqueSort=function(R){B=R},this.setTransparentSort=function(R){te=R},this.getClearColor=function(R){return R.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(R=!0,$=!0,ye=!0){let ue=0;if(R){let me=!1;if(Y!==null){let $e=Y.texture.format;me=g.has($e)}if(me){let $e=Y.texture.type,lt=d.has($e),qe=ze.getClearColor(),tt=ze.getClearAlpha(),K=qe.r,he=qe.g,Ae=qe.b;lt?(x[0]=K,x[1]=he,x[2]=Ae,x[3]=tt,q.clearBufferuiv(q.COLOR,0,x)):(b[0]=K,b[1]=he,b[2]=Ae,b[3]=tt,q.clearBufferiv(q.COLOR,0,b))}else ue|=q.COLOR_BUFFER_BIT}$&&(ue|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ye&&(ue|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ue!==0&&q.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){t.removeEventListener("webglcontextlost",Lt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Je,!1),C!==null&&C.dispose(),ze.dispose(),xe.dispose(),ge.dispose(),ht.dispose(),Qe.dispose(),N.dispose(),Ue.dispose(),W.dispose(),Ee.dispose(),Ve.dispose(),be.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",ne),Ne.removeEventListener("sessionend",_e),rt.stop()};function Lt(R){R.preventDefault(),yc("WebGLRenderer: Context Lost."),O=!0}function at(){yc("WebGLRenderer: Context Restored."),O=!1;let R=ot.autoReset,$=He.enabled,ye=He.autoUpdate,ue=He.needsUpdate,me=He.type;ct(),ot.autoReset=R,He.enabled=$,He.autoUpdate=ye,He.needsUpdate=ue,He.type=me}function Je(R){Tt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function xt(R){let $=R.target;$.removeEventListener("dispose",xt),sn($)}function sn(R){jt(R),Qe.remove(R)}function jt(R){let $=Qe.get(R).programs;$!==void 0&&($.forEach(function(ye){be.releaseProgram(ye)}),(R.isShaderMaterial||R.isNodeMaterial)&&be.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,ye,ue,me,$e){$===null&&($=et);let lt=me.isMesh&&me.matrixWorld.determinantAffine()<0,qe=gn(R,$,ye,ue,me);ke.setMaterial(ue,lt);let tt=ye.index,K=1;if(ue.wireframe===!0){if(tt=W.getWireframeAttribute(ye),tt===void 0)return;K=2}let he=ye.drawRange,Ae=ye.attributes.position,Se=he.start*K,Ye=(he.start+he.count)*K;$e!==null&&(Se=Math.max(Se,$e.start*K),Ye=Math.min(Ye,($e.start+$e.count)*K)),tt!==null?(Se=Math.max(Se,0),Ye=Math.min(Ye,tt.count)):Ae!=null&&(Se=Math.max(Se,0),Ye=Math.min(Ye,Ae.count));let yt=Ye-Se;if(yt<0||yt===1/0)return;Ee.setup(me,ue,qe,ye,tt);let _t,Le=ve;if(tt!==null&&(_t=A.get(tt),Le=Fe,Le.setIndex(_t)),me.isMesh)ue.wireframe===!0?(ke.setLineWidth(ue.wireframeLinewidth*dt()),Le.setMode(q.LINES)):Le.setMode(q.TRIANGLES);else if(me.isLine){let we=ue.linewidth;we===void 0&&(we=1),ke.setLineWidth(we*dt()),me.isLineSegments?Le.setMode(q.LINES):me.isLineLoop?Le.setMode(q.LINE_LOOP):Le.setMode(q.LINE_STRIP)}else me.isPoints?Le.setMode(q.POINTS):me.isSprite&&Le.setMode(q.TRIANGLES);if(me.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Le.renderMultiDraw(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount);else{let we=me._multiDrawStarts,De=me._multiDrawCounts,Te=me._multiDrawCount,nt=tt?A.get(tt).bytesPerElement:1,At=Qe.get(ue).currentProgram.getUniforms();for(let zt=0;zt<Te;zt++)At.setValue(q,"_gl_DrawID",zt),Le.render(we[zt]/nt,De[zt])}else if(me.isInstancedMesh)Le.renderInstances(Se,yt,me.count);else if(ye.isInstancedBufferGeometry){let we=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,De=Math.min(ye.instanceCount,we);Le.renderInstances(Se,yt,De)}else Le.render(Se,yt)};function Gn(R,$,ye,ue){U!==null&&R.isNodeMaterial&&U.setObject(ue,R),Me===!0&&se.setState(R,ye,!1),R.transparent===!0&&R.side===Xt&&R.forceSinglePass===!1?(R.side=An,R.needsUpdate=!0,Mt(R,$,ue),R.side=Ci,R.needsUpdate=!0,Mt(R,$,ue),R.side=Xt):Mt(R,$,ue)}this.compile=function(R,$,ye=null){ye===null&&(ye=R),U!==null&&U.renderStart(R,$,ye),M=ge.get(ye),M.init($),S.push(M),ye.traverseVisible(function(me){me.isLight&&me.layers.test($.layers)&&(M.pushLight(me),me.castShadow&&M.pushShadow(me))}),R!==ye&&R.traverseVisible(function(me){me.isLight&&me.layers.test($.layers)&&(M.pushLight(me),me.castShadow&&M.pushShadow(me))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),ae=this.localClippingEnabled,Me=se.init(this.clippingPlanes,ae),Me===!0&&se.setGlobalState(this.clippingPlanes,$),U!==null&&He.render(M.state.shadowsArray,ye,$);let ue=new Set;return R.traverse(function(me){if(!(me.isMesh||me.isPoints||me.isLine||me.isSprite))return;let $e=me.material;if($e)if(Array.isArray($e))for(let lt=0;lt<$e.length;lt++){let qe=$e[lt];Gn(qe,ye,$,me),ue.add(qe)}else Gn($e,ye,$,me),ue.add($e)}),M=S.pop(),U!==null&&U.renderEnd(),ue},this.compileAsync=function(R,$,ye=null){let ue=this.compile(R,$,ye);return new Promise(me=>{function $e(){if(ue.forEach(function(lt){let tt=Qe.get(lt).currentProgram;(tt===void 0||tt.isReady())&&ue.delete(lt)}),ue.size===0){me(R);return}setTimeout($e,10)}pt.get("KHR_parallel_shader_compile")!==null?$e():setTimeout($e,10)})};let ms=null;function w(R){ms&&ms(R)}function ne(){rt.stop()}function _e(){rt.start()}let rt=new Ah;rt.setAnimationLoop(w),typeof self<"u"&&rt.setContext(self),this.setAnimationLoop=function(R){ms=R,Ne.setAnimationLoop(R),R===null?rt.stop():rt.start()},Ne.addEventListener("sessionstart",ne),Ne.addEventListener("sessionend",_e),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){Tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;U!==null&&U.renderStart(R,$);let ye=Ne.enabled===!0&&Ne.isPresenting===!0,ue=C!==null&&(Y===null||ye)&&C.begin(E,Y);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera($),$=Ne.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,$,Y),M=ge.get(R,S.length),M.init($),M.state.textureUnits=ht.getTextureUnits(),S.push(M),Re.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?pe.setFromArrayCamera($):j.setFromProjectionMatrix(Re,ni,$.reversedDepth),ae=this.localClippingEnabled,Me=se.init(this.clippingPlanes,ae),y=xe.get(R,m.length),y.init(),m.push(y),this.info.render.frame++,Ne.enabled===!0&&Ne.isPresenting===!0){let lt=E.xr.getDepthSensingMesh();lt!==null&&Et(lt,$,-1/0,E.sortObjects)}Et(R,$,0,E.sortObjects),y.finish(),U!==null&&U.updateLights(M.state.lightsArray),E.sortObjects===!0&&y.sort(B,te),Ke=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,Ke&&ze.addToRenderList(y,R),this.info.autoReset===!0&&this.info.reset(),Me===!0&&se.beginShadows();let me=M.state.shadowsArray;if(He.render(me,R,$),Me===!0&&se.endShadows(),(ue&&C.hasRenderPass())===!1){let lt=y.opaque,qe=y.transmissive;if(M.setupLights(),$.isArrayCamera){let tt=$.cameras;if(qe.length>0)for(let K=0,he=tt.length;K<he;K++){let Ae=tt[K];Q(lt,qe,R,Ae)}Ke&&ze.render(R);for(let K=0,he=tt.length;K<he;K++){let Ae=tt[K];Ce(y,R,Ae,Ae.viewport)}}else qe.length>0&&Q(lt,qe,R,$),Ke&&ze.render(R),Ce(y,R,$)}Y!==null&&I===0&&(ht.updateMultisampleRenderTarget(Y),ht.updateRenderTargetMipmap(Y)),ue&&C.end(E),R.isScene===!0&&R.onAfterRender(E,R,$),Ee.resetDefaultState(),ee=-1,V=null,S.pop(),S.length>0?(M=S[S.length-1],ht.setTextureUnits(M.state.textureUnits),Me===!0&&se.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?y=m[m.length-1]:y=null,U!==null&&U.renderEnd()};function Et(R,$,ye,ue){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)ye=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let lt=$.isArrayCamera?pe:j;if(!R.frustumCulled||R.intersectsFrustum(lt)){ue&&We.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Re);let qe=Ue.update(R),tt=R.material;tt.visible&&y.push(R,qe,tt,ye,We.z,null,$)}}else if(R.isMesh||R.isLine||R.isPoints){let lt=$.isArrayCamera?pe:j;if(!R.frustumCulled||R.intersectsFrustum(lt)){let qe=Ue.update(R),tt=R.material;if(ue&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),We.copy(R.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),We.copy(qe.boundingSphere.center)),We.applyMatrix4(R.matrixWorld).applyMatrix4(Re)),Array.isArray(tt)){let K=qe.groups;for(let he=0,Ae=K.length;he<Ae;he++){let Se=K[he],Ye=tt[Se.materialIndex];Ye&&Ye.visible&&y.push(R,qe,Ye,ye,We.z,Se,$)}}else tt.visible&&y.push(R,qe,tt,ye,We.z,null,$)}}}let $e=R.children;for(let lt=0,qe=$e.length;lt<qe;lt++)Et($e[lt],$,ye,ue)}function Ce(R,$,ye,ue){let{opaque:me,transmissive:$e,transparent:lt}=R;M.setupLightsView(ye),Me===!0&&se.setGlobalState(E.clippingPlanes,ye),ue&&ke.viewport(re.copy(ue)),me.length>0&&je(me,$,ye),$e.length>0&&je($e,$,ye),lt.length>0&&je(lt,$,ye),ke.buffers.depth.setTest(!0),ke.buffers.depth.setMask(!0),ke.buffers.color.setMask(!0),ke.setPolygonOffset(!1)}function Q(R,$,ye,ue){if((ye.isScene===!0?ye.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ue.id]===void 0){let Se=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ue.id]=new In(1,1,{generateMipmaps:!0,type:Se?Jn:zn,minFilter:Cs,samples:Math.max(4,Ut.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let $e=M.state.transmissionRenderTarget[ue.id],lt=ue.viewport||re;$e.setSize(lt.z*E.transmissionResolutionScale,lt.w*E.transmissionResolutionScale);let qe=E.getRenderTarget(),tt=E.getActiveCubeFace(),K=E.getActiveMipmapLevel();E.setRenderTarget($e),E.getClearColor(fe),L=E.getClearAlpha(),L<1&&E.setClearColor(16777215,.5),E.clear(),Ke&&ze.render(ye);let he=E.toneMapping;E.toneMapping=ri;let Ae=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),M.setupLightsView(ue),Me===!0&&se.setGlobalState(E.clippingPlanes,ue),je(R,ye,ue),ht.updateMultisampleRenderTarget($e),ht.updateRenderTargetMipmap($e),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ye=0,yt=$.length;Ye<yt;Ye++){let _t=$[Ye],{object:Le,geometry:we,material:De,group:Te}=_t;if(De.side===Xt&&Le.layers.test(ue.layers)){let nt=De.side;De.side=An,De.needsUpdate=!0,Ze(Le,ye,ue,we,De,Te),De.side=nt,De.needsUpdate=!0,Se=!0}}Se===!0&&(ht.updateMultisampleRenderTarget($e),ht.updateRenderTargetMipmap($e))}E.setRenderTarget(qe,tt,K),E.setClearColor(fe,L),Ae!==void 0&&(ue.viewport=Ae),E.toneMapping=he}function je(R,$,ye){let ue=$.isScene===!0?$.overrideMaterial:null;for(let me=0,$e=R.length;me<$e;me++){let lt=R[me],{object:qe,geometry:tt,group:K}=lt,he=lt.material;he.allowOverride===!0&&ue!==null&&(he=ue),qe.layers.test(ye.layers)&&Ze(qe,$,ye,tt,he,K)}}function Ze(R,$,ye,ue,me,$e){U!==null&&me.isNodeMaterial&&U.setObject(R,me),R.onBeforeRender(E,$,ye,ue,me,$e),R.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),me.onBeforeRender(E,$,ye,ue,R,$e),me.transparent===!0&&me.side===Xt&&me.forceSinglePass===!1?(me.side=An,me.needsUpdate=!0,E.renderBufferDirect(ye,$,ue,me,R,$e),me.side=Ci,me.needsUpdate=!0,E.renderBufferDirect(ye,$,ue,me,R,$e),me.side=Xt):E.renderBufferDirect(ye,$,ue,me,R,$e),R.onAfterRender(E,$,ye,ue,me,$e)}function St(R){let $=0;for(let ye of R)ye.texture!==null&&$++;return $}function Mt(R,$,ye){$.isScene!==!0&&($=et);let ue=Qe.get(R),me=M.state.lights,$e=M.state.shadowsArray,lt=me.state.version,qe=be.getParameters(R,me.state,$e,$,ye,M.state.lightProbeGridArray),tt=be.getProgramCacheKey(qe),K=ue.programs;ue.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?$.environment:null,ue.fog=$.fog;let he=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ue.envMap=N.get(R.envMap||ue.environment,he),ue.envMapRotation=ue.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,K===void 0&&(R.addEventListener("dispose",xt),K=new Map,ue.programs=K,ue.programVariants=new Map);let Ae=K.get(tt);if(Ae!==void 0){if(ue.currentProgram===Ae&&ue.lightsStateVersion===lt)return Kt(R,qe),Ae}else qe.uniforms=be.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,ye,qe),R.onBeforeCompile(qe,E),Ae=be.acquireProgram(qe,tt),K.set(tt,Ae),ue.uniforms=qe.uniforms;let Se=ue.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Se.clippingPlanes=se.uniform),Kt(R,qe),ue.needsLights=li(R),ue.lightsStateVersion=lt,ue.needsLights&&(Se.ambientLightColor.value=me.state.ambient,Se.sunLights.value=me.state.sun,Se.sunLightShadows.value=me.state.sunShadow,Se.directionalLights.value=me.state.directional,Se.directionalLightShadows.value=me.state.directionalShadow,Se.spotLights.value=me.state.spot,Se.spotLightShadows.value=me.state.spotShadow,Se.rectAreaLights.value=me.state.rectArea,Se.ltc_1.value=me.state.rectAreaLTC1,Se.ltc_2.value=me.state.rectAreaLTC2,Se.pointLights.value=me.state.point,Se.pointLightShadows.value=me.state.pointShadow,Se.hemisphereLights.value=me.state.hemi,Se.sunShadowMatrix.value=me.state.sunShadowMatrix,Se.sunShadowCascade.value=me.state.sunShadowCascade,Se.directionalShadowMatrix.value=me.state.directionalShadowMatrix,Se.spotLightMatrix.value=me.state.spotLightMatrix,Se.spotLightMap.value=me.state.spotLightMap,Se.pointShadowMatrix.value=me.state.pointShadowMatrix),ue.numLightProbeGrids=St(M.state.lightProbeGridArray),ue.currentProgram=Ae,ue.uniformsList=null,Ae}function ut(R,$,ye,ue,me){let $e=Qe.get(R),lt=$e.currentProgram.id+","+ue+","+me,qe=$e.programVariants.get(lt);return qe===void 0?(qe=Mt(R,$,ye),$e.programVariants.set(lt,qe)):($e.currentProgram=qe,$e.uniformsList=null,$e.outputColorSpace=ue,$e.toneMapping=me),qe}function on(R){if(R.uniformsList===null){let $=R.currentProgram.getUniforms();R.uniformsList=ur.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function Kt(R,$){let ye=Qe.get(R);ye.outputColorSpace=$.outputColorSpace,ye.batching=$.batching,ye.batchingColor=$.batchingColor,ye.instancing=$.instancing,ye.instancingColor=$.instancingColor,ye.instancingMorph=$.instancingMorph,ye.skinning=$.skinning,ye.morphTargets=$.morphTargets,ye.morphNormals=$.morphNormals,ye.morphColors=$.morphColors,ye.morphTargetsCount=$.morphTargetsCount,ye.numClippingPlanes=$.numClippingPlanes,ye.numIntersection=$.numClipIntersection,ye.vertexAlphas=$.vertexAlphas,ye.vertexTangents=$.vertexTangents,ye.toneMapping=$.toneMapping}function gn(R,$,ye,ue,me){$.isScene!==!0&&($=et),ht.resetTextureUnits();let $e=$.fog,lt=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial?$.environment:null,qe=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ht.workingColorSpace,tt=ue.isMeshStandardMaterial||ue.isMeshLambertMaterial&&!ue.envMap||ue.isMeshPhongMaterial&&!ue.envMap,K=N.get(ue.envMap||lt,tt),he=ue.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,Ae=!!ye.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),Se=!!ye.morphAttributes.position,Ye=!!ye.morphAttributes.normal,yt=!!ye.morphAttributes.color,_t=ri;ue.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(_t=E.toneMapping);let Le=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,we=Le!==void 0?Le.length:0,De=Qe.get(ue),Te=M.state.lights;if(Me===!0&&(ae===!0||R!==V)){let Gt=R===V&&ue.id===ee;se.setState(ue,R,Gt)}let nt=!1,At=!1;ue.version===De.__version?De.needsLights&&De.lightsStateVersion!==Te.state.version||me.isBatchedMesh&&De.batching===!1||!me.isBatchedMesh&&De.batching===!0||me.isBatchedMesh&&De.batchingColor===!0&&me._colorsTexture===null||me.isBatchedMesh&&De.batchingColor===!1&&me._colorsTexture!==null||me.isInstancedMesh&&De.instancing===!1||!me.isInstancedMesh&&De.instancing===!0||me.isSkinnedMesh&&De.skinning===!1||!me.isSkinnedMesh&&De.skinning===!0||me.isInstancedMesh&&De.instancingColor===!0&&me.instanceColor===null||me.isInstancedMesh&&De.instancingColor===!1&&me.instanceColor!==null||me.isInstancedMesh&&De.instancingMorph===!0&&me.morphTexture===null||me.isInstancedMesh&&De.instancingMorph===!1&&me.morphTexture!==null||De.envMap!==K||ue.fog===!0&&De.fog!==$e||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==se.numPlanes||De.numIntersection!==se.numIntersection)||De.vertexAlphas!==he||De.vertexTangents!==Ae||De.morphTargets!==Se||De.morphNormals!==Ye||De.morphColors!==yt||De.morphTargetsCount!==we||De.numLightProbeGrids!==St(M.state.lightProbeGridArray)?nt=!0:(De.outputColorSpace!==qe||De.toneMapping!==_t)&&(At=!0):(nt=!0,De.__version=ue.version);let zt=De.currentProgram;(nt===!0||At===!0)&&(zt=At===!0?ut(ue,$,me,qe,_t):Mt(ue,$,me),U&&ue.isNodeMaterial&&U.onUpdateProgram(ue,zt,De));let qt=!1,Bt=!1,Dt=!1,wt=zt.getUniforms(),ln=De.uniforms;if(ke.useProgram(zt.program)&&(qt=!0,Bt=!0,Dt=!0),ue.id!==ee&&(ee=ue.id,Bt=!0),qt||V!==R){ke.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),wt.setValue(q,"projectionMatrix",R.projectionMatrix),wt.setValue(q,"viewMatrix",R.matrixWorldInverse);let rn=wt.map.cameraPosition;rn!==void 0&&rn.setValue(q,Xe.setFromMatrixPosition(R.matrixWorld)),Ut.logarithmicDepthBuffer&&wt.setValue(q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&wt.setValue(q,"isOrthographic",R.isOrthographicCamera===!0),V!==R&&(V=R,Bt=!0,Dt=!0)}if(De.needsLights&&(Te.state.sunShadowMap.length>0&&wt.setValue(q,"sunShadowMap",Te.state.sunShadowMap,ht),Te.state.directionalShadowMap.length>0&&wt.setValue(q,"directionalShadowMap",Te.state.directionalShadowMap,ht),Te.state.spotShadowMap.length>0&&wt.setValue(q,"spotShadowMap",Te.state.spotShadowMap,ht),Te.state.pointShadowMap.length>0&&wt.setValue(q,"pointShadowMap",Te.state.pointShadowMap,ht)),me.isSkinnedMesh){wt.setOptional(q,me,"bindMatrix"),wt.setOptional(q,me,"bindMatrixInverse");let Gt=me.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),wt.setValue(q,"boneTexture",Gt.boneTexture,ht))}me.isBatchedMesh&&(wt.setOptional(q,me,"batchingTexture"),wt.setValue(q,"batchingTexture",me._matricesTexture,ht),wt.setOptional(q,me,"batchingIdTexture"),wt.setValue(q,"batchingIdTexture",me._indirectTexture,ht),wt.setOptional(q,me,"batchingColorTexture"),me._colorsTexture!==null&&wt.setValue(q,"batchingColorTexture",me._colorsTexture,ht));let vn=ye.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&z.update(me,ye,zt),(Bt||De.receiveShadow!==me.receiveShadow)&&(De.receiveShadow=me.receiveShadow,wt.setValue(q,"receiveShadow",me.receiveShadow)),(ue.isMeshStandardMaterial||ue.isMeshLambertMaterial||ue.isMeshPhongMaterial)&&ue.envMap===null&&$.environment!==null&&(ln.envMapIntensity.value=$.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=tv()),Bt){if(wt.setValue(q,"toneMappingExposure",E.toneMappingExposure),De.needsLights&&Dn(ln,Dt),$e&&ue.fog===!0&&oe.refreshFogUniforms(ln,$e),oe.refreshMaterialUniforms(ln,ue,P,D,M.state.transmissionRenderTarget[R.id]),De.needsLights&&De.numLightProbeGrids>0){let Gt=v,rn=0;for(let _i of M.state.lightProbeGridArray)_i.texture!==null&&(Gt.textures[rn]=_i.texture,Gt.min[rn]=_i.boundingBox.min,Gt.max[rn]=_i.boundingBox.max,Gt.resolution[rn]=_i.resolution,Gt.intensity[rn]=_i.intensity,rn++);for(let _i in Gt)Gt[_i].length=rn;ln.probesSH.value=Gt.textures,ln.probesMin.value=Gt.min,ln.probesMax.value=Gt.max,ln.probesResolution.value=Gt.resolution,ln.probesIntensity.value=Gt.intensity}ur.upload(q,on(De),ln,ht)}if(ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(ur.upload(q,on(De),ln,ht),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&wt.setValue(q,"center",me.center),wt.setValue(q,"modelViewMatrix",me.modelViewMatrix),wt.setValue(q,"normalMatrix",me.normalMatrix),wt.setValue(q,"modelMatrix",me.matrixWorld),ue.uniformsGroups!==void 0){let Gt=ue.uniformsGroups;for(let rn=0,_i=Gt.length;rn<_i;rn++){let Zc=Gt[rn];Ve.update(Zc,zt),Ve.bind(Zc,zt)}}return zt}function Dn(R,$){R.ambientLightColor.needsUpdate=$,R.sunLights.needsUpdate=$,R.sunLightShadows.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function li(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(R,$,ye){let ue=Qe.get(R);ue.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),Qe.get(R.texture).__webglTexture=$,Qe.get(R.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:ye,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,$){let ye=Qe.get(R);ye.__webglFramebuffer=$,ye.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(R,$=0,ye=0){Y=R,de=$,I=ye;let ue=null,me=!1,$e=!1;if(R){let qe=Qe.get(R);if(qe.__useDefaultFramebuffer!==void 0){ke.bindFramebuffer(q.FRAMEBUFFER,qe.__webglFramebuffer),re.copy(R.viewport),Ie.copy(R.scissor),st=R.scissorTest,ke.viewport(re),ke.scissor(Ie),ke.setScissorTest(st),ee=-1;return}else if(qe.__webglFramebuffer===void 0)ht.setupRenderTarget(R);else if(qe.__hasExternalTextures)ht.rebindTextures(R,Qe.get(R.texture).__webglTexture,Qe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let he=R.depthTexture;if(qe.__boundDepthTexture!==he){if(he!==null&&Qe.has(he)&&(R.width!==he.image.width||R.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(R)}}let tt=R.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&($e=!0);let K=Qe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(K[$])?ue=K[$][ye]:ue=K[$],me=!0):R.samples>0&&ht.useMultisampledRTT(R)===!1?ue=Qe.get(R).__webglMultisampledFramebuffer:Array.isArray(K)?ue=K[ye]:ue=K,re.copy(R.viewport),Ie.copy(R.scissor),st=R.scissorTest}else re.copy(G).multiplyScalar(P).round(),Ie.copy(H).multiplyScalar(P).round(),st=ce;if(ye!==0&&(ue=F),ke.bindFramebuffer(q.FRAMEBUFFER,ue)&&ke.drawBuffers(R,ue),ke.viewport(re),ke.scissor(Ie),ke.setScissorTest(st),me){let qe=Qe.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+$,qe.__webglTexture,ye)}else if($e){let qe=$;for(let tt=0;tt<R.textures.length;tt++){let K=Qe.get(R.textures[tt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+tt,K.__webglTexture,ye,qe)}}else if(R!==null&&ye!==0){let qe=Qe.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,qe.__webglTexture,ye)}ee=-1};function Qt(R){let $=Qe.get(R);return($.__readFormat!==R.format||$.__readType!==R.type)&&($.__readFormat=R.format,$.__readType=R.type,$.__formatReadable=Ut.textureFormatReadable(R.format),$.__typeReadable=Ut.textureTypeReadable(R.type)),$}this.readRenderTargetPixels=function(R,$,ye,ue,me,$e,lt,qe=0){if(!(R&&R.isWebGLRenderTarget)){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=Qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&lt!==void 0&&(tt=tt[lt]),Array.isArray(tt)&&(tt=tt[0]),tt){let K=ke.getBoundFramebuffer(q.READ_FRAMEBUFFER);ke.bindFramebuffer(q.READ_FRAMEBUFFER,tt);try{let he=R.textures[qe],Ae=he.format,Se=he.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+qe);let Ye=Qt(he);if(Ye.__formatReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){Tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ue&&ye>=0&&ye<=R.height-me&&q.readPixels($,ye,ue,me,Be.convert(Ae),Be.convert(Se),$e)}finally{ke.bindFramebuffer(q.READ_FRAMEBUFFER,K)}}},this.readRenderTargetPixelsAsync=async function(R,$,ye,ue,me,$e,lt,qe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=Qe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&lt!==void 0&&(tt=tt[lt]),Array.isArray(tt)&&(tt=tt[0]),tt)if($>=0&&$<=R.width-ue&&ye>=0&&ye<=R.height-me){let K=ke.getBoundFramebuffer(q.READ_FRAMEBUFFER);ke.bindFramebuffer(q.READ_FRAMEBUFFER,tt);let he=R.textures[qe],Ae=he.format,Se=he.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+qe);let Ye=Qt(he);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,yt),q.bufferData(q.PIXEL_PACK_BUFFER,$e.byteLength,q.STREAM_READ),q.readPixels($,ye,ue,me,Be.convert(Ae),Be.convert(Se),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),ke.bindFramebuffer(q.READ_FRAMEBUFFER,K);let _t=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await eh(q,_t,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,yt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,$e),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(yt),q.deleteSync(_t),$e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,$=null,ye=0){let ue=Math.pow(2,-ye),me=Math.floor(R.image.width*ue),$e=Math.floor(R.image.height*ue),lt=$!==null?$.x:0,qe=$!==null?$.y:0;ht.setTexture2D(R,0),ke.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,ye,0,0,lt,qe,me,$e),ke.unbindTexture()},this.copyTextureToTexture=function(R,$,ye=null,ue=null,me=0,$e=0){let lt,qe,tt,K,he,Ae,Se,Ye,yt,_t=R.isCompressedTexture?R.mipmaps[$e]:R.image;if(ye!==null)lt=ye.max.x-ye.min.x,qe=ye.max.y-ye.min.y,tt=ye.isBox3?ye.max.z-ye.min.z:1,K=ye.min.x,he=ye.min.y,Ae=ye.isBox3?ye.min.z:0;else{let wt=Math.pow(2,-me);lt=Math.floor(R.width*wt),qe=Math.floor(R.height*wt),R.isDataArrayTexture?tt=_t.depth:R.isData3DTexture?tt=Math.floor(_t.depth*wt):tt=1,K=0,he=0,Ae=0}ue!==null?(Se=ue.x,Ye=ue.y,yt=ue.z):(Se=0,Ye=0,yt=0);let Le=Be.convert($.format),we=Be.convert($.type),De;$.isData3DTexture?(ht.setTexture3D($,0),De=q.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ht.setTexture2DArray($,0),De=q.TEXTURE_2D_ARRAY):(ht.setTexture2D($,0),De=q.TEXTURE_2D),ke.activeTexture(q.TEXTURE0),ke.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,$.flipY),ke.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),ke.pixelStorei(q.UNPACK_ALIGNMENT,$.unpackAlignment);let Te=ke.getParameter(q.UNPACK_ROW_LENGTH),nt=ke.getParameter(q.UNPACK_IMAGE_HEIGHT),At=ke.getParameter(q.UNPACK_SKIP_PIXELS),zt=ke.getParameter(q.UNPACK_SKIP_ROWS),qt=ke.getParameter(q.UNPACK_SKIP_IMAGES);ke.pixelStorei(q.UNPACK_ROW_LENGTH,_t.width),ke.pixelStorei(q.UNPACK_IMAGE_HEIGHT,_t.height),ke.pixelStorei(q.UNPACK_SKIP_PIXELS,K),ke.pixelStorei(q.UNPACK_SKIP_ROWS,he),ke.pixelStorei(q.UNPACK_SKIP_IMAGES,Ae);let Bt=R.isDataArrayTexture||R.isData3DTexture,Dt=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){let wt=Qe.get(R),ln=Qe.get($),vn=Qe.get(wt.__renderTarget),Gt=Qe.get(ln.__renderTarget);ke.bindFramebuffer(q.READ_FRAMEBUFFER,vn.__webglFramebuffer),ke.bindFramebuffer(q.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let rn=0;rn<tt;rn++)Bt&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Qe.get(R).__webglTexture,me,Ae+rn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Qe.get($).__webglTexture,$e,yt+rn)),q.blitFramebuffer(K,he,K+lt,he+qe,Se,Ye,Se+lt,Ye+qe,q.DEPTH_BUFFER_BIT,q.NEAREST);ke.bindFramebuffer(q.READ_FRAMEBUFFER,null),ke.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(me!==0||R.isRenderTargetTexture||Qe.has(R)){let wt=Qe.get(R),ln=Qe.get($);ke.bindFramebuffer(q.READ_FRAMEBUFFER,k),ke.bindFramebuffer(q.DRAW_FRAMEBUFFER,Z);for(let vn=0;vn<tt;vn++)Bt?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,wt.__webglTexture,me,Ae+vn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,wt.__webglTexture,me),Dt?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,ln.__webglTexture,$e,yt+vn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,ln.__webglTexture,$e),me!==0?q.blitFramebuffer(K,he,K+lt,he+qe,Se,Ye,Se+lt,Ye+qe,q.COLOR_BUFFER_BIT,q.NEAREST):Dt?q.copyTexSubImage3D(De,$e,Se,Ye,yt+vn,K,he,lt,qe):q.copyTexSubImage2D(De,$e,Se,Ye,K,he,lt,qe);ke.bindFramebuffer(q.READ_FRAMEBUFFER,null),ke.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Dt?R.isDataTexture||R.isData3DTexture?q.texSubImage3D(De,$e,Se,Ye,yt,lt,qe,tt,Le,we,_t.data):$.isCompressedArrayTexture?q.compressedTexSubImage3D(De,$e,Se,Ye,yt,_t.width,_t.height,tt,Le,_t.data):q.texSubImage3D(De,$e,Se,Ye,yt,lt,qe,tt,Le,we,_t):R.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,$e,Se,Ye,lt,qe,Le,we,_t.data):R.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,$e,Se,Ye,_t.width,_t.height,Le,_t.data):q.texSubImage2D(q.TEXTURE_2D,$e,Se,Ye,lt,qe,Le,we,_t);ke.pixelStorei(q.UNPACK_ROW_LENGTH,Te),ke.pixelStorei(q.UNPACK_IMAGE_HEIGHT,nt),ke.pixelStorei(q.UNPACK_SKIP_PIXELS,At),ke.pixelStorei(q.UNPACK_SKIP_ROWS,zt),ke.pixelStorei(q.UNPACK_SKIP_IMAGES,qt),$e===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&q.generateMipmap(De),ke.unbindTexture()},this.initRenderTarget=function(R){Qe.get(R).__webglFramebuffer===void 0&&ht.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ht.setTextureCube(R,0):R.isData3DTexture?ht.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ht.setTexture2DArray(R,0):ht.setTexture2D(R,0),ke.unbindTexture()},this.resetState=function(){de=0,I=0,Y=null,ke.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}};var Bh=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;Ot.common+=`
`+Bh;Ot.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var J=(i=0,e=0,t=0)=>new le(i,e,t),Pe=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),mt=(i,e,t)=>i+(e-i)*t,ie=(i=0,e=1)=>i+Math.random()*(e-i),Zt=(i,e)=>1-Math.exp(-i*e),dn=/OculusBrowser|Quest|Pico/i.test(navigator.userAgent),fn=!dn&&matchMedia("(pointer: coarse)").matches,cs=!dn&&!fn,nv={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},kh={},us=async i=>{let e=await fetch("assets/"+i);if(!e.ok)throw Error(i);return e},rl=async(i="shapes.bin")=>{let e=await us(i),t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=4+n+(4-n%4)%4;for(let a in s)kh[a]={...s[a],buf:t,start:r}},ta=(i,e)=>{let t=kh[i],n=t[e];return new nv[n[0]](t.buf,t.start+n[1],n[2])},Xi=(i,e)=>{let t=e?new si:new Wt;return t.setAttribute("position",new en(ta(i,"pos"),3)),t.setAttribute("nor",new en(ta(i,"nor"),4,!0)),t.setAttribute("mat",new en(ta(i,"mat"),4,!0)),t.setAttribute("uv",new en(ta(i,"uv"),2)),t.setIndex(new en(ta(i,"idx"),1)),t},Vn=async(i,{srgb:e=!0,repeat:t=!1,size:n=0,aniso:s=8}={})=>{let r=await(await us(i)).blob(),a={colorSpaceConversion:"none",premultiplyAlpha:"none"};n&&Object.assign(a,{resizeWidth:n[0]||n,resizeHeight:n[1]||n,resizeQuality:"high"});let l=new Pn(await createImageBitmap(r,a));return l.flipY=!1,e&&(l.colorSpace=_n),t&&(l.wrapS=l.wrapT=tr),l.anisotropy=s,l.needsUpdate=!0,l},Yi=J(-.5,.52,.36).normalize(),ai={uSun:{value:Yi},uO:{value:J()},uT:{value:0},uWhite:{value:0},uGlow:{value:new Ft(0,0,0)}},iv=`uniform vec3 uSun,uO,uGlow; uniform float uT,uWhite;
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
`,kt=(i,e,t,n={})=>new xn({side:n.side??Ci,transparent:!!n.blend,depthWrite:n.write??!n.blend,depthTest:n.test??!0,blending:n.blend||bn,...n.blend===Bn?{blendSrc:Hr,blendDst:lr,blendSrcAlpha:Hr,blendDstAlpha:lr}:{},uniforms:{...ai,...n.u},vertexShader:`uniform vec3 uO; uniform float uT; varying vec3 vP; ${i} ${n.vdef||""} void main(){ ${e} gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); ${n.vend||""} }`,fragmentShader:`${n.prec||""}${iv} varying vec3 vP; ${i}
#include <common>
${n.def||""}
void main(){ vec3 c=vec3(0.); float al=1.; ${t} gl_FragColor=vec4(c,al);
${n.data?"":"#include <colorspace_fragment>"}
${n.end||""} }`}),gi=(i,e)=>{let t=new si,n=new En(1,1),s={g:t};t.index=n.index,t.setAttribute("position",n.attributes.position);for(let[r,a]of Object.entries(e))s[r]=new Tn(new Float32Array(i*a),a),s[r].setUsage(Kn),t.setAttribute(r,s[r]);return t.instanceCount=0,s},Zi="gl_FragColor.rgb*=gl_FragColor.a;";var $i=J(3226,8,3533),sv=1500;async function zh(i,e,t){let n=await(await us("land.bin")).arrayBuffer(),s=new Int16Array(n,0,257*257),r=new Int16Array(n,257*257*2,16641),a=24576,l=98304;e();let u=(X,D,P,B,te)=>{let G=Pe((B/P+.5)*(D-1),0,D-1.001),H=Pe((te/P+.5)*(D-1),0,D-1.001),ce=Math.floor(G),j=Math.floor(H),pe=G-ce,Me=H-j,ae=j*D+ce;return((X[ae]*(1-pe)+X[ae+1]*pe)*(1-Me)+(X[ae+D]*(1-pe)+X[ae+D+1]*pe)*Me)/10},h=(X,D)=>Math.abs(X)<a/2&&Math.abs(D)<a/2?u(s,257,a,X,D):u(r,129,l,X,D),p=new ft(new Or(1,48,32),kt("","vP=position*100.;","vec3 d=normalize(vP); c=sky(d); float s=dot(d,uSun); c+=vec3(1.,.9,.72)*(smoothstep(.99955,.9998,s)*26.+pow(max(s,0.),900.)*2.2+pow(max(s,0.),120.)*.35); if(d.y>.02){ vec2 q=d.xz/(d.y+.16); float n=ns(vec3(q*vec2(1.1,3.2)+vec2(4.,1.),1.))*.55+ns(vec3(q*vec2(2.7,8.)+7.,4.))*.3+ns(vec3(q*vec2(6.,19.)+3.,2.))*.15; float w=smoothstep(.52,.86,n+.16*ns(vec3(q*.55,9.)))*smoothstep(.03,.3,d.y)*.42; c=mix(c,vec3(1.05,1.05,1.06)+vec3(.5,.35,.2)*pow(max(s,0.),6.),w); } c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:An,write:!1,data:!cs||t.lightSky,vend:"gl_Position.z=gl_Position.w*.99999;"}));if(p.renderOrder=-4,p.frustumCulled=!1,i.add(p),!cs||t.lightSky){let X=new Ls(1024,{type:Jn}),D=new fi,P=new as(1,1e3,X),B=p.material;D.add(p),P.update(t,D),i.add(p),B.dispose(),p.material=kt("","vP=position*100.;","vec3 d=normalize(vP); c=textureCube(uC,d).rgb; float s=dot(d,uSun); c+=vec3(1.,.9,.72)*smoothstep(.99955,.9998,s)*26.; c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:An,write:!1,vend:"gl_Position.z=gl_Position.w*.99999;",def:"uniform samplerCube uC;",u:{uC:{value:X.texture}}})}let c=(()=>{let X=77;return()=>(X=X*16807%2147483647)/2147483647})(),o=[],_=(X,D,P,B)=>{let te=sv+(c()-.5)*180;for(let G=0;G<B;G++){let H=c()*6.28,ce=G?P*(.35+.5*c()):0,j=P*(G?.62+.5*c():1.15);o.push({x:X+Math.cos(H)*ce,z:D+Math.sin(H)*ce,y:te+j*.23,s:j,id:Math.floor(c()*8),m:c()<.5?-1:1})}},f=dn||fn?52:84;for(let X=0;X<f;X++){let D=c(),P=mt(-10500,5200,D)+(c()-.5)*13e3,B=mt(-11200,5600,D)+(c()-.5)*13e3,te=Math.abs((P+9200)*.7-(B+9900)*.62);_(P,B,420+c()*780*(te<700?.55:1),dn?2+Math.floor(c()*2):3+Math.floor(c()*3))}for(let X=0;X<(cs?130:70);X++){let D=c()*6.28,P=15e3+c()*26e3;_(Math.cos(D)*P-2e3,Math.sin(D)*P-2e3,1100+c()*2100,1+(c()<.4))}let T=36e3,g=document.createElement("canvas");g.width=g.height=1024;let d=g.getContext("2d");d.fillStyle="#fff",d.fillRect(0,0,1024,1024);for(let X of o){let D=(X.y-60)/Yi.y,P=((X.x-Yi.x*D)/T+.5)*1024,B=((X.z-Yi.z*D)/T+.5)*1024,te=X.s*.4/T*1024,G=d.createRadialGradient(P,B,te*.25,P,B,te);G.addColorStop(0,"rgba(0,0,0,.62)"),G.addColorStop(.7,"rgba(0,0,0,.38)"),G.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=G,d.fillRect(P-te,B-te,te*2,te*2)}let x=new Ai(g);x.flipY=!1;let b=dn||fn,v=(X,D)=>Vn("land_"+X+".webp",{size:D,aniso:b?4:12}).then(P=>(e(),P)),[y,M,m,S,C,E]=await Promise.all([v("nw",fn?2048:0),v("se",fn?2048:0),v("ne",0),v("sw",b?2048:0),v("far",b?1024:0),v("mid",b?2048:0)]),O=`vec3 w=vP+uO; vec3 t=texture2D(uA,vU).rgb; float d=length(vP); float n1=ns(vec3(w.xz*.09,1.)), n2=ns(vec3(w.xz*.41,3.)); float k=1.-smoothstep(400.,3200.,d); t*=1.+k*((n1-.5)*.34+(n2-.5)*.42); float sh=mix(1.,texture2D(uS,w.xz/${T}.+.5).r,step(abs(w.x),${T/2}.)*step(abs(w.z),${T/2}.)); float l=dot(t,vec3(.3,.5,.2)); float water=smoothstep(.0,.03,t.b-t.r*1.1)*smoothstep(.14,.05,l)*uW*.16; { float fo=smoothstep(.0,.03,t.b-t.r*1.05)*smoothstep(.17,.07,l); t=mix(t,vec3(l)*vec3(.62,1.08,.50),fo*.75); } vec3 r=reflect(normalize(vP),vec3(0.,1.,0.)); c=t*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*1.08; c=mix(c,vec3(.02,.05,.07)+sky(r)*(.12+.88*pow(1.-max(r.y,0.),5.))+vec3(5.,4.3,3.2)*pow(max(dot(r,uSun),0.),260.)*sh,water*.8); c=air(c,vP);`,U=[],F=(X,D,P,B,te,G,H,ce=1)=>{let j=[],pe=[],Me=[];for(let Xe=0;Xe<=te;Xe++)for(let We=0;We<=te;We++){let et=D+We/te*B,Ke=P+Xe/te*B;j.push(et,G(et,Ke),Ke),pe.push(We/te,Xe/te)}for(let Xe=0;Xe<te;Xe++)for(let We=0;We<te;We++){let et=D+(We+.5)/te*B,Ke=P+(Xe+.5)/te*B;if(H&&Math.abs(et)<H&&Math.abs(Ke)<H)continue;let dt=Xe*(te+1)+We;Me.push(dt,dt+te+1,dt+1,dt+1,dt+te+1,dt+te+2)}let ae=new Wt;ae.setAttribute("position",new gt(j,3)),ae.setAttribute("uv",new gt(pe,2)),ae.setIndex(Me);let Re=new ft(ae,kt("varying vec2 vU;","vP=position-uO; vU=uv;",O,{def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:X},uS:{value:x},uW:{value:ce}},vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*1.1,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}));return Re.frustumCulled=!1,Re.renderOrder=-5,Re.box=[J(D+B/2,60,P+B/2),B*.72],i.add(Re),U.push(Re),Re},k=a/2,Z=b?48:96,de=[F(y,-k,-k,k,Z,h),F(m,0,-k,k,Z,h),F(S,-k,0,k,Z,h),F(M,0,0,k,Z,h),F(E,-a,-a,a*2,64,(X,D)=>h(X,D)-(Math.abs(X)<=k+10&&Math.abs(D)<=k+10?4:0),k,0),F(C,-l/2,-l/2,l,64,(X,D)=>h(X,D)-(Math.abs(X)<=a+10&&Math.abs(D)<=a+10?9:0),a,0)],[I,Y]=await Promise.all([Vn("clouds_a.webp",{srgb:!1}),Vn("clouds_b.webp",{srgb:!1})]);e();let ee=gi(o.length,{iP:4,iD:2}),V=new ft(ee.g,kt("varying vec2 vU,vS; varying vec3 vL; varying float vA;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); vP=q+(r*position.x+o*position.y)*iP.w; vec2 u=position.xy*vec2(iD.y,-1.)*.985+.5; vU=(vec2(mod(iD.x,4.),floor(iD.x/4.))+u)/vec2(4.,2.); vL=vec3(dot(uSun,r)*iD.y,dot(uSun,o),dot(uSun,f)); float d=length(q); vA=smoothstep(iP.w*.10,iP.w*.55,d);","vec4 a=texture2D(uA,vU); al=a.a*vA; if(al<.006) discard; vec3 b=texture2D(uB,vU).rgb; vec3 w=vL*vL; float s=w.x*(vL.x>0.?a.r:a.g)+w.y*(vL.y>0.?a.b:b.r)+w.z*(vL.z>0.?b.g:b.b); vec3 d=normalize(vP); float fw=pow(max(dot(d,uSun),0.),6.); c=vec3(1.62,1.46,1.24)*s*(1.+fw*.8*(1.-a.a))+vec3(.30,.38,.52)*(a.b*.75+.25)+vec3(.13,.14,.11)*b.r; c=air(c,vP);",{blend:Bn,vdef:"attribute vec4 iP; attribute vec2 iD; uniform vec3 uSun;",def:"uniform sampler2D uA,uB;",u:{uA:{value:I},uB:{value:Y}},end:Zi}));V.frustumCulled=!1,V.renderOrder=2,i.add(V);let re=0,Ie=new Gi,st=new bt,fe=new ns,L={lands:U,h,C:o,skin:O,shade:x,photo2(){let te=Object.assign(document.createElement("canvas"),{width:720,height:720}),G=te.getContext("2d"),H=(ae,Re)=>[(ae- -6200)/10600*720,(Re-700)/10600*720],ce=k/10600*720;for(let[ae,Re,Xe]of[[S,-k,0],[M,0,0]])G.drawImage(ae.image,...H(Re,Xe),ce+1,ce+1);G.globalCompositeOperation="saturation",G.fillStyle="#777",G.globalAlpha=.75,G.fillRect(0,0,720,720),G.globalAlpha=.55,G.globalCompositeOperation="soft-light",G.fillStyle="#ffe9b8",G.fillRect(0,0,720,720),G.globalAlpha=.26,G.globalCompositeOperation="screen",G.fillStyle="#e8d6a8",G.fillRect(0,0,720,720),G.globalAlpha=1,G.globalCompositeOperation="source-over";let j=[[-3700,6190],[-3157,6096],[-2550,6319],[1160,6266],[2172,5461],[2870,4895]].map(ae=>H(...ae));G.strokeStyle="#c3240f",G.lineWidth=9,G.lineCap="round",G.setLineDash([24,17]),G.beginPath(),j.forEach((ae,Re)=>Re?G.lineTo(...ae):G.moveTo(...ae)),G.stroke(),G.setLineDash([]);let pe=j[0],Me=j[5];G.lineWidth=10,G.beginPath(),G.ellipse(Me[0]+14,Me[1]-12,40,36,.3,.2,6.6),G.stroke(),G.fillStyle="#c3240f";for(let ae=0;ae<4;ae++)G.fillRect(pe[0]-26-ae*36,pe[1]-15-(ae===0?8:0),30,30+(ae===0?8:0));return{c:te,a:[pe[0]-20,pe[1]],b:Me,N:720}},share:1,clouds:V,photo3(){let D=Object.assign(document.createElement("canvas"),{width:720,height:720}),P=D.getContext("2d"),B=-3650,te=5375,G=2800,H=k/G*720;P.drawImage(S.image,(-k-B)/G*720,-te/G*720,H,H),P.globalCompositeOperation="soft-light",P.globalAlpha=.5,P.fillStyle="#ffe9b8",P.fillRect(0,0,720,720),P.globalCompositeOperation="source-over",P.globalAlpha=1;let ce=720/2,j=720/2,pe=720/G;P.fillStyle="#b9b2a0",P.fillRect(ce-292*pe,j-172*pe,584*pe,344*pe),P.fillStyle="#4b463d";for(let[Me,ae,Re,Xe]of[[-170,48,62,27],[-170,-30,62,27],[-48,48,42,24],[-48,-30,42,24],[50,40,23,24],[42,-42,31,11],[122,62,11,31]])P.fillRect(ce+(Me-Re)*pe,j+(ae-Xe)*pe,Re*2*pe,Xe*2*pe);for(let[Me,ae,Re]of[[212,88,28],[212,18,28],[148,-48,13],[184,-48,13],[148,-86,13],[184,-86,13]])P.beginPath(),P.arc(ce+Me*pe,j+ae*pe,Re*pe,0,7),P.fill();return P.strokeStyle="#c3240f",P.lineWidth=10,P.beginPath(),P.ellipse(ce,j,112,84,.1,.2,6.6),P.stroke(),{c:D,a:[ce,j],b:[ce,j],N:720}},photo4(){let D=Object.assign(document.createElement("canvas"),{width:720,height:720}),P=D.getContext("2d"),B=P.createLinearGradient(0,0,0,720);B.addColorStop(0,"#7d9a97"),B.addColorStop(1,"#4e6f78"),P.fillStyle=B,P.fillRect(0,0,720,720),P.strokeStyle="rgba(230,240,235,.16)",P.lineWidth=2;for(let ce=0;ce<150;ce++){let j=Math.random()*720,pe=190+Math.random()*530;P.beginPath(),P.moveTo(j,pe),P.quadraticCurveTo(j+14,pe-5,j+30,pe),P.stroke()}let te=ce=>{P.beginPath(),P.moveTo(0,0),P.lineTo(0,150+ce);for(let j=0;j<=720;j+=24)P.lineTo(j,150+ce+Math.sin(j*.013)*26+Math.sin(j*.041)*7);P.lineTo(720,0),P.closePath()};P.fillStyle="#e2d3a4",te(20),P.fill(),P.save(),te(0),P.clip(),P.drawImage(y.image,900,900,1500,460,0,0,720,221),P.restore();let G=[430,600],H=[340,190];P.strokeStyle=P.fillStyle="#c3240f",P.lineWidth=9,P.lineCap="round",P.setLineDash([24,18]),P.beginPath(),P.moveTo(G[0]-8,G[1]-60),P.lineTo(H[0]+8,H[1]+40),P.stroke(),P.setLineDash([]);for(let[ce,j]of[[0,0],[-60,28],[60,30],[-26,56],[32,62]])P.beginPath(),P.moveTo(G[0]+ce,G[1]+j-34),P.lineTo(G[0]+ce+11,G[1]+j-12),P.lineTo(G[0]+ce+9,G[1]+j+16),P.lineTo(G[0]+ce-9,G[1]+j+16),P.lineTo(G[0]+ce-11,G[1]+j-12),P.fill();return P.beginPath(),P.ellipse(H[0],H[1]-8,88,38,0,.2,6.6),P.stroke(),{c:D,a:G,b:H,N:720}},photo(){let te=Object.assign(document.createElement("canvas"),{width:720,height:720}),G=te.getContext("2d"),H=(Me,ae)=>[(Me- -11200)/17200*720,(ae- -11600)/17200*720],ce=k/17200*720;for(let[Me,ae,Re]of[[y,-k,-k],[m,0,-k],[S,-k,0],[M,0,0]])G.drawImage(Me.image,...H(ae,Re),ce+1,ce+1);G.globalCompositeOperation="saturation",G.fillStyle="#777",G.globalAlpha=.75,G.fillRect(0,0,720,720),G.globalAlpha=.55,G.globalCompositeOperation="soft-light",G.fillStyle="#ffe9b8",G.fillRect(0,0,720,720),G.globalAlpha=.26,G.globalCompositeOperation="screen",G.fillStyle="#e8d6a8",G.fillRect(0,0,720,720),G.globalAlpha=1,G.globalCompositeOperation="source-over";let j=H(-9200,-9900),pe=H($i.x,$i.z);return G.strokeStyle="#c3240f",G.lineWidth=9,G.lineCap="round",G.setLineDash([26,20]),G.beginPath(),G.moveTo(...j),G.lineTo(pe[0]-40,pe[1]-43),G.stroke(),G.setLineDash([]),G.lineWidth=10,G.beginPath(),G.ellipse(pe[0],pe[1],50,44,.3,.2,6.6),G.stroke(),G.save(),G.translate(j[0]+30,j[1]+32),G.rotate(Math.atan2(pe[1]-j[1],pe[0]-j[0])),G.fillStyle="#c3240f",G.fillRect(-9,-48,18,96),G.fillRect(-44,-8,84,16),G.fillRect(-46,-20,13,40),G.restore(),{c:te,a:j,b:pe,N:720}},inside(X){let D=0;for(let P of o){let B=X.x-P.x,te=X.z-P.z,G=P.s*.33;if(Math.abs(B)>G||Math.abs(te)>G)continue;let H=(X.y-P.y+P.s*.02)*1.35,ce=Math.hypot(B,H,te)/G;ce<1&&(D=Math.max(D,Math.min(1,(1-ce)*2.6)))}return D},update(X,D,P){st.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),Ie.setFromProjectionMatrix(st);for(let te of de)fe.center.copy(te.box[0]).sub(D),fe.radius=te.box[1],te.visible=L.noland?!1:P.isXR?!0:Ie.intersectsSphere(fe);if(p.position.set(0,0,0),re-- >0)return;re=6;for(let te of o)te.d=(te.x-D.x)**2+(te.y-D.y)**2+(te.z-D.z)**2;o.sort((te,G)=>G.d-te.d);let B=0;for(let te of o)L.share<1&&(te.id*37+Math.round(te.s))%100>L.share*100||(ee.iP.setXYZW(B,te.x,te.y,te.z,te.s),ee.iD.setXY(B++,te.id,te.m));ee.g.instanceCount=B,ee.iP.needsUpdate=ee.iD.needsUpdate=!0}};return L}var vt={loco:{car:!0,name:"\u05D4\u05E7\u05D8\u05E8",len:28.4,span:15,mid:[0,3,-3],hits:[[0,2.9,-4.4,1.6,2,9.3,"body"],[0,2.4,9.3,1.75,2,4.7,"body"]]},box:{car:!0,len:13,span:7,mid:[0,2.7,0],hits:[[0,2.5,0,1.75,2.2,6.1,"body"]]},fuel:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.7,0,1.6,2,6.1,"body"]]},flat:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.5,0,1.9,2,6.1,"body"]]},flak:{car:!0,len:13,span:7,mid:[0,3,0],hits:[[0,2.5,0,1.8,2.2,6.1,"body"]]},jeep:{car:!0,len:5.2,span:3,mid:[0,1.2,0],hits:[[0,1.1,0,1.2,1.2,2.6,"body"]]},truck:{car:!0,len:9.4,span:5,mid:[0,1.9,0],hits:[[0,2,0,1.6,2.1,4.7,"body"]]},half:{car:!0,len:8.2,span:4.5,mid:[0,1.5,0],hits:[[0,1.5,0,1.6,1.6,4.1,"body"]]},scout:{car:!0,len:6.6,span:4,mid:[0,1.5,0],hits:[[0,1.4,0,1.5,1.5,3.3,"body"]]},panz:{car:!0,len:8,span:5,mid:[0,1.6,0],hits:[[0,1.5,0,1.9,1.6,3.9,"body"]]},post:{car:!0,len:4,span:3,mid:[0,1.4,0],hits:[[0,1.5,0,1.6,1.6,2,"body"]]},p51:{props:[[0,-.2,-2.91,1.42]],eye:[0,.52,.7],name:"\u05DE\u05D5\u05E1\u05D8\u05E0\u05D2 P-51",max:190,roll:1.75,turn:.92,hull:100,rockets:6,guns:[[-2.45,-.95,-1.2],[-2.2,-.95,-1.2],[2.2,-.95,-1.2],[2.45,-.95,-1.2]],note:"\u05D4\u05DE\u05D4\u05D9\u05E8 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#16181a"},spit:{props:[[0,2.03,-4.33,1.55]],eye:[0,2.72,.02],name:"\u05E1\u05E4\u05D9\u05D8\u05E4\u05D9\u05D9\u05E8",max:172,roll:2.25,turn:1.12,hull:85,rockets:4,guns:[[-2.1,-.95,-2.2],[2.1,-.95,-2.2],[-3.1,-.9,-1.4],[3.1,-.9,-1.4]],note:"\u05D4\u05D6\u05E8\u05D9\u05D6 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#1a1613"},f6f:{props:[[0,2.43,-3.68,1.98]],eye:[0,3.6,.16],name:"\u05D4\u05DC\u05E7\u05D8 F6F",max:160,roll:1.5,turn:.86,hull:150,rockets:8,guns:[[-2.6,-1.35,-1.4],[-2.3,-1.35,-1.4],[2.3,-1.35,-1.4],[2.6,-1.35,-1.4]],note:"\u05D4\u05D7\u05D6\u05E7 \u05D1\u05D9\u05D5\u05EA\u05E8, 8 \u05E8\u05E7\u05D8\u05D5\u05EA",blade:"#121314"},fw:{props:[[0,.19,-2.55,1.65]],eng:[[0,.2,-2]],span:5.25,len:[-2.6,5],hits:[[0,.35,.9,.75,.85,3.6,"body"],[0,-.1,-.2,5.1,.4,1.1,"wing"]],mid:[0,.2,.5],hp:28},bf:{props:[[0,1.87,-3.47,1.5]],eng:[[0,1.9,-2.6]],span:4.96,len:[-3.8,4.9],hits:[[0,2,.2,.7,.85,4,"body"],[0,1.65,-.7,4.9,.4,1.1,"wing"]],mid:[0,1.9,0],hp:24},he:{props:[[-2.71,-.46,-7.72,1.68],[2.63,-.46,-7.72,1.68]],eng:[[-2.7,-.4,-6],[2.65,-.4,-6]],span:11.3,len:[-8.8,8.2],hits:[[-2.7,-.4,-5.6,.95,.95,2.1,"e0"],[2.65,-.4,-5.6,.95,.95,2.1,"e1"],[0,.5,0,1.05,1.35,8.3,"body"],[-6.2,.1,-3.6,5.2,.5,1.9,"w0"],[6.2,.1,-3.6,5.2,.5,1.9,"w1"]],mid:[0,.2,0],guns:[[0,2.1,-.4],[0,-1.3,0]]},ju:{props:[[-2.69,-.2,-5.98,1.84],[2.69,-.2,-5.98,1.84]],eng:[[-2.7,-.1,-4.6],[2.7,-.1,-4.6]],span:10,len:[-6.7,7.8],hits:[[-2.7,-.15,-4,.95,.95,2.2,"e0"],[2.7,-.15,-4,.95,.95,2.2,"e1"],[0,.3,.5,1,1.2,7.2,"body"],[-5.8,.2,-1.6,4.6,.5,2,"w0"],[5.8,.2,-1.6,4.6,.5,2,"w1"]],mid:[0,.2,0],guns:[[0,1.4,-3],[0,-1,-3]]}},Yt=1.6,vi=1.35,Hh={he:1.9,ju:1.9,fw:1.5,bf:1.5};for(let i in Hh){let e=vt[i],t=Hh[i],n=s=>s.map(r=>r.map(a=>typeof a=="number"?a*t:a));e.size=t,e.eng0=e.eng,e.eng=n(e.eng),e.span*=t,e.len=e.len.map(s=>s*t),e.hits=n(e.hits),e.mid=e.mid.map(s=>s*t),e.guns&&(e.guns=n(e.guns))}for(let i in vt){let e=vt[i],t=["loco","box","fuel","flat","flak"].includes(i)?Yt:e.car?vi:1;t!==1&&(e.len*=t,e.span*=t,e.mid=e.mid.map(n=>n*t),e.hits=e.hits.map(n=>n.map(s=>typeof s=="number"?s*t:s)))}var al=i=>`vec4 q=texture2D(uA,vU); vec3 t=q.rgb; vec3 n=normalize(gl_FrontFacing?vN:-vN); float g=vM.y, n1=ns(vL*3.1), n2=ns(vL*vec3(21.,21.,7.)); t*=.90+.2*n1; t=mix(t,t*.72,smoothstep(.62,.9,n2)*.5); float soot=vD.y*smoothstep(1.4,.2,abs(vS))*(.55+.45*n1); t=mix(t,vec3(.012),clamp(soot,0.,.93)); float bright=dot(t,vec3(.33)); ${i?"float olive=smoothstep(.25,.5,vD.w+uUp)*smoothstep(.42,.36,abs(vL.x))*step(vL.z,uZ); t=mix(t,vec3(.062,.068,.034)*(.75+.5*n1),olive*.96);":""} float ro=mix(${i?".42,.55":".40,.52"},n2); vec3 f0=vec3(.045)+t*smoothstep(.45,.75,bright)*.25; if(g>.5){ t=vec3(.02,.03,.035); ro=.08; f0=vec3(.16); } c=lit(vP,n,t,ro,f0,vA,1.)+vec3(1.,.8,.5)*vD.z; ${i?"":"c=air(c,vP);"}`;async function Vh(i,e){let t=Object.keys(vt).filter(x=>!vt[x].car),n={},s={};await Promise.all(t.map(async x=>{n[x]=await Vn(x+".webp",{size:dn&&x in{p51:1,spit:1,f6f:1}?1024:0}),e()}));let r="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; float part=floor(mat.x*255.+.5); vM=vec2(part,mat.y); vD=dm; vS=uE.y>.5?min(abs(position.x-uE.x),abs(position.x+uE.x))+max(0.,uE.z-position.z)*.2:position.x*1.5;",a="float br=floor(dm.x+.5); bool off=dm.w>.5?abs(part-dm.w)>.5:((part>.5&&part<1.5&&mod(br,2.)>.5)||(part>1.5&&br>1.5)); if(off) gl_Position=vec4(2.,2.,2.,0.);",l={};for(let x of t){let b=vt[x],v=b.eng0,y={uK:{value:{he:.42,ju:.72,fw:.8,bf:.8}[x]||1},uA:{value:n[x]},uE:{value:J(v?.length===2?2.7:0,v?.length===2?1:0,v?.[0][2]||0)}};l[x]=["","_low"].map(M=>{let m=Xi(x+M,!0),S=14,C={};for(let O of["r0","r1","r2","dm"])C[O]=new Tn(new Float32Array(S*4),4),C[O].setUsage(Kn),m.setAttribute(O,C[O]);m.instanceCount=0;let E=new ft(m,kt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",r,al(!1).replace("t*=.90","t*=uK; t*=.90"),{side:Xt,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm; uniform vec3 uE;",def:"uniform sampler2D uA; uniform float uK;",u:y,vend:a}));return E.frustumCulled=!1,E.renderOrder=-6,i.add(E),{g:m,t:C,m:E,n:0,N:S}})}let u=gi(48,{r0:4,r1:4,r2:4,col:4}),h=new ft(u.g,kt("varying vec2 vU; varying vec4 vC;","mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position*2.,1.)).xyz; vU=position.xy*2.; vC=col;","float r=length(vU); if(r>1.||r<.07) discard; float a=atan(vU.y,vU.x); float b=.5+.5*cos(a*3.+vC.w); float w=mix(.075,.26,pow(b,3.)*(.5+.5*sin(uT*2.1+vC.w))); w*=smoothstep(1.,.96,r)*(.55+.45*smoothstep(.95,.2,r)); vec3 v=normalize(vP); c=mix(vC.rgb,vec3(.85,.62,.06),smoothstep(.90,.92,r)); c=c*(vec3(.5,.6,.75)+SC*.5)+SC*.35*pow(abs(sin(a+uT*.7)),40.)*.35; al=w; c=air(c,vP);",{blend:bn,side:Xt,vdef:"attribute vec4 r0,r1,r2,col;"}));h.frustumCulled=!1,h.renderOrder=4,i.add(h);let p=0,c=new bt,o=J(1,1,1),_=J(),f=new bt,T=(x,b,v)=>{let y=v.elements;x.r0.setXYZW(b,y[0],y[4],y[8],y[12]),x.r1.setXYZW(b,y[1],y[5],y[9],y[13]),x.r2.setXYZW(b,y[2],y[6],y[10],y[14])},g=new Ft("#1a1a1a"),d={};for(let x of["p51","spit","f6f"]){let b=new ft(Xi(x+"_own"),kt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=vec4(0.,uSoot*smoothstep(1.2,-2.5,position.z),0.,nor.y); vS=position.x*.8;",al(!0),{vdef:"attribute vec4 nor,mat; uniform float uSoot;",def:"uniform sampler2D uA; uniform float uUp,uZ;",u:{uA:{value:n[x]},uSoot:{value:0},uUp:{value:0},uZ:{value:x==="p51"?0:-99}}}));b.frustumCulled=!1,b.visible=!1,b.matrixAutoUpdate=!1,b.renderOrder=-19,i.add(b),d[x]=b}return{own:d,map:n,photos(x){let b={},M=new In(640,380,{samples:4}),m=new fi,S=new Rn(17,640/380,1,200),C=new Uint8Array(640*380*4),E=new Ft,O=x.getClearAlpha();x.getClearColor(E);let U=J(),F=new Ct().setFromEuler(new On(.85,-2.45,.12,"YXZ")),k=ai.uO.value.clone();ai.uO.value.set(0,0,0);for(let Z of["p51","spit","f6f"]){let de=J(...vt[Z].props[0].slice(0,2),.8).applyQuaternion(F);this.begin(),this.put(Z,J(0,0,Z==="f6f"?-29:-26).sub(de),F,U,{fine:!0}),this.end();let I=[l[Z][0].m,h];for(let re of I)m.add(re);x.setRenderTarget(M),x.setClearColor(0,0),x.clear(),x.render(m,S),x.readRenderTargetPixels(M,0,0,640,380,C);for(let re of I)i.add(re);let Y=Object.assign(document.createElement("canvas"),{width:640,height:380}),ee=Y.getContext("2d"),V=ee.createImageData(640,380);for(let re=0;re<380;re++)V.data.set(C.subarray((379-re)*640*4,(380-re)*640*4),re*640*4);for(let re=0;re<V.data.length;re++)re%4<3&&(V.data[re]=255*(V.data[re]/255)**.72);ee.putImageData(V,0,0),b[Z]=Y}return x.setRenderTarget(null),x.setClearColor(E,O),ai.uO.value.copy(k),M.dispose(),b},begin(){for(let x in l)for(let b of l[x])b.n=0;p=0},put(x,b,v,y,M={}){_.copy(b).sub(y);let m=vt[x].size||1,S=_.length()/m,C=l[x][S<(dn?260:480)||M.fine?0:1];C.n>=C.N||(c.compose(_,v,o.setScalar(m)),T(C.t,C.n,c),C.t.dm.setXYZW(C.n++,M.broken||0,M.soot||0,M.flash||0,M.only||0),M.only||vt[x].props.forEach((E,O)=>{M.dead?.[O]||p>=48||(f.makeScale(E[3],E[3],E[3]).setPosition(E[0],E[1],E[2]).premultiply(c),T(u,p,f),u.col.setXYZW(p++,.03,.03,.03,(b.x*.01+O*2)%6))}))},spin(x,b){let v=vt[x].props[0];f.makeScale(v[3],v[3],v[3]).setPosition(v[0],v[1],v[2]-.02).premultiply(b),p<48&&(T(u,p,f),u.col.setXYZW(p++,.02,.02,.02,1))},end(){for(let x in l)for(let b of l[x]){b.g.instanceCount=b.n,b.m.visible=b.n>0;for(let v in b.t)b.t[v].needsUpdate=!0}u.g.instanceCount=p;for(let x of["r0","r1","r2","col"])u[x].needsUpdate=!0}}}var hs=(i,e,t="")=>i.font=`${t} ${e}px Secular, sans-serif`,rv=()=>{let i=document.createElement("canvas");i.width=i.height=2048;let e=i.getContext("2d"),t=512;e.fillStyle="#0b0c0d",e.fillRect(0,0,2048,2048),e.textAlign="center",e.textBaseline="middle";let n="#dfe6c4",s=(a,l)=>{let u=a%4*t+t/2,h=Math.floor(a/4)*t+t/2;e.save(),e.translate(u,h);let p=e.createRadialGradient(0,-60,30,0,0,260);p.addColorStop(0,"#1b1d1f"),p.addColorStop(1,"#0a0b0c"),e.fillStyle=p,e.beginPath(),e.arc(0,0,254,0,7),e.fill();let{a0:c=-135,a1:o=135,n:_=10,sub:f=5,from:T=0,by:g=1,size:d=52,bands:x=[],name:b="",unit:v=""}=l;for(let[y,M,m]of x){e.strokeStyle=m,e.lineWidth=14,e.beginPath();let S=C=>(c+(o-c)*C-90)*Math.PI/180;e.arc(0,0,238,S(y),S(M)),e.stroke()}e.strokeStyle=n;for(let y=0;y<=_*f&&!(l.full&&y===_*f);y++){let M=(c+(o-c)*y/(_*f))*Math.PI/180,m=y%f===0;e.lineWidth=m?9:4,e.beginPath(),e.moveTo(Math.sin(M)*244,-Math.cos(M)*244),e.lineTo(Math.sin(M)*(m?204:222),-Math.cos(M)*(m?204:222)),e.stroke(),m&&!(l.skip&&y/f%2)&&(e.fillStyle=n,hs(e,d),e.fillText(String(Math.round((T+g*y/f)*10)/10),Math.sin(M)*160,-Math.cos(M)*160+4))}e.fillStyle="#b8bda5",hs(e,32),e.fillText(b,0,l.ny??78),hs(e,25),e.fillText(v,0,(l.ny??78)+36),l.more?.(),e.restore()};s(0,{a0:-150,a1:150,n:8,from:0,by:100,size:46,name:"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",unit:"\u05E7\u05DE\u05F4\u05E9",bands:[[.75,1,"#a5281c"],[.2,.6,"#3f7d46"]]}),s(1,{a0:0,a1:360,n:10,sub:5,full:1,name:"\u05D2\u05D5\u05D1\u05D4",unit:"\xD7100 \u05DE\u05F3",ny:66}),s(3,{a0:-170,a1:170,n:8,sub:4,from:-40,by:10,size:40,name:"\u05D8\u05D9\u05E4\u05D5\u05E1",unit:"\u05DE\u05F3 \u05DC\u05E9\u05E0\u05D9\u05D9\u05D4",ny:56}),s(4,{a0:-40,a1:40,n:2,sub:2,from:0,by:0,size:1,name:"",more(){e.fillStyle="#d9dcc8",e.strokeStyle="#d9dcc8",e.lineWidth=6,e.strokeRect(-120,96,240,50),hs(e,40),e.fillText("L",-170,-60),e.fillText("R",170,-60),hs(e,28),e.fillText("\u05E4\u05E0\u05D9\u05D9\u05D4",0,30)}}),s(6,{n:6,from:10,by:10,name:"\u05DC\u05D7\u05E5",unit:"\u05D0\u05D9\u05E0\u05E5\u05F3",bands:[[.55,.8,"#3f7d46"],[.9,1,"#a5281c"]]}),s(7,{n:5,from:0,by:10,name:"\u05E1\u05DC\u05F4\u05D3",unit:"\xD7100",bands:[[.4,.6,"#3f7d46"]]}),s(8,{n:4,from:0,by:40,size:62,name:"\u05DE\u05D9\u05DD",unit:"\xB0C",bands:[[.6,.78,"#3f7d46"],[.85,1,"#a5281c"]]}),s(9,{n:4,from:0,by:25,size:62,name:"\u05E9\u05DE\u05DF",unit:"",bands:[[.5,.8,"#3f7d46"]]}),s(10,{n:4,sub:2,from:0,by:25,size:62,name:"\u05D3\u05DC\u05E7",unit:"%"}),s(11,{a0:0,a1:360,n:12,full:1,skip:1,size:58,name:"",unit:""});{e.save(),e.translate(t*1.5,t*1.5),e.fillStyle="#101214",e.beginPath(),e.arc(0,0,254,0,7),e.fill(),e.strokeStyle=e.fillStyle=n;for(let a=0;a<72;a++){let l=a*5*Math.PI/180;e.save(),e.rotate(l),e.lineWidth=a%2?4:7,e.beginPath(),e.moveTo(0,-244),e.lineTo(0,a%2?-226:-212),e.stroke(),a%6===0&&(hs(e,a%18?46:66),e.fillText(["N","3","6","E","12","15","S","21","24","W","30","33"][a/6],0,-172)),e.restore()}e.restore()}["GUNS","SIGHT","PITOT","FUEL","LIGHTS","RADIO","PUMP","ROCKETS"].forEach((a,l)=>{e.fillStyle="#111",e.fillRect(1024+l%4*256,1536+Math.floor(l/4)*64,256,64),e.fillStyle="#d6d2bd",hs(e,44),e.fillText(a,1152+l%4*256,1570+Math.floor(l/4)*64)}),["THROTTLE","ELECTRIC"].forEach((a,l)=>{let u=1024+l*512;e.fillStyle="#16171a",e.fillRect(u,1664,512,128),e.strokeStyle="#8d897d",e.lineWidth=5,e.strokeRect(u+12,1676,488,104),e.fillStyle="#d6d2bd",hs(e,62),e.fillText(a,u+256,1732)});let r=new Ai(i);return r.flipY=!1,r.colorSpace=_n,r.anisotropy=8,r},fr=(i,e,t,n={})=>{let s=Object.assign(document.createElement("canvas"),{width:t,height:Math.round(t*e/i)}),r=s.getContext("2d"),a=new Ai(s);a.colorSpace=_n,a.anisotropy=8;let l=new ft(new En(i,e),new xn({transparent:!0,depthTest:n.test??!1,depthWrite:!1,uniforms:{t:{value:a},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float a; varying vec2 u; void main(){ vec4 c=texture2D(t,u); c.rgb=mix(c.rgb*12.92,1.055*pow(c.rgb,vec3(.41667))-.055,step(.0031308,c.rgb)); gl_FragColor=vec4(c.rgb,c.a*a); }"})),u="";return l.draw=(h,p)=>{h=String(h),h!==u&&(u=h,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,s.width,s.height),r.direction="rtl",r.textAlign="center",r.textBaseline="middle",p(r,s.width,s.height),a.needsUpdate=!0)},l.cv=s,l},ol={p51:{in:"#5d6a3c",out:"#aeb2ae"},spit:{in:"#6d7f68",out:"#54452f"},f6f:{in:"#4d5b3a",out:"#22344a"}};async function Gh(i,e){let t=new Fn;t.matrixAutoUpdate=!1,i.add(t);let n=rv(),s=dn?1024:2048,r=new In(s,s,{depthBuffer:!0,format:Wr,type:zn});r.depthTexture=new pi(s,s,Zn),r.depthTexture.compareFunction=Kr,r.depthTexture.magFilter=r.depthTexture.minFilter=Cn;let a={uM:{value:new bt},uSh:{value:r.depthTexture},uShM:{value:new bt},uF:{value:n},uN:{value:Array.from({length:12},()=>new Nt)},uAtt:{value:new Nt},uIn:{value:new Ft(ol.p51.in)},uOut:{value:new Ft(ol.p51.out)},uFlash:{value:0},uWarn:{value:new Nt}},l="varying vec3 vN,vL; varying vec2 vU; varying vec4 vM; varying float vA;",u="vec4 l=modelMatrix*vec4(position,1.); vL=l.xyz; vP=(uM*l).xyz; vN=mat3(uM)*mat3(modelMatrix)*nor.xyz; vU=uv; vM=mat; vA=nor.w;",h=`vec3 n=normalize(gl_FrontFacing?vN:-vN); float k=floor(vM.a*255.+.5); vec3 t=vM.rgb*vM.rgb; float ro=.6; vec3 f0=vec3(.035); float g1=ns(vL*17.), g2=ns(vL*90.), g3=${dn?"fract(sin(dot(floor(vL.xy*420.),vec2(12.9,78.2)))*43758.5)*.4+.3":"ns(vL*420.)"};
    if(k==5.) { t=uIn*(.86+.24*g1); ro=.62; } if(k==7.) { t=uOut*(.8+.24*g1); ro=.5; }
    if(k==0.||k==5.||k==7.){ float w=smoothstep(.70,.86,g2*.55+g1*.5)*.75; t=mix(t,vec3(.34,.34,.32),w); ro=mix(ro,.36,w); f0=mix(f0,vec3(.4),w); t*=.93+.12*g3; }
    if(k==1.){ ${dn?"n=normalize(n+(vec3(g2,g3,g1)-.5)*.2);":"n=normalize(n+(vec3(ns(vL*900.),ns(vL*900.+7.),ns(vL*900.+13.))-.5)*.35);"} t*=.85+.4*g2; ro=.55; f0=vec3(.04); } if(k==2.){ f0=t*.85; t*=.25; ro=.30+.2*g2; } if(k==3.){ t*=.7+.55*g1*g2+.2*g3; ro=.5+.2*g1; }
    vec3 em=vec3(0.); if(k==6.){ float on=vM.r>vM.g?uWarn.x:uWarn.y; em=t*on*4.; ro=.15; }
    vec4 q=uShM*vec4(vL,1.); vec3 s=q.xyz*.5+.5; float nl=dot(n,uSun), sh=1.; if(s.x>.001&&s.x<.999&&s.y>.001&&s.y<.999&&s.z<1.){ float b=.0016+.0022*(1.-clamp(nl,0.,1.)), e=${(1.1/(dn?1024:2048)).toFixed(6)}; sh=(texture(uSh,vec3(s.xy+vec2(-e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(-e,e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,e),s.z-b)))*.25; }
    if(k==4.){ vec2 u2=vU; vec2 cell=floor(vU*4.); float id=cell.y*4.+cell.x; vec2 p=(fract(vU*4.)*2.-1.)*vec2(1.,-1.); float r=length(p); vec3 lum=vec3(.86,.88,.72);
      if(cell.y<2.5){ if(id==5.){ float a=-uN[5].x, cs=cos(a), sn=sin(a); vec2 w=mat2(cs,sn,-sn,cs)*p; u2=(cell+(w*vec2(1.,-1.)*.5+.5))*.25; } t=textureGrad(uF,u2,dFdx(vU),dFdy(vU)).rgb;
        if(id==2.){ float cs=cos(uAtt.y), sn=sin(uAtt.y); vec2 w=mat2(cs,-sn,sn,cs)*p; float y=w.y+uAtt.x*.95; float aa=fwidth(y); t=mix(vec3(.13,.075,.035),vec3(.10,.24,.42),smoothstep(-aa,aa,y)); t=mix(t,lum,smoothstep(.016+aa,.016,abs(y))); for(int i=-2;i<3;i++) if(i!=0) t=mix(t,lum,smoothstep(.01+aa,.01,abs(y-float(i)*.22))*step(abs(w.x),.24)); t=mix(t,vec3(1.,.72,.1),smoothstep(.03,.02,abs(p.y))*step(.12,abs(p.x))*step(abs(p.x),.55)); t=mix(t,vec3(1.,.72,.1),smoothstep(.055,.045,r)); t*=smoothstep(1.,.93,r); }
        else { vec2 N; for(int i=0;i<12;i++) if(float(i)==id) N=uN[i]; float aa=fwidth(p.x)*1.2; if(id==5.){ t=mix(t,vec3(1.,.72,.1),smoothstep(.03+aa,.03,abs(p.x))*step(.35,p.y)); } else { vec2 d=vec2(sin(N.x),cos(N.x)); float al2=dot(p,d), w=abs(dot(p,vec2(d.y,-d.x))); float wd=mix(.055,.014,clamp(al2/.86,0.,1.)); if(id==1.||id==11.){ vec2 e=vec2(sin(N.y),cos(N.y)); float a2=dot(p,e), w2=abs(dot(p,vec2(e.y,-e.x))); t=mix(t,lum,smoothstep(.07+aa,.07,w2)*step(0.,a2)*step(a2,.5)); } float nd=smoothstep(wd+aa,wd,w)*step(-.2,al2)*step(al2,.88); t*=1.-.5*smoothstep(wd*2.+.05,wd,abs(dot(p-vec2(.03,-.04),vec2(d.y,-d.x))))*step(-.2,al2)*step(al2,.88); t=mix(t,lum,nd); t=mix(t,vec3(.02),smoothstep(.095+aa,.095,r)); if(id==4.){ vec2 bq=p-vec2(N.y,-.47+N.y*N.y*.3); t=mix(t,vec3(.03),smoothstep(.09,.08,length(bq))); t+=.3*smoothstep(.04,.0,length(bq-vec2(-.02,.03))); } } }
        em=t*.10; ro=.06; f0=vec3(.05); t*=.8; } else { t=texture2D(uF,vU).rgb; ro=.5; } }
    c=lit(vP,n,t,ro,f0*(k==4.?1.:vA*vA),vA*.72,sh*smoothstep(-.02,.12,nl))+em+t*vec3(1.,.62,.25)*uFlash*smoothstep(.2,-.9,vL.z)*max(0.,n.y*.5+.6)*1.6; c=mix(c,vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.08,1.,.86),smoothstep(-.34,-.75,vL.y)*(k==5.?.25:.8));`,p=kt(l,u,h,{side:Xt,prec:`precision highp sampler2DShadow; uniform sampler2DShadow uSh;
`,vdef:"attribute vec4 nor,mat; uniform mat4 uM;",def:"uniform sampler2D uF; uniform mat4 uShM; uniform vec2 uN[12]; uniform vec2 uAtt,uWarn; uniform vec3 uIn,uOut; uniform float uFlash;",u:a}),c=I=>{let Y=new ft(Xi(I),p);return Y.frustumCulled=!1,Y.visible=!0,Y.renderOrder=-20,i.add(Y),Y},o=c("cab"),_={p51:c("cab_p51"),spit:c("cab_spit"),f6f:c("cab_f6f")},f={a:c("cab_stick"),b:c("cab_spade")},T=c("cab_lever");T.position.set(-.327,-.56,-.36);for(let I in f)f[I].position.set(0,-.93,-.3);let g=new xn({side:Xt,uniforms:{m:a.uShM},vertexShader:"uniform mat4 m; void main(){ gl_Position=m*modelMatrix*vec4(position,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),d=new fi,x=[o,_.p51,_.spit,_.f6f,f.a,f.b,T].map(I=>{let Y=new ft(I.geometry,g);return Y.frustumCulled=!1,Y.matrixAutoUpdate=!1,d.add(Y),[I,Y]}),b=new ar(-1.05,1.05,1.05,-1.05,.1,4),v=J(),y=new Ct,M=new Es,m=new Wt;{let I=[-.13,-.262,-1.06],Y=[.13,-.262,-1.06],ee=[.13,.165,-.66],V=[-.13,.165,-.66],re=[-.372,-.36,-.5],Ie=[.372,-.36,-.5],st=[-.2,.2,-.5],fe=[.2,.2,-.5],L=[[I,Y,ee],[I,ee,V],[re,I,V],[re,V,st],[Y,Ie,fe],[Y,fe,ee]];m.setAttribute("position",new gt(L.flat(2),3)),m.computeVertexNormals()}let S=Array.from({length:6},()=>new tn(0,0,0,0)),C=new ft(m,kt("varying vec3 vN,vL;","vL=position; vP=(uM*vec4(position,1.)).xyz; vN=mat3(uM)*normal;","vec3 v=normalize(vP), n=normalize(vN); if(dot(n,v)>0.) n=-n; float s=max(dot(v,uSun),0.); float f=.02+.4*pow(1.-abs(dot(n,v)),4.); float scr=smoothstep(.80,.98,ns(vL*vec3(240.,14.,14.)))*pow(s,3.)*.5+pow(s,24.)*.10*(.6+.8*ns(vL*60.)); c=sky(reflect(v,n))*f+SC*scr*.5; al=f*.5+scr*.10; for(int i=0;i<6;i++){ vec4 h=uH[i]; if(h.w<.5) continue; vec2 q=(vL-h.xyz).xy*vec2(1.,1.35); float r=length(q), a=atan(q.y,q.x); float ray=pow(abs(sin(a*4.5+h.w*7.+sin(r*90.+h.w)*.10)),26.)*smoothstep(.075,.01,r)+pow(abs(sin(a*7.+h.w*3.)),40.)*smoothstep(.045,.01,r); float ring=smoothstep(.0016,.0,abs(r-.020-.004*sin(a*5.+h.w)))*.7; float hole=smoothstep(.0085,.0065,r), rim=smoothstep(.016,.008,r); float k=clamp(ray*.5+ring+rim*.8,0.,1.); c=mix(c,vec3(.75,.85,.95)*(.5+s),k); al=max(al,k*.75); c=mix(c,vec3(.02),hole); al=mix(al,.35,hole); }",{side:Xt,blend:Bn,vdef:"uniform mat4 uM;",def:"uniform vec4 uH[6];",u:{uM:a.uM,uH:{value:S}},end:Zi}));C.frustumCulled=!1,C.renderOrder=8,i.add(C);let E=0,O={uM:a.uM,uI:{value:new bt},uOn:{value:1},uHit:{value:0}},U=new ft(new En(.118,.135),kt("varying vec3 vL; varying vec2 vU;","vL=(modelMatrix*vec4(position,1.)).xyz; vP=(uM*vec4(vL,1.)).xyz; vU=uv;","vec3 e=(uI*vec4(cameraPosition,1.)).xyz, d=normalize(vL-e); vec2 q=d.xy/-d.z; float r=length(q), w=fwidth(q.x)*.9+.0004; float a=atan(q.y,q.x); float k=smoothstep(w,0.,abs(r-.052))*step(.18,abs(sin(a*2.)))+smoothstep(w*1.9+.0008,w*.6,r)+smoothstep(w,0.,abs(q.y))*step(.058,abs(q.x))*step(abs(q.x),.074)+smoothstep(w,0.,abs(q.x))*step(-.074,q.y)*step(q.y,-.058); vec3 am=mix(vec3(3.4,1.35,.18),vec3(4.,.25,.1),uHit); vec2 b=abs(vU-.5)*2.; float edge=smoothstep(.93,1.,max(b.x,b.y)); c=am*k*1.5+am*exp(-r*r*520.)*.03+vec3(.5,.6,.62)*edge*.5+sky(vec3(d.x,abs(d.y),d.z))*.03; al=clamp(k,0.,1.)*.5+edge*.35+.05;",{side:Xt,blend:Bn,vdef:"uniform mat4 uM;",def:"uniform mat4 uI; uniform float uHit;",u:O,end:Zi}));U.position.set(0,-.083,-.655),U.rotation.x=-.6,U.frustumCulled=!1,U.renderOrder=9,i.add(U);let F=[-1,1].map(I=>{let Y=fr(.152,.068,640,{test:!0});return Y.position.set(I*.205,-.2025,-.6495),Y.rotation.set(-.12,-I*.22,0,"YXZ"),Y.renderOrder=3,t.add(Y),Y}),k="p51",Z=new bt,de={u:a,cab:o,fr:_,stick:f,lever:T,words:F,glass:C,sight:O,G:t,get kind(){return k},dress(I){k=I;for(let Y in _)_[Y].visible=Y===I;f.a.visible=I!=="spit",f.b.visible=I==="spit",a.uIn.value.set(ol[I].in),a.uOut.value.set(ol[I].out)},hole(){let I=S[E++%6],Y=Math.random(),ee=(Math.random()-.5)*.22;I.set(ee,mt(-.24,.14,Y),mt(-1.06,-.66,Y),1+Math.random()*5)},whole(){for(let I of S)I.w=0;E=0},pose(I,Y,ee,V,re){a.uM.value.copy(I),O.uI.value.copy(I).invert(),t.matrix.copy(I),t.matrixWorldNeedsUpdate=!0;for(let Ie in f)f[Ie].rotation.set(V*.3,0,-ee*.32);T.rotation.x=mt(.55,-.6,re)},shade(I){y.copy(I).invert(),v.copy(Yi).applyQuaternion(y),b.position.copy(v).multiplyScalar(2).add(J(0,-.35,-.25)),b.up.set(Math.abs(v.y)>.9?1:0,Math.abs(v.y)>.9?0:1,0),b.lookAt(0,-.35,-.25),b.updateMatrixWorld(!0),a.uShM.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse);for(let[V,re]of x)re.visible=V.visible,V.updateMatrixWorld(),re.matrix.copy(V.matrixWorld),re.matrixWorldNeedsUpdate=!0;let Y=e.getRenderTarget(),ee=e.xr.enabled;e.xr.enabled=!1,e.setRenderTarget(r),e.clear(),e.render(d,M),e.setRenderTarget(Y),e.xr.enabled=ee}};return de.dress("p51"),de}async function Wh(i){let e=await Vn("boom.webp",{srgb:!1,aniso:2}),t=dn||fn,n=160,s=gi(n,{a0:3,a1:3,tc:4}),r=new ft(s.g,kt("varying vec2 vU; varying vec4 vC;","vec3 a=a0-uO,b=a1-uO, m=mix(a,b,position.y+.5), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=tc.w*(.020+length(m)*.0013); vP=m+s*position.x*w*2.+d*(position.y*w*.5); vU=position.xy*2.; vC=tc;","float x=abs(vU.x), y=vU.y*.5+.5; float core=smoothstep(.34,.06,x), glow=exp(-x*x*5.)*.35; float k=(core+glow)*smoothstep(0.,.35,y)*smoothstep(1.,.93,y)*smoothstep(5.,40.,length(vP)); c=mix(vC.rgb,vec3(1.,.95,.8),core*.65)*k*5.; al=k*.35;",{blend:Bn,vdef:"attribute vec3 a0,a1; attribute vec4 tc;",end:Zi.replace("gl_FragColor.a","1.")}));r.frustumCulled=!1,r.renderOrder=7,i.add(r);let a=t?210:420,l=gi(a,{iP:4,iD:4,iC:4}),u=new ft(l.g,kt("varying vec2 vU; varying vec4 vD,vC; varying vec3 vL;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,.001),f)), o=cross(f,r); float cs=cos(iD.y),sn=sin(iD.y); vec2 p=mat2(cs,sn,-sn,cs)*position.xy; vP=q+(r*p.x+o*p.y)*iP.w; vU=position.xy*2.; vD=iD; vC=iC; vL=vec3(dot(uSun,r*cs+o*sn),dot(uSun,-r*sn+o*cs),dot(uSun,f));",`float l=length(vU); if(l>1.4||(vD.w<1.5&&l>1.)) discard;
    if(vD.w>2.5){ float g=max(0.,exp(-l*l*4.5)-.011); float k=pow(g,7.); c=(vC.rgb*g*g*1.1+mix(vC.rgb,vec3(1.,.95,.8),.6)*k*7.)*vD.z; al=0.; } else if(vD.w>1.5){ float f=clamp(vD.x,0.,.999)*63., i=floor(f); vec2 u=vec2(vU.x,-vU.y)*.49+.5; vec4 a=texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+u)*.125), b=texture2D(uB,(vec2(mod(i+1.,8.),floor((i+1.)/8.+.001))+u)*.125), t=mix(a,b,f-i); if(t.a<.01) discard; float g=t.g; c=mix(vec3(.05,.042,.036),vec3(.16,.15,.14),smoothstep(.2,.9,vD.x))*(SC*pow(t.r,1.35)*.62+vec3(.36,.47,.66)*t.b*.8)+vec3(pow(g,1.5)*11.,pow(g,2.1)*6.4,pow(g,3.8)*3.); al=t.a*vD.z; c=air(c,vP); }
    else { float n=ns(vec3(vU*1.9+vD.y*7.,vD.x*2.+vD.y))*.62+ns(vec3(vU*4.7+vD.y*3.,vD.x*3.))*.38; if(vD.w>.5){ float y=l; al=smoothstep(.12,.8,(1.-l)*1.1+(n-.5)*1.5)*vD.z; vec3 h=mix(vec3(3.2,.42,.04),vec3(9.,4.6,1.3),smoothstep(.35,.95,al*(1.2-vD.x*.8))); c=h*al; al*=.55; c/=max(al,.01); }
      else { al=smoothstep(.10,.78,(1.-l)*1.15+(n-.5)*1.05)*vD.z; if(al<.008) discard; vec3 nn=normalize(vec3(vU*1.1+(n-.5)*1.3,sqrt(max(0.,1.-l*l))+.25)); float d=clamp(dot(nn,vL)*.6+.45,0.,1.); c=vC.rgb*(SC*d*.55+vec3(.36,.47,.66)*.8)+vec3(1.4,.4,.08)*vC.a*smoothstep(.45,.0,l)*n; } c=air(c,vP); }`,{blend:Bn,vdef:"attribute vec4 iP,iD,iC; uniform vec3 uSun;",def:"uniform sampler2D uB;",u:{uB:{value:e}},end:"gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(1.))*(vD.w>2.5?1.:gl_FragColor.a);"}));u.frustumCulled=!1,u.renderOrder=6,i.add(u);let h=[],p=t?70:140,c=new si,o=new Ri(1,.06,.6).toNonIndexed();c.setAttribute("position",o.attributes.position),c.setAttribute("nor",o.attributes.normal);let _={};for(let D of["r0","r1","r2"])_[D]=new Tn(new Float32Array(p*4),4),_[D].setUsage(Kn),c.setAttribute(D,_[D]);c.instanceCount=0;let f=new ft(c,kt("varying vec3 vN;","vec4 q=vec4(position,1.); vP=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); vN=vec3(dot(r0.xyz,nor),dot(r1.xyz,nor),dot(r2.xyz,nor));","c=air(lit(vP,normalize(vN),vec3(.07,.075,.07),.4,vec3(.25),1.,1.),vP);",{vdef:"attribute vec3 nor; attribute vec4 r0,r1,r2;"}));f.frustumCulled=!1,i.add(f);let T=Array.from({length:p},()=>({t:0,p:J(),v:J(),q:new Ct,a:J(),w:0,s:1,hot:0})),g=0,d=t?12:22,x=t?40:64,b=new Wt,v=new en(new Float32Array(d*x*2*3),3),y=new en(new Float32Array(d*x*2*3),3),M=new en(new Float32Array(d*x*2*4),4),m=new en(new Float32Array(d*x*2*3),3),S=[];for(let D=0;D<d;D++)for(let P=0;P+1<x;P++){let B=(D*x+P)*2;S.push(B,B+1,B+2,B+2,B+1,B+3)}for(let[D,P]of[["position",v],["dir",y],["rd",M],["rc",m]])P.setUsage(Kn),b.setAttribute(D,P);b.setIndex(S);let C=new ft(b,kt("varying vec4 vD; varying vec3 vC;","vec3 q=position-uO; vec3 s=cross(normalize(dir),-normalize(q)); s/=max(length(s),.12); vP=q+s*rd.x*rd.y; vD=rd; vC=rc;","float n=ns(vec3(vD.x*1.6,vD.w*.09,1.))*.6+ns(vec3(vD.x*3.7,vD.w*.23,5.))*.4; float e=1.-abs(vD.x); al=smoothstep(.02,.75,e+(n-.5)*.95)*vD.z*smoothstep(5.,45.,length(vP)); if(al<.006) discard; float d=clamp(.55-vD.x*.0+(n-.5)*.7,0.,1.); c=vC*(SC*d*.6+vec3(.36,.47,.66)*.75); c=air(c,vP);",{side:Xt,blend:Bn,vdef:"attribute vec3 dir,rc; attribute vec4 rd;",end:Zi}));C.frustumCulled=!1,C.renderOrder=5,i.add(C);let E=Array.from({length:d},()=>({on:!1,k:[],used:!1,age:0})),O=t?34:60,U=gi(O,{iS:4}),F={uV:{value:J()},uK:{value:0}},k=new ft(U.g,kt("varying vec2 vU; varying float vA;","vec3 o=mod(iS.xyz*90.-uO,90.)-45.; vec3 d=normalize(uV+vec3(0.,0.,.001)); float L=length(uV)*.028; vec3 s=normalize(cross(d,-normalize(o+d*.01))); vP=o+d*(position.y*L)+s*position.x*(.010+.0011*length(o)); vU=position.xy*2.; float r=length(o); vA=smoothstep(4.,11.,r)*smoothstep(44.,26.,r)*iS.w*uK;","al=vA*(1.-vU.x*vU.x)*(1.-abs(vU.y)); if(al<.004) discard; c=vec3(.95,.97,1.);",{blend:bn,vdef:"attribute vec4 iS; uniform vec3 uV; uniform float uK;",u:F}));for(let D=0;D<O;D++)U.iS.setXYZW(D,Math.random(),Math.random(),Math.random(),ie(.15,.5));U.g.instanceCount=O,k.frustumCulled=!1,k.renderOrder=4,i.add(k);let Z=[];{let D=[],P=[],B=[],te=(Me,ae,Re,Xe,We)=>{let et=J().crossVectors(J().subVectors(ae,Me),J().subVectors(Re,Me)).normalize();for(let Ke of[Me,ae,Re])D.push(Ke.x,Ke.y,Ke.z),P.push(et.x,et.y,et.z),B.push(...Xe)},H=(Me,ae)=>{let Re=Me/18*6.2832,Xe=Math.sin(ae*1.5)*3.7*(1-.05*Math.abs(Math.sin(Re*18/2))*ae),We=Math.cos(ae*1.5)*2.7+5.4;return J(Math.cos(Re)*Xe,We,Math.sin(Re)*Xe)};for(let Me=0;Me<18;Me++)for(let ae=0;ae<5;ae++){let Re=Me%3?[.78,.76,.68]:[.66,.64,.56],Xe=H(Me,ae/5+.02),We=H(Me+1,ae/5+.02),et=H(Me,(ae+1)/5),Ke=H(Me+1,(ae+1)/5);te(Xe,We,et,Re),te(We,Ke,et,Re)}for(let Me=0;Me<18;Me+=2){let ae=H(Me,1),Re=J(-ae.z,0,ae.x).normalize().multiplyScalar(.018);te(ae.clone().add(Re),ae.clone().sub(Re),J(Me<18/2?.16:-.16,.55,0),[.6,.58,.5])}let ce=[[.21,.62,.15,0,0,0,.1],[.13,.15,.13,0,.44,0,0],[.08,.5,.09,-.12,-.52,.02,.12],[.08,.5,.09,.12,-.52,.05,-.1],[.07,.46,.07,-.23,.34,0,.35],[.07,.46,.07,.23,.34,0,-.35]];for(let[Me,ae,Re,Xe,We,et,Ke]of ce){let dt=new Nr(Me*.8,ae,3,8).rotateZ(Ke).translate(Xe,We,et).toNonIndexed(),q=dt.attributes.position;for(let It=0;It<q.count;It+=3)te(...[0,1,2].map(pt=>J(q.getX(It+pt),q.getY(It+pt),q.getZ(It+pt))),We>.4&&Me>.1?[.12,.08,.05]:[.13,.13,.11])}let j=new Wt;j.setAttribute("position",new gt(D,3)),j.setAttribute("nor",new gt(P,3)),j.setAttribute("col",new gt(B,3));let pe=kt("varying vec3 vN,vC;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor; vC=col;","vec3 n=normalize(gl_FrontFacing?vN:-vN); c=lit(vP,n,vC,.8,vec3(.03),1.,1.); c+=vC*SC*max(0.,-dot(n,uSun))*.28; c=air(c,vP);",{side:Xt,vdef:"attribute vec3 nor,col;"});for(let Me=0;Me<8;Me++){let ae=new ft(j,pe);ae.visible=!1,ae.frustumCulled=!1,i.add(ae),Z.push({o:ae,t:0,p:J(),v:J(),s:0})}}let de=20,I=gi(de,{a0:3,a1:3}),Y=new ft(I.g,kt("varying vec2 vU; varying float vD;","float t=pow(position.y+.5,1.8); vec3 a=a0-uO,b=a1-uO, m=mix(a,b,t), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=mix(1.6,17.,sqrt(t)); vP=m+s*position.x*w*2.; vU=vec2(position.x*2.,t); vD=dot(m-a,d);","float n=ns(vec3(vU.x*1.6,vD*.045-uT*3.,1.))*.6+ns(vec3(vU.x*3.7,vD*.13-uT*8.,5.))*.4; al=smoothstep(.05,.9,1.-abs(vU.x)+(n-.5)*.7)*smoothstep(0.,.03,vU.y)*pow(1.-vU.y,1.4)*.62*smoothstep(30.,260.,length(vP)); if(al<.006) discard; c=vec3(1.35,1.38,1.42)*(.8+.35*n); c=air(c,vP);",{blend:Bn,vdef:"attribute vec3 a0,a1;",end:Zi}));Y.frustumCulled=!1,Y.renderOrder=3,i.add(Y);let ee=0,V=new ii,re=J(),Ie=J(),st=new Ct,fe=new bt,L=0,X={begin(){L=0,ee=0},vapour(D,P){ee>=de||(I.a0.setXYZ(ee,D.x,D.y,D.z),I.a1.setXYZ(ee++,D.x-P.x*900,D.y-P.y*900+6,D.z-P.z*900))},flush(){I.g.instanceCount=ee,Y.visible=ee>0,I.a0.needsUpdate=I.a1.needsUpdate=!0,ee=0},wind(D,P){F.uV.value.copy(D),F.uK.value=P},tracer(D,P,B,te,G=1){L>=n||(s.a0.setXYZ(L,D.x-P.x*B,D.y-P.y*B,D.z-P.z*B),s.a1.setXYZ(L,D.x,D.y,D.z),s.tc.setXYZW(L++,te[0],te[1],te[2],G))},puff(D,P,B,te,G,H={}){h.length>=a-1&&h.shift(),h.push({p:D.clone(),v:P?P.clone():J(),s0:B,s1:te,life:G,t:0,a:H.a??.6,r:ie(0,6.28),k:H.kind||0,c:H.c||[.05,.047,.045],hot:H.hot||0,up:H.up||0,drag:H.drag??.8,fix:H.fix})},glow(D,P,B,te=1,G=.07){X.puff(D,null,P,P*.6,G,{kind:3,c:B,a:te})},chunk(D,P,B,te=.4,G=18){for(let H=0;H<B;H++){let ce=T[g++%p];ce.t=ie(2,5),ce.p.copy(D),ce.v.copy(P).multiplyScalar(ie(.7,1)).add(re.randomDirection().multiplyScalar(ie(.2,1)*G)),ce.a.randomDirection(),ce.w=ie(4,16),ce.s=te*ie(.35,1.4),ce.hot=Math.random()<.2?1:0}},spark(D,P,B=3){for(let te=0;te<B;te++)X.puff(D,re.randomDirection().multiplyScalar(ie(8,26)).add(P),ie(.5,1),.15,ie(.1,.28),{kind:3,c:[1,.62,.2],a:.8,drag:2});X.glow(D,ie(2,3.4),[1,.72,.32],.9,.06),Math.random()<.5&&X.puff(D,P,.5,ie(2,3.4),.5,{c:[.16,.16,.16],a:.4})},boom(D,P,B=1){let te=Ie.copy(P).multiplyScalar(.45).clone();X.puff(D,te,17*B,30*B,2.6+B*.5,{kind:2,a:1,drag:.9}),X.puff(D,te,11*B,20*B,1.8,{kind:2,a:1,drag:1}),X.L[X.L.length-1].p.add(re.randomDirection().multiplyScalar(5*B)),X.glow(D,95*B,[1,.66,.32],1,.16),X.glow(D,34*B,[1,.9,.7],1,.11);for(let G=0;G<6*B;G++)X.puff(D,re.randomDirection().multiplyScalar(ie(12,34)*B).add(te),ie(2,4)*B,ie(8,15)*B,ie(2,4.2),{c:[.045,.042,.04],a:.7,hot:1,drag:1.3});for(let G=0;G<9*B;G++)X.puff(D,re.randomDirection().multiplyScalar(ie(30,75)*B).add(te),ie(.45,.95),.2,ie(.5,1.3),{kind:3,c:[1,.55,.15],a:.7,drag:1});X.chunk(D,P,Math.round(12*B),.9*B,34)},flak(D){X.puff(D,null,5,10,.5,{kind:1,a:.9}),X.glow(D,40,[1,.7,.4],.8,.09);for(let P=0;P<3;P++)X.puff(D,re.randomDirection().multiplyScalar(7),6,ie(16,24),ie(5,8),{c:[.03,.03,.032],a:.8})},trail(D={}){let P=E.find(B=>!B.on);return P||(P=E.filter(B=>!B.used).sort((B,te)=>te.age-B.age)[0]),P?(Object.assign(P,{on:!0,used:!0,k:[],age:0,w0:D.w0??.7,w1:D.w1??9,life:D.life??9,a:D.a??.8,c:D.c||[.04,.038,.037],gap:D.gap??14,id:Math.random()*90,len:0}),P):null},lay(D,P,B=1){if(!D)return;let te=D.k[0];(!te||te.p.distanceTo(P)>D.gap)&&(te&&(D.len+=D.gap),D.k.unshift({p:P.clone(),t:0,s:D.len,a:B}),D.k.length>x-1&&D.k.pop()),D.tip=(D.tip||J()).copy(P),D.now=B},drop(D){D&&(D.used=!1)},jump(D,P){let B=Z.find(te=>te.t<=0);B&&(B.t=45,B.p.copy(D),B.v.copy(P),B.s=0,B.a=ie(0,6))},clear(){for(let D of Z)D.t=0;h.length=0;for(let D of E)D.on=D.used=!1,D.k.length=0;for(let D of T)D.t=0},L:h,update(D,P,B){s.g.instanceCount=L,r.visible=L>0,s.a0.needsUpdate=s.a1.needsUpdate=s.tc.needsUpdate=!0;for(let H=h.length-1;H>=0;H--){let ce=h[H];if(ce.t+=D/ce.life,ce.t>=1){h.splice(H,1);continue}ce.v.multiplyScalar(Math.exp(-ce.drag*D)),ce.v.y+=ce.up*D,ce.p.addScaledVector(ce.v,D),ce.fix&&ce.p.add(ce.fix),ce.z=ce.p.distanceToSquared(P)}h.sort((H,ce)=>ce.z-H.z);let te=0;for(let H of h){let ce=H.k===2?mt(H.s0,H.s1,H.t):mt(H.s0,H.s1,1-(1-H.t)**2.2),j=H.k===3?Pe((Math.sqrt(H.z)-ce*.9)/(ce*(H.life>.4?60:3)+1)):Pe((Math.sqrt(H.z)-ce*.15)/(ce*.6));l.iP.setXYZW(te,H.p.x,H.p.y,H.p.z,ce),l.iD.setXYZW(te,H.t,H.r,H.a*j*(H.k===2?Math.min(1,(1-H.t)*4):H.k===3?1-H.t:Math.min(1,H.t*9)*Math.min(1,(1-H.t)*1.6)),H.k),l.iC.setXYZW(te++,H.c[0],H.c[1],H.c[2],H.hot*Math.max(0,1-H.t*3))}l.g.instanceCount=te,u.visible=te>0,l.iP.needsUpdate=l.iD.needsUpdate=l.iC.needsUpdate=!0,te=0;for(let H of T){if(H.t<=0)continue;H.t-=D,H.v.y-=9.8*D,H.v.multiplyScalar(1-.35*D),H.p.addScaledVector(H.v,D),H.q.premultiply(st.setFromAxisAngle(H.a,H.w*D)),H.hot&&Math.random()<.3&&X.puff(H.p,null,.7,2.4,.8,{a:.4}),fe.compose(re.copy(H.p).sub(P),H.q,Ie.set(H.s,H.s,H.s));let ce=fe.elements;_.r0.setXYZW(te,ce[0],ce[4],ce[8],ce[12]),_.r1.setXYZW(te,ce[1],ce[5],ce[9],ce[13]),_.r2.setXYZW(te++,ce[2],ce[6],ce[10],ce[14])}c.instanceCount=te,f.visible=te>0;for(let H in _)_[H].needsUpdate=!0;for(let H of Z){if(H.o.visible=H.t>0,H.t<=0)continue;H.t-=D;let ce=Pe((45-H.t-.9)/.9);H.v.y-=9.8*D,H.v.multiplyScalar(Math.exp(-D*mt(.25,1.7,ce))),H.p.addScaledVector(H.v,D),H.p.y<B(H.p.x,H.p.z)&&(H.t=0);let j=Math.sin(H.t*1.3+H.a)*.16,pe=mt(.12,1,ce);H.o.position.copy(H.p).sub(P),H.o.rotation.set(j,H.a,j*.7),H.o.scale.set(pe,1,pe)}let G=!1;E.forEach((H,ce)=>{if(!H.on){if(H.shown){for(let pe=0;pe<x*2;pe++)M.setXYZW(ce*x*2+pe,0,0,0,0);H.shown=!1,G=!0}return}H.age+=D;for(let pe of H.k)pe.t+=D;for(;H.k.length&&H.k[H.k.length-1].t>H.life;)H.k.pop();if(!H.k.length&&!H.used){H.on=!1;return}G=H.shown=!0;let j=H.k.length;for(let pe=0;pe<x;pe++){let Me=(ce*x+pe)*2,ae=pe===0&&H.used&&H.tip?{p:H.tip,t:0,s:H.len+(H.k[0]?H.k[0].p.distanceTo(H.tip):0),a:H.now}:H.k[Math.min(j-1,H.used?pe-1:pe)];if(!ae){M.setXYZW(Me,0,0,0,0),M.setXYZW(Me+1,0,0,0,0);continue}let Re=H.k[Math.min(j-1,(H.used?pe-1:pe)+1)]||ae,Xe=H.k[Math.max(0,(H.used?pe-1:pe)-1)]||ae;re.copy(Xe.p).sub(Re.p),re.lengthSq()<.01&&re.copy(ae.p).sub(Re.p),re.lengthSq()<.01&&re.set(0,1,0);let We=ae.t/H.life,et=mt(H.w0,H.w1,Math.sqrt(We)),Ke=pe>=j?0:H.a*ae.a*Math.min(1,(1-We)*1.5)*(pe===j-1?0:1);for(let dt of[0,1])v.setXYZ(Me+dt,ae.p.x,ae.p.y,ae.p.z),y.setXYZ(Me+dt,re.x,re.y,re.z),M.setXYZW(Me+dt,dt*2-1,et,Ke,ae.s+H.id),m.setXYZ(Me+dt,H.c[0],H.c[1],H.c[2])}}),C.visible=E.some(H=>H.on),G&&(v.needsUpdate=y.needsUpdate=M.needsUpdate=m.needsUpdate=!0)}};return X}var av=["engine","cabin","fire","gun","guntail","rocket","boom1","boom2","boom3"],ov=["start","bandits","six","kill1","kill2","kill3","wing","fighter","half","near","last","hurt","smoke","win","lose","down","again","rockets","t_start","t_half","t_near","t_last","t_hurt","t_loco","t_fuel","t_hit1","t_hit2","t_flak","t_win","t_lose","f_start","f_hit1","f_hit2","f_hit3","f_tank","f_run","p_start","p_hit1","p_hit2","p_stack","p_tank","p_last","p_win","s_start","s_half","s_near","s_last","s_big","s_land","s_hit1","s_hit2","s_win","s_lose","heavy","duel","o_jeep","o_truck","o_panz","o_rail","o_fight","o_bomb","o_done1","o_done2"],lv=[...av,...ov.map(i=>"radio/"+i)].map(i=>[i,fetch(`assets/${i}.mp3`).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null)]),Di,qh=0,na,ll,cl=[],Xh=0,Yh=0,Fc,oi,Ge,nn,ia,Ns,Ni={},ul,Oc,Bc,Zh,pr,$h=0,Jh=null,kc=0,Ds,Ji=(i,e,t,n,s=nn)=>{let r=Ge.createBufferSource(),a=Ge.createBiquadFilter(),l=Ge.createGain();return r.buffer=i,r.loop=!0,t&&(r.loopStart=e,r.loopEnd=t),a.type="lowpass",a.frequency.value=6e3,l.gain.value=n,r.connect(a).connect(l).connect(s),r.start(0,e),{s:r,g:l.gain,f:a.frequency,r:r.playbackRate,stop(){try{r.stop()}catch{}}}},mr=(i,e=30)=>{let t=Ge.createPanner();return t.panningModel="equalpower",t.distanceModel="inverse",t.refDistance=e,t.rolloffFactor=1,t.positionX.value=i.x,t.positionY.value=i.y,t.positionZ.value=i.z,t.connect(nn),t},ds=(i,e,t=1,n=nn,s=0,r=0,a)=>{let l=Ni[i];if(!Ge||!l||kc>26)return null;let u=Ge.createBufferSource(),h=Ge.createGain();if(u.buffer=l,u.playbackRate.value=t,h.gain.value=e,s){let p=Ge.createBiquadFilter();p.type="lowpass",p.frequency.value=s,u.connect(p).connect(h)}else u.connect(h);return h.connect(n),kc++,u.onended=()=>{kc--,h.disconnect()},u.start(0,r,a),u},fs=(i,e=70,t=28,n=.3)=>{let s=Ge.currentTime,r=Ge.createOscillator(),a=Ge.createGain();r.frequency.setValueAtTime(e,s),r.frequency.exponentialRampToValueAtTime(t,s+n),a.gain.setValueAtTime(i,s),a.gain.exponentialRampToValueAtTime(.001,s+n),r.connect(a).connect(nn),r.start(s),r.stop(s+n)},Qn=(i,e,t,n,s,r="bandpass")=>{let a=Ge.currentTime,l=Ge.createBufferSource(),u=Ge.createBiquadFilter(),h=Ge.createGain();l.buffer=Ns,u.type=r,u.frequency.setValueAtTime(e,a),u.frequency.exponentialRampToValueAtTime(t,a+n),h.gain.setValueAtTime(s,a),h.gain.exponentialRampToValueAtTime(.001,a+n),l.connect(u).connect(h).connect(i),l.start(a,Math.random()*2),l.stop(a+n)},cv=()=>{let e=Ge.createBuffer(1,8192,Ge.sampleRate),t=e.getChannelData(0),n=0;for(let s=0;s<12;s++){let r=(s+ie(-.05,.05))/12*8192,a=[1,.72,.9,.68,.95,.75,1,.66,.86,.74,.93,.7][s];for(let l=0;l<8192*.3;l++){let u=l/682.6666666666666;t[Math.floor(r+l+8192)%8192]+=a*(Math.exp(-u*2.4)*Math.sin(u*5.6+Math.exp(-u*4)*2.5)+.3*Math.exp(-u*5)*(Math.random()*2-1))}}for(let s of t)n=Math.max(n,Math.abs(s));for(let s=0;s<8192;s++)t[s]/=n;return e},Oe={get tap(){return{X:Ge,out:nn,end:Ge&&Oe.last}},async start(){if(Ge)return Ge.resume();Ge=new AudioContext;let i=Ge.createDynamicsCompressor(),e=Ge.createDynamicsCompressor(),t=Ge.createGain();i.threshold.value=-12,i.ratio.value=2.5,i.attack.value=.012,i.release.value=.18,e.threshold.value=-5,e.knee.value=0,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,t.gain.value=.72,nn=Ge.createGain(),nn.gain.value=.9,nn.connect(i).connect(e).connect(t).connect(Ge.destination),Oe.last=t;let n=(u,h,p,c=0)=>{let o=Math.floor(Ge.sampleRate*u),_=Ge.createBuffer(2,o,Ge.sampleRate),f=Ge.createConvolver(),T=Ge.createGain();for(let g of[0,1]){let d=_.getChannelData(g),x=0;for(let b=0;b<o;b++){let v=b/o;x+=(Math.random()*2-1-x)*(1-h*(.4+v*.6)),d[b]=b<c*Ge.sampleRate?0:x*(1-v)**3}}return f.buffer=_,T.gain.value=p,T.connect(f).connect(nn),T};na=n(.22,.35,.5),ll=n(2.6,.93,1.1,.05),ia=Ge.createGain(),ia.connect(e),Ns=Ge.createBuffer(1,Ge.sampleRate*3,Ge.sampleRate);let s=Ns.getChannelData(0);for(let u=0;u<s.length;u++)s[u]=Math.random()*2-1;Ds=Ge.createGain(),Ds.connect(nn),Fc=Ji(Ns,0,0,0),Fc.f.value=90,oi=(u,h,p,c="sine",o=0,_=nn,f)=>{let T=Ge.currentTime+o,g=Ge.createOscillator(),d=Ge.createGain();g.type=c,g.frequency.setValueAtTime(u,T),f&&g.frequency.exponentialRampToValueAtTime(f,T+h),d.gain.setValueAtTime(1e-4,T),d.gain.linearRampToValueAtTime(p,T+.004),d.gain.exponentialRampToValueAtTime(1e-4,T+h),g.connect(d).connect(_),g.start(T),g.stop(T+h+.02)},Bc=Ji(Ns,0,0,0);let r=Ge.createWaveShaper(),a=new Float32Array(257);for(let u=0;u<257;u++)a[u]=Math.tanh((u/128-1)*1.8);r.curve=a;let l=Ge.createGain();l.gain.value=.55,r.connect(l).connect(Ds),ul=Ji(cv(),0,0,0,r);for(let[u,h]of lv)h.then(p=>p&&Ge.decodeAudioData(p.slice(0)).then(c=>{Ni[u]=c,u==="cabin"&&(Oc=Ji(c,.1,9.1,0,Ds)),u==="engine"&&(Oe.rec=Ji(c,.1,6.9,0,Ds)),u==="fire"&&(Zh=Ji(c,.1,6.1,0))},()=>{}))},ears(i,e){if(!Ge)return;let t=Ge.listener;t.forwardX?(t.forwardX.value=i.x,t.forwardY.value=i.y,t.forwardZ.value=i.z,t.upX.value=e.x,t.upY.value=e.y,t.upZ.value=e.z):t.setOrientation(i.x,i.y,i.z,e.x,e.y,e.z)},fly(i,e,t,n,s,r=1){if(!Ge)return;let a=Ge.currentTime,l=.12;if(ul.r.setTargetAtTime((1500+i*1500)/120*8192/Ge.sampleRate,a,l),ul.g.setTargetAtTime(r*(.055+e*.085),a,l),ul.f.setTargetAtTime(700+e*2600+i*700,a,l),Oe.rec?.g.setTargetAtTime(r*(.055+e*.055),a,l),Oe.rec?.f.setTargetAtTime(2500+e*5e3,a,l),Oe.rec?.r.setTargetAtTime(.72+i*.42,a,l),Oc?.g.setTargetAtTime(r*.13,a,l),Oc?.r.setTargetAtTime(.8+i*.35,a,l),Bc.g.setTargetAtTime(r*Pe((t-60)/160)**1.6*.1+r*Pe(Math.abs(n)-1.5,0,5)*.03,a,.1),Bc.f.setTargetAtTime(420+t*9,a,.1),Zh?.g.setTargetAtTime(s*.22,a,.2),r===1&&Math.abs(n)>3.4&&a>Yh){Yh=a+ie(.35,1.1);let u=ie(95,210);oi(u,ie(.12,.3),.05,"sawtooth",0,na,u*ie(.8,1.3))}},air(i,e){if(!Ge)return;let t=Ge.currentTime;if(Fc?.g.setTargetAtTime(i*1.5,t,.05),e&&t>Xh){Xh=t+.85;for(let n of[0,.16])oi(720,.1,.05,"square",n)}},others(i){if(!Ge||!Ni.engine)return;for(;cl.length<3;){let t=Ge.createPanner();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=38,t.rolloffFactor=1.25,t.connect(nn);let n=Ji(Ni.engine,.1+cl.length*.4,6.9,0,t);cl.push({n:t,l:n})}let e=Ge.currentTime;cl.forEach(({n:t,l:n},s)=>{let r=i[s];if(n.g.setTargetAtTime(r?.75:0,e,.15),!r)return;let a=Math.hypot(r.p.x,r.p.y,r.p.z)||1;t.positionX.setTargetAtTime(r.p.x,e,.03),t.positionY.setTargetAtTime(r.p.y,e,.03),t.positionZ.setTargetAtTime(r.p.z,e,.03);let l=-(r.v.x*r.p.x+r.v.y*r.p.y+r.v.z*r.p.z)/a;n.r.setTargetAtTime((r.big?.82:1.15)*Pe(340/(340-Pe(l,-220,220)),.6,2.2),e,.06),n.f.setTargetAtTime(Pe(7e3-a*12,700,7e3),e,.1)})},guns(i){if(!(!Ge||!Ni.gun)){if(i&&!pr)pr=[[1.12,1],[1.27,.8],[.81,.9]].map(([e,t],n)=>{let s=Ge.createBiquadFilter();s.type="highshelf",s.frequency.value=2600,s.gain.value=n===2?0:11,s.connect(nn);let r=Ji(Ni.gun,.0035,.4575,0,s);return r.g.setValueAtTime(t*.92,Ge.currentTime),r.r.value=e,r.f.value=n===2?1500:15e3,r}),ds("gun",.9,1,na,0,0,.3),fs(1.1,120,42,.16);else if(!i&&pr){for(let e of pr)e.g.setTargetAtTime(0,Ge.currentTime,.012),setTimeout(()=>e.stop(),120);pr=null,ds("guntail",1.3,1),ds("guntail",.7,.8,ll);for(let e=0;e<5;e++)oi(ie(2600,5200),.07,.022,"triangle",.08+e*ie(.03,.07),na)}pr?Ds.gain.setTargetAtTime(.35,Ge.currentTime,.03):Ds.gain.setTargetAtTime(1,Ge.currentTime,.3)}},knock(){Ge&&(fs(.85,130,48,.06),Qn(na,5200,1800,.03,.5))},bite(){Ge&&(oi(1500,.035,.13,"triangle",0,nn,700),Qn(nn,5200,2600,.03,.28))},down(){Ge&&(fs(1.2,105,24,.7),oi(392,.5,.05,"triangle",.05),oi(587,.8,.05,"triangle",.16))},switch(i=!0){Ge&&(Qn(nn,i?4200:3e3,1500,.022,.5),oi(i?340:260,.045,.12,"square",.004,nn,120))},hover(){Ge&&Qn(nn,3e3,2200,.014,.13)},slow(){Ge&&(oi(150,1.1,.16,"sine",0,nn,38),Qn(nn,900,120,.9,.25,"lowpass"))},power(i){Ge&&(fs(i?1.3:.5,i?60:90,i?130:30,.4),(i?[330,440,660]:[440,330]).forEach((e,t)=>oi(e,.35,.09,"triangle",t*.08)),i&&Qn(nn,500,5e3,.45,.4))},train(i,e=0){if(!Ge||!Ns)return;if(!Di){let n=Ge.createPanner();n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=55,n.rolloffFactor=1.3,n.connect(nn),Di={n,l:Ji(Ns,0,0,0,n)},Di.l.f.value=900}let t=Ge.currentTime;if(!i||Math.hypot(i.x,i.y,i.z)>1500)return void Di.l.g.setTargetAtTime(0,t,.2);Di.n.positionX.setTargetAtTime(i.x,t,.03),Di.n.positionY.setTargetAtTime(i.y,t,.03),Di.n.positionZ.setTargetAtTime(i.z,t,.03),t>qh&&(qh=t+Pe(3.2/Math.max(e,1),.16,1),Di.l.g.cancelScheduledValues(t),Di.l.g.setTargetAtTime(1.5,t,.012),Di.l.g.setTargetAtTime(.22,t+.06,.05))},whistle(i){if(!Ge)return;let e=mr(i.clone().setLength(Math.min(i.length(),260)),120);for(let[t,n]of[[0,.5],[.75,1.5]])for(let s of[415,523,622])oi(s,n,.22,"triangle",t,e,s*.97),oi(s*2,n,.05,"sine",t,e,s*1.94)},steam(i){Ge&&Qn(mr(i,90),5200,2400,1.8,1.1,"highpass")},hit(i){if(!Ge)return;let e=mr(i,90);Qn(e,3400,1300,.07,.7)},clang(i=1){if(Ge){Qn(nn,2600,500,.16,.9*i),fs(.8*i,160,60,.16);for(let e of[830,1270,2110]){let t=Ge.currentTime,n=Ge.createOscillator(),s=Ge.createGain();n.type="triangle",n.frequency.value=e*ie(.9,1.1),s.gain.setValueAtTime(.1*i,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(s).connect(nn),n.start(t),n.stop(t+.3)}}},whizz(i){Ge&&Qn(mr(i,6),2600,700,.16,.8)},rocket(){Ge&&(ds("rocket",1.9,.8),ds("rocket",.8,.6,ll),fs(1.2,150,36,.35),Qn(nn,1800,260,.9,.7,"lowpass"),fs(.7,90,34,.3))},boom(i,e=1){if(!Ge)return;let t=Math.hypot(i.x,i.y,i.z),n=Pe(9e3-t*6,700,9e3),s=mr(i,130*e);setTimeout(()=>{ds(t<500?"boom3":"boom1",1.9*e,ie(.72,.92),s,n),ds("boom2",1.5,ie(.9,1.15),s,n);let r=Ge.createGain();r.gain.value=Pe(1.1-t/1100,.15,1),r.connect(ll),ds("boom1",.8*e,ie(.6,.75),r),t<260&&Qn(s,7e3,900,.12,1.6*e,"highpass"),t<450&&fs((1-t/450)*1.2,62,22,.8)},Math.min(900,t/700*1e3))},pass(i){if(!Ge||!Ni.engine)return;let e=mr(i,45),t=Ge.createBufferSource(),n=Ge.createGain(),s=Ge.currentTime;t.buffer=Ni.engine,t.playbackRate.setValueAtTime(1.75,s),t.playbackRate.exponentialRampToValueAtTime(1.05,s+.8),n.gain.setValueAtTime(.01,s),n.gain.linearRampToValueAtTime(2.2,s+.3),n.gain.exponentialRampToValueAtTime(.001,s+1.7),t.connect(n).connect(e),t.start(s,.5),t.stop(s+1.8)},say(i,e){if(!Ge||!Ni["radio/"+i])return;let t=Ge.currentTime;if(t<$h&&!e)return;try{e&&Jh?.stop()}catch{}let n=Ni["radio/"+i],s=Ge.createBufferSource();s.buffer=n,s.connect(ia),ia.gain.value=1,Qn(ia,2400,1900,.05,.35),s.start(t+.05),$h=t+n.duration+1.2,Jh=s,nn.gain.setTargetAtTime(.62,t,.05),nn.gain.setTargetAtTime(.9,t+n.duration,.2)},beep(i=880,e=.09,t=.16){if(!Ge)return;let n=Ge.currentTime,s=Ge.createOscillator(),r=Ge.createGain();s.frequency.value=i,r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(r).connect(nn),s.start(n),s.stop(n+e)},quiet(){Ge?.suspend()},loud(){Ge?.resume()}};var Kh=J(0,1,0),uv={loco:"loco",tiger:"tiger",box:"cars",fuel:"cars",flat:"cars",flak:"cars",gun:"cars"};async function sa(i,e="train.bin",t=uv,n=["loco","tiger","gun"],s=24,r=0){await rl(e);let a={};await Promise.all([...new Set(Object.values(t))].map(async o=>{a[o]=await Vn(o+".webp")}));let l="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=dm; vS=0.;",u={},h=new bt,p=J(1,1,1),c=J();for(let o in t)u[o]=(n.includes(o)?["","_low"]:[""]).map(_=>{let f=Xi(o+_,!0),T={};for(let d of["r0","r1","r2","dm"])T[d]=new Tn(new Float32Array(s*4),4),T[d].setUsage(Kn),f.setAttribute(d,T[d]);f.instanceCount=0;let g=new ft(f,kt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",l,al(!1),{side:Xt,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm;",def:"uniform sampler2D uA;",u:{uA:{value:a[t[o]]}}}));return g.frustumCulled=!1,g.renderOrder=-6,g.visible=!1,i.add(g),{g:f,t:T,m:g,n:0,N:s}});return{begin(){for(let o in u)for(let _ of u[o])_.n=0},put(o,_,f,T,g={},d=1){c.copy(_).sub(T),p.set(d,d*(g.sy??1),d);let x=c.length()/d-r,b=u[o],v=b[x<(dn?230:480)?0:b.length-1];if(v.n>=v.N)return;h.compose(c,f,p);let y=h.elements,M=v.n++;v.t.r0.setXYZW(M,y[0],y[4],y[8],y[12]),v.t.r1.setXYZW(M,y[1],y[5],y[9],y[13]),v.t.r2.setXYZW(M,y[2],y[6],y[10],y[14]),v.t.dm.setXYZW(M,0,g.soot||0,g.flash||0,0)},end(){for(let o in u)for(let _ of u[o])if(_.g.instanceCount=_.n,_.m.visible=_.n>0,_.n)for(let f in _.t)_.t[f].needsUpdate=!0}}}var Qh={loco:120,flak:30,box:38,fuel:22,flat:48},hv={L:"loco",F:"flak",B:"box",T:"fuel",P:"flat"},zc=6400;function jh(i){let{G:e,me:t,fx:n,on:s,W:r,L:a,shake:l,after:u,shoot:h,fires:p}=i,c=J(),o=J(),_=J(),f=J(),T=new Ct,g=new bt,d=null,x=null,b=[],v=null,y=!1,M=!1,m=0,S=0,C=0,E=0,O=()=>Z.cars,U=I=>I.state==="fly",F=I=>vt[I.k].len/2,k=I=>{let Y=F(I)*.62;d.spot(I.s+Y,c),d.spot(I.s-Y,o),I.p.copy(c).add(o).multiplyScalar(.5),I.fw.copy(c).sub(o).normalize(),g.lookAt(o.set(0,0,0),I.fw,Kh),I.q.setFromRotationMatrix(g),I.v>1&&I.q.multiply(T.setFromAxisAngle(o.set(0,0,1),Math.sin(e.t*3.1+I.i*1.7)*.006)),I.qi.copy(I.q).invert(),I.v2.copy(I.fw).multiplyScalar(I.v)},Z={cars:[],get R(){return d},get ready(){return!!d},wrecks:()=>b,equip(I,Y){d=I,x=Y},get stock(){return x},get head(){return Z.cars[0]},get tail(){return Z.cars[Z.cars.length-1]},dir(I){let Y=Z.cars.find(U)||Z.cars[0];return I.copy(Y.fw).setY(0).normalize()},start(I=!0){I&&(n.clear(),d.clean()),v&&n.drop(v),b=[],v=null,y=M=!1,m=0,E=0;let Y=[...a().cars].map(V=>hv[V]),ee=d.end-zc;return Z.cars=Y.map((V,re)=>{re&&(ee-=F({k:Y[re-1]})+F({k:V})+.35);let Ie={k:V,i:re,s:ee,v:a().rail,car:!0,big:!0,p:J(),v2:J(),fw:J(),q:new Ct,qi:new Ct,aimq:new Ct,state:"fly",wound:0,flash:0,soot:0,gun:ie(2,4),burst:0,seed:ie(0,9),free:!1};return k(Ie),Ie}),e.togo=zc,Z.cars},nearest(I){let Y=null,ee=1e9;for(let V of Z.cars)if(U(V)){let re=V.p.distanceTo(I);re<ee&&(ee=re,Y=V)}return Y&&{f:Y,r:ee}},dist(I,Y){c.copy(Y).sub(I.p).applyQuaternion(I.qi);let ee=F(I);return c.z-=Pe(c.z,-ee,ee),c.y-=Pe(c.y,0,4*Yt),c.length()},hurt(I,Y,ee){U(I)&&(I.flash=.5,I.wound+=Y/(Qh[I.k]*a().tough),I.soot=Pe(I.wound*.8),I.wound>.45&&!I.burning&&(I.burning=!0,e.score+=100,I.k==="loco"&&Oe.steam?.(c.copy(I.p).sub(t.p))),I.wound>=1&&Z.kill(I))},kill(I){if(!U(I))return;I.state="gone",I.burst=0,e.free||e.left--,e.kills++,e.down++,e.run=e.t-(e.lastKill??-99)<9?(e.run||1)+1:1,e.lastKill=e.t,e.score+={loco:2500,fuel:1e3,box:800,flat:1200,flak:1e3}[I.k]*Math.min(e.run,5),Oe.down(),s.pulse(.9,160);let Y=I.p.distanceTo(t.p),ee=o.copy(I.p).add(J(0,3*Yt,0)).clone(),V=I.v2.clone().multiplyScalar(.5),re={fuel:4.4,box:3.6,loco:3.6,flat:2.6,flak:2.3}[I.k];if(Y<700&&(I.k==="fuel"||I.k==="loco"||!e.left&&!e.free)&&(e.slow=Math.max(e.slow||0,e.left||e.free?.55:1.6)),n.boom(ee,V,re),Oe.boom(c.copy(ee).sub(t.p),I.k==="flak"?1.1:1.7),l(ee,520),d.hole(I.p,6+re*2.4),p.push({p:I.p.clone(),t:70,n:0,k:I.k==="fuel"?1.8:1.1}),I.k==="fuel")for(let L=0;L<4;L++){let X=ee.clone().addScaledVector(I.fw,ie(-15,15)).add(J(ie(-8,8),ie(4,24),ie(-8,8)));u(.12+L*.13,()=>n.boom(X,J(0,9,0),ie(2,3.1)))}if(I.k==="box")for(let L=0;L<5;L++)u(.2+L*ie(.16,.3),()=>{let X=I.p.clone().add(J(ie(-11,11),ie(3,17),ie(-11,11)));n.boom(X,J(0,8,0),ie(.8,1.5)),Oe.boom(c.copy(X).sub(t.p),.7),n.spark(X,J(0,20,0),8)});if(I.k==="loco")for(let L=0;L<16;L++)n.puff(ee,J(ie(-14,14),ie(12,34),ie(-14,14)),4,ie(22,40),ie(3,7),{c:[.62,.64,.66],a:.75,drag:1.1});let Ie=(L,X,D=0)=>{let P=Math.random()<.5?-1:1;b.push({k:L,p:I.p.clone().add(J(0,D,0)),q:I.q.clone(),v:I.v2.clone().multiplyScalar(.8).add(J(-I.fw.z,0,I.fw.x).multiplyScalar(P*ie(2,6))).add(J(0,X,0)),ax:I.fw.clone(),w:P*ie(.8,2),rest:!1,h:(L==="gun"||L==="tiger"?.3:1.1)*Yt,t:0})};Ie(I.k,I.k==="loco"?3.5:ie(8,14)),I.k==="flat"&&Ie("tiger",ie(11,17),1.6*Yt),I.k==="flak"&&Ie("gun",ie(16,24),1.6*Yt);let st={fuel:.7,box:.5,loco:.25,flat:.15,flak:.2}[I.k];for(let L of Z.cars)if(U(L)&&Math.abs(L.i-I.i)<=1){let X=Math.min(st*(L.k==="loco"?.4:1),I.k==="fuel"?1:.92-L.wound)*Qh[L.k]*a().tough;X>0&&u(.28,()=>Z.hurt(L,X,I.p))}let fe=Z.cars[I.i+1];fe&&(fe.free=!0),I.k==="loco"?(e.free||(e.stopped=!0),Z.halt=e.t,v&&(n.drop(v),v=null),s.shout(e.left||e.free?"\u05D4\u05E7\u05D8\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3! \u05D4\u05E8\u05DB\u05D1\u05EA \u05E0\u05E2\u05E6\u05E8\u05EA":"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!",2.4,"#ffd45e"),Oe.say("t_loco",!0)):(s.shout(!e.left&&!e.free?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!":{fuel:"\u05DE\u05DB\u05DC\u05D9\u05EA \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D4!",box:"\u05E7\u05E8\u05D5\u05DF \u05EA\u05D7\u05DE\u05D5\u05E9\u05EA \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!",flat:"\u05D8\u05E0\u05E7 \u05D4\u05D5\u05E9\u05DE\u05D3!",flak:"\u05EA\u05D5\u05EA\u05D7 \u05E0\u05F4\u05DE \u05D4\u05D5\u05E9\u05DE\u05D3!"}[I.k]+(e.free?"":` \u05E0\u05E9\u05D0\u05E8\u05D5 ${e.left}`),1.9,"#ffd45e"),e.left===1&&!e.free?Oe.say("t_last",!0):(e.left||e.free)&&Oe.say(I.k==="fuel"?"t_fuel":I.k==="flak"?"t_flak":m++%2?"t_hit2":"t_hit1")),e.run>1&&(e.left||e.free)&&u(.7,()=>s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][e.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.2,"#ff8a4a"))},update(I,Y){C-=I;let ee=Z.cars[0];for(let V of Z.cars){if(!U(V))continue;V.flash=Math.max(0,V.flash-I*5);let re=Z.cars[V.i-1];V.i?!V.free&&U(re)?(V.s=re.s-F(re)-F(V)-.35,V.v=re.v):(V.v=Math.max(0,V.v-I*3.6),V.s+=V.v*I,V.v>2&&Math.random()<I*14&&n.puff(o.copy(V.p).add(J(ie(-1.5,1.5),.3,ie(-3,3))),J(ie(-3,3),ie(2,6),ie(-3,3)),.35,.1,.3,{kind:3,c:[1,.6,.2],a:.8})):(V.v+=Pe(a().rail-V.v,-I*4,I*1.5),V.s+=V.v*I),(V.v||V.dirty!==!1)&&(k(V),V.dirty=V.v>0),V.burning&&Math.random()<I*16&&(o.set(ie(-1,1)*Yt,3.2*Yt,ie(-4,4)*Yt).applyQuaternion(V.q).add(V.p),n.puff(o,c.set(0,ie(3,6),0).addScaledVector(V.v2,.7),1.6,4.5,ie(.35,.6),{kind:1,a:1,drag:.3}),Math.random()<.4&&n.puff(o,c.set(1,6,0).addScaledVector(V.v2,.5),2,12,3.5,{a:.55})),V.k==="flak"&&de(V,I,Y)}if(ee&&U(ee)){if(o.set(0,5.2*Yt,-9.9*Yt).applyQuaternion(ee.q).add(ee.p),!v&&(v=n.trail({w0:3.6,w1:56,life:28,a:1,c:[.04,.04,.043],gap:13}),v))for(let V=30;V>0;V--){let re=V*13/Math.max(ee.v,5);d.spot(ee.s+9.9*Yt-V*13,c),c.y+=7*Yt+re*4.6,n.lay(v,c),v.k[0].t=re}if(v){for(let V of v.k)V.p.y+=I*4.6,V.p.x+=I*.8;c.copy(o).y+=2+Math.sin(e.t*9)*.25,n.lay(v,c,.85+.15*Math.sin(e.t*9))}if((S-=I)<0){S=.22,n.puff(o,c.set(ie(-1,1),11,ie(-1,1)).addScaledVector(ee.v2,.8),.9,ie(6,9),1.9,{c:[.16,.16,.165],a:.6,drag:1.2});for(let V of[-1,1])Math.random()<.5&&n.puff(o.set(V*1.9*Yt,.9*Yt,-8*Yt).applyQuaternion(ee.q).add(ee.p),c.set(V*5,.8,0).applyQuaternion(ee.q).addScaledVector(ee.v2,.9),.5,3,.8,{c:[.7,.72,.74],a:.4,drag:1.6})}e.togo=Math.max(0,d.end-ee.s)}if(e.mode==="fly"&&!e.closing&&!e.free&&(!y&&!e.stopped&&e.togo<zc/2&&(y=!0,Oe.say("t_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05EA\u05D7\u05E0\u05D4",1.8)),!M&&!e.stopped&&e.togo<1300&&(M=!0,Oe.say("t_near",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DB\u05DE\u05E2\u05D8 \u05D1\u05EA\u05D7\u05E0\u05D4!",2.2,"#ff9a7a"),Oe.whistle?.(c.copy(ee.p).sub(t.p))),!e.stopped&&e.togo<=5?(Oe.say("t_lose",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D2\u05D9\u05E2\u05D4 \u05DC\u05EA\u05D7\u05E0\u05D4",3,"#ff9a7a"),i.finish(!1)):e.left<=0&&i.finish(!0)),Y&&C<0){for(let V of Z.cars)if(U(V)&&(c.copy(t.p).sub(V.p),c.y<22&&Math.hypot(c.x,c.z)<16)){C=9,e.score+=300,e.shake=Math.max(e.shake,.35),s.pulse(.8,180),s.shout("\u05DE\u05E2\u05D1\u05E8 \u05E0\u05DE\u05D5\u05DA! +300",1.2,"#7dffb0");break}}for(let V of b){if(V.t+=I,V.rest)continue;V.v.y-=9.8*1.3*I,V.p.addScaledVector(V.v,I),V.q.premultiply(T.setFromAxisAngle(V.ax,V.w*I));let re=r.h(V.p.x,V.p.z)+V.h;V.p.y<re?(V.p.y=re,V.v.y<-5?(n.puff(V.p,J(0,6,0),5,17,2.6,{c:[.24,.19,.14],a:.55}),V.v.y*=-.22,V.w*=.5):(V.v.y=0,V.w*=Math.exp(-I*5)),V.v.x*=Math.exp(-I*2.4),V.v.z*=Math.exp(-I*2.4),V.v.lengthSq()<.4&&V.t>2&&(V.rest=!0)):Math.random()<I*14&&n.puff(V.p,c.copy(V.v).multiplyScalar(.6),1.4,5,.5,{kind:1,a:.9})}},draw(I){if(d){if(d.begin(),x.begin(),Z.cars.length)for(let Y of Z.cars){if(!U(Y))continue;x.put(Y.k,Y.p,Y.q,I,Y,Yt),Y.k==="flat"&&x.put("tiger",c.set(0,1.55*Yt,0).applyQuaternion(Y.q).add(Y.p),Y.q,I,Y,Yt),Y.k==="flak"&&x.put("gun",c.set(0,1.5*Yt,0).applyQuaternion(Y.q).add(Y.p),Y.aimq,I,Y,Yt);let ee=Math.atan2(Y.fw.x,Y.fw.z);f.copy(Y.p),f.y-=.18,f.x+=1.6*Yt,f.z-=1.15*Yt,d.shadow(f,ee,3.3*Yt,F(Y)+.3,.62)}for(let Y of b)x.put(Y.k,Y.p,Y.q,I,{soot:1},Yt)}},last(){x?.end()},hide(){x&&(x.begin(),x.end())}},de=(I,Y,ee)=>{c.copy(t.p).sub(I.p);let V=c.length(),re=Math.atan2(-c.x,-c.z);if(T.setFromAxisAngle(Kh,re),I.aimq.slerp(T,Zt(Y,3.2)),I.gun-=Y,I.flash>0&&(I.gun=Math.max(I.gun,1.6),I.burst=0),!ee||e.calm>0||V>950||V<90||I.gun>0)return;if(!I.burst){if(e.guns>=(e.level>1?2:1)||e.rest>0)return;I.burst=Math.round(ie(8,13))}e.guns++,I.gun=.075,--I.burst<=0&&(I.burst=0,I.gun=ie(3,6),e.rest=[2.2,1.5,.8][e.level]);let Ie=I.burst%2?1:-1;if(_.set(Ie*.62,3.9+(I.burst%4>1?.4:0),-2.2).multiplyScalar(Yt).applyQuaternion(I.aimq).add(I.p),h(_,I.v2,640,a().aim*1.5,.55,"flak"),I.burst===1&&V<800&&t.p.y-I.p.y>90){o.copy(t.p).addScaledVector(t.vel,1.1).add(f.randomDirection().multiplyScalar(75));let st=o.clone();u(.8,()=>n.flak(st))}};return Z}var ed=J(0,1,0),td=dn||fn,hl={jeep:{hp:5,v:17,pts:300,k:.8},truck:{hp:9,v:12,pts:400,k:1.25},scout:{hp:11,v:15,pts:500,k:1},half:{hp:13,v:11,pts:600,k:1.2},panz:{hp:22,v:7,pts:1e3,k:1.6},post:{hp:12,v:0,pts:700,k:1.3}},nd=[["road",["jeep","jeep","jeep"]],["road",["scout","truck","truck","truck","half"]],["field",["panz","panz","panz"]],["road",["jeep","jeep"]],["road",["half","half","truck","truck"]],["stand",["post"]],["road",["panz","panz","panz","truck"]],["field",["half","panz","half"]],["road",["truck","truck","truck","truck"]],["stand",["post"]],["road",["jeep","scout","jeep"]]];function id(i){let{G:e,me:t,fx:n,on:s,W:r,shake:a,after:l,shoot:u,fires:h}=i,p=J(),c=J(),o=J(),_=J(),f=new Ct,T=new bt,g=null,d=null,x=null,b=[],v=[],y=0,M=2,m=0,S=0,C=10,E=[],O=L=>L[Math.floor(Math.random()*L.length)],U=L=>L.state==="fly",F=(L,X,D)=>{let P=L.path,B=P.length;if(B){let te=P[B-1],G=Math.hypot(X-te.x,D-te.z);if(G<.6)return;P.push({x:X,z:D,s:te.s+G})}else P.push({x:X,z:D,s:0})},k=(L,X,D)=>{let P=g.e[X],B=P.p;for(let te=0;te<B.length;te++){let G=B[D?B.length-1-te:te];F(L,G[0],G[1])}L.at=D?P.a:P.b,L.last=X},Z=L=>{let X=L.path,D=X[X.length-1],P=X[Math.max(0,X.length-2)],B=D.x-P.x,te=D.z-P.z,G=Math.hypot(B,te)||1,H=null,ce=-9;for(let j of g.at[L.at]){if(j===L.last)continue;let pe=g.e[j],Me=pe.b===L.at,ae=Me?pe.p[pe.p.length-2]:pe.p[1],Re=ae[0]-D.x,Xe=ae[1]-D.z,We=(Re*B+Xe*te)/(Math.hypot(Re,Xe)||1)/G+ie(0,.9)-g.h[j]*.13;We>ce&&(ce=We,H=[j,Me])}if(!H){let j=g.e[L.last];H=[L.last,j.b===L.at]}k(L,...H)},de=(L,X,D)=>{let P=L.path,B=L.i||0;for(;B>0&&P[B].s>X;)B--;for(;B<P.length-2&&P[B+1].s<X;)B++;L.i=B;let te=P[B],G=P[Math.min(P.length-1,B+1)],H=G.s>te.s?Pe((X-te.s)/(G.s-te.s)):0;return D.x=mt(te.x,G.x,H),D.z=mt(te.z,G.z,H),D},I=(L,X)=>Math.hypot(L-t.p.x,X-t.p.z),Y=(L,X,D,P)=>{let B=null,te=1e9;for(let G=0;G<26;G++){let H=O(L),[ce,j]=X(H),pe=I(ce,j),Me=pe<D?(D-pe)*4:pe>P?pe-P:0;for(let ae of b)ae.men[0]&&(Me+=Math.max(0,330-Math.hypot(ae.men[0].p.x-ce,ae.men[0].p.z-j)));Me<te&&(te=Me,B=H)}return B},ee=(L,X)=>{let[D,P]=nd[y++%nd.length],B={kind:D,v:0,s:0,men:[],t:0,gap:0,quick:0,seed:ie(0,9)};if(D==="road"){let te=Y(g.long,H=>g.e[H].p[0],L,X);B.path=[],k(B,te,Math.random()<.5),B.gap=P[0]==="jeep"?19:25;let G=P.length*B.gap+60;for(let H=0;H<40&&B.path[B.path.length-1].s<G;H++)Z(B);B.s=P.length*B.gap}else if(D==="field"){let te=Y(g.f,G=>G,L,X);B.f=te,B.len=Math.hypot(te[2]-te[0],te[3]-te[1]),B.way=1,B.s=ie(.1,.6)*B.len,B.fw=J((te[2]-te[0])/B.len,0,(te[3]-te[1])/B.len)}else B.c=Y(g.s,te=>te,L,X);B.top=Math.min(...P.map(te=>hl[te].v)),P.forEach((te,G)=>{let H={k:te,i:G,g:B,car:!0,ground:!0,big:!1,p:J(),v:J(),v2:J(),fw:J(0,0,-1),q:new Ct,qi:new Ct,aimq:new Ct,state:"fly",wound:0,flash:0,soot:0,off:0,gun:ie(1,5),burst:0,seed:ie(0,9)};B.men.push(H),e.foes.push(H)}),b.push(B),B.v=B.top;for(let te of B.men)re(te,1)},V=(L,X)=>{let D=(vt[L.k].len||6)*.36;p.copy(L.p).addScaledVector(L.fw,D),p.y=r.h(p.x,p.z),c.copy(L.p).addScaledVector(L.fw,-D),c.y=r.h(c.x,c.z),L.p.y=(p.y+c.y)/2+.06+(x?.G.visible?.1:0),T.lookAt(o.set(0,0,0),_.copy(p).sub(c),ed),f.setFromRotationMatrix(T),L.q.slerp(f,X),L.g.v>2&&L.q.multiply(f.setFromAxisAngle(o.set(1,0,0),Math.sin(e.t*9+L.seed)*.012)),L.qi.copy(L.q).invert()},re=(L,X)=>{let D=L.g;if(D.kind==="road"){let P=D.s-L.i*D.gap;de(D,P+2.5,p);let B=p.x,te=p.z;de(D,P-2.5,p);let G=B-p.x,H=te-p.z,ce=Math.hypot(G,H)||1;L.off=mt(L.off,1.9+(D.quick>0&&L.k==="jeep"?Math.sin(e.t*1.9+L.seed)*3.4:0),Zt(X,2));let j=(B+p.x)/2-H/ce*L.off,pe=(te+p.z)/2+G/ce*L.off;X<1&&X>0?(_.set(j-L.p.x,0,pe-L.p.z),_.lengthSq()>1e-5&&L.fw.lerp(_.normalize(),Zt(X,8)).normalize()):L.fw.set(G/ce,0,H/ce),L.p.x=j,L.p.z=pe}else if(D.kind==="field"){let P=(L.i-(D.men.length-1)/2)*19;L.p.set(D.f[0]+D.fw.x*D.s-D.fw.z*P,0,D.f[1]+D.fw.z*D.s+D.fw.x*P),L.fw.lerp(_.copy(D.fw).multiplyScalar(D.way),X>=1?1:Zt(X,.9)),L.fw.lengthSq()<.01&&L.fw.set(-D.fw.z,0,D.fw.x),L.fw.normalize()}else L.p.set(D.c[0],0,D.c[1]);L.v2.copy(L.fw).multiplyScalar(D.kind==="stand"?0:D.v),L.v.copy(L.v2),V(L,X>=1?1:Zt(X,7))},Ie={equip(L,X,D){g=L,d=X,x=D,g.at=g.n.map(()=>[]),g.e=g.e.map((P,B)=>{let te=[];for(let G=2;G<P.length;G+=2)te.push([P[G],P[G+1]]);return g.at[P[0]].push(B),g.at[P[1]].push(B),{a:P[0],b:P[1],p:te}}),g.long=g.e.map((P,B)=>B).filter(P=>g.e[P].p.reduce((B,te,G,H)=>G?B+Math.hypot(te[0]-H[G-1][0],te[1]-H[G-1][1]):0,0)>90&&g.h[P]<3)},get ready(){return!!g},get groups(){return b},get hulks(){return v},start(){b=[],v=[],y=0,S=0,C=10,M=2,m=6,E=[];for(let L=0;L<(td?9:11);L++)ee(L<4?420:800,L<4?900:2300);for(let L=0;L<4;L++){let X=Y(g.s,D=>D,900,2600);h.push({p:J(X[0],r.h(X[0],X[1])+2,X[1]),t:1e9,n:ie(0,1),k:ie(.5,.9)})}},dist(L,X){p.copy(X).sub(L.p).applyQuaternion(L.qi);let D=vt[L.k].len/2;return p.z-=Pe(p.z,-D,D),p.y-=Pe(p.y,0,3),p.length()},hurt(L,X){U(L)&&(L.flash=.5,L.wound+=X/hl[L.k].hp,L.soot=Pe(L.wound*.7),L.g.quick=7,L.wound>.5&&!L.burning&&(L.burning=!0),L.wound>=1&&Ie.kill(L))},kill(L){if(!U(L))return;let X=hl[L.k];L.state="gone",e.kills++,e.down++,e.run=e.t-(e.lastKill??-99)<6?(e.run||1)+1:1,e.lastKill=e.t,e.score+=X.pts*Math.min(e.run,8),Oe.down(),s.pulse(.9,140);let D=L.p.distanceTo(t.p),P=L.p.clone().add(J(0,2,0)),B=L.v2.clone().multiplyScalar(.5);if(n.boom(P,B,X.k*1.5),Oe.boom(p.copy(P).sub(t.p),L.k==="panz"?1.6:1.2),a(P,260),x.hole(L.p,4+X.k*3),h.push({p:L.p.clone(),t:40,n:0,k:.34*X.k}),L.k==="truck"&&Math.random()<.6)for(let H=0;H<4;H++)l(.15+H*ie(.12,.25),()=>{let ce=L.p.clone().add(J(ie(-5,5),ie(2,9),ie(-5,5)));n.boom(ce,J(0,7,0),ie(.6,1.3)),Oe.boom(p.copy(ce).sub(t.p),.7)});D<420&&(L.k==="panz"||e.run===3)&&(e.slow=Math.max(e.slow||0,.4));let te=Math.random()<.5?-1:1,G=L.k==="panz"?ie(3,6):L.k==="post"?ie(12,18):ie(8,15);v.push({k:L.k,p:L.p.clone(),q:L.q.clone(),v:L.v2.clone().multiplyScalar(.9).add(J(-L.fw.z,0,L.fw.x).multiplyScalar(te*ie(1,5))).add(J(0,G,0)),ax:Math.random()<.6?L.fw.clone():J(-L.fw.z,0,L.fw.x),w:te*ie(1.4,3.4)*(L.k==="panz"?.3:1),rest:!1,t:0}),v.length>(td?12:20)&&v.shift();for(let H of L.g.men)U(H)&&H.p.distanceTo(L.p)<13&&l(.2,()=>Ie.hurt(H,hl[L.k].k*4)),H.g.quick=9;e.run>1?s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][e.run]||`${e.run} \u05D1\u05E8\u05E6\u05E3!`,1.1,"#ff8a4a"):e.kills>=C&&(s.shout(`${C} \u05DE\u05D8\u05E8\u05D5\u05EA!`,1.8,"#ffd45e"),C+=C<50?10:25),m<0&&(m=7,Oe.say(L.k==="panz"?"f_tank":O(["f_hit1","f_hit2","f_hit3"])))},update(L,X){m-=L;for(let D=b.length-1;D>=0;D--){let P=b[D],B=P.men.filter(U);P.t+=L,P.quick-=L;let te=B[0]||P.men[0],G=I(te.p.x,te.p.z);if(!B.length||G>3300&&P.t>10){for(let ce of P.men)U(ce)&&(ce.state="gone");b.splice(D,1),ee(750,1700);continue}G<460&&P.kind==="road"&&p.copy(te.p).sub(t.p).dot(t.vel)>0&&(P.quick<0&&G<330&&m<0&&te.k==="jeep"&&(m=9,Oe.say("f_run")),P.quick=Math.max(P.quick,2));let H=P.top*(P.quick>0&&P.kind==="road"?1.5:1);if(P.v+=Pe(H-P.v,-6*L,4*L),P.kind==="road"){P.s+=P.v*L;for(let ce=0;ce<6&&P.path[P.path.length-1].s<P.s+40;ce++)Z(P);P.path.length>900&&P.path[400].s<P.s-200&&(P.path.splice(0,400),P.i=0)}else P.kind==="field"&&(P.s+=P.v*P.way*L,P.s>P.len&&(P.way=-1),P.s<0&&(P.way=1));for(let ce of B){ce.flash=Math.max(0,ce.flash-L*5),re(ce,L);let j=ce.p.distanceToSquared(t.p)<81e4;if(j&&P.v>3&&P.kind!=="stand"&&Math.random()<L*(ce.k==="panz"||P.quick>0?7:3)&&n.puff(c.copy(ce.p).addScaledVector(ce.fw,-vt[ce.k].len*.45).add(J(ie(-1,1),.5,ie(-1,1))),J(ie(-1,1),1.6,ie(-1,1)),1.1,ie(5,8),ie(1.4,2.4),{c:[.34,.28,.2],a:.34,drag:1}),ce.burning&&Math.random()<L*12&&n.puff(c.copy(ce.p).add(J(ie(-1,1),2.4,ie(-1,1))),p.set(0,5,0).addScaledVector(ce.v2,.6),1.1,3.4,.45,{kind:1,a:1,drag:.3}),ce.k==="post")fe(ce,L,X);else if(ce.k==="panz"&&(ce.gun-=L)<0&&P.kind==="field"&&(ce.gun=ie(4,9),p.set(0,3,-7.2).multiplyScalar(vi).applyQuaternion(ce.q).add(ce.p),j||ce.p.distanceToSquared(t.p)<4e6)){n.boom(p.clone(),ce.fw.clone().multiplyScalar(14),.42),Oe.boom(c.copy(p).sub(t.p),.5);let pe=ce.p.clone().addScaledVector(ce.fw,ie(300,420)).add(J(ie(-50,50),0,ie(-50,50)));l(.7,()=>st(pe,.8))}}}if((M-=L)<0){M=ie(1.2,4);let D=Y(g.s,P=>P,350,1500);st(J(D[0]+ie(-20,20),0,D[1]+ie(-20,20)),ie(.8,1.4))}for(let D of v){if(D.t+=L,D.rest)continue;D.v.y-=13*L,D.p.addScaledVector(D.v,L),D.q.premultiply(f.setFromAxisAngle(D.ax,D.w*L));let P=r.h(D.p.x,D.p.z)+.3;D.p.y<P?(D.p.y=P,D.v.y<-5?(n.puff(D.p,J(0,5,0),3,11,2,{c:[.24,.19,.14],a:.5}),D.v.y*=-.25,D.w*=.5):(D.v.y=0,D.w*=Math.exp(-L*6)),D.v.x*=Math.exp(-L*2.4),D.v.z*=Math.exp(-L*2.4),D.v.lengthSq()<.4&&D.t>2&&(D.rest=!0)):Math.random()<L*14&&n.puff(D.p,p.copy(D.v).multiplyScalar(.6),1,3.6,.5,{kind:1,a:.9})}},draw(L,X){let D=(P,B,te)=>{_.copy(P.p),_.y+=.12,_.x+=.9,_.z-=.65,x.shadow(_,Math.atan2(P.fw.x,P.fw.z),te,B,.6)};for(let P of b)for(let B of P.men){if(!U(B))continue;let te=B.p.distanceToSquared(L);te>9e6||(B.k==="post"?X.put("gun",B.p,B.aimq,L,B,vi):B.k==="panz"?X.put("tiger",B.p,B.q,L,B,vi):d.put(B.k,B.p,B.q,L,B,vi),te<17e5&&D(B,vt[B.k].len/2+.3,(B.k==="panz"?2.4:1.7)*vi))}for(let P of v)P.k==="post"?X.put("gun",P.p,P.q,L,{soot:1},vi):P.k==="panz"?X.put("tiger",P.p,P.q,L,{soot:1},vi):d.put(P.k,P.p,P.q,L,{soot:1},vi)},begin(){d?.begin()},last(){d?.end()},hide(){b=[],v=[],d&&(d.begin(),d.end())}},st=(L,X)=>{L.y=r.h(L.x,L.z)+1,n.boom(L,J(0,6,0),X),Oe.boom(p.copy(L).sub(t.p),.6*X),i.dirt(L,6,.7*X),x.hole(L,4*X)},fe=(L,X,D)=>{p.copy(t.p).sub(L.p);let P=p.length();if(f.setFromAxisAngle(ed,Math.atan2(-p.x,-p.z)),L.aimq.slerp(f,Zt(X,3)),L.gun-=X,!D||P>1300||P<70||L.gun>0)return;L.burst||(L.burst=Math.round(ie(7,13))),L.gun=.085,--L.burst<=0&&(L.burst=0,L.gun=ie(2.5,6));let B=L.burst%2?1:-1;o.set(B*.62,2.4+(L.burst%4>1?.4:0),-2.2).multiplyScalar(vi).applyQuaternion(L.aimq).add(L.p),u(o,J(),640,7,0,"flak")};return Ie}var Vc=J(0,1,0);var un={hall:{h:[27,21.6,62],hp:130,pts:1500,k:3.4,name:"\u05D0\u05D5\u05DC\u05DD \u05D4\u05E8\u05DB\u05D1\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!"},shop:{h:[24,27,42],hp:110,pts:1200,k:3.2,name:"\u05D1\u05D9\u05EA \u05DE\u05DC\u05D0\u05DB\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!"},main:{h:[23,40,24],hp:160,pts:1800,k:3.6,name:"\u05D4\u05D1\u05E0\u05D9\u05D9\u05DF \u05D4\u05E8\u05D0\u05E9\u05D9 \u05E7\u05E8\u05E1!"},brick:{h:[10.5,27,31],hp:100,pts:1e3,k:3,name:"\u05DE\u05E4\u05E2\u05DC \u05D4\u05DC\u05D1\u05E0\u05D9\u05DD \u05E7\u05E8\u05E1!"},cool:{h:[24,58,24],hp:130,pts:1500,k:3.4,name:"\u05DE\u05D2\u05D3\u05DC \u05E7\u05D9\u05E8\u05D5\u05E8 \u05E7\u05E8\u05E1!"},stack:{h:[4,74,4],hp:55,pts:900,k:1.8,name:"\u05D0\u05E8\u05D5\u05D1\u05D4 \u05E0\u05D5\u05E4\u05DC\u05EA!"},silo:{h:[13,21,13],hp:50,pts:1e3,k:4.6,fuel:!0,name:"\u05DE\u05DB\u05DC \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},ball:{h:[17,18,10.7],hp:55,pts:1200,k:4.8,fuel:!0,name:"\u05DE\u05DB\u05DC\u05D9 \u05D2\u05D6 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D5!"},still:{h:[8,30,24],hp:90,pts:1200,k:3.4,fuel:!0,name:"\u05D1\u05D9\u05EA \u05D4\u05D6\u05D9\u05E7\u05D5\u05E7 \u05E2\u05D5\u05DC\u05D4 \u05D1\u05D0\u05E9!"},acid:{h:[5.5,22,12],hp:55,pts:900,k:3,fuel:!0,name:"\u05DE\u05DB\u05DC\u05D9 \u05D4\u05D7\u05D5\u05DE\u05E6\u05D4 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D5!"},nest:{h:[3,5,3.6],hp:30,pts:900,k:1.7,gun:[0,5.6,-3.5],name:"\u05EA\u05D5\u05EA\u05D7 \u05E0\u05F4\u05DE \u05D4\u05D5\u05E9\u05DE\u05D3!"},tank:{h:[2.8,4,6],hp:22,pts:600,k:1.7,extra:!0,name:"\u05D8\u05E0\u05E7 \u05D4\u05D5\u05E9\u05DE\u05D3!"},des:{h:[7,12,70],up:[5,27,22,-4],hp:210,pts:3e3,k:3.6,ship:!0,gun:[0,12,12],name:"\u05DE\u05E9\u05D7\u05EA\u05EA \u05D8\u05D5\u05D1\u05E2\u05EA!"},bism:{h:[17,14,118],up:[11,46,42,0],hp:400,pts:6e3,k:5,ship:!0,gun:[0,24,-20],name:"\u05D0\u05D5\u05E0\u05D9\u05D9\u05EA \u05D4\u05DE\u05E2\u05E8\u05DB\u05D4 \u05D8\u05D5\u05D1\u05E2\u05EA!"},trans:{h:[11.6,20,61],hp:150,pts:2e3,k:3.8,ship:!0,name:"\u05D0\u05D5\u05E0\u05D9\u05D9\u05EA \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D8\u05D5\u05D1\u05E2\u05EA!"},land:{h:[8,9,23],hp:48,pts:900,k:2.4,ship:!0,name:"\u05E0\u05D7\u05EA\u05EA \u05D8\u05D5\u05D1\u05E2\u05EA!"},barge:{h:[8.6,9,30],hp:52,pts:1e3,k:2.8,ship:!0,name:"\u05D3\u05D5\u05D1\u05E8\u05EA \u05D8\u05E0\u05E7\u05D9\u05DD \u05D8\u05D5\u05D1\u05E2\u05EA!"}},sd=1.35;for(let i of["hall","shop","main","brick","cool","stack","silo","ball","still","acid"])un[i].h=un[i].h.map(e=>e*sd);for(let i in un){let{h:e,up:t}=un[i];vt[i]={car:!0,site:!0,len:e[2]*2,span:Math.hypot(...e),mid:[0,e[1]*.5,0],hits:[[0,e[1]/2,0,e[0],e[1]/2,e[2],"body"],...t?[[0,t[1]/2,t[3],t[0],t[1]/2,t[2],"body"]]:[]]}}function rd(i,e){let{G:t,me:n,fx:s,on:r,L:a,shake:l,after:u,shoot:h,fires:p}=i,c=J(),o=J(),_=J(),f=J(),T=new Ct,g=y=>y.state==="fly",d=0,x=0,b={cars:[],wrecks:[],get head(){return b.cars.find(g)||b.cars[0]},dir:y=>y.copy(e.way),nearest(y){let M=null,m=1e9;for(let S of b.cars)if(g(S)){let C=S.p.distanceTo(y);C<m&&(m=C,M=S)}return M&&{f:M,r:m}},make(y,M={}){let m={k:y,car:!0,big:!0,site:!0,extra:un[y].extra,p:J(),v2:J(),fw:J(0,0,-1),q:new Ct,qi:new Ct,aimq:new Ct,state:"fly",wound:0,flash:0,soot:0,gun:ie(2,5),burst:0,seed:ie(0,9),...M};return b.cars.push(m),m},dist(y,M){c.copy(M).sub(y.p).applyQuaternion(y.qi);let m=un[y.k].h;return c.x-=Pe(c.x,-m[0],m[0]),c.z-=Pe(c.z,-m[2],m[2]),c.y-=Pe(c.y,0,m[1]),c.length()},hurt(y,M,m){if(g(y)){if(y.flash=.35,y.wound+=M/(un[y.k].hp*a().tough),y.soot=Pe(y.wound*.75),M>8&&m&&y.wound<1){let S=m.clone();u(.1,()=>s.boom(S,J(0,6,0),.8)),(y.burns||=[]).push(S.clone().sub(y.p).applyQuaternion(y.qi)),y.burns.length>4&&y.burns.shift()}y.wound>=1&&b.kill(y)}},kill(y){if(!g(y))return;let M=un[y.k];y.state="gone",y.burst=0,y.extra?t.tanks=(t.tanks||0)+1:t.left--,t.kills++,t.down++,t.run=t.t-(t.lastKill??-99)<9?(t.run||1)+1:1,t.lastKill=t.t,t.score+=M.pts*Math.min(t.run,5),Oe.down(),r.pulse(.9,160);let m=y.p.clone().add(J(0,M.h[1]*.45,0)),S=m.distanceTo(n.p);s.boom(m,J(0,6,0),M.k),Oe.boom(c.copy(m).sub(n.p),M.k>2.5?1.7:1.2),l(m,200+M.k*90),s.chunk(m,J(0,16,0),14,2.4,34),S<900&&M.k>3&&t.left%3===0&&(t.slow=Math.max(t.slow||0,.5)),!t.left&&!y.extra&&(t.slow=1.6);let C=(E,O,U,F,k=1)=>{for(let Z=0;Z<E;Z++)u(U+Z*F,()=>{let de=J(ie(-.8,.8)*M.h[0],ie(.1,k)*M.h[1],(Z/Math.max(1,E-1)*2-1)*M.h[2]*.85).applyQuaternion(y.q).add(y.p);s.boom(de,J(0,7,0),O*ie(.8,1.25)),Oe.boom(c.copy(de).sub(n.p),.8)})};if(M.fuel?C(5,2.3,.15,.14,1.8):M.h[2]>20&&C(M.ship?5:4,M.ship?1.9:1.7,.2,.24,.7),e.wreck(y,M,b),M.fuel){for(let E of b.cars)if(g(E)&&E!==y){let O=b.dist(E,y.p);O<42&&u(.45+O*.008,()=>b.hurt(E,un[E.k].hp*a().tough*(un[E.k].fuel?1:.45),null))}}r.shout(!t.left&&!y.extra?e.all:M.name+(y.extra?"":` \u05E0\u05E9\u05D0\u05E8\u05D5 ${t.left}`),1.9,"#ffd45e"),t.left===1&&!y.extra?Oe.say(e.key+"_last",!0):t.left&&Oe.say(e.talk(y,d++)),t.run>1&&t.left&&u(.7,()=>r.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][t.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.2,"#ff8a4a"))},update(y,M){x-=y;for(let m of b.cars)if(g(m)){if(m.flash=Math.max(0,m.flash-y*5),e.move?.(m,y),m.burns)for(let S of m.burns)Math.random()<y*7&&(o.copy(S).applyQuaternion(m.q).add(m.p),s.puff(o,c.set(1,7,0).addScaledVector(m.v2,.6),2.2,7,ie(.4,.7),{kind:1,a:1,drag:.3}),Math.random()<.3&&s.puff(o,c.set(2,9,0),3,17,3.5,{a:.55}));un[m.k].gun&&v(m,y,M)}if(e.live?.(y,M,b),t.mode==="fly"&&!t.closing&&t.left<=0&&i.finish(!0),M&&x<0){for(let m of b.cars)if(g(m)&&un[m.k].h[2]>18&&b.dist(m,n.p)<13){x=9,t.score+=300,t.shake=Math.max(t.shake,.35),r.pulse(.8,180),r.shout("\u05DE\u05E2\u05D1\u05E8 \u05E0\u05DE\u05D5\u05DA! +300",1.2,"#7dffb0");break}}}};Object.defineProperties(b,Object.getOwnPropertyDescriptors(e.own));let v=(y,M,m)=>{c.copy(n.p).sub(y.p);let S=c.length();if(T.setFromAxisAngle(Vc,Math.atan2(-c.x,-c.z)),y.aimq.slerp(T,Zt(M,3.2)),y.gun-=M,y.flash>0&&(y.gun=Math.max(y.gun,1.6),y.burst=0),!m||t.calm>0||S>1e3||S<90||y.gun>0)return;if(!y.burst){if(t.guns>=(t.level>1?2:1)||t.rest>0)return;y.burst=Math.round(ie(8,13))}t.guns++,y.gun=.075,--y.burst<=0&&(y.burst=0,y.gun=ie(3,6),t.rest=[2.2,1.5,.8][t.level]);let C=un[y.k].gun;if(_.set(...C).applyQuaternion(un[y.k].ship?y.q:y.aimq).add(y.p),_.x+=y.burst%2?1:-1,h(_,y.v2,640,a().aim*1.5,.55,"flak"),y.burst===1&&S<850&&n.p.y-y.p.y>80){let E=o.copy(n.p).addScaledVector(n.vel,1.1).add(f.randomDirection().multiplyScalar(75)).clone();u(.8,()=>s.flak(E))}};return b}var ps=J(-2250,0,6775),dv=[322,184],fv=[["hall",-205,78,1],["hall",-205,-22,1],["shop",-52,78,1],["shop",-52,-22,1],["main",60,78,0],["brick",58,-18,1],["brick",122,82,0],["cool",246,118,0],["cool",246,34,0],["stack",118,-14,0],["stack",118,-40,0],["stack",118,-66,0],["still",172,82,0],["acid",172,14,0],["silo",168,-58,0],["silo",218,-58,0],["silo",168,-112,0],["silo",218,-112,0],["ball",278,-84,1]],pv=[[-296,146],[60,-152],[296,160],[-130,-152],[286,-152],[4,150],[-296,-140]];function ad(i){let{G:e,me:t,fx:n,W:s,fires:r}=i,a=J(),l=new Ct,u=new Ct,h=null,p=null,c=null,o=null,_=[],f,T=0,g=(d,x,b,v)=>{d.p.set(ps.x+x,0,ps.z+b);let[y,,M]=un[d.k].h,m=v?M:y,S=v?y:M,C=1e9;for(let[E,O]of[[0,0],[-1,-1],[1,-1],[1,1],[-1,1]])C=Math.min(C,s.h(d.p.x+E*m,d.p.z+O*S));d.p.y=C,d.q.setFromAxisAngle(Vc,v*Math.PI/2+0),d.qi.copy(d.q).invert(),d.turned=v};return f=rd(i,{way:J(1,0,.55).normalize(),key:"p",all:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E2\u05DC \u05D4\u05D5\u05E9\u05DE\u05D3!",talk:(d,x)=>d.k==="stack"?"p_stack":un[d.k].fuel?"p_tank":d.k==="nest"?"t_flak":["p_hit1","p_hit2"][x%2],wreck(d,x){let b=d.p,v=d.k==="nest"||d.k==="tank";if(h.hole(b,8+x.k*5),f.wrecks.push({k:d.k,p:b.clone(),q:d.q.clone(),t:0,side:Math.random()<.5?1:-1,ax:J(ie(-1,1),0,ie(-1,1)).normalize(),low:x.fuel?.16:.2,turned:d.turned}),r.length<8&&!v&&r.push({p:b.clone().add(J(0,4,0)),t:80,n:0,k:x.fuel?1.7:1.2}),!v)for(let y=0;y<12;y++)i.after(.2+y*.13,()=>{let M=J(ie(-1,1)*x.h[0],2,ie(-1,1)*x.h[2]).applyQuaternion(d.q).add(b);n.puff(M,J(ie(-14,14),ie(4,12),ie(-14,14)),9,ie(28,46),ie(3,6),{c:[.42,.37,.31],a:.7,drag:1.1})})},live(d,x){for(let b of f.wrecks){if(b.k==="stack"&&b.t<3.1&&b.t+d>=3.1){for(let v=0;v<9;v++){let y=J(b.ax.z,0,-b.ax.x).multiplyScalar(-(v/8)*70).add(b.p);y.y=s.h(y.x,y.z)+2,n.puff(y,J(ie(-9,9),ie(3,9),ie(-9,9)),6,ie(20,32),ie(3,5),{c:[.42,.36,.3],a:.7,drag:1.2})}Oe.boom(a.copy(b.p).sub(t.p),1.1),i.shake(b.p,420)}b.t+=d}if(T-=d,T<0){T=.5;for(let b of f.cars)b.state==="fly"&&(b.k==="stack"||b.k==="cool")&&n.puff(a.copy(b.p).add(J(0,un[b.k].h[1]+3,0)),J(4,7,2),b.k==="cool"?24:5,b.k==="cool"?60:34,9,b.k==="cool"?{c:[.8,.82,.84],a:.32,drag:.05}:{c:[.1,.095,.09],a:.55,drag:.05})}},own:{get R(){return h},get ready(){return!!h},equip(d,x,b,v){h=d,p=x,c=b,o=mv(v,s,d)},start(){n.clear(),h.clean(),e.tanks=0,f.cars=[],f.wrecks=[];for(let[d,x,b,v]of fv)g(f.make(d),x,b,v);for(let[d,x]of pv.slice(0,[4,5,7][e.level]))g(f.make("nest"),d,x,0);for(let d=0;d<12;d++)g(f.make("tank"),-262+d*19,d%2?-92:-96,0);return e.togo=0,f.cars},get part(){let d=f.cars.filter(x=>!x.extra);return d.length?Math.round(d.filter(x=>x.state==="gone").length/d.length*100):0},show(d){o&&(o.visible=d)},begin(){},draw(d){if(!h)return;h.begin(),p.begin(),c.begin();let x=(b,v,y,M)=>b==="nest"?p.put("gun",v,M.aimq||y,d,M,2):b==="tank"?p.put("tiger",v,y,d,M,1.5):c.put(b,v,y,d,M,sd);for(let b of f.cars){if(b.state!=="fly")continue;x(b.k,b.p,b.q,b);let[v,y,M]=un[b.k].h,m=b.turned;a.copy(b.p),a.y+=.7,a.x+=y*.42,a.z-=y*.3,h.shadow(a,0,(m?M:v)+y*.4,(m?v:M)+y*.28,.5)}for(let b of f.wrecks){let v=Pe(b.t/2.4),y=v*v;if(b.k==="stack"){let M=Pe(b.t/3.1);u.setFromAxisAngle(b.ax,M*M*M*1.54).multiply(b.q),x(b.k,b.p,u,{soot:.8})}else b.k==="nest"||b.k==="tank"?(l.setFromAxisAngle(b.ax,v*.5),x(b.k,b.p,u.copy(l).multiply(b.q),{soot:1})):(l.setFromAxisAngle(b.ax,y*.07*b.side),a.copy(b.p),a.y-=y*1.5,x(b.k,a,u.copy(l).multiply(b.q),{soot:mt(.6,1,v),sy:mt(1,b.low,y)}))}},last(){p?.end(),c?.end()},hide(){o&&(o.visible=!1),p&&(p.begin(),p.end()),c&&(c.begin(),c.end())}}}),f}function mv(i,e,t){let n=new Fn,[s,r]=dv,a=60,l=36,u=[],h=[],p=[];for(let _=0;_<=l;_++)for(let f=0;f<=a;f++){let T=(f/a*2-1)*s,g=(_/l*2-1)*r;u.push(ps.x+T,t.h(ps.x+T,ps.z+g)+.35,ps.z+g),h.push(T,g)}for(let _=0;_<l;_++)for(let f=0;f<a;f++){let T=_*(a+1)+f;p.push(T,T+a+1,T+1,T+1,T+a+1,T+a+2)}let c=new Wt;c.setAttribute("position",new gt(u,3)),c.setAttribute("uv",new gt(h,2)),c.setIndex(p);let o=new ft(c,kt("varying vec2 vU;","vP=position-uO; vU=uv;",`vec2 p=vU; float n=ns(vec3(p*.06,1.)), n2=ns(vec3(p*.5,3.)), n3=ns(vec3(p*2.1,5.)); vec3 t=mix(vec3(.20,.19,.17),vec3(.32,.305,.275),n*.6+n2*.4)*(.84+.3*n3); vec2 q=abs(fract(p/7.5)-.5); float fw=max(fwidth(p.x),fwidth(p.y)); t*=1.-.22*smoothstep(.47,.5,max(q.x,q.y))*smoothstep(1.4,.2,fw); float road=max(smoothstep(8.,7.,abs(p.y-28.)),max(smoothstep(6.5,5.5,abs(p.x-7.)),max(smoothstep(6.5,5.5,abs(p.x-143.)),smoothstep(6.5,5.5,abs(p.y+122.))))); t=mix(t,vec3(.085,.083,.08)*(.8+.4*n2),road*.85); { float a1=abs(fract(p.x/5.)-.5), ln=smoothstep(.06,.02,a1)*step(-112.,p.y)*step(p.y,-78.)*step(p.x,-40.); t=mix(t,vec3(.5,.48,.4),ln*.35*smoothstep(1.2,.3,fw)); } t=mix(t,vec3(.05,.045,.04),smoothstep(.62,.85,ns(vec3(p*.045,9.)))*.55); vec2 e=vec2(${s}.,${r}.)-abs(p); float ed=min(e.x,e.y)+(n2-.5)*7.; al=smoothstep(0.,6.,ed); float gr=smoothstep(26.,8.,ed)*smoothstep(.4,.6,n2*.6+n*.4); t=mix(t,vec3(.085,.105,.045),gr*.8); c=t*(SC*uSun.y*.62+vec3(.36,.47,.66)*.9); c=air(c,vP);`,{blend:bn,vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*1.006,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}));return o.frustumCulled=!1,o.renderOrder=-4.8,n.add(o),n.visible=!1,i.add(n),n}var Hc=J(600,0,3300),jn=J(-.22,0,-.975).normalize(),ra=J().crossVectors(jn,Vc).normalize(),aa=4700,gv=[["bism",0,0],["des",-210,60],["des",210,90],["land",-95,190],["land",95,205],["barge",0,240],["trans",-200,330],["trans",200,350],["barge",-80,370],["land",60,395],["barge",130,500],["land",-30,510],["des",-300,480],["trans",0,640],["land",-140,570],["barge",260,600],["des",330,420],["land",90,760],["trans",-200,740],["barge",-90,840]];function od(i){let{G:e,me:t,fx:n,on:s,W:r,L:a,fires:l}=i,u=J(),h=J(),p=new Ct,c=new On(0,0,0,"YXZ"),o=Math.atan2(-jn.x,-jn.z),_=null,f=null,T=null,g,d=0,x,b,v=null,y={hole(){},clean(){},begin(){},shadow(){},spot:(S,C)=>C.copy(Hc).addScaledVector(jn,aa),end:0},M=(S,C)=>{let E=e.t;S.p.copy(Hc).addScaledVector(jn,d-S.back).addScaledVector(ra,S.off+Math.sin(E*.11+S.seed)*7);let O=Pe(60/un[S.k].h[2],.4,2.2);S.p.y=Math.sin(E*.7+S.seed)*.35*O,c.set(Math.sin(E*.62+S.seed)*.01*O,o+Math.sin(E*.11+S.seed+1.57)*-.03,Math.sin(E*.81+S.seed*2)*.018*O),S.q.setFromEuler(c),S.qi.copy(S.q).invert(),S.fw.copy(jn),S.v2.copy(jn).multiplyScalar(S.v)};g=rd(i,{way:jn,key:"s",all:"\u05DB\u05DC \u05D4\u05E6\u05D9 \u05D4\u05D5\u05D8\u05D1\u05E2!",talk:(S,C)=>S.k==="bism"?"s_big":S.k==="land"||S.k==="barge"?"s_land":["s_hit1","s_hit2"][C%2],move:M,wreck(S,C){g.wrecks.push({f:S,k:S.k,p:S.p.clone(),q:S.q.clone(),v:S.v2.clone(),t:0,len:S.k==="bism"?30:C.h[2]>40?20:11,roll:ie(.25,.8)*(Math.random()<.5?-1:1),nose:Math.random()<.5?1:-1}),S.k==="bism"&&(Oe.say("s_big",!0),e.slow=Math.max(e.slow||0,1.1))},live(S,C){let E=a().sea;e.mode==="fly"&&(d+=E*S),e.togo=Math.max(0,aa-d);for(let U of g.cars)U.state==="fly"&&(U.v=E);let O=g.cars;for(let U of O)U.state!=="fly"||!["des","bism","trans"].includes(U.k)||Math.random()<S*2.2&&n.puff(h.set(0,U.k==="bism"?44:24,U.k==="des"?8:2).applyQuaternion(U.q).add(U.p),u.set(3,6,1).addScaledVector(U.v2,.4),4,ie(20,32),6,{c:[.07,.068,.066],a:.42,drag:.12});for(let U of g.wrecks){U.t+=S;let F=Pe(U.t/U.len);if(U.t>U.len+6)continue;U.v.multiplyScalar(Math.exp(-S*.25)),U.p.addScaledVector(U.v,S);let k=un[U.k];if(Math.random()<S*9&&F<.85&&(h.set(ie(-.6,.6)*k.h[0],k.h[1]*.7,ie(-.7,.7)*k.h[2]).applyQuaternion(U.q).add(U.p),h.y-F*k.h[1]>0&&(h.y-=F*k.h[1],n.puff(h,u.set(1,9,0),4,13,ie(.5,.9),{kind:1,a:1,drag:.3}),n.puff(h,u.set(4,12,2),6,40,6,{a:.6,drag:.1}))),Math.random()<S*8*F&&m(h.set(ie(-1,1)*k.h[0],0,ie(-1,1)*k.h[2]).applyQuaternion(U.q).add(U.p),.7),U.t<U.len*.75&&Math.random()<S*.5){let Z=h.set(0,4,ie(-.7,.7)*k.h[2]).applyQuaternion(U.q).add(U.p).clone();n.boom(Z,J(0,6,0),ie(1,1.9)),Oe.boom(u.copy(Z).sub(t.p),.8)}}e.mode==="fly"&&!e.closing&&(!x&&d>aa/2&&(x=!0,Oe.say("s_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D7\u05D5\u05E3",1.8)),!b&&e.togo<1e3&&(b=!0,Oe.say("s_near",!0),s.shout("\u05D4\u05E6\u05D9 \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D7\u05D5\u05E3!",2.2,"#ff9a7a")),e.togo<=5&&e.left>0&&(Oe.say("s_lose",!0),s.shout("\u05D4\u05E6\u05D9 \u05D4\u05D2\u05D9\u05E2 \u05DC\u05D7\u05D5\u05E3",3,"#ff9a7a"),i.finish(!1)))},own:{get R(){return y},get ready(){return!!_},equip(S,C,E){f=S,T=C,_=vv(E,r)},foam:(...S)=>m(...S),start(){n.clear(),e.tanks=0,g.cars=[],g.wrecks=[],d=0,x=b=!1;for(let[S,C,E]of gv.slice(0,a().ships))M(g.make(S,{off:C,back:E,v:a().sea}),0);return e.togo=aa,g.cars},get part(){return 0},show(S){if(_&&S!==_.G.visible){_.G.visible=S;for(let C of r.lands)C.visible=!S;r.noland=S,S?(v=r.h,r.h=_.h):r.h=v}},begin(){},draw(S){if(!_)return;f.begin(),T.begin(),_.begin(S);let C=(E,O,U,F)=>{if(E==="barge")for(let k of[-19,-5,8])f.put("tiger",u.set(0,3.5,k).applyQuaternion(U).add(O),U,S,F,1.35)};for(let E of g.cars)E.state==="fly"&&(T.put(E.k,E.p,E.q,S,E),C(E.k,E.p,E.q,E),_.wake(E.p,o,un[E.k].h[0],un[E.k].h[2],1));for(let E of g.wrecks){if(E.t>E.len){_.wake(E.p,o,un[E.k].h[0]*2.4,un[E.k].h[2]*.5,Pe(1-(E.t-E.len)/25)*-1);continue}let O=E.t/E.len,U=O*O,F=un[E.k];c.set(E.nose*U*(F.h[2]>40?.34:.6),0,E.roll*Math.min(1,O*1.4)*.8),p.setFromEuler(c),h.copy(E.p),h.y-=U*(F.h[1]*.9+F.h[2]*.5);let k=p.premultiply(E.q);T.put(E.k,h,k,S,{soot:Pe(.5+O)}),C(E.k,h,k,{soot:1}),_.wake(E.p,o,F.h[0]*(1+O),F.h[2],(1-O)*.8)}_.end()},last(){f?.end(),T?.end()},hide(){g.show(!1),f&&(f.begin(),f.end()),T&&(T.begin(),T.end())}}});let m=(S,C=1)=>{for(let E=0;E<4;E++)n.puff(u.set(S.x+ie(-3,3)*C,.5,S.z+ie(-3,3)*C),J(ie(-4,4)*C,ie(12,30)*C,ie(-4,4)*C),2.4*C,ie(9,15)*C,ie(1,1.9),{c:[.75,.8,.84],a:.75,drag:1.5})};return g}function vv(i,e){let t=new Fn;t.visible=!1,i.add(t);let n=b=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${b},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`,s=[0,0,0],r=[],a=72,l=[40,120,350,1e3,3e3,9e3,27e3,85e3];for(let b of l)for(let v=0;v<a;v++){let y=v/a*6.28318;s.push(Math.cos(y)*b,0,Math.sin(y)*b)}for(let b=0;b<a;b++)r.push(0,1+(b+1)%a,1+b);for(let b=0;b<l.length-1;b++)for(let v=0;v<a;v++){let y=1+b*a+v,M=1+b*a+(v+1)%a;r.push(y,M,y+a,M,M+a,y+a)}let u=new Wt;u.setAttribute("position",new gt(s,3)),u.setIndex(r);let h=new ft(u,kt("","vP=vec3(position.x,-uO.y,position.z);",`vec2 w=vP.xz+uO.xz; float d=length(vP), t=uT; vec3 v=vP/d; float f1=smoothstep(2600.,300.,d), f2=smoothstep(700.,60.,d); float n0=ns(vec3(w*.0042,t*.03)), n1=ns(vec3(w*.021+vec2(t*.10,0.),t*.12)); vec2 s=vec2(0.); float ph=n1*5.; s+=vec2(.94,.34)*cos(dot(w,vec2(.94,.34))*.085+t*.95+ph)*.075; s+=vec2(.62,-.78)*cos(dot(w,vec2(.62,-.78))*.13+t*1.2+ph*1.4)*.06; s+=vec2(.99,-.1)*cos(dot(w,vec2(.99,-.1))*.29+t*1.8+ph*2.)*.055*f1; s+=vec2(.3,.95)*cos(dot(w,vec2(.3,.95))*.47+t*2.3+ph*2.6)*.05*f1; ${cs?"s+=(vec2(ns(vec3(w*.8+t*.6,1.)),ns(vec3(w*.8-t*.5,7.)))-.5)*.34*f2; s+=(vec2(ns(vec3(w*.24+t*.3,3.)),ns(vec3(w*.24-t*.25,5.)))-.5)*.22*f1;":"s+=(vec2(n1,ns(vec3(w*.33-t*.3,5.)))-.5)*.26*f1;"} s*=.65+.7*n0; vec3 n=normalize(vec3(-s.x,1.,-s.y)); float nv=max(.02,-dot(n,v)), rough=mix(.30,.12,f1); float F=.02+.98*pow(1.-nv,5.)*(1.-rough*.9); vec3 r=reflect(v,n); r.y=abs(r.y)+.02; vec3 deep=mix(vec3(.010,.050,.075),vec3(.018,.095,.105),n0)*1.25+vec3(.0,.05,.05)*max(0.,s.x*2.+.1)*f1; c=mix(deep,sky(normalize(r)),clamp(F,0.,1.)); float gl=max(dot(normalize(r),uSun),0.); c+=vec3(5.,4.3,3.2)*(pow(gl,mix(70.,420.,f1))*mix(.35,1.5,f1)); vec2 cw=vec2(dot(w,vec2(.94,.34)),dot(w,vec2(-.34,.94))); float cap=smoothstep(.66,1.0,ns(vec3(cw*vec2(.16,.045)+t*.09,t*.2)))*smoothstep(3000.,400.,d); if(cap>.01){ /* torn into strands: turned and bent, so no squares show */ vec2 e=cw*vec2(.42,.17)+vec2(n1,n0)*4.+s*5.; float k1=ns(vec3(e,t*.35)), k2=ns(vec3(mat2(.80,.60,-.60,.80)*e*2.3+k1*.8,t*.5)), k3=ns(vec3(mat2(.36,.93,-.93,.36)*e*5.1+k2*.7,t*.7)); float web=1.-abs(k1*.5+k2*.32+k3*.18-.5)*8.; cap*=mix(.35,smoothstep(0.,1.,web),smoothstep(900.,250.,d)); } c=mix(c,vec3(1.05,1.1,1.15),min(cap*.9,.6)); c=air(c,vP);`,{vend:n("1.0006")}));h.frustumCulled=!1,h.renderOrder=-5,t.add(h);let p=Hc.clone().addScaledVector(jn,aa+90),c=(b,v)=>{let y=(U,F)=>{let k=Math.sin(U*127.1+F*311.7)*43758.5453;return k-Math.floor(k)},M=Math.floor(b),m=Math.floor(v),S=b-M,C=v-m,E=S*S*(3-2*S),O=C*C*(3-2*C);return mt(mt(y(M,m),y(M+1,m),E),mt(y(M,m+1),y(M+1,m+1),E),O)},o=(b,v,y)=>{let M=Pe((y-b)/(v-b));return M*M*(3-2*M)},_=(b,v)=>{let y=(c(b*.0011+5,1)-.5)*520*o(250,1500,Math.abs(b)),M=v+y,m=o(500,1500,Math.abs(b));if(M<-60)return-8;let S=-2+o(-60,110,M)*6,C=o(mt(110,25,m),mt(420,70,m),M)*(16+34*m+c(b*.0016,v*.0016)*38);return S+C+o(300,2600,M)*c(b*7e-4+3,v*7e-4)*110},f=(b,v)=>{let y=b-p.x,M=v-p.z,m=y*jn.x+M*jn.z;return m<-400?0:Math.max(0,_(y*ra.x+M*ra.z,m))};{let b=[],v=[],y=[],M=[];for(let U=0;U<=46;U++)for(let F=0;F<=150;F++){let k=F/150*2-1,Z=(k*.25+k*k*k*.75)*16e3,de=U/46,I=-380+de*900+de*de*de*9e3,Y=_(Z,I);b.push(p.x+ra.x*Z+jn.x*I,Y,p.z+ra.z*Z+jn.z*I),v.push(.5+Z/12288*.96,.5+(I-4e3)/12288*.96),y.push(Z,I)}for(let U=0;U<46;U++)for(let F=0;F<150;F++){let k=U*151+F;M.push(k,k+1,k+150+1,k+1,k+150+2,k+150+1)}let C=new Wt;C.setAttribute("position",new gt(b,3)),C.setAttribute("uv",new gt(v,2)),C.setAttribute("k",new gt(y,2)),C.setIndex(M),C.computeVertexNormals();let E=e.lands[0].material.uniforms.uA.value,O=new ft(C,kt("varying vec2 vU,vK; varying vec3 vN;","vP=position-uO; vU=uv; vK=k; vN=normal;","vec3 w=vP+uO, n=normalize(vN); float d=length(vP), n1=ns(vec3(w.xz*.02,1.)), n2=ns(vec3(w.xz*.21,3.)); vec2 uu=abs(fract(vU*.5)*2.-1.); vec3 t=texture2D(uA,uu).rgb*vec3(1.,1.02,.95)*(.85+.3*n2); float y=w.y; vec3 sand=mix(vec3(.55,.46,.31),vec3(.66,.57,.41),n2)*(.85+.25*n1); sand*=mix(.55,1.,smoothstep(.2,2.2,y+n2)); t=mix(sand,t,smoothstep(4.5,8.,y+n1*3.)); t=mix(t,mix(vec3(.62,.60,.52),vec3(.42,.38,.29),n2),smoothstep(.86,.62,n.y)*.9); float nl=max(dot(n,uSun),0.); c=t*(vec3(.34,.42,.58)+SC*nl*.75); float surf=smoothstep(1.5,.0,abs(y-.4-.8*sin(uT*.5+n1*9.)))*smoothstep(.35,.6,n2+.2); c=mix(c,vec3(1.1,1.15,1.2),surf*.8); c=air(c,vP);",{side:Xt,vdef:"attribute vec2 k;",def:"uniform sampler2D uA;",u:{uA:{value:E}}}));O.frustumCulled=!1,O.renderOrder=-5.2,t.add(O)}let T=48,g=gi(T,{iA:4,iB:4}),d=new ft(g.g,kt("varying vec2 vU; varying vec4 vB;","float W=iB.x*2.+iB.y*1.15, L=iB.y*3.6; vec2 q=vec2(position.x*2.*W,(position.y+.5)*L-iB.y*1.06); float s=sin(iA.w),k=cos(iA.w); vP=vec3(iA.x+q.x*k+q.y*s,.25,iA.z-q.x*s+q.y*k)-uO; vU=q; vB=iB;","float hx=vB.x, hz=vB.y, a=abs(vB.z), z=vU.y, x=abs(vU.x); vec3 w=vP+uO; float n=ns(vec3(w.xz*.22,uT*.5)), n2=ns(vec3(mat2(.80,.60,-.60,.80)*w.xz*.62+n*.8,uT*.9)); n2=n2*.65+.35*ns(vec3(mat2(.36,.93,-.93,.36)*w.xz*1.7+n2*.7,uT*1.3)); float f=0.; if(vB.z>0.){ float back=z+hz, arm=hx*.55+back*.30, wd=1.6+back*.05; f=smoothstep(wd*2.2,0.,abs(x-arm))*smoothstep(hz*3.6,hz*.2,back)*step(0.,back)*.95; float st=smoothstep(hx*(1.+max(0.,z-hz)*.012),hx*.3,x)*smoothstep(hz*.85,hz*1.02,z)*smoothstep(hz*2.5,hz*1.,z); f=max(f,st); f=max(f,smoothstep(hx*1.35,hx*.9,x)*step(-hz,z)*step(z,hz)*.55); } else { float r=length(vec2(vU.x/hx,(z)/hz)); f=smoothstep(1.,.2,r)*.8; } al=clamp(f*(.35+1.1*smoothstep(.3,.7,n*.6+n2*.4)),0.,1.)*a*.9; if(al<.01) discard; c=vec3(1.05,1.12,1.18); c=air(c,vP);",{blend:bn,vdef:"attribute vec4 iA,iB;",side:Xt,vend:n(".9995")}));d.frustumCulled=!1,d.renderOrder=-4.9,t.add(d);let x=0;return{G:t,h:f,begin(){x=0},wake(b,v,y,M,m){x>=T||(g.iA.setXYZW(x,b.x,0,b.z,v),g.iB.setXYZW(x++,y,M,m,0))},end(){g.g.instanceCount=x,g.iA.needsUpdate=g.iB.needsUpdate=!0}}}var xv=i=>!i.car&&!i.big,yv=[{id:"jeep",n:3,name:"\u05D2\u05F3\u05D9\u05E4\u05D9\u05DD",t:"\u05DC\u05EA\u05E4\u05D5\u05E1 3 \u05D2\u05F3\u05D9\u05E4\u05D9\u05DD!",is:i=>i.k==="jeep"},{id:"truck",n:3,name:"\u05DE\u05E9\u05D0\u05D9\u05D5\u05EA",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05DE\u05E9\u05D0\u05D9\u05D5\u05EA!",is:i=>i.k==="truck"},{id:"panz",n:3,name:"\u05D8\u05E0\u05E7\u05D9\u05DD",t:"\u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 3 \u05D8\u05E0\u05E7\u05D9\u05DD!",is:i=>i.k==="panz"},{id:"rail",n:3,name:"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05E9\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA!",is:i=>i.car&&!i.ground&&!i.site},{id:"fight",n:2,name:"\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1",t:"\u05E7\u05E8\u05D1 \u05D0\u05D5\u05D5\u05D9\u05E8! \u05DC\u05D4\u05E4\u05D9\u05DC 2 \u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1!",is:xv,air:1},{id:"bomb",n:2,name:"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",t:"\u05DC\u05D4\u05E4\u05D9\u05DC 2 \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD!",is:i=>i.big&&!i.car,air:2}],dl={time:12,hit:2};function ld({G:i,me:e,on:t,after:n,call:s}){let r=J(),a="",l=0,u=0,h=0,p=g=>g.state!=="gone"&&g.state!=="fall",c=g=>!!i.order&&i.order.is(g),o=()=>{i.power=1,i.heavy=dl.time,i.heat=0,i.jam=0,t.shout("\u05D0\u05E9 \u05DB\u05D1\u05D3\u05D4!",1.6,"#ffe28a"),Oe.power(!0),Oe.say("heavy",!0),t.pulse(1,220)},_=g=>{i.heavy>0||i.mode!=="fly"||(i.power=Pe((i.power||0)+g),i.power>=.999&&n(.9,()=>{!(i.heavy>0)&&i.mode==="fly"&&!i.falling&&o()}))},f=()=>{let g=b=>i.foes.filter(v=>p(v)&&b.is(v)&&v.p.distanceTo(e.p)<2600).length,d=yv.filter(b=>b.id!==a&&(b.air||g(b)>=b.n)),x=d[Math.floor(Math.random()*d.length)];if(!x){l=3;return}a=x.id,u=0,i.order=x,i.got=0,h=6,x.air&&s(x.air),t.shout(x.t,2.6,"#7dffb0"),Oe.say("o_"+x.id,!0)},T=()=>{i.order=null,i.orders++,i.score+=2500,l=7,n(.8,()=>{t.shout("\u05D4\u05E4\u05E7\u05D5\u05D3\u05D4 \u05D1\u05D5\u05E6\u05E2\u05D4!",1.7,"#7dffb0"),Oe.say(i.orders%2?"o_done1":"o_done2",!0)}),i.power=0,n(2.6,()=>{i.free&&i.mode==="fly"&&!(i.heavy>0)&&o()})};return{want:c,charge:_,start(){Object.assign(i,{power:0,heavy:0,order:null,got:0,orders:0,top:0,dodged:-9}),l=9,u=0,a=""},count(){for(let g of i.foes)if(!g.told&&!p(g)&&g.wound>=1){if(g.told=!0,i.top=Math.max(i.top,i.run||1),c(g)&&(u=0,++i.got>=i.order.n)){T();continue}_(g.ground||g.extra?.1:g.big?.17:.25)}},dodge(){i.t-i.dodged<2||(i.dodged=i.t,i.score+=200,_(.15),t.shout("\u05D4\u05EA\u05D7\u05DE\u05E7\u05EA!",1,"#a9dcff"))},update(g,d){i.heavy>0&&(i.heavy-=g,i.power=Pe(i.heavy/dl.time),i.heat=0,i.heavy<=0&&(i.heavy=i.power=0,Oe.power(!1))),!(!i.free||!d)&&(i.order?(i.order.air&&(h-=g)<0&&(h=3,i.foes.some(x=>p(x)&&c(x)&&x.p.distanceTo(e.p)<2300)||s(i.order.air)),(u+=g)>75&&(i.order=null,l=0)):(l-=g)<0&&f())}}}var hn=J(0,1,0),gr=Math.PI/180,Gc=2250,Us=18370,fl=J(12442,0,13517).normalize(),$t=fl.clone(),xi=J(),Fs=new Ct,cd=830,Os=i=>{$t.copy(i),xi.crossVectors($t,hn).normalize(),Fs.setFromAxisAngle(hn,Math.atan2(-$t.x,-$t.z))};Os(fl);var oa=[{name:"\u05E7\u05DC",duel:[4,2],n:6,more:6,waves:4,pair:1,aim:3.4,hurt:.55,lives:4,help:5,need:[44,12],slow:66,cars:"LFBTPBBFPTBPBT",rail:15,ships:11,sea:10,tough:.75},{name:"\u05E8\u05D2\u05D9\u05DC",duel:[5,2],n:8,more:8,waves:4,pair:2,aim:2.5,hurt:.9,lives:3,help:4,need:[58,16],slow:72,cars:"LFBTPBFPBTBPBFBTP",rail:17,ships:15,sea:12,tough:1},{name:"\u05E7\u05E9\u05D4",duel:[6,3],n:9,more:9,waves:5,pair:2,aim:2.1,hurt:1,lives:3,help:2.8,need:[76,21],slow:77,cars:"LFBTPBFPBTPFBBTPFBTB",rail:20,ships:20,sea:14,tough:1.25}],_v=[[0,0,0],[-68,-6,58],[68,10,64],[-140,20,125],[140,-10,118],[-205,14,190],[205,2,184],[-72,40,180],[72,-26,188]];function ud(i,e,t,n){let s=J(),r=J(),a=J(),l=J(),u=new Ct,h=new Ct,p=new bt,c={p:J(),q:Fs.clone(),v:130,vel:J(),roll:0,pit:0,yaw:0,thr:.75,pull:1,bank:0},o={mission:1,mode:"menu",kind:"p51",level:1,t:0,hull:100,heat:0,jam:0,rockets:6,lives:3,kills:0,down:0,left:0,togo:Us,foes:[],score:0,shots:0,hits:0,mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,calm:0},_=!1,f=0,T=0,g=!1,d=0,x=0,b=0,v=[],y=[],M=[],m=[],S=[],C=0,E=0,O=0,U=0,F=0,k=J(),Z=[],de,I,Y=0,ee=0,V=null,re=()=>o.mission>1,Ie=()=>oa[o.free?0:o.level],st=()=>vt[o.kind],fe=(w,ne)=>Z.push([w,ne]),L=(w,ne)=>ne.set(0,0,-1).applyQuaternion(w),X=()=>{v=[],y=[],o.stopped=!1,m=[],S.length=0,Z=[],t.clear(),V=null,o.tips=null,o.slow=0,o.run=0,o.lastKill=-99,o.lever=0,o.tanks=0,o.duel=0,f=0,g=!1,jt.start(),Object.assign(o,{falling:0,rest:4,foes:[],mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,heat:0,jam:0})},D=(w=1e3)=>{let ne=re()&&o.mode!=="menu";if(ne)o.free||Os(Ee.dir(s)),k.copy((Ee.nearest(c.p)?.f||Ee.head).p),at()?c.p.copy(k.copy(Ee===ct?ps:Ee.head.p)).setY(i.h(k.x,k.z)).addScaledVector($t,-900).addScaledVector(xi,-330).addScaledVector(hn,210):c.p.copy(k).addScaledVector($t,-760).addScaledVector(xi,-430).addScaledVector(hn,175);else{let _e=w<=1e3;c.p.copy(k).addScaledVector($t,_e?-470:-w).addScaledVector(hn,_e?-62:95)}c.q.copy(Fs),!ne&&w<=1e3&&c.q.multiply(u.setFromAxisAngle(s.set(1,0,0),.1)),ne&&(p.lookAt(c.p,s.copy(k).add(J(0,30,0)),hn),c.q.setFromRotationMatrix(p)),c.v=150,c.roll=c.pit=c.yaw=0,o.hull=st().hull,o.rockets=st().rockets,o.heat=0,o.calm=3,V&&(t.drop(V),V=null)},P=w=>{let ne=w>2&&w<7?"ju":"he",_e=_v[w];return{k:ne,big:!0,slot:_e,p:J(),v:J(),q:Fs.clone(),qi:new Ct,hp:{body:120,e0:27,e1:27,w0:62,w1:62},dead:[!1,!1],burn:[0,0],soot:0,flash:0,broken:0,seed:ie(0,9),gun:ie(1,4),trails:[null,null],state:"fly"}},B=(w,ne)=>({k:w,big:!1,p:J().copy(c.p).setY(Math.max(c.p.y,i.h(c.p.x,c.p.z)+260)).addScaledVector($t,1500+ne*120).addScaledVector(xi,(ne?1:-1)*190).addScaledVector(hn,130),v:$t.clone().multiplyScalar(-1),sp:150,q:new Ct().setFromAxisAngle(hn,Math.atan2($t.x,$t.z)),qi:new Ct,hp:{body:vt[w].hp,wing:20},dead:[!1],burn:[0],soot:0,flash:0,broken:0,seed:ie(0,9),gun:0,trails:[null],state:"come",st:0,side:ne?1:-1,bank:0}),te=()=>{if(X(),o.free=o.mission===9,Lt(),Ve.R?.show(re()&&!Je()&&o.mission!==4),at()&&Ee.show(!0),o.free)return pe();if(re())return G();Os(fl),Ee.hide(),U=0,F=6,de=I=!1,ee=0,k.copy($i).addScaledVector($t,-Us).setY(Gc),Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,togo:Us,lives:Ie().lives,won:!1,planes:1}),o.foes=Array.from({length:Ie().n},(w,ne)=>P(ne)),o.left=o.all=Ie().n+Ie().more,x=Ie().more,b=3.2,D(),ge(),xe.n=0,fe(1.2,()=>{Oe.say("start",!0),n.shout("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05EA \u05DB\u05D5\u05DC\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D2\u05E9\u05E8!",3.6)})},G=()=>{U=0,F=24,Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:Ie().lives,won:!1,planes:1}),o.foes=[...Ee.start()],o.left=o.all=o.foes.filter(w=>!w.extra).length,D(),o.calm=5,ge(),xe.n=0,fe(1.2,()=>{if(at()){Oe.say(Ee===ct?"p_start":"s_start",!0),n.shout(Ee===ct?"\u05D4\u05DE\u05E4\u05E2\u05DC \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05EA \u05DB\u05D5\u05DC\u05D5!":"\u05D4\u05E6\u05D9 \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05D8\u05D1\u05D9\u05E2 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D7\u05D5\u05E3!",3.6);return}Oe.say("t_start",!0),n.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05D5\u05EA\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05EA\u05D7\u05E0\u05D4!",3.6),Oe.whistle?.(s.copy(Ee.head.p).sub(c.p))})},H=J(),ce=0,j=0,pe=()=>{F=14,U=0,Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:0,won:!1,planes:1,togo:0,left:0,all:0}),Ee.start(),Os(Ee.dir(s)),o.foes=[...Ee.cars],D(),xt.start(),ce=5,j=0,ge(),xe.n=0,fe(1.2,()=>{Oe.say("f_start",!0),n.shout("\u05D4\u05DB\u05D5\u05DC \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",3.6,"#7dffb0"),Oe.whistle?.(s.copy(Ee.head.p).sub(c.p))})},Me=w=>w.state!=="gone"&&w.state!=="fall",ae=(w,ne)=>{Ee.update(w,ne),xt.update(w,ne);let _e=Ee.cars.some(Q=>Q.state==="fly"),rt=Ee.head;(!_e||o.togo<=5||rt.state==="gone"&&o.t-Ee.halt>50&&rt.p.distanceTo(c.p)>1500)&&(j+=w)>(_e?.1:14)&&(j=0,o.foes=o.foes.filter(Q=>!Ee.cars.includes(Q)),o.foes.push(...Ee.start(!1)),Oe.whistle?.(s.copy(Ee.head.p).sub(c.p)),n.shout("\u05E8\u05DB\u05D1\u05EA \u05D7\u05D3\u05E9\u05D4 \u05D9\u05E6\u05D0\u05D4 \u05DC\u05D3\u05E8\u05DA",1.8,"#ffd45e"));let Et=o.foes.filter(Q=>Q.big&&!Q.car&&Me(Q));if(Et.length){if(k.addScaledVector($t,62*w),k.distanceTo(c.p)>6500)for(let Q of Et)Q.state="gone",Q.trails.forEach(je=>t.drop(je));ce=22}else if((ce-=w)<0&&ne){_&&(s.copy(L(c.q,r)).setY(0),s.lengthSq()>.05&&Os(s.normalize().clone())),k.copy(c.p).addScaledVector($t,_?1e3:1500).addScaledVector(xi,ie(-200,200)).setY(i.h(c.p.x,c.p.z)+(_?380:520)),_=!1;for(let Q of[0,1,2]){let je=P(Q);o.foes.push(je),ht(je,.01)}n.shout("\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DE\u05E2\u05DC\u05D9\u05DA!",1.6,"#ffd45e")}if(!o.foes.filter(Q=>!Q.big&&!Q.car&&Me(Q)).length&&ne&&(F-=w)<0){for(let Q=0;Q<2;Q++)o.foes.push(B(Q?"bf":"fw",Q));F=16,n.shout("\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1! \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E8\u05D3\u05D5\u05E3 \u05D0\u05D7\u05E8\u05D9\u05D4\u05DD",1.8,"#ff9a7a")}o.foes=o.foes.filter(Q=>Q.state!=="gone"||Ee.cars.includes(Q))},Re=()=>{X(),o.free=!1,Ve.R?.show(!1),Ee.hide(),Ee=Ve,xt.hide(),Os(fl),k.copy($i).addScaledVector($t,-Us).setY(Gc),o.mode="menu",D(1500)},Xe=()=>{let w=["kill1","kill2","kill3"][ee++%3];Oe.say(w)},We=(w,ne)=>{if(!(w.state==="fall"||w.state==="gone")){if(w.how=ne,o.down+=w.big?1:0,o.kills++,o.run=o.t-(o.lastKill??-99)<11?(o.run||1)+1:1,o.lastKill=o.t,o.score+=(w.big?1e3:600)*o.run,Oe.down(),o.left===1&&w.big&&!o.free?o.slow=1.5:w.p.distanceTo(c.p)<420&&ne!=="fall"&&(o.slow=Math.max(o.slow||0,.5)),o.free?(n.shout(w.big?"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC!":"\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.8,"#ffd45e"),w.big?Xe():Oe.say("fighter")):w.big?(o.left--,n.shout(o.left?`\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC! \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.left}`:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5!",2.2,"#ffd45e"),o.left===1?Oe.say("last",!0):o.left&&(ne==="wing"?Oe.say("wing"):Xe())):(n.shout("\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.6,"#ffd45e"),Oe.say("fighter")),o.run>1&&(o.left||o.free)&&fe(.75,()=>n.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][o.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.3,"#ff8a4a")),n.pulse(.7,120),ne==="blow"){t.boom(w.p,w.v2||w.v,w.big?3.3:1.6),Oe.boom(s.copy(w.p).sub(c.p),w.big?1.5:1),Ke(w.p,w.big?260:140);for(let _e of[1,2])m.push(et(w,_e,w.big?40:28));if(w.state="gone",w.big)for(let _e of o.foes)_e!==w&&_e.big&&_e.state==="fly"&&_e.p.distanceTo(w.p)<62&&dt(_e,"body",16,_e.p);w.trails.forEach(_e=>t.drop(_e));return}if(w.state="fall",w.ft=0,w.big)for(let _e=0,rt=2+Math.floor(ie(0,3));_e<rt;_e++)fe(.7+_e*.55+ie(0,.4),()=>{w.state==="fall"&&t.jump(l.set(0,-1.5,1).applyQuaternion(w.q).add(w.p),w.vel)});if(w.spin=J(ie(-.25,-.12),ie(-.2,.2),ie(.3,.9)*(Math.random()<.5?-1:1)),ne==="wing"){let _e=w.broken===1?1:2;m.push(et(w,_e,9)),w.spin.z=(_e===1?1:-1)*ie(2.2,3.4),w.spin.x=-.35,t.boom(a.set((_e===1?-1:1)*vt[w.k].span*.45,0,vt[w.k].eng[0][2]+2).applyQuaternion(w.q).add(w.p),w.v2||w.v,.75),Oe.boom(s.copy(w.p).sub(c.p),.9)}w.vel=(w.v2||w.v).clone(),w.trails[0]||(w.trails[0]=t.trail({w0:w.big?2.4:1.1,w1:w.big?26:13,life:13,a:.85}))}},et=(w,ne,_e)=>({k:w.k,p:w.p.clone(),q:w.q.clone(),v:(w.v2||w.v).clone().multiplyScalar(.75).add(J((ne===1?-1:1)*_e,ie(4,12),0).applyQuaternion(w.q)),a:J().randomDirection(),w:ie(2,5),only:ne,t:9}),Ke=(w,ne)=>{let _e=Pe(1-w.distanceTo(c.p)/ne);o.shake=Math.max(o.shake,_e),o.flash=Math.max(o.flash,_e*1.4),_e>.1&&n.pulse(_e,200)},dt=(w,ne,_e,rt)=>{if(w.car)return(w.ground?xt:Ee).hurt(w,_e,rt);if(w.flash=.5,w.state==="fall"){w.extra=(w.extra||0)+_e,w.extra>(w.big?22:8)&&w.ft>.5&&(t.boom(w.p,w.vel,w.big?1.8:1),Oe.boom(s.copy(w.p).sub(c.p),1.2),Ke(w.p,200),o.score+=200,w.trails.forEach(Ce=>t.drop(Ce)),w.state="gone");return}let Et=_e/Ie().need[w.big?0:1];if(w.wound=(w.wound||0)+Et,w.last=ne,w.big){let Ce=ne==="e1"||ne==="w1"?1:ne==="e0"||ne==="w0"||Math.random()<.5?0:1;ne[0]==="e"&&(w.eng=(w.eng||0)+Et),!w.trails[Ce]&&w.wound>.22&&!w.trails[1-Ce]&&(w.trails[Ce]=t.trail({w0:1.2,w1:13,life:7,a:.55,c:[.3,.3,.3]})),!w.burn[0]&&!w.burn[1]&&(w.eng>.22||w.wound>.55)&&(w.dead[Ce]=!0,w.burn[Ce]=.01,w.soot=1,o.score+=150,t.boom(a.set(...vt[w.k].eng[Ce]).applyQuaternion(w.q).add(w.p),w.v2,.42),Oe.boom(s.copy(w.p).sub(c.p),.55),t.drop(w.trails[Ce]),w.trails[Ce]=t.trail({w0:1.8,w1:20,life:10,a:.85}))}else!w.trails[0]&&w.wound>.3&&(w.trails[0]=t.trail({w0:.5,w1:6,life:5,a:.6,c:[.2,.2,.2]}),w.soot=.5);w.wound>=1&&q(w)},q=w=>{let ne=w.last||"body";ne[0]==="w"||Math.random()<.2?(w.broken=ne==="w0"?1:ne==="w1"?2:Math.random()<.5?1:2,We(w,"wing")):We(w,ne==="body"&&Math.random()<.65?"blow":"fall")},It=(w,ne,_e,rt)=>{s.copy(ne).sub(w.p);let Et=vt[w.k].span+4+rt;r.copy(_e).sub(ne);let Ce=r.length(),Q=Pe(-s.dot(r)/(Ce*Ce));if(a.copy(s).addScaledVector(r,Q).lengthSq()>Et*Et)return null;s.applyQuaternion(w.qi),r.applyQuaternion(w.qi);let je=null,Ze=2;for(let St of vt[w.k].hits){let Mt=0,ut=1;for(let on=0;on<3;on++){let Kt=s.getComponent(on)-St[on],gn=r.getComponent(on),Dn=St[on+3]+rt;if(Math.abs(gn)<1e-6){Math.abs(Kt)>Dn&&(Mt=9);continue}let li=(-Dn-Kt)/gn,Qt=(Dn-Kt)/gn;li>Qt&&([li,Qt]=[Qt,li]),Mt=Math.max(Mt,li),ut=Math.min(ut,Qt)}Mt<=ut&&Mt<Ze&&!(St[6]==="w0"&&w.broken===1)&&!(St[6]==="w1"&&w.broken===2)&&(Ze=Mt,je=St[6])}return je&&[je,Ze]},pt=(w,ne,_e="")=>{o.free||o.calm>0||o.mode!=="fly"||o.falling||o.immune||(o.hull-=w*Ie().hurt,(o.by??={})[_e]=(o.by[_e]||0)+w*Ie().hurt,o.hurt=1,o.from=ne,o.shake=Math.max(o.shake,.28),Oe.clang(.6+w*.1),n.pulse(.8,70),Math.random()<.35&&n.hole(),o.hull<st().hull*.35&&!o.warned?(o.warned=!0,Oe.say("smoke",!0),n.shout("\u05D4\u05DE\u05D8\u05D5\u05E1 \u05E2\u05E9\u05DF! \u05DC\u05D4\u05EA\u05E8\u05D7\u05E7 \u05E8\u05D2\u05E2",2,"#ff9a7a")):o.hull<st().hull*.8&&!o.told&&(o.told=!0,Oe.say(re()?"t_hurt":"hurt")),o.hull<=0&&Ut())},Ut=()=>{o.falling=.01,Oe.say("down",!0),n.shout("\u05E0\u05E4\u05D2\u05E2\u05EA!",2,"#ff8a6a"),t.boom(s.copy(c.p).addScaledVector(L(c.q,r),9).add(J(0,-2,0)),c.vel,.6),Oe.boom(J(0,-2,-9),1.2),o.shake=1},ke=()=>{if(o.falling=0,o.lives--,o.warned=o.told=!1,n.whole(),o.lives<=0){ot(!1,"\u05D0\u05D6\u05DC\u05D5 \u05D4\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD"),o.dark=1,D(1800);return}D(850),o.dark=1,o.calm=5,Oe.say("again",!0),n.shout(`\u05DE\u05D8\u05D5\u05E1 \u05D7\u05D3\u05E9. \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.lives}`,2.4)},ot=(w,ne="")=>{if(o.mode==="end"||o.closing)return;o.closing=!0,o.won=w,o.why=ne;let _e=()=>{o.closing=!1,o.mode="end",w&&(o.score+=Math.round(o.togo/1e3)*250+o.lives*500);let rt="air-best-"+["","","t","p","s"][o.mission]+o.level;o.stars=w?[!0,o.lives>=Ie().lives,o.top>=3]:[!1,!1,!1];{let Et="air-star-"+o.mission+o.level,Ce=o.stars.filter(Boolean).length;Ce>+(localStorage.getItem(Et)||0)&&localStorage.setItem(Et,Ce)}o.best=+(localStorage.getItem(rt)||0),o.record=o.score>o.best,o.record&&localStorage.setItem(rt,o.best=o.score),n.end()};w?(Oe.say(["","win","t_win","p_win","s_win"][o.mission],!0),fe(5,_e)):fe(ne?1.2:7,_e)},Qe=()=>{o.bombed=!0,Oe.say("lose",!0),n.shout("\u05D4\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8",3,"#ff9a7a");let w=o.left;for(let ne=0;ne<4+w*3;ne++)fe(2.2+ne*.28+ie(0,.2),()=>{let _e=$i.clone().add(J(ie(-190,190),0,ie(-190,190)));_e.y=i.h(_e.x,_e.z)+6,t.boom(_e,J(),3.4),Oe.boom(s.copy(_e).sub(c.p),1.6),ne%3===0&&S.push({p:_e,t:50,n:0,k:2.4})});ot(!1)},ht=(w,ne)=>{let _e=w.slot,rt=o.t*.5+w.seed;r.copy(k).addScaledVector(xi,_e[0]+Math.sin(rt*.9)*2.5).addScaledVector(hn,_e[1]+Math.sin(rt*1.3)*2).addScaledVector($t,-_e[2]),w.v2===void 0&&(w.p.copy(r),w.v2=J(),w.lag=0);let Et=(w.burn[0]>0)+(w.burn[1]>0);if(w.lag+=Et*ne*5,r.addScaledVector($t,-w.lag).addScaledVector(hn,-w.lag*.5),w.v2.copy(r).sub(w.p).divideScalar(Math.max(ne,.001)).clampLength(0,130),w.p.copy(r),u.setFromAxisAngle(s.set(0,0,1),Math.sin(rt*.7)*.035+(w.burn[0]>0?.13:0)-(w.burn[1]>0?.13:0)),w.q.copy(Fs).multiply(u),w.qi.copy(w.q).invert(),w.trails.forEach((Q,je)=>{Q&&!w.burn[je]&&t.lay(Q,a.set(...vt[w.k].eng[je]).applyQuaternion(w.q).add(w.p))}),w.burn.forEach((Q,je)=>{if(!Q||w.state!=="fly")return;w.burn[je]+=ne;let Ze=vt[w.k].eng[je];a.set(...Ze).applyQuaternion(w.q).add(w.p),A(a,w.v2,4.4,ne),A(r.copy(a).addScaledVector(w.v2,-.06),w.v2,5.6,ne),t.lay(w.trails[je],a),w.wound+=ne*.06,w.wound>=1&&w.state==="fly"&&(w.last=je?"w1":"w0",q(w))}),w.state!=="fly"||o.mode!=="fly"||o.falling)return;let Ce=w.p.distanceTo(c.p);if(w.gun-=ne,w.flash>0&&(w.gun=Math.max(w.gun,2.2),w.burst=0),w.gun<0&&Ce<430&&(w.burst||o.guns<(o.level>1?2:1)&&o.rest<0)){o.guns++,w.burst=w.burst||Math.round(ie(5,9)),w.gun=.1,--w.burst<=0&&(w.burst=0,w.gun=ie(4,8),o.rest=[2.6,1.7,.9][o.level]);let Q=c.p.y>w.p.y,je=vt[w.k].guns[Q?0:1];a.set(...je).applyQuaternion(w.q).add(w.p),N(a,w.v2,720,Ie().aim*1.7,.4)}},N=(w,ne,_e,rt,Et,Ce="gunner")=>{let Q=w.distanceTo(c.p),je=Q/_e;r.copy(c.p).addScaledVector(c.vel,je).addScaledVector(ne,-je).sub(w).normalize();let Ze=rt*gr*mt(1,.62,Pe(o.t/200));r.add(l.randomDirection().multiplyScalar(Ze*Math.sqrt(Math.random()))).normalize(),v.push({p:w.clone(),o:w.clone(),v:r.clone().multiplyScalar(_e).add(ne),t:1.15,foe:!0,dmg:Et,by:Ce}),t.glow(w,2.2,[1,.75,.4],.7,.05)},A=(w,ne,_e,rt)=>{Math.random()<rt*34&&t.puff(w,s.copy(ne).multiplyScalar(.82),_e*.9,_e*2.6,ie(.22,.4),{kind:1,a:1,drag:.3})},W=J(),Ue=J(),be=J(),oe=(w,ne)=>{w.st+=ne;let _e=Ue.copy(c.p).sub(w.p),rt=_e.length(),Et=L(c.q,be),Ce=W,Q=150,je=.95,Ze=-_e.dot(Et)/Math.max(rt,1);if(w.state==="come"){Ce.copy(_e).addScaledVector(c.vel,rt/700*.4).addScaledVector(hn,rt<420?26:0).addScaledVector(xi,rt<420?w.side*24:0).normalize(),Q=135;let ut=w.v.dot(_e)/rt;if(w.gun-=ne,rt<720&&rt>110&&ut>.985&&w.gun<0&&o.mode==="fly"&&!o.falling){w.gun=.075;for(let on of[-1,1])N(r.set(on*1.8,0,-3).applyQuaternion(w.q).add(w.p).clone(),s.copy(w.v).multiplyScalar(w.sp),780,Ie().aim*1.05,1.1,"fighter")}(rt<120||Ze<0||w.st>16)&&(w.state="over",w.st=0,rt<220&&Oe.pass(s.copy(w.p).sub(c.p)))}else if(w.state==="over"){Ce.copy(c.p).addScaledVector(Et,380).addScaledVector(r.set(1,0,0).applyQuaternion(c.q),w.side*90).addScaledVector(hn,25).sub(w.p);let ut=Ce.length();Ce.divideScalar(ut),Q=c.v+Pe(ut*.2,20,95),je=2.3,Ze>.86&&rt>190&&w.st>1.5&&(w.state="tease",w.st=0),w.st>3&&Ze<-.2&&!o.six&&(o.six=1,Oe.say("six"))}else if(w.state==="tease"){let ut=w.st*1.15+w.seed;Ce.copy(Et).setY(Pe(Et.y,-.35,.35)),Ce.addScaledVector(r.set(1,0,0).applyQuaternion(c.q).setY(0),Math.sin(ut)*(.34+o.level*.08)).addScaledVector(hn,Math.sin(ut*.73)*.26),r.copy(c.p).addScaledVector(Et,175).sub(w.p),Ce.addScaledVector(r,.0022).normalize(),Q=c.v+Pe((175-rt)*.3,-28,60),je=1.05,w.st>11+w.seed*.5&&(w.state="away",w.st=0)}else Ce.copy($t).lerp(Et,.5).addScaledVector(hn,.34).addScaledVector(xi,w.side*.3).normalize(),Q=c.v+85,je=1.1,(rt>1e3||w.st>11)&&(w.state="come",w.st=0);w.p.y-i.h(w.p.x,w.p.z)<(re()?120:350)&&(Ce.y=Math.max(Ce.y,.35),Ce.normalize()),w.sp+=Pe(Q-w.sp,-45*ne,60*ne);let Mt=w.v.angleTo(Ce);if(Mt>1e-4){r.crossVectors(w.v,Ce),r.lengthSq()<1e-8&&r.copy(hn),r.normalize();let ut=Math.min(Mt,je*ne);w.v.applyAxisAngle(r,ut).normalize();let on=r.dot(hn);w.bank=mt(w.bank,Pe(on*Math.min(Mt*3,1.3)*1.15,-1.35,1.35),Zt(ne,3.4))}w.p.addScaledVector(w.v,w.sp*ne),w.v2=(w.v2||J()).copy(w.v).multiplyScalar(w.sp),p.lookAt(J(),w.v,hn),u.setFromRotationMatrix(p).multiply(h.setFromAxisAngle(s.set(0,0,1),w.bank)),w.q.slerp(u,Zt(ne,9)),w.qi.copy(w.q).invert(),w.trails[0]&&t.lay(w.trails[0],a.set(...vt[w.k].eng[0]).applyQuaternion(w.q).add(w.p))},xe={p:J(),v:J(0,0,-1),v2:J(),q:Fs.clone(),sp:130,bank:0,st:0,to:null,gun:0,got:0,n:0,k:"p51"},ge=()=>{xe.k=o.kind==="p51"?"spit":"p51",xe.p.copy(c.p).addScaledVector($t,60).addScaledVector(xi,46),xe.v.copy($t),xe.q.copy(Fs),xe.sp=c.v,xe.to=null,xe.st=0},se=w=>{let ne=xe,_e=L(c.q,be);if(ne.st+=w,ne.to&&(ne.to.state==="gone"||ne.to.state==="fall"||ne.st>13)&&(ne.to=null,ne.st=0),!ne.to&&ne.st>(ne.n?15:9)&&o.mode==="fly"&&!o.closing){let Ze=o.foes.filter(Mt=>!(o.free&&Mt.car)&&Mt.state!=="fall"&&Mt.state!=="gone"&&(!Mt.big||o.left>2||o.free)&&Mt!==o.mark),St=Ze.filter(Mt=>!Mt.big);ne.to=St[0]||Ze[Math.floor(Math.random()*Ze.length)]||null,ne.st=0,ne.n++,ne.to&&n.shout(ne.to.big?"\u05DE\u05E1\u05E4\u05E8 2 \u05EA\u05D5\u05E7\u05E3 \u05DE\u05E4\u05E6\u05D9\u05E5!":"\u05DE\u05E1\u05E4\u05E8 2 \u05E2\u05DC \u05DE\u05D8\u05D5\u05E1 \u05D4\u05E7\u05E8\u05D1!",1.6,"#a9dcff")}let rt,Et=1.15;if(ne.to){let Ze=ne.to,St=Ze.p.distanceTo(ne.p);W.copy(Ze.p).addScaledVector(Ze.v2||Ze.v,St/830).sub(ne.p),Ze.big&&St<190&&W.addScaledVector(hn,100),W.normalize(),rt=Pe((Ze.v2||$t).length()+(St-150)*.3,80,190),St<520&&St>90&&ne.v.dot(W)>.992&&(ne.gun-=w)<0&&(ne.gun=.07,ne.side=-(ne.side||1),v.push({p:r.set(ne.side*2.2,-.4,-2).applyQuaternion(ne.q).add(ne.p).clone(),o:J(),v:W.clone().add(l.randomDirection().multiplyScalar(.012)).normalize().multiplyScalar(830).add(ne.v2),t:1.1,n:ne.n,mate:!0}),ne.n+=2)}else{Ue.copy(c.p).addScaledVector(c.vel,.9).addScaledVector(_e,34).addScaledVector(r.set(1,0,0).applyQuaternion(c.q).setY(0).normalize(),48).addScaledVector(hn,5),W.copy(Ue).sub(ne.p);let Ze=W.length(),St=W.dot(_e);W.addScaledVector(_e,130).normalize(),rt=Pe(c.v+St*.35-c.v*.3,60,230),Et=1.6+Pe(Ze/300),Ze>2600&&ge()}ne.p.y-i.h(ne.p.x,ne.p.z)<(re()?95:260)&&(W.y=Math.max(W.y,.3),W.normalize()),s.copy(ne.p).sub(c.p);let Q=s.length();Q<24&&W.addScaledVector(s.divideScalar(Q||1),1.2).normalize(),ne.sp+=Pe(rt-ne.sp,-40*w,45*w);let je=ne.v.angleTo(W);je>1e-4&&(r.crossVectors(ne.v,W),r.lengthSq()>1e-9&&(r.normalize(),ne.v.applyAxisAngle(r,Math.min(je,Et*w)).normalize(),ne.bank=mt(ne.bank,Pe(r.dot(hn)*Math.min(je*3,1.2),-1.2,1.2),Zt(w,2.6)))),ne.p.addScaledVector(ne.v,ne.sp*w),ne.v2.copy(ne.v).multiplyScalar(ne.sp),p.lookAt(s.set(0,0,0),ne.v,hn),u.setFromRotationMatrix(p).multiply(h.setFromAxisAngle(s.set(0,0,1),ne.bank)),ne.q.slerp(u,Zt(w,7))},He=(w,ne)=>{if(w.ft+=ne,w.vel.y-=9.8*ne*(w.how==="wing"?1:.72),w.vel.multiplyScalar(Math.exp(-ne*.045)),w.p.addScaledVector(w.vel,ne),u.setFromAxisAngle(s.set(0,0,1),w.spin.z*ne),w.q.multiply(u),p.lookAt(J(),w.vel,hn),h.setFromRotationMatrix(p),w.how!=="wing")w.q.slerp(h,ne*.35);else{r.copy(w.vel).normalize();let Ce=L(w.q,s);h.setFromUnitVectors(Ce,r),w.q.premultiply(u.identity().slerp(h,ne*.6))}w.qi.copy(w.q).invert(),w.soot=1;let _e=w.big?4:1.7,rt=vt[w.k].eng[w.broken===2&&vt[w.k].eng[1]?1:0];a.set(...rt).applyQuaternion(w.q).add(w.p),A(a,w.vel,_e,ne),A(a,w.vel,_e,ne),t.lay(w.trails[0],a),w.trails[1]&&t.lay(w.trails[1],r.set(...vt[w.k].eng[1]||rt).applyQuaternion(w.q).add(w.p));let Et=i.h(w.p.x,w.p.z);(w.p.y<Et+3||w.ft>45)&&(w.p.y=Et+4,t.boom(w.p,J(),w.big?3:1.8),Oe.boom(s.copy(w.p).sub(c.p),1.2),S.push({p:w.p.clone(),t:45,n:0,k:w.big?2:1.2}),w.trails.forEach(Ce=>t.drop(Ce)),w.state="gone")},ze=()=>{let w=null,ne=9,_e=L(c.q,a).clone();o.mark=null;for(let rt of o.foes){if(rt.state==="fall"||rt.state==="gone")continue;let Et=vt[rt.k],Ce=rt.big?[[...Et.mid],...(Et.eng||[]).filter((Q,je)=>!rt.dead[je])]:[Et.mid];for(let Q of Ce){let je=l.set(...Q).applyQuaternion(rt.q).add(rt.p),Ze=je.distanceTo(c.p);if(Ze>1300)continue;let St=Ze/cd;r.copy(je).addScaledVector(rt.v2||rt.v,St).addScaledVector(c.vel,-St).sub(c.p);let Mt=r.clone().normalize(),ut=Mt.angleTo(_e),on=ut/gr+Ze*.0012+(Q===Ce[0]&&rt.big?.25:0);ut<14*gr&&on<ne+8&&(!w||on<w.s)&&(w={f:rt,r:Ze,an:ut,s:on,dir:Mt,at:r.clone(),p:je.clone()})}}return w?(o.mark=w.f,o.lead=w):o.lead=null,w},z=(w,ne)=>{let _e=ze(),rt=o.jam>0;if(o.firing=ne.fire&&!rt&&!o.falling,o.heat=o.free?0:Pe(o.heat+(o.firing?w/7.5:-w/3.2)),o.heat>=1&&(o.jam=1.6,n.shout("\u05D4\u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \u05D4\u05EA\u05D7\u05DE\u05DE\u05D5",1.2,"#ffb08a")),o.jam-=w,C-=w,o.firing){for(o.flash=Math.max(o.flash,.16+Math.random()*.16),o.shake=Math.max(o.shake,.1);C<0;){C+=1/24,E=(E+1)%4;let Et=st().guns[[0,3,1,2][E]],Ce=s.set(...Et).applyQuaternion(c.q).add(c.p).clone(),Q=L(c.q,r).clone(),je=Q;if(_e&&_e.r<1100){let ut=Ie().help*gr;je=_e.an<=ut?_e.dir.clone():Q.clone().lerp(_e.dir,ut/_e.an*.9).normalize(),_e.an>ut*2.6&&(je=Q)}let Ze=_e&&je!==Q?_e.r:420,Mt=c.p.clone().addScaledVector(je,Ze).sub(Ce).normalize().add(l.randomDirection().multiplyScalar(.0022)).normalize().multiplyScalar(cd).add(c.vel);v.push({p:Ce,o:Ce.clone(),v:Mt,t:1.25,n:o.shots++,k:o.heavy>0?dl.hit:1}),o.kick=1,E%2&&Oe.knock(),t.glow(Ce.clone().addScaledVector(Q,1.2),ie(.4,.85),[1,.6,.22],.8,.035),ve(Ce,Q)}n.pulse(.45,24)}else C=Math.max(C,0);if(Oe.guns(o.firing),O-=w,ne.rocket&&O<0&&o.rockets>0&&!o.falling){O=o.free||o.heavy>0?.24:re()?.3:.55,o.heavy>0||o.rockets--,o.rocketed=!0;let Et=o.wing=-(o.wing||1),Ce=s.set(Et*3,-1.3,-1.5).applyQuaternion(c.q).add(c.p).clone();y.push({p:Ce,v:c.vel.clone().addScaledVector(L(c.q,r),30),t:0,tr:t.trail({w0:.5,w1:5,life:4,a:.6,c:[.7,.7,.68],gap:10}),aim:_e&&_e.r<1200&&_e.an<9*gr?_e.f:null}),Oe.rocket(),Math.random()<.3&&Oe.say("rockets"),n.pulse(1,160),o.shake=Math.max(o.shake,.3)}o.rockets<st().rockets&&(o.load=(o.load||0)+w)>(re()?4:14)&&(o.load=0,o.rockets++),o.free&&(o.rockets=st().rockets)},ve=(w,ne)=>{let _e=t.L[t.L.length-1];_e&&_e.v.copy(c.vel)},Fe=(w,ne)=>{let _e=st(),rt=s.set(1,0,0).applyQuaternion(c.q),Et=rt.y,Ce=r.set(0,1,0).applyQuaternion(c.q),Q=L(c.q,a),je=Math.sqrt(1-Math.min(1,Q.y*Q.y));c.bank=Math.atan2(-Et,Ce.y);let Ze,St=ne.y*_e.turn,Mt=0;ne.free?(Ze=ne.x*_e.roll,Mt=Math.sin(c.bank)*.28*je):(Ze=Pe((ne.x*1.25-c.bank)*3,-_e.roll,_e.roll)*Gn(je),Mt=Math.sin(c.bank)*.62*_e.turn*je*Pe(Math.abs(ne.x)*1.5+.15),!ne.aimed&&Math.abs(ne.y)<.06&&je>.3&&!(re()&&Q.y<0&&(o.lead||o.t<9)&&c.p.y-i.h(c.p.x,c.p.z)>90)&&(St=-Math.asin(Pe(Q.y,-1,1))*.32)),o.falling&&(Ze=Math.sin(o.falling*3)*.5,St=-.22,Mt=.05);let ut=c.p.y-i.h(c.p.x,c.p.z);if(o.alt=ut,re()&&!o.falling){let Qt=c.p.y+c.vel.y*1.15-i.h(c.p.x+c.vel.x*1.15,c.p.z+c.vel.z*1.15),R=Pe((52-Math.min(Qt,ut))/34);R>0&&Q.y<.22&&(St=Math.max(St,R*1.5*Pe((.22-Q.y)*4))),ut<13&&(c.p.y+=13-ut,Q.y<0&&(c.pit=Math.max(c.pit,1)),o.shake=Math.max(o.shake,.4),pt(w*14,null,"land"))}else if(ut<420&&!o.falling){let Qt=Pe((420-ut)/260),R=-Q.y;R>-.2&&(St=Math.max(St,Qt*(1.1*Pe(R*3+.5)))),ut<45&&(c.p.y+=45-ut,pt(w*30,null,"land")),(!o.low||o.t-o.low>5)&&ut<300&&(o.low=o.t,n.shout("\u05DC\u05DE\u05E9\u05D5\u05DA \u05DC\u05DE\u05E2\u05DC\u05D4!",1.2,"#ff9a7a"))}o.spin=(o.spin??-9)-w,o.spin>0?(Ze=o.spinWay*6.283/.95,St*=.3,o.immune=!0):o.immune=!1;let on=Zt(w,6.5);c.roll+=(Ze-c.roll)*on,c.pit+=(St-c.pit)*on,c.yaw+=((ne.yaw||0)*.35-c.yaw)*on,u.setFromAxisAngle(s.set(0,0,1),-c.roll*w),c.q.multiply(u),u.setFromAxisAngle(s.set(1,0,0),c.pit*w),c.q.multiply(u),u.setFromAxisAngle(s.set(0,1,0),-c.yaw*w),c.q.multiply(u),u.setFromAxisAngle(hn,-Mt*w),c.q.premultiply(u).normalize();let Kt=_e.max*.8,gn=o.lead;{let Qt=1e9,R=Ie().slow;for(let $ of o.foes)$.big&&$.state==="fly"&&!(o.free&&$.car)&&(Qt=Math.min(Qt,$.p.distanceTo(c.p)));Qt<1500&&(Kt=Math.min(Kt,R+14+Pe((Qt-180)/1300)*75)),gn&&gn.r<900&&gn.an<16*gr&&!o.falling&&(Kt=Pe((gn.f.v2||c.vel).length()+(gn.r-(gn.f.big?190:150))*(gn.f.big?.11:.2),56,_e.max))}if(o.free)(!gn||gn.f.car)&&(Kt=gn&&gn.r<1e3?Pe(60+(gn.r-220)*.06,60,105):105);else if(re()&&!o.falling){let Qt=Ve.nearest(c.p);Qt&&(Kt=s.copy(Qt.f.p).sub(c.p).dot(L(c.q,r))/Qt.r>.3?Pe(82+(Qt.r-250)*.075,82,_e.max*.82):112)}let Dn=o.lever||0;Dn>0&&(Kt=mt(Kt,_e.max*1.08,Dn)),Dn<0&&(Kt=mt(Kt,50,-Dn)),ne.thr?o.lever=Pe(Dn+ne.thr*w*1.1,-1,1):Math.abs(Dn)<.12&&(o.lever=0),o.mode!=="fly"&&(Kt=125),c.thr=mt(c.thr,Pe((Kt-48)/(_e.max-48)+(Kt-c.v)*.02),Zt(w,3)),c.v+=Pe((Kt-c.v)*.9,-38,28)*w-9.8*Q.y*.55*w,c.v=Pe(c.v,48,_e.max*1.3),c.vel.copy(L(c.q,a)).multiplyScalar(c.v),c.p.addScaledVector(c.vel,w);let li=Math.hypot(c.pit,Mt)*c.v/9.8+1;c.pull=mt(c.pull,li,Zt(w,5))},Be=(w,ne,_e)=>{for(let rt=0;rt<ne;rt++)t.puff(w,J(ie(-13,13)*_e,ie(9,34)*_e,ie(-13,13)*_e),2*_e,ie(8,15)*_e,ie(1.4,3),{c:[.17,.125,.085],a:.75,drag:1.4})},Ee=jh({G:o,me:c,fx:t,on:n,W:i,L:Ie,shake:Ke,after:fe,shoot:(...w)=>N(...w),fires:S,finish:(...w)=>ot(...w)}),Ve=Ee,ct=ad({G:o,me:c,fx:t,on:n,W:i,L:Ie,shake:Ke,after:fe,shoot:(...w)=>N(...w),fires:S,finish:(...w)=>ot(...w)}),Ne=od({G:o,me:c,fx:t,on:n,W:i,L:Ie,shake:Ke,after:fe,shoot:(...w)=>N(...w),fires:S,finish:(...w)=>ot(...w)}),Lt=()=>{Ee.hide(),Ee=o.mission===3?ct:o.mission===4?Ne:Ve},at=()=>Ee!==Ve,Je=()=>Ee===Ne&&o.mode!=="menu",xt=id({G:o,me:c,fx:t,on:n,W:i,shake:Ke,after:fe,dirt:Be,shoot:(...w)=>N(...w),fires:S}),sn=w=>{if(g)return!1;let ne=o.foes.filter(_e=>!_e.big&&Me(_e)).length;if(o.duel>0||(o.duel=1,f=0,T=Ie().duel[0],o.gap=1.4,n.shout("\u05E7\u05E8\u05D1 \u05D0\u05D5\u05D5\u05D9\u05E8! \u05D4\u05DD \u05D1\u05D0\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA",2.4,"#ff9a7a"),Oe.say("duel",!0)),f+=w,T<=0&&!ne||f>80)return o.duel=0,g=!0,b=2.6,!1;if(T>0&&ne<Ie().duel[1]&&(o.gap-=w)<0){let _e=B(T%2?"fw":"bf",T%2);s.copy(L(c.q,r)).setY(0),s.lengthSq()<.05&&s.copy($t),s.normalize(),_e.p.copy(c.p).addScaledVector(s,1250).addScaledVector(r.set(-s.z,0,s.x),_e.side*170).addScaledVector(hn,90),_e.v.copy(s).negate(),o.foes.push(_e),T--,o.gap=1.6}return!0},jt=ld({G:o,me:c,on:n,after:fe,call:w=>{for(let ne of o.foes)!ne.car&&ne.big===(w===2)&&Me(ne)&&ne.p.distanceTo(c.p)>1900&&(ne.state="gone",ne.trails.forEach(_e=>t.drop(_e)));w===1?F=0:(ce=0,_=!o.foes.some(ne=>ne.big&&!ne.car&&Me(ne)))}}),Gn=w=>Pe((w-.15)/.4),ms={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1};return Re(),{get T(){return Ee},train:Ve,works:ct,ships:Ne,Fd:xt,L:Ie,G:o,me:c,start:te,menu:Re,lead:k,H:$t,SIDE:xi,BRIDGE:$i,get shots(){return v},kill:We,hurt:dt,ouch:pt,finish:ot,spin(w){return o.mode!=="fly"||o.falling||o.spin>-1.2?!1:(o.spin=.95,o.spinWay=w,!0)},update(w,ne){o.t+=w,t.begin();for(let Ce=Z.length-1;Ce>=0;Ce--)if((Z[Ce][0]-=w)<=0){let Q=Z.splice(Ce,1)[0][1];Q()}jt.count();let _e=o.mode==="fly"&&!o.falling;_e||(ne={...ms}),o.mode==="menu"&&(k.addScaledVector($t,0),(c.p.distanceTo($i)<5e3||c.p.z>2e3)&&c.p.copy(k).addScaledVector($t,-1500),ne.x=Math.sin(o.t*.16)*.12),Fe(w,ne),o.calm-=w,o.shake=Math.max(0,o.shake-w*2.4),o.bite=Math.max(0,(o.bite||0)-w*7),o.kick=Math.max(0,(o.kick||0)-w*16),o.rough=0;for(let Ce of o.foes)if(Ce.state==="fly"||Ce.state==="tease"){s.copy(Ce.p).sub(c.p);let Q=s.length(),je=s.dot(L(c.q,r))/Q,Ze=Ce.big?210:100;Q<Ze&&je>.93&&(o.rough=Math.max(o.rough,(1-Q/Ze)*(Ce.big?1:.6)))}if(o.hurt=Math.max(0,o.hurt-w*1.6),o.flash=Math.max(0,o.flash-w*7),o.dark=Math.max(0,o.dark-w*.9),o.falling&&(o.falling+=w,o.dark=Pe((o.falling-1.7)/.8),o.falling>2.7&&ke()),o.free&&o.mode!=="menu")ae(w,_e);else if(re()&&o.mode!=="menu")Os(Ee.dir(s)),Ee.update(w,_e),k.copy(Ee.head.p);else if(o.mode==="fly"||o.mode==="end"){if(o.duel>0||k.addScaledVector($t,Ie().slow*w),!o.closing&&o.mode==="fly"){if(o.togo=Math.max(0,Us-k.distanceTo(s.copy($i).addScaledVector($t,-Us).setY(Gc))),o.togo<Us/2&&!de&&(de=!0,Oe.say("half",!0),n.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D2\u05E9\u05E8",1.8)),o.togo<3600&&!I&&(I=!0,Oe.say("near",!0),n.shout("\u05D4\u05DD \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D2\u05E9\u05E8!",2.2,"#ff9a7a")),I&&Math.random()<w*3&&o.togo<3600&&t.flak(s.copy(k).addScaledVector($t,ie(60,300)).addScaledVector(xi,ie(-200,200)).addScaledVector(hn,ie(-90,60)).clone()),x&&!o.falling&&!o.foes.some(Q=>Q.big&&Q.state==="fly")&&!sn(w)&&(b-=w)<0){let Q=s.copy(c.p).sub(k).dot($t);k.addScaledVector($t,Math.max(0,Q+1050)),o.foes=o.foes.filter(je=>!je.big||je.state==="fall");for(let je=0;je<x;je++){let Ze=P(je);o.foes.push(Ze),ht(Ze,.01)}x=0,n.shout("\u05E2\u05D5\u05D3 \u05DE\u05D1\u05E0\u05D4 \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA!",2.4,"#ffd45e"),Oe.say("bandits",!0)}o.left>0&&o.togo<300?Qe():o.left<=0&&ot(!0)}let Ce=o.foes.filter(Q=>!Q.big&&Q.state!=="gone"&&Q.state!=="fall").length;if(o.mode==="fly"&&!o.closing&&!Ce&&!(o.duel>0)&&U<Ie().waves-(re()?1:0)&&!(x&&o.left<=x)&&(F-=w)<0&&o.left>1){let Q=U++%2?"bf":"fw";for(let je=0;je<Ie().pair;je++)o.foes.push(B(Q,je));F=re()?26:12,Oe.say("bandits",!0),n.shout("\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DC\u05E4\u05E0\u05D9\u05DD!",1.8,"#ff9a7a")}}if(o.mode!=="menu"&&se(w),_e&&!o.closing){for(let Ce of o.foes)if(Ce.big&&!Ce.car&&Ce.state==="fly"){s.copy(c.p).sub(Ce.p).applyQuaternion(Ce.qi);let Q=Math.abs(s.z),je=Math.hypot(Math.max(0,Math.abs(s.x)-18),s.y);Ce.passT=(Ce.passT||0)-w,Q<13&&je<20&&c.v>Ie().slow+22&&Ce.passT<0&&(Ce.passT=12,o.score+=300,o.slow=Math.max(o.slow||0,.45),o.shake=Math.max(o.shake,.35),Oe.pass(r.copy(Ce.p).sub(c.p)),n.pulse(.8,180),n.shout("\u05DE\u05E2\u05D1\u05E8 \u05E6\u05DE\u05D5\u05D3! +300",1.2,"#7dffb0"))}}o.guns=0,o.rest=(o.rest??0)-w;for(let Ce of o.foes)Ce.burst&&o.guns++;for(let Ce of o.foes)if(Ce.flash=Math.max(0,Ce.flash-w*5),Ce.state!=="gone"&&(Ce.car||(Ce.state==="fall"?He(Ce,w):Ce.big?ht(Ce,w):oe(Ce,w)),_e&&Ce.state!=="gone"&&Ce.p.distanceToSquared(c.p)<(Ce.site?(vt[Ce.k].span+20)**2:900))){let Q=It(Ce,s.copy(c.p).clone(),r.copy(c.p).addScaledVector(c.vel,w).clone(),1.6);Q&&o.calm<0&&(pt(34/Ie().hurt,Ce.p,"ram"),o.mode==="fly"&&(o.calm=1.2),dt(Ce,Q[0],24,c.p),t.spark(s.copy(c.p).addScaledVector(L(c.q,r),5).clone(),c.vel,8),c.pit+=.5)}o.foes.length>14&&!o.free&&(o.foes=o.foes.filter(Ce=>Ce.state!=="gone"||Ce.big)),o.mode==="fly"?z(w,ne):(o.firing=!1,o.lead=o.mark=null,Oe.guns(!1)),Y-=w;for(let Ce=v.length-1;Ce>=0;Ce--){let Q=v[Ce];Q.t-=w,Q.o.copy(Q.p),Q.p.addScaledVector(Q.v,w);let je=Q.t<0;if(Q.foe){s.copy(Q.p).sub(Q.o);let Ze=s.length(),St=Pe(r.copy(c.p).sub(Q.o).dot(s)/(Ze*Ze)),Mt=r.copy(Q.o).addScaledVector(s,St).distanceTo(c.p);Mt<2.3&&_e?(pt(Q.dmg*ie(2.2,4),Q.o.clone().addScaledVector(Q.v,-1),Q.by),t.spark(s.copy(c.p).addScaledVector(L(c.q,r),3).add(J(ie(-2,2),-.7,0).applyQuaternion(c.q)).clone(),c.vel,3),je=!0):Mt<9&&!Q.near&&(Q.near=!0,o.spin>0&&_e&&!o.free&&jt.dodge(),Math.random()<.5&&Oe.whizz(r.sub(c.p)))}else for(let Ze of o.foes){if(Ze.state==="gone")continue;let St=It(Ze,Q.o,Q.p,Ze.big?1.1:1.9);if(St&&Q.mate){t.spark(l.copy(Q.p).clone(),Ze.v2||Ze.vel||Ze.v,1),(!Ze.big||o.left>1||o.free)&&dt(Ze,St[0],Ze.big?.5:.9,Q.p),je=!0;break}if(St){let Mt=l.copy(Q.o).lerp(Q.p,Math.min(1,St[1])).clone();t.spark(Mt,Ze.v2||Ze.vel||Ze.v,2),o.bite=1,Y<0&&(Y=.075,Oe.bite(),Oe.hit(s.copy(Mt).sub(c.p))),Math.random()<.16&&t.chunk(Mt,Ze.v2||Ze.vel||Ze.v,1,.5,12),o.hits++,o.score+=5,Q.k>1&&d<0&&(d=.13,t.boom(Mt,(Ze.v2||Ze.vel||Ze.v).clone(),.24)),dt(Ze,St[0],Q.k||1,Mt),je=!0;break}}if(je){v.splice(Ce,1);continue}if(re()&&!Q.foe&&Q.p.y<i.h(Q.p.x,Q.p.z)){Q.p.y=i.h(Q.p.x,Q.p.z)+.5,Q.n%2?t.puff(Q.p,J(ie(-2,2),ie(5,11),ie(-2,2)),.5,ie(2.5,4.5),ie(.5,.9),{c:Je()?[.75,.8,.84]:[.24,.19,.13],a:.6,drag:1.5}):t.glow(Q.p,1.6,[1,.7,.35],.7,.05),v.splice(Ce,1);continue}(Q.foe||Q.n%2===0)&&t.tracer(Q.p,Q.v,Q.foe?.026:.022,Q.foe?[.55,1,.45]:Q.k>1?[1,.7,.26]:[1,.42,.1],Q.foe?1.1:Q.k>1?1.9:1)}for(let Ce=y.length-1;Ce>=0;Ce--){let Q=y[Ce];Q.t+=w;let je=Q.v.length(),Ze=Q.aim;Ze&&Ze.state!=="gone"&&Ze.state!=="fall"&&(s.copy(Ze.p),Ze.site&&(s.y+=vt[Ze.k].mid[1]*.8),s.addScaledVector(Ze.v2||Ze.v,Ze.p.distanceTo(Q.p)/620).sub(Q.p).normalize(),Q.v.normalize().lerp(s,Zt(w,2.6)).normalize().multiplyScalar(je)),Q.v.addScaledVector(r.copy(Q.v).normalize(),(je<560?420:0)*w);let St=Q.p.clone();Q.p.addScaledVector(Q.v,w),t.lay(Q.tr,Q.p),t.puff(Q.p,s.copy(Q.v).multiplyScalar(.9),.6,1.1,.08,{kind:3,c:[1,.7,.35],a:.9});let Mt=Q.t>3.2||Q.p.y<i.h(Q.p.x,Q.p.z);for(let ut of o.foes)if(ut.state!=="gone"&&It(ut,St,Q.p,ut.car?1.2:5)){Mt=!0;break}if(Mt&&re()&&Q.p.y<i.h(Q.p.x,Q.p.z)+4&&(Q.p.y=i.h(Q.p.x,Q.p.z)+2,Je()?Ne.foam(Q.p,1.6):(Ee.R.hole(Q.p,7),Be(Q.p,11,.8))),Mt){t.boom(Q.p,s.copy(Q.v).multiplyScalar(.12).clone(),re()?1.9:1.25),Oe.boom(s.copy(Q.p).sub(c.p),re()?1.5:1.1),Ke(Q.p,re()?300:150);for(let ut of o.foes){if(ut.state==="gone"||ut.state==="fall")continue;if(ut.car){let Kt=Ee.dist(ut,Q.p);ut.ground?Kt<14&&xt.hurt(ut,30*(1.15-Kt/14)):Kt<15&&Ee.hurt(ut,52*(1.15-Kt/15),Q.p);continue}let on=ut.p.distanceTo(Q.p)*(ut.big?.55:.75);if(on<26){let Kt=s.copy(Q.p).sub(ut.p).applyQuaternion(ut.qi).x;ut.big?(dt(ut,Kt<0?"e0":"e1",30,Q.p),ut.state==="fly"&&dt(ut,Kt<0?"w0":"w1",26*(1.35-on/26),Q.p),ut.state==="fly"&&dt(ut,"body",24,Q.p)):dt(ut,"body",60,Q.p)}}t.drop(Q.tr),y.splice(Ce,1)}}jt.count(),jt.update(w,_e),d-=w;for(let Ce=m.length-1;Ce>=0;Ce--){let Q=m[Ce];Q.t-=w,Q.v.y-=9.8*w,Q.v.multiplyScalar(Math.exp(-w*.35)),Q.p.addScaledVector(Q.v,w),Q.q.premultiply(u.setFromAxisAngle(Q.a,Q.w*w)),Math.random()<w*20&&A(Q.p,Q.v,1.2,.1),Q.t<0&&m.splice(Ce,1)}for(let Ce=S.length-1;Ce>=0;Ce--){let Q=S[Ce];Q.t-=w,Q.n-=w,Q.n<0&&(Q.n=.75,t.puff(Q.p,J(6,17,3),16*Q.k,75*Q.k,15,{a:.6,drag:.03,c:[.05,.048,.046],hot:.6})),Q.t<0&&S.splice(Ce,1)}let rt=o.mode==="fly"&&!o.falling&&c.pull>3.1;rt&&!o.tips&&(o.tips=[0,1].map(()=>t.trail({w0:.1,w1:1.1,life:1.5,a:.55,c:[.8,.82,.85],gap:6}))),o.tips&&(o.tips.forEach((Ce,Q)=>{rt?t.lay(Ce,s.set((Q?1:-1)*5.3,-.8,.3).applyQuaternion(c.q).add(c.p),Pe((c.pull-3.1)*.8)):t.drop(Ce)}),rt||(o.tips=null));let Et=1-o.hull/st().hull;o.mode==="fly"&&Et>.62&&(V||(V=t.trail({w0:1,w1:8,life:5,a:.5})),t.lay(V,s.set(0,-.5,4).applyQuaternion(c.q).add(c.p)),Math.random()<w*22&&t.puff(s.set(ie(-.4,.4),-.75,-3).applyQuaternion(c.q).add(c.p),r.copy(c.vel).multiplyScalar(.86),.5,1.8,.4,{a:.3*Et,drag:0})),o.mode==="fly"&&(o.hull=Math.min(st().hull,o.hull+(o.hurt<=0?w*1.1:0)))},mate:xe,fun:jt,draw(){for(let w of o.foes)w.big&&!w.car&&w.state==="fly"&&w.v2&&vt[w.k].eng.forEach((ne,_e)=>{!w.burn[_e]&&!w.trails[_e]&&t.vapour(a.set(ne[0],ne[1],ne[2]+8).applyQuaternion(w.q).add(w.p),$t)});o.mode!=="menu"&&e.put(xe.k,xe.p,xe.q,c.p,{}),re()&&o.mode!=="menu"&&(xt.begin(),Ee.draw(c.p),o.free&&xt.draw(c.p,Ee.stock),Ee.last(),xt.last());for(let w of o.foes)w.state!=="gone"&&!w.car&&e.put(w.k,w.p,w.q,c.p,w);for(let w of m)e.put(w.k,w.p,w.q,c.p,{only:w.only,soot:.7})}}}async function hd(i){let e=Xi("glove"),t=await Vn("glove.webp"),n=e.attributes.position,s=e.attributes.normal,r=n.count,a=.0082,l=[],u=h=>{let p=new Float32Array(r*3),c=J(),o=-3.4,_=8.1,f=3.15;for(let T=0;T<r;T++){let g=n.getX(T),d=n.getY(T),x=n.getZ(T),b=Pe((g-3.1)/1.3)*Pe((d+13)/3)*(d<1.4?1:0)*(d>-13?1:0);if(g>3.6+Math.max(0,(d+4)*.12)&&d<1.5&&d>-12.5&&h>0){let y=1.25*h*Pe((g-3.2)/1.6),M=g-3.2,m=x-_+.5,S=Math.cos(y),C=Math.sin(y);g=3.2+M*S-m*C*.4,x=_-.5+M*C+m*S,d=mt(d,d*.55-5.4,h*Pe((g-2.6)/1.4))}else if(d>o){let y=(d-o)*h,M=Math.min(3.3,y/f),m=_+f-x,S=o+Math.sin(M)*m,C=_+f-Math.cos(M)*m;d=h<.02?d:S,x=h<.02?x:C}p[T*3]=g,p[T*3+1]=d-o,p[T*3+2]=x-_-f}return p};for(let h of[!1,!0]){let p=new Wt,c=b=>{if(h)for(let v=0;v<b.length;v+=3)b[v]*=-1;return b},o=c(u(1)),_=c(u(.12));p.setAttribute("position",new en(o,3)),p.setAttribute("open",new en(_,3)),p.setAttribute("uv",e.attributes.uv);let f=e.index.array.slice();if(h)for(let b=0;b<f.length;b+=3)[f[b],f[b+1]]=[f[b+1],f[b]];p.setIndex(new en(f,1));{let b=new Map,v=[],y=new Int32Array(r);for(let E=0;E<r;E++){let O=[n.getX(E),n.getY(E),n.getZ(E)].map(F=>Math.round(F*200)).join(),U=b.get(O);U===void 0&&(b.set(O,U=v.length),v.push(J())),y[E]=U}let M=J(),m=J(),S=J();for(let E=0;E<f.length;E+=3){M.fromArray(o,f[E]*3),m.fromArray(o,f[E+1]*3).sub(M),S.fromArray(o,f[E+2]*3).sub(M),m.cross(S);for(let O=0;O<3;O++)v[y[f[E+O]]].add(m)}let C=new Float32Array(r*3);for(let E=0;E<r;E++)v[y[E]].clone().normalize().toArray(C,E*3);p.setAttribute("normal",new en(C,3))}let T={uH:{value:new bt},uOp:{value:0},uA:{value:t},uM:{value:new bt},u0:{value:J()},u1:{value:J()},u2:{value:J()}},g=new ft(p,kt("varying vec3 vN; varying vec2 vU;",`vec3 p=mix(position,open,uOp)*${a}; vec4 w=uH*vec4(p,1.); vP=(uM*w).xyz; vN=mat3(uM)*mat3(uH)*normal; vU=uv;`,"vec3 t=texture2D(uA,vU).rgb; float l=dot(t,vec3(.3,.5,.2)), w=ns(vec3(vU*23.,1.)); t=mix(vec3(.10,.048,.02),vec3(.27,.145,.065),smoothstep(.0,.55,l+w*.16)); c=lit(vP,normalize(vN),t,.52,vec3(.04),.75,.8);",{vdef:"attribute vec3 open; uniform mat4 uH,uM; uniform float uOp;",def:"uniform sampler2D uA;",u:T}));g.frustumCulled=!1,i.add(g);let d=new Ts(1,1,1,18,34,!0),x=new ft(d,kt("varying vec3 vN,vO;","float t=position.y+.5, a=atan(position.x,position.z); vec3 A=mix(u0,u1,t), B=mix(u1,u2,t); vec3 q=mix(A,B,t), T=normalize(mix(u1-u0,u2-u1,t)), X=normalize(cross(T,vec3(.01,1.,.02))), Y=cross(X,T); float r=mix(.043,.072,smoothstep(0.,.45,t)); r=mix(r,.086,smoothstep(.6,1.,t)); r*=1.+.055*sin(t*52.+sin(a*2.)*1.6)*(1.-t*.4)+.03*sin(t*31.-a*3.); r=mix(.05,r,smoothstep(0.,.045,t)); vec3 d=X*sin(a)+Y*cos(a); vP=(uM*vec4(q+d*r,1.)).xyz; vN=mat3(uM)*normalize(d-T*.16*cos(t*52.+sin(a*2.)*1.6)); vO=vec3(a,t,0.);","float w=ns(vec3(vO.x*3.,vO.y*26.,1.)), g=ns(vec3(vO.x*30.,vO.y*200.,4.)); vec3 ab=mix(vec3(.075,.036,.018),vec3(.20,.105,.048),w*.7+g*.3); if(vO.y<.13) ab=vec3(.05,.03,.018)*(.6+.8*step(.5,fract(vO.x*14.))); c=lit(vP,normalize(vN),ab,.5,vec3(.04),.7,.75);",{vdef:"uniform vec3 u0,u1,u2; uniform mat4 uM;",u:T,side:Xt}));x.frustumCulled=!1,i.add(x),l.push({left:h,hand:g,sleeve:x,u:T})}return l}var ei=(i,e)=>i.font=`${e}px Secular, sans-serif`;function dd(i){let e=[],t=new En(2,2);for(let s=0;s<16;s++){let r=new ft(t,new xn({transparent:!0,depthTest:!1,depthWrite:!1,blending:bn,uniforms:{v:{value:1},k:{value:0},col:{value:new Ft},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k,a,v; uniform vec3 col; varying vec2 u; float L(float d,float w){ float e=fwidth(d); return smoothstep(w+e,w-e,abs(d)); }
    void main(){ float r=length(u), x=0.; if(k<.5) x=max(L(r-.72,.055),smoothstep(.13,.09,r)); else if(k<1.5){ vec2 q=abs(u); float b=max(q.x,q.y); x=L(b-.86,.035)*step(.52,min(q.x,q.y)); } else if(k<2.5){ vec2 q=vec2(abs(u.x),u.y); float d=max(dot(q-vec2(0.,.8),normalize(vec2(1.,.62))),-(q.y+.55)-0.); float d2=dot(q-vec2(0.,.05),normalize(vec2(1.,.62))); x=smoothstep(.03,-.03,d)*smoothstep(-.03,.03,d2); } else if(k<3.5) x=smoothstep(.5,.4,abs(u.x)+abs(u.y)); else if(k<4.5) x=L(r-.6,.045); else if(k<5.5){ float an=atan(u.x,u.y)/6.2832+.5; x=max(L(r-.9,.05)*step(an,v),L(r-.9,.05)*.22); } else if(k<6.5){ vec2 q=abs(u); x=L(q.x-q.y,.075)*step(.45,q.x)*step(q.x,.95); } else if(k>7.5){ x=max(L(r-.82,.07),max(L(u.x,.045),L(u.y,.045))*step(.32,r)*step(r,.82)); x=max(x,smoothstep(.15,.10,r)); } else x=smoothstep(.09,.0,abs(r-.86))*smoothstep(.45,.15,abs(atan(u.x,u.y))); float s=x; if(s*a<.01) discard; gl_FragColor=vec4(col,s*a); }`}));r.renderOrder=20,r.frustumCulled=!1,r.visible=!1,i.add(r),e.push(r)}let n=0;return{begin(){n=0},put(s,r,a,l,u,h=1,p=0,c=40,o=1){if(n>=e.length)return;let _=e[n++];_.visible=!0,_.position.copy(r).multiplyScalar(c),_.scale.setScalar(a*c),_.quaternion.copy(u),p&&_.rotateZ(p),_.material.uniforms.k.value=s,_.material.uniforms.col.value.set(l),_.material.uniforms.a.value=h,_.material.uniforms.v.value=o},end(){for(let s=n;s<e.length;s++)e[s].visible=!1}}}var Ui=1600,Bs=1e3,ks=[2.72,1.7];function fd(){let i=fr(ks[0],ks[1],Ui),e=[];i.renderOrder=30;let t="menu",n="#26241c",s="#a8260f",r="rgba(38,36,28,.62)",a=(f,T,g,d,x,b=n,v="center")=>{ei(f,x),f.textAlign=v,f.fillStyle=b,f.fillText(T,g,d)},l=Object.assign(document.createElement("canvas"),{width:Ui,height:Bs});{let f=l.getContext("2d");f.fillStyle="#3b2c1d",f.beginPath(),f.roundRect(4,4,Ui-8,Bs-8,34),f.fill(),f.strokeStyle="#1f160d",f.lineWidth=8,f.stroke(),f.save(),f.shadowColor="rgba(0,0,0,.55)",f.shadowBlur=22,f.shadowOffsetY=6;let T=f.createLinearGradient(0,0,Ui,Bs);T.addColorStop(0,"#e6dabb"),T.addColorStop(.6,"#dccfab"),T.addColorStop(1,"#cdbd93"),f.fillStyle=T,f.fillRect(34,34,Ui-68,Bs-68),f.restore();for(let d=0;d<5200;d++)f.fillStyle=`rgba(${d%2?"90,70,35":"255,250,230"},${Math.random()*.11})`,f.fillRect(34+Math.random()*(Ui-70),34+Math.random()*(Bs-70),1+Math.random()*3,1+Math.random()*3);f.strokeStyle="rgba(90,65,30,.13)",f.lineWidth=3;for(let d of[Ui/3,Ui*2/3])f.beginPath(),f.moveTo(d,34),f.lineTo(d+3,Bs-34),f.stroke();let g=f.createLinearGradient(0,0,0,62);g.addColorStop(0,"#c9c6bb"),g.addColorStop(1,"#6f6c62"),f.fillStyle=g,f.beginPath(),f.roundRect(Ui/2-150,0,300,46,12),f.fill()}let u=(f,T,g,d,x,b,v,y)=>{e.push([T,g,d,x,b]),f.fillStyle=y?"rgba(255,252,238,.85)":v?"rgba(255,250,232,.6)":"rgba(255,250,232,.26)",f.fillRect(g,d,x,b),f.strokeStyle=y?n:"rgba(38,36,28,.45)",f.lineWidth=y?6:3,f.strokeRect(g,d,x,b),v&&(f.strokeStyle=s,f.lineWidth=8,f.lineJoin="round",f.beginPath(),f.moveTo(g-7,d-4),f.lineTo(g+x+5,d-7),f.lineTo(g+x+7,d+b+5),f.lineTo(g-5,d+b+7),f.lineTo(g-8,d-12),f.stroke(),b>200&&(f.lineWidth=11,f.lineCap="round",f.beginPath(),f.moveTo(g+22,d+36),f.lineTo(g+38,d+54),f.lineTo(g+70,d+14),f.stroke()))},h=(f,T,g,d,x,b,v,y,M)=>{e.push([T,g,d,x,b]),f.save(),f.shadowColor="rgba(0,0,0,.4)",f.shadowBlur=M?20:8,f.shadowOffsetY=5,f.fillStyle=M?"#c93217":s,f.beginPath(),f.roundRect(g,d,x,b,14),f.fill(),f.restore(),f.strokeStyle="rgba(255,240,205,.6)",f.lineWidth=4,f.beginPath(),f.roundRect(g+9,d+9,x-18,b-18,8),f.stroke(),a(f,v,g+x/2,d+b/2+4,y,"#fff4da")},p=(f,T,g,d)=>{f.save(),f.translate(T,g),f.transform(1,-.05,-.2,1,0,0),f.direction="ltr",f.lineJoin="round",ei(f,d),f.textAlign="right",f.strokeStyle=n,f.lineWidth=d*.17,f.strokeText("Mustang",0,0),f.fillStyle="#f0b429",f.fillText("Mustang",0,0),f.restore(),f.direction="rtl"},c=(f,T,g,d,x,b)=>{f.save(),f.translate(g,d),f.rotate(-.16),f.globalAlpha=.82,ei(f,x);let v=f.measureText(T).width+x*.9;f.strokeStyle=b,f.lineWidth=x*.09,f.strokeRect(-v/2,-x*.78,v,x*1.5),a(f,T,0,x*.05,x,b),f.restore()},o=(f,T,g,d,x)=>{f.beginPath();for(let b=0;b<10;b++){let v=b*Math.PI/5-Math.PI/2,y=b%2?d*.44:d;f.lineTo(T+Math.cos(v)*y,g+Math.sin(v)*y)}f.closePath(),f.fillStyle=x?"#e0a01e":"rgba(38,36,28,.10)",f.fill(),f.strokeStyle=x?n:"rgba(38,36,28,.35)",f.lineWidth=d*.1,f.stroke()},_=(f,T)=>+(localStorage.getItem("air-star-"+f+T)||0);return i.paint=(f,T,g)=>i.draw([t=g.mode,f.kind,f.level,T,g.flip,g.how,f.score,f.mission,g.wait,f.mission===9&&f.kills].join(),(d,x,b)=>{e.length=0;let v=f.mission>1,y=f.mission===9;if(d.drawImage(l,0,0),t==="menu"){p(d,x-84,132,104),[["1","\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",904,152],["2","\u05D4\u05E8\u05DB\u05D1\u05EA",776,116],["3","\u05D4\u05DE\u05E4\u05E2\u05DC",648,116],["4","\u05D4\u05E6\u05D9",544,92],["9","\u05D7\u05D5\u05E4\u05E9\u05D9",420,112]].forEach(([M,m,S,C])=>{u(d,"mission:"+M,S,66,C,78,f.mission===+M,T==="mission:"+M),a(d,m,S+C/2,107,32)});{let M={1:i.map,2:i.map2,3:i.map3,4:i.map4,9:i.map2}[f.mission],m=f.mission===3,S=f.mission===4;d.save(),d.translate(330,m||S||y?432:420),d.scale(.92,.92),d.rotate(-.028),d.shadowColor="rgba(0,0,0,.45)",d.shadowBlur=16,d.shadowOffsetY=6,d.fillStyle="#f7f2e2",d.fillRect(-258,-300,516,600),d.shadowColor="transparent";let C=484;if(M){d.drawImage(M.c,-C/2,-284,C,C);let E=k=>[k[0]/M.N*C-C/2,k[1]/M.N*C-284],O=(k,Z,de)=>{ei(d,34);let I=d.measureText(k).width;d.fillStyle="rgba(247,242,226,.88)",d.fillRect(Z-I/2-10,de-24,I+20,46),a(d,k,Z,de+2,34,s)},U=E(M.a),F=E(M.b);m?O("\u05D4\u05DE\u05E4\u05E2\u05DC",F[0],F[1]+92):S?(O("\u05D4\u05E6\u05D9",U[0],U[1]+62),O("\u05D7\u05D5\u05E3 \u05D4\u05E0\u05D7\u05D9\u05EA\u05D4",F[0],F[1]-34)):y?(O("\u05D2\u05F3\u05D9\u05E4\u05D9\u05DD \u05D5\u05D8\u05E0\u05E7\u05D9\u05DD",U[0]+130,U[1]+58),O("\u05E8\u05DB\u05D1\u05EA",F[0]-60,F[1]-40)):v?(O("\u05D4\u05E8\u05DB\u05D1\u05EA",U[0]+30,U[1]+52),O("\u05D4\u05EA\u05D7\u05E0\u05D4",F[0]-6,F[1]-62)):(O("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",U[0]+150,U[1]+6),O("\u05D4\u05D2\u05E9\u05E8",F[0]+6,F[1]+62))}a(d,m?"\u05DE\u05E4\u05E2\u05DC \u05D4\u05D8\u05E0\u05E7\u05D9\u05DD, 1944":S?"\u05D4\u05E6\u05D9 \u05D4\u05D2\u05E8\u05DE\u05E0\u05D9, 1944":y?"\u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1, 1944":v?"\u05D4\u05DE\u05E1\u05D9\u05DC\u05D4 \u05DC\u05E0\u05D5\u05D9\u05D1\u05D5\u05E8\u05D2, 1944":"\u05D4\u05D3\u05E0\u05D5\u05D1\u05D4, 1944",0,250,36,n),d.restore()}["p51","spit","f6f"].forEach((M,m)=>{let S=vt[M],C=292,E=x-70-(m+1)*C-m*22,O=200,U=f.kind===M;u(d,"kind:"+M,E,O,C,350,U,T==="kind:"+M),i.pics&&d.drawImage(i.pics[M],E+4,O+6,C-8,(C-8)*380/640),a(d,S.name,E+C/2,O+196,38),[["\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",S.max/190],["\u05D6\u05E8\u05D9\u05D6\u05D5\u05EA",(S.roll/2.25+S.turn/1.12)/2],["\u05D7\u05D5\u05D6\u05E7",S.hull/150]].forEach(([F,k],Z)=>{let de=O+240+Z*36;a(d,F,E+C-22,de,28,n,"right");for(let I=0;I<5;I++)d.beginPath(),d.arc(E+C-140-I*27,de-1,9,0,7),d.fillStyle=I<Math.round(k*5)?n:"rgba(38,36,28,.18)",d.fill()})}),y?(d.fillStyle="rgba(61,106,44,.13)",d.fillRect(x-70-920,592,920,92),a(d,"\u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA. \u05DC\u05E8\u05D3\u05D5\u05E3, \u05DC\u05D9\u05E8\u05D5\u05EA \u05D5\u05DC\u05D9\u05D4\u05E0\u05D5\u05EA",x-530,640,42,"#2f5520")):oa.forEach((M,m)=>{let C=x-70-(m+1)*292-m*22,E=592;u(d,"level:"+m,C,E,292,92,f.level===m,T==="level:"+m),a(d,M.name,C+292-24,E+36,42,n,"right");for(let O=0;O<3;O++)o(d,C+292-38-O*32,E+73,13,O<_(f.mission,m));a(d,f.mission===3?`${19+[4,5,7][m]} \u05DE\u05D8\u05E8\u05D5\u05EA`:f.mission===4?`${M.ships} \u05D0\u05D5\u05E0\u05D9\u05D5\u05EA`:v?`${M.cars.length} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA`:`${M.n+M.more} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD`,C+24,E+48,32,r,"left")}),h(d,"go",x-70-920,726,920,122,v&&g.wait?{2:"\u05D4\u05E8\u05DB\u05D1\u05EA \u05D1\u05D3\u05E8\u05DA\u2026",3:"\u05D4\u05DE\u05E4\u05E2\u05DC \u05D1\u05D3\u05E8\u05DA\u2026",4:"\u05D4\u05E6\u05D9 \u05D1\u05D3\u05E8\u05DA\u2026",9:"\u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1 \u05D1\u05D3\u05E8\u05DA\u2026"}[f.mission]:"\u05DC\u05D4\u05DE\u05E8\u05D9\u05D0",78,T==="go"),u(d,"flip",90,726,480,122,!1,T==="flip"),a(d,g.dev==="vr"?"\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D0\u05D2\u05D5\u05D3\u05DC \u05D0\u05DC\u05D9\u05DA:":"\u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D0\u05DC\u05D9\u05DA:",330,768,32,r),a(d,g.flip?"\u05D4\u05D0\u05E3 \u05D9\u05D5\u05E8\u05D3":"\u05D4\u05D0\u05E3 \u05E2\u05D5\u05DC\u05D4",330,814,40),a(d,g.how,x/2,912,34,n)}else{let M=t==="end";if(p(d,x-80,120,84),a(d,M?"\u05D3\u05D5\u05D7 \u05DE\u05E9\u05D9\u05DE\u05D4":"\u05D4\u05E4\u05E1\u05E7\u05D4",x/2-40,130,88,n),M?(a(d,f.mission===3?f.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E2\u05DC \u05D4\u05D5\u05E9\u05DE\u05D3":f.why||`${f.left} \u05DE\u05D8\u05E8\u05D5\u05EA \u05E0\u05E9\u05D0\u05E8\u05D5`:f.mission===4?f.won?"\u05DB\u05DC \u05D4\u05E6\u05D9 \u05D4\u05D5\u05D8\u05D1\u05E2, \u05D4\u05D7\u05D5\u05E3 \u05E0\u05D9\u05E6\u05DC":f.why||`${f.left} \u05D0\u05D5\u05E0\u05D9\u05D5\u05EA \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D7\u05D5\u05E3`:v?f.won?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4":f.why||`${f.left} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05EA\u05D7\u05E0\u05D4`:f.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5, \u05D4\u05D2\u05E9\u05E8 \u05E0\u05D9\u05E6\u05DC":f.why||`${f.left} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8`,x/2-40,214,44,r),[[f.mission===3?"\u05DE\u05D8\u05E8\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DE\u05D3\u05D5":f.mission===4?"\u05D0\u05D5\u05E0\u05D9\u05D5\u05EA \u05E9\u05D4\u05D5\u05D8\u05D1\u05E2\u05D5":v?"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DE\u05D3\u05D5":"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",`${f.all-f.left} \u05DE\u05EA\u05D5\u05DA ${f.all}`],["\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",f.kills-(f.all-f.left)-(f.tanks||0)],["\u05E4\u05D2\u05D9\u05E2\u05D5\u05EA",f.shots?Math.round(f.hits/f.shots*100)+"%":"0%"],["\u05E0\u05D9\u05E7\u05D5\u05D3",f.score.toLocaleString("en")],["\u05E9\u05D9\u05D0",f.record?"\u05E9\u05D9\u05D0 \u05D7\u05D3\u05E9!":(f.best||0).toLocaleString("en")]].forEach(([m,S],C)=>{let E=312+C*82;a(d,m,x-190,E,46,n,"right"),a(d,String(S),640,E,50,C===4&&f.record?s:n,"left"),d.strokeStyle="rgba(38,36,28,.3)",d.lineWidth=2,d.beginPath(),d.moveTo(630,E+38),d.lineTo(x-180,E+38),d.stroke()}),["\u05E0\u05D9\u05E6\u05D7\u05D5\u05DF","\u05D1\u05DC\u05D9 \u05DC\u05D4\u05EA\u05E8\u05E1\u05E7","\u05E8\u05E6\u05E3 \u05E9\u05DC 3"].forEach((m,S)=>{let C=520-S*160;o(d,C,600,54,f.stars?.[S]),a(d,m,C,684,30,f.stars?.[S]?n:r)}),c(d,f.won?"\u05D4\u05D5\u05E9\u05DC\u05DE\u05D4":"\u05E0\u05DB\u05E9\u05DC\u05D4",360,420,96,f.won?"#3d6a2c":s)):[...g.help].forEach((m,S)=>{ei(d,44);let C=d.measureText(m).width;a(d,m,x/2,290+S*84,Math.min(44,44*(x-200)/C))}),M&&f.won){h(d,"next",x/2+180,760,480,130,f.mission<4?"\u05DC\u05DE\u05E9\u05D9\u05DE\u05D4 \u05D4\u05D1\u05D0\u05D4":"\u05DC\u05D8\u05D9\u05E1\u05D4 \u05D7\u05D5\u05E4\u05E9\u05D9\u05EA",58,T==="next"),u(d,"go",x/2-230,760,380,130,!1,T==="go"),a(d,"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD",x/2-40,828,52),u(d,"menu",x/2-660,760,400,130,!1,T==="menu"),a(d,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",x/2-460,828,52);return}h(d,M?"go":"on",x/2+20,760,640,130,M?"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD":"\u05DC\u05D4\u05DE\u05E9\u05D9\u05DA",68,T===(M?"go":"on")),u(d,"menu",x/2-660,760,640,130,!1,T==="menu"),a(d,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",x/2-340,828,56)}}),i.at=(f,T)=>{let g=(f/ks[0]+.5)*Ui,d=(.5-T/ks[1])*Bs;return e.find(([,x,b,v,y])=>g>x&&g<x+v&&d>b&&d<b+y)?.[0]||""},i.hot=e,i.next=(f,T,g)=>{let d=e.find(M=>M[0]===f);if(!d)return e.find(M=>M[0]==="go"||M[0]==="on")?.[0]||"";let x=d[1]+d[3]/2,b=d[2]+d[4]/2,v=f,y=1e9;for(let M of e){if(M===d)continue;let m=M[1]+M[3]/2-x,S=M[2]+M[4]/2-b,C=m*T+S*g,E=Math.abs(m*g)+Math.abs(S*T);if(C<40)continue;let O=C+E*1.6;O<y&&(y=O,v=M[0])}return v},i}var gd=new Float64Array(1),pd=new Int32Array(gd.buffer);function vd(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let M of n)s+=M.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,l=e*.5,u=Math.pow(10,Math.log10(1/e)),h=l*u,p=new Float64Array(r*s),c=0;for(let M of n){let m=M.itemSize;for(let S=0;S<r;S++)for(let C=0;C<m;C++){let E=Math.trunc(M.getComponent(S,C)*u+h)+0;p[S*s+c+C]=E===E?E:.5}c+=m}let o=1;for(;o<r*2;)o<<=1;let _=o-1,f=new Uint32Array(o).fill(4294967295),T=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),d=new Uint32Array(a),x=0;for(let M=0;M<a;M++){let m=t?t.getX(M):M,S=T[m];if(S===4294967295){let C=m*s,E=-2128831035;for(let U=0;U<s;U++)gd[0]=p[C+U],E^=pd[0]^pd[1],E=Math.imul(E,2654435761),E^=E>>>16;E=Math.imul(E,2246822507),E^=E>>>13,E=Math.imul(E,3266489909),E^=E>>>16;let O=E&_;for(;;){let U=f[O];if(U===4294967295){g[x]=m,S=x++,f[O]=m;break}let F=U*s,k=!0;for(let Z=0;Z<s;Z++)if(p[F+Z]!==p[C+Z]){k=!1;break}if(k){S=T[U];break}O=O+1&_}T[m]=S}d[M]=S}let b=g.subarray(0,x),v=new Map,y=i.clone();for(let M in i.attributes)y.setAttribute(M,md(i.attributes[M],b,v));for(let M in i.morphAttributes)y.morphAttributes[M]=i.morphAttributes[M].map(m=>md(m,b,v));return y.setIndex(x>65535?new Ms(d.buffer,1):new bs(d,1)),y}function md(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let u=new s.array.constructor(e.length*r);for(let h=0;h<e.length;h++)for(let p=0;p<r;p++)u[h*r+p]=s.array[e[h]*r+p];a=n?new s.constructor(u,r,s.meshPerAttribute):new i.constructor(u,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let l=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return l.name=i.name,n||(l.gpuType=i.gpuType),l}var Wc=i=>282*i+418*i*i*i,bv=i=>{let e=Pe(i/700,-1,1);for(let t=0;t<7;t++)e-=(Wc(e)-i)/(282+1254*e*e);return e},vr=(i,e,t)=>{let n=Pe((t-i)/(e-i));return n*n*(3-2*n)},xd=i=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${i},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`;async function yd(i,e){let t=dn||fn,n=await(await us("rail.bin")).arrayBuffer(),s=new DataView(n).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s))),a=4+s,l=j=>{let pe=new Int16Array(n,a,j);return a+=j*2,pe},u=j=>{let pe=new Uint8Array(n,a,j);return a+=j,pe},{X0:h,X1:p,PIECES:c}=r,o=Float32Array.from(l(r.line),j=>j/4),_=Float32Array.from(l(r.route*2),j=>j/5),f=l(r.houses*6),T=l(r.trees*2),g=u(r.trees),d=u(r.trees*3),x=(p-h)/c,b=await Promise.all(Array.from({length:c},(j,pe)=>Vn(`rail_${pe}.webp`,{aniso:t?4:12,size:fn?[1024,512]:0}))),v=new Fn;v.visible=!1,i.add(v);let y=(j,pe,Me)=>(j.frustumCulled=!1,j.renderOrder=pe,j.box=Me,v.add(j),j),M=e.h,m=r.line,S=j=>{let pe=Pe((j-h)/(p-h)*(m-1),0,m-1.001),Me=Math.floor(pe);return mt(o[Me],o[Me+1],pe-Me)},C=Float32Array.from({length:m},(j,pe)=>M(h+pe/(m-1)*(p-h),o[pe])),E=C.map((j,pe)=>{let Me=0,ae=0;for(let Re=-18;Re<=18;Re++){let Xe=Math.exp(-Re*Re/120);Me+=C[Pe(pe+Re,0,m-1)]*Xe,ae+=Xe}return Me/ae}),O=j=>{let pe=Pe((j-h)/(p-h)*(m-1),0,m-1.001),Me=Math.floor(pe);return mt(E[Me],E[Me+1],pe-Me)},U=(j,pe)=>{let Me=M(j,pe);if(j<h||j>p)return Me;let ae=Math.abs(pe-S(j));return ae>160?Me:mt(Me,O(j),vr(160,14,ae)*vr(h,h+200,j)*vr(p,p-200,j))},F=t?34:68,k=t?26:44;b.forEach((j,pe)=>{let Me=[],ae=[],Re=[];for(let We=0;We<=k;We++)for(let et=0;et<=F;et++){let Ke=h+(pe+et/F)*x,dt=We/k*2-1,q=S(Ke)+Wc(dt);Me.push(Ke,U(Ke,q),q),ae.push(et/F,We/k)}for(let We=0;We<k;We++)for(let et=0;et<F;et++){let Ke=We*(F+1)+et;Re.push(Ke,Ke+F+1,Ke+1,Ke+1,Ke+F+1,Ke+F+2)}let Xe=new Wt;Xe.setAttribute("position",new gt(Me,3)),Xe.setAttribute("uv",new gt(ae,2)),Xe.setIndex(Re),y(new ft(Xe,kt("varying vec2 vU;","vP=position-uO; vU=uv;",e.skin+(t?" c*=1.+(1.-smoothstep(60.,420.,d))*(ns(vec3(w.xz*2.3,5.))-.5)*.6;":"").concat(t?"":" { float q=1.-smoothstep(60.,420.,d); if(q>0.) c*=1.+q*((ns(vec3(w.xz*2.3,5.))-.5)*.5+(ns(vec3(w.xz*.9,2.))-.5)*.3); }")+` al=smoothstep(1.,.88,abs(vU.y*2.-1.))*smoothstep(${h}.,${h+160}.,w.x)*smoothstep(${p}.,${p-160}.,w.x);`,{blend:bn,write:!0,def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:j},uS:{value:e.shade},uW:{value:0}},vend:xd("1.012")})),-5,[J(h+(pe+.5)*x,20,S(h+(pe+.5)*x)),1e3])});let Z=(r.route-1)*10,de=(j,pe)=>{let Me=Pe(j/10,0,r.route-1.001),ae=Math.floor(Me),Re=Me-ae;return pe.x=mt(_[ae*2],_[ae*2+2],Re),pe.z=mt(_[ae*2+1],_[ae*2+3],Re),pe.y=O(pe.x)+.72*Yt,pe};{let j=[],pe=[],Me=[],ae=[[-4.6,-.6],[-2.5,.42],[2.5,.42],[4.6,-.6]],Re=J(),Xe=J();for(let et=0;et<r.route;et++){de(et*10-5,Re),de(et*10+5,Xe);let Ke=Xe.x-Re.x,dt=Xe.z-Re.z,q=Math.hypot(Ke,dt)||1;de(et*10,Re);for(let[It,pt]of ae)j.push(Re.x-dt/q*It*Yt,Re.y+(pt-.72)*Yt,Re.z+Ke/q*It*Yt),pe.push(It,et*10);if(et)for(let It=0;It<3;It++){let pt=(et-1)*4+It;Me.push(pt,pt+4,pt+1,pt+1,pt+4,pt+5)}}let We=new Wt;We.setAttribute("position",new gt(j,3)),We.setAttribute("uv",new gt(pe,2)),We.setIndex(Me),y(new ft(We,kt("varying vec2 vU;","vP=position-uO; vU=uv;","vec3 w=vP+uO; float d=length(vP), n=ns(w*3.1), n2=ns(w*.35); vec3 t=mix(vec3(.13,.115,.10),vec3(.25,.23,.205),n*.6+n2*.4); float fw=fwidth(vU.y), sl=smoothstep(.0,.06+fw,.21-abs(fract(vU.y/.72)-.5)*.72)*step(abs(vU.x),1.62); sl=mix(sl,.5*step(abs(vU.x),1.62),smoothstep(.25,.8,fw)); t=mix(t,vec3(.085,.062,.045)*(.7+.6*n),sl*.85); t=mix(t,vec3(.07,.055,.045),smoothstep(.5,.0,abs(abs(vU.x)-.9))*.45); float fx=fwidth(vU.x), r=smoothstep(.075+fx,.075-fx*.3,abs(abs(vU.x)-.9))*min(1.,.16/(fx+.001)); vec3 v=normalize(vP), rf=reflect(v,vec3(0.,1.,0.)); c=t*(SC*uSun.y*.62+vec3(.36,.47,.66)*.9); c=mix(c,vec3(.16,.15,.15)*SC*.5+sky(rf)*.55+SC*pow(max(dot(rf,uSun),0.),40.)*.8,r); c=air(c,vP);",{side:Xt,vend:xd("1.004")})),-5)}let I=new Map,Y=j=>{let pe=new Fr(1,j);return pe.deleteAttribute("normal"),pe.deleteAttribute("uv"),vd(pe,.001)},ee=cs?[Y(2),Y(1),Y(0)]:[Y(1),Y(0)];for(let j=0;j<r.trees;j++){let pe=T[j*2]/5,Me=T[j*2+1]/5;if(Math.abs(pe+2250)<345&&Math.abs(Me-6775)<205)continue;let ae=Math.floor((pe-h)/380)*2+(Math.abs(Me-S(pe))>260?1:0);(I.get(ae)||I.set(ae,[]).get(ae)).push(j)}let V=kt("varying vec3 vN,vC,vL; varying float vH;","float id=fract(iT.x*.731+iT.z*.317), dark=dot(iC,vec3(.33)); float cone=step(.66-smoothstep(.34,.2,dark)*.3,id); vec3 p=position; float k=.72+.56*ns(p*2.3+iT.xzy*.7); p*=k; float t=clamp(p.y*.5+.5,0.,1.); vec3 q=mix(vec3(p.x*1.04,p.y*1.12+1.02,p.z*1.04),vec3(p.x*mix(1.0,.16,t),t*3.7,p.z*mix(1.0,.16,t)),cone); vP=vec3(iT.x,iT.y,iT.z)+q*iT.w-uO; vN=normalize(mix(position,vec3(position.x,.45,position.z),cone)); vL=position*2.+id*9.; vH=mix(p.y*.5+.5,t*.8+.2,cone); vec2 su=(iT.xz)/36000.+.5; float sh=texture2D(uS,su).r; vC=pow(iC*(.86+.26*fract(id*7.3)),vec3(2.2))*vec3(1.04,1.,.72)*mix(vec3(.34,.42,.50),vec3(1.95,1.76,1.40),sh);",(t?"float n=smoothstep(.2,.8,ns(vL*3.6)); vec3 N=normalize(normalize(vN)+(n-.5)*.8); float nl=clamp(dot(N,uSun)*.7+.30,0.,1.); c=vC*(.18+1.25*nl)*(.22+.85*clamp(vH,0.,1.))*(.45+.92*n);":"float far=smoothstep(160.,700.,length(vP)); float n=ns(vL*2.4)*.45+ns(vL*6.3)*.35+ns(vL*15.)*.2; n=mix(smoothstep(.22,.78,n),.5,far*.5); vec3 N=normalize(normalize(vN)+(vec3(ns(vL*4.),ns(vL*4.+7.),ns(vL*4.+13.))-.5)*1.3); float nl=clamp(dot(N,uSun)*.7+.30,0.,1.); c=vC*(.16+1.25*nl)*(.22+.85*clamp(vH,0.,1.))*(.38+1.05*n); ")+"c+=vC*pow(max(dot(normalize(vP),uSun),0.),4.)*.5; c=air(c,vP);",{vdef:"attribute vec4 iT; attribute vec3 iC; uniform sampler2D uS; float h2(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); } float ns(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h2(i),h2(i+vec3(1,0,0)),f.x),mix(h2(i+vec3(0,1,0)),h2(i+vec3(1,1,0)),f.x),f.y),mix(mix(h2(i+vec3(0,0,1)),h2(i+vec3(1,0,1)),f.x),mix(h2(i+vec3(0,1,1)),h2(i+vec3(1,1,1)),f.x),f.y),f.z); }",u:{uS:{value:e.shade}}}),re=[];for(let j of I.values()){let pe=new Float32Array(j.length*4),Me=new Uint8Array(j.length*3),ae=J();j.forEach((We,et)=>{let Ke=T[We*2]/5,dt=T[We*2+1]/5;pe.set([Ke,U(Ke,dt),dt,g[We]/16*(t?1.24:1)],et*4),Me.set(d.subarray(We*3,We*3+3),et*3),ae.x+=Ke/j.length,ae.z+=dt/j.length});let Re=new Tn(pe,4),Xe=new Tn(Me,3,!0);re.push({c:ae.setY(20),n:j.length,m:ee.map(We=>{let et=new si;return et.setAttribute("position",We.attributes.position),et.setIndex(We.index),et.setAttribute("iT",Re),et.setAttribute("iC",Xe),y(new ft(et,V),-6)})})}{let j=Array.from({length:c},()=>({p:[],n:[],t:[],k:[],ix:[]})),pe=J(),Me=J(),ae=J();for(let Re=0;Re<r.houses;Re++){let[Xe,We,et,Ke,dt,q]=[f[Re*6]/5,f[Re*6+1]/5,f[Re*6+2]/20,f[Re*6+3]/20,f[Re*6+4]/1e3,f[Re*6+5]],It=Pe(Math.floor((Xe-h)/x),0,c-1),pt=j[It],Ut=Math.cos(dt),ke=Math.sin(dt),ot=U(Xe,We)-.4,Qe=Re*7919%101/101,ht=et*Ke,N=q===1?ht>2500?9:6.5:q===2?9:ht<45?2.7:4.3+Qe*1.7,A=q===1?0:q===2?Ke*.75:Math.min(ht<45?1.2:6,Ke*.42),W=(ze,z,ve)=>[Xe+ze*Ut-ve*ke,ot+z,We+ze*ke+ve*Ut],Ue=([ze,,z])=>[(ze-h)/x-It,(bv(z-S(ze))+1)/2],be=(ze,z,ve)=>{let Fe=pt.p.length/3;pe.set(...ze[0]),Me.set(...ze[1]).sub(pe),ae.set(...ze[2]).sub(pe),Me.cross(ae).normalize(),ze.forEach((Be,Ee)=>{pt.p.push(...Be),pt.n.push(Me.x,Me.y,Me.z),pt.t.push(...ve?ve[Ee]:Ue(Be)),pt.k.push(z)});for(let Be=1;Be+1<ze.length;Be++)pt.ix.push(Fe,Fe+Be,Fe+Be+1)},oe=et/2,xe=Ke/2,ge=q===0?1+Qe*.98:2.05+Qe*.4,se=N+.4,He=.5;if(be([W(-oe,0,xe),W(oe,0,xe),W(oe,se,xe),W(-oe,se,xe)],ge,[[0,0],[et,0],[et,se],[0,se]]),be([W(oe,0,-xe),W(-oe,0,-xe),W(-oe,se,-xe),W(oe,se,-xe)],ge,[[0,0],[et,0],[et,se],[0,se]]),A){be([W(oe,0,xe),W(oe,0,-xe),W(oe,se,-xe),W(oe,se+A,0),W(oe,se,xe)],ge,[[0,0],[Ke,0],[Ke,se],[xe,se+A],[0,se]]),be([W(-oe,0,-xe),W(-oe,0,xe),W(-oe,se,xe),W(-oe,se+A,0),W(-oe,se,-xe)],ge,[[0,0],[Ke,0],[Ke,se],[xe,se+A],[0,se]]);let ze=A/xe*He;be([W(-oe-He,se-ze,xe+He),W(oe+He,se-ze,xe+He),W(oe+He,se+A,0),W(-oe-He,se+A,0)],0),be([W(oe+He,se-ze,-xe-He),W(-oe-He,se-ze,-xe-He),W(-oe-He,se+A,0),W(oe+He,se+A,0)],0)}else be([W(oe,0,xe),W(oe,0,-xe),W(oe,se,-xe),W(oe,se,xe)],ge,[[0,0],[Ke,0],[Ke,se],[0,se]]),be([W(-oe,0,-xe),W(-oe,0,xe),W(-oe,se,xe),W(-oe,se,-xe)],ge,[[0,0],[Ke,0],[Ke,se],[0,se]]),be([W(-oe,se,xe),W(oe,se,xe),W(oe,se,-xe),W(-oe,se,-xe)],0);if(q===2){let ze=Math.min(3.4,xe*.8),z=27,ve=-oe+ze,Fe=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let Be=0;Be<4;Be++){let[Ee,Ve]=Fe[Be],[ct,Ne]=Fe[(Be+1)%4];be([W(ve+Ee*ze,0,Ve*ze),W(ve+ct*ze,0,Ne*ze),W(ve+ct*ze,z,Ne*ze),W(ve+Ee*ze,z,Ve*ze)],2.1,[[0,0],[ze*2,0],[ze*2,z],[0,z]]),be([W(ve+Ee*ze*1.12,z-.3,Ve*ze*1.12),W(ve+ct*ze*1.12,z-.3,Ne*ze*1.12),W(ve,z+15,0)],3,[[0,0],[1,0],[.5,1]])}}}j.forEach((Re,Xe)=>{if(!Re.ix.length)return;let We=new Wt;We.setAttribute("position",new gt(Re.p,3)),We.setAttribute("nor",new gt(Re.n,3)),We.setAttribute("uv",new gt(Re.t,2)),We.setAttribute("k",new gt(Re.k,1)),We.setIndex(Re.ix),y(new ft(We,kt("varying vec2 vU; varying vec3 vN; varying float vK;","vP=position-uO; vU=uv; vN=nor; vK=k;","vec3 w=vP+uO, n=normalize(vN); float nl=max(dot(n,uSun),0.), sh=texture2D(uS,w.xz/36000.+.5).r; if(vK<.5){ c=texture2D(uA,vU).rgb*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*(.62+.62*nl)*(.86+.28*ns(w*vec3(1.7,5.,1.7))); } else if(vK>2.5){ c=vec3(.10,.115,.12)*(SC*nl*.8*sh+vec3(.36,.47,.66)); } else { float r=fract(vK); vec3 t=mix(vec3(.62,.56,.43),mix(vec3(.66,.63,.58),vec3(.55,.42,.27),step(.75,r)),step(.35,r)); t*=.84+.2*ns(w*.8)-.25*smoothstep(1.4,.2,vU.y); vec2 q=vec2(fract(vU.x/2.7),fract((vU.y-.55)/2.75)); float f=max(fwidth(vU.x),fwidth(vU.y)), e=.02+f*.35; float wi=smoothstep(.17-e,.17+e,.5-abs(q.x-.5)-.17)*smoothstep(-e,e,.24-abs(q.y-.5))*smoothstep(1.6,.4,f); if(vK>2.){ t=mix(vec3(.36,.35,.32),vec3(.55,.50,.40),step(.2,r))*(.8+.25*ns(w*.8))*(1.-.12*smoothstep(.0,.12,abs(fract(vU.x/1.2)-.5)-.40)*smoothstep(1.,.2,f)); wi=0.; } t=mix(t,vec3(.05,.06,.07),wi*.85); c=t*(SC*nl*.62*sh+vec3(.36,.47,.66)*.72+vec3(.05,.06,.035)); } c=air(c,vP);",{side:Xt,vdef:"attribute vec3 nor; attribute float k;",def:"uniform sampler2D uA,uS;",u:{uA:{value:b[Xe]},uS:{value:e.shade}}})),-6,[J(h+(Xe+.5)*x,10,S(h+(Xe+.5)*x)),1e3])})}{let j=[[.16,8.4,.16,0,4.2],[2.3,.13,.13,0,7.9],[1.8,.13,.13,0,7.2]],pe=[],Me=[];for(let[et,Ke,dt,,q]of j){let It=new Ri(et*1.3,Ke,dt*1.3).toNonIndexed();It.translate(0,q,0),pe.push(...It.attributes.position.array),Me.push(...It.attributes.normal.array)}let ae=new si;ae.setAttribute("position",new gt(pe,3)),ae.setAttribute("nor",new gt(Me,3));let Re=[],Xe=J(),We=J();for(let et=60;et<Z-60;et+=52){de(et-4,Xe),de(et+4,We);let Ke=Math.atan2(We.x-Xe.x,We.z-Xe.z);de(et,Xe);let dt=Xe.x-Math.cos(Ke)*10,q=Xe.z+Math.sin(Ke)*10;Re.push(dt,U(dt,q),q,Ke)}ae.setAttribute("iT",new Tn(new Float32Array(Re),4)),y(new ft(ae,kt("varying vec3 vN;","float s=sin(iT.w),k=cos(iT.w); mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*position+iT.xyz-uO; vN=R*nor;","c=vec3(.13,.10,.075)*(SC*max(dot(normalize(vN),uSun),0.)*.7+vec3(.36,.47,.66)*.8); c=air(c,vP);",{vdef:"attribute vec3 nor; attribute vec4 iT;"})),-6)}let Ie=110,st=new si,fe=new En(2,2),L=new Tn(new Float32Array(Ie*4),4),X=new Tn(new Float32Array(Ie*4),4);st.setIndex(fe.index),st.setAttribute("position",fe.attributes.position),L.setUsage(Kn),X.setUsage(Kn),st.setAttribute("iA",L),st.setAttribute("iB",X);let D=y(new ft(st,kt("varying vec2 vU; varying float vK;","vec2 f=vec2(sin(iB.x),cos(iB.x)); vP=iA.xyz-uO+vec3(f.x*position.y*iB.z+f.y*position.x*iB.y,0.,f.y*position.y*iB.z-f.x*position.x*iB.y); vU=position.xy; vK=iB.w; ","if(vK<0.){ vec3 w=vP+uO; float r=length(vU)+(ns(w*.45)-.5)*.5+(ns(w*1.6)-.5)*.2; al=smoothstep(.95,.35,r)*.92; c=mix(vec3(.012),vec3(.09,.066,.045),smoothstep(.30,.62,r)); c=air(c,vP)*al; } else { vec2 q=abs(vU); al=smoothstep(1.,.62,q.x)*smoothstep(1.,.9,q.y)*vK; c=vec3(0.); }",{side:Xt,blend:Bn,vdef:"attribute vec4 iA,iB;",end:"gl_FragColor.rgb*=gl_FragColor.a>0.?1.:0.;"})),-4),P=[],B=0,te=j=>{for(let pe of e.lands){let Me=pe.geometry.attributes.position,ae=Me.array;if(pe.flat0||=ae.slice(),!j)ae.set(pe.flat0);else for(let Re=0;Re<ae.length;Re+=3){let Xe=ae[Re],We=Math.abs(ae[Re+2]-S(Xe));Xe>h+200&&Xe<p-200&&We<600&&(ae[Re+1]-=45*vr(600,470,We)*vr(h+200,h+420,Xe)*vr(p-200,p-420,Xe))}Me.needsUpdate=!0}},G=J(),H=J();return{G:v,h:U,spot:de,mid:S,level:O,side:Wc,LEN:Z,end:r.end*10,maps:b,SUN:Yi,show(j){j!==v.visible&&te(j),v.visible=j,e.h=j?U:M},get on(){return v.visible},hole(j,pe){P.unshift([j.x,U(j.x,j.z)+.25,j.z,Math.random()*6,pe]),P.length=Math.min(P.length,26)},clean(){P.length=0},begin(){B=0},shadow(j,pe,Me,ae,Re){B>=Ie||(L.setXYZW(B,j.x,j.y,j.z,0),X.setXYZW(B++,pe,Me,ae,Re))},update(j,pe){if(!v.visible)return;for(let ae of P){if(B>=Ie)break;L.setXYZW(B,ae[0],ae[1],ae[2],0),X.setXYZW(B++,ae[3],ae[4],ae[4],-1)}st.instanceCount=B,D.visible=B>0,L.needsUpdate=X.needsUpdate=!0,pe.getWorldDirection(H);let Me=(ae,Re)=>{G.copy(ae).sub(j);let Xe=G.length();return Xe<Re*1.6||G.dot(H)>Xe*.42-Re};for(let ae of v.children)ae.box&&(ae.visible=Me(ae.box[0],ae.box[1]));for(let ae of re){let Re=G.copy(ae.c).sub(j).length(),Xe=Re<(t?2700:6e3)&&Me(ae.c,420),We=t?Re<400?0:1:Re<430?0:Re<1300?1:2,et=t?Pe(1.02-Re/2600,.3,.62)*(.45+.55*e.share):1;ae.m.forEach((Ke,dt)=>{Ke.visible=Xe&&dt===We,Ke.geometry.instanceCount=Math.ceil(ae.n*et)})}}}}var ml=1024,la=704,pl=(i,e)=>i.font=`${e}px Secular, sans-serif`,gl=100,qc=700,Xc=i=>Pe((i-gl)/(qc-gl),-.04,1.04)*300-150,Mv=()=>{let i=Object.assign(document.createElement("canvas"),{width:ml,height:1024}),e=i.getContext("2d");e.textAlign="center",e.textBaseline="middle";let t=e.createLinearGradient(0,0,0,la);t.addColorStop(0,"#33363a"),t.addColorStop(.5,"#1d1f22"),t.addColorStop(1,"#141517"),e.fillStyle=t,e.beginPath(),e.roundRect(4,4,262,la-8,44),e.fill(),e.strokeStyle="#5b5f63",e.lineWidth=7,e.stroke(),e.fillStyle="#050506",e.beginPath(),e.roundRect(120,104,32,496,16),e.fill(),e.strokeStyle="#6d7176",e.lineWidth=4,e.stroke();for(let a=0;a<=10;a++){let l=152+a*40,u=a%5===0;e.strokeStyle=u?"#dfe6c4":"#7d8071",e.lineWidth=u?8:4;for(let h of[-1,1])e.beginPath(),e.moveTo(136+h*34,l),e.lineTo(136+h*(u?72:54),l),e.stroke()}e.fillStyle="#fff",pl(e,64),e.fillText("\u05DE\u05D4\u05E8",136,58),e.fillText("\u05DC\u05D0\u05D8",136,650),e.save(),e.translate(660,352);let n=e.createLinearGradient(-300,-300,300,300);n.addColorStop(0,"#8b9094"),n.addColorStop(.45,"#33363a"),n.addColorStop(1,"#16181a"),e.fillStyle=n,e.beginPath(),e.arc(0,0,346,0,7),e.fill();let s=e.createRadialGradient(0,-70,30,0,0,320);s.addColorStop(0,"#1d2023"),s.addColorStop(1,"#08090a"),e.fillStyle=s,e.beginPath(),e.arc(0,0,316,0,7),e.fill(),e.strokeStyle=e.fillStyle="#eef2d8";for(let a=gl;a<=qc;a+=20){let l=Xc(a)*Math.PI/180,u=a%100===0;e.lineWidth=u?12:5,e.beginPath(),e.moveTo(Math.sin(l)*272,-Math.cos(l)*272),e.lineTo(Math.sin(l)*(u?232:252),-Math.cos(l)*(u?232:252)),e.stroke(),u&&a>gl&&a<qc&&(pl(e,62),e.fillText(a,Math.sin(l)*184,-Math.cos(l)*184+4))}pl(e,36),e.fillStyle="#b8bda5",e.fillText("\u05E7\u05DE\u05F4\u05E9",0,262),e.restore(),e.fillStyle="#fff",pl(e,150);for(let a=0;a<10;a++)e.fillText(a,50+a*100,790);let r=new Ai(i);return r.flipY=!1,r.anisotropy=8,r};function _d(i){let e={t:{value:Mv()},n:{value:0},k:{value:0},tr:{value:0},b:{value:-9},d:{value:new le},s:{value:0},lit:{value:0}},t=new ft(new En(1,la/ml),new xn({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 u; void main(){ u=vec2(uv.x*1024.,(1.-uv.y)*704.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D t; uniform float n,k,tr,b,s,lit; uniform vec3 d; varying vec2 u;
    void main(){ float w=fwidth(u.y)*.8+.5; vec4 c=texture2D(t,u/1024.); vec3 up=vec3(.35,1.,.42), dn=vec3(1.,.55,.16), go=tr>0.?up:dn; float g=min(1.,abs(tr)); vec2 p=u-vec2(660.,352.); float r=length(p);
      if(u.x<275.){ float on=u.y<100.?smoothstep(.1,.3,k):u.y>610.?smoothstep(.1,.3,-k):-1.; if(on>=0.) c.rgb=mix(c.rgb,mix(vec3(.72),(u.y<100.?up:dn)*1.15,on),smoothstep(.35,.7,c.r));
        float y=352.-k*200.; vec3 kc=k>.01?up:k<-.01?dn:vec3(.92); float in1=smoothstep(w,-w,abs(u.x-136.)-11.)*step(min(y,352.),u.y)*step(u.y,max(y,352.)); c.rgb=mix(c.rgb,kc,in1);
        vec2 q=abs(u-vec2(136.,y))-vec2(74.,16.); float e=length(max(q,0.))+min(max(q.x,q.y),0.)-20.; c.rgb*=1.-.6*smoothstep(26.,0.,e); float sh=clamp(.5-(u.y-y)/72.,0.,1.); vec3 kn=mix(vec3(.30,.02,.01),vec3(.95,.16,.09),sh)+.35*smoothstep(.72,.9,sh); kn=mix(kn,vec3(1.),.8*smoothstep(3.+w,3.,abs(u.y-y))); c.rgb=mix(c.rgb,kn,smoothstep(w,-w,e)); }
      else if(r<330.){ float a=atan(p.x,-p.y); float arc=smoothstep(w,-w,abs(r-294.)-15.); c.rgb=mix(c.rgb,vec3(.07),arc*step(abs(a),2.62)); c.rgb=mix(c.rgb,mix(vec3(.55,.80,.95),go,g),arc*step(-2.62,a)*step(a,n));
        if(b>-5.){ vec2 x=vec2(sin(b),-cos(b)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))); float z=max(ac-(al-262.)*.62,al-318.); c.rgb=mix(c.rgb,vec3(0.),smoothstep(6.+w,6.,z)); c.rgb=mix(c.rgb,vec3(1.,.79,.2),smoothstep(w,-w,z)); }
        vec2 q=p-vec2(0.,176.); float i=floor(q.x/74.+1.5); if(i>=0.&&i<3.&&abs(q.y)<56.){ float v=i<.5?d.x:i<1.5?d.y:d.z; vec2 f=vec2((q.x/74.+1.5-i)*100.,q.y/.74); c.rgb=mix(c.rgb,mix(vec3(1.),go,g*.8),textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).r*step(.5,textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).a)); }
        vec2 h=vec2(abs(p.x),(p.y+88.)*sign(tr)); float ch=0.; for(int j=0;j<3;j++){ float jj=float(j), z=abs(h.y+(jj-1.)*34.-h.x*.62+16.)-8.; ch=max(ch,smoothstep(w,-w,z)*step(h.x,52.)*(.35+.65*step(abs(mod(s,3.)-jj-.5),.5))); } c.rgb=mix(c.rgb,go,ch*smoothstep(.15,.5,g));
        vec2 x=vec2(sin(n),-cos(n)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))), nd=max(ac-mix(13.,4.,clamp(al/270.,0.,1.)),max(al-272.,-al-50.)); c.rgb*=1.-.5*smoothstep(16.,0.,nd); c.rgb=mix(c.rgb,vec3(1.,.36,.16),smoothstep(w,-w,nd)); c.rgb=mix(c.rgb,vec3(.13),smoothstep(w,-w,r-30.)); }
      c.rgb*=1.+.25*lit; if(c.a<.02) discard; gl_FragColor=c; }`}));t.renderOrder=4,t.frustumCulled=!1,i.add(t);let n=0,s=0,r=0,a=0,l=0,u=new le,h=(p,c,o)=>(u.set(p/ml-.5,(.5-c/la)*la/ml,0).applyMatrix4(t.matrixWorld).project(o),[(u.x+1)/2*innerWidth,(1-u.y)/2*innerHeight]);return{mesh:t,u:e,finger(p,c,o){if(!t.visible)return 0;let[_,f]=h(136,20,o),[T,g]=h(136,684,o),d=Math.max(26,(g-f)*.26);return Math.abs(p-(_+T)/2)<d&&c>f-10&&c<g+10?(g-f)*400/664:0},draw(p,{v:c,mark:o,lever:_,moving:f,on:T,half:g,xr:d},x){if(t.visible=T,!T){n=c,s=0;return}let b=c*3.6;s=mt(s,(c-n)/Math.max(p,.004),Zt(p,5)),n=c,e.tr.value=Pe(s/7,-1,1)*(Math.abs(s)>.9?1:0),e.s.value=(e.s.value+p*7)%3,e.n.value=mt(e.n.value,Xc(b)*Math.PI/180,Zt(p,12)),e.b.value=o?Xc(o*3.6)*Math.PI/180:-9,e.k.value=_;let v=Math.round(Pe(b,0,999)/5)*5;e.d.value.set(Math.floor(v/100),Math.floor(v/10)%10,v%10);let y=Math.round(_*10);y!==a&&(a=y,x(y)),l=f?1.2:l-p,r=mt(r,l>0?1:0,Zt(p,9)),e.lit.value=r;let M=(d?.142:.176)*(1+.3*r),m=g*.43-M/2-.004,S=Pe((.25-m)/.06);t.scale.setScalar(M),d?t.position.set(-.215+.017*r,-.062+.016*r,-.43):t.position.set(-Math.min(.274+.016*r,m),-.106+.075*S+.028*r,-.43),t.rotation.set(-.2,.42,0,"YXZ")}}}var Ln=i=>document.getElementById(i),an=new nl({antialias:!0,powerPreference:"high-performance"}),wn=new fi,pn=new Rn(68,innerWidth/innerHeight,.07,9e4),yi=new Fn,xr=Math.PI/180;an.toneMapping=ri;an.lightSky=new URLSearchParams(location.search).has("light");an.outputColorSpace=_n;an.setPixelRatio(Math.min(devicePixelRatio,1.5));an.xr.enabled=!0;an.xr.setReferenceSpaceType("local-floor");an.xr.setFoveation(1);document.body.prepend(an.domElement);wn.add(yi);yi.add(pn);var Yc=()=>{if(an.xr.isPresenting)return;let i=innerWidth/innerHeight;pn.aspect=i,pn.fov=i>1?68:90,pn.updateProjectionMatrix(),an.setSize(innerWidth,innerHeight)};Yc();addEventListener("resize",Yc);var vl=[],Fi=i=>{let e=String(i?.message||i).slice(0,300);if(vl.length>3||vl.includes(e))return;vl.push(e),console.error(i);let t=Ln("fault")||Ln("page").appendChild(Object.assign(document.createElement("p"),{id:"fault",dir:"ltr"}));t.style.cssText="font:15px/1.4 monospace;color:#ffb0a0",t.textContent=vl.join(" | ")};an.debug.onShaderError=(i,e,t,n)=>Fi("shader: "+(i.getShaderInfoLog(t)||"")+(i.getShaderInfoLog(n)||"")+(i.getProgramInfoLog(e)||""));an.domElement.addEventListener("webglcontextlost",()=>Fi("graphics memory lost"));addEventListener("error",i=>Fi(i.error||i.message));addEventListener("unhandledrejection",i=>Fi(i.reason));(async()=>{let i=0,e=()=>{Ln("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.min(99,Math.round(++i/17*100))}%`};await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]),await rl(),e();let[t,n,s,r,a]=await Promise.all([zh(wn,e,an),Vh(wn,e),Gh(wn,an),Wh(wn),hd(wn)]),l={mode:"menu",flip:localStorage.getItem("air-flip")==="1",how:"",help:[],paused:!1},u=dd(wn),h=fd(),p=fr(3.2,.52,1280),c=fr(1,.3,256);wn.add(h,p,c),p.renderOrder=28,c.renderOrder=21;let o=1,_=0,f="go",T=()=>{},g=_d(s.G),d={id:null,way:0,y:0,from:0},x=(K,he=1.8,Ae="#ffffff")=>{p.draw(K+Ae,(Se,Ye,yt)=>{Se.shadowColor="rgba(0,0,0,.6)",Se.shadowBlur=18,ei(Se,118);let _t=Se.measureText(K).width;_t>Ye*.94&&ei(Se,118*Ye*.94/_t),Se.lineJoin="round",Se.lineWidth=16,Se.strokeStyle="rgba(8,12,18,.85)",Se.strokeText(K,Ye/2,yt/2),Se.shadowBlur=0,Se.fillStyle=Ae,Se.fillText(K,Ye/2,yt/2)}),_=o=he},b=ud(t,n,r,{shout:x,pulse:(K,he)=>T(K,he),hole:()=>s.hole(),whole:()=>s.whole(),end:()=>{l.mode="end",f=v.won?"next":"go",M=.7,document.exitPointerLock?.()}}),v=b.G,y=b.me,M=0,m=null,S=()=>m||=sa(wn).catch(K=>{throw m=null,K}),C=null,E=()=>C||=(l.wait=!0,Promise.all([yd(wn,t),S()]).then(([K,he])=>{b.train.equip(K,he),l.wait=!1,v.mission===9&&U()}).catch(K=>{C=null,l.wait=!1,l.lost=!0,Fi(K)})),O=null,U=()=>O||=(l.wait=!0,E().then(()=>Promise.all([us("roads.json").then(K=>K.json()),sa(wn,"field.bin",{jeep:"jeep",truck:"truck",half:"half",scout:"scout"},["jeep","truck","half","scout"])])).then(([K,he])=>{b.Fd.equip(K,he,b.train.R),l.wait=!1}).catch(K=>{O=null,l.wait=!1,Fi(K)})),F=K=>Object.fromEntries(K.map(he=>[he,he])),k=["hall","shop","main","brick","cool","stack","silo","ball","still","acid"],Z=["des","bism","trans","land","barge"],de=null,I=null,V={2:E,3:()=>de||=(l.wait=!0,E().then(()=>Promise.all([S(),sa(wn,"plant.bin",F(k),k,8,70)])).then(([K,he])=>{b.works.equip(b.train.R,K,he,wn),l.wait=!1}).catch(K=>{de=null,l.wait=!1,Fi(K)})),4:()=>I||=(l.wait=!0,Promise.all([S(),sa(wn,"fleet.bin",F(Z),Z,14,130)]).then(([K,he])=>{b.ships.equip(K,he,wn),l.wait=!1}).catch(K=>{I=null,l.wait=!1,Fi(K)})),9:U},re=K=>({2:b.train.ready,3:b.works.ready,4:b.ships.ready,9:b.Fd.ready})[K]??!0,Ie=K=>{v.kind=K,s.dress(K);for(let he in n.own)n.own[he].visible=he===K};Ie(localStorage.getItem("air-kind")in{p51:1,spit:1,f6f:1}?localStorage.getItem("air-kind"):"p51"),v.level=Pe(+(localStorage.getItem("air-level")??0),0,2);let st=K=>{v.mission=K,localStorage.setItem("air-mission",K),V[K]?.()};st([1,2,3,4,9].includes(+localStorage.getItem("air-mission"))?+localStorage.getItem("air-mission"):9);let fe=new ft(new En(2,2),new xn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{d:{value:0},h:{value:0},g:{value:0}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform float d,h,g; varying vec2 u; void main(){ float r=length(u); float p=h*smoothstep(.55,1.35,r)*.75, q=g*smoothstep(.45,1.2,r); float a=1.-(1.-d)*(1.-p)*(1.-q); gl_FragColor=vec4(vec3(.5,.02,.0)*p*(1.-d)/max(a,.001),a); }"}));fe.renderOrder=40,fe.frustumCulled=!1,wn.add(fe);let L=K=>{if(!K||M>0)return;Oe.switch(K!=="menu");let[he,Ae]=K.split(":");if(he==="next"){let Se=v.mission<4?v.mission+1:9;L("menu"),st(Se),qe(l.dev)}else if(he==="kind")Ie(Ae),localStorage.setItem("air-kind",Ae);else if(he==="mission")st(+Ae),qe(l.dev);else if(he==="level")v.level=+Ae,localStorage.setItem("air-level",Ae);else if(he==="flip")l.flip=!l.flip,localStorage.setItem("air-flip",l.flip?1:0);else if(he==="go"){if(!re(v.mission)){V[v.mission](),M=.3;return}qe(l.dev),l.mode="fly",l.paused=!1,s.whole(),b.start(),te.set(0,0,-1).applyQuaternion(y.q),D(),M=.4}else he==="on"?(l.mode="fly",l.paused=!1,Oe.loud(),D(),M=.3):he==="menu"&&(l.mode="menu",l.paused=!1,Oe.loud(),s.whole(),b.menu(),f="go",M=.3)},X=()=>{l.mode==="fly"&&(l.mode="pause",l.paused=!0,f="on",M=.3,Oe.guns(!1),document.exitPointerLock?.())},D=()=>{B.on&&!fn&&an.domElement.requestPointerLock?.()?.catch?.(()=>{})},P={},B={on:!1,fire:!1,rocket:!1,mx:0,my:0,look:0,x:0,y:0,held:!1},te=J(0,0,-1),G=new kr,H=J(),ce=new Xn;addEventListener("keydown",K=>{if(!K.repeat&&(P[K.code]=!0,!!B.on&&(K.code==="KeyP"&&(l.paused?L("on"):X()),K.code==="KeyQ"&&b.spin(-1)&&Oe.whizz(J(-3,0,0)),K.code==="KeyE"&&b.spin(1)&&Oe.whizz(J(3,0,0)),l.mode!=="fly"))){let he={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[K.code];he&&(f=h.next(f,...he)),(K.code==="Enter"||K.code==="Space")&&L(f)}}),addEventListener("keyup",K=>{P[K.code]=!1}),addEventListener("blur",()=>{for(let K in P)P[K]=!1;B.fire=B.rocket=!1});let j=an.domElement;j.addEventListener("contextmenu",K=>K.preventDefault());let pe=(K,he)=>(G.setFromCamera({x:K/innerWidth*2-1,y:1-he/innerHeight*2},pn),Me(G.ray)),Me=K=>{if(h.updateMatrixWorld(!0),ce.setFromNormalAndCoplanarPoint(J(0,0,1).transformDirection(h.matrixWorld),J().setFromMatrixPosition(h.matrixWorld)),!K.intersectPlane(ce,H))return null;let he=h.worldToLocal(H.clone());return Math.abs(he.x)<ks[0]/2&&Math.abs(he.y)<ks[1]/2?h.at(he.x,he.y):null};j.addEventListener("mousemove",K=>{if(!fn){if(document.pointerLockElement)B.mx+=K.movementX,B.my+=K.movementY;else if(l.mode!=="fly"){let he=pe(K.clientX,K.clientY);he&&he!==f&&Oe.hover(),he&&(f=he),j.style.cursor=he?"pointer":""}}}),j.addEventListener("mousedown",K=>{if(!(fn||!B.on)){if(l.mode!=="fly"){let he=pe(K.clientX,K.clientY);he&&L(he);return}if(!document.pointerLockElement)return D();K.button===2?B.rocket=!0:B.fire=!0}}),addEventListener("mouseup",K=>{K.button===2?B.rocket=!1:B.fire=!1}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&l.mode==="fly"&&B.on&&!fn&&X()});let ae={id:null,x:0,y:0,sx:0,sy:0},Re=Ln("pad");j.addEventListener("touchstart",K=>{K.preventDefault();for(let he of K.changedTouches)if(l.mode!=="fly"){let Ae=pe(he.clientX,he.clientY);Ae&&L(Ae)}else d.id===null&&(d.way=g.finger(he.clientX,he.clientY,pn))?Object.assign(d,{id:he.identifier,y:he.clientY,from:v.lever||0}):ae.id===null&&Object.assign(ae,{id:he.identifier,x:he.clientX,y:he.clientY,sx:0,sy:0})},{passive:!1});for(let K of["touchend","touchcancel"])j.addEventListener(K,he=>{for(let Ae of he.changedTouches)Ae.identifier===d.id&&(d.id=null)});j.addEventListener("touchmove",K=>{K.preventDefault();for(let he of K.changedTouches)if(he.identifier===d.id){let Ae=Pe(d.from+(d.y-he.clientY)/(d.way/2),-1,1);v.lever=Math.abs(Ae)<.12?0:Ae,ne("speed")}else if(he.identifier===ae.id){let Ae=Math.min(innerWidth,innerHeight)*.17;ae.sx=Pe((he.clientX-ae.x)/Ae,-1,1),ae.sy=Pe((he.clientY-ae.y)/Ae,-1,1)}},{passive:!1});for(let K of["touchend","touchcancel"])j.addEventListener(K,he=>{for(let Ae of he.changedTouches)Ae.identifier===ae.id&&(ae.id=null,ae.sx=ae.sy=0)});for(let[K,he]of[["bfire","fire"],["brock","rocket"]]){Ln(K).addEventListener("touchstart",Ae=>{Ae.preventDefault(),B[he]=!0},{passive:!1});for(let Ae of["touchend","touchcancel"])Ln(K).addEventListener(Ae,()=>{B[he]=!1})}Ln("broll").addEventListener("touchstart",K=>{K.preventDefault(),b.spin(ae.sx<0?-1:1)},{passive:!1}),Ln("bstop").addEventListener("touchstart",K=>{K.preventDefault(),X()},{passive:!1});let Xe=K=>[0,1].map(he=>{let Ae=an.xr[K](he);return Ae.addEventListener("connected",Se=>{Ae.userData.side=Se.data.handedness,Ae.userData.src=Se.data}),Ae.addEventListener("disconnected",()=>{Ae.userData.side=Ae.userData.src=null}),yi.add(Ae),Ae}),We=Xe("getControllerGrip"),et=Xe("getController"),Ke=(K,he=We)=>he.find(Ae=>Ae.userData.side===K),dt=K=>Ke(K)?.userData.src?.gamepad;T=(K,he)=>{for(let Ae of["left","right"])dt(Ae)?.hapticActuators?.[0]?.pulse?.(Pe(K),he)};let q=new ft(new Ts(.0025,.0025,1,6).rotateX(Math.PI/2).translate(0,0,-.5),new ws({color:"#ffd98a",transparent:!0,opacity:.75,depthTest:!1})),It=new ft(new Ur(.016,20),new ws({color:"#ffffff",depthTest:!1}));q.renderOrder=31,It.renderOrder=32,q.visible=It.visible=!1,wn.add(q,It);let pt="right",Ut={},ke=null,ot={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1},Qe=new Ct,ht=new Ct,N=new Ct,A=new Ct,W=new bt,Ue=new bt,be=new bt,oe=J(),xe=J(),ge=J(),se=J(1,1,1),He=new On(0,0,0,"YXZ"),ze=J(0,1,0),z=K=>{let he=Pe((Math.abs(K)-.05)/.95);return Math.sign(K)*he*(.68+.32*he)},ve=K=>Math.abs(K)<.12?0:(K-Math.sign(K)*.12)/.88,Fe=0,Be=(K,he)=>{Object.assign(ot,{x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1});let Ae=0;if(he){let Se=dt("left"),Ye=dt("right"),yt=!!Ye?.buttons[4]?.pressed,_t=!!Ye?.buttons[5]?.pressed,Le=!!Se?.buttons[5]?.pressed||!!Se?.buttons[4]?.pressed,we=(Ye?.buttons[0]?.value||0)>.5,De=(Se?.buttons[0]?.value||0)>.5,Te=ve(Ye?.axes[2]||0),nt=ve(Ye?.axes[3]||0),At=ve(Se?.axes[2]||0),zt=ve(Se?.axes[3]||0),qt=Ke("right"),Bt=!!ke;if((Ye?.buttons[1]?.value||0)>(ke?.3:.5)&&qt&&l.mode==="fly"){ke||(ke={q:qt.quaternion.clone().invert(),p:qt.position.clone(),x:0,y:0});let Dt=A.setFromAxisAngle(ze,-(St?.y||0));ht.copy(ke.q).premultiply(qt.quaternion),oe.set(0,1,0).applyQuaternion(ht).applyQuaternion(Dt),xe.copy(qt.position).sub(ke.p).applyQuaternion(Dt);let wt=Zt(K,22);ke.x=mt(ke.x,z(xe.x/.13+Math.atan2(oe.x,oe.y)/.75),wt),ke.y=mt(ke.y,z(xe.z/.13+Math.atan2(oe.z,oe.y)/.7),wt),Te=ke.x,nt=ke.y,ne("grab")}else ke=null;if(Bt!==!!ke&&T(ke?.6:.25,ke?35:20),l.mode==="fly"){ot.x=Te,Ae=nt,ot.yaw=At,ot.thr=-zt,ot.fire=we,ot.rocket=De||yt;let Dt=!!Ye?.buttons[3]?.pressed||_t;Dt&&!Ut.k&&b.spin(Te<0?-1:1)&&Oe.whizz(J(2,0,0)),Ut.k=Dt,Le&&!Ut.y&&X()}else{we&&!Ut.tr&&(pt==="right"?L(f):pt="right"),De&&!Ut.tl&&(pt==="left"?L(f):pt="left");let Dt=Math.abs(Te)>Math.abs(At)?Te:At,wt=Math.abs(nt)>Math.abs(zt)?nt:zt,ln=Math.max(Math.abs(Dt),Math.abs(wt))>.6;ln&&!Ut.big&&(f=Math.abs(Dt)>Math.abs(wt)?h.next(f,Math.sign(Dt),0):h.next(f,0,Math.sign(wt)),Ut.stick=3),Ut.big=ln,Le&&!Ut.y&&l.mode==="pause"&&L("on")}Object.assign(Ut,{tr:we,tl:De,y:Le}),Ut.stick=(Ut.stick||0)-K}else if(B.on){ot.thr=(P.KeyW?1:0)-(P.KeyS?1:0),ot.yaw=(P.KeyD?1:0)-(P.KeyA?1:0),ot.fire=B.fire||!!P.Space,ot.rocket=B.rocket||!!P.KeyX;let Se=(P.ArrowRight?1:0)-(P.ArrowLeft?1:0),Ye=(P.ArrowDown?1:0)-(P.ArrowUp?1:0);if(fn)ot.x=Math.sign(ae.sx)*Math.abs(ae.sx)**1.4,Ae=Math.sign(ae.sy)*Math.abs(ae.sy)**1.4;else if(Se||Ye)B.kx=mt(B.kx||0,Se,Zt(K,7)),B.ky=mt(B.ky||0,Ye,Zt(K,7)),ot.x=B.kx,Ae=B.ky,te.set(0,0,-1).applyQuaternion(y.q);else{B.kx=B.ky=0;let yt=oe.set(1,0,0).applyQuaternion(pn.getWorldQuaternion(Qe)),_t=xe.set(0,1,0).applyQuaternion(Qe),Le=.0021*(l.flip?-1:1);te.addScaledVector(yt,B.mx*.0021).addScaledVector(_t,-B.my*Le).normalize(),ge.copy(te).applyQuaternion(N.copy(y.q).invert()),Math.acos(Pe(-ge.z,-1,1))>.62&&(ge.set(ge.x,ge.y,0).normalize().multiplyScalar(Math.sin(.62)),ge.z=-Math.cos(.62),te.copy(ge).applyQuaternion(y.q));let De=Math.atan2(ge.x,-ge.z),Te=Math.atan2(ge.y,-ge.z),nt=Math.abs(De)<.02?0:De;ot.x=Pe(nt*3.4,-1,1),ot.y=Pe(Te*4.2,-.8,1),ot.yaw=Pe(De*5,-1,1),ot.aimed=!0}}B.mx=B.my=0,Fe=Ae,ot.aimed||(ot.y=Pe(Ae*(l.flip&&!ke?-1:1),-1,1)),(M>0||l.mode!=="fly")&&(ot.fire=ot.rocket=!1)},Ee={right:new bt().makeBasis(J(0,1,0),J(0,0,-1),J(-1,0,0)),left:new bt().makeBasis(J(0,-1,0),J(0,0,-1),J(1,0,0)),flat:new bt().makeBasis(J(-1,0,0),J(0,0,-1),J(0,-1,0))},Ve=[0,0],ct=J(),Ne=J(),Lt=(K,he)=>{a.forEach((Ae,Se)=>{let Ye=Ae.left?"left":"right",yt=Ke(Ye),_t=Ae.left?s.lever:s.stick.a.visible?s.stick.a:s.stick.b;_t.updateMatrix(),Ue.copy(_t.matrix).multiply(be.makeTranslation(...Ae.left?at.left:at.right)).multiply(be.makeRotationFromEuler(Ae.left?at.le:at.re)).multiply(Ae.left?Ee.flat:Ee.right),Ue.decompose(ct,Qe,ge);let Le=0;he&&yt?.visible&&yt.position.lengthSq()>.001&&(yt.updateMatrixWorld(!0),be.copy(W).invert().multiply(yt.matrixWorld).multiply(Ee[Ye]).decompose(Ne,ht,ge),Le=!Ae.left&&ke?0:ct.distanceTo(Ne)>(Ae.left?.4:.24)||l.mode!=="fly"?1:0),Ve[Se]=mt(Ve[Se],Le,Zt(K,9)),Ve[Se]>.01&&(ct.lerp(Ne,Ve[Se]),Qe.slerp(ht,Ve[Se]));let we=Ae.u;we.uM.value=W,we.uH.value.compose(ct,Qe,se),we.uOp.value=Ve[Se]*.6,we.u0.value.set(0,-.116,-.025).applyMatrix4(we.uH.value);let De=Ae.left?-1:1;we.u2.value.set(De*.2,-.27,.1),we.u1.value.copy(we.u2.value).add(we.u0.value).multiplyScalar(.5).add(oe.set(De*.13,-.12,.05))})},at={right:J(0,.425,.031),left:J(.022,.15,0),re:new On(-.12,.25,0),le:new On(.25,0,0)},Je=K=>{let he=s.u.uN.value,Ae=y.v*3.6,Se=Math.max(0,y.p.y-0),Ye=oe.set(0,0,-1).applyQuaternion(y.q),yt=y.vel.y,_t=Math.atan2(Ye.x,-Ye.z),Le=v.falling?1:0,we=Zt(K,6),De=(At,zt)=>{he[At].x+=(zt*xr-he[At].x)*we};De(0,-150+300*Pe(Ae/800)),he[1].x=Se%1e3/1e3*6.2832,he[1].y=Se/1e4*6.2832,De(3,Pe(yt/40,-1,1)*170),De(4,Pe(y.bank,-1,1)*26),he[4].y=mt(he[4].y,Pe(-y.yaw*.5,-.3,.3),we),he[5].x=_t,De(6,-135+270*(.25+.62*y.thr)*(Le?.1:1)),De(7,-135+270*(.42+.26*y.thr));let Te=1-v.hull/vt[v.kind].hull;De(8,-135+270*(.66+Te*.3)),De(9,-135+270*(.68-Te*.5)),De(10,-135+270*(.86-v.t*4e-4));let nt=new Date;he[11].x=nt.getMinutes()/60*6.2832,he[11].y=(nt.getHours()%12/12+nt.getMinutes()/720)*6.2832,s.u.uAtt.value.set(Math.asin(Pe(Ye.y,-1,1)),y.bank),s.u.uWarn.value.set(Te>.62&&v.t%.6<.3?1:.04,v.rockets>0?1:.04)},xt=()=>{let K=vt[v.kind];if(v.mode==="menu"){s.words.forEach(Te=>{Te.visible=!1});return}s.words.forEach(Te=>{Te.visible=!0});let he=(Te,nt,At)=>{let zt=Te.createLinearGradient(0,0,0,At);zt.addColorStop(0,"#26282a"),zt.addColorStop(1,"#121314"),Te.fillStyle=zt,Te.beginPath(),Te.roundRect(2,2,nt-4,At-4,22),Te.fill(),Te.strokeStyle="#5e6058",Te.lineWidth=5,Te.stroke();for(let[qt,Bt]of[[20,20],[nt-20,20],[20,At-20],[nt-20,At-20]])Te.fillStyle="#8b887d",Te.beginPath(),Te.arc(qt,Bt,8,0,7),Te.fill(),Te.strokeStyle="#222",Te.lineWidth=3,Te.beginPath(),Te.moveTo(qt-5,Bt-4),Te.lineTo(qt+5,Bt+4),Te.stroke()},Ae="#e9e2c8",Se=(Te,nt,At,zt,qt,Bt=74,Dt=124)=>{let wt=[...zt],ln=wt.reduce((Gt,rn)=>Gt+(rn==="."?24:Bt+6),0),vn=nt-ln/2;for(let Gt of wt){if(Gt==="."){Te.fillStyle=Ae,Te.beginPath(),Te.arc(vn+11,At+Dt/2-12,7,0,7),Te.fill(),vn+=24;continue}let rn=Te.createLinearGradient(0,At-Dt/2,0,At+Dt/2);rn.addColorStop(0,"#77715c"),rn.addColorStop(.3,"#f3ecd2"),rn.addColorStop(.7,"#e6dcbb"),rn.addColorStop(1,"#6a6450"),Te.fillStyle=rn,Te.fillRect(vn,At-Dt/2,Bt,Dt),Te.fillStyle=qt,ei(Te,Dt*.86),Te.textAlign="center",Te.fillText(Gt,vn+Bt/2,At+5),vn+=Bt+6}},Ye=(v.togo/1e3).toFixed(1),yt=v.togo<5e3,_t=v.mission===3?b.works.part:0;s.words[0].draw([Ye,v.left,yt,v.mission,_t,v.free&&v.kills,v.free&&v.score,v.order?.id,v.got].join(),(Te,nt,At)=>{if(he(Te,nt,At),Te.fillStyle=Ae,ei(Te,44),v.free){let qt=v.order;if(Te.fillText(qt?qt.name:"\u05DE\u05D8\u05E8\u05D5\u05EA",nt*.78,At*.21),Te.fillText("\u05E0\u05D9\u05E7\u05D5\u05D3",nt*.32,At*.21),qt)for(let wt=0;wt<qt.n;wt++)Te.beginPath(),Te.arc(nt*.78+((qt.n-1)/2-wt)*78,At*.6,29,0,7),Te.fillStyle=wt<v.got?"#7dffb0":"rgba(125,255,176,.13)",Te.fill(),Te.strokeStyle="#7dffb0",Te.lineWidth=5,Te.stroke();else Se(Te,nt*.78,At*.6,String(v.kills),"#1b1a16");let Bt=String(Math.round(v.score)),Dt=Bt.length>4?4.2/Bt.length:1;Se(Te,nt*.32,At*.6,Bt,"#1b1a16",74*Dt,124*Math.max(.6,Dt));return}let zt=v.mission;if(Te.fillText(["","\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD","\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA","\u05DE\u05D8\u05E8\u05D5\u05EA","\u05D0\u05D5\u05E0\u05D9\u05D5\u05EA"][zt],nt*.78,At*.21),Te.fillText(["","\u05E7\u05F4\u05DE \u05DC\u05D2\u05E9\u05E8","\u05E7\u05F4\u05DE \u05DC\u05EA\u05D7\u05E0\u05D4","\u05D0\u05D7\u05D5\u05D6 \u05D4\u05E8\u05D5\u05E1","\u05E7\u05F4\u05DE \u05DC\u05D7\u05D5\u05E3"][zt],nt*.32,At*.21),zt===3){Se(Te,nt*.78,At*.6,String(v.left),"#1b1a16"),Se(Te,nt*.32,At*.6,String(_t),"#1b1a16");return}Se(Te,nt*.78,At*.6,String(v.left),"#1b1a16"),Se(Te,nt*.32,At*.6,Ye.padStart(4,"0"),yt?"#b3220f":"#1b1a16")});let Le=Math.round(Pe(v.hull/K.hull)*24),we=Math.round(v.heat*24),De=Math.round((v.power||0)*24);s.words[1].draw([Le,we,De,v.heavy>0,v.rockets,v.lives,v.jam>0].join(),(Te,nt,At)=>{he(Te,nt,At);let zt=(qt,Bt,Dt,wt)=>{Te.fillStyle=Ae,ei(Te,42),Te.textAlign="right",Te.fillText(qt,nt-38,Bt);let ln=40,vn=nt-210;Te.fillStyle="#060707",Te.fillRect(ln,Bt-19,vn,36);for(let Gt=0;Gt<24;Gt++)Te.fillStyle=Gt<Dt?wt:"rgba(233,226,200,.10)",Te.fillRect(ln+vn-(Gt+1)*vn/24+2,Bt-15,vn/24-4,28)};zt("\u05DE\u05D8\u05D5\u05E1",At*.16,Le,Le>14?"#b9cf8a":Le>7?"#f0b83f":"#f0573a"),zt("\u05D7\u05D5\u05DD",At*.36,we,v.jam>0?"#ff4a2a":"#e9964a"),zt("\u05DB\u05D5\u05D7",At*.56,De,v.heavy>0?"#fff3b0":"#6fc7ff"),Te.fillStyle=Ae,ei(Te,42),Te.textAlign="right",Te.fillText("\u05E8\u05E7\u05D8\u05D5\u05EA",nt-38,At*.81);for(let qt=0;qt<K.rockets;qt++){let Bt=nt-208-qt*34,Dt=At*.81;Te.fillStyle=qt<v.rockets?"#f0b83f":"rgba(233,226,200,.16)",Te.beginPath(),Te.moveTo(Bt,Dt-34),Te.quadraticCurveTo(Bt+11,Dt-20,Bt+10,Dt-6),Te.lineTo(Bt+10,Dt+18),Te.lineTo(Bt+15,Dt+32),Te.lineTo(Bt-15,Dt+32),Te.lineTo(Bt-10,Dt+18),Te.lineTo(Bt-10,Dt-6),Te.quadraticCurveTo(Bt-11,Dt-20,Bt,Dt-34),Te.fill()}for(let qt=0;qt<Math.max(0,v.lives);qt++){let Bt=52+qt*38,Dt=At*.81;Te.fillStyle=Ae,Te.fillRect(Bt-15,Dt-7,30,9),Te.fillRect(Bt-3,Dt-22,6,42),Te.fillRect(Bt-8,Dt+13,16,6)}Te.textAlign="center"})},sn=J(),jt=J(),Gn=J(),ms=()=>{if(u.begin(),c.visible=!1,l.mode!=="fly"||v.falling)return u.end();Qe.copy(pn.getWorldQuaternion(ht)),Gn.set(0,0,-1).applyQuaternion(y.q),sn.set(1,0,0).applyQuaternion(y.q),jt.set(0,1,0).applyQuaternion(y.q);let K=null,he=1e9,Ae=Le=>b.fun.want(Le)?.3:1,Se=[];for(let Le of v.foes){if(Le.state==="fall"||Le.state==="gone")continue;oe.copy(Le.p).sub(y.p),Le.car&&(oe.y+=Le.ground?1.2:2.5);let we=oe.length(),De=oe.dot(Gn)/we;if(Le.ground)De>.5&&we<1700&&v.mark!==Le&&we>140&&Se.push([we*Ae(Le),oe.clone().addScaledVector(jt,5+we*.012).normalize(),b.fun.want(Le)?"#7dffb0":""]),v.mark===Le&&we>120&&u.put(1,oe.clone().divideScalar(we),Pe(5/we,.012,.1),"#ffc94d",Qe,.95),we*Ae(Le)*(De>.7?1:2.2)<he&&(he=we*Ae(Le)*(De>.7?1:2.2),K={f:Le,d:we,fr:De,dir:oe.clone().divideScalar(we)});else if(Le.site){oe.y+=vt[Le.k].mid[1],De>.5&&v.mark!==Le&&we>160&&Se.push([we+(Le.extra?900:0),oe.clone().addScaledVector(jt,vt[Le.k].mid[1]*1.25+4+we*.008).normalize(),Le.k==="nest"||Le.k==="des"?"#ff6a4a":"#ffd45e"]),v.mark===Le&&we>150&&u.put(1,oe.clone().normalize(),Pe(vt[Le.k].span*.62/we,.014,.2),"#ffc94d",Qe,.95);let Te=we*(De>.7?1:2.2)+(Le.extra?500:0);Te<he&&(he=Te,K={f:Le,d:we,fr:De,dir:oe.clone().normalize()})}else if(Le.car)De>.2&&(v.mark===Le?we>190:Le.k==="flak"?we>150&&we<1700:Le.k==="loco"&&we>330)&&u.put(1,oe.clone().divideScalar(we),Pe(9/we,.009,.1),Le.k==="flak"?"#ff6a4a":"#ffc94d",Qe,v.mark===Le?.95:.6),we*Ae(Le)<he&&(he=we*Ae(Le),K={f:Le,d:we,fr:De,dir:oe.clone().divideScalar(we)});else if(Le.big||we<2500){let Te=Pe(vt[Le.k].span*1.25/we,.01,.3);De>.2&&(we>330||v.mark===Le&&we>190)&&u.put(1,oe.clone().divideScalar(we),Te,Le.big?"#ffc94d":"#ff6a4a",Qe,v.mark===Le?.95:.55);let nt=we*Ae(Le)*(Le.big?1:.45)*(De>.75?1:1.5);nt<he&&(he=nt,K={f:Le,d:we,fr:De,dir:oe.clone().divideScalar(we)})}}if(v.free||v.mission>2)for(let[Le,we,De]of Se.sort((Te,nt)=>Te[0]-nt[0]).slice(0,7))u.put(3,we,.0075,De||"#ffd45e",Qe,Pe(1.25-Le/1900,.4,.95));let Ye=v.lead;if(Ye&&Ye.r<1150&&u.put(0,Ye.dir,.016,Ye.an<b.L().help*xr&&Ye.r<(Ye.f.big?1e3:480)?"#ff4a2a":"#ffffff",Qe,1),Ye&&Ye.r<1150){let Le=1-(Ye.f.wound||0);u.put(5,Ye.dir,.025,Le>.6?"#ffffff":Le>.3?"#ffc94d":"#ff5a3a",Qe,.9,0,40,Pe(Le)),v.bite>.05&&u.put(6,Ye.dir,.021+(1-v.bite)*.008,"#ffffff",Qe,v.bite)}if(v.hurt>.05&&v.from){xe.copy(v.from).sub(y.p);let Le=xe.dot(sn),we=xe.dot(jt);u.put(7,Gn,.23,"#ff3a22",y.q,v.hurt*.9,Math.atan2(-Le,we))}if(K)if(K.fr<.86){let Le=K.dir.dot(sn),we=K.dir.dot(jt),De=Math.hypot(Le,we)||1,Te=b.fun.want(K.f);(!v.mark||Te&&!b.fun.want(v.mark))&&u.put(2,oe.copy(Gn).addScaledVector(sn,Le/De*.21).addScaledVector(jt,we/De*.21).normalize(),.036,Te?"#7dffb0":K.f.big?"#ffc94d":"#ff6a4a",y.q,.95,Math.atan2(-Le,we))}else{let Le=v.mark?{dir:oe.copy(v.mark.p).sub(y.p).normalize().clone(),d:v.mark.p.distanceTo(y.p)}:K;if(Le.d>180){let we=Le.d>950?(Le.d/1e3).toFixed(1)+" \u05E7\u05F4\u05DE":Math.round(Le.d/10)*10+" \u05DE\u05F3";c.draw(we,(Te,nt,At)=>{ei(Te,52),Te.lineWidth=9,Te.strokeStyle="rgba(8,12,18,.7)",Te.strokeText(we,nt/2,At/2),Te.fillStyle="#fff",Te.fillText(we,nt/2,At/2)}),c.visible=!0;let De=Pe(vt[K.f.k].span*1.25/Le.d,.01,.3);c.position.copy(Le.dir).multiplyScalar(40).addScaledVector(xe.set(0,1,0).applyQuaternion(Qe),-(De+.014)*40),c.quaternion.copy(Qe),c.scale.setScalar(3.4)}}{oe.copy(b.mate.p).sub(y.p);let Le=oe.length();Le>60&&Le<1500&&oe.dot(Gn)/Le>.3&&u.put(3,oe.divideScalar(Le).clone().addScaledVector(jt,.02),.007,"#8fd0ff",Qe,.75)}if(ot.aimed&&!an.xr.isPresenting&&u.put(4,te,.021,"#ffffff",Qe,.8),v.free||v.mission===3)return u.end();let yt=oe.copy((v.mission===2||v.mission===4)&&b.T.ready?b.T.R.spot(b.T.R.end,xe):b.BRIDGE).sub(y.p),_t=yt.length();yt.dot(Gn)/_t>.3&&v.togo<12e3&&u.put(3,yt.divideScalar(_t).clone(),.012,"#6fd0ff",Qe,.9),u.end()},w=new Set(JSON.parse(localStorage.getItem("air-told")||"[]")),ne=K=>{w.has(K)||(w.add(K),localStorage.setItem("air-told",JSON.stringify([...w])))},_e=0,rt=(K,he)=>{if(l.mode!=="fly"||v.falling)return;let Ae=(yt,_t,Le)=>he?yt:fn?Le:_t;if(Math.abs(ot.x)>.3&&ne("fly"),ot.thr&&ne("speed"),v.shots>12&&ne("gun"),v.rocketed&&ne("rocket"),v.spin>0&&ne("roll"),(_e-=K)>0||_>-.6||v.t<5)return;let Se=v.lead?.r??9999,Ye=[["grab",he,"\u05DC\u05EA\u05E4\u05D5\u05E1 \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7: \u05DC\u05DC\u05D7\u05D5\u05E5 \u05E2\u05DC \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D1\u05D9\u05D3 \u05D9\u05DE\u05D9\u05DF \u05D5\u05DC\u05D4\u05D6\u05D9\u05D6"],["same",he&&!!ke,"\u05D1\u05D0\u05D5\u05EA\u05D4 \u05D9\u05D3: \u05D4\u05D3\u05E7 \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 A \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 B \u05D2\u05DC\u05D2\u05D5\u05DC"],["fly",v.t>5,Ae("\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D4\u05D6\u05D9\u05D6 \u05D0\u05EA \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA")],["gun",Se<800,Ae("\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05D0\u05E9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC")],["rocket",v.mission>1?Se<1e3:Se<420&&w.has("gun"),Ae("A: \u05E8\u05E7\u05D8\u05D4","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D4","\u05E8\u05E7\u05D8\u05D4: \u05E4\u05D9\u05E6\u05D5\u05E5 \u05D2\u05D3\u05D5\u05DC")],["speed",v.t>16&&w.has("gun"),Ae("\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","W \u05D5-S: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05EA \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA")],["roll",v.hurt>0&&w.has("gun"),Ae("\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! B: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! \u05D2\u05DC\u05D2\u05D5\u05DC: \u05DC\u05D4\u05EA\u05D7\u05DE\u05E7")]].find(([yt,_t])=>_t&&!w.has(yt));Ye&&(Ye[0]==="same"&&ne("same"),x(Ye[2],Ye[0]==="grab"||Ye[0]==="same"?4:2.6,"#bfe6ff"),_e=7)},Et=0,Ce=+(localStorage.getItem("air-scale")||1),Q=1,je=1,Ze=0,St=null,Mt=0,ut=0,on=0,Kt=0,gn=0,Dn=0,li=0,Qt=J(),R=new URLSearchParams(location.search).has("fps");function $(K){let he=K-Mt,Ae=Pe(he/1e3||.014,.001,.045);Mt=K;let Se=an.xr.isPresenting;if(Se&&(gn++,(Dn+=he)>2e3)){let we=gn/Dn*1e3;R&&x(`${Math.round(we)}`,1.2),we<64&&l.mode==="fly"&&(t.share>.45?t.share-=.2:Et<1?Et=1:++li>3&&(li=0,localStorage.setItem("air-scale",Math.max(.7,Ce-.1).toFixed(2)))),gn=Dn=0}if(M-=Ae,Be(Ae,Se),!l.paused){if(ut+=Ae,ai.uT.value=ut,Q=v.slow>0?.34:1,v.slow=(v.slow||0)-Ae,Q<1&&je>.95&&Oe.slow(),je=mt(je,Q,Zt(Ae,Q<1?22:5)),v.lead&&!ot.aimed&&v.lead.r<900&&v.lead.an<5*xr){let we=mt(.5,1,Pe(v.lead.an/(5*xr)));ot.x*=we,ot.y*=we}if(b.update(Ae*je,ot),(v.mission===2||v.mission===9)&&b.T.ready&&l.mode==="fly"&&b.T.head){let we=b.T.head;Oe.train(we.state==="fly"?oe.copy(we.p).sub(y.p):null,we.v)}else Oe.train(null);r.wind(y.vel,l.mode==="fly"?Pe((y.v-60)/110):.4)}let Ye=v.shake*(Se?.35:1)+v.rough*(Se?.12:.35);if(Qt.set(ie(-1,1),ie(-1,1),ie(-1,1)).multiplyScalar(l.paused?0:Ye*.008+(y.pull>3?.001:3e-4)),l.paused||(Qt.z+=v.kick*(Se?.0035:.01),Qt.y+=v.kick*.0016),Se){!St&&pn.position.lengthSq()>.001&&(oe.set(0,0,-1).applyQuaternion(pn.quaternion),St={p:pn.position.clone(),y:Math.atan2(-oe.x,-oe.z)});let we=St||{p:J(0,1.6,0),y:0};Qe.setFromAxisAngle(ze,-we.y),yi.quaternion.copy(y.q).multiply(Qe),yi.position.copy(we.p).applyQuaternion(yi.quaternion).multiplyScalar(-1).add(Qt)}else{yi.quaternion.copy(y.q),yi.position.copy(Qt),pn.position.set(0,0,0),ge.copy(te).applyQuaternion(N.copy(y.q).invert());let we=ot.aimed&&l.mode==="fly"?Pe(Math.atan2(ge.x,-ge.z),-.6,.6)*.5:ot.x*.1,De=ot.aimed&&l.mode==="fly"?Pe(Math.atan2(ge.y,-ge.z),-.6,.6)*.45:ot.y*.06,Te=Zt(Ae,7);B.x=mt(B.x,l.mode==="fly"?-we:0,Te),B.y=mt(B.y,l.mode==="fly"?De:-.03,Te),pn.rotation.set(B.y-.045,B.x+Qt.x*1.2,Qt.y,"YXZ"),P.KeyC&&(pn.rotation.y+=Math.PI*.8)}v.mission>1&&yi.position.addScaledVector(xe.set(0,1,0).applyQuaternion(y.q),.05),yi.updateMatrixWorld(!0),pn.isXR=Se,ai.uO.value.copy(y.p),W.makeRotationFromQuaternion(y.q);let yt=t.inside(y.p);ai.uWhite.value=yt*yt*.03,yt>.3&&(v.shake=Math.max(v.shake,.14*yt)),ai.uGlow.value.setRGB(1,.62,.3).multiplyScalar(Math.max(0,v.flash-.35)*.9),s.pose(W,y.q,ot.x,ot.aimed?ot.y:Fe,.5+.5*(v.lever||0)),s.u.uFlash.value=Math.min(1.4,v.flash),s.sight.uHit.value=v.lead&&v.lead.an<b.L().help*xr&&v.lead.r<(v.lead.f.big?1e3:480)?1:0,Je(Ae),xt(),Lt(Ae,Se);let _t=n.own[v.kind],Le=vt[v.kind].eye;if(Ue.copy(W).multiply(be.makeTranslation(-Le[0],-Le[1]-.06,-Le[2])),_t.matrix.copy(Ue),_t.matrixWorldNeedsUpdate=!0,_t.material.uniforms.uSoot.value=Pe(1-v.hull/vt[v.kind].hull-.3),n.begin(),b.draw(),r.flush(),l.mode==="menu"&&(ht.setFromAxisAngle(ze,.62+Math.sin(ut*.35)*.22).premultiply(y.q).multiply(Qe.setFromAxisAngle(oe.set(0,0,1),.32+Math.sin(ut*.5)*.12)),xe.set(Math.sin(ut*.4)*.6,6.1+Math.sin(ut*.7)*.25,-19).applyQuaternion(y.q).add(y.p),oe.set(...vt[v.kind].props[0].slice(0,2),0).applyQuaternion(ht),xe.sub(oe),n.put(v.kind,xe,ht,y.p,{fine:!0})),n.spin(v.kind,Ue),n.end(),l.paused||r.update(Ae*je,y.p,t.h),t.update(Ae,y.p,pn),b.train.ready&&b.train.R.update(y.p,pn),ms(),h.visible=l.mode!=="fly",h.visible&&(h.paint(v,f,l),oe.set(0,l.mode==="menu"?-.12:.05,Se?-2.5:-2.05).applyQuaternion(y.q),h.position.copy(oe),h.quaternion.copy(y.q),!Se&&pn.aspect<1.62&&h.position.copy(oe.multiplyScalar(1.62/pn.aspect))),q.visible=It.visible=!1,Se&&h.visible){let we=Ke(pt,et);if(we?.visible){we.updateMatrixWorld(!0),G.ray.origin.setFromMatrixPosition(we.matrixWorld),G.ray.direction.set(0,0,-1).transformDirection(we.matrixWorld);let De=Me(G.ray);q.position.copy(G.ray.origin),q.quaternion.setFromRotationMatrix(we.matrixWorld),q.scale.z=De===null?1.2:H.distanceTo(G.ray.origin),q.visible=!0,De!==null&&(It.visible=!0,It.position.copy(H),It.quaternion.copy(h.quaternion),De&&!(Ut.stick>0)&&(De!==f&&(T(.25,20),Oe.hover()),f=De))}}if(l.paused||g.draw(Ae,{v:y.v,mark:v.mission>1?0:oa[v.level].slow,lever:v.lever||0,moving:l.mode==="fly"&&(ot.thr||d.id!==null),on:l.mode==="fly",xr:Se,half:Math.tan(pn.fov*xr/2)*pn.aspect},we=>{l.mode==="fly"&&(Oe.hover(),T(we===0||Math.abs(we)===10?.7:.3,we===0?45:18))}),rt(Ae,Se),_-=Ae,p.visible=_>0&&!h.visible,p.visible){p.position.set(0,Se?1.15:.98,-4.4).applyQuaternion(y.q),p.quaternion.copy(y.q),p.material.uniforms.a.value=Pe(_*3);{let we=o-_;p.scale.setScalar(1+.35*Math.exp(-we*14)-.06*Math.exp(-we*5))}}fe.material.uniforms.d.value=v.dark,fe.material.uniforms.h.value=v.hurt,fe.material.uniforms.g.value=Pe((y.pull-5)*.22,0,.7),fe.visible=v.dark>.002||v.hurt>.002||y.pull>5,Gn.set(0,0,-1).applyQuaternion(pn.getWorldQuaternion(Qe)),jt.set(0,1,0).applyQuaternion(Qe),Oe.ears(Gn,jt),Oe.air(l.mode==="fly"&&!l.paused?Math.max(v.rough*.8,Pe(v.shake)*.3,ai.uWhite.value>.004?.4:0):0,l.mode==="fly"&&!l.paused&&!v.falling&&v.hull<vt[v.kind].hull*.3),(Ze-=Ae)<0&&(Ze=.06,Oe.others(l.paused||l.mode!=="fly"?[]:v.foes.filter(we=>we.state!=="gone"&&!we.car).map(we=>({d:we.p.distanceToSquared(y.p),f:we})).sort((we,De)=>we.d-De.d).slice(0,3).filter(we=>we.d<49e4).map(({f:we})=>({big:we.big,p:we.p.clone().sub(y.p),v:(we.vel&&we.state==="fall"?we.vel:we.v2||we.v).clone().sub(y.vel)})))),Oe.fly(.45+y.thr*.5,y.thr,y.v,y.pull,l.mode==="fly"&&v.hull<vt[v.kind].hull*.38?1:0,l.paused?.15:v.falling?.5:1),Se&&l.mode==="fly"&&Math.random()<.2&&T(.04+y.thr*.05,16),Re&&(Re.hidden=!(fn&&B.on&&l.mode==="fly")),Se||(j.style.cursor=l.mode==="fly"?"none":j.style.cursor==="none"?"":j.style.cursor),(!dn||on++%(Et?5:2)===0)&&s.shade(y.q),an.render(wn,pn)}let ye=["\u05DC\u05D4\u05D7\u05D6\u05D9\u05E7 \u05D0\u05EA \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D1\u05D9\u05D3 \u05D9\u05DE\u05D9\u05DF: \u05EA\u05D5\u05E4\u05E1\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7. \u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05DC\u05D9\u05DA: \u05DC\u05DE\u05E2\u05DC\u05D4, \u05DC\u05D3\u05D7\u05D5\u05E3: \u05DC\u05DE\u05D8\u05D4","\u05D1\u05D0\u05D5\u05EA\u05D4 \u05D9\u05D3: \u05D4\u05D3\u05E7 \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 A \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 B \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05E7\u05D3\u05D9\u05DE\u05D4 \u05DE\u05D4\u05E8, \u05D0\u05D7\u05D5\u05E8\u05D4 \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],ue=["\u05D4\u05E2\u05DB\u05D1\u05E8: \u05DC\u05D0\u05DF \u05DC\u05D8\u05D5\u05E1 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA","W \u05DE\u05D4\u05E8, S \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA \xB7 P: \u05D4\u05E4\u05E1\u05E7\u05D4","C: \u05DE\u05D1\u05D8 \u05DC\u05D0\u05D7\u05D5\u05E8 \xB7 \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05D7\u05E6\u05D9\u05DD, \u05E8\u05D5\u05D5\u05D7 \u05D5-X","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],me=["\u05D0\u05E6\u05D1\u05E2 \u05D1\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA","\u05D4\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD, \u05E8\u05E7\u05D8\u05D5\u05EA \u05D5\u05D2\u05DC\u05D2\u05D5\u05DC","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],$e="\u05D4\u05E8\u05E7\u05D8\u05D5\u05EA \u05D4\u05DF \u05D4\u05E0\u05E9\u05E7 \u05D4\u05E2\u05D9\u05E7\u05E8\u05D9. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D7\u05D6\u05D9\u05E7 \u05D0\u05EA \u05D4\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D5\u05DC\u05D9\u05E8\u05D5\u05EA \u05DB\u05DE\u05D4 \u05D1\u05E8\u05E6\u05E3",lt=K=>[...K.slice(0,-1),$e],qe=K=>{l.dev=K;let he=v.mission>1&&v.mission<9,Ae=v.mission===9,Se=K==="vr"?ye:fn?me:ue;l.help=Ae?[...Se.slice(0,-1),"\u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA. \u05DC\u05E8\u05D3\u05D5\u05E3, \u05DC\u05D9\u05E8\u05D5\u05EA \u05D5\u05DC\u05D9\u05D4\u05E0\u05D5\u05EA"]:he?lt(Se):Se,l.how=K==="vr"?"\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05EA\u05E4\u05D5\u05E1 \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \xB7 \u05D4\u05D3\u05E7: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 A: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 B: \u05D2\u05DC\u05D2\u05D5\u05DC \xB7 \u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA":fn?"\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D9\u05E8\u05D9 \u05D5\u05E8\u05E7\u05D8\u05D5\u05EA":"\u05E2\u05DB\u05D1\u05E8: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC"};qe("pc"),h.pics=n.photos(an),h.map=t.photo(),h.map2=t.photo2(),h.map3=t.photo3(),h.map4=t.photo4(),h.visible=p.visible=c.visible=!1,an.setAnimationLoop($),Ln("say").textContent="\u05D0\u05EA\u05D4 \u05D1\u05EA\u05D0 \u05D4\u05D8\u05D9\u05D9\u05E1. \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD, \u05E8\u05DB\u05D1\u05EA, \u05DE\u05E4\u05E2\u05DC, \u05E6\u05D9 \u05D1\u05D9\u05DD, \u05D0\u05D5 \u05D8\u05D9\u05E1\u05D4 \u05D7\u05D5\u05E4\u05E9\u05D9\u05EA \u05DE\u05E2\u05DC \u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1.",Ln("pc").disabled=!1;let tt=K=>{Ln("page").hidden=!K,Ln("page").style.display=K?"":"none"};Ln("pc").onclick=()=>{Oe.start(),B.on=!0,qe("pc"),tt(!1),fn&&document.documentElement.requestFullscreen?.()?.then?.(()=>screen.orientation?.lock?.("landscape")?.catch?.(()=>{}))?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(Ln("vr").hidden=!1,Ln("vr").disabled=!1,Ln("vr").onclick=async()=>{Oe.start();let K;try{K=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]})}catch(he){return Fi(he)}tt(!1),B.on=!1,St=null,qe("vr"),K.addEventListener("end",()=>{tt(!0),Yc(),l.mode==="fly"&&X()}),K.addEventListener("visibilitychange",()=>{K.visibilityState==="hidden"&&X()}),an.xr.setFramebufferScaleFactor(Ce);try{await an.xr.setSession(K),an.xr.setFoveation(1)}catch(he){Fi(he),K.end().catch(()=>{});return}try{K.supportedFrameRates?.includes(72)&&K.updateTargetFrameRate(72)?.catch?.(()=>{})}catch{}an.xr.getReferenceSpace()?.addEventListener?.("reset",()=>{St=null})}),window.air={pick:st,TH:g,get R(){return b.train.R},sound:Oe,r:an,scene:wn,cam:pn,rig:yi,W:t,C:s,F:b,G:v,me:y,S:l,fx:r,U:ai,pc:B,keys:P,H:a,HOLD:at,B:h,inp:ot,aim:te,press:L,pause:X,tick:$,dress:Ie,craft:n,V:J,home:()=>St,over:()=>f}})().catch(i=>{Ln("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
