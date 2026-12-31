(()=>{var _u=0,Yl=1,bu=2;var Br=1,Mu=2,ir=3,Ti=0,yn=1,kt=2,Ms=0,dn=1,Zl=2,$l=3,Jl=4,Ln=5;var Ss=100,Su=101,wu=102,Tu=103,Eu=104,Au=200,kr=201,Ru=202,Cu=203,Kl=204,sr=205,Pu=206,Iu=207,Lu=208,Du=209,Nu=210,Uu=211,Fu=212,Ou=213,Bu=214,Ua=0,Fa=1,Oa=2,Js=3,Ba=4,ka=5,za=6,Ha=7,Ql=0,ku=1,zu=2,Qn=0,jl=1,ec=2,tc=3,nc=4,ic=5,sc=6,rc=7;var ac=300,Hi=301,ss=302,zr=303,Hr=304,Ks=1e3,yi=1001,Va=1002,on=1003,ho=1004;var oc=1005;var bn=1006,Hu=1007;var ws=1008;var Nn=1009,lc=1010,cc=1011,rr=1012,fo=1013,Vn=1014,Gn=1015,Wn=1016,po=1017,mo=1018,Ts=1020,uc=35902,hc=35899,dc=1021,fc=1022,ui=1023,bi=1026,Ei=1027,Vr=1028,go=1029,rs=1030,vo=1031;var xo=1033,Gr=33776,Wr=33777,qr=33778,Xr=33779,yo=35840,_o=35841,bo=35842,Mo=35843,So=36196,wo=37492,To=37496,Eo=37488,Ao=37489,Yr=37490,Ro=37491,Co=37808,Po=37809,Io=37810,Lo=37811,Do=37812,No=37813,Uo=37814,Fo=37815,Oo=37816,Bo=37817,ko=37818,zo=37819,Ho=37820,Vo=37821,Go=36492,Wo=36494,qo=36495,Xo=36283,Yo=36284,Zr=36285,Zo=36286;var br=2300,Ga=2301,Da=2302,zl=2303,Hl=2400,Vl=2401,Gl=2402;var Vu=3200;var pc=0,Gu=1,Vi="",un="srgb",Mr="srgb-linear",Sr="linear",Wt="srgb";var Na=7680;var Wu=519,qu=512,Xu=513,Yu=514,$r=515,Zu=516,$u=517,mc=518,gc=519,Ju=35044,qn=35048;var vc="300 es",$n=2e3,wr=2001;function yd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var _d={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_d.Float16Array=Float16Array);function bd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ku(){let i=Tr("canvas");return i.style.display="block",i}var Zc={},Qs=null;function xc(...i){let e="THREE."+i.shift();Qs?Qs("log",e,...i):console.log(e,...i)}function Qu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Mt(...i){i=Qu(i);let e="THREE."+i.shift();if(Qs)Qs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function _t(...i){i=Qu(i);let e="THREE."+i.shift();if(Qs)Qs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _i(...i){let e=i.join(" ");e in Zc||(Zc[e]=!0,Mt(...i))}function ju(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var eh={[Ua]:Ua,[Oa]:za,[Ba]:Ba,[Js]:ka,[Fa]:Fa,[za]:Oa,[Ha]:Ha,[ka]:Js},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vl=Math.PI/180,Wa=180/Math.PI;function Jr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function Ft(i,e,t){return Math.max(e,Math.min(t,i))}function Md(i,e){return(i%e+e)%e}function xl(i,e,t){return(1-t)*i+t*e}function $o(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function wd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Rt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let u=n[s+0],h=n[s+1],d=n[s+2],c=n[s+3],a=r[o+0],v=r[o+1],x=r[o+2],S=r[o+3];if(c!==S||u!==a||h!==v||d!==x){let g=u*a+h*v+d*x+c*S;g<0&&(a=-a,v=-v,x=-x,S=-S,g=-g);let p=1-l;if(g<.9995){let M=Math.acos(g),_=Math.sin(M);p=Math.sin(p*M)/_,l=Math.sin(l*M)/_,u=u*p+a*l,h=h*p+v*l,d=d*p+x*l,c=c*p+S*l}else{u=u*p+a*l,h=h*p+v*l,d=d*p+x*l,c=c*p+S*l;let M=1/Math.sqrt(u*u+h*h+d*d+c*c);u*=M,h*=M,d*=M,c*=M}}e[t]=u,e[t+1]=h,e[t+2]=d,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],u=n[s+1],h=n[s+2],d=n[s+3],c=r[o],a=r[o+1],v=r[o+2],x=r[o+3];return e[t]=l*x+d*c+u*v-h*a,e[t+1]=u*x+d*a+h*c-l*v,e[t+2]=h*x+d*v+l*a-u*c,e[t+3]=d*x-l*c-u*a-h*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,u=Math.sin,h=l(n/2),d=l(s/2),c=l(r/2),a=u(n/2),v=u(s/2),x=u(r/2);switch(o){case"XYZ":this._x=a*d*c+h*v*x,this._y=h*v*c-a*d*x,this._z=h*d*x+a*v*c,this._w=h*d*c-a*v*x;break;case"YXZ":this._x=a*d*c+h*v*x,this._y=h*v*c-a*d*x,this._z=h*d*x-a*v*c,this._w=h*d*c+a*v*x;break;case"ZXY":this._x=a*d*c-h*v*x,this._y=h*v*c+a*d*x,this._z=h*d*x+a*v*c,this._w=h*d*c-a*v*x;break;case"ZYX":this._x=a*d*c-h*v*x,this._y=h*v*c+a*d*x,this._z=h*d*x-a*v*c,this._w=h*d*c+a*v*x;break;case"YZX":this._x=a*d*c+h*v*x,this._y=h*v*c+a*d*x,this._z=h*d*x-a*v*c,this._w=h*d*c-a*v*x;break;case"XZY":this._x=a*d*c-h*v*x,this._y=h*v*c-a*d*x,this._z=h*d*x+a*v*c,this._w=h*d*c+a*v*x;break;default:Mt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],u=t[9],h=t[2],d=t[6],c=t[10],a=n+l+c;if(a>0){let v=.5/Math.sqrt(a+1);this._w=.25/v,this._x=(d-u)*v,this._y=(r-h)*v,this._z=(o-s)*v}else if(n>l&&n>c){let v=2*Math.sqrt(1+n-l-c);this._w=(d-u)/v,this._x=.25*v,this._y=(s+o)/v,this._z=(r+h)/v}else if(l>c){let v=2*Math.sqrt(1+l-n-c);this._w=(r-h)/v,this._x=(s+o)/v,this._y=.25*v,this._z=(u+d)/v}else{let v=2*Math.sqrt(1+c-n-l);this._w=(o-s)/v,this._x=(r+h)/v,this._y=(u+d)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,u=t._y,h=t._z,d=t._w;return this._x=n*d+o*l+s*h-r*u,this._y=s*d+o*u+r*l-n*h,this._z=r*d+o*h+n*u-s*l,this._w=o*d-n*l-s*u-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let u=1-t;if(l<.9995){let h=Math.acos(l),d=Math.sin(h);u=Math.sin(u*h)/d,t=Math.sin(t*h)/d,this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+o*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ue=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($c.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($c.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,u=e.w,h=2*(o*s-l*n),d=2*(l*t-r*s),c=2*(r*n-o*t);return this.x=t+u*h+o*c-l*d,this.y=n+u*d+l*h-r*c,this.z=s+u*c+r*d-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,u=t.z;return this.x=s*u-r*l,this.y=r*o-n*u,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yl=new ue,$c=new wt,Et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,l,u,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,u,h)}set(e,t,n,s,r,o,l,u,h){let d=this.elements;return d[0]=e,d[1]=s,d[2]=l,d[3]=t,d[4]=r,d[5]=u,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],u=n[6],h=n[1],d=n[4],c=n[7],a=n[2],v=n[5],x=n[8],S=s[0],g=s[3],p=s[6],M=s[1],_=s[4],m=s[7],y=s[2],w=s[5],f=s[8];return r[0]=o*S+l*M+u*y,r[3]=o*g+l*_+u*w,r[6]=o*p+l*m+u*f,r[1]=h*S+d*M+c*y,r[4]=h*g+d*_+c*w,r[7]=h*p+d*m+c*f,r[2]=a*S+v*M+x*y,r[5]=a*g+v*_+x*w,r[8]=a*p+v*m+x*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],u=e[6],h=e[7],d=e[8];return t*o*d-t*l*h-n*r*d+n*l*u+s*r*h-s*o*u}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],u=e[6],h=e[7],d=e[8],c=d*o-l*h,a=l*u-d*r,v=h*r-o*u,x=t*c+n*a+s*v;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=c*S,e[1]=(s*h-d*n)*S,e[2]=(l*n-s*o)*S,e[3]=a*S,e[4]=(d*t-s*u)*S,e[5]=(s*r-l*t)*S,e[6]=v*S,e[7]=(n*u-h*t)*S,e[8]=(o*t-n*r)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let u=Math.cos(r),h=Math.sin(r);return this.set(n*u,n*h,-n*(u*o+h*l)+o+e,-s*h,s*u,-s*(-h*o+u*l)+l+t,0,0,1),this}scale(e,t){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_l.makeScale(e,t)),this}rotate(e){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_l=new Et,Jc=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kc=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){let i={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Wt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Wt&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?Sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mr]:{primaries:e,whitePoint:n,transfer:Sr,toXYZ:Jc,fromXYZ:Kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:Wt,toXYZ:Jc,fromXYZ:Kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var Ut=Td();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fs===void 0&&(Fs=Tr("canvas")),Fs.width=e.width,Fs.height=e.height;let s=Fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return Mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ed=0,js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=Jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(bl(s[o].image)):r.push(bl(s[o]))}else r=bl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Mt("Texture: Unable to serialize Texture."),{})}var Ad=0,Ml=new ue,Mn=class i extends Mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yi,s=yi,r=bn,o=ws,l=ui,u=Nn,h=i.DEFAULT_ANISOTROPY,d=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Jr(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=u,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ml).x}get height(){return this.source.getSize(Ml).y}get depth(){return this.source.getSize(Ml).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ks:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case Va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ks:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case Va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=ac;Mn.DEFAULT_ANISOTROPY=1;var Zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ft(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,u=e.elements,h=u[0],d=u[4],c=u[8],a=u[1],v=u[5],x=u[9],S=u[2],g=u[6],p=u[10];if(Math.abs(d-a)<.01&&Math.abs(c-S)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+a)<.1&&Math.abs(c+S)<.1&&Math.abs(x+g)<.1&&Math.abs(h+v+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(h+1)/2,m=(v+1)/2,y=(p+1)/2,w=(d+a)/4,f=(c+S)/4,T=(x+g)/4;return _>m&&_>y?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=f/n):m>y?m<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(m),n=w/s,r=T/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=f/r,s=T/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-x)*(g-x)+(c-S)*(c-S)+(a-d)*(a-d));return Math.abs(M)<.001&&(M=1),this.x=(g-x)/M,this.y=(c-S)/M,this.z=(a-d)/M,this.w=Math.acos((h+v+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this.w=Ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this.w=Ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],u=l.images?l.images[0]:l.image;u.width=e,u.height=t,u.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=u.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends Xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Er=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,l,u,h,d,c,a,v,x,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,u,h,d,c,a,v,x,S,g)}set(e,t,n,s,r,o,l,u,h,d,c,a,v,x,S,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=l,p[13]=u,p[2]=h,p[6]=d,p[10]=c,p[14]=a,p[3]=v,p[7]=x,p[11]=S,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),r=1/Os.setFromMatrixColumn(e,1).length(),o=1/Os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),u=Math.cos(s),h=Math.sin(s),d=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){let a=o*d,v=o*c,x=l*d,S=l*c;t[0]=u*d,t[4]=-u*c,t[8]=h,t[1]=v+x*h,t[5]=a-S*h,t[9]=-l*u,t[2]=S-a*h,t[6]=x+v*h,t[10]=o*u}else if(e.order==="YXZ"){let a=u*d,v=u*c,x=h*d,S=h*c;t[0]=a+S*l,t[4]=x*l-v,t[8]=o*h,t[1]=o*c,t[5]=o*d,t[9]=-l,t[2]=v*l-x,t[6]=S+a*l,t[10]=o*u}else if(e.order==="ZXY"){let a=u*d,v=u*c,x=h*d,S=h*c;t[0]=a-S*l,t[4]=-o*c,t[8]=x+v*l,t[1]=v+x*l,t[5]=o*d,t[9]=S-a*l,t[2]=-o*h,t[6]=l,t[10]=o*u}else if(e.order==="ZYX"){let a=o*d,v=o*c,x=l*d,S=l*c;t[0]=u*d,t[4]=x*h-v,t[8]=a*h+S,t[1]=u*c,t[5]=S*h+a,t[9]=v*h-x,t[2]=-h,t[6]=l*u,t[10]=o*u}else if(e.order==="YZX"){let a=o*u,v=o*h,x=l*u,S=l*h;t[0]=u*d,t[4]=S-a*c,t[8]=x*c+v,t[1]=c,t[5]=o*d,t[9]=-l*d,t[2]=-h*d,t[6]=v*c+x,t[10]=a-S*c}else if(e.order==="XZY"){let a=o*u,v=o*h,x=l*u,S=l*h;t[0]=u*d,t[4]=-c,t[8]=h*d,t[1]=a*c+S,t[5]=o*d,t[9]=v*c-x,t[2]=x*c-v,t[6]=l*d,t[10]=S*c+a}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rd,e,Cd)}lookAt(e,t,n){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Zi.crossVectors(n,Bn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Zi.crossVectors(n,Bn)),Zi.normalize(),la.crossVectors(Bn,Zi),s[0]=Zi.x,s[4]=la.x,s[8]=Bn.x,s[1]=Zi.y,s[5]=la.y,s[9]=Bn.y,s[2]=Zi.z,s[6]=la.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],u=n[8],h=n[12],d=n[1],c=n[5],a=n[9],v=n[13],x=n[2],S=n[6],g=n[10],p=n[14],M=n[3],_=n[7],m=n[11],y=n[15],w=s[0],f=s[4],T=s[8],R=s[12],E=s[1],B=s[5],U=s[9],O=s[13],H=s[2],Z=s[6],re=s[10],I=s[14],Y=s[3],K=s[7],V=s[11],ve=s[15];return r[0]=o*w+l*E+u*H+h*Y,r[4]=o*f+l*B+u*Z+h*K,r[8]=o*T+l*U+u*re+h*V,r[12]=o*R+l*O+u*I+h*ve,r[1]=d*w+c*E+a*H+v*Y,r[5]=d*f+c*B+a*Z+v*K,r[9]=d*T+c*U+a*re+v*V,r[13]=d*R+c*O+a*I+v*ve,r[2]=x*w+S*E+g*H+p*Y,r[6]=x*f+S*B+g*Z+p*K,r[10]=x*T+S*U+g*re+p*V,r[14]=x*R+S*O+g*I+p*ve,r[3]=M*w+_*E+m*H+y*Y,r[7]=M*f+_*B+m*Z+y*K,r[11]=M*T+_*U+m*re+y*V,r[15]=M*R+_*O+m*I+y*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],u=e[9],h=e[13],d=e[2],c=e[6],a=e[10],v=e[14],x=e[3],S=e[7],g=e[11],p=e[15],M=u*v-h*a,_=l*v-h*c,m=l*a-u*c,y=o*v-h*d,w=o*a-u*d,f=o*c-l*d;return t*(S*M-g*_+p*m)-n*(x*M-g*y+p*w)+s*(x*_-S*y+p*f)-r*(x*m-S*w+g*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],u=e[2],h=e[6],d=e[10];return t*(o*d-l*h)-n*(r*d-l*u)+s*(r*h-o*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],u=e[6],h=e[7],d=e[8],c=e[9],a=e[10],v=e[11],x=e[12],S=e[13],g=e[14],p=e[15],M=t*l-n*o,_=t*u-s*o,m=t*h-r*o,y=n*u-s*l,w=n*h-r*l,f=s*h-r*u,T=d*S-c*x,R=d*g-a*x,E=d*p-v*x,B=c*g-a*S,U=c*p-v*S,O=a*p-v*g,H=M*O-_*U+m*B+y*E-w*R+f*T;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/H;return e[0]=(l*O-u*U+h*B)*Z,e[1]=(s*U-n*O-r*B)*Z,e[2]=(S*f-g*w+p*y)*Z,e[3]=(a*w-c*f-v*y)*Z,e[4]=(u*E-o*O-h*R)*Z,e[5]=(t*O-s*E+r*R)*Z,e[6]=(g*m-x*f-p*_)*Z,e[7]=(d*f-a*m+v*_)*Z,e[8]=(o*U-l*E+h*T)*Z,e[9]=(n*E-t*U-r*T)*Z,e[10]=(x*w-S*m+p*M)*Z,e[11]=(c*m-d*w-v*M)*Z,e[12]=(l*R-o*B-u*T)*Z,e[13]=(t*B-n*R+s*T)*Z,e[14]=(S*_-x*y-g*M)*Z,e[15]=(d*y-c*_+a*M)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,u=e.z,h=r*o,d=r*l;return this.set(h*o+n,h*l-s*u,h*u+s*l,0,h*l+s*u,d*l+n,d*u-s*o,0,h*u-s*l,d*u+s*o,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,u=t._w,h=r+r,d=o+o,c=l+l,a=r*h,v=r*d,x=r*c,S=o*d,g=o*c,p=l*c,M=u*h,_=u*d,m=u*c,y=n.x,w=n.y,f=n.z;return s[0]=(1-(S+p))*y,s[1]=(v+m)*y,s[2]=(x-_)*y,s[3]=0,s[4]=(v-m)*w,s[5]=(1-(a+p))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(x+_)*f,s[9]=(g-M)*f,s[10]=(1-(a+S))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Os.set(s[0],s[1],s[2]).length(),l=Os.set(s[4],s[5],s[6]).length(),u=Os.set(s[8],s[9],s[10]).length();r<0&&(o=-o),si.copy(this);let h=1/o,d=1/l,c=1/u;return si.elements[0]*=h,si.elements[1]*=h,si.elements[2]*=h,si.elements[4]*=d,si.elements[5]*=d,si.elements[6]*=d,si.elements[8]*=c,si.elements[9]*=c,si.elements[10]*=c,t.setFromRotationMatrix(si),n.x=o,n.y=l,n.z=u,this}makePerspective(e,t,n,s,r,o,l=$n,u=!1){let h=this.elements,d=2*r/(t-e),c=2*r/(n-s),a=(t+e)/(t-e),v=(n+s)/(n-s),x,S;if(u)x=r/(o-r),S=o*r/(o-r);else if(l===$n)x=-(o+r)/(o-r),S=-2*o*r/(o-r);else if(l===wr)x=-o/(o-r),S=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=a,h[12]=0,h[1]=0,h[5]=c,h[9]=v,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=$n,u=!1){let h=this.elements,d=2/(t-e),c=2/(n-s),a=-(t+e)/(t-e),v=-(n+s)/(n-s),x,S;if(u)x=1/(o-r),S=o/(o-r);else if(l===$n)x=-2/(o-r),S=-(o+r)/(o-r);else if(l===wr)x=-1/(o-r),S=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=0,h[12]=a,h[1]=0,h[5]=c,h[9]=0,h[13]=v,h[2]=0,h[6]=0,h[10]=x,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Os=new ue,si=new yt,Rd=new ue(0,0,0),Cd=new ue(1,1,1),Zi=new ue,la=new ue,Bn=new ue,Qc=new yt,jc=new wt,In=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],u=s[1],h=s[5],d=s[9],c=s[2],a=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(Ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,v),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(a,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,v),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(-c,v),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-Ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(a,v),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(l,v));break;case"XZY":this._z=Math.asin(-Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(a,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,v),this._y=0);break;default:Mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jc.setFromEuler(this),this.setFromQuaternion(jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pd=0,eu=new ue,Bs=new wt,Ni=new yt,ca=new ue,vr=new ue,Id=new ue,Ld=new wt,tu=new ue(1,0,0),nu=new ue(0,1,0),iu=new ue(0,0,1),su={type:"added"},Dd={type:"removed"},ks={type:"childadded",child:null},Sl={type:"childremoved",child:null},wl=!0,Tl=!0,Jn=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ue,t=new In,n=new wt,s=new ue(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new Et}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=wl,this.matrixWorldAutoUpdate=Tl,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(tu,e)}rotateY(e){return this.rotateOnAxis(nu,e)}rotateZ(e){return this.rotateOnAxis(iu,e)}translateOnAxis(e,t){return eu.copy(e).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tu,e)}translateY(e){return this.translateOnAxis(nu,e)}translateZ(e){return this.translateOnAxis(iu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ca.copy(e):ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(vr,ca,this.up):Ni.lookAt(ca,vr,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Ni),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(su),ks.child=e,this.dispatchEvent(ks),ks.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dd),Sl.child=e,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(su),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,Id),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,Ld,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let u=l.shapes;if(Array.isArray(u))for(let h=0,d=u.length;h<d;h++){let c=u[h];r(e.shapes,c)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let u=0,h=this.material.length;u<h;u++)l.push(r(e.materials,this.material[u]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let u=this.animations[l];s.animations.push(r(e.animations,u))}}if(t){let l=o(e.geometries),u=o(e.materials),h=o(e.textures),d=o(e.images),c=o(e.shapes),a=o(e.skeletons),v=o(e.animations),x=o(e.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),c.length>0&&(n.shapes=c),a.length>0&&(n.skeletons=a),v.length>0&&(n.animations=v),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(l){let u=[];for(let h in l){let d=l[h];delete d.metadata,u.push(d)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tl=e}};Jn.DEFAULT_UP=new ue(0,1,0);var Pn=class extends Jn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nd={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ue,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ue),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ue,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ue,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let S of e.hand.values()){let g=t.getJointPose(S,n),p=this._getHandJoint(h,S);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let d=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],a=d.position.distanceTo(c.position),v=.02,x=.005;h.inputState.pinching&&a>v+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&a<=v-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},hs={h:0,s:0,l:0};function El(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var It=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ut.workingColorSpace){if(e=Md(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=El(o,r,e+1/3),this.g=El(o,r,e),this.b=El(o,r,e-1/3)}return Ut.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&Mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=th[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return Ut.workingToColorSpace(Cn.copy(this),e),Math.round(Ft(Cn.r*255,0,255))*65536+Math.round(Ft(Cn.g*255,0,255))*256+Math.round(Ft(Cn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),u,h,d=(l+o)/2;if(l===o)u=0,h=0;else{let c=o-l;switch(h=d<=.5?c/(o+l):c/(2-o-l),o){case n:u=(s-r)/c+(s<r?6:0);break;case s:u=(r-n)/c+2;break;case r:u=(n-s)/c+4;break}u/=6}return e.h=u,e.s=h,e.l=d,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=un){Ut.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,s=Cn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(hs),ri.s===0&&(ri.h=hs.h),hs.s===0&&(hs.h=ri.h);let n=xl(ri.h,hs.h,t),s=xl(ri.s,hs.s,t),r=xl(ri.l,hs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new It;It.NAMES=th;var li=class extends Jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ai=new ue,Ui=new ue,Al=new ue,Fi=new ue,zs=new ue,Hs=new ue,ru=new ue,Rl=new ue,Cl=new ue,Pl=new ue,Il=new Zt,Ll=new Zt,Dl=new Zt,Ar=class i{constructor(e=new ue,t=new ue,n=new ue){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ai.subVectors(s,t),Ui.subVectors(n,t),Al.subVectors(e,t);let o=ai.dot(ai),l=ai.dot(Ui),u=ai.dot(Al),h=Ui.dot(Ui),d=Ui.dot(Al),c=o*h-l*l;if(c===0)return r.set(0,0,0),null;let a=1/c,v=(h*u-l*d)*a,x=(o*d-l*u)*a;return r.set(1-v-x,x,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,s,r,o,l,u){return this.getBarycoord(e,t,n,s,Fi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Fi.x),u.addScaledVector(o,Fi.y),u.addScaledVector(l,Fi.z),u)}static getInterpolatedAttribute(e,t,n,s,r,o){return Il.setScalar(0),Ll.setScalar(0),Dl.setScalar(0),Il.fromBufferAttribute(e,t),Ll.fromBufferAttribute(e,n),Dl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Il,r.x),o.addScaledVector(Ll,r.y),o.addScaledVector(Dl,r.z),o}static isFrontFacing(e,t,n,s){return ai.subVectors(n,t),Ui.subVectors(e,t),ai.cross(Ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),ai.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;zs.subVectors(s,n),Hs.subVectors(r,n),Rl.subVectors(e,n);let u=zs.dot(Rl),h=Hs.dot(Rl);if(u<=0&&h<=0)return t.copy(n);Cl.subVectors(e,s);let d=zs.dot(Cl),c=Hs.dot(Cl);if(d>=0&&c<=d)return t.copy(s);let a=u*c-d*h;if(a<=0&&u>=0&&d<=0&&u-d>0)return o=u/(u-d),t.copy(n).addScaledVector(zs,o);Pl.subVectors(e,r);let v=zs.dot(Pl),x=Hs.dot(Pl);if(x>=0&&v<=x)return t.copy(r);let S=v*h-u*x;if(S<=0&&h>=0&&x<=0)return l=h/(h-x),t.copy(n).addScaledVector(Hs,l);let g=d*x-v*c;if(g<=0&&c-d>=0&&v-x>=0)return ru.subVectors(r,s),l=(c-d)/(c-d+(v-x)),t.copy(s).addScaledVector(ru,l);let p=1/(g+S+a);return o=S*p,l=a*p,t.copy(n).addScaledVector(zs,o).addScaledVector(Hs,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qi=class{constructor(e=new ue(1/0,1/0,1/0),t=new ue(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xr),ha.subVectors(this.max,xr),Vs.subVectors(e.a,xr),Gs.subVectors(e.b,xr),Ws.subVectors(e.c,xr),!Nl(Ud,Vs,Gs,Ws,ha)))return!1;$i.subVectors(Gs,Vs),Ji.subVectors(Ws,Gs),ds.subVectors(Vs,Ws);let t=[0,-$i.z,$i.y,0,-Ji.z,Ji.y,0,-ds.z,ds.y,$i.z,0,-$i.x,Ji.z,0,-Ji.x,ds.z,0,-ds.x,-$i.y,$i.x,0,-Ji.y,Ji.x,0,-ds.y,ds.x,0];return Nl(t,Vs,Gs,Ws,ha)?(da.crossVectors($i,Ji),t=[da.x,da.y,da.z],Nl(t,Vs,Gs,Ws,ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new ue,new ue,new ue,new ue,new ue,new ue,new ue,new ue],oi=new ue,ua=new Qi,Vs=new ue,Gs=new ue,Ws=new ue,$i=new ue,Ji=new ue,ds=new ue,xr=new ue,ha=new ue,da=new ue,fs=new ue,Ud=[1,0,0,0,1,0,0,0,1];function Nl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let l=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),u=e.dot(fs),h=t.dot(fs),d=n.dot(fs);if(Math.max(-Math.max(u,h,d),Math.min(u,h,d))>l)return!1}return!0}var cn=new ue,fa=new Rt,Fd=0,Yt=class extends Mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ju,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=e!==void 0?yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fa.fromBufferAttribute(this,t),fa.applyMatrix3(e),this.setXY(t,fa.x,fa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wd(e,this.array)}};var gs=class extends Yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vs=class extends Yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends Yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Od=new Qi,yr=new ue,Ul=new ue,ji=class{constructor(e=new ue,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Od.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ul.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(Ul)),this.expandByPoint(yr.copy(e.center).sub(Ul))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bd=0,Zn=new yt,Fl=new Jn,qs=new ue,kn=new Qi,_r=new Qi,vi=new ue,pa=new ue,ma=new ue,Bt=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yd(e)?vs:gs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ue(-1/0,-1/0,-1/0),new ue(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(pa.addVectors(this.boundingBox.min,kn.min),ma.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(pa),this.boundingBox.expandByPoint(ma)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ue,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];_r.setFromBufferAttribute(l),this.morphTargetsRelative?(pa.addVectors(kn.min,_r.min),ma.addVectors(kn.max,_r.max),kn.expandByPoint(pa),kn.expandByPoint(ma)):(kn.expandByPoint(_r.min),kn.expandByPoint(_r.max))}kn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)vi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vi));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],u=this.morphTargetsRelative;for(let h=0,d=l.count;h<d;h++)vi.fromBufferAttribute(l,h),u&&(qs.fromBufferAttribute(e,h),vi.add(qs)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],u=[],h=new Uint8Array(n.count);for(let R=0;R<n.count;R++)l[R]=new ue,u[R]=new ue;let d=new ue,c=new ue,a=new ue,v=new Rt,x=new Rt,S=new Rt,g=new ue,p=new ue;function M(R,E,B){h[R]=h[E]=h[B]=1,d.fromBufferAttribute(n,R),c.fromBufferAttribute(n,E),a.fromBufferAttribute(n,B),v.fromBufferAttribute(r,R),x.fromBufferAttribute(r,E),S.fromBufferAttribute(r,B),c.sub(d),a.sub(d),x.sub(v),S.sub(v);let U=1/(x.x*S.y-S.x*x.y);isFinite(U)&&(g.copy(c).multiplyScalar(S.y).addScaledVector(a,-x.y).multiplyScalar(U),p.copy(a).multiplyScalar(x.x).addScaledVector(c,-S.x).multiplyScalar(U),l[R].add(g),l[E].add(g),l[B].add(g),u[R].add(p),u[E].add(p),u[B].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,E=_.length;R<E;++R){let B=_[R],U=B.start,O=B.count;for(let H=U,Z=Math.min(e.count,U+O);H<Z;H+=3)M(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let m=new ue,y=new ue,w=new ue,f=new ue;function T(R){w.fromBufferAttribute(s,R),f.copy(w);let E=l[R];m.copy(E),m.sub(w.multiplyScalar(w.dot(E))).normalize(),m.lengthSq()===0&&(Math.abs(f.x)<.9?m.set(1,0,0):m.set(0,1,0),m.crossVectors(f,m).normalize()),y.crossVectors(f,E);let U=y.dot(u[R])<0?-1:1;o.setXYZW(R,m.x,m.y,m.z,U)}for(let R=0,E=n.count;R<E;++R)h[R]&&T(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let a=0,v=n.count;a<v;a++)n.setXYZ(a,0,0,0);let s=new ue,r=new ue,o=new ue,l=new ue,u=new ue,h=new ue,d=new ue,c=new ue;if(e)for(let a=0,v=e.count;a<v;a+=3){let x=e.getX(a+0),S=e.getX(a+1),g=e.getX(a+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,S),o.fromBufferAttribute(t,g),d.subVectors(o,r),c.subVectors(s,r),d.cross(c),l.fromBufferAttribute(n,x),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,g),l.add(d),u.add(d),h.add(d),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(S,u.x,u.y,u.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let a=0,v=t.count;a<v;a+=3)s.fromBufferAttribute(t,a+0),r.fromBufferAttribute(t,a+1),o.fromBufferAttribute(t,a+2),d.subVectors(o,r),c.subVectors(s,r),d.cross(c),n.setXYZ(a+0,d.x,d.y,d.z),n.setXYZ(a+1,d.x,d.y,d.z),n.setXYZ(a+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(l,u){let h=l.array,d=l.itemSize,c=l.normalized,a=new h.constructor(u.length*d),v=0,x=0;for(let S=0,g=u.length;S<g;S++){l.isInterleavedBufferAttribute?v=u[S]*l.data.stride+l.offset:v=u[S]*d;for(let p=0;p<d;p++)a[x++]=h[v++]}return new Yt(a,d,c)}if(this.index===null)return Mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let u=s[l],h=e(u,n);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,c=h.length;d<c;d++){let a=h[d],v=e(a,n);u.push(v)}t.morphAttributes[l]=u}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let h=n[u];e.data.attributes[u]=h.toJSON(e.data)}let s={},r=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],d=[];for(let c=0,a=h.length;c<a;c++){let v=h[c];d.push(v.toJSON(e.data))}d.length>0&&(s[u]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(t))}let r=e.morphAttributes;for(let h in r){let d=[],c=r[h];for(let a=0,v=c.length;a<v;a++)d.push(c[a].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,d=o.length;h<d;h++){let c=o[h];this.addGroup(c.start,c.count,c.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ol=new ue,kd=new ue,zd=new Et,zn=class{constructor(e=new ue(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ol.subVectors(n,t).cross(kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ol),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zd.getNormalMatrix(e),s=this.coplanarPoint(Ol).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Hd=0,xs=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=dn,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=sr,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Mt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let u=r[l];delete u.metadata,o.push(u)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new It().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Rt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Bi=new ue,Bl=new ue,ga=new ue,va=new ue,Rr=class{constructor(e=new ue,t=new ue(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bl.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),va.copy(this.origin).sub(Bl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ga),l=va.dot(this.direction),u=-va.dot(ga),h=va.lengthSq(),d=Math.abs(1-o*o),c,a,v,x;if(d>0)if(c=o*u-l,a=o*l-u,x=r*d,c>=0)if(a>=-x)if(a<=x){let S=1/d;c*=S,a*=S,v=c*(c+o*a+2*l)+a*(o*c+a+2*u)+h}else a=r,c=Math.max(0,-(o*a+l)),v=-c*c+a*(a+2*u)+h;else a=-r,c=Math.max(0,-(o*a+l)),v=-c*c+a*(a+2*u)+h;else a<=-x?(c=Math.max(0,-(-o*r+l)),a=c>0?-r:Math.min(Math.max(-r,-u),r),v=-c*c+a*(a+2*u)+h):a<=x?(c=0,a=Math.min(Math.max(-r,-u),r),v=a*(a+2*u)+h):(c=Math.max(0,-(o*r+l)),a=c>0?r:Math.min(Math.max(-r,-u),r),v=-c*c+a*(a+2*u)+h);else a=o>0?-r:r,c=Math.max(0,-(o*a+l)),v=-c*c+a*(a+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Bl).addScaledVector(ga,a),v}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,u=n+o;return u<0?null:l<0?this.at(u,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,u,h=1/this.direction.x,d=1/this.direction.y,c=1/this.direction.z,a=this.origin;return h>=0?(n=(e.min.x-a.x)*h,s=(e.max.x-a.x)*h):(n=(e.max.x-a.x)*h,s=(e.min.x-a.x)*h),d>=0?(r=(e.min.y-a.y)*d,o=(e.max.y-a.y)*d):(r=(e.max.y-a.y)*d,o=(e.min.y-a.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),c>=0?(l=(e.min.z-a.z)*c,u=(e.max.z-a.z)*c):(l=(e.max.z-a.z)*c,u=(e.min.z-a.z)*c),n>u||l>s)||((l>n||n!==n)&&(n=l),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,l=this.direction,u=l.x,h=l.y,d=l.z,c=e.x-o.x,a=e.y-o.y,v=e.z-o.z,x=t.x-o.x,S=t.y-o.y,g=t.z-o.z,p=n.x-o.x,M=n.y-o.y,_=n.z-o.z,m=Math.abs(u),y=Math.abs(h),w=Math.abs(d),f,T,R,E,B,U,O,H,Z,re,I,Y;if(m>=y&&m>=w?(R=u,U=c,Z=x,Y=p,u>=0?(f=h,T=d,E=a,B=v,O=S,H=g,re=M,I=_):(f=d,T=h,E=v,B=a,O=g,H=S,re=_,I=M)):y>=w?(R=h,U=a,Z=S,Y=M,h>=0?(f=d,T=u,E=v,B=c,O=g,H=x,re=_,I=p):(f=u,T=d,E=c,B=v,O=x,H=g,re=p,I=_)):(R=d,U=v,Z=g,Y=_,d>=0?(f=u,T=h,E=c,B=a,O=x,H=S,re=p,I=M):(f=h,T=u,E=a,B=c,O=S,H=x,re=M,I=p)),R===0)return null;let K=f/R,V=T/R,ve=1/R,Oe=E-K*U,rt=B-V*U,xe=O-K*Z,D=H-V*Z,$=re-K*Y,L=I-V*Y,C=$*D-L*xe,F=Oe*L-rt*$,ne=xe*rt-D*Oe;if(s){if(C<0||F<0||ne<0)return null}else if((C<0||F<0||ne<0)&&(C>0||F>0||ne>0))return null;let W=C+F+ne;if(W===0)return null;let G=ve*(C*U+F*Z+ne*Y);return(W>0?G<0:G>0)?null:this.at(G/W,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ys=class extends xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},au=new yt,ps=new Rr,xa=new ji,ou=new ue,ya=new ue,_a=new ue,ba=new ue,lu=new ue,cu=new ue,uu=new ue,Ma=new Rt,Sa=new Rt,wa=new Rt,kl=new Zt,Ta=new Zt,hu=new ue,Ea=new ue,ht=class extends Jn{constructor(e=new Bt,t=new ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let u=this.morphTargetInfluences;if(o&&u){Ta.setScalar(0);for(let h=0,d=o.length;h<d;h++){let c=u[h];c!==0&&(kl.fromBufferAttribute(o[h],t),l?Ta.addScaledVector(kl,c):Ta.addScaledVector(kl.sub(n),c))}n.add(Ta)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(xa.containsPoint(ps.origin)===!1&&(ps.intersectSphere(xa,ou)===null||ps.origin.distanceToSquared(ou)>(e.far-e.near)**2))&&(au.copy(r).invert(),ps.copy(e.ray).applyMatrix4(au),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,u=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,c=r.attributes.normal,a=r.groups,v=r.drawRange;if(l!==null)if(Array.isArray(o))for(let x=0,S=a.length;x<S;x++){let g=a[x],p=o[g.materialIndex],M=Math.max(g.start,v.start),_=Math.min(l.count,Math.min(g.start+g.count,v.start+v.count));for(let m=M,y=_;m<y;m+=3){let w=l.getX(m),f=l.getX(m+1),T=l.getX(m+2);s=Aa(this,p,e,n,h,d,c,w,f,T),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,v.start),S=Math.min(l.count,v.start+v.count);for(let g=x,p=S;g<p;g+=3){let M=l.getX(g),_=l.getX(g+1),m=l.getX(g+2);s=Aa(this,o,e,n,h,d,c,M,_,m),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(o))for(let x=0,S=a.length;x<S;x++){let g=a[x],p=o[g.materialIndex],M=Math.max(g.start,v.start),_=Math.min(u.count,Math.min(g.start+g.count,v.start+v.count));for(let m=M,y=_;m<y;m+=3){let w=m,f=m+1,T=m+2;s=Aa(this,p,e,n,h,d,c,w,f,T),s&&(s.faceIndex=Math.floor(m/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,v.start),S=Math.min(u.count,v.start+v.count);for(let g=x,p=S;g<p;g+=3){let M=g,_=g+1,m=g+2;s=Aa(this,o,e,n,h,d,c,M,_,m),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Vd(i,e,t,n,s,r,o,l){let u;if(e.side===yn?u=n.intersectTriangle(o,r,s,!0,l):u=n.intersectTriangle(s,r,o,e.side===Ti,l),u===null)return null;Ea.copy(l),Ea.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Ea);return h<t.near||h>t.far?null:{distance:h,point:Ea.clone(),object:i}}function Aa(i,e,t,n,s,r,o,l,u,h){i.getVertexAttribute("position",l,ya),i.getVertexAttribute("position",u,_a),i.getVertexAttribute("position",h,ba);let d=Vd(i,e,t,n,ya,_a,ba,hu);if(d){let c=new ue;Ar.getBarycoord(hu,ya,_a,ba,c),s&&(i.getVertexAttribute("uv",l,Ma),i.getVertexAttribute("uv",u,Sa),i.getVertexAttribute("uv",h,wa),d.uv=new Rt().addScaledVector(Ma,c.x).addScaledVector(Sa,c.y).addScaledVector(wa,c.z)),r&&(i.getVertexAttribute("uv1",l,Ma),i.getVertexAttribute("uv1",u,Sa),i.getVertexAttribute("uv1",h,wa),d.uv1=new Rt().addScaledVector(Ma,c.x).addScaledVector(Sa,c.y).addScaledVector(wa,c.z)),o&&(i.getVertexAttribute("normal",l,lu),i.getVertexAttribute("normal",u,cu),i.getVertexAttribute("normal",h,uu),d.normal=new ue().addScaledVector(lu,c.x).addScaledVector(cu,c.y).addScaledVector(uu,c.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let a={a:l,b:u,c:h,normal:new ue,materialIndex:0};Ar.getNormal(ya,_a,ba,a.normal),d.face=a,d.barycoord=c}return d}var Za=class extends Mn{constructor(e=null,t=1,n=1,s,r,o,l,u,h=on,d=on,c,a){super(null,o,l,u,h,d,s,r,c,a),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class extends Yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ms=new ji,Gd=new Rt(.5,.5),Ra=new ue,zi=class{constructor(e=new zn,t=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],u=r[2],h=r[3],d=r[4],c=r[5],a=r[6],v=r[7],x=r[8],S=r[9],g=r[10],p=r[11],M=r[12],_=r[13],m=r[14],y=r[15];if(s[0].setComponents(h-o,v-d,p-x,y-M).normalize(),s[1].setComponents(h+o,v+d,p+x,y+M).normalize(),s[2].setComponents(h+l,v+c,p+S,y+_).normalize(),s[3].setComponents(h-l,v-c,p-S,y-_).normalize(),n)s[4].setComponents(u,a,g,m).normalize(),s[5].setComponents(h-u,v-a,p-g,y-m).normalize();else if(s[4].setComponents(h-u,v-a,p-g,y-m).normalize(),t===$n)s[5].setComponents(h+u,v+a,p+g,y+m).normalize();else if(t===wr)s[5].setComponents(u,a,g,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=Gd.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ra.x=s.normal.x>0?e.max.x:e.min.x,Ra.y=s.normal.y>0?e.max.y:e.min.y,Ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},du=new yt,$a=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];du.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zi),n[s].setFromProjectionMatrix(du,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Cr=class extends Mn{constructor(e=[],t=Hi,n,s,r,o,l,u,h,d){super(e,t,n,s,r,o,l,u,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Si=class extends Mn{constructor(e,t,n,s,r,o,l,u,h){super(e,t,n,s,r,o,l,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ci=class extends Mn{constructor(e,t,n=Vn,s,r,o,l=on,u=on,h,d=bi,c=1){if(d!==bi&&d!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let a={width:e,height:t,depth:c};super(a,s,r,o,l,u,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Pr=class extends ci{constructor(e,t=Vn,n=Hi,s,r,o=on,l=on,u,h=bi){let d={width:e,height:e,depth:1},c=[d,d,d,d,d,d];super(e,e,t,n,s,r,o,l,u,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ir=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wi=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let u=[],h=[],d=[],c=[],a=0,v=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(c,2));function x(S,g,p,M,_,m,y,w,f,T,R){let E=m/f,B=y/T,U=m/2,O=y/2,H=w/2,Z=f+1,re=T+1,I=0,Y=0,K=new ue;for(let V=0;V<re;V++){let ve=V*B-O;for(let Oe=0;Oe<Z;Oe++){let rt=Oe*E-U;K[S]=rt*M,K[g]=ve*_,K[p]=H,h.push(K.x,K.y,K.z),K[S]=0,K[g]=0,K[p]=w>0?1:-1,d.push(K.x,K.y,K.z),c.push(Oe/f),c.push(1-V/T),I+=1}}for(let V=0;V<T;V++)for(let ve=0;ve<f;ve++){let Oe=a+ve+Z*V,rt=a+ve+Z*(V+1),xe=a+(ve+1)+Z*(V+1),D=a+(ve+1)+Z*V;u.push(Oe,rt,D),u.push(rt,xe,D),Y+=6}l.addGroup(v,Y,R),v+=Y,a+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Lr=class i extends Bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],u=[],h=[],d=t/2,c=Math.PI/2*e,a=t,v=2*c+a,x=n*2+r,S=s+1,g=new ue,p=new ue;for(let M=0;M<=x;M++){let _=0,m=0,y=0,w=0;if(M<=n){let R=M/n,E=R*Math.PI/2;m=-d-e*Math.cos(E),y=e*Math.sin(E),w=-e*Math.cos(E),_=R*c}else if(M<=n+r){let R=(M-n)/r;m=-d+R*t,y=e,w=0,_=c+R*a}else{let R=(M-n-r)/n,E=R*Math.PI/2;m=d+e*Math.sin(E),y=e*Math.cos(E),w=e*Math.sin(E),_=c+a+R*c}let f=Math.max(0,Math.min(1,_/v)),T=0;M===0?T=-.5/s:M===x&&(T=.5/s);for(let R=0;R<=s;R++){let E=R/s,B=E*Math.PI*2,U=Math.sin(B),O=Math.cos(B);p.x=-y*O,p.y=m,p.z=y*U,l.push(p.x,p.y,p.z),g.set(-y*O,w,y*U),g.normalize(),u.push(g.x,g.y,g.z),h.push(E+T,f)}if(M>0){let R=(M-1)*S;for(let E=0;E<s;E++){let B=R+E,U=R+E+1,O=M*S+E,H=M*S+E+1;o.push(B,U,O),o.push(U,H,O)}}}this.setIndex(o),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Dr=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],u=[],h=new ue,d=new Rt;o.push(0,0,0),l.push(0,0,1),u.push(.5,.5);for(let c=0,a=3;c<=t;c++,a+=3){let v=n+c/t*s;h.x=e*Math.cos(v),h.y=e*Math.sin(v),o.push(h.x,h.y,h.z),l.push(0,0,1),d.x=(o[a]/e+1)/2,d.y=(o[a+1]/e+1)/2,u.push(d.x,d.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_s=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,l=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:u};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],c=[],a=[],v=[],x=0,S=[],g=n/2,p=0;M(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(v,2));function M(){let m=new ue,y=new ue,w=0,f=(t-e)/n;for(let T=0;T<=r;T++){let R=[],E=T/r,B=E*(t-e)+e;for(let U=0;U<=s;U++){let O=U/s,H=O*u+l,Z=Math.sin(H),re=Math.cos(H);y.x=B*Z,y.y=-E*n+g,y.z=B*re,c.push(y.x,y.y,y.z),m.set(Z,f,re).normalize(),a.push(m.x,m.y,m.z),v.push(O,1-E),R.push(x++)}S.push(R)}for(let T=0;T<s;T++)for(let R=0;R<r;R++){let E=S[R][T],B=S[R+1][T],U=S[R+1][T+1],O=S[R][T+1];(e>0||R!==0)&&(d.push(E,B,O),w+=3),(t>0||R!==r-1)&&(d.push(B,U,O),w+=3)}h.addGroup(p,w,0),p+=w}function _(m){let y=x,w=new Rt,f=new ue,T=0,R=m===!0?e:t,E=m===!0?1:-1;for(let U=1;U<=s;U++)c.push(0,g*E,0),a.push(0,E,0),v.push(.5,.5),x++;let B=x;for(let U=0;U<=s;U++){let H=U/s*u+l,Z=Math.cos(H),re=Math.sin(H);f.x=R*re,f.y=g*E,f.z=R*Z,c.push(f.x,f.y,f.z),a.push(0,E,0),w.x=Z*.5+.5,w.y=re*.5*E+.5,v.push(w.x,w.y),x++}for(let U=0;U<s;U++){let O=y+U,H=B+U;m===!0?d.push(H,H+1,O):d.push(H+1,H,O),T+=3}h.addGroup(p,T,m===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ja=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),h(n),d(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let _=new ue,m=new ue,y=new ue;for(let w=0;w<t.length;w+=3)v(t[w+0],_),v(t[w+1],m),v(t[w+2],y),u(_,m,y,M)}function u(M,_,m,y){let w=y+1,f=[];for(let T=0;T<=w;T++){f[T]=[];let R=M.clone().lerp(m,T/w),E=_.clone().lerp(m,T/w),B=w-T;for(let U=0;U<=B;U++)U===0&&T===w?f[T][U]=R:f[T][U]=R.clone().lerp(E,U/B)}for(let T=0;T<w;T++)for(let R=0;R<2*(w-T)-1;R++){let E=Math.floor(R/2);R%2===0?(a(f[T][E+1]),a(f[T+1][E]),a(f[T][E])):(a(f[T][E+1]),a(f[T+1][E+1]),a(f[T+1][E]))}}function h(M){let _=new ue;for(let m=0;m<r.length;m+=3)_.x=r[m+0],_.y=r[m+1],_.z=r[m+2],_.normalize().multiplyScalar(M),r[m+0]=_.x,r[m+1]=_.y,r[m+2]=_.z}function d(){let M=new ue;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let m=g(M)/2/Math.PI+.5,y=p(M)/Math.PI+.5;o.push(m,1-y)}x(),c()}function c(){for(let M=0;M<o.length;M+=6){let _=o[M+0],m=o[M+2],y=o[M+4],w=Math.max(_,m,y),f=Math.min(_,m,y);w>.9&&f<.1&&(_<.2&&(o[M+0]+=1),m<.2&&(o[M+2]+=1),y<.2&&(o[M+4]+=1))}}function a(M){r.push(M.x,M.y,M.z)}function v(M,_){let m=M*3;_.x=e[m+0],_.y=e[m+1],_.z=e[m+2]}function x(){let M=new ue,_=new ue,m=new ue,y=new ue,w=new Rt,f=new Rt,T=new Rt;for(let R=0,E=0;R<r.length;R+=9,E+=6){M.set(r[R+0],r[R+1],r[R+2]),_.set(r[R+3],r[R+4],r[R+5]),m.set(r[R+6],r[R+7],r[R+8]),w.set(o[E+0],o[E+1]),f.set(o[E+2],o[E+3]),T.set(o[E+4],o[E+5]),y.copy(M).add(_).add(m).divideScalar(3);let B=g(y);S(w,E+0,M,B),S(f,E+2,_,B),S(T,E+4,m,B)}}function S(M,_,m,y){y<0&&M.x===1&&(o[_]=M.x-1),m.x===0&&m.z===0&&(o[_]=y/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Nr=class i extends Ja{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var xn=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),u=Math.floor(s),h=l+1,d=u+1,c=e/l,a=t/u,v=[],x=[],S=[],g=[];for(let p=0;p<d;p++){let M=p*a-o;for(let _=0;_<h;_++){let m=_*c-r;x.push(m,-M,0),S.push(0,0,1),g.push(_/l),g.push(1-p/u)}}for(let p=0;p<u;p++)for(let M=0;M<l;M++){let _=M+h*p,m=M+h*(p+1),y=M+1+h*(p+1),w=M+1+h*p;v.push(_,m,w),v.push(m,y,w)}this.setIndex(v),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(S,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ur=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(o+l,Math.PI),h=0,d=[],c=new ue,a=new ue,v=[],x=[],S=[],g=[];for(let p=0;p<=n;p++){let M=[],_=p/n,m=o+_*l,y=e*Math.cos(m),w=Math.sqrt(e*e-y*y),f=0;p===0&&o===0?f=.5/t:p===n&&u===Math.PI&&(f=-.5/t);for(let T=0;T<=t;T++){let R=T/t,E=s+R*r;c.x=-w*Math.cos(E),c.y=y,c.z=w*Math.sin(E),x.push(c.x,c.y,c.z),a.copy(c).normalize(),S.push(a.x,a.y,a.z),g.push(R+f,1-_),M.push(h++)}d.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let _=d[p][M+1],m=d[p][M],y=d[p+1][M],w=d[p+1][M+1];(p!==0||o>0)&&v.push(_,m,w),(p!==n-1||u<Math.PI)&&v.push(m,y,w)}this.setIndex(v),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(S,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(fu(s))s.isRenderTargetTexture?(Mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(fu(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function fu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _c(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var nh={clone:Es,merge:Dn},qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Wd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new yt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ka=class extends ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qa=class extends xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ja=class extends xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var es=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},eo=class extends es{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hl,endingEnd:Hl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],u=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Vl:r=e,l=2*t-n;break;case Gl:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Vl:o=e,u=2*n-t;break;case Gl:o=1,u=n+s[1]-s[0];break;default:o=e-1,u=t}let h=(n-t)*.5,d=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(u-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,d=this._offsetPrev,c=this._offsetNext,a=this._weightPrev,v=this._weightNext,x=(n-t)/(s-t),S=x*x,g=S*x,p=-a*g+2*a*S-a*x,M=(1+a)*g+(-1.5-2*a)*S+(-.5+a)*x+1,_=(-1-v)*g+(1.5+v)*S+.5*x,m=v*g-v*S;for(let y=0;y!==l;++y)r[y]=p*o[d+y]+M*o[h+y]+_*o[u+y]+m*o[c+y];return r}},to=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,d=(n-t)/(s-t),c=1-d;for(let a=0;a!==l;++a)r[a]=o[h+a]*c+o[u+a]*d;return r}},no=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},io=class extends es{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,d=this.inTangents,c=this.outTangents;if(!d||!c){let x=(n-t)/(s-t),S=1-x;for(let g=0;g!==l;++g)r[g]=o[h+g]*S+o[u+g]*x;return r}let a=l*2,v=e-1;for(let x=0;x!==l;++x){let S=o[h+x],g=o[u+x],p=v*a+x*2,M=c[p],_=c[p+1],m=e*a+x*2,y=d[m],w=d[m+1],f=Zd(n,t,M,y,s);r[x]=ih(f,S,_,w,g)}return r}};function ih(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Yd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Zd(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let l=ih(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let u=Yd(r,e,t,n,s);if(Math.abs(u)<1e-10)break;r=Math.max(0,Math.min(1,r-l/u))}return r}var Hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xs(t,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xs(e.times,Array),values:Xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ca(e.settings)&&(n.settings={inTangents:Xs(e.settings.inTangents,Array),outTangents:Xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new io(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case Ga:t=this.InterpolantFactoryMethodLinear;break;case Da:t=this.InterpolantFactoryMethodSmooth;break;case zl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Mt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Ga;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ca(this.settings)&&(pu(this.settings.inTangents,e),pu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ca(this.settings)&&(mu(this.settings.inTangents,e),mu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let u=n[l];if(typeof u=="number"&&isNaN(u)){_t("KeyframeTrack: Time is not a valid number.",this,l,u),e=!1;break}if(o!==null&&o>u){_t("KeyframeTrack: Out of order keys.",this,l,u,o),e=!1;break}o=u}if(s!==void 0&&bd(s))for(let l=0,u=s.length;l!==u;++l){let h=s[l];if(isNaN(h)){_t("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Da,r=e.length-1,o=1;for(let l=1;l<r;++l){let u=!1,h=e[l],d=e[l+1];if(h!==d&&(l!==1||h!==e[0]))if(s)u=!0;else{let c=l*n,a=c-n,v=c+n;for(let x=0;x!==n;++x){let S=t[c+x];if(S!==t[a+x]||S!==t[v+x]){u=!0;break}}}if(u){if(l!==o){e[o]=e[l];let c=l*n,a=o*n;for(let v=0;v!==n;++v)t[a+v]=t[c+v]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,u=o*n,h=0;h!==n;++h)t[u+h]=t[l+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function mu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Ga;var ts=class extends Hn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=br;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};so.prototype.ValueTypeName="color";var ro=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};ro.prototype.ValueTypeName="number";var ao=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=(n-t)/(s-t),h=e*l;for(let d=h+l;h!==d;h+=4)wt.slerpFlat(r,0,o,h-l,o,h,u);return r}},Fr=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ao(this.times,this.values,this.getValueSize(),e)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Hn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=br;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};oo.prototype.ValueTypeName="vector";var lo=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,u,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,l),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),u?u(d):d},this.setURLModifier=function(d){return u=d,this},this.addHandler=function(d,c){return h.push(d,c),this},this.removeHandler=function(d){let c=h.indexOf(d);return c!==-1&&h.splice(c,2),this},this.getHandler=function(d){for(let c=0,a=h.length;c<a;c+=2){let v=h[c],x=h[c+1];if(v.global&&(v.lastIndex=0),v.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sh=new lo,co=class{constructor(e){this.manager=e!==void 0?e:sh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};co.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=new ue,Ia=new wt,xi=new ue,bs=class extends Jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pa,Ia,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Pa,Ia,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,Ia,xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ki=new ue,gu=new Rt,vu=new Rt,_n=class extends bs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wa*2*Math.atan(Math.tan(vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,gu,vu),t.subVectors(vu,gu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let u=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/u,t-=o.offsetY*n/h,s*=o.width/u,n*=o.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var nr=class extends bs{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,u=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,l-=d*this.view.offsetY,u=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Kn=class extends Bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ys=-90,Zs=1,is=class extends Jn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Ys,Zs,e,t);s.layers=this.layers,this.add(s);let r=new _n(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let o=new _n(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let l=new _n(Ys,Zs,e,t);l.layers=this.layers,this.add(l);let u=new _n(Ys,Zs,e,t);u.layers=this.layers,this.add(u);let h=new _n(Ys,Zs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,u]=t;for(let h of t)this.remove(h);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,u,h,d]=this.children,c=e.getRenderTarget(),a=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(c,a,v),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},uo=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bc="\\[\\]\\.:\\/",$d=new RegExp("["+bc+"]","g"),Mc="[^"+bc+"]",Jd="[^"+bc.replace("\\.","")+"]",Kd=/((?:WC+[\/:])*)/.source.replace("WC",Mc),Qd=/(WCOD+)?/.source.replace("WCOD",Jd),jd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc),ef=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc),tf=new RegExp("^"+Kd+Qd+jd+ef+"$"),nf=["material","materials","bones","map"],La=["__proto__","constructor","prototype"],Wl=class{constructor(e,t,n){let s=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($d,"")}static parseTrackName(e){let t=tf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let u=n(l.children);if(u)return u}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(La.includes(n)||La.includes(t.objectIndex)||La.includes(s)||La.includes(r)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}u=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(u=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=Wl;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yv=new Float32Array(1);var xu=new yt,Or=class{constructor(e,t,n=0,s=1/0){this.ray=new Rr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):_t("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xu),this}intersectObject(e,t=!0,n=[]){return ql(e,this,n,t),n.sort(yu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ql(e[s],this,n,t);return n.sort(yu),n}};function yu(i,e){return i.distance-e.distance}function ql(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)ql(r[o],e,t,!0)}}var Xl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Sc(i,e,t,n){let s=sf(n);switch(t){case dc:return i*e;case Vr:return i*e/s.components*s.byteLength;case go:return i*e/s.components*s.byteLength;case rs:return i*e*2/s.components*s.byteLength;case vo:return i*e*2/s.components*s.byteLength;case fc:return i*e*3/s.components*s.byteLength;case ui:return i*e*4/s.components*s.byteLength;case xo:return i*e*4/s.components*s.byteLength;case Gr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qr:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:case Mo:return Math.max(i,16)*Math.max(e,8)/4;case yo:case bo:return Math.max(i,8)*Math.max(e,8)/2;case So:case wo:case Eo:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case To:case Yr:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Go:case Wo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xo:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zr:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sf(i){switch(i){case Nn:case lc:return{byteLength:1,components:1};case rr:case cc:case Wn:return{byteLength:2,components:1};case po:case mo:return{byteLength:2,components:4};case Vn:case fo:case Gn:return{byteLength:4,components:1};case uc:case hc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Eh(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function df(i){let e=new WeakMap;function t(u,h){let d=u.array,c=u.usage,a=d.byteLength,v=i.createBuffer();i.bindBuffer(h,v),i.bufferData(h,d,c),u.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:v,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:u.version,size:a}}function n(u,h,d){let c=h.array,a=h.updateRanges;if(i.bindBuffer(d,u),a.length===0)i.bufferSubData(d,0,c);else{a.sort(s);let v=0;for(let x=1;x<a.length;x++){let S=a[v],g=a[x];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++v,a[v]=g)}a.length=v+1;for(let x=0,S=a.length;x<S;x++){let g=a[x];i.bufferSubData(d,g.start*c.BYTES_PER_ELEMENT,c,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(u,h){return u.start-h.start}function r(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);let h=e.get(u);h&&(i.deleteBuffer(h.buffer),e.delete(u))}function l(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let c=e.get(u);(!c||c.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let d=e.get(u);if(d===void 0)e.set(u,t(u,h));else if(d.version<u.version){if(d.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,u,h),d.version=u.version}}return{get:r,remove:o,update:l}}var ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pf=`#ifdef USE_ALPHAHASH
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
#endif`,mf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bf=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Af=`#ifdef USE_BUMPMAP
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ff=`#define PI 3.141592653589793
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
} // validated`,Of=`vec3 transformedNormal = objectNormal;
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
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jf=`#ifdef USE_GRADIENTMAP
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
}`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ip=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sp=`#ifdef USE_ANISOTROPY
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
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,op=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cp=`PhysicalMaterial material;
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
#endif`,up=`uniform sampler2D dfgLUT;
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
}`,hp=`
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ep=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kp=`float getShadowMask() {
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
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`uniform float backgroundBlurriness;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`#include <common>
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
}`,ym=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,bm=`#define DISTANCE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,Pm=`#define MATCAP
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
}`,Im=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Nm=`#define PHONG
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
}`,Um=`#define PHONG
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
}`,Fm=`#define STANDARD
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
}`,Om=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,km=`#define TOON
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
}`,zm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Gm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:ff,alphahash_pars_fragment:pf,alphamap_fragment:mf,alphamap_pars_fragment:gf,alphatest_fragment:vf,alphatest_pars_fragment:xf,aomap_fragment:yf,aomap_pars_fragment:_f,batching_pars_vertex:bf,batching_vertex:Mf,begin_vertex:Sf,beginnormal_vertex:wf,bsdfs:Tf,iridescence_fragment:Ef,bumpmap_pars_fragment:Af,clipping_planes_fragment:Rf,clipping_planes_pars_fragment:Cf,clipping_planes_pars_vertex:Pf,clipping_planes_vertex:If,color_fragment:Lf,color_pars_fragment:Df,color_pars_vertex:Nf,color_vertex:Uf,common:Ff,defaultnormal_vertex:Of,displacementmap_pars_vertex:Bf,displacementmap_vertex:kf,emissivemap_fragment:zf,emissivemap_pars_fragment:Hf,colorspace_fragment:Vf,colorspace_pars_fragment:Gf,envmap_fragment:Wf,envmap_common_pars_fragment:qf,envmap_pars_fragment:Xf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:sp,envmap_vertex:Zf,fog_vertex:$f,fog_pars_vertex:Jf,fog_fragment:Kf,fog_pars_fragment:Qf,gradientmap_pars_fragment:jf,lightmap_pars_fragment:ep,lights_lambert_fragment:tp,lights_lambert_pars_fragment:np,lights_pars_begin:ip,lights_toon_fragment:rp,lights_toon_pars_fragment:ap,lights_phong_fragment:op,lights_phong_pars_fragment:lp,lights_physical_fragment:cp,lights_physical_pars_fragment:up,lights_fragment_begin:hp,lights_fragment_maps:dp,lights_fragment_end:fp,lightprobes_pars_fragment:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:vp,logdepthbuf_vertex:xp,map_fragment:yp,map_pars_fragment:_p,map_particle_fragment:bp,map_particle_pars_fragment:Mp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Tp,morphcolor_vertex:Ep,morphnormal_vertex:Ap,morphtarget_pars_vertex:Rp,morphtarget_vertex:Cp,normal_fragment_begin:Pp,normal_fragment_maps:Ip,normal_pars_fragment:Lp,normal_pars_vertex:Dp,normal_vertex:Np,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:kp,opaque_fragment:zp,packing:Hp,premultiplied_alpha_fragment:Vp,project_vertex:Gp,dithering_fragment:Wp,dithering_pars_fragment:qp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:$p,shadowmap_vertex:Jp,shadowmask_pars_fragment:Kp,skinbase_vertex:Qp,skinning_pars_vertex:jp,skinning_vertex:em,skinnormal_vertex:tm,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:am,transmission_pars_fragment:om,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:um,worldpos_vertex:hm,background_vert:dm,background_frag:fm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:vm,depth_vert:xm,depth_frag:ym,distance_vert:_m,distance_frag:bm,equirect_vert:Mm,equirect_frag:Sm,linedashed_vert:wm,linedashed_frag:Tm,meshbasic_vert:Em,meshbasic_frag:Am,meshlambert_vert:Rm,meshlambert_frag:Cm,meshmatcap_vert:Pm,meshmatcap_frag:Im,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Nm,meshphong_frag:Um,meshphysical_vert:Fm,meshphysical_frag:Om,meshtoon_vert:Bm,meshtoon_frag:km,points_vert:zm,points_frag:Hm,shadow_vert:Vm,shadow_frag:Gm,sprite_vert:Wm,sprite_frag:qm},As=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Cr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wi(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:Ms});r.uniforms.tEquirect.value=t;let o=new ht(s,r),l=t.minFilter;return t.minFilter===ws&&(t.minFilter=bn),new is(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Qo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new is(1,10,null),this._boxMesh=new ht(new wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Hi||e.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=ah(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ah(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jo(i,e,t){return new As(i,{minFilter:ws,generateMipmaps:e,type:Wn,colorSpace:Mr,depthBuffer:t})}function or(i,e,t){return new ln({name:i,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:yn,blending:Ms,depthTest:!1,depthWrite:!1})}function rh(i){return or(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ah(i){return or(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xm=256,oh=256,Ym=512,Ec=class{constructor(e){this._cubeMapGenerator=new Qo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max($o(6/r),16),Xm),l=Math.min(2*o,oh),u=2/l,h=2/o,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-u*u/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=jo(o,!1,!1),n.texture.minFilter=bn);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Zm());let a=this._blurMaterial.uniforms;return a.envMap.value=c.texture,a.falloff.value=-.5/(d*d),a.level.value=Math.log2(c.width/l),a.sourceSize.value=l,a.radius.value=o>16?Math.ceil(4*d/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Hi||e.mapping===ss?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max($o(s),oh),Ym);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Zm(){return or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var et={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},Ri={basic:{uniforms:Dn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Dn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Dn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Dn([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Dn([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new It(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Dn([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Dn([et.points,et.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Dn([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Dn([et.common,et.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Dn([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Dn([et.sprite,et.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:Dn([et.common,et.displacementmap,{referencePosition:{value:new ue},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:Dn([et.lights,et.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Ri.physical={uniforms:Dn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var Jo={r:0,b:0,g:0},$m=new yt,Ah=new Et;Ah.set(-1,0,0,0,1,0,0,0,1);function Jm(i,e,t,n,s,r){let o=new It(0),l=s===!0?0:1,u,h,d=null,c=0,a=null,v=new WeakMap,x=null;function S(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let f=w.mapping;(f===Hi||f===ss||f===zr||f===Hr)&&y.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(y):w=e.get(w)}return w}function g(y){let w=y.background,f=v.get(y);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},v.set(y,f));let T=y.backgroundBlurriness;if(f.texture!==w||f.version!==w.pmremVersion||f.blurriness!==T){let R=w.image;if(!(R&&(w.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;x===null&&(x=new Ec(i)),f.renderTarget=x.fromTexture(w,T,f.renderTarget),f.texture!==w&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),w.addEventListener("dispose",f.onTextureDispose),f.texture=w),f.version=w.pmremVersion,f.blurriness=T}return f.renderTarget.texture}function p(y){let w=!1,f=S(y);f===null?_(o,l):f&&f.isColor&&(_(f,1),w=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,w){let f=S(w);f&&f.isCubeTexture?(h===void 0&&(h=new ht(new wi(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Es(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=f,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($m.makeRotationFromEuler(w.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Ah),h.material.toneMapped=Ut.getTransfer(f.colorSpace)!==Wt,(d!==f||c!==f.version||a!==i.toneMapping)&&(h.material.needsUpdate=!0,d=f,c=f.version,a=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(u===void 0&&(u=new ht(new xn(2,2),new ln({name:"BackgroundMaterial",uniforms:Es(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=f,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.toneMapped=Ut.getTransfer(f.colorSpace)!==Wt,f.matrixAutoUpdate===!0&&f.updateMatrix(),u.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||c!==f.version||a!==i.toneMapping)&&(u.material.needsUpdate=!0,d=f,c=f.version,a=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null))}function _(y,w){y.getRGB(Jo,_c(i)),t.buffers.color.setClear(Jo.r,Jo.g,Jo.b,w,r)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),v=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),l=w,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,_(o,l)},render:p,addToRenderList:M,dispose:m}}function Km(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=a(null),r=s,o=!1;function l(B,U,O,H,Z){let re=!1,I=c(B,H,O,U);r!==I&&(r=I,h(r.object)),re=v(B,H,O,Z),re&&x(B,H,O,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(re||o)&&(o=!1,m(B,U,O,H),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function u(){return i.createVertexArray()}function h(B){return i.bindVertexArray(B)}function d(B){return i.deleteVertexArray(B)}function c(B,U,O,H){let Z=H.wireframe===!0,re=n[U.id];re===void 0&&(re={},n[U.id]=re);let I=B.isInstancedMesh===!0?B.id:0,Y=re[I];Y===void 0&&(Y={},re[I]=Y);let K=Y[O.id];K===void 0&&(K={},Y[O.id]=K);let V=K[Z];return V===void 0&&(V=a(u()),K[Z]=V),V}function a(B){let U=[],O=[],H=[];for(let Z=0;Z<t;Z++)U[Z]=0,O[Z]=0,H[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:O,attributeDivisors:H,object:B,attributes:{},index:null}}function v(B,U,O,H){let Z=r.attributes,re=U.attributes,I=0,Y=O.getAttributes();for(let K in Y)if(Y[K].location>=0){let ve=Z[K],Oe=re[K];if(Oe===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(Oe=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(Oe=B.instanceColor)),ve===void 0||ve.attribute!==Oe||Oe&&ve.data!==Oe.data)return!0;I++}return r.attributesNum!==I||r.index!==H}function x(B,U,O,H){let Z={},re=U.attributes,I=0,Y=O.getAttributes();for(let K in Y)if(Y[K].location>=0){let ve=re[K];ve===void 0&&(K==="instanceMatrix"&&B.instanceMatrix&&(ve=B.instanceMatrix),K==="instanceColor"&&B.instanceColor&&(ve=B.instanceColor));let Oe={};Oe.attribute=ve,ve&&ve.data&&(Oe.data=ve.data),Z[K]=Oe,I++}r.attributes=Z,r.attributesNum=I,r.index=H}function S(){let B=r.newAttributes;for(let U=0,O=B.length;U<O;U++)B[U]=0}function g(B){p(B,0)}function p(B,U){let O=r.newAttributes,H=r.enabledAttributes,Z=r.attributeDivisors;O[B]=1,H[B]===0&&(i.enableVertexAttribArray(B),H[B]=1),Z[B]!==U&&(i.vertexAttribDivisor(B,U),Z[B]=U)}function M(){let B=r.newAttributes,U=r.enabledAttributes;for(let O=0,H=U.length;O<H;O++)U[O]!==B[O]&&(i.disableVertexAttribArray(O),U[O]=0)}function _(B,U,O,H,Z,re,I){I===!0?i.vertexAttribIPointer(B,U,O,Z,re):i.vertexAttribPointer(B,U,O,H,Z,re)}function m(B,U,O,H){S();let Z=H.attributes,re=O.getAttributes(),I=U.defaultAttributeValues;for(let Y in re){let K=re[Y];if(K.location>=0){let V=Z[Y];if(V===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(V=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(V=B.instanceColor)),V!==void 0){let ve=V.normalized,Oe=V.itemSize,rt=e.get(V);if(rt===void 0)continue;let xe=rt.buffer,D=rt.type,$=rt.bytesPerElement,L=D===i.INT||D===i.UNSIGNED_INT||V.gpuType===fo;if(V.isInterleavedBufferAttribute){let C=V.data,F=C.isInterleavedBuffer===!0?C.stride:C.itemSize,ne=V.offset;if(C.isInstancedInterleavedBuffer||C.isInstancedBufferAttribute){for(let W=0;W<K.locationSize;W++)p(K.location+W,C.meshPerAttribute);B.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let W=0;W<K.locationSize;W++)g(K.location+W);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let W=0;W<K.locationSize;W++)_(K.location+W,Oe/K.locationSize,D,ve,F*$,(ne+Oe/K.locationSize*W)*$,L)}else{if(V.isInstancedBufferAttribute){for(let C=0;C<K.locationSize;C++)p(K.location+C,V.meshPerAttribute);B.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let C=0;C<K.locationSize;C++)g(K.location+C);i.bindBuffer(i.ARRAY_BUFFER,xe);for(let C=0;C<K.locationSize;C++)_(K.location+C,Oe/K.locationSize,D,ve,Oe*$,Oe/K.locationSize*C*$,L)}}else if(I!==void 0){let ve=I[Y];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(K.location,ve);break;case 3:i.vertexAttrib3fv(K.location,ve);break;case 4:i.vertexAttrib4fv(K.location,ve);break;default:i.vertexAttrib1fv(K.location,ve)}}}}M()}function y(){R();for(let B in n){let U=n[B];for(let O in U){let H=U[O];for(let Z in H){let re=H[Z];for(let I in re)d(re[I].object),delete re[I];delete H[Z]}}delete n[B]}}function w(B){if(n[B.id]===void 0)return;let U=n[B.id];for(let O in U){let H=U[O];for(let Z in H){let re=H[Z];for(let I in re)d(re[I].object),delete re[I];delete H[Z]}}delete n[B.id]}function f(B){for(let U in n){let O=n[U];for(let H in O){let Z=O[H];if(Z[B.id]===void 0)continue;let re=Z[B.id];for(let I in re)d(re[I].object),delete re[I];delete Z[B.id]}}}function T(B){for(let U in n){let O=n[U],H=B.isInstancedMesh===!0?B.id:0,Z=O[H];if(Z!==void 0){for(let re in Z){let I=Z[re];for(let Y in I)d(I[Y].object),delete I[Y];delete Z[re]}delete O[H],Object.keys(O).length===0&&delete n[U]}}}function R(){E(),o=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:E,dispose:y,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:f,initAttributes:S,enableAttribute:g,disableUnusedAttributes:M}}function Qm(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function o(u,h,d){d!==0&&(i.drawArraysInstanced(n,u,h,d),t.update(h,n,d))}function l(u,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,d);let a=0;for(let v=0;v<d;v++)a+=h[v];t.update(a,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function jm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==ui&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let T=f===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Nn&&f!==Gn&&!T&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",d=u(h);d!==h&&(Mt("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),a=t.logarithmicDepthBuffer===!0&&c===!1;t.reversedDepthBuffer===!0&&c===!1&&Mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&c===!0&&Mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:a,reversedDepthBuffer:c,maxTextures:v,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:m,maxSamples:y,samples:w}}function e0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new zn,l=new Et,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(c,a){let v=c.length!==0||a||n!==0||s;return s=a,n=c.length,v},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,a){t=d(c,a,0)},this.setState=function(c,a,v){let x=c.clippingPlanes,S=c.clipIntersection,g=c.clipShadows,p=i.get(c);if(!s||x===null||x.length===0||r&&!g)r?d(null):h();else{let M=r?0:n,_=M*4,m=p.clippingState||null;u.value=m,m=d(x,a,_,v);for(let y=0;y!==_;++y)m[y]=t[y];p.clippingState=m,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(c,a,v,x){let S=c!==null?c.length:0,g=null;if(S!==0){if(g=u.value,x!==!0||g===null){let p=v+S*4,M=a.matrixWorldInverse;l.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,m=v;_!==S;++_,m+=4)o.copy(c[_]).applyMatrix4(M,l),o.normal.toArray(g,m),g[m+3]=o.constant}u.value=g,u.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}var lh=256,t0=3,n0=20,Rh=256,Ch=16,i0=3,s0=new ue,r0=new It,el=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=s0}=r,u=this._renderer;this._setSize(o);let h=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let c=u.autoClear,a=u.autoClearColor,v=u.autoClearDepth,x=u.autoClearStencil,S=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,S===null&&(e.background=u.getClearColor(r0));let g=new is(n,s,d);return g.position.copy(l),g.update(u,e),u.autoClear=c,u.autoClearColor=a,u.autoClearDepth=v,u.autoClearStencil=x,e.background=S,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lh,$o(e))}_fromTexture(e,t){e.mapping===Hi||e.mapping===ss?this._setSize(e.image.length===0?lh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=jo(e,!1,!1),n=Math.log2(e)-t0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=a0(),this._integrationMaterial=o0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ch);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-i0)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let u=l>0?Math.log2(t)+.5*Math.log2(6/(Rh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=u,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=l0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function a0(){return or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rh}u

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
	`)}function o0(){return or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ch}},`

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
	`)}function l0(){return or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n0}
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
	`)}function c0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(a,v=!1){return a==null?null:v?o(a):r(a)}function r(a){if(a&&a.isTexture){let v=a.mapping;if(v===zr||v===Hr)if(e.has(a)){let x=e.get(a).texture;return l(x,a.mapping)}else{let x=a.image;if(x&&x.height>0){let S=new As(x.height);return S.fromEquirectangularTexture(i,a),e.set(a,S),a.addEventListener("dispose",h),l(S.texture,a.mapping)}else return null}}return a}function o(a){if(a&&a.isTexture&&a.isPMREMTexture!==!0){let v=a.mapping,x=v===zr||v===Hr,S=v===Hi||v===ss;if(x||S){let g=t.get(a),p=g!==void 0?g.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return n===null&&(n=new el(i)),g=x?n.fromEquirectangular(a,g):n.fromCubemap(a,g),g.texture.pmremVersion=a.pmremVersion,t.set(a,g),g.texture;if(g!==void 0)return g.texture;{let M=a.image;return x&&M&&M.height>0||S&&M&&u(M)?(n===null&&(n=new el(i)),g=x?n.fromEquirectangular(a):n.fromCubemap(a),g.texture.pmremVersion=a.pmremVersion,t.set(a,g),a.addEventListener("dispose",d),g.texture):null}}}return a}function l(a,v){return v===zr?a.mapping=Hi:v===Hr&&(a.mapping=ss),a}function u(a){let v=0,x=6;for(let S=0;S<x;S++)a[S]!==void 0&&v++;return v===x}function h(a){let v=a.target;v.removeEventListener("dispose",h);let x=e.get(v);x!==void 0&&(e.delete(v),x.dispose())}function d(a){let v=a.target;v.removeEventListener("dispose",d);let x=t.get(v);x!==void 0&&(t.delete(v),x.dispose())}function c(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:c}}function u0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function h0(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function l(x){u(x.target)}function u(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",l),delete s[x.id],o.unregister(x);let S=r.get(x);S&&(e.remove(S),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function h(x,S){return s[S.id]!==void 0||(S.addEventListener("dispose",l),s[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function d(x){let S=x.attributes;for(let g in S)e.update(S[g],i.ARRAY_BUFFER)}function c(x){let S=x.index,g=x.attributes.position,p=0;if(g===void 0)return;let M=S!==null?S.count:g.count-1,_=g.count>=65535?vs:gs,m=new _(Math.ceil(M/3)*6,1),y=m.array;if(S!==null){let f=S.array;p=S.version;for(let T=0,R=0;T<M;T+=3){let E=f[T+0],B=f[T+1],U=f[T+2];y[R++]=E,y[R++]=B,y[R++]=B,y[R++]=U,y[R++]=U,y[R++]=E}}else{p=g.version;for(let f=0,T=0;f<M;f+=3){let R=f+0,E=f+1,B=f+2;y[T++]=R,y[T++]=E,y[T++]=E,y[T++]=B,y[T++]=B,y[T++]=R}}m.version=p;let w=r.get(x);w&&e.remove(w),r.set(x,m)}function a(x){let S=r.get(x);if(S){let g=x.index;g!==null&&S.version<g.version&&c(x)}else c(x);return r.get(x)}function v(){for(let x in s){let S=s[x].deref();S!==void 0&&u(S)}}return{get:h,update:d,getWireframeAttribute:a,dispose:v}}function d0(i,e,t){let n;function s(c){n=c}let r,o;function l(c){r=c.type,o=c.bytesPerElement}function u(c,a){i.drawElements(n,a,r,c*o),t.update(a,n,1)}function h(c,a,v){v!==0&&(i.drawElementsInstanced(n,a,r,c*o,v),t.update(a,n,v))}function d(c,a,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,a,0,r,c,0,v);let S=0;for(let g=0;g<v;g++)S+=a[g];t.update(S,n,1)}this.setMode=s,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function f0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:_t("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function p0(i,e,t){let n=new WeakMap,s=new Zt;function r(o,l,u){let h=o.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,c=d!==void 0?d.length:0,a=n.get(l);if(a===void 0||a.count!==c){let R=function(){f.dispose(),n.delete(l),l.removeEventListener("dispose",R)};a!==void 0&&a.texture.dispose();let v=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],_=0;v===!0&&(_=1),x===!0&&(_=2),S===!0&&(_=3);let m=l.attributes.position.count*_,y=1;m>e.maxTextureSize&&(y=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let w=new Float32Array(m*y*4*c),f=new Er(w,m,y,c);f.type=Gn,f.needsUpdate=!0;let T=_*4;for(let E=0;E<c;E++){let B=g[E],U=p[E],O=M[E],H=m*y*4*E;for(let Z=0;Z<B.count;Z++){let re=Z*T;v===!0&&(s.fromBufferAttribute(B,Z),w[H+re+0]=s.x,w[H+re+1]=s.y,w[H+re+2]=s.z,w[H+re+3]=0),x===!0&&(s.fromBufferAttribute(U,Z),w[H+re+4]=s.x,w[H+re+5]=s.y,w[H+re+6]=s.z,w[H+re+7]=0),S===!0&&(s.fromBufferAttribute(O,Z),w[H+re+8]=s.x,w[H+re+9]=s.y,w[H+re+10]=s.z,w[H+re+11]=O.itemSize===4?s.w:1)}}a={count:c,texture:f,size:new Rt(m,y)},n.set(l,a),l.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let v=0;for(let S=0;S<h.length;S++)v+=h[S];let x=l.morphTargetsRelative?1:1-v;u.getUniforms().setValue(i,"morphTargetBaseInfluence",x),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",a.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",a.size)}return{update:r}}function m0(i,e,t,n,s){let r=new WeakMap;function o(h){let d=s.render.frame,c=h.geometry,a=e.get(h,c);if(r.get(a)!==d&&(e.update(a),r.set(a,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),r.get(h)!==d&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let v=h.skeleton;r.get(v)!==d&&(v.update(),r.set(v,d))}return a}function l(){r=new WeakMap}function u(h){let d=h.target;d.removeEventListener("dispose",u),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:l}}var g0={[jl]:"LINEAR_TONE_MAPPING",[ec]:"REINHARD_TONE_MAPPING",[tc]:"CINEON_TONE_MAPPING",[nc]:"ACES_FILMIC_TONE_MAPPING",[sc]:"AGX_TONE_MAPPING",[rc]:"NEUTRAL_TONE_MAPPING",[ic]:"CUSTOM_TONE_MAPPING"};function v0(i,e,t,n,s,r){let o=new Sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,h=null,d=new Bt;d.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new dt([0,2,0,0,2,0],2));let c=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),a=new ht(d,c),v=new nr(-1,1,1,-1,0,1),x=null,S=null,g=!1,p,M=null,_=[],m=!1,y=performance.now();this.setSize=function(w,f){o.setSize(w,f),l!==null&&l.setSize(w,f),u!==null&&u.setSize(w,f);for(let T=0;T<_.length;T++){let R=_[T];R.setSize&&R.setSize(w,f)}},this.setEffects=function(w){_=w,m=_.length>0&&_[0].isRenderPass===!0;let f=o.width,T=o.height;_.length>0&&l===null&&(l=new Sn(f,T,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),u=new Sn(f,T,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&_.some(E=>E.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&h===null&&(h=new ci(f,T),r===!0&&(h.format=Ei,h.type=Ts)),o.dispose(),o.depthTexture=R?h:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let E=0;E<_.length;E++){let B=_[E];B.setSize&&B.setSize(f,T),R&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(h)}},this.begin=function(w,f){if(g||w.toneMapping===Qn&&_.length===0)return!1;if(M=f,f!==null){let T=f.width,R=f.height;(o.width!==T||o.height!==R)&&this.setSize(T,R)}return m===!1&&w.setRenderTarget(o),p=w.toneMapping,w.toneMapping=Qn,!0},this.hasRenderPass=function(){return m},this.end=function(w){w.toneMapping=p,g=!0;let f=performance.now(),T=(f-y)/1e3;y=f;let R=o,E=l;for(let B=0;B<_.length;B++){let U=_[B];U.enabled!==!1&&(U.render(w,E,R,T),U.needsSwap!==!1&&(R=E,E=E===l?u:l))}if(x!==w.outputColorSpace||S!==w.toneMapping){x=w.outputColorSpace,S=w.toneMapping,c.defines={},Ut.getTransfer(x)===Wt&&(c.defines.SRGB_TRANSFER="");let B=g0[S];B&&(c.defines[B]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(M),w.render(a,v),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h!==null&&h.dispose(),d.dispose(),c.dispose()}}var Ph=new Mn,Ih=new ci(1,1),Lh=new Pr(1),Dh=new Er,Nh=new Ya,Uh=new Cr,ch=[],uh=[],hh=new Float32Array(16),dh=new Float32Array(9),fh=new Float32Array(4);function lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ch[s];if(r===void 0&&(r=new Float32Array(s),ch[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function fn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function pn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nl(i,e){let t=uh[e];t===void 0&&(t=new Int32Array(e),uh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function x0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2fv(this.addr,e),pn(t,e)}}function _0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;i.uniform3fv(this.addr,e),pn(t,e)}}function b0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4fv(this.addr,e),pn(t,e)}}function M0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;fh.set(n),i.uniformMatrix2fv(this.addr,!1,fh),pn(t,n)}}function S0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;dh.set(n),i.uniformMatrix3fv(this.addr,!1,dh),pn(t,n)}}function w0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;hh.set(n),i.uniformMatrix4fv(this.addr,!1,hh),pn(t,n)}}function T0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function E0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2iv(this.addr,e),pn(t,e)}}function A0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3iv(this.addr,e),pn(t,e)}}function R0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4iv(this.addr,e),pn(t,e)}}function C0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;i.uniform2uiv(this.addr,e),pn(t,e)}}function I0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;i.uniform3uiv(this.addr,e),pn(t,e)}}function L0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;i.uniform4uiv(this.addr,e),pn(t,e)}}function il(i){return i.version===0&&(i.compareFunction=gc,i.needsUpdate=!0),i}function D0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=il(Ih):r=Ph,t.setTexture2D(e||r,s)}function N0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Nh,s)}function U0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=il(Lh):r=Uh,t.setTextureCube(e||r,s)}function F0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dh,s)}function O0(i){switch(i){case 5126:return x0;case 35664:return y0;case 35665:return _0;case 35666:return b0;case 35674:return M0;case 35675:return S0;case 35676:return w0;case 5124:case 35670:return T0;case 35667:case 35671:return E0;case 35668:case 35672:return A0;case 35669:case 35673:return R0;case 5125:return C0;case 36294:return P0;case 36295:return I0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return U0;case 36289:case 36303:case 36311:case 36292:return F0}}function B0(i,e){i.uniform1fv(this.addr,e)}function k0(i,e){let t=lr(e,this.size,2);i.uniform2fv(this.addr,t)}function z0(i,e){let t=lr(e,this.size,3);i.uniform3fv(this.addr,t)}function H0(i,e){let t=lr(e,this.size,4);i.uniform4fv(this.addr,t)}function V0(i,e){let t=lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function G0(i,e){let t=lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function W0(i,e){let t=lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function q0(i,e){i.uniform1iv(this.addr,e)}function X0(i,e){i.uniform2iv(this.addr,e)}function Y0(i,e){i.uniform3iv(this.addr,e)}function Z0(i,e){i.uniform4iv(this.addr,e)}function $0(i,e){i.uniform1uiv(this.addr,e)}function J0(i,e){i.uniform2uiv(this.addr,e)}function K0(i,e){i.uniform3uiv(this.addr,e)}function Q0(i,e){i.uniform4uiv(this.addr,e)}function j0(i,e,t){let n=this.cache,s=e.length,r=nl(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=il(Ih):o=Ph;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function eg(i,e,t){let n=this.cache,s=e.length,r=nl(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Nh,r[o])}function tg(i,e,t){let n=this.cache,s=e.length,r=nl(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=il(Lh):o=Uh;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function ng(i,e,t){let n=this.cache,s=e.length,r=nl(t,s);fn(n,r)||(i.uniform1iv(this.addr,r),pn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Dh,r[o])}function ig(i){switch(i){case 5126:return B0;case 35664:return k0;case 35665:return z0;case 35666:return H0;case 35674:return V0;case 35675:return G0;case 35676:return W0;case 5124:case 35670:return q0;case 35667:case 35671:return X0;case 35668:case 35672:return Y0;case 35669:case 35673:return Z0;case 5125:return $0;case 36294:return J0;case 36295:return K0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}var Ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=O0(t.type)}},Rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ig(t.type)}},Cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},wc=/(\w+)(\])?(\[|\.)?/g;function ph(i,e){i.seq.push(e),i.map[e.id]=e}function sg(i,e,t){let n=i.name,s=n.length;for(wc.lastIndex=0;;){let r=wc.exec(n),o=wc.lastIndex,l=r[1],u=r[2]==="]",h=r[3];if(u&&(l=l|0),h===void 0||h==="["&&o+2===s){ph(t,h===void 0?new Ac(l,i,e):new Rc(l,i,e));break}else{let c=t.map[l];c===void 0&&(c=new Cc(l),ph(t,c)),t=c}}}var ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);sg(l,u,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],u=n[l.id];u.needsUpdate!==!1&&l.setValue(e,u.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function mh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rg=37297,ag=0;function og(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var gh=new Et;function lg(i){Ut._getMatrix(gh,Ut.workingColorSpace,i);let e=`mat3( ${gh.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(i)){case Sr:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return Mt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+og(i.getShaderSource(e),l)}else return r}function cg(i,e){let t=lg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ug={[jl]:"Linear",[ec]:"Reinhard",[tc]:"Cineon",[nc]:"ACESFilmic",[sc]:"AgX",[rc]:"Neutral",[ic]:"Custom"};function hg(i,e){let t=ug[e];return t===void 0?(Mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ko=new ue;function dg(){Ut.getLuminanceCoefficients(Ko);let i=Ko.x.toFixed(4),e=Ko.y.toFixed(4),t=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function pg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function Qr(i){return i!==""}function xh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function yh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pc(i){return i.replace(gg,vg)}function vg(i,e){let t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pc(t)}var xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(i){return i.replace(xg,yg)}function yg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var _g={[Br]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};function bg(i){return _g[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mg={[ss]:"ENVMAP_MODE_REFRACTION"};function Sg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wg={[Ql]:"ENVMAP_BLENDING_MULTIPLY",[ku]:"ENVMAP_BLENDING_MIX",[zu]:"ENVMAP_BLENDING_ADD"};function Tg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wg[i.combine]||"ENVMAP_BLENDING_NONE"}function Eg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,u=bg(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Sg(t),c=Tg(t),a=fg(t),v=pg(r),x=s.createProgram(),S,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Qr).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Qr).join(`
`),g.length>0&&(g+=`
`)):(S=[bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),g=[bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+c:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?Lt.tonemapping_pars_fragment:"",t.toneMapping!==Qn?hg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,cg("linearToOutputTexel",t.outputColorSpace),dg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qr).join(`
`)),o=Pc(o),o=xh(o,t),o=yh(o,t),l=Pc(l),l=xh(l,t),l=yh(l,t),o=_h(o),l=_h(l),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[a,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",t.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=p+S+o,_=p+g+l,m=mh(s,s.VERTEX_SHADER,M),y=mh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,m),s.attachShader(x,y),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(E){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(m)||"",O=s.getShaderInfoLog(y)||"",H=B.trim(),Z=U.trim(),re=O.trim(),I=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,m,y);else{let K=vh(s,m,"vertex"),V=vh(s,y,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+H+`
`+K+`
`+V)}else H!==""?Mt("WebGLProgram: Program Info Log:",H):(Z===""||re==="")&&(Y=!1);Y&&(E.diagnostics={runnable:I,programLog:H,vertexShader:{log:Z,prefix:S},fragmentShader:{log:re,prefix:g}})}s.deleteShader(m),s.deleteShader(y),f=new ar(s,x),T=mg(s,x)}let f;this.getUniforms=function(){return f===void 0&&w(this),f};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,rg)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ag++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=m,this.fragmentShader=y,this}var Ag=0,Ic=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lc(e),t.set(e,n)),n}},Lc=class{constructor(e){this.id=Ag++,this.code=e,this.usedTimes=0}};function Rg(i){return i===rs||i===Yr||i===Zr}function Cg(i,e,t,n,s,r){let o=new er,l=new Ic,u=new Set,h=[],d=new Map,c=n.logarithmicDepthBuffer,a={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return u.add(f),f===0?"uv":`uv${f}`}function x(f,T,R,E,B,U){let O=E.fog,H=B.geometry,Z=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?E.environment:null,re=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,I=e.get(f.envMap||Z,re),Y=a[f.type],K=n.precision;f.precision!==null&&(K=n.getMaxPrecision(f.precision),K!==f.precision&&Mt("WebGLProgram.getParameters:",f.precision,"not supported, using",K,"instead."));let V=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ve=V!==void 0?V.length:0,Oe=0;H.morphAttributes.position!==void 0&&(Oe=1),H.morphAttributes.normal!==void 0&&(Oe=2),H.morphAttributes.color!==void 0&&(Oe=3);let rt,xe,D,$;if(Y){let z=Ri[Y];rt=z.vertexShader,xe=z.fragmentShader}else{rt=f.vertexShader,xe=f.fragmentShader;let z=l.getVertexShaderStage(f),oe=l.getFragmentShaderStage(f);l.update(f,z,oe),D=z.id,$=oe.id}let L=i.getRenderTarget(),C=i.state.buffers.depth.getReversed(),F=B.isInstancedMesh===!0,ne=B.isBatchedMesh===!0,W=!!f.map,G=!!f.matcap,fe=!!I,te=fe&&I.isPMREMTexture===!0,de=!!f.aoMap,Te=!!f.lightMap,ae=!!f.bumpMap&&f.wireframe===!1,we=!!f.normalMap,$e=!!f.displacementMap,qe=!!f.emissiveMap,Ke=!!f.metalnessMap,tt=!!f.roughnessMap,gt=f.anisotropy>0,X=f.clearcoat>0,Ct=f.diffuseRoughness>0,ft=f.dispersion>0,bt=f.retroreflectivity>0,ze=f.iridescence>0,je=f.sheen>0,Je=f.transmission>0,ct=gt&&!!f.anisotropyMap,N=X&&!!f.clearcoatMap,A=X&&!!f.clearcoatNormalMap,J=X&&!!f.clearcoatRoughnessMap,Ne=Ct&&!!f.diffuseRoughnessMap,Se=ze&&!!f.iridescenceMap,ce=ze&&!!f.iridescenceThicknessMap,Ee=je&&!!f.sheenColorMap,me=je&&!!f.sheenRoughnessMap,le=!!f.specularMap,ke=!!f.specularColorMap,be=!!f.specularIntensityMap,k=Je&&!!f.transmissionMap,ge=Je&&!!f.thicknessMap,Ie=!!f.gradientMap,Ue=!!f.alphaMap,He=f.alphaTest>0,Ye=!!f.alphaHash,at=!!f.extensions,Le=Qn;f.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Le=i.toneMapping);let At=te?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,b={shaderID:Y,shaderType:f.type,shaderName:f.name,vertexShader:rt,fragmentShader:xe,defines:f.defines,customVertexShaderID:D,customFragmentShaderID:$,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:K,batching:ne,batchingColor:ne&&B._colorsTexture!==null,instancing:F,instancingColor:F&&B.instanceColor!==null,instancingMorph:F&&B.morphTexture!==null,outputColorSpace:L===null?i.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:W,matcap:G,envMap:fe,envMapMode:fe&&I.mapping,envMapPMREM:te,envMapMaxLod:te?At.length-1:null,envMapSize:te?At[0].width:null,aoMap:de,lightMap:Te,bumpMap:ae,normalMap:we,displacementMap:$e,emissiveMap:qe,normalMapObjectSpace:we&&f.normalMapType===Gu,normalMapTangentSpace:we&&f.normalMapType===pc,packedNormalMap:we&&f.normalMapType===pc&&Rg(f.normalMap.format),metalnessMap:Ke,roughnessMap:tt,anisotropy:gt,anisotropyMap:ct,clearcoat:X,clearcoatMap:N,clearcoatNormalMap:A,clearcoatRoughnessMap:J,diffuseRoughness:Ct,diffuseRoughnessMap:Ne,dispersion:ft,retroreflection:bt,iridescence:ze,iridescenceMap:Se,iridescenceThicknessMap:ce,sheen:je,sheenColorMap:Ee,sheenRoughnessMap:me,specularMap:le,specularColorMap:ke,specularIntensityMap:be,transmission:Je,transmissionMap:k,thicknessMap:ge,gradientMap:Ie,opaque:f.transparent===!1&&f.blending===dn&&f.alphaToCoverage===!1,alphaMap:Ue,alphaTest:He,alphaHash:Ye,combine:f.combine,mapUv:W&&v(f.map.channel),aoMapUv:de&&v(f.aoMap.channel),lightMapUv:Te&&v(f.lightMap.channel),bumpMapUv:ae&&v(f.bumpMap.channel),normalMapUv:we&&v(f.normalMap.channel),displacementMapUv:$e&&v(f.displacementMap.channel),emissiveMapUv:qe&&v(f.emissiveMap.channel),metalnessMapUv:Ke&&v(f.metalnessMap.channel),roughnessMapUv:tt&&v(f.roughnessMap.channel),anisotropyMapUv:ct&&v(f.anisotropyMap.channel),clearcoatMapUv:N&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:A&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&v(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ne&&v(f.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(f.sheenRoughnessMap.channel),specularMapUv:le&&v(f.specularMap.channel),specularColorMapUv:ke&&v(f.specularColorMap.channel),specularIntensityMapUv:be&&v(f.specularIntensityMap.channel),transmissionMapUv:k&&v(f.transmissionMap.channel),thicknessMapUv:ge&&v(f.thicknessMap.channel),alphaMapUv:Ue&&v(f.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(we||gt),vertexNormals:!!H.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!H.attributes.uv&&(W||Ue),fog:!!O,useFog:f.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||H.attributes.normal===void 0&&we===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:C,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Oe,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(z=>z.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:W&&f.map.isVideoTexture===!0&&Ut.getTransfer(f.map.colorSpace)===Wt,decodeVideoTextureEmissive:qe&&f.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(f.emissiveMap.colorSpace)===Wt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===kt,flipSided:f.side===yn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:at&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&f.extensions.multiDraw===!0||ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return b.vertexUv1s=u.has(1),b.vertexUv2s=u.has(2),b.vertexUv3s=u.has(3),u.clear(),b}function S(f){let T=[];if(f.shaderID?T.push(f.shaderID):(T.push(f.customVertexShaderID),T.push(f.customFragmentShaderID)),f.defines!==void 0)for(let R in f.defines)T.push(R),T.push(f.defines[R]);return f.isRawShaderMaterial===!1&&(g(T,f),p(T,f)),T.push(f.customProgramCacheKey),T.join()}function g(f,T){f.push(T.precision),f.push(T.outputColorSpace),f.push(T.envMapMode),f.push(T.envMapPMREM),f.push(T.envMapMaxLod),f.push(T.envMapSize),f.push(T.mapUv),f.push(T.alphaMapUv),f.push(T.lightMapUv),f.push(T.aoMapUv),f.push(T.bumpMapUv),f.push(T.normalMapUv),f.push(T.displacementMapUv),f.push(T.emissiveMapUv),f.push(T.metalnessMapUv),f.push(T.roughnessMapUv),f.push(T.anisotropyMapUv),f.push(T.clearcoatMapUv),f.push(T.clearcoatNormalMapUv),f.push(T.clearcoatRoughnessMapUv),f.push(T.diffuseRoughnessMapUv),f.push(T.iridescenceMapUv),f.push(T.iridescenceThicknessMapUv),f.push(T.sheenColorMapUv),f.push(T.sheenRoughnessMapUv),f.push(T.specularMapUv),f.push(T.specularColorMapUv),f.push(T.specularIntensityMapUv),f.push(T.transmissionMapUv),f.push(T.thicknessMapUv),f.push(T.combine),f.push(T.fogExp2),f.push(T.sizeAttenuation),f.push(T.morphTargetsCount),f.push(T.numSunLights),f.push(T.numDirLights),f.push(T.numPointLights),f.push(T.numSpotLights),f.push(T.numSpotLightMaps),f.push(T.numHemiLights),f.push(T.numRectAreaLights),f.push(T.numSunLightShadows),f.push(T.numDirLightShadows),f.push(T.numPointLightShadows),f.push(T.numSpotLightShadows),f.push(T.numSpotLightShadowsWithMaps),f.push(T.numLightProbeGrids),f.push(T.shadowMapType),f.push(T.toneMapping),f.push(T.numClippingPlanes),f.push(T.numClipIntersection),f.push(T.depthPacking)}function p(f,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function M(f){let T=a[f.type],R;if(T){let E=Ri[T];R=nh.clone(E.uniforms)}else R=f.uniforms;return R}function _(f,T){let R=d.get(T);return R!==void 0?++R.usedTimes:(R=new Eg(i,T,f,s),h.push(R),d.set(T,R)),R}function m(f){if(--f.usedTimes===0){let T=h.indexOf(f);h[T]=h[h.length-1],h.pop(),d.delete(f.cacheKey),f.destroy()}}function y(f){l.remove(f)}function w(){l.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:M,acquireProgram:_,releaseProgram:m,releaseShaderCache:y,programs:h,dispose:w}}function Pg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,u){i.get(o)[l]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ig(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Mh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(a){let v=0;return a.isInstancedMesh&&(v+=2),a.isSkinnedMesh&&(v+=1),v}function l(a,v,x,S,g,p){let M=i[e];return M===void 0?(M={id:a.id,object:a,geometry:v,material:x,materialVariant:o(a),groupOrder:S,renderOrder:a.renderOrder,z:g,group:p},i[e]=M):(M.id=a.id,M.object=a,M.geometry=v,M.material=x,M.materialVariant=o(a),M.groupOrder=S,M.renderOrder=a.renderOrder,M.z=g,M.group=p),e++,M}function u(a,v,x,S,g,p,M){M.reversedDepth===!0&&(g=-g);let _=l(a,v,x,S,g,p);x.transmission>0?n.push(_):x.transparent===!0?s.push(_):t.push(_)}function h(a,v,x,S,g,p){let M=l(a,v,x,S,g,p);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function d(a,v){t.length>1&&t.sort(a||Ig),n.length>1&&n.sort(v||Mh),s.length>1&&s.sort(v||Mh)}function c(){for(let a=e,v=i.length;a<v;a++){let x=i[a];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:u,unshift:h,finish:c,sort:d}}function Lg(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Sh,i.set(n,[o])):s>=r.length?(o=new Sh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Dg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ue,color:new It};break;case"SpotLight":t={position:new ue,direction:new ue,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ue,color:new It,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ue,skyColor:new It,groundColor:new It};break;case"RectAreaLight":t={color:new It,position:new ue,halfWidth:new ue,halfHeight:new ue};break}return i[e.id]=t,t}}}function Ng(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ug=0;function Fg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Og(i){let e=new Dg,t=Ng(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ue,r=new yt,o=new yt;function l(h){let d=0,c=0,a=0,v=0,x=0,S=0,g=0,p=0,M=0,_=0,m=0,y=0,w=0,f=0,T=0,R=0;h.sort(Fg);for(let B=0,U=h.length;B<U;B++){let O=h[B],H=O.color,Z=O.intensity,re=O.distance,I=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===rs?I=O.shadow.map.texture:I=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)d+=H.r*Z,c+=H.g*Z,a+=H.b*Z;else if(O.isSunLight){let Y=e.get(O);if(Y.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let K=O.shadow,V=t.get(O);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[x]=V,n.sunShadowMap[x]=I;let ve=K.getViewportCount();for(let Oe=0;Oe<ve;Oe++)n.sunShadowMatrix[S+Oe]=K.getMatrix(Oe),n.sunShadowCascade[S+Oe]=K._cascadeData[Oe];S+=ve,x++}n.sun[v]=Y,v++}else if(O.isDirectionalLight){let Y=e.get(O);if(Y.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let K=O.shadow,V=t.get(O);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[g]=V,n.directionalShadowMap[g]=I,n.directionalShadowMatrix[g]=O.shadow.matrix,y++}n.directional[g]=Y,g++}else if(O.isSpotLight){let Y=e.get(O);Y.position.setFromMatrixPosition(O.matrixWorld),Y.color.copy(H).multiplyScalar(Z),Y.distance=re,Y.coneCos=Math.cos(O.angle),Y.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),Y.decay=O.decay,n.spot[M]=Y;let K=O.shadow;if(O.map&&(n.spotLightMap[T]=O.map,T++,K.updateMatrices(O),O.castShadow&&R++),n.spotLightMatrix[M]=K.matrix,O.castShadow){let V=t.get(O);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[M]=V,n.spotShadowMap[M]=I,f++}M++}else if(O.isRectAreaLight){let Y=e.get(O);Y.color.copy(H).multiplyScalar(Z),Y.halfWidth.set(O.width*.5,0,0),Y.halfHeight.set(0,O.height*.5,0),n.rectArea[_]=Y,_++}else if(O.isPointLight){let Y=e.get(O);if(Y.color.copy(O.color).multiplyScalar(O.intensity),Y.distance=O.distance,Y.decay=O.decay,O.castShadow){let K=O.shadow,V=t.get(O);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[p]=V,n.pointShadowMap[p]=I,n.pointShadowMatrix[p]=O.shadow.matrix,w++}n.point[p]=Y,p++}else if(O.isHemisphereLight){let Y=e.get(O);Y.skyColor.copy(O.color).multiplyScalar(Z),Y.groundColor.copy(O.groundColor).multiplyScalar(Z),n.hemi[m]=Y,m++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=et.LTC_FLOAT_1,n.rectAreaLTC2=et.LTC_FLOAT_2):(n.rectAreaLTC1=et.LTC_HALF_1,n.rectAreaLTC2=et.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=c,n.ambient[2]=a;let E=n.hash;(E.sunLength!==v||E.directionalLength!==g||E.pointLength!==p||E.spotLength!==M||E.rectAreaLength!==_||E.hemiLength!==m||E.numSunShadows!==x||E.numDirectionalShadows!==y||E.numPointShadows!==w||E.numSpotShadows!==f||E.numSpotMaps!==T)&&(n.sun.length=v,n.directional.length=g,n.spot.length=M,n.rectArea.length=_,n.point.length=p,n.hemi.length=m,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+T-R,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=R,E.sunLength=v,E.directionalLength=g,E.pointLength=p,E.spotLength=M,E.rectAreaLength=_,E.hemiLength=m,E.numSunShadows=x,E.numDirectionalShadows=y,E.numPointShadows=w,E.numSpotShadows=f,E.numSpotMaps=T,n.version=Ug++)}function u(h,d){let c=0,a=0,v=0,x=0,S=0,g=0,p=d.matrixWorldInverse;for(let M=0,_=h.length;M<_;M++){let m=h[M];if(m.isSunLight){let y=n.sun[c];y.direction.setFromMatrixPosition(m.matrixWorld),y.direction.transformDirection(p),c++}else if(m.isDirectionalLight){let y=n.directional[a];y.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),a++}else if(m.isSpotLight){let y=n.spot[x];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(m.matrixWorld),s.setFromMatrixPosition(m.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),x++}else if(m.isRectAreaLight){let y=n.rectArea[S];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(m.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(m.width*.5,0,0),y.halfHeight.set(0,m.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),S++}else if(m.isPointLight){let y=n.point[v];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(p),v++}else if(m.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(m.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:l,setupView:u,state:n}}function wh(i){let e=new Og(i),t=[],n=[],s=[];function r(c){d.camera=c,t.length=0,n.length=0,s.length=0}function o(c){c.isLightProbeGrid?s.push(c):t.push(c)}function l(c){n.push(c)}function u(){e.setup(t),s.sort((c,a)=>c.priority-a.priority||c.id-a.id)}function h(c){e.setupView(t,c)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:u,setupLightsView:h,pushLight:o,pushShadow:l}}function Bg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new wh(i),e.set(s,[l])):r>=o.length?(l=new wh(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zg=`uniform sampler2D shadow_pass;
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
}`,Hg=[new ue(1,0,0),new ue(-1,0,0),new ue(0,1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1)],Vg=[new ue(0,-1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1),new ue(0,-1,0),new ue(0,-1,0)],Th=new yt,Kr=new ue,Tc=new ue;function Gg(i,e,t){let n=new zi,s=new Rt,r=new Rt,o=new Zt,l=new Qa,u=new ja,h={},d=t.maxTextureSize,c={[Ti]:yn,[yn]:Ti,[kt]:kt},a=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:kg,fragmentShader:zg}),v=a.clone();v.defines.HORIZONTAL_PASS=1;let x=new Bt;x.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new ht(x,a),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Br;let p=this.type;this.render=function(w,f,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Mu&&(Mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Br);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ms),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=p!==this.type;O&&f.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(Z=>Z.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,Z=w.length;H<Z;H++){let re=w[H],I=re.shadow;if(I===void 0){Mt("WebGLShadowMap:",re,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let Y=I.getFrameExtents();s.multiply(Y),r.copy(I.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Y.x),s.x=r.x*Y.x,I.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Y.y),s.y=r.y*Y.y,I.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(I.camera._reversedDepth=K,I.map===null||O===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===ir){if(re.isPointLight){Mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Sn(s.x,s.y,{format:rs,type:Wn,minFilter:bn,magFilter:bn,generateMipmaps:!1}),I.map.texture.name=re.name+".shadowMap",I.map.depthTexture=new ci(s.x,s.y,Gn),I.map.depthTexture.name=re.name+".shadowMapDepth",I.map.depthTexture.format=bi,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=on,I.map.depthTexture.magFilter=on}else re.isPointLight?(I.map=new As(s.x),I.map.depthTexture=new Pr(s.x,Vn)):(I.map=new Sn(s.x,s.y),I.map.depthTexture=new ci(s.x,s.y,Vn)),I.map.depthTexture.name=re.name+".shadowMap",I.map.depthTexture.format=bi,this.type===Br?(I.map.depthTexture.compareFunction=K?mc:$r,I.map.depthTexture.minFilter=bn,I.map.depthTexture.magFilter=bn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=on,I.map.depthTexture.magFilter=on);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let V=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();re.isPointLight!==!0&&I.updateMatrices(re,T);let ve=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:T.layers;for(let Oe=0;Oe<V;Oe++){let rt=I.getCamera(Oe);if(re.isPointLight){let xe=I.camera,D=I.matrix,$=re.distance||xe.far;$!==xe.far&&(xe.far=$,xe.updateProjectionMatrix()),Kr.setFromMatrixPosition(re.matrixWorld),xe.position.copy(Kr),Tc.copy(xe.position),Tc.add(Hg[Oe]),xe.up.copy(Vg[Oe]),xe.lookAt(Tc),xe.updateMatrixWorld(),D.makeTranslation(-Kr.x,-Kr.y,-Kr.z),Th.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Th,xe.coordinateSystem,xe.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)i.setRenderTarget(I.map,Oe),i.clear();else{Oe===0&&(i.setRenderTarget(I.map),i.clear());let xe=I.getViewport(Oe);o.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),U.viewport(o)}n=I.getFrustum(Oe),m(f,T,rt,re,ve,this.type)}I.isPointLightShadow!==!0&&this.type===ir&&M(I,T),I.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(R,E,B)};function M(w,f){let T=e.update(S);a.defines.VSM_SAMPLES!==w.blurSamples&&(a.defines.VSM_SAMPLES=w.blurSamples,v.defines.VSM_SAMPLES=w.blurSamples,a.needsUpdate=!0,v.needsUpdate=!0),w.mapPass===null?w.mapPass=new Sn(s.x,s.y,{format:rs,type:Wn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),a.uniforms.shadow_pass.value=w.map.depthTexture,a.uniforms.resolution.value.set(w.map.width,w.map.height),a.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(f,null,T,a,S,null),v.uniforms.shadow_pass.value=w.mapPass.texture,v.uniforms.resolution.value.set(w.map.width,w.map.height),v.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(f,null,T,v,S,null)}function _(w,f,T,R){let E=null,B=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(B!==void 0)E=B;else if(E=T.isPointLight===!0?u:l,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let U=E.uuid,O=f.uuid,H=h[U];H===void 0&&(H={},h[U]=H);let Z=H[O];Z===void 0&&(Z=E.clone(),H[O]=Z,f.addEventListener("dispose",y)),E=Z}if(E.visible=f.visible,E.wireframe=f.wireframe,R===ir?E.side=f.shadowSide!==null?f.shadowSide:f.side:E.side=f.shadowSide!==null?f.shadowSide:c[f.side],E.alphaMap=f.alphaMap,E.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,E.map=f.map,E.clipShadows=f.clipShadows,E.clippingPlanes=f.clippingPlanes,E.clipIntersection=f.clipIntersection,E.displacementMap=f.displacementMap,E.displacementScale=f.displacementScale,E.displacementBias=f.displacementBias,E.wireframeLinewidth=f.wireframeLinewidth,E.linewidth=f.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=T}return E}function m(w,f,T,R,E,B){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&B===ir)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let H=e.update(w),Z=w.material;if(Array.isArray(Z)){let re=H.groups;for(let I=0,Y=re.length;I<Y;I++){let K=re[I],V=Z[K.materialIndex];if(V&&V.visible){let ve=_(w,V,R,B);w.onBeforeShadow(i,w,f,T,H,ve,K),i.renderBufferDirect(T,null,H,ve,w,K),w.onAfterShadow(i,w,f,T,H,ve,K)}}}else if(Z.visible){let re=_(w,Z,R,B);w.onBeforeShadow(i,w,f,T,H,re,null),i.renderBufferDirect(T,null,H,re,w,null),w.onAfterShadow(i,w,f,T,H,re,null)}}let O=w.children;for(let H=0,Z=O.length;H<Z;H++)m(O[H],f,T,R,E,B)}function y(w){w.target.removeEventListener("dispose",y);for(let T in h){let R=h[T],E=w.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function Wg(i,e){function t(){let k=!1,ge=new Zt,Ie=null,Ue=new Zt(0,0,0,0);return{setMask:function(He){Ie!==He&&!k&&(i.colorMask(He,He,He,He),Ie=He)},setLocked:function(He){k=He},setClear:function(He,Ye,at,Le,At){At===!0&&(He*=Le,Ye*=Le,at*=Le),ge.set(He,Ye,at,Le),Ue.equals(ge)===!1&&(i.clearColor(He,Ye,at,Le),Ue.copy(ge))},reset:function(){k=!1,Ie=null,Ue.set(-1,0,0,0)}}}function n(){let k=!1,ge=!1,Ie=null,Ue=null,He=null;return{setReversed:function(Ye){if(ge!==Ye){let at=e.get("EXT_clip_control");Ye?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),ge=Ye;let Le=He;He=null,this.setClear(Le)}},getReversed:function(){return ge},setTest:function(Ye){Ye?C(i.DEPTH_TEST):F(i.DEPTH_TEST)},setMask:function(Ye){Ie!==Ye&&!k&&(i.depthMask(Ye),Ie=Ye)},setFunc:function(Ye){if(ge&&(Ye=eh[Ye]),Ue!==Ye){switch(Ye){case Ua:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case Oa:i.depthFunc(i.LESS);break;case Js:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case ka:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=Ye}},setLocked:function(Ye){k=Ye},setClear:function(Ye){He!==Ye&&(He=Ye,ge&&(Ye=1-Ye),i.clearDepth(Ye))},reset:function(){k=!1,Ie=null,Ue=null,He=null,ge=!1}}}function s(){let k=!1,ge=null,Ie=null,Ue=null,He=null,Ye=null,at=null,Le=null,At=null;return{setTest:function(b){k||(b?C(i.STENCIL_TEST):F(i.STENCIL_TEST))},setMask:function(b){ge!==b&&!k&&(i.stencilMask(b),ge=b)},setFunc:function(b,z,oe){(Ie!==b||Ue!==z||He!==oe)&&(i.stencilFunc(b,z,oe),Ie=b,Ue=z,He=oe)},setOp:function(b,z,oe){(Ye!==b||at!==z||Le!==oe)&&(i.stencilOp(b,z,oe),Ye=b,at=z,Le=oe)},setLocked:function(b){k=b},setClear:function(b){At!==b&&(i.clearStencil(b),At=b)},reset:function(){k=!1,ge=null,Ie=null,Ue=null,He=null,Ye=null,at=null,Le=null,At=null}}}let r=new t,o=new n,l=new s,u={},h=new WeakMap,d={},c={},a={},v=new WeakMap,x=[],S=null,g=!1,p=null,M=null,_=null,m=null,y=null,w=null,f=null,T=new It(0,0,0),R=0,E=!1,B=null,U=null,O=null,H=null,Z=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,Y=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(K)[1]),I=Y>=1):K.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),I=Y>=2);let V=null,ve={},Oe=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),xe=new Zt().fromArray(Oe),D=new Zt().fromArray(rt);function $(k,ge,Ie,Ue){let He=new Uint8Array(4),Ye=i.createTexture();i.bindTexture(k,Ye),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<Ie;at++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,He):i.texImage2D(ge+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,He);return Ye}let L={};L[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),L[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),L[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),C(i.DEPTH_TEST),o.setFunc(Js),we(!1),$e(Yl),C(i.CULL_FACE),Te(Ms);function C(k){d[k]!==!0&&(i.enable(k),d[k]=!0)}function F(k){d[k]!==!1&&(i.disable(k),d[k]=!1)}function ne(k,ge){return k===i.FRAMEBUFFER?a[i.DRAW_FRAMEBUFFER]===ge&&a[i.READ_FRAMEBUFFER]===ge?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ge),a[i.DRAW_FRAMEBUFFER]=ge,a[i.READ_FRAMEBUFFER]=ge,!0):a[k]===ge?!1:(i.bindFramebuffer(k,ge),a[k]=ge,!0)}function W(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),a[k]||null}function G(k,ge){let Ie=x,Ue=!1;if(k){Ie=v.get(ge),Ie===void 0&&(Ie=[],v.set(ge,Ie));let He=k.textures;if(Ie.length!==He.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let Ye=0,at=He.length;Ye<at;Ye++)Ie[Ye]=i.COLOR_ATTACHMENT0+Ye;Ie.length=He.length,Ue=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Ie)}function fe(k){return S!==k?(i.useProgram(k),S=k,!0):!1}let te={[Ss]:i.FUNC_ADD,[Su]:i.FUNC_SUBTRACT,[wu]:i.FUNC_REVERSE_SUBTRACT};te[Tu]=i.MIN,te[Eu]=i.MAX;let de={[Au]:i.ZERO,[kr]:i.ONE,[Ru]:i.SRC_COLOR,[Kl]:i.SRC_ALPHA,[Nu]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Pu]:i.DST_ALPHA,[Cu]:i.ONE_MINUS_SRC_COLOR,[sr]:i.ONE_MINUS_SRC_ALPHA,[Du]:i.ONE_MINUS_DST_COLOR,[Iu]:i.ONE_MINUS_DST_ALPHA,[Uu]:i.CONSTANT_COLOR,[Fu]:i.ONE_MINUS_CONSTANT_COLOR,[Ou]:i.CONSTANT_ALPHA,[Bu]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(k,ge,Ie,Ue,He,Ye,at,Le,At,b){if(k===Ms){g===!0&&(F(i.BLEND),g=!1);return}if(g===!1&&(C(i.BLEND),g=!0),k!==Ln){if(k!==p||b!==E){if((M!==Ss||y!==Ss)&&(i.blendEquation(i.FUNC_ADD),M=Ss,y=Ss),b)switch(k){case dn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zl:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:_t("WebGLState: Invalid blending: ",k);break}else switch(k){case dn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $l:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jl:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",k);break}_=null,m=null,w=null,f=null,T.set(0,0,0),R=0,p=k,E=b}return}He=He||ge,Ye=Ye||Ie,at=at||Ue,(ge!==M||He!==y)&&(i.blendEquationSeparate(te[ge],te[He]),M=ge,y=He),(Ie!==_||Ue!==m||Ye!==w||at!==f)&&(i.blendFuncSeparate(de[Ie],de[Ue],de[Ye],de[at]),_=Ie,m=Ue,w=Ye,f=at),(Le.equals(T)===!1||At!==R)&&(i.blendColor(Le.r,Le.g,Le.b,At),T.copy(Le),R=At),p=k,E=!1}function ae(k,ge){k.side===kt?F(i.CULL_FACE):C(i.CULL_FACE);let Ie=k.side===yn;ge&&(Ie=!Ie),we(Ie),k.blending===dn&&k.transparent===!1?Te(Ms):Te(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ue=k.stencilWrite;l.setTest(Ue),Ue&&(l.setMask(k.stencilWriteMask),l.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),l.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ke(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?C(i.SAMPLE_ALPHA_TO_COVERAGE):F(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(k){B!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),B=k)}function $e(k){k!==_u?(C(i.CULL_FACE),k!==U&&(k===Yl?i.cullFace(i.BACK):k===bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):F(i.CULL_FACE),U=k}function qe(k){k!==O&&(I&&i.lineWidth(k),O=k)}function Ke(k,ge,Ie){k?(C(i.POLYGON_OFFSET_FILL),(H!==ge||Z!==Ie)&&(H=ge,Z=Ie,o.getReversed()&&(ge=-ge,Ie=-Ie),i.polygonOffset(ge,Ie))):F(i.POLYGON_OFFSET_FILL)}function tt(k){k?C(i.SCISSOR_TEST):F(i.SCISSOR_TEST)}function gt(k){k===void 0&&(k=i.TEXTURE0+re-1),V!==k&&(i.activeTexture(k),V=k)}function X(k,ge,Ie){Ie===void 0&&(V===null?Ie=i.TEXTURE0+re-1:Ie=V);let Ue=ve[Ie];Ue===void 0&&(Ue={type:void 0,texture:void 0},ve[Ie]=Ue),(Ue.type!==k||Ue.texture!==ge)&&(V!==Ie&&(i.activeTexture(Ie),V=Ie),i.bindTexture(k,ge||L[k]),Ue.type=k,Ue.texture=ge)}function Ct(){let k=ve[V];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ft(){try{i.compressedTexImage2D(...arguments)}catch(k){_t("WebGLState:",k)}}function bt(){try{i.compressedTexImage3D(...arguments)}catch(k){_t("WebGLState:",k)}}function ze(){try{i.texSubImage2D(...arguments)}catch(k){_t("WebGLState:",k)}}function je(){try{i.texSubImage3D(...arguments)}catch(k){_t("WebGLState:",k)}}function Je(){try{i.compressedTexSubImage2D(...arguments)}catch(k){_t("WebGLState:",k)}}function ct(){try{i.compressedTexSubImage3D(...arguments)}catch(k){_t("WebGLState:",k)}}function N(){try{i.texStorage2D(...arguments)}catch(k){_t("WebGLState:",k)}}function A(){try{i.texStorage3D(...arguments)}catch(k){_t("WebGLState:",k)}}function J(){try{i.texImage2D(...arguments)}catch(k){_t("WebGLState:",k)}}function Ne(){try{i.texImage3D(...arguments)}catch(k){_t("WebGLState:",k)}}function Se(k){return c[k]!==void 0?c[k]:i.getParameter(k)}function ce(k,ge){c[k]!==ge&&(i.pixelStorei(k,ge),c[k]=ge)}function Ee(k){xe.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),xe.copy(k))}function me(k){D.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),D.copy(k))}function le(k,ge){let Ie=h.get(ge);Ie===void 0&&(Ie=new WeakMap,h.set(ge,Ie));let Ue=Ie.get(k);Ue===void 0&&(Ue=i.getUniformBlockIndex(ge,k.name),i.uniformBlockBinding(ge,Ue,Ue),Ie.set(k,Ue))}function ke(k,ge,Ie){let He=h.get(ge).get(k);u[He]!==Ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,He,Ie),u[He]=Ie)}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},c={},V=null,ve={},a={},u={},v=new WeakMap,x=[],S=null,g=!1,p=null,M=null,_=null,m=null,y=null,w=null,f=null,T=new It(0,0,0),R=0,E=!1,B=null,U=null,O=null,H=null,Z=null,xe.set(0,0,i.canvas.width,i.canvas.height),D.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:C,disable:F,bindFramebuffer:ne,getBoundFramebuffer:W,drawBuffers:G,useProgram:fe,setBlending:Te,setMaterial:ae,setFlipSided:we,setCullFace:$e,setLineWidth:qe,setPolygonOffset:Ke,setScissorTest:tt,activeTexture:gt,bindTexture:X,unbindTexture:Ct,compressedTexImage2D:ft,compressedTexImage3D:bt,texImage2D:J,texImage3D:Ne,pixelStorei:ce,getParameter:Se,updateUBOMapping:le,uniformBlockBinding:ke,texStorage2D:N,texStorage3D:A,texSubImage2D:ze,texSubImage3D:je,compressedTexSubImage2D:Je,compressedTexSubImage3D:ct,scissor:Ee,viewport:me,reset:be}}function qg(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Rt,d=new WeakMap,c=new Set,a,v=new WeakMap,x=new Set,S=new FinalizationRegistry(N=>x.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,A){return g?new OffscreenCanvas(N,A):Tr("canvas")}function M(N,A,J){let Ne=1,Se=ct(N);if((Se.width>J||Se.height>J)&&(Ne=J/Math.max(Se.width,Se.height)),Ne<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ce=Math.floor(Ne*Se.width),Ee=Math.floor(Ne*Se.height);a===void 0&&(a=p(ce,Ee));let me=A?p(ce,Ee):a;return me.width=ce,me.height=Ee,me.getContext("2d").drawImage(N,0,0,ce,Ee),Mt("WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+ce+"x"+Ee+")."),me}else return"data"in N&&Mt("WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),N;return N}function _(N){return N.type===Gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function m(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(N,A,J,Ne,Se,ce=!1){if(N!==null){if(i[N]!==void 0)return i[N];Mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ee;Ne&&(Ee=e.get("EXT_texture_norm16"),Ee||Mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=A;if(A===i.RED&&(J===i.FLOAT&&(me=i.R32F),J===i.HALF_FLOAT&&(me=i.R16F),J===i.UNSIGNED_BYTE&&(me=i.R8),J===i.UNSIGNED_SHORT&&Ee&&(me=Ee.R16_EXT),J===i.SHORT&&Ee&&(me=Ee.R16_SNORM_EXT)),A===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(me=i.R8UI),J===i.UNSIGNED_SHORT&&(me=i.R16UI),J===i.UNSIGNED_INT&&(me=i.R32UI),J===i.BYTE&&(me=i.R8I),J===i.SHORT&&(me=i.R16I),J===i.INT&&(me=i.R32I)),A===i.RG&&(J===i.FLOAT&&(me=i.RG32F),J===i.HALF_FLOAT&&(me=i.RG16F),J===i.UNSIGNED_BYTE&&(me=i.RG8),J===i.UNSIGNED_SHORT&&Ee&&(me=Ee.RG16_EXT),J===i.SHORT&&Ee&&(me=Ee.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(me=i.RG8UI),J===i.UNSIGNED_SHORT&&(me=i.RG16UI),J===i.UNSIGNED_INT&&(me=i.RG32UI),J===i.BYTE&&(me=i.RG8I),J===i.SHORT&&(me=i.RG16I),J===i.INT&&(me=i.RG32I)),A===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(me=i.RGB8UI),J===i.UNSIGNED_SHORT&&(me=i.RGB16UI),J===i.UNSIGNED_INT&&(me=i.RGB32UI),J===i.BYTE&&(me=i.RGB8I),J===i.SHORT&&(me=i.RGB16I),J===i.INT&&(me=i.RGB32I)),A===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),J===i.UNSIGNED_INT&&(me=i.RGBA32UI),J===i.BYTE&&(me=i.RGBA8I),J===i.SHORT&&(me=i.RGBA16I),J===i.INT&&(me=i.RGBA32I)),A===i.RGB&&(J===i.UNSIGNED_SHORT&&Ee&&(me=Ee.RGB16_EXT),J===i.SHORT&&Ee&&(me=Ee.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),A===i.RGBA){let le=ce?Sr:Ut.getTransfer(Se);J===i.FLOAT&&(me=i.RGBA32F),J===i.HALF_FLOAT&&(me=i.RGBA16F),J===i.UNSIGNED_BYTE&&(me=le===Wt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ee&&(me=Ee.RGBA16_EXT),J===i.SHORT&&Ee&&(me=Ee.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function f(N,A){let J;return N?A===null||A===Vn||A===Ts?J=i.DEPTH24_STENCIL8:A===Gn?J=i.DEPTH32F_STENCIL8:A===rr&&(J=i.DEPTH24_STENCIL8,Mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Vn||A===Ts?J=i.DEPTH_COMPONENT24:A===Gn?J=i.DEPTH_COMPONENT32F:A===rr&&(J=i.DEPTH_COMPONENT16),J}function T(N,A){return _(N)===!0||N.isFramebufferTexture&&N.minFilter!==on&&N.minFilter!==bn?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function R(N){let A=new WeakRef(N);n.get(N).__ref=A,x.add(A),S.register(N,A,A)}function E(N){let A=n.get(N).__ref;A!==void 0&&(x.delete(A),S.unregister(A))}function B(N){O(N.target)}function U(N){H(N.target)}function O(N){N.removeEventListener("dispose",B),E(N),re(N),N.isVideoTexture&&d.delete(N),N.isHTMLTexture&&c.delete(N)}function H(N){N.removeEventListener("dispose",U),E(N),Y(N)}function Z(){for(let N of x){let A=N.deref();A!==void 0&&(A.isRenderTarget===!0?H(A):O(A))}x.clear(),c.clear()}function re(N){let A=n.get(N);if(A.__webglInit===void 0)return;let J=N.source,Ne=v.get(J);if(Ne){let Se=Ne[A.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&I(N),Object.keys(Ne).length===0&&v.delete(J)}n.remove(N)}function I(N){let A=n.get(N);i.deleteTexture(A.__webglTexture);let J=N.source,Ne=v.get(J);delete Ne[A.__cacheKey],o.memory.textures--}function Y(N){let A=n.get(N);A.__depthDisposeCallback&&A.__depthDisposeCallback();let J=N.depthTexture;if(J&&J.renderTarget===N&&O(J),N.isWebGLCubeRenderTarget)for(let Se=0;Se<6;Se++){if(Array.isArray(A.__webglFramebuffer[Se]))for(let ce=0;ce<A.__webglFramebuffer[Se].length;ce++)i.deleteFramebuffer(A.__webglFramebuffer[Se][ce]);else i.deleteFramebuffer(A.__webglFramebuffer[Se]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Se])}else{if(Array.isArray(A.__webglFramebuffer))for(let Se=0;Se<A.__webglFramebuffer.length;Se++)i.deleteFramebuffer(A.__webglFramebuffer[Se]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Se=0;Se<A.__webglColorRenderbuffer.length;Se++)A.__webglColorRenderbuffer[Se]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Se]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Ne=N.textures;for(let Se=0,ce=Ne.length;Se<ce;Se++){let Ee=n.get(Ne[Se]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),o.memory.textures--),n.remove(Ne[Se])}n.remove(N)}let K=0;function V(){K=0}function ve(){return K}function Oe(N){K=N}function rt(){let N=K;return N>=s.maxTextures&&Mt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,N}function xe(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.mipmapsAutoUpdate),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function D(N,A){let J=n.get(N);if(N.isVideoTexture&&je(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){let Ne=N.image;if(Ne===null)Mt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ne.complete===!1)Mt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(J,N,A);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+A)}function $(N,A){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){Te(J,N,A);return}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+A)}function L(N,A){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){Te(J,N,A);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+A)}function C(N,A){let J=n.get(N);if(N.version>0&&J.__version!==N.version){ae(J,N,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+A)}let F={[Ks]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},ne={[on]:i.NEAREST,[ho]:i.NEAREST_MIPMAP_NEAREST,[oc]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Hu]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},W={[qu]:i.NEVER,[gc]:i.ALWAYS,[Xu]:i.LESS,[$r]:i.LEQUAL,[Yu]:i.EQUAL,[mc]:i.GEQUAL,[Zu]:i.GREATER,[$u]:i.NOTEQUAL};function G(N,A){let J=A.magFilter,Ne=A.minFilter;if(A.type===Gn&&A.format!==bi&&A.format!==Ei&&e.has("OES_texture_float_linear")===!1&&((J!==on||Ne!==on&&Ne!==ho)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=on,Ne=Ne!==on&&Ne!==bn&&A.mipmaps.length>0?ho:on),i.texParameteri(N,i.TEXTURE_WRAP_S,F[A.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,F[A.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,F[A.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ne[J]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ne[Ne]),A.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,W[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===on||A.minFilter!==oc&&A.minFilter!==ws||A.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let Se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function fe(N,A){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",B),R(A));let Ne=A.source,Se=v.get(Ne);Se===void 0&&(Se={},v.set(Ne,Se));let ce=xe(A);if(ce!==N.__cacheKey){Se[ce]===void 0&&(Se[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),Se[ce].usedTimes++;let Ee=Se[N.__cacheKey];Ee!==void 0&&(Se[N.__cacheKey].usedTimes--,Ee.usedTimes===0&&I(A)),N.__cacheKey=ce,N.__webglTexture=Se[ce].texture}return J}function te(N,A,J){return Math.floor(Math.floor(N/J)/A)}function de(N,A,J,Ne){let ce=N.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,J,Ne,A.data);else{ce.sort((be,k)=>be.start-k.start);let Ee=0;for(let be=1;be<ce.length;be++){let k=ce[Ee],ge=ce[be],Ie=k.start+k.count,Ue=te(ge.start,A.width,4),He=te(k.start,A.width,4);ge.start<=Ie+1&&Ue===He&&te(ge.start+ge.count-1,A.width,4)===Ue?k.count=Math.max(k.count,ge.start+ge.count-k.start):(++Ee,ce[Ee]=ge)}ce.length=Ee+1;let me=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),ke=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let be=0,k=ce.length;be<k;be++){let ge=ce[be],Ie=Math.floor(ge.start/4),Ue=Math.ceil(ge.count/4),He=Ie%A.width,Ye=Math.floor(Ie/A.width),at=Ue,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,He),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(i.TEXTURE_2D,0,He,Ye,at,Le,J,Ne,A.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke)}}function Te(N,A,J){let Ne=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ne=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ne=i.TEXTURE_3D);let Se=fe(N,A),ce=A.source;t.bindTexture(Ne,N.__webglTexture,i.TEXTURE0+J);let Ee=n.get(ce);if(ce.version!==Ee.__version||Se===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Le=Ut.getPrimaries(Ut.workingColorSpace),At=A.colorSpace===Vi?null:Ut.getPrimaries(A.colorSpace),b=A.colorSpace===Vi||Le===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,b)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let le=M(A.image,!1,s.maxTextureSize);le=Je(A,le);let ke=r.convert(A.format,A.colorSpace),be=r.convert(A.type),k=w(A.internalFormat,ke,be,A.normalized,A.colorSpace,A.isVideoTexture);G(Ne,A);let ge,Ie=A.mipmaps,Ue=A.isVideoTexture!==!0,He=Ee.__version===void 0||Se===!0,Ye=ce.dataReady,at=T(A,le);if(A.isDepthTexture)k=f(A.format===Ei,A.type),He&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,k,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,k,le.width,le.height,0,ke,be,null));else if(A.isDataTexture)if(Ie.length>0){Ue&&He&&t.texStorage2D(i.TEXTURE_2D,at,k,Ie[0].width,Ie[0].height);for(let Le=0,At=Ie.length;Le<At;Le++)ge=Ie[Le],Ue?Ye&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,ge.width,ge.height,ke,be,ge.data):t.texImage2D(i.TEXTURE_2D,Le,k,ge.width,ge.height,0,ke,be,ge.data);A.generateMipmaps=!1}else Ue?(He&&t.texStorage2D(i.TEXTURE_2D,at,k,le.width,le.height),Ye&&de(A,le,ke,be)):t.texImage2D(i.TEXTURE_2D,0,k,le.width,le.height,0,ke,be,le.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ue&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,k,Ie[0].width,Ie[0].height,le.depth);for(let Le=0,At=Ie.length;Le<At;Le++)if(ge=Ie[Le],A.format!==ui)if(ke!==null)if(Ue){if(Ye)if(A.layerUpdates.size>0){let b=Sc(ge.width,ge.height,A.format,A.type);for(let z of A.layerUpdates){let oe=ge.data.subarray(z*b/ge.data.BYTES_PER_ELEMENT,(z+1)*b/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,z,ge.width,ge.height,1,ke,oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,ge.width,ge.height,le.depth,ke,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,k,ge.width,ge.height,le.depth,0,ge.data,0,0);else Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?Ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,ge.width,ge.height,le.depth,ke,be,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,k,ge.width,ge.height,le.depth,0,ke,be,ge.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ue&&He&&t.texStorage2D(i.TEXTURE_2D,at,k,Ie[0].width,Ie[0].height);for(let Le=0,At=Ie.length;Le<At;Le++)ge=Ie[Le],A.format!==ui?ke!==null?Ue?Ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,ge.width,ge.height,ke,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,k,ge.width,ge.height,0,ge.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?Ye&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,ge.width,ge.height,ke,be,ge.data):t.texImage2D(i.TEXTURE_2D,Le,k,ge.width,ge.height,0,ke,be,ge.data)}else if(A.isDataArrayTexture)if(Ue){if(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,k,le.width,le.height,le.depth),Ye)if(A.layerUpdates.size>0){let Le=Sc(le.width,le.height,A.format,A.type);for(let At of A.layerUpdates){let b=le.data.subarray(At*Le/le.data.BYTES_PER_ELEMENT,(At+1)*Le/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,At,le.width,le.height,1,ke,be,b)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,ke,be,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,k,le.width,le.height,le.depth,0,ke,be,le.data);else if(A.isData3DTexture)Ue?(He&&t.texStorage3D(i.TEXTURE_3D,at,k,le.width,le.height,le.depth),Ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,ke,be,le.data)):t.texImage3D(i.TEXTURE_3D,0,k,le.width,le.height,le.depth,0,ke,be,le.data);else if(A.isFramebufferTexture){if(He)if(Ue)t.texStorage2D(i.TEXTURE_2D,at,k,le.width,le.height);else{let Le=le.width,At=le.height;for(let b=0;b<at;b++)t.texImage2D(i.TEXTURE_2D,b,k,Le,At,0,ke,be,null),Le>>=1,At>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Le=i.canvas;if(Le.getAttribute("content")!=="drawable"&&Le.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==Le){Le.appendChild(le),c.add(A),Le.onpaint=oe=>{let Ge=oe.changedElements;for(let vt of c)Ge.includes(vt.image)&&(vt.needsUpdate=!0)},Le.requestPaint();return}let At;try{At=Le.getElementImageDefaultSize(le)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;Le.requestPaint();return}let b=Math.ceil(At.width),z=Math.ceil(At.height);if(b===0||z===0)return;(He||N.__width!==b||N.__height!==z)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,b,z,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=b,N.__height=z),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,le,{width:b,height:z}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Ue&&He){let Le=ct(Ie[0]);t.texStorage2D(i.TEXTURE_2D,at,k,Le.width,Le.height)}for(let Le=0,At=Ie.length;Le<At;Le++)ge=Ie[Le],Ue?Ye&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,ke,be,ge):t.texImage2D(i.TEXTURE_2D,Le,k,ke,be,ge);A.generateMipmaps=!1}else if(Ue){if(He){let Le=ct(le);t.texStorage2D(i.TEXTURE_2D,at,k,Le.width,Le.height)}Ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke,be,le)}else t.texImage2D(i.TEXTURE_2D,0,k,ke,be,le);_(A)&&A.mipmapsAutoUpdate===!0&&m(Ne),Ee.__version=ce.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function ae(N,A,J){if(A.image.length!==6)return;let Ne=fe(N,A),Se=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+J);let ce=n.get(Se);if(Se.version!==ce.__version||Ne===!0){t.activeTexture(i.TEXTURE0+J);let Ee=Ut.getPrimaries(Ut.workingColorSpace),me=A.colorSpace===Vi?null:Ut.getPrimaries(A.colorSpace),le=A.colorSpace===Vi||Ee===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let ke=A.isCompressedTexture||A.image[0].isCompressedTexture,be=A.image[0]&&A.image[0].isDataTexture,k=[];for(let z=0;z<6;z++)!ke&&!be?k[z]=M(A.image[z],!0,s.maxCubemapSize):k[z]=be?A.image[z].image:A.image[z],k[z]=Je(A,k[z]);let ge=k[0],Ie=r.convert(A.format,A.colorSpace),Ue=r.convert(A.type),He=w(A.internalFormat,Ie,Ue,A.normalized,A.colorSpace),Ye=A.isVideoTexture!==!0,at=ce.__version===void 0||Ne===!0,Le=Se.dataReady,At=T(A,ge);G(i.TEXTURE_CUBE_MAP,A);let b;if(A.isDepthTexture){if(He=f(A.format===Ei,A.type),at)if(Ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,He,ge.width,ge.height);else for(let z=0;z<6;z++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,He,ge.width,ge.height,0,Ie,Ue,null)}else if(ke){Ye&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,At,He,ge.width,ge.height);for(let z=0;z<6;z++){b=k[z].mipmaps;for(let oe=0;oe<b.length;oe++){let Ge=b[oe];A.format!==ui?Ie!==null?Ye?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,oe,0,0,Ge.width,Ge.height,Ie,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,oe,He,Ge.width,Ge.height,0,Ge.data):Mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,oe,0,0,Ge.width,Ge.height,Ie,Ue,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,oe,He,Ge.width,Ge.height,0,Ie,Ue,Ge.data)}}}else{if(b=A.mipmaps,Ye&&at){b.length>0&&At++;let z=ct(k[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,At,He,z.width,z.height)}for(let z=0;z<6;z++)if(be){Ye?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,k[z].width,k[z].height,Ie,Ue,k[z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,He,k[z].width,k[z].height,0,Ie,Ue,k[z].data);for(let oe=0;oe<b.length;oe++){let vt=b[oe].image[z].image;Ye?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,oe+1,0,0,vt.width,vt.height,Ie,Ue,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,oe+1,He,vt.width,vt.height,0,Ie,Ue,vt.data)}}else{Ye?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,Ie,Ue,k[z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,He,Ie,Ue,k[z]);for(let oe=0;oe<b.length;oe++){let Ge=b[oe];Ye?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,oe+1,0,0,Ie,Ue,Ge.image[z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,oe+1,He,Ie,Ue,Ge.image[z])}}}_(A)&&A.mipmapsAutoUpdate===!0&&m(i.TEXTURE_CUBE_MAP),ce.__version=Se.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function we(N,A,J,Ne,Se,ce){let Ee=r.convert(J.format,J.colorSpace),me=r.convert(J.type),le=w(J.internalFormat,Ee,me,J.normalized,J.colorSpace),ke=n.get(A),be=n.get(J);if(be.__renderTarget=A,!ke.__hasExternalTextures){let k=Math.max(1,A.width>>ce),ge=Math.max(1,A.height>>ce);Se===i.TEXTURE_3D||Se===i.TEXTURE_2D_ARRAY?t.texImage3D(Se,ce,le,k,ge,A.depth,0,Ee,me,null):t.texImage2D(Se,ce,le,k,ge,0,Ee,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),ze(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,Se,be.__webglTexture,0,bt(A)):(Se===i.TEXTURE_2D||Se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ne,Se,be.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(N,A,J){if(i.bindRenderbuffer(i.RENDERBUFFER,N),A.depthBuffer){let Ne=A.depthTexture,Se=Ne&&Ne.isDepthTexture?Ne.type:null,ce=f(A.stencilBuffer,Se),Ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ze(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(A),ce,A.width,A.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(A),ce,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ce,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,N)}else{let Ne=A.textures;for(let Se=0;Se<Ne.length;Se++){let ce=Ne[Se],Ee=r.convert(ce.format,ce.colorSpace),me=r.convert(ce.type),le=w(ce.internalFormat,Ee,me,ce.normalized,ce.colorSpace);ze(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt(A),le,A.width,A.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt(A),le,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,le,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(N,A,J){let Ne=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Se=n.get(A.depthTexture);Se.__renderTarget=A;let ce=Ne?A.depthTexture.image[0]:A.depthTexture.image;(!Se.__webglTexture||ce.width!==A.width||ce.height!==A.height)&&(ce.width=A.width,ce.height=A.height,A.depthTexture.needsUpdate=!0),Ne?C(A.depthTexture,0):D(A.depthTexture,0);let Ee=Se.__webglTexture,me=bt(A),le=Ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,ke=A.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===bi)ze(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ke,le,Ee,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,ke,le,Ee,0);else if(A.depthTexture.format===Ei)ze(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ke,le,Ee,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,ke,le,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(N){let A=n.get(N),J=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let Ne=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Ne){let Se=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Ne.removeEventListener("dispose",Se)};Ne.addEventListener("dispose",Se),A.__depthDisposeCallback=Se}A.__boundDepthTexture=Ne}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if(J)for(let Ne=0;Ne<6;Ne++)qe(A.__webglFramebuffer[Ne],N,Ne);else N.texture.mipmaps.length>0?qe(A.__webglFramebuffer[0],N,0):qe(A.__webglFramebuffer,N,0);else if(J){A.__webglDepthbuffer=[];for(let Ne=0;Ne<6;Ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Ne]),A.__webglDepthbuffer[Ne]===void 0)A.__webglDepthbuffer[Ne]=i.createRenderbuffer(),$e(A.__webglDepthbuffer[Ne],N,!1);else{let Se=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=A.__webglDepthbuffer[Ne];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,ce)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),$e(A.__webglDepthbuffer,N,!1);else{let Se=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(N,A,J){let Ne=n.get(N);A!==void 0&&we(Ne.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Ke(N)}function gt(N){let A=N.texture,J=n.get(N),Ne=n.get(A);N.addEventListener("dispose",U),R(N);let Se=N.textures,ce=N.isWebGLCubeRenderTarget===!0,Ee=Se.length>1;if(Ee||(Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture()),Ne.__version=A.version,o.memory.textures++),ce){J.__webglFramebuffer=[];for(let me=0;me<6;me++)if(A.mipmaps.length>0){J.__webglFramebuffer[me]=[];for(let le=0;le<A.mipmaps.length;le++)J.__webglFramebuffer[me][le]=i.createFramebuffer()}else J.__webglFramebuffer[me]=i.createFramebuffer()}else{if(A.mipmaps.length>0){J.__webglFramebuffer=[];for(let me=0;me<A.mipmaps.length;me++)J.__webglFramebuffer[me]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let me=0,le=Se.length;me<le;me++){let ke=n.get(Se[me]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&ze(N)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let me=0;me<Se.length;me++){let le=Se[me];J.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[me]);let ke=r.convert(le.format,le.colorSpace),be=r.convert(le.type),k=w(le.internalFormat,ke,be,le.normalized,le.colorSpace,N.isXRRenderTarget===!0),ge=bt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,k,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,J.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),$e(J.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,Ne.__webglTexture),G(i.TEXTURE_CUBE_MAP,A);for(let me=0;me<6;me++)if(A.mipmaps.length>0)for(let le=0;le<A.mipmaps.length;le++)we(J.__webglFramebuffer[me][le],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,le);else we(J.__webglFramebuffer[me],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);_(A)?m(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let me=0,le=Se.length;me<le;me++){let ke=Se[me],be=n.get(ke),k=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(k=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(k,be.__webglTexture),G(k,ke),we(J.__webglFramebuffer,N,ke,i.COLOR_ATTACHMENT0+me,k,0),_(ke)&&m(k)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(me=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,Ne.__webglTexture),G(me,A),A.mipmaps.length>0)for(let le=0;le<A.mipmaps.length;le++)we(J.__webglFramebuffer[le],N,A,i.COLOR_ATTACHMENT0,me,le);else we(J.__webglFramebuffer,N,A,i.COLOR_ATTACHMENT0,me,0);_(A)?m(me):A.mipmaps.length>0&&i.texParameteri(me,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Ke(N)}function X(N){let A=N.textures;for(let J=0,Ne=A.length;J<Ne;J++){let Se=A[J];if(_(Se)&&Se.mipmapsAutoUpdate===!0){let ce=y(N),Ee=n.get(Se).__webglTexture;t.bindTexture(ce,Ee),m(ce),t.unbindTexture()}}}let Ct=[];function ft(N){if(N.samples>0){if(ze(N)===!1){let A=N.textures,J=N.width,Ne=N.height,Se=i.COLOR_BUFFER_BIT,ce=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(N),me=A.length>1;if(me)for(let ke=0;ke<A.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ke=0;ke<A.length;ke++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Se|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Se|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[ke]);let be=n.get(A[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,J,Ne,0,0,J,Ne,Se,i.NEAREST),u===!0&&(Ct.length=0,Ct.push(i.COLOR_ATTACHMENT0+ke),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Ct.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let ke=0;ke<A.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[ke]);let be=n.get(A[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&u){let A=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function bt(N){return Math.min(s.maxSamples,N.samples)}function ze(N){let A=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function je(N){let A=o.render.frame;d.get(N)!==A&&(d.set(N,A),N.update())}function Je(N,A){let J=N.colorSpace,Ne=N.format,Se=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==Mr&&J!==Vi&&(Ut.getTransfer(J)===Wt?(Ne!==ui||Se!==Nn)&&Mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",J)),A}function ct(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=rt,this.resetTextureUnits=V,this.getTextureUnits=ve,this.setTextureUnits=Oe,this.setTexture2D=D,this.setTexture2DArray=$,this.setTexture3D=L,this.setTextureCube=C,this.rebindTextures=tt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ze,this.dispose=Z}function Xg(i,e){function t(n,s=Vi){let r,o=Ut.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lc)return i.BYTE;if(n===cc)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===fo)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===dc)return i.ALPHA;if(n===fc)return i.RGB;if(n===ui)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===Vr)return i.RED;if(n===go)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===vo)return i.RG_INTEGER;if(n===xo)return i.RGBA_INTEGER;if(n===Gr||n===Wr||n===qr||n===Xr)if(o===Wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===_o||n===bo||n===Mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===wo||n===To||n===Eo||n===Ao||n===Yr||n===Ro)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===wo)return o===Wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===To)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eo)return r.COMPRESSED_R11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yr)return r.COMPRESSED_RG11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Co||n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===ko||n===zo||n===Ho||n===Vo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Co)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Lo)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Do)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bo)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ho)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vo)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===Wo||n===qo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Go)return o===Wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xo||n===Yo||n===Zr||n===Zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Yg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zg=`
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

}`,Dc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ln({vertexShader:Yg,fragmentShader:Zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nc=class extends Mi{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",u=1,h=null,d=null,c=null,a=null,v=null,x=null,S=typeof XRWebGLBinding<"u",g=new Dc,p={},M=t.getContextAttributes(),_=null,m=null,y=[],w=[],f=new Rt,T=null,R=null,E=new _n;E.viewport=new Zt;let B=new _n;B.viewport=new Zt;let U=[E,B],O=new uo,H=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(xe){let D=y[xe];return D===void 0&&(D=new tr,y[xe]=D),D.getTargetRaySpace()},this.getControllerGrip=function(xe){let D=y[xe];return D===void 0&&(D=new tr,y[xe]=D),D.getGripSpace()},this.getHand=function(xe){let D=y[xe];return D===void 0&&(D=new tr,y[xe]=D),D.getHandSpace()};function re(xe){let D=w.indexOf(xe.inputSource);if(D===-1)return;let $=y[D];$!==void 0&&($.update(xe.inputSource,xe.frame,h||o),$.dispatchEvent({type:xe.type,data:xe.inputSource}))}function I(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",Y);for(let xe=0;xe<y.length;xe++){let D=w[xe];D!==null&&(w[xe]=null,y[xe].disconnect(D))}H=null,Z=null,g.reset();for(let xe in p)delete p[xe];if(e.setRenderTarget(_),v=null,a=null,c=null,s=null,m=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(f.width,f.height,!1),R!==null){let xe=R.camera;xe.fov=R.fov,xe.zoom=R.zoom,xe.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(xe){r=xe,n.isPresenting===!0&&Mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(xe){l=xe,n.isPresenting===!0&&Mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(xe){h=xe},this.getBaseLayer=function(){return a!==null?a:v},this.getBinding=function(){return c===null&&S&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(xe){if(s=xe,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",I),s.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(f),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,L=null,C=null;M.depth&&(C=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=M.stencil?Ei:bi,L=M.stencil?Ts:Vn);let F={colorFormat:t.RGBA8,depthFormat:C,scaleFactor:r};c=this.getBinding(),a=c.createProjectionLayer(F),s.updateRenderState({layers:[a]}),e.setPixelRatio(1),e.setSize(a.textureWidth,a.textureHeight,!1),m=new Sn(a.textureWidth,a.textureHeight,{format:ui,type:Nn,depthTexture:new ci(a.textureWidth,a.textureHeight,L,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:a.ignoreDepthValues===!1,resolveStencilBuffer:a.ignoreDepthValues===!1,storeMultisampledDepthBuffer:a.ignoreDepthValues===!1,storeMultisampledStencilBuffer:a.ignoreDepthValues===!1})}else{let $={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),m=new Sn(v.framebufferWidth,v.framebufferHeight,{format:ui,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(u),h=null,o=await s.requestReferenceSpace(l),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(xe){for(let D=0;D<xe.removed.length;D++){let $=xe.removed[D],L=w.indexOf($);L>=0&&(w[L]=null,y[L].disconnect($))}for(let D=0;D<xe.added.length;D++){let $=xe.added[D],L=w.indexOf($);if(L===-1){for(let F=0;F<y.length;F++)if(F>=w.length){w.push($),L=F;break}else if(w[F]===null){w[F]=$,L=F;break}if(L===-1)break}let C=y[L];C&&C.connect($)}}function K(xe,D){D===null?xe.matrixWorld.copy(xe.matrix):xe.matrixWorld.multiplyMatrices(D.matrixWorld,xe.matrix),xe.matrixWorldInverse.copy(xe.matrixWorld).invert()}this.updateCamera=function(xe){if(s===null)return;let D=xe.near,$=xe.far;g.texture!==null&&(g.depthNear>0&&(D=g.depthNear),g.depthFar>0&&($=g.depthFar)),O.near=B.near=E.near=D,O.far=B.far=E.far=$,(H!==O.near||Z!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),H=O.near,Z=O.far),O.layers.mask=xe.layers.mask|6,E.layers.mask=O.layers.mask&-5,B.layers.mask=O.layers.mask&-3;let L=xe.parent,C=O.cameras;K(O,L);for(let F=0;F<C.length;F++)K(C[F],L);O.projectionMatrix.copy(E.projectionMatrix),O.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&xe.isPerspectiveCamera&&(R={camera:xe,fov:xe.fov,zoom:xe.zoom}),V(xe,O,L)};function V(xe,D,$){$===null?xe.matrix.copy(D.matrixWorld):(xe.matrix.copy($.matrixWorld),xe.matrix.invert(),xe.matrix.multiply(D.matrixWorld)),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.updateMatrixWorld(!0),xe.projectionMatrix.copy(D.projectionMatrix),xe.projectionMatrixInverse.copy(D.projectionMatrixInverse),xe.isPerspectiveCamera&&(xe.fov=Wa*2*Math.atan(1/xe.projectionMatrix.elements[5]),xe.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(a===null&&v===null))return u},this.setFoveation=function(xe){u=xe,a!==null&&(a.fixedFoveation=xe),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=xe)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(xe){return p[xe]};let ve=null;function Oe(xe,D){if(d=D.getViewerPose(h||o),x=D,d!==null){let $=d.views;v!==null&&(e.setRenderTargetFramebuffer(m,v.framebuffer),e.setRenderTarget(m));let L=!1;$.length!==O.cameras.length&&(O.cameras.length=0,L=!0);for(let W=0;W<$.length;W++){let G=$[W],fe=null;if(v!==null)fe=v.getViewport(G);else{let de=c.getViewSubImage(a,G);fe=de.viewport,W===0&&(e.setRenderTargetTextures(m,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(m))}let te=U[W];te===void 0&&(te=new _n,te.layers.enable(W),te.viewport=new Zt,U[W]=te),te.matrix.fromArray(G.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(G.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(fe.x,fe.y,fe.width,fe.height),W===0&&(O.matrix.copy(te.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),L===!0&&O.cameras.push(te)}let C=s.enabledFeatures;if(C&&C.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){c=n.getBinding();let W=c.getDepthInformation($[0]);W&&W.isValid&&W.texture&&g.init(W,s.renderState)}if(C&&C.includes("camera-access")&&S){e.state.unbindTexture(),c=n.getBinding();for(let W=0;W<$.length;W++){let G=$[W].camera;if(G){let fe=p[G];fe||(fe=new Ir,p[G]=fe);let te=c.getCameraImage(G);fe.sourceTexture=te}}}}for(let $=0;$<y.length;$++){let L=w[$],C=y[$];L!==null&&C!==void 0&&C.update(L,D,h||o)}ve&&ve(xe,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),x=null}let rt=new Eh;rt.setAnimationLoop(Oe),this.setAnimationLoop=function(xe){ve=xe},this.dispose=function(){}}},$g=new yt,Fh=new Et;Fh.set(-1,0,0,0,1,0,0,0,1);function Jg(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,_c(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,_,m){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),c(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),a(g,p),p.isMeshPhysicalMaterial&&v(g,p,m)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),S(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?u(g,p,M,_):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===yn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===yn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),_=M.envMap,m=M.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4($g.makeRotationFromEuler(m)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Fh),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function u(g,p,M,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function c(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function a(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function v(g,p,M){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function S(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kg(i,e,t,n){let s={},r={};function o(M,_){let m=_.program;n.uniformBlockBinding(M,m,s[M.id])}function l(M,_){let m=s[M.id];m===void 0&&(x(M),m=u(M),s[M.id]=m,M.addEventListener("dispose",g));let y=_.program;n.updateUBOMapping(M,y);let w=e.render.frame;r[M.id]!==w&&(h(M),r[M.id]=w)}function u(M){let _=i.createBuffer(),m=M.__size,y=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,m,y),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function h(M){let _=s[M.id],m=M.uniforms,y=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,f=m.length;w<f;w++){let T=m[w];if(Array.isArray(T))for(let R=0,E=T.length;R<E;R++)d(T[R],w,R,y);else d(T,w,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,_,m,y){if(a(M,_,m,y)===!0){let w=M.__offset,f=M.value;if(Array.isArray(f)){let T=0;for(let R=0;R<f.length;R++){let E=f[R],B=S(E,!0);c(E,M.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else c(f,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function c(M,_,m){typeof M=="number"||typeof M=="boolean"?_[m]=M:M.isMatrix3?(_[m]=M.elements[0],_[m+1]=M.elements[1],_[m+2]=M.elements[2],_[m+3]=0,_[m+4]=M.elements[3],_[m+5]=M.elements[4],_[m+6]=M.elements[5],_[m+7]=0,_[m+8]=M.elements[6],_[m+9]=M.elements[7],_[m+10]=M.elements[8],_[m+11]=0):ArrayBuffer.isView(M)?_.set(M.subarray(0,_.length-m),m):M.toArray(_,m)}function a(M,_,m,y){let w=M.value,f=_+"_"+m;if(Array.isArray(w)){y[f]===void 0&&(y[f]=[]);let T=y[f],R=!1;for(let E=0;E<w.length;E++)v(w[E],T,E)===!0&&(R=!0);return R}return v(w,y,f)}function v(M,_,m){if(_[m]===void 0)return typeof M=="number"||typeof M=="boolean"?_[m]=M:ArrayBuffer.isView(M)?_[m]=M.slice():_[m]=M.clone(),!0;{let y=_[m];if(typeof M=="number"||typeof M=="boolean"){if(y!==M)return _[m]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(y.equals(M)===!1)return y.copy(M),!0}}return!1}function x(M){let _=M.uniforms,m=0,y=16;for(let f=0,T=_.length;f<T;f++){let R=Array.isArray(_[f])?_[f]:[_[f]];for(let E=0,B=R.length;E<B;E++){let U=R[E],O=Array.isArray(U.value)?U.value:[U.value],H=Array.isArray(_[f])||Array.isArray(U.value),Z=m;for(let I=0,Y=O.length;I<Y;I++){let K=O[I],V=S(K,H),ve=m%y,Oe=ve%V.boundary,rt=ve+Oe;m+=Oe,rt!==0&&y-rt<V.storage&&(m+=y-rt),I===0&&(Z=m),m+=V.storage}let re=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new re((m-Z)/Float32Array.BYTES_PER_ELEMENT),U.__offset=Z}}let w=m%y;return w>0&&(m+=y-w),M.__size=m,M.__cache={},this}function S(M,_){let m={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(m.boundary=4,m.storage=4):M.isVector2?(m.boundary=8,m.storage=8):M.isVector3||M.isColor?(m.boundary=16,m.storage=12):M.isVector4?(m.boundary=16,m.storage=16):M.isMatrix3?(m.boundary=16,m.storage=48):M.isMatrix4?(m.boundary=16,m.storage=64):M.isTexture?Mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(m.boundary=16,m.storage=M.byteLength):Mt("WebGLRenderer: Unsupported uniform value type.",M),_===!0&&(m.boundary=16,m.storage=Math.ceil(m.storage/16)*16),m}function g(M){let _=M.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:l,dispose:p}}var Qg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function jg(){return Ai===null&&(Ai=new Za(Qg,16,16,rs,Wn),Ai.name="DFG_LUT",Ai.minFilter=bn,Ai.magFilter=bn,Ai.wrapS=yi,Ai.wrapT=yi,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var tl=class{constructor(e={}){let{canvas:t=Ku(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:a=!1,outputBufferType:v=Nn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let S=v,g=new Set([xo,vo,go]),p=new Set([Nn,Vn,rr,Ts,po,mo]),M=new Uint32Array(4),_=new Int32Array(4),m={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,w=null,f=[],T=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,B=!1,U=null,O=null,H=null,Z=null;this._outputColorSpace=un;let re=0,I=0,Y=null,K=-1,V=null,ve=new Zt,Oe=new Zt,rt=null,xe=new It(0),D=0,$=t.width,L=t.height,C=1,F=null,ne=null,W=new Zt(0,0,$,L),G=new Zt(0,0,$,L),fe=!1,te=new zi,de=new $a,Te=!1,ae=!1,we=new yt,$e=new ue,qe=new Zt,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function gt(){return Y===null?C:1}let X=n;function Ct(P,j){return t.getContext(P,j)}let ft,bt,ze,je,Je,ct,N,A,J,Ne,Se,ce,Ee,me,le,ke,be,k,ge,Ie,Ue,He,Ye;try{let P={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",At,!1),t.addEventListener("webglcontextrestored",b,!1),t.addEventListener("webglcontextcreationerror",z,!1),X===null){let j="webgl2";if(X=Ct(j,P),X===null)throw Ct(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(P){throw t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",b,!1),t.removeEventListener("webglcontextcreationerror",z,!1),_t("WebGLRenderer: "+P.message),P}function at(){ft=new u0(X),ft.init(),Ue=new Xg(X,ft),bt=new jm(X,ft,e,Ue),ze=new Wg(X,ft),bt.reversedDepthBuffer&&a&&ze.buffers.depth.setReversed(!0),O=X.createFramebuffer(),H=X.createFramebuffer(),Z=X.createFramebuffer(),je=new f0(X),Je=new Pg,ct=new qg(X,ft,ze,Je,bt,Ue,je),N=new c0(E),A=new df(X),He=new Km(X,A),J=new h0(X,A,je,He),Ne=new m0(X,J,A,He,je),k=new p0(X,bt,ct),le=new e0(Je),Se=new Cg(E,N,ft,bt,He,le),ce=new Jg(E,Je),Ee=new Lg,me=new Bg(ft),be=new Jm(E,N,ze,Ne,x,u),ke=new Gg(E,Ne,bt),Ye=new Kg(X,je,bt,ze),ge=new Qm(X,ft,je),Ie=new d0(X,ft,je),je.programs=Se.programs,E.capabilities=bt,E.extensions=ft,E.properties=Je,E.renderLists=Ee,E.shadowMap=ke,E.state=ze,E.info=je}S!==Nn&&(R=new v0(S,t.width,t.height,l,s,r));let Le=new Nc(E,X);this.xr=Le,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let P=ft.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ft.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(P){P===void 0||P===C||(C=P,this.setSize($,L,!1))},this.getSize=function(P){return P.set($,L)},this.setSize=function(P,j,_e=!0){if(Le.isPresenting){Mt("WebGLRenderer: Can't change size while VR device is presenting.");return}$=P,L=j,t.width=Math.floor(P*C),t.height=Math.floor(j*C),_e===!0&&(t.style.width=P+"px",t.style.height=j+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set($*C,L*C).floor()},this.setDrawingBufferSize=function(P,j,_e){$=P,L=j,C=_e,t.width=Math.floor(P*_e),t.height=Math.floor(j*_e),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,P,j)},this.setEffects=function(P){if(S===Nn){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let j=0;j<P.length;j++)if(P[j].isOutputPass===!0){Mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ve)},this.getViewport=function(P){return P.copy(W)},this.setViewport=function(P,j,_e,he){P.isVector4?W.set(P.x,P.y,P.z,P.w):W.set(P,j,_e,he),ze.viewport(ve.copy(W).multiplyScalar(gt()).round())},this.getScissor=function(P){return P.copy(G)},this.setScissor=function(P,j,_e,he){P.isVector4?G.set(P.x,P.y,P.z,P.w):G.set(P,j,_e,he),ze.scissor(Oe.copy(G).multiplyScalar(gt()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(P){ze.setScissorTest(fe=P)},this.setOpaqueSort=function(P){F=P},this.setTransparentSort=function(P){ne=P},this.getClearColor=function(P){return P.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,_e=!0){let he=0;if(P){let pe=!1;if(Y!==null){let Ze=Y.texture.format;pe=g.has(Ze)}if(pe){let Ze=Y.texture.type,st=p.has(Ze),q=be.getClearColor(),se=be.getClearAlpha(),Me=q.r,Re=q.g,it=q.b;st?(M[0]=Me,M[1]=Re,M[2]=it,M[3]=se,X.clearBufferuiv(X.COLOR,0,M)):(_[0]=Me,_[1]=Re,_[2]=it,_[3]=se,X.clearBufferiv(X.COLOR,0,_))}else he|=X.COLOR_BUFFER_BIT}j&&(he|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_e&&(he|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&X.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),U=P},this.dispose=function(){t.removeEventListener("webglcontextlost",At,!1),t.removeEventListener("webglcontextrestored",b,!1),t.removeEventListener("webglcontextcreationerror",z,!1),R!==null&&R.dispose(),be.dispose(),Ee.dispose(),me.dispose(),ct.dispose(),Je.dispose(),N.dispose(),Ne.dispose(),J.dispose(),He.dispose(),Ye.dispose(),Se.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Qe),Le.removeEventListener("sessionend",Tt),xt.stop()};function At(P){P.preventDefault(),xc("WebGLRenderer: Context Lost."),B=!0}function b(){xc("WebGLRenderer: Context Restored."),B=!1;let P=je.autoReset,j=ke.enabled,_e=ke.autoUpdate,he=ke.needsUpdate,pe=ke.type;at(),je.autoReset=P,ke.enabled=j,ke.autoUpdate=_e,ke.needsUpdate=he,ke.type=pe}function z(P){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function oe(P){let j=P.target;j.removeEventListener("dispose",oe),Ge(j)}function Ge(P){vt(P),Je.remove(P)}function vt(P){let j=Je.get(P).programs;j!==void 0&&(j.forEach(function(_e){Se.releaseProgram(_e)}),(P.isShaderMaterial||P.isNodeMaterial)&&Se.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,_e,he,pe,Ze){j===null&&(j=Ke);let st=pe.isMesh&&pe.matrixWorld.determinantAffine()<0,q=oa(P,j,_e,he,pe);ze.setMaterial(he,st);let se=_e.index,Me=1;if(he.wireframe===!0){if(se=J.getWireframeAttribute(_e),se===void 0)return;Me=2}let Re=_e.drawRange,it=_e.attributes.position,Xe=Re.start*Me,Pe=(Re.start+Re.count)*Me;Ze!==null&&(Xe=Math.max(Xe,Ze.start*Me),Pe=Math.min(Pe,(Ze.start+Ze.count)*Me)),se!==null?(Xe=Math.max(Xe,0),Pe=Math.min(Pe,se.count)):it!=null&&(Xe=Math.max(Xe,0),Pe=Math.min(Pe,it.count));let Ve=Pe-Xe;if(Ve<0||Ve===1/0)return;He.setup(pe,he,q,_e,se);let De,ye=ge;if(se!==null&&(De=A.get(se),ye=Ie,ye.setIndex(De)),pe.isMesh)he.wireframe===!0?(ze.setLineWidth(he.wireframeLinewidth*gt()),ye.setMode(X.LINES)):ye.setMode(X.TRIANGLES);else if(pe.isLine){let ot=he.linewidth;ot===void 0&&(ot=1),ze.setLineWidth(ot*gt()),pe.isLineSegments?ye.setMode(X.LINES):pe.isLineLoop?ye.setMode(X.LINE_LOOP):ye.setMode(X.LINE_STRIP)}else pe.isPoints?ye.setMode(X.POINTS):pe.isSprite&&ye.setMode(X.TRIANGLES);if(pe.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))ye.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let ot=pe._multiDrawStarts,Fe=pe._multiDrawCounts,Ot=pe._multiDrawCount,ut=se?A.get(se).bytesPerElement:1,Dt=Je.get(he).currentProgram.getUniforms();for(let St=0;St<Ot;St++)Dt.setValue(X,"_gl_DrawID",St),ye.render(ot[St]/ut,Fe[St])}else if(pe.isInstancedMesh)ye.renderInstances(Xe,Ve,pe.count);else if(_e.isInstancedBufferGeometry){let ot=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,Fe=Math.min(_e.instanceCount,ot);ye.renderInstances(Xe,Ve,Fe)}else ye.render(Xe,Ve)};function Ae(P,j,_e,he){U!==null&&P.isNodeMaterial&&U.setObject(he,P),Te===!0&&le.setState(P,_e,!1),P.transparent===!0&&P.side===kt&&P.forceSinglePass===!1?(P.side=yn,P.needsUpdate=!0,Kt(P,j,he),P.side=Ti,P.needsUpdate=!0,Kt(P,j,he),P.side=kt):Kt(P,j,he)}this.compile=function(P,j,_e=null){_e===null&&(_e=P),U!==null&&U.renderStart(P,j,_e),w=me.get(_e),w.init(j),T.push(w),_e.traverseVisible(function(pe){pe.isLight&&pe.layers.test(j.layers)&&(w.pushLight(pe),pe.castShadow&&w.pushShadow(pe))}),P!==_e&&P.traverseVisible(function(pe){pe.isLight&&pe.layers.test(j.layers)&&(w.pushLight(pe),pe.castShadow&&w.pushShadow(pe))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),ae=this.localClippingEnabled,Te=le.init(this.clippingPlanes,ae),Te===!0&&le.setGlobalState(this.clippingPlanes,j),U!==null&&ke.render(w.state.shadowsArray,_e,j);let he=new Set;return P.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let Ze=pe.material;if(Ze)if(Array.isArray(Ze))for(let st=0;st<Ze.length;st++){let q=Ze[st];Ae(q,_e,j,pe),he.add(q)}else Ae(Ze,_e,j,pe),he.add(Ze)}),w=T.pop(),U!==null&&U.renderEnd(),he},this.compileAsync=function(P,j,_e=null){let he=this.compile(P,j,_e);return new Promise(pe=>{function Ze(){if(he.forEach(function(st){let se=Je.get(st).currentProgram;(se===void 0||se.isReady())&&he.delete(st)}),he.size===0){pe(P);return}setTimeout(Ze,10)}ft.get("KHR_parallel_shader_compile")!==null?Ze():setTimeout(Ze,10)})};let ee=null;function nt(P){ee&&ee(P)}function Qe(){xt.stop()}function Tt(){xt.start()}let xt=new Eh;xt.setAnimationLoop(nt),typeof self<"u"&&xt.setContext(self),this.setAnimationLoop=function(P){ee=P,Le.setAnimationLoop(P),P===null?xt.stop():xt.start()},Le.addEventListener("sessionstart",Qe),Le.addEventListener("sessionend",Tt),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;U!==null&&U.renderStart(P,j);let _e=Le.enabled===!0&&Le.isPresenting===!0,he=R!==null&&(Y===null||_e)&&R.begin(E,Y);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(j),j=Le.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,j,Y),w=me.get(P,T.length),w.init(j),w.state.textureUnits=ct.getTextureUnits(),T.push(w),we.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?de.setFromArrayCamera(j):te.setFromProjectionMatrix(we,$n,j.reversedDepth),ae=this.localClippingEnabled,Te=le.init(this.clippingPlanes,ae),y=Ee.get(P,f.length),y.init(),f.push(y),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let st=E.xr.getDepthSensingMesh();st!==null&&lt(st,j,-1/0,E.sortObjects)}lt(P,j,0,E.sortObjects),y.finish(),U!==null&&U.updateLights(w.state.lightsArray),E.sortObjects===!0&&y.sort(F,ne),tt=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,tt&&be.addToRenderList(y,P),this.info.autoReset===!0&&this.info.reset(),Te===!0&&le.beginShadows();let pe=w.state.shadowsArray;if(ke.render(pe,P,j),Te===!0&&le.endShadows(),(he&&R.hasRenderPass())===!1){let st=y.opaque,q=y.transmissive;if(w.setupLights(),j.isArrayCamera){let se=j.cameras;if(q.length>0)for(let Me=0,Re=se.length;Me<Re;Me++){let it=se[Me];Ht(st,q,P,it)}tt&&be.render(P);for(let Me=0,Re=se.length;Me<Re;Me++){let it=se[Me];Vt(y,P,it,it.viewport)}}else q.length>0&&Ht(st,q,P,j),tt&&be.render(P),Vt(y,P,j)}Y!==null&&I===0&&(ct.updateMultisampleRenderTarget(Y),ct.updateRenderTargetMipmap(Y)),he&&R.end(E),P.isScene===!0&&P.onAfterRender(E,P,j),He.resetDefaultState(),K=-1,V=null,T.pop(),T.length>0?(w=T[T.length-1],ct.setTextureUnits(w.state.textureUnits),Te===!0&&le.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,f.pop(),f.length>0?y=f[f.length-1]:y=null,U!==null&&U.renderEnd()};function lt(P,j,_e,he){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)_e=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)w.pushLight(P),P.castShadow&&w.pushShadow(P);else if(P.isSprite){let st=j.isArrayCamera?de:te;if(!P.frustumCulled||P.intersectsFrustum(st)){he&&qe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(we);let q=Ne.update(P),se=P.material;se.visible&&y.push(P,q,se,_e,qe.z,null,j)}}else if(P.isMesh||P.isLine||P.isPoints){let st=j.isArrayCamera?de:te;if(!P.frustumCulled||P.intersectsFrustum(st)){let q=Ne.update(P),se=P.material;if(he&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),qe.copy(P.boundingSphere.center)):(q.boundingSphere===null&&q.computeBoundingSphere(),qe.copy(q.boundingSphere.center)),qe.applyMatrix4(P.matrixWorld).applyMatrix4(we)),Array.isArray(se)){let Me=q.groups;for(let Re=0,it=Me.length;Re<it;Re++){let Xe=Me[Re],Pe=se[Xe.materialIndex];Pe&&Pe.visible&&y.push(P,q,Pe,_e,qe.z,Xe,j)}}else se.visible&&y.push(P,q,se,_e,qe.z,null,j)}}}let Ze=P.children;for(let st=0,q=Ze.length;st<q;st++)lt(Ze[st],j,_e,he)}function Vt(P,j,_e,he){let{opaque:pe,transmissive:Ze,transparent:st}=P;w.setupLightsView(_e),Te===!0&&le.setGlobalState(E.clippingPlanes,_e),he&&ze.viewport(ve.copy(he)),pe.length>0&&Gt(pe,j,_e),Ze.length>0&&Gt(Ze,j,_e),st.length>0&&Gt(st,j,_e),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function Ht(P,j,_e,he){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[he.id]===void 0){let Xe=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[he.id]=new Sn(1,1,{generateMipmaps:!0,type:Xe?Wn:Nn,minFilter:ws,samples:Math.max(4,bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}let Ze=w.state.transmissionRenderTarget[he.id],st=he.viewport||ve;Ze.setSize(st.z*E.transmissionResolutionScale,st.w*E.transmissionResolutionScale);let q=E.getRenderTarget(),se=E.getActiveCubeFace(),Me=E.getActiveMipmapLevel();E.setRenderTarget(Ze),E.getClearColor(xe),D=E.getClearAlpha(),D<1&&E.setClearColor(16777215,.5),E.clear(),tt&&be.render(_e);let Re=E.toneMapping;E.toneMapping=Qn;let it=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),w.setupLightsView(he),Te===!0&&le.setGlobalState(E.clippingPlanes,he),Gt(P,_e,he),ct.updateMultisampleRenderTarget(Ze),ct.updateRenderTargetMipmap(Ze),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Pe=0,Ve=j.length;Pe<Ve;Pe++){let De=j[Pe],{object:ye,geometry:ot,material:Fe,group:Ot}=De;if(Fe.side===kt&&ye.layers.test(he.layers)){let ut=Fe.side;Fe.side=yn,Fe.needsUpdate=!0,Tn(ye,_e,he,ot,Fe,Ot),Fe.side=ut,Fe.needsUpdate=!0,Xe=!0}}Xe===!0&&(ct.updateMultisampleRenderTarget(Ze),ct.updateRenderTargetMipmap(Ze))}E.setRenderTarget(q,se,Me),E.setClearColor(xe,D),it!==void 0&&(he.viewport=it),E.toneMapping=Re}function Gt(P,j,_e){let he=j.isScene===!0?j.overrideMaterial:null;for(let pe=0,Ze=P.length;pe<Ze;pe++){let st=P[pe],{object:q,geometry:se,group:Me}=st,Re=st.material;Re.allowOverride===!0&&he!==null&&(Re=he),q.layers.test(_e.layers)&&Tn(q,j,_e,se,Re,Me)}}function Tn(P,j,_e,he,pe,Ze){U!==null&&pe.isNodeMaterial&&U.setObject(P,pe),P.onBeforeRender(E,j,_e,he,pe,Ze),P.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),pe.onBeforeRender(E,j,_e,he,P,Ze),pe.transparent===!0&&pe.side===kt&&pe.forceSinglePass===!1?(pe.side=yn,pe.needsUpdate=!0,E.renderBufferDirect(_e,j,he,pe,P,Ze),pe.side=Ti,pe.needsUpdate=!0,E.renderBufferDirect(_e,j,he,pe,P,Ze),pe.side=kt):E.renderBufferDirect(_e,j,he,pe,P,Ze),P.onAfterRender(E,j,_e,he,pe,Ze)}function En(P){let j=0;for(let _e of P)_e.texture!==null&&j++;return j}function Kt(P,j,_e){j.isScene!==!0&&(j=Ke);let he=Je.get(P),pe=w.state.lights,Ze=w.state.shadowsArray,st=pe.state.version,q=Se.getParameters(P,pe.state,Ze,j,_e,w.state.lightProbeGridArray),se=Se.getProgramCacheKey(q),Me=he.programs;he.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?j.environment:null,he.fog=j.fog;let Re=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;he.envMap=N.get(P.envMap||he.environment,Re),he.envMapRotation=he.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,Me===void 0&&(P.addEventListener("dispose",oe),Me=new Map,he.programs=Me,he.programVariants=new Map);let it=Me.get(se);if(it!==void 0){if(he.currentProgram===it&&he.lightsStateVersion===st)return Us(P,q),it}else q.uniforms=Se.getUniforms(P),U!==null&&P.isNodeMaterial&&U.build(P,_e,q),P.onBeforeCompile(q,E),it=Se.acquireProgram(q,se),Me.set(se,it),he.uniforms=q.uniforms;let Xe=he.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xe.clippingPlanes=le.uniform),Us(P,q),he.needsLights=gl(P),he.lightsStateVersion=st,he.needsLights&&(Xe.ambientLightColor.value=pe.state.ambient,Xe.sunLights.value=pe.state.sun,Xe.sunLightShadows.value=pe.state.sunShadow,Xe.directionalLights.value=pe.state.directional,Xe.directionalLightShadows.value=pe.state.directionalShadow,Xe.spotLights.value=pe.state.spot,Xe.spotLightShadows.value=pe.state.spotShadow,Xe.rectAreaLights.value=pe.state.rectArea,Xe.ltc_1.value=pe.state.rectAreaLTC1,Xe.ltc_2.value=pe.state.rectAreaLTC2,Xe.pointLights.value=pe.state.point,Xe.pointLightShadows.value=pe.state.pointShadow,Xe.hemisphereLights.value=pe.state.hemi,Xe.sunShadowMatrix.value=pe.state.sunShadowMatrix,Xe.sunShadowCascade.value=pe.state.sunShadowCascade,Xe.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,Xe.spotLightMatrix.value=pe.state.spotLightMatrix,Xe.spotLightMap.value=pe.state.spotLightMap,Xe.pointShadowMatrix.value=pe.state.pointShadowMatrix),he.numLightProbeGrids=En(w.state.lightProbeGridArray),he.currentProgram=it,he.uniformsList=null,it}function ti(P,j,_e,he,pe){let Ze=Je.get(P),st=Ze.currentProgram.id+","+he+","+pe,q=Ze.programVariants.get(st);return q===void 0?(q=Kt(P,j,_e),Ze.programVariants.set(st,q)):(Ze.currentProgram=q,Ze.uniformsList=null,Ze.outputColorSpace=he,Ze.toneMapping=pe),q}function ni(P){if(P.uniformsList===null){let j=P.currentProgram.getUniforms();P.uniformsList=ar.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function Us(P,j){let _e=Je.get(P);_e.outputColorSpace=j.outputColorSpace,_e.batching=j.batching,_e.batchingColor=j.batchingColor,_e.instancing=j.instancing,_e.instancingColor=j.instancingColor,_e.instancingMorph=j.instancingMorph,_e.skinning=j.skinning,_e.morphTargets=j.morphTargets,_e.morphNormals=j.morphNormals,_e.morphColors=j.morphColors,_e.morphTargetsCount=j.morphTargetsCount,_e.numClippingPlanes=j.numClippingPlanes,_e.numIntersection=j.numClipIntersection,_e.vertexAlphas=j.vertexAlphas,_e.vertexTangents=j.vertexTangents,_e.toneMapping=j.toneMapping}function oa(P,j,_e,he,pe){j.isScene!==!0&&(j=Ke),ct.resetTextureUnits();let Ze=j.fog,st=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?j.environment:null,q=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ut.workingColorSpace,se=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,Me=N.get(he.envMap||st,se),Re=he.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,it=!!_e.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),Xe=!!_e.morphAttributes.position,Pe=!!_e.morphAttributes.normal,Ve=!!_e.morphAttributes.color,De=Qn;he.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(De=E.toneMapping);let ye=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,ot=ye!==void 0?ye.length:0,Fe=Je.get(he),Ot=w.state.lights;if(Te===!0&&(ae===!0||P!==V)){let jt=P===V&&he.id===K;le.setState(he,P,jt)}let ut=!1,Dt=!1;he.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==Ot.state.version||pe.isBatchedMesh&&Fe.batching===!1||!pe.isBatchedMesh&&Fe.batching===!0||pe.isBatchedMesh&&Fe.batchingColor===!0&&pe._colorsTexture===null||pe.isBatchedMesh&&Fe.batchingColor===!1&&pe._colorsTexture!==null||pe.isInstancedMesh&&Fe.instancing===!1||!pe.isInstancedMesh&&Fe.instancing===!0||pe.isSkinnedMesh&&Fe.skinning===!1||!pe.isSkinnedMesh&&Fe.skinning===!0||pe.isInstancedMesh&&Fe.instancingColor===!0&&pe.instanceColor===null||pe.isInstancedMesh&&Fe.instancingColor===!1&&pe.instanceColor!==null||pe.isInstancedMesh&&Fe.instancingMorph===!0&&pe.morphTexture===null||pe.isInstancedMesh&&Fe.instancingMorph===!1&&pe.morphTexture!==null||Fe.envMap!==Me||he.fog===!0&&Fe.fog!==Ze||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==le.numPlanes||Fe.numIntersection!==le.numIntersection)||Fe.vertexAlphas!==Re||Fe.vertexTangents!==it||Fe.morphTargets!==Xe||Fe.morphNormals!==Pe||Fe.morphColors!==Ve||Fe.morphTargetsCount!==ot||Fe.numLightProbeGrids!==En(w.state.lightProbeGridArray)?ut=!0:(Fe.outputColorSpace!==q||Fe.toneMapping!==De)&&(Dt=!0):(ut=!0,Fe.__version=he.version);let St=Fe.currentProgram;(ut===!0||Dt===!0)&&(St=Dt===!0?ti(he,j,pe,q,De):Kt(he,j,pe),U&&he.isNodeMaterial&&U.onUpdateProgram(he,St,Fe));let On=!1,An=!1,gn=!1,Pt=St.getUniforms(),Qt=Fe.uniforms;if(ze.useProgram(St.program)&&(On=!0,An=!0,gn=!0),he.id!==K&&(K=he.id,An=!0),On||V!==P){ze.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Pt.setValue(X,"projectionMatrix",P.projectionMatrix),Pt.setValue(X,"viewMatrix",P.matrixWorldInverse);let hn=Pt.map.cameraPosition;hn!==void 0&&hn.setValue(X,$e.setFromMatrixPosition(P.matrixWorld)),bt.logarithmicDepthBuffer&&Pt.setValue(X,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&Pt.setValue(X,"isOrthographic",P.isOrthographicCamera===!0),V!==P&&(V=P,An=!0,gn=!0)}if(Fe.needsLights&&(Ot.state.sunShadowMap.length>0&&Pt.setValue(X,"sunShadowMap",Ot.state.sunShadowMap,ct),Ot.state.directionalShadowMap.length>0&&Pt.setValue(X,"directionalShadowMap",Ot.state.directionalShadowMap,ct),Ot.state.spotShadowMap.length>0&&Pt.setValue(X,"spotShadowMap",Ot.state.spotShadowMap,ct),Ot.state.pointShadowMap.length>0&&Pt.setValue(X,"pointShadowMap",Ot.state.pointShadowMap,ct)),pe.isSkinnedMesh){Pt.setOptional(X,pe,"bindMatrix"),Pt.setOptional(X,pe,"bindMatrixInverse");let jt=pe.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),Pt.setValue(X,"boneTexture",jt.boneTexture,ct))}pe.isBatchedMesh&&(Pt.setOptional(X,pe,"batchingTexture"),Pt.setValue(X,"batchingTexture",pe._matricesTexture,ct),Pt.setOptional(X,pe,"batchingIdTexture"),Pt.setValue(X,"batchingIdTexture",pe._indirectTexture,ct),Pt.setOptional(X,pe,"batchingColorTexture"),pe._colorsTexture!==null&&Pt.setValue(X,"batchingColorTexture",pe._colorsTexture,ct));let ii=_e.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&k.update(pe,_e,St),(An||Fe.receiveShadow!==pe.receiveShadow)&&(Fe.receiveShadow=pe.receiveShadow,Pt.setValue(X,"receiveShadow",pe.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&j.environment!==null&&(Qt.envMapIntensity.value=j.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=jg()),An){if(Pt.setValue(X,"toneMappingExposure",E.toneMappingExposure),Fe.needsLights&&Di(Qt,gn),Ze&&he.fog===!0&&ce.refreshFogUniforms(Qt,Ze),ce.refreshMaterialUniforms(Qt,he,C,L,w.state.transmissionRenderTarget[P.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let jt=m,hn=0;for(let gi of w.state.lightProbeGridArray)gi.texture!==null&&(jt.textures[hn]=gi.texture,jt.min[hn]=gi.boundingBox.min,jt.max[hn]=gi.boundingBox.max,jt.resolution[hn]=gi.resolution,jt.intensity[hn]=gi.intensity,hn++);for(let gi in jt)jt[gi].length=hn;Qt.probesSH.value=jt.textures,Qt.probesMin.value=jt.min,Qt.probesMax.value=jt.max,Qt.probesResolution.value=jt.resolution,Qt.probesIntensity.value=jt.intensity}ar.upload(X,ni(Fe),Qt,ct)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(ar.upload(X,ni(Fe),Qt,ct),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&Pt.setValue(X,"center",pe.center),Pt.setValue(X,"modelViewMatrix",pe.modelViewMatrix),Pt.setValue(X,"normalMatrix",pe.normalMatrix),Pt.setValue(X,"modelMatrix",pe.matrixWorld),he.uniformsGroups!==void 0){let jt=he.uniformsGroups;for(let hn=0,gi=jt.length;hn<gi;hn++){let Yc=jt[hn];Ye.update(Yc,St),Ye.bind(Yc,St)}}return St}function Di(P,j){P.ambientLightColor.needsUpdate=j,P.sunLights.needsUpdate=j,P.sunLightShadows.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function gl(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(P,j,_e){let he=Je.get(P);he.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),Je.get(P.texture).__webglTexture=j,Je.get(P.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:_e,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,j){let _e=Je.get(P);_e.__webglFramebuffer=j,_e.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(P,j=0,_e=0){Y=P,re=j,I=_e;let he=null,pe=!1,Ze=!1;if(P){let q=Je.get(P);if(q.__useDefaultFramebuffer!==void 0){ze.bindFramebuffer(X.FRAMEBUFFER,q.__webglFramebuffer),ve.copy(P.viewport),Oe.copy(P.scissor),rt=P.scissorTest,ze.viewport(ve),ze.scissor(Oe),ze.setScissorTest(rt),K=-1;return}else if(q.__webglFramebuffer===void 0)ct.setupRenderTarget(P);else if(q.__hasExternalTextures)ct.rebindTextures(P,Je.get(P.texture).__webglTexture,Je.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Re=P.depthTexture;if(q.__boundDepthTexture!==Re){if(Re!==null&&Je.has(Re)&&(P.width!==Re.image.width||P.height!==Re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(P)}}let se=P.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ze=!0);let Me=Je.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Me[j])?he=Me[j][_e]:he=Me[j],pe=!0):P.samples>0&&ct.useMultisampledRTT(P)===!1?he=Je.get(P).__webglMultisampledFramebuffer:Array.isArray(Me)?he=Me[_e]:he=Me,ve.copy(P.viewport),Oe.copy(P.scissor),rt=P.scissorTest}else ve.copy(W).multiplyScalar(C).round(),Oe.copy(G).multiplyScalar(C).round(),rt=fe;if(_e!==0&&(he=O),ze.bindFramebuffer(X.FRAMEBUFFER,he)&&ze.drawBuffers(P,he),ze.viewport(ve),ze.scissor(Oe),ze.setScissorTest(rt),pe){let q=Je.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+j,q.__webglTexture,_e)}else if(Ze){let q=j;for(let se=0;se<P.textures.length;se++){let Me=Je.get(P.textures[se]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+se,Me.__webglTexture,_e,q)}}else if(P!==null&&_e!==0){let q=Je.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,q.__webglTexture,_e)}K=-1};function gr(P){let j=Je.get(P);return(j.__readFormat!==P.format||j.__readType!==P.type)&&(j.__readFormat=P.format,j.__readType=P.type,j.__formatReadable=bt.textureFormatReadable(P.format),j.__typeReadable=bt.textureTypeReadable(P.type)),j}this.readRenderTargetPixels=function(P,j,_e,he,pe,Ze,st,q=0){if(!(P&&P.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=Je.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&st!==void 0&&(se=se[st]),Array.isArray(se)&&(se=se[0]),se){let Me=ze.getBoundFramebuffer(X.READ_FRAMEBUFFER);ze.bindFramebuffer(X.READ_FRAMEBUFFER,se);try{let Re=P.textures[q],it=Re.format,Xe=Re.type;P.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+q);let Pe=gr(Re);if(Pe.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-he&&_e>=0&&_e<=P.height-pe&&X.readPixels(j,_e,he,pe,Ue.convert(it),Ue.convert(Xe),Ze)}finally{ze.bindFramebuffer(X.READ_FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(P,j,_e,he,pe,Ze,st,q=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=Je.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&st!==void 0&&(se=se[st]),Array.isArray(se)&&(se=se[0]),se)if(j>=0&&j<=P.width-he&&_e>=0&&_e<=P.height-pe){let Me=ze.getBoundFramebuffer(X.READ_FRAMEBUFFER);ze.bindFramebuffer(X.READ_FRAMEBUFFER,se);let Re=P.textures[q],it=Re.format,Xe=Re.type;P.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+q);let Pe=gr(Re);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Ve),X.bufferData(X.PIXEL_PACK_BUFFER,Ze.byteLength,X.STREAM_READ),X.readPixels(j,_e,he,pe,Ue.convert(it),Ue.convert(Xe),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),ze.bindFramebuffer(X.READ_FRAMEBUFFER,Me);let De=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await ju(X,De,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Ve),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ze),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(Ve),X.deleteSync(De),Ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,j=null,_e=0){let he=Math.pow(2,-_e),pe=Math.floor(P.image.width*he),Ze=Math.floor(P.image.height*he),st=j!==null?j.x:0,q=j!==null?j.y:0;ct.setTexture2D(P,0),ze.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,_e,0,0,st,q,pe,Ze),ze.unbindTexture()},this.copyTextureToTexture=function(P,j,_e=null,he=null,pe=0,Ze=0){let st,q,se,Me,Re,it,Xe,Pe,Ve,De=P.isCompressedTexture?P.mipmaps[Ze]:P.image;if(_e!==null)st=_e.max.x-_e.min.x,q=_e.max.y-_e.min.y,se=_e.isBox3?_e.max.z-_e.min.z:1,Me=_e.min.x,Re=_e.min.y,it=_e.isBox3?_e.min.z:0;else{let Pt=Math.pow(2,-pe);st=Math.floor(P.width*Pt),q=Math.floor(P.height*Pt),P.isDataArrayTexture?se=De.depth:P.isData3DTexture?se=Math.floor(De.depth*Pt):se=1,Me=0,Re=0,it=0}he!==null?(Xe=he.x,Pe=he.y,Ve=he.z):(Xe=0,Pe=0,Ve=0);let ye=Ue.convert(j.format),ot=Ue.convert(j.type),Fe;j.isData3DTexture?(ct.setTexture3D(j,0),Fe=X.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(ct.setTexture2DArray(j,0),Fe=X.TEXTURE_2D_ARRAY):(ct.setTexture2D(j,0),Fe=X.TEXTURE_2D),ze.activeTexture(X.TEXTURE0),ze.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,j.flipY),ze.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),ze.pixelStorei(X.UNPACK_ALIGNMENT,j.unpackAlignment);let Ot=ze.getParameter(X.UNPACK_ROW_LENGTH),ut=ze.getParameter(X.UNPACK_IMAGE_HEIGHT),Dt=ze.getParameter(X.UNPACK_SKIP_PIXELS),St=ze.getParameter(X.UNPACK_SKIP_ROWS),On=ze.getParameter(X.UNPACK_SKIP_IMAGES);ze.pixelStorei(X.UNPACK_ROW_LENGTH,De.width),ze.pixelStorei(X.UNPACK_IMAGE_HEIGHT,De.height),ze.pixelStorei(X.UNPACK_SKIP_PIXELS,Me),ze.pixelStorei(X.UNPACK_SKIP_ROWS,Re),ze.pixelStorei(X.UNPACK_SKIP_IMAGES,it);let An=P.isDataArrayTexture||P.isData3DTexture,gn=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){let Pt=Je.get(P),Qt=Je.get(j),ii=Je.get(Pt.__renderTarget),jt=Je.get(Qt.__renderTarget);ze.bindFramebuffer(X.READ_FRAMEBUFFER,ii.__webglFramebuffer),ze.bindFramebuffer(X.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let hn=0;hn<se;hn++)An&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Je.get(P).__webglTexture,pe,it+hn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Je.get(j).__webglTexture,Ze,Ve+hn)),X.blitFramebuffer(Me,Re,Me+st,Re+q,Xe,Pe,Xe+st,Pe+q,X.DEPTH_BUFFER_BIT,X.NEAREST);ze.bindFramebuffer(X.READ_FRAMEBUFFER,null),ze.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(pe!==0||P.isRenderTargetTexture||Je.has(P)){let Pt=Je.get(P),Qt=Je.get(j);ze.bindFramebuffer(X.READ_FRAMEBUFFER,H),ze.bindFramebuffer(X.DRAW_FRAMEBUFFER,Z);for(let ii=0;ii<se;ii++)An?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Pt.__webglTexture,pe,it+ii):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Pt.__webglTexture,pe),gn?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Qt.__webglTexture,Ze,Ve+ii):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Qt.__webglTexture,Ze),pe!==0?X.blitFramebuffer(Me,Re,Me+st,Re+q,Xe,Pe,Xe+st,Pe+q,X.COLOR_BUFFER_BIT,X.NEAREST):gn?X.copyTexSubImage3D(Fe,Ze,Xe,Pe,Ve+ii,Me,Re,st,q):X.copyTexSubImage2D(Fe,Ze,Xe,Pe,Me,Re,st,q);ze.bindFramebuffer(X.READ_FRAMEBUFFER,null),ze.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else gn?P.isDataTexture||P.isData3DTexture?X.texSubImage3D(Fe,Ze,Xe,Pe,Ve,st,q,se,ye,ot,De.data):j.isCompressedArrayTexture?X.compressedTexSubImage3D(Fe,Ze,Xe,Pe,Ve,De.width,De.height,se,ye,De.data):X.texSubImage3D(Fe,Ze,Xe,Pe,Ve,st,q,se,ye,ot,De):P.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ze,Xe,Pe,st,q,ye,ot,De.data):P.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ze,Xe,Pe,De.width,De.height,ye,De.data):X.texSubImage2D(X.TEXTURE_2D,Ze,Xe,Pe,st,q,ye,ot,De);ze.pixelStorei(X.UNPACK_ROW_LENGTH,Ot),ze.pixelStorei(X.UNPACK_IMAGE_HEIGHT,ut),ze.pixelStorei(X.UNPACK_SKIP_PIXELS,Dt),ze.pixelStorei(X.UNPACK_SKIP_ROWS,St),ze.pixelStorei(X.UNPACK_SKIP_IMAGES,On),Ze===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&X.generateMipmap(Fe),ze.unbindTexture()},this.initRenderTarget=function(P){Je.get(P).__webglFramebuffer===void 0&&ct.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ct.setTextureCube(P,0):P.isData3DTexture?ct.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ct.setTexture2DArray(P,0):ct.setTexture2D(P,0),ze.unbindTexture()},this.resetState=function(){re=0,I=0,Y=null,ze.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var Oh=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;Lt.common+=`
`+Oh;Lt.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var Q=(i=0,e=0,t=0)=>new ue(i,e,t),Ce=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),pt=(i,e,t)=>i+(e-i)*t,ie=(i=0,e=1)=>i+Math.random()*(e-i),qt=(i,e)=>1-Math.exp(-i*e),nn=/OculusBrowser|Quest|Pico/i.test(navigator.userAgent),sn=!nn&&matchMedia("(pointer: coarse)").matches,as=!nn&&!sn,ev={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},Bh={},os=async i=>{let e=await fetch("assets/"+i);if(!e.ok)throw Error(i);return e},sl=async(i="shapes.bin")=>{let e=await os(i),t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=4+n+(4-n%4)%4;for(let o in s)Bh[o]={...s[o],buf:t,start:r}},jr=(i,e)=>{let t=Bh[i],n=t[e];return new ev[n[0]](t.buf,t.start+n[1],n[2])},Gi=(i,e)=>{let t=e?new Kn:new Bt;return t.setAttribute("position",new Yt(jr(i,"pos"),3)),t.setAttribute("nor",new Yt(jr(i,"nor"),4,!0)),t.setAttribute("mat",new Yt(jr(i,"mat"),4,!0)),t.setAttribute("uv",new Yt(jr(i,"uv"),2)),t.setIndex(new Yt(jr(i,"idx"),1)),t},Fn=async(i,{srgb:e=!0,repeat:t=!1,size:n=0,aniso:s=8}={})=>{let r=await(await os(i)).blob(),o={colorSpaceConversion:"none",premultiplyAlpha:"none"};n&&Object.assign(o,{resizeWidth:n[0]||n,resizeHeight:n[1]||n,resizeQuality:"high"});let l=new Mn(await createImageBitmap(r,o));return l.flipY=!1,e&&(l.colorSpace=un),t&&(l.wrapS=l.wrapT=Ks),l.anisotropy=s,l.needsUpdate=!0,l},Wi=Q(-.5,.52,.36).normalize(),jn={uSun:{value:Wi},uO:{value:Q()},uT:{value:0},uWhite:{value:0},uGlow:{value:new It(0,0,0)}},tv=`uniform vec3 uSun,uO,uGlow; uniform float uT,uWhite;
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
`,Nt=(i,e,t,n={})=>new ln({side:n.side??Ti,transparent:!!n.blend,depthWrite:n.write??!n.blend,depthTest:n.test??!0,blending:n.blend||dn,...n.blend===Ln?{blendSrc:kr,blendDst:sr,blendSrcAlpha:kr,blendDstAlpha:sr}:{},uniforms:{...jn,...n.u},vertexShader:`uniform vec3 uO; uniform float uT; varying vec3 vP; ${i} ${n.vdef||""} void main(){ ${e} gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); ${n.vend||""} }`,fragmentShader:`${n.prec||""}${tv} varying vec3 vP; ${i}
#include <common>
${n.def||""}
void main(){ vec3 c=vec3(0.); float al=1.; ${t} gl_FragColor=vec4(c,al);
${n.data?"":"#include <colorspace_fragment>"}
${n.end||""} }`}),hi=(i,e)=>{let t=new Kn,n=new xn(1,1),s={g:t};t.index=n.index,t.setAttribute("position",n.attributes.position);for(let[r,o]of Object.entries(e))s[r]=new vn(new Float32Array(i*o),o),s[r].setUsage(qn),t.setAttribute(r,s[r]);return t.instanceCount=0,s},qi="gl_FragColor.rgb*=gl_FragColor.a;";var Xi=Q(3226,8,3533),nv=1500;async function kh(i,e,t){let n=await(await os("land.bin")).arrayBuffer(),s=new Int16Array(n,0,257*257),r=new Int16Array(n,257*257*2,16641),o=24576,l=98304;e();let u=($,L,C,F,ne)=>{let W=Ce((F/C+.5)*(L-1),0,L-1.001),G=Ce((ne/C+.5)*(L-1),0,L-1.001),fe=Math.floor(W),te=Math.floor(G),de=W-fe,Te=G-te,ae=te*L+fe;return(($[ae]*(1-de)+$[ae+1]*de)*(1-Te)+($[ae+L]*(1-de)+$[ae+L+1]*de)*Te)/10},h=($,L)=>Math.abs($)<o/2&&Math.abs(L)<o/2?u(s,257,o,$,L):u(r,129,l,$,L),d=new ht(new Ur(1,48,32),Nt("","vP=position*100.;","vec3 d=normalize(vP); c=sky(d); float s=dot(d,uSun); c+=vec3(1.,.9,.72)*(smoothstep(.99955,.9998,s)*26.+pow(max(s,0.),900.)*2.2+pow(max(s,0.),120.)*.35); if(d.y>.02){ vec2 q=d.xz/(d.y+.16); float n=ns(vec3(q*vec2(1.1,3.2)+vec2(4.,1.),1.))*.55+ns(vec3(q*vec2(2.7,8.)+7.,4.))*.3+ns(vec3(q*vec2(6.,19.)+3.,2.))*.15; float w=smoothstep(.52,.86,n+.16*ns(vec3(q*.55,9.)))*smoothstep(.03,.3,d.y)*.42; c=mix(c,vec3(1.05,1.05,1.06)+vec3(.5,.35,.2)*pow(max(s,0.),6.),w); } c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:yn,write:!1,data:!as||t.lightSky,vend:"gl_Position.z=gl_Position.w*.99999;"}));if(d.renderOrder=-4,d.frustumCulled=!1,i.add(d),!as||t.lightSky){let $=new As(1024,{type:Wn}),L=new li,C=new is(1,1e3,$),F=d.material;L.add(d),C.update(t,L),i.add(d),F.dispose(),d.material=Nt("","vP=position*100.;","vec3 d=normalize(vP); c=textureCube(uC,d).rgb; float s=dot(d,uSun); c+=vec3(1.,.9,.72)*smoothstep(.99955,.9998,s)*26.; c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:yn,write:!1,vend:"gl_Position.z=gl_Position.w*.99999;",def:"uniform samplerCube uC;",u:{uC:{value:$.texture}}})}let c=(()=>{let $=77;return()=>($=$*16807%2147483647)/2147483647})(),a=[],v=($,L,C,F)=>{let ne=nv+(c()-.5)*180;for(let W=0;W<F;W++){let G=c()*6.28,fe=W?C*(.35+.5*c()):0,te=C*(W?.62+.5*c():1.15);a.push({x:$+Math.cos(G)*fe,z:L+Math.sin(G)*fe,y:ne+te*.23,s:te,id:Math.floor(c()*8),m:c()<.5?-1:1})}},x=nn||sn?52:84;for(let $=0;$<x;$++){let L=c(),C=pt(-10500,5200,L)+(c()-.5)*13e3,F=pt(-11200,5600,L)+(c()-.5)*13e3,ne=Math.abs((C+9200)*.7-(F+9900)*.62);v(C,F,420+c()*780*(ne<700?.55:1),nn?2+Math.floor(c()*2):3+Math.floor(c()*3))}for(let $=0;$<(as?130:70);$++){let L=c()*6.28,C=15e3+c()*26e3;v(Math.cos(L)*C-2e3,Math.sin(L)*C-2e3,1100+c()*2100,1+(c()<.4))}let S=36e3,g=document.createElement("canvas");g.width=g.height=1024;let p=g.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,1024,1024);for(let $ of a){let L=($.y-60)/Wi.y,C=(($.x-Wi.x*L)/S+.5)*1024,F=(($.z-Wi.z*L)/S+.5)*1024,ne=$.s*.4/S*1024,W=p.createRadialGradient(C,F,ne*.25,C,F,ne);W.addColorStop(0,"rgba(0,0,0,.62)"),W.addColorStop(.7,"rgba(0,0,0,.38)"),W.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=W,p.fillRect(C-ne,F-ne,ne*2,ne*2)}let M=new Si(g);M.flipY=!1;let _=nn||sn,m=($,L)=>Fn("land_"+$+".webp",{size:L,aniso:_?4:12}).then(C=>(e(),C)),[y,w,f,T,R,E]=await Promise.all([m("nw",sn?2048:0),m("se",sn?2048:0),m("ne",0),m("sw",_?2048:0),m("far",_?1024:0),m("mid",_?2048:0)]),B=`vec3 w=vP+uO; vec3 t=texture2D(uA,vU).rgb; float d=length(vP); float n1=ns(vec3(w.xz*.09,1.)), n2=ns(vec3(w.xz*.41,3.)); float k=1.-smoothstep(400.,3200.,d); t*=1.+k*((n1-.5)*.34+(n2-.5)*.42); float sh=mix(1.,texture2D(uS,w.xz/${S}.+.5).r,step(abs(w.x),${S/2}.)*step(abs(w.z),${S/2}.)); float l=dot(t,vec3(.3,.5,.2)); float water=smoothstep(.0,.03,t.b-t.r*1.1)*smoothstep(.14,.05,l)*uW*.16; { float fo=smoothstep(.0,.03,t.b-t.r*1.05)*smoothstep(.17,.07,l); t=mix(t,vec3(l)*vec3(.62,1.08,.50),fo*.75); } vec3 r=reflect(normalize(vP),vec3(0.,1.,0.)); c=t*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*1.08; c=mix(c,vec3(.02,.05,.07)+sky(r)*(.12+.88*pow(1.-max(r.y,0.),5.))+vec3(5.,4.3,3.2)*pow(max(dot(r,uSun),0.),260.)*sh,water*.8); c=air(c,vP);`,U=[],O=($,L,C,F,ne,W,G,fe=1)=>{let te=[],de=[],Te=[];for(let $e=0;$e<=ne;$e++)for(let qe=0;qe<=ne;qe++){let Ke=L+qe/ne*F,tt=C+$e/ne*F;te.push(Ke,W(Ke,tt),tt),de.push(qe/ne,$e/ne)}for(let $e=0;$e<ne;$e++)for(let qe=0;qe<ne;qe++){let Ke=L+(qe+.5)/ne*F,tt=C+($e+.5)/ne*F;if(G&&Math.abs(Ke)<G&&Math.abs(tt)<G)continue;let gt=$e*(ne+1)+qe;Te.push(gt,gt+ne+1,gt+1,gt+1,gt+ne+1,gt+ne+2)}let ae=new Bt;ae.setAttribute("position",new dt(te,3)),ae.setAttribute("uv",new dt(de,2)),ae.setIndex(Te);let we=new ht(ae,Nt("varying vec2 vU;","vP=position-uO; vU=uv;",B,{def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:$},uS:{value:M},uW:{value:fe}},vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*1.1,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}));return we.frustumCulled=!1,we.renderOrder=-5,we.box=[Q(L+F/2,60,C+F/2),F*.72],i.add(we),U.push(we),we},H=o/2,Z=_?48:96,re=[O(y,-H,-H,H,Z,h),O(f,0,-H,H,Z,h),O(T,-H,0,H,Z,h),O(w,0,0,H,Z,h),O(E,-o,-o,o*2,64,($,L)=>h($,L)-(Math.abs($)<=H+10&&Math.abs(L)<=H+10?4:0),H,0),O(R,-l/2,-l/2,l,64,($,L)=>h($,L)-(Math.abs($)<=o+10&&Math.abs(L)<=o+10?9:0),o,0)],[I,Y]=await Promise.all([Fn("clouds_a.webp",{srgb:!1}),Fn("clouds_b.webp",{srgb:!1})]);e();let K=hi(a.length,{iP:4,iD:2}),V=new ht(K.g,Nt("varying vec2 vU,vS; varying vec3 vL; varying float vA;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); vP=q+(r*position.x+o*position.y)*iP.w; vec2 u=position.xy*vec2(iD.y,-1.)*.985+.5; vU=(vec2(mod(iD.x,4.),floor(iD.x/4.))+u)/vec2(4.,2.); vL=vec3(dot(uSun,r)*iD.y,dot(uSun,o),dot(uSun,f)); float d=length(q); vA=smoothstep(iP.w*.10,iP.w*.55,d);","vec4 a=texture2D(uA,vU); al=a.a*vA; if(al<.006) discard; vec3 b=texture2D(uB,vU).rgb; vec3 w=vL*vL; float s=w.x*(vL.x>0.?a.r:a.g)+w.y*(vL.y>0.?a.b:b.r)+w.z*(vL.z>0.?b.g:b.b); vec3 d=normalize(vP); float fw=pow(max(dot(d,uSun),0.),6.); c=vec3(1.62,1.46,1.24)*s*(1.+fw*.8*(1.-a.a))+vec3(.30,.38,.52)*(a.b*.75+.25)+vec3(.13,.14,.11)*b.r; c=air(c,vP);",{blend:Ln,vdef:"attribute vec4 iP; attribute vec2 iD; uniform vec3 uSun;",def:"uniform sampler2D uA,uB;",u:{uA:{value:I},uB:{value:Y}},end:qi}));V.frustumCulled=!1,V.renderOrder=2,i.add(V);let ve=0,Oe=new zi,rt=new yt,xe=new ji,D={lands:U,h,C:a,skin:B,shade:M,photo2(){let ne=Object.assign(document.createElement("canvas"),{width:720,height:720}),W=ne.getContext("2d"),G=(ae,we)=>[(ae- -6200)/10600*720,(we-700)/10600*720],fe=H/10600*720;for(let[ae,we,$e]of[[T,-H,0],[w,0,0]])W.drawImage(ae.image,...G(we,$e),fe+1,fe+1);W.globalCompositeOperation="saturation",W.fillStyle="#777",W.globalAlpha=.75,W.fillRect(0,0,720,720),W.globalAlpha=.55,W.globalCompositeOperation="soft-light",W.fillStyle="#ffe9b8",W.fillRect(0,0,720,720),W.globalAlpha=.26,W.globalCompositeOperation="screen",W.fillStyle="#e8d6a8",W.fillRect(0,0,720,720),W.globalAlpha=1,W.globalCompositeOperation="source-over";let te=[[-3700,6190],[-3157,6096],[-2550,6319],[1160,6266],[2172,5461],[2870,4895]].map(ae=>G(...ae));W.strokeStyle="#c3240f",W.lineWidth=9,W.lineCap="round",W.setLineDash([24,17]),W.beginPath(),te.forEach((ae,we)=>we?W.lineTo(...ae):W.moveTo(...ae)),W.stroke(),W.setLineDash([]);let de=te[0],Te=te[5];W.lineWidth=10,W.beginPath(),W.ellipse(Te[0]+14,Te[1]-12,40,36,.3,.2,6.6),W.stroke(),W.fillStyle="#c3240f";for(let ae=0;ae<4;ae++)W.fillRect(de[0]-26-ae*36,de[1]-15-(ae===0?8:0),30,30+(ae===0?8:0));return{c:ne,a:[de[0]-20,de[1]],b:Te,N:720}},share:1,clouds:V,photo3(){let L=Object.assign(document.createElement("canvas"),{width:720,height:720}),C=L.getContext("2d"),F=-3650,ne=5375,W=2800,G=H/W*720;C.drawImage(T.image,(-H-F)/W*720,-ne/W*720,G,G),C.globalCompositeOperation="soft-light",C.globalAlpha=.5,C.fillStyle="#ffe9b8",C.fillRect(0,0,720,720),C.globalCompositeOperation="source-over",C.globalAlpha=1;let fe=720/2,te=720/2,de=720/W;C.fillStyle="#b9b2a0",C.fillRect(fe-292*de,te-172*de,584*de,344*de),C.fillStyle="#4b463d";for(let[Te,ae,we,$e]of[[-170,48,62,27],[-170,-30,62,27],[-48,48,42,24],[-48,-30,42,24],[50,40,23,24],[42,-42,31,11],[122,62,11,31]])C.fillRect(fe+(Te-we)*de,te+(ae-$e)*de,we*2*de,$e*2*de);for(let[Te,ae,we]of[[212,88,28],[212,18,28],[148,-48,13],[184,-48,13],[148,-86,13],[184,-86,13]])C.beginPath(),C.arc(fe+Te*de,te+ae*de,we*de,0,7),C.fill();return C.strokeStyle="#c3240f",C.lineWidth=10,C.beginPath(),C.ellipse(fe,te,112,84,.1,.2,6.6),C.stroke(),{c:L,a:[fe,te],b:[fe,te],N:720}},photo4(){let L=Object.assign(document.createElement("canvas"),{width:720,height:720}),C=L.getContext("2d"),F=C.createLinearGradient(0,0,0,720);F.addColorStop(0,"#7d9a97"),F.addColorStop(1,"#4e6f78"),C.fillStyle=F,C.fillRect(0,0,720,720),C.strokeStyle="rgba(230,240,235,.16)",C.lineWidth=2;for(let fe=0;fe<150;fe++){let te=Math.random()*720,de=190+Math.random()*530;C.beginPath(),C.moveTo(te,de),C.quadraticCurveTo(te+14,de-5,te+30,de),C.stroke()}let ne=fe=>{C.beginPath(),C.moveTo(0,0),C.lineTo(0,150+fe);for(let te=0;te<=720;te+=24)C.lineTo(te,150+fe+Math.sin(te*.013)*26+Math.sin(te*.041)*7);C.lineTo(720,0),C.closePath()};C.fillStyle="#e2d3a4",ne(20),C.fill(),C.save(),ne(0),C.clip(),C.drawImage(y.image,900,900,1500,460,0,0,720,221),C.restore();let W=[430,600],G=[340,190];C.strokeStyle=C.fillStyle="#c3240f",C.lineWidth=9,C.lineCap="round",C.setLineDash([24,18]),C.beginPath(),C.moveTo(W[0]-8,W[1]-60),C.lineTo(G[0]+8,G[1]+40),C.stroke(),C.setLineDash([]);for(let[fe,te]of[[0,0],[-60,28],[60,30],[-26,56],[32,62]])C.beginPath(),C.moveTo(W[0]+fe,W[1]+te-34),C.lineTo(W[0]+fe+11,W[1]+te-12),C.lineTo(W[0]+fe+9,W[1]+te+16),C.lineTo(W[0]+fe-9,W[1]+te+16),C.lineTo(W[0]+fe-11,W[1]+te-12),C.fill();return C.beginPath(),C.ellipse(G[0],G[1]-8,88,38,0,.2,6.6),C.stroke(),{c:L,a:W,b:G,N:720}},photo(){let ne=Object.assign(document.createElement("canvas"),{width:720,height:720}),W=ne.getContext("2d"),G=(Te,ae)=>[(Te- -11200)/17200*720,(ae- -11600)/17200*720],fe=H/17200*720;for(let[Te,ae,we]of[[y,-H,-H],[f,0,-H],[T,-H,0],[w,0,0]])W.drawImage(Te.image,...G(ae,we),fe+1,fe+1);W.globalCompositeOperation="saturation",W.fillStyle="#777",W.globalAlpha=.75,W.fillRect(0,0,720,720),W.globalAlpha=.55,W.globalCompositeOperation="soft-light",W.fillStyle="#ffe9b8",W.fillRect(0,0,720,720),W.globalAlpha=.26,W.globalCompositeOperation="screen",W.fillStyle="#e8d6a8",W.fillRect(0,0,720,720),W.globalAlpha=1,W.globalCompositeOperation="source-over";let te=G(-9200,-9900),de=G(Xi.x,Xi.z);return W.strokeStyle="#c3240f",W.lineWidth=9,W.lineCap="round",W.setLineDash([26,20]),W.beginPath(),W.moveTo(...te),W.lineTo(de[0]-40,de[1]-43),W.stroke(),W.setLineDash([]),W.lineWidth=10,W.beginPath(),W.ellipse(de[0],de[1],50,44,.3,.2,6.6),W.stroke(),W.save(),W.translate(te[0]+30,te[1]+32),W.rotate(Math.atan2(de[1]-te[1],de[0]-te[0])),W.fillStyle="#c3240f",W.fillRect(-9,-48,18,96),W.fillRect(-44,-8,84,16),W.fillRect(-46,-20,13,40),W.restore(),{c:ne,a:te,b:de,N:720}},inside($){let L=0;for(let C of a){let F=$.x-C.x,ne=$.z-C.z,W=C.s*.33;if(Math.abs(F)>W||Math.abs(ne)>W)continue;let G=($.y-C.y+C.s*.02)*1.35,fe=Math.hypot(F,G,ne)/W;fe<1&&(L=Math.max(L,Math.min(1,(1-fe)*2.6)))}return L},update($,L,C){rt.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),Oe.setFromProjectionMatrix(rt);for(let ne of re)xe.center.copy(ne.box[0]).sub(L),xe.radius=ne.box[1],ne.visible=D.noland?!1:C.isXR?!0:Oe.intersectsSphere(xe);if(d.position.set(0,0,0),ve-- >0)return;ve=6;for(let ne of a)ne.d=(ne.x-L.x)**2+(ne.y-L.y)**2+(ne.z-L.z)**2;a.sort((ne,W)=>W.d-ne.d);let F=0;for(let ne of a)D.share<1&&(ne.id*37+Math.round(ne.s))%100>D.share*100||(K.iP.setXYZW(F,ne.x,ne.y,ne.z,ne.s),K.iD.setXY(F++,ne.id,ne.m));K.g.instanceCount=F,K.iP.needsUpdate=K.iD.needsUpdate=!0}};return D}var mt={loco:{car:!0,name:"\u05D4\u05E7\u05D8\u05E8",len:28.4,span:15,mid:[0,3,-3],hits:[[0,2.9,-4.4,1.6,2,9.3,"body"],[0,2.4,9.3,1.75,2,4.7,"body"]]},box:{car:!0,len:13,span:7,mid:[0,2.7,0],hits:[[0,2.5,0,1.75,2.2,6.1,"body"]]},fuel:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.7,0,1.6,2,6.1,"body"]]},flat:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.5,0,1.9,2,6.1,"body"]]},flak:{car:!0,len:13,span:7,mid:[0,3,0],hits:[[0,2.5,0,1.8,2.2,6.1,"body"]]},jeep:{car:!0,len:5.2,span:3,mid:[0,1.2,0],hits:[[0,1.1,0,1.2,1.2,2.6,"body"]]},truck:{car:!0,len:9.4,span:5,mid:[0,1.9,0],hits:[[0,2,0,1.6,2.1,4.7,"body"]]},half:{car:!0,len:8.2,span:4.5,mid:[0,1.5,0],hits:[[0,1.5,0,1.6,1.6,4.1,"body"]]},scout:{car:!0,len:6.6,span:4,mid:[0,1.5,0],hits:[[0,1.4,0,1.5,1.5,3.3,"body"]]},panz:{car:!0,len:8,span:5,mid:[0,1.6,0],hits:[[0,1.5,0,1.9,1.6,3.9,"body"]]},post:{car:!0,len:4,span:3,mid:[0,1.4,0],hits:[[0,1.5,0,1.6,1.6,2,"body"]]},p51:{props:[[0,-.2,-2.91,1.42]],eye:[0,.52,.7],name:"\u05DE\u05D5\u05E1\u05D8\u05E0\u05D2 P-51",max:190,roll:1.75,turn:.92,hull:100,rockets:6,guns:[[-2.45,-.95,-1.2],[-2.2,-.95,-1.2],[2.2,-.95,-1.2],[2.45,-.95,-1.2]],note:"\u05D4\u05DE\u05D4\u05D9\u05E8 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#16181a"},spit:{props:[[0,2.03,-4.33,1.55]],eye:[0,2.72,.02],name:"\u05E1\u05E4\u05D9\u05D8\u05E4\u05D9\u05D9\u05E8",max:172,roll:2.25,turn:1.12,hull:85,rockets:4,guns:[[-2.1,-.95,-2.2],[2.1,-.95,-2.2],[-3.1,-.9,-1.4],[3.1,-.9,-1.4]],note:"\u05D4\u05D6\u05E8\u05D9\u05D6 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#1a1613"},f6f:{props:[[0,2.43,-3.68,1.98]],eye:[0,3.6,.16],name:"\u05D4\u05DC\u05E7\u05D8 F6F",max:160,roll:1.5,turn:.86,hull:150,rockets:8,guns:[[-2.6,-1.35,-1.4],[-2.3,-1.35,-1.4],[2.3,-1.35,-1.4],[2.6,-1.35,-1.4]],note:"\u05D4\u05D7\u05D6\u05E7 \u05D1\u05D9\u05D5\u05EA\u05E8, 8 \u05E8\u05E7\u05D8\u05D5\u05EA",blade:"#121314"},fw:{props:[[0,.19,-2.55,1.65]],eng:[[0,.2,-2]],span:5.25,len:[-2.6,5],hits:[[0,.35,.9,.75,.85,3.6,"body"],[0,-.1,-.2,5.1,.4,1.1,"wing"]],mid:[0,.2,.5],hp:28},bf:{props:[[0,1.87,-3.47,1.5]],eng:[[0,1.9,-2.6]],span:4.96,len:[-3.8,4.9],hits:[[0,2,.2,.7,.85,4,"body"],[0,1.65,-.7,4.9,.4,1.1,"wing"]],mid:[0,1.9,0],hp:24},he:{props:[[-2.71,-.46,-7.72,1.68],[2.63,-.46,-7.72,1.68]],eng:[[-2.7,-.4,-6],[2.65,-.4,-6]],span:11.3,len:[-8.8,8.2],hits:[[-2.7,-.4,-5.6,.95,.95,2.1,"e0"],[2.65,-.4,-5.6,.95,.95,2.1,"e1"],[0,.5,0,1.05,1.35,8.3,"body"],[-6.2,.1,-3.6,5.2,.5,1.9,"w0"],[6.2,.1,-3.6,5.2,.5,1.9,"w1"]],mid:[0,.2,0],guns:[[0,2.1,-.4],[0,-1.3,0]]},ju:{props:[[-2.69,-.2,-5.98,1.84],[2.69,-.2,-5.98,1.84]],eng:[[-2.7,-.1,-4.6],[2.7,-.1,-4.6]],span:10,len:[-6.7,7.8],hits:[[-2.7,-.15,-4,.95,.95,2.2,"e0"],[2.7,-.15,-4,.95,.95,2.2,"e1"],[0,.3,.5,1,1.2,7.2,"body"],[-5.8,.2,-1.6,4.6,.5,2,"w0"],[5.8,.2,-1.6,4.6,.5,2,"w1"]],mid:[0,.2,0],guns:[[0,1.4,-3],[0,-1,-3]]}},zt=1.6,di=1.35,zh={he:1.9,ju:1.9,fw:1.5,bf:1.5};for(let i in zh){let e=mt[i],t=zh[i],n=s=>s.map(r=>r.map(o=>typeof o=="number"?o*t:o));e.size=t,e.eng0=e.eng,e.eng=n(e.eng),e.span*=t,e.len=e.len.map(s=>s*t),e.hits=n(e.hits),e.mid=e.mid.map(s=>s*t),e.guns&&(e.guns=n(e.guns))}for(let i in mt){let e=mt[i],t=["loco","box","fuel","flat","flak"].includes(i)?zt:e.car?di:1;t!==1&&(e.len*=t,e.span*=t,e.mid=e.mid.map(n=>n*t),e.hits=e.hits.map(n=>n.map(s=>typeof s=="number"?s*t:s)))}var rl=i=>`vec4 q=texture2D(uA,vU); vec3 t=q.rgb; vec3 n=normalize(gl_FrontFacing?vN:-vN); float g=vM.y, n1=ns(vL*3.1), n2=ns(vL*vec3(21.,21.,7.)); t*=.90+.2*n1; t=mix(t,t*.72,smoothstep(.62,.9,n2)*.5); float soot=vD.y*smoothstep(1.4,.2,abs(vS))*(.55+.45*n1); t=mix(t,vec3(.012),clamp(soot,0.,.93)); float bright=dot(t,vec3(.33)); ${i?"float olive=smoothstep(.25,.5,vD.w+uUp)*smoothstep(.42,.36,abs(vL.x))*step(vL.z,uZ); t=mix(t,vec3(.062,.068,.034)*(.75+.5*n1),olive*.96);":""} float ro=mix(${i?".42,.55":".40,.52"},n2); vec3 f0=vec3(.045)+t*smoothstep(.45,.75,bright)*.25; if(g>.5){ t=vec3(.02,.03,.035); ro=.08; f0=vec3(.16); } c=lit(vP,n,t,ro,f0,vA,1.)+vec3(1.,.8,.5)*vD.z; ${i?"":"c=air(c,vP);"}`;async function Hh(i,e){let t=Object.keys(mt).filter(M=>!mt[M].car),n={},s={};await Promise.all(t.map(async M=>{n[M]=await Fn(M+".webp",{size:nn&&M in{p51:1,spit:1,f6f:1}?1024:0}),e()}));let r="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; float part=floor(mat.x*255.+.5); vM=vec2(part,mat.y); vD=dm; vS=uE.y>.5?min(abs(position.x-uE.x),abs(position.x+uE.x))+max(0.,uE.z-position.z)*.2:position.x*1.5;",o="float br=floor(dm.x+.5); bool off=dm.w>.5?abs(part-dm.w)>.5:((part>.5&&part<1.5&&mod(br,2.)>.5)||(part>1.5&&br>1.5)); if(off) gl_Position=vec4(2.,2.,2.,0.);",l={};for(let M of t){let _=mt[M],m=_.eng0,y={uK:{value:{he:.42,ju:.72,fw:.8,bf:.8}[M]||1},uA:{value:n[M]},uE:{value:Q(m?.length===2?2.7:0,m?.length===2?1:0,m?.[0][2]||0)}};l[M]=["","_low"].map(w=>{let f=Gi(M+w,!0),T=14,R={};for(let B of["r0","r1","r2","dm"])R[B]=new vn(new Float32Array(T*4),4),R[B].setUsage(qn),f.setAttribute(B,R[B]);f.instanceCount=0;let E=new ht(f,Nt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",r,rl(!1).replace("t*=.90","t*=uK; t*=.90"),{side:kt,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm; uniform vec3 uE;",def:"uniform sampler2D uA; uniform float uK;",u:y,vend:o}));return E.frustumCulled=!1,E.renderOrder=-6,i.add(E),{g:f,t:R,m:E,n:0,N:T}})}let u=hi(48,{r0:4,r1:4,r2:4,col:4}),h=new ht(u.g,Nt("varying vec2 vU; varying vec4 vC;","mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position*2.,1.)).xyz; vU=position.xy*2.; vC=col;","float r=length(vU); if(r>1.||r<.07) discard; float a=atan(vU.y,vU.x); float b=.5+.5*cos(a*3.+vC.w); float w=mix(.075,.26,pow(b,3.)*(.5+.5*sin(uT*2.1+vC.w))); w*=smoothstep(1.,.96,r)*(.55+.45*smoothstep(.95,.2,r)); vec3 v=normalize(vP); c=mix(vC.rgb,vec3(.85,.62,.06),smoothstep(.90,.92,r)); c=c*(vec3(.5,.6,.75)+SC*.5)+SC*.35*pow(abs(sin(a+uT*.7)),40.)*.35; al=w; c=air(c,vP);",{blend:dn,side:kt,vdef:"attribute vec4 r0,r1,r2,col;"}));h.frustumCulled=!1,h.renderOrder=4,i.add(h);let d=0,c=new yt,a=Q(1,1,1),v=Q(),x=new yt,S=(M,_,m)=>{let y=m.elements;M.r0.setXYZW(_,y[0],y[4],y[8],y[12]),M.r1.setXYZW(_,y[1],y[5],y[9],y[13]),M.r2.setXYZW(_,y[2],y[6],y[10],y[14])},g=new It("#1a1a1a"),p={};for(let M of["p51","spit","f6f"]){let _=new ht(Gi(M+"_own"),Nt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=vec4(0.,uSoot*smoothstep(1.2,-2.5,position.z),0.,nor.y); vS=position.x*.8;",rl(!0),{vdef:"attribute vec4 nor,mat; uniform float uSoot;",def:"uniform sampler2D uA; uniform float uUp,uZ;",u:{uA:{value:n[M]},uSoot:{value:0},uUp:{value:0},uZ:{value:M==="p51"?0:-99}}}));_.frustumCulled=!1,_.visible=!1,_.matrixAutoUpdate=!1,_.renderOrder=-19,i.add(_),p[M]=_}return{own:p,map:n,photos(M){let _={},w=new Sn(640,380,{samples:4}),f=new li,T=new _n(17,640/380,1,200),R=new Uint8Array(640*380*4),E=new It,B=M.getClearAlpha();M.getClearColor(E);let U=Q(),O=new wt().setFromEuler(new In(.85,-2.45,.12,"YXZ")),H=jn.uO.value.clone();jn.uO.value.set(0,0,0);for(let Z of["p51","spit","f6f"]){let re=Q(...mt[Z].props[0].slice(0,2),.8).applyQuaternion(O);this.begin(),this.put(Z,Q(0,0,Z==="f6f"?-29:-26).sub(re),O,U,{fine:!0}),this.end();let I=[l[Z][0].m,h];for(let ve of I)f.add(ve);M.setRenderTarget(w),M.setClearColor(0,0),M.clear(),M.render(f,T),M.readRenderTargetPixels(w,0,0,640,380,R);for(let ve of I)i.add(ve);let Y=Object.assign(document.createElement("canvas"),{width:640,height:380}),K=Y.getContext("2d"),V=K.createImageData(640,380);for(let ve=0;ve<380;ve++)V.data.set(R.subarray((379-ve)*640*4,(380-ve)*640*4),ve*640*4);for(let ve=0;ve<V.data.length;ve++)ve%4<3&&(V.data[ve]=255*(V.data[ve]/255)**.72);K.putImageData(V,0,0),_[Z]=Y}return M.setRenderTarget(null),M.setClearColor(E,B),jn.uO.value.copy(H),w.dispose(),_},begin(){for(let M in l)for(let _ of l[M])_.n=0;d=0},put(M,_,m,y,w={}){v.copy(_).sub(y);let f=mt[M].size||1,T=v.length()/f,R=l[M][T<(nn?260:480)||w.fine?0:1];R.n>=R.N||(c.compose(v,m,a.setScalar(f)),S(R.t,R.n,c),R.t.dm.setXYZW(R.n++,w.broken||0,w.soot||0,w.flash||0,w.only||0),w.only||mt[M].props.forEach((E,B)=>{w.dead?.[B]||d>=48||(x.makeScale(E[3],E[3],E[3]).setPosition(E[0],E[1],E[2]).premultiply(c),S(u,d,x),u.col.setXYZW(d++,.03,.03,.03,(_.x*.01+B*2)%6))}))},spin(M,_){let m=mt[M].props[0];x.makeScale(m[3],m[3],m[3]).setPosition(m[0],m[1],m[2]-.02).premultiply(_),d<48&&(S(u,d,x),u.col.setXYZW(d++,.02,.02,.02,1))},end(){for(let M in l)for(let _ of l[M]){_.g.instanceCount=_.n,_.m.visible=_.n>0;for(let m in _.t)_.t[m].needsUpdate=!0}u.g.instanceCount=d;for(let M of["r0","r1","r2","col"])u[M].needsUpdate=!0}}}var ls=(i,e,t="")=>i.font=`${t} ${e}px Secular, sans-serif`,iv=()=>{let i=document.createElement("canvas");i.width=i.height=2048;let e=i.getContext("2d"),t=512;e.fillStyle="#0b0c0d",e.fillRect(0,0,2048,2048),e.textAlign="center",e.textBaseline="middle";let n="#dfe6c4",s=(o,l)=>{let u=o%4*t+t/2,h=Math.floor(o/4)*t+t/2;e.save(),e.translate(u,h);let d=e.createRadialGradient(0,-60,30,0,0,260);d.addColorStop(0,"#1b1d1f"),d.addColorStop(1,"#0a0b0c"),e.fillStyle=d,e.beginPath(),e.arc(0,0,254,0,7),e.fill();let{a0:c=-135,a1:a=135,n:v=10,sub:x=5,from:S=0,by:g=1,size:p=52,bands:M=[],name:_="",unit:m=""}=l;for(let[y,w,f]of M){e.strokeStyle=f,e.lineWidth=14,e.beginPath();let T=R=>(c+(a-c)*R-90)*Math.PI/180;e.arc(0,0,238,T(y),T(w)),e.stroke()}e.strokeStyle=n;for(let y=0;y<=v*x&&!(l.full&&y===v*x);y++){let w=(c+(a-c)*y/(v*x))*Math.PI/180,f=y%x===0;e.lineWidth=f?9:4,e.beginPath(),e.moveTo(Math.sin(w)*244,-Math.cos(w)*244),e.lineTo(Math.sin(w)*(f?204:222),-Math.cos(w)*(f?204:222)),e.stroke(),f&&!(l.skip&&y/x%2)&&(e.fillStyle=n,ls(e,p),e.fillText(String(Math.round((S+g*y/x)*10)/10),Math.sin(w)*160,-Math.cos(w)*160+4))}e.fillStyle="#b8bda5",ls(e,32),e.fillText(_,0,l.ny??78),ls(e,25),e.fillText(m,0,(l.ny??78)+36),l.more?.(),e.restore()};s(0,{a0:-150,a1:150,n:8,from:0,by:100,size:46,name:"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",unit:"\u05E7\u05DE\u05F4\u05E9",bands:[[.75,1,"#a5281c"],[.2,.6,"#3f7d46"]]}),s(1,{a0:0,a1:360,n:10,sub:5,full:1,name:"\u05D2\u05D5\u05D1\u05D4",unit:"\xD7100 \u05DE\u05F3",ny:66}),s(3,{a0:-170,a1:170,n:8,sub:4,from:-40,by:10,size:40,name:"\u05D8\u05D9\u05E4\u05D5\u05E1",unit:"\u05DE\u05F3 \u05DC\u05E9\u05E0\u05D9\u05D9\u05D4",ny:56}),s(4,{a0:-40,a1:40,n:2,sub:2,from:0,by:0,size:1,name:"",more(){e.fillStyle="#d9dcc8",e.strokeStyle="#d9dcc8",e.lineWidth=6,e.strokeRect(-120,96,240,50),ls(e,40),e.fillText("L",-170,-60),e.fillText("R",170,-60),ls(e,28),e.fillText("\u05E4\u05E0\u05D9\u05D9\u05D4",0,30)}}),s(6,{n:6,from:10,by:10,name:"\u05DC\u05D7\u05E5",unit:"\u05D0\u05D9\u05E0\u05E5\u05F3",bands:[[.55,.8,"#3f7d46"],[.9,1,"#a5281c"]]}),s(7,{n:5,from:0,by:10,name:"\u05E1\u05DC\u05F4\u05D3",unit:"\xD7100",bands:[[.4,.6,"#3f7d46"]]}),s(8,{n:4,from:0,by:40,size:62,name:"\u05DE\u05D9\u05DD",unit:"\xB0C",bands:[[.6,.78,"#3f7d46"],[.85,1,"#a5281c"]]}),s(9,{n:4,from:0,by:25,size:62,name:"\u05E9\u05DE\u05DF",unit:"",bands:[[.5,.8,"#3f7d46"]]}),s(10,{n:4,sub:2,from:0,by:25,size:62,name:"\u05D3\u05DC\u05E7",unit:"%"}),s(11,{a0:0,a1:360,n:12,full:1,skip:1,size:58,name:"",unit:""});{e.save(),e.translate(t*1.5,t*1.5),e.fillStyle="#101214",e.beginPath(),e.arc(0,0,254,0,7),e.fill(),e.strokeStyle=e.fillStyle=n;for(let o=0;o<72;o++){let l=o*5*Math.PI/180;e.save(),e.rotate(l),e.lineWidth=o%2?4:7,e.beginPath(),e.moveTo(0,-244),e.lineTo(0,o%2?-226:-212),e.stroke(),o%6===0&&(ls(e,o%18?46:66),e.fillText(["N","3","6","E","12","15","S","21","24","W","30","33"][o/6],0,-172)),e.restore()}e.restore()}["GUNS","SIGHT","PITOT","FUEL","LIGHTS","RADIO","PUMP","ROCKETS"].forEach((o,l)=>{e.fillStyle="#111",e.fillRect(1024+l%4*256,1536+Math.floor(l/4)*64,256,64),e.fillStyle="#d6d2bd",ls(e,44),e.fillText(o,1152+l%4*256,1570+Math.floor(l/4)*64)}),["THROTTLE","ELECTRIC"].forEach((o,l)=>{let u=1024+l*512;e.fillStyle="#16171a",e.fillRect(u,1664,512,128),e.strokeStyle="#8d897d",e.lineWidth=5,e.strokeRect(u+12,1676,488,104),e.fillStyle="#d6d2bd",ls(e,62),e.fillText(o,u+256,1732)});let r=new Si(i);return r.flipY=!1,r.colorSpace=un,r.anisotropy=8,r},cr=(i,e,t,n={})=>{let s=Object.assign(document.createElement("canvas"),{width:t,height:Math.round(t*e/i)}),r=s.getContext("2d"),o=new Si(s);o.colorSpace=un,o.anisotropy=8;let l=new ht(new xn(i,e),new ln({transparent:!0,depthTest:n.test??!1,depthWrite:!1,uniforms:{t:{value:o},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float a; varying vec2 u; void main(){ vec4 c=texture2D(t,u); c.rgb=mix(c.rgb*12.92,1.055*pow(c.rgb,vec3(.41667))-.055,step(.0031308,c.rgb)); gl_FragColor=vec4(c.rgb,c.a*a); }"})),u="";return l.draw=(h,d)=>{h=String(h),h!==u&&(u=h,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,s.width,s.height),r.direction="rtl",r.textAlign="center",r.textBaseline="middle",d(r,s.width,s.height),o.needsUpdate=!0)},l.cv=s,l},al={p51:{in:"#5d6a3c",out:"#aeb2ae"},spit:{in:"#6d7f68",out:"#54452f"},f6f:{in:"#4d5b3a",out:"#22344a"}};async function Vh(i,e){let t=new Pn;t.matrixAutoUpdate=!1,i.add(t);let n=iv(),s=nn?1024:2048,r=new Sn(s,s,{depthBuffer:!0,format:Vr,type:Nn});r.depthTexture=new ci(s,s,Vn),r.depthTexture.compareFunction=$r,r.depthTexture.magFilter=r.depthTexture.minFilter=bn;let o={uM:{value:new yt},uSh:{value:r.depthTexture},uShM:{value:new yt},uF:{value:n},uN:{value:Array.from({length:12},()=>new Rt)},uAtt:{value:new Rt},uIn:{value:new It(al.p51.in)},uOut:{value:new It(al.p51.out)},uFlash:{value:0},uWarn:{value:new Rt}},l="varying vec3 vN,vL; varying vec2 vU; varying vec4 vM; varying float vA;",u="vec4 l=modelMatrix*vec4(position,1.); vL=l.xyz; vP=(uM*l).xyz; vN=mat3(uM)*mat3(modelMatrix)*nor.xyz; vU=uv; vM=mat; vA=nor.w;",h=`vec3 n=normalize(gl_FrontFacing?vN:-vN); float k=floor(vM.a*255.+.5); vec3 t=vM.rgb*vM.rgb; float ro=.6; vec3 f0=vec3(.035); float g1=ns(vL*17.), g2=ns(vL*90.), g3=${nn?"fract(sin(dot(floor(vL.xy*420.),vec2(12.9,78.2)))*43758.5)*.4+.3":"ns(vL*420.)"};
    if(k==5.) { t=uIn*(.86+.24*g1); ro=.62; } if(k==7.) { t=uOut*(.8+.24*g1); ro=.5; }
    if(k==0.||k==5.||k==7.){ float w=smoothstep(.70,.86,g2*.55+g1*.5)*.75; t=mix(t,vec3(.34,.34,.32),w); ro=mix(ro,.36,w); f0=mix(f0,vec3(.4),w); t*=.93+.12*g3; }
    if(k==1.){ ${nn?"n=normalize(n+(vec3(g2,g3,g1)-.5)*.2);":"n=normalize(n+(vec3(ns(vL*900.),ns(vL*900.+7.),ns(vL*900.+13.))-.5)*.35);"} t*=.85+.4*g2; ro=.55; f0=vec3(.04); } if(k==2.){ f0=t*.85; t*=.25; ro=.30+.2*g2; } if(k==3.){ t*=.7+.55*g1*g2+.2*g3; ro=.5+.2*g1; }
    vec3 em=vec3(0.); if(k==6.){ float on=vM.r>vM.g?uWarn.x:uWarn.y; em=t*on*4.; ro=.15; }
    vec4 q=uShM*vec4(vL,1.); vec3 s=q.xyz*.5+.5; float nl=dot(n,uSun), sh=1.; if(s.x>.001&&s.x<.999&&s.y>.001&&s.y<.999&&s.z<1.){ float b=.0016+.0022*(1.-clamp(nl,0.,1.)), e=${(1.1/(nn?1024:2048)).toFixed(6)}; sh=(texture(uSh,vec3(s.xy+vec2(-e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(-e,e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,e),s.z-b)))*.25; }
    if(k==4.){ vec2 u2=vU; vec2 cell=floor(vU*4.); float id=cell.y*4.+cell.x; vec2 p=(fract(vU*4.)*2.-1.)*vec2(1.,-1.); float r=length(p); vec3 lum=vec3(.86,.88,.72);
      if(cell.y<2.5){ if(id==5.){ float a=-uN[5].x, cs=cos(a), sn=sin(a); vec2 w=mat2(cs,sn,-sn,cs)*p; u2=(cell+(w*vec2(1.,-1.)*.5+.5))*.25; } t=textureGrad(uF,u2,dFdx(vU),dFdy(vU)).rgb;
        if(id==2.){ float cs=cos(uAtt.y), sn=sin(uAtt.y); vec2 w=mat2(cs,-sn,sn,cs)*p; float y=w.y+uAtt.x*.95; float aa=fwidth(y); t=mix(vec3(.13,.075,.035),vec3(.10,.24,.42),smoothstep(-aa,aa,y)); t=mix(t,lum,smoothstep(.016+aa,.016,abs(y))); for(int i=-2;i<3;i++) if(i!=0) t=mix(t,lum,smoothstep(.01+aa,.01,abs(y-float(i)*.22))*step(abs(w.x),.24)); t=mix(t,vec3(1.,.72,.1),smoothstep(.03,.02,abs(p.y))*step(.12,abs(p.x))*step(abs(p.x),.55)); t=mix(t,vec3(1.,.72,.1),smoothstep(.055,.045,r)); t*=smoothstep(1.,.93,r); }
        else { vec2 N; for(int i=0;i<12;i++) if(float(i)==id) N=uN[i]; float aa=fwidth(p.x)*1.2; if(id==5.){ t=mix(t,vec3(1.,.72,.1),smoothstep(.03+aa,.03,abs(p.x))*step(.35,p.y)); } else { vec2 d=vec2(sin(N.x),cos(N.x)); float al2=dot(p,d), w=abs(dot(p,vec2(d.y,-d.x))); float wd=mix(.055,.014,clamp(al2/.86,0.,1.)); if(id==1.||id==11.){ vec2 e=vec2(sin(N.y),cos(N.y)); float a2=dot(p,e), w2=abs(dot(p,vec2(e.y,-e.x))); t=mix(t,lum,smoothstep(.07+aa,.07,w2)*step(0.,a2)*step(a2,.5)); } float nd=smoothstep(wd+aa,wd,w)*step(-.2,al2)*step(al2,.88); t*=1.-.5*smoothstep(wd*2.+.05,wd,abs(dot(p-vec2(.03,-.04),vec2(d.y,-d.x))))*step(-.2,al2)*step(al2,.88); t=mix(t,lum,nd); t=mix(t,vec3(.02),smoothstep(.095+aa,.095,r)); if(id==4.){ vec2 bq=p-vec2(N.y,-.47+N.y*N.y*.3); t=mix(t,vec3(.03),smoothstep(.09,.08,length(bq))); t+=.3*smoothstep(.04,.0,length(bq-vec2(-.02,.03))); } } }
        em=t*.10; ro=.06; f0=vec3(.05); t*=.8; } else { t=texture2D(uF,vU).rgb; ro=.5; } }
    c=lit(vP,n,t,ro,f0*(k==4.?1.:vA*vA),vA*.72,sh*smoothstep(-.02,.12,nl))+em+t*vec3(1.,.62,.25)*uFlash*smoothstep(.2,-.9,vL.z)*max(0.,n.y*.5+.6)*1.6; c=mix(c,vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.08,1.,.86),smoothstep(-.34,-.75,vL.y)*(k==5.?.25:.8));`,d=Nt(l,u,h,{side:kt,prec:`precision highp sampler2DShadow; uniform sampler2DShadow uSh;
`,vdef:"attribute vec4 nor,mat; uniform mat4 uM;",def:"uniform sampler2D uF; uniform mat4 uShM; uniform vec2 uN[12]; uniform vec2 uAtt,uWarn; uniform vec3 uIn,uOut; uniform float uFlash;",u:o}),c=I=>{let Y=new ht(Gi(I),d);return Y.frustumCulled=!1,Y.visible=!0,Y.renderOrder=-20,i.add(Y),Y},a=c("cab"),v={p51:c("cab_p51"),spit:c("cab_spit"),f6f:c("cab_f6f")},x={a:c("cab_stick"),b:c("cab_spade")},S=c("cab_lever");S.position.set(-.327,-.56,-.36);for(let I in x)x[I].position.set(0,-.93,-.3);let g=new ln({side:kt,uniforms:{m:o.uShM},vertexShader:"uniform mat4 m; void main(){ gl_Position=m*modelMatrix*vec4(position,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),p=new li,M=[a,v.p51,v.spit,v.f6f,x.a,x.b,S].map(I=>{let Y=new ht(I.geometry,g);return Y.frustumCulled=!1,Y.matrixAutoUpdate=!1,p.add(Y),[I,Y]}),_=new nr(-1.05,1.05,1.05,-1.05,.1,4),m=Q(),y=new wt,w=new bs,f=new Bt;{let I=[-.13,-.262,-1.06],Y=[.13,-.262,-1.06],K=[.13,.165,-.66],V=[-.13,.165,-.66],ve=[-.372,-.36,-.5],Oe=[.372,-.36,-.5],rt=[-.2,.2,-.5],xe=[.2,.2,-.5],D=[[I,Y,K],[I,K,V],[ve,I,V],[ve,V,rt],[Y,Oe,xe],[Y,xe,K]];f.setAttribute("position",new dt(D.flat(2),3)),f.computeVertexNormals()}let T=Array.from({length:6},()=>new Zt(0,0,0,0)),R=new ht(f,Nt("varying vec3 vN,vL;","vL=position; vP=(uM*vec4(position,1.)).xyz; vN=mat3(uM)*normal;","vec3 v=normalize(vP), n=normalize(vN); if(dot(n,v)>0.) n=-n; float s=max(dot(v,uSun),0.); float f=.02+.4*pow(1.-abs(dot(n,v)),4.); float scr=smoothstep(.80,.98,ns(vL*vec3(240.,14.,14.)))*pow(s,3.)*.5+pow(s,24.)*.10*(.6+.8*ns(vL*60.)); c=sky(reflect(v,n))*f+SC*scr*.5; al=f*.5+scr*.10; for(int i=0;i<6;i++){ vec4 h=uH[i]; if(h.w<.5) continue; vec2 q=(vL-h.xyz).xy*vec2(1.,1.35); float r=length(q), a=atan(q.y,q.x); float ray=pow(abs(sin(a*4.5+h.w*7.+sin(r*90.+h.w)*.10)),26.)*smoothstep(.075,.01,r)+pow(abs(sin(a*7.+h.w*3.)),40.)*smoothstep(.045,.01,r); float ring=smoothstep(.0016,.0,abs(r-.020-.004*sin(a*5.+h.w)))*.7; float hole=smoothstep(.0085,.0065,r), rim=smoothstep(.016,.008,r); float k=clamp(ray*.5+ring+rim*.8,0.,1.); c=mix(c,vec3(.75,.85,.95)*(.5+s),k); al=max(al,k*.75); c=mix(c,vec3(.02),hole); al=mix(al,.35,hole); }",{side:kt,blend:Ln,vdef:"uniform mat4 uM;",def:"uniform vec4 uH[6];",u:{uM:o.uM,uH:{value:T}},end:qi}));R.frustumCulled=!1,R.renderOrder=8,i.add(R);let E=0,B={uM:o.uM,uI:{value:new yt},uOn:{value:1},uHit:{value:0}},U=new ht(new xn(.118,.135),Nt("varying vec3 vL; varying vec2 vU;","vL=(modelMatrix*vec4(position,1.)).xyz; vP=(uM*vec4(vL,1.)).xyz; vU=uv;","vec3 e=(uI*vec4(cameraPosition,1.)).xyz, d=normalize(vL-e); vec2 q=d.xy/-d.z; float r=length(q), w=fwidth(q.x)*.9+.0004; float a=atan(q.y,q.x); float k=smoothstep(w,0.,abs(r-.052))*step(.18,abs(sin(a*2.)))+smoothstep(w*1.9+.0008,w*.6,r)+smoothstep(w,0.,abs(q.y))*step(.058,abs(q.x))*step(abs(q.x),.074)+smoothstep(w,0.,abs(q.x))*step(-.074,q.y)*step(q.y,-.058); vec3 am=mix(vec3(3.4,1.35,.18),vec3(4.,.25,.1),uHit); vec2 b=abs(vU-.5)*2.; float edge=smoothstep(.93,1.,max(b.x,b.y)); c=am*k*1.5+am*exp(-r*r*520.)*.03+vec3(.5,.6,.62)*edge*.5+sky(vec3(d.x,abs(d.y),d.z))*.03; al=clamp(k,0.,1.)*.5+edge*.35+.05;",{side:kt,blend:Ln,vdef:"uniform mat4 uM;",def:"uniform mat4 uI; uniform float uHit;",u:B,end:qi}));U.position.set(0,-.083,-.655),U.rotation.x=-.6,U.frustumCulled=!1,U.renderOrder=9,i.add(U);let O=[-1,1].map(I=>{let Y=cr(.152,.068,640,{test:!0});return Y.position.set(I*.205,-.2025,-.6495),Y.rotation.set(-.12,-I*.22,0,"YXZ"),Y.renderOrder=3,t.add(Y),Y}),H="p51",Z=new yt,re={u:o,cab:a,fr:v,stick:x,lever:S,words:O,glass:R,sight:B,G:t,get kind(){return H},dress(I){H=I;for(let Y in v)v[Y].visible=Y===I;x.a.visible=I!=="spit",x.b.visible=I==="spit",o.uIn.value.set(al[I].in),o.uOut.value.set(al[I].out)},hole(){let I=T[E++%6],Y=Math.random(),K=(Math.random()-.5)*.22;I.set(K,pt(-.24,.14,Y),pt(-1.06,-.66,Y),1+Math.random()*5)},whole(){for(let I of T)I.w=0;E=0},pose(I,Y,K,V,ve){o.uM.value.copy(I),B.uI.value.copy(I).invert(),t.matrix.copy(I),t.matrixWorldNeedsUpdate=!0;for(let Oe in x)x[Oe].rotation.set(V*.24,0,-K*.3);S.rotation.x=pt(.55,-.6,ve)},shade(I){y.copy(I).invert(),m.copy(Wi).applyQuaternion(y),_.position.copy(m).multiplyScalar(2).add(Q(0,-.35,-.25)),_.up.set(Math.abs(m.y)>.9?1:0,Math.abs(m.y)>.9?0:1,0),_.lookAt(0,-.35,-.25),_.updateMatrixWorld(!0),o.uShM.value.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse);for(let[V,ve]of M)ve.visible=V.visible,V.updateMatrixWorld(),ve.matrix.copy(V.matrixWorld),ve.matrixWorldNeedsUpdate=!0;let Y=e.getRenderTarget(),K=e.xr.enabled;e.xr.enabled=!1,e.setRenderTarget(r),e.clear(),e.render(p,w),e.setRenderTarget(Y),e.xr.enabled=K}};return re.dress("p51"),re}async function Gh(i){let e=await Fn("boom.webp",{srgb:!1,aniso:2}),t=nn||sn,n=160,s=hi(n,{a0:3,a1:3,tc:4}),r=new ht(s.g,Nt("varying vec2 vU; varying vec4 vC;","vec3 a=a0-uO,b=a1-uO, m=mix(a,b,position.y+.5), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=tc.w*(.020+length(m)*.0013); vP=m+s*position.x*w*2.+d*(position.y*w*.5); vU=position.xy*2.; vC=tc;","float x=abs(vU.x), y=vU.y*.5+.5; float core=smoothstep(.34,.06,x), glow=exp(-x*x*5.)*.35; float k=(core+glow)*smoothstep(0.,.35,y)*smoothstep(1.,.93,y)*smoothstep(5.,40.,length(vP)); c=mix(vC.rgb,vec3(1.,.95,.8),core*.65)*k*5.; al=k*.35;",{blend:Ln,vdef:"attribute vec3 a0,a1; attribute vec4 tc;",end:qi.replace("gl_FragColor.a","1.")}));r.frustumCulled=!1,r.renderOrder=7,i.add(r);let o=t?210:420,l=hi(o,{iP:4,iD:4,iC:4}),u=new ht(l.g,Nt("varying vec2 vU; varying vec4 vD,vC; varying vec3 vL;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,.001),f)), o=cross(f,r); float cs=cos(iD.y),sn=sin(iD.y); vec2 p=mat2(cs,sn,-sn,cs)*position.xy; vP=q+(r*p.x+o*p.y)*iP.w; vU=position.xy*2.; vD=iD; vC=iC; vL=vec3(dot(uSun,r*cs+o*sn),dot(uSun,-r*sn+o*cs),dot(uSun,f));",`float l=length(vU); if(l>1.4||(vD.w<1.5&&l>1.)) discard;
    if(vD.w>2.5){ float g=max(0.,exp(-l*l*4.5)-.011); float k=pow(g,7.); c=(vC.rgb*g*g*1.1+mix(vC.rgb,vec3(1.,.95,.8),.6)*k*7.)*vD.z; al=0.; } else if(vD.w>1.5){ float f=clamp(vD.x,0.,.999)*63., i=floor(f); vec2 u=vec2(vU.x,-vU.y)*.49+.5; vec4 a=texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+u)*.125), b=texture2D(uB,(vec2(mod(i+1.,8.),floor((i+1.)/8.+.001))+u)*.125), t=mix(a,b,f-i); if(t.a<.01) discard; float g=t.g; c=mix(vec3(.05,.042,.036),vec3(.16,.15,.14),smoothstep(.2,.9,vD.x))*(SC*pow(t.r,1.35)*.62+vec3(.36,.47,.66)*t.b*.8)+vec3(pow(g,1.5)*11.,pow(g,2.1)*6.4,pow(g,3.8)*3.); al=t.a*vD.z; c=air(c,vP); }
    else { float n=ns(vec3(vU*1.9+vD.y*7.,vD.x*2.+vD.y))*.62+ns(vec3(vU*4.7+vD.y*3.,vD.x*3.))*.38; if(vD.w>.5){ float y=l; al=smoothstep(.12,.8,(1.-l)*1.1+(n-.5)*1.5)*vD.z; vec3 h=mix(vec3(3.2,.42,.04),vec3(9.,4.6,1.3),smoothstep(.35,.95,al*(1.2-vD.x*.8))); c=h*al; al*=.55; c/=max(al,.01); }
      else { al=smoothstep(.10,.78,(1.-l)*1.15+(n-.5)*1.05)*vD.z; if(al<.008) discard; vec3 nn=normalize(vec3(vU*1.1+(n-.5)*1.3,sqrt(max(0.,1.-l*l))+.25)); float d=clamp(dot(nn,vL)*.6+.45,0.,1.); c=vC.rgb*(SC*d*.55+vec3(.36,.47,.66)*.8)+vec3(1.4,.4,.08)*vC.a*smoothstep(.45,.0,l)*n; } c=air(c,vP); }`,{blend:Ln,vdef:"attribute vec4 iP,iD,iC; uniform vec3 uSun;",def:"uniform sampler2D uB;",u:{uB:{value:e}},end:"gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(1.))*(vD.w>2.5?1.:gl_FragColor.a);"}));u.frustumCulled=!1,u.renderOrder=6,i.add(u);let h=[],d=t?70:140,c=new Kn,a=new wi(1,.06,.6).toNonIndexed();c.setAttribute("position",a.attributes.position),c.setAttribute("nor",a.attributes.normal);let v={};for(let L of["r0","r1","r2"])v[L]=new vn(new Float32Array(d*4),4),v[L].setUsage(qn),c.setAttribute(L,v[L]);c.instanceCount=0;let x=new ht(c,Nt("varying vec3 vN;","vec4 q=vec4(position,1.); vP=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); vN=vec3(dot(r0.xyz,nor),dot(r1.xyz,nor),dot(r2.xyz,nor));","c=air(lit(vP,normalize(vN),vec3(.07,.075,.07),.4,vec3(.25),1.,1.),vP);",{vdef:"attribute vec3 nor; attribute vec4 r0,r1,r2;"}));x.frustumCulled=!1,i.add(x);let S=Array.from({length:d},()=>({t:0,p:Q(),v:Q(),q:new wt,a:Q(),w:0,s:1,hot:0})),g=0,p=t?12:22,M=t?40:64,_=new Bt,m=new Yt(new Float32Array(p*M*2*3),3),y=new Yt(new Float32Array(p*M*2*3),3),w=new Yt(new Float32Array(p*M*2*4),4),f=new Yt(new Float32Array(p*M*2*3),3),T=[];for(let L=0;L<p;L++)for(let C=0;C+1<M;C++){let F=(L*M+C)*2;T.push(F,F+1,F+2,F+2,F+1,F+3)}for(let[L,C]of[["position",m],["dir",y],["rd",w],["rc",f]])C.setUsage(qn),_.setAttribute(L,C);_.setIndex(T);let R=new ht(_,Nt("varying vec4 vD; varying vec3 vC;","vec3 q=position-uO; vec3 s=cross(normalize(dir),-normalize(q)); s/=max(length(s),.12); vP=q+s*rd.x*rd.y; vD=rd; vC=rc;","float n=ns(vec3(vD.x*1.6,vD.w*.09,1.))*.6+ns(vec3(vD.x*3.7,vD.w*.23,5.))*.4; float e=1.-abs(vD.x); al=smoothstep(.02,.75,e+(n-.5)*.95)*vD.z*smoothstep(5.,45.,length(vP)); if(al<.006) discard; float d=clamp(.55-vD.x*.0+(n-.5)*.7,0.,1.); c=vC*(SC*d*.6+vec3(.36,.47,.66)*.75); c=air(c,vP);",{side:kt,blend:Ln,vdef:"attribute vec3 dir,rc; attribute vec4 rd;",end:qi}));R.frustumCulled=!1,R.renderOrder=5,i.add(R);let E=Array.from({length:p},()=>({on:!1,k:[],used:!1,age:0})),B=t?34:60,U=hi(B,{iS:4}),O={uV:{value:Q()},uK:{value:0}},H=new ht(U.g,Nt("varying vec2 vU; varying float vA;","vec3 o=mod(iS.xyz*90.-uO,90.)-45.; vec3 d=normalize(uV+vec3(0.,0.,.001)); float L=length(uV)*.028; vec3 s=normalize(cross(d,-normalize(o+d*.01))); vP=o+d*(position.y*L)+s*position.x*(.010+.0011*length(o)); vU=position.xy*2.; float r=length(o); vA=smoothstep(4.,11.,r)*smoothstep(44.,26.,r)*iS.w*uK;","al=vA*(1.-vU.x*vU.x)*(1.-abs(vU.y)); if(al<.004) discard; c=vec3(.95,.97,1.);",{blend:dn,vdef:"attribute vec4 iS; uniform vec3 uV; uniform float uK;",u:O}));for(let L=0;L<B;L++)U.iS.setXYZW(L,Math.random(),Math.random(),Math.random(),ie(.15,.5));U.g.instanceCount=B,H.frustumCulled=!1,H.renderOrder=4,i.add(H);let Z=[];{let L=[],C=[],F=[],ne=(Te,ae,we,$e,qe)=>{let Ke=Q().crossVectors(Q().subVectors(ae,Te),Q().subVectors(we,Te)).normalize();for(let tt of[Te,ae,we])L.push(tt.x,tt.y,tt.z),C.push(Ke.x,Ke.y,Ke.z),F.push(...$e)},G=(Te,ae)=>{let we=Te/18*6.2832,$e=Math.sin(ae*1.5)*3.7*(1-.05*Math.abs(Math.sin(we*18/2))*ae),qe=Math.cos(ae*1.5)*2.7+5.4;return Q(Math.cos(we)*$e,qe,Math.sin(we)*$e)};for(let Te=0;Te<18;Te++)for(let ae=0;ae<5;ae++){let we=Te%3?[.78,.76,.68]:[.66,.64,.56],$e=G(Te,ae/5+.02),qe=G(Te+1,ae/5+.02),Ke=G(Te,(ae+1)/5),tt=G(Te+1,(ae+1)/5);ne($e,qe,Ke,we),ne(qe,tt,Ke,we)}for(let Te=0;Te<18;Te+=2){let ae=G(Te,1),we=Q(-ae.z,0,ae.x).normalize().multiplyScalar(.018);ne(ae.clone().add(we),ae.clone().sub(we),Q(Te<18/2?.16:-.16,.55,0),[.6,.58,.5])}let fe=[[.21,.62,.15,0,0,0,.1],[.13,.15,.13,0,.44,0,0],[.08,.5,.09,-.12,-.52,.02,.12],[.08,.5,.09,.12,-.52,.05,-.1],[.07,.46,.07,-.23,.34,0,.35],[.07,.46,.07,.23,.34,0,-.35]];for(let[Te,ae,we,$e,qe,Ke,tt]of fe){let gt=new Lr(Te*.8,ae,3,8).rotateZ(tt).translate($e,qe,Ke).toNonIndexed(),X=gt.attributes.position;for(let Ct=0;Ct<X.count;Ct+=3)ne(...[0,1,2].map(ft=>Q(X.getX(Ct+ft),X.getY(Ct+ft),X.getZ(Ct+ft))),qe>.4&&Te>.1?[.12,.08,.05]:[.13,.13,.11])}let te=new Bt;te.setAttribute("position",new dt(L,3)),te.setAttribute("nor",new dt(C,3)),te.setAttribute("col",new dt(F,3));let de=Nt("varying vec3 vN,vC;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor; vC=col;","vec3 n=normalize(gl_FrontFacing?vN:-vN); c=lit(vP,n,vC,.8,vec3(.03),1.,1.); c+=vC*SC*max(0.,-dot(n,uSun))*.28; c=air(c,vP);",{side:kt,vdef:"attribute vec3 nor,col;"});for(let Te=0;Te<8;Te++){let ae=new ht(te,de);ae.visible=!1,ae.frustumCulled=!1,i.add(ae),Z.push({o:ae,t:0,p:Q(),v:Q(),s:0})}}let re=20,I=hi(re,{a0:3,a1:3}),Y=new ht(I.g,Nt("varying vec2 vU; varying float vD;","float t=pow(position.y+.5,1.8); vec3 a=a0-uO,b=a1-uO, m=mix(a,b,t), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=mix(1.6,17.,sqrt(t)); vP=m+s*position.x*w*2.; vU=vec2(position.x*2.,t); vD=dot(m-a,d);","float n=ns(vec3(vU.x*1.6,vD*.045-uT*3.,1.))*.6+ns(vec3(vU.x*3.7,vD*.13-uT*8.,5.))*.4; al=smoothstep(.05,.9,1.-abs(vU.x)+(n-.5)*.7)*smoothstep(0.,.03,vU.y)*pow(1.-vU.y,1.4)*.62*smoothstep(30.,260.,length(vP)); if(al<.006) discard; c=vec3(1.35,1.38,1.42)*(.8+.35*n); c=air(c,vP);",{blend:Ln,vdef:"attribute vec3 a0,a1;",end:qi}));Y.frustumCulled=!1,Y.renderOrder=3,i.add(Y);let K=0,V=new Jn,ve=Q(),Oe=Q(),rt=new wt,xe=new yt,D=0,$={begin(){D=0,K=0},vapour(L,C){K>=re||(I.a0.setXYZ(K,L.x,L.y,L.z),I.a1.setXYZ(K++,L.x-C.x*900,L.y-C.y*900+6,L.z-C.z*900))},flush(){I.g.instanceCount=K,Y.visible=K>0,I.a0.needsUpdate=I.a1.needsUpdate=!0,K=0},wind(L,C){O.uV.value.copy(L),O.uK.value=C},tracer(L,C,F,ne,W=1){D>=n||(s.a0.setXYZ(D,L.x-C.x*F,L.y-C.y*F,L.z-C.z*F),s.a1.setXYZ(D,L.x,L.y,L.z),s.tc.setXYZW(D++,ne[0],ne[1],ne[2],W))},puff(L,C,F,ne,W,G={}){h.length>=o-1&&h.shift(),h.push({p:L.clone(),v:C?C.clone():Q(),s0:F,s1:ne,life:W,t:0,a:G.a??.6,r:ie(0,6.28),k:G.kind||0,c:G.c||[.05,.047,.045],hot:G.hot||0,up:G.up||0,drag:G.drag??.8,fix:G.fix})},glow(L,C,F,ne=1,W=.07){$.puff(L,null,C,C*.6,W,{kind:3,c:F,a:ne})},chunk(L,C,F,ne=.4,W=18){for(let G=0;G<F;G++){let fe=S[g++%d];fe.t=ie(2,5),fe.p.copy(L),fe.v.copy(C).multiplyScalar(ie(.7,1)).add(ve.randomDirection().multiplyScalar(ie(.2,1)*W)),fe.a.randomDirection(),fe.w=ie(4,16),fe.s=ne*ie(.35,1.4),fe.hot=Math.random()<.2?1:0}},spark(L,C,F=3){for(let ne=0;ne<F;ne++)$.puff(L,ve.randomDirection().multiplyScalar(ie(8,26)).add(C),ie(.5,1),.15,ie(.1,.28),{kind:3,c:[1,.62,.2],a:.8,drag:2});$.glow(L,ie(2,3.4),[1,.72,.32],.9,.06),Math.random()<.5&&$.puff(L,C,.5,ie(2,3.4),.5,{c:[.16,.16,.16],a:.4})},boom(L,C,F=1){let ne=Oe.copy(C).multiplyScalar(.45).clone();$.puff(L,ne,17*F,30*F,2.6+F*.5,{kind:2,a:1,drag:.9}),$.puff(L,ne,11*F,20*F,1.8,{kind:2,a:1,drag:1}),$.L[$.L.length-1].p.add(ve.randomDirection().multiplyScalar(5*F)),$.glow(L,95*F,[1,.66,.32],1,.16),$.glow(L,34*F,[1,.9,.7],1,.11);for(let W=0;W<6*F;W++)$.puff(L,ve.randomDirection().multiplyScalar(ie(12,34)*F).add(ne),ie(2,4)*F,ie(8,15)*F,ie(2,4.2),{c:[.045,.042,.04],a:.7,hot:1,drag:1.3});for(let W=0;W<9*F;W++)$.puff(L,ve.randomDirection().multiplyScalar(ie(30,75)*F).add(ne),ie(.45,.95),.2,ie(.5,1.3),{kind:3,c:[1,.55,.15],a:.7,drag:1});$.chunk(L,C,Math.round(12*F),.9*F,34)},flak(L){$.puff(L,null,5,10,.5,{kind:1,a:.9}),$.glow(L,40,[1,.7,.4],.8,.09);for(let C=0;C<3;C++)$.puff(L,ve.randomDirection().multiplyScalar(7),6,ie(16,24),ie(5,8),{c:[.03,.03,.032],a:.8})},trail(L={}){let C=E.find(F=>!F.on);return C||(C=E.filter(F=>!F.used).sort((F,ne)=>ne.age-F.age)[0]),C?(Object.assign(C,{on:!0,used:!0,k:[],age:0,w0:L.w0??.7,w1:L.w1??9,life:L.life??9,a:L.a??.8,c:L.c||[.04,.038,.037],gap:L.gap??14,id:Math.random()*90,len:0}),C):null},lay(L,C,F=1){if(!L)return;let ne=L.k[0];(!ne||ne.p.distanceTo(C)>L.gap)&&(ne&&(L.len+=L.gap),L.k.unshift({p:C.clone(),t:0,s:L.len,a:F}),L.k.length>M-1&&L.k.pop()),L.tip=(L.tip||Q()).copy(C),L.now=F},drop(L){L&&(L.used=!1)},jump(L,C){let F=Z.find(ne=>ne.t<=0);F&&(F.t=45,F.p.copy(L),F.v.copy(C),F.s=0,F.a=ie(0,6))},clear(){for(let L of Z)L.t=0;h.length=0;for(let L of E)L.on=L.used=!1,L.k.length=0;for(let L of S)L.t=0},L:h,update(L,C,F){s.g.instanceCount=D,r.visible=D>0,s.a0.needsUpdate=s.a1.needsUpdate=s.tc.needsUpdate=!0;for(let G=h.length-1;G>=0;G--){let fe=h[G];if(fe.t+=L/fe.life,fe.t>=1){h.splice(G,1);continue}fe.v.multiplyScalar(Math.exp(-fe.drag*L)),fe.v.y+=fe.up*L,fe.p.addScaledVector(fe.v,L),fe.fix&&fe.p.add(fe.fix),fe.z=fe.p.distanceToSquared(C)}h.sort((G,fe)=>fe.z-G.z);let ne=0;for(let G of h){let fe=G.k===2?pt(G.s0,G.s1,G.t):pt(G.s0,G.s1,1-(1-G.t)**2.2),te=G.k===3?Ce((Math.sqrt(G.z)-fe*.9)/(fe*(G.life>.4?60:3)+1)):Ce((Math.sqrt(G.z)-fe*.15)/(fe*.6));l.iP.setXYZW(ne,G.p.x,G.p.y,G.p.z,fe),l.iD.setXYZW(ne,G.t,G.r,G.a*te*(G.k===2?Math.min(1,(1-G.t)*4):G.k===3?1-G.t:Math.min(1,G.t*9)*Math.min(1,(1-G.t)*1.6)),G.k),l.iC.setXYZW(ne++,G.c[0],G.c[1],G.c[2],G.hot*Math.max(0,1-G.t*3))}l.g.instanceCount=ne,u.visible=ne>0,l.iP.needsUpdate=l.iD.needsUpdate=l.iC.needsUpdate=!0,ne=0;for(let G of S){if(G.t<=0)continue;G.t-=L,G.v.y-=9.8*L,G.v.multiplyScalar(1-.35*L),G.p.addScaledVector(G.v,L),G.q.premultiply(rt.setFromAxisAngle(G.a,G.w*L)),G.hot&&Math.random()<.3&&$.puff(G.p,null,.7,2.4,.8,{a:.4}),xe.compose(ve.copy(G.p).sub(C),G.q,Oe.set(G.s,G.s,G.s));let fe=xe.elements;v.r0.setXYZW(ne,fe[0],fe[4],fe[8],fe[12]),v.r1.setXYZW(ne,fe[1],fe[5],fe[9],fe[13]),v.r2.setXYZW(ne++,fe[2],fe[6],fe[10],fe[14])}c.instanceCount=ne,x.visible=ne>0;for(let G in v)v[G].needsUpdate=!0;for(let G of Z){if(G.o.visible=G.t>0,G.t<=0)continue;G.t-=L;let fe=Ce((45-G.t-.9)/.9);G.v.y-=9.8*L,G.v.multiplyScalar(Math.exp(-L*pt(.25,1.7,fe))),G.p.addScaledVector(G.v,L),G.p.y<F(G.p.x,G.p.z)&&(G.t=0);let te=Math.sin(G.t*1.3+G.a)*.16,de=pt(.12,1,fe);G.o.position.copy(G.p).sub(C),G.o.rotation.set(te,G.a,te*.7),G.o.scale.set(de,1,de)}let W=!1;E.forEach((G,fe)=>{if(!G.on){if(G.shown){for(let de=0;de<M*2;de++)w.setXYZW(fe*M*2+de,0,0,0,0);G.shown=!1,W=!0}return}G.age+=L;for(let de of G.k)de.t+=L;for(;G.k.length&&G.k[G.k.length-1].t>G.life;)G.k.pop();if(!G.k.length&&!G.used){G.on=!1;return}W=G.shown=!0;let te=G.k.length;for(let de=0;de<M;de++){let Te=(fe*M+de)*2,ae=de===0&&G.used&&G.tip?{p:G.tip,t:0,s:G.len+(G.k[0]?G.k[0].p.distanceTo(G.tip):0),a:G.now}:G.k[Math.min(te-1,G.used?de-1:de)];if(!ae){w.setXYZW(Te,0,0,0,0),w.setXYZW(Te+1,0,0,0,0);continue}let we=G.k[Math.min(te-1,(G.used?de-1:de)+1)]||ae,$e=G.k[Math.max(0,(G.used?de-1:de)-1)]||ae;ve.copy($e.p).sub(we.p),ve.lengthSq()<.01&&ve.copy(ae.p).sub(we.p),ve.lengthSq()<.01&&ve.set(0,1,0);let qe=ae.t/G.life,Ke=pt(G.w0,G.w1,Math.sqrt(qe)),tt=de>=te?0:G.a*ae.a*Math.min(1,(1-qe)*1.5)*(de===te-1?0:1);for(let gt of[0,1])m.setXYZ(Te+gt,ae.p.x,ae.p.y,ae.p.z),y.setXYZ(Te+gt,ve.x,ve.y,ve.z),w.setXYZW(Te+gt,gt*2-1,Ke,tt,ae.s+G.id),f.setXYZ(Te+gt,G.c[0],G.c[1],G.c[2])}}),R.visible=E.some(G=>G.on),W&&(m.needsUpdate=y.needsUpdate=w.needsUpdate=f.needsUpdate=!0)}};return $}var sv=["engine","cabin","fire","gun","guntail","rocket","boom1","boom2","boom3"],rv=["start","bandits","six","kill1","kill2","kill3","wing","fighter","half","near","last","hurt","smoke","win","lose","down","again","rockets","t_start","t_half","t_near","t_last","t_hurt","t_loco","t_fuel","t_hit1","t_hit2","t_flak","t_win","t_lose","f_start","f_hit1","f_hit2","f_hit3","f_tank","f_run","p_start","p_hit1","p_hit2","p_stack","p_tank","p_last","p_win","s_start","s_half","s_near","s_last","s_big","s_land","s_hit1","s_hit2","s_win","s_lose"],av=[...sv,...rv.map(i=>"radio/"+i)].map(i=>[i,fetch(`assets/${i}.mp3`).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null)]),Ci,Wh=0,ea,ol,ll=[],qh=0,Xh=0,Uc,fi,We,$t,ta,Ps,Pi={},cl,Fc,Oc,Yh,ur,Zh=0,$h=null,Bc=0,Rs,Yi=(i,e,t,n,s=$t)=>{let r=We.createBufferSource(),o=We.createBiquadFilter(),l=We.createGain();return r.buffer=i,r.loop=!0,t&&(r.loopStart=e,r.loopEnd=t),o.type="lowpass",o.frequency.value=6e3,l.gain.value=n,r.connect(o).connect(l).connect(s),r.start(0,e),{s:r,g:l.gain,f:o.frequency,r:r.playbackRate,stop(){try{r.stop()}catch{}}}},hr=(i,e=30)=>{let t=We.createPanner();return t.panningModel="equalpower",t.distanceModel="inverse",t.refDistance=e,t.rolloffFactor=1,t.positionX.value=i.x,t.positionY.value=i.y,t.positionZ.value=i.z,t.connect($t),t},cs=(i,e,t=1,n=$t,s=0,r=0,o)=>{let l=Pi[i];if(!We||!l||Bc>26)return null;let u=We.createBufferSource(),h=We.createGain();if(u.buffer=l,u.playbackRate.value=t,h.gain.value=e,s){let d=We.createBiquadFilter();d.type="lowpass",d.frequency.value=s,u.connect(d).connect(h)}else u.connect(h);return h.connect(n),Bc++,u.onended=()=>{Bc--,h.disconnect()},u.start(0,r,o),u},Cs=(i,e=70,t=28,n=.3)=>{let s=We.currentTime,r=We.createOscillator(),o=We.createGain();r.frequency.setValueAtTime(e,s),r.frequency.exponentialRampToValueAtTime(t,s+n),o.gain.setValueAtTime(i,s),o.gain.exponentialRampToValueAtTime(.001,s+n),r.connect(o).connect($t),r.start(s),r.stop(s+n)},ei=(i,e,t,n,s,r="bandpass")=>{let o=We.currentTime,l=We.createBufferSource(),u=We.createBiquadFilter(),h=We.createGain();l.buffer=Ps,u.type=r,u.frequency.setValueAtTime(e,o),u.frequency.exponentialRampToValueAtTime(t,o+n),h.gain.setValueAtTime(s,o),h.gain.exponentialRampToValueAtTime(.001,o+n),l.connect(u).connect(h).connect(i),l.start(o,Math.random()*2),l.stop(o+n)},ov=()=>{let e=We.createBuffer(1,8192,We.sampleRate),t=e.getChannelData(0),n=0;for(let s=0;s<12;s++){let r=(s+ie(-.05,.05))/12*8192,o=[1,.72,.9,.68,.95,.75,1,.66,.86,.74,.93,.7][s];for(let l=0;l<8192*.3;l++){let u=l/682.6666666666666;t[Math.floor(r+l+8192)%8192]+=o*(Math.exp(-u*2.4)*Math.sin(u*5.6+Math.exp(-u*4)*2.5)+.3*Math.exp(-u*5)*(Math.random()*2-1))}}for(let s of t)n=Math.max(n,Math.abs(s));for(let s=0;s<8192;s++)t[s]/=n;return e},Be={get tap(){return{X:We,out:$t,end:We&&Be.last}},async start(){if(We)return We.resume();We=new AudioContext;let i=We.createDynamicsCompressor(),e=We.createDynamicsCompressor(),t=We.createGain();i.threshold.value=-12,i.ratio.value=2.5,i.attack.value=.012,i.release.value=.18,e.threshold.value=-5,e.knee.value=0,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,t.gain.value=.72,$t=We.createGain(),$t.gain.value=.9,$t.connect(i).connect(e).connect(t).connect(We.destination),Be.last=t;let n=(u,h,d,c=0)=>{let a=Math.floor(We.sampleRate*u),v=We.createBuffer(2,a,We.sampleRate),x=We.createConvolver(),S=We.createGain();for(let g of[0,1]){let p=v.getChannelData(g),M=0;for(let _=0;_<a;_++){let m=_/a;M+=(Math.random()*2-1-M)*(1-h*(.4+m*.6)),p[_]=_<c*We.sampleRate?0:M*(1-m)**3}}return x.buffer=v,S.gain.value=d,S.connect(x).connect($t),S};ea=n(.22,.35,.5),ol=n(2.6,.93,1.1,.05),ta=We.createGain(),ta.connect(e),Ps=We.createBuffer(1,We.sampleRate*3,We.sampleRate);let s=Ps.getChannelData(0);for(let u=0;u<s.length;u++)s[u]=Math.random()*2-1;Rs=We.createGain(),Rs.connect($t),Uc=Yi(Ps,0,0,0),Uc.f.value=90,fi=(u,h,d,c="sine",a=0,v=$t,x)=>{let S=We.currentTime+a,g=We.createOscillator(),p=We.createGain();g.type=c,g.frequency.setValueAtTime(u,S),x&&g.frequency.exponentialRampToValueAtTime(x,S+h),p.gain.setValueAtTime(1e-4,S),p.gain.linearRampToValueAtTime(d,S+.004),p.gain.exponentialRampToValueAtTime(1e-4,S+h),g.connect(p).connect(v),g.start(S),g.stop(S+h+.02)},Oc=Yi(Ps,0,0,0);let r=We.createWaveShaper(),o=new Float32Array(257);for(let u=0;u<257;u++)o[u]=Math.tanh((u/128-1)*1.8);r.curve=o;let l=We.createGain();l.gain.value=.55,r.connect(l).connect(Rs),cl=Yi(ov(),0,0,0,r);for(let[u,h]of av)h.then(d=>d&&We.decodeAudioData(d.slice(0)).then(c=>{Pi[u]=c,u==="cabin"&&(Fc=Yi(c,.1,9.1,0,Rs)),u==="engine"&&(Be.rec=Yi(c,.1,6.9,0,Rs)),u==="fire"&&(Yh=Yi(c,.1,6.1,0))},()=>{}))},ears(i,e){if(!We)return;let t=We.listener;t.forwardX?(t.forwardX.value=i.x,t.forwardY.value=i.y,t.forwardZ.value=i.z,t.upX.value=e.x,t.upY.value=e.y,t.upZ.value=e.z):t.setOrientation(i.x,i.y,i.z,e.x,e.y,e.z)},fly(i,e,t,n,s,r=1){if(!We)return;let o=We.currentTime,l=.12;if(cl.r.setTargetAtTime((1500+i*1500)/120*8192/We.sampleRate,o,l),cl.g.setTargetAtTime(r*(.055+e*.085),o,l),cl.f.setTargetAtTime(700+e*2600+i*700,o,l),Be.rec?.g.setTargetAtTime(r*(.055+e*.055),o,l),Be.rec?.f.setTargetAtTime(2500+e*5e3,o,l),Be.rec?.r.setTargetAtTime(.72+i*.42,o,l),Fc?.g.setTargetAtTime(r*.13,o,l),Fc?.r.setTargetAtTime(.8+i*.35,o,l),Oc.g.setTargetAtTime(r*Ce((t-60)/160)**1.6*.1+r*Ce(Math.abs(n)-1.5,0,5)*.03,o,.1),Oc.f.setTargetAtTime(420+t*9,o,.1),Yh?.g.setTargetAtTime(s*.22,o,.2),r===1&&Math.abs(n)>3.4&&o>Xh){Xh=o+ie(.35,1.1);let u=ie(95,210);fi(u,ie(.12,.3),.05,"sawtooth",0,ea,u*ie(.8,1.3))}},air(i,e){if(!We)return;let t=We.currentTime;if(Uc?.g.setTargetAtTime(i*1.5,t,.05),e&&t>qh){qh=t+.85;for(let n of[0,.16])fi(720,.1,.05,"square",n)}},others(i){if(!We||!Pi.engine)return;for(;ll.length<3;){let t=We.createPanner();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=38,t.rolloffFactor=1.25,t.connect($t);let n=Yi(Pi.engine,.1+ll.length*.4,6.9,0,t);ll.push({n:t,l:n})}let e=We.currentTime;ll.forEach(({n:t,l:n},s)=>{let r=i[s];if(n.g.setTargetAtTime(r?.75:0,e,.15),!r)return;let o=Math.hypot(r.p.x,r.p.y,r.p.z)||1;t.positionX.setTargetAtTime(r.p.x,e,.03),t.positionY.setTargetAtTime(r.p.y,e,.03),t.positionZ.setTargetAtTime(r.p.z,e,.03);let l=-(r.v.x*r.p.x+r.v.y*r.p.y+r.v.z*r.p.z)/o;n.r.setTargetAtTime((r.big?.82:1.15)*Ce(340/(340-Ce(l,-220,220)),.6,2.2),e,.06),n.f.setTargetAtTime(Ce(7e3-o*12,700,7e3),e,.1)})},guns(i){if(!(!We||!Pi.gun)){if(i&&!ur)ur=[[1.12,1],[1.27,.8],[.81,.9]].map(([e,t],n)=>{let s=We.createBiquadFilter();s.type="highshelf",s.frequency.value=2600,s.gain.value=n===2?0:11,s.connect($t);let r=Yi(Pi.gun,.0035,.4575,0,s);return r.g.setValueAtTime(t*.92,We.currentTime),r.r.value=e,r.f.value=n===2?1500:15e3,r}),cs("gun",.9,1,ea,0,0,.3),Cs(1.1,120,42,.16);else if(!i&&ur){for(let e of ur)e.g.setTargetAtTime(0,We.currentTime,.012),setTimeout(()=>e.stop(),120);ur=null,cs("guntail",1.3,1),cs("guntail",.7,.8,ol);for(let e=0;e<5;e++)fi(ie(2600,5200),.07,.022,"triangle",.08+e*ie(.03,.07),ea)}ur?Rs.gain.setTargetAtTime(.35,We.currentTime,.03):Rs.gain.setTargetAtTime(1,We.currentTime,.3)}},knock(){We&&(Cs(.85,130,48,.06),ei(ea,5200,1800,.03,.5))},bite(){We&&(fi(1500,.035,.13,"triangle",0,$t,700),ei($t,5200,2600,.03,.28))},down(){We&&(Cs(1.2,105,24,.7),fi(392,.5,.05,"triangle",.05),fi(587,.8,.05,"triangle",.16))},switch(i=!0){We&&(ei($t,i?4200:3e3,1500,.022,.5),fi(i?340:260,.045,.12,"square",.004,$t,120))},hover(){We&&ei($t,3e3,2200,.014,.13)},slow(){We&&(fi(150,1.1,.16,"sine",0,$t,38),ei($t,900,120,.9,.25,"lowpass"))},train(i,e=0){if(!We||!Ps)return;if(!Ci){let n=We.createPanner();n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=55,n.rolloffFactor=1.3,n.connect($t),Ci={n,l:Yi(Ps,0,0,0,n)},Ci.l.f.value=900}let t=We.currentTime;if(!i||Math.hypot(i.x,i.y,i.z)>1500)return void Ci.l.g.setTargetAtTime(0,t,.2);Ci.n.positionX.setTargetAtTime(i.x,t,.03),Ci.n.positionY.setTargetAtTime(i.y,t,.03),Ci.n.positionZ.setTargetAtTime(i.z,t,.03),t>Wh&&(Wh=t+Ce(3.2/Math.max(e,1),.16,1),Ci.l.g.cancelScheduledValues(t),Ci.l.g.setTargetAtTime(1.5,t,.012),Ci.l.g.setTargetAtTime(.22,t+.06,.05))},whistle(i){if(!We)return;let e=hr(i.clone().setLength(Math.min(i.length(),260)),120);for(let[t,n]of[[0,.5],[.75,1.5]])for(let s of[415,523,622])fi(s,n,.22,"triangle",t,e,s*.97),fi(s*2,n,.05,"sine",t,e,s*1.94)},steam(i){We&&ei(hr(i,90),5200,2400,1.8,1.1,"highpass")},hit(i){if(!We)return;let e=hr(i,90);ei(e,3400,1300,.07,.7)},clang(i=1){if(We){ei($t,2600,500,.16,.9*i),Cs(.8*i,160,60,.16);for(let e of[830,1270,2110]){let t=We.currentTime,n=We.createOscillator(),s=We.createGain();n.type="triangle",n.frequency.value=e*ie(.9,1.1),s.gain.setValueAtTime(.1*i,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(s).connect($t),n.start(t),n.stop(t+.3)}}},whizz(i){We&&ei(hr(i,6),2600,700,.16,.8)},rocket(){We&&(cs("rocket",1.9,.8),cs("rocket",.8,.6,ol),Cs(1.2,150,36,.35),ei($t,1800,260,.9,.7,"lowpass"),Cs(.7,90,34,.3))},boom(i,e=1){if(!We)return;let t=Math.hypot(i.x,i.y,i.z),n=Ce(9e3-t*6,700,9e3),s=hr(i,130*e);setTimeout(()=>{cs(t<500?"boom3":"boom1",1.9*e,ie(.72,.92),s,n),cs("boom2",1.5,ie(.9,1.15),s,n);let r=We.createGain();r.gain.value=Ce(1.1-t/1100,.15,1),r.connect(ol),cs("boom1",.8*e,ie(.6,.75),r),t<260&&ei(s,7e3,900,.12,1.6*e,"highpass"),t<450&&Cs((1-t/450)*1.2,62,22,.8)},Math.min(900,t/700*1e3))},pass(i){if(!We||!Pi.engine)return;let e=hr(i,45),t=We.createBufferSource(),n=We.createGain(),s=We.currentTime;t.buffer=Pi.engine,t.playbackRate.setValueAtTime(1.75,s),t.playbackRate.exponentialRampToValueAtTime(1.05,s+.8),n.gain.setValueAtTime(.01,s),n.gain.linearRampToValueAtTime(2.2,s+.3),n.gain.exponentialRampToValueAtTime(.001,s+1.7),t.connect(n).connect(e),t.start(s,.5),t.stop(s+1.8)},say(i,e){if(!We||!Pi["radio/"+i])return;let t=We.currentTime;if(t<Zh&&!e)return;try{e&&$h?.stop()}catch{}let n=Pi["radio/"+i],s=We.createBufferSource();s.buffer=n,s.connect(ta),ta.gain.value=1,ei(ta,2400,1900,.05,.35),s.start(t+.05),Zh=t+n.duration+1.2,$h=s,$t.gain.setTargetAtTime(.62,t,.05),$t.gain.setTargetAtTime(.9,t+n.duration,.2)},beep(i=880,e=.09,t=.16){if(!We)return;let n=We.currentTime,s=We.createOscillator(),r=We.createGain();s.frequency.value=i,r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(r).connect($t),s.start(n),s.stop(n+e)},quiet(){We?.suspend()},loud(){We?.resume()}};var Jh=Q(0,1,0),lv={loco:"loco",tiger:"tiger",box:"cars",fuel:"cars",flat:"cars",flak:"cars",gun:"cars"};async function na(i,e="train.bin",t=lv,n=["loco","tiger","gun"],s=24,r=0){await sl(e);let o={};await Promise.all([...new Set(Object.values(t))].map(async a=>{o[a]=await Fn(a+".webp")}));let l="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=dm; vS=0.;",u={},h=new yt,d=Q(1,1,1),c=Q();for(let a in t)u[a]=(n.includes(a)?["","_low"]:[""]).map(v=>{let x=Gi(a+v,!0),S={};for(let p of["r0","r1","r2","dm"])S[p]=new vn(new Float32Array(s*4),4),S[p].setUsage(qn),x.setAttribute(p,S[p]);x.instanceCount=0;let g=new ht(x,Nt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",l,rl(!1),{side:kt,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm;",def:"uniform sampler2D uA;",u:{uA:{value:o[t[a]]}}}));return g.frustumCulled=!1,g.renderOrder=-6,g.visible=!1,i.add(g),{g:x,t:S,m:g,n:0,N:s}});return{begin(){for(let a in u)for(let v of u[a])v.n=0},put(a,v,x,S,g={},p=1){c.copy(v).sub(S),d.set(p,p*(g.sy??1),p);let M=c.length()/p-r,_=u[a],m=_[M<(nn?230:480)?0:_.length-1];if(m.n>=m.N)return;h.compose(c,x,d);let y=h.elements,w=m.n++;m.t.r0.setXYZW(w,y[0],y[4],y[8],y[12]),m.t.r1.setXYZW(w,y[1],y[5],y[9],y[13]),m.t.r2.setXYZW(w,y[2],y[6],y[10],y[14]),m.t.dm.setXYZW(w,0,g.soot||0,g.flash||0,0)},end(){for(let a in u)for(let v of u[a])if(v.g.instanceCount=v.n,v.m.visible=v.n>0,v.n)for(let x in v.t)v.t[x].needsUpdate=!0}}}var Kh={loco:120,flak:30,box:38,fuel:22,flat:48},cv={L:"loco",F:"flak",B:"box",T:"fuel",P:"flat"},kc=6400;function Qh(i){let{G:e,me:t,fx:n,on:s,W:r,L:o,shake:l,after:u,shoot:h,fires:d}=i,c=Q(),a=Q(),v=Q(),x=Q(),S=new wt,g=new yt,p=null,M=null,_=[],m=null,y=!1,w=!1,f=0,T=0,R=0,E=0,B=()=>Z.cars,U=I=>I.state==="fly",O=I=>mt[I.k].len/2,H=I=>{let Y=O(I)*.62;p.spot(I.s+Y,c),p.spot(I.s-Y,a),I.p.copy(c).add(a).multiplyScalar(.5),I.fw.copy(c).sub(a).normalize(),g.lookAt(a.set(0,0,0),I.fw,Jh),I.q.setFromRotationMatrix(g),I.v>1&&I.q.multiply(S.setFromAxisAngle(a.set(0,0,1),Math.sin(e.t*3.1+I.i*1.7)*.006)),I.qi.copy(I.q).invert(),I.v2.copy(I.fw).multiplyScalar(I.v)},Z={cars:[],get R(){return p},get ready(){return!!p},wrecks:()=>_,equip(I,Y){p=I,M=Y},get stock(){return M},get head(){return Z.cars[0]},get tail(){return Z.cars[Z.cars.length-1]},dir(I){let Y=Z.cars.find(U)||Z.cars[0];return I.copy(Y.fw).setY(0).normalize()},start(I=!0){I&&(n.clear(),p.clean()),m&&n.drop(m),_=[],m=null,y=w=!1,f=0,E=0;let Y=[...o().cars].map(V=>cv[V]),K=p.end-kc;return Z.cars=Y.map((V,ve)=>{ve&&(K-=O({k:Y[ve-1]})+O({k:V})+.35);let Oe={k:V,i:ve,s:K,v:o().rail,car:!0,big:!0,p:Q(),v2:Q(),fw:Q(),q:new wt,qi:new wt,aimq:new wt,state:"fly",wound:0,flash:0,soot:0,gun:ie(2,4),burst:0,seed:ie(0,9),free:!1};return H(Oe),Oe}),e.togo=kc,Z.cars},nearest(I){let Y=null,K=1e9;for(let V of Z.cars)if(U(V)){let ve=V.p.distanceTo(I);ve<K&&(K=ve,Y=V)}return Y&&{f:Y,r:K}},dist(I,Y){c.copy(Y).sub(I.p).applyQuaternion(I.qi);let K=O(I);return c.z-=Ce(c.z,-K,K),c.y-=Ce(c.y,0,4*zt),c.length()},hurt(I,Y,K){U(I)&&(I.flash=.5,I.wound+=Y/(Kh[I.k]*o().tough),I.soot=Ce(I.wound*.8),I.wound>.45&&!I.burning&&(I.burning=!0,e.score+=100,I.k==="loco"&&Be.steam?.(c.copy(I.p).sub(t.p))),I.wound>=1&&Z.kill(I))},kill(I){if(!U(I))return;I.state="gone",I.burst=0,e.free||e.left--,e.kills++,e.down++,e.run=e.t-(e.lastKill??-99)<9?(e.run||1)+1:1,e.lastKill=e.t,e.score+={loco:2500,fuel:1e3,box:800,flat:1200,flak:1e3}[I.k]*Math.min(e.run,5),Be.down(),s.pulse(.9,160);let Y=I.p.distanceTo(t.p),K=a.copy(I.p).add(Q(0,3*zt,0)).clone(),V=I.v2.clone().multiplyScalar(.5),ve={fuel:4.4,box:3.6,loco:3.6,flat:2.6,flak:2.3}[I.k];if(Y<700&&(I.k==="fuel"||I.k==="loco"||!e.left&&!e.free)&&(e.slow=Math.max(e.slow||0,e.left||e.free?.55:1.6)),n.boom(K,V,ve),Be.boom(c.copy(K).sub(t.p),I.k==="flak"?1.1:1.7),l(K,520),p.hole(I.p,6+ve*2.4),d.push({p:I.p.clone(),t:70,n:0,k:I.k==="fuel"?1.8:1.1}),I.k==="fuel")for(let D=0;D<4;D++){let $=K.clone().addScaledVector(I.fw,ie(-15,15)).add(Q(ie(-8,8),ie(4,24),ie(-8,8)));u(.12+D*.13,()=>n.boom($,Q(0,9,0),ie(2,3.1)))}if(I.k==="box")for(let D=0;D<5;D++)u(.2+D*ie(.16,.3),()=>{let $=I.p.clone().add(Q(ie(-11,11),ie(3,17),ie(-11,11)));n.boom($,Q(0,8,0),ie(.8,1.5)),Be.boom(c.copy($).sub(t.p),.7),n.spark($,Q(0,20,0),8)});if(I.k==="loco")for(let D=0;D<16;D++)n.puff(K,Q(ie(-14,14),ie(12,34),ie(-14,14)),4,ie(22,40),ie(3,7),{c:[.62,.64,.66],a:.75,drag:1.1});let Oe=(D,$,L=0)=>{let C=Math.random()<.5?-1:1;_.push({k:D,p:I.p.clone().add(Q(0,L,0)),q:I.q.clone(),v:I.v2.clone().multiplyScalar(.8).add(Q(-I.fw.z,0,I.fw.x).multiplyScalar(C*ie(2,6))).add(Q(0,$,0)),ax:I.fw.clone(),w:C*ie(.8,2),rest:!1,h:(D==="gun"||D==="tiger"?.3:1.1)*zt,t:0})};Oe(I.k,I.k==="loco"?3.5:ie(8,14)),I.k==="flat"&&Oe("tiger",ie(11,17),1.6*zt),I.k==="flak"&&Oe("gun",ie(16,24),1.6*zt);let rt={fuel:.7,box:.5,loco:.25,flat:.15,flak:.2}[I.k];for(let D of Z.cars)if(U(D)&&Math.abs(D.i-I.i)<=1){let $=Math.min(rt*(D.k==="loco"?.4:1),I.k==="fuel"?1:.92-D.wound)*Kh[D.k]*o().tough;$>0&&u(.28,()=>Z.hurt(D,$,I.p))}let xe=Z.cars[I.i+1];xe&&(xe.free=!0),I.k==="loco"?(e.free||(e.stopped=!0),Z.halt=e.t,m&&(n.drop(m),m=null),s.shout(e.left||e.free?"\u05D4\u05E7\u05D8\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3! \u05D4\u05E8\u05DB\u05D1\u05EA \u05E0\u05E2\u05E6\u05E8\u05EA":"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!",2.4,"#ffd45e"),Be.say("t_loco",!0)):(s.shout(!e.left&&!e.free?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!":{fuel:"\u05DE\u05DB\u05DC\u05D9\u05EA \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D4!",box:"\u05E7\u05E8\u05D5\u05DF \u05EA\u05D7\u05DE\u05D5\u05E9\u05EA \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!",flat:"\u05D8\u05E0\u05E7 \u05D4\u05D5\u05E9\u05DE\u05D3!",flak:"\u05EA\u05D5\u05EA\u05D7 \u05E0\u05F4\u05DE \u05D4\u05D5\u05E9\u05DE\u05D3!"}[I.k]+(e.free?"":` \u05E0\u05E9\u05D0\u05E8\u05D5 ${e.left}`),1.9,"#ffd45e"),e.left===1&&!e.free?Be.say("t_last",!0):(e.left||e.free)&&Be.say(I.k==="fuel"?"t_fuel":I.k==="flak"?"t_flak":f++%2?"t_hit2":"t_hit1")),e.run>1&&(e.left||e.free)&&u(.7,()=>s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][e.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.2,"#ff8a4a"))},update(I,Y){R-=I;let K=Z.cars[0];for(let V of Z.cars){if(!U(V))continue;V.flash=Math.max(0,V.flash-I*5);let ve=Z.cars[V.i-1];V.i?!V.free&&U(ve)?(V.s=ve.s-O(ve)-O(V)-.35,V.v=ve.v):(V.v=Math.max(0,V.v-I*3.6),V.s+=V.v*I,V.v>2&&Math.random()<I*14&&n.puff(a.copy(V.p).add(Q(ie(-1.5,1.5),.3,ie(-3,3))),Q(ie(-3,3),ie(2,6),ie(-3,3)),.35,.1,.3,{kind:3,c:[1,.6,.2],a:.8})):(V.v+=Ce(o().rail-V.v,-I*4,I*1.5),V.s+=V.v*I),(V.v||V.dirty!==!1)&&(H(V),V.dirty=V.v>0),V.burning&&Math.random()<I*16&&(a.set(ie(-1,1)*zt,3.2*zt,ie(-4,4)*zt).applyQuaternion(V.q).add(V.p),n.puff(a,c.set(0,ie(3,6),0).addScaledVector(V.v2,.7),1.6,4.5,ie(.35,.6),{kind:1,a:1,drag:.3}),Math.random()<.4&&n.puff(a,c.set(1,6,0).addScaledVector(V.v2,.5),2,12,3.5,{a:.55})),V.k==="flak"&&re(V,I,Y)}if(K&&U(K)){if(a.set(0,5.2*zt,-9.9*zt).applyQuaternion(K.q).add(K.p),!m&&(m=n.trail({w0:3.6,w1:56,life:28,a:1,c:[.04,.04,.043],gap:13}),m))for(let V=30;V>0;V--){let ve=V*13/Math.max(K.v,5);p.spot(K.s+9.9*zt-V*13,c),c.y+=7*zt+ve*4.6,n.lay(m,c),m.k[0].t=ve}if(m){for(let V of m.k)V.p.y+=I*4.6,V.p.x+=I*.8;c.copy(a).y+=2+Math.sin(e.t*9)*.25,n.lay(m,c,.85+.15*Math.sin(e.t*9))}if((T-=I)<0){T=.22,n.puff(a,c.set(ie(-1,1),11,ie(-1,1)).addScaledVector(K.v2,.8),.9,ie(6,9),1.9,{c:[.16,.16,.165],a:.6,drag:1.2});for(let V of[-1,1])Math.random()<.5&&n.puff(a.set(V*1.9*zt,.9*zt,-8*zt).applyQuaternion(K.q).add(K.p),c.set(V*5,.8,0).applyQuaternion(K.q).addScaledVector(K.v2,.9),.5,3,.8,{c:[.7,.72,.74],a:.4,drag:1.6})}e.togo=Math.max(0,p.end-K.s)}if(e.mode==="fly"&&!e.closing&&!e.free&&(!y&&!e.stopped&&e.togo<kc/2&&(y=!0,Be.say("t_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05EA\u05D7\u05E0\u05D4",1.8)),!w&&!e.stopped&&e.togo<1300&&(w=!0,Be.say("t_near",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DB\u05DE\u05E2\u05D8 \u05D1\u05EA\u05D7\u05E0\u05D4!",2.2,"#ff9a7a"),Be.whistle?.(c.copy(K.p).sub(t.p))),!e.stopped&&e.togo<=5?(Be.say("t_lose",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D2\u05D9\u05E2\u05D4 \u05DC\u05EA\u05D7\u05E0\u05D4",3,"#ff9a7a"),i.finish(!1)):e.left<=0&&i.finish(!0)),Y&&R<0){for(let V of Z.cars)if(U(V)&&(c.copy(t.p).sub(V.p),c.y<22&&Math.hypot(c.x,c.z)<16)){R=9,e.score+=300,e.shake=Math.max(e.shake,.35),s.pulse(.8,180),s.shout("\u05DE\u05E2\u05D1\u05E8 \u05E0\u05DE\u05D5\u05DA! +300",1.2,"#7dffb0");break}}for(let V of _){if(V.t+=I,V.rest)continue;V.v.y-=9.8*1.3*I,V.p.addScaledVector(V.v,I),V.q.premultiply(S.setFromAxisAngle(V.ax,V.w*I));let ve=r.h(V.p.x,V.p.z)+V.h;V.p.y<ve?(V.p.y=ve,V.v.y<-5?(n.puff(V.p,Q(0,6,0),5,17,2.6,{c:[.24,.19,.14],a:.55}),V.v.y*=-.22,V.w*=.5):(V.v.y=0,V.w*=Math.exp(-I*5)),V.v.x*=Math.exp(-I*2.4),V.v.z*=Math.exp(-I*2.4),V.v.lengthSq()<.4&&V.t>2&&(V.rest=!0)):Math.random()<I*14&&n.puff(V.p,c.copy(V.v).multiplyScalar(.6),1.4,5,.5,{kind:1,a:.9})}},draw(I){if(p){if(p.begin(),M.begin(),Z.cars.length)for(let Y of Z.cars){if(!U(Y))continue;M.put(Y.k,Y.p,Y.q,I,Y,zt),Y.k==="flat"&&M.put("tiger",c.set(0,1.55*zt,0).applyQuaternion(Y.q).add(Y.p),Y.q,I,Y,zt),Y.k==="flak"&&M.put("gun",c.set(0,1.5*zt,0).applyQuaternion(Y.q).add(Y.p),Y.aimq,I,Y,zt);let K=Math.atan2(Y.fw.x,Y.fw.z);x.copy(Y.p),x.y-=.18,x.x+=1.6*zt,x.z-=1.15*zt,p.shadow(x,K,3.3*zt,O(Y)+.3,.62)}for(let Y of _)M.put(Y.k,Y.p,Y.q,I,{soot:1},zt)}},last(){M?.end()},hide(){M&&(M.begin(),M.end())}},re=(I,Y,K)=>{c.copy(t.p).sub(I.p);let V=c.length(),ve=Math.atan2(-c.x,-c.z);if(S.setFromAxisAngle(Jh,ve),I.aimq.slerp(S,qt(Y,3.2)),I.gun-=Y,I.flash>0&&(I.gun=Math.max(I.gun,1.6),I.burst=0),!K||e.calm>0||V>950||V<90||I.gun>0)return;if(!I.burst){if(e.guns>=(e.level>1?2:1)||e.rest>0)return;I.burst=Math.round(ie(8,13))}e.guns++,I.gun=.075,--I.burst<=0&&(I.burst=0,I.gun=ie(3,6),e.rest=[2.2,1.5,.8][e.level]);let Oe=I.burst%2?1:-1;if(v.set(Oe*.62,3.9+(I.burst%4>1?.4:0),-2.2).multiplyScalar(zt).applyQuaternion(I.aimq).add(I.p),h(v,I.v2,640,o().aim*1.5,.55,"flak"),I.burst===1&&V<800&&t.p.y-I.p.y>90){a.copy(t.p).addScaledVector(t.vel,1.1).add(x.randomDirection().multiplyScalar(75));let rt=a.clone();u(.8,()=>n.flak(rt))}};return Z}var jh=Q(0,1,0),ed=nn||sn,ul={jeep:{hp:5,v:17,pts:300,k:.8},truck:{hp:9,v:12,pts:400,k:1.25},scout:{hp:11,v:15,pts:500,k:1},half:{hp:13,v:11,pts:600,k:1.2},panz:{hp:22,v:7,pts:1e3,k:1.6},post:{hp:12,v:0,pts:700,k:1.3}},td=[["road",["jeep","jeep","jeep"]],["road",["scout","truck","truck","truck","half"]],["field",["panz","panz","panz"]],["road",["jeep","jeep"]],["road",["half","half","truck","truck"]],["stand",["post"]],["road",["panz","panz","panz","truck"]],["field",["half","panz","half"]],["road",["truck","truck","truck","truck"]],["stand",["post"]],["road",["jeep","scout","jeep"]]];function nd(i){let{G:e,me:t,fx:n,on:s,W:r,shake:o,after:l,shoot:u,fires:h}=i,d=Q(),c=Q(),a=Q(),v=Q(),x=new wt,S=new yt,g=null,p=null,M=null,_=[],m=[],y=0,w=2,f=0,T=0,R=10,E=[],B=D=>D[Math.floor(Math.random()*D.length)],U=D=>D.state==="fly",O=(D,$,L)=>{let C=D.path,F=C.length;if(F){let ne=C[F-1],W=Math.hypot($-ne.x,L-ne.z);if(W<.6)return;C.push({x:$,z:L,s:ne.s+W})}else C.push({x:$,z:L,s:0})},H=(D,$,L)=>{let C=g.e[$],F=C.p;for(let ne=0;ne<F.length;ne++){let W=F[L?F.length-1-ne:ne];O(D,W[0],W[1])}D.at=L?C.a:C.b,D.last=$},Z=D=>{let $=D.path,L=$[$.length-1],C=$[Math.max(0,$.length-2)],F=L.x-C.x,ne=L.z-C.z,W=Math.hypot(F,ne)||1,G=null,fe=-9;for(let te of g.at[D.at]){if(te===D.last)continue;let de=g.e[te],Te=de.b===D.at,ae=Te?de.p[de.p.length-2]:de.p[1],we=ae[0]-L.x,$e=ae[1]-L.z,qe=(we*F+$e*ne)/(Math.hypot(we,$e)||1)/W+ie(0,.9)-g.h[te]*.13;qe>fe&&(fe=qe,G=[te,Te])}if(!G){let te=g.e[D.last];G=[D.last,te.b===D.at]}H(D,...G)},re=(D,$,L)=>{let C=D.path,F=D.i||0;for(;F>0&&C[F].s>$;)F--;for(;F<C.length-2&&C[F+1].s<$;)F++;D.i=F;let ne=C[F],W=C[Math.min(C.length-1,F+1)],G=W.s>ne.s?Ce(($-ne.s)/(W.s-ne.s)):0;return L.x=pt(ne.x,W.x,G),L.z=pt(ne.z,W.z,G),L},I=(D,$)=>Math.hypot(D-t.p.x,$-t.p.z),Y=(D,$,L,C)=>{let F=null,ne=1e9;for(let W=0;W<26;W++){let G=B(D),[fe,te]=$(G),de=I(fe,te),Te=de<L?(L-de)*4:de>C?de-C:0;for(let ae of _)ae.men[0]&&(Te+=Math.max(0,330-Math.hypot(ae.men[0].p.x-fe,ae.men[0].p.z-te)));Te<ne&&(ne=Te,F=G)}return F},K=(D,$)=>{let[L,C]=td[y++%td.length],F={kind:L,v:0,s:0,men:[],t:0,gap:0,quick:0,seed:ie(0,9)};if(L==="road"){let ne=Y(g.long,G=>g.e[G].p[0],D,$);F.path=[],H(F,ne,Math.random()<.5),F.gap=C[0]==="jeep"?19:25;let W=C.length*F.gap+60;for(let G=0;G<40&&F.path[F.path.length-1].s<W;G++)Z(F);F.s=C.length*F.gap}else if(L==="field"){let ne=Y(g.f,W=>W,D,$);F.f=ne,F.len=Math.hypot(ne[2]-ne[0],ne[3]-ne[1]),F.way=1,F.s=ie(.1,.6)*F.len,F.fw=Q((ne[2]-ne[0])/F.len,0,(ne[3]-ne[1])/F.len)}else F.c=Y(g.s,ne=>ne,D,$);F.top=Math.min(...C.map(ne=>ul[ne].v)),C.forEach((ne,W)=>{let G={k:ne,i:W,g:F,car:!0,ground:!0,big:!1,p:Q(),v:Q(),v2:Q(),fw:Q(0,0,-1),q:new wt,qi:new wt,aimq:new wt,state:"fly",wound:0,flash:0,soot:0,off:0,gun:ie(1,5),burst:0,seed:ie(0,9)};F.men.push(G),e.foes.push(G)}),_.push(F),F.v=F.top;for(let ne of F.men)ve(ne,1)},V=(D,$)=>{let L=(mt[D.k].len||6)*.36;d.copy(D.p).addScaledVector(D.fw,L),d.y=r.h(d.x,d.z),c.copy(D.p).addScaledVector(D.fw,-L),c.y=r.h(c.x,c.z),D.p.y=(d.y+c.y)/2+.06+(M?.G.visible?.1:0),S.lookAt(a.set(0,0,0),v.copy(d).sub(c),jh),x.setFromRotationMatrix(S),D.q.slerp(x,$),D.g.v>2&&D.q.multiply(x.setFromAxisAngle(a.set(1,0,0),Math.sin(e.t*9+D.seed)*.012)),D.qi.copy(D.q).invert()},ve=(D,$)=>{let L=D.g;if(L.kind==="road"){let C=L.s-D.i*L.gap;re(L,C+2.5,d);let F=d.x,ne=d.z;re(L,C-2.5,d);let W=F-d.x,G=ne-d.z,fe=Math.hypot(W,G)||1;D.off=pt(D.off,1.9+(L.quick>0&&D.k==="jeep"?Math.sin(e.t*1.9+D.seed)*3.4:0),qt($,2));let te=(F+d.x)/2-G/fe*D.off,de=(ne+d.z)/2+W/fe*D.off;$<1&&$>0?(v.set(te-D.p.x,0,de-D.p.z),v.lengthSq()>1e-5&&D.fw.lerp(v.normalize(),qt($,8)).normalize()):D.fw.set(W/fe,0,G/fe),D.p.x=te,D.p.z=de}else if(L.kind==="field"){let C=(D.i-(L.men.length-1)/2)*19;D.p.set(L.f[0]+L.fw.x*L.s-L.fw.z*C,0,L.f[1]+L.fw.z*L.s+L.fw.x*C),D.fw.lerp(v.copy(L.fw).multiplyScalar(L.way),$>=1?1:qt($,.9)),D.fw.lengthSq()<.01&&D.fw.set(-L.fw.z,0,L.fw.x),D.fw.normalize()}else D.p.set(L.c[0],0,L.c[1]);D.v2.copy(D.fw).multiplyScalar(L.kind==="stand"?0:L.v),D.v.copy(D.v2),V(D,$>=1?1:qt($,7))},Oe={equip(D,$,L){g=D,p=$,M=L,g.at=g.n.map(()=>[]),g.e=g.e.map((C,F)=>{let ne=[];for(let W=2;W<C.length;W+=2)ne.push([C[W],C[W+1]]);return g.at[C[0]].push(F),g.at[C[1]].push(F),{a:C[0],b:C[1],p:ne}}),g.long=g.e.map((C,F)=>F).filter(C=>g.e[C].p.reduce((F,ne,W,G)=>W?F+Math.hypot(ne[0]-G[W-1][0],ne[1]-G[W-1][1]):0,0)>90&&g.h[C]<3)},get ready(){return!!g},get groups(){return _},get hulks(){return m},start(){_=[],m=[],y=0,T=0,R=10,w=2,f=6,E=[];for(let D=0;D<(ed?9:11);D++)K(D<4?420:800,D<4?900:2300);for(let D=0;D<4;D++){let $=Y(g.s,L=>L,900,2600);h.push({p:Q($[0],r.h($[0],$[1])+2,$[1]),t:1e9,n:ie(0,1),k:ie(.5,.9)})}},dist(D,$){d.copy($).sub(D.p).applyQuaternion(D.qi);let L=mt[D.k].len/2;return d.z-=Ce(d.z,-L,L),d.y-=Ce(d.y,0,3),d.length()},hurt(D,$){U(D)&&(D.flash=.5,D.wound+=$/ul[D.k].hp,D.soot=Ce(D.wound*.7),D.g.quick=7,D.wound>.5&&!D.burning&&(D.burning=!0),D.wound>=1&&Oe.kill(D))},kill(D){if(!U(D))return;let $=ul[D.k];D.state="gone",e.kills++,e.down++,e.run=e.t-(e.lastKill??-99)<6?(e.run||1)+1:1,e.lastKill=e.t,e.score+=$.pts*Math.min(e.run,8),Be.down(),s.pulse(.9,140);let L=D.p.distanceTo(t.p),C=D.p.clone().add(Q(0,2,0)),F=D.v2.clone().multiplyScalar(.5);if(n.boom(C,F,$.k*1.5),Be.boom(d.copy(C).sub(t.p),D.k==="panz"?1.6:1.2),o(C,260),M.hole(D.p,4+$.k*3),h.push({p:D.p.clone(),t:40,n:0,k:.34*$.k}),D.k==="truck"&&Math.random()<.6)for(let G=0;G<4;G++)l(.15+G*ie(.12,.25),()=>{let fe=D.p.clone().add(Q(ie(-5,5),ie(2,9),ie(-5,5)));n.boom(fe,Q(0,7,0),ie(.6,1.3)),Be.boom(d.copy(fe).sub(t.p),.7)});L<420&&(D.k==="panz"||e.run===3)&&(e.slow=Math.max(e.slow||0,.4));let ne=Math.random()<.5?-1:1,W=D.k==="panz"?ie(3,6):D.k==="post"?ie(12,18):ie(8,15);m.push({k:D.k,p:D.p.clone(),q:D.q.clone(),v:D.v2.clone().multiplyScalar(.9).add(Q(-D.fw.z,0,D.fw.x).multiplyScalar(ne*ie(1,5))).add(Q(0,W,0)),ax:Math.random()<.6?D.fw.clone():Q(-D.fw.z,0,D.fw.x),w:ne*ie(1.4,3.4)*(D.k==="panz"?.3:1),rest:!1,t:0}),m.length>(ed?12:20)&&m.shift();for(let G of D.g.men)U(G)&&G.p.distanceTo(D.p)<13&&l(.2,()=>Oe.hurt(G,ul[D.k].k*4)),G.g.quick=9;e.run>1?s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][e.run]||`${e.run} \u05D1\u05E8\u05E6\u05E3!`,1.1,"#ff8a4a"):e.kills>=R&&(s.shout(`${R} \u05DE\u05D8\u05E8\u05D5\u05EA!`,1.8,"#ffd45e"),R+=R<50?10:25),f<0&&(f=7,Be.say(D.k==="panz"?"f_tank":B(["f_hit1","f_hit2","f_hit3"])))},update(D,$){f-=D;for(let L=_.length-1;L>=0;L--){let C=_[L],F=C.men.filter(U);C.t+=D,C.quick-=D;let ne=F[0]||C.men[0],W=I(ne.p.x,ne.p.z);if(!F.length||W>3300&&C.t>10){for(let fe of C.men)U(fe)&&(fe.state="gone");_.splice(L,1),K(1100,2500);continue}W<460&&C.kind==="road"&&d.copy(ne.p).sub(t.p).dot(t.vel)>0&&(C.quick<0&&W<330&&f<0&&ne.k==="jeep"&&(f=9,Be.say("f_run")),C.quick=Math.max(C.quick,2));let G=C.top*(C.quick>0&&C.kind==="road"?1.5:1);if(C.v+=Ce(G-C.v,-6*D,4*D),C.kind==="road"){C.s+=C.v*D;for(let fe=0;fe<6&&C.path[C.path.length-1].s<C.s+40;fe++)Z(C);C.path.length>900&&C.path[400].s<C.s-200&&(C.path.splice(0,400),C.i=0)}else C.kind==="field"&&(C.s+=C.v*C.way*D,C.s>C.len&&(C.way=-1),C.s<0&&(C.way=1));for(let fe of F){fe.flash=Math.max(0,fe.flash-D*5),ve(fe,D);let te=fe.p.distanceToSquared(t.p)<81e4;if(te&&C.v>3&&C.kind!=="stand"&&Math.random()<D*(fe.k==="panz"||C.quick>0?7:3)&&n.puff(c.copy(fe.p).addScaledVector(fe.fw,-mt[fe.k].len*.45).add(Q(ie(-1,1),.5,ie(-1,1))),Q(ie(-1,1),1.6,ie(-1,1)),1.1,ie(5,8),ie(1.4,2.4),{c:[.34,.28,.2],a:.34,drag:1}),fe.burning&&Math.random()<D*12&&n.puff(c.copy(fe.p).add(Q(ie(-1,1),2.4,ie(-1,1))),d.set(0,5,0).addScaledVector(fe.v2,.6),1.1,3.4,.45,{kind:1,a:1,drag:.3}),fe.k==="post")xe(fe,D,$);else if(fe.k==="panz"&&(fe.gun-=D)<0&&C.kind==="field"&&(fe.gun=ie(4,9),d.set(0,3,-7.2).multiplyScalar(di).applyQuaternion(fe.q).add(fe.p),te||fe.p.distanceToSquared(t.p)<4e6)){n.boom(d.clone(),fe.fw.clone().multiplyScalar(14),.42),Be.boom(c.copy(d).sub(t.p),.5);let de=fe.p.clone().addScaledVector(fe.fw,ie(300,420)).add(Q(ie(-50,50),0,ie(-50,50)));l(.7,()=>rt(de,.8))}}}if((w-=D)<0){w=ie(1.2,4);let L=Y(g.s,C=>C,350,1500);rt(Q(L[0]+ie(-20,20),0,L[1]+ie(-20,20)),ie(.8,1.4))}for(let L of m){if(L.t+=D,L.rest)continue;L.v.y-=13*D,L.p.addScaledVector(L.v,D),L.q.premultiply(x.setFromAxisAngle(L.ax,L.w*D));let C=r.h(L.p.x,L.p.z)+.3;L.p.y<C?(L.p.y=C,L.v.y<-5?(n.puff(L.p,Q(0,5,0),3,11,2,{c:[.24,.19,.14],a:.5}),L.v.y*=-.25,L.w*=.5):(L.v.y=0,L.w*=Math.exp(-D*6)),L.v.x*=Math.exp(-D*2.4),L.v.z*=Math.exp(-D*2.4),L.v.lengthSq()<.4&&L.t>2&&(L.rest=!0)):Math.random()<D*14&&n.puff(L.p,d.copy(L.v).multiplyScalar(.6),1,3.6,.5,{kind:1,a:.9})}},draw(D,$){let L=(C,F,ne)=>{v.copy(C.p),v.y+=.12,v.x+=.9,v.z-=.65,M.shadow(v,Math.atan2(C.fw.x,C.fw.z),ne,F,.6)};for(let C of _)for(let F of C.men){if(!U(F))continue;let ne=F.p.distanceToSquared(D);ne>9e6||(F.k==="post"?$.put("gun",F.p,F.aimq,D,F,di):F.k==="panz"?$.put("tiger",F.p,F.q,D,F,di):p.put(F.k,F.p,F.q,D,F,di),ne<17e5&&L(F,mt[F.k].len/2+.3,(F.k==="panz"?2.4:1.7)*di))}for(let C of m)C.k==="post"?$.put("gun",C.p,C.q,D,{soot:1},di):C.k==="panz"?$.put("tiger",C.p,C.q,D,{soot:1},di):p.put(C.k,C.p,C.q,D,{soot:1},di)},begin(){p?.begin()},last(){p?.end()},hide(){_=[],m=[],p&&(p.begin(),p.end())}},rt=(D,$)=>{D.y=r.h(D.x,D.z)+1,n.boom(D,Q(0,6,0),$),Be.boom(d.copy(D).sub(t.p),.6*$),i.dirt(D,6,.7*$),M.hole(D,4*$)},xe=(D,$,L)=>{d.copy(t.p).sub(D.p);let C=d.length();if(x.setFromAxisAngle(jh,Math.atan2(-d.x,-d.z)),D.aimq.slerp(x,qt($,3)),D.gun-=$,!L||C>1300||C<70||D.gun>0)return;D.burst||(D.burst=Math.round(ie(7,13))),D.gun=.085,--D.burst<=0&&(D.burst=0,D.gun=ie(2.5,6));let F=D.burst%2?1:-1;a.set(F*.62,2.4+(D.burst%4>1?.4:0),-2.2).multiplyScalar(di).applyQuaternion(D.aimq).add(D.p),u(a,Q(),640,7,0,"flak")};return Oe}var Hc=Q(0,1,0);var tn={hall:{h:[27,21.6,62],hp:130,pts:1500,k:3.4,name:"\u05D0\u05D5\u05DC\u05DD \u05D4\u05E8\u05DB\u05D1\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!"},shop:{h:[24,27,42],hp:110,pts:1200,k:3.2,name:"\u05D1\u05D9\u05EA \u05DE\u05DC\u05D0\u05DB\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!"},main:{h:[23,40,24],hp:160,pts:1800,k:3.6,name:"\u05D4\u05D1\u05E0\u05D9\u05D9\u05DF \u05D4\u05E8\u05D0\u05E9\u05D9 \u05E7\u05E8\u05E1!"},brick:{h:[10.5,27,31],hp:100,pts:1e3,k:3,name:"\u05DE\u05E4\u05E2\u05DC \u05D4\u05DC\u05D1\u05E0\u05D9\u05DD \u05E7\u05E8\u05E1!"},cool:{h:[24,58,24],hp:130,pts:1500,k:3.4,name:"\u05DE\u05D2\u05D3\u05DC \u05E7\u05D9\u05E8\u05D5\u05E8 \u05E7\u05E8\u05E1!"},stack:{h:[4,74,4],hp:55,pts:900,k:1.8,name:"\u05D0\u05E8\u05D5\u05D1\u05D4 \u05E0\u05D5\u05E4\u05DC\u05EA!"},silo:{h:[13,21,13],hp:50,pts:1e3,k:4.6,fuel:!0,name:"\u05DE\u05DB\u05DC \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},ball:{h:[17,18,10.7],hp:55,pts:1200,k:4.8,fuel:!0,name:"\u05DE\u05DB\u05DC\u05D9 \u05D2\u05D6 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D5!"},still:{h:[8,30,24],hp:90,pts:1200,k:3.4,fuel:!0,name:"\u05D1\u05D9\u05EA \u05D4\u05D6\u05D9\u05E7\u05D5\u05E7 \u05E2\u05D5\u05DC\u05D4 \u05D1\u05D0\u05E9!"},acid:{h:[5.5,22,12],hp:55,pts:900,k:3,fuel:!0,name:"\u05DE\u05DB\u05DC\u05D9 \u05D4\u05D7\u05D5\u05DE\u05E6\u05D4 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D5!"},nest:{h:[3,5,3.6],hp:30,pts:900,k:1.7,gun:[0,5.6,-3.5],name:"\u05EA\u05D5\u05EA\u05D7 \u05E0\u05F4\u05DE \u05D4\u05D5\u05E9\u05DE\u05D3!"},tank:{h:[2.8,4,6],hp:22,pts:600,k:1.7,extra:!0,name:"\u05D8\u05E0\u05E7 \u05D4\u05D5\u05E9\u05DE\u05D3!"},des:{h:[7,12,70],up:[5,27,22,-4],hp:210,pts:3e3,k:3.6,ship:!0,gun:[0,12,12],name:"\u05DE\u05E9\u05D7\u05EA\u05EA \u05D8\u05D5\u05D1\u05E2\u05EA!"},bism:{h:[17,14,118],up:[11,46,42,0],hp:400,pts:6e3,k:5,ship:!0,gun:[0,24,-20],name:"\u05D0\u05D5\u05E0\u05D9\u05D9\u05EA \u05D4\u05DE\u05E2\u05E8\u05DB\u05D4 \u05D8\u05D5\u05D1\u05E2\u05EA!"},trans:{h:[11.6,20,61],hp:150,pts:2e3,k:3.8,ship:!0,name:"\u05D0\u05D5\u05E0\u05D9\u05D9\u05EA \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D8\u05D5\u05D1\u05E2\u05EA!"},land:{h:[8,9,23],hp:48,pts:900,k:2.4,ship:!0,name:"\u05E0\u05D7\u05EA\u05EA \u05D8\u05D5\u05D1\u05E2\u05EA!"},barge:{h:[8.6,9,30],hp:52,pts:1e3,k:2.8,ship:!0,name:"\u05D3\u05D5\u05D1\u05E8\u05EA \u05D8\u05E0\u05E7\u05D9\u05DD \u05D8\u05D5\u05D1\u05E2\u05EA!"}},id=1.35;for(let i of["hall","shop","main","brick","cool","stack","silo","ball","still","acid"])tn[i].h=tn[i].h.map(e=>e*id);for(let i in tn){let{h:e,up:t}=tn[i];mt[i]={car:!0,site:!0,len:e[2]*2,span:Math.hypot(...e),mid:[0,e[1]*.5,0],hits:[[0,e[1]/2,0,e[0],e[1]/2,e[2],"body"],...t?[[0,t[1]/2,t[3],t[0],t[1]/2,t[2],"body"]]:[]]}}function sd(i,e){let{G:t,me:n,fx:s,on:r,L:o,shake:l,after:u,shoot:h,fires:d}=i,c=Q(),a=Q(),v=Q(),x=Q(),S=new wt,g=y=>y.state==="fly",p=0,M=0,_={cars:[],wrecks:[],get head(){return _.cars.find(g)||_.cars[0]},dir:y=>y.copy(e.way),nearest(y){let w=null,f=1e9;for(let T of _.cars)if(g(T)){let R=T.p.distanceTo(y);R<f&&(f=R,w=T)}return w&&{f:w,r:f}},make(y,w={}){let f={k:y,car:!0,big:!0,site:!0,extra:tn[y].extra,p:Q(),v2:Q(),fw:Q(0,0,-1),q:new wt,qi:new wt,aimq:new wt,state:"fly",wound:0,flash:0,soot:0,gun:ie(2,5),burst:0,seed:ie(0,9),...w};return _.cars.push(f),f},dist(y,w){c.copy(w).sub(y.p).applyQuaternion(y.qi);let f=tn[y.k].h;return c.x-=Ce(c.x,-f[0],f[0]),c.z-=Ce(c.z,-f[2],f[2]),c.y-=Ce(c.y,0,f[1]),c.length()},hurt(y,w,f){if(g(y)){if(y.flash=.35,y.wound+=w/(tn[y.k].hp*o().tough),y.soot=Ce(y.wound*.75),w>8&&f&&y.wound<1){let T=f.clone();u(.1,()=>s.boom(T,Q(0,6,0),.8)),(y.burns||=[]).push(T.clone().sub(y.p).applyQuaternion(y.qi)),y.burns.length>4&&y.burns.shift()}y.wound>=1&&_.kill(y)}},kill(y){if(!g(y))return;let w=tn[y.k];y.state="gone",y.burst=0,y.extra?t.tanks=(t.tanks||0)+1:t.left--,t.kills++,t.down++,t.run=t.t-(t.lastKill??-99)<9?(t.run||1)+1:1,t.lastKill=t.t,t.score+=w.pts*Math.min(t.run,5),Be.down(),r.pulse(.9,160);let f=y.p.clone().add(Q(0,w.h[1]*.45,0)),T=f.distanceTo(n.p);s.boom(f,Q(0,6,0),w.k),Be.boom(c.copy(f).sub(n.p),w.k>2.5?1.7:1.2),l(f,200+w.k*90),s.chunk(f,Q(0,16,0),14,2.4,34),T<900&&w.k>3&&t.left%3===0&&(t.slow=Math.max(t.slow||0,.5)),!t.left&&!y.extra&&(t.slow=1.6);let R=(E,B,U,O,H=1)=>{for(let Z=0;Z<E;Z++)u(U+Z*O,()=>{let re=Q(ie(-.8,.8)*w.h[0],ie(.1,H)*w.h[1],(Z/Math.max(1,E-1)*2-1)*w.h[2]*.85).applyQuaternion(y.q).add(y.p);s.boom(re,Q(0,7,0),B*ie(.8,1.25)),Be.boom(c.copy(re).sub(n.p),.8)})};if(w.fuel?R(5,2.3,.15,.14,1.8):w.h[2]>20&&R(w.ship?5:4,w.ship?1.9:1.7,.2,.24,.7),e.wreck(y,w,_),w.fuel){for(let E of _.cars)if(g(E)&&E!==y){let B=_.dist(E,y.p);B<42&&u(.45+B*.008,()=>_.hurt(E,tn[E.k].hp*o().tough*(tn[E.k].fuel?1:.45),null))}}r.shout(!t.left&&!y.extra?e.all:w.name+(y.extra?"":` \u05E0\u05E9\u05D0\u05E8\u05D5 ${t.left}`),1.9,"#ffd45e"),t.left===1&&!y.extra?Be.say(e.key+"_last",!0):t.left&&Be.say(e.talk(y,p++)),t.run>1&&t.left&&u(.7,()=>r.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][t.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.2,"#ff8a4a"))},update(y,w){M-=y;for(let f of _.cars)if(g(f)){if(f.flash=Math.max(0,f.flash-y*5),e.move?.(f,y),f.burns)for(let T of f.burns)Math.random()<y*7&&(a.copy(T).applyQuaternion(f.q).add(f.p),s.puff(a,c.set(1,7,0).addScaledVector(f.v2,.6),2.2,7,ie(.4,.7),{kind:1,a:1,drag:.3}),Math.random()<.3&&s.puff(a,c.set(2,9,0),3,17,3.5,{a:.55}));tn[f.k].gun&&m(f,y,w)}if(e.live?.(y,w,_),t.mode==="fly"&&!t.closing&&t.left<=0&&i.finish(!0),w&&M<0){for(let f of _.cars)if(g(f)&&tn[f.k].h[2]>18&&_.dist(f,n.p)<13){M=9,t.score+=300,t.shake=Math.max(t.shake,.35),r.pulse(.8,180),r.shout("\u05DE\u05E2\u05D1\u05E8 \u05E0\u05DE\u05D5\u05DA! +300",1.2,"#7dffb0");break}}}};Object.defineProperties(_,Object.getOwnPropertyDescriptors(e.own));let m=(y,w,f)=>{c.copy(n.p).sub(y.p);let T=c.length();if(S.setFromAxisAngle(Hc,Math.atan2(-c.x,-c.z)),y.aimq.slerp(S,qt(w,3.2)),y.gun-=w,y.flash>0&&(y.gun=Math.max(y.gun,1.6),y.burst=0),!f||t.calm>0||T>1e3||T<90||y.gun>0)return;if(!y.burst){if(t.guns>=(t.level>1?2:1)||t.rest>0)return;y.burst=Math.round(ie(8,13))}t.guns++,y.gun=.075,--y.burst<=0&&(y.burst=0,y.gun=ie(3,6),t.rest=[2.2,1.5,.8][t.level]);let R=tn[y.k].gun;if(v.set(...R).applyQuaternion(tn[y.k].ship?y.q:y.aimq).add(y.p),v.x+=y.burst%2?1:-1,h(v,y.v2,640,o().aim*1.5,.55,"flak"),y.burst===1&&T<850&&n.p.y-y.p.y>80){let E=a.copy(n.p).addScaledVector(n.vel,1.1).add(x.randomDirection().multiplyScalar(75)).clone();u(.8,()=>s.flak(E))}};return _}var us=Q(-2250,0,6775),uv=[322,184],hv=[["hall",-205,78,1],["hall",-205,-22,1],["shop",-52,78,1],["shop",-52,-22,1],["main",60,78,0],["brick",58,-18,1],["brick",122,82,0],["cool",246,118,0],["cool",246,34,0],["stack",118,-14,0],["stack",118,-40,0],["stack",118,-66,0],["still",172,82,0],["acid",172,14,0],["silo",168,-58,0],["silo",218,-58,0],["silo",168,-112,0],["silo",218,-112,0],["ball",278,-84,1]],dv=[[-296,146],[60,-152],[296,160],[-130,-152],[286,-152],[4,150],[-296,-140]];function rd(i){let{G:e,me:t,fx:n,W:s,fires:r}=i,o=Q(),l=new wt,u=new wt,h=null,d=null,c=null,a=null,v=[],x,S=0,g=(p,M,_,m)=>{p.p.set(us.x+M,0,us.z+_);let[y,,w]=tn[p.k].h,f=m?w:y,T=m?y:w,R=1e9;for(let[E,B]of[[0,0],[-1,-1],[1,-1],[1,1],[-1,1]])R=Math.min(R,s.h(p.p.x+E*f,p.p.z+B*T));p.p.y=R,p.q.setFromAxisAngle(Hc,m*Math.PI/2+0),p.qi.copy(p.q).invert(),p.turned=m};return x=sd(i,{way:Q(1,0,.55).normalize(),key:"p",all:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E2\u05DC \u05D4\u05D5\u05E9\u05DE\u05D3!",talk:(p,M)=>p.k==="stack"?"p_stack":tn[p.k].fuel?"p_tank":p.k==="nest"?"t_flak":["p_hit1","p_hit2"][M%2],wreck(p,M){let _=p.p,m=p.k==="nest"||p.k==="tank";if(h.hole(_,8+M.k*5),x.wrecks.push({k:p.k,p:_.clone(),q:p.q.clone(),t:0,side:Math.random()<.5?1:-1,ax:Q(ie(-1,1),0,ie(-1,1)).normalize(),low:M.fuel?.16:.2,turned:p.turned}),r.length<8&&!m&&r.push({p:_.clone().add(Q(0,4,0)),t:80,n:0,k:M.fuel?1.7:1.2}),!m)for(let y=0;y<12;y++)i.after(.2+y*.13,()=>{let w=Q(ie(-1,1)*M.h[0],2,ie(-1,1)*M.h[2]).applyQuaternion(p.q).add(_);n.puff(w,Q(ie(-14,14),ie(4,12),ie(-14,14)),9,ie(28,46),ie(3,6),{c:[.42,.37,.31],a:.7,drag:1.1})})},live(p,M){for(let _ of x.wrecks){if(_.k==="stack"&&_.t<3.1&&_.t+p>=3.1){for(let m=0;m<9;m++){let y=Q(_.ax.z,0,-_.ax.x).multiplyScalar(-(m/8)*70).add(_.p);y.y=s.h(y.x,y.z)+2,n.puff(y,Q(ie(-9,9),ie(3,9),ie(-9,9)),6,ie(20,32),ie(3,5),{c:[.42,.36,.3],a:.7,drag:1.2})}Be.boom(o.copy(_.p).sub(t.p),1.1),i.shake(_.p,420)}_.t+=p}if(S-=p,S<0){S=.5;for(let _ of x.cars)_.state==="fly"&&(_.k==="stack"||_.k==="cool")&&n.puff(o.copy(_.p).add(Q(0,tn[_.k].h[1]+3,0)),Q(4,7,2),_.k==="cool"?24:5,_.k==="cool"?60:34,9,_.k==="cool"?{c:[.8,.82,.84],a:.32,drag:.05}:{c:[.1,.095,.09],a:.55,drag:.05})}},own:{get R(){return h},get ready(){return!!h},equip(p,M,_,m){h=p,d=M,c=_,a=fv(m,s,p)},start(){n.clear(),h.clean(),e.tanks=0,x.cars=[],x.wrecks=[];for(let[p,M,_,m]of hv)g(x.make(p),M,_,m);for(let[p,M]of dv.slice(0,[4,5,7][e.level]))g(x.make("nest"),p,M,0);for(let p=0;p<12;p++)g(x.make("tank"),-262+p*19,p%2?-92:-96,0);return e.togo=0,x.cars},get part(){let p=x.cars.filter(M=>!M.extra);return p.length?Math.round(p.filter(M=>M.state==="gone").length/p.length*100):0},show(p){a&&(a.visible=p)},begin(){},draw(p){if(!h)return;h.begin(),d.begin(),c.begin();let M=(_,m,y,w)=>_==="nest"?d.put("gun",m,w.aimq||y,p,w,2):_==="tank"?d.put("tiger",m,y,p,w,1.5):c.put(_,m,y,p,w,id);for(let _ of x.cars){if(_.state!=="fly")continue;M(_.k,_.p,_.q,_);let[m,y,w]=tn[_.k].h,f=_.turned;o.copy(_.p),o.y+=.7,o.x+=y*.42,o.z-=y*.3,h.shadow(o,0,(f?w:m)+y*.4,(f?m:w)+y*.28,.5)}for(let _ of x.wrecks){let m=Ce(_.t/2.4),y=m*m;if(_.k==="stack"){let w=Ce(_.t/3.1);u.setFromAxisAngle(_.ax,w*w*w*1.54).multiply(_.q),M(_.k,_.p,u,{soot:.8})}else _.k==="nest"||_.k==="tank"?(l.setFromAxisAngle(_.ax,m*.5),M(_.k,_.p,u.copy(l).multiply(_.q),{soot:1})):(l.setFromAxisAngle(_.ax,y*.07*_.side),o.copy(_.p),o.y-=y*1.5,M(_.k,o,u.copy(l).multiply(_.q),{soot:pt(.6,1,m),sy:pt(1,_.low,y)}))}},last(){d?.end(),c?.end()},hide(){a&&(a.visible=!1),d&&(d.begin(),d.end()),c&&(c.begin(),c.end())}}}),x}function fv(i,e,t){let n=new Pn,[s,r]=uv,o=60,l=36,u=[],h=[],d=[];for(let v=0;v<=l;v++)for(let x=0;x<=o;x++){let S=(x/o*2-1)*s,g=(v/l*2-1)*r;u.push(us.x+S,t.h(us.x+S,us.z+g)+.35,us.z+g),h.push(S,g)}for(let v=0;v<l;v++)for(let x=0;x<o;x++){let S=v*(o+1)+x;d.push(S,S+o+1,S+1,S+1,S+o+1,S+o+2)}let c=new Bt;c.setAttribute("position",new dt(u,3)),c.setAttribute("uv",new dt(h,2)),c.setIndex(d);let a=new ht(c,Nt("varying vec2 vU;","vP=position-uO; vU=uv;",`vec2 p=vU; float n=ns(vec3(p*.06,1.)), n2=ns(vec3(p*.5,3.)), n3=ns(vec3(p*2.1,5.)); vec3 t=mix(vec3(.20,.19,.17),vec3(.32,.305,.275),n*.6+n2*.4)*(.84+.3*n3); vec2 q=abs(fract(p/7.5)-.5); float fw=max(fwidth(p.x),fwidth(p.y)); t*=1.-.22*smoothstep(.47,.5,max(q.x,q.y))*smoothstep(1.4,.2,fw); float road=max(smoothstep(8.,7.,abs(p.y-28.)),max(smoothstep(6.5,5.5,abs(p.x-7.)),max(smoothstep(6.5,5.5,abs(p.x-143.)),smoothstep(6.5,5.5,abs(p.y+122.))))); t=mix(t,vec3(.085,.083,.08)*(.8+.4*n2),road*.85); { float a1=abs(fract(p.x/5.)-.5), ln=smoothstep(.06,.02,a1)*step(-112.,p.y)*step(p.y,-78.)*step(p.x,-40.); t=mix(t,vec3(.5,.48,.4),ln*.35*smoothstep(1.2,.3,fw)); } t=mix(t,vec3(.05,.045,.04),smoothstep(.62,.85,ns(vec3(p*.045,9.)))*.55); vec2 e=vec2(${s}.,${r}.)-abs(p); float ed=min(e.x,e.y)+(n2-.5)*7.; al=smoothstep(0.,6.,ed); float gr=smoothstep(26.,8.,ed)*smoothstep(.4,.6,n2*.6+n*.4); t=mix(t,vec3(.085,.105,.045),gr*.8); c=t*(SC*uSun.y*.62+vec3(.36,.47,.66)*.9); c=air(c,vP);`,{blend:dn,vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*1.006,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}));return a.frustumCulled=!1,a.renderOrder=-4.8,n.add(a),n.visible=!1,i.add(n),n}var zc=Q(600,0,3300),Xn=Q(-.22,0,-.975).normalize(),ia=Q().crossVectors(Xn,Hc).normalize(),sa=4700,pv=[["bism",0,0],["des",-210,60],["des",210,90],["land",-95,190],["land",95,205],["barge",0,240],["trans",-200,330],["trans",200,350],["barge",-80,370],["land",60,395],["barge",130,500],["land",-30,510],["des",-300,480],["trans",0,640],["land",-140,570],["barge",260,600],["des",330,420],["land",90,760],["trans",-200,740],["barge",-90,840]];function ad(i){let{G:e,me:t,fx:n,on:s,W:r,L:o,fires:l}=i,u=Q(),h=Q(),d=new wt,c=new In(0,0,0,"YXZ"),a=Math.atan2(-Xn.x,-Xn.z),v=null,x=null,S=null,g,p=0,M,_,m=null,y={hole(){},clean(){},begin(){},shadow(){},spot:(T,R)=>R.copy(zc).addScaledVector(Xn,sa),end:0},w=(T,R)=>{let E=e.t;T.p.copy(zc).addScaledVector(Xn,p-T.back).addScaledVector(ia,T.off+Math.sin(E*.11+T.seed)*7);let B=Ce(60/tn[T.k].h[2],.4,2.2);T.p.y=Math.sin(E*.7+T.seed)*.35*B,c.set(Math.sin(E*.62+T.seed)*.01*B,a+Math.sin(E*.11+T.seed+1.57)*-.03,Math.sin(E*.81+T.seed*2)*.018*B),T.q.setFromEuler(c),T.qi.copy(T.q).invert(),T.fw.copy(Xn),T.v2.copy(Xn).multiplyScalar(T.v)};g=sd(i,{way:Xn,key:"s",all:"\u05DB\u05DC \u05D4\u05E6\u05D9 \u05D4\u05D5\u05D8\u05D1\u05E2!",talk:(T,R)=>T.k==="bism"?"s_big":T.k==="land"||T.k==="barge"?"s_land":["s_hit1","s_hit2"][R%2],move:w,wreck(T,R){g.wrecks.push({f:T,k:T.k,p:T.p.clone(),q:T.q.clone(),v:T.v2.clone(),t:0,len:T.k==="bism"?30:R.h[2]>40?20:11,roll:ie(.25,.8)*(Math.random()<.5?-1:1),nose:Math.random()<.5?1:-1}),T.k==="bism"&&(Be.say("s_big",!0),e.slow=Math.max(e.slow||0,1.1))},live(T,R){let E=o().sea;e.mode==="fly"&&(p+=E*T),e.togo=Math.max(0,sa-p);for(let U of g.cars)U.state==="fly"&&(U.v=E);let B=g.cars;for(let U of B)U.state!=="fly"||!["des","bism","trans"].includes(U.k)||Math.random()<T*2.2&&n.puff(h.set(0,U.k==="bism"?44:24,U.k==="des"?8:2).applyQuaternion(U.q).add(U.p),u.set(3,6,1).addScaledVector(U.v2,.4),4,ie(20,32),6,{c:[.07,.068,.066],a:.42,drag:.12});for(let U of g.wrecks){U.t+=T;let O=Ce(U.t/U.len);if(U.t>U.len+6)continue;U.v.multiplyScalar(Math.exp(-T*.25)),U.p.addScaledVector(U.v,T);let H=tn[U.k];if(Math.random()<T*9&&O<.85&&(h.set(ie(-.6,.6)*H.h[0],H.h[1]*.7,ie(-.7,.7)*H.h[2]).applyQuaternion(U.q).add(U.p),h.y-O*H.h[1]>0&&(h.y-=O*H.h[1],n.puff(h,u.set(1,9,0),4,13,ie(.5,.9),{kind:1,a:1,drag:.3}),n.puff(h,u.set(4,12,2),6,40,6,{a:.6,drag:.1}))),Math.random()<T*8*O&&f(h.set(ie(-1,1)*H.h[0],0,ie(-1,1)*H.h[2]).applyQuaternion(U.q).add(U.p),.7),U.t<U.len*.75&&Math.random()<T*.5){let Z=h.set(0,4,ie(-.7,.7)*H.h[2]).applyQuaternion(U.q).add(U.p).clone();n.boom(Z,Q(0,6,0),ie(1,1.9)),Be.boom(u.copy(Z).sub(t.p),.8)}}e.mode==="fly"&&!e.closing&&(!M&&p>sa/2&&(M=!0,Be.say("s_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D7\u05D5\u05E3",1.8)),!_&&e.togo<1e3&&(_=!0,Be.say("s_near",!0),s.shout("\u05D4\u05E6\u05D9 \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D7\u05D5\u05E3!",2.2,"#ff9a7a")),e.togo<=5&&e.left>0&&(Be.say("s_lose",!0),s.shout("\u05D4\u05E6\u05D9 \u05D4\u05D2\u05D9\u05E2 \u05DC\u05D7\u05D5\u05E3",3,"#ff9a7a"),i.finish(!1)))},own:{get R(){return y},get ready(){return!!v},equip(T,R,E){x=T,S=R,v=mv(E,r)},foam:(...T)=>f(...T),start(){n.clear(),e.tanks=0,g.cars=[],g.wrecks=[],p=0,M=_=!1;for(let[T,R,E]of pv.slice(0,o().ships))w(g.make(T,{off:R,back:E,v:o().sea}),0);return e.togo=sa,g.cars},get part(){return 0},show(T){if(v&&T!==v.G.visible){v.G.visible=T;for(let R of r.lands)R.visible=!T;r.noland=T,T?(m=r.h,r.h=v.h):r.h=m}},begin(){},draw(T){if(!v)return;x.begin(),S.begin(),v.begin(T);let R=(E,B,U,O)=>{if(E==="barge")for(let H of[-19,-5,8])x.put("tiger",u.set(0,3.5,H).applyQuaternion(U).add(B),U,T,O,1.35)};for(let E of g.cars)E.state==="fly"&&(S.put(E.k,E.p,E.q,T,E),R(E.k,E.p,E.q,E),v.wake(E.p,a,tn[E.k].h[0],tn[E.k].h[2],1));for(let E of g.wrecks){if(E.t>E.len){v.wake(E.p,a,tn[E.k].h[0]*2.4,tn[E.k].h[2]*.5,Ce(1-(E.t-E.len)/25)*-1);continue}let B=E.t/E.len,U=B*B,O=tn[E.k];c.set(E.nose*U*(O.h[2]>40?.34:.6),0,E.roll*Math.min(1,B*1.4)*.8),d.setFromEuler(c),h.copy(E.p),h.y-=U*(O.h[1]*.9+O.h[2]*.5);let H=d.premultiply(E.q);S.put(E.k,h,H,T,{soot:Ce(.5+B)}),R(E.k,h,H,{soot:1}),v.wake(E.p,a,O.h[0]*(1+B),O.h[2],(1-B)*.8)}v.end()},last(){x?.end(),S?.end()},hide(){g.show(!1),x&&(x.begin(),x.end()),S&&(S.begin(),S.end())}}});let f=(T,R=1)=>{for(let E=0;E<4;E++)n.puff(u.set(T.x+ie(-3,3)*R,.5,T.z+ie(-3,3)*R),Q(ie(-4,4)*R,ie(12,30)*R,ie(-4,4)*R),2.4*R,ie(9,15)*R,ie(1,1.9),{c:[.75,.8,.84],a:.75,drag:1.5})};return g}function mv(i,e){let t=new Pn;t.visible=!1,i.add(t);let n=_=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${_},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`,s=[0,0,0],r=[],o=72,l=[40,120,350,1e3,3e3,9e3,27e3,85e3];for(let _ of l)for(let m=0;m<o;m++){let y=m/o*6.28318;s.push(Math.cos(y)*_,0,Math.sin(y)*_)}for(let _=0;_<o;_++)r.push(0,1+(_+1)%o,1+_);for(let _=0;_<l.length-1;_++)for(let m=0;m<o;m++){let y=1+_*o+m,w=1+_*o+(m+1)%o;r.push(y,w,y+o,w,w+o,y+o)}let u=new Bt;u.setAttribute("position",new dt(s,3)),u.setIndex(r);let h=new ht(u,Nt("","vP=vec3(position.x,-uO.y,position.z);",`vec2 w=vP.xz+uO.xz; float d=length(vP), t=uT; vec3 v=vP/d; float f1=smoothstep(2600.,300.,d), f2=smoothstep(700.,60.,d); float n0=ns(vec3(w*.0042,t*.03)), n1=ns(vec3(w*.021+vec2(t*.10,0.),t*.12)); vec2 s=vec2(0.); float ph=n1*5.; s+=vec2(.94,.34)*cos(dot(w,vec2(.94,.34))*.085+t*.95+ph)*.075; s+=vec2(.62,-.78)*cos(dot(w,vec2(.62,-.78))*.13+t*1.2+ph*1.4)*.06; s+=vec2(.99,-.1)*cos(dot(w,vec2(.99,-.1))*.29+t*1.8+ph*2.)*.055*f1; s+=vec2(.3,.95)*cos(dot(w,vec2(.3,.95))*.47+t*2.3+ph*2.6)*.05*f1; ${as?"s+=(vec2(ns(vec3(w*.8+t*.6,1.)),ns(vec3(w*.8-t*.5,7.)))-.5)*.34*f2; s+=(vec2(ns(vec3(w*.24+t*.3,3.)),ns(vec3(w*.24-t*.25,5.)))-.5)*.22*f1;":"s+=(vec2(n1,ns(vec3(w*.33-t*.3,5.)))-.5)*.26*f1;"} s*=.65+.7*n0; vec3 n=normalize(vec3(-s.x,1.,-s.y)); float nv=max(.02,-dot(n,v)), rough=mix(.30,.12,f1); float F=.02+.98*pow(1.-nv,5.)*(1.-rough*.9); vec3 r=reflect(v,n); r.y=abs(r.y)+.02; vec3 deep=mix(vec3(.010,.050,.075),vec3(.018,.095,.105),n0)*1.25+vec3(.0,.05,.05)*max(0.,s.x*2.+.1)*f1; c=mix(deep,sky(normalize(r)),clamp(F,0.,1.)); float gl=max(dot(normalize(r),uSun),0.); c+=vec3(5.,4.3,3.2)*(pow(gl,mix(70.,420.,f1))*mix(.35,1.5,f1)); vec2 cw=vec2(dot(w,vec2(.94,.34)),dot(w,vec2(-.34,.94))); float cap=smoothstep(.66,1.0,ns(vec3(cw*vec2(.16,.045)+t*.09,t*.2)))*smoothstep(3000.,400.,d); if(cap>.01){ /* torn into strands: turned and bent, so no squares show */ vec2 e=cw*vec2(.42,.17)+vec2(n1,n0)*4.+s*5.; float k1=ns(vec3(e,t*.35)), k2=ns(vec3(mat2(.80,.60,-.60,.80)*e*2.3+k1*.8,t*.5)), k3=ns(vec3(mat2(.36,.93,-.93,.36)*e*5.1+k2*.7,t*.7)); float web=1.-abs(k1*.5+k2*.32+k3*.18-.5)*8.; cap*=mix(.35,smoothstep(0.,1.,web),smoothstep(900.,250.,d)); } c=mix(c,vec3(1.05,1.1,1.15),min(cap*.9,.6)); c=air(c,vP);`,{vend:n("1.0006")}));h.frustumCulled=!1,h.renderOrder=-5,t.add(h);let d=zc.clone().addScaledVector(Xn,sa+90),c=(_,m)=>{let y=(U,O)=>{let H=Math.sin(U*127.1+O*311.7)*43758.5453;return H-Math.floor(H)},w=Math.floor(_),f=Math.floor(m),T=_-w,R=m-f,E=T*T*(3-2*T),B=R*R*(3-2*R);return pt(pt(y(w,f),y(w+1,f),E),pt(y(w,f+1),y(w+1,f+1),E),B)},a=(_,m,y)=>{let w=Ce((y-_)/(m-_));return w*w*(3-2*w)},v=(_,m)=>{let y=(c(_*.0011+5,1)-.5)*520*a(250,1500,Math.abs(_)),w=m+y,f=a(500,1500,Math.abs(_));if(w<-60)return-8;let T=-2+a(-60,110,w)*6,R=a(pt(110,25,f),pt(420,70,f),w)*(16+34*f+c(_*.0016,m*.0016)*38);return T+R+a(300,2600,w)*c(_*7e-4+3,m*7e-4)*110},x=(_,m)=>{let y=_-d.x,w=m-d.z,f=y*Xn.x+w*Xn.z;return f<-400?0:Math.max(0,v(y*ia.x+w*ia.z,f))};{let _=[],m=[],y=[],w=[];for(let U=0;U<=46;U++)for(let O=0;O<=150;O++){let H=O/150*2-1,Z=(H*.25+H*H*H*.75)*16e3,re=U/46,I=-380+re*900+re*re*re*9e3,Y=v(Z,I);_.push(d.x+ia.x*Z+Xn.x*I,Y,d.z+ia.z*Z+Xn.z*I),m.push(.5+Z/12288*.96,.5+(I-4e3)/12288*.96),y.push(Z,I)}for(let U=0;U<46;U++)for(let O=0;O<150;O++){let H=U*151+O;w.push(H,H+1,H+150+1,H+1,H+150+2,H+150+1)}let R=new Bt;R.setAttribute("position",new dt(_,3)),R.setAttribute("uv",new dt(m,2)),R.setAttribute("k",new dt(y,2)),R.setIndex(w),R.computeVertexNormals();let E=e.lands[0].material.uniforms.uA.value,B=new ht(R,Nt("varying vec2 vU,vK; varying vec3 vN;","vP=position-uO; vU=uv; vK=k; vN=normal;","vec3 w=vP+uO, n=normalize(vN); float d=length(vP), n1=ns(vec3(w.xz*.02,1.)), n2=ns(vec3(w.xz*.21,3.)); vec2 uu=abs(fract(vU*.5)*2.-1.); vec3 t=texture2D(uA,uu).rgb*vec3(1.,1.02,.95)*(.85+.3*n2); float y=w.y; vec3 sand=mix(vec3(.55,.46,.31),vec3(.66,.57,.41),n2)*(.85+.25*n1); sand*=mix(.55,1.,smoothstep(.2,2.2,y+n2)); t=mix(sand,t,smoothstep(4.5,8.,y+n1*3.)); t=mix(t,mix(vec3(.62,.60,.52),vec3(.42,.38,.29),n2),smoothstep(.86,.62,n.y)*.9); float nl=max(dot(n,uSun),0.); c=t*(vec3(.34,.42,.58)+SC*nl*.75); float surf=smoothstep(1.5,.0,abs(y-.4-.8*sin(uT*.5+n1*9.)))*smoothstep(.35,.6,n2+.2); c=mix(c,vec3(1.1,1.15,1.2),surf*.8); c=air(c,vP);",{side:kt,vdef:"attribute vec2 k;",def:"uniform sampler2D uA;",u:{uA:{value:E}}}));B.frustumCulled=!1,B.renderOrder=-5.2,t.add(B)}let S=48,g=hi(S,{iA:4,iB:4}),p=new ht(g.g,Nt("varying vec2 vU; varying vec4 vB;","float W=iB.x*2.+iB.y*1.15, L=iB.y*3.6; vec2 q=vec2(position.x*2.*W,(position.y+.5)*L-iB.y*1.06); float s=sin(iA.w),k=cos(iA.w); vP=vec3(iA.x+q.x*k+q.y*s,.25,iA.z-q.x*s+q.y*k)-uO; vU=q; vB=iB;","float hx=vB.x, hz=vB.y, a=abs(vB.z), z=vU.y, x=abs(vU.x); vec3 w=vP+uO; float n=ns(vec3(w.xz*.22,uT*.5)), n2=ns(vec3(mat2(.80,.60,-.60,.80)*w.xz*.62+n*.8,uT*.9)); n2=n2*.65+.35*ns(vec3(mat2(.36,.93,-.93,.36)*w.xz*1.7+n2*.7,uT*1.3)); float f=0.; if(vB.z>0.){ float back=z+hz, arm=hx*.55+back*.30, wd=1.6+back*.05; f=smoothstep(wd*2.2,0.,abs(x-arm))*smoothstep(hz*3.6,hz*.2,back)*step(0.,back)*.95; float st=smoothstep(hx*(1.+max(0.,z-hz)*.012),hx*.3,x)*smoothstep(hz*.85,hz*1.02,z)*smoothstep(hz*2.5,hz*1.,z); f=max(f,st); f=max(f,smoothstep(hx*1.35,hx*.9,x)*step(-hz,z)*step(z,hz)*.55); } else { float r=length(vec2(vU.x/hx,(z)/hz)); f=smoothstep(1.,.2,r)*.8; } al=clamp(f*(.35+1.1*smoothstep(.3,.7,n*.6+n2*.4)),0.,1.)*a*.9; if(al<.01) discard; c=vec3(1.05,1.12,1.18); c=air(c,vP);",{blend:dn,vdef:"attribute vec4 iA,iB;",side:kt,vend:n(".9995")}));p.frustumCulled=!1,p.renderOrder=-4.9,t.add(p);let M=0;return{G:t,h:x,begin(){M=0},wake(_,m,y,w,f){M>=S||(g.iA.setXYZW(M,_.x,0,_.z,m),g.iB.setXYZW(M++,y,w,f,0))},end(){g.g.instanceCount=M,g.iA.needsUpdate=g.iB.needsUpdate=!0}}}var rn=Q(0,1,0),dr=Math.PI/180,Vc=2250,Is=18370,hl=Q(12442,0,13517).normalize(),Xt=hl.clone(),pi=Q(),Ls=new wt,od=830,fr=i=>{Xt.copy(i),pi.crossVectors(Xt,rn).normalize(),Ls.setFromAxisAngle(rn,Math.atan2(-Xt.x,-Xt.z))};fr(hl);var ra=[{name:"\u05E7\u05DC",n:6,more:6,waves:4,pair:1,aim:3.4,hurt:.55,lives:4,help:5,need:[44,12],slow:66,cars:"LFBTPBBFPTBPBT",rail:15,ships:11,sea:10,tough:.75},{name:"\u05E8\u05D2\u05D9\u05DC",n:8,more:8,waves:4,pair:2,aim:2.5,hurt:.9,lives:3,help:4,need:[58,16],slow:72,cars:"LFBTPBFPBTBPBFBTP",rail:17,ships:15,sea:12,tough:1},{name:"\u05E7\u05E9\u05D4",n:9,more:9,waves:5,pair:2,aim:2.1,hurt:1,lives:3,help:2.8,need:[76,21],slow:77,cars:"LFBTPBFPBTPFBBTPFBTB",rail:20,ships:20,sea:14,tough:1.25}],gv=[[0,0,0],[-68,-6,58],[68,10,64],[-140,20,125],[140,-10,118],[-205,14,190],[205,2,184],[-72,40,180],[72,-26,188]];function ld(i,e,t,n){let s=Q(),r=Q(),o=Q(),l=Q(),u=new wt,h=new wt,d=new yt,c={p:Q(),q:Ls.clone(),v:130,vel:Q(),roll:0,pit:0,yaw:0,thr:.75,pull:1,bank:0},a={mission:1,mode:"menu",kind:"p51",level:1,t:0,hull:100,heat:0,jam:0,rockets:6,lives:3,kills:0,down:0,left:0,togo:Is,foes:[],score:0,shots:0,hits:0,mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,calm:0},v=0,x=0,S=[],g=[],p=[],M=[],_=[],m=0,y=0,w=0,f=0,T=0,R=Q(),E=[],B,U,O=0,H=0,Z=null,re=()=>a.mission>1,I=()=>ra[a.free?0:a.level],Y=()=>mt[a.kind],K=(b,z)=>E.push([b,z]),V=(b,z)=>z.set(0,0,-1).applyQuaternion(b),ve=()=>{S=[],g=[],a.stopped=!1,M=[],_.length=0,E=[],t.clear(),Z=null,a.tips=null,a.slow=0,a.run=0,a.lastKill=-99,a.lever=0,a.tanks=0,Object.assign(a,{falling:0,rest:4,foes:[],mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,heat:0,jam:0})},Oe=(b=1e3)=>{let z=re()&&a.mode!=="menu";if(z)a.free||fr(be.dir(s)),R.copy((be.nearest(c.p)?.f||be.head).p),He()?c.p.copy(R.copy(be===ge?us:be.head.p)).setY(i.h(R.x,R.z)).addScaledVector(Xt,-900).addScaledVector(pi,-330).addScaledVector(rn,210):c.p.copy(R).addScaledVector(Xt,-760).addScaledVector(pi,-430).addScaledVector(rn,175);else{let oe=b<=1e3;c.p.copy(R).addScaledVector(Xt,oe?-470:-b).addScaledVector(rn,oe?-62:95)}c.q.copy(Ls),!z&&b<=1e3&&c.q.multiply(u.setFromAxisAngle(s.set(1,0,0),.1)),z&&(d.lookAt(c.p,s.copy(R).add(Q(0,30,0)),rn),c.q.setFromRotationMatrix(d)),c.v=150,c.roll=c.pit=c.yaw=0,a.hull=Y().hull,a.rockets=Y().rockets,a.heat=0,a.calm=3,Z&&(t.drop(Z),Z=null)},rt=b=>{let z=b>2&&b<7?"ju":"he",oe=gv[b];return{k:z,big:!0,slot:oe,p:Q(),v:Q(),q:Ls.clone(),qi:new wt,hp:{body:120,e0:27,e1:27,w0:62,w1:62},dead:[!1,!1],burn:[0,0],soot:0,flash:0,broken:0,seed:ie(0,9),gun:ie(1,4),trails:[null,null],state:"fly"}},xe=(b,z)=>({k:b,big:!1,p:Q().copy(c.p).setY(Math.max(c.p.y,i.h(c.p.x,c.p.z)+260)).addScaledVector(Xt,1500+z*120).addScaledVector(pi,(z?1:-1)*190).addScaledVector(rn,130),v:Xt.clone().multiplyScalar(-1),sp:150,q:new wt().setFromAxisAngle(rn,Math.atan2(Xt.x,Xt.z)),qi:new wt,hp:{body:mt[b].hp,wing:20},dead:[!1],burn:[0],soot:0,flash:0,broken:0,seed:ie(0,9),gun:0,trails:[null],state:"come",st:0,side:z?1:-1,bank:0}),D=()=>{if(ve(),a.free=a.mission===9,Ue(),k.R?.show(re()&&!Ye()&&a.mission!==4),He()&&be.show(!0),a.free)return ne();if(re())return $();fr(hl),be.hide(),f=0,T=6,B=U=!1,H=0,R.copy(Xi).addScaledVector(Xt,-Is).setY(Vc),Object.assign(a,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,togo:Is,lives:I().lives,won:!1,planes:1}),a.foes=Array.from({length:I().n},(b,z)=>rt(z)),a.left=a.all=I().n+I().more,v=I().more,x=3.2,Oe(),J(),A.n=0,K(1.2,()=>{Be.say("start",!0),n.shout("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05EA \u05DB\u05D5\u05DC\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D2\u05E9\u05E8!",3.6)})},$=()=>{f=0,T=24,Object.assign(a,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:I().lives,won:!1,planes:1}),a.foes=[...be.start()],a.left=a.all=a.foes.filter(b=>!b.extra).length,Oe(),a.calm=5,J(),A.n=0,K(1.2,()=>{if(He()){Be.say(be===ge?"p_start":"s_start",!0),n.shout(be===ge?"\u05D4\u05DE\u05E4\u05E2\u05DC \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05EA \u05DB\u05D5\u05DC\u05D5!":"\u05D4\u05E6\u05D9 \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05D8\u05D1\u05D9\u05E2 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D7\u05D5\u05E3!",3.6);return}Be.say("t_start",!0),n.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05D5\u05EA\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05EA\u05D7\u05E0\u05D4!",3.6),Be.whistle?.(s.copy(be.head.p).sub(c.p))})},L=Q(),C=0,F=0,ne=()=>{T=14,f=0,Object.assign(a,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:0,won:!1,planes:1,togo:0,left:0,all:0}),be.start(),fr(be.dir(s)),a.foes=[...be.cars],Oe(),at.start(),C=5,F=0,J(),A.n=0,K(1.2,()=>{Be.say("f_start",!0),n.shout("\u05D4\u05DB\u05D5\u05DC \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",3.6,"#7dffb0"),Be.whistle?.(s.copy(be.head.p).sub(c.p))})},W=b=>b.state!=="gone"&&b.state!=="fall",G=(b,z)=>{be.update(b,z),at.update(b,z);let oe=be.cars.some(ee=>ee.state==="fly"),Ge=be.head;(!oe||a.togo<=5||Ge.state==="gone"&&a.t-be.halt>50&&Ge.p.distanceTo(c.p)>1500)&&(F+=b)>(oe?.1:14)&&(F=0,a.foes=a.foes.filter(ee=>!be.cars.includes(ee)),a.foes.push(...be.start(!1)),Be.whistle?.(s.copy(be.head.p).sub(c.p)),n.shout("\u05E8\u05DB\u05D1\u05EA \u05D7\u05D3\u05E9\u05D4 \u05D9\u05E6\u05D0\u05D4 \u05DC\u05D3\u05E8\u05DA",1.8,"#ffd45e"));let vt=a.foes.filter(ee=>ee.big&&!ee.car&&W(ee));if(vt.length){if(R.addScaledVector(Xt,62*b),R.distanceTo(c.p)>6500)for(let ee of vt)ee.state="gone",ee.trails.forEach(nt=>t.drop(nt));C=22}else if((C-=b)<0&&z){R.copy(c.p).addScaledVector(Xt,1500).addScaledVector(pi,ie(-200,200)).setY(i.h(c.p.x,c.p.z)+520);for(let ee of[0,1,2]){let nt=rt(ee);a.foes.push(nt),ft(nt,.01)}n.shout("\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DE\u05E2\u05DC\u05D9\u05DA!",1.6,"#ffd45e")}if(!a.foes.filter(ee=>!ee.big&&!ee.car&&W(ee)).length&&z&&(T-=b)<0){for(let ee=0;ee<2;ee++)a.foes.push(xe(ee?"bf":"fw",ee));T=16,n.shout("\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1! \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E8\u05D3\u05D5\u05E3 \u05D0\u05D7\u05E8\u05D9\u05D4\u05DD",1.8,"#ff9a7a")}a.foes=a.foes.filter(ee=>ee.state!=="gone"||be.cars.includes(ee))},fe=()=>{ve(),a.free=!1,k.R?.show(!1),be.hide(),be=k,at.hide(),fr(hl),R.copy(Xi).addScaledVector(Xt,-Is).setY(Vc),a.mode="menu",Oe(1500)},te=()=>{let b=["kill1","kill2","kill3"][H++%3];Be.say(b)},de=(b,z)=>{if(!(b.state==="fall"||b.state==="gone")){if(b.how=z,a.down+=b.big?1:0,a.kills++,a.run=a.t-(a.lastKill??-99)<11?(a.run||1)+1:1,a.lastKill=a.t,a.score+=(b.big?1e3:600)*a.run,Be.down(),a.left===1&&b.big&&!a.free?a.slow=1.5:b.p.distanceTo(c.p)<420&&z!=="fall"&&(a.slow=Math.max(a.slow||0,.5)),a.free?(n.shout(b.big?"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC!":"\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.8,"#ffd45e"),b.big?te():Be.say("fighter")):b.big?(a.left--,n.shout(a.left?`\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC! \u05E0\u05E9\u05D0\u05E8\u05D5 ${a.left}`:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5!",2.2,"#ffd45e"),a.left===1?Be.say("last",!0):a.left&&(z==="wing"?Be.say("wing"):te())):(n.shout("\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.6,"#ffd45e"),Be.say("fighter")),a.run>1&&(a.left||a.free)&&K(.75,()=>n.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][a.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.3,"#ff8a4a")),n.pulse(.7,120),z==="blow"){t.boom(b.p,b.v2||b.v,b.big?3.3:1.6),Be.boom(s.copy(b.p).sub(c.p),b.big?1.5:1),ae(b.p,b.big?260:140);for(let oe of[1,2])M.push(Te(b,oe,b.big?40:28));if(b.state="gone",b.big)for(let oe of a.foes)oe!==b&&oe.big&&oe.state==="fly"&&oe.p.distanceTo(b.p)<62&&we(oe,"body",16,oe.p);b.trails.forEach(oe=>t.drop(oe));return}if(b.state="fall",b.ft=0,b.big)for(let oe=0,Ge=2+Math.floor(ie(0,3));oe<Ge;oe++)K(.7+oe*.55+ie(0,.4),()=>{b.state==="fall"&&t.jump(l.set(0,-1.5,1).applyQuaternion(b.q).add(b.p),b.vel)});if(b.spin=Q(ie(-.25,-.12),ie(-.2,.2),ie(.3,.9)*(Math.random()<.5?-1:1)),z==="wing"){let oe=b.broken===1?1:2;M.push(Te(b,oe,9)),b.spin.z=(oe===1?1:-1)*ie(2.2,3.4),b.spin.x=-.35,t.boom(o.set((oe===1?-1:1)*mt[b.k].span*.45,0,mt[b.k].eng[0][2]+2).applyQuaternion(b.q).add(b.p),b.v2||b.v,.75),Be.boom(s.copy(b.p).sub(c.p),.9)}b.vel=(b.v2||b.v).clone(),b.trails[0]||(b.trails[0]=t.trail({w0:b.big?2.4:1.1,w1:b.big?26:13,life:13,a:.85}))}},Te=(b,z,oe)=>({k:b.k,p:b.p.clone(),q:b.q.clone(),v:(b.v2||b.v).clone().multiplyScalar(.75).add(Q((z===1?-1:1)*oe,ie(4,12),0).applyQuaternion(b.q)),a:Q().randomDirection(),w:ie(2,5),only:z,t:9}),ae=(b,z)=>{let oe=Ce(1-b.distanceTo(c.p)/z);a.shake=Math.max(a.shake,oe),a.flash=Math.max(a.flash,oe*1.4),oe>.1&&n.pulse(oe,200)},we=(b,z,oe,Ge)=>{if(b.car)return(b.ground?at:be).hurt(b,oe,Ge);if(b.flash=.5,b.state==="fall"){b.extra=(b.extra||0)+oe,b.extra>(b.big?22:8)&&b.ft>.5&&(t.boom(b.p,b.vel,b.big?1.8:1),Be.boom(s.copy(b.p).sub(c.p),1.2),ae(b.p,200),a.score+=200,b.trails.forEach(Ae=>t.drop(Ae)),b.state="gone");return}let vt=oe/I().need[b.big?0:1];if(b.wound=(b.wound||0)+vt,b.last=z,b.big){let Ae=z==="e1"||z==="w1"?1:z==="e0"||z==="w0"||Math.random()<.5?0:1;z[0]==="e"&&(b.eng=(b.eng||0)+vt),!b.trails[Ae]&&b.wound>.22&&!b.trails[1-Ae]&&(b.trails[Ae]=t.trail({w0:1.2,w1:13,life:7,a:.55,c:[.3,.3,.3]})),!b.burn[0]&&!b.burn[1]&&(b.eng>.22||b.wound>.55)&&(b.dead[Ae]=!0,b.burn[Ae]=.01,b.soot=1,a.score+=150,t.boom(o.set(...mt[b.k].eng[Ae]).applyQuaternion(b.q).add(b.p),b.v2,.42),Be.boom(s.copy(b.p).sub(c.p),.55),t.drop(b.trails[Ae]),b.trails[Ae]=t.trail({w0:1.8,w1:20,life:10,a:.85}))}else!b.trails[0]&&b.wound>.3&&(b.trails[0]=t.trail({w0:.5,w1:6,life:5,a:.6,c:[.2,.2,.2]}),b.soot=.5);b.wound>=1&&$e(b)},$e=b=>{let z=b.last||"body";z[0]==="w"||Math.random()<.2?(b.broken=z==="w0"?1:z==="w1"?2:Math.random()<.5?1:2,de(b,"wing")):de(b,z==="body"&&Math.random()<.65?"blow":"fall")},qe=(b,z,oe,Ge)=>{s.copy(z).sub(b.p);let vt=mt[b.k].span+4+Ge;r.copy(oe).sub(z);let Ae=r.length(),ee=Ce(-s.dot(r)/(Ae*Ae));if(o.copy(s).addScaledVector(r,ee).lengthSq()>vt*vt)return null;s.applyQuaternion(b.qi),r.applyQuaternion(b.qi);let nt=null,Qe=2;for(let Tt of mt[b.k].hits){let xt=0,lt=1;for(let Vt=0;Vt<3;Vt++){let Ht=s.getComponent(Vt)-Tt[Vt],Gt=r.getComponent(Vt),Tn=Tt[Vt+3]+Ge;if(Math.abs(Gt)<1e-6){Math.abs(Ht)>Tn&&(xt=9);continue}let En=(-Tn-Ht)/Gt,Kt=(Tn-Ht)/Gt;En>Kt&&([En,Kt]=[Kt,En]),xt=Math.max(xt,En),lt=Math.min(lt,Kt)}xt<=lt&&xt<Qe&&!(Tt[6]==="w0"&&b.broken===1)&&!(Tt[6]==="w1"&&b.broken===2)&&(Qe=xt,nt=Tt[6])}return nt&&[nt,Qe]},Ke=(b,z,oe="")=>{a.free||a.calm>0||a.mode!=="fly"||a.falling||a.immune||(a.hull-=b*I().hurt,(a.by??={})[oe]=(a.by[oe]||0)+b*I().hurt,a.hurt=1,a.from=z,a.shake=Math.max(a.shake,.28),Be.clang(.6+b*.1),n.pulse(.8,70),Math.random()<.35&&n.hole(),a.hull<Y().hull*.35&&!a.warned?(a.warned=!0,Be.say("smoke",!0),n.shout("\u05D4\u05DE\u05D8\u05D5\u05E1 \u05E2\u05E9\u05DF! \u05DC\u05D4\u05EA\u05E8\u05D7\u05E7 \u05E8\u05D2\u05E2",2,"#ff9a7a")):a.hull<Y().hull*.8&&!a.told&&(a.told=!0,Be.say(re()?"t_hurt":"hurt")),a.hull<=0&&tt())},tt=()=>{a.falling=.01,Be.say("down",!0),n.shout("\u05E0\u05E4\u05D2\u05E2\u05EA!",2,"#ff8a6a"),t.boom(s.copy(c.p).addScaledVector(V(c.q,r),9).add(Q(0,-2,0)),c.vel,.6),Be.boom(Q(0,-2,-9),1.2),a.shake=1},gt=()=>{if(a.falling=0,a.lives--,a.warned=a.told=!1,n.whole(),a.lives<=0){X(!1,"\u05D0\u05D6\u05DC\u05D5 \u05D4\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD"),a.dark=1,Oe(1800);return}Oe(850),a.dark=1,a.calm=5,Be.say("again",!0),n.shout(`\u05DE\u05D8\u05D5\u05E1 \u05D7\u05D3\u05E9. \u05E0\u05E9\u05D0\u05E8\u05D5 ${a.lives}`,2.4)},X=(b,z="")=>{if(a.mode==="end"||a.closing)return;a.closing=!0,a.won=b,a.why=z;let oe=()=>{a.closing=!1,a.mode="end",b&&(a.score+=Math.round(a.togo/1e3)*250+a.lives*500);let Ge="air-best-"+["","","t","p","s"][a.mission]+a.level;a.best=+(localStorage.getItem(Ge)||0),a.record=a.score>a.best,a.record&&localStorage.setItem(Ge,a.best=a.score),n.end()};b?(Be.say(["","win","t_win","p_win","s_win"][a.mission],!0),K(5,oe)):K(z?1.2:7,oe)},Ct=()=>{a.bombed=!0,Be.say("lose",!0),n.shout("\u05D4\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8",3,"#ff9a7a");let b=a.left;for(let z=0;z<4+b*3;z++)K(2.2+z*.28+ie(0,.2),()=>{let oe=Xi.clone().add(Q(ie(-190,190),0,ie(-190,190)));oe.y=i.h(oe.x,oe.z)+6,t.boom(oe,Q(),3.4),Be.boom(s.copy(oe).sub(c.p),1.6),z%3===0&&_.push({p:oe,t:50,n:0,k:2.4})});X(!1)},ft=(b,z)=>{let oe=b.slot,Ge=a.t*.5+b.seed;r.copy(R).addScaledVector(pi,oe[0]+Math.sin(Ge*.9)*2.5).addScaledVector(rn,oe[1]+Math.sin(Ge*1.3)*2).addScaledVector(Xt,-oe[2]),b.v2===void 0&&(b.p.copy(r),b.v2=Q(),b.lag=0);let vt=(b.burn[0]>0)+(b.burn[1]>0);if(b.lag+=vt*z*5,r.addScaledVector(Xt,-b.lag).addScaledVector(rn,-b.lag*.5),b.v2.copy(r).sub(b.p).divideScalar(Math.max(z,.001)).clampLength(0,130),b.p.copy(r),u.setFromAxisAngle(s.set(0,0,1),Math.sin(Ge*.7)*.035+(b.burn[0]>0?.13:0)-(b.burn[1]>0?.13:0)),b.q.copy(Ls).multiply(u),b.qi.copy(b.q).invert(),b.trails.forEach((ee,nt)=>{ee&&!b.burn[nt]&&t.lay(ee,o.set(...mt[b.k].eng[nt]).applyQuaternion(b.q).add(b.p))}),b.burn.forEach((ee,nt)=>{if(!ee||b.state!=="fly")return;b.burn[nt]+=z;let Qe=mt[b.k].eng[nt];o.set(...Qe).applyQuaternion(b.q).add(b.p),ze(o,b.v2,4.4,z),ze(r.copy(o).addScaledVector(b.v2,-.06),b.v2,5.6,z),t.lay(b.trails[nt],o),b.wound+=z*.06,b.wound>=1&&b.state==="fly"&&(b.last=nt?"w1":"w0",$e(b))}),b.state!=="fly"||a.mode!=="fly"||a.falling)return;let Ae=b.p.distanceTo(c.p);if(b.gun-=z,b.flash>0&&(b.gun=Math.max(b.gun,2.2),b.burst=0),b.gun<0&&Ae<430&&(b.burst||a.guns<(a.level>1?2:1)&&a.rest<0)){a.guns++,b.burst=b.burst||Math.round(ie(5,9)),b.gun=.1,--b.burst<=0&&(b.burst=0,b.gun=ie(4,8),a.rest=[2.6,1.7,.9][a.level]);let ee=c.p.y>b.p.y,nt=mt[b.k].guns[ee?0:1];o.set(...nt).applyQuaternion(b.q).add(b.p),bt(o,b.v2,720,I().aim*1.7,.4)}},bt=(b,z,oe,Ge,vt,Ae="gunner")=>{let ee=b.distanceTo(c.p),nt=ee/oe;r.copy(c.p).addScaledVector(c.vel,nt).addScaledVector(z,-nt).sub(b).normalize();let Qe=Ge*dr*pt(1,.62,Ce(a.t/200));r.add(l.randomDirection().multiplyScalar(Qe*Math.sqrt(Math.random()))).normalize(),S.push({p:b.clone(),o:b.clone(),v:r.clone().multiplyScalar(oe).add(z),t:1.15,foe:!0,dmg:vt,by:Ae}),t.glow(b,2.2,[1,.75,.4],.7,.05)},ze=(b,z,oe,Ge)=>{Math.random()<Ge*34&&t.puff(b,s.copy(z).multiplyScalar(.82),oe*.9,oe*2.6,ie(.22,.4),{kind:1,a:1,drag:.3})},je=Q(),Je=Q(),ct=Q(),N=(b,z)=>{b.st+=z;let oe=Je.copy(c.p).sub(b.p),Ge=oe.length(),vt=V(c.q,ct),Ae=je,ee=150,nt=.95,Qe=-oe.dot(vt)/Math.max(Ge,1);if(b.state==="come"){Ae.copy(oe).addScaledVector(c.vel,Ge/700*.4).addScaledVector(rn,Ge<420?26:0).addScaledVector(pi,Ge<420?b.side*24:0).normalize(),ee=135;let lt=b.v.dot(oe)/Ge;if(b.gun-=z,Ge<720&&Ge>110&&lt>.985&&b.gun<0&&a.mode==="fly"&&!a.falling){b.gun=.075;for(let Vt of[-1,1])bt(r.set(Vt*1.8,0,-3).applyQuaternion(b.q).add(b.p).clone(),s.copy(b.v).multiplyScalar(b.sp),780,I().aim*1.05,1.1,"fighter")}(Ge<120||Qe<0||b.st>16)&&(b.state="over",b.st=0,Ge<220&&Be.pass(s.copy(b.p).sub(c.p)))}else if(b.state==="over"){Ae.copy(c.p).addScaledVector(vt,380).addScaledVector(r.set(1,0,0).applyQuaternion(c.q),b.side*90).addScaledVector(rn,25).sub(b.p);let lt=Ae.length();Ae.divideScalar(lt),ee=c.v+Ce(lt*.2,20,95),nt=2.3,Qe>.86&&Ge>190&&b.st>1.5&&(b.state="tease",b.st=0),b.st>3&&Qe<-.2&&!a.six&&(a.six=1,Be.say("six"))}else if(b.state==="tease"){let lt=b.st*1.15+b.seed;Ae.copy(vt).setY(Ce(vt.y,-.35,.35)),Ae.addScaledVector(r.set(1,0,0).applyQuaternion(c.q).setY(0),Math.sin(lt)*(.34+a.level*.08)).addScaledVector(rn,Math.sin(lt*.73)*.26),r.copy(c.p).addScaledVector(vt,175).sub(b.p),Ae.addScaledVector(r,.0022).normalize(),ee=c.v+Ce((175-Ge)*.3,-28,60),nt=1.05,b.st>11+b.seed*.5&&(b.state="away",b.st=0)}else Ae.copy(Xt).lerp(vt,.5).addScaledVector(rn,.34).addScaledVector(pi,b.side*.3).normalize(),ee=c.v+85,nt=1.1,(Ge>1e3||b.st>11)&&(b.state="come",b.st=0);b.p.y-i.h(b.p.x,b.p.z)<(re()?120:350)&&(Ae.y=Math.max(Ae.y,.35),Ae.normalize()),b.sp+=Ce(ee-b.sp,-45*z,60*z);let xt=b.v.angleTo(Ae);if(xt>1e-4){r.crossVectors(b.v,Ae),r.lengthSq()<1e-8&&r.copy(rn),r.normalize();let lt=Math.min(xt,nt*z);b.v.applyAxisAngle(r,lt).normalize();let Vt=r.dot(rn);b.bank=pt(b.bank,Ce(Vt*Math.min(xt*3,1.3)*1.15,-1.35,1.35),qt(z,3.4))}b.p.addScaledVector(b.v,b.sp*z),b.v2=(b.v2||Q()).copy(b.v).multiplyScalar(b.sp),d.lookAt(Q(),b.v,rn),u.setFromRotationMatrix(d).multiply(h.setFromAxisAngle(s.set(0,0,1),b.bank)),b.q.slerp(u,qt(z,9)),b.qi.copy(b.q).invert(),b.trails[0]&&t.lay(b.trails[0],o.set(...mt[b.k].eng[0]).applyQuaternion(b.q).add(b.p))},A={p:Q(),v:Q(0,0,-1),v2:Q(),q:Ls.clone(),sp:130,bank:0,st:0,to:null,gun:0,got:0,n:0,k:"p51"},J=()=>{A.k=a.kind==="p51"?"spit":"p51",A.p.copy(c.p).addScaledVector(Xt,60).addScaledVector(pi,46),A.v.copy(Xt),A.q.copy(Ls),A.sp=c.v,A.to=null,A.st=0},Ne=b=>{let z=A,oe=V(c.q,ct);if(z.st+=b,z.to&&(z.to.state==="gone"||z.to.state==="fall"||z.st>13)&&(z.to=null,z.st=0),!z.to&&z.st>(z.n?15:9)&&a.mode==="fly"&&!a.closing){let Qe=a.foes.filter(xt=>!(a.free&&xt.car)&&xt.state!=="fall"&&xt.state!=="gone"&&(!xt.big||a.left>2||a.free)&&xt!==a.mark),Tt=Qe.filter(xt=>!xt.big);z.to=Tt[0]||Qe[Math.floor(Math.random()*Qe.length)]||null,z.st=0,z.n++,z.to&&n.shout(z.to.big?"\u05DE\u05E1\u05E4\u05E8 2 \u05EA\u05D5\u05E7\u05E3 \u05DE\u05E4\u05E6\u05D9\u05E5!":"\u05DE\u05E1\u05E4\u05E8 2 \u05E2\u05DC \u05DE\u05D8\u05D5\u05E1 \u05D4\u05E7\u05E8\u05D1!",1.6,"#a9dcff")}let Ge,vt=1.15;if(z.to){let Qe=z.to,Tt=Qe.p.distanceTo(z.p);je.copy(Qe.p).addScaledVector(Qe.v2||Qe.v,Tt/830).sub(z.p),Qe.big&&Tt<190&&je.addScaledVector(rn,100),je.normalize(),Ge=Ce((Qe.v2||Xt).length()+(Tt-150)*.3,80,190),Tt<520&&Tt>90&&z.v.dot(je)>.992&&(z.gun-=b)<0&&(z.gun=.07,z.side=-(z.side||1),S.push({p:r.set(z.side*2.2,-.4,-2).applyQuaternion(z.q).add(z.p).clone(),o:Q(),v:je.clone().add(l.randomDirection().multiplyScalar(.012)).normalize().multiplyScalar(830).add(z.v2),t:1.1,n:z.n,mate:!0}),z.n+=2)}else{Je.copy(c.p).addScaledVector(c.vel,.9).addScaledVector(oe,34).addScaledVector(r.set(1,0,0).applyQuaternion(c.q).setY(0).normalize(),48).addScaledVector(rn,5),je.copy(Je).sub(z.p);let Qe=je.length(),Tt=je.dot(oe);je.addScaledVector(oe,130).normalize(),Ge=Ce(c.v+Tt*.35-c.v*.3,60,230),vt=1.6+Ce(Qe/300),Qe>2600&&J()}z.p.y-i.h(z.p.x,z.p.z)<(re()?95:260)&&(je.y=Math.max(je.y,.3),je.normalize()),s.copy(z.p).sub(c.p);let ee=s.length();ee<24&&je.addScaledVector(s.divideScalar(ee||1),1.2).normalize(),z.sp+=Ce(Ge-z.sp,-40*b,45*b);let nt=z.v.angleTo(je);nt>1e-4&&(r.crossVectors(z.v,je),r.lengthSq()>1e-9&&(r.normalize(),z.v.applyAxisAngle(r,Math.min(nt,vt*b)).normalize(),z.bank=pt(z.bank,Ce(r.dot(rn)*Math.min(nt*3,1.2),-1.2,1.2),qt(b,2.6)))),z.p.addScaledVector(z.v,z.sp*b),z.v2.copy(z.v).multiplyScalar(z.sp),d.lookAt(s.set(0,0,0),z.v,rn),u.setFromRotationMatrix(d).multiply(h.setFromAxisAngle(s.set(0,0,1),z.bank)),z.q.slerp(u,qt(b,7))},Se=(b,z)=>{if(b.ft+=z,b.vel.y-=9.8*z*(b.how==="wing"?1:.72),b.vel.multiplyScalar(Math.exp(-z*.045)),b.p.addScaledVector(b.vel,z),u.setFromAxisAngle(s.set(0,0,1),b.spin.z*z),b.q.multiply(u),d.lookAt(Q(),b.vel,rn),h.setFromRotationMatrix(d),b.how!=="wing")b.q.slerp(h,z*.35);else{r.copy(b.vel).normalize();let Ae=V(b.q,s);h.setFromUnitVectors(Ae,r),b.q.premultiply(u.identity().slerp(h,z*.6))}b.qi.copy(b.q).invert(),b.soot=1;let oe=b.big?4:1.7,Ge=mt[b.k].eng[b.broken===2&&mt[b.k].eng[1]?1:0];o.set(...Ge).applyQuaternion(b.q).add(b.p),ze(o,b.vel,oe,z),ze(o,b.vel,oe,z),t.lay(b.trails[0],o),b.trails[1]&&t.lay(b.trails[1],r.set(...mt[b.k].eng[1]||Ge).applyQuaternion(b.q).add(b.p));let vt=i.h(b.p.x,b.p.z);(b.p.y<vt+3||b.ft>45)&&(b.p.y=vt+4,t.boom(b.p,Q(),b.big?3:1.8),Be.boom(s.copy(b.p).sub(c.p),1.2),_.push({p:b.p.clone(),t:45,n:0,k:b.big?2:1.2}),b.trails.forEach(Ae=>t.drop(Ae)),b.state="gone")},ce=()=>{let b=null,z=9,oe=V(c.q,o).clone();a.mark=null;for(let Ge of a.foes){if(Ge.state==="fall"||Ge.state==="gone")continue;let vt=mt[Ge.k],Ae=Ge.big?[[...vt.mid],...(vt.eng||[]).filter((ee,nt)=>!Ge.dead[nt])]:[vt.mid];for(let ee of Ae){let nt=l.set(...ee).applyQuaternion(Ge.q).add(Ge.p),Qe=nt.distanceTo(c.p);if(Qe>1300)continue;let Tt=Qe/od;r.copy(nt).addScaledVector(Ge.v2||Ge.v,Tt).addScaledVector(c.vel,-Tt).sub(c.p);let xt=r.clone().normalize(),lt=xt.angleTo(oe),Vt=lt/dr+Qe*.0012+(ee===Ae[0]&&Ge.big?.25:0);lt<14*dr&&Vt<z+8&&(!b||Vt<b.s)&&(b={f:Ge,r:Qe,an:lt,s:Vt,dir:xt,at:r.clone(),p:nt.clone()})}}return b?(a.mark=b.f,a.lead=b):a.lead=null,b},Ee=(b,z)=>{let oe=ce(),Ge=a.jam>0;if(a.firing=z.fire&&!Ge&&!a.falling,a.heat=a.free?0:Ce(a.heat+(a.firing?b/7.5:-b/3.2)),a.heat>=1&&(a.jam=1.6,n.shout("\u05D4\u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \u05D4\u05EA\u05D7\u05DE\u05DE\u05D5",1.2,"#ffb08a")),a.jam-=b,m-=b,a.firing){for(a.flash=Math.max(a.flash,.16+Math.random()*.16),a.shake=Math.max(a.shake,.1);m<0;){m+=1/24,y=(y+1)%4;let vt=Y().guns[[0,3,1,2][y]],Ae=s.set(...vt).applyQuaternion(c.q).add(c.p).clone(),ee=V(c.q,r).clone(),nt=ee;if(oe&&oe.r<1100){let lt=I().help*dr;nt=oe.an<=lt?oe.dir.clone():ee.clone().lerp(oe.dir,lt/oe.an*.9).normalize(),oe.an>lt*2.6&&(nt=ee)}let Qe=oe&&nt!==ee?oe.r:420,xt=c.p.clone().addScaledVector(nt,Qe).sub(Ae).normalize().add(l.randomDirection().multiplyScalar(.0022)).normalize().multiplyScalar(od).add(c.vel);S.push({p:Ae,o:Ae.clone(),v:xt,t:1.25,n:a.shots++}),a.kick=1,y%2&&Be.knock(),t.glow(Ae.clone().addScaledVector(ee,1.2),ie(.4,.85),[1,.6,.22],.8,.035),me(Ae,ee)}n.pulse(.45,24)}else m=Math.max(m,0);if(Be.guns(a.firing),w-=b,z.rocket&&w<0&&a.rockets>0&&!a.falling){w=a.free?.24:re()?.3:.55,a.rockets--,a.rocketed=!0;let vt=a.wing=-(a.wing||1),Ae=s.set(vt*3,-1.3,-1.5).applyQuaternion(c.q).add(c.p).clone();g.push({p:Ae,v:c.vel.clone().addScaledVector(V(c.q,r),30),t:0,tr:t.trail({w0:.5,w1:5,life:4,a:.6,c:[.7,.7,.68],gap:10}),aim:oe&&oe.r<1200&&oe.an<9*dr?oe.f:null}),Be.rocket(),Math.random()<.3&&Be.say("rockets"),n.pulse(1,160),a.shake=Math.max(a.shake,.3)}a.rockets<Y().rockets&&(a.load=(a.load||0)+b)>(re()?4:14)&&(a.load=0,a.rockets++),a.free&&(a.rockets=Y().rockets)},me=(b,z)=>{let oe=t.L[t.L.length-1];oe&&oe.v.copy(c.vel)},le=(b,z)=>{let oe=Y(),Ge=s.set(1,0,0).applyQuaternion(c.q),vt=Ge.y,Ae=r.set(0,1,0).applyQuaternion(c.q),ee=V(c.q,o),nt=Math.sqrt(1-Math.min(1,ee.y*ee.y));c.bank=Math.atan2(-vt,Ae.y);let Qe,Tt=z.y*oe.turn,xt=0;z.free?(Qe=z.x*oe.roll,xt=Math.sin(c.bank)*.28*nt):(Qe=Ce((z.x*1.25-c.bank)*3,-oe.roll,oe.roll)*Le(nt),xt=Math.sin(c.bank)*.62*oe.turn*nt*Ce(Math.abs(z.x)*1.5+.15),!z.aimed&&Math.abs(z.y)<.06&&nt>.3&&!(re()&&ee.y<0&&(a.lead||a.t<9)&&c.p.y-i.h(c.p.x,c.p.z)>90)&&(Tt=-Math.asin(Ce(ee.y,-1,1))*.32)),a.falling&&(Qe=Math.sin(a.falling*3)*.5,Tt=-.22,xt=.05);let lt=c.p.y-i.h(c.p.x,c.p.z);if(a.alt=lt,re()&&!a.falling){let Kt=c.p.y+c.vel.y*1.15-i.h(c.p.x+c.vel.x*1.15,c.p.z+c.vel.z*1.15),ti=Ce((52-Math.min(Kt,lt))/34);ti>0&&ee.y<.22&&(Tt=Math.max(Tt,ti*1.5*Ce((.22-ee.y)*4))),lt<13&&(c.p.y+=13-lt,ee.y<0&&(c.pit=Math.max(c.pit,1)),a.shake=Math.max(a.shake,.4),Ke(b*14,null,"land"))}else if(lt<420&&!a.falling){let Kt=Ce((420-lt)/260),ti=-ee.y;ti>-.2&&(Tt=Math.max(Tt,Kt*(1.1*Ce(ti*3+.5)))),lt<45&&(c.p.y+=45-lt,Ke(b*30,null,"land")),(!a.low||a.t-a.low>5)&&lt<300&&(a.low=a.t,n.shout("\u05DC\u05DE\u05E9\u05D5\u05DA \u05DC\u05DE\u05E2\u05DC\u05D4!",1.2,"#ff9a7a"))}a.spin=(a.spin??-9)-b,a.spin>0?(Qe=a.spinWay*6.283/.95,Tt*=.3,a.immune=!0):a.immune=!1;let Vt=qt(b,6.5);c.roll+=(Qe-c.roll)*Vt,c.pit+=(Tt-c.pit)*Vt,c.yaw+=((z.yaw||0)*.35-c.yaw)*Vt,u.setFromAxisAngle(s.set(0,0,1),-c.roll*b),c.q.multiply(u),u.setFromAxisAngle(s.set(1,0,0),c.pit*b),c.q.multiply(u),u.setFromAxisAngle(s.set(0,1,0),-c.yaw*b),c.q.multiply(u),u.setFromAxisAngle(rn,-xt*b),c.q.premultiply(u).normalize();let Ht=oe.max*.8,Gt=a.lead;{let Kt=1e9,ti=I().slow;for(let ni of a.foes)ni.big&&ni.state==="fly"&&!(a.free&&ni.car)&&(Kt=Math.min(Kt,ni.p.distanceTo(c.p)));Kt<1500&&(Ht=Math.min(Ht,ti+14+Ce((Kt-180)/1300)*75)),Gt&&Gt.r<900&&Gt.an<16*dr&&!a.falling&&(Ht=Ce((Gt.f.v2||c.vel).length()+(Gt.r-(Gt.f.big?190:150))*(Gt.f.big?.11:.2),56,oe.max))}if(a.free)(!Gt||Gt.f.car)&&(Ht=Gt&&Gt.r<1e3?Ce(60+(Gt.r-220)*.06,60,105):105);else if(re()&&!a.falling){let Kt=k.nearest(c.p);Kt&&(Ht=s.copy(Kt.f.p).sub(c.p).dot(V(c.q,r))/Kt.r>.3?Ce(82+(Kt.r-250)*.075,82,oe.max*.82):112)}let Tn=a.lever||0;Tn>0&&(Ht=pt(Ht,oe.max*1.08,Tn)),Tn<0&&(Ht=pt(Ht,50,-Tn)),z.thr?a.lever=Ce(Tn+z.thr*b*1.1,-1,1):Math.abs(Tn)<.12&&(a.lever=0),a.mode!=="fly"&&(Ht=125),c.thr=pt(c.thr,Ce((Ht-48)/(oe.max-48)+(Ht-c.v)*.02),qt(b,3)),c.v+=Ce((Ht-c.v)*.9,-38,28)*b-9.8*ee.y*.55*b,c.v=Ce(c.v,48,oe.max*1.3),c.vel.copy(V(c.q,o)).multiplyScalar(c.v),c.p.addScaledVector(c.vel,b);let En=Math.hypot(c.pit,xt)*c.v/9.8+1;c.pull=pt(c.pull,En,qt(b,5))},ke=(b,z,oe)=>{for(let Ge=0;Ge<z;Ge++)t.puff(b,Q(ie(-13,13)*oe,ie(9,34)*oe,ie(-13,13)*oe),2*oe,ie(8,15)*oe,ie(1.4,3),{c:[.17,.125,.085],a:.75,drag:1.4})},be=Qh({G:a,me:c,fx:t,on:n,W:i,L:I,shake:ae,after:K,shoot:(...b)=>bt(...b),fires:_,finish:(...b)=>X(...b)}),k=be,ge=rd({G:a,me:c,fx:t,on:n,W:i,L:I,shake:ae,after:K,shoot:(...b)=>bt(...b),fires:_,finish:(...b)=>X(...b)}),Ie=ad({G:a,me:c,fx:t,on:n,W:i,L:I,shake:ae,after:K,shoot:(...b)=>bt(...b),fires:_,finish:(...b)=>X(...b)}),Ue=()=>{be.hide(),be=a.mission===3?ge:a.mission===4?Ie:k},He=()=>be!==k,Ye=()=>be===Ie&&a.mode!=="menu",at=nd({G:a,me:c,fx:t,on:n,W:i,shake:ae,after:K,dirt:ke,shoot:(...b)=>bt(...b),fires:_}),Le=b=>Ce((b-.15)/.4),At={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1};return fe(),{get T(){return be},train:k,works:ge,ships:Ie,Fd:at,L:I,G:a,me:c,start:D,menu:fe,lead:R,H:Xt,SIDE:pi,BRIDGE:Xi,get shots(){return S},kill:de,hurt:we,ouch:Ke,finish:X,spin(b){return a.mode!=="fly"||a.falling||a.spin>-1.2?!1:(a.spin=.95,a.spinWay=b,!0)},update(b,z){a.t+=b,t.begin();for(let Ae=E.length-1;Ae>=0;Ae--)if((E[Ae][0]-=b)<=0){let ee=E.splice(Ae,1)[0][1];ee()}let oe=a.mode==="fly"&&!a.falling;oe||(z={...At}),a.mode==="menu"&&(R.addScaledVector(Xt,0),(c.p.distanceTo(Xi)<5e3||c.p.z>2e3)&&c.p.copy(R).addScaledVector(Xt,-1500),z.x=Math.sin(a.t*.16)*.12),le(b,z),a.calm-=b,a.shake=Math.max(0,a.shake-b*2.4),a.bite=Math.max(0,(a.bite||0)-b*7),a.kick=Math.max(0,(a.kick||0)-b*16),a.rough=0;for(let Ae of a.foes)if(Ae.state==="fly"||Ae.state==="tease"){s.copy(Ae.p).sub(c.p);let ee=s.length(),nt=s.dot(V(c.q,r))/ee,Qe=Ae.big?210:100;ee<Qe&&nt>.93&&(a.rough=Math.max(a.rough,(1-ee/Qe)*(Ae.big?1:.6)))}if(a.hurt=Math.max(0,a.hurt-b*1.6),a.flash=Math.max(0,a.flash-b*7),a.dark=Math.max(0,a.dark-b*.9),a.falling&&(a.falling+=b,a.dark=Ce((a.falling-1.7)/.8),a.falling>2.7&&gt()),a.free&&a.mode!=="menu")G(b,oe);else if(re()&&a.mode!=="menu")fr(be.dir(s)),be.update(b,oe),R.copy(be.head.p);else if(a.mode==="fly"||a.mode==="end"){if(R.addScaledVector(Xt,I().slow*b),!a.closing&&a.mode==="fly"){if(a.togo=Math.max(0,Is-R.distanceTo(s.copy(Xi).addScaledVector(Xt,-Is).setY(Vc))),a.togo<Is/2&&!B&&(B=!0,Be.say("half",!0),n.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D2\u05E9\u05E8",1.8)),a.togo<3600&&!U&&(U=!0,Be.say("near",!0),n.shout("\u05D4\u05DD \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D2\u05E9\u05E8!",2.2,"#ff9a7a")),U&&Math.random()<b*3&&a.togo<3600&&t.flak(s.copy(R).addScaledVector(Xt,ie(60,300)).addScaledVector(pi,ie(-200,200)).addScaledVector(rn,ie(-90,60)).clone()),v&&!a.falling&&!a.foes.some(ee=>ee.big&&ee.state==="fly")&&(x-=b)<0){let ee=s.copy(c.p).sub(R).dot(Xt);R.addScaledVector(Xt,Math.max(0,ee+1050)),a.foes=a.foes.filter(nt=>!nt.big||nt.state==="fall");for(let nt=0;nt<v;nt++){let Qe=rt(nt);a.foes.push(Qe),ft(Qe,.01)}v=0,n.shout("\u05E2\u05D5\u05D3 \u05DE\u05D1\u05E0\u05D4 \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA!",2.4,"#ffd45e"),Be.say("bandits",!0)}a.left>0&&a.togo<300?Ct():a.left<=0&&X(!0)}let Ae=a.foes.filter(ee=>!ee.big&&ee.state!=="gone"&&ee.state!=="fall").length;if(a.mode==="fly"&&!a.closing&&!Ae&&f<I().waves-(re()?1:0)&&!(v&&a.left<=v)&&(T-=b)<0&&a.left>1){let ee=f++%2?"bf":"fw";for(let nt=0;nt<I().pair;nt++)a.foes.push(xe(ee,nt));T=re()?26:12,Be.say("bandits",!0),n.shout("\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DC\u05E4\u05E0\u05D9\u05DD!",1.8,"#ff9a7a")}}if(a.mode!=="menu"&&Ne(b),oe&&!a.closing){for(let Ae of a.foes)if(Ae.big&&!Ae.car&&Ae.state==="fly"){s.copy(c.p).sub(Ae.p).applyQuaternion(Ae.qi);let ee=Math.abs(s.z),nt=Math.hypot(Math.max(0,Math.abs(s.x)-18),s.y);Ae.passT=(Ae.passT||0)-b,ee<13&&nt<20&&c.v>I().slow+22&&Ae.passT<0&&(Ae.passT=12,a.score+=300,a.slow=Math.max(a.slow||0,.45),a.shake=Math.max(a.shake,.35),Be.pass(r.copy(Ae.p).sub(c.p)),n.pulse(.8,180),n.shout("\u05DE\u05E2\u05D1\u05E8 \u05E6\u05DE\u05D5\u05D3! +300",1.2,"#7dffb0"))}}a.guns=0,a.rest=(a.rest??0)-b;for(let Ae of a.foes)Ae.burst&&a.guns++;for(let Ae of a.foes)if(Ae.flash=Math.max(0,Ae.flash-b*5),Ae.state!=="gone"&&(Ae.car||(Ae.state==="fall"?Se(Ae,b):Ae.big?ft(Ae,b):N(Ae,b)),oe&&Ae.state!=="gone"&&Ae.p.distanceToSquared(c.p)<(Ae.site?(mt[Ae.k].span+20)**2:900))){let ee=qe(Ae,s.copy(c.p).clone(),r.copy(c.p).addScaledVector(c.vel,b).clone(),1.6);ee&&a.calm<0&&(Ke(34/I().hurt,Ae.p,"ram"),a.mode==="fly"&&(a.calm=1.2),we(Ae,ee[0],24,c.p),t.spark(s.copy(c.p).addScaledVector(V(c.q,r),5).clone(),c.vel,8),c.pit+=.5)}a.foes.length>14&&!a.free&&(a.foes=a.foes.filter(Ae=>Ae.state!=="gone"||Ae.big)),a.mode==="fly"?Ee(b,z):(a.firing=!1,a.lead=a.mark=null,Be.guns(!1)),O-=b;for(let Ae=S.length-1;Ae>=0;Ae--){let ee=S[Ae];ee.t-=b,ee.o.copy(ee.p),ee.p.addScaledVector(ee.v,b);let nt=ee.t<0;if(ee.foe){s.copy(ee.p).sub(ee.o);let Qe=s.length(),Tt=Ce(r.copy(c.p).sub(ee.o).dot(s)/(Qe*Qe)),xt=r.copy(ee.o).addScaledVector(s,Tt).distanceTo(c.p);xt<2.3&&oe?(Ke(ee.dmg*ie(2.2,4),ee.o.clone().addScaledVector(ee.v,-1),ee.by),t.spark(s.copy(c.p).addScaledVector(V(c.q,r),3).add(Q(ie(-2,2),-.7,0).applyQuaternion(c.q)).clone(),c.vel,3),nt=!0):xt<9&&!ee.near&&(ee.near=!0,Math.random()<.5&&Be.whizz(r.sub(c.p)))}else for(let Qe of a.foes){if(Qe.state==="gone")continue;let Tt=qe(Qe,ee.o,ee.p,Qe.big?1.1:1.9);if(Tt&&ee.mate){t.spark(l.copy(ee.p).clone(),Qe.v2||Qe.vel||Qe.v,1),(!Qe.big||a.left>1||a.free)&&we(Qe,Tt[0],Qe.big?.5:.9,ee.p),nt=!0;break}if(Tt){let xt=l.copy(ee.o).lerp(ee.p,Math.min(1,Tt[1])).clone();t.spark(xt,Qe.v2||Qe.vel||Qe.v,2),a.bite=1,O<0&&(O=.075,Be.bite(),Be.hit(s.copy(xt).sub(c.p))),Math.random()<.16&&t.chunk(xt,Qe.v2||Qe.vel||Qe.v,1,.5,12),a.hits++,a.score+=5,we(Qe,Tt[0],1,xt),nt=!0;break}}if(nt){S.splice(Ae,1);continue}if(re()&&!ee.foe&&ee.p.y<i.h(ee.p.x,ee.p.z)){ee.p.y=i.h(ee.p.x,ee.p.z)+.5,ee.n%2?t.puff(ee.p,Q(ie(-2,2),ie(5,11),ie(-2,2)),.5,ie(2.5,4.5),ie(.5,.9),{c:Ye()?[.75,.8,.84]:[.24,.19,.13],a:.6,drag:1.5}):t.glow(ee.p,1.6,[1,.7,.35],.7,.05),S.splice(Ae,1);continue}(ee.foe||ee.n%2===0)&&t.tracer(ee.p,ee.v,ee.foe?.026:.022,ee.foe?[.55,1,.45]:[1,.42,.1],ee.foe?1.1:1)}for(let Ae=g.length-1;Ae>=0;Ae--){let ee=g[Ae];ee.t+=b;let nt=ee.v.length(),Qe=ee.aim;Qe&&Qe.state!=="gone"&&Qe.state!=="fall"&&(s.copy(Qe.p),Qe.site&&(s.y+=mt[Qe.k].mid[1]*.8),s.addScaledVector(Qe.v2||Qe.v,Qe.p.distanceTo(ee.p)/620).sub(ee.p).normalize(),ee.v.normalize().lerp(s,qt(b,2.6)).normalize().multiplyScalar(nt)),ee.v.addScaledVector(r.copy(ee.v).normalize(),(nt<560?420:0)*b);let Tt=ee.p.clone();ee.p.addScaledVector(ee.v,b),t.lay(ee.tr,ee.p),t.puff(ee.p,s.copy(ee.v).multiplyScalar(.9),.6,1.1,.08,{kind:3,c:[1,.7,.35],a:.9});let xt=ee.t>3.2||ee.p.y<i.h(ee.p.x,ee.p.z);for(let lt of a.foes)if(lt.state!=="gone"&&qe(lt,Tt,ee.p,lt.car?1.2:5)){xt=!0;break}if(xt&&re()&&ee.p.y<i.h(ee.p.x,ee.p.z)+4&&(ee.p.y=i.h(ee.p.x,ee.p.z)+2,Ye()?Ie.foam(ee.p,1.6):(be.R.hole(ee.p,7),ke(ee.p,11,.8))),xt){t.boom(ee.p,s.copy(ee.v).multiplyScalar(.12).clone(),re()?1.9:1.25),Be.boom(s.copy(ee.p).sub(c.p),re()?1.5:1.1),ae(ee.p,re()?300:150);for(let lt of a.foes){if(lt.state==="gone"||lt.state==="fall")continue;if(lt.car){let Ht=be.dist(lt,ee.p);lt.ground?Ht<14&&at.hurt(lt,30*(1.15-Ht/14)):Ht<15&&be.hurt(lt,52*(1.15-Ht/15),ee.p);continue}let Vt=lt.p.distanceTo(ee.p)*(lt.big?.55:.75);if(Vt<26){let Ht=s.copy(ee.p).sub(lt.p).applyQuaternion(lt.qi).x;lt.big?(we(lt,Ht<0?"e0":"e1",30,ee.p),lt.state==="fly"&&we(lt,Ht<0?"w0":"w1",26*(1.35-Vt/26),ee.p),lt.state==="fly"&&we(lt,"body",24,ee.p)):we(lt,"body",60,ee.p)}}t.drop(ee.tr),g.splice(Ae,1)}}for(let Ae=M.length-1;Ae>=0;Ae--){let ee=M[Ae];ee.t-=b,ee.v.y-=9.8*b,ee.v.multiplyScalar(Math.exp(-b*.35)),ee.p.addScaledVector(ee.v,b),ee.q.premultiply(u.setFromAxisAngle(ee.a,ee.w*b)),Math.random()<b*20&&ze(ee.p,ee.v,1.2,.1),ee.t<0&&M.splice(Ae,1)}for(let Ae=_.length-1;Ae>=0;Ae--){let ee=_[Ae];ee.t-=b,ee.n-=b,ee.n<0&&(ee.n=.75,t.puff(ee.p,Q(6,17,3),16*ee.k,75*ee.k,15,{a:.6,drag:.03,c:[.05,.048,.046],hot:.6})),ee.t<0&&_.splice(Ae,1)}let Ge=a.mode==="fly"&&!a.falling&&c.pull>3.1;Ge&&!a.tips&&(a.tips=[0,1].map(()=>t.trail({w0:.1,w1:1.1,life:1.5,a:.55,c:[.8,.82,.85],gap:6}))),a.tips&&(a.tips.forEach((Ae,ee)=>{Ge?t.lay(Ae,s.set((ee?1:-1)*5.3,-.8,.3).applyQuaternion(c.q).add(c.p),Ce((c.pull-3.1)*.8)):t.drop(Ae)}),Ge||(a.tips=null));let vt=1-a.hull/Y().hull;a.mode==="fly"&&vt>.62&&(Z||(Z=t.trail({w0:1,w1:8,life:5,a:.5})),t.lay(Z,s.set(0,-.5,4).applyQuaternion(c.q).add(c.p)),Math.random()<b*22&&t.puff(s.set(ie(-.4,.4),-.75,-3).applyQuaternion(c.q).add(c.p),r.copy(c.vel).multiplyScalar(.86),.5,1.8,.4,{a:.3*vt,drag:0})),a.mode==="fly"&&(a.hull=Math.min(Y().hull,a.hull+(a.hurt<=0?b*1.1:0)))},mate:A,draw(){for(let b of a.foes)b.big&&!b.car&&b.state==="fly"&&b.v2&&mt[b.k].eng.forEach((z,oe)=>{!b.burn[oe]&&!b.trails[oe]&&t.vapour(o.set(z[0],z[1],z[2]+8).applyQuaternion(b.q).add(b.p),Xt)});a.mode!=="menu"&&e.put(A.k,A.p,A.q,c.p,{}),re()&&a.mode!=="menu"&&(at.begin(),be.draw(c.p),a.free&&at.draw(c.p,be.stock),be.last(),at.last());for(let b of a.foes)b.state!=="gone"&&!b.car&&e.put(b.k,b.p,b.q,c.p,b);for(let b of M)e.put(b.k,b.p,b.q,c.p,{only:b.only,soot:.7})}}}async function cd(i){let e=Gi("glove"),t=await Fn("glove.webp"),n=e.attributes.position,s=e.attributes.normal,r=n.count,o=.0082,l=[],u=h=>{let d=new Float32Array(r*3),c=Q(),a=-3.4,v=8.1,x=3.15;for(let S=0;S<r;S++){let g=n.getX(S),p=n.getY(S),M=n.getZ(S),_=Ce((g-3.1)/1.3)*Ce((p+13)/3)*(p<1.4?1:0)*(p>-13?1:0);if(g>3.6+Math.max(0,(p+4)*.12)&&p<1.5&&p>-12.5&&h>0){let y=1.25*h*Ce((g-3.2)/1.6),w=g-3.2,f=M-v+.5,T=Math.cos(y),R=Math.sin(y);g=3.2+w*T-f*R*.4,M=v-.5+w*R+f*T,p=pt(p,p*.55-5.4,h*Ce((g-2.6)/1.4))}else if(p>a){let y=(p-a)*h,w=Math.min(3.3,y/x),f=v+x-M,T=a+Math.sin(w)*f,R=v+x-Math.cos(w)*f;p=h<.02?p:T,M=h<.02?M:R}d[S*3]=g,d[S*3+1]=p-a,d[S*3+2]=M-v-x}return d};for(let h of[!1,!0]){let d=new Bt,c=_=>{if(h)for(let m=0;m<_.length;m+=3)_[m]*=-1;return _},a=c(u(1)),v=c(u(.12));d.setAttribute("position",new Yt(a,3)),d.setAttribute("open",new Yt(v,3)),d.setAttribute("uv",e.attributes.uv);let x=e.index.array.slice();if(h)for(let _=0;_<x.length;_+=3)[x[_],x[_+1]]=[x[_+1],x[_]];d.setIndex(new Yt(x,1));{let _=new Map,m=[],y=new Int32Array(r);for(let E=0;E<r;E++){let B=[n.getX(E),n.getY(E),n.getZ(E)].map(O=>Math.round(O*200)).join(),U=_.get(B);U===void 0&&(_.set(B,U=m.length),m.push(Q())),y[E]=U}let w=Q(),f=Q(),T=Q();for(let E=0;E<x.length;E+=3){w.fromArray(a,x[E]*3),f.fromArray(a,x[E+1]*3).sub(w),T.fromArray(a,x[E+2]*3).sub(w),f.cross(T);for(let B=0;B<3;B++)m[y[x[E+B]]].add(f)}let R=new Float32Array(r*3);for(let E=0;E<r;E++)m[y[E]].clone().normalize().toArray(R,E*3);d.setAttribute("normal",new Yt(R,3))}let S={uH:{value:new yt},uOp:{value:0},uA:{value:t},uM:{value:new yt},u0:{value:Q()},u1:{value:Q()},u2:{value:Q()}},g=new ht(d,Nt("varying vec3 vN; varying vec2 vU;",`vec3 p=mix(position,open,uOp)*${o}; vec4 w=uH*vec4(p,1.); vP=(uM*w).xyz; vN=mat3(uM)*mat3(uH)*normal; vU=uv;`,"vec3 t=texture2D(uA,vU).rgb; float l=dot(t,vec3(.3,.5,.2)), w=ns(vec3(vU*23.,1.)); t=mix(vec3(.10,.048,.02),vec3(.27,.145,.065),smoothstep(.0,.55,l+w*.16)); c=lit(vP,normalize(vN),t,.52,vec3(.04),.75,.8);",{vdef:"attribute vec3 open; uniform mat4 uH,uM; uniform float uOp;",def:"uniform sampler2D uA;",u:S}));g.frustumCulled=!1,i.add(g);let p=new _s(1,1,1,18,34,!0),M=new ht(p,Nt("varying vec3 vN,vO;","float t=position.y+.5, a=atan(position.x,position.z); vec3 A=mix(u0,u1,t), B=mix(u1,u2,t); vec3 q=mix(A,B,t), T=normalize(mix(u1-u0,u2-u1,t)), X=normalize(cross(T,vec3(.01,1.,.02))), Y=cross(X,T); float r=mix(.043,.072,smoothstep(0.,.45,t)); r=mix(r,.086,smoothstep(.6,1.,t)); r*=1.+.055*sin(t*52.+sin(a*2.)*1.6)*(1.-t*.4)+.03*sin(t*31.-a*3.); r=mix(.05,r,smoothstep(0.,.045,t)); vec3 d=X*sin(a)+Y*cos(a); vP=(uM*vec4(q+d*r,1.)).xyz; vN=mat3(uM)*normalize(d-T*.16*cos(t*52.+sin(a*2.)*1.6)); vO=vec3(a,t,0.);","float w=ns(vec3(vO.x*3.,vO.y*26.,1.)), g=ns(vec3(vO.x*30.,vO.y*200.,4.)); vec3 ab=mix(vec3(.075,.036,.018),vec3(.20,.105,.048),w*.7+g*.3); if(vO.y<.13) ab=vec3(.05,.03,.018)*(.6+.8*step(.5,fract(vO.x*14.))); c=lit(vP,normalize(vN),ab,.5,vec3(.04),.7,.75);",{vdef:"uniform vec3 u0,u1,u2; uniform mat4 uM;",u:S,side:kt}));M.frustumCulled=!1,i.add(M),l.push({left:h,hand:g,sleeve:M,u:S})}return l}var Yn=(i,e)=>i.font=`${e}px Secular, sans-serif`;function ud(i){let e=[],t=new xn(2,2);for(let s=0;s<16;s++){let r=new ht(t,new ln({transparent:!0,depthTest:!1,depthWrite:!1,blending:dn,uniforms:{v:{value:1},k:{value:0},col:{value:new It},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k,a,v; uniform vec3 col; varying vec2 u; float L(float d,float w){ float e=fwidth(d); return smoothstep(w+e,w-e,abs(d)); }
    void main(){ float r=length(u), x=0.; if(k<.5) x=max(L(r-.72,.055),smoothstep(.13,.09,r)); else if(k<1.5){ vec2 q=abs(u); float b=max(q.x,q.y); x=L(b-.86,.035)*step(.52,min(q.x,q.y)); } else if(k<2.5){ vec2 q=vec2(abs(u.x),u.y); float d=max(dot(q-vec2(0.,.8),normalize(vec2(1.,.62))),-(q.y+.55)-0.); float d2=dot(q-vec2(0.,.05),normalize(vec2(1.,.62))); x=smoothstep(.03,-.03,d)*smoothstep(-.03,.03,d2); } else if(k<3.5) x=smoothstep(.5,.4,abs(u.x)+abs(u.y)); else if(k<4.5) x=L(r-.6,.045); else if(k<5.5){ float an=atan(u.x,u.y)/6.2832+.5; x=max(L(r-.9,.05)*step(an,v),L(r-.9,.05)*.22); } else if(k<6.5){ vec2 q=abs(u); x=L(q.x-q.y,.075)*step(.45,q.x)*step(q.x,.95); } else if(k>7.5){ x=max(L(r-.82,.07),max(L(u.x,.045),L(u.y,.045))*step(.32,r)*step(r,.82)); x=max(x,smoothstep(.15,.10,r)); } else x=smoothstep(.09,.0,abs(r-.86))*smoothstep(.45,.15,abs(atan(u.x,u.y))); float s=x; if(s*a<.01) discard; gl_FragColor=vec4(col,s*a); }`}));r.renderOrder=20,r.frustumCulled=!1,r.visible=!1,i.add(r),e.push(r)}let n=0;return{begin(){n=0},put(s,r,o,l,u,h=1,d=0,c=40,a=1){if(n>=e.length)return;let v=e[n++];v.visible=!0,v.position.copy(r).multiplyScalar(c),v.scale.setScalar(o*c),v.quaternion.copy(u),d&&v.rotateZ(d),v.material.uniforms.k.value=s,v.material.uniforms.col.value.set(l),v.material.uniforms.a.value=h,v.material.uniforms.v.value=a},end(){for(let s=n;s<e.length;s++)e[s].visible=!1}}}var Ii=1600,Ds=1e3,Ns=[2.72,1.7];function hd(){let i=cr(Ns[0],Ns[1],Ii),e=[];i.renderOrder=30;let t="menu",n="#26241c",s="#a8260f",r="rgba(38,36,28,.62)",o=(a,v,x,S,g,p=n,M="center")=>{Yn(a,g),a.textAlign=M,a.fillStyle=p,a.fillText(v,x,S)},l=Object.assign(document.createElement("canvas"),{width:Ii,height:Ds});{let a=l.getContext("2d");a.fillStyle="#3b2c1d",a.beginPath(),a.roundRect(4,4,Ii-8,Ds-8,34),a.fill(),a.strokeStyle="#1f160d",a.lineWidth=8,a.stroke(),a.save(),a.shadowColor="rgba(0,0,0,.55)",a.shadowBlur=22,a.shadowOffsetY=6;let v=a.createLinearGradient(0,0,Ii,Ds);v.addColorStop(0,"#e6dabb"),v.addColorStop(.6,"#dccfab"),v.addColorStop(1,"#cdbd93"),a.fillStyle=v,a.fillRect(34,34,Ii-68,Ds-68),a.restore();for(let S=0;S<5200;S++)a.fillStyle=`rgba(${S%2?"90,70,35":"255,250,230"},${Math.random()*.11})`,a.fillRect(34+Math.random()*(Ii-70),34+Math.random()*(Ds-70),1+Math.random()*3,1+Math.random()*3);a.strokeStyle="rgba(90,65,30,.13)",a.lineWidth=3;for(let S of[Ii/3,Ii*2/3])a.beginPath(),a.moveTo(S,34),a.lineTo(S+3,Ds-34),a.stroke();let x=a.createLinearGradient(0,0,0,62);x.addColorStop(0,"#c9c6bb"),x.addColorStop(1,"#6f6c62"),a.fillStyle=x,a.beginPath(),a.roundRect(Ii/2-150,0,300,46,12),a.fill()}let u=(a,v,x,S,g,p,M,_)=>{e.push([v,x,S,g,p]),a.fillStyle=_?"rgba(255,252,238,.85)":M?"rgba(255,250,232,.6)":"rgba(255,250,232,.26)",a.fillRect(x,S,g,p),a.strokeStyle=_?n:"rgba(38,36,28,.45)",a.lineWidth=_?6:3,a.strokeRect(x,S,g,p),M&&(a.strokeStyle=s,a.lineWidth=8,a.lineJoin="round",a.beginPath(),a.moveTo(x-7,S-4),a.lineTo(x+g+5,S-7),a.lineTo(x+g+7,S+p+5),a.lineTo(x-5,S+p+7),a.lineTo(x-8,S-12),a.stroke(),p>200&&(a.lineWidth=11,a.lineCap="round",a.beginPath(),a.moveTo(x+22,S+36),a.lineTo(x+38,S+54),a.lineTo(x+70,S+14),a.stroke()))},h=(a,v,x,S,g,p,M,_,m)=>{e.push([v,x,S,g,p]),a.save(),a.shadowColor="rgba(0,0,0,.4)",a.shadowBlur=m?20:8,a.shadowOffsetY=5,a.fillStyle=m?"#c93217":s,a.beginPath(),a.roundRect(x,S,g,p,14),a.fill(),a.restore(),a.strokeStyle="rgba(255,240,205,.6)",a.lineWidth=4,a.beginPath(),a.roundRect(x+9,S+9,g-18,p-18,8),a.stroke(),o(a,M,x+g/2,S+p/2+4,_,"#fff4da")},d=(a,v,x,S)=>{a.save(),a.translate(v,x),a.transform(1,-.05,-.2,1,0,0),a.direction="ltr",a.lineJoin="round",Yn(a,S),a.textAlign="right",a.strokeStyle=n,a.lineWidth=S*.17,a.strokeText("Mustang",0,0),a.fillStyle="#f0b429",a.fillText("Mustang",0,0),a.restore(),a.direction="rtl"},c=(a,v,x,S,g,p)=>{a.save(),a.translate(x,S),a.rotate(-.16),a.globalAlpha=.82,Yn(a,g);let M=a.measureText(v).width+g*.9;a.strokeStyle=p,a.lineWidth=g*.09,a.strokeRect(-M/2,-g*.78,M,g*1.5),o(a,v,0,g*.05,g,p),a.restore()};return i.paint=(a,v,x)=>i.draw([t=x.mode,a.kind,a.level,v,x.flip,x.how,a.score,a.mission,x.wait,a.mission===9&&a.kills].join(),(S,g,p)=>{e.length=0;let M=a.mission>1,_=a.mission===9;if(S.drawImage(l,0,0),t==="menu"){d(S,g-84,132,104),[["1","\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",904,152],["2","\u05D4\u05E8\u05DB\u05D1\u05EA",776,116],["3","\u05D4\u05DE\u05E4\u05E2\u05DC",648,116],["4","\u05D4\u05E6\u05D9",544,92],["9","\u05D7\u05D5\u05E4\u05E9\u05D9",420,112]].forEach(([m,y,w,f])=>{u(S,"mission:"+m,w,66,f,78,a.mission===+m,v==="mission:"+m),o(S,y,w+f/2,107,32)});{let m={1:i.map,2:i.map2,3:i.map3,4:i.map4,9:i.map2}[a.mission],y=a.mission===3,w=a.mission===4;S.save(),S.translate(330,y||w||_?432:420),S.scale(.92,.92),S.rotate(-.028),S.shadowColor="rgba(0,0,0,.45)",S.shadowBlur=16,S.shadowOffsetY=6,S.fillStyle="#f7f2e2",S.fillRect(-258,-300,516,600),S.shadowColor="transparent";let f=484;if(m){S.drawImage(m.c,-f/2,-284,f,f);let T=U=>[U[0]/m.N*f-f/2,U[1]/m.N*f-284],R=(U,O,H)=>{Yn(S,34);let Z=S.measureText(U).width;S.fillStyle="rgba(247,242,226,.88)",S.fillRect(O-Z/2-10,H-24,Z+20,46),o(S,U,O,H+2,34,s)},E=T(m.a),B=T(m.b);y?R("\u05D4\u05DE\u05E4\u05E2\u05DC",B[0],B[1]+92):w?(R("\u05D4\u05E6\u05D9",E[0],E[1]+62),R("\u05D7\u05D5\u05E3 \u05D4\u05E0\u05D7\u05D9\u05EA\u05D4",B[0],B[1]-34)):_?(R("\u05D2\u05F3\u05D9\u05E4\u05D9\u05DD \u05D5\u05D8\u05E0\u05E7\u05D9\u05DD",E[0]+130,E[1]+58),R("\u05E8\u05DB\u05D1\u05EA",B[0]-60,B[1]-40)):M?(R("\u05D4\u05E8\u05DB\u05D1\u05EA",E[0]+30,E[1]+52),R("\u05D4\u05EA\u05D7\u05E0\u05D4",B[0]-6,B[1]-62)):(R("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",E[0]+150,E[1]+6),R("\u05D4\u05D2\u05E9\u05E8",B[0]+6,B[1]+62))}o(S,y?"\u05DE\u05E4\u05E2\u05DC \u05D4\u05D8\u05E0\u05E7\u05D9\u05DD, 1944":w?"\u05D4\u05E6\u05D9 \u05D4\u05D2\u05E8\u05DE\u05E0\u05D9, 1944":_?"\u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1, 1944":M?"\u05D4\u05DE\u05E1\u05D9\u05DC\u05D4 \u05DC\u05E0\u05D5\u05D9\u05D1\u05D5\u05E8\u05D2, 1944":"\u05D4\u05D3\u05E0\u05D5\u05D1\u05D4, 1944",0,250,36,n),S.restore()}["p51","spit","f6f"].forEach((m,y)=>{let w=mt[m],f=292,T=g-70-(y+1)*f-y*22,R=200,E=a.kind===m;u(S,"kind:"+m,T,R,f,350,E,v==="kind:"+m),i.pics&&S.drawImage(i.pics[m],T+4,R+6,f-8,(f-8)*380/640),o(S,w.name,T+f/2,R+196,38),[["\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",w.max/190],["\u05D6\u05E8\u05D9\u05D6\u05D5\u05EA",(w.roll/2.25+w.turn/1.12)/2],["\u05D7\u05D5\u05D6\u05E7",w.hull/150]].forEach(([B,U],O)=>{let H=R+240+O*36;o(S,B,T+f-22,H,28,n,"right");for(let Z=0;Z<5;Z++)S.beginPath(),S.arc(T+f-140-Z*27,H-1,9,0,7),S.fillStyle=Z<Math.round(U*5)?n:"rgba(38,36,28,.18)",S.fill()})}),_?(S.fillStyle="rgba(61,106,44,.13)",S.fillRect(g-70-920,592,920,92),o(S,"\u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA. \u05DC\u05E8\u05D3\u05D5\u05E3, \u05DC\u05D9\u05E8\u05D5\u05EA \u05D5\u05DC\u05D9\u05D4\u05E0\u05D5\u05EA",g-530,640,42,"#2f5520")):ra.forEach((m,y)=>{let f=g-70-(y+1)*292-y*22,T=592;u(S,"level:"+y,f,T,292,92,a.level===y,v==="level:"+y),o(S,m.name,f+292-24,T+48,46,n,"right"),o(S,a.mission===3?`${19+[4,5,7][y]} \u05DE\u05D8\u05E8\u05D5\u05EA`:a.mission===4?`${m.ships} \u05D0\u05D5\u05E0\u05D9\u05D5\u05EA`:M?`${m.cars.length} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA`:`${m.n+m.more} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD`,f+24,T+48,32,r,"left")}),h(S,"go",g-70-920,726,920,122,M&&x.wait?{2:"\u05D4\u05E8\u05DB\u05D1\u05EA \u05D1\u05D3\u05E8\u05DA\u2026",3:"\u05D4\u05DE\u05E4\u05E2\u05DC \u05D1\u05D3\u05E8\u05DA\u2026",4:"\u05D4\u05E6\u05D9 \u05D1\u05D3\u05E8\u05DA\u2026",9:"\u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1 \u05D1\u05D3\u05E8\u05DA\u2026"}[a.mission]:"\u05DC\u05D4\u05DE\u05E8\u05D9\u05D0",78,v==="go"),u(S,"flip",90,726,480,122,!1,v==="flip"),o(S,"\u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D0\u05DC\u05D9\u05DA:",330,768,32,r),o(S,x.flip?"\u05D4\u05D0\u05E3 \u05D9\u05D5\u05E8\u05D3":"\u05D4\u05D0\u05E3 \u05E2\u05D5\u05DC\u05D4",330,814,40),o(S,x.how,g/2,912,34,n)}else{let m=t==="end";d(S,g-80,120,84),o(S,m?"\u05D3\u05D5\u05D7 \u05DE\u05E9\u05D9\u05DE\u05D4":"\u05D4\u05E4\u05E1\u05E7\u05D4",g/2-40,130,88,n),m?(o(S,a.mission===3?a.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E2\u05DC \u05D4\u05D5\u05E9\u05DE\u05D3":a.why||`${a.left} \u05DE\u05D8\u05E8\u05D5\u05EA \u05E0\u05E9\u05D0\u05E8\u05D5`:a.mission===4?a.won?"\u05DB\u05DC \u05D4\u05E6\u05D9 \u05D4\u05D5\u05D8\u05D1\u05E2, \u05D4\u05D7\u05D5\u05E3 \u05E0\u05D9\u05E6\u05DC":a.why||`${a.left} \u05D0\u05D5\u05E0\u05D9\u05D5\u05EA \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D7\u05D5\u05E3`:M?a.won?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4":a.why||`${a.left} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05EA\u05D7\u05E0\u05D4`:a.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5, \u05D4\u05D2\u05E9\u05E8 \u05E0\u05D9\u05E6\u05DC":a.why||`${a.left} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8`,g/2-40,214,44,r),[[a.mission===3?"\u05DE\u05D8\u05E8\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DE\u05D3\u05D5":a.mission===4?"\u05D0\u05D5\u05E0\u05D9\u05D5\u05EA \u05E9\u05D4\u05D5\u05D8\u05D1\u05E2\u05D5":M?"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DE\u05D3\u05D5":"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",`${a.all-a.left} \u05DE\u05EA\u05D5\u05DA ${a.all}`],["\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",a.kills-(a.all-a.left)-(a.tanks||0)],["\u05E4\u05D2\u05D9\u05E2\u05D5\u05EA",a.shots?Math.round(a.hits/a.shots*100)+"%":"0%"],["\u05E0\u05D9\u05E7\u05D5\u05D3",a.score.toLocaleString("en")],["\u05E9\u05D9\u05D0",a.record?"\u05E9\u05D9\u05D0 \u05D7\u05D3\u05E9!":(a.best||0).toLocaleString("en")]].forEach(([y,w],f)=>{let T=312+f*82;o(S,y,g-190,T,46,n,"right"),o(S,String(w),640,T,50,f===4&&a.record?s:n,"left"),S.strokeStyle="rgba(38,36,28,.3)",S.lineWidth=2,S.beginPath(),S.moveTo(630,T+38),S.lineTo(g-180,T+38),S.stroke()}),c(S,a.won?"\u05D4\u05D5\u05E9\u05DC\u05DE\u05D4":"\u05E0\u05DB\u05E9\u05DC\u05D4",360,470,104,a.won?"#3d6a2c":s)):[...x.help].forEach((y,w)=>{Yn(S,44);let f=S.measureText(y).width;o(S,y,g/2,290+w*84,Math.min(44,44*(g-200)/f))}),h(S,m?"go":"on",g/2+20,760,640,130,m?"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD":"\u05DC\u05D4\u05DE\u05E9\u05D9\u05DA",68,v===(m?"go":"on")),u(S,"menu",g/2-660,760,640,130,!1,v==="menu"),o(S,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",g/2-340,828,56)}}),i.at=(a,v)=>{let x=(a/Ns[0]+.5)*Ii,S=(.5-v/Ns[1])*Ds;return e.find(([,g,p,M,_])=>x>g&&x<g+M&&S>p&&S<p+_)?.[0]||""},i.hot=e,i.next=(a,v,x)=>{let S=e.find(m=>m[0]===a);if(!S)return e.find(m=>m[0]==="go"||m[0]==="on")?.[0]||"";let g=S[1]+S[3]/2,p=S[2]+S[4]/2,M=a,_=1e9;for(let m of e){if(m===S)continue;let y=m[1]+m[3]/2-g,w=m[2]+m[4]/2-p,f=y*v+w*x,T=Math.abs(y*x)+Math.abs(w*v);if(f<40)continue;let R=f+T*1.6;R<_&&(_=R,M=m[0])}return M},i}var pd=new Float64Array(1),dd=new Int32Array(pd.buffer);function md(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let w of n)s+=w.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,l=e*.5,u=Math.pow(10,Math.log10(1/e)),h=l*u,d=new Float64Array(r*s),c=0;for(let w of n){let f=w.itemSize;for(let T=0;T<r;T++)for(let R=0;R<f;R++){let E=Math.trunc(w.getComponent(T,R)*u+h)+0;d[T*s+c+R]=E===E?E:.5}c+=f}let a=1;for(;a<r*2;)a<<=1;let v=a-1,x=new Uint32Array(a).fill(4294967295),S=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),p=new Uint32Array(o),M=0;for(let w=0;w<o;w++){let f=t?t.getX(w):w,T=S[f];if(T===4294967295){let R=f*s,E=-2128831035;for(let U=0;U<s;U++)pd[0]=d[R+U],E^=dd[0]^dd[1],E=Math.imul(E,2654435761),E^=E>>>16;E=Math.imul(E,2246822507),E^=E>>>13,E=Math.imul(E,3266489909),E^=E>>>16;let B=E&v;for(;;){let U=x[B];if(U===4294967295){g[M]=f,T=M++,x[B]=f;break}let O=U*s,H=!0;for(let Z=0;Z<s;Z++)if(d[O+Z]!==d[R+Z]){H=!1;break}if(H){T=S[U];break}B=B+1&v}S[f]=T}p[w]=T}let _=g.subarray(0,M),m=new Map,y=i.clone();for(let w in i.attributes)y.setAttribute(w,fd(i.attributes[w],_,m));for(let w in i.morphAttributes)y.morphAttributes[w]=i.morphAttributes[w].map(f=>fd(f,_,m));return y.setIndex(M>65535?new vs(p.buffer,1):new gs(p,1)),y}function fd(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let u=new s.array.constructor(e.length*r);for(let h=0;h<e.length;h++)for(let d=0;d<r;d++)u[h*r+d]=s.array[e[h]*r+d];o=n?new s.constructor(u,r,s.meshPerAttribute):new i.constructor(u,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let l=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return l.name=i.name,n||(l.gpuType=i.gpuType),l}var Gc=i=>282*i+418*i*i*i,vv=i=>{let e=Ce(i/700,-1,1);for(let t=0;t<7;t++)e-=(Gc(e)-i)/(282+1254*e*e);return e},pr=(i,e,t)=>{let n=Ce((t-i)/(e-i));return n*n*(3-2*n)},gd=i=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${i},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`;async function vd(i,e){let t=nn||sn,n=await(await os("rail.bin")).arrayBuffer(),s=new DataView(n).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s))),o=4+s,l=te=>{let de=new Int16Array(n,o,te);return o+=te*2,de},u=te=>{let de=new Uint8Array(n,o,te);return o+=te,de},{X0:h,X1:d,PIECES:c}=r,a=Float32Array.from(l(r.line),te=>te/4),v=Float32Array.from(l(r.route*2),te=>te/5),x=l(r.houses*6),S=l(r.trees*2),g=u(r.trees),p=u(r.trees*3),M=(d-h)/c,_=await Promise.all(Array.from({length:c},(te,de)=>Fn(`rail_${de}.webp`,{aniso:t?4:12,size:sn?[1024,512]:0}))),m=new Pn;m.visible=!1,i.add(m);let y=(te,de,Te)=>(te.frustumCulled=!1,te.renderOrder=de,te.box=Te,m.add(te),te),w=e.h,f=r.line,T=te=>{let de=Ce((te-h)/(d-h)*(f-1),0,f-1.001),Te=Math.floor(de);return pt(a[Te],a[Te+1],de-Te)},R=Float32Array.from({length:f},(te,de)=>w(h+de/(f-1)*(d-h),a[de])),E=R.map((te,de)=>{let Te=0,ae=0;for(let we=-18;we<=18;we++){let $e=Math.exp(-we*we/120);Te+=R[Ce(de+we,0,f-1)]*$e,ae+=$e}return Te/ae}),B=te=>{let de=Ce((te-h)/(d-h)*(f-1),0,f-1.001),Te=Math.floor(de);return pt(E[Te],E[Te+1],de-Te)},U=(te,de)=>{let Te=w(te,de);if(te<h||te>d)return Te;let ae=Math.abs(de-T(te));return ae>160?Te:pt(Te,B(te),pr(160,14,ae)*pr(h,h+200,te)*pr(d,d-200,te))},O=t?34:68,H=t?26:44;_.forEach((te,de)=>{let Te=[],ae=[],we=[];for(let qe=0;qe<=H;qe++)for(let Ke=0;Ke<=O;Ke++){let tt=h+(de+Ke/O)*M,gt=qe/H*2-1,X=T(tt)+Gc(gt);Te.push(tt,U(tt,X),X),ae.push(Ke/O,qe/H)}for(let qe=0;qe<H;qe++)for(let Ke=0;Ke<O;Ke++){let tt=qe*(O+1)+Ke;we.push(tt,tt+O+1,tt+1,tt+1,tt+O+1,tt+O+2)}let $e=new Bt;$e.setAttribute("position",new dt(Te,3)),$e.setAttribute("uv",new dt(ae,2)),$e.setIndex(we),y(new ht($e,Nt("varying vec2 vU;","vP=position-uO; vU=uv;",e.skin+(t?" c*=1.+(1.-smoothstep(60.,420.,d))*(ns(vec3(w.xz*2.3,5.))-.5)*.6;":"").concat(t?"":" { float q=1.-smoothstep(60.,420.,d); if(q>0.) c*=1.+q*((ns(vec3(w.xz*2.3,5.))-.5)*.5+(ns(vec3(w.xz*.9,2.))-.5)*.3); }")+` al=smoothstep(1.,.88,abs(vU.y*2.-1.))*smoothstep(${h}.,${h+160}.,w.x)*smoothstep(${d}.,${d-160}.,w.x);`,{blend:dn,write:!0,def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:te},uS:{value:e.shade},uW:{value:0}},vend:gd("1.012")})),-5,[Q(h+(de+.5)*M,20,T(h+(de+.5)*M)),1e3])});let Z=(r.route-1)*10,re=(te,de)=>{let Te=Ce(te/10,0,r.route-1.001),ae=Math.floor(Te),we=Te-ae;return de.x=pt(v[ae*2],v[ae*2+2],we),de.z=pt(v[ae*2+1],v[ae*2+3],we),de.y=B(de.x)+.72*zt,de};{let te=[],de=[],Te=[],ae=[[-4.6,-.6],[-2.5,.42],[2.5,.42],[4.6,-.6]],we=Q(),$e=Q();for(let Ke=0;Ke<r.route;Ke++){re(Ke*10-5,we),re(Ke*10+5,$e);let tt=$e.x-we.x,gt=$e.z-we.z,X=Math.hypot(tt,gt)||1;re(Ke*10,we);for(let[Ct,ft]of ae)te.push(we.x-gt/X*Ct*zt,we.y+(ft-.72)*zt,we.z+tt/X*Ct*zt),de.push(Ct,Ke*10);if(Ke)for(let Ct=0;Ct<3;Ct++){let ft=(Ke-1)*4+Ct;Te.push(ft,ft+4,ft+1,ft+1,ft+4,ft+5)}}let qe=new Bt;qe.setAttribute("position",new dt(te,3)),qe.setAttribute("uv",new dt(de,2)),qe.setIndex(Te),y(new ht(qe,Nt("varying vec2 vU;","vP=position-uO; vU=uv;","vec3 w=vP+uO; float d=length(vP), n=ns(w*3.1), n2=ns(w*.35); vec3 t=mix(vec3(.13,.115,.10),vec3(.25,.23,.205),n*.6+n2*.4); float fw=fwidth(vU.y), sl=smoothstep(.0,.06+fw,.21-abs(fract(vU.y/.72)-.5)*.72)*step(abs(vU.x),1.62); sl=mix(sl,.5*step(abs(vU.x),1.62),smoothstep(.25,.8,fw)); t=mix(t,vec3(.085,.062,.045)*(.7+.6*n),sl*.85); t=mix(t,vec3(.07,.055,.045),smoothstep(.5,.0,abs(abs(vU.x)-.9))*.45); float fx=fwidth(vU.x), r=smoothstep(.075+fx,.075-fx*.3,abs(abs(vU.x)-.9))*min(1.,.16/(fx+.001)); vec3 v=normalize(vP), rf=reflect(v,vec3(0.,1.,0.)); c=t*(SC*uSun.y*.62+vec3(.36,.47,.66)*.9); c=mix(c,vec3(.16,.15,.15)*SC*.5+sky(rf)*.55+SC*pow(max(dot(rf,uSun),0.),40.)*.8,r); c=air(c,vP);",{side:kt,vend:gd("1.004")})),-5)}let I=new Map,Y=te=>{let de=new Nr(1,te);return de.deleteAttribute("normal"),de.deleteAttribute("uv"),md(de,.001)},K=as?[Y(2),Y(1),Y(0)]:[Y(1),Y(0)];for(let te=0;te<r.trees;te++){let de=S[te*2]/5,Te=S[te*2+1]/5;if(Math.abs(de+2250)<345&&Math.abs(Te-6775)<205)continue;let ae=Math.floor((de-h)/380)*2+(Math.abs(Te-T(de))>260?1:0);(I.get(ae)||I.set(ae,[]).get(ae)).push(te)}let V=Nt("varying vec3 vN,vC,vL; varying float vH;","float id=fract(iT.x*.731+iT.z*.317), dark=dot(iC,vec3(.33)); float cone=step(.66-smoothstep(.34,.2,dark)*.3,id); vec3 p=position; float k=.72+.56*ns(p*2.3+iT.xzy*.7); p*=k; float t=clamp(p.y*.5+.5,0.,1.); vec3 q=mix(vec3(p.x*1.04,p.y*1.12+1.02,p.z*1.04),vec3(p.x*mix(1.0,.16,t),t*3.7,p.z*mix(1.0,.16,t)),cone); vP=vec3(iT.x,iT.y,iT.z)+q*iT.w-uO; vN=normalize(mix(position,vec3(position.x,.45,position.z),cone)); vL=position*2.+id*9.; vH=mix(p.y*.5+.5,t*.8+.2,cone); vec2 su=(iT.xz)/36000.+.5; float sh=texture2D(uS,su).r; vC=pow(iC*(.86+.26*fract(id*7.3)),vec3(2.2))*vec3(1.04,1.,.72)*mix(vec3(.34,.42,.50),vec3(1.95,1.76,1.40),sh);",(t?"float n=smoothstep(.2,.8,ns(vL*3.6)); vec3 N=normalize(normalize(vN)+(n-.5)*.8); float nl=clamp(dot(N,uSun)*.7+.30,0.,1.); c=vC*(.18+1.25*nl)*(.22+.85*clamp(vH,0.,1.))*(.45+.92*n);":"float far=smoothstep(160.,700.,length(vP)); float n=ns(vL*2.4)*.45+ns(vL*6.3)*.35+ns(vL*15.)*.2; n=mix(smoothstep(.22,.78,n),.5,far*.5); vec3 N=normalize(normalize(vN)+(vec3(ns(vL*4.),ns(vL*4.+7.),ns(vL*4.+13.))-.5)*1.3); float nl=clamp(dot(N,uSun)*.7+.30,0.,1.); c=vC*(.16+1.25*nl)*(.22+.85*clamp(vH,0.,1.))*(.38+1.05*n); ")+"c+=vC*pow(max(dot(normalize(vP),uSun),0.),4.)*.5; c=air(c,vP);",{vdef:"attribute vec4 iT; attribute vec3 iC; uniform sampler2D uS; float h2(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); } float ns(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h2(i),h2(i+vec3(1,0,0)),f.x),mix(h2(i+vec3(0,1,0)),h2(i+vec3(1,1,0)),f.x),f.y),mix(mix(h2(i+vec3(0,0,1)),h2(i+vec3(1,0,1)),f.x),mix(h2(i+vec3(0,1,1)),h2(i+vec3(1,1,1)),f.x),f.y),f.z); }",u:{uS:{value:e.shade}}}),ve=[];for(let te of I.values()){let de=new Float32Array(te.length*4),Te=new Uint8Array(te.length*3),ae=Q();te.forEach((qe,Ke)=>{let tt=S[qe*2]/5,gt=S[qe*2+1]/5;de.set([tt,U(tt,gt),gt,g[qe]/16*(t?1.24:1)],Ke*4),Te.set(p.subarray(qe*3,qe*3+3),Ke*3),ae.x+=tt/te.length,ae.z+=gt/te.length});let we=new vn(de,4),$e=new vn(Te,3,!0);ve.push({c:ae.setY(20),n:te.length,m:K.map(qe=>{let Ke=new Kn;return Ke.setAttribute("position",qe.attributes.position),Ke.setIndex(qe.index),Ke.setAttribute("iT",we),Ke.setAttribute("iC",$e),y(new ht(Ke,V),-6)})})}{let te=Array.from({length:c},()=>({p:[],n:[],t:[],k:[],ix:[]})),de=Q(),Te=Q(),ae=Q();for(let we=0;we<r.houses;we++){let[$e,qe,Ke,tt,gt,X]=[x[we*6]/5,x[we*6+1]/5,x[we*6+2]/20,x[we*6+3]/20,x[we*6+4]/1e3,x[we*6+5]],Ct=Ce(Math.floor(($e-h)/M),0,c-1),ft=te[Ct],bt=Math.cos(gt),ze=Math.sin(gt),je=U($e,qe)-.4,Je=we*7919%101/101,ct=Ke*tt,N=X===1?ct>2500?9:6.5:X===2?9:ct<45?2.7:4.3+Je*1.7,A=X===1?0:X===2?tt*.75:Math.min(ct<45?1.2:6,tt*.42),J=(be,k,ge)=>[$e+be*bt-ge*ze,je+k,qe+be*ze+ge*bt],Ne=([be,,k])=>[(be-h)/M-Ct,(vv(k-T(be))+1)/2],Se=(be,k,ge)=>{let Ie=ft.p.length/3;de.set(...be[0]),Te.set(...be[1]).sub(de),ae.set(...be[2]).sub(de),Te.cross(ae).normalize(),be.forEach((Ue,He)=>{ft.p.push(...Ue),ft.n.push(Te.x,Te.y,Te.z),ft.t.push(...ge?ge[He]:Ne(Ue)),ft.k.push(k)});for(let Ue=1;Ue+1<be.length;Ue++)ft.ix.push(Ie,Ie+Ue,Ie+Ue+1)},ce=Ke/2,Ee=tt/2,me=X===0?1+Je*.98:2.05+Je*.4,le=N+.4,ke=.5;if(Se([J(-ce,0,Ee),J(ce,0,Ee),J(ce,le,Ee),J(-ce,le,Ee)],me,[[0,0],[Ke,0],[Ke,le],[0,le]]),Se([J(ce,0,-Ee),J(-ce,0,-Ee),J(-ce,le,-Ee),J(ce,le,-Ee)],me,[[0,0],[Ke,0],[Ke,le],[0,le]]),A){Se([J(ce,0,Ee),J(ce,0,-Ee),J(ce,le,-Ee),J(ce,le+A,0),J(ce,le,Ee)],me,[[0,0],[tt,0],[tt,le],[Ee,le+A],[0,le]]),Se([J(-ce,0,-Ee),J(-ce,0,Ee),J(-ce,le,Ee),J(-ce,le+A,0),J(-ce,le,-Ee)],me,[[0,0],[tt,0],[tt,le],[Ee,le+A],[0,le]]);let be=A/Ee*ke;Se([J(-ce-ke,le-be,Ee+ke),J(ce+ke,le-be,Ee+ke),J(ce+ke,le+A,0),J(-ce-ke,le+A,0)],0),Se([J(ce+ke,le-be,-Ee-ke),J(-ce-ke,le-be,-Ee-ke),J(-ce-ke,le+A,0),J(ce+ke,le+A,0)],0)}else Se([J(ce,0,Ee),J(ce,0,-Ee),J(ce,le,-Ee),J(ce,le,Ee)],me,[[0,0],[tt,0],[tt,le],[0,le]]),Se([J(-ce,0,-Ee),J(-ce,0,Ee),J(-ce,le,Ee),J(-ce,le,-Ee)],me,[[0,0],[tt,0],[tt,le],[0,le]]),Se([J(-ce,le,Ee),J(ce,le,Ee),J(ce,le,-Ee),J(-ce,le,-Ee)],0);if(X===2){let be=Math.min(3.4,Ee*.8),k=27,ge=-ce+be,Ie=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let Ue=0;Ue<4;Ue++){let[He,Ye]=Ie[Ue],[at,Le]=Ie[(Ue+1)%4];Se([J(ge+He*be,0,Ye*be),J(ge+at*be,0,Le*be),J(ge+at*be,k,Le*be),J(ge+He*be,k,Ye*be)],2.1,[[0,0],[be*2,0],[be*2,k],[0,k]]),Se([J(ge+He*be*1.12,k-.3,Ye*be*1.12),J(ge+at*be*1.12,k-.3,Le*be*1.12),J(ge,k+15,0)],3,[[0,0],[1,0],[.5,1]])}}}te.forEach((we,$e)=>{if(!we.ix.length)return;let qe=new Bt;qe.setAttribute("position",new dt(we.p,3)),qe.setAttribute("nor",new dt(we.n,3)),qe.setAttribute("uv",new dt(we.t,2)),qe.setAttribute("k",new dt(we.k,1)),qe.setIndex(we.ix),y(new ht(qe,Nt("varying vec2 vU; varying vec3 vN; varying float vK;","vP=position-uO; vU=uv; vN=nor; vK=k;","vec3 w=vP+uO, n=normalize(vN); float nl=max(dot(n,uSun),0.), sh=texture2D(uS,w.xz/36000.+.5).r; if(vK<.5){ c=texture2D(uA,vU).rgb*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*(.62+.62*nl)*(.86+.28*ns(w*vec3(1.7,5.,1.7))); } else if(vK>2.5){ c=vec3(.10,.115,.12)*(SC*nl*.8*sh+vec3(.36,.47,.66)); } else { float r=fract(vK); vec3 t=mix(vec3(.62,.56,.43),mix(vec3(.66,.63,.58),vec3(.55,.42,.27),step(.75,r)),step(.35,r)); t*=.84+.2*ns(w*.8)-.25*smoothstep(1.4,.2,vU.y); vec2 q=vec2(fract(vU.x/2.7),fract((vU.y-.55)/2.75)); float f=max(fwidth(vU.x),fwidth(vU.y)), e=.02+f*.35; float wi=smoothstep(.17-e,.17+e,.5-abs(q.x-.5)-.17)*smoothstep(-e,e,.24-abs(q.y-.5))*smoothstep(1.6,.4,f); if(vK>2.){ t=mix(vec3(.36,.35,.32),vec3(.55,.50,.40),step(.2,r))*(.8+.25*ns(w*.8))*(1.-.12*smoothstep(.0,.12,abs(fract(vU.x/1.2)-.5)-.40)*smoothstep(1.,.2,f)); wi=0.; } t=mix(t,vec3(.05,.06,.07),wi*.85); c=t*(SC*nl*.62*sh+vec3(.36,.47,.66)*.72+vec3(.05,.06,.035)); } c=air(c,vP);",{side:kt,vdef:"attribute vec3 nor; attribute float k;",def:"uniform sampler2D uA,uS;",u:{uA:{value:_[$e]},uS:{value:e.shade}}})),-6,[Q(h+($e+.5)*M,10,T(h+($e+.5)*M)),1e3])})}{let te=[[.16,8.4,.16,0,4.2],[2.3,.13,.13,0,7.9],[1.8,.13,.13,0,7.2]],de=[],Te=[];for(let[Ke,tt,gt,,X]of te){let Ct=new wi(Ke*1.3,tt,gt*1.3).toNonIndexed();Ct.translate(0,X,0),de.push(...Ct.attributes.position.array),Te.push(...Ct.attributes.normal.array)}let ae=new Kn;ae.setAttribute("position",new dt(de,3)),ae.setAttribute("nor",new dt(Te,3));let we=[],$e=Q(),qe=Q();for(let Ke=60;Ke<Z-60;Ke+=52){re(Ke-4,$e),re(Ke+4,qe);let tt=Math.atan2(qe.x-$e.x,qe.z-$e.z);re(Ke,$e);let gt=$e.x-Math.cos(tt)*10,X=$e.z+Math.sin(tt)*10;we.push(gt,U(gt,X),X,tt)}ae.setAttribute("iT",new vn(new Float32Array(we),4)),y(new ht(ae,Nt("varying vec3 vN;","float s=sin(iT.w),k=cos(iT.w); mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*position+iT.xyz-uO; vN=R*nor;","c=vec3(.13,.10,.075)*(SC*max(dot(normalize(vN),uSun),0.)*.7+vec3(.36,.47,.66)*.8); c=air(c,vP);",{vdef:"attribute vec3 nor; attribute vec4 iT;"})),-6)}let Oe=110,rt=new Kn,xe=new xn(2,2),D=new vn(new Float32Array(Oe*4),4),$=new vn(new Float32Array(Oe*4),4);rt.setIndex(xe.index),rt.setAttribute("position",xe.attributes.position),D.setUsage(qn),$.setUsage(qn),rt.setAttribute("iA",D),rt.setAttribute("iB",$);let L=y(new ht(rt,Nt("varying vec2 vU; varying float vK;","vec2 f=vec2(sin(iB.x),cos(iB.x)); vP=iA.xyz-uO+vec3(f.x*position.y*iB.z+f.y*position.x*iB.y,0.,f.y*position.y*iB.z-f.x*position.x*iB.y); vU=position.xy; vK=iB.w; ","if(vK<0.){ vec3 w=vP+uO; float r=length(vU)+(ns(w*.45)-.5)*.5+(ns(w*1.6)-.5)*.2; al=smoothstep(.95,.35,r)*.92; c=mix(vec3(.012),vec3(.09,.066,.045),smoothstep(.30,.62,r)); c=air(c,vP)*al; } else { vec2 q=abs(vU); al=smoothstep(1.,.62,q.x)*smoothstep(1.,.9,q.y)*vK; c=vec3(0.); }",{side:kt,blend:Ln,vdef:"attribute vec4 iA,iB;",end:"gl_FragColor.rgb*=gl_FragColor.a>0.?1.:0.;"})),-4),C=[],F=0,ne=te=>{for(let de of e.lands){let Te=de.geometry.attributes.position,ae=Te.array;if(de.flat0||=ae.slice(),!te)ae.set(de.flat0);else for(let we=0;we<ae.length;we+=3){let $e=ae[we],qe=Math.abs(ae[we+2]-T($e));$e>h+200&&$e<d-200&&qe<600&&(ae[we+1]-=45*pr(600,470,qe)*pr(h+200,h+420,$e)*pr(d-200,d-420,$e))}Te.needsUpdate=!0}},W=Q(),G=Q();return{G:m,h:U,spot:re,mid:T,level:B,side:Gc,LEN:Z,end:r.end*10,maps:_,SUN:Wi,show(te){te!==m.visible&&ne(te),m.visible=te,e.h=te?U:w},get on(){return m.visible},hole(te,de){C.unshift([te.x,U(te.x,te.z)+.25,te.z,Math.random()*6,de]),C.length=Math.min(C.length,26)},clean(){C.length=0},begin(){F=0},shadow(te,de,Te,ae,we){F>=Oe||(D.setXYZW(F,te.x,te.y,te.z,0),$.setXYZW(F++,de,Te,ae,we))},update(te,de){if(!m.visible)return;for(let ae of C){if(F>=Oe)break;D.setXYZW(F,ae[0],ae[1],ae[2],0),$.setXYZW(F++,ae[3],ae[4],ae[4],-1)}rt.instanceCount=F,L.visible=F>0,D.needsUpdate=$.needsUpdate=!0,de.getWorldDirection(G);let Te=(ae,we)=>{W.copy(ae).sub(te);let $e=W.length();return $e<we*1.6||W.dot(G)>$e*.42-we};for(let ae of m.children)ae.box&&(ae.visible=Te(ae.box[0],ae.box[1]));for(let ae of ve){let we=W.copy(ae.c).sub(te).length(),$e=we<(t?2700:6e3)&&Te(ae.c,420),qe=t?we<400?0:1:we<430?0:we<1300?1:2,Ke=t?Ce(1.02-we/2600,.3,.62)*(.45+.55*e.share):1;ae.m.forEach((tt,gt)=>{tt.visible=$e&&gt===qe,tt.geometry.instanceCount=Math.ceil(ae.n*Ke)})}}}}var fl=1024,aa=704,dl=(i,e)=>i.font=`${e}px Secular, sans-serif`,pl=100,Wc=700,qc=i=>Ce((i-pl)/(Wc-pl),-.04,1.04)*300-150,xv=()=>{let i=Object.assign(document.createElement("canvas"),{width:fl,height:1024}),e=i.getContext("2d");e.textAlign="center",e.textBaseline="middle";let t=e.createLinearGradient(0,0,0,aa);t.addColorStop(0,"#33363a"),t.addColorStop(.5,"#1d1f22"),t.addColorStop(1,"#141517"),e.fillStyle=t,e.beginPath(),e.roundRect(4,4,262,aa-8,44),e.fill(),e.strokeStyle="#5b5f63",e.lineWidth=7,e.stroke(),e.fillStyle="#050506",e.beginPath(),e.roundRect(120,104,32,496,16),e.fill(),e.strokeStyle="#6d7176",e.lineWidth=4,e.stroke();for(let o=0;o<=10;o++){let l=152+o*40,u=o%5===0;e.strokeStyle=u?"#dfe6c4":"#7d8071",e.lineWidth=u?8:4;for(let h of[-1,1])e.beginPath(),e.moveTo(136+h*34,l),e.lineTo(136+h*(u?72:54),l),e.stroke()}e.fillStyle="#fff",dl(e,64),e.fillText("\u05DE\u05D4\u05E8",136,58),e.fillText("\u05DC\u05D0\u05D8",136,650),e.save(),e.translate(660,352);let n=e.createLinearGradient(-300,-300,300,300);n.addColorStop(0,"#8b9094"),n.addColorStop(.45,"#33363a"),n.addColorStop(1,"#16181a"),e.fillStyle=n,e.beginPath(),e.arc(0,0,346,0,7),e.fill();let s=e.createRadialGradient(0,-70,30,0,0,320);s.addColorStop(0,"#1d2023"),s.addColorStop(1,"#08090a"),e.fillStyle=s,e.beginPath(),e.arc(0,0,316,0,7),e.fill(),e.strokeStyle=e.fillStyle="#eef2d8";for(let o=pl;o<=Wc;o+=20){let l=qc(o)*Math.PI/180,u=o%100===0;e.lineWidth=u?12:5,e.beginPath(),e.moveTo(Math.sin(l)*272,-Math.cos(l)*272),e.lineTo(Math.sin(l)*(u?232:252),-Math.cos(l)*(u?232:252)),e.stroke(),u&&o>pl&&o<Wc&&(dl(e,62),e.fillText(o,Math.sin(l)*184,-Math.cos(l)*184+4))}dl(e,36),e.fillStyle="#b8bda5",e.fillText("\u05E7\u05DE\u05F4\u05E9",0,262),e.restore(),e.fillStyle="#fff",dl(e,150);for(let o=0;o<10;o++)e.fillText(o,50+o*100,790);let r=new Si(i);return r.flipY=!1,r.anisotropy=8,r};function xd(i){let e={t:{value:xv()},n:{value:0},k:{value:0},tr:{value:0},b:{value:-9},d:{value:new ue},s:{value:0},lit:{value:0}},t=new ht(new xn(1,aa/fl),new ln({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 u; void main(){ u=vec2(uv.x*1024.,(1.-uv.y)*704.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D t; uniform float n,k,tr,b,s,lit; uniform vec3 d; varying vec2 u;
    void main(){ float w=fwidth(u.y)*.8+.5; vec4 c=texture2D(t,u/1024.); vec3 up=vec3(.35,1.,.42), dn=vec3(1.,.55,.16), go=tr>0.?up:dn; float g=min(1.,abs(tr)); vec2 p=u-vec2(660.,352.); float r=length(p);
      if(u.x<275.){ float on=u.y<100.?smoothstep(.1,.3,k):u.y>610.?smoothstep(.1,.3,-k):-1.; if(on>=0.) c.rgb=mix(c.rgb,mix(vec3(.72),(u.y<100.?up:dn)*1.15,on),smoothstep(.35,.7,c.r));
        float y=352.-k*200.; vec3 kc=k>.01?up:k<-.01?dn:vec3(.92); float in1=smoothstep(w,-w,abs(u.x-136.)-11.)*step(min(y,352.),u.y)*step(u.y,max(y,352.)); c.rgb=mix(c.rgb,kc,in1);
        vec2 q=abs(u-vec2(136.,y))-vec2(74.,16.); float e=length(max(q,0.))+min(max(q.x,q.y),0.)-20.; c.rgb*=1.-.6*smoothstep(26.,0.,e); float sh=clamp(.5-(u.y-y)/72.,0.,1.); vec3 kn=mix(vec3(.30,.02,.01),vec3(.95,.16,.09),sh)+.35*smoothstep(.72,.9,sh); kn=mix(kn,vec3(1.),.8*smoothstep(3.+w,3.,abs(u.y-y))); c.rgb=mix(c.rgb,kn,smoothstep(w,-w,e)); }
      else if(r<330.){ float a=atan(p.x,-p.y); float arc=smoothstep(w,-w,abs(r-294.)-15.); c.rgb=mix(c.rgb,vec3(.07),arc*step(abs(a),2.62)); c.rgb=mix(c.rgb,mix(vec3(.55,.80,.95),go,g),arc*step(-2.62,a)*step(a,n));
        if(b>-5.){ vec2 x=vec2(sin(b),-cos(b)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))); float z=max(ac-(al-262.)*.62,al-318.); c.rgb=mix(c.rgb,vec3(0.),smoothstep(6.+w,6.,z)); c.rgb=mix(c.rgb,vec3(1.,.79,.2),smoothstep(w,-w,z)); }
        vec2 q=p-vec2(0.,176.); float i=floor(q.x/74.+1.5); if(i>=0.&&i<3.&&abs(q.y)<56.){ float v=i<.5?d.x:i<1.5?d.y:d.z; vec2 f=vec2((q.x/74.+1.5-i)*100.,q.y/.74); c.rgb=mix(c.rgb,mix(vec3(1.),go,g*.8),textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).r*step(.5,textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).a)); }
        vec2 h=vec2(abs(p.x),(p.y+88.)*sign(tr)); float ch=0.; for(int j=0;j<3;j++){ float jj=float(j), z=abs(h.y+(jj-1.)*34.-h.x*.62+16.)-8.; ch=max(ch,smoothstep(w,-w,z)*step(h.x,52.)*(.35+.65*step(abs(mod(s,3.)-jj-.5),.5))); } c.rgb=mix(c.rgb,go,ch*smoothstep(.15,.5,g));
        vec2 x=vec2(sin(n),-cos(n)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))), nd=max(ac-mix(13.,4.,clamp(al/270.,0.,1.)),max(al-272.,-al-50.)); c.rgb*=1.-.5*smoothstep(16.,0.,nd); c.rgb=mix(c.rgb,vec3(1.,.36,.16),smoothstep(w,-w,nd)); c.rgb=mix(c.rgb,vec3(.13),smoothstep(w,-w,r-30.)); }
      c.rgb*=1.+.25*lit; if(c.a<.02) discard; gl_FragColor=c; }`}));t.renderOrder=4,t.frustumCulled=!1,i.add(t);let n=0,s=0,r=0,o=0,l=0,u=new ue,h=(d,c,a)=>(u.set(d/fl-.5,(.5-c/aa)*aa/fl,0).applyMatrix4(t.matrixWorld).project(a),[(u.x+1)/2*innerWidth,(1-u.y)/2*innerHeight]);return{mesh:t,u:e,finger(d,c,a){if(!t.visible)return 0;let[v,x]=h(136,20,a),[S,g]=h(136,684,a),p=Math.max(26,(g-x)*.26);return Math.abs(d-(v+S)/2)<p&&c>x-10&&c<g+10?(g-x)*400/664:0},draw(d,{v:c,mark:a,lever:v,moving:x,on:S,half:g,xr:p},M){if(t.visible=S,!S){n=c,s=0;return}let _=c*3.6;s=pt(s,(c-n)/Math.max(d,.004),qt(d,5)),n=c,e.tr.value=Ce(s/7,-1,1)*(Math.abs(s)>.9?1:0),e.s.value=(e.s.value+d*7)%3,e.n.value=pt(e.n.value,qc(_)*Math.PI/180,qt(d,12)),e.b.value=a?qc(a*3.6)*Math.PI/180:-9,e.k.value=v;let m=Math.round(Ce(_,0,999)/5)*5;e.d.value.set(Math.floor(m/100),Math.floor(m/10)%10,m%10);let y=Math.round(v*10);y!==o&&(o=y,M(y)),l=x?1.2:l-d,r=pt(r,l>0?1:0,qt(d,9)),e.lit.value=r;let w=(p?.142:.176)*(1+.3*r),f=g*.43-w/2-.004,T=Ce((.25-f)/.06);t.scale.setScalar(w),p?t.position.set(-.215+.017*r,-.062+.016*r,-.43):t.position.set(-Math.min(.274+.016*r,f),-.106+.075*T+.028*r,-.43),t.rotation.set(-.2,.42,0,"YXZ")}}}var wn=i=>document.getElementById(i),Jt=new tl({antialias:!0,powerPreference:"high-performance"}),mn=new li,an=new _n(68,innerWidth/innerHeight,.07,9e4),mi=new Pn,mr=Math.PI/180;Jt.toneMapping=Qn;Jt.lightSky=new URLSearchParams(location.search).has("light");Jt.outputColorSpace=un;Jt.setPixelRatio(Math.min(devicePixelRatio,1.5));Jt.xr.enabled=!0;Jt.xr.setReferenceSpaceType("local-floor");Jt.xr.setFoveation(1);document.body.prepend(Jt.domElement);mn.add(mi);mi.add(an);var Xc=()=>{if(Jt.xr.isPresenting)return;let i=innerWidth/innerHeight;an.aspect=i,an.fov=i>1?68:90,an.updateProjectionMatrix(),Jt.setSize(innerWidth,innerHeight)};Xc();addEventListener("resize",Xc);var ml=[],Li=i=>{let e=String(i?.message||i).slice(0,300);if(ml.length>3||ml.includes(e))return;ml.push(e),console.error(i);let t=wn("fault")||wn("page").appendChild(Object.assign(document.createElement("p"),{id:"fault",dir:"ltr"}));t.style.cssText="font:15px/1.4 monospace;color:#ffb0a0",t.textContent=ml.join(" | ")};Jt.debug.onShaderError=(i,e,t,n)=>Li("shader: "+(i.getShaderInfoLog(t)||"")+(i.getShaderInfoLog(n)||"")+(i.getProgramInfoLog(e)||""));Jt.domElement.addEventListener("webglcontextlost",()=>Li("graphics memory lost"));addEventListener("error",i=>Li(i.error||i.message));addEventListener("unhandledrejection",i=>Li(i.reason));(async()=>{let i=0,e=()=>{wn("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.min(99,Math.round(++i/17*100))}%`};await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]),await sl(),e();let[t,n,s,r,o]=await Promise.all([kh(mn,e,Jt),Hh(mn,e),Vh(mn,Jt),Gh(mn),cd(mn)]),l={mode:"menu",flip:localStorage.getItem("air-flip")==="1",how:"",help:[],paused:!1},u=ud(mn),h=hd(),d=cr(3.2,.52,1280),c=cr(1,.3,256);mn.add(h,d,c),d.renderOrder=28,c.renderOrder=21;let a=1,v=0,x="go",S=()=>{},g=xd(s.G),p={id:null,way:0,y:0,from:0},M=(q,se=1.8,Me="#ffffff")=>{d.draw(q+Me,(Re,it,Xe)=>{Re.shadowColor="rgba(0,0,0,.6)",Re.shadowBlur=18,Yn(Re,118);let Pe=Re.measureText(q).width;Pe>it*.94&&Yn(Re,118*it*.94/Pe),Re.lineJoin="round",Re.lineWidth=16,Re.strokeStyle="rgba(8,12,18,.85)",Re.strokeText(q,it/2,Xe/2),Re.shadowBlur=0,Re.fillStyle=Me,Re.fillText(q,it/2,Xe/2)}),v=a=se},_=ld(t,n,r,{shout:M,pulse:(q,se)=>S(q,se),hole:()=>s.hole(),whole:()=>s.whole(),end:()=>{l.mode="end",x="go",w=.7,document.exitPointerLock?.()}}),m=_.G,y=_.me,w=0,f=null,T=()=>f||=na(mn).catch(q=>{throw f=null,q}),R=null,E=()=>R||=(l.wait=!0,Promise.all([vd(mn,t),T()]).then(([q,se])=>{_.train.equip(q,se),l.wait=!1,m.mission===9&&U()}).catch(q=>{R=null,l.wait=!1,l.lost=!0,Li(q)})),B=null,U=()=>B||=(l.wait=!0,E().then(()=>Promise.all([os("roads.json").then(q=>q.json()),na(mn,"field.bin",{jeep:"jeep",truck:"truck",half:"half",scout:"scout"},["jeep","truck","half","scout"])])).then(([q,se])=>{_.Fd.equip(q,se,_.train.R),l.wait=!1}).catch(q=>{B=null,l.wait=!1,Li(q)})),O=q=>Object.fromEntries(q.map(se=>[se,se])),H=["hall","shop","main","brick","cool","stack","silo","ball","still","acid"],Z=["des","bism","trans","land","barge"],re=null,I=null,V={2:E,3:()=>re||=(l.wait=!0,E().then(()=>Promise.all([T(),na(mn,"plant.bin",O(H),H,8,70)])).then(([q,se])=>{_.works.equip(_.train.R,q,se,mn),l.wait=!1}).catch(q=>{re=null,l.wait=!1,Li(q)})),4:()=>I||=(l.wait=!0,Promise.all([T(),na(mn,"fleet.bin",O(Z),Z,14,130)]).then(([q,se])=>{_.ships.equip(q,se,mn),l.wait=!1}).catch(q=>{I=null,l.wait=!1,Li(q)})),9:U},ve=q=>({2:_.train.ready,3:_.works.ready,4:_.ships.ready,9:_.Fd.ready})[q]??!0,Oe=q=>{m.kind=q,s.dress(q);for(let se in n.own)n.own[se].visible=se===q};Oe(localStorage.getItem("air-kind")in{p51:1,spit:1,f6f:1}?localStorage.getItem("air-kind"):"p51"),m.level=Ce(+(localStorage.getItem("air-level")??0),0,2);let rt=q=>{m.mission=q,localStorage.setItem("air-mission",q),V[q]?.()};rt([1,2,3,4,9].includes(+localStorage.getItem("air-mission"))?+localStorage.getItem("air-mission"):9);let xe=new ht(new xn(2,2),new ln({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{d:{value:0},h:{value:0},g:{value:0}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform float d,h,g; varying vec2 u; void main(){ float r=length(u); float p=h*smoothstep(.55,1.35,r)*.75, q=g*smoothstep(.45,1.2,r); float a=1.-(1.-d)*(1.-p)*(1.-q); gl_FragColor=vec4(vec3(.5,.02,.0)*p*(1.-d)/max(a,.001),a); }"}));xe.renderOrder=40,xe.frustumCulled=!1,mn.add(xe);let D=q=>{if(!q||w>0)return;Be.switch(q!=="menu");let[se,Me]=q.split(":");if(se==="kind")Oe(Me),localStorage.setItem("air-kind",Me);else if(se==="mission")rt(+Me),Ze(l.dev);else if(se==="level")m.level=+Me,localStorage.setItem("air-level",Me);else if(se==="flip")l.flip=!l.flip,localStorage.setItem("air-flip",l.flip?1:0);else if(se==="go"){if(!ve(m.mission)){V[m.mission](),w=.3;return}Ze(l.dev),l.mode="fly",l.paused=!1,s.whole(),_.start(),ne.set(0,0,-1).applyQuaternion(y.q),L(),w=.4}else se==="on"?(l.mode="fly",l.paused=!1,Be.loud(),L(),w=.3):se==="menu"&&(l.mode="menu",l.paused=!1,Be.loud(),s.whole(),_.menu(),x="go",w=.3)},$=()=>{l.mode==="fly"&&(l.mode="pause",l.paused=!0,x="on",w=.3,Be.guns(!1),document.exitPointerLock?.())},L=()=>{F.on&&!sn&&Jt.domElement.requestPointerLock?.()?.catch?.(()=>{})},C={},F={on:!1,fire:!1,rocket:!1,mx:0,my:0,look:0,x:0,y:0,held:!1},ne=Q(0,0,-1),W=new Or,G=Q(),fe=new zn;addEventListener("keydown",q=>{if(!q.repeat&&(C[q.code]=!0,!!F.on&&(q.code==="KeyP"&&(l.paused?D("on"):$()),q.code==="KeyQ"&&_.spin(-1)&&Be.whizz(Q(-3,0,0)),q.code==="KeyE"&&_.spin(1)&&Be.whizz(Q(3,0,0)),l.mode!=="fly"))){let se={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[q.code];se&&(x=h.next(x,...se)),(q.code==="Enter"||q.code==="Space")&&D(x)}}),addEventListener("keyup",q=>{C[q.code]=!1}),addEventListener("blur",()=>{for(let q in C)C[q]=!1;F.fire=F.rocket=!1});let te=Jt.domElement;te.addEventListener("contextmenu",q=>q.preventDefault());let de=(q,se)=>(W.setFromCamera({x:q/innerWidth*2-1,y:1-se/innerHeight*2},an),Te(W.ray)),Te=q=>{if(h.updateMatrixWorld(!0),fe.setFromNormalAndCoplanarPoint(Q(0,0,1).transformDirection(h.matrixWorld),Q().setFromMatrixPosition(h.matrixWorld)),!q.intersectPlane(fe,G))return null;let se=h.worldToLocal(G.clone());return Math.abs(se.x)<Ns[0]/2&&Math.abs(se.y)<Ns[1]/2?h.at(se.x,se.y):null};te.addEventListener("mousemove",q=>{if(!sn){if(document.pointerLockElement)F.mx+=q.movementX,F.my+=q.movementY;else if(l.mode!=="fly"){let se=de(q.clientX,q.clientY);se&&se!==x&&Be.hover(),se&&(x=se),te.style.cursor=se?"pointer":""}}}),te.addEventListener("mousedown",q=>{if(!(sn||!F.on)){if(l.mode!=="fly"){let se=de(q.clientX,q.clientY);se&&D(se);return}if(!document.pointerLockElement)return L();q.button===2?F.rocket=!0:F.fire=!0}}),addEventListener("mouseup",q=>{q.button===2?F.rocket=!1:F.fire=!1}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&l.mode==="fly"&&F.on&&!sn&&$()});let ae={id:null,x:0,y:0,sx:0,sy:0},we=wn("pad");te.addEventListener("touchstart",q=>{q.preventDefault();for(let se of q.changedTouches)if(l.mode!=="fly"){let Me=de(se.clientX,se.clientY);Me&&D(Me)}else p.id===null&&(p.way=g.finger(se.clientX,se.clientY,an))?Object.assign(p,{id:se.identifier,y:se.clientY,from:m.lever||0}):ae.id===null&&Object.assign(ae,{id:se.identifier,x:se.clientX,y:se.clientY,sx:0,sy:0})},{passive:!1});for(let q of["touchend","touchcancel"])te.addEventListener(q,se=>{for(let Me of se.changedTouches)Me.identifier===p.id&&(p.id=null)});te.addEventListener("touchmove",q=>{q.preventDefault();for(let se of q.changedTouches)if(se.identifier===p.id){let Me=Ce(p.from+(p.y-se.clientY)/(p.way/2),-1,1);m.lever=Math.abs(Me)<.12?0:Me,ee("speed")}else if(se.identifier===ae.id){let Me=Math.min(innerWidth,innerHeight)*.17;ae.sx=Ce((se.clientX-ae.x)/Me,-1,1),ae.sy=Ce((se.clientY-ae.y)/Me,-1,1)}},{passive:!1});for(let q of["touchend","touchcancel"])te.addEventListener(q,se=>{for(let Me of se.changedTouches)Me.identifier===ae.id&&(ae.id=null,ae.sx=ae.sy=0)});for(let[q,se]of[["bfire","fire"],["brock","rocket"]]){wn(q).addEventListener("touchstart",Me=>{Me.preventDefault(),F[se]=!0},{passive:!1});for(let Me of["touchend","touchcancel"])wn(q).addEventListener(Me,()=>{F[se]=!1})}wn("broll").addEventListener("touchstart",q=>{q.preventDefault(),_.spin(ae.sx<0?-1:1)},{passive:!1}),wn("bstop").addEventListener("touchstart",q=>{q.preventDefault(),$()},{passive:!1});let $e=q=>[0,1].map(se=>{let Me=Jt.xr[q](se);return Me.addEventListener("connected",Re=>{Me.userData.side=Re.data.handedness,Me.userData.src=Re.data}),Me.addEventListener("disconnected",()=>{Me.userData.side=Me.userData.src=null}),mi.add(Me),Me}),qe=$e("getControllerGrip"),Ke=$e("getController"),tt=(q,se=qe)=>se.find(Me=>Me.userData.side===q),gt=q=>tt(q)?.userData.src?.gamepad;S=(q,se)=>{for(let Me of["left","right"])gt(Me)?.hapticActuators?.[0]?.pulse?.(Ce(q),se)};let X=new ht(new _s(.0025,.0025,1,6).rotateX(Math.PI/2).translate(0,0,-.5),new ys({color:"#ffd98a",transparent:!0,opacity:.75,depthTest:!1})),Ct=new ht(new Dr(.016,20),new ys({color:"#ffffff",depthTest:!1}));X.renderOrder=31,Ct.renderOrder=32,X.visible=Ct.visible=!1,mn.add(X,Ct);let ft="right",bt={},ze=null,je={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1},Je=new wt,ct=new wt,N=new wt,A=new wt,J=new yt,Ne=new yt,Se=new yt,ce=Q(),Ee=Q(),me=Q(),le=Q(1,1,1),ke=new In(0,0,0,"YXZ"),be=Q(0,1,0),k=q=>Math.abs(q)<.12?0:(q-Math.sign(q)*.12)/.88,ge=(q,se)=>{Object.assign(je,{x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1});let Me=0;if(se){let Re=gt("left"),it=gt("right"),Xe=!!it?.buttons[4]?.pressed,Pe=!!it?.buttons[5]?.pressed,Ve=!!Re?.buttons[5]?.pressed||!!Re?.buttons[4]?.pressed,De=(it?.buttons[0]?.value||0)>.5,ye=(Re?.buttons[0]?.value||0)>.5,ot=k(it?.axes[2]||0),Fe=k(it?.axes[3]||0),Ot=k(Re?.axes[2]||0),ut=k(Re?.axes[3]||0),Dt=tt("right");if((it?.buttons[1]?.value||0)>.5&&Dt&&l.mode==="fly"?(Je.copy(Dt.quaternion),ze||(ze=Je.clone().invert()),ct.copy(ze).premultiply(Je),ce.set(0,1,0).applyQuaternion(ct),Gt&&ce.applyQuaternion(A.setFromAxisAngle(be,-Gt.y)),ot=Ce(Math.atan2(ce.x,ce.y)/.55,-1,1),Fe=Ce(Math.atan2(ce.z,ce.y)/.45,-1,1),Math.abs(ot)<.07&&(ot=0),Math.abs(Fe)<.07&&(Fe=0)):ze=null,l.mode==="fly"){je.x=ot,Me=Fe,je.yaw=Ot,je.thr=-ut,je.fire=De,je.rocket=ye;let St=!!it?.buttons[3]?.pressed||Xe||Pe;St&&!bt.k&&_.spin(ot<0||Pe&&!Xe?-1:1)&&Be.whizz(Q(2,0,0)),bt.k=St,Ve&&!bt.y&&$()}else{De&&!bt.tr&&(ft==="right"?D(x):ft="right"),ye&&!bt.tl&&(ft==="left"?D(x):ft="left");let St=Math.abs(ot)>Math.abs(Ot)?ot:Ot,On=Math.abs(Fe)>Math.abs(ut)?Fe:ut,An=Math.max(Math.abs(St),Math.abs(On))>.6;An&&!bt.big&&(x=Math.abs(St)>Math.abs(On)?h.next(x,Math.sign(St),0):h.next(x,0,Math.sign(On)),bt.stick=3),bt.big=An,Ve&&!bt.y&&l.mode==="pause"&&D("on")}Object.assign(bt,{tr:De,tl:ye,y:Ve}),bt.stick=(bt.stick||0)-q}else if(F.on){je.thr=(C.KeyW?1:0)-(C.KeyS?1:0),je.yaw=(C.KeyD?1:0)-(C.KeyA?1:0),je.fire=F.fire||!!C.Space,je.rocket=F.rocket||!!C.KeyX;let Re=(C.ArrowRight?1:0)-(C.ArrowLeft?1:0),it=(C.ArrowDown?1:0)-(C.ArrowUp?1:0);if(sn)je.x=Math.sign(ae.sx)*Math.abs(ae.sx)**1.4,Me=Math.sign(ae.sy)*Math.abs(ae.sy)**1.4;else if(Re||it)F.kx=pt(F.kx||0,Re,qt(q,7)),F.ky=pt(F.ky||0,it,qt(q,7)),je.x=F.kx,Me=F.ky,ne.set(0,0,-1).applyQuaternion(y.q);else{F.kx=F.ky=0;let Xe=ce.set(1,0,0).applyQuaternion(an.getWorldQuaternion(Je)),Pe=Ee.set(0,1,0).applyQuaternion(Je),Ve=.0021*(l.flip?-1:1);ne.addScaledVector(Xe,F.mx*.0021).addScaledVector(Pe,-F.my*Ve).normalize(),me.copy(ne).applyQuaternion(N.copy(y.q).invert()),Math.acos(Ce(-me.z,-1,1))>.62&&(me.set(me.x,me.y,0).normalize().multiplyScalar(Math.sin(.62)),me.z=-Math.cos(.62),ne.copy(me).applyQuaternion(y.q));let ye=Math.atan2(me.x,-me.z),ot=Math.atan2(me.y,-me.z),Fe=Math.abs(ye)<.02?0:ye;je.x=Ce(Fe*3.4,-1,1),je.y=Ce(ot*4.2,-.8,1),je.yaw=Ce(ye*5,-1,1),je.aimed=!0}}F.mx=F.my=0,je.aimed||(je.y=Ce(Me*(l.flip?-1:1),-1,1)),(w>0||l.mode!=="fly")&&(je.fire=je.rocket=!1)},Ie={right:new yt().makeBasis(Q(0,1,0),Q(0,0,-1),Q(-1,0,0)),left:new yt().makeBasis(Q(0,-1,0),Q(0,0,-1),Q(1,0,0)),flat:new yt().makeBasis(Q(-1,0,0),Q(0,0,-1),Q(0,-1,0))},Ue=[0,0],He=Q(),Ye=Q(),at=(q,se)=>{o.forEach((Me,Re)=>{let it=Me.left?"left":"right",Xe=tt(it),Pe=Me.left?s.lever:s.stick.a.visible?s.stick.a:s.stick.b;Pe.updateMatrix(),Ne.copy(Pe.matrix).multiply(Se.makeTranslation(...Me.left?Le.left:Le.right)).multiply(Se.makeRotationFromEuler(Me.left?Le.le:Le.re)).multiply(Me.left?Ie.flat:Ie.right),Ne.decompose(He,Je,me);let Ve=0;se&&Xe?.visible&&Xe.position.lengthSq()>.001&&(Xe.updateMatrixWorld(!0),Se.copy(J).invert().multiply(Xe.matrixWorld).multiply(Ie[it]).decompose(Ye,ct,me),Ve=He.distanceTo(Ye)>.4||l.mode!=="fly"?1:0),Ue[Re]=pt(Ue[Re],Ve,qt(q,9)),Ue[Re]>.01&&(He.lerp(Ye,Ue[Re]),Je.slerp(ct,Ue[Re]));let De=Me.u;De.uM.value=J,De.uH.value.compose(He,Je,le),De.uOp.value=Ue[Re]*.6,De.u0.value.set(0,-.116,-.025).applyMatrix4(De.uH.value);let ye=Me.left?-1:1;De.u2.value.set(ye*.2,-.27,.1),De.u1.value.copy(De.u2.value).add(De.u0.value).multiplyScalar(.5).add(ce.set(ye*.13,-.12,.05))})},Le={right:Q(0,.425,.031),left:Q(.022,.15,0),re:new In(-.12,.25,0),le:new In(.25,0,0)},At=q=>{let se=s.u.uN.value,Me=y.v*3.6,Re=Math.max(0,y.p.y-0),it=ce.set(0,0,-1).applyQuaternion(y.q),Xe=y.vel.y,Pe=Math.atan2(it.x,-it.z),Ve=m.falling?1:0,De=qt(q,6),ye=(Ot,ut)=>{se[Ot].x+=(ut*mr-se[Ot].x)*De};ye(0,-150+300*Ce(Me/800)),se[1].x=Re%1e3/1e3*6.2832,se[1].y=Re/1e4*6.2832,ye(3,Ce(Xe/40,-1,1)*170),ye(4,Ce(y.bank,-1,1)*26),se[4].y=pt(se[4].y,Ce(-y.yaw*.5,-.3,.3),De),se[5].x=Pe,ye(6,-135+270*(.25+.62*y.thr)*(Ve?.1:1)),ye(7,-135+270*(.42+.26*y.thr));let ot=1-m.hull/mt[m.kind].hull;ye(8,-135+270*(.66+ot*.3)),ye(9,-135+270*(.68-ot*.5)),ye(10,-135+270*(.86-m.t*4e-4));let Fe=new Date;se[11].x=Fe.getMinutes()/60*6.2832,se[11].y=(Fe.getHours()%12/12+Fe.getMinutes()/720)*6.2832,s.u.uAtt.value.set(Math.asin(Ce(it.y,-1,1)),y.bank),s.u.uWarn.value.set(ot>.62&&m.t%.6<.3?1:.04,m.rockets>0?1:.04)},b=()=>{let q=mt[m.kind];if(m.mode==="menu"){s.words.forEach(ye=>{ye.visible=!1});return}s.words.forEach(ye=>{ye.visible=!0});let se=(ye,ot,Fe)=>{let Ot=ye.createLinearGradient(0,0,0,Fe);Ot.addColorStop(0,"#26282a"),Ot.addColorStop(1,"#121314"),ye.fillStyle=Ot,ye.beginPath(),ye.roundRect(2,2,ot-4,Fe-4,22),ye.fill(),ye.strokeStyle="#5e6058",ye.lineWidth=5,ye.stroke();for(let[ut,Dt]of[[20,20],[ot-20,20],[20,Fe-20],[ot-20,Fe-20]])ye.fillStyle="#8b887d",ye.beginPath(),ye.arc(ut,Dt,8,0,7),ye.fill(),ye.strokeStyle="#222",ye.lineWidth=3,ye.beginPath(),ye.moveTo(ut-5,Dt-4),ye.lineTo(ut+5,Dt+4),ye.stroke()},Me="#e9e2c8",Re=(ye,ot,Fe,Ot,ut,Dt=74,St=124)=>{let On=[...Ot],An=On.reduce((Pt,Qt)=>Pt+(Qt==="."?24:Dt+6),0),gn=ot-An/2;for(let Pt of On){if(Pt==="."){ye.fillStyle=Me,ye.beginPath(),ye.arc(gn+11,Fe+St/2-12,7,0,7),ye.fill(),gn+=24;continue}let Qt=ye.createLinearGradient(0,Fe-St/2,0,Fe+St/2);Qt.addColorStop(0,"#77715c"),Qt.addColorStop(.3,"#f3ecd2"),Qt.addColorStop(.7,"#e6dcbb"),Qt.addColorStop(1,"#6a6450"),ye.fillStyle=Qt,ye.fillRect(gn,Fe-St/2,Dt,St),ye.fillStyle=ut,Yn(ye,St*.86),ye.textAlign="center",ye.fillText(Pt,gn+Dt/2,Fe+5),gn+=Dt+6}},it=(m.togo/1e3).toFixed(1),Xe=m.togo<5e3,Pe=m.mission===3?_.works.part:0;s.words[0].draw([it,m.left,Xe,m.mission,Pe,m.free&&m.kills,m.free&&m.score].join(),(ye,ot,Fe)=>{if(se(ye,ot,Fe),ye.fillStyle=Me,Yn(ye,44),m.free){ye.fillText("\u05DE\u05D8\u05E8\u05D5\u05EA",ot*.78,Fe*.21),ye.fillText("\u05E0\u05D9\u05E7\u05D5\u05D3",ot*.32,Fe*.21),Re(ye,ot*.78,Fe*.6,String(m.kills),"#1b1a16");let ut=String(Math.round(m.score)),Dt=ut.length>4?4.2/ut.length:1;Re(ye,ot*.32,Fe*.6,ut,"#1b1a16",74*Dt,124*Math.max(.6,Dt));return}let Ot=m.mission;if(ye.fillText(["","\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD","\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA","\u05DE\u05D8\u05E8\u05D5\u05EA","\u05D0\u05D5\u05E0\u05D9\u05D5\u05EA"][Ot],ot*.78,Fe*.21),ye.fillText(["","\u05E7\u05F4\u05DE \u05DC\u05D2\u05E9\u05E8","\u05E7\u05F4\u05DE \u05DC\u05EA\u05D7\u05E0\u05D4","\u05D0\u05D7\u05D5\u05D6 \u05D4\u05E8\u05D5\u05E1","\u05E7\u05F4\u05DE \u05DC\u05D7\u05D5\u05E3"][Ot],ot*.32,Fe*.21),Ot===3){Re(ye,ot*.78,Fe*.6,String(m.left),"#1b1a16"),Re(ye,ot*.32,Fe*.6,String(Pe),"#1b1a16");return}Re(ye,ot*.78,Fe*.6,String(m.left),"#1b1a16"),Re(ye,ot*.32,Fe*.6,it.padStart(4,"0"),Xe?"#b3220f":"#1b1a16")});let Ve=Math.round(Ce(m.hull/q.hull)*24),De=Math.round(m.heat*24);s.words[1].draw([Ve,De,m.rockets,m.lives,m.jam>0].join(),(ye,ot,Fe)=>{se(ye,ot,Fe);let Ot=(ut,Dt,St,On)=>{ye.fillStyle=Me,Yn(ye,42),ye.textAlign="right",ye.fillText(ut,ot-38,Dt);let An=40,gn=ot-210;ye.fillStyle="#060707",ye.fillRect(An,Dt-19,gn,36);for(let Pt=0;Pt<24;Pt++)ye.fillStyle=Pt<St?On:"rgba(233,226,200,.10)",ye.fillRect(An+gn-(Pt+1)*gn/24+2,Dt-15,gn/24-4,28)};Ot("\u05DE\u05D8\u05D5\u05E1",Fe*.21,Ve,Ve>14?"#b9cf8a":Ve>7?"#f0b83f":"#f0573a"),Ot("\u05D7\u05D5\u05DD",Fe*.43,De,m.jam>0?"#ff4a2a":"#e9964a"),ye.fillStyle=Me,Yn(ye,42),ye.textAlign="right",ye.fillText("\u05E8\u05E7\u05D8\u05D5\u05EA",ot-38,Fe*.72);for(let ut=0;ut<q.rockets;ut++){let Dt=ot-208-ut*34,St=Fe*.71;ye.fillStyle=ut<m.rockets?"#f0b83f":"rgba(233,226,200,.16)",ye.beginPath(),ye.moveTo(Dt,St-34),ye.quadraticCurveTo(Dt+11,St-20,Dt+10,St-6),ye.lineTo(Dt+10,St+18),ye.lineTo(Dt+15,St+32),ye.lineTo(Dt-15,St+32),ye.lineTo(Dt-10,St+18),ye.lineTo(Dt-10,St-6),ye.quadraticCurveTo(Dt-11,St-20,Dt,St-34),ye.fill()}for(let ut=0;ut<Math.max(0,m.lives);ut++){let Dt=52+ut*38,St=Fe*.71;ye.fillStyle=Me,ye.fillRect(Dt-15,St-7,30,9),ye.fillRect(Dt-3,St-22,6,42),ye.fillRect(Dt-8,St+13,16,6)}ye.textAlign="center"})},z=Q(),oe=Q(),Ge=Q(),vt=()=>{if(u.begin(),c.visible=!1,l.mode!=="fly"||m.falling)return u.end();Je.copy(an.getWorldQuaternion(ct)),Ge.set(0,0,-1).applyQuaternion(y.q),z.set(1,0,0).applyQuaternion(y.q),oe.set(0,1,0).applyQuaternion(y.q);let q=null,se=1e9,Me=[];for(let Pe of m.foes){if(Pe.state==="fall"||Pe.state==="gone")continue;ce.copy(Pe.p).sub(y.p),Pe.car&&(ce.y+=Pe.ground?1.2:2.5);let Ve=ce.length(),De=ce.dot(Ge)/Ve;if(Pe.ground)De>.5&&Ve<1700&&m.mark!==Pe&&Ve>140&&Me.push([Ve,ce.clone().addScaledVector(oe,5+Ve*.012).normalize()]),m.mark===Pe&&Ve>120&&u.put(1,ce.clone().divideScalar(Ve),Ce(5/Ve,.012,.1),"#ffc94d",Je,.95),Ve*(De>.7?1:2.2)<se&&(se=Ve*(De>.7?1:2.2),q={f:Pe,d:Ve,fr:De,dir:ce.clone().divideScalar(Ve)});else if(Pe.site){ce.y+=mt[Pe.k].mid[1],De>.5&&m.mark!==Pe&&Ve>160&&Me.push([Ve+(Pe.extra?900:0),ce.clone().addScaledVector(oe,mt[Pe.k].mid[1]*1.25+4+Ve*.008).normalize(),Pe.k==="nest"||Pe.k==="des"?"#ff6a4a":"#ffd45e"]),m.mark===Pe&&Ve>150&&u.put(1,ce.clone().normalize(),Ce(mt[Pe.k].span*.62/Ve,.014,.2),"#ffc94d",Je,.95);let ye=Ve*(De>.7?1:2.2)+(Pe.extra?500:0);ye<se&&(se=ye,q={f:Pe,d:Ve,fr:De,dir:ce.clone().normalize()})}else if(Pe.car)De>.2&&(m.mark===Pe?Ve>190:Pe.k==="flak"?Ve>150&&Ve<1700:Pe.k==="loco"&&Ve>330)&&u.put(1,ce.clone().divideScalar(Ve),Ce(9/Ve,.009,.1),Pe.k==="flak"?"#ff6a4a":"#ffc94d",Je,m.mark===Pe?.95:.6),Ve<se&&(se=Ve,q={f:Pe,d:Ve,fr:De,dir:ce.clone().divideScalar(Ve)});else if(Pe.big||Ve<2500){let ye=Ce(mt[Pe.k].span*1.25/Ve,.01,.3);De>.2&&(Ve>330||m.mark===Pe&&Ve>190)&&u.put(1,ce.clone().divideScalar(Ve),ye,Pe.big?"#ffc94d":"#ff6a4a",Je,m.mark===Pe?.95:.55);let ot=Ve*(Pe.big?1:.45)*(De>.75?1:1.5);ot<se&&(se=ot,q={f:Pe,d:Ve,fr:De,dir:ce.clone().divideScalar(Ve)})}}if(m.free||m.mission>2)for(let[Pe,Ve,De]of Me.sort((ye,ot)=>ye[0]-ot[0]).slice(0,7))u.put(3,Ve,.0075,De||"#ffd45e",Je,Ce(1.25-Pe/1900,.4,.95));let Re=m.lead;if(Re&&Re.r<1150&&u.put(0,Re.dir,.016,Re.an<_.L().help*mr&&Re.r<(Re.f.big?1e3:480)?"#ff4a2a":"#ffffff",Je,1),Re&&Re.r<1150){let Pe=1-(Re.f.wound||0);u.put(5,Re.dir,.025,Pe>.6?"#ffffff":Pe>.3?"#ffc94d":"#ff5a3a",Je,.9,0,40,Ce(Pe)),m.bite>.05&&u.put(6,Re.dir,.021+(1-m.bite)*.008,"#ffffff",Je,m.bite)}if(m.hurt>.05&&m.from){Ee.copy(m.from).sub(y.p);let Pe=Ee.dot(z),Ve=Ee.dot(oe);u.put(7,Ge,.23,"#ff3a22",y.q,m.hurt*.9,Math.atan2(-Pe,Ve))}if(q)if(q.fr<.86){let Pe=q.dir.dot(z),Ve=q.dir.dot(oe),De=Math.hypot(Pe,Ve)||1;m.mark||u.put(2,ce.copy(Ge).addScaledVector(z,Pe/De*.21).addScaledVector(oe,Ve/De*.21).normalize(),.036,q.f.big?"#ffc94d":"#ff6a4a",y.q,.95,Math.atan2(-Pe,Ve))}else{let Pe=m.mark?{dir:ce.copy(m.mark.p).sub(y.p).normalize().clone(),d:m.mark.p.distanceTo(y.p)}:q;if(Pe.d>180){let Ve=Pe.d>950?(Pe.d/1e3).toFixed(1)+" \u05E7\u05F4\u05DE":Math.round(Pe.d/10)*10+" \u05DE\u05F3";c.draw(Ve,(ye,ot,Fe)=>{Yn(ye,52),ye.lineWidth=9,ye.strokeStyle="rgba(8,12,18,.7)",ye.strokeText(Ve,ot/2,Fe/2),ye.fillStyle="#fff",ye.fillText(Ve,ot/2,Fe/2)}),c.visible=!0;let De=Ce(mt[q.f.k].span*1.25/Pe.d,.01,.3);c.position.copy(Pe.dir).multiplyScalar(40).addScaledVector(Ee.set(0,1,0).applyQuaternion(Je),-(De+.014)*40),c.quaternion.copy(Je),c.scale.setScalar(3.4)}}{ce.copy(_.mate.p).sub(y.p);let Pe=ce.length();Pe>60&&Pe<1500&&ce.dot(Ge)/Pe>.3&&u.put(3,ce.divideScalar(Pe).clone().addScaledVector(oe,.02),.007,"#8fd0ff",Je,.75)}if(je.aimed&&!Jt.xr.isPresenting&&u.put(4,ne,.021,"#ffffff",Je,.8),m.free||m.mission===3)return u.end();let it=ce.copy((m.mission===2||m.mission===4)&&_.T.ready?_.T.R.spot(_.T.R.end,Ee):_.BRIDGE).sub(y.p),Xe=it.length();it.dot(Ge)/Xe>.3&&m.togo<12e3&&u.put(3,it.divideScalar(Xe).clone(),.012,"#6fd0ff",Je,.9),u.end()},Ae=new Set(JSON.parse(localStorage.getItem("air-told")||"[]")),ee=q=>{Ae.has(q)||(Ae.add(q),localStorage.setItem("air-told",JSON.stringify([...Ae])))},nt=0,Qe=(q,se)=>{if(l.mode!=="fly"||m.falling)return;let Me=(Xe,Pe,Ve)=>se?Xe:sn?Ve:Pe;if(Math.abs(je.x)>.3&&ee("fly"),je.thr&&ee("speed"),m.shots>12&&ee("gun"),m.rocketed&&ee("rocket"),m.spin>0&&ee("roll"),(nt-=q)>0||v>-.6||m.t<5)return;let Re=m.lead?.r??9999,it=[["fly",m.t>5,Me("\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D4\u05D6\u05D9\u05D6 \u05D0\u05EA \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA")],["gun",Re<800,Me("\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05D0\u05E9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC")],["rocket",m.mission>1?Re<1e3:Re<420&&Ae.has("gun"),Me("\u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D4","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D4","\u05E8\u05E7\u05D8\u05D4: \u05E4\u05D9\u05E6\u05D5\u05E5 \u05D2\u05D3\u05D5\u05DC")],["speed",m.t>16&&Ae.has("gun"),Me("\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","W \u05D5-S: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05EA \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA")],["roll",m.hurt>0&&Ae.has("gun"),Me("\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! A: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! \u05D2\u05DC\u05D2\u05D5\u05DC: \u05DC\u05D4\u05EA\u05D7\u05DE\u05E7")]].find(([Xe,Pe])=>Pe&&!Ae.has(Xe));it&&(M(it[2],2.6,"#bfe6ff"),nt=7)},Tt=0,xt=+(localStorage.getItem("air-scale")||1),lt=1,Vt=1,Ht=0,Gt=null,Tn=0,En=0,Kt=0,ti=0,ni=0,Us=0,oa=0,Di=Q(),gl=new URLSearchParams(location.search).has("fps");function gr(q){let se=q-Tn,Me=Ce(se/1e3||.014,.001,.045);Tn=q;let Re=Jt.xr.isPresenting;if(Re&&(ni++,(Us+=se)>2e3)){let De=ni/Us*1e3;gl&&M(`${Math.round(De)}`,1.2),De<64&&l.mode==="fly"&&(t.share>.45?t.share-=.2:Tt<1?Tt=1:++oa>3&&(oa=0,localStorage.setItem("air-scale",Math.max(.7,xt-.1).toFixed(2)))),ni=Us=0}if(w-=Me,ge(Me,Re),!l.paused){if(En+=Me,jn.uT.value=En,lt=m.slow>0?.34:1,m.slow=(m.slow||0)-Me,lt<1&&Vt>.95&&Be.slow(),Vt=pt(Vt,lt,qt(Me,lt<1?22:5)),m.lead&&!je.aimed&&m.lead.r<900&&m.lead.an<5*mr){let De=pt(.5,1,Ce(m.lead.an/(5*mr)));je.x*=De,je.y*=De}if(_.update(Me*Vt,je),(m.mission===2||m.mission===9)&&_.T.ready&&l.mode==="fly"&&_.T.head){let De=_.T.head;Be.train(De.state==="fly"?ce.copy(De.p).sub(y.p):null,De.v)}else Be.train(null);r.wind(y.vel,l.mode==="fly"?Ce((y.v-60)/110):.4)}let it=m.shake*(Re?.35:1)+m.rough*(Re?.12:.35);if(Di.set(ie(-1,1),ie(-1,1),ie(-1,1)).multiplyScalar(l.paused?0:it*.008+(y.pull>3?.001:3e-4)),l.paused||(Di.z+=m.kick*(Re?.0035:.01),Di.y+=m.kick*.0016),Re){!Gt&&an.position.lengthSq()>.001&&(ce.set(0,0,-1).applyQuaternion(an.quaternion),Gt={p:an.position.clone(),y:Math.atan2(-ce.x,-ce.z)});let De=Gt||{p:Q(0,1.6,0),y:0};Je.setFromAxisAngle(be,-De.y),mi.quaternion.copy(y.q).multiply(Je),mi.position.copy(De.p).applyQuaternion(mi.quaternion).multiplyScalar(-1).add(Di)}else{mi.quaternion.copy(y.q),mi.position.copy(Di),an.position.set(0,0,0),me.copy(ne).applyQuaternion(N.copy(y.q).invert());let De=je.aimed&&l.mode==="fly"?Ce(Math.atan2(me.x,-me.z),-.6,.6)*.5:je.x*.1,ye=je.aimed&&l.mode==="fly"?Ce(Math.atan2(me.y,-me.z),-.6,.6)*.45:je.y*.06,ot=qt(Me,7);F.x=pt(F.x,l.mode==="fly"?-De:0,ot),F.y=pt(F.y,l.mode==="fly"?ye:-.03,ot),an.rotation.set(F.y-.045,F.x+Di.x*1.2,Di.y,"YXZ"),C.KeyC&&(an.rotation.y+=Math.PI*.8)}m.mission>1&&mi.position.addScaledVector(Ee.set(0,1,0).applyQuaternion(y.q),.05),mi.updateMatrixWorld(!0),an.isXR=Re,jn.uO.value.copy(y.p),J.makeRotationFromQuaternion(y.q);let Xe=t.inside(y.p);jn.uWhite.value=Xe*Xe*.03,Xe>.3&&(m.shake=Math.max(m.shake,.14*Xe)),jn.uGlow.value.setRGB(1,.62,.3).multiplyScalar(Math.max(0,m.flash-.35)*.9),s.pose(J,y.q,je.x,(je.aimed,je.y),.5+.5*(m.lever||0)),s.u.uFlash.value=Math.min(1.4,m.flash),s.sight.uHit.value=m.lead&&m.lead.an<_.L().help*mr&&m.lead.r<(m.lead.f.big?1e3:480)?1:0,At(Me),b(),at(Me,Re);let Pe=n.own[m.kind],Ve=mt[m.kind].eye;if(Ne.copy(J).multiply(Se.makeTranslation(-Ve[0],-Ve[1]-.06,-Ve[2])),Pe.matrix.copy(Ne),Pe.matrixWorldNeedsUpdate=!0,Pe.material.uniforms.uSoot.value=Ce(1-m.hull/mt[m.kind].hull-.3),n.begin(),_.draw(),r.flush(),l.mode==="menu"&&(ct.setFromAxisAngle(be,.62+Math.sin(En*.35)*.22).premultiply(y.q).multiply(Je.setFromAxisAngle(ce.set(0,0,1),.32+Math.sin(En*.5)*.12)),Ee.set(Math.sin(En*.4)*.6,6.1+Math.sin(En*.7)*.25,-19).applyQuaternion(y.q).add(y.p),ce.set(...mt[m.kind].props[0].slice(0,2),0).applyQuaternion(ct),Ee.sub(ce),n.put(m.kind,Ee,ct,y.p,{fine:!0})),n.spin(m.kind,Ne),n.end(),l.paused||r.update(Me*Vt,y.p,t.h),t.update(Me,y.p,an),_.train.ready&&_.train.R.update(y.p,an),vt(),h.visible=l.mode!=="fly",h.visible&&(h.paint(m,x,l),ce.set(0,l.mode==="menu"?-.12:.05,Re?-2.5:-2.05).applyQuaternion(y.q),h.position.copy(ce),h.quaternion.copy(y.q),!Re&&an.aspect<1.62&&h.position.copy(ce.multiplyScalar(1.62/an.aspect))),X.visible=Ct.visible=!1,Re&&h.visible){let De=tt(ft,Ke);if(De?.visible){De.updateMatrixWorld(!0),W.ray.origin.setFromMatrixPosition(De.matrixWorld),W.ray.direction.set(0,0,-1).transformDirection(De.matrixWorld);let ye=Te(W.ray);X.position.copy(W.ray.origin),X.quaternion.setFromRotationMatrix(De.matrixWorld),X.scale.z=ye===null?1.2:G.distanceTo(W.ray.origin),X.visible=!0,ye!==null&&(Ct.visible=!0,Ct.position.copy(G),Ct.quaternion.copy(h.quaternion),ye&&!(bt.stick>0)&&(ye!==x&&(S(.25,20),Be.hover()),x=ye))}}if(l.paused||g.draw(Me,{v:y.v,mark:m.mission>1?0:ra[m.level].slow,lever:m.lever||0,moving:l.mode==="fly"&&(je.thr||p.id!==null),on:l.mode==="fly",xr:Re,half:Math.tan(an.fov*mr/2)*an.aspect},De=>{l.mode==="fly"&&(Be.hover(),S(De===0||Math.abs(De)===10?.7:.3,De===0?45:18))}),Qe(Me,Re),v-=Me,d.visible=v>0&&!h.visible,d.visible){d.position.set(0,Re?1.15:.98,-4.4).applyQuaternion(y.q),d.quaternion.copy(y.q),d.material.uniforms.a.value=Ce(v*3);{let De=a-v;d.scale.setScalar(1+.35*Math.exp(-De*14)-.06*Math.exp(-De*5))}}xe.material.uniforms.d.value=m.dark,xe.material.uniforms.h.value=m.hurt,xe.material.uniforms.g.value=Ce((y.pull-5)*.22,0,.7),xe.visible=m.dark>.002||m.hurt>.002||y.pull>5,Ge.set(0,0,-1).applyQuaternion(an.getWorldQuaternion(Je)),oe.set(0,1,0).applyQuaternion(Je),Be.ears(Ge,oe),Be.air(l.mode==="fly"&&!l.paused?Math.max(m.rough*.8,Ce(m.shake)*.3,jn.uWhite.value>.004?.4:0):0,l.mode==="fly"&&!l.paused&&!m.falling&&m.hull<mt[m.kind].hull*.3),(Ht-=Me)<0&&(Ht=.06,Be.others(l.paused||l.mode!=="fly"?[]:m.foes.filter(De=>De.state!=="gone"&&!De.car).map(De=>({d:De.p.distanceToSquared(y.p),f:De})).sort((De,ye)=>De.d-ye.d).slice(0,3).filter(De=>De.d<49e4).map(({f:De})=>({big:De.big,p:De.p.clone().sub(y.p),v:(De.vel&&De.state==="fall"?De.vel:De.v2||De.v).clone().sub(y.vel)})))),Be.fly(.45+y.thr*.5,y.thr,y.v,y.pull,l.mode==="fly"&&m.hull<mt[m.kind].hull*.38?1:0,l.paused?.15:m.falling?.5:1),Re&&l.mode==="fly"&&Math.random()<.2&&S(.04+y.thr*.05,16),we&&(we.hidden=!(sn&&F.on&&l.mode==="fly")),Re||(te.style.cursor=l.mode==="fly"?"none":te.style.cursor==="none"?"":te.style.cursor),(!nn||Kt++%(Tt?5:2)===0)&&s.shade(y.q),Jt.render(mn,an)}let P=["\u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9: \u05D4\u05D9\u05D2\u05D5\u05D9. \u05D0\u05D5 \u05DC\u05DC\u05D7\u05D5\u05E5 \u05E2\u05DC \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D4\u05D9\u05DE\u05E0\u05D9\u05EA \u05D5\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05D9\u05D3 \u05DB\u05DE\u05D5 \u05E1\u05D8\u05D9\u05E7 \u05D0\u05DE\u05D9\u05EA\u05D9","\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA","\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05E7\u05D3\u05D9\u05DE\u05D4 \u05DE\u05D4\u05E8, \u05D0\u05D7\u05D5\u05E8\u05D4 \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 A \u05D0\u05D5 B: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],j=["\u05D4\u05E2\u05DB\u05D1\u05E8: \u05DC\u05D0\u05DF \u05DC\u05D8\u05D5\u05E1 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA","W \u05DE\u05D4\u05E8, S \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA \xB7 P: \u05D4\u05E4\u05E1\u05E7\u05D4","C: \u05DE\u05D1\u05D8 \u05DC\u05D0\u05D7\u05D5\u05E8 \xB7 \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05D7\u05E6\u05D9\u05DD, \u05E8\u05D5\u05D5\u05D7 \u05D5-X","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],_e=["\u05D0\u05E6\u05D1\u05E2 \u05D1\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA","\u05D4\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD, \u05E8\u05E7\u05D8\u05D5\u05EA \u05D5\u05D2\u05DC\u05D2\u05D5\u05DC","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],he="\u05D4\u05E8\u05E7\u05D8\u05D5\u05EA \u05D4\u05DF \u05D4\u05E0\u05E9\u05E7 \u05D4\u05E2\u05D9\u05E7\u05E8\u05D9. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D7\u05D6\u05D9\u05E7 \u05D0\u05EA \u05D4\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D5\u05DC\u05D9\u05E8\u05D5\u05EA \u05DB\u05DE\u05D4 \u05D1\u05E8\u05E6\u05E3",pe=q=>[...q.slice(0,-1),he],Ze=q=>{l.dev=q;let se=m.mission>1&&m.mission<9,Me=m.mission===9,Re=q==="vr"?P:sn?_e:j;l.help=Me?[...Re.slice(0,-1),"\u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA. \u05DC\u05E8\u05D3\u05D5\u05E3, \u05DC\u05D9\u05E8\u05D5\u05EA \u05D5\u05DC\u05D9\u05D4\u05E0\u05D5\u05EA"]:se?pe(Re):Re,l.how=q==="vr"?"\u05E1\u05D8\u05D9\u05E7 \u05D9\u05DE\u05E0\u05D9: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \xB7 \u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 A: \u05D2\u05DC\u05D2\u05D5\u05DC":sn?"\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D9\u05E8\u05D9 \u05D5\u05E8\u05E7\u05D8\u05D5\u05EA":"\u05E2\u05DB\u05D1\u05E8: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC"};Ze("pc"),h.pics=n.photos(Jt),h.map=t.photo(),h.map2=t.photo2(),h.map3=t.photo3(),h.map4=t.photo4(),h.visible=d.visible=c.visible=!1,Jt.setAnimationLoop(gr),wn("say").textContent="\u05D0\u05EA\u05D4 \u05D1\u05EA\u05D0 \u05D4\u05D8\u05D9\u05D9\u05E1. \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD, \u05E8\u05DB\u05D1\u05EA, \u05DE\u05E4\u05E2\u05DC, \u05E6\u05D9 \u05D1\u05D9\u05DD, \u05D0\u05D5 \u05D8\u05D9\u05E1\u05D4 \u05D7\u05D5\u05E4\u05E9\u05D9\u05EA \u05DE\u05E2\u05DC \u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1.",wn("pc").disabled=!1;let st=q=>{wn("page").hidden=!q,wn("page").style.display=q?"":"none"};wn("pc").onclick=()=>{Be.start(),F.on=!0,Ze("pc"),st(!1),sn&&document.documentElement.requestFullscreen?.()?.then?.(()=>screen.orientation?.lock?.("landscape")?.catch?.(()=>{}))?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(wn("vr").hidden=!1,wn("vr").disabled=!1,wn("vr").onclick=async()=>{Be.start();let q;try{q=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]})}catch(se){return Li(se)}st(!1),F.on=!1,Gt=null,Ze("vr"),q.addEventListener("end",()=>{st(!0),Xc(),l.mode==="fly"&&$()}),q.addEventListener("visibilitychange",()=>{q.visibilityState==="hidden"&&$()}),Jt.xr.setFramebufferScaleFactor(xt);try{await Jt.xr.setSession(q),Jt.xr.setFoveation(1)}catch(se){Li(se),q.end().catch(()=>{});return}try{q.supportedFrameRates?.includes(72)&&q.updateTargetFrameRate(72)?.catch?.(()=>{})}catch{}Jt.xr.getReferenceSpace()?.addEventListener?.("reset",()=>{Gt=null})}),window.air={pick:rt,TH:g,get R(){return _.train.R},sound:Be,r:Jt,scene:mn,cam:an,rig:mi,W:t,C:s,F:_,G:m,me:y,S:l,fx:r,U:jn,pc:F,keys:C,H:o,HOLD:Le,B:h,inp:je,aim:ne,press:D,pause:$,tick:gr,dress:Oe,craft:n,V:Q,home:()=>Gt,over:()=>x}})().catch(i=>{wn("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
