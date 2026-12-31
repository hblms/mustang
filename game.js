(()=>{var Zc=0,Al=1,Jc=2;var Tr=1,$c=2,Hs=3,ii=0,sn=1,Gt=2,ss=0,bn=1,Rl=2,Cl=3,Pl=4,Rn=5;var rs=100,Kc=101,Qc=102,jc=103,eu=104,tu=200,Er=201,nu=202,iu=203,Il=204,Vs=205,su=206,ru=207,au=208,ou=209,lu=210,cu=211,uu=212,hu=213,du=214,_a=0,ya=1,Ma=2,Ns=3,Sa=4,ba=5,Ta=6,Ea=7,Ll=0,fu=1,pu=2,Un=0,Dl=1,Nl=2,Ul=3,Fl=4,Ol=5,Bl=6,zl=7;var kl=300,yi=301,zi=302,wr=303,Ar=304,Us=1e3,jn=1001,wa=1002,Vt=1003,Za=1004;var Hl=1005;var on=1006,mu=1007;var as=1008;var yn=1009,Vl=1010,Gl=1011,Gs=1012,Ja=1013,Cn=1014,Fn=1015,Pn=1016,$a=1017,Ka=1018,os=1020,Wl=35902,ql=35899,Xl=1021,Yl=1022,Zn=1023,ti=1026,si=1027,Rr=1028,Qa=1029,ki=1030,ja=1031;var eo=1033,Cr=33776,Pr=33777,Ir=33778,Lr=33779,to=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37488,co=37489,Dr=37490,uo=37491,ho=37808,fo=37809,po=37810,mo=37811,go=37812,vo=37813,xo=37814,_o=37815,yo=37816,Mo=37817,So=37818,bo=37819,To=37820,Eo=37821,wo=36492,Ao=36494,Ro=36495,Co=36283,Po=36284,Nr=36285,Io=36286;var ar=2300,Aa=2301,va=2302,yl=2303,Ml=2400,Sl=2401,bl=2402;var gu=3200;var Zl=0,vu=1,Mi="",Jt="srgb",or="srgb-linear",lr="linear",Ct="srgb";var xa=7680;var xu=519,_u=512,yu=513,Mu=514,Ur=515,Su=516,bu=517,Jl=518,$l=519,Tu=35044,Hi=35048;var Kl="300 es",Dn=2e3,cr=2001;function Ph(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ih={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ih.Float16Array=Float16Array);function Lh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eu(){let i=ur("canvas");return i.style.display="block",i}var Sc={},Fs=null;function Ql(...i){let e="THREE."+i.shift();Fs?Fs("log",e,...i):console.log(e,...i)}function wu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=wu(i);let e="THREE."+i.shift();if(Fs)Fs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=wu(i);let e="THREE."+i.shift();if(Fs)Fs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ei(...i){let e=i.join(" ");e in Sc||(Sc[e]=!0,nt(...i))}function Au(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ru={[_a]:_a,[Ma]:Ta,[Sa]:Sa,[Ns]:ba,[ya]:ya,[Ta]:Ma,[Ea]:Ea,[ba]:Ns},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ko=Math.PI/180,Ra=180/Math.PI;function Fr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function vt(i,e,t){return Math.max(e,Math.min(t,i))}function Dh(i,e){return(i%e+e)%e}function Qo(i,e,t){return(1-t)*i+t*e}function Lo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Uh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ut=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let u=n[s+0],h=n[s+1],p=n[s+2],d=n[s+3],o=r[a+0],x=r[a+1],_=r[a+2],y=r[a+3];if(d!==y||u!==o||h!==x||p!==_){let v=u*o+h*x+p*_+d*y;v<0&&(o=-o,x=-x,_=-_,y=-y,v=-v);let f=1-l;if(v<.9995){let S=Math.acos(v),A=Math.sin(S);f=Math.sin(f*S)/A,l=Math.sin(l*S)/A,u=u*f+o*l,h=h*f+x*l,p=p*f+_*l,d=d*f+y*l}else{u=u*f+o*l,h=h*f+x*l,p=p*f+_*l,d=d*f+y*l;let S=1/Math.sqrt(u*u+h*h+p*p+d*d);u*=S,h*=S,p*=S,d*=S}}e[t]=u,e[t+1]=h,e[t+2]=p,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],u=n[s+1],h=n[s+2],p=n[s+3],d=r[a],o=r[a+1],x=r[a+2],_=r[a+3];return e[t]=l*_+p*d+u*x-h*o,e[t+1]=u*_+p*o+h*d-l*x,e[t+2]=h*_+p*x+l*o-u*d,e[t+3]=p*_-l*d-u*o-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,u=Math.sin,h=l(n/2),p=l(s/2),d=l(r/2),o=u(n/2),x=u(s/2),_=u(r/2);switch(a){case"XYZ":this._x=o*p*d+h*x*_,this._y=h*x*d-o*p*_,this._z=h*p*_+o*x*d,this._w=h*p*d-o*x*_;break;case"YXZ":this._x=o*p*d+h*x*_,this._y=h*x*d-o*p*_,this._z=h*p*_-o*x*d,this._w=h*p*d+o*x*_;break;case"ZXY":this._x=o*p*d-h*x*_,this._y=h*x*d+o*p*_,this._z=h*p*_+o*x*d,this._w=h*p*d-o*x*_;break;case"ZYX":this._x=o*p*d-h*x*_,this._y=h*x*d+o*p*_,this._z=h*p*_-o*x*d,this._w=h*p*d+o*x*_;break;case"YZX":this._x=o*p*d+h*x*_,this._y=h*x*d+o*p*_,this._z=h*p*_-o*x*d,this._w=h*p*d-o*x*_;break;case"XZY":this._x=o*p*d-h*x*_,this._y=h*x*d-o*p*_,this._z=h*p*_+o*x*d,this._w=h*p*d+o*x*_;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],u=t[9],h=t[2],p=t[6],d=t[10],o=n+l+d;if(o>0){let x=.5/Math.sqrt(o+1);this._w=.25/x,this._x=(p-u)*x,this._y=(r-h)*x,this._z=(a-s)*x}else if(n>l&&n>d){let x=2*Math.sqrt(1+n-l-d);this._w=(p-u)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+h)/x}else if(l>d){let x=2*Math.sqrt(1+l-n-d);this._w=(r-h)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(u+p)/x}else{let x=2*Math.sqrt(1+d-n-l);this._w=(a-s)/x,this._x=(r+h)/x,this._y=(u+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,u=t._y,h=t._z,p=t._w;return this._x=n*p+a*l+s*h-r*u,this._y=s*p+a*u+r*l-n*h,this._z=r*p+a*h+n*u-s*l,this._w=a*p-n*l-s*u-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let u=1-t;if(l<.9995){let h=Math.acos(l),p=Math.sin(h);u=Math.sin(u*h)/p,t=Math.sin(t*h)/p,this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+a*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ie=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,u=e.w,h=2*(a*s-l*n),p=2*(l*t-r*s),d=2*(r*n-a*t);return this.x=t+u*h+a*d-l*p,this.y=n+u*p+l*h-r*d,this.z=s+u*d+r*p-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,u=t.z;return this.x=s*u-r*l,this.y=r*a-n*u,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jo.copy(this).projectOnVector(e),this.sub(jo)}reflect(e){return this.sub(jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jo=new ie,bc=new Pt,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,u,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,u,h)}set(e,t,n,s,r,a,l,u,h){let p=this.elements;return p[0]=e,p[1]=s,p[2]=l,p[3]=t,p[4]=r,p[5]=u,p[6]=n,p[7]=a,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],u=n[6],h=n[1],p=n[4],d=n[7],o=n[2],x=n[5],_=n[8],y=s[0],v=s[3],f=s[6],S=s[1],A=s[4],M=s[7],T=s[2],E=s[5],m=s[8];return r[0]=a*y+l*S+u*T,r[3]=a*v+l*A+u*E,r[6]=a*f+l*M+u*m,r[1]=h*y+p*S+d*T,r[4]=h*v+p*A+d*E,r[7]=h*f+p*M+d*m,r[2]=o*y+x*S+_*T,r[5]=o*v+x*A+_*E,r[8]=o*f+x*M+_*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],u=e[6],h=e[7],p=e[8];return t*a*p-t*l*h-n*r*p+n*l*u+s*r*h-s*a*u}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],u=e[6],h=e[7],p=e[8],d=p*a-l*h,o=l*u-p*r,x=h*r-a*u,_=t*d+n*o+s*x;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=d*y,e[1]=(s*h-p*n)*y,e[2]=(l*n-s*a)*y,e[3]=o*y,e[4]=(p*t-s*u)*y,e[5]=(s*r-l*t)*y,e[6]=x*y,e[7]=(n*u-h*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let u=Math.cos(r),h=Math.sin(r);return this.set(n*u,n*h,-n*(u*a+h*l)+a+e,-s*h,s*u,-s*(-h*a+u*l)+l+t,0,0,1),this}scale(e,t){return ei("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(el.makeScale(e,t)),this}rotate(e){return ei("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(el.makeRotation(-e)),this}translate(e,t){return ei("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},el=new at,Tc=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ec=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fh(){let i={enabled:!0,workingColorSpace:or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ct&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[or]:{primaries:e,whitePoint:n,transfer:lr,toXYZ:Tc,fromXYZ:Ec,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:Tc,fromXYZ:Ec,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}var gt=Fh();function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,Ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ys===void 0&&(ys=ur("canvas")),ys.width=e.width,ys.height=e.height;let s=ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Oh=0,Os=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=Fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(tl(s[a].image)):r.push(tl(s[a]))}else r=tl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Bh=0,nl=new ie,ln=class i extends ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=on,a=as,l=Zn,u=yn,h=i.DEFAULT_ANISOTROPY,p=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=Fr(),this.name="",this.source=new Os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=u,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Us:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Us:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=kl;ln.DEFAULT_ANISOTROPY=1;var Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=vt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,u=e.elements,h=u[0],p=u[4],d=u[8],o=u[1],x=u[5],_=u[9],y=u[2],v=u[6],f=u[10];if(Math.abs(p-o)<.01&&Math.abs(d-y)<.01&&Math.abs(_-v)<.01){if(Math.abs(p+o)<.1&&Math.abs(d+y)<.1&&Math.abs(_+v)<.1&&Math.abs(h+x+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(h+1)/2,M=(x+1)/2,T=(f+1)/2,E=(p+o)/4,m=(d+y)/4,w=(_+v)/4;return A>M&&A>T?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=m/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=m/r,s=w/r),this.set(n,s,r,t),this}let S=Math.sqrt((v-_)*(v-_)+(d-y)*(d-y)+(o-p)*(o-p));return Math.abs(S)<.001&&(S=1),this.x=(v-_)/S,this.y=(d-y)/S,this.z=(o-p)/S,this.w=Math.acos((h+x+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pa=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],u=l.images?l.images[0]:l.image;u.width=e,u.height=t,u.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=u.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Os(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Pa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},hr=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var it=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,u,h,p,d,o,x,_,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,u,h,p,d,o,x,_,y,v)}set(e,t,n,s,r,a,l,u,h,p,d,o,x,_,y,v){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=l,f[13]=u,f[2]=h,f[6]=p,f[10]=d,f[14]=o,f[3]=x,f[7]=_,f[11]=y,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ms.setFromMatrixColumn(e,0).length(),r=1/Ms.setFromMatrixColumn(e,1).length(),a=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),u=Math.cos(s),h=Math.sin(s),p=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let o=a*p,x=a*d,_=l*p,y=l*d;t[0]=u*p,t[4]=-u*d,t[8]=h,t[1]=x+_*h,t[5]=o-y*h,t[9]=-l*u,t[2]=y-o*h,t[6]=_+x*h,t[10]=a*u}else if(e.order==="YXZ"){let o=u*p,x=u*d,_=h*p,y=h*d;t[0]=o+y*l,t[4]=_*l-x,t[8]=a*h,t[1]=a*d,t[5]=a*p,t[9]=-l,t[2]=x*l-_,t[6]=y+o*l,t[10]=a*u}else if(e.order==="ZXY"){let o=u*p,x=u*d,_=h*p,y=h*d;t[0]=o-y*l,t[4]=-a*d,t[8]=_+x*l,t[1]=x+_*l,t[5]=a*p,t[9]=y-o*l,t[2]=-a*h,t[6]=l,t[10]=a*u}else if(e.order==="ZYX"){let o=a*p,x=a*d,_=l*p,y=l*d;t[0]=u*p,t[4]=_*h-x,t[8]=o*h+y,t[1]=u*d,t[5]=y*h+o,t[9]=x*h-_,t[2]=-h,t[6]=l*u,t[10]=a*u}else if(e.order==="YZX"){let o=a*u,x=a*h,_=l*u,y=l*h;t[0]=u*p,t[4]=y-o*d,t[8]=_*d+x,t[1]=d,t[5]=a*p,t[9]=-l*p,t[2]=-h*p,t[6]=x*d+_,t[10]=o-y*d}else if(e.order==="XZY"){let o=a*u,x=a*h,_=l*u,y=l*h;t[0]=u*p,t[4]=-d,t[8]=h*p,t[1]=o*d+y,t[5]=a*p,t[9]=x*d-_,t[2]=_*d-x,t[6]=l*p,t[10]=y*d+o}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zh,e,kh)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),wi.crossVectors(n,Tn),wi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),wi.crossVectors(n,Tn)),wi.normalize(),Xr.crossVectors(Tn,wi),s[0]=wi.x,s[4]=Xr.x,s[8]=Tn.x,s[1]=wi.y,s[5]=Xr.y,s[9]=Tn.y,s[2]=wi.z,s[6]=Xr.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],u=n[8],h=n[12],p=n[1],d=n[5],o=n[9],x=n[13],_=n[2],y=n[6],v=n[10],f=n[14],S=n[3],A=n[7],M=n[11],T=n[15],E=s[0],m=s[4],w=s[8],L=s[12],R=s[1],O=s[5],F=s[9],C=s[13],H=s[2],$=s[6],re=s[10],z=s[14],J=s[3],ee=s[7],oe=s[11],pe=s[15];return r[0]=a*E+l*R+u*H+h*J,r[4]=a*m+l*O+u*$+h*ee,r[8]=a*w+l*F+u*re+h*oe,r[12]=a*L+l*C+u*z+h*pe,r[1]=p*E+d*R+o*H+x*J,r[5]=p*m+d*O+o*$+x*ee,r[9]=p*w+d*F+o*re+x*oe,r[13]=p*L+d*C+o*z+x*pe,r[2]=_*E+y*R+v*H+f*J,r[6]=_*m+y*O+v*$+f*ee,r[10]=_*w+y*F+v*re+f*oe,r[14]=_*L+y*C+v*z+f*pe,r[3]=S*E+A*R+M*H+T*J,r[7]=S*m+A*O+M*$+T*ee,r[11]=S*w+A*F+M*re+T*oe,r[15]=S*L+A*C+M*z+T*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],u=e[9],h=e[13],p=e[2],d=e[6],o=e[10],x=e[14],_=e[3],y=e[7],v=e[11],f=e[15],S=u*x-h*o,A=l*x-h*d,M=l*o-u*d,T=a*x-h*p,E=a*o-u*p,m=a*d-l*p;return t*(y*S-v*A+f*M)-n*(_*S-v*T+f*E)+s*(_*A-y*T+f*m)-r*(_*M-y*E+v*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],u=e[2],h=e[6],p=e[10];return t*(a*p-l*h)-n*(r*p-l*u)+s*(r*h-a*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],u=e[6],h=e[7],p=e[8],d=e[9],o=e[10],x=e[11],_=e[12],y=e[13],v=e[14],f=e[15],S=t*l-n*a,A=t*u-s*a,M=t*h-r*a,T=n*u-s*l,E=n*h-r*l,m=s*h-r*u,w=p*y-d*_,L=p*v-o*_,R=p*f-x*_,O=d*v-o*y,F=d*f-x*y,C=o*f-x*v,H=S*C-A*F+M*O+T*R-E*L+m*w;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/H;return e[0]=(l*C-u*F+h*O)*$,e[1]=(s*F-n*C-r*O)*$,e[2]=(y*m-v*E+f*T)*$,e[3]=(o*E-d*m-x*T)*$,e[4]=(u*R-a*C-h*L)*$,e[5]=(t*C-s*R+r*L)*$,e[6]=(v*M-_*m-f*A)*$,e[7]=(p*m-o*M+x*A)*$,e[8]=(a*F-l*R+h*w)*$,e[9]=(n*R-t*F-r*w)*$,e[10]=(_*E-y*M+f*S)*$,e[11]=(d*M-p*E-x*S)*$,e[12]=(l*L-a*O-u*w)*$,e[13]=(t*O-n*L+s*w)*$,e[14]=(y*A-_*T-v*S)*$,e[15]=(p*T-d*A+o*S)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,u=e.z,h=r*a,p=r*l;return this.set(h*a+n,h*l-s*u,h*u+s*l,0,h*l+s*u,p*l+n,p*u-s*a,0,h*u-s*l,p*u+s*a,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,u=t._w,h=r+r,p=a+a,d=l+l,o=r*h,x=r*p,_=r*d,y=a*p,v=a*d,f=l*d,S=u*h,A=u*p,M=u*d,T=n.x,E=n.y,m=n.z;return s[0]=(1-(y+f))*T,s[1]=(x+M)*T,s[2]=(_-A)*T,s[3]=0,s[4]=(x-M)*E,s[5]=(1-(o+f))*E,s[6]=(v+S)*E,s[7]=0,s[8]=(_+A)*m,s[9]=(v-S)*m,s[10]=(1-(o+y))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ms.set(s[0],s[1],s[2]).length(),l=Ms.set(s[4],s[5],s[6]).length(),u=Ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let h=1/a,p=1/l,d=1/u;return Hn.elements[0]*=h,Hn.elements[1]*=h,Hn.elements[2]*=h,Hn.elements[4]*=p,Hn.elements[5]*=p,Hn.elements[6]*=p,Hn.elements[8]*=d,Hn.elements[9]*=d,Hn.elements[10]*=d,t.setFromRotationMatrix(Hn),n.x=a,n.y=l,n.z=u,this}makePerspective(e,t,n,s,r,a,l=Dn,u=!1){let h=this.elements,p=2*r/(t-e),d=2*r/(n-s),o=(t+e)/(t-e),x=(n+s)/(n-s),_,y;if(u)_=r/(a-r),y=a*r/(a-r);else if(l===Dn)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(l===cr)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=p,h[4]=0,h[8]=o,h[12]=0,h[1]=0,h[5]=d,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Dn,u=!1){let h=this.elements,p=2/(t-e),d=2/(n-s),o=-(t+e)/(t-e),x=-(n+s)/(n-s),_,y;if(u)_=1/(a-r),y=a/(a-r);else if(l===Dn)_=-2/(a-r),y=-(a+r)/(a-r);else if(l===cr)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=p,h[4]=0,h[8]=0,h[12]=o,h[1]=0,h[5]=d,h[9]=0,h[13]=x,h[2]=0,h[6]=0,h[10]=_,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ms=new ie,Hn=new it,zh=new ie(0,0,0),kh=new ie(1,1,1),wi=new ie,Xr=new ie,Tn=new ie,wc=new it,Ac=new Pt,Mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],u=s[1],h=s[5],p=s[9],d=s[2],o=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(o,h),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-d,x),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(o,x),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(o,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-p,x),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ac.setFromEuler(this),this.setFromQuaternion(Ac,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hh=0,Rc=new ie,Ss=new Pt,di=new it,Yr=new ie,nr=new ie,Vh=new ie,Gh=new Pt,Cc=new ie(1,0,0),Pc=new ie(0,1,0),Ic=new ie(0,0,1),Lc={type:"added"},Wh={type:"removed"},bs={type:"childadded",child:null},il={type:"childremoved",child:null},sl=!0,rl=!0,Nn=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new ie,t=new Mn,n=new Pt,s=new ie(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new at}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=sl,this.matrixWorldAutoUpdate=rl,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(Cc,e)}rotateY(e){return this.rotateOnAxis(Pc,e)}rotateZ(e){return this.rotateOnAxis(Ic,e)}translateOnAxis(e,t){return Rc.copy(e).applyQuaternion(this.quaternion),this.position.add(Rc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cc,e)}translateY(e){return this.translateOnAxis(Pc,e)}translateZ(e){return this.translateOnAxis(Ic,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yr.copy(e):Yr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(nr,Yr,this.up):di.lookAt(Yr,nr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(di),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lc),bs.child=e,this.dispatchEvent(bs),bs.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wh),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lc),bs.child=e,this.dispatchEvent(bs),bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,e,Vh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,Gh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let u=l.shapes;if(Array.isArray(u))for(let h=0,p=u.length;h<p;h++){let d=u[h];r(e.shapes,d)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let u=0,h=this.material.length;u<h;u++)l.push(r(e.materials,this.material[u]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let u=this.animations[l];s.animations.push(r(e.animations,u))}}if(t){let l=a(e.geometries),u=a(e.materials),h=a(e.textures),p=a(e.images),d=a(e.shapes),o=a(e.skeletons),x=a(e.animations),_=a(e.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),d.length>0&&(n.shapes=d),o.length>0&&(n.skeletons=o),x.length>0&&(n.animations=x),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(l){let u=[];for(let h in l){let p=l[h];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ei('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rl=e}};Nn.DEFAULT_UP=new ie(0,1,0);var qn=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qh={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ie,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ie),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ie,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ie,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let y of e.hand.values()){let v=t.getJointPose(y,n),f=this._getHandJoint(h,y);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let p=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],o=p.position.distanceTo(d.position),x=.02,_=.005;h.inputState.pinching&&o>x+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&o<=x-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(qh)))}return l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function al(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=Dh(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=al(a,r,e+1/3),this.g=al(a,r,e),this.b=al(a,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=Cu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return gt.workingToColorSpace(pn.copy(this),e),Math.round(vt(pn.r*255,0,255))*65536+Math.round(vt(pn.g*255,0,255))*256+Math.round(vt(pn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),u,h,p=(l+a)/2;if(l===a)u=0,h=0;else{let d=a-l;switch(h=p<=.5?d/(a+l):d/(2-a-l),a){case n:u=(s-r)/d+(s<r?6:0);break;case s:u=(r-n)/d+2;break;case r:u=(n-s)/d+4;break}u/=6}return e.h=u,e.s=h,e.l=p,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Jt){gt.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Ji),Vn.s===0&&(Vn.h=Ji.h),Ji.s===0&&(Ji.h=Vn.h);let n=Qo(Vn.h,Ji.h,t),s=Qo(Vn.s,Ji.s,t),r=Qo(Vn.l,Ji.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new ot;ot.NAMES=Cu;var Xn=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gn=new ie,fi=new ie,ol=new ie,pi=new ie,Ts=new ie,Es=new ie,Dc=new ie,ll=new ie,cl=new ie,ul=new ie,hl=new Dt,dl=new Dt,fl=new Dt,dr=class i{constructor(e=new ie,t=new ie,n=new ie){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Gn.subVectors(s,t),fi.subVectors(n,t),ol.subVectors(e,t);let a=Gn.dot(Gn),l=Gn.dot(fi),u=Gn.dot(ol),h=fi.dot(fi),p=fi.dot(ol),d=a*h-l*l;if(d===0)return r.set(0,0,0),null;let o=1/d,x=(h*u-l*p)*o,_=(a*p-l*u)*o;return r.set(1-x-_,_,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,n,s,r,a,l,u){return this.getBarycoord(e,t,n,s,pi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,pi.x),u.addScaledVector(a,pi.y),u.addScaledVector(l,pi.z),u)}static getInterpolatedAttribute(e,t,n,s,r,a){return hl.setScalar(0),dl.setScalar(0),fl.setScalar(0),hl.fromBufferAttribute(e,t),dl.fromBufferAttribute(e,n),fl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hl,r.x),a.addScaledVector(dl,r.y),a.addScaledVector(fl,r.z),a}static isFrontFacing(e,t,n,s){return Gn.subVectors(n,t),fi.subVectors(e,t),Gn.cross(fi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Gn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Ts.subVectors(s,n),Es.subVectors(r,n),ll.subVectors(e,n);let u=Ts.dot(ll),h=Es.dot(ll);if(u<=0&&h<=0)return t.copy(n);cl.subVectors(e,s);let p=Ts.dot(cl),d=Es.dot(cl);if(p>=0&&d<=p)return t.copy(s);let o=u*d-p*h;if(o<=0&&u>=0&&p<=0&&u-p>0)return a=u/(u-p),t.copy(n).addScaledVector(Ts,a);ul.subVectors(e,r);let x=Ts.dot(ul),_=Es.dot(ul);if(_>=0&&x<=_)return t.copy(r);let y=x*h-u*_;if(y<=0&&h>=0&&_<=0)return l=h/(h-_),t.copy(n).addScaledVector(Es,l);let v=p*_-x*d;if(v<=0&&d-p>=0&&x-_>=0)return Dc.subVectors(r,s),l=(d-p)/(d-p+(x-_)),t.copy(s).addScaledVector(Dc,l);let f=1/(v+y+o);return a=y*f,l=o*f,t.copy(n).addScaledVector(Ts,a).addScaledVector(Es,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pi=class{constructor(e=new ie(1/0,1/0,1/0),t=new ie(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ir),Jr.subVectors(this.max,ir),ws.subVectors(e.a,ir),As.subVectors(e.b,ir),Rs.subVectors(e.c,ir),!pl(Xh,ws,As,Rs,Jr)))return!1;Ai.subVectors(As,ws),Ri.subVectors(Rs,As),$i.subVectors(ws,Rs);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-$i.z,$i.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,$i.z,0,-$i.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-$i.y,$i.x,0];return pl(t,ws,As,Rs,Jr)?($r.crossVectors(Ai,Ri),t=[$r.x,$r.y,$r.z],pl(t,ws,As,Rs,Jr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mi=[new ie,new ie,new ie,new ie,new ie,new ie,new ie,new ie],Wn=new ie,Zr=new Pi,ws=new ie,As=new ie,Rs=new ie,Ai=new ie,Ri=new ie,$i=new ie,ir=new ie,Jr=new ie,$r=new ie,Ki=new ie,Xh=[1,0,0,0,1,0,0,0,1];function pl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ki.fromArray(i,r);let l=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),u=e.dot(Ki),h=t.dot(Ki),p=n.dot(Ki);if(Math.max(-Math.max(u,h,p),Math.min(u,h,p))>l)return!1}return!0}var Zt=new ie,Kr=new ut,Yh=0,Lt=class extends ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tu,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=e!==void 0?jl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Kr.fromBufferAttribute(this,t),Kr.applyMatrix3(e),this.setXY(t,Kr.x,Kr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uh(e,this.array)}};var fr=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pr=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var bt=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Zh=new Pi,sr=new ie,ml=new ie,Ii=class{constructor(e=new ie,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);let t=sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(ml)),this.expandByPoint(sr.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jh=0,Ln=new it,gl=new Nn,Cs=new ie,En=new Pi,rr=new Pi,Kn=new ie,Qr=new ie,jr=new ie,Ht=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=Fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ph(e)?pr:fr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return gl.lookAt(e),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ie(-1/0,-1/0,-1/0),new ie(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Qr.addVectors(this.boundingBox.min,En.min),jr.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Qr),this.boundingBox.expandByPoint(jr)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ie,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];rr.setFromBufferAttribute(l),this.morphTargetsRelative?(Qr.addVectors(En.min,rr.min),jr.addVectors(En.max,rr.max),En.expandByPoint(Qr),En.expandByPoint(jr)):(En.expandByPoint(rr.min),En.expandByPoint(rr.max))}En.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Kn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Kn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],u=this.morphTargetsRelative;for(let h=0,p=l.count;h<p;h++)Kn.fromBufferAttribute(l,h),u&&(Cs.fromBufferAttribute(e,h),Kn.add(Cs)),s=Math.max(s,n.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],u=[],h=new Uint8Array(n.count);for(let L=0;L<n.count;L++)l[L]=new ie,u[L]=new ie;let p=new ie,d=new ie,o=new ie,x=new ut,_=new ut,y=new ut,v=new ie,f=new ie;function S(L,R,O){h[L]=h[R]=h[O]=1,p.fromBufferAttribute(n,L),d.fromBufferAttribute(n,R),o.fromBufferAttribute(n,O),x.fromBufferAttribute(r,L),_.fromBufferAttribute(r,R),y.fromBufferAttribute(r,O),d.sub(p),o.sub(p),_.sub(x),y.sub(x);let F=1/(_.x*y.y-y.x*_.y);isFinite(F)&&(v.copy(d).multiplyScalar(y.y).addScaledVector(o,-_.y).multiplyScalar(F),f.copy(o).multiplyScalar(_.x).addScaledVector(d,-y.x).multiplyScalar(F),l[L].add(v),l[R].add(v),l[O].add(v),u[L].add(f),u[R].add(f),u[O].add(f))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,R=A.length;L<R;++L){let O=A[L],F=O.start,C=O.count;for(let H=F,$=Math.min(e.count,F+C);H<$;H+=3)S(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let M=new ie,T=new ie,E=new ie,m=new ie;function w(L){E.fromBufferAttribute(s,L),m.copy(E);let R=l[L];M.copy(R),M.sub(E.multiplyScalar(E.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),T.crossVectors(m,R);let F=T.dot(u[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,F)}for(let L=0,R=n.count;L<R;++L)h[L]&&w(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let o=0,x=n.count;o<x;o++)n.setXYZ(o,0,0,0);let s=new ie,r=new ie,a=new ie,l=new ie,u=new ie,h=new ie,p=new ie,d=new ie;if(e)for(let o=0,x=e.count;o<x;o+=3){let _=e.getX(o+0),y=e.getX(o+1),v=e.getX(o+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,v),p.subVectors(a,r),d.subVectors(s,r),p.cross(d),l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,v),l.add(p),u.add(p),h.add(p),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(y,u.x,u.y,u.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let o=0,x=t.count;o<x;o+=3)s.fromBufferAttribute(t,o+0),r.fromBufferAttribute(t,o+1),a.fromBufferAttribute(t,o+2),p.subVectors(a,r),d.subVectors(s,r),p.cross(d),n.setXYZ(o+0,p.x,p.y,p.z),n.setXYZ(o+1,p.x,p.y,p.z),n.setXYZ(o+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kn.fromBufferAttribute(e,t),Kn.normalize(),e.setXYZ(t,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function e(l,u){let h=l.array,p=l.itemSize,d=l.normalized,o=new h.constructor(u.length*p),x=0,_=0;for(let y=0,v=u.length;y<v;y++){l.isInterleavedBufferAttribute?x=u[y]*l.data.stride+l.offset:x=u[y]*p;for(let f=0;f<p;f++)o[_++]=h[x++]}return new Lt(o,p,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let u=s[l],h=e(u,n);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let u=[],h=r[l];for(let p=0,d=h.length;p<d;p++){let o=h[p],x=e(o,n);u.push(x)}t.morphAttributes[l]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let h=n[u];e.data.attributes[u]=h.toJSON(e.data)}let s={},r=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],p=[];for(let d=0,o=h.length;d<o;d++){let x=h[d];p.push(x.toJSON(e.data))}p.length>0&&(s[u]=p,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let p=s[h];this.setAttribute(h,p.clone(t))}let r=e.morphAttributes;for(let h in r){let p=[],d=r[h];for(let o=0,x=d.length;o<x;o++)p.push(d[o].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,p=a.length;h<p;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vl=new ie,$h=new ie,Kh=new at,wn=class{constructor(e=new ie(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vl.subVectors(n,t).cross($h.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kh.getNormalMatrix(e),s=this.coplanarPoint(vl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qh=0,es=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Fr(),this.name="",this.type="Material",this.blending=bn,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Il,this.blendDst=Vs,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xa,this.stencilZFail=xa,this.stencilZPass=xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let u=r[l];delete u.metadata,a.push(u)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new wn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var gi=new ie,xl=new ie,ea=new ie,ta=new ie,mr=class{constructor(e=new ie,t=new ie(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xl.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),ta.copy(this.origin).sub(xl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ea),l=ta.dot(this.direction),u=-ta.dot(ea),h=ta.lengthSq(),p=Math.abs(1-a*a),d,o,x,_;if(p>0)if(d=a*u-l,o=a*l-u,_=r*p,d>=0)if(o>=-_)if(o<=_){let y=1/p;d*=y,o*=y,x=d*(d+a*o+2*l)+o*(a*d+o+2*u)+h}else o=r,d=Math.max(0,-(a*o+l)),x=-d*d+o*(o+2*u)+h;else o=-r,d=Math.max(0,-(a*o+l)),x=-d*d+o*(o+2*u)+h;else o<=-_?(d=Math.max(0,-(-a*r+l)),o=d>0?-r:Math.min(Math.max(-r,-u),r),x=-d*d+o*(o+2*u)+h):o<=_?(d=0,o=Math.min(Math.max(-r,-u),r),x=o*(o+2*u)+h):(d=Math.max(0,-(a*r+l)),o=d>0?r:Math.min(Math.max(-r,-u),r),x=-d*d+o*(o+2*u)+h);else o=a>0?-r:r,d=Math.max(0,-(a*o+l)),x=-d*d+o*(o+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(xl).addScaledVector(ea,o),x}intersectSphere(e,t){if(e.radius<0)return null;gi.subVectors(e.center,this.origin);let n=gi.dot(this.direction),s=gi.dot(gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,u=n+a;return u<0?null:l<0?this.at(u,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,u,h=1/this.direction.x,p=1/this.direction.y,d=1/this.direction.z,o=this.origin;return h>=0?(n=(e.min.x-o.x)*h,s=(e.max.x-o.x)*h):(n=(e.max.x-o.x)*h,s=(e.min.x-o.x)*h),p>=0?(r=(e.min.y-o.y)*p,a=(e.max.y-o.y)*p):(r=(e.max.y-o.y)*p,a=(e.min.y-o.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(e.min.z-o.z)*d,u=(e.max.z-o.z)*d):(l=(e.max.z-o.z)*d,u=(e.min.z-o.z)*d),n>u||l>s)||((l>n||n!==n)&&(n=l),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,u=l.x,h=l.y,p=l.z,d=e.x-a.x,o=e.y-a.y,x=e.z-a.z,_=t.x-a.x,y=t.y-a.y,v=t.z-a.z,f=n.x-a.x,S=n.y-a.y,A=n.z-a.z,M=Math.abs(u),T=Math.abs(h),E=Math.abs(p),m,w,L,R,O,F,C,H,$,re,z,J;if(M>=T&&M>=E?(L=u,F=d,$=_,J=f,u>=0?(m=h,w=p,R=o,O=x,C=y,H=v,re=S,z=A):(m=p,w=h,R=x,O=o,C=v,H=y,re=A,z=S)):T>=E?(L=h,F=o,$=y,J=S,h>=0?(m=p,w=u,R=x,O=d,C=v,H=_,re=A,z=f):(m=u,w=p,R=d,O=x,C=_,H=v,re=f,z=A)):(L=p,F=x,$=v,J=A,p>=0?(m=u,w=h,R=d,O=o,C=_,H=y,re=f,z=S):(m=h,w=u,R=o,O=d,C=y,H=_,re=S,z=f)),L===0)return null;let ee=m/L,oe=w/L,pe=1/L,ye=R-ee*F,ae=O-oe*F,q=C-ee*$,X=H-oe*$,K=re-ee*J,he=z-oe*J,D=K*X-he*q,Q=ye*he-ae*K,xe=q*ae-X*ye;if(s){if(D<0||Q<0||xe<0)return null}else if((D<0||Q<0||xe<0)&&(D>0||Q>0||xe>0))return null;let ve=D+Q+xe;if(ve===0)return null;let Pe=pe*(D*F+Q*$+xe*J);return(ve>0?Pe<0:Pe>0)?null:this.at(Pe/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nc=new it,Qi=new mr,na=new Ii,Uc=new ie,ia=new ie,sa=new ie,ra=new ie,Fc=new ie,Oc=new ie,Bc=new ie,aa=new ut,oa=new ut,la=new ut,_l=new Dt,ca=new Dt,zc=new ie,ua=new ie,ht=class extends Nn{constructor(e=new Ht,t=new ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let u=this.morphTargetInfluences;if(a&&u){ca.setScalar(0);for(let h=0,p=a.length;h<p;h++){let d=u[h];d!==0&&(_l.fromBufferAttribute(a[h],t),l?ca.addScaledVector(_l,d):ca.addScaledVector(_l.sub(n),d))}n.add(ca)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(na.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(na,Uc)===null||Qi.origin.distanceToSquared(Uc)>(e.far-e.near)**2))&&(Nc.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(Nc),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,u=r.attributes.position,h=r.attributes.uv,p=r.attributes.uv1,d=r.attributes.normal,o=r.groups,x=r.drawRange;if(l!==null)if(Array.isArray(a))for(let _=0,y=o.length;_<y;_++){let v=o[_],f=a[v.materialIndex],S=Math.max(v.start,x.start),A=Math.min(l.count,Math.min(v.start+v.count,x.start+x.count));for(let M=S,T=A;M<T;M+=3){let E=l.getX(M),m=l.getX(M+1),w=l.getX(M+2);s=ha(this,f,e,n,h,p,d,E,m,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),y=Math.min(l.count,x.start+x.count);for(let v=_,f=y;v<f;v+=3){let S=l.getX(v),A=l.getX(v+1),M=l.getX(v+2);s=ha(this,a,e,n,h,p,d,S,A,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(a))for(let _=0,y=o.length;_<y;_++){let v=o[_],f=a[v.materialIndex],S=Math.max(v.start,x.start),A=Math.min(u.count,Math.min(v.start+v.count,x.start+x.count));for(let M=S,T=A;M<T;M+=3){let E=M,m=M+1,w=M+2;s=ha(this,f,e,n,h,p,d,E,m,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let _=Math.max(0,x.start),y=Math.min(u.count,x.start+x.count);for(let v=_,f=y;v<f;v+=3){let S=v,A=v+1,M=v+2;s=ha(this,a,e,n,h,p,d,S,A,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function jh(i,e,t,n,s,r,a,l){let u;if(e.side===sn?u=n.intersectTriangle(a,r,s,!0,l):u=n.intersectTriangle(s,r,a,e.side===ii,l),u===null)return null;ua.copy(l),ua.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(ua);return h<t.near||h>t.far?null:{distance:h,point:ua.clone(),object:i}}function ha(i,e,t,n,s,r,a,l,u,h){i.getVertexAttribute("position",l,ia),i.getVertexAttribute("position",u,sa),i.getVertexAttribute("position",h,ra);let p=jh(i,e,t,n,ia,sa,ra,zc);if(p){let d=new ie;dr.getBarycoord(zc,ia,sa,ra,d),s&&(i.getVertexAttribute("uv",l,aa),i.getVertexAttribute("uv",u,oa),i.getVertexAttribute("uv",h,la),p.uv=new ut().addScaledVector(aa,d.x).addScaledVector(oa,d.y).addScaledVector(la,d.z)),r&&(i.getVertexAttribute("uv1",l,aa),i.getVertexAttribute("uv1",u,oa),i.getVertexAttribute("uv1",h,la),p.uv1=new ut().addScaledVector(aa,d.x).addScaledVector(oa,d.y).addScaledVector(la,d.z)),a&&(i.getVertexAttribute("normal",l,Fc),i.getVertexAttribute("normal",u,Oc),i.getVertexAttribute("normal",h,Bc),p.normal=new ie().addScaledVector(Fc,d.x).addScaledVector(Oc,d.y).addScaledVector(Bc,d.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let o={a:l,b:u,c:h,normal:new ie,materialIndex:0};dr.getNormal(ia,sa,ra,o.normal),p.face=o,p.barycoord=d}return p}var La=class extends ln{constructor(e=null,t=1,n=1,s,r,a,l,u,h=Vt,p=Vt,d,o){super(null,a,l,u,h,p,s,r,d,o),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ji=new Ii,ed=new ut(.5,.5),da=new ie,_i=class{constructor(e=new wn,t=new wn,n=new wn,s=new wn,r=new wn,a=new wn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],u=r[2],h=r[3],p=r[4],d=r[5],o=r[6],x=r[7],_=r[8],y=r[9],v=r[10],f=r[11],S=r[12],A=r[13],M=r[14],T=r[15];if(s[0].setComponents(h-a,x-p,f-_,T-S).normalize(),s[1].setComponents(h+a,x+p,f+_,T+S).normalize(),s[2].setComponents(h+l,x+d,f+y,T+A).normalize(),s[3].setComponents(h-l,x-d,f-y,T-A).normalize(),n)s[4].setComponents(u,o,v,M).normalize(),s[5].setComponents(h-u,x-o,f-v,T-M).normalize();else if(s[4].setComponents(h-u,x-o,f-v,T-M).normalize(),t===Dn)s[5].setComponents(h+u,x+o,f+v,T+M).normalize();else if(t===cr)s[5].setComponents(u,o,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);let t=ed.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(da.x=s.normal.x>0?e.max.x:e.min.x,da.y=s.normal.y>0?e.max.y:e.min.y,da.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kc=new it,Da=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];kc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _i),n[s].setFromProjectionMatrix(kc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _i),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var gr=class extends ln{constructor(e=[],t=yi,n,s,r,a,l,u,h,p){super(e,t,n,s,r,a,l,u,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Li=class extends ln{constructor(e,t,n,s,r,a,l,u,h){super(e,t,n,s,r,a,l,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yn=class extends ln{constructor(e,t,n=Cn,s,r,a,l=Vt,u=Vt,h,p=ti,d=1){if(p!==ti&&p!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let o={width:e,height:t,depth:d};super(o,s,r,a,l,u,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vr=class extends Yn{constructor(e,t=Cn,n=yi,s,r,a=Vt,l=Vt,u,h=ti){let p={width:e,height:e,depth:1},d=[p,p,p,p,p,p];super(e,e,t,n,s,r,a,l,u,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xr=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Di=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let u=[],h=[],p=[],d=[],o=0,x=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(p,3)),this.setAttribute("uv",new bt(d,2));function _(y,v,f,S,A,M,T,E,m,w,L){let R=M/m,O=T/w,F=M/2,C=T/2,H=E/2,$=m+1,re=w+1,z=0,J=0,ee=new ie;for(let oe=0;oe<re;oe++){let pe=oe*O-C;for(let ye=0;ye<$;ye++){let ae=ye*R-F;ee[y]=ae*S,ee[v]=pe*A,ee[f]=H,h.push(ee.x,ee.y,ee.z),ee[y]=0,ee[v]=0,ee[f]=E>0?1:-1,p.push(ee.x,ee.y,ee.z),d.push(ye/m),d.push(1-oe/w),z+=1}}for(let oe=0;oe<w;oe++)for(let pe=0;pe<m;pe++){let ye=o+pe+$*oe,ae=o+pe+$*(oe+1),q=o+(pe+1)+$*(oe+1),X=o+(pe+1)+$*oe;u.push(ye,ae,X),u.push(ae,q,X),J+=6}l.addGroup(x,J,L),x+=J,o+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},_r=class i extends Ht{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],u=[],h=[],p=t/2,d=Math.PI/2*e,o=t,x=2*d+o,_=n*2+r,y=s+1,v=new ie,f=new ie;for(let S=0;S<=_;S++){let A=0,M=0,T=0,E=0;if(S<=n){let L=S/n,R=L*Math.PI/2;M=-p-e*Math.cos(R),T=e*Math.sin(R),E=-e*Math.cos(R),A=L*d}else if(S<=n+r){let L=(S-n)/r;M=-p+L*t,T=e,E=0,A=d+L*o}else{let L=(S-n-r)/n,R=L*Math.PI/2;M=p+e*Math.sin(R),T=e*Math.cos(R),E=e*Math.sin(R),A=d+o+L*d}let m=Math.max(0,Math.min(1,A/x)),w=0;S===0?w=-.5/s:S===_&&(w=.5/s);for(let L=0;L<=s;L++){let R=L/s,O=R*Math.PI*2,F=Math.sin(O),C=Math.cos(O);f.x=-T*C,f.y=M,f.z=T*F,l.push(f.x,f.y,f.z),v.set(-T*C,E,T*F),v.normalize(),u.push(v.x,v.y,v.z),h.push(R+w,m)}if(S>0){let L=(S-1)*y;for(let R=0;R<s;R++){let O=L+R,F=L+R+1,C=S*y+R,H=S*y+R+1;a.push(O,F,C),a.push(F,H,C)}}}this.setIndex(a),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},yr=class i extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],u=[],h=new ie,p=new ut;a.push(0,0,0),l.push(0,0,1),u.push(.5,.5);for(let d=0,o=3;d<=t;d++,o+=3){let x=n+d/t*s;h.x=e*Math.cos(x),h.y=e*Math.sin(x),a.push(h.x,h.y,h.z),l.push(0,0,1),p.x=(a[o]/e+1)/2,p.y=(a[o+1]/e+1)/2,u.push(p.x,p.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ns=class i extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:u};let h=this;s=Math.floor(s),r=Math.floor(r);let p=[],d=[],o=[],x=[],_=0,y=[],v=n/2,f=0;S(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(p),this.setAttribute("position",new bt(d,3)),this.setAttribute("normal",new bt(o,3)),this.setAttribute("uv",new bt(x,2));function S(){let M=new ie,T=new ie,E=0,m=(t-e)/n;for(let w=0;w<=r;w++){let L=[],R=w/r,O=R*(t-e)+e;for(let F=0;F<=s;F++){let C=F/s,H=C*u+l,$=Math.sin(H),re=Math.cos(H);T.x=O*$,T.y=-R*n+v,T.z=O*re,d.push(T.x,T.y,T.z),M.set($,m,re).normalize(),o.push(M.x,M.y,M.z),x.push(C,1-R),L.push(_++)}y.push(L)}for(let w=0;w<s;w++)for(let L=0;L<r;L++){let R=y[L][w],O=y[L+1][w],F=y[L+1][w+1],C=y[L][w+1];(e>0||L!==0)&&(p.push(R,O,C),E+=3),(t>0||L!==r-1)&&(p.push(O,F,C),E+=3)}h.addGroup(f,E,0),f+=E}function A(M){let T=_,E=new ut,m=new ie,w=0,L=M===!0?e:t,R=M===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,v*R,0),o.push(0,R,0),x.push(.5,.5),_++;let O=_;for(let F=0;F<=s;F++){let H=F/s*u+l,$=Math.cos(H),re=Math.sin(H);m.x=L*re,m.y=v*R,m.z=L*$,d.push(m.x,m.y,m.z),o.push(0,R,0),E.x=$*.5+.5,E.y=re*.5*R+.5,x.push(E.x,E.y),_++}for(let F=0;F<s;F++){let C=T+F,H=O+F;M===!0?p.push(H,H+1,C):p.push(H+1,H,C),w+=3}h.addGroup(f,w,M===!0?1:2),f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Sn=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),u=Math.floor(s),h=l+1,p=u+1,d=e/l,o=t/u,x=[],_=[],y=[],v=[];for(let f=0;f<p;f++){let S=f*o-a;for(let A=0;A<h;A++){let M=A*d-r;_.push(M,-S,0),y.push(0,0,1),v.push(A/l),v.push(1-f/u)}}for(let f=0;f<u;f++)for(let S=0;S<l;S++){let A=S+h*f,M=S+h*(f+1),T=S+1+h*(f+1),E=S+1+h*f;x.push(A,M,E),x.push(M,T,E)}this.setIndex(x),this.setAttribute("position",new bt(_,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Mr=class i extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(a+l,Math.PI),h=0,p=[],d=new ie,o=new ie,x=[],_=[],y=[],v=[];for(let f=0;f<=n;f++){let S=[],A=f/n,M=a+A*l,T=e*Math.cos(M),E=Math.sqrt(e*e-T*T),m=0;f===0&&a===0?m=.5/t:f===n&&u===Math.PI&&(m=-.5/t);for(let w=0;w<=t;w++){let L=w/t,R=s+L*r;d.x=-E*Math.cos(R),d.y=T,d.z=E*Math.sin(R),_.push(d.x,d.y,d.z),o.copy(d).normalize(),y.push(o.x,o.y,o.z),v.push(L+m,1-A),S.push(h++)}p.push(S)}for(let f=0;f<n;f++)for(let S=0;S<t;S++){let A=p[f][S+1],M=p[f][S],T=p[f+1][S],E=p[f+1][S+1];(f!==0||a>0)&&x.push(A,M,E),(f!==n-1||u<Math.PI)&&x.push(M,T,E)}this.setIndex(x),this.setAttribute("position",new bt(_,3)),this.setAttribute("normal",new bt(y,3)),this.setAttribute("uv",new bt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hc(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hc(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=ls(i[t]);for(let s in n)e[s]=n[s]}return e}function Hc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function td(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ec(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Pu={clone:ls,merge:mn},nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nd,this.fragmentShader=id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=td(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new at().fromArray(s.value);break;case"m4":this.uniforms[n].value=new it().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Na=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ua=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fa=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oa=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ml,endingEnd:Ml}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],u=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Sl:r=e,l=2*t-n;break;case bl:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Sl:a=e,u=2*n-t;break;case bl:a=1,u=n+s[1]-s[0];break;default:a=e-1,u=t}let h=(n-t)*.5,p=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(u-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,p=this._offsetPrev,d=this._offsetNext,o=this._weightPrev,x=this._weightNext,_=(n-t)/(s-t),y=_*_,v=y*_,f=-o*v+2*o*y-o*_,S=(1+o)*v+(-1.5-2*o)*y+(-.5+o)*_+1,A=(-1-x)*v+(1.5+x)*y+.5*_,M=x*v-x*y;for(let T=0;T!==l;++T)r[T]=f*a[p+T]+S*a[h+T]+A*a[u+T]+M*a[d+T];return r}},Ba=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,p=(n-t)/(s-t),d=1-p;for(let o=0;o!==l;++o)r[o]=a[h+o]*d+a[u+o]*p;return r}},za=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ka=class extends Ni{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,p=this.inTangents,d=this.outTangents;if(!p||!d){let _=(n-t)/(s-t),y=1-_;for(let v=0;v!==l;++v)r[v]=a[h+v]*y+a[u+v]*_;return r}let o=l*2,x=e-1;for(let _=0;_!==l;++_){let y=a[h+_],v=a[u+_],f=x*o+_*2,S=d[f],A=d[f+1],M=e*o+_*2,T=p[M],E=p[M+1],m=rd(n,t,S,T,s);r[_]=Iu(m,y,A,E,v)}return r}};function Iu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function sd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function rd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Iu(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let u=sd(r,e,t,n,s);if(Math.abs(u)<1e-10)break;r=Math.max(0,Math.min(1,r-l/u))}return r}var An=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ps(t,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ps(e.times,Array),values:Ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),fa(e.settings)&&(n.settings={inTangents:Ps(e.settings.inTangents,Array),outTangents:Ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ka(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ar:t=this.InterpolantFactoryMethodDiscrete;break;case Aa:t=this.InterpolantFactoryMethodLinear;break;case va:t=this.InterpolantFactoryMethodSmooth;break;case yl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return va;case this.InterpolantFactoryMethodBezier:return yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;fa(this.settings)&&(Vc(this.settings.inTangents,e),Vc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;fa(this.settings)&&(Gc(this.settings.inTangents,e),Gc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let u=n[l];if(typeof u=="number"&&isNaN(u)){Qe("KeyframeTrack: Time is not a valid number.",this,l,u),e=!1;break}if(a!==null&&a>u){Qe("KeyframeTrack: Out of order keys.",this,l,u,a),e=!1;break}a=u}if(s!==void 0&&Lh(s))for(let l=0,u=s.length;l!==u;++l){let h=s[l];if(isNaN(h)){Qe("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===va,r=e.length-1,a=1;for(let l=1;l<r;++l){let u=!1,h=e[l],p=e[l+1];if(h!==p&&(l!==1||h!==e[0]))if(s)u=!0;else{let d=l*n,o=d-n,x=d+n;for(let _=0;_!==n;++_){let y=t[d+_];if(y!==t[o+_]||y!==t[x+_]){u=!0;break}}}if(u){if(l!==a){e[a]=e[l];let d=l*n,o=a*n;for(let x=0;x!==n;++x)t[o+x]=t[d+x]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,u=a*n,h=0;h!==n;++h)t[u+h]=t[l+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,fa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Vc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gc(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=Aa;var Ui=class extends An{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=ar;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="color";var Va=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="number";var Ga=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=(n-t)/(s-t),h=e*l;for(let p=h+l;h!==p;h+=4)Pt.slerpFlat(r,0,a,h-l,a,h,u);return r}},Sr=class extends An{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends An{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=ar;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Wa.prototype.ValueTypeName="vector";var qa=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,u,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){l++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,l),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,d){return h.push(p,d),this},this.removeHandler=function(p){let d=h.indexOf(p);return d!==-1&&h.splice(d,2),this},this.getHandler=function(p){for(let d=0,o=h.length;d<o;d+=2){let x=h[d],_=h[d+1];if(x.global&&(x.lastIndex=0),x.test(p))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lu=new qa,Xa=class{constructor(e){this.manager=e!==void 0?e:Lu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=new ie,ma=new Pt,Qn=new ie,is=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pa,ma,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pa,ma,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ci=new ie,Wc=new ut,qc=new ut,an=class extends is{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(Ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,Wc,qc),t.subVectors(qc,Wc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ko*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/u,t-=a.offsetY*n/h,s*=a.width/u,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ks=class extends is{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,u=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=p*this.view.offsetY,u=l-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Oi=class extends Ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Is=-90,Ls=1,Bi=class extends Nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Is,Ls,e,t);s.layers=this.layers,this.add(s);let r=new an(Is,Ls,e,t);r.layers=this.layers,this.add(r);let a=new an(Is,Ls,e,t);a.layers=this.layers,this.add(a);let l=new an(Is,Ls,e,t);l.layers=this.layers,this.add(l);let u=new an(Is,Ls,e,t);u.layers=this.layers,this.add(u);let h=new an(Is,Ls,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,u]=t;for(let h of t)this.remove(h);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,u,h,p]=this.children,d=e.getRenderTarget(),o=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(d,o,x),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ya=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var tc="\\[\\]\\.:\\/",ad=new RegExp("["+tc+"]","g"),nc="[^"+tc+"]",od="[^"+tc.replace("\\.","")+"]",ld=/((?:WC+[\/:])*)/.source.replace("WC",nc),cd=/(WCOD+)?/.source.replace("WCOD",od),ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc),hd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc),dd=new RegExp("^"+ld+cd+ud+hd+"$"),fd=["material","materials","bones","map"],ga=["__proto__","constructor","prototype"],Tl=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ad,"")}static parseTrackName(e){let t=dd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let u=n(l.children);if(u)return u}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ga.includes(n)||ga.includes(t.objectIndex)||ga.includes(s)||ga.includes(r)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===h){h=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Tl;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pg=new Float32Array(1);var Xc=new it,br=class{constructor(e,t,n=0,s=1/0){this.ray=new mr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(e,t=!0,n=[]){return El(e,this,n,t),n.sort(Yc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)El(e[s],this,n,t);return n.sort(Yc),n}};function Yc(i,e){return i.distance-e.distance}function El(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)El(r[a],e,t,!0)}}var wl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ic(i,e,t,n){let s=pd(n);switch(t){case Xl:return i*e;case Rr:return i*e/s.components*s.byteLength;case Qa:return i*e/s.components*s.byteLength;case ki:return i*e*2/s.components*s.byteLength;case ja:return i*e*2/s.components*s.byteLength;case Yl:return i*e*3/s.components*s.byteLength;case Zn:return i*e*4/s.components*s.byteLength;case eo:return i*e*4/s.components*s.byteLength;case Cr:case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ir:case Lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:case so:return Math.max(i,16)*Math.max(e,8)/4;case to:case io:return Math.max(i,8)*Math.max(e,8)/2;case ro:case ao:case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oo:case Dr:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _o:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wo:case Ao:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Co:case Po:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Nr:case Io:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pd(i){switch(i){case yn:case Vl:return{byteLength:1,components:1};case Gs:case Gl:case Pn:return{byteLength:2,components:1};case $a:case Ka:return{byteLength:2,components:4};case Cn:case Ja:case Fn:return{byteLength:4,components:1};case Wl:case ql:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function eh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function gd(i){let e=new WeakMap;function t(u,h){let p=u.array,d=u.usage,o=p.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,p,d),u.onUploadCallback();let _;if(p instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)_=i.HALF_FLOAT;else if(p instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)_=i.SHORT;else if(p instanceof Uint32Array)_=i.UNSIGNED_INT;else if(p instanceof Int32Array)_=i.INT;else if(p instanceof Int8Array)_=i.BYTE;else if(p instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:_,bytesPerElement:p.BYTES_PER_ELEMENT,version:u.version,size:o}}function n(u,h,p){let d=h.array,o=h.updateRanges;if(i.bindBuffer(p,u),o.length===0)i.bufferSubData(p,0,d);else{o.sort(s);let x=0;for(let _=1;_<o.length;_++){let y=o[x],v=o[_];v.start<=y.start+y.count+1?y.count=Math.max(y.count,v.start+v.count-y.start):(++x,o[x]=v)}o.length=x+1;for(let _=0,y=o.length;_<y;_++){let v=o[_];i.bufferSubData(p,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(u,h){return u.start-h.start}function r(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);let h=e.get(u);h&&(i.deleteBuffer(h.buffer),e.delete(u))}function l(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let d=e.get(u);(!d||d.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let p=e.get(u);if(p===void 0)e.set(u,t(u,h));else if(p.version<u.version){if(p.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,u,h),p.version=u.version}}return{get:r,remove:a,update:l}}var vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xd=`#ifdef USE_ALPHAHASH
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
#endif`,vf=`#if defined( RE_IndirectDiffuse )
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
#endif`,xf=`#if defined( RE_IndirectDiffuse )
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
#endif`,vp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xp=`uniform sampler2D t2D;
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
}`,lt={alphahash_fragment:vd,alphahash_pars_fragment:xd,alphamap_fragment:_d,alphamap_pars_fragment:yd,alphatest_fragment:Md,alphatest_pars_fragment:Sd,aomap_fragment:bd,aomap_pars_fragment:Td,batching_pars_vertex:Ed,batching_vertex:wd,begin_vertex:Ad,beginnormal_vertex:Rd,bsdfs:Cd,iridescence_fragment:Pd,bumpmap_pars_fragment:Id,clipping_planes_fragment:Ld,clipping_planes_pars_fragment:Dd,clipping_planes_pars_vertex:Nd,clipping_planes_vertex:Ud,color_fragment:Fd,color_pars_fragment:Od,color_pars_vertex:Bd,color_vertex:zd,common:kd,defaultnormal_vertex:Hd,displacementmap_pars_vertex:Vd,displacementmap_vertex:Gd,emissivemap_fragment:Wd,emissivemap_pars_fragment:qd,colorspace_fragment:Xd,colorspace_pars_fragment:Yd,envmap_fragment:Zd,envmap_common_pars_fragment:Jd,envmap_pars_fragment:$d,envmap_pars_vertex:Kd,envmap_physical_pars_fragment:cf,envmap_vertex:Qd,fog_vertex:jd,fog_pars_vertex:ef,fog_fragment:tf,fog_pars_fragment:nf,gradientmap_pars_fragment:sf,lightmap_pars_fragment:rf,lights_lambert_fragment:af,lights_lambert_pars_fragment:of,lights_pars_begin:lf,lights_toon_fragment:uf,lights_toon_pars_fragment:hf,lights_phong_fragment:df,lights_phong_pars_fragment:ff,lights_physical_fragment:pf,lights_physical_pars_fragment:mf,lights_fragment_begin:gf,lights_fragment_maps:vf,lights_fragment_end:xf,lightprobes_pars_fragment:_f,logdepthbuf_fragment:yf,logdepthbuf_pars_fragment:Mf,logdepthbuf_pars_vertex:Sf,logdepthbuf_vertex:bf,map_fragment:Tf,map_pars_fragment:Ef,map_particle_fragment:wf,map_particle_pars_fragment:Af,metalnessmap_fragment:Rf,metalnessmap_pars_fragment:Cf,morphinstance_vertex:Pf,morphcolor_vertex:If,morphnormal_vertex:Lf,morphtarget_pars_vertex:Df,morphtarget_vertex:Nf,normal_fragment_begin:Uf,normal_fragment_maps:Ff,normal_pars_fragment:Of,normal_pars_vertex:Bf,normal_vertex:zf,normalmap_pars_fragment:kf,clearcoat_normal_fragment_begin:Hf,clearcoat_normal_fragment_maps:Vf,clearcoat_pars_fragment:Gf,iridescence_pars_fragment:Wf,opaque_fragment:qf,packing:Xf,premultiplied_alpha_fragment:Yf,project_vertex:Zf,dithering_fragment:Jf,dithering_pars_fragment:$f,roughnessmap_fragment:Kf,roughnessmap_pars_fragment:Qf,shadowmap_pars_fragment:jf,shadowmap_pars_vertex:ep,shadowmap_vertex:tp,shadowmask_pars_fragment:np,skinbase_vertex:ip,skinning_pars_vertex:sp,skinning_vertex:rp,skinnormal_vertex:ap,specularmap_fragment:op,specularmap_pars_fragment:lp,tonemapping_fragment:cp,tonemapping_pars_fragment:up,transmission_fragment:hp,transmission_pars_fragment:dp,uv_pars_fragment:fp,uv_pars_vertex:pp,uv_vertex:mp,worldpos_vertex:gp,background_vert:vp,background_frag:xp,backgroundCube_vert:_p,backgroundCube_frag:yp,cube_vert:Mp,cube_frag:Sp,depth_vert:bp,depth_frag:Tp,distance_vert:Ep,distance_frag:wp,equirect_vert:Ap,equirect_frag:Rp,linedashed_vert:Cp,linedashed_frag:Pp,meshbasic_vert:Ip,meshbasic_frag:Lp,meshlambert_vert:Dp,meshlambert_frag:Np,meshmatcap_vert:Up,meshmatcap_frag:Fp,meshnormal_vert:Op,meshnormal_frag:Bp,meshphong_vert:zp,meshphong_frag:kp,meshphysical_vert:Hp,meshphysical_frag:Vp,meshtoon_vert:Gp,meshtoon_frag:Wp,points_vert:qp,points_frag:Xp,shadow_vert:Yp,shadow_frag:Zp,sprite_vert:Jp,sprite_frag:$p},cs=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:ss});r.uniforms.tEquirect.value=t;let a=new ht(s,r),l=t.minFilter;return t.minFilter===as&&(t.minFilter=on),new Bi(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Uo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Bi(1,10,null),this._boxMesh=new ht(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===yi||e.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Du(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Du(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fo(i,e,t){return new cs(i,{minFilter:as,generateMipmaps:e,type:Pn,colorSpace:or,depthBuffer:t})}function qs(i,e,t){return new jt({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:sn,blending:ss,depthTest:!1,depthWrite:!1})}function Du(i){return qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nu(i){return qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kp=256,Uu=256,Qp=512,ac=class{constructor(e){this._cubeMapGenerator=new Uo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Lo(6/r),16),Kp),l=Math.min(2*a,Uu),u=2/l,h=2/a,p=Math.max(Math.sqrt(Math.max(r*r-h*h/3-u*u/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Fo(a,!1,!1),n.texture.minFilter=on);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=jp());let o=this._blurMaterial.uniforms;return o.envMap.value=d.texture,o.falloff.value=-.5/(p*p),o.level.value=Math.log2(d.width/l),o.sourceSize.value=l,o.radius.value=a>16?Math.ceil(4*p/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===yi||e.mapping===zi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Lo(s),Uu),Qp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function jp(){return qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ue={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ai={basic:{uniforms:mn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:mn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:mn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:mn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:mn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new ot(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:mn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:mn([Ue.points,Ue.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:mn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:mn([Ue.common,Ue.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:mn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:mn([Ue.sprite,Ue.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:mn([Ue.common,Ue.displacementmap,{referencePosition:{value:new ie},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:mn([Ue.lights,Ue.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ai.physical={uniforms:mn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Do={r:0,b:0,g:0},em=new it,th=new at;th.set(-1,0,0,0,1,0,0,0,1);function tm(i,e,t,n,s,r){let a=new ot(0),l=s===!0?0:1,u,h,p=null,d=0,o=null,x=new WeakMap,_=null;function y(T){let E=T.isScene===!0?T.background:null;if(E&&E.isTexture){let m=E.mapping;(m===yi||m===zi||m===wr||m===Ar)&&T.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=v(T):E=e.get(E)}return E}function v(T){let E=T.background,m=x.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},x.set(T,m));let w=T.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==w){let L=E.image;if(!(L&&(E.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;_===null&&(_=new ac(i)),m.renderTarget=_.fromTexture(E,w,m.renderTarget),m.texture!==E&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),E.addEventListener("dispose",m.onTextureDispose),m.texture=E),m.version=E.pmremVersion,m.blurriness=w}return m.renderTarget.texture}function f(T){let E=!1,m=y(T);m===null?A(a,l):m&&m.isColor&&(A(m,1),E=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(T,E){let m=y(E);m&&m.isCubeTexture?(h===void 0&&(h=new ht(new Di(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:ls(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(em.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(th),h.material.toneMapped=gt.getTransfer(m.colorSpace)!==Ct,(p!==m||d!==m.version||o!==i.toneMapping)&&(h.material.needsUpdate=!0,p=m,d=m.version,o=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(u===void 0&&(u=new ht(new Sn(2,2),new jt({name:"BackgroundMaterial",uniforms:ls(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=m,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.toneMapped=gt.getTransfer(m.colorSpace)!==Ct,m.matrixAutoUpdate===!0&&m.updateMatrix(),u.material.uniforms.uvTransform.value.copy(m.matrix),(p!==m||d!==m.version||o!==i.toneMapping)&&(u.material.needsUpdate=!0,p=m,d=m.version,o=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null))}function A(T,E){T.getRGB(Do,ec(i)),t.buffers.color.setClear(Do.r,Do.g,Do.b,E,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),x=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(T,E=1){a.set(T),l=E,A(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,A(a,l)},render:f,addToRenderList:S,dispose:M}}function nm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=o(null),r=s,a=!1;function l(O,F,C,H,$){let re=!1,z=d(O,H,C,F);r!==z&&(r=z,h(r.object)),re=x(O,H,C,$),re&&_(O,H,C,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(re||a)&&(a=!1,M(O,F,C,H),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function u(){return i.createVertexArray()}function h(O){return i.bindVertexArray(O)}function p(O){return i.deleteVertexArray(O)}function d(O,F,C,H){let $=H.wireframe===!0,re=n[F.id];re===void 0&&(re={},n[F.id]=re);let z=O.isInstancedMesh===!0?O.id:0,J=re[z];J===void 0&&(J={},re[z]=J);let ee=J[C.id];ee===void 0&&(ee={},J[C.id]=ee);let oe=ee[$];return oe===void 0&&(oe=o(u()),ee[$]=oe),oe}function o(O){let F=[],C=[],H=[];for(let $=0;$<t;$++)F[$]=0,C[$]=0,H[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:C,attributeDivisors:H,object:O,attributes:{},index:null}}function x(O,F,C,H){let $=r.attributes,re=F.attributes,z=0,J=C.getAttributes();for(let ee in J)if(J[ee].location>=0){let pe=$[ee],ye=re[ee];if(ye===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(ye=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(ye=O.instanceColor)),pe===void 0||pe.attribute!==ye||ye&&pe.data!==ye.data)return!0;z++}return r.attributesNum!==z||r.index!==H}function _(O,F,C,H){let $={},re=F.attributes,z=0,J=C.getAttributes();for(let ee in J)if(J[ee].location>=0){let pe=re[ee];pe===void 0&&(ee==="instanceMatrix"&&O.instanceMatrix&&(pe=O.instanceMatrix),ee==="instanceColor"&&O.instanceColor&&(pe=O.instanceColor));let ye={};ye.attribute=pe,pe&&pe.data&&(ye.data=pe.data),$[ee]=ye,z++}r.attributes=$,r.attributesNum=z,r.index=H}function y(){let O=r.newAttributes;for(let F=0,C=O.length;F<C;F++)O[F]=0}function v(O){f(O,0)}function f(O,F){let C=r.newAttributes,H=r.enabledAttributes,$=r.attributeDivisors;C[O]=1,H[O]===0&&(i.enableVertexAttribArray(O),H[O]=1),$[O]!==F&&(i.vertexAttribDivisor(O,F),$[O]=F)}function S(){let O=r.newAttributes,F=r.enabledAttributes;for(let C=0,H=F.length;C<H;C++)F[C]!==O[C]&&(i.disableVertexAttribArray(C),F[C]=0)}function A(O,F,C,H,$,re,z){z===!0?i.vertexAttribIPointer(O,F,C,$,re):i.vertexAttribPointer(O,F,C,H,$,re)}function M(O,F,C,H){y();let $=H.attributes,re=C.getAttributes(),z=F.defaultAttributeValues;for(let J in re){let ee=re[J];if(ee.location>=0){let oe=$[J];if(oe===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(oe=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(oe=O.instanceColor)),oe!==void 0){let pe=oe.normalized,ye=oe.itemSize,ae=e.get(oe);if(ae===void 0)continue;let q=ae.buffer,X=ae.type,K=ae.bytesPerElement,he=X===i.INT||X===i.UNSIGNED_INT||oe.gpuType===Ja;if(oe.isInterleavedBufferAttribute){let D=oe.data,Q=D.isInterleavedBuffer===!0?D.stride:D.itemSize,xe=oe.offset;if(D.isInstancedInterleavedBuffer||D.isInstancedBufferAttribute){for(let ve=0;ve<ee.locationSize;ve++)f(ee.location+ve,D.meshPerAttribute);O.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let ve=0;ve<ee.locationSize;ve++)v(ee.location+ve);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ve=0;ve<ee.locationSize;ve++)A(ee.location+ve,ye/ee.locationSize,X,pe,Q*K,(xe+ye/ee.locationSize*ve)*K,he)}else{if(oe.isInstancedBufferAttribute){for(let D=0;D<ee.locationSize;D++)f(ee.location+D,oe.meshPerAttribute);O.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let D=0;D<ee.locationSize;D++)v(ee.location+D);i.bindBuffer(i.ARRAY_BUFFER,q);for(let D=0;D<ee.locationSize;D++)A(ee.location+D,ye/ee.locationSize,X,pe,ye*K,ye/ee.locationSize*D*K,he)}}else if(z!==void 0){let pe=z[J];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(ee.location,pe);break;case 3:i.vertexAttrib3fv(ee.location,pe);break;case 4:i.vertexAttrib4fv(ee.location,pe);break;default:i.vertexAttrib1fv(ee.location,pe)}}}}S()}function T(){L();for(let O in n){let F=n[O];for(let C in F){let H=F[C];for(let $ in H){let re=H[$];for(let z in re)p(re[z].object),delete re[z];delete H[$]}}delete n[O]}}function E(O){if(n[O.id]===void 0)return;let F=n[O.id];for(let C in F){let H=F[C];for(let $ in H){let re=H[$];for(let z in re)p(re[z].object),delete re[z];delete H[$]}}delete n[O.id]}function m(O){for(let F in n){let C=n[F];for(let H in C){let $=C[H];if($[O.id]===void 0)continue;let re=$[O.id];for(let z in re)p(re[z].object),delete re[z];delete $[O.id]}}}function w(O){for(let F in n){let C=n[F],H=O.isInstancedMesh===!0?O.id:0,$=C[H];if($!==void 0){for(let re in $){let z=$[re];for(let J in z)p(z[J].object),delete z[J];delete $[re]}delete C[H],Object.keys(C).length===0&&delete n[F]}}}function L(){R(),a=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:v,disableUnusedAttributes:S}}function im(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,p){p!==0&&(i.drawArraysInstanced(n,u,h,p),t.update(h,n,p))}function l(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,p);let o=0;for(let x=0;x<p;x++)o+=h[x];t.update(o,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function sm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Zn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(m){let w=m===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==yn&&m!==Fn&&!w&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",p=u(h);p!==h&&(nt("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),o=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:o,reversedDepthBuffer:d,maxTextures:x,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:S,maxVaryings:A,maxFragmentUniforms:M,maxSamples:T,samples:E}}function rm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new wn,l=new at,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(d,o){let x=d.length!==0||o||n!==0||s;return s=o,n=d.length,x},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,o){t=p(d,o,0)},this.setState=function(d,o,x){let _=d.clippingPlanes,y=d.clipIntersection,v=d.clipShadows,f=i.get(d);if(!s||_===null||_.length===0||r&&!v)r?p(null):h();else{let S=r?0:n,A=S*4,M=f.clippingState||null;u.value=M,M=p(_,o,A,x);for(let T=0;T!==A;++T)M[T]=t[T];f.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(d,o,x,_){let y=d!==null?d.length:0,v=null;if(y!==0){if(v=u.value,_!==!0||v===null){let f=x+y*4,S=o.matrixWorldInverse;l.getNormalMatrix(S),(v===null||v.length<f)&&(v=new Float32Array(f));for(let A=0,M=x;A!==y;++A,M+=4)a.copy(d[A]).applyMatrix4(S,l),a.normal.toArray(v,M),v[M+3]=a.constant}u.value=v,u.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}var Fu=256,am=3,om=20,nh=256,ih=16,lm=3,cm=new ie,um=new ot,Oo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=cm}=r,u=this._renderer;this._setSize(a);let h=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);let d=u.autoClear,o=u.autoClearColor,x=u.autoClearDepth,_=u.autoClearStencil,y=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,y===null&&(e.background=u.getClearColor(um));let v=new Bi(n,s,p);return v.position.copy(l),v.update(u,e),u.autoClear=d,u.autoClearColor=o,u.autoClearDepth=x,u.autoClearStencil=_,e.background=y,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fu,Lo(e))}_fromTexture(e,t){e.mapping===yi||e.mapping===zi?this._setSize(e.image.length===0?Fu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fo(e,!1,!1),n=Math.log2(e)-am;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hm(),this._integrationMaterial=dm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ih);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-lm)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let u=l>0?Math.log2(t)+.5*Math.log2(6/(nh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=u,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function hm(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function dm(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ih}},`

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
	`)}function fm(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function pm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(o,x=!1){return o==null?null:x?a(o):r(o)}function r(o){if(o&&o.isTexture){let x=o.mapping;if(x===wr||x===Ar)if(e.has(o)){let _=e.get(o).texture;return l(_,o.mapping)}else{let _=o.image;if(_&&_.height>0){let y=new cs(_.height);return y.fromEquirectangularTexture(i,o),e.set(o,y),o.addEventListener("dispose",h),l(y.texture,o.mapping)}else return null}}return o}function a(o){if(o&&o.isTexture&&o.isPMREMTexture!==!0){let x=o.mapping,_=x===wr||x===Ar,y=x===yi||x===zi;if(_||y){let v=t.get(o),f=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return n===null&&(n=new Oo(i)),v=_?n.fromEquirectangular(o,v):n.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,t.set(o,v),v.texture;if(v!==void 0)return v.texture;{let S=o.image;return _&&S&&S.height>0||y&&S&&u(S)?(n===null&&(n=new Oo(i)),v=_?n.fromEquirectangular(o):n.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,t.set(o,v),o.addEventListener("dispose",p),v.texture):null}}}return o}function l(o,x){return x===wr?o.mapping=yi:x===Ar&&(o.mapping=zi),o}function u(o){let x=0,_=6;for(let y=0;y<_;y++)o[y]!==void 0&&x++;return x===_}function h(o){let x=o.target;x.removeEventListener("dispose",h);let _=e.get(x);_!==void 0&&(e.delete(x),_.dispose())}function p(o){let x=o.target;x.removeEventListener("dispose",p);let _=t.get(x);_!==void 0&&(t.delete(x),_.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function mm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ei("WebGLRenderer: "+n+" extension not supported."),s}}}function gm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function l(_){u(_.target)}function u(_){_.index!==null&&e.remove(_.index);for(let v in _.attributes)e.remove(_.attributes[v]);_.removeEventListener("dispose",l),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(e.remove(y),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function h(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function p(_){let y=_.attributes;for(let v in y)e.update(y[v],i.ARRAY_BUFFER)}function d(_){let y=_.index,v=_.attributes.position,f=0;if(v===void 0)return;let S=y!==null?y.count:v.count-1,A=v.count>=65535?pr:fr,M=new A(Math.ceil(S/3)*6,1),T=M.array;if(y!==null){let m=y.array;f=y.version;for(let w=0,L=0;w<S;w+=3){let R=m[w+0],O=m[w+1],F=m[w+2];T[L++]=R,T[L++]=O,T[L++]=O,T[L++]=F,T[L++]=F,T[L++]=R}}else{f=v.version;for(let m=0,w=0;m<S;m+=3){let L=m+0,R=m+1,O=m+2;T[w++]=L,T[w++]=R,T[w++]=R,T[w++]=O,T[w++]=O,T[w++]=L}}M.version=f;let E=r.get(_);E&&e.remove(E),r.set(_,M)}function o(_){let y=r.get(_);if(y){let v=_.index;v!==null&&y.version<v.version&&d(_)}else d(_);return r.get(_)}function x(){for(let _ in s){let y=s[_].deref();y!==void 0&&u(y)}}return{get:h,update:p,getWireframeAttribute:o,dispose:x}}function vm(i,e,t){let n;function s(d){n=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function u(d,o){i.drawElements(n,o,r,d*a),t.update(o,n,1)}function h(d,o,x){x!==0&&(i.drawElementsInstanced(n,o,r,d*a,x),t.update(o,n,x))}function p(d,o,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,d,0,x);let y=0;for(let v=0;v<x;v++)y+=o[v];t.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=p}function xm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _m(i,e,t){let n=new WeakMap,s=new Dt;function r(a,l,u){let h=a.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=p!==void 0?p.length:0,o=n.get(l);if(o===void 0||o.count!==d){let L=function(){m.dispose(),n.delete(l),l.removeEventListener("dispose",L)};o!==void 0&&o.texture.dispose();let x=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],S=l.morphAttributes.color||[],A=0;x===!0&&(A=1),_===!0&&(A=2),y===!0&&(A=3);let M=l.attributes.position.count*A,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*T*4*d),m=new hr(E,M,T,d);m.type=Fn,m.needsUpdate=!0;let w=A*4;for(let R=0;R<d;R++){let O=v[R],F=f[R],C=S[R],H=M*T*4*R;for(let $=0;$<O.count;$++){let re=$*w;x===!0&&(s.fromBufferAttribute(O,$),E[H+re+0]=s.x,E[H+re+1]=s.y,E[H+re+2]=s.z,E[H+re+3]=0),_===!0&&(s.fromBufferAttribute(F,$),E[H+re+4]=s.x,E[H+re+5]=s.y,E[H+re+6]=s.z,E[H+re+7]=0),y===!0&&(s.fromBufferAttribute(C,$),E[H+re+8]=s.x,E[H+re+9]=s.y,E[H+re+10]=s.z,E[H+re+11]=C.itemSize===4?s.w:1)}}o={count:d,texture:m,size:new ut(M,T)},n.set(l,o),l.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let y=0;y<h.length;y++)x+=h[y];let _=l.morphTargetsRelative?1:1-x;u.getUniforms().setValue(i,"morphTargetBaseInfluence",_),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",o.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",o.size)}return{update:r}}function ym(i,e,t,n,s){let r=new WeakMap;function a(h){let p=s.render.frame,d=h.geometry,o=e.get(h,d);if(r.get(o)!==p&&(e.update(o),r.set(o,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),r.get(h)!==p&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,p))),h.isSkinnedMesh){let x=h.skeleton;r.get(x)!==p&&(x.update(),r.set(x,p))}return o}function l(){r=new WeakMap}function u(h){let p=h.target;p.removeEventListener("dispose",u),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:a,dispose:l}}var Mm={[Dl]:"LINEAR_TONE_MAPPING",[Nl]:"REINHARD_TONE_MAPPING",[Ul]:"CINEON_TONE_MAPPING",[Fl]:"ACES_FILMIC_TONE_MAPPING",[Bl]:"AGX_TONE_MAPPING",[zl]:"NEUTRAL_TONE_MAPPING",[Ol]:"CUSTOM_TONE_MAPPING"};function Sm(i,e,t,n,s,r){let a=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,h=null,p=new Ht;p.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new bt([0,2,0,0,2,0],2));let d=new Na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),o=new ht(p,d),x=new ks(-1,1,1,-1,0,1),_=null,y=null,v=!1,f,S=null,A=[],M=!1,T=performance.now();this.setSize=function(E,m){a.setSize(E,m),l!==null&&l.setSize(E,m),u!==null&&u.setSize(E,m);for(let w=0;w<A.length;w++){let L=A[w];L.setSize&&L.setSize(E,m)}},this.setEffects=function(E){A=E,M=A.length>0&&A[0].isRenderPass===!0;let m=a.width,w=a.height;A.length>0&&l===null&&(l=new cn(m,w,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),u=new cn(m,w,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&A.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&h===null&&(h=new Yn(m,w),r===!0&&(h.format=si,h.type=os)),a.dispose(),a.depthTexture=L?h:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<A.length;R++){let O=A[R];O.setSize&&O.setSize(m,w),L&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(h)}},this.begin=function(E,m){if(v||E.toneMapping===Un&&A.length===0)return!1;if(S=m,m!==null){let w=m.width,L=m.height;(a.width!==w||a.height!==L)&&this.setSize(w,L)}return M===!1&&E.setRenderTarget(a),f=E.toneMapping,E.toneMapping=Un,!0},this.hasRenderPass=function(){return M},this.end=function(E){E.toneMapping=f,v=!0;let m=performance.now(),w=(m-T)/1e3;T=m;let L=a,R=l;for(let O=0;O<A.length;O++){let F=A[O];F.enabled!==!1&&(F.render(E,R,L,w),F.needsSwap!==!1&&(L=R,R=R===l?u:l))}if(_!==E.outputColorSpace||y!==E.toneMapping){_=E.outputColorSpace,y=E.toneMapping,d.defines={},gt.getTransfer(_)===Ct&&(d.defines.SRGB_TRANSFER="");let O=Mm[y];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,E.setRenderTarget(S),E.render(o,x),S=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h!==null&&h.dispose(),p.dispose(),d.dispose()}}var sh=new ln,rh=new Yn(1,1),ah=new vr(1),oh=new hr,lh=new Ia,ch=new gr,Ou=[],Bu=[],zu=new Float32Array(16),ku=new Float32Array(9),Hu=new Float32Array(4);function Xs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ou[s];if(r===void 0&&(r=new Float32Array(s),Ou[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zo(i,e){let t=Bu[e];t===void 0&&(t=new Int32Array(e),Bu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function Am(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Hu.set(n),i.uniformMatrix2fv(this.addr,!1,Hu),tn(t,n)}}function Rm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;ku.set(n),i.uniformMatrix3fv(this.addr,!1,ku),tn(t,n)}}function Cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;zu.set(n),i.uniformMatrix4fv(this.addr,!1,zu),tn(t,n)}}function Pm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function Nm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function ko(i){return i.version===0&&(i.compareFunction=$l,i.needsUpdate=!0),i}function Bm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ko(rh):r=sh,t.setTexture2D(e||r,s)}function zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||lh,s)}function km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ko(ah):r=ch,t.setTextureCube(e||r,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||oh,s)}function Vm(i){switch(i){case 5126:return bm;case 35664:return Tm;case 35665:return Em;case 35666:return wm;case 35674:return Am;case 35675:return Rm;case 35676:return Cm;case 5124:case 35670:return Pm;case 35667:case 35671:return Im;case 35668:case 35672:return Lm;case 35669:case 35673:return Dm;case 5125:return Nm;case 36294:return Um;case 36295:return Fm;case 36296:return Om;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Hm}}function Gm(i,e){i.uniform1fv(this.addr,e)}function Wm(i,e){let t=Xs(e,this.size,2);i.uniform2fv(this.addr,t)}function qm(i,e){let t=Xs(e,this.size,3);i.uniform3fv(this.addr,t)}function Xm(i,e){let t=Xs(e,this.size,4);i.uniform4fv(this.addr,t)}function Ym(i,e){let t=Xs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zm(i,e){let t=Xs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jm(i,e){let t=Xs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $m(i,e){i.uniform1iv(this.addr,e)}function Km(i,e){i.uniform2iv(this.addr,e)}function Qm(i,e){i.uniform3iv(this.addr,e)}function jm(i,e){i.uniform4iv(this.addr,e)}function e0(i,e){i.uniform1uiv(this.addr,e)}function t0(i,e){i.uniform2uiv(this.addr,e)}function n0(i,e){i.uniform3uiv(this.addr,e)}function i0(i,e){i.uniform4uiv(this.addr,e)}function s0(i,e,t){let n=this.cache,s=e.length,r=zo(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ko(rh):a=sh;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function r0(i,e,t){let n=this.cache,s=e.length,r=zo(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||lh,r[a])}function a0(i,e,t){let n=this.cache,s=e.length,r=zo(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ko(ah):a=ch;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function o0(i,e,t){let n=this.cache,s=e.length,r=zo(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||oh,r[a])}function l0(i){switch(i){case 5126:return Gm;case 35664:return Wm;case 35665:return qm;case 35666:return Xm;case 35674:return Ym;case 35675:return Zm;case 35676:return Jm;case 5124:case 35670:return $m;case 35667:case 35671:return Km;case 35668:case 35672:return Qm;case 35669:case 35673:return jm;case 5125:return e0;case 36294:return t0;case 36295:return n0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return s0;case 35679:case 36299:case 36307:return r0;case 35680:case 36300:case 36308:case 36293:return a0;case 36289:case 36303:case 36311:case 36292:return o0}}var oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vm(t.type)}},lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l0(t.type)}},cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},sc=/(\w+)(\])?(\[|\.)?/g;function Vu(i,e){i.seq.push(e),i.map[e.id]=e}function c0(i,e,t){let n=i.name,s=n.length;for(sc.lastIndex=0;;){let r=sc.exec(n),a=sc.lastIndex,l=r[1],u=r[2]==="]",h=r[3];if(u&&(l=l|0),h===void 0||h==="["&&a+2===s){Vu(t,h===void 0?new oc(l,i,e):new lc(l,i,e));break}else{let d=t.map[l];d===void 0&&(d=new cc(l),Vu(t,d)),t=d}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);c0(l,u,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],u=n[l.id];u.needsUpdate!==!1&&l.setValue(e,u.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Gu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var u0=37297,h0=0;function d0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Wu=new at;function f0(i){gt._getMatrix(Wu,gt.workingColorSpace,i);let e=`mat3( ${Wu.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case lr:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+d0(i.getShaderSource(e),l)}else return r}function p0(i,e){let t=f0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var m0={[Dl]:"Linear",[Nl]:"Reinhard",[Ul]:"Cineon",[Fl]:"ACESFilmic",[Bl]:"AgX",[zl]:"Neutral",[Ol]:"Custom"};function g0(i,e){let t=m0[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var No=new ie;function v0(){gt.getLuminanceCoefficients(No);let i=No.x.toFixed(4),e=No.y.toFixed(4),t=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function _0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function y0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function Br(i){return i!==""}function Xu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var M0=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(i){return i.replace(M0,S0)}function S0(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uc(t)}var b0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(i){return i.replace(b0,T0)}function T0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ju(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var E0={[Tr]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function w0(i){return E0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var A0={[zi]:"ENVMAP_MODE_REFRACTION"};function R0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":A0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var C0={[Ll]:"ENVMAP_BLENDING_MULTIPLY",[fu]:"ENVMAP_BLENDING_MIX",[pu]:"ENVMAP_BLENDING_ADD"};function P0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":C0[i.combine]||"ENVMAP_BLENDING_NONE"}function I0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,u=w0(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=R0(t),d=P0(t),o=x0(t),x=_0(r),_=s.createProgram(),y,v,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Br).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Br).join(`
`),v.length>0&&(v+=`
`)):(y=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),v=[Ju(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?lt.tonemapping_pars_fragment:"",t.toneMapping!==Un?g0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,p0("linearToOutputTexel",t.outputColorSpace),v0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Br).join(`
`)),a=uc(a),a=Xu(a,t),a=Yu(a,t),l=uc(l),l=Xu(l,t),l=Yu(l,t),a=Zu(a),l=Zu(l),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[o,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",t.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let S=f+y+a,A=f+v+l,M=Gu(s,s.VERTEX_SHADER,S),T=Gu(s,s.FRAGMENT_SHADER,A);s.attachShader(_,M),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function E(R){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(M)||"",C=s.getShaderInfoLog(T)||"",H=O.trim(),$=F.trim(),re=C.trim(),z=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,T);else{let ee=qu(s,M,"vertex"),oe=qu(s,T,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+ee+`
`+oe)}else H!==""?nt("WebGLProgram: Program Info Log:",H):($===""||re==="")&&(J=!1);J&&(R.diagnostics={runnable:z,programLog:H,vertexShader:{log:$,prefix:y},fragmentShader:{log:re,prefix:v}})}s.deleteShader(M),s.deleteShader(T),m=new Ws(s,_),w=y0(s,_)}let m;this.getUniforms=function(){return m===void 0&&E(this),m};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(_,u0)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=T,this}var L0=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dc(e),t.set(e,n)),n}},dc=class{constructor(e){this.id=L0++,this.code=e,this.usedTimes=0}};function D0(i){return i===ki||i===Dr||i===Nr}function N0(i,e,t,n,s,r){let a=new Bs,l=new hc,u=new Set,h=[],p=new Map,d=n.logarithmicDepthBuffer,o={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return u.add(m),m===0?"uv":`uv${m}`}function _(m,w,L,R,O,F){let C=R.fog,H=O.geometry,$=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,re=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=e.get(m.envMap||$,re),J=o[m.type],ee=n.precision;m.precision!==null&&(ee=n.getMaxPrecision(m.precision),ee!==m.precision&&nt("WebGLProgram.getParameters:",m.precision,"not supported, using",ee,"instead."));let oe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pe=oe!==void 0?oe.length:0,ye=0;H.morphAttributes.position!==void 0&&(ye=1),H.morphAttributes.normal!==void 0&&(ye=2),H.morphAttributes.color!==void 0&&(ye=3);let ae,q,X,K;if(J){let De=ai[J];ae=De.vertexShader,q=De.fragmentShader}else{ae=m.vertexShader,q=m.fragmentShader;let De=l.getVertexShaderStage(m),ct=l.getFragmentShaderStage(m);l.update(m,De,ct),X=De.id,K=ct.id}let he=i.getRenderTarget(),D=i.state.buffers.depth.getReversed(),Q=O.isInstancedMesh===!0,xe=O.isBatchedMesh===!0,ve=!!m.map,Pe=!!m.matcap,ue=!!z,Me=ue&&z.isPMREMTexture===!0,je=!!m.aoMap,Ze=!!m.lightMap,dt=!!m.bumpMap&&m.wireframe===!1,Oe=!!m.normalMap,ft=!!m.displacementMap,xt=!!m.emissiveMap,qe=!!m.metalnessMap,st=!!m.roughnessMap,yt=m.anisotropy>0,V=m.clearcoat>0,vn=m.diffuseRoughness>0,Rt=m.dispersion>0,wt=m.retroreflectivity>0,Ce=m.iridescence>0,Ot=m.sheen>0,We=m.transmission>0,$e=yt&&!!m.anisotropyMap,c=V&&!!m.clearcoatMap,g=V&&!!m.clearcoatNormalMap,I=V&&!!m.clearcoatRoughnessMap,j=vn&&!!m.diffuseRoughnessMap,te=Ce&&!!m.iridescenceMap,B=Ce&&!!m.iridescenceThicknessMap,N=Ot&&!!m.sheenColorMap,G=Ot&&!!m.sheenRoughnessMap,k=!!m.specularMap,le=!!m.specularColorMap,me=!!m.specularIntensityMap,P=We&&!!m.transmissionMap,ne=We&&!!m.thicknessMap,ce=!!m.gradientMap,_e=!!m.alphaMap,Se=m.alphaTest>0,Ee=!!m.alphaHash,ze=!!m.extensions,fe=Un;m.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(fe=i.toneMapping);let et=Me?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Be={shaderID:J,shaderType:m.type,shaderName:m.name,vertexShader:ae,fragmentShader:q,defines:m.defines,customVertexShaderID:X,customFragmentShaderID:K,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:ee,batching:xe,batchingColor:xe&&O._colorsTexture!==null,instancing:Q,instancingColor:Q&&O.instanceColor!==null,instancingMorph:Q&&O.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ve,matcap:Pe,envMap:ue,envMapMode:ue&&z.mapping,envMapPMREM:Me,envMapMaxLod:Me?et.length-1:null,envMapSize:Me?et[0].width:null,aoMap:je,lightMap:Ze,bumpMap:dt,normalMap:Oe,displacementMap:ft,emissiveMap:xt,normalMapObjectSpace:Oe&&m.normalMapType===vu,normalMapTangentSpace:Oe&&m.normalMapType===Zl,packedNormalMap:Oe&&m.normalMapType===Zl&&D0(m.normalMap.format),metalnessMap:qe,roughnessMap:st,anisotropy:yt,anisotropyMap:$e,clearcoat:V,clearcoatMap:c,clearcoatNormalMap:g,clearcoatRoughnessMap:I,diffuseRoughness:vn,diffuseRoughnessMap:j,dispersion:Rt,retroreflection:wt,iridescence:Ce,iridescenceMap:te,iridescenceThicknessMap:B,sheen:Ot,sheenColorMap:N,sheenRoughnessMap:G,specularMap:k,specularColorMap:le,specularIntensityMap:me,transmission:We,transmissionMap:P,thicknessMap:ne,gradientMap:ce,opaque:m.transparent===!1&&m.blending===bn&&m.alphaToCoverage===!1,alphaMap:_e,alphaTest:Se,alphaHash:Ee,combine:m.combine,mapUv:ve&&x(m.map.channel),aoMapUv:je&&x(m.aoMap.channel),lightMapUv:Ze&&x(m.lightMap.channel),bumpMapUv:dt&&x(m.bumpMap.channel),normalMapUv:Oe&&x(m.normalMap.channel),displacementMapUv:ft&&x(m.displacementMap.channel),emissiveMapUv:xt&&x(m.emissiveMap.channel),metalnessMapUv:qe&&x(m.metalnessMap.channel),roughnessMapUv:st&&x(m.roughnessMap.channel),anisotropyMapUv:$e&&x(m.anisotropyMap.channel),clearcoatMapUv:c&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:g&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&x(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&x(m.diffuseRoughnessMap.channel),iridescenceMapUv:te&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:B&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:N&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:G&&x(m.sheenRoughnessMap.channel),specularMapUv:k&&x(m.specularMap.channel),specularColorMapUv:le&&x(m.specularColorMap.channel),specularIntensityMapUv:me&&x(m.specularIntensityMap.channel),transmissionMapUv:P&&x(m.transmissionMap.channel),thicknessMapUv:ne&&x(m.thicknessMap.channel),alphaMapUv:_e&&x(m.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Oe||yt),vertexNormals:!!H.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!H.attributes.uv&&(ve||_e),fog:!!C,useFog:m.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||H.attributes.normal===void 0&&Oe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:D,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ye,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:fe,decodeVideoTexture:ve&&m.map.isVideoTexture===!0&&gt.getTransfer(m.map.colorSpace)===Ct,decodeVideoTextureEmissive:xt&&m.emissiveMap.isVideoTexture===!0&&gt.getTransfer(m.emissiveMap.colorSpace)===Ct,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Gt,flipSided:m.side===sn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ze&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&m.extensions.multiDraw===!0||xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Be.vertexUv1s=u.has(1),Be.vertexUv2s=u.has(2),Be.vertexUv3s=u.has(3),u.clear(),Be}function y(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let L in m.defines)w.push(L),w.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(v(w,m),f(w,m)),w.push(m.customProgramCacheKey),w.join()}function v(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function f(m,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let w=o[m.type],L;if(w){let R=ai[w];L=Pu.clone(R.uniforms)}else L=m.uniforms;return L}function A(m,w){let L=p.get(w);return L!==void 0?++L.usedTimes:(L=new I0(i,w,m,s),h.push(L),p.set(w,L)),L}function M(m){if(--m.usedTimes===0){let w=h.indexOf(m);h[w]=h[h.length-1],h.pop(),p.delete(m.cacheKey),m.destroy()}}function T(m){l.remove(m)}function E(){l.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:S,acquireProgram:A,releaseProgram:M,releaseShaderCache:T,programs:h,dispose:E}}function U0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,u){i.get(a)[l]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $u(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ku(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(o){let x=0;return o.isInstancedMesh&&(x+=2),o.isSkinnedMesh&&(x+=1),x}function l(o,x,_,y,v,f){let S=i[e];return S===void 0?(S={id:o.id,object:o,geometry:x,material:_,materialVariant:a(o),groupOrder:y,renderOrder:o.renderOrder,z:v,group:f},i[e]=S):(S.id=o.id,S.object=o,S.geometry=x,S.material=_,S.materialVariant=a(o),S.groupOrder=y,S.renderOrder=o.renderOrder,S.z=v,S.group=f),e++,S}function u(o,x,_,y,v,f,S){S.reversedDepth===!0&&(v=-v);let A=l(o,x,_,y,v,f);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):t.push(A)}function h(o,x,_,y,v,f){let S=l(o,x,_,y,v,f);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):t.unshift(S)}function p(o,x){t.length>1&&t.sort(o||F0),n.length>1&&n.sort(x||$u),s.length>1&&s.sort(x||$u)}function d(){for(let o=e,x=i.length;o<x;o++){let _=i[o];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:u,unshift:h,finish:d,sort:p}}function O0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ku,i.set(n,[a])):s>=r.length?(a=new Ku,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function B0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ie,color:new ot};break;case"SpotLight":t={position:new ie,direction:new ie,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ie,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ie,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new ie,halfWidth:new ie,halfHeight:new ie};break}return i[e.id]=t,t}}}function z0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var k0=0;function H0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function V0(i){let e=new B0,t=z0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ie,r=new it,a=new it;function l(h){let p=0,d=0,o=0,x=0,_=0,y=0,v=0,f=0,S=0,A=0,M=0,T=0,E=0,m=0,w=0,L=0;h.sort(H0);for(let O=0,F=h.length;O<F;O++){let C=h[O],H=C.color,$=C.intensity,re=C.distance,z=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ki?z=C.shadow.map.texture:z=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)p+=H.r*$,d+=H.g*$,o+=H.b*$;else if(C.isSunLight){let J=e.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ee=C.shadow,oe=t.get(C);oe.shadowIntensity=ee.intensity,oe.shadowBias=ee.bias,oe.shadowNormalBias=ee.normalBias,oe.shadowRadius=ee.radius,oe.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[_]=oe,n.sunShadowMap[_]=z;let pe=ee.getViewportCount();for(let ye=0;ye<pe;ye++)n.sunShadowMatrix[y+ye]=ee.getMatrix(ye),n.sunShadowCascade[y+ye]=ee._cascadeData[ye];y+=pe,_++}n.sun[x]=J,x++}else if(C.isDirectionalLight){let J=e.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ee=C.shadow,oe=t.get(C);oe.shadowIntensity=ee.intensity,oe.shadowBias=ee.bias,oe.shadowNormalBias=ee.normalBias,oe.shadowRadius=ee.radius,oe.shadowMapSize=ee.mapSize,n.directionalShadow[v]=oe,n.directionalShadowMap[v]=z,n.directionalShadowMatrix[v]=C.shadow.matrix,T++}n.directional[v]=J,v++}else if(C.isSpotLight){let J=e.get(C);J.position.setFromMatrixPosition(C.matrixWorld),J.color.copy(H).multiplyScalar($),J.distance=re,J.coneCos=Math.cos(C.angle),J.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),J.decay=C.decay,n.spot[S]=J;let ee=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,ee.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[S]=ee.matrix,C.castShadow){let oe=t.get(C);oe.shadowIntensity=ee.intensity,oe.shadowBias=ee.bias,oe.shadowNormalBias=ee.normalBias,oe.shadowRadius=ee.radius,oe.shadowMapSize=ee.mapSize,n.spotShadow[S]=oe,n.spotShadowMap[S]=z,m++}S++}else if(C.isRectAreaLight){let J=e.get(C);J.color.copy(H).multiplyScalar($),J.halfWidth.set(C.width*.5,0,0),J.halfHeight.set(0,C.height*.5,0),n.rectArea[A]=J,A++}else if(C.isPointLight){let J=e.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),J.distance=C.distance,J.decay=C.decay,C.castShadow){let ee=C.shadow,oe=t.get(C);oe.shadowIntensity=ee.intensity,oe.shadowBias=ee.bias,oe.shadowNormalBias=ee.normalBias,oe.shadowRadius=ee.radius,oe.shadowMapSize=ee.mapSize,oe.shadowCameraNear=ee.camera.near,oe.shadowCameraFar=ee.camera.far,n.pointShadow[f]=oe,n.pointShadowMap[f]=z,n.pointShadowMatrix[f]=C.shadow.matrix,E++}n.point[f]=J,f++}else if(C.isHemisphereLight){let J=e.get(C);J.skyColor.copy(C.color).multiplyScalar($),J.groundColor.copy(C.groundColor).multiplyScalar($),n.hemi[M]=J,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=d,n.ambient[2]=o;let R=n.hash;(R.sunLength!==x||R.directionalLength!==v||R.pointLength!==f||R.spotLength!==S||R.rectAreaLength!==A||R.hemiLength!==M||R.numSunShadows!==_||R.numDirectionalShadows!==T||R.numPointShadows!==E||R.numSpotShadows!==m||R.numSpotMaps!==w)&&(n.sun.length=x,n.directional.length=v,n.spot.length=S,n.rectArea.length=A,n.point.length=f,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,R.sunLength=x,R.directionalLength=v,R.pointLength=f,R.spotLength=S,R.rectAreaLength=A,R.hemiLength=M,R.numSunShadows=_,R.numDirectionalShadows=T,R.numPointShadows=E,R.numSpotShadows=m,R.numSpotMaps=w,n.version=k0++)}function u(h,p){let d=0,o=0,x=0,_=0,y=0,v=0,f=p.matrixWorldInverse;for(let S=0,A=h.length;S<A;S++){let M=h[S];if(M.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(f),d++}else if(M.isDirectionalLight){let T=n.directional[o];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),o++}else if(M.isSpotLight){let T=n.spot[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),_++}else if(M.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let T=n.point[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),x++}else if(M.isHemisphereLight){let T=n.hemi[v];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(f),v++}}}return{setup:l,setupView:u,state:n}}function Qu(i){let e=new V0(i),t=[],n=[],s=[];function r(d){p.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function l(d){n.push(d)}function u(){e.setup(t),s.sort((d,o)=>d.priority-o.priority||d.id-o.id)}function h(d){e.setupView(t,d)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:u,setupLightsView:h,pushLight:a,pushShadow:l}}function G0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Qu(i),e.set(s,[l])):r>=a.length?(l=new Qu(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var W0=`void main() {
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
}`,X0=[new ie(1,0,0),new ie(-1,0,0),new ie(0,1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1)],Y0=[new ie(0,-1,0),new ie(0,-1,0),new ie(0,0,1),new ie(0,0,-1),new ie(0,-1,0),new ie(0,-1,0)],ju=new it,Or=new ie,rc=new ie;function Z0(i,e,t){let n=new _i,s=new ut,r=new ut,a=new Dt,l=new Ua,u=new Fa,h={},p=t.maxTextureSize,d={[ii]:sn,[sn]:ii,[Gt]:Gt},o=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:W0,fragmentShader:q0}),x=o.clone();x.defines.HORIZONTAL_PASS=1;let _=new Ht;_.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ht(_,o),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let f=this.type;this.render=function(E,m,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===$c&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ss),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let C=f!==this.type;C&&m.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach($=>$.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,$=E.length;H<$;H++){let re=E[H],z=re.shadow;if(z===void 0){nt("WebGLShadowMap:",re,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();s.multiply(J),r.copy(z.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/J.y),s.y=r.y*J.y,z.mapSize.y=r.y));let ee=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=ee,z.map===null||C===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Hs){if(re.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new cn(s.x,s.y,{format:ki,type:Pn,minFilter:on,magFilter:on,generateMipmaps:!1}),z.map.texture.name=re.name+".shadowMap",z.map.depthTexture=new Yn(s.x,s.y,Fn),z.map.depthTexture.name=re.name+".shadowMapDepth",z.map.depthTexture.format=ti,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Vt,z.map.depthTexture.magFilter=Vt}else re.isPointLight?(z.map=new cs(s.x),z.map.depthTexture=new vr(s.x,Cn)):(z.map=new cn(s.x,s.y),z.map.depthTexture=new Yn(s.x,s.y,Cn)),z.map.depthTexture.name=re.name+".shadowMap",z.map.depthTexture.format=ti,this.type===Tr?(z.map.depthTexture.compareFunction=ee?Jl:Ur,z.map.depthTexture.minFilter=on,z.map.depthTexture.magFilter=on):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Vt,z.map.depthTexture.magFilter=Vt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let oe=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();re.isPointLight!==!0&&z.updateMatrices(re,w);let pe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:w.layers;for(let ye=0;ye<oe;ye++){let ae=z.getCamera(ye);if(re.isPointLight){let q=z.camera,X=z.matrix,K=re.distance||q.far;K!==q.far&&(q.far=K,q.updateProjectionMatrix()),Or.setFromMatrixPosition(re.matrixWorld),q.position.copy(Or),rc.copy(q.position),rc.add(X0[ye]),q.up.copy(Y0[ye]),q.lookAt(rc),q.updateMatrixWorld(),X.makeTranslation(-Or.x,-Or.y,-Or.z),ju.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ju,q.coordinateSystem,q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(z.map),i.clear());let q=z.getViewport(ye);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),F.viewport(a)}n=z.getFrustum(ye),M(m,w,ae,re,pe,this.type)}z.isPointLightShadow!==!0&&this.type===Hs&&S(z,w),z.needsUpdate=!1}f=this.type,v.needsUpdate=!1,i.setRenderTarget(L,R,O)};function S(E,m){let w=e.update(y);o.defines.VSM_SAMPLES!==E.blurSamples&&(o.defines.VSM_SAMPLES=E.blurSamples,x.defines.VSM_SAMPLES=E.blurSamples,o.needsUpdate=!0,x.needsUpdate=!0),E.mapPass===null?E.mapPass=new cn(s.x,s.y,{format:ki,type:Pn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),o.uniforms.shadow_pass.value=E.map.depthTexture,o.uniforms.resolution.value.set(E.map.width,E.map.height),o.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(m,null,w,o,y,null),x.uniforms.shadow_pass.value=E.mapPass.texture,x.uniforms.resolution.value.set(E.map.width,E.map.height),x.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(m,null,w,x,y,null)}function A(E,m,w,L){let R=null,O=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)R=O;else if(R=w.isPointLight===!0?u:l,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let F=R.uuid,C=m.uuid,H=h[F];H===void 0&&(H={},h[F]=H);let $=H[C];$===void 0&&($=R.clone(),H[C]=$,m.addEventListener("dispose",T)),R=$}if(R.visible=m.visible,R.wireframe=m.wireframe,L===Hs?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:d[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=w}return R}function M(E,m,w,L,R,O){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===Hs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let H=e.update(E),$=E.material;if(Array.isArray($)){let re=H.groups;for(let z=0,J=re.length;z<J;z++){let ee=re[z],oe=$[ee.materialIndex];if(oe&&oe.visible){let pe=A(E,oe,L,O);E.onBeforeShadow(i,E,m,w,H,pe,ee),i.renderBufferDirect(w,null,H,pe,E,ee),E.onAfterShadow(i,E,m,w,H,pe,ee)}}}else if($.visible){let re=A(E,$,L,O);E.onBeforeShadow(i,E,m,w,H,re,null),i.renderBufferDirect(w,null,H,re,E,null),E.onAfterShadow(i,E,m,w,H,re,null)}}let C=E.children;for(let H=0,$=C.length;H<$;H++)M(C[H],m,w,L,R,O)}function T(E){E.target.removeEventListener("dispose",T);for(let w in h){let L=h[w],R=E.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function J0(i,e){function t(){let P=!1,ne=new Dt,ce=null,_e=new Dt(0,0,0,0);return{setMask:function(Se){ce!==Se&&!P&&(i.colorMask(Se,Se,Se,Se),ce=Se)},setLocked:function(Se){P=Se},setClear:function(Se,Ee,ze,fe,et){et===!0&&(Se*=fe,Ee*=fe,ze*=fe),ne.set(Se,Ee,ze,fe),_e.equals(ne)===!1&&(i.clearColor(Se,Ee,ze,fe),_e.copy(ne))},reset:function(){P=!1,ce=null,_e.set(-1,0,0,0)}}}function n(){let P=!1,ne=!1,ce=null,_e=null,Se=null;return{setReversed:function(Ee){if(ne!==Ee){let ze=e.get("EXT_clip_control");Ee?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ne=Ee;let fe=Se;Se=null,this.setClear(fe)}},getReversed:function(){return ne},setTest:function(Ee){Ee?D(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(Ee){ce!==Ee&&!P&&(i.depthMask(Ee),ce=Ee)},setFunc:function(Ee){if(ne&&(Ee=Ru[Ee]),_e!==Ee){switch(Ee){case _a:i.depthFunc(i.NEVER);break;case ya:i.depthFunc(i.ALWAYS);break;case Ma:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case Sa:i.depthFunc(i.EQUAL);break;case ba:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Ee}},setLocked:function(Ee){P=Ee},setClear:function(Ee){Se!==Ee&&(Se=Ee,ne&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){P=!1,ce=null,_e=null,Se=null,ne=!1}}}function s(){let P=!1,ne=null,ce=null,_e=null,Se=null,Ee=null,ze=null,fe=null,et=null;return{setTest:function(Be){P||(Be?D(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(Be){ne!==Be&&!P&&(i.stencilMask(Be),ne=Be)},setFunc:function(Be,De,ct){(ce!==Be||_e!==De||Se!==ct)&&(i.stencilFunc(Be,De,ct),ce=Be,_e=De,Se=ct)},setOp:function(Be,De,ct){(Ee!==Be||ze!==De||fe!==ct)&&(i.stencilOp(Be,De,ct),Ee=Be,ze=De,fe=ct)},setLocked:function(Be){P=Be},setClear:function(Be){et!==Be&&(i.clearStencil(Be),et=Be)},reset:function(){P=!1,ne=null,ce=null,_e=null,Se=null,Ee=null,ze=null,fe=null,et=null}}}let r=new t,a=new n,l=new s,u={},h=new WeakMap,p={},d={},o={},x=new WeakMap,_=[],y=null,v=!1,f=null,S=null,A=null,M=null,T=null,E=null,m=null,w=new ot(0,0,0),L=0,R=!1,O=null,F=null,C=null,H=null,$=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(ee)[1]),z=J>=1):ee.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),z=J>=2);let oe=null,pe={},ye=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),q=new Dt().fromArray(ye),X=new Dt().fromArray(ae);function K(P,ne,ce,_e){let Se=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(P,Ee),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ce;ze++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(ne+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return Ee}let he={};he[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),D(i.DEPTH_TEST),a.setFunc(Ns),Oe(!1),ft(Al),D(i.CULL_FACE),Ze(ss);function D(P){p[P]!==!0&&(i.enable(P),p[P]=!0)}function Q(P){p[P]!==!1&&(i.disable(P),p[P]=!1)}function xe(P,ne){return P===i.FRAMEBUFFER?o[i.DRAW_FRAMEBUFFER]===ne&&o[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),o[i.DRAW_FRAMEBUFFER]=ne,o[i.READ_FRAMEBUFFER]=ne,!0):o[P]===ne?!1:(i.bindFramebuffer(P,ne),o[P]=ne,!0)}function ve(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),o[P]||null}function Pe(P,ne){let ce=_,_e=!1;if(P){ce=x.get(ne),ce===void 0&&(ce=[],x.set(ne,ce));let Se=P.textures;if(ce.length!==Se.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,ze=Se.length;Ee<ze;Ee++)ce[Ee]=i.COLOR_ATTACHMENT0+Ee;ce.length=Se.length,_e=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ce)}function ue(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let Me={[rs]:i.FUNC_ADD,[Kc]:i.FUNC_SUBTRACT,[Qc]:i.FUNC_REVERSE_SUBTRACT};Me[jc]=i.MIN,Me[eu]=i.MAX;let je={[tu]:i.ZERO,[Er]:i.ONE,[nu]:i.SRC_COLOR,[Il]:i.SRC_ALPHA,[lu]:i.SRC_ALPHA_SATURATE,[au]:i.DST_COLOR,[su]:i.DST_ALPHA,[iu]:i.ONE_MINUS_SRC_COLOR,[Vs]:i.ONE_MINUS_SRC_ALPHA,[ou]:i.ONE_MINUS_DST_COLOR,[ru]:i.ONE_MINUS_DST_ALPHA,[cu]:i.CONSTANT_COLOR,[uu]:i.ONE_MINUS_CONSTANT_COLOR,[hu]:i.CONSTANT_ALPHA,[du]:i.ONE_MINUS_CONSTANT_ALPHA};function Ze(P,ne,ce,_e,Se,Ee,ze,fe,et,Be){if(P===ss){v===!0&&(Q(i.BLEND),v=!1);return}if(v===!1&&(D(i.BLEND),v=!0),P!==Rn){if(P!==f||Be!==R){if((S!==rs||T!==rs)&&(i.blendEquation(i.FUNC_ADD),S=rs,T=rs),Be)switch(P){case bn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rl:i.blendFunc(i.ONE,i.ONE);break;case Cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",P);break}else switch(P){case bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cl:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pl:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",P);break}A=null,M=null,E=null,m=null,w.set(0,0,0),L=0,f=P,R=Be}return}Se=Se||ne,Ee=Ee||ce,ze=ze||_e,(ne!==S||Se!==T)&&(i.blendEquationSeparate(Me[ne],Me[Se]),S=ne,T=Se),(ce!==A||_e!==M||Ee!==E||ze!==m)&&(i.blendFuncSeparate(je[ce],je[_e],je[Ee],je[ze]),A=ce,M=_e,E=Ee,m=ze),(fe.equals(w)===!1||et!==L)&&(i.blendColor(fe.r,fe.g,fe.b,et),w.copy(fe),L=et),f=P,R=!1}function dt(P,ne){P.side===Gt?Q(i.CULL_FACE):D(i.CULL_FACE);let ce=P.side===sn;ne&&(ce=!ce),Oe(ce),P.blending===bn&&P.transparent===!1?Ze(ss):Ze(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let _e=P.stencilWrite;l.setTest(_e),_e&&(l.setMask(P.stencilWriteMask),l.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),l.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),qe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(P){O!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),O=P)}function ft(P){P!==Zc?(D(i.CULL_FACE),P!==F&&(P===Al?i.cullFace(i.BACK):P===Jc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),F=P}function xt(P){P!==C&&(z&&i.lineWidth(P),C=P)}function qe(P,ne,ce){P?(D(i.POLYGON_OFFSET_FILL),(H!==ne||$!==ce)&&(H=ne,$=ce,a.getReversed()&&(ne=-ne,ce=-ce),i.polygonOffset(ne,ce))):Q(i.POLYGON_OFFSET_FILL)}function st(P){P?D(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function yt(P){P===void 0&&(P=i.TEXTURE0+re-1),oe!==P&&(i.activeTexture(P),oe=P)}function V(P,ne,ce){ce===void 0&&(oe===null?ce=i.TEXTURE0+re-1:ce=oe);let _e=pe[ce];_e===void 0&&(_e={type:void 0,texture:void 0},pe[ce]=_e),(_e.type!==P||_e.texture!==ne)&&(oe!==ce&&(i.activeTexture(ce),oe=ce),i.bindTexture(P,ne||he[P]),_e.type=P,_e.texture=ne)}function vn(){let P=pe[oe];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Rt(){try{i.compressedTexImage2D(...arguments)}catch(P){Qe("WebGLState:",P)}}function wt(){try{i.compressedTexImage3D(...arguments)}catch(P){Qe("WebGLState:",P)}}function Ce(){try{i.texSubImage2D(...arguments)}catch(P){Qe("WebGLState:",P)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(P){Qe("WebGLState:",P)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Qe("WebGLState:",P)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Qe("WebGLState:",P)}}function c(){try{i.texStorage2D(...arguments)}catch(P){Qe("WebGLState:",P)}}function g(){try{i.texStorage3D(...arguments)}catch(P){Qe("WebGLState:",P)}}function I(){try{i.texImage2D(...arguments)}catch(P){Qe("WebGLState:",P)}}function j(){try{i.texImage3D(...arguments)}catch(P){Qe("WebGLState:",P)}}function te(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function B(P,ne){d[P]!==ne&&(i.pixelStorei(P,ne),d[P]=ne)}function N(P){q.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),q.copy(P))}function G(P){X.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),X.copy(P))}function k(P,ne){let ce=h.get(ne);ce===void 0&&(ce=new WeakMap,h.set(ne,ce));let _e=ce.get(P);_e===void 0&&(_e=i.getUniformBlockIndex(ne,P.name),i.uniformBlockBinding(ne,_e,_e),ce.set(P,_e))}function le(P,ne,ce){let Se=h.get(ne).get(P);u[Se]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,ce),u[Se]=ce)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},d={},oe=null,pe={},o={},u={},x=new WeakMap,_=[],y=null,v=!1,f=null,S=null,A=null,M=null,T=null,E=null,m=null,w=new ot(0,0,0),L=0,R=!1,O=null,F=null,C=null,H=null,$=null,q.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:D,disable:Q,bindFramebuffer:xe,getBoundFramebuffer:ve,drawBuffers:Pe,useProgram:ue,setBlending:Ze,setMaterial:dt,setFlipSided:Oe,setCullFace:ft,setLineWidth:xt,setPolygonOffset:qe,setScissorTest:st,activeTexture:yt,bindTexture:V,unbindTexture:vn,compressedTexImage2D:Rt,compressedTexImage3D:wt,texImage2D:I,texImage3D:j,pixelStorei:B,getParameter:te,updateUBOMapping:k,uniformBlockBinding:le,texStorage2D:c,texStorage3D:g,texSubImage2D:Ce,texSubImage3D:Ot,compressedTexSubImage2D:We,compressedTexSubImage3D:$e,scissor:N,viewport:G,reset:me}}function $0(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ut,p=new WeakMap,d=new Set,o,x=new WeakMap,_=new Set,y=new FinalizationRegistry(c=>_.delete(c)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(c,g){return v?new OffscreenCanvas(c,g):ur("canvas")}function S(c,g,I){let j=1,te=$e(c);if((te.width>I||te.height>I)&&(j=I/Math.max(te.width,te.height)),j<1)if(typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&c instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&c instanceof ImageBitmap||typeof VideoFrame<"u"&&c instanceof VideoFrame){let B=Math.floor(j*te.width),N=Math.floor(j*te.height);o===void 0&&(o=f(B,N));let G=g?f(B,N):o;return G.width=B,G.height=N,G.getContext("2d").drawImage(c,0,0,B,N),nt("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+B+"x"+N+")."),G}else return"data"in c&&nt("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),c;return c}function A(c){return c.type===Fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:c.generateMipmaps}function M(c){i.generateMipmap(c)}function T(c){return c.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:c.isWebGL3DRenderTarget?i.TEXTURE_3D:c.isWebGLArrayRenderTarget||c.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(c,g,I,j,te,B=!1){if(c!==null){if(i[c]!==void 0)return i[c];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+c+"'")}let N;j&&(N=e.get("EXT_texture_norm16"),N||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=g;if(g===i.RED&&(I===i.FLOAT&&(G=i.R32F),I===i.HALF_FLOAT&&(G=i.R16F),I===i.UNSIGNED_BYTE&&(G=i.R8),I===i.UNSIGNED_SHORT&&N&&(G=N.R16_EXT),I===i.SHORT&&N&&(G=N.R16_SNORM_EXT)),g===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(G=i.R8UI),I===i.UNSIGNED_SHORT&&(G=i.R16UI),I===i.UNSIGNED_INT&&(G=i.R32UI),I===i.BYTE&&(G=i.R8I),I===i.SHORT&&(G=i.R16I),I===i.INT&&(G=i.R32I)),g===i.RG&&(I===i.FLOAT&&(G=i.RG32F),I===i.HALF_FLOAT&&(G=i.RG16F),I===i.UNSIGNED_BYTE&&(G=i.RG8),I===i.UNSIGNED_SHORT&&N&&(G=N.RG16_EXT),I===i.SHORT&&N&&(G=N.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(G=i.RG8UI),I===i.UNSIGNED_SHORT&&(G=i.RG16UI),I===i.UNSIGNED_INT&&(G=i.RG32UI),I===i.BYTE&&(G=i.RG8I),I===i.SHORT&&(G=i.RG16I),I===i.INT&&(G=i.RG32I)),g===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(G=i.RGB8UI),I===i.UNSIGNED_SHORT&&(G=i.RGB16UI),I===i.UNSIGNED_INT&&(G=i.RGB32UI),I===i.BYTE&&(G=i.RGB8I),I===i.SHORT&&(G=i.RGB16I),I===i.INT&&(G=i.RGB32I)),g===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),I===i.UNSIGNED_INT&&(G=i.RGBA32UI),I===i.BYTE&&(G=i.RGBA8I),I===i.SHORT&&(G=i.RGBA16I),I===i.INT&&(G=i.RGBA32I)),g===i.RGB&&(I===i.UNSIGNED_SHORT&&N&&(G=N.RGB16_EXT),I===i.SHORT&&N&&(G=N.RGB16_SNORM_EXT),I===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),g===i.RGBA){let k=B?lr:gt.getTransfer(te);I===i.FLOAT&&(G=i.RGBA32F),I===i.HALF_FLOAT&&(G=i.RGBA16F),I===i.UNSIGNED_BYTE&&(G=k===Ct?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT&&N&&(G=N.RGBA16_EXT),I===i.SHORT&&N&&(G=N.RGBA16_SNORM_EXT),I===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function m(c,g){let I;return c?g===null||g===Cn||g===os?I=i.DEPTH24_STENCIL8:g===Fn?I=i.DEPTH32F_STENCIL8:g===Gs&&(I=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Cn||g===os?I=i.DEPTH_COMPONENT24:g===Fn?I=i.DEPTH_COMPONENT32F:g===Gs&&(I=i.DEPTH_COMPONENT16),I}function w(c,g){return A(c)===!0||c.isFramebufferTexture&&c.minFilter!==Vt&&c.minFilter!==on?Math.log2(Math.max(g.width,g.height))+1:c.mipmaps.length>0?c.mipmaps.length:c.isCompressedTexture&&Array.isArray(c.image)?g.mipmaps.length:1}function L(c){let g=new WeakRef(c);n.get(c).__ref=g,_.add(g),y.register(c,g,g)}function R(c){let g=n.get(c).__ref;g!==void 0&&(_.delete(g),y.unregister(g))}function O(c){C(c.target)}function F(c){H(c.target)}function C(c){c.removeEventListener("dispose",O),R(c),re(c),c.isVideoTexture&&p.delete(c),c.isHTMLTexture&&d.delete(c)}function H(c){c.removeEventListener("dispose",F),R(c),J(c)}function $(){for(let c of _){let g=c.deref();g!==void 0&&(g.isRenderTarget===!0?H(g):C(g))}_.clear(),d.clear()}function re(c){let g=n.get(c);if(g.__webglInit===void 0)return;let I=c.source,j=x.get(I);if(j){let te=j[g.__cacheKey];te.usedTimes--,te.usedTimes===0&&z(c),Object.keys(j).length===0&&x.delete(I)}n.remove(c)}function z(c){let g=n.get(c);i.deleteTexture(g.__webglTexture);let I=c.source,j=x.get(I);delete j[g.__cacheKey],a.memory.textures--}function J(c){let g=n.get(c);g.__depthDisposeCallback&&g.__depthDisposeCallback();let I=c.depthTexture;if(I&&I.renderTarget===c&&C(I),c.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(g.__webglFramebuffer[te]))for(let B=0;B<g.__webglFramebuffer[te].length;B++)i.deleteFramebuffer(g.__webglFramebuffer[te][B]);else i.deleteFramebuffer(g.__webglFramebuffer[te]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[te])}else{if(Array.isArray(g.__webglFramebuffer))for(let te=0;te<g.__webglFramebuffer.length;te++)i.deleteFramebuffer(g.__webglFramebuffer[te]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let te=0;te<g.__webglColorRenderbuffer.length;te++)g.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[te]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let j=c.textures;for(let te=0,B=j.length;te<B;te++){let N=n.get(j[te]);N.__webglTexture&&(i.deleteTexture(N.__webglTexture),a.memory.textures--),n.remove(j[te])}n.remove(c)}let ee=0;function oe(){ee=0}function pe(){return ee}function ye(c){ee=c}function ae(){let c=ee;return c>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(c+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,c}function q(c){let g=[];return g.push(c.wrapS),g.push(c.wrapT),g.push(c.wrapR||0),g.push(c.magFilter),g.push(c.minFilter),g.push(c.anisotropy),g.push(c.internalFormat),g.push(c.format),g.push(c.type),g.push(c.generateMipmaps),g.push(c.mipmapsAutoUpdate),g.push(c.premultiplyAlpha),g.push(c.flipY),g.push(c.unpackAlignment),g.push(c.colorSpace),g.join()}function X(c,g){let I=n.get(c);if(c.isVideoTexture&&Ot(c),c.isRenderTargetTexture===!1&&c.isExternalTexture!==!0&&c.version>0&&I.__version!==c.version){let j=c.image;if(j===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ze(I,c,g);return}}else c.isExternalTexture&&(I.__webglTexture=c.sourceTexture?c.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+g)}function K(c,g){let I=n.get(c);if(c.isRenderTargetTexture===!1&&c.version>0&&I.__version!==c.version){Ze(I,c,g);return}else c.isExternalTexture&&(I.__webglTexture=c.sourceTexture?c.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+g)}function he(c,g){let I=n.get(c);if(c.isRenderTargetTexture===!1&&c.version>0&&I.__version!==c.version){Ze(I,c,g);return}t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+g)}function D(c,g){let I=n.get(c);if(c.version>0&&I.__version!==c.version){dt(I,c,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+g)}let Q={[Us]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[wa]:i.MIRRORED_REPEAT},xe={[Vt]:i.NEAREST,[Za]:i.NEAREST_MIPMAP_NEAREST,[Hl]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[mu]:i.LINEAR_MIPMAP_NEAREST,[as]:i.LINEAR_MIPMAP_LINEAR},ve={[_u]:i.NEVER,[$l]:i.ALWAYS,[yu]:i.LESS,[Ur]:i.LEQUAL,[Mu]:i.EQUAL,[Jl]:i.GEQUAL,[Su]:i.GREATER,[bu]:i.NOTEQUAL};function Pe(c,g){let I=g.magFilter,j=g.minFilter;if(g.type===Fn&&g.format!==ti&&g.format!==si&&e.has("OES_texture_float_linear")===!1&&((I!==Vt||j!==Vt&&j!==Za)&&ei("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=Vt,j=j!==Vt&&j!==on&&g.mipmaps.length>0?Za:Vt),i.texParameteri(c,i.TEXTURE_WRAP_S,Q[g.wrapS]),i.texParameteri(c,i.TEXTURE_WRAP_T,Q[g.wrapT]),(c===i.TEXTURE_3D||c===i.TEXTURE_2D_ARRAY)&&i.texParameteri(c,i.TEXTURE_WRAP_R,Q[g.wrapR]),i.texParameteri(c,i.TEXTURE_MAG_FILTER,xe[I]),i.texParameteri(c,i.TEXTURE_MIN_FILTER,xe[j]),g.compareFunction&&(i.texParameteri(c,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(c,i.TEXTURE_COMPARE_FUNC,ve[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Vt||g.minFilter!==Hl&&g.minFilter!==as||g.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(c,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function ue(c,g){let I=!1;c.__webglInit===void 0&&(c.__webglInit=!0,g.addEventListener("dispose",O),L(g));let j=g.source,te=x.get(j);te===void 0&&(te={},x.set(j,te));let B=q(g);if(B!==c.__cacheKey){te[B]===void 0&&(te[B]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),te[B].usedTimes++;let N=te[c.__cacheKey];N!==void 0&&(te[c.__cacheKey].usedTimes--,N.usedTimes===0&&z(g)),c.__cacheKey=B,c.__webglTexture=te[B].texture}return I}function Me(c,g,I){return Math.floor(Math.floor(c/I)/g)}function je(c,g,I,j){let B=c.updateRanges;if(B.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,I,j,g.data);else{B.sort((me,P)=>me.start-P.start);let N=0;for(let me=1;me<B.length;me++){let P=B[N],ne=B[me],ce=P.start+P.count,_e=Me(ne.start,g.width,4),Se=Me(P.start,g.width,4);ne.start<=ce+1&&_e===Se&&Me(ne.start+ne.count-1,g.width,4)===_e?P.count=Math.max(P.count,ne.start+ne.count-P.start):(++N,B[N]=ne)}B.length=N+1;let G=t.getParameter(i.UNPACK_ROW_LENGTH),k=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let me=0,P=B.length;me<P;me++){let ne=B[me],ce=Math.floor(ne.start/4),_e=Math.ceil(ne.count/4),Se=ce%g.width,Ee=Math.floor(ce/g.width),ze=_e,fe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,Se,Ee,ze,fe,I,j,g.data)}c.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,G),t.pixelStorei(i.UNPACK_SKIP_PIXELS,k),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function Ze(c,g,I){let j=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(j=i.TEXTURE_3D);let te=ue(c,g),B=g.source;t.bindTexture(j,c.__webglTexture,i.TEXTURE0+I);let N=n.get(B);if(B.version!==N.__version||te===!0){if(t.activeTexture(i.TEXTURE0+I),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let fe=gt.getPrimaries(gt.workingColorSpace),et=g.colorSpace===Mi?null:gt.getPrimaries(g.colorSpace),Be=g.colorSpace===Mi||fe===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let k=S(g.image,!1,s.maxTextureSize);k=We(g,k);let le=r.convert(g.format,g.colorSpace),me=r.convert(g.type),P=E(g.internalFormat,le,me,g.normalized,g.colorSpace,g.isVideoTexture);Pe(j,g);let ne,ce=g.mipmaps,_e=g.isVideoTexture!==!0,Se=N.__version===void 0||te===!0,Ee=B.dataReady,ze=w(g,k);if(g.isDepthTexture)P=m(g.format===si,g.type),Se&&(_e?t.texStorage2D(i.TEXTURE_2D,1,P,k.width,k.height):t.texImage2D(i.TEXTURE_2D,0,P,k.width,k.height,0,le,me,null));else if(g.isDataTexture)if(ce.length>0){_e&&Se&&t.texStorage2D(i.TEXTURE_2D,ze,P,ce[0].width,ce[0].height);for(let fe=0,et=ce.length;fe<et;fe++)ne=ce[fe],_e?Ee&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ne.width,ne.height,le,me,ne.data):t.texImage2D(i.TEXTURE_2D,fe,P,ne.width,ne.height,0,le,me,ne.data);g.generateMipmaps=!1}else _e?(Se&&t.texStorage2D(i.TEXTURE_2D,ze,P,k.width,k.height),Ee&&je(g,k,le,me)):t.texImage2D(i.TEXTURE_2D,0,P,k.width,k.height,0,le,me,k.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){_e&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,P,ce[0].width,ce[0].height,k.depth);for(let fe=0,et=ce.length;fe<et;fe++)if(ne=ce[fe],g.format!==Zn)if(le!==null)if(_e){if(Ee)if(g.layerUpdates.size>0){let Be=ic(ne.width,ne.height,g.format,g.type);for(let De of g.layerUpdates){let ct=ne.data.subarray(De*Be/ne.data.BYTES_PER_ELEMENT,(De+1)*Be/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,De,ne.width,ne.height,1,le,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,k.depth,le,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,P,ne.width,ne.height,k.depth,0,ne.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,ne.width,ne.height,k.depth,le,me,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,P,ne.width,ne.height,k.depth,0,le,me,ne.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{_e&&Se&&t.texStorage2D(i.TEXTURE_2D,ze,P,ce[0].width,ce[0].height);for(let fe=0,et=ce.length;fe<et;fe++)ne=ce[fe],g.format!==Zn?le!==null?_e?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,ne.width,ne.height,le,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,P,ne.width,ne.height,0,ne.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Ee&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,ne.width,ne.height,le,me,ne.data):t.texImage2D(i.TEXTURE_2D,fe,P,ne.width,ne.height,0,le,me,ne.data)}else if(g.isDataArrayTexture)if(_e){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,P,k.width,k.height,k.depth),Ee)if(g.layerUpdates.size>0){let fe=ic(k.width,k.height,g.format,g.type);for(let et of g.layerUpdates){let Be=k.data.subarray(et*fe/k.data.BYTES_PER_ELEMENT,(et+1)*fe/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,k.width,k.height,1,le,me,Be)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,le,me,k.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,k.width,k.height,k.depth,0,le,me,k.data);else if(g.isData3DTexture)_e?(Se&&t.texStorage3D(i.TEXTURE_3D,ze,P,k.width,k.height,k.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,le,me,k.data)):t.texImage3D(i.TEXTURE_3D,0,P,k.width,k.height,k.depth,0,le,me,k.data);else if(g.isFramebufferTexture){if(Se)if(_e)t.texStorage2D(i.TEXTURE_2D,ze,P,k.width,k.height);else{let fe=k.width,et=k.height;for(let Be=0;Be<ze;Be++)t.texImage2D(i.TEXTURE_2D,Be,P,fe,et,0,le,me,null),fe>>=1,et>>=1}}else if(g.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let fe=i.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),k.hasAttribute("drawable")||k.setAttribute("drawable",""),k.parentNode!==fe){fe.appendChild(k),d.add(g),fe.onpaint=ct=>{let kt=ct.changedElements;for(let xn of d)kt.includes(xn.image)&&(xn.needsUpdate=!0)},fe.requestPaint();return}let et;try{et=fe.getElementImageDefaultSize(k)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;fe.requestPaint();return}let Be=Math.ceil(et.width),De=Math.ceil(et.height);if(Be===0||De===0)return;(Se||c.__width!==Be||c.__height!==De)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Be,De,0,i.RGBA,i.UNSIGNED_BYTE,null),c.__width=Be,c.__height=De),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,k,{width:Be,height:De}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(_e&&Se){let fe=$e(ce[0]);t.texStorage2D(i.TEXTURE_2D,ze,P,fe.width,fe.height)}for(let fe=0,et=ce.length;fe<et;fe++)ne=ce[fe],_e?Ee&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,le,me,ne):t.texImage2D(i.TEXTURE_2D,fe,P,le,me,ne);g.generateMipmaps=!1}else if(_e){if(Se){let fe=$e(k);t.texStorage2D(i.TEXTURE_2D,ze,P,fe.width,fe.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,me,k)}else t.texImage2D(i.TEXTURE_2D,0,P,le,me,k);A(g)&&g.mipmapsAutoUpdate===!0&&M(j),N.__version=B.version,g.onUpdate&&g.onUpdate(g)}c.__version=g.version}function dt(c,g,I){if(g.image.length!==6)return;let j=ue(c,g),te=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,c.__webglTexture,i.TEXTURE0+I);let B=n.get(te);if(te.version!==B.__version||j===!0){t.activeTexture(i.TEXTURE0+I);let N=gt.getPrimaries(gt.workingColorSpace),G=g.colorSpace===Mi?null:gt.getPrimaries(g.colorSpace),k=g.colorSpace===Mi||N===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let le=g.isCompressedTexture||g.image[0].isCompressedTexture,me=g.image[0]&&g.image[0].isDataTexture,P=[];for(let De=0;De<6;De++)!le&&!me?P[De]=S(g.image[De],!0,s.maxCubemapSize):P[De]=me?g.image[De].image:g.image[De],P[De]=We(g,P[De]);let ne=P[0],ce=r.convert(g.format,g.colorSpace),_e=r.convert(g.type),Se=E(g.internalFormat,ce,_e,g.normalized,g.colorSpace),Ee=g.isVideoTexture!==!0,ze=B.__version===void 0||j===!0,fe=te.dataReady,et=w(g,ne);Pe(i.TEXTURE_CUBE_MAP,g);let Be;if(g.isDepthTexture){if(Se=m(g.format===si,g.type),ze)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,ne.width,ne.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Se,ne.width,ne.height,0,ce,_e,null)}else if(le){Ee&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Se,ne.width,ne.height);for(let De=0;De<6;De++){Be=P[De].mipmaps;for(let ct=0;ct<Be.length;ct++){let kt=Be[ct];g.format!==Zn?ce!==null?Ee?fe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ct,0,0,kt.width,kt.height,ce,kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ct,Se,kt.width,kt.height,0,kt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ct,0,0,kt.width,kt.height,ce,_e,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ct,Se,kt.width,kt.height,0,ce,_e,kt.data)}}}else{if(Be=g.mipmaps,Ee&&ze){Be.length>0&&et++;let De=$e(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,et,Se,De.width,De.height)}for(let De=0;De<6;De++)if(me){Ee?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,P[De].width,P[De].height,ce,_e,P[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Se,P[De].width,P[De].height,0,ce,_e,P[De].data);for(let ct=0;ct<Be.length;ct++){let xn=Be[ct].image[De].image;Ee?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ct+1,0,0,xn.width,xn.height,ce,_e,xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ct+1,Se,xn.width,xn.height,0,ce,_e,xn.data)}}else{Ee?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,ce,_e,P[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Se,ce,_e,P[De]);for(let ct=0;ct<Be.length;ct++){let kt=Be[ct];Ee?fe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ct+1,0,0,ce,_e,kt.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ct+1,Se,ce,_e,kt.image[De])}}}A(g)&&g.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),B.__version=te.version,g.onUpdate&&g.onUpdate(g)}c.__version=g.version}function Oe(c,g,I,j,te,B){let N=r.convert(I.format,I.colorSpace),G=r.convert(I.type),k=E(I.internalFormat,N,G,I.normalized,I.colorSpace),le=n.get(g),me=n.get(I);if(me.__renderTarget=g,!le.__hasExternalTextures){let P=Math.max(1,g.width>>B),ne=Math.max(1,g.height>>B);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,B,k,P,ne,g.depth,0,N,G,null):t.texImage2D(te,B,k,P,ne,0,N,G,null)}t.bindFramebuffer(i.FRAMEBUFFER,c),Ce(g)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,te,me.__webglTexture,0,wt(g)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,te,me.__webglTexture,B),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(c,g,I){if(i.bindRenderbuffer(i.RENDERBUFFER,c),g.depthBuffer){let j=g.depthTexture,te=j&&j.isDepthTexture?j.type:null,B=m(g.stencilBuffer,te),N=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ce(g)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(g),B,g.width,g.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(g),B,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,B,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,c)}else{let j=g.textures;for(let te=0;te<j.length;te++){let B=j[te],N=r.convert(B.format,B.colorSpace),G=r.convert(B.type),k=E(B.internalFormat,N,G,B.normalized,B.colorSpace);Ce(g)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(g),k,g.width,g.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(g),k,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,k,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(c,g,I){let j=g.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,c),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(g.depthTexture);te.__renderTarget=g;let B=j?g.depthTexture.image[0]:g.depthTexture.image;(!te.__webglTexture||B.width!==g.width||B.height!==g.height)&&(B.width=g.width,B.height=g.height,g.depthTexture.needsUpdate=!0),j?D(g.depthTexture,0):X(g.depthTexture,0);let N=te.__webglTexture,G=wt(g),k=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,le=g.depthTexture.format===si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===ti)Ce(g)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,k,N,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,le,k,N,0);else if(g.depthTexture.format===si)Ce(g)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,k,N,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,le,k,N,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(c){let g=n.get(c),I=c.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==c.depthTexture){let j=c.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),j){let te=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,j.removeEventListener("dispose",te)};j.addEventListener("dispose",te),g.__depthDisposeCallback=te}g.__boundDepthTexture=j}if(c.depthTexture&&!g.__autoAllocateDepthBuffer)if(I)for(let j=0;j<6;j++)xt(g.__webglFramebuffer[j],c,j);else c.texture.mipmaps.length>0?xt(g.__webglFramebuffer[0],c,0):xt(g.__webglFramebuffer,c,0);else if(I){g.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[j]),g.__webglDepthbuffer[j]===void 0)g.__webglDepthbuffer[j]=i.createRenderbuffer(),ft(g.__webglDepthbuffer[j],c,!1);else{let te=c.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=g.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,B)}}else if(c.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),ft(g.__webglDepthbuffer,c,!1);else{let te=c.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,B)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(c,g,I){let j=n.get(c);g!==void 0&&Oe(j.__webglFramebuffer,c,c.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&qe(c)}function yt(c){let g=c.texture,I=n.get(c),j=n.get(g);c.addEventListener("dispose",F),L(c);let te=c.textures,B=c.isWebGLCubeRenderTarget===!0,N=te.length>1;if(N||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=g.version,a.memory.textures++),B){I.__webglFramebuffer=[];for(let G=0;G<6;G++)if(g.mipmaps.length>0){I.__webglFramebuffer[G]=[];for(let k=0;k<g.mipmaps.length;k++)I.__webglFramebuffer[G][k]=i.createFramebuffer()}else I.__webglFramebuffer[G]=i.createFramebuffer()}else{if(g.mipmaps.length>0){I.__webglFramebuffer=[];for(let G=0;G<g.mipmaps.length;G++)I.__webglFramebuffer[G]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(N)for(let G=0,k=te.length;G<k;G++){let le=n.get(te[G]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(c.samples>0&&Ce(c)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let G=0;G<te.length;G++){let k=te[G];I.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[G]);let le=r.convert(k.format,k.colorSpace),me=r.convert(k.type),P=E(k.internalFormat,le,me,k.normalized,k.colorSpace,c.isXRRenderTarget===!0),ne=wt(c);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,P,c.width,c.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,I.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),c.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(I.__webglDepthRenderbuffer,c,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,g);for(let G=0;G<6;G++)if(g.mipmaps.length>0)for(let k=0;k<g.mipmaps.length;k++)Oe(I.__webglFramebuffer[G][k],c,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,k);else Oe(I.__webglFramebuffer[G],c,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);A(g)?M(i.TEXTURE_CUBE_MAP):g.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}else if(N){for(let G=0,k=te.length;G<k;G++){let le=te[G],me=n.get(le),P=i.TEXTURE_2D;(c.isWebGL3DRenderTarget||c.isWebGLArrayRenderTarget)&&(P=c.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,me.__webglTexture),Pe(P,le),Oe(I.__webglFramebuffer,c,le,i.COLOR_ATTACHMENT0+G,P,0),A(le)&&M(P)}t.unbindTexture()}else{let G=i.TEXTURE_2D;if((c.isWebGL3DRenderTarget||c.isWebGLArrayRenderTarget)&&(G=c.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,j.__webglTexture),Pe(G,g),g.mipmaps.length>0)for(let k=0;k<g.mipmaps.length;k++)Oe(I.__webglFramebuffer[k],c,g,i.COLOR_ATTACHMENT0,G,k);else Oe(I.__webglFramebuffer,c,g,i.COLOR_ATTACHMENT0,G,0);A(g)?M(G):g.mipmaps.length>0&&i.texParameteri(G,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),t.unbindTexture()}c.depthBuffer&&qe(c)}function V(c){let g=c.textures;for(let I=0,j=g.length;I<j;I++){let te=g[I];if(A(te)&&te.mipmapsAutoUpdate===!0){let B=T(c),N=n.get(te).__webglTexture;t.bindTexture(B,N),M(B),t.unbindTexture()}}}let vn=[];function Rt(c){if(c.samples>0){if(Ce(c)===!1){let g=c.textures,I=c.width,j=c.height,te=i.COLOR_BUFFER_BIT,B=c.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=n.get(c),G=g.length>1;if(G)for(let le=0;le<g.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,N.__webglMultisampledFramebuffer),c.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,N.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,N.__webglFramebuffer);for(let le=0;le<g.length;le++){if(c.resolveDepthBuffer&&(c.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),c.stencilBuffer&&c.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,N.__webglColorRenderbuffer[le]);let me=n.get(g[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,I,j,0,0,I,j,te,i.NEAREST),u===!0&&(vn.length=0,vn.push(i.COLOR_ATTACHMENT0+le),c.depthBuffer&&c.storeMultisampledDepthBuffer===!1&&vn.push(B),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let le=0;le<g.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,N.__webglColorRenderbuffer[le]);let me=n.get(g[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,N.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,N.__webglMultisampledFramebuffer)}else if(c.depthBuffer&&c.storeMultisampledDepthBuffer===!1&&u){let g=c.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function wt(c){return Math.min(s.maxSamples,c.samples)}function Ce(c){let g=n.get(c);return c.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ot(c){let g=a.render.frame;p.get(c)!==g&&(p.set(c,g),c.update())}function We(c,g){let I=c.colorSpace,j=c.format,te=c.type;return c.isCompressedTexture===!0||c.isVideoTexture===!0||I!==or&&I!==Mi&&(gt.getTransfer(I)===Ct?(j!==Zn||te!==yn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",I)),g}function $e(c){return typeof HTMLImageElement<"u"&&c instanceof HTMLImageElement?(h.width=c.naturalWidth||c.width,h.height=c.naturalHeight||c.height):typeof VideoFrame<"u"&&c instanceof VideoFrame?(h.width=c.displayWidth,h.height=c.displayHeight):(h.width=c.width,h.height=c.height),h}this.allocateTextureUnit=ae,this.resetTextureUnits=oe,this.getTextureUnits=pe,this.setTextureUnits=ye,this.setTexture2D=X,this.setTexture2DArray=K,this.setTexture3D=he,this.setTextureCube=D,this.rebindTextures=st,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=Ce,this.dispose=$}function K0(i,e){function t(n,s=Mi){let r,a=gt.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vl)return i.BYTE;if(n===Gl)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===Cn)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===Xl)return i.ALPHA;if(n===Yl)return i.RGB;if(n===Zn)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===si)return i.DEPTH_STENCIL;if(n===Rr)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===ja)return i.RG_INTEGER;if(n===eo)return i.RGBA_INTEGER;if(n===Cr||n===Pr||n===Ir||n===Lr)if(a===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===to||n===no||n===io||n===so)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===ao||n===oo||n===lo||n===co||n===Dr||n===uo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ro||n===ao)return a===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lo)return r.COMPRESSED_R11_EAC;if(n===co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Dr)return r.COMPRESSED_RG11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ho||n===fo||n===po||n===mo||n===go||n===vo||n===xo||n===_o||n===yo||n===Mo||n===So||n===bo||n===To||n===Eo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ho)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===po)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_o)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===To)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eo)return a===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===Ao||n===Ro)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===wo)return a===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Co||n===Po||n===Nr||n===Io)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Q0=`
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

}`,fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:Q0,fragmentShader:j0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pc=class extends ni{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",u=1,h=null,p=null,d=null,o=null,x=null,_=null,y=typeof XRWebGLBinding<"u",v=new fc,f={},S=t.getContextAttributes(),A=null,M=null,T=[],E=[],m=new ut,w=null,L=null,R=new an;R.viewport=new Dt;let O=new an;O.viewport=new Dt;let F=[R,O],C=new Ya,H=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let X=T[q];return X===void 0&&(X=new zs,T[q]=X),X.getTargetRaySpace()},this.getControllerGrip=function(q){let X=T[q];return X===void 0&&(X=new zs,T[q]=X),X.getGripSpace()},this.getHand=function(q){let X=T[q];return X===void 0&&(X=new zs,T[q]=X),X.getHandSpace()};function re(q){let X=E.indexOf(q.inputSource);if(X===-1)return;let K=T[X];K!==void 0&&(K.update(q.inputSource,q.frame,h||a),K.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",J);for(let q=0;q<T.length;q++){let X=E[q];X!==null&&(E[q]=null,T[q].disconnect(X))}H=null,$=null,v.reset();for(let q in f)delete f[q];if(e.setRenderTarget(A),x=null,o=null,d=null,s=null,M=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(m.width,m.height,!1),L!==null){let q=L.camera;q.fov=L.fov,q.zoom=L.zoom,q.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return o!==null?o:x},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",z),s.addEventListener("inputsourceschange",J),S.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,he=null,D=null;S.depth&&(D=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=S.stencil?si:ti,he=S.stencil?os:Cn);let Q={colorFormat:t.RGBA8,depthFormat:D,scaleFactor:r};d=this.getBinding(),o=d.createProjectionLayer(Q),s.updateRenderState({layers:[o]}),e.setPixelRatio(1),e.setSize(o.textureWidth,o.textureHeight,!1),M=new cn(o.textureWidth,o.textureHeight,{format:Zn,type:yn,depthTexture:new Yn(o.textureWidth,o.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:o.ignoreDepthValues===!1,resolveStencilBuffer:o.ignoreDepthValues===!1,storeMultisampledDepthBuffer:o.ignoreDepthValues===!1,storeMultisampledStencilBuffer:o.ignoreDepthValues===!1})}else{let K={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),M=new cn(x.framebufferWidth,x.framebufferHeight,{format:Zn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(u),h=null,a=await s.requestReferenceSpace(l),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(q){for(let X=0;X<q.removed.length;X++){let K=q.removed[X],he=E.indexOf(K);he>=0&&(E[he]=null,T[he].disconnect(K))}for(let X=0;X<q.added.length;X++){let K=q.added[X],he=E.indexOf(K);if(he===-1){for(let Q=0;Q<T.length;Q++)if(Q>=E.length){E.push(K),he=Q;break}else if(E[Q]===null){E[Q]=K,he=Q;break}if(he===-1)break}let D=T[he];D&&D.connect(K)}}function ee(q,X){X===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(X.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let X=q.near,K=q.far;v.texture!==null&&(v.depthNear>0&&(X=v.depthNear),v.depthFar>0&&(K=v.depthFar)),C.near=O.near=R.near=X,C.far=O.far=R.far=K,(H!==C.near||$!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),H=C.near,$=C.far),C.layers.mask=q.layers.mask|6,R.layers.mask=C.layers.mask&-5,O.layers.mask=C.layers.mask&-3;let he=q.parent,D=C.cameras;ee(C,he);for(let Q=0;Q<D.length;Q++)ee(D[Q],he);C.projectionMatrix.copy(R.projectionMatrix),C.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&q.isPerspectiveCamera&&(L={camera:q,fov:q.fov,zoom:q.zoom}),oe(q,C,he)};function oe(q,X,K){K===null?q.matrix.copy(X.matrixWorld):(q.matrix.copy(K.matrixWorld),q.matrix.invert(),q.matrix.multiply(X.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(X.projectionMatrix),q.projectionMatrixInverse.copy(X.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ra*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(o===null&&x===null))return u},this.setFoveation=function(q){u=q,o!==null&&(o.fixedFoveation=q),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(C)},this.getCameraTexture=function(q){return f[q]};let pe=null;function ye(q,X){if(p=X.getViewerPose(h||a),_=X,p!==null){let K=p.views;x!==null&&(e.setRenderTargetFramebuffer(M,x.framebuffer),e.setRenderTarget(M));let he=!1;K.length!==C.cameras.length&&(C.cameras.length=0,he=!0);for(let ve=0;ve<K.length;ve++){let Pe=K[ve],ue=null;if(x!==null)ue=x.getViewport(Pe);else{let je=d.getViewSubImage(o,Pe);ue=je.viewport,ve===0&&(e.setRenderTargetTextures(M,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(M))}let Me=F[ve];Me===void 0&&(Me=new an,Me.layers.enable(ve),Me.viewport=new Dt,F[ve]=Me),Me.matrix.fromArray(Pe.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Pe.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(ue.x,ue.y,ue.width,ue.height),ve===0&&(C.matrix.copy(Me.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),he===!0&&C.cameras.push(Me)}let D=s.enabledFeatures;if(D&&D.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let ve=d.getDepthInformation(K[0]);ve&&ve.isValid&&ve.texture&&v.init(ve,s.renderState)}if(D&&D.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let ve=0;ve<K.length;ve++){let Pe=K[ve].camera;if(Pe){let ue=f[Pe];ue||(ue=new xr,f[Pe]=ue);let Me=d.getCameraImage(Pe);ue.sourceTexture=Me}}}}for(let K=0;K<T.length;K++){let he=E[K],D=T[K];he!==null&&D!==void 0&&D.update(he,X,h||a)}pe&&pe(q,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),_=null}let ae=new eh;ae.setAnimationLoop(ye),this.setAnimationLoop=function(q){pe=q},this.dispose=function(){}}},eg=new it,uh=new at;uh.set(-1,0,0,0,1,0,0,0,1);function tg(i,e){function t(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function n(v,f){f.color.getRGB(v.fogColor.value,ec(i)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function s(v,f,S,A,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(v,f):f.isMeshLambertMaterial?(r(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(v,f),d(v,f)):f.isMeshPhongMaterial?(r(v,f),p(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(v,f),o(v,f),f.isMeshPhysicalMaterial&&x(v,f,M)):f.isMeshMatcapMaterial?(r(v,f),_(v,f)):f.isMeshDepthMaterial?r(v,f):f.isMeshDistanceMaterial?(r(v,f),y(v,f)):f.isMeshNormalMaterial?r(v,f):f.isLineBasicMaterial?(a(v,f),f.isLineDashedMaterial&&l(v,f)):f.isPointsMaterial?u(v,f,S,A):f.isSpriteMaterial?h(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,t(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,t(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===sn&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,t(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===sn&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,t(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,t(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);let S=e.get(f),A=S.envMap,M=S.envMapRotation;A&&(v.envMap.value=A,v.envMapRotation.value.setFromMatrix4(eg.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(uh),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,v.aoMapTransform))}function a(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,t(f.map,v.mapTransform))}function l(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function u(v,f,S,A){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*S,v.scale.value=A*.5,f.map&&(v.map.value=f.map,t(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function h(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,t(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,t(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function p(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function d(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function o(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function x(v,f,S){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===sn&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,f){f.matcap&&(v.matcap.value=f.matcap)}function y(v,f){let S=e.get(f).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ng(i,e,t,n){let s={},r={};function a(S,A){let M=A.program;n.uniformBlockBinding(S,M,s[S.id])}function l(S,A){let M=s[S.id];M===void 0&&(_(S),M=u(S),s[S.id]=M,S.addEventListener("dispose",v));let T=A.program;n.updateUBOMapping(S,T);let E=e.render.frame;r[S.id]!==E&&(h(S),r[S.id]=E)}function u(S){let A=i.createBuffer(),M=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function h(S){let A=s[S.id],M=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,m=M.length;E<m;E++){let w=M[E];if(Array.isArray(w))for(let L=0,R=w.length;L<R;L++)p(w[L],E,L,T);else p(w,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,A,M,T){if(o(S,A,M,T)===!0){let E=S.__offset,m=S.value;if(Array.isArray(m)){let w=0;for(let L=0;L<m.length;L++){let R=m[L],O=y(R,!0);d(R,S.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function d(S,A,M){typeof S=="number"||typeof S=="boolean"?A[M]=S:S.isMatrix3?(A[M]=S.elements[0],A[M+1]=S.elements[1],A[M+2]=S.elements[2],A[M+3]=0,A[M+4]=S.elements[3],A[M+5]=S.elements[4],A[M+6]=S.elements[5],A[M+7]=0,A[M+8]=S.elements[6],A[M+9]=S.elements[7],A[M+10]=S.elements[8],A[M+11]=0):ArrayBuffer.isView(S)?A.set(S.subarray(0,A.length-M),M):S.toArray(A,M)}function o(S,A,M,T){let E=S.value,m=A+"_"+M;if(Array.isArray(E)){T[m]===void 0&&(T[m]=[]);let w=T[m],L=!1;for(let R=0;R<E.length;R++)x(E[R],w,R)===!0&&(L=!0);return L}return x(E,T,m)}function x(S,A,M){if(A[M]===void 0)return typeof S=="number"||typeof S=="boolean"?A[M]=S:ArrayBuffer.isView(S)?A[M]=S.slice():A[M]=S.clone(),!0;{let T=A[M];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return A[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(T.equals(S)===!1)return T.copy(S),!0}}return!1}function _(S){let A=S.uniforms,M=0,T=16;for(let m=0,w=A.length;m<w;m++){let L=Array.isArray(A[m])?A[m]:[A[m]];for(let R=0,O=L.length;R<O;R++){let F=L[R],C=Array.isArray(F.value)?F.value:[F.value],H=Array.isArray(A[m])||Array.isArray(F.value),$=M;for(let z=0,J=C.length;z<J;z++){let ee=C[z],oe=y(ee,H),pe=M%T,ye=pe%oe.boundary,ae=pe+ye;M+=ye,ae!==0&&T-ae<oe.storage&&(M+=T-ae),z===0&&($=M),M+=oe.storage}let re=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new re((M-$)/Float32Array.BYTES_PER_ELEMENT),F.__offset=$}}let E=M%T;return E>0&&(M+=T-E),S.__size=M,S.__cache={},this}function y(S,A){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",S),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(S){let A=S.target;A.removeEventListener("dispose",v),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function f(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:l,dispose:f}}var ig=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function sg(){return ri===null&&(ri=new La(ig,16,16,ki,Pn),ri.name="DFG_LUT",ri.minFilter=on,ri.magFilter=on,ri.wrapS=jn,ri.wrapT=jn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var Bo=class{constructor(e={}){let{canvas:t=Eu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:o=!1,outputBufferType:x=yn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let y=x,v=new Set([eo,ja,Qa]),f=new Set([yn,Cn,Gs,os,$a,Ka]),S=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,E=null,m=[],w=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,O=!1,F=null,C=null,H=null,$=null;this._outputColorSpace=Jt;let re=0,z=0,J=null,ee=-1,oe=null,pe=new Dt,ye=new Dt,ae=null,q=new ot(0),X=0,K=t.width,he=t.height,D=1,Q=null,xe=null,ve=new Dt(0,0,K,he),Pe=new Dt(0,0,K,he),ue=!1,Me=new _i,je=new Da,Ze=!1,dt=!1,Oe=new it,ft=new ie,xt=new Dt,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function yt(){return J===null?D:1}let V=n;function vn(b,U){return t.getContext(b,U)}let Rt,wt,Ce,Ot,We,$e,c,g,I,j,te,B,N,G,k,le,me,P,ne,ce,_e,Se,Ee;try{let b={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",et,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",De,!1),V===null){let U="webgl2";if(V=vn(U,b),V===null)throw vn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(b){throw t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Qe("WebGLRenderer: "+b.message),b}function ze(){Rt=new mm(V),Rt.init(),_e=new K0(V,Rt),wt=new sm(V,Rt,e,_e),Ce=new J0(V,Rt),wt.reversedDepthBuffer&&o&&Ce.buffers.depth.setReversed(!0),C=V.createFramebuffer(),H=V.createFramebuffer(),$=V.createFramebuffer(),Ot=new xm(V),We=new U0,$e=new $0(V,Rt,Ce,We,wt,_e,Ot),c=new pm(R),g=new gd(V),Se=new nm(V,g),I=new gm(V,g,Ot,Se),j=new ym(V,I,g,Se,Ot),P=new _m(V,wt,$e),k=new rm(We),te=new N0(R,c,Rt,wt,Se,k),B=new tg(R,We),N=new O0,G=new G0(Rt),me=new tm(R,c,Ce,j,_,u),le=new Z0(R,j,wt),Ee=new ng(V,Ot,wt,Ce),ne=new im(V,Rt,Ot),ce=new vm(V,Rt,Ot),Ot.programs=te.programs,R.capabilities=wt,R.extensions=Rt,R.properties=We,R.renderLists=N,R.shadowMap=le,R.state=Ce,R.info=Ot}y!==yn&&(L=new Sm(y,t.width,t.height,l,s,r));let fe=new pc(R,V);this.xr=fe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let b=Rt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Rt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(b){b===void 0||b===D||(D=b,this.setSize(K,he,!1))},this.getSize=function(b){return b.set(K,he)},this.setSize=function(b,U,Y=!0){if(fe.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}K=b,he=U,t.width=Math.floor(b*D),t.height=Math.floor(U*D),Y===!0&&(t.style.width=b+"px",t.style.height=U+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(K*D,he*D).floor()},this.setDrawingBufferSize=function(b,U,Y){K=b,he=U,D=Y,t.width=Math.floor(b*Y),t.height=Math.floor(U*Y),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(y===yn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(pe)},this.getViewport=function(b){return b.copy(ve)},this.setViewport=function(b,U,Y,W){b.isVector4?ve.set(b.x,b.y,b.z,b.w):ve.set(b,U,Y,W),Ce.viewport(pe.copy(ve).multiplyScalar(yt()).round())},this.getScissor=function(b){return b.copy(Pe)},this.setScissor=function(b,U,Y,W){b.isVector4?Pe.set(b.x,b.y,b.z,b.w):Pe.set(b,U,Y,W),Ce.scissor(ye.copy(Pe).multiplyScalar(yt()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(b){Ce.setScissorTest(ue=b)},this.setOpaqueSort=function(b){Q=b},this.setTransparentSort=function(b){xe=b},this.getClearColor=function(b){return b.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,Y=!0){let W=0;if(b){let Z=!1;if(J!==null){let Te=J.texture.format;Z=v.has(Te)}if(Z){let Te=J.texture.type,Ne=f.has(Te),be=me.getClearColor(),Ie=me.getClearAlpha(),Je=be.r,tt=be.g,mt=be.b;Ne?(S[0]=Je,S[1]=tt,S[2]=mt,S[3]=Ie,V.clearBufferuiv(V.COLOR,0,S)):(A[0]=Je,A[1]=tt,A[2]=mt,A[3]=Ie,V.clearBufferiv(V.COLOR,0,A))}else W|=V.COLOR_BUFFER_BIT}U&&(W|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&V.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){t.removeEventListener("webglcontextlost",et,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",De,!1),L!==null&&L.dispose(),me.dispose(),N.dispose(),G.dispose(),$e.dispose(),We.dispose(),c.dispose(),j.dispose(),I.dispose(),Se.dispose(),Ee.dispose(),te.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",er),fe.removeEventListener("sessionend",Wr),hi.stop()};function et(b){b.preventDefault(),Ql("WebGLRenderer: Context Lost."),O=!0}function Be(){Ql("WebGLRenderer: Context Restored."),O=!1;let b=Ot.autoReset,U=le.enabled,Y=le.autoUpdate,W=le.needsUpdate,Z=le.type;ze(),Ot.autoReset=b,le.enabled=U,le.autoUpdate=Y,le.needsUpdate=W,le.type=Z}function De(b){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ct(b){let U=b.target;U.removeEventListener("dispose",ct),kt(U)}function kt(b){xn(b),We.remove(b)}function xn(b){let U=We.get(b).programs;U!==void 0&&(U.forEach(function(Y){te.releaseProgram(Y)}),(b.isShaderMaterial||b.isNodeMaterial)&&te.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,Y,W,Z,Te){U===null&&(U=qe);let Ne=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,be=Mt(b,U,Y,W,Z);Ce.setMaterial(W,Ne);let Ie=Y.index,Je=1;if(W.wireframe===!0){if(Ie=I.getWireframeAttribute(Y),Ie===void 0)return;Je=2}let tt=Y.drawRange,mt=Y.attributes.position,Ve=tt.start*Je,pt=(tt.start+tt.count)*Je;Te!==null&&(Ve=Math.max(Ve,Te.start*Je),pt=Math.min(pt,(Te.start+Te.count)*Je)),Ie!==null?(Ve=Math.max(Ve,0),pt=Math.min(pt,Ie.count)):mt!=null&&(Ve=Math.max(Ve,0),pt=Math.min(pt,mt.count));let qt=pt-Ve;if(qt<0||qt===1/0)return;Se.setup(Z,W,be,Y,Ie);let Ut,It=ne;if(Ie!==null&&(Ut=g.get(Ie),It=ce,It.setIndex(Ut)),Z.isMesh)W.wireframe===!0?(Ce.setLineWidth(W.wireframeLinewidth*yt()),It.setMode(V.LINES)):It.setMode(V.TRIANGLES);else if(Z.isLine){let hn=W.linewidth;hn===void 0&&(hn=1),Ce.setLineWidth(hn*yt()),Z.isLineSegments?It.setMode(V.LINES):Z.isLineLoop?It.setMode(V.LINE_LOOP):It.setMode(V.LINE_STRIP)}else Z.isPoints?It.setMode(V.POINTS):Z.isSprite&&It.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))It.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let hn=Z._multiDrawStarts,He=Z._multiDrawCounts,_n=Z._multiDrawCount,At=Ie?g.get(Ie).bytesPerElement:1,Yi=We.get(W).currentProgram.getUniforms();for(let dn=0;dn<_n;dn++)Yi.setValue(V,"_gl_DrawID",dn),It.render(hn[dn]/At,He[dn])}else if(Z.isInstancedMesh)It.renderInstances(Ve,qt,Z.count);else if(Y.isInstancedBufferGeometry){let hn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,He=Math.min(Y.instanceCount,hn);It.renderInstances(Ve,qt,He)}else It.render(Ve,qt)};function js(b,U,Y,W){F!==null&&b.isNodeMaterial&&F.setObject(W,b),Ze===!0&&k.setState(b,Y,!1),b.transparent===!0&&b.side===Gt&&b.forceSinglePass===!1?(b.side=sn,b.needsUpdate=!0,Xe(b,U,W),b.side=ii,b.needsUpdate=!0,Xe(b,U,W),b.side=Gt):Xe(b,U,W)}this.compile=function(b,U,Y=null){Y===null&&(Y=b),F!==null&&F.renderStart(b,U,Y),E=G.get(Y),E.init(U),w.push(E),Y.traverseVisible(function(Z){Z.isLight&&Z.layers.test(U.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),b!==Y&&b.traverseVisible(function(Z){Z.isLight&&Z.layers.test(U.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),dt=this.localClippingEnabled,Ze=k.init(this.clippingPlanes,dt),Ze===!0&&k.setGlobalState(this.clippingPlanes,U),F!==null&&le.render(E.state.shadowsArray,Y,U);let W=new Set;return b.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Te=Z.material;if(Te)if(Array.isArray(Te))for(let Ne=0;Ne<Te.length;Ne++){let be=Te[Ne];js(be,Y,U,Z),W.add(be)}else js(Te,Y,U,Z),W.add(Te)}),E=w.pop(),F!==null&&F.renderEnd(),W},this.compileAsync=function(b,U,Y=null){let W=this.compile(b,U,Y);return new Promise(Z=>{function Te(){if(W.forEach(function(Ne){let Ie=We.get(Ne).currentProgram;(Ie===void 0||Ie.isReady())&&W.delete(Ne)}),W.size===0){Z(b);return}setTimeout(Te,10)}Rt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let zn=null;function $o(b){zn&&zn(b)}function er(){hi.stop()}function Wr(){hi.start()}let hi=new eh;hi.setAnimationLoop($o),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(b){zn=b,fe.setAnimationLoop(b),b===null?hi.stop():hi.start()},fe.addEventListener("sessionstart",er),fe.addEventListener("sessionend",Wr),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;F!==null&&F.renderStart(b,U);let Y=fe.enabled===!0&&fe.isPresenting===!0,W=L!==null&&(J===null||Y)&&L.begin(R,J);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(U),U=fe.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,U,J),E=G.get(b,w.length),E.init(U),E.state.textureUnits=$e.getTextureUnits(),w.push(E),Oe.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?je.setFromArrayCamera(U):Me.setFromProjectionMatrix(Oe,Dn,U.reversedDepth),dt=this.localClippingEnabled,Ze=k.init(this.clippingPlanes,dt),T=N.get(b,m.length),T.init(),m.push(T),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let Ne=R.xr.getDepthSensingMesh();Ne!==null&&tr(Ne,U,-1/0,R.sortObjects)}tr(b,U,0,R.sortObjects),T.finish(),F!==null&&F.updateLights(E.state.lightsArray),R.sortObjects===!0&&T.sort(Q,xe),st=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,st&&me.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),Ze===!0&&k.beginShadows();let Z=E.state.shadowsArray;if(le.render(Z,b,U),Ze===!0&&k.endShadows(),(W&&L.hasRenderPass())===!1){let Ne=T.opaque,be=T.transmissive;if(E.setupLights(),U.isArrayCamera){let Ie=U.cameras;if(be.length>0)for(let Je=0,tt=Ie.length;Je<tt;Je++){let mt=Ie[Je];_s(Ne,be,b,mt)}st&&me.render(b);for(let Je=0,tt=Ie.length;Je<tt;Je++){let mt=Ie[Je];xs(T,b,mt,mt.viewport)}}else be.length>0&&_s(Ne,be,b,U),st&&me.render(b),xs(T,b,U)}J!==null&&z===0&&($e.updateMultisampleRenderTarget(J),$e.updateRenderTargetMipmap(J)),W&&L.end(R),b.isScene===!0&&b.onAfterRender(R,b,U),Se.resetDefaultState(),ee=-1,oe=null,w.pop(),w.length>0?(E=w[w.length-1],$e.setTextureUnits(E.state.textureUnits),Ze===!0&&k.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,F!==null&&F.renderEnd()};function tr(b,U,Y,W){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){let Ne=U.isArrayCamera?je:Me;if(!b.frustumCulled||b.intersectsFrustum(Ne)){W&&xt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Oe);let be=j.update(b),Ie=b.material;Ie.visible&&T.push(b,be,Ie,Y,xt.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){let Ne=U.isArrayCamera?je:Me;if(!b.frustumCulled||b.intersectsFrustum(Ne)){let be=j.update(b),Ie=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),xt.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),xt.copy(be.boundingSphere.center)),xt.applyMatrix4(b.matrixWorld).applyMatrix4(Oe)),Array.isArray(Ie)){let Je=be.groups;for(let tt=0,mt=Je.length;tt<mt;tt++){let Ve=Je[tt],pt=Ie[Ve.materialIndex];pt&&pt.visible&&T.push(b,be,pt,Y,xt.z,Ve,U)}}else Ie.visible&&T.push(b,be,Ie,Y,xt.z,null,U)}}}let Te=b.children;for(let Ne=0,be=Te.length;Ne<be;Ne++)tr(Te[Ne],U,Y,W)}function xs(b,U,Y,W){let{opaque:Z,transmissive:Te,transparent:Ne}=b;E.setupLightsView(Y),Ze===!0&&k.setGlobalState(R.clippingPlanes,Y),W&&Ce.viewport(pe.copy(W)),Z.length>0&&de(Z,U,Y),Te.length>0&&de(Te,U,Y),Ne.length>0&&de(Ne,U,Y),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function _s(b,U,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Ve=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new cn(1,1,{generateMipmaps:!0,type:Ve?Pn:yn,minFilter:as,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Te=E.state.transmissionRenderTarget[W.id],Ne=W.viewport||pe;Te.setSize(Ne.z*R.transmissionResolutionScale,Ne.w*R.transmissionResolutionScale);let be=R.getRenderTarget(),Ie=R.getActiveCubeFace(),Je=R.getActiveMipmapLevel();R.setRenderTarget(Te),R.getClearColor(q),X=R.getClearAlpha(),X<1&&R.setClearColor(16777215,.5),R.clear(),st&&me.render(Y);let tt=R.toneMapping;R.toneMapping=Un;let mt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),Ze===!0&&k.setGlobalState(R.clippingPlanes,W),de(b,Y,W),$e.updateMultisampleRenderTarget(Te),$e.updateRenderTargetMipmap(Te),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let pt=0,qt=U.length;pt<qt;pt++){let Ut=U[pt],{object:It,geometry:hn,material:He,group:_n}=Ut;if(He.side===Gt&&It.layers.test(W.layers)){let At=He.side;He.side=sn,He.needsUpdate=!0,Re(It,Y,W,hn,He,_n),He.side=At,He.needsUpdate=!0,Ve=!0}}Ve===!0&&($e.updateMultisampleRenderTarget(Te),$e.updateRenderTargetMipmap(Te))}R.setRenderTarget(be,Ie,Je),R.setClearColor(q,X),mt!==void 0&&(W.viewport=mt),R.toneMapping=tt}function de(b,U,Y){let W=U.isScene===!0?U.overrideMaterial:null;for(let Z=0,Te=b.length;Z<Te;Z++){let Ne=b[Z],{object:be,geometry:Ie,group:Je}=Ne,tt=Ne.material;tt.allowOverride===!0&&W!==null&&(tt=W),be.layers.test(Y.layers)&&Re(be,U,Y,Ie,tt,Je)}}function Re(b,U,Y,W,Z,Te){F!==null&&Z.isNodeMaterial&&F.setObject(b,Z),b.onBeforeRender(R,U,Y,W,Z,Te),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Z.onBeforeRender(R,U,Y,W,b,Te),Z.transparent===!0&&Z.side===Gt&&Z.forceSinglePass===!1?(Z.side=sn,Z.needsUpdate=!0,R.renderBufferDirect(Y,U,W,Z,b,Te),Z.side=ii,Z.needsUpdate=!0,R.renderBufferDirect(Y,U,W,Z,b,Te),Z.side=Gt):R.renderBufferDirect(Y,U,W,Z,b,Te),b.onAfterRender(R,U,Y,W,Z,Te)}function we(b){let U=0;for(let Y of b)Y.texture!==null&&U++;return U}function Xe(b,U,Y){U.isScene!==!0&&(U=qe);let W=We.get(b),Z=E.state.lights,Te=E.state.shadowsArray,Ne=Z.state.version,be=te.getParameters(b,Z.state,Te,U,Y,E.state.lightProbeGridArray),Ie=te.getProgramCacheKey(be),Je=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,W.fog=U.fog;let tt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;W.envMap=c.get(b.envMap||W.environment,tt),W.envMapRotation=W.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Je===void 0&&(b.addEventListener("dispose",ct),Je=new Map,W.programs=Je,W.programVariants=new Map);let mt=Je.get(Ie);if(mt!==void 0){if(W.currentProgram===mt&&W.lightsStateVersion===Ne)return Ke(b,be),mt}else be.uniforms=te.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,Y,be),b.onBeforeCompile(be,R),mt=te.acquireProgram(be,Ie),Je.set(Ie,mt),W.uniforms=be.uniforms;let Ve=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ve.clippingPlanes=k.uniform),Ke(b,be),W.needsLights=Ye(b),W.lightsStateVersion=Ne,W.needsLights&&(Ve.ambientLightColor.value=Z.state.ambient,Ve.sunLights.value=Z.state.sun,Ve.sunLightShadows.value=Z.state.sunShadow,Ve.directionalLights.value=Z.state.directional,Ve.directionalLightShadows.value=Z.state.directionalShadow,Ve.spotLights.value=Z.state.spot,Ve.spotLightShadows.value=Z.state.spotShadow,Ve.rectAreaLights.value=Z.state.rectArea,Ve.ltc_1.value=Z.state.rectAreaLTC1,Ve.ltc_2.value=Z.state.rectAreaLTC2,Ve.pointLights.value=Z.state.point,Ve.pointLightShadows.value=Z.state.pointShadow,Ve.hemisphereLights.value=Z.state.hemi,Ve.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ve.sunShadowCascade.value=Z.state.sunShadowCascade,Ve.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ve.spotLightMatrix.value=Z.state.spotLightMatrix,Ve.spotLightMap.value=Z.state.spotLightMap,Ve.pointShadowMatrix.value=Z.state.pointShadowMatrix),W.numLightProbeGrids=we(E.state.lightProbeGridArray),W.currentProgram=mt,W.uniformsList=null,mt}function Tt(b,U,Y,W,Z){let Te=We.get(b),Ne=Te.currentProgram.id+","+W+","+Z,be=Te.programVariants.get(Ne);return be===void 0?(be=Xe(b,U,Y),Te.programVariants.set(Ne,be)):(Te.currentProgram=be,Te.uniformsList=null,Te.outputColorSpace=W,Te.toneMapping=Z),be}function Fe(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=Ws.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Ke(b,U){let Y=We.get(b);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function Mt(b,U,Y,W,Z){U.isScene!==!0&&(U=qe),$e.resetTextureUnits();let Te=U.fog,Ne=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?U.environment:null,be=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:gt.workingColorSpace,Ie=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Je=c.get(W.envMap||Ne,Ie),tt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,mt=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ve=!!Y.morphAttributes.position,pt=!!Y.morphAttributes.normal,qt=!!Y.morphAttributes.color,Ut=Un;W.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ut=R.toneMapping);let It=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,hn=It!==void 0?It.length:0,He=We.get(W),_n=E.state.lights;if(Ze===!0&&(dt===!0||b!==oe)){let Bt=b===oe&&W.id===ee;k.setState(W,b,Bt)}let At=!1,Yi=!1;W.version===He.__version?He.needsLights&&He.lightsStateVersion!==_n.state.version||Z.isBatchedMesh&&He.batching===!1||!Z.isBatchedMesh&&He.batching===!0||Z.isBatchedMesh&&He.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&He.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&He.instancing===!1||!Z.isInstancedMesh&&He.instancing===!0||Z.isSkinnedMesh&&He.skinning===!1||!Z.isSkinnedMesh&&He.skinning===!0||Z.isInstancedMesh&&He.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&He.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&He.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&He.instancingMorph===!1&&Z.morphTexture!==null||He.envMap!==Je||W.fog===!0&&He.fog!==Te||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==k.numPlanes||He.numIntersection!==k.numIntersection)||He.vertexAlphas!==tt||He.vertexTangents!==mt||He.morphTargets!==Ve||He.morphNormals!==pt||He.morphColors!==qt||He.morphTargetsCount!==hn||He.numLightProbeGrids!==we(E.state.lightProbeGridArray)?At=!0:(He.outputColorSpace!==be||He.toneMapping!==Ut)&&(Yi=!0):(At=!0,He.__version=W.version);let dn=He.currentProgram;(At===!0||Yi===!0)&&(dn=Yi===!0?Tt(W,U,Z,be,Ut):Xe(W,U,Z),F&&W.isNodeMaterial&&F.onUpdateProgram(W,dn,He));let qr=!1,Ei=!1,Zi=!1,St=dn.getUniforms(),nn=He.uniforms;if(Ce.useProgram(dn.program)&&(qr=!0,Ei=!0,Zi=!0),W.id!==ee&&(ee=W.id,Ei=!0),qr||oe!==b){Ce.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),St.setValue(V,"projectionMatrix",b.projectionMatrix),St.setValue(V,"viewMatrix",b.matrixWorldInverse);let Qt=St.map.cameraPosition;Qt!==void 0&&Qt.setValue(V,ft.setFromMatrixPosition(b.matrixWorld)),wt.logarithmicDepthBuffer&&St.setValue(V,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&St.setValue(V,"isOrthographic",b.isOrthographicCamera===!0),oe!==b&&(oe=b,Ei=!0,Zi=!0)}if(He.needsLights&&(_n.state.sunShadowMap.length>0&&St.setValue(V,"sunShadowMap",_n.state.sunShadowMap,$e),_n.state.directionalShadowMap.length>0&&St.setValue(V,"directionalShadowMap",_n.state.directionalShadowMap,$e),_n.state.spotShadowMap.length>0&&St.setValue(V,"spotShadowMap",_n.state.spotShadowMap,$e),_n.state.pointShadowMap.length>0&&St.setValue(V,"pointShadowMap",_n.state.pointShadowMap,$e)),Z.isSkinnedMesh){St.setOptional(V,Z,"bindMatrix"),St.setOptional(V,Z,"bindMatrixInverse");let Bt=Z.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),St.setValue(V,"boneTexture",Bt.boneTexture,$e))}Z.isBatchedMesh&&(St.setOptional(V,Z,"batchingTexture"),St.setValue(V,"batchingTexture",Z._matricesTexture,$e),St.setOptional(V,Z,"batchingIdTexture"),St.setValue(V,"batchingIdTexture",Z._indirectTexture,$e),St.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&St.setValue(V,"batchingColorTexture",Z._colorsTexture,$e));let kn=Y.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&P.update(Z,Y,dn),(Ei||He.receiveShadow!==Z.receiveShadow)&&(He.receiveShadow=Z.receiveShadow,St.setValue(V,"receiveShadow",Z.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&U.environment!==null&&(nn.envMapIntensity.value=U.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=sg()),Ei){if(St.setValue(V,"toneMappingExposure",R.toneMappingExposure),He.needsLights&&se(nn,Zi),Te&&W.fog===!0&&B.refreshFogUniforms(nn,Te),B.refreshMaterialUniforms(nn,W,D,he,E.state.transmissionRenderTarget[b.id]),He.needsLights&&He.numLightProbeGrids>0){let Bt=M,Qt=0;for(let $n of E.state.lightProbeGridArray)$n.texture!==null&&(Bt.textures[Qt]=$n.texture,Bt.min[Qt]=$n.boundingBox.min,Bt.max[Qt]=$n.boundingBox.max,Bt.resolution[Qt]=$n.resolution,Bt.intensity[Qt]=$n.intensity,Qt++);for(let $n in Bt)Bt[$n].length=Qt;nn.probesSH.value=Bt.textures,nn.probesMin.value=Bt.min,nn.probesMax.value=Bt.max,nn.probesResolution.value=Bt.resolution,nn.probesIntensity.value=Bt.intensity}Ws.upload(V,Fe(He),nn,$e)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ws.upload(V,Fe(He),nn,$e),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&St.setValue(V,"center",Z.center),St.setValue(V,"modelViewMatrix",Z.modelViewMatrix),St.setValue(V,"normalMatrix",Z.normalMatrix),St.setValue(V,"modelMatrix",Z.matrixWorld),W.uniformsGroups!==void 0){let Bt=W.uniformsGroups;for(let Qt=0,$n=Bt.length;Qt<$n;Qt++){let Mc=Bt[Qt];Ee.update(Mc,dn),Ee.bind(Mc,dn)}}return dn}function se(b,U){b.ambientLightColor.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Ye(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(b,U,Y){let W=We.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),We.get(b.texture).__webglTexture=U,We.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let Y=We.get(b);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,Y=0){J=b,re=U,z=Y;let W=null,Z=!1,Te=!1;if(b){let be=We.get(b);if(be.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(V.FRAMEBUFFER,be.__webglFramebuffer),pe.copy(b.viewport),ye.copy(b.scissor),ae=b.scissorTest,Ce.viewport(pe),Ce.scissor(ye),Ce.setScissorTest(ae),ee=-1;return}else if(be.__webglFramebuffer===void 0)$e.setupRenderTarget(b);else if(be.__hasExternalTextures)$e.rebindTextures(b,We.get(b.texture).__webglTexture,We.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let tt=b.depthTexture;if(be.__boundDepthTexture!==tt){if(tt!==null&&We.has(tt)&&(b.width!==tt.image.width||b.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(b)}}let Ie=b.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Te=!0);let Je=We.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Je[U])?W=Je[U][Y]:W=Je[U],Z=!0):b.samples>0&&$e.useMultisampledRTT(b)===!1?W=We.get(b).__webglMultisampledFramebuffer:Array.isArray(Je)?W=Je[Y]:W=Je,pe.copy(b.viewport),ye.copy(b.scissor),ae=b.scissorTest}else pe.copy(ve).multiplyScalar(D).round(),ye.copy(Pe).multiplyScalar(D).round(),ae=ue;if(Y!==0&&(W=C),Ce.bindFramebuffer(V.FRAMEBUFFER,W)&&Ce.drawBuffers(b,W),Ce.viewport(pe),Ce.scissor(ye),Ce.setScissorTest(ae),Z){let be=We.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,Y)}else if(Te){let be=U;for(let Ie=0;Ie<b.textures.length;Ie++){let Je=We.get(b.textures[Ie]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ie,Je.__webglTexture,Y,be)}}else if(b!==null&&Y!==0){let be=We.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,be.__webglTexture,Y)}ee=-1};function rt(b){let U=We.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=wt.textureFormatReadable(b.format),U.__typeReadable=wt.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,Y,W,Z,Te,Ne,be=0){if(!(b&&b.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=We.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ie=Ie[Ne]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Je=Ce.getBoundFramebuffer(V.READ_FRAMEBUFFER);Ce.bindFramebuffer(V.READ_FRAMEBUFFER,Ie);try{let tt=b.textures[be],mt=tt.format,Ve=tt.type;b.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+be);let pt=rt(tt);if(pt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-W&&Y>=0&&Y<=b.height-Z&&V.readPixels(U,Y,W,Z,_e.convert(mt),_e.convert(Ve),Te)}finally{Ce.bindFramebuffer(V.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(b,U,Y,W,Z,Te,Ne,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=We.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ne!==void 0&&(Ie=Ie[Ne]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(U>=0&&U<=b.width-W&&Y>=0&&Y<=b.height-Z){let Je=Ce.getBoundFramebuffer(V.READ_FRAMEBUFFER);Ce.bindFramebuffer(V.READ_FRAMEBUFFER,Ie);let tt=b.textures[be],mt=tt.format,Ve=tt.type;b.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+be);let pt=rt(tt);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,qt),V.bufferData(V.PIXEL_PACK_BUFFER,Te.byteLength,V.STREAM_READ),V.readPixels(U,Y,W,Z,_e.convert(mt),_e.convert(Ve),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Ce.bindFramebuffer(V.READ_FRAMEBUFFER,Je);let Ut=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Au(V,Ut,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,qt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Te),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(qt),V.deleteSync(Ut),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,Y=0){let W=Math.pow(2,-Y),Z=Math.floor(b.image.width*W),Te=Math.floor(b.image.height*W),Ne=U!==null?U.x:0,be=U!==null?U.y:0;$e.setTexture2D(b,0),Ce.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,Y,0,0,Ne,be,Z,Te),Ce.unbindTexture()},this.copyTextureToTexture=function(b,U,Y=null,W=null,Z=0,Te=0){let Ne,be,Ie,Je,tt,mt,Ve,pt,qt,Ut=b.isCompressedTexture?b.mipmaps[Te]:b.image;if(Y!==null)Ne=Y.max.x-Y.min.x,be=Y.max.y-Y.min.y,Ie=Y.isBox3?Y.max.z-Y.min.z:1,Je=Y.min.x,tt=Y.min.y,mt=Y.isBox3?Y.min.z:0;else{let St=Math.pow(2,-Z);Ne=Math.floor(b.width*St),be=Math.floor(b.height*St),b.isDataArrayTexture?Ie=Ut.depth:b.isData3DTexture?Ie=Math.floor(Ut.depth*St):Ie=1,Je=0,tt=0,mt=0}W!==null?(Ve=W.x,pt=W.y,qt=W.z):(Ve=0,pt=0,qt=0);let It=_e.convert(U.format),hn=_e.convert(U.type),He;U.isData3DTexture?($e.setTexture3D(U,0),He=V.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?($e.setTexture2DArray(U,0),He=V.TEXTURE_2D_ARRAY):($e.setTexture2D(U,0),He=V.TEXTURE_2D),Ce.activeTexture(V.TEXTURE0),Ce.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,U.flipY),Ce.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Ce.pixelStorei(V.UNPACK_ALIGNMENT,U.unpackAlignment);let _n=Ce.getParameter(V.UNPACK_ROW_LENGTH),At=Ce.getParameter(V.UNPACK_IMAGE_HEIGHT),Yi=Ce.getParameter(V.UNPACK_SKIP_PIXELS),dn=Ce.getParameter(V.UNPACK_SKIP_ROWS),qr=Ce.getParameter(V.UNPACK_SKIP_IMAGES);Ce.pixelStorei(V.UNPACK_ROW_LENGTH,Ut.width),Ce.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ut.height),Ce.pixelStorei(V.UNPACK_SKIP_PIXELS,Je),Ce.pixelStorei(V.UNPACK_SKIP_ROWS,tt),Ce.pixelStorei(V.UNPACK_SKIP_IMAGES,mt);let Ei=b.isDataArrayTexture||b.isData3DTexture,Zi=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let St=We.get(b),nn=We.get(U),kn=We.get(St.__renderTarget),Bt=We.get(nn.__renderTarget);Ce.bindFramebuffer(V.READ_FRAMEBUFFER,kn.__webglFramebuffer),Ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Qt=0;Qt<Ie;Qt++)Ei&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,We.get(b).__webglTexture,Z,mt+Qt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,We.get(U).__webglTexture,Te,qt+Qt)),V.blitFramebuffer(Je,tt,Je+Ne,tt+be,Ve,pt,Ve+Ne,pt+be,V.DEPTH_BUFFER_BIT,V.NEAREST);Ce.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||b.isRenderTargetTexture||We.has(b)){let St=We.get(b),nn=We.get(U);Ce.bindFramebuffer(V.READ_FRAMEBUFFER,H),Ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,$);for(let kn=0;kn<Ie;kn++)Ei?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,St.__webglTexture,Z,mt+kn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,St.__webglTexture,Z),Zi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,nn.__webglTexture,Te,qt+kn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,nn.__webglTexture,Te),Z!==0?V.blitFramebuffer(Je,tt,Je+Ne,tt+be,Ve,pt,Ve+Ne,pt+be,V.COLOR_BUFFER_BIT,V.NEAREST):Zi?V.copyTexSubImage3D(He,Te,Ve,pt,qt+kn,Je,tt,Ne,be):V.copyTexSubImage2D(He,Te,Ve,pt,Je,tt,Ne,be);Ce.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Zi?b.isDataTexture||b.isData3DTexture?V.texSubImage3D(He,Te,Ve,pt,qt,Ne,be,Ie,It,hn,Ut.data):U.isCompressedArrayTexture?V.compressedTexSubImage3D(He,Te,Ve,pt,qt,Ut.width,Ut.height,Ie,It,Ut.data):V.texSubImage3D(He,Te,Ve,pt,qt,Ne,be,Ie,It,hn,Ut):b.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Te,Ve,pt,Ne,be,It,hn,Ut.data):b.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Te,Ve,pt,Ut.width,Ut.height,It,Ut.data):V.texSubImage2D(V.TEXTURE_2D,Te,Ve,pt,Ne,be,It,hn,Ut);Ce.pixelStorei(V.UNPACK_ROW_LENGTH,_n),Ce.pixelStorei(V.UNPACK_IMAGE_HEIGHT,At),Ce.pixelStorei(V.UNPACK_SKIP_PIXELS,Yi),Ce.pixelStorei(V.UNPACK_SKIP_ROWS,dn),Ce.pixelStorei(V.UNPACK_SKIP_IMAGES,qr),Te===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&V.generateMipmap(He),Ce.unbindTexture()},this.initRenderTarget=function(b){We.get(b).__webglFramebuffer===void 0&&$e.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?$e.setTextureCube(b,0):b.isData3DTexture?$e.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?$e.setTexture2DArray(b,0):$e.setTexture2D(b,0),Ce.unbindTexture()},this.resetState=function(){re=0,z=0,J=null,Ce.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var hh=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;lt.common+=`
`+hh;lt.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var ge=(i=0,e=0,t=0)=>new ie(i,e,t),Le=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Et=(i,e,t)=>i+(e-i)*t,ke=(i=0,e=1)=>i+Math.random()*(e-i),gn=(i,e)=>1-Math.exp(-i*e),rn=/OculusBrowser|Quest|Pico/i.test(navigator.userAgent),$t=!rn&&matchMedia("(pointer: coarse)").matches,Vo=!rn&&!$t,rg={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},dh,Ho,fh,Go=async i=>{let e=await fetch("assets/"+i);if(!e.ok)throw Error(i);return e},ph=async()=>{let i=await Go("shapes.bin");Ho=await new Response(i.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();let e=new DataView(Ho).getUint32(0,!0);dh=JSON.parse(new TextDecoder().decode(new Uint8Array(Ho,4,e))),fh=4+e+(4-e%4)%4},zr=(i,e)=>{let t=dh[i][e];return new rg[t[0]](Ho,fh+t[1],t[2])},us=(i,e)=>{let t=e?new Oi:new Ht;return t.setAttribute("position",new Lt(zr(i,"pos"),3)),t.setAttribute("nor",new Lt(zr(i,"nor"),4,!0)),t.setAttribute("mat",new Lt(zr(i,"mat"),4,!0)),t.setAttribute("uv",new Lt(zr(i,"uv"),2)),t.setIndex(new Lt(zr(i,"idx"),1)),t},oi=async(i,{srgb:e=!0,repeat:t=!1,size:n=0,aniso:s=8}={})=>{let r=await(await Go(i)).blob(),a={colorSpaceConversion:"none",premultiplyAlpha:"none"};n&&Object.assign(a,{resizeWidth:n,resizeHeight:n,resizeQuality:"high"});let l=new ln(await createImageBitmap(r,a));return l.flipY=!1,e&&(l.colorSpace=Jt),t&&(l.wrapS=l.wrapT=Us),l.anisotropy=s,l.needsUpdate=!0,l},hs=ge(-.5,.52,.36).normalize(),On={uSun:{value:hs},uO:{value:ge()},uT:{value:0},uWhite:{value:0},uGlow:{value:new ot(0,0,0)}},ag=`uniform vec3 uSun,uO,uGlow; uniform float uT,uWhite;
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
`,Wt=(i,e,t,n={})=>new jt({side:n.side??ii,transparent:!!n.blend,depthWrite:n.write??!n.blend,depthTest:n.test??!0,blending:n.blend||bn,...n.blend===Rn?{blendSrc:Er,blendDst:Vs,blendSrcAlpha:Er,blendDstAlpha:Vs}:{},uniforms:{...On,...n.u},vertexShader:`uniform vec3 uO; uniform float uT; varying vec3 vP; ${i} ${n.vdef||""} void main(){ ${e} gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); ${n.vend||""} }`,fragmentShader:`${n.prec||""}${ag} varying vec3 vP; ${i}
#include <common>
${n.def||""}
void main(){ vec3 c=vec3(0.); float al=1.; ${t} gl_FragColor=vec4(c,al);
${n.data?"":"#include <colorspace_fragment>"}
${n.end||""} }`}),Vi=(i,e)=>{let t=new Oi,n=new Sn(1,1),s={g:t};t.index=n.index,t.setAttribute("position",n.attributes.position);for(let[r,a]of Object.entries(e))s[r]=new xi(new Float32Array(i*a),a),s[r].setUsage(Hi),t.setAttribute(r,s[r]);return t.instanceCount=0,s},Gi="gl_FragColor.rgb*=gl_FragColor.a;";var bi=ge(3226,8,3533),og=1500;async function mh(i,e,t){let n=await(await Go("land.bin")).arrayBuffer(),s=new Int16Array(n,0,257*257),r=new Int16Array(n,257*257*2,16641),a=24576,l=98304;e();let u=(X,K,he,D,Q)=>{let xe=Le((D/he+.5)*(K-1),0,K-1.001),ve=Le((Q/he+.5)*(K-1),0,K-1.001),Pe=Math.floor(xe),ue=Math.floor(ve),Me=xe-Pe,je=ve-ue,Ze=ue*K+Pe;return((X[Ze]*(1-Me)+X[Ze+1]*Me)*(1-je)+(X[Ze+K]*(1-Me)+X[Ze+K+1]*Me)*je)/10},h=(X,K)=>Math.abs(X)<a/2&&Math.abs(K)<a/2?u(s,257,a,X,K):u(r,129,l,X,K),p=new ht(new Mr(1,48,32),Wt("","vP=position*100.;","vec3 d=normalize(vP); c=sky(d); float s=dot(d,uSun); c+=vec3(1.,.9,.72)*(smoothstep(.99955,.9998,s)*26.+pow(max(s,0.),900.)*2.2+pow(max(s,0.),120.)*.35); if(d.y>.02){ vec2 q=d.xz/(d.y+.16); float n=ns(vec3(q*vec2(1.1,3.2)+vec2(4.,1.),1.))*.55+ns(vec3(q*vec2(2.7,8.)+7.,4.))*.3+ns(vec3(q*vec2(6.,19.)+3.,2.))*.15; float w=smoothstep(.52,.86,n+.16*ns(vec3(q*.55,9.)))*smoothstep(.03,.3,d.y)*.42; c=mix(c,vec3(1.05,1.05,1.06)+vec3(.5,.35,.2)*pow(max(s,0.),6.),w); } c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:sn,write:!1,data:!Vo||t.lightSky,vend:"gl_Position.z=gl_Position.w*.99999;"}));if(p.renderOrder=-4,p.frustumCulled=!1,i.add(p),!Vo||t.lightSky){let X=new cs(1024,{type:Pn}),K=new Xn,he=new Bi(1,1e3,X),D=p.material;K.add(p),he.update(t,K),i.add(p),D.dispose(),p.material=Wt("","vP=position*100.;","vec3 d=normalize(vP); c=textureCube(uC,d).rgb; float s=dot(d,uSun); c+=vec3(1.,.9,.72)*smoothstep(.99955,.9998,s)*26.; c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:sn,write:!1,vend:"gl_Position.z=gl_Position.w*.99999;",def:"uniform samplerCube uC;",u:{uC:{value:X.texture}}})}let d=(()=>{let X=77;return()=>(X=X*16807%2147483647)/2147483647})(),o=[],x=(X,K,he,D)=>{let Q=og+(d()-.5)*180;for(let xe=0;xe<D;xe++){let ve=d()*6.28,Pe=xe?he*(.35+.5*d()):0,ue=he*(xe?.62+.5*d():1.15);o.push({x:X+Math.cos(ve)*Pe,z:K+Math.sin(ve)*Pe,y:Q+ue*.23,s:ue,id:Math.floor(d()*8),m:d()<.5?-1:1})}},_=rn||$t?52:84;for(let X=0;X<_;X++){let K=d(),he=Et(-10500,5200,K)+(d()-.5)*13e3,D=Et(-11200,5600,K)+(d()-.5)*13e3,Q=Math.abs((he+9200)*.7-(D+9900)*.62);x(he,D,420+d()*780*(Q<700?.55:1),rn?2+Math.floor(d()*2):3+Math.floor(d()*3))}for(let X=0;X<(Vo?130:70);X++){let K=d()*6.28,he=15e3+d()*26e3;x(Math.cos(K)*he-2e3,Math.sin(K)*he-2e3,1100+d()*2100,1+(d()<.4))}let y=36e3,v=document.createElement("canvas");v.width=v.height=1024;let f=v.getContext("2d");f.fillStyle="#fff",f.fillRect(0,0,1024,1024);for(let X of o){let K=(X.y-60)/hs.y,he=((X.x-hs.x*K)/y+.5)*1024,D=((X.z-hs.z*K)/y+.5)*1024,Q=X.s*.4/y*1024,xe=f.createRadialGradient(he,D,Q*.25,he,D,Q);xe.addColorStop(0,"rgba(0,0,0,.62)"),xe.addColorStop(.7,"rgba(0,0,0,.38)"),xe.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=xe,f.fillRect(he-Q,D-Q,Q*2,Q*2)}let S=new Li(v);S.flipY=!1;let A=rn||$t,M=(X,K)=>oi("land_"+X+".webp",{size:K,aniso:A?4:12}).then(he=>(e(),he)),[T,E,m,w,L,R]=await Promise.all([M("nw",$t?2048:0),M("se",$t?2048:0),M("ne",0),M("sw",0),M("far",A?1024:0),M("mid",A?2048:0)]),O=`vec3 w=vP+uO; vec3 t=texture2D(uA,vU).rgb; float d=length(vP); float n1=ns(vec3(w.xz*.09,1.)), n2=ns(vec3(w.xz*.41,3.)); float k=1.-smoothstep(400.,3200.,d); t*=1.+k*((n1-.5)*.34+(n2-.5)*.42); float sh=mix(1.,texture2D(uS,w.xz/${y}.+.5).r,step(abs(w.x),${y/2}.)*step(abs(w.z),${y/2}.)); float l=dot(t,vec3(.3,.5,.2)); float water=smoothstep(.0,.03,t.b-t.r*1.1)*smoothstep(.14,.05,l)*uW*.16; { float fo=smoothstep(.0,.03,t.b-t.r*1.05)*smoothstep(.17,.07,l); t=mix(t,vec3(l)*vec3(.62,1.08,.50),fo*.75); } vec3 r=reflect(normalize(vP),vec3(0.,1.,0.)); c=t*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*1.08; c=mix(c,vec3(.02,.05,.07)+sky(r)*(.12+.88*pow(1.-max(r.y,0.),5.))+vec3(5.,4.3,3.2)*pow(max(dot(r,uSun),0.),260.)*sh,water*.8); c=air(c,vP);`,F=(X,K,he,D,Q,xe,ve,Pe=1)=>{let ue=[],Me=[],je=[];for(let Oe=0;Oe<=Q;Oe++)for(let ft=0;ft<=Q;ft++){let xt=K+ft/Q*D,qe=he+Oe/Q*D;ue.push(xt,xe(xt,qe),qe),Me.push(ft/Q,Oe/Q)}for(let Oe=0;Oe<Q;Oe++)for(let ft=0;ft<Q;ft++){let xt=K+(ft+.5)/Q*D,qe=he+(Oe+.5)/Q*D;if(ve&&Math.abs(xt)<ve&&Math.abs(qe)<ve)continue;let st=Oe*(Q+1)+ft;je.push(st,st+Q+1,st+1,st+1,st+Q+1,st+Q+2)}let Ze=new Ht;Ze.setAttribute("position",new bt(ue,3)),Ze.setAttribute("uv",new bt(Me,2)),Ze.setIndex(je);let dt=new ht(Ze,Wt("varying vec2 vU;","vP=position-uO; vU=uv;",O,{def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:X},uS:{value:S},uW:{value:Pe}}}));return dt.frustumCulled=!1,dt.renderOrder=-5,dt.box=[ge(K+D/2,60,he+D/2),D*.72],i.add(dt),dt},C=a/2,H=A?48:96,$=[F(T,-C,-C,C,H,h),F(m,0,-C,C,H,h),F(w,-C,0,C,H,h),F(E,0,0,C,H,h),F(R,-a,-a,a*2,64,(X,K)=>h(X,K)-(Math.abs(X)<=C+10&&Math.abs(K)<=C+10?4:0),C,0),F(L,-l/2,-l/2,l,64,(X,K)=>h(X,K)-(Math.abs(X)<=a+10&&Math.abs(K)<=a+10?9:0),a,0)],[re,z]=await Promise.all([oi("clouds_a.webp",{srgb:!1}),oi("clouds_b.webp",{srgb:!1})]);e();let J=Vi(o.length,{iP:4,iD:2}),ee=new ht(J.g,Wt("varying vec2 vU,vS; varying vec3 vL; varying float vA;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); vP=q+(r*position.x+o*position.y)*iP.w; vec2 u=position.xy*vec2(iD.y,-1.)*.985+.5; vU=(vec2(mod(iD.x,4.),floor(iD.x/4.))+u)/vec2(4.,2.); vL=vec3(dot(uSun,r)*iD.y,dot(uSun,o),dot(uSun,f)); float d=length(q); vA=smoothstep(iP.w*.10,iP.w*.55,d);","vec4 a=texture2D(uA,vU); al=a.a*vA; if(al<.006) discard; vec3 b=texture2D(uB,vU).rgb; vec3 w=vL*vL; float s=w.x*(vL.x>0.?a.r:a.g)+w.y*(vL.y>0.?a.b:b.r)+w.z*(vL.z>0.?b.g:b.b); vec3 d=normalize(vP); float fw=pow(max(dot(d,uSun),0.),6.); c=vec3(1.62,1.46,1.24)*s*(1.+fw*.8*(1.-a.a))+vec3(.30,.38,.52)*(a.b*.75+.25)+vec3(.13,.14,.11)*b.r; c=air(c,vP);",{blend:Rn,vdef:"attribute vec4 iP; attribute vec2 iD; uniform vec3 uSun;",def:"uniform sampler2D uA,uB;",u:{uA:{value:re},uB:{value:z}},end:Gi}));ee.frustumCulled=!1,ee.renderOrder=2,i.add(ee);let oe=0,pe=new _i,ye=new it,ae=new Ii,q={h,C:o,share:1,clouds:ee,photo(){let Q=Object.assign(document.createElement("canvas"),{width:720,height:720}),xe=Q.getContext("2d"),ve=(je,Ze)=>[(je- -11200)/17200*720,(Ze- -11600)/17200*720],Pe=C/17200*720;for(let[je,Ze,dt]of[[T,-C,-C],[m,0,-C],[w,-C,0],[E,0,0]])xe.drawImage(je.image,...ve(Ze,dt),Pe+1,Pe+1);xe.globalCompositeOperation="saturation",xe.fillStyle="#777",xe.globalAlpha=.75,xe.fillRect(0,0,720,720),xe.globalAlpha=.55,xe.globalCompositeOperation="soft-light",xe.fillStyle="#ffe9b8",xe.fillRect(0,0,720,720),xe.globalAlpha=.26,xe.globalCompositeOperation="screen",xe.fillStyle="#e8d6a8",xe.fillRect(0,0,720,720),xe.globalAlpha=1,xe.globalCompositeOperation="source-over";let ue=ve(-9200,-9900),Me=ve(bi.x,bi.z);return xe.strokeStyle="#c3240f",xe.lineWidth=9,xe.lineCap="round",xe.setLineDash([26,20]),xe.beginPath(),xe.moveTo(...ue),xe.lineTo(Me[0]-40,Me[1]-43),xe.stroke(),xe.setLineDash([]),xe.lineWidth=10,xe.beginPath(),xe.ellipse(Me[0],Me[1],50,44,.3,.2,6.6),xe.stroke(),xe.save(),xe.translate(ue[0]+30,ue[1]+32),xe.rotate(Math.atan2(Me[1]-ue[1],Me[0]-ue[0])),xe.fillStyle="#c3240f",xe.fillRect(-9,-48,18,96),xe.fillRect(-44,-8,84,16),xe.fillRect(-46,-20,13,40),xe.restore(),{c:Q,a:ue,b:Me,N:720}},inside(X){let K=0;for(let he of o){let D=X.x-he.x,Q=X.z-he.z,xe=he.s*.33;if(Math.abs(D)>xe||Math.abs(Q)>xe)continue;let ve=(X.y-he.y+he.s*.02)*1.35,Pe=Math.hypot(D,ve,Q)/xe;Pe<1&&(K=Math.max(K,Math.min(1,(1-Pe)*2.6)))}return K},update(X,K,he){ye.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),pe.setFromProjectionMatrix(ye);for(let Q of $)ae.center.copy(Q.box[0]).sub(K),ae.radius=Q.box[1],Q.visible=he.isXR?!0:pe.intersectsSphere(ae);if(p.position.set(0,0,0),oe-- >0)return;oe=6;for(let Q of o)Q.d=(Q.x-K.x)**2+(Q.y-K.y)**2+(Q.z-K.z)**2;o.sort((Q,xe)=>xe.d-Q.d);let D=0;for(let Q of o)q.share<1&&(Q.id*37+Math.round(Q.s))%100>q.share*100||(J.iP.setXYZW(D,Q.x,Q.y,Q.z,Q.s),J.iD.setXY(D++,Q.id,Q.m));J.g.instanceCount=D,J.iP.needsUpdate=J.iD.needsUpdate=!0}};return q}var _t={p51:{props:[[0,-.2,-2.91,1.42]],eye:[0,.52,.7],name:"\u05DE\u05D5\u05E1\u05D8\u05E0\u05D2 P-51",max:190,roll:1.75,turn:.92,hull:100,rockets:6,guns:[[-2.45,-.95,-1.2],[-2.2,-.95,-1.2],[2.2,-.95,-1.2],[2.45,-.95,-1.2]],note:"\u05D4\u05DE\u05D4\u05D9\u05E8 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#16181a"},spit:{props:[[0,2.03,-4.33,1.55]],eye:[0,2.72,.02],name:"\u05E1\u05E4\u05D9\u05D8\u05E4\u05D9\u05D9\u05E8",max:172,roll:2.25,turn:1.12,hull:85,rockets:4,guns:[[-2.1,-.95,-2.2],[2.1,-.95,-2.2],[-3.1,-.9,-1.4],[3.1,-.9,-1.4]],note:"\u05D4\u05D6\u05E8\u05D9\u05D6 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#1a1613"},f6f:{props:[[0,2.43,-3.68,1.98]],eye:[0,3.6,.16],name:"\u05D4\u05DC\u05E7\u05D8 F6F",max:160,roll:1.5,turn:.86,hull:150,rockets:8,guns:[[-2.6,-1.35,-1.4],[-2.3,-1.35,-1.4],[2.3,-1.35,-1.4],[2.6,-1.35,-1.4]],note:"\u05D4\u05D7\u05D6\u05E7 \u05D1\u05D9\u05D5\u05EA\u05E8, 8 \u05E8\u05E7\u05D8\u05D5\u05EA",blade:"#121314"},fw:{props:[[0,.19,-2.55,1.65]],eng:[[0,.2,-2]],span:5.25,len:[-2.6,5],hits:[[0,.35,.9,.75,.85,3.6,"body"],[0,-.1,-.2,5.1,.4,1.1,"wing"]],mid:[0,.2,.5],hp:28},bf:{props:[[0,1.87,-3.47,1.5]],eng:[[0,1.9,-2.6]],span:4.96,len:[-3.8,4.9],hits:[[0,2,.2,.7,.85,4,"body"],[0,1.65,-.7,4.9,.4,1.1,"wing"]],mid:[0,1.9,0],hp:24},he:{props:[[-2.71,-.46,-7.72,1.68],[2.63,-.46,-7.72,1.68]],eng:[[-2.7,-.4,-6],[2.65,-.4,-6]],span:11.3,len:[-8.8,8.2],hits:[[-2.7,-.4,-5.6,.95,.95,2.1,"e0"],[2.65,-.4,-5.6,.95,.95,2.1,"e1"],[0,.5,0,1.05,1.35,8.3,"body"],[-6.2,.1,-3.6,5.2,.5,1.9,"w0"],[6.2,.1,-3.6,5.2,.5,1.9,"w1"]],mid:[0,.2,0],guns:[[0,2.1,-.4],[0,-1.3,0]]},ju:{props:[[-2.69,-.2,-5.98,1.84],[2.69,-.2,-5.98,1.84]],eng:[[-2.7,-.1,-4.6],[2.7,-.1,-4.6]],span:10,len:[-6.7,7.8],hits:[[-2.7,-.15,-4,.95,.95,2.2,"e0"],[2.7,-.15,-4,.95,.95,2.2,"e1"],[0,.3,.5,1,1.2,7.2,"body"],[-5.8,.2,-1.6,4.6,.5,2,"w0"],[5.8,.2,-1.6,4.6,.5,2,"w1"]],mid:[0,.2,0],guns:[[0,1.4,-3],[0,-1,-3]]}},gh=i=>`vec4 q=texture2D(uA,vU); vec3 t=q.rgb; vec3 n=normalize(gl_FrontFacing?vN:-vN); float g=vM.y, n1=ns(vL*3.1), n2=ns(vL*vec3(21.,21.,7.)); t*=.90+.2*n1; t=mix(t,t*.72,smoothstep(.62,.9,n2)*.5); float soot=vD.y*smoothstep(1.4,.2,abs(vS))*(.55+.45*n1); t=mix(t,vec3(.012),clamp(soot,0.,.93)); float bright=dot(t,vec3(.33)); ${i?"float olive=smoothstep(.25,.5,vD.w+uUp)*smoothstep(.42,.36,abs(vL.x))*step(vL.z,uZ); t=mix(t,vec3(.062,.068,.034)*(.75+.5*n1),olive*.96);":""} float ro=mix(${i?".42,.55":".40,.52"},n2); vec3 f0=vec3(.045)+t*smoothstep(.45,.75,bright)*.25; if(g>.5){ t=vec3(.02,.03,.035); ro=.08; f0=vec3(.16); } c=lit(vP,n,t,ro,f0,vA,1.)+vec3(1.,.8,.5)*vD.z; ${i?"":"c=air(c,vP);"}`;async function vh(i,e){let t={},n={};await Promise.all(Object.keys(_t).map(async f=>{t[f]=await oi(f+".webp",{size:rn&&f in{p51:1,spit:1,f6f:1}?1024:0}),e()}));let s="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; float part=floor(mat.x*255.+.5); vM=vec2(part,mat.y); vD=dm; vS=uE.y>.5?min(abs(position.x-uE.x),abs(position.x+uE.x))+max(0.,uE.z-position.z)*.2:position.x*1.5;",r="float br=floor(dm.x+.5); bool off=dm.w>.5?abs(part-dm.w)>.5:((part>.5&&part<1.5&&mod(br,2.)>.5)||(part>1.5&&br>1.5)); if(off) gl_Position=vec4(2.,2.,2.,0.);",a={};for(let f of Object.keys(_t)){let S=_t[f],A={uA:{value:t[f]},uE:{value:ge(S.eng?.length===2?2.7:0,S.eng?.length===2?1:0,S.eng?.[0][2]||0)}};a[f]=["","_low"].map(M=>{let T=us(f+M,!0),E=14,m={};for(let L of["r0","r1","r2","dm"])m[L]=new xi(new Float32Array(E*4),4),m[L].setUsage(Hi),T.setAttribute(L,m[L]);T.instanceCount=0;let w=new ht(T,Wt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",s,gh(!1),{side:Gt,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm; uniform vec3 uE;",def:"uniform sampler2D uA;",u:A,vend:r}));return w.frustumCulled=!1,w.renderOrder=-6,i.add(w),{g:T,t:m,m:w,n:0,N:E}})}let l=Vi(48,{r0:4,r1:4,r2:4,col:4}),u=new ht(l.g,Wt("varying vec2 vU; varying vec4 vC;","mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position*2.,1.)).xyz; vU=position.xy*2.; vC=col;","float r=length(vU); if(r>1.||r<.07) discard; float a=atan(vU.y,vU.x); float b=.5+.5*cos(a*3.+vC.w); float w=mix(.075,.26,pow(b,3.)*(.5+.5*sin(uT*2.1+vC.w))); w*=smoothstep(1.,.96,r)*(.55+.45*smoothstep(.95,.2,r)); vec3 v=normalize(vP); c=mix(vC.rgb,vec3(.85,.62,.06),smoothstep(.90,.92,r)); c=c*(vec3(.5,.6,.75)+SC*.5)+SC*.35*pow(abs(sin(a+uT*.7)),40.)*.35; al=w; c=air(c,vP);",{blend:bn,side:Gt,vdef:"attribute vec4 r0,r1,r2,col;"}));u.frustumCulled=!1,u.renderOrder=4,i.add(u);let h=0,p=new it,d=ge(1,1,1),o=ge(),x=new it,_=(f,S,A)=>{let M=A.elements;f.r0.setXYZW(S,M[0],M[4],M[8],M[12]),f.r1.setXYZW(S,M[1],M[5],M[9],M[13]),f.r2.setXYZW(S,M[2],M[6],M[10],M[14])},y=new ot("#1a1a1a"),v={};for(let f of["p51","spit","f6f"]){let S=new ht(us(f+"_own"),Wt("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=vec4(0.,uSoot*smoothstep(1.2,-2.5,position.z),0.,nor.y); vS=position.x*.8;",gh(!0),{vdef:"attribute vec4 nor,mat; uniform float uSoot;",def:"uniform sampler2D uA; uniform float uUp,uZ;",u:{uA:{value:t[f]},uSoot:{value:0},uUp:{value:0},uZ:{value:f==="p51"?0:-99}}}));S.frustumCulled=!1,S.visible=!1,S.matrixAutoUpdate=!1,S.renderOrder=-19,i.add(S),v[f]=S}return{own:v,map:t,photos(f){let S={},T=new cn(640,380,{samples:4}),E=new Xn,m=new an(17,640/380,1,200),w=new Uint8Array(640*380*4),L=new ot,R=f.getClearAlpha();f.getClearColor(L);let O=ge(),F=new Pt().setFromEuler(new Mn(.85,-2.45,.12,"YXZ")),C=On.uO.value.clone();On.uO.value.set(0,0,0);for(let H of["p51","spit","f6f"]){let $=ge(..._t[H].props[0].slice(0,2),.8).applyQuaternion(F);this.begin(),this.put(H,ge(0,0,H==="f6f"?-29:-26).sub($),F,O,{fine:!0}),this.end();let re=[a[H][0].m,u];for(let oe of re)E.add(oe);f.setRenderTarget(T),f.setClearColor(0,0),f.clear(),f.render(E,m),f.readRenderTargetPixels(T,0,0,640,380,w);for(let oe of re)i.add(oe);let z=Object.assign(document.createElement("canvas"),{width:640,height:380}),J=z.getContext("2d"),ee=J.createImageData(640,380);for(let oe=0;oe<380;oe++)ee.data.set(w.subarray((379-oe)*640*4,(380-oe)*640*4),oe*640*4);for(let oe=0;oe<ee.data.length;oe++)oe%4<3&&(ee.data[oe]=255*(ee.data[oe]/255)**.72);J.putImageData(ee,0,0),S[H]=z}return f.setRenderTarget(null),f.setClearColor(L,R),On.uO.value.copy(C),T.dispose(),S},begin(){for(let f in a)for(let S of a[f])S.n=0;h=0},put(f,S,A,M,T={}){o.copy(S).sub(M);let E=o.length(),m=a[f][E<(rn?260:480)||T.fine?0:1];m.n>=m.N||(p.compose(o,A,d),_(m.t,m.n,p),m.t.dm.setXYZW(m.n++,T.broken||0,T.soot||0,T.flash||0,T.only||0),T.only||_t[f].props.forEach((w,L)=>{T.dead?.[L]||h>=48||(x.makeScale(w[3],w[3],w[3]).setPosition(w[0],w[1],w[2]).premultiply(p),_(l,h,x),l.col.setXYZW(h++,.03,.03,.03,(S.x*.01+L*2)%6))}))},spin(f,S){let A=_t[f].props[0];x.makeScale(A[3],A[3],A[3]).setPosition(A[0],A[1],A[2]-.02).premultiply(S),h<48&&(_(l,h,x),l.col.setXYZW(h++,.02,.02,.02,1))},end(){for(let f in a)for(let S of a[f]){S.g.instanceCount=S.n,S.m.visible=S.n>0;for(let A in S.t)S.t[A].needsUpdate=!0}l.g.instanceCount=h;for(let f of["r0","r1","r2","col"])l[f].needsUpdate=!0}}}var Wi=(i,e,t="")=>i.font=`${t} ${e}px Secular, sans-serif`,lg=()=>{let i=document.createElement("canvas");i.width=i.height=2048;let e=i.getContext("2d"),t=512;e.fillStyle="#0b0c0d",e.fillRect(0,0,2048,2048),e.textAlign="center",e.textBaseline="middle";let n="#dfe6c4",s=(a,l)=>{let u=a%4*t+t/2,h=Math.floor(a/4)*t+t/2;e.save(),e.translate(u,h);let p=e.createRadialGradient(0,-60,30,0,0,260);p.addColorStop(0,"#1b1d1f"),p.addColorStop(1,"#0a0b0c"),e.fillStyle=p,e.beginPath(),e.arc(0,0,254,0,7),e.fill();let{a0:d=-135,a1:o=135,n:x=10,sub:_=5,from:y=0,by:v=1,size:f=52,bands:S=[],name:A="",unit:M=""}=l;for(let[T,E,m]of S){e.strokeStyle=m,e.lineWidth=14,e.beginPath();let w=L=>(d+(o-d)*L-90)*Math.PI/180;e.arc(0,0,238,w(T),w(E)),e.stroke()}e.strokeStyle=n;for(let T=0;T<=x*_&&!(l.full&&T===x*_);T++){let E=(d+(o-d)*T/(x*_))*Math.PI/180,m=T%_===0;e.lineWidth=m?9:4,e.beginPath(),e.moveTo(Math.sin(E)*244,-Math.cos(E)*244),e.lineTo(Math.sin(E)*(m?204:222),-Math.cos(E)*(m?204:222)),e.stroke(),m&&!(l.skip&&T/_%2)&&(e.fillStyle=n,Wi(e,f),e.fillText(String(Math.round((y+v*T/_)*10)/10),Math.sin(E)*160,-Math.cos(E)*160+4))}e.fillStyle="#b8bda5",Wi(e,32),e.fillText(A,0,l.ny??78),Wi(e,25),e.fillText(M,0,(l.ny??78)+36),l.more?.(),e.restore()};s(0,{a0:-150,a1:150,n:8,from:0,by:100,size:46,name:"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",unit:"\u05E7\u05DE\u05F4\u05E9",bands:[[.75,1,"#a5281c"],[.2,.6,"#3f7d46"]]}),s(1,{a0:0,a1:360,n:10,sub:5,full:1,name:"\u05D2\u05D5\u05D1\u05D4",unit:"\xD7100 \u05DE\u05F3",ny:66}),s(3,{a0:-170,a1:170,n:8,sub:4,from:-40,by:10,size:40,name:"\u05D8\u05D9\u05E4\u05D5\u05E1",unit:"\u05DE\u05F3 \u05DC\u05E9\u05E0\u05D9\u05D9\u05D4",ny:56}),s(4,{a0:-40,a1:40,n:2,sub:2,from:0,by:0,size:1,name:"",more(){e.fillStyle="#d9dcc8",e.strokeStyle="#d9dcc8",e.lineWidth=6,e.strokeRect(-120,96,240,50),Wi(e,40),e.fillText("L",-170,-60),e.fillText("R",170,-60),Wi(e,28),e.fillText("\u05E4\u05E0\u05D9\u05D9\u05D4",0,30)}}),s(6,{n:6,from:10,by:10,name:"\u05DC\u05D7\u05E5",unit:"\u05D0\u05D9\u05E0\u05E5\u05F3",bands:[[.55,.8,"#3f7d46"],[.9,1,"#a5281c"]]}),s(7,{n:5,from:0,by:10,name:"\u05E1\u05DC\u05F4\u05D3",unit:"\xD7100",bands:[[.4,.6,"#3f7d46"]]}),s(8,{n:4,from:0,by:40,size:62,name:"\u05DE\u05D9\u05DD",unit:"\xB0C",bands:[[.6,.78,"#3f7d46"],[.85,1,"#a5281c"]]}),s(9,{n:4,from:0,by:25,size:62,name:"\u05E9\u05DE\u05DF",unit:"",bands:[[.5,.8,"#3f7d46"]]}),s(10,{n:4,sub:2,from:0,by:25,size:62,name:"\u05D3\u05DC\u05E7",unit:"%"}),s(11,{a0:0,a1:360,n:12,full:1,skip:1,size:58,name:"",unit:""});{e.save(),e.translate(t*1.5,t*1.5),e.fillStyle="#101214",e.beginPath(),e.arc(0,0,254,0,7),e.fill(),e.strokeStyle=e.fillStyle=n;for(let a=0;a<72;a++){let l=a*5*Math.PI/180;e.save(),e.rotate(l),e.lineWidth=a%2?4:7,e.beginPath(),e.moveTo(0,-244),e.lineTo(0,a%2?-226:-212),e.stroke(),a%6===0&&(Wi(e,a%18?46:66),e.fillText(["N","3","6","E","12","15","S","21","24","W","30","33"][a/6],0,-172)),e.restore()}e.restore()}["GUNS","SIGHT","PITOT","FUEL","LIGHTS","RADIO","PUMP","ROCKETS"].forEach((a,l)=>{e.fillStyle="#111",e.fillRect(1024+l%4*256,1536+Math.floor(l/4)*64,256,64),e.fillStyle="#d6d2bd",Wi(e,44),e.fillText(a,1152+l%4*256,1570+Math.floor(l/4)*64)}),["THROTTLE","ELECTRIC"].forEach((a,l)=>{let u=1024+l*512;e.fillStyle="#16171a",e.fillRect(u,1664,512,128),e.strokeStyle="#8d897d",e.lineWidth=5,e.strokeRect(u+12,1676,488,104),e.fillStyle="#d6d2bd",Wi(e,62),e.fillText(a,u+256,1732)});let r=new Li(i);return r.flipY=!1,r.colorSpace=Jt,r.anisotropy=8,r},Ys=(i,e,t,n={})=>{let s=Object.assign(document.createElement("canvas"),{width:t,height:Math.round(t*e/i)}),r=s.getContext("2d"),a=new Li(s);a.colorSpace=Jt,a.anisotropy=8;let l=new ht(new Sn(i,e),new jt({transparent:!0,depthTest:n.test??!1,depthWrite:!1,uniforms:{t:{value:a},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float a; varying vec2 u; void main(){ vec4 c=texture2D(t,u); c.rgb=mix(c.rgb*12.92,1.055*pow(c.rgb,vec3(.41667))-.055,step(.0031308,c.rgb)); gl_FragColor=vec4(c.rgb,c.a*a); }"})),u="";return l.draw=(h,p)=>{h=String(h),h!==u&&(u=h,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,s.width,s.height),r.direction="rtl",r.textAlign="center",r.textBaseline="middle",p(r,s.width,s.height),a.needsUpdate=!0)},l.cv=s,l},Wo={p51:{in:"#5d6a3c",out:"#aeb2ae"},spit:{in:"#6d7f68",out:"#54452f"},f6f:{in:"#4d5b3a",out:"#22344a"}};async function xh(i,e){let t=new qn;t.matrixAutoUpdate=!1,i.add(t);let n=lg(),s=rn?1024:2048,r=new cn(s,s,{depthBuffer:!0,format:Rr,type:yn});r.depthTexture=new Yn(s,s,Cn),r.depthTexture.compareFunction=Ur,r.depthTexture.magFilter=r.depthTexture.minFilter=on;let a={uM:{value:new it},uSh:{value:r.depthTexture},uShM:{value:new it},uF:{value:n},uN:{value:Array.from({length:12},()=>new ut)},uAtt:{value:new ut},uIn:{value:new ot(Wo.p51.in)},uOut:{value:new ot(Wo.p51.out)},uFlash:{value:0},uWarn:{value:new ut}},l="varying vec3 vN,vL; varying vec2 vU; varying vec4 vM; varying float vA;",u="vec4 l=modelMatrix*vec4(position,1.); vL=l.xyz; vP=(uM*l).xyz; vN=mat3(uM)*mat3(modelMatrix)*nor.xyz; vU=uv; vM=mat; vA=nor.w;",h=`vec3 n=normalize(gl_FrontFacing?vN:-vN); float k=floor(vM.a*255.+.5); vec3 t=vM.rgb*vM.rgb; float ro=.6; vec3 f0=vec3(.035); float g1=ns(vL*17.), g2=ns(vL*90.), g3=${rn?"fract(sin(dot(floor(vL.xy*420.),vec2(12.9,78.2)))*43758.5)*.4+.3":"ns(vL*420.)"};
    if(k==5.) { t=uIn*(.86+.24*g1); ro=.62; } if(k==7.) { t=uOut*(.8+.24*g1); ro=.5; }
    if(k==0.||k==5.||k==7.){ float w=smoothstep(.70,.86,g2*.55+g1*.5)*.75; t=mix(t,vec3(.34,.34,.32),w); ro=mix(ro,.36,w); f0=mix(f0,vec3(.4),w); t*=.93+.12*g3; }
    if(k==1.){ ${rn?"n=normalize(n+(vec3(g2,g3,g1)-.5)*.2);":"n=normalize(n+(vec3(ns(vL*900.),ns(vL*900.+7.),ns(vL*900.+13.))-.5)*.35);"} t*=.85+.4*g2; ro=.55; f0=vec3(.04); } if(k==2.){ f0=t*.85; t*=.25; ro=.30+.2*g2; } if(k==3.){ t*=.7+.55*g1*g2+.2*g3; ro=.5+.2*g1; }
    vec3 em=vec3(0.); if(k==6.){ float on=vM.r>vM.g?uWarn.x:uWarn.y; em=t*on*4.; ro=.15; }
    vec4 q=uShM*vec4(vL,1.); vec3 s=q.xyz*.5+.5; float nl=dot(n,uSun), sh=1.; if(s.x>.001&&s.x<.999&&s.y>.001&&s.y<.999&&s.z<1.){ float b=.0016+.0022*(1.-clamp(nl,0.,1.)), e=${(1.1/(rn?1024:2048)).toFixed(6)}; sh=(texture(uSh,vec3(s.xy+vec2(-e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(-e,e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,e),s.z-b)))*.25; }
    if(k==4.){ vec2 u2=vU; vec2 cell=floor(vU*4.); float id=cell.y*4.+cell.x; vec2 p=(fract(vU*4.)*2.-1.)*vec2(1.,-1.); float r=length(p); vec3 lum=vec3(.86,.88,.72);
      if(cell.y<2.5){ if(id==5.){ float a=-uN[5].x, cs=cos(a), sn=sin(a); vec2 w=mat2(cs,sn,-sn,cs)*p; u2=(cell+(w*vec2(1.,-1.)*.5+.5))*.25; } t=textureGrad(uF,u2,dFdx(vU),dFdy(vU)).rgb;
        if(id==2.){ float cs=cos(uAtt.y), sn=sin(uAtt.y); vec2 w=mat2(cs,-sn,sn,cs)*p; float y=w.y+uAtt.x*.95; float aa=fwidth(y); t=mix(vec3(.13,.075,.035),vec3(.10,.24,.42),smoothstep(-aa,aa,y)); t=mix(t,lum,smoothstep(.016+aa,.016,abs(y))); for(int i=-2;i<3;i++) if(i!=0) t=mix(t,lum,smoothstep(.01+aa,.01,abs(y-float(i)*.22))*step(abs(w.x),.24)); t=mix(t,vec3(1.,.72,.1),smoothstep(.03,.02,abs(p.y))*step(.12,abs(p.x))*step(abs(p.x),.55)); t=mix(t,vec3(1.,.72,.1),smoothstep(.055,.045,r)); t*=smoothstep(1.,.93,r); }
        else { vec2 N; for(int i=0;i<12;i++) if(float(i)==id) N=uN[i]; float aa=fwidth(p.x)*1.2; if(id==5.){ t=mix(t,vec3(1.,.72,.1),smoothstep(.03+aa,.03,abs(p.x))*step(.35,p.y)); } else { vec2 d=vec2(sin(N.x),cos(N.x)); float al2=dot(p,d), w=abs(dot(p,vec2(d.y,-d.x))); float wd=mix(.055,.014,clamp(al2/.86,0.,1.)); if(id==1.||id==11.){ vec2 e=vec2(sin(N.y),cos(N.y)); float a2=dot(p,e), w2=abs(dot(p,vec2(e.y,-e.x))); t=mix(t,lum,smoothstep(.07+aa,.07,w2)*step(0.,a2)*step(a2,.5)); } float nd=smoothstep(wd+aa,wd,w)*step(-.2,al2)*step(al2,.88); t*=1.-.5*smoothstep(wd*2.+.05,wd,abs(dot(p-vec2(.03,-.04),vec2(d.y,-d.x))))*step(-.2,al2)*step(al2,.88); t=mix(t,lum,nd); t=mix(t,vec3(.02),smoothstep(.095+aa,.095,r)); if(id==4.){ vec2 bq=p-vec2(N.y,-.47+N.y*N.y*.3); t=mix(t,vec3(.03),smoothstep(.09,.08,length(bq))); t+=.3*smoothstep(.04,.0,length(bq-vec2(-.02,.03))); } } }
        em=t*.10; ro=.06; f0=vec3(.05); t*=.8; } else { t=texture2D(uF,vU).rgb; ro=.5; } }
    c=lit(vP,n,t,ro,f0*(k==4.?1.:vA*vA),vA*.72,sh*smoothstep(-.02,.12,nl))+em+t*vec3(1.,.62,.25)*uFlash*smoothstep(.2,-.9,vL.z)*max(0.,n.y*.5+.6)*1.6; c=mix(c,vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.08,1.,.86),smoothstep(-.34,-.75,vL.y)*(k==5.?.25:.8));`,p=Wt(l,u,h,{side:Gt,prec:`precision highp sampler2DShadow; uniform sampler2DShadow uSh;
`,vdef:"attribute vec4 nor,mat; uniform mat4 uM;",def:"uniform sampler2D uF; uniform mat4 uShM; uniform vec2 uN[12]; uniform vec2 uAtt,uWarn; uniform vec3 uIn,uOut; uniform float uFlash;",u:a}),d=z=>{let J=new ht(us(z),p);return J.frustumCulled=!1,J.visible=!0,J.renderOrder=-20,i.add(J),J},o=d("cab"),x={p51:d("cab_p51"),spit:d("cab_spit"),f6f:d("cab_f6f")},_={a:d("cab_stick"),b:d("cab_spade")},y=d("cab_lever");y.position.set(-.327,-.56,-.36);for(let z in _)_[z].position.set(0,-.93,-.3);let v=new jt({side:Gt,uniforms:{m:a.uShM},vertexShader:"uniform mat4 m; void main(){ gl_Position=m*modelMatrix*vec4(position,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),f=new Xn,S=[o,x.p51,x.spit,x.f6f,_.a,_.b,y].map(z=>{let J=new ht(z.geometry,v);return J.frustumCulled=!1,J.matrixAutoUpdate=!1,f.add(J),[z,J]}),A=new ks(-1.05,1.05,1.05,-1.05,.1,4),M=ge(),T=new Pt,E=new is,m=new Ht;{let z=[-.13,-.262,-1.06],J=[.13,-.262,-1.06],ee=[.13,.165,-.66],oe=[-.13,.165,-.66],pe=[-.372,-.36,-.5],ye=[.372,-.36,-.5],ae=[-.2,.2,-.5],q=[.2,.2,-.5],X=[[z,J,ee],[z,ee,oe],[pe,z,oe],[pe,oe,ae],[J,ye,q],[J,q,ee]];m.setAttribute("position",new bt(X.flat(2),3)),m.computeVertexNormals()}let w=Array.from({length:6},()=>new Dt(0,0,0,0)),L=new ht(m,Wt("varying vec3 vN,vL;","vL=position; vP=(uM*vec4(position,1.)).xyz; vN=mat3(uM)*normal;","vec3 v=normalize(vP), n=normalize(vN); if(dot(n,v)>0.) n=-n; float s=max(dot(v,uSun),0.); float f=.02+.4*pow(1.-abs(dot(n,v)),4.); float scr=smoothstep(.80,.98,ns(vL*vec3(240.,14.,14.)))*pow(s,3.)*.5+pow(s,24.)*.10*(.6+.8*ns(vL*60.)); c=sky(reflect(v,n))*f+SC*scr*.5; al=f*.5+scr*.10; for(int i=0;i<6;i++){ vec4 h=uH[i]; if(h.w<.5) continue; vec2 q=(vL-h.xyz).xy*vec2(1.,1.35); float r=length(q), a=atan(q.y,q.x); float ray=pow(abs(sin(a*4.5+h.w*7.+sin(r*90.+h.w)*.10)),26.)*smoothstep(.075,.01,r)+pow(abs(sin(a*7.+h.w*3.)),40.)*smoothstep(.045,.01,r); float ring=smoothstep(.0016,.0,abs(r-.020-.004*sin(a*5.+h.w)))*.7; float hole=smoothstep(.0085,.0065,r), rim=smoothstep(.016,.008,r); float k=clamp(ray*.5+ring+rim*.8,0.,1.); c=mix(c,vec3(.75,.85,.95)*(.5+s),k); al=max(al,k*.75); c=mix(c,vec3(.02),hole); al=mix(al,.35,hole); }",{side:Gt,blend:Rn,vdef:"uniform mat4 uM;",def:"uniform vec4 uH[6];",u:{uM:a.uM,uH:{value:w}},end:Gi}));L.frustumCulled=!1,L.renderOrder=8,i.add(L);let R=0,O={uM:a.uM,uI:{value:new it},uOn:{value:1},uHit:{value:0}},F=new ht(new Sn(.118,.135),Wt("varying vec3 vL; varying vec2 vU;","vL=(modelMatrix*vec4(position,1.)).xyz; vP=(uM*vec4(vL,1.)).xyz; vU=uv;","vec3 e=(uI*vec4(cameraPosition,1.)).xyz, d=normalize(vL-e); vec2 q=d.xy/-d.z; float r=length(q), w=fwidth(q.x)*.9+.0004; float a=atan(q.y,q.x); float k=smoothstep(w,0.,abs(r-.052))*step(.18,abs(sin(a*2.)))+smoothstep(w*1.9+.0008,w*.6,r)+smoothstep(w,0.,abs(q.y))*step(.058,abs(q.x))*step(abs(q.x),.074)+smoothstep(w,0.,abs(q.x))*step(-.074,q.y)*step(q.y,-.058); vec3 am=mix(vec3(3.4,1.35,.18),vec3(4.,.25,.1),uHit); vec2 b=abs(vU-.5)*2.; float edge=smoothstep(.93,1.,max(b.x,b.y)); c=am*k*1.5+am*exp(-r*r*520.)*.03+vec3(.5,.6,.62)*edge*.5+sky(vec3(d.x,abs(d.y),d.z))*.03; al=clamp(k,0.,1.)*.5+edge*.35+.05;",{side:Gt,blend:Rn,vdef:"uniform mat4 uM;",def:"uniform mat4 uI; uniform float uHit;",u:O,end:Gi}));F.position.set(0,-.083,-.655),F.rotation.x=-.6,F.frustumCulled=!1,F.renderOrder=9,i.add(F);let C=[-1,1].map(z=>{let J=Ys(.152,.068,640,{test:!0});return J.position.set(z*.205,-.2025,-.6495),J.rotation.set(-.12,-z*.22,0,"YXZ"),J.renderOrder=3,t.add(J),J}),H="p51",$=new it,re={u:a,cab:o,fr:x,stick:_,lever:y,words:C,glass:L,sight:O,G:t,get kind(){return H},dress(z){H=z;for(let J in x)x[J].visible=J===z;_.a.visible=z!=="spit",_.b.visible=z==="spit",a.uIn.value.set(Wo[z].in),a.uOut.value.set(Wo[z].out)},hole(){let z=w[R++%6],J=Math.random(),ee=(Math.random()-.5)*.22;z.set(ee,Et(-.24,.14,J),Et(-1.06,-.66,J),1+Math.random()*5)},whole(){for(let z of w)z.w=0;R=0},pose(z,J,ee,oe,pe){a.uM.value.copy(z),O.uI.value.copy(z).invert(),t.matrix.copy(z),t.matrixWorldNeedsUpdate=!0;for(let ye in _)_[ye].rotation.set(oe*.24,0,-ee*.3);y.rotation.x=Et(.55,-.6,pe)},shade(z){T.copy(z).invert(),M.copy(hs).applyQuaternion(T),A.position.copy(M).multiplyScalar(2).add(ge(0,-.35,-.25)),A.up.set(Math.abs(M.y)>.9?1:0,Math.abs(M.y)>.9?0:1,0),A.lookAt(0,-.35,-.25),A.updateMatrixWorld(!0),a.uShM.value.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse);for(let[oe,pe]of S)pe.visible=oe.visible,oe.updateMatrixWorld(),pe.matrix.copy(oe.matrixWorld),pe.matrixWorldNeedsUpdate=!0;let J=e.getRenderTarget(),ee=e.xr.enabled;e.xr.enabled=!1,e.setRenderTarget(r),e.clear(),e.render(f,E),e.setRenderTarget(J),e.xr.enabled=ee}};return re.dress("p51"),re}async function _h(i){let e=await oi("boom.webp",{srgb:!1,aniso:2}),t=rn||$t,n=160,s=Vi(n,{a0:3,a1:3,tc:4}),r=new ht(s.g,Wt("varying vec2 vU; varying vec4 vC;","vec3 a=a0-uO,b=a1-uO, m=mix(a,b,position.y+.5), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=tc.w*(.020+length(m)*.0013); vP=m+s*position.x*w*2.+d*(position.y*w*.5); vU=position.xy*2.; vC=tc;","float x=abs(vU.x), y=vU.y*.5+.5; float core=smoothstep(.34,.06,x), glow=exp(-x*x*5.)*.35; float k=(core+glow)*smoothstep(0.,.35,y)*smoothstep(1.,.93,y)*smoothstep(5.,40.,length(vP)); c=mix(vC.rgb,vec3(1.,.95,.8),core*.65)*k*5.; al=k*.35;",{blend:Rn,vdef:"attribute vec3 a0,a1; attribute vec4 tc;",end:Gi.replace("gl_FragColor.a","1.")}));r.frustumCulled=!1,r.renderOrder=7,i.add(r);let a=t?210:420,l=Vi(a,{iP:4,iD:4,iC:4}),u=new ht(l.g,Wt("varying vec2 vU; varying vec4 vD,vC; varying vec3 vL;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,.001),f)), o=cross(f,r); float cs=cos(iD.y),sn=sin(iD.y); vec2 p=mat2(cs,sn,-sn,cs)*position.xy; vP=q+(r*p.x+o*p.y)*iP.w; vU=position.xy*2.; vD=iD; vC=iC; vL=vec3(dot(uSun,r*cs+o*sn),dot(uSun,-r*sn+o*cs),dot(uSun,f));",`float l=length(vU); if(l>1.4||(vD.w<1.5&&l>1.)) discard;
    if(vD.w>2.5){ float g=max(0.,exp(-l*l*4.5)-.011); float k=pow(g,7.); c=(vC.rgb*g*g*1.1+mix(vC.rgb,vec3(1.,.95,.8),.6)*k*7.)*vD.z; al=0.; } else if(vD.w>1.5){ float f=clamp(vD.x,0.,.999)*63., i=floor(f); vec2 u=vec2(vU.x,-vU.y)*.49+.5; vec4 a=texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+u)*.125), b=texture2D(uB,(vec2(mod(i+1.,8.),floor((i+1.)/8.+.001))+u)*.125), t=mix(a,b,f-i); if(t.a<.01) discard; float g=t.g; c=mix(vec3(.05,.042,.036),vec3(.16,.15,.14),smoothstep(.2,.9,vD.x))*(SC*pow(t.r,1.35)*.62+vec3(.36,.47,.66)*t.b*.8)+vec3(pow(g,1.5)*11.,pow(g,2.1)*6.4,pow(g,3.8)*3.); al=t.a*vD.z; c=air(c,vP); }
    else { float n=ns(vec3(vU*1.9+vD.y*7.,vD.x*2.+vD.y))*.62+ns(vec3(vU*4.7+vD.y*3.,vD.x*3.))*.38; if(vD.w>.5){ float y=l; al=smoothstep(.12,.8,(1.-l)*1.1+(n-.5)*1.5)*vD.z; vec3 h=mix(vec3(3.2,.42,.04),vec3(9.,4.6,1.3),smoothstep(.35,.95,al*(1.2-vD.x*.8))); c=h*al; al*=.55; c/=max(al,.01); }
      else { al=smoothstep(.10,.78,(1.-l)*1.15+(n-.5)*1.05)*vD.z; if(al<.008) discard; vec3 nn=normalize(vec3(vU*1.1+(n-.5)*1.3,sqrt(max(0.,1.-l*l))+.25)); float d=clamp(dot(nn,vL)*.6+.45,0.,1.); c=vC.rgb*(SC*d*.55+vec3(.36,.47,.66)*.8)+vec3(1.4,.4,.08)*vC.a*smoothstep(.45,.0,l)*n; } c=air(c,vP); }`,{blend:Rn,vdef:"attribute vec4 iP,iD,iC; uniform vec3 uSun;",def:"uniform sampler2D uB;",u:{uB:{value:e}},end:"gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(1.))*(vD.w>2.5?1.:gl_FragColor.a);"}));u.frustumCulled=!1,u.renderOrder=6,i.add(u);let h=[],p=t?70:140,d=new Oi,o=new Di(1,.06,.6).toNonIndexed();d.setAttribute("position",o.attributes.position),d.setAttribute("nor",o.attributes.normal);let x={};for(let ae of["r0","r1","r2"])x[ae]=new xi(new Float32Array(p*4),4),x[ae].setUsage(Hi),d.setAttribute(ae,x[ae]);d.instanceCount=0;let _=new ht(d,Wt("varying vec3 vN;","vec4 q=vec4(position,1.); vP=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); vN=vec3(dot(r0.xyz,nor),dot(r1.xyz,nor),dot(r2.xyz,nor));","c=air(lit(vP,normalize(vN),vec3(.07,.075,.07),.4,vec3(.25),1.,1.),vP);",{vdef:"attribute vec3 nor; attribute vec4 r0,r1,r2;"}));_.frustumCulled=!1,i.add(_);let y=Array.from({length:p},()=>({t:0,p:ge(),v:ge(),q:new Pt,a:ge(),w:0,s:1,hot:0})),v=0,f=t?12:22,S=t?40:64,A=new Ht,M=new Lt(new Float32Array(f*S*2*3),3),T=new Lt(new Float32Array(f*S*2*3),3),E=new Lt(new Float32Array(f*S*2*4),4),m=new Lt(new Float32Array(f*S*2*3),3),w=[];for(let ae=0;ae<f;ae++)for(let q=0;q+1<S;q++){let X=(ae*S+q)*2;w.push(X,X+1,X+2,X+2,X+1,X+3)}for(let[ae,q]of[["position",M],["dir",T],["rd",E],["rc",m]])q.setUsage(Hi),A.setAttribute(ae,q);A.setIndex(w);let L=new ht(A,Wt("varying vec4 vD; varying vec3 vC;","vec3 q=position-uO; vec3 s=cross(normalize(dir),-normalize(q)); s/=max(length(s),.12); vP=q+s*rd.x*rd.y; vD=rd; vC=rc;","float n=ns(vec3(vD.x*1.6,vD.w*.09,1.))*.6+ns(vec3(vD.x*3.7,vD.w*.23,5.))*.4; float e=1.-abs(vD.x); al=smoothstep(.02,.75,e+(n-.5)*.95)*vD.z*smoothstep(5.,45.,length(vP)); if(al<.006) discard; float d=clamp(.55-vD.x*.0+(n-.5)*.7,0.,1.); c=vC*(SC*d*.6+vec3(.36,.47,.66)*.75); c=air(c,vP);",{side:Gt,blend:Rn,vdef:"attribute vec3 dir,rc; attribute vec4 rd;",end:Gi}));L.frustumCulled=!1,L.renderOrder=5,i.add(L);let R=Array.from({length:f},()=>({on:!1,k:[],used:!1,age:0})),O=t?34:60,F=Vi(O,{iS:4}),C={uV:{value:ge()},uK:{value:0}},H=new ht(F.g,Wt("varying vec2 vU; varying float vA;","vec3 o=mod(iS.xyz*90.-uO,90.)-45.; vec3 d=normalize(uV+vec3(0.,0.,.001)); float L=length(uV)*.028; vec3 s=normalize(cross(d,-normalize(o+d*.01))); vP=o+d*(position.y*L)+s*position.x*(.010+.0011*length(o)); vU=position.xy*2.; float r=length(o); vA=smoothstep(4.,11.,r)*smoothstep(44.,26.,r)*iS.w*uK;","al=vA*(1.-vU.x*vU.x)*(1.-abs(vU.y)); if(al<.004) discard; c=vec3(.95,.97,1.);",{blend:bn,vdef:"attribute vec4 iS; uniform vec3 uV; uniform float uK;",u:C}));for(let ae=0;ae<O;ae++)F.iS.setXYZW(ae,Math.random(),Math.random(),Math.random(),ke(.15,.5));F.g.instanceCount=O,H.frustumCulled=!1,H.renderOrder=4,i.add(H);let $=[];{let ae=[],q=[],X=[],K=(Pe,ue,Me,je,Ze)=>{let dt=ge().crossVectors(ge().subVectors(ue,Pe),ge().subVectors(Me,Pe)).normalize();for(let Oe of[Pe,ue,Me])ae.push(Oe.x,Oe.y,Oe.z),q.push(dt.x,dt.y,dt.z),X.push(...je)},D=(Pe,ue)=>{let Me=Pe/18*6.2832,je=Math.sin(ue*1.5)*3.7*(1-.05*Math.abs(Math.sin(Me*18/2))*ue),Ze=Math.cos(ue*1.5)*2.7+5.4;return ge(Math.cos(Me)*je,Ze,Math.sin(Me)*je)};for(let Pe=0;Pe<18;Pe++)for(let ue=0;ue<5;ue++){let Me=Pe%3?[.78,.76,.68]:[.66,.64,.56],je=D(Pe,ue/5+.02),Ze=D(Pe+1,ue/5+.02),dt=D(Pe,(ue+1)/5),Oe=D(Pe+1,(ue+1)/5);K(je,Ze,dt,Me),K(Ze,Oe,dt,Me)}for(let Pe=0;Pe<18;Pe+=2){let ue=D(Pe,1),Me=ge(-ue.z,0,ue.x).normalize().multiplyScalar(.018);K(ue.clone().add(Me),ue.clone().sub(Me),ge(Pe<18/2?.16:-.16,.55,0),[.6,.58,.5])}let Q=[[.21,.62,.15,0,0,0,.1],[.13,.15,.13,0,.44,0,0],[.08,.5,.09,-.12,-.52,.02,.12],[.08,.5,.09,.12,-.52,.05,-.1],[.07,.46,.07,-.23,.34,0,.35],[.07,.46,.07,.23,.34,0,-.35]];for(let[Pe,ue,Me,je,Ze,dt,Oe]of Q){let ft=new _r(Pe*.8,ue,3,8).rotateZ(Oe).translate(je,Ze,dt).toNonIndexed(),xt=ft.attributes.position;for(let qe=0;qe<xt.count;qe+=3)K(...[0,1,2].map(st=>ge(xt.getX(qe+st),xt.getY(qe+st),xt.getZ(qe+st))),Ze>.4&&Pe>.1?[.12,.08,.05]:[.13,.13,.11])}let xe=new Ht;xe.setAttribute("position",new bt(ae,3)),xe.setAttribute("nor",new bt(q,3)),xe.setAttribute("col",new bt(X,3));let ve=Wt("varying vec3 vN,vC;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor; vC=col;","vec3 n=normalize(gl_FrontFacing?vN:-vN); c=lit(vP,n,vC,.8,vec3(.03),1.,1.); c+=vC*SC*max(0.,-dot(n,uSun))*.28; c=air(c,vP);",{side:Gt,vdef:"attribute vec3 nor,col;"});for(let Pe=0;Pe<8;Pe++){let ue=new ht(xe,ve);ue.visible=!1,ue.frustumCulled=!1,i.add(ue),$.push({o:ue,t:0,p:ge(),v:ge(),s:0})}}let re=new Nn,z=ge(),J=ge(),ee=new Pt,oe=new it,pe=0,ye={begin(){pe=0},wind(ae,q){C.uV.value.copy(ae),C.uK.value=q},tracer(ae,q,X,K,he=1){pe>=n||(s.a0.setXYZ(pe,ae.x-q.x*X,ae.y-q.y*X,ae.z-q.z*X),s.a1.setXYZ(pe,ae.x,ae.y,ae.z),s.tc.setXYZW(pe++,K[0],K[1],K[2],he))},puff(ae,q,X,K,he,D={}){h.length>=a-1&&h.shift(),h.push({p:ae.clone(),v:q?q.clone():ge(),s0:X,s1:K,life:he,t:0,a:D.a??.6,r:ke(0,6.28),k:D.kind||0,c:D.c||[.05,.047,.045],hot:D.hot||0,up:D.up||0,drag:D.drag??.8,fix:D.fix})},glow(ae,q,X,K=1,he=.07){ye.puff(ae,null,q,q*.6,he,{kind:3,c:X,a:K})},chunk(ae,q,X,K=.4,he=18){for(let D=0;D<X;D++){let Q=y[v++%p];Q.t=ke(2,5),Q.p.copy(ae),Q.v.copy(q).multiplyScalar(ke(.7,1)).add(z.randomDirection().multiplyScalar(ke(.2,1)*he)),Q.a.randomDirection(),Q.w=ke(4,16),Q.s=K*ke(.35,1.4),Q.hot=Math.random()<.2?1:0}},spark(ae,q,X=3){for(let K=0;K<X;K++)ye.puff(ae,z.randomDirection().multiplyScalar(ke(8,26)).add(q),ke(.5,1),.15,ke(.1,.28),{kind:3,c:[1,.62,.2],a:.8,drag:2});ye.glow(ae,ke(2,3.4),[1,.72,.32],.9,.06),Math.random()<.5&&ye.puff(ae,q,.5,ke(2,3.4),.5,{c:[.16,.16,.16],a:.4})},boom(ae,q,X=1){let K=J.copy(q).multiplyScalar(.45).clone();ye.puff(ae,K,17*X,30*X,2.6+X*.5,{kind:2,a:1,drag:.9}),ye.puff(ae,K,11*X,20*X,1.8,{kind:2,a:1,drag:1}),ye.L[ye.L.length-1].p.add(z.randomDirection().multiplyScalar(5*X)),ye.glow(ae,95*X,[1,.66,.32],1,.16),ye.glow(ae,34*X,[1,.9,.7],1,.11);for(let he=0;he<6*X;he++)ye.puff(ae,z.randomDirection().multiplyScalar(ke(12,34)*X).add(K),ke(2,4)*X,ke(8,15)*X,ke(2,4.2),{c:[.045,.042,.04],a:.7,hot:1,drag:1.3});for(let he=0;he<9*X;he++)ye.puff(ae,z.randomDirection().multiplyScalar(ke(30,75)*X).add(K),ke(.45,.95),.2,ke(.5,1.3),{kind:3,c:[1,.55,.15],a:.7,drag:1});ye.chunk(ae,q,Math.round(12*X),.9*X,34)},flak(ae){ye.puff(ae,null,5,10,.5,{kind:1,a:.9}),ye.glow(ae,40,[1,.7,.4],.8,.09);for(let q=0;q<3;q++)ye.puff(ae,z.randomDirection().multiplyScalar(7),6,ke(16,24),ke(5,8),{c:[.03,.03,.032],a:.8})},trail(ae={}){let q=R.find(X=>!X.on);return q||(q=R.filter(X=>!X.used).sort((X,K)=>K.age-X.age)[0]),q?(Object.assign(q,{on:!0,used:!0,k:[],age:0,w0:ae.w0??.7,w1:ae.w1??9,life:ae.life??9,a:ae.a??.8,c:ae.c||[.04,.038,.037],gap:ae.gap??14,id:Math.random()*90,len:0}),q):null},lay(ae,q,X=1){if(!ae)return;let K=ae.k[0];(!K||K.p.distanceTo(q)>ae.gap)&&(K&&(ae.len+=ae.gap),ae.k.unshift({p:q.clone(),t:0,s:ae.len,a:X}),ae.k.length>S-1&&ae.k.pop()),ae.tip=(ae.tip||ge()).copy(q),ae.now=X},drop(ae){ae&&(ae.used=!1)},jump(ae,q){let X=$.find(K=>K.t<=0);X&&(X.t=45,X.p.copy(ae),X.v.copy(q),X.s=0,X.a=ke(0,6))},clear(){for(let ae of $)ae.t=0;h.length=0;for(let ae of R)ae.on=ae.used=!1,ae.k.length=0;for(let ae of y)ae.t=0},L:h,update(ae,q,X){s.g.instanceCount=pe,r.visible=pe>0,s.a0.needsUpdate=s.a1.needsUpdate=s.tc.needsUpdate=!0;for(let D=h.length-1;D>=0;D--){let Q=h[D];if(Q.t+=ae/Q.life,Q.t>=1){h.splice(D,1);continue}Q.v.multiplyScalar(Math.exp(-Q.drag*ae)),Q.v.y+=Q.up*ae,Q.p.addScaledVector(Q.v,ae),Q.fix&&Q.p.add(Q.fix),Q.z=Q.p.distanceToSquared(q)}h.sort((D,Q)=>Q.z-D.z);let K=0;for(let D of h){let Q=D.k===2?Et(D.s0,D.s1,D.t):Et(D.s0,D.s1,1-(1-D.t)**2.2),xe=D.k===3?Le((Math.sqrt(D.z)-Q*.9)/(Q*(D.life>.4?60:3)+1)):Le((Math.sqrt(D.z)-Q*.15)/(Q*.6));l.iP.setXYZW(K,D.p.x,D.p.y,D.p.z,Q),l.iD.setXYZW(K,D.t,D.r,D.a*xe*(D.k===2?Math.min(1,(1-D.t)*4):D.k===3?1-D.t:Math.min(1,D.t*9)*Math.min(1,(1-D.t)*1.6)),D.k),l.iC.setXYZW(K++,D.c[0],D.c[1],D.c[2],D.hot*Math.max(0,1-D.t*3))}l.g.instanceCount=K,u.visible=K>0,l.iP.needsUpdate=l.iD.needsUpdate=l.iC.needsUpdate=!0,K=0;for(let D of y){if(D.t<=0)continue;D.t-=ae,D.v.y-=9.8*ae,D.v.multiplyScalar(1-.35*ae),D.p.addScaledVector(D.v,ae),D.q.premultiply(ee.setFromAxisAngle(D.a,D.w*ae)),D.hot&&Math.random()<.3&&ye.puff(D.p,null,.7,2.4,.8,{a:.4}),oe.compose(z.copy(D.p).sub(q),D.q,J.set(D.s,D.s,D.s));let Q=oe.elements;x.r0.setXYZW(K,Q[0],Q[4],Q[8],Q[12]),x.r1.setXYZW(K,Q[1],Q[5],Q[9],Q[13]),x.r2.setXYZW(K++,Q[2],Q[6],Q[10],Q[14])}d.instanceCount=K,_.visible=K>0;for(let D in x)x[D].needsUpdate=!0;for(let D of $){if(D.o.visible=D.t>0,D.t<=0)continue;D.t-=ae;let Q=Le((45-D.t-.9)/.9);D.v.y-=9.8*ae,D.v.multiplyScalar(Math.exp(-ae*Et(.25,1.7,Q))),D.p.addScaledVector(D.v,ae),D.p.y<X(D.p.x,D.p.z)&&(D.t=0);let xe=Math.sin(D.t*1.3+D.a)*.16,ve=Et(.12,1,Q);D.o.position.copy(D.p).sub(q),D.o.rotation.set(xe,D.a,xe*.7),D.o.scale.set(ve,1,ve)}let he=!1;R.forEach((D,Q)=>{if(!D.on){if(D.shown){for(let ve=0;ve<S*2;ve++)E.setXYZW(Q*S*2+ve,0,0,0,0);D.shown=!1,he=!0}return}D.age+=ae;for(let ve of D.k)ve.t+=ae;for(;D.k.length&&D.k[D.k.length-1].t>D.life;)D.k.pop();if(!D.k.length&&!D.used){D.on=!1;return}he=D.shown=!0;let xe=D.k.length;for(let ve=0;ve<S;ve++){let Pe=(Q*S+ve)*2,ue=ve===0&&D.used&&D.tip?{p:D.tip,t:0,s:D.len+(D.k[0]?D.k[0].p.distanceTo(D.tip):0),a:D.now}:D.k[Math.min(xe-1,D.used?ve-1:ve)];if(!ue){E.setXYZW(Pe,0,0,0,0),E.setXYZW(Pe+1,0,0,0,0);continue}let Me=D.k[Math.min(xe-1,(D.used?ve-1:ve)+1)]||ue,je=D.k[Math.max(0,(D.used?ve-1:ve)-1)]||ue;z.copy(je.p).sub(Me.p),z.lengthSq()<.01&&z.copy(ue.p).sub(Me.p),z.lengthSq()<.01&&z.set(0,1,0);let Ze=ue.t/D.life,dt=Et(D.w0,D.w1,Math.sqrt(Ze)),Oe=ve>=xe?0:D.a*ue.a*Math.min(1,(1-Ze)*1.5)*(ve===xe-1?0:1);for(let ft of[0,1])M.setXYZ(Pe+ft,ue.p.x,ue.p.y,ue.p.z),T.setXYZ(Pe+ft,z.x,z.y,z.z),E.setXYZW(Pe+ft,ft*2-1,dt,Oe,ue.s+D.id),m.setXYZ(Pe+ft,D.c[0],D.c[1],D.c[2])}}),L.visible=R.some(D=>D.on),he&&(M.needsUpdate=T.needsUpdate=E.needsUpdate=m.needsUpdate=!0)}};return ye}var cg=["engine","cabin","fire","gun","guntail","rocket","boom1","boom2","boom3"],ug=["start","bandits","six","kill1","kill2","kill3","wing","fighter","half","near","last","hurt","smoke","win","lose","down","again","rockets"],hg=[...cg,...ug.map(i=>"radio/"+i)].map(i=>[i,fetch(`assets/${i}.mp3`).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null)]),kr,qo,Xo=[],yh=0,Mh=0,mc,Ti,Ae,Ft,Hr,Vr,li={},Yo,gc,vc,Sh,Zs,bh=0,Th=null,xc=0,ds,qi=(i,e,t,n,s=Ft)=>{let r=Ae.createBufferSource(),a=Ae.createBiquadFilter(),l=Ae.createGain();return r.buffer=i,r.loop=!0,t&&(r.loopStart=e,r.loopEnd=t),a.type="lowpass",a.frequency.value=6e3,l.gain.value=n,r.connect(a).connect(l).connect(s),r.start(0,e),{s:r,g:l.gain,f:a.frequency,r:r.playbackRate,stop(){try{r.stop()}catch{}}}},Zo=(i,e=30)=>{let t=Ae.createPanner();return t.panningModel="equalpower",t.distanceModel="inverse",t.refDistance=e,t.rolloffFactor=1,t.positionX.value=i.x,t.positionY.value=i.y,t.positionZ.value=i.z,t.connect(Ft),t},Xi=(i,e,t=1,n=Ft,s=0,r=0,a)=>{let l=li[i];if(!Ae||!l||xc>26)return null;let u=Ae.createBufferSource(),h=Ae.createGain();if(u.buffer=l,u.playbackRate.value=t,h.gain.value=e,s){let p=Ae.createBiquadFilter();p.type="lowpass",p.frequency.value=s,u.connect(p).connect(h)}else u.connect(h);return h.connect(n),xc++,u.onended=()=>{xc--,h.disconnect()},u.start(0,r,a),u},fs=(i,e=70,t=28,n=.3)=>{let s=Ae.currentTime,r=Ae.createOscillator(),a=Ae.createGain();r.frequency.setValueAtTime(e,s),r.frequency.exponentialRampToValueAtTime(t,s+n),a.gain.setValueAtTime(i,s),a.gain.exponentialRampToValueAtTime(.001,s+n),r.connect(a).connect(Ft),r.start(s),r.stop(s+n)},Jn=(i,e,t,n,s,r="bandpass")=>{let a=Ae.currentTime,l=Ae.createBufferSource(),u=Ae.createBiquadFilter(),h=Ae.createGain();l.buffer=Vr,u.type=r,u.frequency.setValueAtTime(e,a),u.frequency.exponentialRampToValueAtTime(t,a+n),h.gain.setValueAtTime(s,a),h.gain.exponentialRampToValueAtTime(.001,a+n),l.connect(u).connect(h).connect(i),l.start(a,Math.random()*2),l.stop(a+n)},dg=()=>{let e=Ae.createBuffer(1,8192,Ae.sampleRate),t=e.getChannelData(0),n=0;for(let s=0;s<12;s++){let r=(s+ke(-.05,.05))/12*8192,a=[1,.72,.9,.68,.95,.75,1,.66,.86,.74,.93,.7][s];for(let l=0;l<8192*.3;l++){let u=l/682.6666666666666;t[Math.floor(r+l+8192)%8192]+=a*(Math.exp(-u*2.4)*Math.sin(u*5.6+Math.exp(-u*4)*2.5)+.3*Math.exp(-u*5)*(Math.random()*2-1))}}for(let s of t)n=Math.max(n,Math.abs(s));for(let s=0;s<8192;s++)t[s]/=n;return e},Ge={get tap(){return{X:Ae,out:Ft,end:Ae&&Ge.last}},async start(){if(Ae)return Ae.resume();Ae=new AudioContext;let i=Ae.createDynamicsCompressor(),e=Ae.createDynamicsCompressor(),t=Ae.createGain();i.threshold.value=-12,i.ratio.value=2.5,i.attack.value=.012,i.release.value=.18,e.threshold.value=-5,e.knee.value=0,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,t.gain.value=.72,Ft=Ae.createGain(),Ft.gain.value=.9,Ft.connect(i).connect(e).connect(t).connect(Ae.destination),Ge.last=t;let n=(u,h,p,d=0)=>{let o=Math.floor(Ae.sampleRate*u),x=Ae.createBuffer(2,o,Ae.sampleRate),_=Ae.createConvolver(),y=Ae.createGain();for(let v of[0,1]){let f=x.getChannelData(v),S=0;for(let A=0;A<o;A++){let M=A/o;S+=(Math.random()*2-1-S)*(1-h*(.4+M*.6)),f[A]=A<d*Ae.sampleRate?0:S*(1-M)**3}}return _.buffer=x,y.gain.value=p,y.connect(_).connect(Ft),y};kr=n(.22,.35,.5),qo=n(2.6,.93,1.1,.05),Hr=Ae.createGain(),Hr.connect(e),Vr=Ae.createBuffer(1,Ae.sampleRate*3,Ae.sampleRate);let s=Vr.getChannelData(0);for(let u=0;u<s.length;u++)s[u]=Math.random()*2-1;ds=Ae.createGain(),ds.connect(Ft),mc=qi(Vr,0,0,0),mc.f.value=90,Ti=(u,h,p,d="sine",o=0,x=Ft,_)=>{let y=Ae.currentTime+o,v=Ae.createOscillator(),f=Ae.createGain();v.type=d,v.frequency.setValueAtTime(u,y),_&&v.frequency.exponentialRampToValueAtTime(_,y+h),f.gain.setValueAtTime(1e-4,y),f.gain.linearRampToValueAtTime(p,y+.004),f.gain.exponentialRampToValueAtTime(1e-4,y+h),v.connect(f).connect(x),v.start(y),v.stop(y+h+.02)},vc=qi(Vr,0,0,0);let r=Ae.createWaveShaper(),a=new Float32Array(257);for(let u=0;u<257;u++)a[u]=Math.tanh((u/128-1)*1.8);r.curve=a;let l=Ae.createGain();l.gain.value=.55,r.connect(l).connect(ds),Yo=qi(dg(),0,0,0,r);for(let[u,h]of hg)h.then(p=>p&&Ae.decodeAudioData(p.slice(0)).then(d=>{li[u]=d,u==="cabin"&&(gc=qi(d,.1,9.1,0,ds)),u==="engine"&&(Ge.rec=qi(d,.1,6.9,0,ds)),u==="fire"&&(Sh=qi(d,.1,6.1,0))},()=>{}))},ears(i,e){if(!Ae)return;let t=Ae.listener;t.forwardX?(t.forwardX.value=i.x,t.forwardY.value=i.y,t.forwardZ.value=i.z,t.upX.value=e.x,t.upY.value=e.y,t.upZ.value=e.z):t.setOrientation(i.x,i.y,i.z,e.x,e.y,e.z)},fly(i,e,t,n,s,r=1){if(!Ae)return;let a=Ae.currentTime,l=.12;if(Yo.r.setTargetAtTime((1500+i*1500)/120*8192/Ae.sampleRate,a,l),Yo.g.setTargetAtTime(r*(.055+e*.085),a,l),Yo.f.setTargetAtTime(700+e*2600+i*700,a,l),Ge.rec?.g.setTargetAtTime(r*(.055+e*.055),a,l),Ge.rec?.f.setTargetAtTime(2500+e*5e3,a,l),Ge.rec?.r.setTargetAtTime(.72+i*.42,a,l),gc?.g.setTargetAtTime(r*.13,a,l),gc?.r.setTargetAtTime(.8+i*.35,a,l),vc.g.setTargetAtTime(r*Le((t-60)/160)**1.6*.1+r*Le(Math.abs(n)-1.5,0,5)*.03,a,.1),vc.f.setTargetAtTime(420+t*9,a,.1),Sh?.g.setTargetAtTime(s*.22,a,.2),r===1&&Math.abs(n)>3.4&&a>Mh){Mh=a+ke(.35,1.1);let u=ke(95,210);Ti(u,ke(.12,.3),.05,"sawtooth",0,kr,u*ke(.8,1.3))}},air(i,e){if(!Ae)return;let t=Ae.currentTime;if(mc?.g.setTargetAtTime(i*1.5,t,.05),e&&t>yh){yh=t+.85;for(let n of[0,.16])Ti(720,.1,.05,"square",n)}},others(i){if(!Ae||!li.engine)return;for(;Xo.length<3;){let t=Ae.createPanner();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=38,t.rolloffFactor=1.25,t.connect(Ft);let n=qi(li.engine,.1+Xo.length*.4,6.9,0,t);Xo.push({n:t,l:n})}let e=Ae.currentTime;Xo.forEach(({n:t,l:n},s)=>{let r=i[s];if(n.g.setTargetAtTime(r?.75:0,e,.15),!r)return;let a=Math.hypot(r.p.x,r.p.y,r.p.z)||1;t.positionX.setTargetAtTime(r.p.x,e,.03),t.positionY.setTargetAtTime(r.p.y,e,.03),t.positionZ.setTargetAtTime(r.p.z,e,.03);let l=-(r.v.x*r.p.x+r.v.y*r.p.y+r.v.z*r.p.z)/a;n.r.setTargetAtTime((r.big?.82:1.15)*Le(340/(340-Le(l,-220,220)),.6,2.2),e,.06),n.f.setTargetAtTime(Le(7e3-a*12,700,7e3),e,.1)})},guns(i){if(!(!Ae||!li.gun)){if(i&&!Zs)Zs=[[1.12,1],[1.27,.8],[.81,.9]].map(([e,t],n)=>{let s=Ae.createBiquadFilter();s.type="highshelf",s.frequency.value=2600,s.gain.value=n===2?0:11,s.connect(Ft);let r=qi(li.gun,.0035,.4575,0,s);return r.g.setValueAtTime(t*.92,Ae.currentTime),r.r.value=e,r.f.value=n===2?1500:15e3,r}),Xi("gun",.9,1,kr,0,0,.3),fs(1.1,120,42,.16);else if(!i&&Zs){for(let e of Zs)e.g.setTargetAtTime(0,Ae.currentTime,.012),setTimeout(()=>e.stop(),120);Zs=null,Xi("guntail",1.3,1),Xi("guntail",.7,.8,qo);for(let e=0;e<5;e++)Ti(ke(2600,5200),.07,.022,"triangle",.08+e*ke(.03,.07),kr)}Zs?ds.gain.setTargetAtTime(.35,Ae.currentTime,.03):ds.gain.setTargetAtTime(1,Ae.currentTime,.3)}},knock(){Ae&&(fs(.85,130,48,.06),Jn(kr,5200,1800,.03,.5))},bite(){Ae&&(Ti(1500,.035,.13,"triangle",0,Ft,700),Jn(Ft,5200,2600,.03,.28))},down(){Ae&&(fs(1.2,105,24,.7),Ti(392,.5,.05,"triangle",.05),Ti(587,.8,.05,"triangle",.16))},switch(i=!0){Ae&&(Jn(Ft,i?4200:3e3,1500,.022,.5),Ti(i?340:260,.045,.12,"square",.004,Ft,120))},hover(){Ae&&Jn(Ft,3e3,2200,.014,.13)},slow(){Ae&&(Ti(150,1.1,.16,"sine",0,Ft,38),Jn(Ft,900,120,.9,.25,"lowpass"))},hit(i){if(!Ae)return;let e=Zo(i,90);Jn(e,3400,1300,.07,.7)},clang(i=1){if(Ae){Jn(Ft,2600,500,.16,.9*i),fs(.8*i,160,60,.16);for(let e of[830,1270,2110]){let t=Ae.currentTime,n=Ae.createOscillator(),s=Ae.createGain();n.type="triangle",n.frequency.value=e*ke(.9,1.1),s.gain.setValueAtTime(.1*i,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(s).connect(Ft),n.start(t),n.stop(t+.3)}}},whizz(i){Ae&&Jn(Zo(i,6),2600,700,.16,.8)},rocket(){Ae&&(Xi("rocket",1.9,.8),Xi("rocket",.8,.6,qo),fs(1.2,150,36,.35),Jn(Ft,1800,260,.9,.7,"lowpass"),fs(.7,90,34,.3))},boom(i,e=1){if(!Ae)return;let t=Math.hypot(i.x,i.y,i.z),n=Le(9e3-t*6,700,9e3),s=Zo(i,130*e);setTimeout(()=>{Xi(t<500?"boom3":"boom1",1.9*e,ke(.72,.92),s,n),Xi("boom2",1.5,ke(.9,1.15),s,n);let r=Ae.createGain();r.gain.value=Le(1.1-t/1100,.15,1),r.connect(qo),Xi("boom1",.8*e,ke(.6,.75),r),t<260&&Jn(s,7e3,900,.12,1.6*e,"highpass"),t<450&&fs((1-t/450)*1.2,62,22,.8)},Math.min(900,t/700*1e3))},pass(i){if(!Ae||!li.engine)return;let e=Zo(i,45),t=Ae.createBufferSource(),n=Ae.createGain(),s=Ae.currentTime;t.buffer=li.engine,t.playbackRate.setValueAtTime(1.75,s),t.playbackRate.exponentialRampToValueAtTime(1.05,s+.8),n.gain.setValueAtTime(.01,s),n.gain.linearRampToValueAtTime(2.2,s+.3),n.gain.exponentialRampToValueAtTime(.001,s+1.7),t.connect(n).connect(e),t.start(s,.5),t.stop(s+1.8)},say(i,e){if(!Ae||!li["radio/"+i])return;let t=Ae.currentTime;if(t<bh&&!e)return;try{e&&Th?.stop()}catch{}let n=li["radio/"+i],s=Ae.createBufferSource();s.buffer=n,s.connect(Hr),Hr.gain.value=1,Jn(Hr,2400,1900,.05,.35),s.start(t+.05),bh=t+n.duration+1.2,Th=s,Ft.gain.setTargetAtTime(.62,t,.05),Ft.gain.setTargetAtTime(.9,t+n.duration,.2)},beep(i=880,e=.09,t=.16){if(!Ae)return;let n=Ae.currentTime,s=Ae.createOscillator(),r=Ae.createGain();s.frequency.value=i,r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(r).connect(Ft),s.start(n),s.stop(n+e)},quiet(){Ae?.suspend()},loud(){Ae?.resume()}};var Yt=ge(0,1,0),Js=Math.PI/180,_c=2250,ps=18370,Xt=ge(12442,0,13517).normalize(),ms=ge().crossVectors(Xt,Yt).normalize(),$s=new Pt().setFromAxisAngle(Yt,Math.atan2(-Xt.x,-Xt.z)),Eh=830,Ks=[{name:"\u05E7\u05DC",n:6,waves:4,pair:1,aim:3.4,hurt:.55,lives:4,help:5,need:[44,12],slow:66},{name:"\u05E8\u05D2\u05D9\u05DC",n:8,waves:4,pair:2,aim:2.5,hurt:.9,lives:3,help:4,need:[58,16],slow:72},{name:"\u05E7\u05E9\u05D4",n:9,waves:5,pair:2,aim:2.1,hurt:1,lives:3,help:2.8,need:[76,21],slow:77}],fg=[[0,0,0],[-42,-5,36],[42,6,40],[-96,14,84],[96,-12,78],[-140,9,126],[140,-6,122],[-54,22,118],[54,-20,124]];function wh(i,e,t,n){let s=ge(),r=ge(),a=ge(),l=ge(),u=new Pt,h=new Pt,p=new it,d={p:ge(),q:$s.clone(),v:130,vel:ge(),roll:0,pit:0,yaw:0,thr:.75,pull:1,bank:0},o={mode:"menu",kind:"p51",level:1,t:0,hull:100,heat:0,jam:0,rockets:6,lives:3,kills:0,down:0,left:0,togo:ps,foes:[],score:0,shots:0,hits:0,mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,calm:0},x=[],_=[],y=[],v=[],f=0,S=0,A=0,M=0,T=0,E=ge(),m=[],w,L,R=0,O=0,F=null,C=()=>Ks[o.level],H=()=>_t[o.kind],$=(c,g)=>m.push([c,g]),re=(c,g)=>g.set(0,0,-1).applyQuaternion(c),z=()=>{x=[],_=[],y=[],v=[],m=[],t.clear(),F=null,o.tips=null,o.slow=0,o.run=0,o.lastKill=-99,o.lever=0,Object.assign(o,{falling:0,rest:4,foes:[],mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,heat:0,jam:0})},J=(c=1e3)=>{d.p.copy(E).addScaledVector(Xt,-c).addScaledVector(Yt,95),d.q.copy($s),d.v=150,d.roll=d.pit=d.yaw=0,o.hull=H().hull,o.rockets=H().rockets,o.heat=0,o.calm=3,F&&(t.drop(F),F=null)},ee=c=>{let g=c>2&&c<7?"ju":"he",I=fg[c];return{k:g,big:!0,slot:I,p:ge(),v:ge(),q:$s.clone(),qi:new Pt,hp:{body:120,e0:27,e1:27,w0:62,w1:62},dead:[!1,!1],burn:[0,0],soot:0,flash:0,broken:0,seed:ke(0,9),gun:ke(1,4),trails:[null,null],state:"fly"}},oe=(c,g)=>({k:c,big:!1,p:ge().copy(d.p).addScaledVector(Xt,1500+g*120).addScaledVector(ms,(g?1:-1)*190).addScaledVector(Yt,130),v:Xt.clone().multiplyScalar(-1),sp:150,q:new Pt().setFromAxisAngle(Yt,Math.atan2(Xt.x,Xt.z)),qi:new Pt,hp:{body:_t[c].hp,wing:20},dead:[!1],burn:[0],soot:0,flash:0,broken:0,seed:ke(0,9),gun:0,trails:[null],state:"come",st:0,side:g?1:-1,bank:0}),pe=()=>{z(),M=0,T=6,w=L=!1,O=0,E.copy(bi).addScaledVector(Xt,-ps).setY(_c),Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,togo:ps,lives:C().lives,won:!1,planes:1}),o.foes=Array.from({length:C().n},(c,g)=>ee(g)),o.left=o.all=C().n,J(),yt(),st.n=0,$(1.2,()=>{Ge.say("start",!0),n.shout("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05EA \u05DB\u05D5\u05DC\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D2\u05E9\u05E8!",3.6)})},ye=()=>{z(),E.copy(bi).addScaledVector(Xt,-ps).setY(_c),o.mode="menu",J(1500)},ae=()=>{let c=["kill1","kill2","kill3"][O++%3];Ge.say(c)},q=(c,g)=>{if(!(c.state==="fall"||c.state==="gone")){if(c.how=g,o.down+=c.big?1:0,o.kills++,o.run=o.t-(o.lastKill??-99)<11?(o.run||1)+1:1,o.lastKill=o.t,o.score+=(c.big?1e3:600)*o.run,Ge.down(),o.left===1&&c.big?o.slow=1.5:c.p.distanceTo(d.p)<320&&g!=="fall"&&(o.slow=Math.max(o.slow||0,.5)),c.big?(o.left--,n.shout(o.left?`\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC! \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.left}`:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5!",2.2,"#ffd45e"),o.left===1?Ge.say("last",!0):o.left&&(g==="wing"?Ge.say("wing"):ae())):(n.shout("\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.6,"#ffd45e"),Ge.say("fighter")),o.run>1&&o.left&&$(.75,()=>n.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][o.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.3,"#ff8a4a")),n.pulse(.7,120),g==="blow"){t.boom(c.p,c.v2||c.v,c.big?2.1:1.1),Ge.boom(s.copy(c.p).sub(d.p),c.big?1.5:1),K(c.p,c.big?260:140);for(let I of[1,2])y.push(X(c,I,26));if(c.state="gone",c.big)for(let I of o.foes)I!==c&&I.big&&I.state==="fly"&&I.p.distanceTo(c.p)<34&&he(I,"body",16,I.p);c.trails.forEach(I=>t.drop(I));return}if(c.state="fall",c.ft=0,c.big)for(let I=0,j=2+Math.floor(ke(0,3));I<j;I++)$(.7+I*.55+ke(0,.4),()=>{c.state==="fall"&&t.jump(l.set(0,-1.5,1).applyQuaternion(c.q).add(c.p),c.vel)});if(c.spin=ge(ke(-.25,-.12),ke(-.2,.2),ke(.3,.9)*(Math.random()<.5?-1:1)),g==="wing"){let I=c.broken===1?1:2;y.push(X(c,I,9)),c.spin.z=(I===1?1:-1)*ke(2.2,3.4),c.spin.x=-.35,t.boom(a.set((I===1?-1:1)*_t[c.k].span*.45,0,_t[c.k].eng[0][2]+2).applyQuaternion(c.q).add(c.p),c.v2||c.v,.75),Ge.boom(s.copy(c.p).sub(d.p),.9)}c.vel=(c.v2||c.v).clone(),c.trails[0]||(c.trails[0]=t.trail({w0:c.big?1.3:.8,w1:c.big?17:10,life:13,a:.85}))}},X=(c,g,I)=>({k:c.k,p:c.p.clone(),q:c.q.clone(),v:(c.v2||c.v).clone().multiplyScalar(.75).add(ge((g===1?-1:1)*I,ke(4,12),0).applyQuaternion(c.q)),a:ge().randomDirection(),w:ke(2,5),only:g,t:9}),K=(c,g)=>{let I=Le(1-c.distanceTo(d.p)/g);o.shake=Math.max(o.shake,I),o.flash=Math.max(o.flash,I*1.4),I>.1&&n.pulse(I,200)},he=(c,g,I,j)=>{if(c.flash=.5,c.state==="fall"){c.extra=(c.extra||0)+I,c.extra>(c.big?22:8)&&c.ft>.5&&(t.boom(c.p,c.vel,c.big?1.8:1),Ge.boom(s.copy(c.p).sub(d.p),1.2),K(c.p,200),o.score+=200,c.trails.forEach(B=>t.drop(B)),c.state="gone");return}let te=I/C().need[c.big?0:1];if(c.wound=(c.wound||0)+te,c.last=g,c.big){let B=g==="e1"||g==="w1"?1:g==="e0"||g==="w0"||Math.random()<.5?0:1;g[0]==="e"&&(c.eng=(c.eng||0)+te),!c.trails[B]&&c.wound>.22&&!c.trails[1-B]&&(c.trails[B]=t.trail({w0:.7,w1:8,life:7,a:.55,c:[.3,.3,.3]})),!c.burn[0]&&!c.burn[1]&&(c.eng>.22||c.wound>.55)&&(c.dead[B]=!0,c.burn[B]=.01,c.soot=1,o.score+=150,t.boom(a.set(..._t[c.k].eng[B]).applyQuaternion(c.q).add(c.p),c.v2,.42),Ge.boom(s.copy(c.p).sub(d.p),.55),t.drop(c.trails[B]),c.trails[B]=t.trail({w0:1,w1:13,life:10,a:.8}))}else!c.trails[0]&&c.wound>.3&&(c.trails[0]=t.trail({w0:.5,w1:6,life:5,a:.6,c:[.2,.2,.2]}),c.soot=.5);c.wound>=1&&D(c)},D=c=>{let g=c.last||"body";g[0]==="w"||Math.random()<.2?(c.broken=g==="w0"?1:g==="w1"?2:Math.random()<.5?1:2,q(c,"wing")):q(c,g==="body"&&Math.random()<.65?"blow":"fall")},Q=(c,g,I,j)=>{s.copy(g).sub(c.p);let te=_t[c.k].span+4+j;r.copy(I).sub(g);let B=r.length(),N=Le(-s.dot(r)/(B*B));if(a.copy(s).addScaledVector(r,N).lengthSq()>te*te)return null;s.applyQuaternion(c.qi),r.applyQuaternion(c.qi);let G=null,k=2;for(let le of _t[c.k].hits){let me=0,P=1;for(let ne=0;ne<3;ne++){let ce=s.getComponent(ne)-le[ne],_e=r.getComponent(ne),Se=le[ne+3]+j;if(Math.abs(_e)<1e-6){Math.abs(ce)>Se&&(me=9);continue}let Ee=(-Se-ce)/_e,ze=(Se-ce)/_e;Ee>ze&&([Ee,ze]=[ze,Ee]),me=Math.max(me,Ee),P=Math.min(P,ze)}me<=P&&me<k&&!(le[6]==="w0"&&c.broken===1)&&!(le[6]==="w1"&&c.broken===2)&&(k=me,G=le[6])}return G&&[G,k]},xe=(c,g,I="")=>{o.calm>0||o.mode!=="fly"||o.falling||o.immune||(o.hull-=c*C().hurt,(o.by??={})[I]=(o.by[I]||0)+c*C().hurt,o.hurt=1,o.from=g,o.shake=Math.max(o.shake,.28),Ge.clang(.6+c*.1),n.pulse(.8,70),Math.random()<.35&&n.hole(),o.hull<H().hull*.35&&!o.warned?(o.warned=!0,Ge.say("smoke",!0),n.shout("\u05D4\u05DE\u05D8\u05D5\u05E1 \u05E2\u05E9\u05DF! \u05DC\u05D4\u05EA\u05E8\u05D7\u05E7 \u05E8\u05D2\u05E2",2,"#ff9a7a")):o.hull<H().hull*.8&&!o.told&&(o.told=!0,Ge.say("hurt")),o.hull<=0&&ve())},ve=()=>{o.falling=.01,Ge.say("down",!0),n.shout("\u05E0\u05E4\u05D2\u05E2\u05EA!",2,"#ff8a6a"),t.boom(s.copy(d.p).addScaledVector(re(d.q,r),9).add(ge(0,-2,0)),d.vel,.6),Ge.boom(ge(0,-2,-9),1.2),o.shake=1},Pe=()=>{if(o.falling=0,o.lives--,o.warned=o.told=!1,n.whole(),o.lives<=0){ue(!1,"\u05D0\u05D6\u05DC\u05D5 \u05D4\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD"),o.dark=1,J(1800);return}J(850),o.dark=1,o.calm=5,Ge.say("again",!0),n.shout(`\u05DE\u05D8\u05D5\u05E1 \u05D7\u05D3\u05E9. \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.lives}`,2.4)},ue=(c,g="")=>{if(o.mode==="end"||o.closing)return;o.closing=!0,o.won=c,o.why=g;let I=()=>{o.closing=!1,o.mode="end",c&&(o.score+=Math.round(o.togo/1e3)*250+o.lives*500);let j="air-best-"+o.level;o.best=+(localStorage.getItem(j)||0),o.record=o.score>o.best,o.record&&localStorage.setItem(j,o.best=o.score),n.end()};c?(Ge.say("win",!0),$(5,I)):$(g?1.2:7,I)},Me=()=>{o.bombed=!0,Ge.say("lose",!0),n.shout("\u05D4\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8",3,"#ff9a7a");let c=o.left;for(let g=0;g<4+c*3;g++)$(2.2+g*.28+ke(0,.2),()=>{let I=bi.clone().add(ge(ke(-190,190),0,ke(-190,190)));I.y=i.h(I.x,I.z)+6,t.boom(I,ge(),3.4),Ge.boom(s.copy(I).sub(d.p),1.6),g%3===0&&v.push({p:I,t:50,n:0,k:2.4})});ue(!1)},je=(c,g)=>{let I=c.slot,j=o.t*.5+c.seed;r.copy(E).addScaledVector(ms,I[0]+Math.sin(j*.9)*2.5).addScaledVector(Yt,I[1]+Math.sin(j*1.3)*2).addScaledVector(Xt,-I[2]),c.v2===void 0&&(c.p.copy(r),c.v2=ge(),c.lag=0);let te=(c.burn[0]>0)+(c.burn[1]>0);if(c.lag+=te*g*5,r.addScaledVector(Xt,-c.lag).addScaledVector(Yt,-c.lag*.5),c.v2.copy(r).sub(c.p).divideScalar(Math.max(g,.001)).clampLength(0,130),c.p.copy(r),u.setFromAxisAngle(s.set(0,0,1),Math.sin(j*.7)*.035+(c.burn[0]>0?.13:0)-(c.burn[1]>0?.13:0)),c.q.copy($s).multiply(u),c.qi.copy(c.q).invert(),c.trails.forEach((N,G)=>{N&&!c.burn[G]&&t.lay(N,a.set(..._t[c.k].eng[G]).applyQuaternion(c.q).add(c.p))}),c.burn.forEach((N,G)=>{if(!N||c.state!=="fly")return;c.burn[G]+=g;let k=_t[c.k].eng[G];a.set(...k).applyQuaternion(c.q).add(c.p),dt(a,c.v2,2.5,g),dt(r.copy(a).addScaledVector(c.v2,-.035),c.v2,3.1,g),t.lay(c.trails[G],a),c.wound+=g*.06,c.wound>=1&&c.state==="fly"&&(c.last=G?"w1":"w0",D(c))}),c.state!=="fly"||o.mode!=="fly"||o.falling)return;let B=c.p.distanceTo(d.p);if(c.gun-=g,c.flash>0&&(c.gun=Math.max(c.gun,2.2),c.burst=0),c.gun<0&&B<430&&(c.burst||o.guns<(o.level>1?2:1)&&o.rest<0)){o.guns++,c.burst=c.burst||Math.round(ke(5,9)),c.gun=.1,--c.burst<=0&&(c.burst=0,c.gun=ke(4,8),o.rest=[2.6,1.7,.9][o.level]);let N=d.p.y>c.p.y,G=_t[c.k].guns[N?0:1];a.set(...G).applyQuaternion(c.q).add(c.p),Ze(a,c.v2,720,C().aim*1.7,.4)}},Ze=(c,g,I,j,te,B="gunner")=>{let N=c.distanceTo(d.p),G=N/I;r.copy(d.p).addScaledVector(d.vel,G).addScaledVector(g,-G).sub(c).normalize();let k=j*Js*Et(1,.62,Le(o.t/200));r.add(l.randomDirection().multiplyScalar(k*Math.sqrt(Math.random()))).normalize(),x.push({p:c.clone(),o:c.clone(),v:r.clone().multiplyScalar(I).add(g),t:1.15,foe:!0,dmg:te,by:B}),t.glow(c,2.2,[1,.75,.4],.7,.05)},dt=(c,g,I,j)=>{Math.random()<j*34&&t.puff(c,s.copy(g).multiplyScalar(.82),I*.9,I*2.6,ke(.22,.4),{kind:1,a:1,drag:.3})},Oe=ge(),ft=ge(),xt=ge(),qe=(c,g)=>{c.st+=g;let I=ft.copy(d.p).sub(c.p),j=I.length(),te=re(d.q,xt),B=Oe,N=150,G=.95,k=-I.dot(te)/Math.max(j,1);if(c.state==="come"){B.copy(I).addScaledVector(d.vel,j/700*.4).addScaledVector(Yt,j<420?26:0).addScaledVector(ms,j<420?c.side*24:0).normalize(),N=135;let P=c.v.dot(I)/j;if(c.gun-=g,j<720&&j>110&&P>.985&&c.gun<0&&o.mode==="fly"&&!o.falling){c.gun=.075;for(let ne of[-1,1])Ze(r.set(ne*1.8,0,-3).applyQuaternion(c.q).add(c.p).clone(),s.copy(c.v).multiplyScalar(c.sp),780,C().aim*1.05,1.1,"fighter")}(j<120||k<0||c.st>16)&&(c.state="over",c.st=0,j<220&&Ge.pass(s.copy(c.p).sub(d.p)))}else if(c.state==="over"){B.copy(d.p).addScaledVector(te,380).addScaledVector(r.set(1,0,0).applyQuaternion(d.q),c.side*90).addScaledVector(Yt,25).sub(c.p);let P=B.length();B.divideScalar(P),N=d.v+Le(P*.2,20,95),G=2.3,k>.86&&j>190&&c.st>1.5&&(c.state="tease",c.st=0),c.st>3&&k<-.2&&!o.six&&(o.six=1,Ge.say("six"))}else if(c.state==="tease"){let P=c.st*1.15+c.seed;B.copy(te).setY(Le(te.y,-.35,.35)),B.addScaledVector(r.set(1,0,0).applyQuaternion(d.q).setY(0),Math.sin(P)*(.34+o.level*.08)).addScaledVector(Yt,Math.sin(P*.73)*.26),r.copy(d.p).addScaledVector(te,175).sub(c.p),B.addScaledVector(r,.0022).normalize(),N=d.v+Le((175-j)*.3,-28,60),G=1.05,c.st>11+c.seed*.5&&(c.state="away",c.st=0)}else B.copy(Xt).lerp(te,.5).addScaledVector(Yt,.34).addScaledVector(ms,c.side*.3).normalize(),N=d.v+85,G=1.1,(j>1e3||c.st>11)&&(c.state="come",c.st=0);c.p.y-i.h(c.p.x,c.p.z)<350&&(B.y=Math.max(B.y,.35),B.normalize()),c.sp+=Le(N-c.sp,-45*g,60*g);let me=c.v.angleTo(B);if(me>1e-4){r.crossVectors(c.v,B),r.lengthSq()<1e-8&&r.copy(Yt),r.normalize();let P=Math.min(me,G*g);c.v.applyAxisAngle(r,P).normalize();let ne=r.dot(Yt);c.bank=Et(c.bank,Le(ne*Math.min(me*3,1.3)*1.15,-1.35,1.35),gn(g,3.4))}c.p.addScaledVector(c.v,c.sp*g),c.v2=(c.v2||ge()).copy(c.v).multiplyScalar(c.sp),p.lookAt(ge(),c.v,Yt),u.setFromRotationMatrix(p).multiply(h.setFromAxisAngle(s.set(0,0,1),c.bank)),c.q.slerp(u,gn(g,9)),c.qi.copy(c.q).invert(),c.trails[0]&&t.lay(c.trails[0],a.set(..._t[c.k].eng[0]).applyQuaternion(c.q).add(c.p))},st={p:ge(),v:ge(0,0,-1),v2:ge(),q:$s.clone(),sp:130,bank:0,st:0,to:null,gun:0,got:0,n:0,k:"p51"},yt=()=>{st.k=o.kind==="p51"?"spit":"p51",st.p.copy(d.p).addScaledVector(Xt,60).addScaledVector(ms,46),st.v.copy(Xt),st.q.copy($s),st.sp=d.v,st.to=null,st.st=0},V=c=>{let g=st,I=re(d.q,xt);if(g.st+=c,g.to&&(g.to.state==="gone"||g.to.state==="fall"||g.st>13)&&(g.to=null,g.st=0),!g.to&&g.st>(g.n?15:9)&&o.mode==="fly"&&!o.closing){let k=o.foes.filter(me=>me.state!=="fall"&&me.state!=="gone"&&(!me.big||o.left>2)&&me!==o.mark),le=k.filter(me=>!me.big);g.to=le[0]||k[Math.floor(Math.random()*k.length)]||null,g.st=0,g.n++,g.to&&n.shout(g.to.big?"\u05DE\u05E1\u05E4\u05E8 2 \u05EA\u05D5\u05E7\u05E3 \u05DE\u05E4\u05E6\u05D9\u05E5!":"\u05DE\u05E1\u05E4\u05E8 2 \u05E2\u05DC \u05DE\u05D8\u05D5\u05E1 \u05D4\u05E7\u05E8\u05D1!",1.6,"#a9dcff")}let j,te=1.15;if(g.to){let k=g.to,le=k.p.distanceTo(g.p);Oe.copy(k.p).addScaledVector(k.v2||k.v,le/830).sub(g.p),k.big&&le<120&&Oe.addScaledVector(Yt,70),Oe.normalize(),j=Le((k.v2||Xt).length()+(le-150)*.3,80,190),le<520&&le>90&&g.v.dot(Oe)>.992&&(g.gun-=c)<0&&(g.gun=.07,g.side=-(g.side||1),x.push({p:r.set(g.side*2.2,-.4,-2).applyQuaternion(g.q).add(g.p).clone(),o:ge(),v:Oe.clone().add(l.randomDirection().multiplyScalar(.012)).normalize().multiplyScalar(830).add(g.v2),t:1.1,n:g.n,mate:!0}),g.n+=2)}else{ft.copy(d.p).addScaledVector(d.vel,.9).addScaledVector(I,34).addScaledVector(r.set(1,0,0).applyQuaternion(d.q).setY(0).normalize(),48).addScaledVector(Yt,5),Oe.copy(ft).sub(g.p);let k=Oe.length(),le=Oe.dot(I);Oe.addScaledVector(I,130).normalize(),j=Le(d.v+le*.35-d.v*.3,60,230),te=1.6+Le(k/300),k>2600&&yt()}g.p.y-i.h(g.p.x,g.p.z)<260&&(Oe.y=Math.max(Oe.y,.3),Oe.normalize()),s.copy(g.p).sub(d.p);let N=s.length();N<24&&Oe.addScaledVector(s.divideScalar(N||1),1.2).normalize(),g.sp+=Le(j-g.sp,-40*c,45*c);let G=g.v.angleTo(Oe);G>1e-4&&(r.crossVectors(g.v,Oe),r.lengthSq()>1e-9&&(r.normalize(),g.v.applyAxisAngle(r,Math.min(G,te*c)).normalize(),g.bank=Et(g.bank,Le(r.dot(Yt)*Math.min(G*3,1.2),-1.2,1.2),gn(c,2.6)))),g.p.addScaledVector(g.v,g.sp*c),g.v2.copy(g.v).multiplyScalar(g.sp),p.lookAt(s.set(0,0,0),g.v,Yt),u.setFromRotationMatrix(p).multiply(h.setFromAxisAngle(s.set(0,0,1),g.bank)),g.q.slerp(u,gn(c,7))},vn=(c,g)=>{if(c.ft+=g,c.vel.y-=9.8*g*(c.how==="wing"?1:.72),c.vel.multiplyScalar(Math.exp(-g*.045)),c.p.addScaledVector(c.vel,g),u.setFromAxisAngle(s.set(0,0,1),c.spin.z*g),c.q.multiply(u),p.lookAt(ge(),c.vel,Yt),h.setFromRotationMatrix(p),c.how!=="wing")c.q.slerp(h,g*.35);else{r.copy(c.vel).normalize();let B=re(c.q,s);h.setFromUnitVectors(B,r),c.q.premultiply(u.identity().slerp(h,g*.6))}c.qi.copy(c.q).invert(),c.soot=1;let I=c.big?2.1:1.2,j=_t[c.k].eng[c.broken===2&&_t[c.k].eng[1]?1:0];a.set(...j).applyQuaternion(c.q).add(c.p),dt(a,c.vel,I,g),dt(a,c.vel,I,g),t.lay(c.trails[0],a),c.trails[1]&&t.lay(c.trails[1],r.set(..._t[c.k].eng[1]||j).applyQuaternion(c.q).add(c.p));let te=i.h(c.p.x,c.p.z);(c.p.y<te+3||c.ft>45)&&(c.p.y=te+4,t.boom(c.p,ge(),c.big?3:1.8),Ge.boom(s.copy(c.p).sub(d.p),1.2),v.push({p:c.p.clone(),t:45,n:0,k:c.big?2:1.2}),c.trails.forEach(B=>t.drop(B)),c.state="gone")},Rt=()=>{let c=null,g=9,I=re(d.q,a).clone();o.mark=null;for(let j of o.foes){if(j.state==="fall"||j.state==="gone")continue;let te=_t[j.k],B=j.big?[[...te.mid],...te.eng.filter((N,G)=>!j.dead[G])]:[te.mid];for(let N of B){let G=l.set(...N).applyQuaternion(j.q).add(j.p),k=G.distanceTo(d.p);if(k>1300)continue;let le=k/Eh;r.copy(G).addScaledVector(j.v2||j.v,le).addScaledVector(d.vel,-le).sub(d.p);let me=r.clone().normalize(),P=me.angleTo(I),ne=P/Js+k*.0012+(N===B[0]&&j.big?.25:0);P<14*Js&&ne<g+8&&(!c||ne<c.s)&&(c={f:j,r:k,an:P,s:ne,dir:me,at:r.clone(),p:G.clone()})}}return c?(o.mark=c.f,o.lead=c):o.lead=null,c},wt=(c,g)=>{let I=Rt(),j=o.jam>0;if(o.firing=g.fire&&!j&&!o.falling,o.heat=Le(o.heat+(o.firing?c/7.5:-c/3.2)),o.heat>=1&&(o.jam=1.6,n.shout("\u05D4\u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \u05D4\u05EA\u05D7\u05DE\u05DE\u05D5",1.2,"#ffb08a")),o.jam-=c,f-=c,o.firing){for(o.flash=Math.max(o.flash,.16+Math.random()*.16),o.shake=Math.max(o.shake,.1);f<0;){f+=1/24,S=(S+1)%4;let te=H().guns[[0,3,1,2][S]],B=s.set(...te).applyQuaternion(d.q).add(d.p).clone(),N=re(d.q,r).clone(),G=N;if(I&&I.r<1100){let P=C().help*Js;G=I.an<=P?I.dir.clone():N.clone().lerp(I.dir,P/I.an*.9).normalize(),I.an>P*2.6&&(G=N)}let k=I&&G!==N?I.r:420,me=d.p.clone().addScaledVector(G,k).sub(B).normalize().add(l.randomDirection().multiplyScalar(.0022)).normalize().multiplyScalar(Eh).add(d.vel);x.push({p:B,o:B.clone(),v:me,t:1.25,n:o.shots++}),o.kick=1,S%2&&Ge.knock(),t.glow(B.clone().addScaledVector(N,1.2),ke(.4,.85),[1,.6,.22],.8,.035),Ce(B,N)}n.pulse(.45,24)}else f=Math.max(f,0);if(Ge.guns(o.firing),A-=c,g.rocket&&A<0&&o.rockets>0&&!o.falling){A=.55,o.rockets--;let te=o.rockets%2?1:-1,B=s.set(te*3,-1.3,-1.5).applyQuaternion(d.q).add(d.p).clone();_.push({p:B,v:d.vel.clone().addScaledVector(re(d.q,r),30),t:0,tr:t.trail({w0:.5,w1:5,life:4,a:.6,c:[.7,.7,.68],gap:10}),aim:I&&I.r<1200&&I.an<9*Js?I.f:null}),Ge.rocket(),Math.random()<.3&&Ge.say("rockets"),n.pulse(1,160),o.shake=Math.max(o.shake,.3)}o.rockets<H().rockets&&(o.load=(o.load||0)+c)>14&&(o.load=0,o.rockets++)},Ce=(c,g)=>{let I=t.L[t.L.length-1];I&&I.v.copy(d.vel)},Ot=(c,g)=>{let I=H(),j=s.set(1,0,0).applyQuaternion(d.q),te=j.y,B=r.set(0,1,0).applyQuaternion(d.q),N=re(d.q,a),G=Math.sqrt(1-Math.min(1,N.y*N.y));d.bank=Math.atan2(-te,B.y);let k,le=g.y*I.turn,me=0;g.free?(k=g.x*I.roll,me=Math.sin(d.bank)*.28*G):(k=Le((g.x*1.25-d.bank)*3,-I.roll,I.roll)*We(G),me=Math.sin(d.bank)*.62*I.turn*G*Le(Math.abs(g.x)*1.5+.15),!g.aimed&&Math.abs(g.y)<.06&&G>.3&&(le=-Math.asin(Le(N.y,-1,1))*.32)),o.falling&&(k=Math.sin(o.falling*3)*.5,le=-.22,me=.05);let P=d.p.y-i.h(d.p.x,d.p.z);if(o.alt=P,P<420&&!o.falling){let ze=Le((420-P)/260),fe=-N.y;fe>-.2&&(le=Math.max(le,ze*(1.1*Le(fe*3+.5)))),P<45&&(d.p.y+=45-P,xe(c*30,null,"land")),(!o.low||o.t-o.low>5)&&P<300&&(o.low=o.t,n.shout("\u05DC\u05DE\u05E9\u05D5\u05DA \u05DC\u05DE\u05E2\u05DC\u05D4!",1.2,"#ff9a7a"))}o.spin=(o.spin??-9)-c,o.spin>0?(k=o.spinWay*6.283/.95,le*=.3,o.immune=!0):o.immune=!1;let ne=gn(c,6.5);d.roll+=(k-d.roll)*ne,d.pit+=(le-d.pit)*ne,d.yaw+=((g.yaw||0)*.35-d.yaw)*ne,u.setFromAxisAngle(s.set(0,0,1),-d.roll*c),d.q.multiply(u),u.setFromAxisAngle(s.set(1,0,0),d.pit*c),d.q.multiply(u),u.setFromAxisAngle(s.set(0,1,0),-d.yaw*c),d.q.multiply(u),u.setFromAxisAngle(Yt,-me*c),d.q.premultiply(u).normalize();let ce=I.max*.8,_e=o.lead;{let ze=1e9,fe=C().slow;for(let et of o.foes)et.big&&et.state==="fly"&&(ze=Math.min(ze,et.p.distanceTo(d.p)));ze<1500&&(ce=Math.min(ce,fe+14+Le((ze-180)/1300)*75)),_e&&_e.r<900&&_e.an<16*Js&&!o.falling&&(ce=Le((_e.f.v2||d.vel).length()+(_e.r-(_e.f.big?125:130))*(_e.f.big?.11:.2),56,I.max))}let Se=o.lever||0;Se>0&&(ce=Et(ce,I.max*1.08,Se)),Se<0&&(ce=Et(ce,50,-Se)),g.thr?o.lever=Le(Se+g.thr*c*1.1,-1,1):Math.abs(Se)<.12&&(o.lever=0),o.mode!=="fly"&&(ce=125),d.thr=Et(d.thr,Le((ce-48)/(I.max-48)+(ce-d.v)*.02),gn(c,3)),d.v+=Le((ce-d.v)*.9,-38,28)*c-9.8*N.y*.55*c,d.v=Le(d.v,48,I.max*1.3),d.vel.copy(re(d.q,a)).multiplyScalar(d.v),d.p.addScaledVector(d.vel,c);let Ee=Math.hypot(d.pit,me)*d.v/9.8+1;d.pull=Et(d.pull,Ee,gn(c,5))},We=c=>Le((c-.15)/.4),$e={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1};return ye(),{G:o,me:d,start:pe,menu:ye,lead:E,H:Xt,SIDE:ms,BRIDGE:bi,get shots(){return x},kill:q,hurt:he,ouch:xe,finish:ue,spin(c){return o.mode!=="fly"||o.falling||o.spin>-1.2?!1:(o.spin=.95,o.spinWay=c,!0)},update(c,g){o.t+=c,t.begin();for(let B=m.length-1;B>=0;B--)if((m[B][0]-=c)<=0){let N=m.splice(B,1)[0][1];N()}let I=o.mode==="fly"&&!o.falling;I||(g={...$e}),o.mode==="menu"&&(E.addScaledVector(Xt,0),(d.p.distanceTo(bi)<5e3||d.p.z>2e3)&&d.p.copy(E).addScaledVector(Xt,-1500),g.x=Math.sin(o.t*.16)*.12),Ot(c,g),o.calm-=c,o.shake=Math.max(0,o.shake-c*2.4),o.bite=Math.max(0,(o.bite||0)-c*7),o.kick=Math.max(0,(o.kick||0)-c*16),o.rough=0;for(let B of o.foes)if(B.state==="fly"||B.state==="tease"){s.copy(B.p).sub(d.p);let N=s.length(),G=s.dot(re(d.q,r))/N,k=B.big?150:90;N<k&&G>.93&&(o.rough=Math.max(o.rough,(1-N/k)*(B.big?1:.6)))}if(o.hurt=Math.max(0,o.hurt-c*1.6),o.flash=Math.max(0,o.flash-c*7),o.dark=Math.max(0,o.dark-c*.9),o.falling&&(o.falling+=c,o.dark=Le((o.falling-1.7)/.8),o.falling>2.7&&Pe()),o.mode==="fly"||o.mode==="end"){E.addScaledVector(Xt,C().slow*c),!o.closing&&o.mode==="fly"&&(o.togo=Math.max(0,ps-E.distanceTo(s.copy(bi).addScaledVector(Xt,-ps).setY(_c))),o.togo<ps/2&&!w&&(w=!0,Ge.say("half",!0),n.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D2\u05E9\u05E8",1.8)),o.togo<3600&&!L&&(L=!0,Ge.say("near",!0),n.shout("\u05D4\u05DD \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D2\u05E9\u05E8!",2.2,"#ff9a7a")),L&&Math.random()<c*3&&o.togo<3600&&t.flak(s.copy(E).addScaledVector(Xt,ke(60,300)).addScaledVector(ms,ke(-200,200)).addScaledVector(Yt,ke(-90,60)).clone()),o.left>0&&o.togo<300?Me():o.left<=0&&ue(!0));let B=o.foes.filter(N=>!N.big&&N.state!=="gone"&&N.state!=="fall").length;if(o.mode==="fly"&&!o.closing&&!B&&M<C().waves&&(T-=c)<0&&o.left>1){let N=M++%2?"bf":"fw";for(let G=0;G<C().pair;G++)o.foes.push(oe(N,G));T=12,Ge.say("bandits",!0),n.shout("\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DC\u05E4\u05E0\u05D9\u05DD!",1.8,"#ff9a7a")}}if(o.mode!=="menu"&&V(c),I&&!o.closing){for(let B of o.foes)if(B.big&&B.state==="fly"){s.copy(d.p).sub(B.p).applyQuaternion(B.qi);let N=Math.abs(s.z),G=Math.hypot(Math.max(0,Math.abs(s.x)-9),s.y);B.passT=(B.passT||0)-c,N<7&&G<17&&d.v>C().slow+22&&B.passT<0&&(B.passT=12,o.score+=300,o.slow=Math.max(o.slow||0,.45),o.shake=Math.max(o.shake,.35),Ge.pass(r.copy(B.p).sub(d.p)),n.pulse(.8,180),n.shout("\u05DE\u05E2\u05D1\u05E8 \u05E6\u05DE\u05D5\u05D3! +300",1.2,"#7dffb0"))}}o.guns=0,o.rest=(o.rest??0)-c;for(let B of o.foes)B.burst&&o.guns++;for(let B of o.foes)if(B.flash=Math.max(0,B.flash-c*5),B.state!=="gone"&&(B.state==="fall"?vn(B,c):B.big?je(B,c):qe(B,c),I&&B.state!=="gone"&&B.p.distanceToSquared(d.p)<900)){let N=Q(B,s.copy(d.p).clone(),r.copy(d.p).addScaledVector(d.vel,c).clone(),1.6);N&&o.calm<0&&(xe(34/C().hurt,B.p,"ram"),o.mode==="fly"&&(o.calm=1.2),he(B,N[0],24,d.p),t.spark(s.copy(d.p).addScaledVector(re(d.q,r),5).clone(),d.vel,8),d.pit+=.5)}o.foes.length>14&&(o.foes=o.foes.filter(B=>B.state!=="gone"||B.big)),o.mode==="fly"?wt(c,g):(o.firing=!1,o.lead=o.mark=null,Ge.guns(!1)),R-=c;for(let B=x.length-1;B>=0;B--){let N=x[B];N.t-=c,N.o.copy(N.p),N.p.addScaledVector(N.v,c);let G=N.t<0;if(N.foe){s.copy(N.p).sub(N.o);let k=s.length(),le=Le(r.copy(d.p).sub(N.o).dot(s)/(k*k)),me=r.copy(N.o).addScaledVector(s,le).distanceTo(d.p);me<2.3&&I?(xe(N.dmg*ke(2.2,4),N.o.clone().addScaledVector(N.v,-1),N.by),t.spark(s.copy(d.p).addScaledVector(re(d.q,r),3).add(ge(ke(-2,2),-.7,0).applyQuaternion(d.q)).clone(),d.vel,3),G=!0):me<9&&!N.near&&(N.near=!0,Math.random()<.5&&Ge.whizz(r.sub(d.p)))}else for(let k of o.foes){if(k.state==="gone")continue;let le=Q(k,N.o,N.p,k.big?1.1:1.9);if(le&&N.mate){t.spark(l.copy(N.p).clone(),k.v2||k.vel||k.v,1),(!k.big||o.left>1)&&he(k,le[0],k.big?.5:.9,N.p),G=!0;break}if(le){let me=l.copy(N.o).lerp(N.p,Math.min(1,le[1])).clone();t.spark(me,k.v2||k.vel||k.v,2),o.bite=1,R<0&&(R=.075,Ge.bite(),Ge.hit(s.copy(me).sub(d.p))),Math.random()<.16&&t.chunk(me,k.v2||k.vel||k.v,1,.5,12),o.hits++,o.score+=5,he(k,le[0],1,me),G=!0;break}}if(G){x.splice(B,1);continue}(N.foe||N.n%2===0)&&t.tracer(N.p,N.v,N.foe?.026:.022,N.foe?[.55,1,.45]:[1,.42,.1],N.foe?1.1:1)}for(let B=_.length-1;B>=0;B--){let N=_[B];N.t+=c;let G=N.v.length(),k=N.aim;k&&k.state!=="gone"&&k.state!=="fall"&&(s.copy(k.p).addScaledVector(k.v2||k.v,k.p.distanceTo(N.p)/620).sub(N.p).normalize(),N.v.normalize().lerp(s,gn(c,2.6)).normalize().multiplyScalar(G)),N.v.addScaledVector(r.copy(N.v).normalize(),(G<560?420:0)*c);let le=N.p.clone();N.p.addScaledVector(N.v,c),t.lay(N.tr,N.p),t.puff(N.p,s.copy(N.v).multiplyScalar(.9),.6,1.1,.08,{kind:3,c:[1,.7,.35],a:.9});let me=N.t>3.2||N.p.y<i.h(N.p.x,N.p.z);for(let P of o.foes)if(P.state!=="gone"&&Q(P,le,N.p,5)){me=!0;break}if(me){t.boom(N.p,s.copy(N.v).multiplyScalar(.12).clone(),1.25),Ge.boom(s.copy(N.p).sub(d.p),1.1),K(N.p,150);for(let P of o.foes){if(P.state==="gone"||P.state==="fall")continue;let ne=P.p.distanceTo(N.p);if(ne<26){let ce=s.copy(N.p).sub(P.p).applyQuaternion(P.qi).x;P.big?(he(P,ce<0?"e0":"e1",30,N.p),P.state==="fly"&&he(P,ce<0?"w0":"w1",26*(1.35-ne/26),N.p),P.state==="fly"&&he(P,"body",24,N.p)):he(P,"body",60,N.p)}}t.drop(N.tr),_.splice(B,1)}}for(let B=y.length-1;B>=0;B--){let N=y[B];N.t-=c,N.v.y-=9.8*c,N.v.multiplyScalar(Math.exp(-c*.35)),N.p.addScaledVector(N.v,c),N.q.premultiply(u.setFromAxisAngle(N.a,N.w*c)),Math.random()<c*20&&dt(N.p,N.v,1.2,.1),N.t<0&&y.splice(B,1)}for(let B=v.length-1;B>=0;B--){let N=v[B];N.t-=c,N.n-=c,N.n<0&&(N.n=.75,t.puff(N.p,ge(6,17,3),16*N.k,75*N.k,15,{a:.6,drag:.03,c:[.05,.048,.046],hot:.6})),N.t<0&&v.splice(B,1)}let j=o.mode==="fly"&&!o.falling&&d.pull>3.1;j&&!o.tips&&(o.tips=[0,1].map(()=>t.trail({w0:.1,w1:1.1,life:1.5,a:.55,c:[.8,.82,.85],gap:6}))),o.tips&&(o.tips.forEach((B,N)=>{j?t.lay(B,s.set((N?1:-1)*5.3,-.8,.3).applyQuaternion(d.q).add(d.p),Le((d.pull-3.1)*.8)):t.drop(B)}),j||(o.tips=null));let te=1-o.hull/H().hull;o.mode==="fly"&&te>.62&&(F||(F=t.trail({w0:1,w1:8,life:5,a:.5})),t.lay(F,s.set(0,-.5,4).applyQuaternion(d.q).add(d.p)),Math.random()<c*22&&t.puff(s.set(ke(-.4,.4),-.75,-3).applyQuaternion(d.q).add(d.p),r.copy(d.vel).multiplyScalar(.86),.5,1.8,.4,{a:.3*te,drag:0})),o.mode==="fly"&&(o.hull=Math.min(H().hull,o.hull+(o.hurt<=0?c*1.1:0)))},mate:st,draw(){o.mode!=="menu"&&e.put(st.k,st.p,st.q,d.p,{});for(let c of o.foes)c.state!=="gone"&&e.put(c.k,c.p,c.q,d.p,c);for(let c of y)e.put(c.k,c.p,c.q,d.p,{only:c.only,soot:.7})}}}async function Ah(i){let e=us("glove"),t=await oi("glove.webp"),n=e.attributes.position,s=e.attributes.normal,r=n.count,a=.0082,l=[],u=h=>{let p=new Float32Array(r*3),d=ge(),o=-3.4,x=8.1,_=3.15;for(let y=0;y<r;y++){let v=n.getX(y),f=n.getY(y),S=n.getZ(y),A=Le((v-3.1)/1.3)*Le((f+13)/3)*(f<1.4?1:0)*(f>-13?1:0);if(v>3.6+Math.max(0,(f+4)*.12)&&f<1.5&&f>-12.5&&h>0){let T=1.25*h*Le((v-3.2)/1.6),E=v-3.2,m=S-x+.5,w=Math.cos(T),L=Math.sin(T);v=3.2+E*w-m*L*.4,S=x-.5+E*L+m*w,f=Et(f,f*.55-5.4,h*Le((v-2.6)/1.4))}else if(f>o){let T=(f-o)*h,E=Math.min(3.3,T/_),m=x+_-S,w=o+Math.sin(E)*m,L=x+_-Math.cos(E)*m;f=h<.02?f:w,S=h<.02?S:L}p[y*3]=v,p[y*3+1]=f-o,p[y*3+2]=S-x-_}return p};for(let h of[!1,!0]){let p=new Ht,d=A=>{if(h)for(let M=0;M<A.length;M+=3)A[M]*=-1;return A},o=d(u(1)),x=d(u(.12));p.setAttribute("position",new Lt(o,3)),p.setAttribute("open",new Lt(x,3)),p.setAttribute("uv",e.attributes.uv);let _=e.index.array.slice();if(h)for(let A=0;A<_.length;A+=3)[_[A],_[A+1]]=[_[A+1],_[A]];p.setIndex(new Lt(_,1));{let A=new Map,M=[],T=new Int32Array(r);for(let R=0;R<r;R++){let O=[n.getX(R),n.getY(R),n.getZ(R)].map(C=>Math.round(C*200)).join(),F=A.get(O);F===void 0&&(A.set(O,F=M.length),M.push(ge())),T[R]=F}let E=ge(),m=ge(),w=ge();for(let R=0;R<_.length;R+=3){E.fromArray(o,_[R]*3),m.fromArray(o,_[R+1]*3).sub(E),w.fromArray(o,_[R+2]*3).sub(E),m.cross(w);for(let O=0;O<3;O++)M[T[_[R+O]]].add(m)}let L=new Float32Array(r*3);for(let R=0;R<r;R++)M[T[R]].clone().normalize().toArray(L,R*3);p.setAttribute("normal",new Lt(L,3))}let y={uH:{value:new it},uOp:{value:0},uA:{value:t},uM:{value:new it},u0:{value:ge()},u1:{value:ge()},u2:{value:ge()}},v=new ht(p,Wt("varying vec3 vN; varying vec2 vU;",`vec3 p=mix(position,open,uOp)*${a}; vec4 w=uH*vec4(p,1.); vP=(uM*w).xyz; vN=mat3(uM)*mat3(uH)*normal; vU=uv;`,"vec3 t=texture2D(uA,vU).rgb; float l=dot(t,vec3(.3,.5,.2)), w=ns(vec3(vU*23.,1.)); t=mix(vec3(.10,.048,.02),vec3(.27,.145,.065),smoothstep(.0,.55,l+w*.16)); c=lit(vP,normalize(vN),t,.52,vec3(.04),.75,.8);",{vdef:"attribute vec3 open; uniform mat4 uH,uM; uniform float uOp;",def:"uniform sampler2D uA;",u:y}));v.frustumCulled=!1,i.add(v);let f=new ns(1,1,1,18,34,!0),S=new ht(f,Wt("varying vec3 vN,vO;","float t=position.y+.5, a=atan(position.x,position.z); vec3 A=mix(u0,u1,t), B=mix(u1,u2,t); vec3 q=mix(A,B,t), T=normalize(mix(u1-u0,u2-u1,t)), X=normalize(cross(T,vec3(.01,1.,.02))), Y=cross(X,T); float r=mix(.043,.072,smoothstep(0.,.45,t)); r=mix(r,.086,smoothstep(.6,1.,t)); r*=1.+.055*sin(t*52.+sin(a*2.)*1.6)*(1.-t*.4)+.03*sin(t*31.-a*3.); r=mix(.05,r,smoothstep(0.,.045,t)); vec3 d=X*sin(a)+Y*cos(a); vP=(uM*vec4(q+d*r,1.)).xyz; vN=mat3(uM)*normalize(d-T*.16*cos(t*52.+sin(a*2.)*1.6)); vO=vec3(a,t,0.);","float w=ns(vec3(vO.x*3.,vO.y*26.,1.)), g=ns(vec3(vO.x*30.,vO.y*200.,4.)); vec3 ab=mix(vec3(.075,.036,.018),vec3(.20,.105,.048),w*.7+g*.3); if(vO.y<.13) ab=vec3(.05,.03,.018)*(.6+.8*step(.5,fract(vO.x*14.))); c=lit(vP,normalize(vN),ab,.5,vec3(.04),.7,.75);",{vdef:"uniform vec3 u0,u1,u2; uniform mat4 uM;",u:y,side:Gt}));S.frustumCulled=!1,i.add(S),l.push({left:h,hand:v,sleeve:S,u:y})}return l}var In=(i,e)=>i.font=`${e}px Secular, sans-serif`;function Rh(i){let e=[],t=new Sn(2,2);for(let s=0;s<16;s++){let r=new ht(t,new jt({transparent:!0,depthTest:!1,depthWrite:!1,blending:bn,uniforms:{v:{value:1},k:{value:0},col:{value:new ot},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k,a,v; uniform vec3 col; varying vec2 u; float L(float d,float w){ float e=fwidth(d); return smoothstep(w+e,w-e,abs(d)); }
    void main(){ float r=length(u), x=0.; if(k<.5) x=max(L(r-.72,.055),smoothstep(.13,.09,r)); else if(k<1.5){ vec2 q=abs(u); float b=max(q.x,q.y); x=L(b-.86,.035)*step(.52,min(q.x,q.y)); } else if(k<2.5){ vec2 q=vec2(abs(u.x),u.y); float d=max(dot(q-vec2(0.,.8),normalize(vec2(1.,.62))),-(q.y+.55)-0.); float d2=dot(q-vec2(0.,.05),normalize(vec2(1.,.62))); x=smoothstep(.03,-.03,d)*smoothstep(-.03,.03,d2); } else if(k<3.5) x=smoothstep(.5,.4,abs(u.x)+abs(u.y)); else if(k<4.5) x=L(r-.6,.045); else if(k<5.5){ float an=atan(u.x,u.y)/6.2832+.5; x=max(L(r-.9,.05)*step(an,v),L(r-.9,.05)*.22); } else if(k<6.5){ vec2 q=abs(u); x=L(q.x-q.y,.075)*step(.45,q.x)*step(q.x,.95); } else x=smoothstep(.09,.0,abs(r-.86))*smoothstep(.45,.15,abs(atan(u.x,u.y))); float s=x; if(s*a<.01) discard; gl_FragColor=vec4(col,s*a); }`}));r.renderOrder=20,r.frustumCulled=!1,r.visible=!1,i.add(r),e.push(r)}let n=0;return{begin(){n=0},put(s,r,a,l,u,h=1,p=0,d=40,o=1){if(n>=e.length)return;let x=e[n++];x.visible=!0,x.position.copy(r).multiplyScalar(d),x.scale.setScalar(a*d),x.quaternion.copy(u),p&&x.rotateZ(p),x.material.uniforms.k.value=s,x.material.uniforms.col.value.set(l),x.material.uniforms.a.value=h,x.material.uniforms.v.value=o},end(){for(let s=n;s<e.length;s++)e[s].visible=!1}}}var ci=1600,gs=1e3,vs=[2.72,1.7];function Ch(){let i=Ys(vs[0],vs[1],ci),e=[];i.renderOrder=30;let t="menu",n="#26241c",s="#a8260f",r="rgba(38,36,28,.62)",a=(o,x,_,y,v,f=n,S="center")=>{In(o,v),o.textAlign=S,o.fillStyle=f,o.fillText(x,_,y)},l=Object.assign(document.createElement("canvas"),{width:ci,height:gs});{let o=l.getContext("2d");o.fillStyle="#3b2c1d",o.beginPath(),o.roundRect(4,4,ci-8,gs-8,34),o.fill(),o.strokeStyle="#1f160d",o.lineWidth=8,o.stroke(),o.save(),o.shadowColor="rgba(0,0,0,.55)",o.shadowBlur=22,o.shadowOffsetY=6;let x=o.createLinearGradient(0,0,ci,gs);x.addColorStop(0,"#e6dabb"),x.addColorStop(.6,"#dccfab"),x.addColorStop(1,"#cdbd93"),o.fillStyle=x,o.fillRect(34,34,ci-68,gs-68),o.restore();for(let y=0;y<5200;y++)o.fillStyle=`rgba(${y%2?"90,70,35":"255,250,230"},${Math.random()*.11})`,o.fillRect(34+Math.random()*(ci-70),34+Math.random()*(gs-70),1+Math.random()*3,1+Math.random()*3);o.strokeStyle="rgba(90,65,30,.13)",o.lineWidth=3;for(let y of[ci/3,ci*2/3])o.beginPath(),o.moveTo(y,34),o.lineTo(y+3,gs-34),o.stroke();let _=o.createLinearGradient(0,0,0,62);_.addColorStop(0,"#c9c6bb"),_.addColorStop(1,"#6f6c62"),o.fillStyle=_,o.beginPath(),o.roundRect(ci/2-150,0,300,46,12),o.fill()}let u=(o,x,_,y,v,f,S,A)=>{e.push([x,_,y,v,f]),o.fillStyle=A?"rgba(255,252,238,.85)":S?"rgba(255,250,232,.6)":"rgba(255,250,232,.26)",o.fillRect(_,y,v,f),o.strokeStyle=A?n:"rgba(38,36,28,.45)",o.lineWidth=A?6:3,o.strokeRect(_,y,v,f),S&&(o.strokeStyle=s,o.lineWidth=8,o.lineJoin="round",o.beginPath(),o.moveTo(_-7,y-4),o.lineTo(_+v+5,y-7),o.lineTo(_+v+7,y+f+5),o.lineTo(_-5,y+f+7),o.lineTo(_-8,y-12),o.stroke(),f>200&&(o.lineWidth=11,o.lineCap="round",o.beginPath(),o.moveTo(_+22,y+36),o.lineTo(_+38,y+54),o.lineTo(_+70,y+14),o.stroke()))},h=(o,x,_,y,v,f,S,A,M)=>{e.push([x,_,y,v,f]),o.save(),o.shadowColor="rgba(0,0,0,.4)",o.shadowBlur=M?20:8,o.shadowOffsetY=5,o.fillStyle=M?"#c93217":s,o.beginPath(),o.roundRect(_,y,v,f,14),o.fill(),o.restore(),o.strokeStyle="rgba(255,240,205,.6)",o.lineWidth=4,o.beginPath(),o.roundRect(_+9,y+9,v-18,f-18,8),o.stroke(),a(o,S,_+v/2,y+f/2+4,A,"#fff4da")},p=(o,x,_,y)=>{o.save(),o.translate(x,_),o.transform(1,-.05,-.2,1,0,0),o.direction="ltr",o.lineJoin="round",In(o,y),o.textAlign="right",o.strokeStyle=n,o.lineWidth=y*.17,o.strokeText("Mustang",0,0),o.fillStyle="#f0b429",o.fillText("Mustang",0,0),o.restore(),o.direction="rtl"},d=(o,x,_,y,v,f)=>{o.save(),o.translate(_,y),o.rotate(-.16),o.globalAlpha=.82,In(o,v);let S=o.measureText(x).width+v*.9;o.strokeStyle=f,o.lineWidth=v*.09,o.strokeRect(-S/2,-v*.78,S,v*1.5),a(o,x,0,v*.05,v,f),o.restore()};return i.paint=(o,x,_)=>i.draw([t=_.mode,o.kind,o.level,x,_.flip,_.how,o.score].join(),(y,v,f)=>{if(e.length=0,y.drawImage(l,0,0),t==="menu"){p(y,v-84,132,104),a(y,"\u05DE\u05E9\u05D9\u05DE\u05D4 1: \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",622,104,40,n,"left"),a(y,"2. \u05D4\u05E8\u05DB\u05D1\u05EA, 3. \u05D4\u05E2\u05D9\u05E8: \u05D1\u05E7\u05E8\u05D5\u05D1",622,152,28,r,"left");{let S=i.map;y.save(),y.translate(330,392),y.rotate(-.028),y.shadowColor="rgba(0,0,0,.45)",y.shadowBlur=16,y.shadowOffsetY=6,y.fillStyle="#f7f2e2",y.fillRect(-258,-300,516,600),y.shadowColor="transparent";let A=484;if(S){y.drawImage(S.c,-A/2,-284,A,A);let M=w=>[w[0]/S.N*A-A/2,w[1]/S.N*A-284],T=(w,L,R)=>{In(y,34);let O=y.measureText(w).width;y.fillStyle="rgba(247,242,226,.88)",y.fillRect(L-O/2-10,R-24,O+20,46),a(y,w,L,R+2,34,s)},E=M(S.a),m=M(S.b);T("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",E[0]+150,E[1]+6),T("\u05D4\u05D2\u05E9\u05E8",m[0]+6,m[1]+62)}a(y,"\u05D4\u05D3\u05E0\u05D5\u05D1\u05D4, 1944",0,250,36,n),y.restore()}["p51","spit","f6f"].forEach((S,A)=>{let M=_t[S],T=292,E=v-70-(A+1)*T-A*22,m=200,w=o.kind===S;u(y,"kind:"+S,E,m,T,350,w,x==="kind:"+S),i.pics&&y.drawImage(i.pics[S],E+4,m+6,T-8,(T-8)*380/640),a(y,M.name,E+T/2,m+196,38),[["\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",M.max/190],["\u05D6\u05E8\u05D9\u05D6\u05D5\u05EA",(M.roll/2.25+M.turn/1.12)/2],["\u05D7\u05D5\u05D6\u05E7",M.hull/150]].forEach(([L,R],O)=>{let F=m+240+O*36;a(y,L,E+T-22,F,28,n,"right");for(let C=0;C<5;C++)y.beginPath(),y.arc(E+T-140-C*27,F-1,9,0,7),y.fillStyle=C<Math.round(R*5)?n:"rgba(38,36,28,.18)",y.fill()})}),Ks.forEach((S,A)=>{let T=v-70-(A+1)*292-A*22,E=592;u(y,"level:"+A,T,E,292,92,o.level===A,x==="level:"+A),a(y,S.name,T+292-24,E+48,46,n,"right"),a(y,`${S.n} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD`,T+24,E+48,32,r,"left")}),h(y,"go",v-70-920,726,920,122,"\u05DC\u05D4\u05DE\u05E8\u05D9\u05D0",78,x==="go"),u(y,"flip",90,726,480,122,!1,x==="flip"),a(y,"\u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D0\u05DC\u05D9\u05DA:",330,768,32,r),a(y,_.flip?"\u05D4\u05D0\u05E3 \u05D9\u05D5\u05E8\u05D3":"\u05D4\u05D0\u05E3 \u05E2\u05D5\u05DC\u05D4",330,814,40),a(y,_.how,v/2,912,34,n)}else{let S=t==="end";p(y,v-80,120,84),a(y,S?"\u05D3\u05D5\u05D7 \u05DE\u05E9\u05D9\u05DE\u05D4":"\u05D4\u05E4\u05E1\u05E7\u05D4",v/2-40,130,88,n),S?(a(y,o.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5, \u05D4\u05D2\u05E9\u05E8 \u05E0\u05D9\u05E6\u05DC":o.why||`${o.left} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8`,v/2-40,214,44,r),[["\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",`${o.all-o.left} \u05DE\u05EA\u05D5\u05DA ${o.all}`],["\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",o.kills-(o.all-o.left)],["\u05E4\u05D2\u05D9\u05E2\u05D5\u05EA",o.shots?Math.round(o.hits/o.shots*100)+"%":"0%"],["\u05E0\u05D9\u05E7\u05D5\u05D3",o.score.toLocaleString("en")],["\u05E9\u05D9\u05D0",o.record?"\u05E9\u05D9\u05D0 \u05D7\u05D3\u05E9!":(o.best||0).toLocaleString("en")]].forEach(([A,M],T)=>{let E=312+T*82;a(y,A,v-190,E,46,n,"right"),a(y,String(M),640,E,50,T===4&&o.record?s:n,"left"),y.strokeStyle="rgba(38,36,28,.3)",y.lineWidth=2,y.beginPath(),y.moveTo(630,E+38),y.lineTo(v-180,E+38),y.stroke()}),d(y,o.won?"\u05D4\u05D5\u05E9\u05DC\u05DE\u05D4":"\u05E0\u05DB\u05E9\u05DC\u05D4",360,470,104,o.won?"#3d6a2c":s)):[..._.help].forEach((A,M)=>{In(y,44);let T=y.measureText(A).width;a(y,A,v/2,290+M*84,Math.min(44,44*(v-200)/T))}),h(y,S?"go":"on",v/2+20,760,640,130,S?"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD":"\u05DC\u05D4\u05DE\u05E9\u05D9\u05DA",68,x===(S?"go":"on")),u(y,"menu",v/2-660,760,640,130,!1,x==="menu"),a(y,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",v/2-340,828,56)}}),i.at=(o,x)=>{let _=(o/vs[0]+.5)*ci,y=(.5-x/vs[1])*gs;return e.find(([,v,f,S,A])=>_>v&&_<v+S&&y>f&&y<f+A)?.[0]||""},i.hot=e,i.next=(o,x,_)=>{let y=e.find(M=>M[0]===o);if(!y)return e.find(M=>M[0]==="go"||M[0]==="on")?.[0]||"";let v=y[1]+y[3]/2,f=y[2]+y[4]/2,S=o,A=1e9;for(let M of e){if(M===y)continue;let T=M[1]+M[3]/2-v,E=M[2]+M[4]/2-f,m=T*x+E*_,w=Math.abs(T*_)+Math.abs(E*x);if(m<40)continue;let L=m+w*1.6;L<A&&(A=L,S=M[0])}return S},i}var un=i=>document.getElementById(i),Nt=new Bo({antialias:!0,powerPreference:"high-performance"}),Bn=new Xn,Kt=new an(68,innerWidth/innerHeight,.07,9e4),ui=new qn,Gr=Math.PI/180;Nt.toneMapping=Un;Nt.lightSky=new URLSearchParams(location.search).has("light");Nt.outputColorSpace=Jt;Nt.setPixelRatio(Math.min(devicePixelRatio,1.5));Nt.xr.enabled=!0;Nt.xr.setReferenceSpaceType("local-floor");Nt.xr.setFoveation(1);document.body.prepend(Nt.domElement);Bn.add(ui);ui.add(Kt);var yc=()=>{if(Nt.xr.isPresenting)return;let i=innerWidth/innerHeight;Kt.aspect=i,Kt.fov=i>1?68:90,Kt.updateProjectionMatrix(),Nt.setSize(innerWidth,innerHeight)};yc();addEventListener("resize",yc);var Jo=[],Qs=i=>{let e=String(i?.message||i).slice(0,300);if(Jo.length>3||Jo.includes(e))return;Jo.push(e),console.error(i);let t=un("fault")||un("page").appendChild(Object.assign(document.createElement("p"),{id:"fault",dir:"ltr"}));t.style.cssText="font:15px/1.4 monospace;color:#ffb0a0",t.textContent=Jo.join(" | ")};Nt.debug.onShaderError=(i,e,t,n)=>Qs("shader: "+(i.getShaderInfoLog(t)||"")+(i.getShaderInfoLog(n)||"")+(i.getProgramInfoLog(e)||""));Nt.domElement.addEventListener("webglcontextlost",()=>Qs("graphics memory lost"));addEventListener("error",i=>Qs(i.error||i.message));addEventListener("unhandledrejection",i=>Qs(i.reason));(async()=>{let i=0,e=()=>{un("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.min(99,Math.round(++i/17*100))}%`};await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]),await ph(),e();let[t,n,s,r,a]=await Promise.all([mh(Bn,e,Nt),vh(Bn,e),xh(Bn,Nt),_h(Bn),Ah(Bn)]),l={mode:"menu",flip:localStorage.getItem("air-flip")==="1",how:"",help:[],paused:!1},u=Rh(Bn),h=Ch(),p=Ys(3.2,.52,1280),d=Ys(1,.3,256);Bn.add(h,p,d),p.renderOrder=28,d.renderOrder=21;let o=1,x=0,_="go",y=()=>{},v=!1,f=0,S=(de,Re=1.8,we="#ffffff",Xe=!1)=>{let Tt=Xe&&v&&x>0;v=Xe,p.draw(de+we,(Fe,Ke,Mt)=>{Fe.shadowColor="rgba(0,0,0,.6)",Fe.shadowBlur=18,In(Fe,118);let se=Fe.measureText(de).width;se>Ke*.94&&In(Fe,118*Ke*.94/se),Fe.lineJoin="round",Fe.lineWidth=16,Fe.strokeStyle="rgba(8,12,18,.85)",Fe.strokeText(de,Ke/2,Mt/2),Fe.shadowBlur=0,Fe.fillStyle=we,Fe.fillText(de,Ke/2,Mt/2)}),x=Re,o=Tt?Re+3:Re},A=wh(t,n,r,{shout:S,pulse:(de,Re)=>y(de,Re),hole:()=>s.hole(),whole:()=>s.whole(),end:()=>{l.mode="end",_="go",E=.7,document.exitPointerLock?.()}}),M=A.G,T=A.me,E=0,m=de=>{M.kind=de,s.dress(de);for(let Re in n.own)n.own[Re].visible=Re===de};m(localStorage.getItem("air-kind")in{p51:1,spit:1,f6f:1}?localStorage.getItem("air-kind"):"p51"),M.level=Le(+(localStorage.getItem("air-level")??0),0,2);let w=new ht(new Sn(2,2),new jt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{d:{value:0},h:{value:0},g:{value:0}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform float d,h,g; varying vec2 u; void main(){ float r=length(u); float p=h*smoothstep(.55,1.35,r)*.75, q=g*smoothstep(.45,1.2,r); float a=1.-(1.-d)*(1.-p)*(1.-q); gl_FragColor=vec4(vec3(.5,.02,.0)*p*(1.-d)/max(a,.001),a); }"}));w.renderOrder=40,w.frustumCulled=!1,Bn.add(w);let L=de=>{if(!de||E>0)return;Ge.switch(de!=="menu");let[Re,we]=de.split(":");Re==="kind"?(m(we),localStorage.setItem("air-kind",we)):Re==="level"?(M.level=+we,localStorage.setItem("air-level",we)):Re==="flip"?(l.flip=!l.flip,localStorage.setItem("air-flip",l.flip?1:0)):Re==="go"?(l.mode="fly",l.paused=!1,s.whole(),A.start(),H.set(0,0,-1).applyQuaternion(T.q),O(),E=.4):Re==="on"?(l.mode="fly",l.paused=!1,Ge.loud(),O(),E=.3):Re==="menu"&&(l.mode="menu",l.paused=!1,Ge.loud(),s.whole(),A.menu(),_="go",E=.3)},R=()=>{l.mode==="fly"&&(l.mode="pause",l.paused=!0,_="on",E=.3,Ge.guns(!1),document.exitPointerLock?.())},O=()=>{C.on&&!$t&&Nt.domElement.requestPointerLock?.()?.catch?.(()=>{})},F={},C={on:!1,fire:!1,rocket:!1,mx:0,my:0,look:0,x:0,y:0,held:!1},H=ge(0,0,-1),$=new br,re=ge(),z=new wn;addEventListener("keydown",de=>{if(!de.repeat&&(F[de.code]=!0,!!C.on&&(de.code==="KeyP"&&(l.paused?L("on"):R()),de.code==="KeyQ"&&A.spin(-1)&&Ge.whizz(ge(-3,0,0)),de.code==="KeyE"&&A.spin(1)&&Ge.whizz(ge(3,0,0)),l.mode!=="fly"))){let Re={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[de.code];Re&&(_=h.next(_,...Re)),(de.code==="Enter"||de.code==="Space")&&L(_)}}),addEventListener("keyup",de=>{F[de.code]=!1}),addEventListener("blur",()=>{for(let de in F)F[de]=!1;C.fire=C.rocket=!1});let J=Nt.domElement;J.addEventListener("contextmenu",de=>de.preventDefault());let ee=(de,Re)=>($.setFromCamera({x:de/innerWidth*2-1,y:1-Re/innerHeight*2},Kt),oe($.ray)),oe=de=>{if(h.updateMatrixWorld(!0),z.setFromNormalAndCoplanarPoint(ge(0,0,1).transformDirection(h.matrixWorld),ge().setFromMatrixPosition(h.matrixWorld)),!de.intersectPlane(z,re))return null;let Re=h.worldToLocal(re.clone());return Math.abs(Re.x)<vs[0]/2&&Math.abs(Re.y)<vs[1]/2?h.at(Re.x,Re.y):null};J.addEventListener("mousemove",de=>{if(!$t){if(document.pointerLockElement)C.mx+=de.movementX,C.my+=de.movementY;else if(l.mode!=="fly"){let Re=ee(de.clientX,de.clientY);Re&&Re!==_&&Ge.hover(),Re&&(_=Re),J.style.cursor=Re?"pointer":""}}}),J.addEventListener("mousedown",de=>{if(!($t||!C.on)){if(l.mode!=="fly"){let Re=ee(de.clientX,de.clientY);Re&&L(Re);return}if(!document.pointerLockElement)return O();de.button===2?C.rocket=!0:C.fire=!0}}),addEventListener("mouseup",de=>{de.button===2?C.rocket=!1:C.fire=!1}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&l.mode==="fly"&&C.on&&!$t&&R()});let pe={id:null,x:0,y:0,sx:0,sy:0},ye=un("pad");J.addEventListener("touchstart",de=>{de.preventDefault();for(let Re of de.changedTouches)if(l.mode!=="fly"){let we=ee(Re.clientX,Re.clientY);we&&L(we)}else pe.id===null&&Object.assign(pe,{id:Re.identifier,x:Re.clientX,y:Re.clientY,sx:0,sy:0})},{passive:!1}),J.addEventListener("touchmove",de=>{de.preventDefault();for(let Re of de.changedTouches)if(Re.identifier===pe.id){let we=Math.min(innerWidth,innerHeight)*.17;pe.sx=Le((Re.clientX-pe.x)/we,-1,1),pe.sy=Le((Re.clientY-pe.y)/we,-1,1)}},{passive:!1});for(let de of["touchend","touchcancel"])J.addEventListener(de,Re=>{for(let we of Re.changedTouches)we.identifier===pe.id&&(pe.id=null,pe.sx=pe.sy=0)});for(let[de,Re]of[["bfire","fire"],["brock","rocket"]]){un(de).addEventListener("touchstart",we=>{we.preventDefault(),C[Re]=!0},{passive:!1});for(let we of["touchend","touchcancel"])un(de).addEventListener(we,()=>{C[Re]=!1})}un("broll").addEventListener("touchstart",de=>{de.preventDefault(),A.spin(pe.sx<0?-1:1)},{passive:!1}),un("bstop").addEventListener("touchstart",de=>{de.preventDefault(),R()},{passive:!1});let ae=de=>[0,1].map(Re=>{let we=Nt.xr[de](Re);return we.addEventListener("connected",Xe=>{we.userData.side=Xe.data.handedness,we.userData.src=Xe.data}),we.addEventListener("disconnected",()=>{we.userData.side=we.userData.src=null}),ui.add(we),we}),q=ae("getControllerGrip"),X=ae("getController"),K=(de,Re=q)=>Re.find(we=>we.userData.side===de),he=de=>K(de)?.userData.src?.gamepad;y=(de,Re)=>{for(let we of["left","right"])he(we)?.hapticActuators?.[0]?.pulse?.(Le(de),Re)};let D=new ht(new ns(.0025,.0025,1,6).rotateX(Math.PI/2).translate(0,0,-.5),new ts({color:"#ffd98a",transparent:!0,opacity:.75,depthTest:!1})),Q=new ht(new yr(.016,20),new ts({color:"#ffffff",depthTest:!1}));D.renderOrder=31,Q.renderOrder=32,D.visible=Q.visible=!1,Bn.add(D,Q);let xe="right",ve={},Pe=null,ue={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1},Me=new Pt,je=new Pt,Ze=new Pt,dt=new Pt,Oe=new it,ft=new it,xt=new it,qe=ge(),st=ge(),yt=ge(),V=ge(1,1,1),vn=new Mn(0,0,0,"YXZ"),Rt=ge(0,1,0),wt=de=>Math.abs(de)<.12?0:(de-Math.sign(de)*.12)/.88,Ce=(de,Re)=>{Object.assign(ue,{x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1});let we=0;if(Re){let Xe=he("left"),Tt=he("right"),Fe=!!Tt?.buttons[4]?.pressed,Ke=!!Tt?.buttons[5]?.pressed,Mt=!!Xe?.buttons[5]?.pressed||!!Xe?.buttons[4]?.pressed,se=(Tt?.buttons[0]?.value||0)>.5,Ye=(Xe?.buttons[0]?.value||0)>.5,rt=wt(Tt?.axes[2]||0),b=wt(Tt?.axes[3]||0),U=wt(Xe?.axes[2]||0),Y=wt(Xe?.axes[3]||0),W=K("right");if((Tt?.buttons[1]?.value||0)>.5&&W&&l.mode==="fly"?(Me.copy(W.quaternion),Pe||(Pe=Me.clone().invert()),je.copy(Pe).premultiply(Me),qe.set(0,1,0).applyQuaternion(je),fe&&qe.applyQuaternion(dt.setFromAxisAngle(Rt,-fe.y)),rt=Le(Math.atan2(qe.x,qe.y)/.55,-1,1),b=Le(Math.atan2(qe.z,qe.y)/.45,-1,1),Math.abs(rt)<.07&&(rt=0),Math.abs(b)<.07&&(b=0)):Pe=null,l.mode==="fly"){ue.x=rt,we=b,ue.yaw=U,ue.thr=-Y,ue.fire=se,ue.rocket=Ye;let Z=!!Tt?.buttons[3]?.pressed||Fe||Ke;Z&&!ve.k&&A.spin(rt<0||Ke&&!Fe?-1:1)&&Ge.whizz(ge(2,0,0)),ve.k=Z,Mt&&!ve.y&&R()}else{se&&!ve.tr&&(xe==="right"?L(_):xe="right"),Ye&&!ve.tl&&(xe==="left"?L(_):xe="left");let Z=Math.abs(rt)>Math.abs(U)?rt:U,Te=Math.abs(b)>Math.abs(Y)?b:Y,Ne=Math.max(Math.abs(Z),Math.abs(Te))>.6;Ne&&!ve.big&&(_=Math.abs(Z)>Math.abs(Te)?h.next(_,Math.sign(Z),0):h.next(_,0,Math.sign(Te)),ve.stick=3),ve.big=Ne,Mt&&!ve.y&&l.mode==="pause"&&L("on")}Object.assign(ve,{tr:se,tl:Ye,y:Mt}),ve.stick=(ve.stick||0)-de}else if(C.on){ue.thr=(F.KeyW?1:0)-(F.KeyS?1:0),ue.yaw=(F.KeyD?1:0)-(F.KeyA?1:0),ue.fire=C.fire||!!F.Space,ue.rocket=C.rocket||!!F.KeyX;let Xe=(F.ArrowRight?1:0)-(F.ArrowLeft?1:0),Tt=(F.ArrowDown?1:0)-(F.ArrowUp?1:0);if($t)ue.x=Math.sign(pe.sx)*Math.abs(pe.sx)**1.4,we=Math.sign(pe.sy)*Math.abs(pe.sy)**1.4;else if(Xe||Tt)C.kx=Et(C.kx||0,Xe,gn(de,7)),C.ky=Et(C.ky||0,Tt,gn(de,7)),ue.x=C.kx,we=C.ky,H.set(0,0,-1).applyQuaternion(T.q);else{C.kx=C.ky=0;let Fe=qe.set(1,0,0).applyQuaternion(Kt.getWorldQuaternion(Me)),Ke=st.set(0,1,0).applyQuaternion(Me),Mt=.0021*(l.flip?-1:1);H.addScaledVector(Fe,C.mx*.0021).addScaledVector(Ke,-C.my*Mt).normalize(),yt.copy(H).applyQuaternion(Ze.copy(T.q).invert()),Math.acos(Le(-yt.z,-1,1))>.62&&(yt.set(yt.x,yt.y,0).normalize().multiplyScalar(Math.sin(.62)),yt.z=-Math.cos(.62),H.copy(yt).applyQuaternion(T.q));let Ye=Math.atan2(yt.x,-yt.z),rt=Math.atan2(yt.y,-yt.z),b=Math.abs(Ye)<.02?0:Ye;ue.x=Le(b*3.4,-1,1),ue.y=Le(rt*4.2,-.8,1),ue.yaw=Le(Ye*5,-1,1),ue.aimed=!0}}C.mx=C.my=0,ue.aimed||(ue.y=Le(we*(l.flip?-1:1),-1,1)),(E>0||l.mode!=="fly")&&(ue.fire=ue.rocket=!1)},Ot={right:new it().makeBasis(ge(0,1,0),ge(0,0,-1),ge(-1,0,0)),left:new it().makeBasis(ge(0,-1,0),ge(0,0,-1),ge(1,0,0)),flat:new it().makeBasis(ge(-1,0,0),ge(0,0,-1),ge(0,-1,0))},We=[0,0],$e=ge(),c=ge(),g=(de,Re)=>{a.forEach((we,Xe)=>{let Tt=we.left?"left":"right",Fe=K(Tt),Ke=we.left?s.lever:s.stick.a.visible?s.stick.a:s.stick.b;Ke.updateMatrix(),ft.copy(Ke.matrix).multiply(xt.makeTranslation(...we.left?I.left:I.right)).multiply(xt.makeRotationFromEuler(we.left?I.le:I.re)).multiply(we.left?Ot.flat:Ot.right),ft.decompose($e,Me,yt);let Mt=0;Re&&Fe?.visible&&Fe.position.lengthSq()>.001&&(Fe.updateMatrixWorld(!0),xt.copy(Oe).invert().multiply(Fe.matrixWorld).multiply(Ot[Tt]).decompose(c,je,yt),Mt=$e.distanceTo(c)>.4||l.mode!=="fly"?1:0),We[Xe]=Et(We[Xe],Mt,gn(de,9)),We[Xe]>.01&&($e.lerp(c,We[Xe]),Me.slerp(je,We[Xe]));let se=we.u;se.uM.value=Oe,se.uH.value.compose($e,Me,V),se.uOp.value=We[Xe]*.6,se.u0.value.set(0,-.116,-.025).applyMatrix4(se.uH.value);let Ye=we.left?-1:1;se.u2.value.set(Ye*.2,-.27,.1),se.u1.value.copy(se.u2.value).add(se.u0.value).multiplyScalar(.5).add(qe.set(Ye*.13,-.12,.05))})},I={right:ge(0,.425,.031),left:ge(.022,.15,0),re:new Mn(-.12,.25,0),le:new Mn(.25,0,0)},j=de=>{let Re=s.u.uN.value,we=T.v*3.6,Xe=Math.max(0,T.p.y-0),Tt=qe.set(0,0,-1).applyQuaternion(T.q),Fe=T.vel.y,Ke=Math.atan2(Tt.x,-Tt.z),Mt=M.falling?1:0,se=gn(de,6),Ye=(U,Y)=>{Re[U].x+=(Y*Gr-Re[U].x)*se};Ye(0,-150+300*Le(we/800)),Re[1].x=Xe%1e3/1e3*6.2832,Re[1].y=Xe/1e4*6.2832,Ye(3,Le(Fe/40,-1,1)*170),Ye(4,Le(T.bank,-1,1)*26),Re[4].y=Et(Re[4].y,Le(-T.yaw*.5,-.3,.3),se),Re[5].x=Ke,Ye(6,-135+270*(.25+.62*T.thr)*(Mt?.1:1)),Ye(7,-135+270*(.42+.26*T.thr));let rt=1-M.hull/_t[M.kind].hull;Ye(8,-135+270*(.66+rt*.3)),Ye(9,-135+270*(.68-rt*.5)),Ye(10,-135+270*(.86-M.t*4e-4));let b=new Date;Re[11].x=b.getMinutes()/60*6.2832,Re[11].y=(b.getHours()%12/12+b.getMinutes()/720)*6.2832,s.u.uAtt.value.set(Math.asin(Le(Tt.y,-1,1)),T.bank),s.u.uWarn.value.set(rt>.62&&M.t%.6<.3?1:.04,M.rockets>0?1:.04)},te=()=>{let de=_t[M.kind];if(M.mode==="menu"){s.words.forEach(se=>{se.visible=!1});return}s.words.forEach(se=>{se.visible=!0});let Re=(se,Ye,rt)=>{let b=se.createLinearGradient(0,0,0,rt);b.addColorStop(0,"#26282a"),b.addColorStop(1,"#121314"),se.fillStyle=b,se.beginPath(),se.roundRect(2,2,Ye-4,rt-4,22),se.fill(),se.strokeStyle="#5e6058",se.lineWidth=5,se.stroke();for(let[U,Y]of[[20,20],[Ye-20,20],[20,rt-20],[Ye-20,rt-20]])se.fillStyle="#8b887d",se.beginPath(),se.arc(U,Y,8,0,7),se.fill(),se.strokeStyle="#222",se.lineWidth=3,se.beginPath(),se.moveTo(U-5,Y-4),se.lineTo(U+5,Y+4),se.stroke()},we="#e9e2c8",Xe=(se,Ye,rt,b,U,Y=74,W=124)=>{let Z=[...b],Te=Z.reduce((be,Ie)=>be+(Ie==="."?24:Y+6),0),Ne=Ye-Te/2;for(let be of Z){if(be==="."){se.fillStyle=we,se.beginPath(),se.arc(Ne+11,rt+W/2-12,7,0,7),se.fill(),Ne+=24;continue}let Ie=se.createLinearGradient(0,rt-W/2,0,rt+W/2);Ie.addColorStop(0,"#77715c"),Ie.addColorStop(.3,"#f3ecd2"),Ie.addColorStop(.7,"#e6dcbb"),Ie.addColorStop(1,"#6a6450"),se.fillStyle=Ie,se.fillRect(Ne,rt-W/2,Y,W),se.fillStyle=U,In(se,W*.86),se.textAlign="center",se.fillText(be,Ne+Y/2,rt+5),Ne+=Y+6}},Tt=(M.togo/1e3).toFixed(1),Fe=M.togo<5e3;s.words[0].draw([Tt,M.left,Fe].join(),(se,Ye,rt)=>{Re(se,Ye,rt),se.fillStyle=we,In(se,44),se.fillText("\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",Ye*.78,rt*.21),se.fillText("\u05E7\u05F4\u05DE \u05DC\u05D2\u05E9\u05E8",Ye*.32,rt*.21),Xe(se,Ye*.78,rt*.6,String(M.left),"#1b1a16"),Xe(se,Ye*.32,rt*.6,Tt.padStart(4,"0"),Fe?"#b3220f":"#1b1a16")});let Ke=Math.round(Le(M.hull/de.hull)*24),Mt=Math.round(M.heat*24);s.words[1].draw([Ke,Mt,M.rockets,M.lives,M.jam>0].join(),(se,Ye,rt)=>{Re(se,Ye,rt);let b=(U,Y,W,Z)=>{se.fillStyle=we,In(se,42),se.textAlign="right",se.fillText(U,Ye-38,Y);let Te=40,Ne=Ye-210;se.fillStyle="#060707",se.fillRect(Te,Y-19,Ne,36);for(let be=0;be<24;be++)se.fillStyle=be<W?Z:"rgba(233,226,200,.10)",se.fillRect(Te+Ne-(be+1)*Ne/24+2,Y-15,Ne/24-4,28)};b("\u05DE\u05D8\u05D5\u05E1",rt*.21,Ke,Ke>14?"#b9cf8a":Ke>7?"#f0b83f":"#f0573a"),b("\u05D7\u05D5\u05DD",rt*.43,Mt,M.jam>0?"#ff4a2a":"#e9964a"),se.fillStyle=we,In(se,42),se.textAlign="right",se.fillText("\u05E8\u05E7\u05D8\u05D5\u05EA",Ye-38,rt*.72);for(let U=0;U<de.rockets;U++){let Y=Ye-208-U*34,W=rt*.71;se.fillStyle=U<M.rockets?"#f0b83f":"rgba(233,226,200,.16)",se.beginPath(),se.moveTo(Y,W-34),se.quadraticCurveTo(Y+11,W-20,Y+10,W-6),se.lineTo(Y+10,W+18),se.lineTo(Y+15,W+32),se.lineTo(Y-15,W+32),se.lineTo(Y-10,W+18),se.lineTo(Y-10,W-6),se.quadraticCurveTo(Y-11,W-20,Y,W-34),se.fill()}for(let U=0;U<Math.max(0,M.lives);U++){let Y=52+U*38,W=rt*.71;se.fillStyle=we,se.fillRect(Y-15,W-7,30,9),se.fillRect(Y-3,W-22,6,42),se.fillRect(Y-8,W+13,16,6)}se.textAlign="center"})},B=ge(),N=ge(),G=ge(),k=()=>{if(u.begin(),d.visible=!1,l.mode!=="fly"||M.falling)return u.end();Me.copy(Kt.getWorldQuaternion(je)),G.set(0,0,-1).applyQuaternion(T.q),B.set(1,0,0).applyQuaternion(T.q),N.set(0,1,0).applyQuaternion(T.q);let de=null,Re=1e9;for(let Fe of M.foes){if(Fe.state==="fall"||Fe.state==="gone")continue;qe.copy(Fe.p).sub(T.p);let Ke=qe.length(),Mt=qe.dot(G)/Ke;if(Fe.big||Ke<2500){let se=Le(_t[Fe.k].span*1.25/Ke,.01,.3);Mt>.2&&(Ke>330||M.mark===Fe&&Ke>190)&&u.put(1,qe.clone().divideScalar(Ke),se,Fe.big?"#ffc94d":"#ff6a4a",Me,M.mark===Fe?.95:.55);let Ye=Ke*(Fe.big?1:.45)*(Mt>.75?1:1.5);Ye<Re&&(Re=Ye,de={f:Fe,d:Ke,fr:Mt,dir:qe.clone().divideScalar(Ke)})}}let we=M.lead;if(we&&we.r<1150&&u.put(0,we.dir,.016,we.an<Ks[M.level].help*Gr&&we.r<(we.f.big?1e3:480)?"#ff4a2a":"#ffffff",Me,1),we&&we.r<1150){let Fe=1-(we.f.wound||0);u.put(5,we.dir,.025,Fe>.6?"#ffffff":Fe>.3?"#ffc94d":"#ff5a3a",Me,.9,0,40,Le(Fe)),M.bite>.05&&u.put(6,we.dir,.021+(1-M.bite)*.008,"#ffffff",Me,M.bite)}if(M.hurt>.05&&M.from){st.copy(M.from).sub(T.p);let Fe=st.dot(B),Ke=st.dot(N);u.put(7,G,.23,"#ff3a22",T.q,M.hurt*.9,Math.atan2(-Fe,Ke))}if(de)if(de.fr<.86){let Fe=de.dir.dot(B),Ke=de.dir.dot(N),Mt=Math.hypot(Fe,Ke)||1;M.mark||u.put(2,qe.copy(G).addScaledVector(B,Fe/Mt*.21).addScaledVector(N,Ke/Mt*.21).normalize(),.036,de.f.big?"#ffc94d":"#ff6a4a",T.q,.95,Math.atan2(-Fe,Ke))}else{let Fe=M.mark?{dir:qe.copy(M.mark.p).sub(T.p).normalize().clone(),d:M.mark.p.distanceTo(T.p)}:de;if(Fe.d>180){let Ke=Fe.d>950?(Fe.d/1e3).toFixed(1)+" \u05E7\u05F4\u05DE":Math.round(Fe.d/10)*10+" \u05DE\u05F3";d.draw(Ke,(se,Ye,rt)=>{In(se,52),se.lineWidth=9,se.strokeStyle="rgba(8,12,18,.7)",se.strokeText(Ke,Ye/2,rt/2),se.fillStyle="#fff",se.fillText(Ke,Ye/2,rt/2)}),d.visible=!0;let Mt=Le(_t[de.f.k].span*1.25/Fe.d,.01,.3);d.position.copy(Fe.dir).multiplyScalar(40).addScaledVector(st.set(0,1,0).applyQuaternion(Me),-(Mt+.014)*40),d.quaternion.copy(Me),d.scale.setScalar(3.4)}}{qe.copy(A.mate.p).sub(T.p);let Fe=qe.length();Fe>60&&Fe<1500&&qe.dot(G)/Fe>.3&&u.put(3,qe.divideScalar(Fe).clone().addScaledVector(N,.02),.007,"#8fd0ff",Me,.75)}let Xe=qe.copy(A.BRIDGE).sub(T.p),Tt=Xe.length();Xe.dot(G)/Tt>.3&&M.togo<12e3&&u.put(3,Xe.divideScalar(Tt).clone(),.012,"#6fd0ff",Me,.9),ue.aimed&&!Nt.xr.isPresenting&&u.put(4,H,.021,"#ffffff",Me,.8),u.end()},le=new Set(JSON.parse(localStorage.getItem("air-told")||"[]")),me=de=>{le.has(de)||(le.add(de),localStorage.setItem("air-told",JSON.stringify([...le])))},P=0,ne=(de,Re)=>{if(l.mode!=="fly"||M.falling)return;let we=(Fe,Ke,Mt)=>Re?Fe:$t?Mt:Ke;if(Math.abs(ue.x)>.3&&me("fly"),ue.thr&&me("speed"),M.shots>12&&me("gun"),M.rockets<_t[M.kind].rockets&&me("rocket"),M.spin>0&&me("roll"),(P-=de)>0||x>-.6||M.t<5)return;let Xe=M.lead?.r??9999,Tt=[["fly",M.t>5,we("\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D4\u05D6\u05D9\u05D6 \u05D0\u05EA \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA")],["gun",Xe<800,we("\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05D0\u05E9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC")],["rocket",Xe<420&&le.has("gun"),we("\u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D4","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D4","\u05E8\u05E7\u05D8\u05D4: \u05E4\u05D9\u05E6\u05D5\u05E5 \u05D2\u05D3\u05D5\u05DC")],["speed",M.t>16&&le.has("gun"),we("\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","W \u05D5-S: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","")],["roll",M.hurt>0&&le.has("gun"),we("\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! A: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! \u05D2\u05DC\u05D2\u05D5\u05DC: \u05DC\u05D4\u05EA\u05D7\u05DE\u05E7")]].find(([Fe,Ke])=>Ke&&!le.has(Fe)&&!($t&&Fe==="speed"));Tt&&(S(Tt[2],2.6,"#bfe6ff"),P=7)},ce=0,_e=+(localStorage.getItem("air-scale")||1),Se=1,Ee=1,ze=0,fe=null,et=0,Be=0,De=0,ct=0,kt=0,xn=0,js=0,zn=ge(),$o=new URLSearchParams(location.search).has("fps");function er(de){let Re=de-et,we=Le(Re/1e3||.014,.001,.045);et=de;let Xe=Nt.xr.isPresenting;if(Xe&&(kt++,(xn+=Re)>2e3)){let se=kt/xn*1e3;$o&&S(`${Math.round(se)}`,1.2),se<64&&l.mode==="fly"&&(t.share>.45?t.share-=.2:ce<1?ce=1:++js>3&&(js=0,localStorage.setItem("air-scale",Math.max(.7,_e-.1).toFixed(2)))),kt=xn=0}if(E-=we,Ce(we,Xe),!l.paused){if(Be+=we,On.uT.value=Be,Se=M.slow>0?.34:1,M.slow=(M.slow||0)-we,Se<1&&Ee>.95&&Ge.slow(),Ee=Et(Ee,Se,gn(we,Se<1?22:5)),M.lead&&!ue.aimed&&M.lead.r<900&&M.lead.an<5*Gr){let se=Et(.5,1,Le(M.lead.an/(5*Gr)));ue.x*=se,ue.y*=se}A.update(we*Ee,ue),r.wind(T.vel,l.mode==="fly"?Le((T.v-60)/110):.4)}let Tt=M.shake*(Xe?.35:1)+M.rough*(Xe?.12:.35);if(zn.set(ke(-1,1),ke(-1,1),ke(-1,1)).multiplyScalar(l.paused?0:Tt*.008+(T.pull>3?.001:3e-4)),l.paused||(zn.z+=M.kick*(Xe?.0035:.01),zn.y+=M.kick*.0016),Xe){!fe&&Kt.position.lengthSq()>.001&&(qe.set(0,0,-1).applyQuaternion(Kt.quaternion),fe={p:Kt.position.clone(),y:Math.atan2(-qe.x,-qe.z)});let se=fe||{p:ge(0,1.6,0),y:0};Me.setFromAxisAngle(Rt,-se.y),ui.quaternion.copy(T.q).multiply(Me),ui.position.copy(se.p).applyQuaternion(ui.quaternion).multiplyScalar(-1).add(zn)}else{ui.quaternion.copy(T.q),ui.position.copy(zn),Kt.position.set(0,0,0),yt.copy(H).applyQuaternion(Ze.copy(T.q).invert());let se=ue.aimed&&l.mode==="fly"?Le(Math.atan2(yt.x,-yt.z),-.6,.6)*.5:ue.x*.1,Ye=ue.aimed&&l.mode==="fly"?Le(Math.atan2(yt.y,-yt.z),-.6,.6)*.45:ue.y*.06,rt=gn(we,7);C.x=Et(C.x,l.mode==="fly"?-se:0,rt),C.y=Et(C.y,l.mode==="fly"?Ye:-.03,rt),Kt.rotation.set(C.y-.045,C.x+zn.x*1.2,zn.y,"YXZ"),F.KeyC&&(Kt.rotation.y+=Math.PI*.8)}ui.updateMatrixWorld(!0),Kt.isXR=Xe,On.uO.value.copy(T.p),Oe.makeRotationFromQuaternion(T.q);let Fe=t.inside(T.p);On.uWhite.value=Fe*Fe*.03,Fe>.3&&(M.shake=Math.max(M.shake,.14*Fe)),On.uGlow.value.setRGB(1,.62,.3).multiplyScalar(Math.max(0,M.flash-.35)*.9),s.pose(Oe,T.q,ue.x,(ue.aimed,ue.y),T.thr),s.u.uFlash.value=Math.min(1.4,M.flash),s.sight.uHit.value=M.lead&&M.lead.an<Ks[M.level].help*Gr&&M.lead.r<(M.lead.f.big?1e3:480)?1:0,j(we),te(),g(we,Xe);let Ke=n.own[M.kind],Mt=_t[M.kind].eye;if(ft.copy(Oe).multiply(xt.makeTranslation(-Mt[0],-Mt[1]-.06,-Mt[2])),Ke.matrix.copy(ft),Ke.matrixWorldNeedsUpdate=!0,Ke.material.uniforms.uSoot.value=Le(1-M.hull/_t[M.kind].hull-.3),n.begin(),A.draw(),l.mode==="menu"&&(je.setFromAxisAngle(Rt,.62+Math.sin(Be*.35)*.22).premultiply(T.q).multiply(Me.setFromAxisAngle(qe.set(0,0,1),.32+Math.sin(Be*.5)*.12)),st.set(Math.sin(Be*.4)*.6,6.1+Math.sin(Be*.7)*.25,-19).applyQuaternion(T.q).add(T.p),qe.set(..._t[M.kind].props[0].slice(0,2),0).applyQuaternion(je),st.sub(qe),n.put(M.kind,st,je,T.p,{fine:!0})),n.spin(M.kind,ft),n.end(),l.paused||r.update(we*Ee,T.p,t.h),t.update(we,T.p,Kt),k(),h.visible=l.mode!=="fly",h.visible&&(h.paint(M,_,l),qe.set(0,l.mode==="menu"?-.12:.05,Xe?-2.5:-2.05).applyQuaternion(T.q),h.position.copy(qe),h.quaternion.copy(T.q),!Xe&&Kt.aspect<1.62&&h.position.copy(qe.multiplyScalar(1.62/Kt.aspect))),D.visible=Q.visible=!1,Xe&&h.visible){let se=K(xe,X);if(se?.visible){se.updateMatrixWorld(!0),$.ray.origin.setFromMatrixPosition(se.matrixWorld),$.ray.direction.set(0,0,-1).transformDirection(se.matrixWorld);let Ye=oe($.ray);D.position.copy($.ray.origin),D.quaternion.setFromRotationMatrix(se.matrixWorld),D.scale.z=Ye===null?1.2:re.distanceTo($.ray.origin),D.visible=!0,Ye!==null&&(Q.visible=!0,Q.position.copy(re),Q.quaternion.copy(h.quaternion),Ye&&!(ve.stick>0)&&(Ye!==_&&(y(.25,20),Ge.hover()),_=Ye))}}if(l.mode==="fly"&&ue.thr&&!M.falling&&(x<.5||v||(M.lever||0)!==f)){let se=f=M.lever||0;S(se===0||Math.abs(se)<.12?"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA: \u05D0\u05D5\u05D8\u05D5\u05DE\u05D8\u05D9\u05EA":se<0?`\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA: ${se<-.95?"\u05D4\u05DB\u05D9 \u05DC\u05D0\u05D8":"\u05DC\u05D0\u05D8"}  ${Math.round(-se*10)}/10`:`\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA: ${se>.95?"\u05D4\u05DB\u05D9 \u05DE\u05D4\u05E8":"\u05DE\u05D4\u05E8"}  ${Math.round(se*10)}/10`,1,"#bfe6ff",!0)}if(ne(we,Xe),x-=we,p.visible=x>0&&!h.visible,p.visible){p.position.set(0,Xe?1.15:.98,-4.4).applyQuaternion(T.q),p.quaternion.copy(T.q),p.material.uniforms.a.value=Le(x*3);{let se=o-x;p.scale.setScalar(1+.35*Math.exp(-se*14)-.06*Math.exp(-se*5))}}w.material.uniforms.d.value=M.dark,w.material.uniforms.h.value=M.hurt,w.material.uniforms.g.value=Le((T.pull-5)*.22,0,.7),w.visible=M.dark>.002||M.hurt>.002||T.pull>5,G.set(0,0,-1).applyQuaternion(Kt.getWorldQuaternion(Me)),N.set(0,1,0).applyQuaternion(Me),Ge.ears(G,N),Ge.air(l.mode==="fly"&&!l.paused?Math.max(M.rough*.8,Le(M.shake)*.3,On.uWhite.value>.004?.4:0):0,l.mode==="fly"&&!l.paused&&!M.falling&&M.hull<_t[M.kind].hull*.3),(ze-=we)<0&&(ze=.06,Ge.others(l.paused||l.mode!=="fly"?[]:M.foes.filter(se=>se.state!=="gone").map(se=>({d:se.p.distanceToSquared(T.p),f:se})).sort((se,Ye)=>se.d-Ye.d).slice(0,3).filter(se=>se.d<49e4).map(({f:se})=>({big:se.big,p:se.p.clone().sub(T.p),v:(se.vel&&se.state==="fall"?se.vel:se.v2||se.v).clone().sub(T.vel)})))),Ge.fly(.45+T.thr*.5,T.thr,T.v,T.pull,l.mode==="fly"&&M.hull<_t[M.kind].hull*.38?1:0,l.paused?.15:M.falling?.5:1),Xe&&l.mode==="fly"&&Math.random()<.2&&y(.04+T.thr*.05,16),ye&&(ye.hidden=!($t&&C.on&&l.mode==="fly")),Xe||(J.style.cursor=l.mode==="fly"?"none":J.style.cursor==="none"?"":J.style.cursor),(!rn||De++%(ce?5:2)===0)&&s.shade(T.q),Nt.render(Bn,Kt)}let Wr=["\u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9: \u05D4\u05D9\u05D2\u05D5\u05D9. \u05D0\u05D5 \u05DC\u05DC\u05D7\u05D5\u05E5 \u05E2\u05DC \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D4\u05D9\u05DE\u05E0\u05D9\u05EA \u05D5\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05D9\u05D3 \u05DB\u05DE\u05D5 \u05E1\u05D8\u05D9\u05E7 \u05D0\u05DE\u05D9\u05EA\u05D9","\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA","\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05E7\u05D3\u05D9\u05DE\u05D4 \u05DE\u05D4\u05E8, \u05D0\u05D7\u05D5\u05E8\u05D4 \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 A \u05D0\u05D5 B: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],hi=["\u05D4\u05E2\u05DB\u05D1\u05E8: \u05DC\u05D0\u05DF \u05DC\u05D8\u05D5\u05E1 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA","W \u05DE\u05D4\u05E8, S \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA \xB7 P: \u05D4\u05E4\u05E1\u05E7\u05D4","C: \u05DE\u05D1\u05D8 \u05DC\u05D0\u05D7\u05D5\u05E8 \xB7 \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05D7\u05E6\u05D9\u05DD, \u05E8\u05D5\u05D5\u05D7 \u05D5-X","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],tr=["\u05D0\u05E6\u05D1\u05E2 \u05D1\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D4\u05D9\u05D2\u05D5\u05D9","\u05D4\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD, \u05E8\u05E7\u05D8\u05D5\u05EA \u05D5\u05D2\u05DC\u05D2\u05D5\u05DC","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],xs=de=>{l.help=de==="vr"?Wr:$t?tr:hi,l.how=de==="vr"?"\u05E1\u05D8\u05D9\u05E7 \u05D9\u05DE\u05E0\u05D9: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \xB7 \u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 A: \u05D2\u05DC\u05D2\u05D5\u05DC":$t?"\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D9\u05E8\u05D9 \u05D5\u05E8\u05E7\u05D8\u05D5\u05EA":"\u05E2\u05DB\u05D1\u05E8: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC"};xs("pc"),h.pics=n.photos(Nt),h.map=t.photo(),h.visible=p.visible=d.visible=!1,Nt.setAnimationLoop(er),un("say").textContent="\u05D0\u05EA\u05D4 \u05D1\u05EA\u05D0 \u05D4\u05D8\u05D9\u05D9\u05E1. \u05DE\u05D1\u05E0\u05D4 \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D1\u05D3\u05E8\u05DA \u05DC\u05D2\u05E9\u05E8, \u05D5\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05E9\u05D5\u05DE\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05D5.",un("pc").disabled=!1;let _s=de=>{un("page").hidden=!de,un("page").style.display=de?"":"none"};un("pc").onclick=()=>{Ge.start(),C.on=!0,xs("pc"),_s(!1),$t&&document.documentElement.requestFullscreen?.()?.then?.(()=>screen.orientation?.lock?.("landscape")?.catch?.(()=>{}))?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(un("vr").hidden=!1,un("vr").disabled=!1,un("vr").onclick=async()=>{Ge.start();let de;try{de=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]})}catch(Re){return Qs(Re)}_s(!1),C.on=!1,fe=null,xs("vr"),de.addEventListener("end",()=>{_s(!0),yc(),l.mode==="fly"&&R()}),de.addEventListener("visibilitychange",()=>{de.visibilityState==="hidden"&&R()}),Nt.xr.setFramebufferScaleFactor(_e);try{await Nt.xr.setSession(de),Nt.xr.setFoveation(1)}catch(Re){Qs(Re),de.end().catch(()=>{});return}try{de.supportedFrameRates?.includes(72)&&de.updateTargetFrameRate(72)?.catch?.(()=>{})}catch{}Nt.xr.getReferenceSpace()?.addEventListener?.("reset",()=>{fe=null})}),window.air={sound:Ge,r:Nt,scene:Bn,cam:Kt,rig:ui,W:t,C:s,F:A,G:M,me:T,S:l,fx:r,U:On,pc:C,keys:F,H:a,HOLD:I,B:h,inp:ue,aim:H,press:L,pause:R,tick:er,dress:m,craft:n,V:ge,home:()=>fe,over:()=>_}})().catch(i=>{un("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
