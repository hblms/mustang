(()=>{var Nh=0,Wc=1,Dh=2;var Ra=1,Uh=2,Fr=3,Zi=0,Un=1,Ve=2,Js=0,An=1,qc=2,Xc=3,Yc=4,Rn=5;var Qs=100,Fh=101,kh=102,Oh=103,Bh=104,zh=200,Ca=201,Hh=202,Vh=203,Zc=204,kr=205,Gh=206,Wh=207,qh=208,Xh=209,Yh=210,Zh=211,$h=212,Kh=213,Jh=214,Eo=0,To=1,Ao=2,Rr=3,Ro=4,Co=5,Po=6,Io=7,$c=0,Qh=1,jh=2,gi=0,Kc=1,Jc=2,Qc=3,jc=4,tu=5,eu=6,nu=7;var iu=300,ds=301,Is=302,Pa=303,Ia=304,Cr=1e3,Vi=1001,Lo=1002,bn=1003,tl=1004;var su=1005;var Pn=1006,td=1007;var js=1008;var Yn=1009,ru=1010,au=1011,Or=1012,el=1013,ii=1014,vi=1015,si=1016,nl=1017,il=1018,tr=1020,ou=35902,lu=35899,cu=1021,uu=1022,Ri=1023,Wi=1026,$i=1027,La=1028,sl=1029,Ls=1030,rl=1031;var al=1033,Na=33776,Da=33777,Ua=33778,Fa=33779,ol=35840,ll=35841,cl=35842,ul=35843,hl=36196,dl=37492,fl=37496,pl=37488,ml=37489,ka=37490,gl=37491,vl=37808,xl=37809,yl=37810,_l=37811,bl=37812,Ml=37813,Sl=37814,wl=37815,El=37816,Tl=37817,Al=37818,Rl=37819,Cl=37820,Pl=37821,Il=36492,Ll=36494,Nl=36495,Dl=36283,Ul=36284,Oa=36285,Fl=36286;var ca=2300,No=2301,So=2302,kc=2303,Oc=2400,Bc=2401,zc=2402;var ed=3200;var hu=0,nd=1,fs="",Tn="srgb",ua="srgb-linear",ha="linear",rn="srgb";var wo=7680;var id=519,sd=512,rd=513,ad=514,Ba=515,od=516,ld=517,du=518,fu=519,cd=35044,Fn=35048;var pu="300 es",pi=2e3,da=2001;function Zf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var $f={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&($f.Float16Array=Float16Array);function Kf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){let i=fa("canvas");return i.style.display="block",i}var oh={},Pr=null;function mu(...i){let t="THREE."+i.shift();Pr?Pr("log",t,...i):console.log(t,...i)}function hd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=hd(i);let t="THREE."+i.shift();if(Pr)Pr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Te(...i){i=hd(i);let t="THREE."+i.shift();if(Pr)Pr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gi(...i){let t=i.join(" ");t in oh||(oh[t]=!0,Le(...i))}function dd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fd={[Eo]:Eo,[Ao]:Po,[Ro]:Ro,[Rr]:Co,[To]:To,[Po]:Ao,[Io]:Io,[Co]:Rr},qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pc=Math.PI/180,Do=180/Math.PI;function za(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[t&255]+Gn[t>>8&255]+"-"+Gn[t>>16&15|64]+Gn[t>>24&255]+"-"+Gn[e&63|128]+Gn[e>>8&255]+"-"+Gn[e>>16&255]+Gn[e>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function $e(i,t,e){return Math.max(t,Math.min(e,i))}function Jf(i,t){return(i%t+t)%t}function mc(i,t,e){return(1-e)*i+e*t}function kl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function gu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=gu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function jf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=gu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Oe=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$e(this.x,t.x,e.x),this.y=$e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$e(this.x,t,e),this.y=$e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let u=n[s+0],h=n[s+1],f=n[s+2],c=n[s+3],o=r[a+0],m=r[a+1],d=r[a+2],b=r[a+3];if(c!==b||u!==o||h!==m||f!==d){let v=u*o+h*m+f*d+c*b;v<0&&(o=-o,m=-m,d=-d,b=-b,v=-v);let p=1-l;if(v<.9995){let y=Math.acos(v),S=Math.sin(y);p=Math.sin(p*y)/S,l=Math.sin(l*y)/S,u=u*p+o*l,h=h*p+m*l,f=f*p+d*l,c=c*p+b*l}else{u=u*p+o*l,h=h*p+m*l,f=f*p+d*l,c=c*p+b*l;let y=1/Math.sqrt(u*u+h*h+f*f+c*c);u*=y,h*=y,f*=y,c*=y}}t[e]=u,t[e+1]=h,t[e+2]=f,t[e+3]=c}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],u=n[s+1],h=n[s+2],f=n[s+3],c=r[a],o=r[a+1],m=r[a+2],d=r[a+3];return t[e]=l*d+f*c+u*m-h*o,t[e+1]=u*d+f*o+h*c-l*m,t[e+2]=h*d+f*m+l*o-u*c,t[e+3]=f*d-l*c-u*o-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,u=Math.sin,h=l(n/2),f=l(s/2),c=l(r/2),o=u(n/2),m=u(s/2),d=u(r/2);switch(a){case"XYZ":this._x=o*f*c+h*m*d,this._y=h*m*c-o*f*d,this._z=h*f*d+o*m*c,this._w=h*f*c-o*m*d;break;case"YXZ":this._x=o*f*c+h*m*d,this._y=h*m*c-o*f*d,this._z=h*f*d-o*m*c,this._w=h*f*c+o*m*d;break;case"ZXY":this._x=o*f*c-h*m*d,this._y=h*m*c+o*f*d,this._z=h*f*d+o*m*c,this._w=h*f*c-o*m*d;break;case"ZYX":this._x=o*f*c-h*m*d,this._y=h*m*c+o*f*d,this._z=h*f*d-o*m*c,this._w=h*f*c+o*m*d;break;case"YZX":this._x=o*f*c+h*m*d,this._y=h*m*c+o*f*d,this._z=h*f*d-o*m*c,this._w=h*f*c-o*m*d;break;case"XZY":this._x=o*f*c-h*m*d,this._y=h*m*c-o*f*d,this._z=h*f*d+o*m*c,this._w=h*f*c+o*m*d;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],u=e[9],h=e[2],f=e[6],c=e[10],o=n+l+c;if(o>0){let m=.5/Math.sqrt(o+1);this._w=.25/m,this._x=(f-u)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(n>l&&n>c){let m=2*Math.sqrt(1+n-l-c);this._w=(f-u)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(l>c){let m=2*Math.sqrt(1+l-n-c);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(u+f)/m}else{let m=2*Math.sqrt(1+c-n-l);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(u+f)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,u=e._y,h=e._z,f=e._w;return this._x=n*f+a*l+s*h-r*u,this._y=s*f+a*u+r*l-n*h,this._z=r*f+a*h+n*u-s*l,this._w=a*f-n*l-s*u-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let u=1-e;if(l<.9995){let h=Math.acos(l),f=Math.sin(h);u=Math.sin(u*h)/f,e=Math.sin(e*h)/f,this._x=this._x*u+n*e,this._y=this._y*u+s*e,this._z=this._z*u+r*e,this._w=this._w*u+a*e,this._onChangeCallback()}else this._x=this._x*u+n*e,this._y=this._y*u+s*e,this._z=this._z*u+r*e,this._w=this._w*u+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,u=t.w,h=2*(a*s-l*n),f=2*(l*e-r*s),c=2*(r*n-a*e);return this.x=e+u*h+a*c-l*f,this.y=n+u*f+l*h-r*c,this.z=s+u*c+r*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$e(this.x,t.x,e.x),this.y=$e(this.y,t.y,e.y),this.z=$e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$e(this.x,t,e),this.y=$e(this.y,t,e),this.z=$e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,u=e.z;return this.x=s*u-r*l,this.y=r*a-n*u,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gc.copy(this).projectOnVector(t),this.sub(gc)}reflect(t){return this.sub(gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new vt,lh=new ye,Fe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,u,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,u,h)}set(t,e,n,s,r,a,l,u,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=l,f[3]=e,f[4]=r,f[5]=u,f[6]=n,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],u=n[6],h=n[1],f=n[4],c=n[7],o=n[2],m=n[5],d=n[8],b=s[0],v=s[3],p=s[6],y=s[1],S=s[4],x=s[7],_=s[2],M=s[5],g=s[8];return r[0]=a*b+l*y+u*_,r[3]=a*v+l*S+u*M,r[6]=a*p+l*x+u*g,r[1]=h*b+f*y+c*_,r[4]=h*v+f*S+c*M,r[7]=h*p+f*x+c*g,r[2]=o*b+m*y+d*_,r[5]=o*v+m*S+d*M,r[8]=o*p+m*x+d*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],u=t[6],h=t[7],f=t[8];return e*a*f-e*l*h-n*r*f+n*l*u+s*r*h-s*a*u}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],u=t[6],h=t[7],f=t[8],c=f*a-l*h,o=l*u-f*r,m=h*r-a*u,d=e*c+n*o+s*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/d;return t[0]=c*b,t[1]=(s*h-f*n)*b,t[2]=(l*n-s*a)*b,t[3]=o*b,t[4]=(f*e-s*u)*b,t[5]=(s*r-l*e)*b,t[6]=m*b,t[7]=(n*u-h*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let u=Math.cos(r),h=Math.sin(r);return this.set(n*u,n*h,-n*(u*a+h*l)+a+t,-s*h,s*u,-s*(-h*a+u*l)+l+e,0,0,1),this}scale(t,e){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(t,e)),this}rotate(t){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vc=new Fe,ch=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tp(){let i={enabled:!0,workingColorSpace:ua,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===rn&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rn&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ua]:{primaries:t,whitePoint:n,transfer:ha,toXYZ:ch,fromXYZ:uh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:t,whitePoint:n,transfer:rn,toXYZ:ch,fromXYZ:uh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var Ze=tp();function us(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pr,Uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{pr===void 0&&(pr=fa("canvas")),pr.width=t.width,pr.height=t.height;let s=pr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=pr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=us(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(us(e[n]/255)*255):e[n]=us(e[n]);return{data:e,width:t.width,height:t.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ep=0,Ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=za(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(xc(s[a].image)):r.push(xc(s[a]))}else r=xc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var np=0,yc=new vt,On=class i extends qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=Pn,a=js,l=Ri,u=Yn,h=i.DEFAULT_ANISOTROPY,f=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=za(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=u,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cr:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cr:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=iu;On.DEFAULT_ANISOTROPY=1;var fn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=$e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,u=t.elements,h=u[0],f=u[4],c=u[8],o=u[1],m=u[5],d=u[9],b=u[2],v=u[6],p=u[10];if(Math.abs(f-o)<.01&&Math.abs(c-b)<.01&&Math.abs(d-v)<.01){if(Math.abs(f+o)<.1&&Math.abs(c+b)<.1&&Math.abs(d+v)<.1&&Math.abs(h+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(h+1)/2,x=(m+1)/2,_=(p+1)/2,M=(f+o)/4,g=(c+b)/4,w=(d+v)/4;return S>x&&S>_?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=g/n):x>_?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=w/s):_<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),n=g/r,s=w/r),this.set(n,s,r,e),this}let y=Math.sqrt((v-d)*(v-d)+(c-b)*(c-b)+(o-f)*(o-f));return Math.abs(y)<.001&&(y=1),this.x=(v-d)/y,this.y=(c-b)/y,this.z=(o-f)/y,this.w=Math.acos((h+m+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$e(this.x,t.x,e.x),this.y=$e(this.y,t.y,e.y),this.z=$e(this.z,t.z,e.z),this.w=$e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$e(this.x,t,e),this.y=$e(this.y,t,e),this.z=$e(this.z,t,e),this.w=$e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fo=class extends qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fn(0,0,t,e),this.scissorTest=!1,this.viewport=new fn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],u=l.images?l.images[0]:l.image;u.width=t,u.height=e,u.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=u.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pa=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ko=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Me=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,u,h,f,c,o,m,d,b,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,u,h,f,c,o,m,d,b,v)}set(t,e,n,s,r,a,l,u,h,f,c,o,m,d,b,v){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=l,p[13]=u,p[2]=h,p[6]=f,p[10]=c,p[14]=o,p[3]=m,p[7]=d,p[11]=b,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/mr.setFromMatrixColumn(t,0).length(),r=1/mr.setFromMatrixColumn(t,1).length(),a=1/mr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),u=Math.cos(s),h=Math.sin(s),f=Math.cos(r),c=Math.sin(r);if(t.order==="XYZ"){let o=a*f,m=a*c,d=l*f,b=l*c;e[0]=u*f,e[4]=-u*c,e[8]=h,e[1]=m+d*h,e[5]=o-b*h,e[9]=-l*u,e[2]=b-o*h,e[6]=d+m*h,e[10]=a*u}else if(t.order==="YXZ"){let o=u*f,m=u*c,d=h*f,b=h*c;e[0]=o+b*l,e[4]=d*l-m,e[8]=a*h,e[1]=a*c,e[5]=a*f,e[9]=-l,e[2]=m*l-d,e[6]=b+o*l,e[10]=a*u}else if(t.order==="ZXY"){let o=u*f,m=u*c,d=h*f,b=h*c;e[0]=o-b*l,e[4]=-a*c,e[8]=d+m*l,e[1]=m+d*l,e[5]=a*f,e[9]=b-o*l,e[2]=-a*h,e[6]=l,e[10]=a*u}else if(t.order==="ZYX"){let o=a*f,m=a*c,d=l*f,b=l*c;e[0]=u*f,e[4]=d*h-m,e[8]=o*h+b,e[1]=u*c,e[5]=b*h+o,e[9]=m*h-d,e[2]=-h,e[6]=l*u,e[10]=a*u}else if(t.order==="YZX"){let o=a*u,m=a*h,d=l*u,b=l*h;e[0]=u*f,e[4]=b-o*c,e[8]=d*c+m,e[1]=c,e[5]=a*f,e[9]=-l*f,e[2]=-h*f,e[6]=m*c+d,e[10]=o-b*c}else if(t.order==="XZY"){let o=a*u,m=a*h,d=l*u,b=l*h;e[0]=u*f,e[4]=-c,e[8]=h*f,e[1]=o*c+b,e[5]=a*f,e[9]=m*c-d,e[2]=d*c-m,e[6]=l*f,e[10]=b*c+o}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ip,t,sp)}lookAt(t,e,n){let s=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),bs.crossVectors(n,jn),bs.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),bs.crossVectors(n,jn)),bs.normalize(),Ja.crossVectors(jn,bs),s[0]=bs.x,s[4]=Ja.x,s[8]=jn.x,s[1]=bs.y,s[5]=Ja.y,s[9]=jn.y,s[2]=bs.z,s[6]=Ja.z,s[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],u=n[8],h=n[12],f=n[1],c=n[5],o=n[9],m=n[13],d=n[2],b=n[6],v=n[10],p=n[14],y=n[3],S=n[7],x=n[11],_=n[15],M=s[0],g=s[4],w=s[8],P=s[12],T=s[1],U=s[5],D=s[9],B=s[13],q=s[2],K=s[6],ut=s[10],A=s[14],O=s[3],V=s[7],G=s[11],it=s[15];return r[0]=a*M+l*T+u*q+h*O,r[4]=a*g+l*U+u*K+h*V,r[8]=a*w+l*D+u*ut+h*G,r[12]=a*P+l*B+u*A+h*it,r[1]=f*M+c*T+o*q+m*O,r[5]=f*g+c*U+o*K+m*V,r[9]=f*w+c*D+o*ut+m*G,r[13]=f*P+c*B+o*A+m*it,r[2]=d*M+b*T+v*q+p*O,r[6]=d*g+b*U+v*K+p*V,r[10]=d*w+b*D+v*ut+p*G,r[14]=d*P+b*B+v*A+p*it,r[3]=y*M+S*T+x*q+_*O,r[7]=y*g+S*U+x*K+_*V,r[11]=y*w+S*D+x*ut+_*G,r[15]=y*P+S*B+x*A+_*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],u=t[9],h=t[13],f=t[2],c=t[6],o=t[10],m=t[14],d=t[3],b=t[7],v=t[11],p=t[15],y=u*m-h*o,S=l*m-h*c,x=l*o-u*c,_=a*m-h*f,M=a*o-u*f,g=a*c-l*f;return e*(b*y-v*S+p*x)-n*(d*y-v*_+p*M)+s*(d*S-b*_+p*g)-r*(d*x-b*M+v*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],u=t[2],h=t[6],f=t[10];return e*(a*f-l*h)-n*(r*f-l*u)+s*(r*h-a*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],u=t[6],h=t[7],f=t[8],c=t[9],o=t[10],m=t[11],d=t[12],b=t[13],v=t[14],p=t[15],y=e*l-n*a,S=e*u-s*a,x=e*h-r*a,_=n*u-s*l,M=n*h-r*l,g=s*h-r*u,w=f*b-c*d,P=f*v-o*d,T=f*p-m*d,U=c*v-o*b,D=c*p-m*b,B=o*p-m*v,q=y*B-S*D+x*U+_*T-M*P+g*w;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/q;return t[0]=(l*B-u*D+h*U)*K,t[1]=(s*D-n*B-r*U)*K,t[2]=(b*g-v*M+p*_)*K,t[3]=(o*M-c*g-m*_)*K,t[4]=(u*T-a*B-h*P)*K,t[5]=(e*B-s*T+r*P)*K,t[6]=(v*x-d*g-p*S)*K,t[7]=(f*g-o*x+m*S)*K,t[8]=(a*D-l*T+h*w)*K,t[9]=(n*T-e*D-r*w)*K,t[10]=(d*M-b*x+p*y)*K,t[11]=(c*x-f*M-m*y)*K,t[12]=(l*P-a*U-u*w)*K,t[13]=(e*U-n*P+s*w)*K,t[14]=(b*S-d*_-v*y)*K,t[15]=(f*_-c*S+o*y)*K,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,u=t.z,h=r*a,f=r*l;return this.set(h*a+n,h*l-s*u,h*u+s*l,0,h*l+s*u,f*l+n,f*u-s*a,0,h*u-s*l,f*u+s*a,r*u*u+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,u=e._w,h=r+r,f=a+a,c=l+l,o=r*h,m=r*f,d=r*c,b=a*f,v=a*c,p=l*c,y=u*h,S=u*f,x=u*c,_=n.x,M=n.y,g=n.z;return s[0]=(1-(b+p))*_,s[1]=(m+x)*_,s[2]=(d-S)*_,s[3]=0,s[4]=(m-x)*M,s[5]=(1-(o+p))*M,s[6]=(v+y)*M,s[7]=0,s[8]=(d+S)*g,s[9]=(v-y)*g,s[10]=(1-(o+b))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=mr.set(s[0],s[1],s[2]).length(),l=mr.set(s[4],s[5],s[6]).length(),u=mr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mi.copy(this);let h=1/a,f=1/l,c=1/u;return Mi.elements[0]*=h,Mi.elements[1]*=h,Mi.elements[2]*=h,Mi.elements[4]*=f,Mi.elements[5]*=f,Mi.elements[6]*=f,Mi.elements[8]*=c,Mi.elements[9]*=c,Mi.elements[10]*=c,e.setFromRotationMatrix(Mi),n.x=a,n.y=l,n.z=u,this}makePerspective(t,e,n,s,r,a,l=pi,u=!1){let h=this.elements,f=2*r/(e-t),c=2*r/(n-s),o=(e+t)/(e-t),m=(n+s)/(n-s),d,b;if(u)d=r/(a-r),b=a*r/(a-r);else if(l===pi)d=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(l===da)d=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=o,h[12]=0,h[1]=0,h[5]=c,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=d,h[14]=b,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=pi,u=!1){let h=this.elements,f=2/(e-t),c=2/(n-s),o=-(e+t)/(e-t),m=-(n+s)/(n-s),d,b;if(u)d=1/(a-r),b=a/(a-r);else if(l===pi)d=-2/(a-r),b=-(a+r)/(a-r);else if(l===da)d=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=0,h[12]=o,h[1]=0,h[5]=c,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=d,h[14]=b,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},mr=new vt,Mi=new Me,ip=new vt(0,0,0),sp=new vt(1,1,1),bs=new vt,Ja=new vt,jn=new vt,hh=new Me,dh=new ye,Mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],u=s[1],h=s[5],f=s[9],c=s[2],o=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(o,h),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-c,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-$e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(o,m),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin($e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(o,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-f,m),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dh.setFromEuler(this),this.setFromQuaternion(dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rp=0,fh=new vt,gr=new ye,rs=new Me,Qa=new vt,ra=new vt,ap=new vt,op=new ye,ph=new vt(1,0,0),mh=new vt(0,1,0),gh=new vt(0,0,1),vh={type:"added"},lp={type:"removed"},vr={type:"childadded",child:null},_c={type:"childremoved",child:null},bc=!0,Mc=!0,mi=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new vt,e=new Mn,n=new ye,s=new vt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new Fe}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=bc,this.matrixWorldAutoUpdate=Mc,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.multiply(gr),this}rotateOnWorldAxis(t,e){return gr.setFromAxisAngle(t,e),this.quaternion.premultiply(gr),this}rotateX(t){return this.rotateOnAxis(ph,t)}rotateY(t){return this.rotateOnAxis(mh,t)}rotateZ(t){return this.rotateOnAxis(gh,t)}translateOnAxis(t,e){return fh.copy(t).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ph,t)}translateY(t){return this.translateOnAxis(mh,t)}translateZ(t){return this.translateOnAxis(gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qa.copy(t):Qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(ra,Qa,this.up):rs.lookAt(Qa,ra,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),gr.setFromRotationMatrix(rs),this.quaternion.premultiply(gr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vh),vr.child=t,this.dispatchEvent(vr),vr.child=null):Te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lp),_c.child=t,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rs.multiply(t.parent.matrixWorld)),t.applyMatrix4(rs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vh),vr.child=t,this.dispatchEvent(vr),vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let u=l.shapes;if(Array.isArray(u))for(let h=0,f=u.length;h<f;h++){let c=u[h];r(t.shapes,c)}else r(t.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let u=0,h=this.material.length;u<h;u++)l.push(r(t.materials,this.material[u]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let u=this.animations[l];s.animations.push(r(t.animations,u))}}if(e){let l=a(t.geometries),u=a(t.materials),h=a(t.textures),f=a(t.images),c=a(t.shapes),o=a(t.skeletons),m=a(t.animations),d=a(t.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),c.length>0&&(n.shapes=c),o.length>0&&(n.skeletons=o),m.length>0&&(n.animations=m),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(l){let u=[];for(let h in l){let f=l[h];delete f.metadata,u.push(f)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc=t}};mi.DEFAULT_UP=new vt(0,1,0);var Dn=class extends mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},cp={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new vt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new vt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new vt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new vt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,u=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let b of t.hand.values()){let v=e.getJointPose(b,n),p=this._getHandJoint(h,b);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}let f=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],o=f.position.distanceTo(c.position),m=.02,d=.005;h.inputState.pinching&&o>m+d?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&o<=m-d&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(cp)))}return l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Dn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function Sc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Be=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ze.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ze.workingColorSpace){if(t=Jf(t,1),e=$e(e,0,1),n=$e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Sc(a,r,t+1/3),this.g=Sc(a,r,t),this.b=Sc(a,r,t-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(t,e=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Tn){let n=pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Tn){return Ze.workingToColorSpace(Wn.copy(this),t),Math.round($e(Wn.r*255,0,255))*65536+Math.round($e(Wn.g*255,0,255))*256+Math.round($e(Wn.b*255,0,255))}getHexString(t=Tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ze.workingColorSpace){Ze.workingToColorSpace(Wn.copy(this),e);let n=Wn.r,s=Wn.g,r=Wn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),u,h,f=(l+a)/2;if(l===a)u=0,h=0;else{let c=a-l;switch(h=f<=.5?c/(a+l):c/(2-a-l),a){case n:u=(s-r)/c+(s<r?6:0);break;case s:u=(r-n)/c+2;break;case r:u=(n-s)/c+4;break}u/=6}return t.h=u,t.s=h,t.l=f,t}getRGB(t,e=Ze.workingColorSpace){return Ze.workingToColorSpace(Wn.copy(this),e),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=Tn){Ze.workingToColorSpace(Wn.copy(this),t);let e=Wn.r,n=Wn.g,s=Wn.b;return t!==Tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Vs),Si.s===0&&(Si.h=Vs.h),Vs.s===0&&(Vs.h=Si.h);let n=mc(Si.h,Vs.h,e),s=mc(Si.s,Vs.s,e),r=mc(Si.l,Vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new Be;Be.NAMES=pd;var Ti=class extends mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new vt,as=new vt,wc=new vt,os=new vt,xr=new vt,yr=new vt,xh=new vt,Ec=new vt,Tc=new vt,Ac=new vt,Rc=new fn,Cc=new fn,Pc=new fn,ma=class i{constructor(t=new vt,e=new vt,n=new vt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wi.subVectors(s,e),as.subVectors(n,e),wc.subVectors(t,e);let a=wi.dot(wi),l=wi.dot(as),u=wi.dot(wc),h=as.dot(as),f=as.dot(wc),c=a*h-l*l;if(c===0)return r.set(0,0,0),null;let o=1/c,m=(h*u-l*f)*o,d=(a*f-l*u)*o;return r.set(1-m-d,d,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(t,e,n,s,r,a,l,u){return this.getBarycoord(t,e,n,s,os)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,os.x),u.addScaledVector(a,os.y),u.addScaledVector(l,os.z),u)}static getInterpolatedAttribute(t,e,n,s,r,a){return Rc.setScalar(0),Cc.setScalar(0),Pc.setScalar(0),Rc.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,n),Pc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Rc,r.x),a.addScaledVector(Cc,r.y),a.addScaledVector(Pc,r.z),a}static isFrontFacing(t,e,n,s){return wi.subVectors(n,e),as.subVectors(t,e),wi.cross(as).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),as.subVectors(this.a,this.b),wi.cross(as).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;xr.subVectors(s,n),yr.subVectors(r,n),Ec.subVectors(t,n);let u=xr.dot(Ec),h=yr.dot(Ec);if(u<=0&&h<=0)return e.copy(n);Tc.subVectors(t,s);let f=xr.dot(Tc),c=yr.dot(Tc);if(f>=0&&c<=f)return e.copy(s);let o=u*c-f*h;if(o<=0&&u>=0&&f<=0&&u-f>0)return a=u/(u-f),e.copy(n).addScaledVector(xr,a);Ac.subVectors(t,r);let m=xr.dot(Ac),d=yr.dot(Ac);if(d>=0&&m<=d)return e.copy(r);let b=m*h-u*d;if(b<=0&&h>=0&&d<=0)return l=h/(h-d),e.copy(n).addScaledVector(yr,l);let v=f*d-m*c;if(v<=0&&c-f>=0&&m-d>=0)return xh.subVectors(r,s),l=(c-f)/(c-f+(m-d)),e.copy(s).addScaledVector(xh,l);let p=1/(v+b+o);return a=b*p,l=o*p,e.copy(n).addScaledVector(xr,a).addScaledVector(yr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Es=class{constructor(t=new vt(1/0,1/0,1/0),e=new vt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(aa),to.subVectors(this.max,aa),_r.subVectors(t.a,aa),br.subVectors(t.b,aa),Mr.subVectors(t.c,aa),!Ic(up,_r,br,Mr,to)))return!1;Ms.subVectors(br,_r),Ss.subVectors(Mr,br),Gs.subVectors(_r,Mr);let e=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-Gs.z,Gs.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,Gs.z,0,-Gs.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-Gs.y,Gs.x,0];return Ic(e,_r,br,Mr,to)?(eo.crossVectors(Ms,Ss),e=[eo.x,eo.y,eo.z],Ic(e,_r,br,Mr,to)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ls),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ls=[new vt,new vt,new vt,new vt,new vt,new vt,new vt,new vt],Ei=new vt,ja=new Es,_r=new vt,br=new vt,Mr=new vt,Ms=new vt,Ss=new vt,Gs=new vt,aa=new vt,to=new vt,eo=new vt,Ws=new vt,up=[1,0,0,0,1,0,0,0,1];function Ic(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ws.fromArray(i,r);let l=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),u=t.dot(Ws),h=e.dot(Ws),f=n.dot(Ws);if(Math.max(-Math.max(u,h,f),Math.min(u,h,f))>l)return!1}return!0}var En=new vt,no=new Oe,hp=0,dn=class extends qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cd,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=t!==void 0?gu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)no.fromBufferAttribute(this,e),no.applyMatrix3(t),this.setXY(e,no.x,no.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix3(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jf(t,this.array)}};var ga=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var va=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},dp=new Es,oa=new vt,Lc=new vt,Ts=class{constructor(t=new vt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oa.subVectors(t,this.center);let e=oa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(oa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oa.copy(t.center).add(Lc)),this.expandByPoint(oa.copy(t.center).sub(Lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fp=0,fi=new Me,Nc=new mi,Sr=new vt,ti=new Es,la=new Es,zi=new vt,io=new vt,so=new vt,Xe=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zf(t)?va:ga)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,n){return fi.makeTranslation(t,e,n),this.applyMatrix4(fi),this}scale(t,e,n){return fi.makeScale(t,e,n),this.applyMatrix4(fi),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new vt(-1/0,-1/0,-1/0),new vt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ti.setFromBufferAttribute(r),this.morphTargetsRelative?(io.addVectors(this.boundingBox.min,ti.min),so.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(io),this.boundingBox.expandByPoint(so)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new vt,1/0);return}if(t){let n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];la.setFromBufferAttribute(l),this.morphTargetsRelative?(io.addVectors(ti.min,la.min),so.addVectors(ti.max,la.max),ti.expandByPoint(io),ti.expandByPoint(so)):(ti.expandByPoint(la.min),ti.expandByPoint(la.max))}ti.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)zi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(zi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],u=this.morphTargetsRelative;for(let h=0,f=l.count;h<f;h++)zi.fromBufferAttribute(l,h),u&&(Sr.fromBufferAttribute(t,h),zi.add(Sr)),s=Math.max(s,n.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],u=[],h=new Uint8Array(n.count);for(let P=0;P<n.count;P++)l[P]=new vt,u[P]=new vt;let f=new vt,c=new vt,o=new vt,m=new Oe,d=new Oe,b=new Oe,v=new vt,p=new vt;function y(P,T,U){h[P]=h[T]=h[U]=1,f.fromBufferAttribute(n,P),c.fromBufferAttribute(n,T),o.fromBufferAttribute(n,U),m.fromBufferAttribute(r,P),d.fromBufferAttribute(r,T),b.fromBufferAttribute(r,U),c.sub(f),o.sub(f),d.sub(m),b.sub(m);let D=1/(d.x*b.y-b.x*d.y);isFinite(D)&&(v.copy(c).multiplyScalar(b.y).addScaledVector(o,-d.y).multiplyScalar(D),p.copy(o).multiplyScalar(d.x).addScaledVector(c,-b.x).multiplyScalar(D),l[P].add(v),l[T].add(v),l[U].add(v),u[P].add(p),u[T].add(p),u[U].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let P=0,T=S.length;P<T;++P){let U=S[P],D=U.start,B=U.count;for(let q=D,K=Math.min(t.count,D+B);q<K;q+=3)y(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let x=new vt,_=new vt,M=new vt,g=new vt;function w(P){M.fromBufferAttribute(s,P),g.copy(M);let T=l[P];x.copy(T),x.sub(M.multiplyScalar(M.dot(T))).normalize(),x.lengthSq()===0&&(Math.abs(g.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(g,x).normalize()),_.crossVectors(g,T);let D=_.dot(u[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,D)}for(let P=0,T=n.count;P<T;++P)h[P]&&w(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let o=0,m=n.count;o<m;o++)n.setXYZ(o,0,0,0);let s=new vt,r=new vt,a=new vt,l=new vt,u=new vt,h=new vt,f=new vt,c=new vt;if(t)for(let o=0,m=t.count;o<m;o+=3){let d=t.getX(o+0),b=t.getX(o+1),v=t.getX(o+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,v),f.subVectors(a,r),c.subVectors(s,r),f.cross(c),l.fromBufferAttribute(n,d),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,v),l.add(f),u.add(f),h.add(f),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(b,u.x,u.y,u.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let o=0,m=e.count;o<m;o+=3)s.fromBufferAttribute(e,o+0),r.fromBufferAttribute(e,o+1),a.fromBufferAttribute(e,o+2),f.subVectors(a,r),c.subVectors(s,r),f.cross(c),n.setXYZ(o+0,f.x,f.y,f.z),n.setXYZ(o+1,f.x,f.y,f.z),n.setXYZ(o+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zi.fromBufferAttribute(t,e),zi.normalize(),t.setXYZ(e,zi.x,zi.y,zi.z)}toNonIndexed(){function t(l,u){let h=l.array,f=l.itemSize,c=l.normalized,o=new h.constructor(u.length*f),m=0,d=0;for(let b=0,v=u.length;b<v;b++){l.isInterleavedBufferAttribute?m=u[b]*l.data.stride+l.offset:m=u[b]*f;for(let p=0;p<f;p++)o[d++]=h[m++]}return new dn(o,f,c)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let u=s[l],h=t(u,n);e.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,c=h.length;f<c;f++){let o=h[f],m=t(o,n);u.push(m)}e.morphAttributes[l]=u}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(t[h]=u[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let u in n){let h=n[u];t.data.attributes[u]=h.toJSON(t.data)}let s={},r=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],f=[];for(let c=0,o=h.length;c<o;c++){let m=h[c];f.push(m.toJSON(t.data))}f.length>0&&(s[u]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],c=r[h];for(let o=0,m=c.length;o<m;o++)f.push(c[o].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dc=new vt,pp=new vt,mp=new Fe,ei=class{constructor(t=new vt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Dc.subVectors(n,e).cross(pp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mp.getNormalMatrix(t),s=this.coplanarPoint(Dc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gp=0,Ys=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=za(),this.name="",this.type="Material",this.blending=An,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=kr,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let u=r[l];delete u.metadata,a.push(u)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Oe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var cs=new vt,Uc=new vt,ro=new vt,ao=new vt,xa=class{constructor(t=new vt,e=new vt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(cs.copy(this.origin).addScaledVector(this.direction,e),cs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uc.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),ao.copy(this.origin).sub(Uc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ro),l=ao.dot(this.direction),u=-ao.dot(ro),h=ao.lengthSq(),f=Math.abs(1-a*a),c,o,m,d;if(f>0)if(c=a*u-l,o=a*l-u,d=r*f,c>=0)if(o>=-d)if(o<=d){let b=1/f;c*=b,o*=b,m=c*(c+a*o+2*l)+o*(a*c+o+2*u)+h}else o=r,c=Math.max(0,-(a*o+l)),m=-c*c+o*(o+2*u)+h;else o=-r,c=Math.max(0,-(a*o+l)),m=-c*c+o*(o+2*u)+h;else o<=-d?(c=Math.max(0,-(-a*r+l)),o=c>0?-r:Math.min(Math.max(-r,-u),r),m=-c*c+o*(o+2*u)+h):o<=d?(c=0,o=Math.min(Math.max(-r,-u),r),m=o*(o+2*u)+h):(c=Math.max(0,-(a*r+l)),o=c>0?r:Math.min(Math.max(-r,-u),r),m=-c*c+o*(o+2*u)+h);else o=a>0?-r:r,c=Math.max(0,-(a*o+l)),m=-c*c+o*(o+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Uc).addScaledVector(ro,o),m}intersectSphere(t,e){if(t.radius<0)return null;cs.subVectors(t.center,this.origin);let n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,u=n+a;return u<0?null:l<0?this.at(u,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,u,h=1/this.direction.x,f=1/this.direction.y,c=1/this.direction.z,o=this.origin;return h>=0?(n=(t.min.x-o.x)*h,s=(t.max.x-o.x)*h):(n=(t.max.x-o.x)*h,s=(t.min.x-o.x)*h),f>=0?(r=(t.min.y-o.y)*f,a=(t.max.y-o.y)*f):(r=(t.max.y-o.y)*f,a=(t.min.y-o.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),c>=0?(l=(t.min.z-o.z)*c,u=(t.max.z-o.z)*c):(l=(t.max.z-o.z)*c,u=(t.min.z-o.z)*c),n>u||l>s)||((l>n||n!==n)&&(n=l),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,cs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,u=l.x,h=l.y,f=l.z,c=t.x-a.x,o=t.y-a.y,m=t.z-a.z,d=e.x-a.x,b=e.y-a.y,v=e.z-a.z,p=n.x-a.x,y=n.y-a.y,S=n.z-a.z,x=Math.abs(u),_=Math.abs(h),M=Math.abs(f),g,w,P,T,U,D,B,q,K,ut,A,O;if(x>=_&&x>=M?(P=u,D=c,K=d,O=p,u>=0?(g=h,w=f,T=o,U=m,B=b,q=v,ut=y,A=S):(g=f,w=h,T=m,U=o,B=v,q=b,ut=S,A=y)):_>=M?(P=h,D=o,K=b,O=y,h>=0?(g=f,w=u,T=m,U=c,B=v,q=d,ut=S,A=p):(g=u,w=f,T=c,U=m,B=d,q=v,ut=p,A=S)):(P=f,D=m,K=v,O=S,f>=0?(g=u,w=h,T=c,U=o,B=d,q=b,ut=p,A=y):(g=h,w=u,T=o,U=c,B=b,q=d,ut=y,A=p)),P===0)return null;let V=g/P,G=w/P,it=1/P,wt=T-V*D,Bt=U-G*D,lt=B-V*K,R=q-G*K,z=ut-V*O,I=A-G*O,C=z*R-I*lt,k=wt*I-Bt*z,J=lt*Bt-R*wt;if(s){if(C<0||k<0||J<0)return null}else if((C<0||k<0||J<0)&&(C>0||k>0||J>0))return null;let X=C+k+J;if(X===0)return null;let $=it*(C*D+k*K+J*O);return(X>0?$<0:$>0)?null:this.at($/X,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zs=class extends Ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yh=new Me,qs=new xa,oo=new Ts,_h=new vt,lo=new vt,co=new vt,uo=new vt,bh=new vt,Mh=new vt,Sh=new vt,ho=new Oe,fo=new Oe,po=new Oe,Fc=new fn,mo=new fn,wh=new vt,go=new vt,re=class extends mi{constructor(t=new Xe,e=new Zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let u=this.morphTargetInfluences;if(a&&u){mo.setScalar(0);for(let h=0,f=a.length;h<f;h++){let c=u[h];c!==0&&(Fc.fromBufferAttribute(a[h],e),l?mo.addScaledVector(Fc,c):mo.addScaledVector(Fc.sub(n),c))}n.add(mo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(oo.containsPoint(qs.origin)===!1&&(qs.intersectSphere(oo,_h)===null||qs.origin.distanceToSquared(_h)>(t.far-t.near)**2))&&(yh.copy(r).invert(),qs.copy(t.ray).applyMatrix4(yh),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,u=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,c=r.attributes.normal,o=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let d=0,b=o.length;d<b;d++){let v=o[d],p=a[v.materialIndex],y=Math.max(v.start,m.start),S=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let x=y,_=S;x<_;x+=3){let M=l.getX(x),g=l.getX(x+1),w=l.getX(x+2);s=vo(this,p,t,n,h,f,c,M,g,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let v=d,p=b;v<p;v+=3){let y=l.getX(v),S=l.getX(v+1),x=l.getX(v+2);s=vo(this,a,t,n,h,f,c,y,S,x),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(u!==void 0)if(Array.isArray(a))for(let d=0,b=o.length;d<b;d++){let v=o[d],p=a[v.materialIndex],y=Math.max(v.start,m.start),S=Math.min(u.count,Math.min(v.start+v.count,m.start+m.count));for(let x=y,_=S;x<_;x+=3){let M=x,g=x+1,w=x+2;s=vo(this,p,t,n,h,f,c,M,g,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let d=Math.max(0,m.start),b=Math.min(u.count,m.start+m.count);for(let v=d,p=b;v<p;v+=3){let y=v,S=v+1,x=v+2;s=vo(this,a,t,n,h,f,c,y,S,x),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function vp(i,t,e,n,s,r,a,l){let u;if(t.side===Un?u=n.intersectTriangle(a,r,s,!0,l):u=n.intersectTriangle(s,r,a,t.side===Zi,l),u===null)return null;go.copy(l),go.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(go);return h<e.near||h>e.far?null:{distance:h,point:go.clone(),object:i}}function vo(i,t,e,n,s,r,a,l,u,h){i.getVertexAttribute("position",l,lo),i.getVertexAttribute("position",u,co),i.getVertexAttribute("position",h,uo);let f=vp(i,t,e,n,lo,co,uo,wh);if(f){let c=new vt;ma.getBarycoord(wh,lo,co,uo,c),s&&(i.getVertexAttribute("uv",l,ho),i.getVertexAttribute("uv",u,fo),i.getVertexAttribute("uv",h,po),f.uv=new Oe().addScaledVector(ho,c.x).addScaledVector(fo,c.y).addScaledVector(po,c.z)),r&&(i.getVertexAttribute("uv1",l,ho),i.getVertexAttribute("uv1",u,fo),i.getVertexAttribute("uv1",h,po),f.uv1=new Oe().addScaledVector(ho,c.x).addScaledVector(fo,c.y).addScaledVector(po,c.z)),a&&(i.getVertexAttribute("normal",l,bh),i.getVertexAttribute("normal",u,Mh),i.getVertexAttribute("normal",h,Sh),f.normal=new vt().addScaledVector(bh,c.x).addScaledVector(Mh,c.y).addScaledVector(Sh,c.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let o={a:l,b:u,c:h,normal:new vt,materialIndex:0};ma.getNormal(lo,co,uo,o.normal),f.face=o,f.barycoord=c}return f}var Dr=class extends On{constructor(t=null,e=1,n=1,s,r,a,l,u,h=bn,f=bn,c,o){super(null,a,l,u,h,f,s,r,c,o),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class extends dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Xs=new Ts,xp=new Oe(.5,.5),xo=new vt,hs=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],u=r[2],h=r[3],f=r[4],c=r[5],o=r[6],m=r[7],d=r[8],b=r[9],v=r[10],p=r[11],y=r[12],S=r[13],x=r[14],_=r[15];if(s[0].setComponents(h-a,m-f,p-d,_-y).normalize(),s[1].setComponents(h+a,m+f,p+d,_+y).normalize(),s[2].setComponents(h+l,m+c,p+b,_+S).normalize(),s[3].setComponents(h-l,m-c,p-b,_-S).normalize(),n)s[4].setComponents(u,o,v,x).normalize(),s[5].setComponents(h-u,m-o,p-v,_-x).normalize();else if(s[4].setComponents(h-u,m-o,p-v,_-x).normalize(),e===pi)s[5].setComponents(h+u,m+o,p+v,_+x).normalize();else if(e===da)s[5].setComponents(u,o,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=xp.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xo.x=s.normal.x>0?t.max.x:t.min.x,xo.y=s.normal.y>0?t.max.y:t.min.y,xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eh=new Me,Oo=class i{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Eh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hs),n[s].setFromProjectionMatrix(Eh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new hs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ya=class extends On{constructor(t=[],e=ds,n,s,r,a,l,u,h,f){super(t,e,n,s,r,a,l,u,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xi=class extends On{constructor(t,e,n,s,r,a,l,u,h){super(t,e,n,s,r,a,l,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends On{constructor(t,e,n=ii,s,r,a,l=bn,u=bn,h,f=Wi,c=1){if(f!==Wi&&f!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let o={width:t,height:e,depth:c};super(o,s,r,a,l,u,f,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_a=class extends Ai{constructor(t,e=ii,n=ds,s,r,a=bn,l=bn,u,h=Wi){let f={width:t,height:t,depth:1},c=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,l,u,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ba=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yi=class i extends Xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let u=[],h=[],f=[],c=[],o=0,m=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(c,2));function d(b,v,p,y,S,x,_,M,g,w,P){let T=x/g,U=_/w,D=x/2,B=_/2,q=M/2,K=g+1,ut=w+1,A=0,O=0,V=new vt;for(let G=0;G<ut;G++){let it=G*U-B;for(let wt=0;wt<K;wt++){let Bt=wt*T-D;V[b]=Bt*y,V[v]=it*S,V[p]=q,h.push(V.x,V.y,V.z),V[b]=0,V[v]=0,V[p]=M>0?1:-1,f.push(V.x,V.y,V.z),c.push(wt/g),c.push(1-G/w),A+=1}}for(let G=0;G<w;G++)for(let it=0;it<g;it++){let wt=o+it+K*G,Bt=o+it+K*(G+1),lt=o+(it+1)+K*(G+1),R=o+(it+1)+K*G;u.push(wt,Bt,R),u.push(Bt,lt,R),O+=6}l.addGroup(m,O,P),m+=O,o+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ma=class i extends Xe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],u=[],h=[],f=e/2,c=Math.PI/2*t,o=e,m=2*c+o,d=n*2+r,b=s+1,v=new vt,p=new vt;for(let y=0;y<=d;y++){let S=0,x=0,_=0,M=0;if(y<=n){let P=y/n,T=P*Math.PI/2;x=-f-t*Math.cos(T),_=t*Math.sin(T),M=-t*Math.cos(T),S=P*c}else if(y<=n+r){let P=(y-n)/r;x=-f+P*e,_=t,M=0,S=c+P*o}else{let P=(y-n-r)/n,T=P*Math.PI/2;x=f+t*Math.sin(T),_=t*Math.cos(T),M=t*Math.sin(T),S=c+o+P*c}let g=Math.max(0,Math.min(1,S/m)),w=0;y===0?w=-.5/s:y===d&&(w=.5/s);for(let P=0;P<=s;P++){let T=P/s,U=T*Math.PI*2,D=Math.sin(U),B=Math.cos(U);p.x=-_*B,p.y=x,p.z=_*D,l.push(p.x,p.y,p.z),v.set(-_*B,M,_*D),v.normalize(),u.push(v.x,v.y,v.z),h.push(T+w,g)}if(y>0){let P=(y-1)*b;for(let T=0;T<s;T++){let U=P+T,D=P+T+1,B=y*b+T,q=y*b+T+1;a.push(U,D,B),a.push(D,q,B)}}}this.setIndex(a),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Sa=class i extends Xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],u=[],h=new vt,f=new Oe;a.push(0,0,0),l.push(0,0,1),u.push(.5,.5);for(let c=0,o=3;c<=e;c++,o+=3){let m=n+c/e*s;h.x=t*Math.cos(m),h.y=t*Math.sin(m),a.push(h.x,h.y,h.z),l.push(0,0,1),f.x=(a[o]/t+1)/2,f.y=(a[o+1]/t+1)/2,u.push(f.x,f.y)}for(let c=1;c<=e;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$s=class i extends Xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:u};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],c=[],o=[],m=[],d=0,b=[],v=n/2,p=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(m,2));function y(){let x=new vt,_=new vt,M=0,g=(e-t)/n;for(let w=0;w<=r;w++){let P=[],T=w/r,U=T*(e-t)+t;for(let D=0;D<=s;D++){let B=D/s,q=B*u+l,K=Math.sin(q),ut=Math.cos(q);_.x=U*K,_.y=-T*n+v,_.z=U*ut,c.push(_.x,_.y,_.z),x.set(K,g,ut).normalize(),o.push(x.x,x.y,x.z),m.push(B,1-T),P.push(d++)}b.push(P)}for(let w=0;w<s;w++)for(let P=0;P<r;P++){let T=b[P][w],U=b[P+1][w],D=b[P+1][w+1],B=b[P][w+1];(t>0||P!==0)&&(f.push(T,U,B),M+=3),(e>0||P!==r-1)&&(f.push(U,D,B),M+=3)}h.addGroup(p,M,0),p+=M}function S(x){let _=d,M=new Oe,g=new vt,w=0,P=x===!0?t:e,T=x===!0?1:-1;for(let D=1;D<=s;D++)c.push(0,v*T,0),o.push(0,T,0),m.push(.5,.5),d++;let U=d;for(let D=0;D<=s;D++){let q=D/s*u+l,K=Math.cos(q),ut=Math.sin(q);g.x=P*ut,g.y=v*T,g.z=P*K,c.push(g.x,g.y,g.z),o.push(0,T,0),M.x=K*.5+.5,M.y=ut*.5*T+.5,m.push(M.x,M.y),d++}for(let D=0;D<s;D++){let B=_+D,q=U+D;x===!0?f.push(q,q+1,B):f.push(q+1,q,B),w+=3}h.addGroup(p,w,x===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bo=class i extends Xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),h(n),f(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let S=new vt,x=new vt,_=new vt;for(let M=0;M<e.length;M+=3)m(e[M+0],S),m(e[M+1],x),m(e[M+2],_),u(S,x,_,y)}function u(y,S,x,_){let M=_+1,g=[];for(let w=0;w<=M;w++){g[w]=[];let P=y.clone().lerp(x,w/M),T=S.clone().lerp(x,w/M),U=M-w;for(let D=0;D<=U;D++)D===0&&w===M?g[w][D]=P:g[w][D]=P.clone().lerp(T,D/U)}for(let w=0;w<M;w++)for(let P=0;P<2*(M-w)-1;P++){let T=Math.floor(P/2);P%2===0?(o(g[w][T+1]),o(g[w+1][T]),o(g[w][T])):(o(g[w][T+1]),o(g[w+1][T+1]),o(g[w+1][T]))}}function h(y){let S=new vt;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(y),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function f(){let y=new vt;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let x=v(y)/2/Math.PI+.5,_=p(y)/Math.PI+.5;a.push(x,1-_)}d(),c()}function c(){for(let y=0;y<a.length;y+=6){let S=a[y+0],x=a[y+2],_=a[y+4],M=Math.max(S,x,_),g=Math.min(S,x,_);M>.9&&g<.1&&(S<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),_<.2&&(a[y+4]+=1))}}function o(y){r.push(y.x,y.y,y.z)}function m(y,S){let x=y*3;S.x=t[x+0],S.y=t[x+1],S.z=t[x+2]}function d(){let y=new vt,S=new vt,x=new vt,_=new vt,M=new Oe,g=new Oe,w=new Oe;for(let P=0,T=0;P<r.length;P+=9,T+=6){y.set(r[P+0],r[P+1],r[P+2]),S.set(r[P+3],r[P+4],r[P+5]),x.set(r[P+6],r[P+7],r[P+8]),M.set(a[T+0],a[T+1]),g.set(a[T+2],a[T+3]),w.set(a[T+4],a[T+5]),_.copy(y).add(S).add(x).divideScalar(3);let U=v(_);b(M,T+0,y,U),b(g,T+2,S,U),b(w,T+4,x,U)}}function b(y,S,x,_){_<0&&y.x===1&&(a[S]=y.x-1),x.x===0&&x.z===0&&(a[S]=_/2/Math.PI+.5)}function v(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var wa=class i extends Bo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var gn=class i extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),u=Math.floor(s),h=l+1,f=u+1,c=t/l,o=e/u,m=[],d=[],b=[],v=[];for(let p=0;p<f;p++){let y=p*o-a;for(let S=0;S<h;S++){let x=S*c-r;d.push(x,-y,0),b.push(0,0,1),v.push(S/l),v.push(1-p/u)}}for(let p=0;p<u;p++)for(let y=0;y<l;y++){let S=y+h*p,x=y+h*(p+1),_=y+1+h*(p+1),M=y+1+h*p;m.push(S,x,M),m.push(x,_,M)}this.setIndex(m),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(b,3)),this.setAttribute("uv",new xe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ea=class i extends Xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let u=Math.min(a+l,Math.PI),h=0,f=[],c=new vt,o=new vt,m=[],d=[],b=[],v=[];for(let p=0;p<=n;p++){let y=[],S=p/n,x=a+S*l,_=t*Math.cos(x),M=Math.sqrt(t*t-_*_),g=0;p===0&&a===0?g=.5/e:p===n&&u===Math.PI&&(g=-.5/e);for(let w=0;w<=e;w++){let P=w/e,T=s+P*r;c.x=-M*Math.cos(T),c.y=_,c.z=M*Math.sin(T),d.push(c.x,c.y,c.z),o.copy(c).normalize(),b.push(o.x,o.y,o.z),v.push(P+g,1-S),y.push(h++)}f.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let S=f[p][y+1],x=f[p][y],_=f[p+1][y],M=f[p+1][y+1];(p!==0||a>0)&&m.push(S,x,M),(p!==n-1||u<Math.PI)&&m.push(x,_,M)}this.setIndex(m),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(b,3)),this.setAttribute("uv",new xe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function er(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Th(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Th(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qn(i){let t={};for(let e=0;e<i.length;e++){let n=er(i[e]);for(let s in n)t[s]=n[s]}return t}function Th(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ze.workingColorSpace}var md={clone:er,merge:qn},_p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends Ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Be().setHex(s.value);break;case"v2":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new fn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zo=class extends Sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ho=class extends Ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vo=class extends Ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function wr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var As=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Go=class extends As{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],u=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Bc:r=t,l=2*e-n;break;case zc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Bc:a=t,u=2*n-e;break;case zc:a=1,u=n+s[1]-s[0];break;default:a=t-1,u=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(u-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=t*l,h=u-l,f=this._offsetPrev,c=this._offsetNext,o=this._weightPrev,m=this._weightNext,d=(n-e)/(s-e),b=d*d,v=b*d,p=-o*v+2*o*b-o*d,y=(1+o)*v+(-1.5-2*o)*b+(-.5+o)*d+1,S=(-1-m)*v+(1.5+m)*b+.5*d,x=m*v-m*b;for(let _=0;_!==l;++_)r[_]=p*a[f+_]+y*a[h+_]+S*a[u+_]+x*a[c+_];return r}},Wo=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=t*l,h=u-l,f=(n-e)/(s-e),c=1-f;for(let o=0;o!==l;++o)r[o]=a[h+o]*c+a[u+o]*f;return r}},qo=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xo=class extends As{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=t*l,h=u-l,f=this.inTangents,c=this.outTangents;if(!f||!c){let d=(n-e)/(s-e),b=1-d;for(let v=0;v!==l;++v)r[v]=a[h+v]*b+a[u+v]*d;return r}let o=l*2,m=t-1;for(let d=0;d!==l;++d){let b=a[h+d],v=a[u+d],p=m*o+d*2,y=c[p],S=c[p+1],x=t*o+d*2,_=f[x],M=f[x+1],g=Sp(n,e,y,_,s);r[d]=gd(g,b,S,M,v)}return r}};function gd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Mp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Sp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=gd(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let u=Mp(r,t,e,n,s);if(Math.abs(u)<1e-10)break;r=Math.max(0,Math.min(1,r-l/u))}return r}var ni=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wr(e,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wr(t.times,Array),values:wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),yo(t.settings)&&(n.settings={inTangents:wr(t.settings.inTangents,Array),outTangents:wr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ca:e=this.InterpolantFactoryMethodDiscrete;break;case No:e=this.InterpolantFactoryMethodLinear;break;case So:e=this.InterpolantFactoryMethodSmooth;break;case kc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ca;case this.InterpolantFactoryMethodLinear:return No;case this.InterpolantFactoryMethodSmooth:return So;case this.InterpolantFactoryMethodBezier:return kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;yo(this.settings)&&(Ah(this.settings.inTangents,t),Ah(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;yo(this.settings)&&(Rh(this.settings.inTangents,t),Rh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let u=n[l];if(typeof u=="number"&&isNaN(u)){Te("KeyframeTrack: Time is not a valid number.",this,l,u),t=!1;break}if(a!==null&&a>u){Te("KeyframeTrack: Out of order keys.",this,l,u,a),t=!1;break}a=u}if(s!==void 0&&Kf(s))for(let l=0,u=s.length;l!==u;++l){let h=s[l];if(isNaN(h)){Te("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===So,r=t.length-1,a=1;for(let l=1;l<r;++l){let u=!1,h=t[l],f=t[l+1];if(h!==f&&(l!==1||h!==t[0]))if(s)u=!0;else{let c=l*n,o=c-n,m=c+n;for(let d=0;d!==n;++d){let b=e[c+d];if(b!==e[o+d]||b!==e[m+d]){u=!0;break}}}if(u){if(l!==a){t[a]=t[l];let c=l*n,o=a*n;for(let m=0;m!==n;++m)e[o+m]=e[c+m]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,u=a*n,h=0;h!==n;++h)e[u+h]=e[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ah(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Rh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=No;var Rs=class extends ni{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=ca;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="color";var Zo=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};Zo.prototype.ValueTypeName="number";var $o=class extends As{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=(n-e)/(s-e),h=t*l;for(let f=h+l;h!==f;h+=4)ye.slerpFlat(r,0,a,h-l,a,h,u);return r}},Ta=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends ni{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=ca;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}};Ko.prototype.ValueTypeName="vector";var Jo=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,u,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){l++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,l),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),u?u(f):f},this.setURLModifier=function(f){return u=f,this},this.addHandler=function(f,c){return h.push(f,c),this},this.removeHandler=function(f){let c=h.indexOf(f);return c!==-1&&h.splice(c,2),this},this.getHandler=function(f){for(let c=0,o=h.length;c<o;c+=2){let m=h[c],d=h[c+1];if(m.global&&(m.lastIndex=0),m.test(f))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vd=new Jo,Qo=class{constructor(t){this.manager=t!==void 0?t:vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var _o=new vt,bo=new ye,Hi=new vt,Ks=class extends mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(_o,bo,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,bo,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(_o,bo,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_o,bo,Hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ws=new vt,Ch=new Oe,Ph=new Oe,kn=class extends Ks{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Do*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Do*2*Math.atan(Math.tan(pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,Ch,Ph),e.subVectors(Ph,Ch)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/u,e-=a.offsetY*n/h,s*=a.width/u,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ur=class extends Ks{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,u=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=f*this.view.offsetY,u=l-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var wn=class extends Xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Er=-90,Tr=1,Ps=class extends mi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new kn(Er,Tr,t,e);s.layers=this.layers,this.add(s);let r=new kn(Er,Tr,t,e);r.layers=this.layers,this.add(r);let a=new kn(Er,Tr,t,e);a.layers=this.layers,this.add(a);let l=new kn(Er,Tr,t,e);l.layers=this.layers,this.add(l);let u=new kn(Er,Tr,t,e);u.layers=this.layers,this.add(u);let h=new kn(Er,Tr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,u]=e;for(let h of e)this.remove(h);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===da)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,u,h,f]=this.children,c=t.getRenderTarget(),o=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(n,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(c,o,m),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},jo=class extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var xu="\\[\\]\\.:\\/",wp=new RegExp("["+xu+"]","g"),yu="[^"+xu+"]",Ep="[^"+xu.replace("\\.","")+"]",Tp=/((?:WC+[\/:])*)/.source.replace("WC",yu),Ap=/(WCOD+)?/.source.replace("WCOD",Ep),Rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),Cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),Pp=new RegExp("^"+Tp+Ap+Rp+Cp+"$"),Ip=["material","materials","bones","map"],Mo=["__proto__","constructor","prototype"],Hc=class{constructor(t,e,n){let s=n||mn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},mn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wp,"")}static parseTrackName(t){let e=Pp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let u=n(l.children);if(u)return u}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mo.includes(n)||Mo.includes(e.objectIndex)||Mo.includes(s)||Mo.includes(r)){Te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Te("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mn.Composite=Hc;mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray];mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ax=new Float32Array(1);var Ih=new Me,Aa=class{constructor(t,e,n=0,s=1/0){this.ray=new xa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ih.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ih),this}intersectObject(t,e=!0,n=[]){return Vc(t,this,n,e),n.sort(Lh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Vc(t[s],this,n,e);return n.sort(Lh),n}};function Lh(i,t){return i.distance-t.distance}function Vc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Vc(r[a],t,e,!0)}}var Gc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function _u(i,t,e,n){let s=Lp(n);switch(e){case cu:return i*t;case La:return i*t/s.components*s.byteLength;case sl:return i*t/s.components*s.byteLength;case Ls:return i*t*2/s.components*s.byteLength;case rl:return i*t*2/s.components*s.byteLength;case uu:return i*t*3/s.components*s.byteLength;case Ri:return i*t*4/s.components*s.byteLength;case al:return i*t*4/s.components*s.byteLength;case Na:case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:case ul:return Math.max(i,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(t,8)/2;case hl:case dl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fl:case ka:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Il:case Ll:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lp(i){switch(i){case Yn:case ru:return{byteLength:1,components:1};case Or:case au:case si:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case ii:case el:case vi:return{byteLength:4,components:1};case ou:case lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dp(i){let t=new WeakMap;function e(u,h){let f=u.array,c=u.usage,o=f.byteLength,m=i.createBuffer();i.bindBuffer(h,m),i.bufferData(h,f,c),u.onUploadCallback();let d;if(f instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)d=i.HALF_FLOAT;else if(f instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)d=i.SHORT;else if(f instanceof Uint32Array)d=i.UNSIGNED_INT;else if(f instanceof Int32Array)d=i.INT;else if(f instanceof Int8Array)d=i.BYTE;else if(f instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:d,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:o}}function n(u,h,f){let c=h.array,o=h.updateRanges;if(i.bindBuffer(f,u),o.length===0)i.bufferSubData(f,0,c);else{o.sort(s);let m=0;for(let d=1;d<o.length;d++){let b=o[m],v=o[d];v.start<=b.start+b.count+1?b.count=Math.max(b.count,v.start+v.count-b.start):(++m,o[m]=v)}o.length=m+1;for(let d=0,b=o.length;d<b;d++){let v=o[d];i.bufferSubData(f,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(u,h){return u.start-h.start}function r(u){return u.isInterleavedBufferAttribute&&(u=u.data),t.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);let h=t.get(u);h&&(i.deleteBuffer(h.buffer),t.delete(u))}function l(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let c=t.get(u);(!c||c.version<u.version)&&t.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let f=t.get(u);if(f===void 0)t.set(u,e(u,h));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,u,h),f.version=u.version}}return{get:r,remove:a,update:l}}var Up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fp=`#ifdef USE_ALPHAHASH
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
#endif`,kp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gp=`#ifdef USE_BATCHING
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
#endif`,Wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,r0=`vec3 transformedNormal = objectNormal;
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
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",h0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b0=`#ifdef USE_GRADIENTMAP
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
}`,M0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T0=`#ifdef USE_ANISOTROPY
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
#endif`,A0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I0=`PhysicalMaterial material;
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
#endif`,L0=`uniform sampler2D dfgLUT;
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
}`,N0=`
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
#endif`,D0=`#if defined( RE_IndirectDiffuse )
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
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
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,J0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,im=`#ifdef USE_NORMALMAP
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
#endif`,sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ym=`float getShadowMask() {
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
}`,_m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,Mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Am=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Cm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Um=`uniform sampler2D t2D;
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform float backgroundBlurriness;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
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
}`,Hm=`#if DEPTH_PACKING == 3200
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
}`,Vm=`#define DISTANCE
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
}`,Gm=`#define DISTANCE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`uniform float scale;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Zm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,Jm=`#define LAMBERT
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
}`,Qm=`#define MATCAP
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
}`,jm=`#define MATCAP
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
}`,t1=`#define NORMAL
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
}`,e1=`#define NORMAL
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
}`,n1=`#define PHONG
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
}`,i1=`#define PHONG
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
}`,s1=`#define STANDARD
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
}`,r1=`#define STANDARD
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
}`,a1=`#define TOON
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
}`,o1=`#define TOON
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
}`,l1=`uniform float size;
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
}`,c1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,h1=`uniform vec3 color;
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
}`,d1=`uniform float rotation;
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
}`,f1=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Up,alphahash_pars_fragment:Fp,alphamap_fragment:kp,alphamap_pars_fragment:Op,alphatest_fragment:Bp,alphatest_pars_fragment:zp,aomap_fragment:Hp,aomap_pars_fragment:Vp,batching_pars_vertex:Gp,batching_vertex:Wp,begin_vertex:qp,beginnormal_vertex:Xp,bsdfs:Yp,iridescence_fragment:Zp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:jp,color_fragment:t0,color_pars_fragment:e0,color_pars_vertex:n0,color_vertex:i0,common:s0,defaultnormal_vertex:r0,displacementmap_pars_vertex:a0,displacementmap_vertex:o0,emissivemap_fragment:l0,emissivemap_pars_fragment:c0,colorspace_fragment:u0,colorspace_pars_fragment:h0,envmap_fragment:d0,envmap_common_pars_fragment:f0,envmap_pars_fragment:p0,envmap_pars_vertex:m0,envmap_physical_pars_fragment:T0,envmap_vertex:g0,fog_vertex:v0,fog_pars_vertex:x0,fog_fragment:y0,fog_pars_fragment:_0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:M0,lights_lambert_fragment:S0,lights_lambert_pars_fragment:w0,lights_pars_begin:E0,lights_toon_fragment:A0,lights_toon_pars_fragment:R0,lights_phong_fragment:C0,lights_phong_pars_fragment:P0,lights_physical_fragment:I0,lights_physical_pars_fragment:L0,lights_fragment_begin:N0,lights_fragment_maps:D0,lights_fragment_end:U0,lightprobes_pars_fragment:F0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:O0,logdepthbuf_pars_vertex:B0,logdepthbuf_vertex:z0,map_fragment:H0,map_pars_fragment:V0,map_particle_fragment:G0,map_particle_pars_fragment:W0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:X0,morphinstance_vertex:Y0,morphcolor_vertex:Z0,morphnormal_vertex:$0,morphtarget_pars_vertex:K0,morphtarget_vertex:J0,normal_fragment_begin:Q0,normal_fragment_maps:j0,normal_pars_fragment:tm,normal_pars_vertex:em,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:am,iridescence_pars_fragment:om,opaque_fragment:lm,packing:cm,premultiplied_alpha_fragment:um,project_vertex:hm,dithering_fragment:dm,dithering_pars_fragment:fm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:vm,shadowmap_vertex:xm,shadowmask_pars_fragment:ym,skinbase_vertex:_m,skinning_pars_vertex:bm,skinning_vertex:Mm,skinnormal_vertex:Sm,specularmap_fragment:wm,specularmap_pars_fragment:Em,tonemapping_fragment:Tm,tonemapping_pars_fragment:Am,transmission_fragment:Rm,transmission_pars_fragment:Cm,uv_pars_fragment:Pm,uv_pars_vertex:Im,uv_vertex:Lm,worldpos_vertex:Nm,background_vert:Dm,background_frag:Um,backgroundCube_vert:Fm,backgroundCube_frag:km,cube_vert:Om,cube_frag:Bm,depth_vert:zm,depth_frag:Hm,distance_vert:Vm,distance_frag:Gm,equirect_vert:Wm,equirect_frag:qm,linedashed_vert:Xm,linedashed_frag:Ym,meshbasic_vert:Zm,meshbasic_frag:$m,meshlambert_vert:Km,meshlambert_frag:Jm,meshmatcap_vert:Qm,meshmatcap_frag:jm,meshnormal_vert:t1,meshnormal_frag:e1,meshphong_vert:n1,meshphong_frag:i1,meshphysical_vert:s1,meshphysical_frag:r1,meshtoon_vert:a1,meshtoon_frag:o1,points_vert:l1,points_frag:c1,shadow_vert:u1,shadow_frag:h1,sprite_vert:d1,sprite_frag:f1},nr=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ya(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yi(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:Js});r.uniforms.tEquirect.value=e;let a=new re(s,r),l=e.minFilter;return e.minFilter===js&&(e.minFilter=Pn),new Ps(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},zl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new re(new Yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ds||t.mapping===Is?(this._cubemapMaterial===null&&(this._cubemapMaterial=yd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hl(i,t,e){return new nr(i,{minFilter:js,generateMipmaps:t,type:si,colorSpace:ua,depthBuffer:e})}function zr(i,t,e){return new Sn({name:i,uniforms:t,vertexShader:ze.cube_vert,fragmentShader:e,side:Un,blending:Js,depthTest:!1,depthWrite:!1})}function xd(i){return zr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yd(i){return zr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var p1=256,_d=256,m1=512,Su=class{constructor(t){this._cubeMapGenerator=new zl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(kl(6/r),16),p1),l=Math.min(2*a,_d),u=2/l,h=2/a,f=Math.max(Math.sqrt(Math.max(r*r-h*h/3-u*u/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Hl(a,!1,!1),n.texture.minFilter=Pn);let c=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=g1());let o=this._blurMaterial.uniforms;return o.envMap.value=c.texture,o.falloff.value=-.5/(f*f),o.level.value=Math.log2(c.width/l),o.sourceSize.value=l,o.radius.value=a>16?Math.ceil(4*f/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ds||t.mapping===Is?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(kl(s),_d),m1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function g1(){return zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ie={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Ji={basic:{uniforms:qn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:qn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:qn([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:qn([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:qn([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new Be(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:qn([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:qn([ie.points,ie.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:qn([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:qn([ie.common,ie.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:qn([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:qn([ie.sprite,ie.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:qn([ie.common,ie.displacementmap,{referencePosition:{value:new vt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:qn([ie.lights,ie.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Ji.physical={uniforms:qn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var Ol={r:0,b:0,g:0},v1=new Me,zd=new Fe;zd.set(-1,0,0,0,1,0,0,0,1);function x1(i,t,e,n,s,r){let a=new Be(0),l=s===!0?0:1,u,h,f=null,c=0,o=null,m=new WeakMap,d=null;function b(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let g=M.mapping;(g===ds||g===Is||g===Pa||g===Ia)&&_.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=v(_):M=t.get(M)}return M}function v(_){let M=_.background,g=m.get(_);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(_,g));let w=_.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==w){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;d===null&&(d=new Su(i)),g.renderTarget=d.fromTexture(M,w,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=w}return g.renderTarget.texture}function p(_){let M=!1,g=b(_);g===null?S(a,l):g&&g.isColor&&(S(g,1),M=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,M){let g=b(M);g&&g.isCubeTexture?(h===void 0&&(h=new re(new Yi(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:er(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(v1.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(zd),h.material.toneMapped=Ze.getTransfer(g.colorSpace)!==rn,(f!==g||c!==g.version||o!==i.toneMapping)&&(h.material.needsUpdate=!0,f=g,c=g.version,o=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(u===void 0&&(u=new re(new gn(2,2),new Sn({name:"BackgroundMaterial",uniforms:er(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=g,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.toneMapped=Ze.getTransfer(g.colorSpace)!==rn,g.matrixAutoUpdate===!0&&g.updateMatrix(),u.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||c!==g.version||o!==i.toneMapping)&&(u.material.needsUpdate=!0,f=g,c=g.version,o=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null))}function S(_,M){_.getRGB(Ol,vu(i)),e.buffers.color.setClear(Ol.r,Ol.g,Ol.b,M,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),m=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),l=M,S(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,S(a,l)},render:p,addToRenderList:y,dispose:x}}function y1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=o(null),r=s,a=!1;function l(U,D,B,q,K){let ut=!1,A=c(U,q,B,D);r!==A&&(r=A,h(r.object)),ut=m(U,q,B,K),ut&&d(U,q,B,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(ut||a)&&(a=!1,x(U,D,B,q),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function u(){return i.createVertexArray()}function h(U){return i.bindVertexArray(U)}function f(U){return i.deleteVertexArray(U)}function c(U,D,B,q){let K=q.wireframe===!0,ut=n[D.id];ut===void 0&&(ut={},n[D.id]=ut);let A=U.isInstancedMesh===!0?U.id:0,O=ut[A];O===void 0&&(O={},ut[A]=O);let V=O[B.id];V===void 0&&(V={},O[B.id]=V);let G=V[K];return G===void 0&&(G=o(u()),V[K]=G),G}function o(U){let D=[],B=[],q=[];for(let K=0;K<e;K++)D[K]=0,B[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:q,object:U,attributes:{},index:null}}function m(U,D,B,q){let K=r.attributes,ut=D.attributes,A=0,O=B.getAttributes();for(let V in O)if(O[V].location>=0){let it=K[V],wt=ut[V];if(wt===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(wt=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(wt=U.instanceColor)),it===void 0||it.attribute!==wt||wt&&it.data!==wt.data)return!0;A++}return r.attributesNum!==A||r.index!==q}function d(U,D,B,q){let K={},ut=D.attributes,A=0,O=B.getAttributes();for(let V in O)if(O[V].location>=0){let it=ut[V];it===void 0&&(V==="instanceMatrix"&&U.instanceMatrix&&(it=U.instanceMatrix),V==="instanceColor"&&U.instanceColor&&(it=U.instanceColor));let wt={};wt.attribute=it,it&&it.data&&(wt.data=it.data),K[V]=wt,A++}r.attributes=K,r.attributesNum=A,r.index=q}function b(){let U=r.newAttributes;for(let D=0,B=U.length;D<B;D++)U[D]=0}function v(U){p(U,0)}function p(U,D){let B=r.newAttributes,q=r.enabledAttributes,K=r.attributeDivisors;B[U]=1,q[U]===0&&(i.enableVertexAttribArray(U),q[U]=1),K[U]!==D&&(i.vertexAttribDivisor(U,D),K[U]=D)}function y(){let U=r.newAttributes,D=r.enabledAttributes;for(let B=0,q=D.length;B<q;B++)D[B]!==U[B]&&(i.disableVertexAttribArray(B),D[B]=0)}function S(U,D,B,q,K,ut,A){A===!0?i.vertexAttribIPointer(U,D,B,K,ut):i.vertexAttribPointer(U,D,B,q,K,ut)}function x(U,D,B,q){b();let K=q.attributes,ut=B.getAttributes(),A=D.defaultAttributeValues;for(let O in ut){let V=ut[O];if(V.location>=0){let G=K[O];if(G===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(G=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(G=U.instanceColor)),G!==void 0){let it=G.normalized,wt=G.itemSize,Bt=t.get(G);if(Bt===void 0)continue;let lt=Bt.buffer,R=Bt.type,z=Bt.bytesPerElement,I=R===i.INT||R===i.UNSIGNED_INT||G.gpuType===el;if(G.isInterleavedBufferAttribute){let C=G.data,k=C.isInterleavedBuffer===!0?C.stride:C.itemSize,J=G.offset;if(C.isInstancedInterleavedBuffer||C.isInstancedBufferAttribute){for(let X=0;X<V.locationSize;X++)p(V.location+X,C.meshPerAttribute);U.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let X=0;X<V.locationSize;X++)v(V.location+X);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let X=0;X<V.locationSize;X++)S(V.location+X,wt/V.locationSize,R,it,k*z,(J+wt/V.locationSize*X)*z,I)}else{if(G.isInstancedBufferAttribute){for(let C=0;C<V.locationSize;C++)p(V.location+C,G.meshPerAttribute);U.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let C=0;C<V.locationSize;C++)v(V.location+C);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let C=0;C<V.locationSize;C++)S(V.location+C,wt/V.locationSize,R,it,wt*z,wt/V.locationSize*C*z,I)}}else if(A!==void 0){let it=A[O];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(V.location,it);break;case 3:i.vertexAttrib3fv(V.location,it);break;case 4:i.vertexAttrib4fv(V.location,it);break;default:i.vertexAttrib1fv(V.location,it)}}}}y()}function _(){P();for(let U in n){let D=n[U];for(let B in D){let q=D[B];for(let K in q){let ut=q[K];for(let A in ut)f(ut[A].object),delete ut[A];delete q[K]}}delete n[U]}}function M(U){if(n[U.id]===void 0)return;let D=n[U.id];for(let B in D){let q=D[B];for(let K in q){let ut=q[K];for(let A in ut)f(ut[A].object),delete ut[A];delete q[K]}}delete n[U.id]}function g(U){for(let D in n){let B=n[D];for(let q in B){let K=B[q];if(K[U.id]===void 0)continue;let ut=K[U.id];for(let A in ut)f(ut[A].object),delete ut[A];delete K[U.id]}}}function w(U){for(let D in n){let B=n[D],q=U.isInstancedMesh===!0?U.id:0,K=B[q];if(K!==void 0){for(let ut in K){let A=K[ut];for(let O in A)f(A[O].object),delete A[O];delete K[ut]}delete B[q],Object.keys(B).length===0&&delete n[D]}}}function P(){T(),a=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:P,resetDefaultState:T,dispose:_,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:g,initAttributes:b,enableAttribute:v,disableUnusedAttributes:y}}function _1(i,t,e){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),e.update(h,n,1)}function a(u,h,f){f!==0&&(i.drawArraysInstanced(n,u,h,f),e.update(h,n,f))}function l(u,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,f);let o=0;for(let m=0;m<f;m++)o+=h[m];e.update(o,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function b1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==Ri&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let w=g===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Yn&&g!==vi&&!w&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=u(h);f!==h&&(Le("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let c=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),o=e.logarithmicDepthBuffer===!0&&c===!1;e.reversedDepthBuffer===!0&&c===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&c===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:o,reversedDepthBuffer:c,maxTextures:m,maxVertexTextures:d,maxTextureSize:b,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:x,maxSamples:_,samples:M}}function M1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ei,l=new Fe,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(c,o){let m=c.length!==0||o||n!==0||s;return s=o,n=c.length,m},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,o){e=f(c,o,0)},this.setState=function(c,o,m){let d=c.clippingPlanes,b=c.clipIntersection,v=c.clipShadows,p=i.get(c);if(!s||d===null||d.length===0||r&&!v)r?f(null):h();else{let y=r?0:n,S=y*4,x=p.clippingState||null;u.value=x,x=f(d,o,S,m);for(let _=0;_!==S;++_)x[_]=e[_];p.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function h(){u.value!==e&&(u.value=e,u.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(c,o,m,d){let b=c!==null?c.length:0,v=null;if(b!==0){if(v=u.value,d!==!0||v===null){let p=m+b*4,y=o.matrixWorldInverse;l.getNormalMatrix(y),(v===null||v.length<p)&&(v=new Float32Array(p));for(let S=0,x=m;S!==b;++S,x+=4)a.copy(c[S]).applyMatrix4(y,l),a.normal.toArray(v,x),v[x+3]=a.constant}u.value=v,u.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,v}}var bd=256,S1=3,w1=20,Hd=256,Vd=16,E1=3,T1=new vt,A1=new Be,Vl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=T1}=r,u=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let c=u.autoClear,o=u.autoClearColor,m=u.autoClearDepth,d=u.autoClearStencil,b=t.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,b===null&&(t.background=u.getClearColor(A1));let v=new Ps(n,s,f);return v.position.copy(l),v.update(u,t),u.autoClear=c,u.autoClearColor=o,u.autoClearDepth=m,u.autoClearStencil=d,t.background=b,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bd,kl(t))}_fromTexture(t,e){t.mapping===ds||t.mapping===Is?this._setSize(t.image.length===0?bd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Hl(t,!1,!1),n=Math.log2(t)-S1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=R1(),this._integrationMaterial=C1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-E1)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let u=l>0?Math.log2(e)+.5*Math.log2(6/(Hd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=u,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=P1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function R1(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hd}u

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
	`)}function C1(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vd}},`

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
	`)}function P1(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w1}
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
	`)}function I1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(o,m=!1){return o==null?null:m?a(o):r(o)}function r(o){if(o&&o.isTexture){let m=o.mapping;if(m===Pa||m===Ia)if(t.has(o)){let d=t.get(o).texture;return l(d,o.mapping)}else{let d=o.image;if(d&&d.height>0){let b=new nr(d.height);return b.fromEquirectangularTexture(i,o),t.set(o,b),o.addEventListener("dispose",h),l(b.texture,o.mapping)}else return null}}return o}function a(o){if(o&&o.isTexture&&o.isPMREMTexture!==!0){let m=o.mapping,d=m===Pa||m===Ia,b=m===ds||m===Is;if(d||b){let v=e.get(o),p=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return n===null&&(n=new Vl(i)),v=d?n.fromEquirectangular(o,v):n.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),v.texture;if(v!==void 0)return v.texture;{let y=o.image;return d&&y&&y.height>0||b&&y&&u(y)?(n===null&&(n=new Vl(i)),v=d?n.fromEquirectangular(o):n.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,e.set(o,v),o.addEventListener("dispose",f),v.texture):null}}}return o}function l(o,m){return m===Pa?o.mapping=ds:m===Ia&&(o.mapping=Is),o}function u(o){let m=0,d=6;for(let b=0;b<d;b++)o[b]!==void 0&&m++;return m===d}function h(o){let m=o.target;m.removeEventListener("dispose",h);let d=t.get(m);d!==void 0&&(t.delete(m),d.dispose())}function f(o){let m=o.target;m.removeEventListener("dispose",f);let d=e.get(m);d!==void 0&&(e.delete(m),d.dispose())}function c(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:c}}function L1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gi("WebGLRenderer: "+n+" extension not supported."),s}}}function N1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(d=>delete s[d]);function l(d){u(d.target)}function u(d){d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",l),delete s[d.id],a.unregister(d);let b=r.get(d);b&&(t.remove(b),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function h(d,b){return s[b.id]!==void 0||(b.addEventListener("dispose",l),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function f(d){let b=d.attributes;for(let v in b)t.update(b[v],i.ARRAY_BUFFER)}function c(d){let b=d.index,v=d.attributes.position,p=0;if(v===void 0)return;let y=b!==null?b.count:v.count-1,S=v.count>=65535?va:ga,x=new S(Math.ceil(y/3)*6,1),_=x.array;if(b!==null){let g=b.array;p=b.version;for(let w=0,P=0;w<y;w+=3){let T=g[w+0],U=g[w+1],D=g[w+2];_[P++]=T,_[P++]=U,_[P++]=U,_[P++]=D,_[P++]=D,_[P++]=T}}else{p=v.version;for(let g=0,w=0;g<y;g+=3){let P=g+0,T=g+1,U=g+2;_[w++]=P,_[w++]=T,_[w++]=T,_[w++]=U,_[w++]=U,_[w++]=P}}x.version=p;let M=r.get(d);M&&t.remove(M),r.set(d,x)}function o(d){let b=r.get(d);if(b){let v=d.index;v!==null&&b.version<v.version&&c(d)}else c(d);return r.get(d)}function m(){for(let d in s){let b=s[d].deref();b!==void 0&&u(b)}}return{get:h,update:f,getWireframeAttribute:o,dispose:m}}function D1(i,t,e){let n;function s(c){n=c}let r,a;function l(c){r=c.type,a=c.bytesPerElement}function u(c,o){i.drawElements(n,o,r,c*a),e.update(o,n,1)}function h(c,o,m){m!==0&&(i.drawElementsInstanced(n,o,r,c*a,m),e.update(o,n,m))}function f(c,o,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,c,0,m);let b=0;for(let v=0;v<m;v++)b+=o[v];e.update(b,n,1)}this.setMode=s,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function U1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function F1(i,t,e){let n=new WeakMap,s=new fn;function r(a,l,u){let h=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,c=f!==void 0?f.length:0,o=n.get(l);if(o===void 0||o.count!==c){let P=function(){g.dispose(),n.delete(l),l.removeEventListener("dispose",P)};o!==void 0&&o.texture.dispose();let m=l.morphAttributes.position!==void 0,d=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],S=0;m===!0&&(S=1),d===!0&&(S=2),b===!0&&(S=3);let x=l.attributes.position.count*S,_=1;x>t.maxTextureSize&&(_=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let M=new Float32Array(x*_*4*c),g=new pa(M,x,_,c);g.type=vi,g.needsUpdate=!0;let w=S*4;for(let T=0;T<c;T++){let U=v[T],D=p[T],B=y[T],q=x*_*4*T;for(let K=0;K<U.count;K++){let ut=K*w;m===!0&&(s.fromBufferAttribute(U,K),M[q+ut+0]=s.x,M[q+ut+1]=s.y,M[q+ut+2]=s.z,M[q+ut+3]=0),d===!0&&(s.fromBufferAttribute(D,K),M[q+ut+4]=s.x,M[q+ut+5]=s.y,M[q+ut+6]=s.z,M[q+ut+7]=0),b===!0&&(s.fromBufferAttribute(B,K),M[q+ut+8]=s.x,M[q+ut+9]=s.y,M[q+ut+10]=s.z,M[q+ut+11]=B.itemSize===4?s.w:1)}}o={count:c,texture:g,size:new Oe(x,_)},n.set(l,o),l.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let b=0;b<h.length;b++)m+=h[b];let d=l.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",d),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",o.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",o.size)}return{update:r}}function k1(i,t,e,n,s){let r=new WeakMap;function a(h){let f=s.render.frame,c=h.geometry,o=t.get(h,c);if(r.get(o)!==f&&(t.update(o),r.set(o,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),r.get(h)!==f&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let m=h.skeleton;r.get(m)!==f&&(m.update(),r.set(m,f))}return o}function l(){r=new WeakMap}function u(h){let f=h.target;f.removeEventListener("dispose",u),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:l}}var O1={[Kc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[Qc]:"CINEON_TONE_MAPPING",[jc]:"ACES_FILMIC_TONE_MAPPING",[eu]:"AGX_TONE_MAPPING",[nu]:"NEUTRAL_TONE_MAPPING",[tu]:"CUSTOM_TONE_MAPPING"};function B1(i,t,e,n,s,r){let a=new Bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,h=null,f=new Xe;f.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new xe([0,2,0,0,2,0],2));let c=new zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),o=new re(f,c),m=new Ur(-1,1,1,-1,0,1),d=null,b=null,v=!1,p,y=null,S=[],x=!1,_=performance.now();this.setSize=function(M,g){a.setSize(M,g),l!==null&&l.setSize(M,g),u!==null&&u.setSize(M,g);for(let w=0;w<S.length;w++){let P=S[w];P.setSize&&P.setSize(M,g)}},this.setEffects=function(M){S=M,x=S.length>0&&S[0].isRenderPass===!0;let g=a.width,w=a.height;S.length>0&&l===null&&(l=new Bn(g,w,{type:si,depthBuffer:!1,stencilBuffer:!1}),u=new Bn(g,w,{type:si,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&S.some(T=>T.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&h===null&&(h=new Ai(g,w),r===!0&&(h.format=$i,h.type=tr)),a.dispose(),a.depthTexture=P?h:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let T=0;T<S.length;T++){let U=S[T];U.setSize&&U.setSize(g,w),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(h)}},this.begin=function(M,g){if(v||M.toneMapping===gi&&S.length===0)return!1;if(y=g,g!==null){let w=g.width,P=g.height;(a.width!==w||a.height!==P)&&this.setSize(w,P)}return x===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=gi,!0},this.hasRenderPass=function(){return x},this.end=function(M){M.toneMapping=p,v=!0;let g=performance.now(),w=(g-_)/1e3;_=g;let P=a,T=l;for(let U=0;U<S.length;U++){let D=S[U];D.enabled!==!1&&(D.render(M,T,P,w),D.needsSwap!==!1&&(P=T,T=T===l?u:l))}if(d!==M.outputColorSpace||b!==M.toneMapping){d=M.outputColorSpace,b=M.toneMapping,c.defines={},Ze.getTransfer(d)===rn&&(c.defines.SRGB_TRANSFER="");let U=O1[b];U&&(c.defines[U]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(y),M.render(o,m),y=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h!==null&&h.dispose(),f.dispose(),c.dispose()}}var Gd=new On,Wd=new Ai(1,1),qd=new _a(1),Xd=new pa,Yd=new ko,Zd=new ya,Md=[],Sd=[],wd=new Float32Array(16),Ed=new Float32Array(9),Td=new Float32Array(4);function Hr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Md[s];if(r===void 0&&(r=new Float32Array(s),Md[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function In(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wl(i,t){let e=Sd[t];e===void 0&&(e=new Int32Array(t),Sd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function z1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2fv(this.addr,t),Ln(e,t)}}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(In(e,t))return;i.uniform3fv(this.addr,t),Ln(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4fv(this.addr,t),Ln(e,t)}}function W1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;Td.set(n),i.uniformMatrix2fv(this.addr,!1,Td),Ln(e,n)}}function q1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;Ed.set(n),i.uniformMatrix3fv(this.addr,!1,Ed),Ln(e,n)}}function X1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ln(e,t)}else{if(In(e,n))return;wd.set(n),i.uniformMatrix4fv(this.addr,!1,wd),Ln(e,n)}}function Y1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2iv(this.addr,t),Ln(e,t)}}function $1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;i.uniform3iv(this.addr,t),Ln(e,t)}}function K1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4iv(this.addr,t),Ln(e,t)}}function J1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Q1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2uiv(this.addr,t),Ln(e,t)}}function j1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;i.uniform3uiv(this.addr,t),Ln(e,t)}}function tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4uiv(this.addr,t),Ln(e,t)}}function ql(i){return i.version===0&&(i.compareFunction=fu,i.needsUpdate=!0),i}function eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ql(Wd):r=Gd,e.setTexture2D(t||r,s)}function ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yd,s)}function ig(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ql(qd):r=Zd,e.setTextureCube(t||r,s)}function sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xd,s)}function rg(i){switch(i){case 5126:return z1;case 35664:return H1;case 35665:return V1;case 35666:return G1;case 35674:return W1;case 35675:return q1;case 35676:return X1;case 5124:case 35670:return Y1;case 35667:case 35671:return Z1;case 35668:case 35672:return $1;case 35669:case 35673:return K1;case 5125:return J1;case 36294:return Q1;case 36295:return j1;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}function ag(i,t){i.uniform1fv(this.addr,t)}function og(i,t){let e=Hr(t,this.size,2);i.uniform2fv(this.addr,e)}function lg(i,t){let e=Hr(t,this.size,3);i.uniform3fv(this.addr,e)}function cg(i,t){let e=Hr(t,this.size,4);i.uniform4fv(this.addr,e)}function ug(i,t){let e=Hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hg(i,t){let e=Hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dg(i,t){let e=Hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fg(i,t){i.uniform1iv(this.addr,t)}function pg(i,t){i.uniform2iv(this.addr,t)}function mg(i,t){i.uniform3iv(this.addr,t)}function gg(i,t){i.uniform4iv(this.addr,t)}function vg(i,t){i.uniform1uiv(this.addr,t)}function xg(i,t){i.uniform2uiv(this.addr,t)}function yg(i,t){i.uniform3uiv(this.addr,t)}function _g(i,t){i.uniform4uiv(this.addr,t)}function bg(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ql(Wd):a=Gd;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function Mg(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yd,r[a])}function Sg(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ql(qd):a=Zd;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function wg(i,t,e){let n=this.cache,s=t.length,r=Wl(e,s);In(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Xd,r[a])}function Eg(i){switch(i){case 5126:return ag;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return ug;case 35675:return hg;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return vg;case 36294:return xg;case 36295:return yg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return wg}}var wu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rg(e.type)}},Eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eg(e.type)}},Tu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},bu=/(\w+)(\])?(\[|\.)?/g;function Ad(i,t){i.seq.push(t),i.map[t.id]=t}function Tg(i,t,e){let n=i.name,s=n.length;for(bu.lastIndex=0;;){let r=bu.exec(n),a=bu.lastIndex,l=r[1],u=r[2]==="]",h=r[3];if(u&&(l=l|0),h===void 0||h==="["&&a+2===s){Ad(e,h===void 0?new wu(l,i,t):new Eu(l,i,t));break}else{let c=e.map[l];c===void 0&&(c=new Tu(l),Ad(e,c)),e=c}}}var Br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),u=t.getUniformLocation(e,l.name);Tg(l,u,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],u=n[l.id];u.needsUpdate!==!1&&l.setValue(t,u.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Rd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ag=37297,Rg=0;function Cg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Cd=new Fe;function Pg(i){Ze._getMatrix(Cd,Ze.workingColorSpace,i);let t=`mat3( ${Cd.elements.map(e=>e.toFixed(4))} )`;switch(Ze.getTransfer(i)){case ha:return[t,"LinearTransferOETF"];case rn:return[t,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Cg(i.getShaderSource(t),l)}else return r}function Ig(i,t){let e=Pg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lg={[Kc]:"Linear",[Jc]:"Reinhard",[Qc]:"Cineon",[jc]:"ACESFilmic",[eu]:"AgX",[nu]:"Neutral",[tu]:"Custom"};function Ng(i,t){let e=Lg[t];return e===void 0?(Le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bl=new vt;function Dg(){Ze.getLuminanceCoefficients(Bl);let i=Bl.x.toFixed(4),t=Bl.y.toFixed(4),e=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function Fg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function kg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Va(i){return i!==""}function Id(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ld(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(i){return i.replace(Og,Bg)}function Bg(i,t){let e=ze[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Au(e)}var zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(zg,Hg)}function Hg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dd(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Vg={[Ra]:"SHADOWMAP_TYPE_PCF",[Fr]:"SHADOWMAP_TYPE_VSM"};function Gg(i){return Vg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wg={[Is]:"ENVMAP_MODE_REFRACTION"};function qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xg={[$c]:"ENVMAP_BLENDING_MULTIPLY",[Qh]:"ENVMAP_BLENDING_MIX",[jh]:"ENVMAP_BLENDING_ADD"};function Yg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xg[i.combine]||"ENVMAP_BLENDING_NONE"}function Zg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,u=Gg(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=qg(e),c=Yg(e),o=Ug(e),m=Fg(r),d=s.createProgram(),b,v,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Va).join(`
`),b.length>0&&(b+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Va).join(`
`),v.length>0&&(v+=`
`)):(b=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),v=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+c:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?ze.tonemapping_pars_fragment:"",e.toneMapping!==gi?Ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Ig("linearToOutputTexel",e.outputColorSpace),Dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),a=Au(a),a=Id(a,e),a=Ld(a,e),l=Au(l),l=Id(l,e),l=Ld(l,e),a=Nd(a),l=Nd(l),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[o,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,v=["#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=p+b+a,S=p+v+l,x=Rd(s,s.VERTEX_SHADER,y),_=Rd(s,s.FRAGMENT_SHADER,S);s.attachShader(d,x),s.attachShader(d,_),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(T){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(d)||"",D=s.getShaderInfoLog(x)||"",B=s.getShaderInfoLog(_)||"",q=U.trim(),K=D.trim(),ut=B.trim(),A=!0,O=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(A=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,x,_);else{let V=Pd(s,x,"vertex"),G=Pd(s,_,"fragment");Te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+q+`
`+V+`
`+G)}else q!==""?Le("WebGLProgram: Program Info Log:",q):(K===""||ut==="")&&(O=!1);O&&(T.diagnostics={runnable:A,programLog:q,vertexShader:{log:K,prefix:b},fragmentShader:{log:ut,prefix:v}})}s.deleteShader(x),s.deleteShader(_),g=new Br(s,d),w=kg(s,d)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(d,Ag)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rg++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=_,this}var $g=0,Ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cu(t),e.set(t,n)),n}},Cu=class{constructor(t){this.id=$g++,this.code=t,this.usedTimes=0}};function Kg(i){return i===Ls||i===ka||i===Oa}function Jg(i,t,e,n,s,r){let a=new Lr,l=new Ru,u=new Set,h=[],f=new Map,c=n.logarithmicDepthBuffer,o={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return u.add(g),g===0?"uv":`uv${g}`}function d(g,w,P,T,U,D){let B=T.fog,q=U.geometry,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,ut=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,A=t.get(g.envMap||K,ut),O=o[g.type],V=n.precision;g.precision!==null&&(V=n.getMaxPrecision(g.precision),V!==g.precision&&Le("WebGLProgram.getParameters:",g.precision,"not supported, using",V,"instead."));let G=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,it=G!==void 0?G.length:0,wt=0;q.morphAttributes.position!==void 0&&(wt=1),q.morphAttributes.normal!==void 0&&(wt=2),q.morphAttributes.color!==void 0&&(wt=3);let Bt,lt,R,z;if(O){let jt=Ji[O];Bt=jt.vertexShader,lt=jt.fragmentShader}else{Bt=g.vertexShader,lt=g.fragmentShader;let jt=l.getVertexShaderStage(g),Ce=l.getFragmentShaderStage(g);l.update(g,jt,Ce),R=jt.id,z=Ce.id}let I=i.getRenderTarget(),C=i.state.buffers.depth.getReversed(),k=U.isInstancedMesh===!0,J=U.isBatchedMesh===!0,X=!!g.map,$=!!g.matcap,Y=!!A,pt=Y&&A.isPMREMTexture===!0,Q=!!g.aoMap,tt=!!g.lightMap,dt=!!g.bumpMap&&g.wireframe===!1,ft=!!g.normalMap,Ct=!!g.displacementMap,Lt=!!g.emissiveMap,Ht=!!g.metalnessMap,Nt=!!g.roughnessMap,Ot=g.anisotropy>0,Z=g.clearcoat>0,de=g.diffuseRoughness>0,Re=g.dispersion>0,Pe=g.retroreflectivity>0,Zt=g.iridescence>0,cn=g.sheen>0,ae=g.transmission>0,pe=Ot&&!!g.anisotropyMap,W=Z&&!!g.clearcoatMap,L=Z&&!!g.clearcoatNormalMap,ot=Z&&!!g.clearcoatRoughnessMap,at=de&&!!g.diffuseRoughnessMap,Mt=Zt&&!!g.iridescenceMap,zt=Zt&&!!g.iridescenceThicknessMap,Ut=cn&&!!g.sheenColorMap,ht=cn&&!!g.sheenRoughnessMap,Tt=!!g.specularMap,It=!!g.specularColorMap,Jt=!!g.specularIntensityMap,H=ae&&!!g.transmissionMap,xt=ae&&!!g.thicknessMap,Rt=!!g.gradientMap,Vt=!!g.alphaMap,Wt=g.alphaTest>0,bt=!!g.alphaHash,ce=!!g.extensions,kt=gi;g.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(kt=i.toneMapping);let Se=pt?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,le={shaderID:O,shaderType:g.type,shaderName:g.name,vertexShader:Bt,fragmentShader:lt,defines:g.defines,customVertexShaderID:R,customFragmentShaderID:z,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:V,batching:J,batchingColor:J&&U._colorsTexture!==null,instancing:k,instancingColor:k&&U.instanceColor!==null,instancingMorph:k&&U.morphTexture!==null,outputColorSpace:I===null?i.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:X,matcap:$,envMap:Y,envMapMode:Y&&A.mapping,envMapPMREM:pt,envMapMaxLod:pt?Se.length-1:null,envMapSize:pt?Se[0].width:null,aoMap:Q,lightMap:tt,bumpMap:dt,normalMap:ft,displacementMap:Ct,emissiveMap:Lt,normalMapObjectSpace:ft&&g.normalMapType===nd,normalMapTangentSpace:ft&&g.normalMapType===hu,packedNormalMap:ft&&g.normalMapType===hu&&Kg(g.normalMap.format),metalnessMap:Ht,roughnessMap:Nt,anisotropy:Ot,anisotropyMap:pe,clearcoat:Z,clearcoatMap:W,clearcoatNormalMap:L,clearcoatRoughnessMap:ot,diffuseRoughness:de,diffuseRoughnessMap:at,dispersion:Re,retroreflection:Pe,iridescence:Zt,iridescenceMap:Mt,iridescenceThicknessMap:zt,sheen:cn,sheenColorMap:Ut,sheenRoughnessMap:ht,specularMap:Tt,specularColorMap:It,specularIntensityMap:Jt,transmission:ae,transmissionMap:H,thicknessMap:xt,gradientMap:Rt,opaque:g.transparent===!1&&g.blending===An&&g.alphaToCoverage===!1,alphaMap:Vt,alphaTest:Wt,alphaHash:bt,combine:g.combine,mapUv:X&&m(g.map.channel),aoMapUv:Q&&m(g.aoMap.channel),lightMapUv:tt&&m(g.lightMap.channel),bumpMapUv:dt&&m(g.bumpMap.channel),normalMapUv:ft&&m(g.normalMap.channel),displacementMapUv:Ct&&m(g.displacementMap.channel),emissiveMapUv:Lt&&m(g.emissiveMap.channel),metalnessMapUv:Ht&&m(g.metalnessMap.channel),roughnessMapUv:Nt&&m(g.roughnessMap.channel),anisotropyMapUv:pe&&m(g.anisotropyMap.channel),clearcoatMapUv:W&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:L&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:Mt&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:ht&&m(g.sheenRoughnessMap.channel),specularMapUv:Tt&&m(g.specularMap.channel),specularColorMapUv:It&&m(g.specularColorMap.channel),specularIntensityMapUv:Jt&&m(g.specularIntensityMap.channel),transmissionMapUv:H&&m(g.transmissionMap.channel),thicknessMapUv:xt&&m(g.thicknessMap.channel),alphaMapUv:Vt&&m(g.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ft||Ot),vertexNormals:!!q.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(X||Vt),fog:!!B,useFog:g.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||q.attributes.normal===void 0&&ft===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:C,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:wt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(jt=>jt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:X&&g.map.isVideoTexture===!0&&Ze.getTransfer(g.map.colorSpace)===rn,decodeVideoTextureEmissive:Lt&&g.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(g.emissiveMap.colorSpace)===rn,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ve,flipSided:g.side===Un,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ce&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&g.extensions.multiDraw===!0||J)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return le.vertexUv1s=u.has(1),le.vertexUv2s=u.has(2),le.vertexUv3s=u.has(3),u.clear(),le}function b(g){let w=[];if(g.shaderID?w.push(g.shaderID):(w.push(g.customVertexShaderID),w.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)w.push(P),w.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(v(w,g),p(w,g)),w.push(g.customProgramCacheKey),w.join()}function v(g,w){g.push(w.precision),g.push(w.outputColorSpace),g.push(w.envMapMode),g.push(w.envMapPMREM),g.push(w.envMapMaxLod),g.push(w.envMapSize),g.push(w.mapUv),g.push(w.alphaMapUv),g.push(w.lightMapUv),g.push(w.aoMapUv),g.push(w.bumpMapUv),g.push(w.normalMapUv),g.push(w.displacementMapUv),g.push(w.emissiveMapUv),g.push(w.metalnessMapUv),g.push(w.roughnessMapUv),g.push(w.anisotropyMapUv),g.push(w.clearcoatMapUv),g.push(w.clearcoatNormalMapUv),g.push(w.clearcoatRoughnessMapUv),g.push(w.diffuseRoughnessMapUv),g.push(w.iridescenceMapUv),g.push(w.iridescenceThicknessMapUv),g.push(w.sheenColorMapUv),g.push(w.sheenRoughnessMapUv),g.push(w.specularMapUv),g.push(w.specularColorMapUv),g.push(w.specularIntensityMapUv),g.push(w.transmissionMapUv),g.push(w.thicknessMapUv),g.push(w.combine),g.push(w.fogExp2),g.push(w.sizeAttenuation),g.push(w.morphTargetsCount),g.push(w.numSunLights),g.push(w.numDirLights),g.push(w.numPointLights),g.push(w.numSpotLights),g.push(w.numSpotLightMaps),g.push(w.numHemiLights),g.push(w.numRectAreaLights),g.push(w.numSunLightShadows),g.push(w.numDirLightShadows),g.push(w.numPointLightShadows),g.push(w.numSpotLightShadows),g.push(w.numSpotLightShadowsWithMaps),g.push(w.numLightProbeGrids),g.push(w.shadowMapType),g.push(w.toneMapping),g.push(w.numClippingPlanes),g.push(w.numClipIntersection),g.push(w.depthPacking)}function p(g,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function y(g){let w=o[g.type],P;if(w){let T=Ji[w];P=md.clone(T.uniforms)}else P=g.uniforms;return P}function S(g,w){let P=f.get(w);return P!==void 0?++P.usedTimes:(P=new Zg(i,w,g,s),h.push(P),f.set(w,P)),P}function x(g){if(--g.usedTimes===0){let w=h.indexOf(g);h[w]=h[h.length-1],h.pop(),f.delete(g.cacheKey),g.destroy()}}function _(g){l.remove(g)}function M(){l.dispose()}return{getParameters:d,getProgramCacheKey:b,getUniforms:y,acquireProgram:S,releaseProgram:x,releaseShaderCache:_,programs:h,dispose:M}}function Qg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,u){i.get(a)[l]=u}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function jg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ud(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(o){let m=0;return o.isInstancedMesh&&(m+=2),o.isSkinnedMesh&&(m+=1),m}function l(o,m,d,b,v,p){let y=i[t];return y===void 0?(y={id:o.id,object:o,geometry:m,material:d,materialVariant:a(o),groupOrder:b,renderOrder:o.renderOrder,z:v,group:p},i[t]=y):(y.id=o.id,y.object=o,y.geometry=m,y.material=d,y.materialVariant=a(o),y.groupOrder=b,y.renderOrder=o.renderOrder,y.z=v,y.group=p),t++,y}function u(o,m,d,b,v,p,y){y.reversedDepth===!0&&(v=-v);let S=l(o,m,d,b,v,p);d.transmission>0?n.push(S):d.transparent===!0?s.push(S):e.push(S)}function h(o,m,d,b,v,p){let y=l(o,m,d,b,v,p);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function f(o,m){e.length>1&&e.sort(o||jg),n.length>1&&n.sort(m||Ud),s.length>1&&s.sort(m||Ud)}function c(){for(let o=t,m=i.length;o<m;o++){let d=i[o];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:u,unshift:h,finish:c,sort:f}}function tv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Fd,i.set(n,[a])):s>=r.length?(a=new Fd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ev(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new vt,color:new Be};break;case"SpotLight":e={position:new vt,direction:new vt,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new vt,color:new Be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new vt,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":e={color:new Be,position:new vt,halfWidth:new vt,halfHeight:new vt};break}return i[t.id]=e,e}}}function nv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var iv=0;function sv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function rv(i){let t=new ev,e=nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new vt,r=new Me,a=new Me;function l(h){let f=0,c=0,o=0,m=0,d=0,b=0,v=0,p=0,y=0,S=0,x=0,_=0,M=0,g=0,w=0,P=0;h.sort(sv);for(let U=0,D=h.length;U<D;U++){let B=h[U],q=B.color,K=B.intensity,ut=B.distance,A=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Ls?A=B.shadow.map.texture:A=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)f+=q.r*K,c+=q.g*K,o+=q.b*K;else if(B.isSunLight){let O=t.get(B);if(O.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let V=B.shadow,G=e.get(B);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[d]=G,n.sunShadowMap[d]=A;let it=V.getViewportCount();for(let wt=0;wt<it;wt++)n.sunShadowMatrix[b+wt]=V.getMatrix(wt),n.sunShadowCascade[b+wt]=V._cascadeData[wt];b+=it,d++}n.sun[m]=O,m++}else if(B.isDirectionalLight){let O=t.get(B);if(O.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let V=B.shadow,G=e.get(B);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.directionalShadow[v]=G,n.directionalShadowMap[v]=A,n.directionalShadowMatrix[v]=B.shadow.matrix,_++}n.directional[v]=O,v++}else if(B.isSpotLight){let O=t.get(B);O.position.setFromMatrixPosition(B.matrixWorld),O.color.copy(q).multiplyScalar(K),O.distance=ut,O.coneCos=Math.cos(B.angle),O.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),O.decay=B.decay,n.spot[y]=O;let V=B.shadow;if(B.map&&(n.spotLightMap[w]=B.map,w++,V.updateMatrices(B),B.castShadow&&P++),n.spotLightMatrix[y]=V.matrix,B.castShadow){let G=e.get(B);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=A,g++}y++}else if(B.isRectAreaLight){let O=t.get(B);O.color.copy(q).multiplyScalar(K),O.halfWidth.set(B.width*.5,0,0),O.halfHeight.set(0,B.height*.5,0),n.rectArea[S]=O,S++}else if(B.isPointLight){let O=t.get(B);if(O.color.copy(B.color).multiplyScalar(B.intensity),O.distance=B.distance,O.decay=B.decay,B.castShadow){let V=B.shadow,G=e.get(B);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,G.shadowCameraNear=V.camera.near,G.shadowCameraFar=V.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=A,n.pointShadowMatrix[p]=B.shadow.matrix,M++}n.point[p]=O,p++}else if(B.isHemisphereLight){let O=t.get(B);O.skyColor.copy(B.color).multiplyScalar(K),O.groundColor.copy(B.groundColor).multiplyScalar(K),n.hemi[x]=O,x++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=c,n.ambient[2]=o;let T=n.hash;(T.sunLength!==m||T.directionalLength!==v||T.pointLength!==p||T.spotLength!==y||T.rectAreaLength!==S||T.hemiLength!==x||T.numSunShadows!==d||T.numDirectionalShadows!==_||T.numPointShadows!==M||T.numSpotShadows!==g||T.numSpotMaps!==w)&&(n.sun.length=m,n.directional.length=v,n.spot.length=y,n.rectArea.length=S,n.point.length=p,n.hemi.length=x,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+w-P,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=P,T.sunLength=m,T.directionalLength=v,T.pointLength=p,T.spotLength=y,T.rectAreaLength=S,T.hemiLength=x,T.numSunShadows=d,T.numDirectionalShadows=_,T.numPointShadows=M,T.numSpotShadows=g,T.numSpotMaps=w,n.version=iv++)}function u(h,f){let c=0,o=0,m=0,d=0,b=0,v=0,p=f.matrixWorldInverse;for(let y=0,S=h.length;y<S;y++){let x=h[y];if(x.isSunLight){let _=n.sun[c];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(p),c++}else if(x.isDirectionalLight){let _=n.directional[o];_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),o++}else if(x.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),d++}else if(x.isRectAreaLight){let _=n.rectArea[b];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),b++}else if(x.isPointLight){let _=n.point[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(p),m++}else if(x.isHemisphereLight){let _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(p),v++}}}return{setup:l,setupView:u,state:n}}function kd(i){let t=new rv(i),e=[],n=[],s=[];function r(c){f.camera=c,e.length=0,n.length=0,s.length=0}function a(c){c.isLightProbeGrid?s.push(c):e.push(c)}function l(c){n.push(c)}function u(){t.setup(e),s.sort((c,o)=>c.priority-o.priority||c.id-o.id)}function h(c){t.setupView(e,c)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:u,setupLightsView:h,pushLight:a,pushShadow:l}}function av(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new kd(i),t.set(s,[l])):r>=a.length?(l=new kd(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
}`,cv=[new vt(1,0,0),new vt(-1,0,0),new vt(0,1,0),new vt(0,-1,0),new vt(0,0,1),new vt(0,0,-1)],uv=[new vt(0,-1,0),new vt(0,-1,0),new vt(0,0,1),new vt(0,0,-1),new vt(0,-1,0),new vt(0,-1,0)],Od=new Me,Ha=new vt,Mu=new vt;function hv(i,t,e){let n=new hs,s=new Oe,r=new Oe,a=new fn,l=new Ho,u=new Vo,h={},f=e.maxTextureSize,c={[Zi]:Un,[Un]:Zi,[Ve]:Ve},o=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),m=o.clone();m.defines.HORIZONTAL_PASS=1;let d=new Xe;d.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new re(d,o),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ra;let p=this.type;this.render=function(M,g,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||M.length===0)return;this.type===Uh&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ra);let P=i.getRenderTarget(),T=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Js),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=p!==this.type;B&&g.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(K=>K.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,K=M.length;q<K;q++){let ut=M[q],A=ut.shadow;if(A===void 0){Le("WebGLShadowMap:",ut,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let O=A.getFrameExtents();s.multiply(O),r.copy(A.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/O.x),s.x=r.x*O.x,A.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/O.y),s.y=r.y*O.y,A.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(A.camera._reversedDepth=V,A.map===null||B===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===Fr){if(ut.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Bn(s.x,s.y,{format:Ls,type:si,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),A.map.texture.name=ut.name+".shadowMap",A.map.depthTexture=new Ai(s.x,s.y,vi),A.map.depthTexture.name=ut.name+".shadowMapDepth",A.map.depthTexture.format=Wi,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=bn,A.map.depthTexture.magFilter=bn}else ut.isPointLight?(A.map=new nr(s.x),A.map.depthTexture=new _a(s.x,ii)):(A.map=new Bn(s.x,s.y),A.map.depthTexture=new Ai(s.x,s.y,ii)),A.map.depthTexture.name=ut.name+".shadowMap",A.map.depthTexture.format=Wi,this.type===Ra?(A.map.depthTexture.compareFunction=V?du:Ba,A.map.depthTexture.minFilter=Pn,A.map.depthTexture.magFilter=Pn):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=bn,A.map.depthTexture.magFilter=bn);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let G=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();ut.isPointLight!==!0&&A.updateMatrices(ut,w);let it=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:w.layers;for(let wt=0;wt<G;wt++){let Bt=A.getCamera(wt);if(ut.isPointLight){let lt=A.camera,R=A.matrix,z=ut.distance||lt.far;z!==lt.far&&(lt.far=z,lt.updateProjectionMatrix()),Ha.setFromMatrixPosition(ut.matrixWorld),lt.position.copy(Ha),Mu.copy(lt.position),Mu.add(cv[wt]),lt.up.copy(uv[wt]),lt.lookAt(Mu),lt.updateMatrixWorld(),R.makeTranslation(-Ha.x,-Ha.y,-Ha.z),Od.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),A._frustum.setFromProjectionMatrix(Od,lt.coordinateSystem,lt.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)i.setRenderTarget(A.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(A.map),i.clear());let lt=A.getViewport(wt);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),D.viewport(a)}n=A.getFrustum(wt),x(g,w,Bt,ut,it,this.type)}A.isPointLightShadow!==!0&&this.type===Fr&&y(A,w),A.needsUpdate=!1}p=this.type,v.needsUpdate=!1,i.setRenderTarget(P,T,U)};function y(M,g){let w=t.update(b);o.defines.VSM_SAMPLES!==M.blurSamples&&(o.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,o.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new Bn(s.x,s.y,{format:Ls,type:si}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),o.uniforms.shadow_pass.value=M.map.depthTexture,o.uniforms.resolution.value.set(M.map.width,M.map.height),o.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(g,null,w,o,b,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(g,null,w,m,b,null)}function S(M,g,w,P){let T=null,U=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)T=U;else if(T=w.isPointLight===!0?u:l,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=T.uuid,B=g.uuid,q=h[D];q===void 0&&(q={},h[D]=q);let K=q[B];K===void 0&&(K=T.clone(),q[B]=K,g.addEventListener("dispose",_)),T=K}if(T.visible=g.visible,T.wireframe=g.wireframe,P===Fr?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:c[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=i.properties.get(T);D.light=w}return T}function x(M,g,w,P,T,U){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===Fr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let q=t.update(M),K=M.material;if(Array.isArray(K)){let ut=q.groups;for(let A=0,O=ut.length;A<O;A++){let V=ut[A],G=K[V.materialIndex];if(G&&G.visible){let it=S(M,G,P,U);M.onBeforeShadow(i,M,g,w,q,it,V),i.renderBufferDirect(w,null,q,it,M,V),M.onAfterShadow(i,M,g,w,q,it,V)}}}else if(K.visible){let ut=S(M,K,P,U);M.onBeforeShadow(i,M,g,w,q,ut,null),i.renderBufferDirect(w,null,q,ut,M,null),M.onAfterShadow(i,M,g,w,q,ut,null)}}let B=M.children;for(let q=0,K=B.length;q<K;q++)x(B[q],g,w,P,T,U)}function _(M){M.target.removeEventListener("dispose",_);for(let w in h){let P=h[w],T=M.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function dv(i,t){function e(){let H=!1,xt=new fn,Rt=null,Vt=new fn(0,0,0,0);return{setMask:function(Wt){Rt!==Wt&&!H&&(i.colorMask(Wt,Wt,Wt,Wt),Rt=Wt)},setLocked:function(Wt){H=Wt},setClear:function(Wt,bt,ce,kt,Se){Se===!0&&(Wt*=kt,bt*=kt,ce*=kt),xt.set(Wt,bt,ce,kt),Vt.equals(xt)===!1&&(i.clearColor(Wt,bt,ce,kt),Vt.copy(xt))},reset:function(){H=!1,Rt=null,Vt.set(-1,0,0,0)}}}function n(){let H=!1,xt=!1,Rt=null,Vt=null,Wt=null;return{setReversed:function(bt){if(xt!==bt){let ce=t.get("EXT_clip_control");bt?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),xt=bt;let kt=Wt;Wt=null,this.setClear(kt)}},getReversed:function(){return xt},setTest:function(bt){bt?C(i.DEPTH_TEST):k(i.DEPTH_TEST)},setMask:function(bt){Rt!==bt&&!H&&(i.depthMask(bt),Rt=bt)},setFunc:function(bt){if(xt&&(bt=fd[bt]),Vt!==bt){switch(bt){case Eo:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case Rr:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Po:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Vt=bt}},setLocked:function(bt){H=bt},setClear:function(bt){Wt!==bt&&(Wt=bt,xt&&(bt=1-bt),i.clearDepth(bt))},reset:function(){H=!1,Rt=null,Vt=null,Wt=null,xt=!1}}}function s(){let H=!1,xt=null,Rt=null,Vt=null,Wt=null,bt=null,ce=null,kt=null,Se=null;return{setTest:function(le){H||(le?C(i.STENCIL_TEST):k(i.STENCIL_TEST))},setMask:function(le){xt!==le&&!H&&(i.stencilMask(le),xt=le)},setFunc:function(le,jt,Ce){(Rt!==le||Vt!==jt||Wt!==Ce)&&(i.stencilFunc(le,jt,Ce),Rt=le,Vt=jt,Wt=Ce)},setOp:function(le,jt,Ce){(bt!==le||ce!==jt||kt!==Ce)&&(i.stencilOp(le,jt,Ce),bt=le,ce=jt,kt=Ce)},setLocked:function(le){H=le},setClear:function(le){Se!==le&&(i.clearStencil(le),Se=le)},reset:function(){H=!1,xt=null,Rt=null,Vt=null,Wt=null,bt=null,ce=null,kt=null,Se=null}}}let r=new e,a=new n,l=new s,u={},h=new WeakMap,f={},c={},o={},m=new WeakMap,d=[],b=null,v=!1,p=null,y=null,S=null,x=null,_=null,M=null,g=null,w=new Be(0,0,0),P=0,T=!1,U=null,D=null,B=null,q=null,K=null,ut=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,O=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(V)[1]),A=O>=1):V.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),A=O>=2);let G=null,it={},wt=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),lt=new fn().fromArray(wt),R=new fn().fromArray(Bt);function z(H,xt,Rt,Vt){let Wt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(H,bt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<Rt;ce++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,Wt):i.texImage2D(xt+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Wt);return bt}let I={};I[i.TEXTURE_2D]=z(i.TEXTURE_2D,i.TEXTURE_2D,1),I[i.TEXTURE_CUBE_MAP]=z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[i.TEXTURE_2D_ARRAY]=z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),I[i.TEXTURE_3D]=z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),C(i.DEPTH_TEST),a.setFunc(Rr),ft(!1),Ct(Wc),C(i.CULL_FACE),tt(Js);function C(H){f[H]!==!0&&(i.enable(H),f[H]=!0)}function k(H){f[H]!==!1&&(i.disable(H),f[H]=!1)}function J(H,xt){return H===i.FRAMEBUFFER?o[i.DRAW_FRAMEBUFFER]===xt&&o[i.READ_FRAMEBUFFER]===xt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,xt),o[i.DRAW_FRAMEBUFFER]=xt,o[i.READ_FRAMEBUFFER]=xt,!0):o[H]===xt?!1:(i.bindFramebuffer(H,xt),o[H]=xt,!0)}function X(H){return H===i.FRAMEBUFFER&&(H=i.DRAW_FRAMEBUFFER),o[H]||null}function $(H,xt){let Rt=d,Vt=!1;if(H){Rt=m.get(xt),Rt===void 0&&(Rt=[],m.set(xt,Rt));let Wt=H.textures;if(Rt.length!==Wt.length||Rt[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,ce=Wt.length;bt<ce;bt++)Rt[bt]=i.COLOR_ATTACHMENT0+bt;Rt.length=Wt.length,Vt=!0}}else Rt[0]!==i.BACK&&(Rt[0]=i.BACK,Vt=!0);Vt&&i.drawBuffers(Rt)}function Y(H){return b!==H?(i.useProgram(H),b=H,!0):!1}let pt={[Qs]:i.FUNC_ADD,[Fh]:i.FUNC_SUBTRACT,[kh]:i.FUNC_REVERSE_SUBTRACT};pt[Oh]=i.MIN,pt[Bh]=i.MAX;let Q={[zh]:i.ZERO,[Ca]:i.ONE,[Hh]:i.SRC_COLOR,[Zc]:i.SRC_ALPHA,[Yh]:i.SRC_ALPHA_SATURATE,[qh]:i.DST_COLOR,[Gh]:i.DST_ALPHA,[Vh]:i.ONE_MINUS_SRC_COLOR,[kr]:i.ONE_MINUS_SRC_ALPHA,[Xh]:i.ONE_MINUS_DST_COLOR,[Wh]:i.ONE_MINUS_DST_ALPHA,[Zh]:i.CONSTANT_COLOR,[$h]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[Jh]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(H,xt,Rt,Vt,Wt,bt,ce,kt,Se,le){if(H===Js){v===!0&&(k(i.BLEND),v=!1);return}if(v===!1&&(C(i.BLEND),v=!0),H!==Rn){if(H!==p||le!==T){if((y!==Qs||_!==Qs)&&(i.blendEquation(i.FUNC_ADD),y=Qs,_=Qs),le)switch(H){case An:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Te("WebGLState: Invalid blending: ",H);break}else switch(H){case An:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:Te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yc:Te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Te("WebGLState: Invalid blending: ",H);break}S=null,x=null,M=null,g=null,w.set(0,0,0),P=0,p=H,T=le}return}Wt=Wt||xt,bt=bt||Rt,ce=ce||Vt,(xt!==y||Wt!==_)&&(i.blendEquationSeparate(pt[xt],pt[Wt]),y=xt,_=Wt),(Rt!==S||Vt!==x||bt!==M||ce!==g)&&(i.blendFuncSeparate(Q[Rt],Q[Vt],Q[bt],Q[ce]),S=Rt,x=Vt,M=bt,g=ce),(kt.equals(w)===!1||Se!==P)&&(i.blendColor(kt.r,kt.g,kt.b,Se),w.copy(kt),P=Se),p=H,T=!1}function dt(H,xt){H.side===Ve?k(i.CULL_FACE):C(i.CULL_FACE);let Rt=H.side===Un;xt&&(Rt=!Rt),ft(Rt),H.blending===An&&H.transparent===!1?tt(Js):tt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);let Vt=H.stencilWrite;l.setTest(Vt),Vt&&(l.setMask(H.stencilWriteMask),l.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),l.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ht(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?C(i.SAMPLE_ALPHA_TO_COVERAGE):k(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(H){U!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),U=H)}function Ct(H){H!==Nh?(C(i.CULL_FACE),H!==D&&(H===Wc?i.cullFace(i.BACK):H===Dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):k(i.CULL_FACE),D=H}function Lt(H){H!==B&&(A&&i.lineWidth(H),B=H)}function Ht(H,xt,Rt){H?(C(i.POLYGON_OFFSET_FILL),(q!==xt||K!==Rt)&&(q=xt,K=Rt,a.getReversed()&&(xt=-xt,Rt=-Rt),i.polygonOffset(xt,Rt))):k(i.POLYGON_OFFSET_FILL)}function Nt(H){H?C(i.SCISSOR_TEST):k(i.SCISSOR_TEST)}function Ot(H){H===void 0&&(H=i.TEXTURE0+ut-1),G!==H&&(i.activeTexture(H),G=H)}function Z(H,xt,Rt){Rt===void 0&&(G===null?Rt=i.TEXTURE0+ut-1:Rt=G);let Vt=it[Rt];Vt===void 0&&(Vt={type:void 0,texture:void 0},it[Rt]=Vt),(Vt.type!==H||Vt.texture!==xt)&&(G!==Rt&&(i.activeTexture(Rt),G=Rt),i.bindTexture(H,xt||I[H]),Vt.type=H,Vt.texture=xt)}function de(){let H=it[G];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(H){Te("WebGLState:",H)}}function Pe(){try{i.compressedTexImage3D(...arguments)}catch(H){Te("WebGLState:",H)}}function Zt(){try{i.texSubImage2D(...arguments)}catch(H){Te("WebGLState:",H)}}function cn(){try{i.texSubImage3D(...arguments)}catch(H){Te("WebGLState:",H)}}function ae(){try{i.compressedTexSubImage2D(...arguments)}catch(H){Te("WebGLState:",H)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(H){Te("WebGLState:",H)}}function W(){try{i.texStorage2D(...arguments)}catch(H){Te("WebGLState:",H)}}function L(){try{i.texStorage3D(...arguments)}catch(H){Te("WebGLState:",H)}}function ot(){try{i.texImage2D(...arguments)}catch(H){Te("WebGLState:",H)}}function at(){try{i.texImage3D(...arguments)}catch(H){Te("WebGLState:",H)}}function Mt(H){return c[H]!==void 0?c[H]:i.getParameter(H)}function zt(H,xt){c[H]!==xt&&(i.pixelStorei(H,xt),c[H]=xt)}function Ut(H){lt.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),lt.copy(H))}function ht(H){R.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),R.copy(H))}function Tt(H,xt){let Rt=h.get(xt);Rt===void 0&&(Rt=new WeakMap,h.set(xt,Rt));let Vt=Rt.get(H);Vt===void 0&&(Vt=i.getUniformBlockIndex(xt,H.name),i.uniformBlockBinding(xt,Vt,Vt),Rt.set(H,Vt))}function It(H,xt,Rt){let Wt=h.get(xt).get(H);u[Wt]!==Rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Wt,Rt),u[Wt]=Rt)}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},c={},G=null,it={},o={},u={},m=new WeakMap,d=[],b=null,v=!1,p=null,y=null,S=null,x=null,_=null,M=null,g=null,w=new Be(0,0,0),P=0,T=!1,U=null,D=null,B=null,q=null,K=null,lt.set(0,0,i.canvas.width,i.canvas.height),R.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:C,disable:k,bindFramebuffer:J,getBoundFramebuffer:X,drawBuffers:$,useProgram:Y,setBlending:tt,setMaterial:dt,setFlipSided:ft,setCullFace:Ct,setLineWidth:Lt,setPolygonOffset:Ht,setScissorTest:Nt,activeTexture:Ot,bindTexture:Z,unbindTexture:de,compressedTexImage2D:Re,compressedTexImage3D:Pe,texImage2D:ot,texImage3D:at,pixelStorei:zt,getParameter:Mt,updateUBOMapping:Tt,uniformBlockBinding:It,texStorage2D:W,texStorage3D:L,texSubImage2D:Zt,texSubImage3D:cn,compressedTexSubImage2D:ae,compressedTexSubImage3D:pe,scissor:Ut,viewport:ht,reset:Jt}}function fv(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Oe,f=new WeakMap,c=new Set,o,m=new WeakMap,d=new Set,b=new FinalizationRegistry(W=>d.delete(W)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(W,L){return v?new OffscreenCanvas(W,L):fa("canvas")}function y(W,L,ot){let at=1,Mt=pe(W);if((Mt.width>ot||Mt.height>ot)&&(at=ot/Math.max(Mt.width,Mt.height)),at<1)if(typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&W instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&W instanceof ImageBitmap||typeof VideoFrame<"u"&&W instanceof VideoFrame){let zt=Math.floor(at*Mt.width),Ut=Math.floor(at*Mt.height);o===void 0&&(o=p(zt,Ut));let ht=L?p(zt,Ut):o;return ht.width=zt,ht.height=Ut,ht.getContext("2d").drawImage(W,0,0,zt,Ut),Le("WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+zt+"x"+Ut+")."),ht}else return"data"in W&&Le("WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),W;return W}function S(W){return W.type===vi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:W.generateMipmaps}function x(W){i.generateMipmap(W)}function _(W){return W.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:W.isWebGL3DRenderTarget?i.TEXTURE_3D:W.isWebGLArrayRenderTarget||W.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(W,L,ot,at,Mt,zt=!1){if(W!==null){if(i[W]!==void 0)return i[W];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+W+"'")}let Ut;at&&(Ut=t.get("EXT_texture_norm16"),Ut||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=L;if(L===i.RED&&(ot===i.FLOAT&&(ht=i.R32F),ot===i.HALF_FLOAT&&(ht=i.R16F),ot===i.UNSIGNED_BYTE&&(ht=i.R8),ot===i.UNSIGNED_SHORT&&Ut&&(ht=Ut.R16_EXT),ot===i.SHORT&&Ut&&(ht=Ut.R16_SNORM_EXT)),L===i.RED_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ht=i.R8UI),ot===i.UNSIGNED_SHORT&&(ht=i.R16UI),ot===i.UNSIGNED_INT&&(ht=i.R32UI),ot===i.BYTE&&(ht=i.R8I),ot===i.SHORT&&(ht=i.R16I),ot===i.INT&&(ht=i.R32I)),L===i.RG&&(ot===i.FLOAT&&(ht=i.RG32F),ot===i.HALF_FLOAT&&(ht=i.RG16F),ot===i.UNSIGNED_BYTE&&(ht=i.RG8),ot===i.UNSIGNED_SHORT&&Ut&&(ht=Ut.RG16_EXT),ot===i.SHORT&&Ut&&(ht=Ut.RG16_SNORM_EXT)),L===i.RG_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ht=i.RG8UI),ot===i.UNSIGNED_SHORT&&(ht=i.RG16UI),ot===i.UNSIGNED_INT&&(ht=i.RG32UI),ot===i.BYTE&&(ht=i.RG8I),ot===i.SHORT&&(ht=i.RG16I),ot===i.INT&&(ht=i.RG32I)),L===i.RGB_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),ot===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),ot===i.UNSIGNED_INT&&(ht=i.RGB32UI),ot===i.BYTE&&(ht=i.RGB8I),ot===i.SHORT&&(ht=i.RGB16I),ot===i.INT&&(ht=i.RGB32I)),L===i.RGBA_INTEGER&&(ot===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),ot===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),ot===i.UNSIGNED_INT&&(ht=i.RGBA32UI),ot===i.BYTE&&(ht=i.RGBA8I),ot===i.SHORT&&(ht=i.RGBA16I),ot===i.INT&&(ht=i.RGBA32I)),L===i.RGB&&(ot===i.UNSIGNED_SHORT&&Ut&&(ht=Ut.RGB16_EXT),ot===i.SHORT&&Ut&&(ht=Ut.RGB16_SNORM_EXT),ot===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),ot===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),L===i.RGBA){let Tt=zt?ha:Ze.getTransfer(Mt);ot===i.FLOAT&&(ht=i.RGBA32F),ot===i.HALF_FLOAT&&(ht=i.RGBA16F),ot===i.UNSIGNED_BYTE&&(ht=Tt===rn?i.SRGB8_ALPHA8:i.RGBA8),ot===i.UNSIGNED_SHORT&&Ut&&(ht=Ut.RGBA16_EXT),ot===i.SHORT&&Ut&&(ht=Ut.RGBA16_SNORM_EXT),ot===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),ot===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function g(W,L){let ot;return W?L===null||L===ii||L===tr?ot=i.DEPTH24_STENCIL8:L===vi?ot=i.DEPTH32F_STENCIL8:L===Or&&(ot=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===ii||L===tr?ot=i.DEPTH_COMPONENT24:L===vi?ot=i.DEPTH_COMPONENT32F:L===Or&&(ot=i.DEPTH_COMPONENT16),ot}function w(W,L){return S(W)===!0||W.isFramebufferTexture&&W.minFilter!==bn&&W.minFilter!==Pn?Math.log2(Math.max(L.width,L.height))+1:W.mipmaps.length>0?W.mipmaps.length:W.isCompressedTexture&&Array.isArray(W.image)?L.mipmaps.length:1}function P(W){let L=new WeakRef(W);n.get(W).__ref=L,d.add(L),b.register(W,L,L)}function T(W){let L=n.get(W).__ref;L!==void 0&&(d.delete(L),b.unregister(L))}function U(W){B(W.target)}function D(W){q(W.target)}function B(W){W.removeEventListener("dispose",U),T(W),ut(W),W.isVideoTexture&&f.delete(W),W.isHTMLTexture&&c.delete(W)}function q(W){W.removeEventListener("dispose",D),T(W),O(W)}function K(){for(let W of d){let L=W.deref();L!==void 0&&(L.isRenderTarget===!0?q(L):B(L))}d.clear(),c.clear()}function ut(W){let L=n.get(W);if(L.__webglInit===void 0)return;let ot=W.source,at=m.get(ot);if(at){let Mt=at[L.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&A(W),Object.keys(at).length===0&&m.delete(ot)}n.remove(W)}function A(W){let L=n.get(W);i.deleteTexture(L.__webglTexture);let ot=W.source,at=m.get(ot);delete at[L.__cacheKey],a.memory.textures--}function O(W){let L=n.get(W);L.__depthDisposeCallback&&L.__depthDisposeCallback();let ot=W.depthTexture;if(ot&&ot.renderTarget===W&&B(ot),W.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(L.__webglFramebuffer[Mt]))for(let zt=0;zt<L.__webglFramebuffer[Mt].length;zt++)i.deleteFramebuffer(L.__webglFramebuffer[Mt][zt]);else i.deleteFramebuffer(L.__webglFramebuffer[Mt]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[Mt])}else{if(Array.isArray(L.__webglFramebuffer))for(let Mt=0;Mt<L.__webglFramebuffer.length;Mt++)i.deleteFramebuffer(L.__webglFramebuffer[Mt]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let Mt=0;Mt<L.__webglColorRenderbuffer.length;Mt++)L.__webglColorRenderbuffer[Mt]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[Mt]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let at=W.textures;for(let Mt=0,zt=at.length;Mt<zt;Mt++){let Ut=n.get(at[Mt]);Ut.__webglTexture&&(i.deleteTexture(Ut.__webglTexture),a.memory.textures--),n.remove(at[Mt])}n.remove(W)}let V=0;function G(){V=0}function it(){return V}function wt(W){V=W}function Bt(){let W=V;return W>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(W+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,W}function lt(W){let L=[];return L.push(W.wrapS),L.push(W.wrapT),L.push(W.wrapR||0),L.push(W.magFilter),L.push(W.minFilter),L.push(W.anisotropy),L.push(W.internalFormat),L.push(W.format),L.push(W.type),L.push(W.generateMipmaps),L.push(W.mipmapsAutoUpdate),L.push(W.premultiplyAlpha),L.push(W.flipY),L.push(W.unpackAlignment),L.push(W.colorSpace),L.join()}function R(W,L){let ot=n.get(W);if(W.isVideoTexture&&cn(W),W.isRenderTargetTexture===!1&&W.isExternalTexture!==!0&&W.version>0&&ot.__version!==W.version){let at=W.image;if(at===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(ot,W,L);return}}else W.isExternalTexture&&(ot.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture,i.TEXTURE0+L)}function z(W,L){let ot=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&ot.__version!==W.version){tt(ot,W,L);return}else W.isExternalTexture&&(ot.__webglTexture=W.sourceTexture?W.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ot.__webglTexture,i.TEXTURE0+L)}function I(W,L){let ot=n.get(W);if(W.isRenderTargetTexture===!1&&W.version>0&&ot.__version!==W.version){tt(ot,W,L);return}e.bindTexture(i.TEXTURE_3D,ot.__webglTexture,i.TEXTURE0+L)}function C(W,L){let ot=n.get(W);if(W.version>0&&ot.__version!==W.version){dt(ot,W,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture,i.TEXTURE0+L)}let k={[Cr]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},J={[bn]:i.NEAREST,[tl]:i.NEAREST_MIPMAP_NEAREST,[su]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[td]:i.LINEAR_MIPMAP_NEAREST,[js]:i.LINEAR_MIPMAP_LINEAR},X={[sd]:i.NEVER,[fu]:i.ALWAYS,[rd]:i.LESS,[Ba]:i.LEQUAL,[ad]:i.EQUAL,[du]:i.GEQUAL,[od]:i.GREATER,[ld]:i.NOTEQUAL};function $(W,L){let ot=L.magFilter,at=L.minFilter;if(L.type===vi&&L.format!==Wi&&L.format!==$i&&t.has("OES_texture_float_linear")===!1&&((ot!==bn||at!==bn&&at!==tl)&&Gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ot=bn,at=at!==bn&&at!==Pn&&L.mipmaps.length>0?tl:bn),i.texParameteri(W,i.TEXTURE_WRAP_S,k[L.wrapS]),i.texParameteri(W,i.TEXTURE_WRAP_T,k[L.wrapT]),(W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY)&&i.texParameteri(W,i.TEXTURE_WRAP_R,k[L.wrapR]),i.texParameteri(W,i.TEXTURE_MAG_FILTER,J[ot]),i.texParameteri(W,i.TEXTURE_MIN_FILTER,J[at]),L.compareFunction&&(i.texParameteri(W,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(W,i.TEXTURE_COMPARE_FUNC,X[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===bn||L.minFilter!==su&&L.minFilter!==js||L.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let Mt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(W,Mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function Y(W,L){let ot=!1;W.__webglInit===void 0&&(W.__webglInit=!0,L.addEventListener("dispose",U),P(L));let at=L.source,Mt=m.get(at);Mt===void 0&&(Mt={},m.set(at,Mt));let zt=lt(L);if(zt!==W.__cacheKey){Mt[zt]===void 0&&(Mt[zt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ot=!0),Mt[zt].usedTimes++;let Ut=Mt[W.__cacheKey];Ut!==void 0&&(Mt[W.__cacheKey].usedTimes--,Ut.usedTimes===0&&A(L)),W.__cacheKey=zt,W.__webglTexture=Mt[zt].texture}return ot}function pt(W,L,ot){return Math.floor(Math.floor(W/ot)/L)}function Q(W,L,ot,at){let zt=W.updateRanges;if(zt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,ot,at,L.data);else{zt.sort((Jt,H)=>Jt.start-H.start);let Ut=0;for(let Jt=1;Jt<zt.length;Jt++){let H=zt[Ut],xt=zt[Jt],Rt=H.start+H.count,Vt=pt(xt.start,L.width,4),Wt=pt(H.start,L.width,4);xt.start<=Rt+1&&Vt===Wt&&pt(xt.start+xt.count-1,L.width,4)===Vt?H.count=Math.max(H.count,xt.start+xt.count-H.start):(++Ut,zt[Ut]=xt)}zt.length=Ut+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),Tt=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let Jt=0,H=zt.length;Jt<H;Jt++){let xt=zt[Jt],Rt=Math.floor(xt.start/4),Vt=Math.ceil(xt.count/4),Wt=Rt%L.width,bt=Math.floor(Rt/L.width),ce=Vt,kt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Wt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,Wt,bt,ce,kt,ot,at,L.data)}W.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function tt(W,L,ot){let at=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(at=i.TEXTURE_3D);let Mt=Y(W,L),zt=L.source;e.bindTexture(at,W.__webglTexture,i.TEXTURE0+ot);let Ut=n.get(zt);if(zt.version!==Ut.__version||Mt===!0){if(e.activeTexture(i.TEXTURE0+ot),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){let kt=Ze.getPrimaries(Ze.workingColorSpace),Se=L.colorSpace===fs?null:Ze.getPrimaries(L.colorSpace),le=L.colorSpace===fs||kt===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment);let Tt=y(L.image,!1,s.maxTextureSize);Tt=ae(L,Tt);let It=r.convert(L.format,L.colorSpace),Jt=r.convert(L.type),H=M(L.internalFormat,It,Jt,L.normalized,L.colorSpace,L.isVideoTexture);$(at,L);let xt,Rt=L.mipmaps,Vt=L.isVideoTexture!==!0,Wt=Ut.__version===void 0||Mt===!0,bt=zt.dataReady,ce=w(L,Tt);if(L.isDepthTexture)H=g(L.format===$i,L.type),Wt&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,H,Tt.width,Tt.height):e.texImage2D(i.TEXTURE_2D,0,H,Tt.width,Tt.height,0,It,Jt,null));else if(L.isDataTexture)if(Rt.length>0){Vt&&Wt&&e.texStorage2D(i.TEXTURE_2D,ce,H,Rt[0].width,Rt[0].height);for(let kt=0,Se=Rt.length;kt<Se;kt++)xt=Rt[kt],Vt?bt&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,xt.width,xt.height,It,Jt,xt.data):e.texImage2D(i.TEXTURE_2D,kt,H,xt.width,xt.height,0,It,Jt,xt.data);L.generateMipmaps=!1}else Vt?(Wt&&e.texStorage2D(i.TEXTURE_2D,ce,H,Tt.width,Tt.height),bt&&Q(L,Tt,It,Jt)):e.texImage2D(i.TEXTURE_2D,0,H,Tt.width,Tt.height,0,It,Jt,Tt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Vt&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,H,Rt[0].width,Rt[0].height,Tt.depth);for(let kt=0,Se=Rt.length;kt<Se;kt++)if(xt=Rt[kt],L.format!==Ri)if(It!==null)if(Vt){if(bt)if(L.layerUpdates.size>0){let le=_u(xt.width,xt.height,L.format,L.type);for(let jt of L.layerUpdates){let Ce=xt.data.subarray(jt*le/xt.data.BYTES_PER_ELEMENT,(jt+1)*le/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,jt,xt.width,xt.height,1,It,Ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,xt.width,xt.height,Tt.depth,It,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,kt,H,xt.width,xt.height,Tt.depth,0,xt.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,kt,0,0,0,xt.width,xt.height,Tt.depth,It,Jt,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,kt,H,xt.width,xt.height,Tt.depth,0,It,Jt,xt.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{Vt&&Wt&&e.texStorage2D(i.TEXTURE_2D,ce,H,Rt[0].width,Rt[0].height);for(let kt=0,Se=Rt.length;kt<Se;kt++)xt=Rt[kt],L.format!==Ri?It!==null?Vt?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,kt,0,0,xt.width,xt.height,It,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,kt,H,xt.width,xt.height,0,xt.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?bt&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,xt.width,xt.height,It,Jt,xt.data):e.texImage2D(i.TEXTURE_2D,kt,H,xt.width,xt.height,0,It,Jt,xt.data)}else if(L.isDataArrayTexture)if(Vt){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,H,Tt.width,Tt.height,Tt.depth),bt)if(L.layerUpdates.size>0){let kt=_u(Tt.width,Tt.height,L.format,L.type);for(let Se of L.layerUpdates){let le=Tt.data.subarray(Se*kt/Tt.data.BYTES_PER_ELEMENT,(Se+1)*kt/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Se,Tt.width,Tt.height,1,It,Jt,le)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,It,Jt,Tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,H,Tt.width,Tt.height,Tt.depth,0,It,Jt,Tt.data);else if(L.isData3DTexture)Vt?(Wt&&e.texStorage3D(i.TEXTURE_3D,ce,H,Tt.width,Tt.height,Tt.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,It,Jt,Tt.data)):e.texImage3D(i.TEXTURE_3D,0,H,Tt.width,Tt.height,Tt.depth,0,It,Jt,Tt.data);else if(L.isFramebufferTexture){if(Wt)if(Vt)e.texStorage2D(i.TEXTURE_2D,ce,H,Tt.width,Tt.height);else{let kt=Tt.width,Se=Tt.height;for(let le=0;le<ce;le++)e.texImage2D(i.TEXTURE_2D,le,H,kt,Se,0,It,Jt,null),kt>>=1,Se>>=1}}else if(L.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let kt=i.canvas;if(kt.getAttribute("content")!=="drawable"&&kt.setAttribute("content","drawable"),Tt.hasAttribute("drawable")||Tt.setAttribute("drawable",""),Tt.parentNode!==kt){kt.appendChild(Tt),c.add(L),kt.onpaint=Ce=>{let ln=Ce.changedElements;for(let Cn of c)ln.includes(Cn.image)&&(Cn.needsUpdate=!0)},kt.requestPaint();return}let Se;try{Se=kt.getElementImageDefaultSize(Tt)}catch(Ce){if(Ce.name!=="InvalidStateError")throw Ce;kt.requestPaint();return}let le=Math.ceil(Se.width),jt=Math.ceil(Se.height);if(le===0||jt===0)return;(Wt||W.__width!==le||W.__height!==jt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,le,jt,0,i.RGBA,i.UNSIGNED_BYTE,null),W.__width=le,W.__height=jt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Tt,{width:le,height:jt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Vt&&Wt){let kt=pe(Rt[0]);e.texStorage2D(i.TEXTURE_2D,ce,H,kt.width,kt.height)}for(let kt=0,Se=Rt.length;kt<Se;kt++)xt=Rt[kt],Vt?bt&&e.texSubImage2D(i.TEXTURE_2D,kt,0,0,It,Jt,xt):e.texImage2D(i.TEXTURE_2D,kt,H,It,Jt,xt);L.generateMipmaps=!1}else if(Vt){if(Wt){let kt=pe(Tt);e.texStorage2D(i.TEXTURE_2D,ce,H,kt.width,kt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Jt,Tt)}else e.texImage2D(i.TEXTURE_2D,0,H,It,Jt,Tt);S(L)&&L.mipmapsAutoUpdate===!0&&x(at),Ut.__version=zt.version,L.onUpdate&&L.onUpdate(L)}W.__version=L.version}function dt(W,L,ot){if(L.image.length!==6)return;let at=Y(W,L),Mt=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+ot);let zt=n.get(Mt);if(Mt.version!==zt.__version||at===!0){e.activeTexture(i.TEXTURE0+ot);let Ut=Ze.getPrimaries(Ze.workingColorSpace),ht=L.colorSpace===fs?null:Ze.getPrimaries(L.colorSpace),Tt=L.colorSpace===fs||Ut===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let It=L.isCompressedTexture||L.image[0].isCompressedTexture,Jt=L.image[0]&&L.image[0].isDataTexture,H=[];for(let jt=0;jt<6;jt++)!It&&!Jt?H[jt]=y(L.image[jt],!0,s.maxCubemapSize):H[jt]=Jt?L.image[jt].image:L.image[jt],H[jt]=ae(L,H[jt]);let xt=H[0],Rt=r.convert(L.format,L.colorSpace),Vt=r.convert(L.type),Wt=M(L.internalFormat,Rt,Vt,L.normalized,L.colorSpace),bt=L.isVideoTexture!==!0,ce=zt.__version===void 0||at===!0,kt=Mt.dataReady,Se=w(L,xt);$(i.TEXTURE_CUBE_MAP,L);let le;if(L.isDepthTexture){if(Wt=g(L.format===$i,L.type),ce)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Wt,xt.width,xt.height);else for(let jt=0;jt<6;jt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Wt,xt.width,xt.height,0,Rt,Vt,null)}else if(It){bt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Wt,xt.width,xt.height);for(let jt=0;jt<6;jt++){le=H[jt].mipmaps;for(let Ce=0;Ce<le.length;Ce++){let ln=le[Ce];L.format!==Ri?Rt!==null?bt?kt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ce,0,0,ln.width,ln.height,Rt,ln.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ce,Wt,ln.width,ln.height,0,ln.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ce,0,0,ln.width,ln.height,Rt,Vt,ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ce,Wt,ln.width,ln.height,0,Rt,Vt,ln.data)}}}else{if(le=L.mipmaps,bt&&ce){le.length>0&&Se++;let jt=pe(H[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Wt,jt.width,jt.height)}for(let jt=0;jt<6;jt++)if(Jt){bt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,H[jt].width,H[jt].height,Rt,Vt,H[jt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Wt,H[jt].width,H[jt].height,0,Rt,Vt,H[jt].data);for(let Ce=0;Ce<le.length;Ce++){let Cn=le[Ce].image[jt].image;bt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ce+1,0,0,Cn.width,Cn.height,Rt,Vt,Cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ce+1,Wt,Cn.width,Cn.height,0,Rt,Vt,Cn.data)}}else{bt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,Rt,Vt,H[jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,Wt,Rt,Vt,H[jt]);for(let Ce=0;Ce<le.length;Ce++){let ln=le[Ce];bt?kt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ce+1,0,0,Rt,Vt,ln.image[jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,Ce+1,Wt,Rt,Vt,ln.image[jt])}}}S(L)&&L.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),zt.__version=Mt.version,L.onUpdate&&L.onUpdate(L)}W.__version=L.version}function ft(W,L,ot,at,Mt,zt){let Ut=r.convert(ot.format,ot.colorSpace),ht=r.convert(ot.type),Tt=M(ot.internalFormat,Ut,ht,ot.normalized,ot.colorSpace),It=n.get(L),Jt=n.get(ot);if(Jt.__renderTarget=L,!It.__hasExternalTextures){let H=Math.max(1,L.width>>zt),xt=Math.max(1,L.height>>zt);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,zt,Tt,H,xt,L.depth,0,Ut,ht,null):e.texImage2D(Mt,zt,Tt,H,xt,0,Ut,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,W),Zt(L)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,Mt,Jt.__webglTexture,0,Pe(L)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,Mt,Jt.__webglTexture,zt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(W,L,ot){if(i.bindRenderbuffer(i.RENDERBUFFER,W),L.depthBuffer){let at=L.depthTexture,Mt=at&&at.isDepthTexture?at.type:null,zt=g(L.stencilBuffer,Mt),Ut=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Zt(L)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(L),zt,L.width,L.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(L),zt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,zt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,W)}else{let at=L.textures;for(let Mt=0;Mt<at.length;Mt++){let zt=at[Mt],Ut=r.convert(zt.format,zt.colorSpace),ht=r.convert(zt.type),Tt=M(zt.internalFormat,Ut,ht,zt.normalized,zt.colorSpace);Zt(L)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(L),Tt,L.width,L.height):ot?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(L),Tt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(W,L,ot){let at=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,W),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Mt=n.get(L.depthTexture);Mt.__renderTarget=L;let zt=at?L.depthTexture.image[0]:L.depthTexture.image;(!Mt.__webglTexture||zt.width!==L.width||zt.height!==L.height)&&(zt.width=L.width,zt.height=L.height,L.depthTexture.needsUpdate=!0),at?C(L.depthTexture,0):R(L.depthTexture,0);let Ut=Mt.__webglTexture,ht=Pe(L),Tt=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+ot:i.TEXTURE_2D,It=L.depthTexture.format===$i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(L.depthTexture.format===Wi)Zt(L)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,Tt,Ut,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,It,Tt,Ut,0);else if(L.depthTexture.format===$i)Zt(L)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,Tt,Ut,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,It,Tt,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(W){let L=n.get(W),ot=W.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==W.depthTexture){let at=W.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),at){let Mt=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,at.removeEventListener("dispose",Mt)};at.addEventListener("dispose",Mt),L.__depthDisposeCallback=Mt}L.__boundDepthTexture=at}if(W.depthTexture&&!L.__autoAllocateDepthBuffer)if(ot)for(let at=0;at<6;at++)Lt(L.__webglFramebuffer[at],W,at);else W.texture.mipmaps.length>0?Lt(L.__webglFramebuffer[0],W,0):Lt(L.__webglFramebuffer,W,0);else if(ot){L.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[at]),L.__webglDepthbuffer[at]===void 0)L.__webglDepthbuffer[at]=i.createRenderbuffer(),Ct(L.__webglDepthbuffer[at],W,!1);else{let Mt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=L.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,zt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,zt)}}else if(W.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),Ct(L.__webglDepthbuffer,W,!1);else{let Mt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,zt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,zt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(W,L,ot){let at=n.get(W);L!==void 0&&ft(at.__webglFramebuffer,W,W.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ot!==void 0&&Ht(W)}function Ot(W){let L=W.texture,ot=n.get(W),at=n.get(L);W.addEventListener("dispose",D),P(W);let Mt=W.textures,zt=W.isWebGLCubeRenderTarget===!0,Ut=Mt.length>1;if(Ut||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=L.version,a.memory.textures++),zt){ot.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(L.mipmaps.length>0){ot.__webglFramebuffer[ht]=[];for(let Tt=0;Tt<L.mipmaps.length;Tt++)ot.__webglFramebuffer[ht][Tt]=i.createFramebuffer()}else ot.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(L.mipmaps.length>0){ot.__webglFramebuffer=[];for(let ht=0;ht<L.mipmaps.length;ht++)ot.__webglFramebuffer[ht]=i.createFramebuffer()}else ot.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let ht=0,Tt=Mt.length;ht<Tt;ht++){let It=n.get(Mt[ht]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),a.memory.textures++)}if(W.samples>0&&Zt(W)===!1){ot.__webglMultisampledFramebuffer=i.createFramebuffer(),ot.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let ht=0;ht<Mt.length;ht++){let Tt=Mt[ht];ot.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ot.__webglColorRenderbuffer[ht]);let It=r.convert(Tt.format,Tt.colorSpace),Jt=r.convert(Tt.type),H=M(Tt.internalFormat,It,Jt,Tt.normalized,Tt.colorSpace,W.isXRRenderTarget===!0),xt=Pe(W);i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,H,W.width,W.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,ot.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),W.depthBuffer&&(ot.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(ot.__webglDepthRenderbuffer,W,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(zt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),$(i.TEXTURE_CUBE_MAP,L);for(let ht=0;ht<6;ht++)if(L.mipmaps.length>0)for(let Tt=0;Tt<L.mipmaps.length;Tt++)ft(ot.__webglFramebuffer[ht][Tt],W,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt);else ft(ot.__webglFramebuffer[ht],W,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);S(L)?x(i.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let ht=0,Tt=Mt.length;ht<Tt;ht++){let It=Mt[ht],Jt=n.get(It),H=i.TEXTURE_2D;(W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(H=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(H,Jt.__webglTexture),$(H,It),ft(ot.__webglFramebuffer,W,It,i.COLOR_ATTACHMENT0+ht,H,0),S(It)&&x(H)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((W.isWebGL3DRenderTarget||W.isWebGLArrayRenderTarget)&&(ht=W.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,at.__webglTexture),$(ht,L),L.mipmaps.length>0)for(let Tt=0;Tt<L.mipmaps.length;Tt++)ft(ot.__webglFramebuffer[Tt],W,L,i.COLOR_ATTACHMENT0,ht,Tt);else ft(ot.__webglFramebuffer,W,L,i.COLOR_ATTACHMENT0,ht,0);S(L)?x(ht):L.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}W.depthBuffer&&Ht(W)}function Z(W){let L=W.textures;for(let ot=0,at=L.length;ot<at;ot++){let Mt=L[ot];if(S(Mt)&&Mt.mipmapsAutoUpdate===!0){let zt=_(W),Ut=n.get(Mt).__webglTexture;e.bindTexture(zt,Ut),x(zt),e.unbindTexture()}}}let de=[];function Re(W){if(W.samples>0){if(Zt(W)===!1){let L=W.textures,ot=W.width,at=W.height,Mt=i.COLOR_BUFFER_BIT,zt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(W),ht=L.length>1;if(ht)for(let It=0;It<L.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),W.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let It=0;It<L.length;It++){if(W.resolveDepthBuffer&&(W.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),W.stencilBuffer&&W.resolveStencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);let Jt=n.get(L[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,ot,at,0,0,ot,at,Mt,i.NEAREST),u===!0&&(de.length=0,de.push(i.COLOR_ATTACHMENT0+It),W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&de.push(zt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let It=0;It<L.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);let Jt=n.get(L[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(W.depthBuffer&&W.storeMultisampledDepthBuffer===!1&&u){let L=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function Pe(W){return Math.min(s.maxSamples,W.samples)}function Zt(W){let L=n.get(W);return W.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function cn(W){let L=a.render.frame;f.get(W)!==L&&(f.set(W,L),W.update())}function ae(W,L){let ot=W.colorSpace,at=W.format,Mt=W.type;return W.isCompressedTexture===!0||W.isVideoTexture===!0||ot!==ua&&ot!==fs&&(Ze.getTransfer(ot)===rn?(at!==Ri||Mt!==Yn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Te("WebGLTextures: Unsupported texture color space:",ot)),L}function pe(W){return typeof HTMLImageElement<"u"&&W instanceof HTMLImageElement?(h.width=W.naturalWidth||W.width,h.height=W.naturalHeight||W.height):typeof VideoFrame<"u"&&W instanceof VideoFrame?(h.width=W.displayWidth,h.height=W.displayHeight):(h.width=W.width,h.height=W.height),h}this.allocateTextureUnit=Bt,this.resetTextureUnits=G,this.getTextureUnits=it,this.setTextureUnits=wt,this.setTexture2D=R,this.setTexture2DArray=z,this.setTexture3D=I,this.setTextureCube=C,this.rebindTextures=Nt,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Zt,this.dispose=K}function pv(i,t){function e(n,s=fs){let r,a=Ze.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ru)return i.BYTE;if(n===au)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===si)return i.HALF_FLOAT;if(n===cu)return i.ALPHA;if(n===uu)return i.RGB;if(n===Ri)return i.RGBA;if(n===Wi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===La)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===Ls)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===Na||n===Da||n===Ua||n===Fa)if(a===rn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===dl||n===fl||n===pl||n===ml||n===ka||n===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===dl)return a===rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vl||n===xl||n===yl||n===_l||n===bl||n===Ml||n===Sl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Ll||n===Nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return a===rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Ul||n===Oa||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`,Pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ba(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Sn({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Iu=class extends qi{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",u=1,h=null,f=null,c=null,o=null,m=null,d=null,b=typeof XRWebGLBinding<"u",v=new Pu,p={},y=e.getContextAttributes(),S=null,x=null,_=[],M=[],g=new Oe,w=null,P=null,T=new kn;T.viewport=new fn;let U=new kn;U.viewport=new fn;let D=[T,U],B=new jo,q=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let R=_[lt];return R===void 0&&(R=new Nr,_[lt]=R),R.getTargetRaySpace()},this.getControllerGrip=function(lt){let R=_[lt];return R===void 0&&(R=new Nr,_[lt]=R),R.getGripSpace()},this.getHand=function(lt){let R=_[lt];return R===void 0&&(R=new Nr,_[lt]=R),R.getHandSpace()};function ut(lt){let R=M.indexOf(lt.inputSource);if(R===-1)return;let z=_[R];z!==void 0&&(z.update(lt.inputSource,lt.frame,h||a),z.dispatchEvent({type:lt.type,data:lt.inputSource}))}function A(){s.removeEventListener("select",ut),s.removeEventListener("selectstart",ut),s.removeEventListener("selectend",ut),s.removeEventListener("squeeze",ut),s.removeEventListener("squeezestart",ut),s.removeEventListener("squeezeend",ut),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",O);for(let lt=0;lt<_.length;lt++){let R=M[lt];R!==null&&(M[lt]=null,_[lt].disconnect(R))}q=null,K=null,v.reset();for(let lt in p)delete p[lt];if(t.setRenderTarget(S),m=null,o=null,c=null,s=null,x=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(g.width,g.height,!1),P!==null){let lt=P.camera;lt.fov=P.fov,lt.zoom=P.zoom,lt.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){l=lt,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(lt){h=lt},this.getBaseLayer=function(){return o!==null?o:m},this.getBinding=function(){return c===null&&b&&(c=new XRWebGLBinding(s,e)),c},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",ut),s.addEventListener("selectstart",ut),s.addEventListener("selectend",ut),s.addEventListener("squeeze",ut),s.addEventListener("squeezestart",ut),s.addEventListener("squeezeend",ut),s.addEventListener("end",A),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(g),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let z=null,I=null,C=null;y.depth&&(C=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=y.stencil?$i:Wi,I=y.stencil?tr:ii);let k={colorFormat:e.RGBA8,depthFormat:C,scaleFactor:r};c=this.getBinding(),o=c.createProjectionLayer(k),s.updateRenderState({layers:[o]}),t.setPixelRatio(1),t.setSize(o.textureWidth,o.textureHeight,!1),x=new Bn(o.textureWidth,o.textureHeight,{format:Ri,type:Yn,depthTexture:new Ai(o.textureWidth,o.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:o.ignoreDepthValues===!1,resolveStencilBuffer:o.ignoreDepthValues===!1,storeMultisampledDepthBuffer:o.ignoreDepthValues===!1,storeMultisampledStencilBuffer:o.ignoreDepthValues===!1})}else{let z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Bn(m.framebufferWidth,m.framebufferHeight,{format:Ri,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(u),h=null,a=await s.requestReferenceSpace(l),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function O(lt){for(let R=0;R<lt.removed.length;R++){let z=lt.removed[R],I=M.indexOf(z);I>=0&&(M[I]=null,_[I].disconnect(z))}for(let R=0;R<lt.added.length;R++){let z=lt.added[R],I=M.indexOf(z);if(I===-1){for(let k=0;k<_.length;k++)if(k>=M.length){M.push(z),I=k;break}else if(M[k]===null){M[k]=z,I=k;break}if(I===-1)break}let C=_[I];C&&C.connect(z)}}function V(lt,R){R===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(R.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let R=lt.near,z=lt.far;v.texture!==null&&(v.depthNear>0&&(R=v.depthNear),v.depthFar>0&&(z=v.depthFar)),B.near=U.near=T.near=R,B.far=U.far=T.far=z,(q!==B.near||K!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),q=B.near,K=B.far),B.layers.mask=lt.layers.mask|6,T.layers.mask=B.layers.mask&-5,U.layers.mask=B.layers.mask&-3;let I=lt.parent,C=B.cameras;V(B,I);for(let k=0;k<C.length;k++)V(C[k],I);B.projectionMatrix.copy(T.projectionMatrix),B.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&lt.isPerspectiveCamera&&(P={camera:lt,fov:lt.fov,zoom:lt.zoom}),G(lt,B,I)};function G(lt,R,z){z===null?lt.matrix.copy(R.matrixWorld):(lt.matrix.copy(z.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(R.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(R.projectionMatrix),lt.projectionMatrixInverse.copy(R.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Do*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(o===null&&m===null))return u},this.setFoveation=function(lt){u=lt,o!==null&&(o.fixedFoveation=lt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=lt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(B)},this.getCameraTexture=function(lt){return p[lt]};let it=null;function wt(lt,R){if(f=R.getViewerPose(h||a),d=R,f!==null){let z=f.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let I=!1;z.length!==B.cameras.length&&(B.cameras.length=0,I=!0);for(let X=0;X<z.length;X++){let $=z[X],Y=null;if(m!==null)Y=m.getViewport($);else{let Q=c.getViewSubImage(o,$);Y=Q.viewport,X===0&&(t.setRenderTargetTextures(x,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(x))}let pt=D[X];pt===void 0&&(pt=new kn,pt.layers.enable(X),pt.viewport=new fn,D[X]=pt),pt.matrix.fromArray($.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray($.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(Y.x,Y.y,Y.width,Y.height),X===0&&(B.matrix.copy(pt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),I===!0&&B.cameras.push(pt)}let C=s.enabledFeatures;if(C&&C.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){c=n.getBinding();let X=c.getDepthInformation(z[0]);X&&X.isValid&&X.texture&&v.init(X,s.renderState)}if(C&&C.includes("camera-access")&&b){t.state.unbindTexture(),c=n.getBinding();for(let X=0;X<z.length;X++){let $=z[X].camera;if($){let Y=p[$];Y||(Y=new ba,p[$]=Y);let pt=c.getCameraImage($);Y.sourceTexture=pt}}}}for(let z=0;z<_.length;z++){let I=M[z],C=_[z];I!==null&&C!==void 0&&C.update(I,R,h||a)}it&&it(lt,R),R.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:R}),d=null}let Bt=new Bd;Bt.setAnimationLoop(wt),this.setAnimationLoop=function(lt){it=lt},this.dispose=function(){}}},vv=new Me,$d=new Fe;$d.set(-1,0,0,0,1,0,0,0,1);function xv(i,t){function e(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function n(v,p){p.color.getRGB(v.fogColor.value,vu(i)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function s(v,p,y,S,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(v,p):p.isMeshLambertMaterial?(r(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(v,p),c(v,p)):p.isMeshPhongMaterial?(r(v,p),f(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(v,p),o(v,p),p.isMeshPhysicalMaterial&&m(v,p,x)):p.isMeshMatcapMaterial?(r(v,p),d(v,p)):p.isMeshDepthMaterial?r(v,p):p.isMeshDistanceMaterial?(r(v,p),b(v,p)):p.isMeshNormalMaterial?r(v,p):p.isLineBasicMaterial?(a(v,p),p.isLineDashedMaterial&&l(v,p)):p.isPointsMaterial?u(v,p,y,S):p.isSpriteMaterial?h(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,e(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===Un&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,e(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===Un&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,e(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,e(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);let y=t.get(p),S=y.envMap,x=y.envMapRotation;S&&(v.envMap.value=S,v.envMapRotation.value.setFromMatrix4(vv.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply($d),v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,v.aoMapTransform))}function a(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform))}function l(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function u(v,p,y,S){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*y,v.scale.value=S*.5,p.map&&(v.map.value=p.map,e(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,e(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,e(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function f(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function c(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function o(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function m(v,p,y){v.ior.value=p.ior,p.diffuseRoughness>0&&(v.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Un&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.retroreflectivity>0&&(v.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=y.texture,v.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,v.specularIntensityMapTransform))}function d(v,p){p.matcap&&(v.matcap.value=p.matcap)}function b(v,p){let y=t.get(p).light;v.referencePosition.value.setFromMatrixPosition(y.matrixWorld),v.nearDistance.value=y.shadow.camera.near,v.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yv(i,t,e,n){let s={},r={};function a(y,S){let x=S.program;n.uniformBlockBinding(y,x,s[y.id])}function l(y,S){let x=s[y.id];x===void 0&&(d(y),x=u(y),s[y.id]=x,y.addEventListener("dispose",v));let _=S.program;n.updateUBOMapping(y,_);let M=t.render.frame;r[y.id]!==M&&(h(y),r[y.id]=M)}function u(y){let S=i.createBuffer(),x=y.__size,_=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,x,_),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function h(y){let S=s[y.id],x=y.uniforms,_=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,g=x.length;M<g;M++){let w=x[M];if(Array.isArray(w))for(let P=0,T=w.length;P<T;P++)f(w[P],M,P,_);else f(w,M,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,S,x,_){if(o(y,S,x,_)===!0){let M=y.__offset,g=y.value;if(Array.isArray(g)){let w=0;for(let P=0;P<g.length;P++){let T=g[P],U=b(T,!0);c(T,y.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else c(g,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function c(y,S,x){typeof y=="number"||typeof y=="boolean"?S[x]=y:y.isMatrix3?(S[x]=y.elements[0],S[x+1]=y.elements[1],S[x+2]=y.elements[2],S[x+3]=0,S[x+4]=y.elements[3],S[x+5]=y.elements[4],S[x+6]=y.elements[5],S[x+7]=0,S[x+8]=y.elements[6],S[x+9]=y.elements[7],S[x+10]=y.elements[8],S[x+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-x),x):y.toArray(S,x)}function o(y,S,x,_){let M=y.value,g=S+"_"+x;if(Array.isArray(M)){_[g]===void 0&&(_[g]=[]);let w=_[g],P=!1;for(let T=0;T<M.length;T++)m(M[T],w,T)===!0&&(P=!0);return P}return m(M,_,g)}function m(y,S,x){if(S[x]===void 0)return typeof y=="number"||typeof y=="boolean"?S[x]=y:ArrayBuffer.isView(y)?S[x]=y.slice():S[x]=y.clone(),!0;{let _=S[x];if(typeof y=="number"||typeof y=="boolean"){if(_!==y)return S[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(_.equals(y)===!1)return _.copy(y),!0}}return!1}function d(y){let S=y.uniforms,x=0,_=16;for(let g=0,w=S.length;g<w;g++){let P=Array.isArray(S[g])?S[g]:[S[g]];for(let T=0,U=P.length;T<U;T++){let D=P[T],B=Array.isArray(D.value)?D.value:[D.value],q=Array.isArray(S[g])||Array.isArray(D.value),K=x;for(let A=0,O=B.length;A<O;A++){let V=B[A],G=b(V,q),it=x%_,wt=it%G.boundary,Bt=it+wt;x+=wt,Bt!==0&&_-Bt<G.storage&&(x+=_-Bt),A===0&&(K=x),x+=G.storage}let ut=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new ut((x-K)/Float32Array.BYTES_PER_ELEMENT),D.__offset=K}}let M=x%_;return M>0&&(x+=_-M),y.__size=x,y.__cache={},this}function b(y,S){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function v(y){let S=y.target;S.removeEventListener("dispose",v),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:p}}var _v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function bv(){return Ki===null&&(Ki=new Dr(_v,16,16,Ls,si),Ki.name="DFG_LUT",Ki.minFilter=Pn,Ki.magFilter=Pn,Ki.wrapS=Vi,Ki.wrapT=Vi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Gl=class{constructor(t={}){let{canvas:e=ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:o=!1,outputBufferType:m=Yn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let b=m,v=new Set([al,rl,sl]),p=new Set([Yn,ii,Or,tr,nl,il]),y=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,M=null,g=[],w=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,U=!1,D=null,B=null,q=null,K=null;this._outputColorSpace=Tn;let ut=0,A=0,O=null,V=-1,G=null,it=new fn,wt=new fn,Bt=null,lt=new Be(0),R=0,z=e.width,I=e.height,C=1,k=null,J=null,X=new fn(0,0,z,I),$=new fn(0,0,z,I),Y=!1,pt=new hs,Q=new Oo,tt=!1,dt=!1,ft=new Me,Ct=new vt,Lt=new fn,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function Ot(){return O===null?C:1}let Z=n;function de(N,nt){return e.getContext(N,nt)}let Re,Pe,Zt,cn,ae,pe,W,L,ot,at,Mt,zt,Ut,ht,Tt,It,Jt,H,xt,Rt,Vt,Wt,bt;try{let N={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Se,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",jt,!1),Z===null){let nt="webgl2";if(Z=de(nt,N),Z===null)throw de(nt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(N){throw e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),Te("WebGLRenderer: "+N.message),N}function ce(){Re=new L1(Z),Re.init(),Vt=new pv(Z,Re),Pe=new b1(Z,Re,t,Vt),Zt=new dv(Z,Re),Pe.reversedDepthBuffer&&o&&Zt.buffers.depth.setReversed(!0),B=Z.createFramebuffer(),q=Z.createFramebuffer(),K=Z.createFramebuffer(),cn=new U1(Z),ae=new Qg,pe=new fv(Z,Re,Zt,ae,Pe,Vt,cn),W=new I1(T),L=new Dp(Z),Wt=new y1(Z,L),ot=new N1(Z,L,cn,Wt),at=new k1(Z,ot,L,Wt,cn),H=new F1(Z,Pe,pe),Tt=new M1(ae),Mt=new Jg(T,W,Re,Pe,Wt,Tt),zt=new xv(T,ae),Ut=new tv,ht=new av(Re),Jt=new x1(T,W,Zt,at,d,u),It=new hv(T,at,Pe),bt=new yv(Z,cn,Pe,Zt),xt=new _1(Z,Re,cn),Rt=new D1(Z,Re,cn),cn.programs=Mt.programs,T.capabilities=Pe,T.extensions=Re,T.properties=ae,T.renderLists=Ut,T.shadowMap=It,T.state=Zt,T.info=cn}b!==Yn&&(P=new B1(b,e.width,e.height,l,s,r));let kt=new Iu(T,Z);this.xr=kt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let N=Re.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Re.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(N){N===void 0||N===C||(C=N,this.setSize(z,I,!1))},this.getSize=function(N){return N.set(z,I)},this.setSize=function(N,nt,yt=!0){if(kt.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}z=N,I=nt,e.width=Math.floor(N*C),e.height=Math.floor(nt*C),yt===!0&&(e.style.width=N+"px",e.style.height=nt+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,N,nt)},this.getDrawingBufferSize=function(N){return N.set(z*C,I*C).floor()},this.setDrawingBufferSize=function(N,nt,yt){z=N,I=nt,C=yt,e.width=Math.floor(N*yt),e.height=Math.floor(nt*yt),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,N,nt)},this.setEffects=function(N){if(b===Yn){Te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let nt=0;nt<N.length;nt++)if(N[nt].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(it)},this.getViewport=function(N){return N.copy(X)},this.setViewport=function(N,nt,yt,ct){N.isVector4?X.set(N.x,N.y,N.z,N.w):X.set(N,nt,yt,ct),Zt.viewport(it.copy(X).multiplyScalar(Ot()).round())},this.getScissor=function(N){return N.copy($)},this.setScissor=function(N,nt,yt,ct){N.isVector4?$.set(N.x,N.y,N.z,N.w):$.set(N,nt,yt,ct),Zt.scissor(wt.copy($).multiplyScalar(Ot()).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(N){Zt.setScissorTest(Y=N)},this.setOpaqueSort=function(N){k=N},this.setTransparentSort=function(N){J=N},this.getClearColor=function(N){return N.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(N=!0,nt=!0,yt=!0){let ct=0;if(N){let mt=!1;if(O!==null){let Xt=O.texture.format;mt=v.has(Xt)}if(mt){let Xt=O.texture.type,se=p.has(Xt),Kt=Jt.getClearColor(),ne=Jt.getClearAlpha(),ve=Kt.r,Ee=Kt.g,qe=Kt.b;se?(y[0]=ve,y[1]=Ee,y[2]=qe,y[3]=ne,Z.clearBufferuiv(Z.COLOR,0,y)):(S[0]=ve,S[1]=Ee,S[2]=qe,S[3]=ne,Z.clearBufferiv(Z.COLOR,0,S))}else ct|=Z.COLOR_BUFFER_BIT}nt&&(ct|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),yt&&(ct|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ct!==0&&Z.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),D=N},this.dispose=function(){e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),P!==null&&P.dispose(),Jt.dispose(),Ut.dispose(),ht.dispose(),pe.dispose(),ae.dispose(),W.dispose(),at.dispose(),ot.dispose(),Wt.dispose(),bt.dispose(),Mt.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",zs),kt.removeEventListener("sessionend",fr),Xn.stop()};function Se(N){N.preventDefault(),mu("WebGLRenderer: Context Lost."),U=!0}function le(){mu("WebGLRenderer: Context Restored."),U=!1;let N=cn.autoReset,nt=It.enabled,yt=It.autoUpdate,ct=It.needsUpdate,mt=It.type;ce(),cn.autoReset=N,It.enabled=nt,It.autoUpdate=yt,It.needsUpdate=ct,It.type=mt}function jt(N){Te("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Ce(N){let nt=N.target;nt.removeEventListener("dispose",Ce),ln(nt)}function ln(N){Cn(N),ae.remove(N)}function Cn(N){let nt=ae.get(N).programs;nt!==void 0&&(nt.forEach(function(yt){Mt.releaseProgram(yt)}),(N.isShaderMaterial||N.isNodeMaterial)&&Mt.releaseShaderCache(N))}this.renderBufferDirect=function(N,nt,yt,ct,mt,Xt){nt===null&&(nt=Ht);let se=mt.isMesh&&mt.matrixWorld.determinantAffine()<0,Kt=we(N,nt,yt,ct,mt);Zt.setMaterial(ct,se);let ne=yt.index,ve=1;if(ct.wireframe===!0){if(ne=ot.getWireframeAttribute(yt),ne===void 0)return;ve=2}let Ee=yt.drawRange,qe=yt.attributes.position,he=Ee.start*ve,Ge=(Ee.start+Ee.count)*ve;Xt!==null&&(he=Math.max(he,Xt.start*ve),Ge=Math.min(Ge,(Xt.start+Xt.count)*ve)),ne!==null?(he=Math.max(he,0),Ge=Math.min(Ge,ne.count)):qe!=null&&(he=Math.max(he,0),Ge=Math.min(Ge,qe.count));let nn=Ge-he;if(nn<0||nn===1/0)return;Wt.setup(mt,ct,Kt,yt,ne);let sn,et=xt;if(ne!==null&&(sn=L.get(ne),et=Rt,et.setIndex(sn)),mt.isMesh)ct.wireframe===!0?(Zt.setLineWidth(ct.wireframeLinewidth*Ot()),et.setMode(Z.LINES)):et.setMode(Z.TRIANGLES);else if(mt.isLine){let _t=ct.linewidth;_t===void 0&&(_t=1),Zt.setLineWidth(_t*Ot()),mt.isLineSegments?et.setMode(Z.LINES):mt.isLineLoop?et.setMode(Z.LINE_LOOP):et.setMode(Z.LINE_STRIP)}else mt.isPoints?et.setMode(Z.POINTS):mt.isSprite&&et.setMode(Z.TRIANGLES);if(mt.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))et.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else{let _t=mt._multiDrawStarts,gt=mt._multiDrawCounts,Yt=mt._multiDrawCount,Qt=ne?L.get(ne).bytesPerElement:1,Ye=ae.get(ct).currentProgram.getUniforms();for(let He=0;He<Yt;He++)Ye.setValue(Z,"_gl_DrawID",He),et.render(_t[He]/Qt,gt[He])}else if(mt.isInstancedMesh)et.renderInstances(he,nn,mt.count);else if(yt.isInstancedBufferGeometry){let _t=yt._maxInstanceCount!==void 0?yt._maxInstanceCount:1/0,gt=Math.min(yt.instanceCount,_t);et.renderInstances(he,nn,gt)}else et.render(he,nn)};function $n(N,nt,yt,ct){D!==null&&N.isNodeMaterial&&D.setObject(ct,N),tt===!0&&Tt.setState(N,yt,!1),N.transparent===!0&&N.side===Ve&&N.forceSinglePass===!1?(N.side=Un,N.needsUpdate=!0,rt(N,nt,ct),N.side=Zi,N.needsUpdate=!0,rt(N,nt,ct),N.side=Ve):rt(N,nt,ct)}this.compile=function(N,nt,yt=null){yt===null&&(yt=N),D!==null&&D.renderStart(N,nt,yt),M=ht.get(yt),M.init(nt),w.push(M),yt.traverseVisible(function(mt){mt.isLight&&mt.layers.test(nt.layers)&&(M.pushLight(mt),mt.castShadow&&M.pushShadow(mt))}),N!==yt&&N.traverseVisible(function(mt){mt.isLight&&mt.layers.test(nt.layers)&&(M.pushLight(mt),mt.castShadow&&M.pushShadow(mt))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),dt=this.localClippingEnabled,tt=Tt.init(this.clippingPlanes,dt),tt===!0&&Tt.setGlobalState(this.clippingPlanes,nt),D!==null&&It.render(M.state.shadowsArray,yt,nt);let ct=new Set;return N.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let Xt=mt.material;if(Xt)if(Array.isArray(Xt))for(let se=0;se<Xt.length;se++){let Kt=Xt[se];$n(Kt,yt,nt,mt),ct.add(Kt)}else $n(Xt,yt,nt,mt),ct.add(Xt)}),M=w.pop(),D!==null&&D.renderEnd(),ct},this.compileAsync=function(N,nt,yt=null){let ct=this.compile(N,nt,yt);return new Promise(mt=>{function Xt(){if(ct.forEach(function(se){let ne=ae.get(se).currentProgram;(ne===void 0||ne.isReady())&&ct.delete(se)}),ct.size===0){mt(N);return}setTimeout(Xt,10)}Re.get("KHR_parallel_shader_compile")!==null?Xt():setTimeout(Xt,10)})};let _i=null;function Bi(N){_i&&_i(N)}function zs(){Xn.stop()}function fr(){Xn.start()}let Xn=new Bd;Xn.setAnimationLoop(Bi),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(N){_i=N,kt.setAnimationLoop(N),N===null?Xn.stop():Xn.start()},kt.addEventListener("sessionstart",zs),kt.addEventListener("sessionend",fr),this.render=function(N,nt){if(nt!==void 0&&nt.isCamera!==!0){Te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;D!==null&&D.renderStart(N,nt);let yt=kt.enabled===!0&&kt.isPresenting===!0,ct=P!==null&&(O===null||yt)&&P.begin(T,O);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(nt),nt=kt.getCamera()),N.isScene===!0&&N.onBeforeRender(T,N,nt,O),M=ht.get(N,w.length),M.init(nt),M.state.textureUnits=pe.getTextureUnits(),w.push(M),ft.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),nt.isArrayCamera?Q.setFromArrayCamera(nt):pt.setFromProjectionMatrix(ft,pi,nt.reversedDepth),dt=this.localClippingEnabled,tt=Tt.init(this.clippingPlanes,dt),_=Ut.get(N,g.length),_.init(),g.push(_),this.info.render.frame++,kt.enabled===!0&&kt.isPresenting===!0){let se=T.xr.getDepthSensingMesh();se!==null&&E(se,nt,-1/0,T.sortObjects)}E(N,nt,0,T.sortObjects),_.finish(),D!==null&&D.updateLights(M.state.lightsArray),T.sortObjects===!0&&_.sort(k,J),Nt=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,Nt&&Jt.addToRenderList(_,N),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Tt.beginShadows();let mt=M.state.shadowsArray;if(It.render(mt,N,nt),tt===!0&&Tt.endShadows(),(ct&&P.hasRenderPass())===!1){let se=_.opaque,Kt=_.transmissive;if(M.setupLights(),nt.isArrayCamera){let ne=nt.cameras;if(Kt.length>0)for(let ve=0,Ee=ne.length;ve<Ee;ve++){let qe=ne[ve];Et(se,Kt,N,qe)}Nt&&Jt.render(N);for(let ve=0,Ee=ne.length;ve<Ee;ve++){let qe=ne[ve];st(_,N,qe,qe.viewport)}}else Kt.length>0&&Et(se,Kt,N,nt),Nt&&Jt.render(N),st(_,N,nt)}O!==null&&A===0&&(pe.updateMultisampleRenderTarget(O),pe.updateRenderTargetMipmap(O)),ct&&P.end(T),N.isScene===!0&&N.onAfterRender(T,N,nt),Wt.resetDefaultState(),V=-1,G=null,w.pop(),w.length>0?(M=w[w.length-1],pe.setTextureUnits(M.state.textureUnits),tt===!0&&Tt.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?_=g[g.length-1]:_=null,D!==null&&D.renderEnd()};function E(N,nt,yt,ct){if(N.visible===!1)return;if(N.layers.test(nt.layers)){if(N.isGroup)yt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(nt);else if(N.isLight)M.pushLight(N),N.castShadow&&M.pushShadow(N);else if(N.isSprite){let se=nt.isArrayCamera?Q:pt;if(!N.frustumCulled||N.intersectsFrustum(se)){ct&&Lt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(ft);let Kt=at.update(N),ne=N.material;ne.visible&&_.push(N,Kt,ne,yt,Lt.z,null,nt)}}else if(N.isMesh||N.isLine||N.isPoints){let se=nt.isArrayCamera?Q:pt;if(!N.frustumCulled||N.intersectsFrustum(se)){let Kt=at.update(N),ne=N.material;if(ct&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Lt.copy(N.boundingSphere.center)):(Kt.boundingSphere===null&&Kt.computeBoundingSphere(),Lt.copy(Kt.boundingSphere.center)),Lt.applyMatrix4(N.matrixWorld).applyMatrix4(ft)),Array.isArray(ne)){let ve=Kt.groups;for(let Ee=0,qe=ve.length;Ee<qe;Ee++){let he=ve[Ee],Ge=ne[he.materialIndex];Ge&&Ge.visible&&_.push(N,Kt,Ge,yt,Lt.z,he,nt)}}else ne.visible&&_.push(N,Kt,ne,yt,Lt.z,null,nt)}}}let Xt=N.children;for(let se=0,Kt=Xt.length;se<Kt;se++)E(Xt[se],nt,yt,ct)}function st(N,nt,yt,ct){let{opaque:mt,transmissive:Xt,transparent:se}=N;M.setupLightsView(yt),tt===!0&&Tt.setGlobalState(T.clippingPlanes,yt),ct&&Zt.viewport(it.copy(ct)),mt.length>0&&te(mt,nt,yt),Xt.length>0&&te(Xt,nt,yt),se.length>0&&te(se,nt,yt),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function Et(N,nt,yt,ct){if((yt.isScene===!0?yt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ct.id]===void 0){let he=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ct.id]=new Bn(1,1,{generateMipmaps:!0,type:he?si:Yn,minFilter:js,samples:Math.max(4,Pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let Xt=M.state.transmissionRenderTarget[ct.id],se=ct.viewport||it;Xt.setSize(se.z*T.transmissionResolutionScale,se.w*T.transmissionResolutionScale);let Kt=T.getRenderTarget(),ne=T.getActiveCubeFace(),ve=T.getActiveMipmapLevel();T.setRenderTarget(Xt),T.getClearColor(lt),R=T.getClearAlpha(),R<1&&T.setClearColor(16777215,.5),T.clear(),Nt&&Jt.render(yt);let Ee=T.toneMapping;T.toneMapping=gi;let qe=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),M.setupLightsView(ct),tt===!0&&Tt.setGlobalState(T.clippingPlanes,ct),te(N,yt,ct),pe.updateMultisampleRenderTarget(Xt),pe.updateRenderTargetMipmap(Xt),Re.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Ge=0,nn=nt.length;Ge<nn;Ge++){let sn=nt[Ge],{object:et,geometry:_t,material:gt,group:Yt}=sn;if(gt.side===Ve&&et.layers.test(ct.layers)){let Qt=gt.side;gt.side=Un,gt.needsUpdate=!0,ge(et,yt,ct,_t,gt,Yt),gt.side=Qt,gt.needsUpdate=!0,he=!0}}he===!0&&(pe.updateMultisampleRenderTarget(Xt),pe.updateRenderTargetMipmap(Xt))}T.setRenderTarget(Kt,ne,ve),T.setClearColor(lt,R),qe!==void 0&&(ct.viewport=qe),T.toneMapping=Ee}function te(N,nt,yt){let ct=nt.isScene===!0?nt.overrideMaterial:null;for(let mt=0,Xt=N.length;mt<Xt;mt++){let se=N[mt],{object:Kt,geometry:ne,group:ve}=se,Ee=se.material;Ee.allowOverride===!0&&ct!==null&&(Ee=ct),Kt.layers.test(yt.layers)&&ge(Kt,nt,yt,ne,Ee,ve)}}function ge(N,nt,yt,ct,mt,Xt){D!==null&&mt.isNodeMaterial&&D.setObject(N,mt),N.onBeforeRender(T,nt,yt,ct,mt,Xt),N.modelViewMatrix.multiplyMatrices(yt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),mt.onBeforeRender(T,nt,yt,ct,N,Xt),mt.transparent===!0&&mt.side===Ve&&mt.forceSinglePass===!1?(mt.side=Un,mt.needsUpdate=!0,T.renderBufferDirect(yt,nt,ct,mt,N,Xt),mt.side=Zi,mt.needsUpdate=!0,T.renderBufferDirect(yt,nt,ct,mt,N,Xt),mt.side=Ve):T.renderBufferDirect(yt,nt,ct,mt,N,Xt),N.onAfterRender(T,nt,yt,ct,mt,Xt)}function Pt(N){let nt=0;for(let yt of N)yt.texture!==null&&nt++;return nt}function rt(N,nt,yt){nt.isScene!==!0&&(nt=Ht);let ct=ae.get(N),mt=M.state.lights,Xt=M.state.shadowsArray,se=mt.state.version,Kt=Mt.getParameters(N,mt.state,Xt,nt,yt,M.state.lightProbeGridArray),ne=Mt.getProgramCacheKey(Kt),ve=ct.programs;ct.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?nt.environment:null,ct.fog=nt.fog;let Ee=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ct.envMap=W.get(N.envMap||ct.environment,Ee),ct.envMapRotation=ct.environment!==null&&N.envMap===null?nt.environmentRotation:N.envMapRotation,ve===void 0&&(N.addEventListener("dispose",Ce),ve=new Map,ct.programs=ve,ct.programVariants=new Map);let qe=ve.get(ne);if(qe!==void 0){if(ct.currentProgram===qe&&ct.lightsStateVersion===se)return Ne(N,Kt),qe}else Kt.uniforms=Mt.getUniforms(N),D!==null&&N.isNodeMaterial&&D.build(N,yt,Kt),N.onBeforeCompile(Kt,T),qe=Mt.acquireProgram(Kt,ne),ve.set(ne,qe),ct.uniforms=Kt.uniforms;let he=ct.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(he.clippingPlanes=Tt.uniform),Ne(N,Kt),ct.needsLights=Je(N),ct.lightsStateVersion=se,ct.needsLights&&(he.ambientLightColor.value=mt.state.ambient,he.sunLights.value=mt.state.sun,he.sunLightShadows.value=mt.state.sunShadow,he.directionalLights.value=mt.state.directional,he.directionalLightShadows.value=mt.state.directionalShadow,he.spotLights.value=mt.state.spot,he.spotLightShadows.value=mt.state.spotShadow,he.rectAreaLights.value=mt.state.rectArea,he.ltc_1.value=mt.state.rectAreaLTC1,he.ltc_2.value=mt.state.rectAreaLTC2,he.pointLights.value=mt.state.point,he.pointLightShadows.value=mt.state.pointShadow,he.hemisphereLights.value=mt.state.hemi,he.sunShadowMatrix.value=mt.state.sunShadowMatrix,he.sunShadowCascade.value=mt.state.sunShadowCascade,he.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,he.spotLightMatrix.value=mt.state.spotLightMatrix,he.spotLightMap.value=mt.state.spotLightMap,he.pointShadowMatrix.value=mt.state.pointShadowMatrix),ct.numLightProbeGrids=Pt(M.state.lightProbeGridArray),ct.currentProgram=qe,ct.uniformsList=null,qe}function oe(N,nt,yt,ct,mt){let Xt=ae.get(N),se=Xt.currentProgram.id+","+ct+","+mt,Kt=Xt.programVariants.get(se);return Kt===void 0?(Kt=rt(N,nt,yt),Xt.programVariants.set(se,Kt)):(Xt.currentProgram=Kt,Xt.uniformsList=null,Xt.outputColorSpace=ct,Xt.toneMapping=mt),Kt}function ee(N){if(N.uniformsList===null){let nt=N.currentProgram.getUniforms();N.uniformsList=Br.seqWithValue(nt.seq,N.uniforms)}return N.uniformsList}function Ne(N,nt){let yt=ae.get(N);yt.outputColorSpace=nt.outputColorSpace,yt.batching=nt.batching,yt.batchingColor=nt.batchingColor,yt.instancing=nt.instancing,yt.instancingColor=nt.instancingColor,yt.instancingMorph=nt.instancingMorph,yt.skinning=nt.skinning,yt.morphTargets=nt.morphTargets,yt.morphNormals=nt.morphNormals,yt.morphColors=nt.morphColors,yt.morphTargetsCount=nt.morphTargetsCount,yt.numClippingPlanes=nt.numClippingPlanes,yt.numIntersection=nt.numClipIntersection,yt.vertexAlphas=nt.vertexAlphas,yt.vertexTangents=nt.vertexTangents,yt.toneMapping=nt.toneMapping}function we(N,nt,yt,ct,mt){nt.isScene!==!0&&(nt=Ht),pe.resetTextureUnits();let Xt=nt.fog,se=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial?nt.environment:null,Kt=O===null?T.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ze.workingColorSpace,ne=ct.isMeshStandardMaterial||ct.isMeshLambertMaterial&&!ct.envMap||ct.isMeshPhongMaterial&&!ct.envMap,ve=W.get(ct.envMap||se,ne),Ee=ct.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,qe=!!yt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),he=!!yt.morphAttributes.position,Ge=!!yt.morphAttributes.normal,nn=!!yt.morphAttributes.color,sn=gi;ct.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(sn=T.toneMapping);let et=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,_t=et!==void 0?et.length:0,gt=ae.get(ct),Yt=M.state.lights;if(tt===!0&&(dt===!0||N!==G)){let Ue=N===G&&ct.id===V;Tt.setState(ct,N,Ue)}let Qt=!1,Ye=!1;ct.version===gt.__version?gt.needsLights&&gt.lightsStateVersion!==Yt.state.version||mt.isBatchedMesh&&gt.batching===!1||!mt.isBatchedMesh&&gt.batching===!0||mt.isBatchedMesh&&gt.batchingColor===!0&&mt._colorsTexture===null||mt.isBatchedMesh&&gt.batchingColor===!1&&mt._colorsTexture!==null||mt.isInstancedMesh&&gt.instancing===!1||!mt.isInstancedMesh&&gt.instancing===!0||mt.isSkinnedMesh&&gt.skinning===!1||!mt.isSkinnedMesh&&gt.skinning===!0||mt.isInstancedMesh&&gt.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&gt.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&gt.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&gt.instancingMorph===!1&&mt.morphTexture!==null||gt.envMap!==ve||ct.fog===!0&&gt.fog!==Xt||gt.numClippingPlanes!==void 0&&(gt.numClippingPlanes!==Tt.numPlanes||gt.numIntersection!==Tt.numIntersection)||gt.vertexAlphas!==Ee||gt.vertexTangents!==qe||gt.morphTargets!==he||gt.morphNormals!==Ge||gt.morphColors!==nn||gt.morphTargetsCount!==_t||gt.numLightProbeGrids!==Pt(M.state.lightProbeGridArray)?Qt=!0:(gt.outputColorSpace!==Kt||gt.toneMapping!==sn)&&(Ye=!0):(Qt=!0,gt.__version=ct.version);let He=gt.currentProgram;(Qt===!0||Ye===!0)&&(He=Ye===!0?oe(ct,nt,mt,Kt,sn):rt(ct,nt,mt),D&&ct.isNodeMaterial&&D.onUpdateProgram(ct,He,gt));let Gt=!1,Ft=!1,fe=!1,At=He.getUniforms(),ue=gt.uniforms;if(Zt.useProgram(He.program)&&(Gt=!0,Ft=!0,fe=!0),ct.id!==V&&(V=ct.id,Ft=!0),Gt||G!==N){Zt.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),At.setValue(Z,"projectionMatrix",N.projectionMatrix),At.setValue(Z,"viewMatrix",N.matrixWorldInverse);let ke=At.map.cameraPosition;ke!==void 0&&ke.setValue(Z,Ct.setFromMatrixPosition(N.matrixWorld)),Pe.logarithmicDepthBuffer&&At.setValue(Z,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&At.setValue(Z,"isOrthographic",N.isOrthographicCamera===!0),G!==N&&(G=N,Ft=!0,fe=!0)}if(gt.needsLights&&(Yt.state.sunShadowMap.length>0&&At.setValue(Z,"sunShadowMap",Yt.state.sunShadowMap,pe),Yt.state.directionalShadowMap.length>0&&At.setValue(Z,"directionalShadowMap",Yt.state.directionalShadowMap,pe),Yt.state.spotShadowMap.length>0&&At.setValue(Z,"spotShadowMap",Yt.state.spotShadowMap,pe),Yt.state.pointShadowMap.length>0&&At.setValue(Z,"pointShadowMap",Yt.state.pointShadowMap,pe)),mt.isSkinnedMesh){At.setOptional(Z,mt,"bindMatrix"),At.setOptional(Z,mt,"bindMatrixInverse");let Ue=mt.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),At.setValue(Z,"boneTexture",Ue.boneTexture,pe))}mt.isBatchedMesh&&(At.setOptional(Z,mt,"batchingTexture"),At.setValue(Z,"batchingTexture",mt._matricesTexture,pe),At.setOptional(Z,mt,"batchingIdTexture"),At.setValue(Z,"batchingIdTexture",mt._indirectTexture,pe),At.setOptional(Z,mt,"batchingColorTexture"),mt._colorsTexture!==null&&At.setValue(Z,"batchingColorTexture",mt._colorsTexture,pe));let _e=yt.morphAttributes;if((_e.position!==void 0||_e.normal!==void 0||_e.color!==void 0)&&H.update(mt,yt,He),(Ft||gt.receiveShadow!==mt.receiveShadow)&&(gt.receiveShadow=mt.receiveShadow,At.setValue(Z,"receiveShadow",mt.receiveShadow)),(ct.isMeshStandardMaterial||ct.isMeshLambertMaterial||ct.isMeshPhongMaterial)&&ct.envMap===null&&nt.environment!==null&&(ue.envMapIntensity.value=nt.environmentIntensity),ue.dfgLUT!==void 0&&(ue.dfgLUT.value=bv()),Ft){if(At.setValue(Z,"toneMappingExposure",T.toneMappingExposure),gt.needsLights&&me(ue,fe),Xt&&ct.fog===!0&&zt.refreshFogUniforms(ue,Xt),zt.refreshMaterialUniforms(ue,ct,C,I,M.state.transmissionRenderTarget[N.id]),gt.needsLights&&gt.numLightProbeGrids>0){let Ue=x,ke=0;for(let Ie of M.state.lightProbeGridArray)Ie.texture!==null&&(Ue.textures[ke]=Ie.texture,Ue.min[ke]=Ie.boundingBox.min,Ue.max[ke]=Ie.boundingBox.max,Ue.resolution[ke]=Ie.resolution,Ue.intensity[ke]=Ie.intensity,ke++);for(let Ie in Ue)Ue[Ie].length=ke;ue.probesSH.value=Ue.textures,ue.probesMin.value=Ue.min,ue.probesMax.value=Ue.max,ue.probesResolution.value=Ue.resolution,ue.probesIntensity.value=Ue.intensity}Br.upload(Z,ee(gt),ue,pe)}if(ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Br.upload(Z,ee(gt),ue,pe),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&At.setValue(Z,"center",mt.center),At.setValue(Z,"modelViewMatrix",mt.modelViewMatrix),At.setValue(Z,"normalMatrix",mt.normalMatrix),At.setValue(Z,"modelMatrix",mt.matrixWorld),ct.uniformsGroups!==void 0){let Ue=ct.uniformsGroups;for(let ke=0,Ie=Ue.length;ke<Ie;ke++){let je=Ue[ke];bt.update(je,He),bt.bind(je,He)}}return He}function me(N,nt){N.ambientLightColor.needsUpdate=nt,N.sunLights.needsUpdate=nt,N.sunLightShadows.needsUpdate=nt,N.directionalLights.needsUpdate=nt,N.directionalLightShadows.needsUpdate=nt,N.pointLights.needsUpdate=nt,N.pointLightShadows.needsUpdate=nt,N.spotLights.needsUpdate=nt,N.spotLightShadows.needsUpdate=nt,N.rectAreaLights.needsUpdate=nt,N.hemisphereLights.needsUpdate=nt}function Je(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return ut},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(N,nt,yt){let ct=ae.get(N);ct.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),ae.get(N.texture).__webglTexture=nt,ae.get(N.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:yt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,nt){let yt=ae.get(N);yt.__webglFramebuffer=nt,yt.__useDefaultFramebuffer=nt===void 0},this.setRenderTarget=function(N,nt=0,yt=0){O=N,ut=nt,A=yt;let ct=null,mt=!1,Xt=!1;if(N){let Kt=ae.get(N);if(Kt.__useDefaultFramebuffer!==void 0){Zt.bindFramebuffer(Z.FRAMEBUFFER,Kt.__webglFramebuffer),it.copy(N.viewport),wt.copy(N.scissor),Bt=N.scissorTest,Zt.viewport(it),Zt.scissor(wt),Zt.setScissorTest(Bt),V=-1;return}else if(Kt.__webglFramebuffer===void 0)pe.setupRenderTarget(N);else if(Kt.__hasExternalTextures)pe.rebindTextures(N,ae.get(N.texture).__webglTexture,ae.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Ee=N.depthTexture;if(Kt.__boundDepthTexture!==Ee){if(Ee!==null&&ae.has(Ee)&&(N.width!==Ee.image.width||N.height!==Ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(N)}}let ne=N.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Xt=!0);let ve=ae.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ve[nt])?ct=ve[nt][yt]:ct=ve[nt],mt=!0):N.samples>0&&pe.useMultisampledRTT(N)===!1?ct=ae.get(N).__webglMultisampledFramebuffer:Array.isArray(ve)?ct=ve[yt]:ct=ve,it.copy(N.viewport),wt.copy(N.scissor),Bt=N.scissorTest}else it.copy(X).multiplyScalar(C).round(),wt.copy($).multiplyScalar(C).round(),Bt=Y;if(yt!==0&&(ct=B),Zt.bindFramebuffer(Z.FRAMEBUFFER,ct)&&Zt.drawBuffers(N,ct),Zt.viewport(it),Zt.scissor(wt),Zt.setScissorTest(Bt),mt){let Kt=ae.get(N.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Kt.__webglTexture,yt)}else if(Xt){let Kt=nt;for(let ne=0;ne<N.textures.length;ne++){let ve=ae.get(N.textures[ne]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+ne,ve.__webglTexture,yt,Kt)}}else if(N!==null&&yt!==0){let Kt=ae.get(N.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Kt.__webglTexture,yt)}V=-1};function Qe(N){let nt=ae.get(N);return(nt.__readFormat!==N.format||nt.__readType!==N.type)&&(nt.__readFormat=N.format,nt.__readType=N.type,nt.__formatReadable=Pe.textureFormatReadable(N.format),nt.__typeReadable=Pe.textureTypeReadable(N.type)),nt}this.readRenderTargetPixels=function(N,nt,yt,ct,mt,Xt,se,Kt=0){if(!(N&&N.isWebGLRenderTarget)){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ne=ae.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&se!==void 0&&(ne=ne[se]),Array.isArray(ne)&&(ne=ne[0]),ne){let ve=Zt.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Zt.bindFramebuffer(Z.READ_FRAMEBUFFER,ne);try{let Ee=N.textures[Kt],qe=Ee.format,he=Ee.type;N.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Kt);let Ge=Qe(Ee);if(Ge.__formatReadable===!1){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=N.width-ct&&yt>=0&&yt<=N.height-mt&&Z.readPixels(nt,yt,ct,mt,Vt.convert(qe),Vt.convert(he),Xt)}finally{Zt.bindFramebuffer(Z.READ_FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(N,nt,yt,ct,mt,Xt,se,Kt=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ne=ae.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&se!==void 0&&(ne=ne[se]),Array.isArray(ne)&&(ne=ne[0]),ne)if(nt>=0&&nt<=N.width-ct&&yt>=0&&yt<=N.height-mt){let ve=Zt.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Zt.bindFramebuffer(Z.READ_FRAMEBUFFER,ne);let Ee=N.textures[Kt],qe=Ee.format,he=Ee.type;N.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Kt);let Ge=Qe(Ee);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,nn),Z.bufferData(Z.PIXEL_PACK_BUFFER,Xt.byteLength,Z.STREAM_READ),Z.readPixels(nt,yt,ct,mt,Vt.convert(qe),Vt.convert(he),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Zt.bindFramebuffer(Z.READ_FRAMEBUFFER,ve);let sn=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await dd(Z,sn,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,nn),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Xt),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(nn),Z.deleteSync(sn),Xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,nt=null,yt=0){let ct=Math.pow(2,-yt),mt=Math.floor(N.image.width*ct),Xt=Math.floor(N.image.height*ct),se=nt!==null?nt.x:0,Kt=nt!==null?nt.y:0;pe.setTexture2D(N,0),Zt.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,yt,0,0,se,Kt,mt,Xt),Zt.unbindTexture()},this.copyTextureToTexture=function(N,nt,yt=null,ct=null,mt=0,Xt=0){let se,Kt,ne,ve,Ee,qe,he,Ge,nn,sn=N.isCompressedTexture?N.mipmaps[Xt]:N.image;if(yt!==null)se=yt.max.x-yt.min.x,Kt=yt.max.y-yt.min.y,ne=yt.isBox3?yt.max.z-yt.min.z:1,ve=yt.min.x,Ee=yt.min.y,qe=yt.isBox3?yt.min.z:0;else{let At=Math.pow(2,-mt);se=Math.floor(N.width*At),Kt=Math.floor(N.height*At),N.isDataArrayTexture?ne=sn.depth:N.isData3DTexture?ne=Math.floor(sn.depth*At):ne=1,ve=0,Ee=0,qe=0}ct!==null?(he=ct.x,Ge=ct.y,nn=ct.z):(he=0,Ge=0,nn=0);let et=Vt.convert(nt.format),_t=Vt.convert(nt.type),gt;nt.isData3DTexture?(pe.setTexture3D(nt,0),gt=Z.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(pe.setTexture2DArray(nt,0),gt=Z.TEXTURE_2D_ARRAY):(pe.setTexture2D(nt,0),gt=Z.TEXTURE_2D),Zt.activeTexture(Z.TEXTURE0),Zt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,nt.flipY),Zt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),Zt.pixelStorei(Z.UNPACK_ALIGNMENT,nt.unpackAlignment);let Yt=Zt.getParameter(Z.UNPACK_ROW_LENGTH),Qt=Zt.getParameter(Z.UNPACK_IMAGE_HEIGHT),Ye=Zt.getParameter(Z.UNPACK_SKIP_PIXELS),He=Zt.getParameter(Z.UNPACK_SKIP_ROWS),Gt=Zt.getParameter(Z.UNPACK_SKIP_IMAGES);Zt.pixelStorei(Z.UNPACK_ROW_LENGTH,sn.width),Zt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,sn.height),Zt.pixelStorei(Z.UNPACK_SKIP_PIXELS,ve),Zt.pixelStorei(Z.UNPACK_SKIP_ROWS,Ee),Zt.pixelStorei(Z.UNPACK_SKIP_IMAGES,qe);let Ft=N.isDataArrayTexture||N.isData3DTexture,fe=nt.isDataArrayTexture||nt.isData3DTexture;if(N.isDepthTexture){let At=ae.get(N),ue=ae.get(nt),_e=ae.get(At.__renderTarget),Ue=ae.get(ue.__renderTarget);Zt.bindFramebuffer(Z.READ_FRAMEBUFFER,_e.__webglFramebuffer),Zt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let ke=0;ke<ne;ke++)Ft&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ae.get(N).__webglTexture,mt,qe+ke),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ae.get(nt).__webglTexture,Xt,nn+ke)),Z.blitFramebuffer(ve,Ee,ve+se,Ee+Kt,he,Ge,he+se,Ge+Kt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Zt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(mt!==0||N.isRenderTargetTexture||ae.has(N)){let At=ae.get(N),ue=ae.get(nt);Zt.bindFramebuffer(Z.READ_FRAMEBUFFER,q),Zt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,K);for(let _e=0;_e<ne;_e++)Ft?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,At.__webglTexture,mt,qe+_e):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,At.__webglTexture,mt),fe?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ue.__webglTexture,Xt,nn+_e):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ue.__webglTexture,Xt),mt!==0?Z.blitFramebuffer(ve,Ee,ve+se,Ee+Kt,he,Ge,he+se,Ge+Kt,Z.COLOR_BUFFER_BIT,Z.NEAREST):fe?Z.copyTexSubImage3D(gt,Xt,he,Ge,nn+_e,ve,Ee,se,Kt):Z.copyTexSubImage2D(gt,Xt,he,Ge,ve,Ee,se,Kt);Zt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else fe?N.isDataTexture||N.isData3DTexture?Z.texSubImage3D(gt,Xt,he,Ge,nn,se,Kt,ne,et,_t,sn.data):nt.isCompressedArrayTexture?Z.compressedTexSubImage3D(gt,Xt,he,Ge,nn,sn.width,sn.height,ne,et,sn.data):Z.texSubImage3D(gt,Xt,he,Ge,nn,se,Kt,ne,et,_t,sn):N.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Xt,he,Ge,se,Kt,et,_t,sn.data):N.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Xt,he,Ge,sn.width,sn.height,et,sn.data):Z.texSubImage2D(Z.TEXTURE_2D,Xt,he,Ge,se,Kt,et,_t,sn);Zt.pixelStorei(Z.UNPACK_ROW_LENGTH,Yt),Zt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Qt),Zt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ye),Zt.pixelStorei(Z.UNPACK_SKIP_ROWS,He),Zt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Gt),Xt===0&&nt.generateMipmaps===!0&&nt.mipmapsAutoUpdate===!0&&Z.generateMipmap(gt),Zt.unbindTexture()},this.initRenderTarget=function(N){ae.get(N).__webglFramebuffer===void 0&&pe.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?pe.setTextureCube(N,0):N.isData3DTexture?pe.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?pe.setTexture2DArray(N,0):pe.setTexture2D(N,0),Zt.unbindTexture()},this.resetState=function(){ut=0,A=0,O=null,Zt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ze._getUnpackColorSpace()}};var Kd=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;ze.common+=`
`+Kd;ze.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var j=(i=0,t=0,e=0)=>new vt(i,t,e),St=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),$t=(i,t,e)=>i+(t-i)*e,F=(i=0,t=1)=>i+Math.random()*(t-i),tn=(i,t)=>1-Math.exp(-i*t),an=/OculusBrowser|Quest|Pico/i.test(navigator.userAgent),on=!an&&matchMedia("(pointer: coarse)").matches,Vr=!an&&!on,Mv={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},Qd={},Ns=async i=>{for(let t=0;;t++){let e=new AbortController,n=setTimeout(()=>e.abort(),8e3);try{let s=await fetch("assets/"+i,{signal:e.signal});if(!s.ok)throw Error(i);let r=s.body.getReader(),a=[];for(;;){let{done:l,value:u}=await r.read();if(l)break;a.push(u),clearTimeout(n),n=setTimeout(()=>e.abort(),8e3)}return new Response(new Blob(a))}catch{if(t>2)throw Error(i);await new Promise(r=>setTimeout(r,400+900*t))}finally{clearTimeout(n)}}},Xl=async(i="shapes.bin")=>{let t=await Ns(i),e=await new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new DataView(e).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,n))),r=4+n+(4-n%4)%4;for(let a in s)Qd[a]={...s[a],buf:e,start:r}},Ga=(i,t)=>{let e=Qd[i],n=e[t];return new Mv[n[0]](e.buf,e.start+n[1],n[2])},Ci=(i,t)=>{let e=t?new wn:new Xe;return e.setAttribute("position",new dn(Ga(i,"pos"),3)),e.setAttribute("nor",new dn(Ga(i,"nor"),4,!0)),e.setAttribute("mat",new dn(Ga(i,"mat"),4,!0)),e.setAttribute("uv",new dn(Ga(i,"uv"),2)),e.setIndex(new dn(Ga(i,"idx"),1)),e},Hn=async(i,{srgb:t=!0,repeat:e=!1,size:n=0,aniso:s=8}={})=>{let r=await(await Ns(i)).blob(),a={colorSpaceConversion:"none",premultiplyAlpha:"none"};n&&Object.assign(a,{resizeWidth:n[0]||n,resizeHeight:n[1]||n,resizeQuality:"high"});let l=new On(await createImageBitmap(r,a));return l.flipY=!1,t&&(l.colorSpace=Tn),e&&(l.wrapS=l.wrapT=Cr),l.anisotropy=s,l.needsUpdate=!0,l},Wa=(()=>{try{return localStorage.getItem("air-eve")==="1"}catch{return!1}})(),Sv=[["const vec3 SC=vec3(3.5,3.12,2.55), HZ=vec3(.50,.62,.76), ZN=vec3(.075,.175,.42);","const vec3 SC=vec3(4.2,2.25,1.02), HZ=vec3(.66,.47,.42), ZN=vec3(.085,.135,.31);"],["vec3(.62,.42,.20)*(pow(s,5.)*.45","vec3(1.25,.52,.13)*(pow(s,4.)*.75"],["vec3(.17,.19,.13),vec3(.36,.47,.66)","vec3(.19,.155,.12),vec3(.34,.34,.50)"],["vec3(1.95,1.76,1.46)","vec3(1.95,1.22,.72)"],["vec3(1.95,1.76,1.40)","vec3(2.05,1.22,.66)"],["vec3(.34,.42,.58)","vec3(.34,.33,.46)"],["vec3(.34,.42,.50)","vec3(.34,.33,.42)"],["vec3(1.62,1.46,1.24)","vec3(2.0,1.05,.52)"],["vec3(.30,.38,.52)","vec3(.33,.30,.43)"],["vec3(1.05,1.05,1.06)+vec3(.5,.35,.2)","vec3(1.05,.66,.52)+vec3(1.1,.42,.1)"],["vec3(.86,.89,.93)","vec3(.80,.66,.60)"],["vec3(1.,.9,.72)","vec3(1.,.62,.28)"]],Jd=i=>{if(Wa)for(let[t,e]of Sv)i=i.replaceAll(t,e);return i},ps=(Wa?j(-.66,.2,.47):j(-.5,.52,.36)).normalize(),xi={uSun:{value:ps},uO:{value:j()},uT:{value:0},uWhite:{value:0},uGlow:{value:new Be(0,0,0)}},wv=`uniform vec3 uSun,uO,uGlow; uniform float uT,uWhite;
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
`,Ae=(i,t,e,n={})=>new Sn({side:n.side??Zi,transparent:!!n.blend,depthWrite:n.write??!n.blend,depthTest:n.test??!0,blending:n.blend||An,...n.blend===Rn?{blendSrc:Ca,blendDst:kr,blendSrcAlpha:Ca,blendDstAlpha:kr}:{},uniforms:{...xi,...n.u},vertexShader:Jd(`uniform vec3 uO; uniform float uT; varying vec3 vP; ${i} ${n.vdef||""} void main(){ ${t} gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); ${n.vend||""} }`),fragmentShader:Jd(`${n.prec||""}${wv} varying vec3 vP; ${i}
#include <common>
${n.def||""}
void main(){ vec3 c=vec3(0.); float al=1.; ${e} gl_FragColor=vec4(c,al);
${n.data?"":"#include <colorspace_fragment>"}
${n.end||""} }`)}),Pi=(i,t)=>{let e=new wn,n=new gn(1,1),s={g:e};e.index=n.index,e.setAttribute("position",n.attributes.position);for(let[r,a]of Object.entries(t))s[r]=new un(new Float32Array(i*a),a),s[r].setUsage(Fn),e.setAttribute(r,s[r]);return e.instanceCount=0,s},ms="gl_FragColor.rgb*=gl_FragColor.a;";var gs=j(3226,8,3533),Ev=1500;async function jd(i,t,e){let n=await(await Ns("land.bin")).arrayBuffer(),s=new Int16Array(n,0,257*257),r=new Int16Array(n,257*257*2,16641),a=24576,l=98304;t();let u=(z,I,C,k,J)=>{let X=St((k/C+.5)*(I-1),0,I-1.001),$=St((J/C+.5)*(I-1),0,I-1.001),Y=Math.floor(X),pt=Math.floor($),Q=X-Y,tt=$-pt,dt=pt*I+Y;return((z[dt]*(1-Q)+z[dt+1]*Q)*(1-tt)+(z[dt+I]*(1-Q)+z[dt+I+1]*Q)*tt)/10},h=(z,I)=>Math.abs(z)<a/2&&Math.abs(I)<a/2?u(s,257,a,z,I):u(r,129,l,z,I),f=new re(new Ea(1,48,32),Ae("","vP=position*100.;","vec3 d=normalize(vP); c=sky(d); float s=dot(d,uSun); c+=vec3(1.,.9,.72)*(smoothstep(.99955,.9998,s)*26.+pow(max(s,0.),900.)*2.2+pow(max(s,0.),120.)*.35); if(d.y>.02){ vec2 q=d.xz/(d.y+.16); float n=ns(vec3(q*vec2(1.1,3.2)+vec2(4.,1.),1.))*.55+ns(vec3(q*vec2(2.7,8.)+7.,4.))*.3+ns(vec3(q*vec2(6.,19.)+3.,2.))*.15; float w=smoothstep(.52,.86,n+.16*ns(vec3(q*.55,9.)))*smoothstep(.03,.3,d.y)*.42; c=mix(c,vec3(1.05,1.05,1.06)+vec3(.5,.35,.2)*pow(max(s,0.),6.),w); } c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:Un,write:!1,data:!Vr||e.lightSky,vend:"gl_Position.z=gl_Position.w*.99999;"}));if(f.renderOrder=-4,f.frustumCulled=!1,i.add(f),!Vr||e.lightSky){let z=new nr(1024,{type:si}),I=new Ti,C=new Ps(1,1e3,z),k=f.material;I.add(f),C.update(e,I),i.add(f),k.dispose(),f.material=Ae("","vP=position*100.;","vec3 d=normalize(vP); c=textureCube(uC,d).rgb; float s=dot(d,uSun); c+=vec3(1.,.9,.72)*smoothstep(.99955,.9998,s)*26.; c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:Un,write:!1,vend:"gl_Position.z=gl_Position.w*.99999;",def:"uniform samplerCube uC;",u:{uC:{value:z.texture}}})}let c=(()=>{let z=77;return()=>(z=z*16807%2147483647)/2147483647})(),o=[],m=(z,I,C,k)=>{let J=Ev+(c()-.5)*180;for(let X=0;X<k;X++){let $=c()*6.28,Y=X?C*(.35+.5*c()):0,pt=C*(X?.62+.5*c():1.15);o.push({x:z+Math.cos($)*Y,z:I+Math.sin($)*Y,y:J+pt*.23,s:pt,id:Math.floor(c()*8),m:c()<.5?-1:1})}},d=an||on?52:84;for(let z=0;z<d;z++){let I=c(),C=$t(-10500,5200,I)+(c()-.5)*13e3,k=$t(-11200,5600,I)+(c()-.5)*13e3,J=Math.abs((C+9200)*.7-(k+9900)*.62);m(C,k,420+c()*780*(J<700?.55:1),an?2+Math.floor(c()*2):3+Math.floor(c()*3))}for(let z=0;z<(Vr?130:70);z++){let I=c()*6.28,C=15e3+c()*26e3;m(Math.cos(I)*C-2e3,Math.sin(I)*C-2e3,1100+c()*2100,1+(c()<.4))}let b=36e3,v=document.createElement("canvas");v.width=v.height=1024;let p=v.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,1024,1024);for(let z of o){let I=(z.y-60)/ps.y,C=((z.x-ps.x*I)/b+.5)*1024,k=((z.z-ps.z*I)/b+.5)*1024,J=z.s*.4/b*1024,X=p.createRadialGradient(C,k,J*.25,C,k,J);X.addColorStop(0,"rgba(0,0,0,.62)"),X.addColorStop(.7,"rgba(0,0,0,.38)"),X.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=X,p.fillRect(C-J,k-J,J*2,J*2)}let y=new Xi(v);y.flipY=!1;let S=an||on,x=(z,I)=>Hn("land_"+z+".webp",{size:I,aniso:S?4:12}).then(C=>(t(),C)),[_,M,g,w,P,T]=await Promise.all([x("nw",on?2048:0),x("se",on?2048:0),x("ne",0),x("sw",S?2048:0),x("far",S?1024:0),x("mid",S?2048:0)]),U=`vec3 w=vP+uO; vec3 t=texture2D(uA,vU).rgb; float d=length(vP); float n1=ns(vec3(w.xz*.09,1.)), n2=ns(vec3(w.xz*.41,3.)); float k=1.-smoothstep(400.,3200.,d); t*=1.+k*((n1-.5)*.34+(n2-.5)*.42); float sh=mix(1.,texture2D(uS,w.xz/${b}.+.5).r,step(abs(w.x),${b/2}.)*step(abs(w.z),${b/2}.)); float l=dot(t,vec3(.3,.5,.2)); float water=smoothstep(.0,.03,t.b-t.r*1.1)*smoothstep(.14,.05,l)*uW*.16; { float fo=smoothstep(.0,.03,t.b-t.r*1.05)*smoothstep(.17,.07,l); t=mix(t,vec3(l)*vec3(.62,1.08,.50),fo*.75); } vec3 r=reflect(normalize(vP),vec3(0.,1.,0.)); c=t*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*1.08; c=mix(c,vec3(.02,.05,.07)+sky(r)*(.12+.88*pow(1.-max(r.y,0.),5.))+vec3(5.,4.3,3.2)*pow(max(dot(r,uSun),0.),260.)*sh,water*.8); c=air(c,vP);`,D=[],B=(z,I,C,k,J,X,$,Y=1)=>{let pt=[],Q=[],tt=[];for(let Ct=0;Ct<=J;Ct++)for(let Lt=0;Lt<=J;Lt++){let Ht=I+Lt/J*k,Nt=C+Ct/J*k;pt.push(Ht,X(Ht,Nt),Nt),Q.push(Lt/J,Ct/J)}for(let Ct=0;Ct<J;Ct++)for(let Lt=0;Lt<J;Lt++){let Ht=I+(Lt+.5)/J*k,Nt=C+(Ct+.5)/J*k;if($&&Math.abs(Ht)<$&&Math.abs(Nt)<$)continue;let Ot=Ct*(J+1)+Lt;tt.push(Ot,Ot+J+1,Ot+1,Ot+1,Ot+J+1,Ot+J+2)}let dt=new Xe;dt.setAttribute("position",new xe(pt,3)),dt.setAttribute("uv",new xe(Q,2)),dt.setIndex(tt);let ft=new re(dt,Ae("varying vec2 vU;","vP=position-uO; vU=uv;",U,{def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:z},uS:{value:y},uW:{value:Y}},vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*1.1,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}));return ft.frustumCulled=!1,ft.renderOrder=-5,ft.box=[j(I+k/2,60,C+k/2),k*.72],i.add(ft),D.push(ft),ft},q=a/2,K=S?48:96,ut=[B(_,-q,-q,q,K,h),B(g,0,-q,q,K,h),B(w,-q,0,q,K,h),B(M,0,0,q,K,h),B(T,-a,-a,a*2,64,(z,I)=>h(z,I)-(Math.abs(z)<=q+10&&Math.abs(I)<=q+10?4:0),q,0),B(P,-l/2,-l/2,l,64,(z,I)=>h(z,I)-(Math.abs(z)<=a+10&&Math.abs(I)<=a+10?9:0),a,0)],[A,O]=await Promise.all([Hn("clouds_a.webp",{srgb:!1}),Hn("clouds_b.webp",{srgb:!1})]);t();let V=Pi(o.length,{iP:4,iD:2}),G=new re(V.g,Ae("varying vec2 vU,vS; varying vec3 vL; varying float vA;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); vP=q+(r*position.x+o*position.y)*iP.w; vec2 u=position.xy*vec2(iD.y,-1.)*.985+.5; vU=(vec2(mod(iD.x,4.),floor(iD.x/4.))+u)/vec2(4.,2.); vL=vec3(dot(uSun,r)*iD.y,dot(uSun,o),dot(uSun,f)); float d=length(q); vA=smoothstep(iP.w*.10,iP.w*.55,d);","vec4 a=texture2D(uA,vU); al=a.a*vA; if(al<.006) discard; vec3 b=texture2D(uB,vU).rgb; vec3 w=vL*vL; float s=w.x*(vL.x>0.?a.r:a.g)+w.y*(vL.y>0.?a.b:b.r)+w.z*(vL.z>0.?b.g:b.b); vec3 d=normalize(vP); float fw=pow(max(dot(d,uSun),0.),6.); c=vec3(1.62,1.46,1.24)*s*(1.+fw*.8*(1.-a.a))+vec3(.30,.38,.52)*(a.b*.75+.25)+vec3(.13,.14,.11)*b.r; c=air(c,vP);",{blend:Rn,vdef:"attribute vec4 iP; attribute vec2 iD; uniform vec3 uSun;",def:"uniform sampler2D uA,uB;",u:{uA:{value:A},uB:{value:O}},end:ms}));G.frustumCulled=!1,G.renderOrder=2,i.add(G);let it=0,wt=new hs,Bt=new Me,lt=new Ts,R={lands:D,h,C:o,skin:U,shade:y,photo2(){let J=Object.assign(document.createElement("canvas"),{width:720,height:720}),X=J.getContext("2d"),$=(dt,ft)=>[(dt- -6200)/10600*720,(ft-700)/10600*720],Y=q/10600*720;for(let[dt,ft,Ct]of[[w,-q,0],[M,0,0]])X.drawImage(dt.image,...$(ft,Ct),Y+1,Y+1);X.globalCompositeOperation="saturation",X.fillStyle="#777",X.globalAlpha=.75,X.fillRect(0,0,720,720),X.globalAlpha=.55,X.globalCompositeOperation="soft-light",X.fillStyle="#ffe9b8",X.fillRect(0,0,720,720),X.globalAlpha=.26,X.globalCompositeOperation="screen",X.fillStyle="#e8d6a8",X.fillRect(0,0,720,720),X.globalAlpha=1,X.globalCompositeOperation="source-over";let pt=[[-3700,6190],[-3157,6096],[-2550,6319],[1160,6266],[2172,5461],[2870,4895]].map(dt=>$(...dt));X.strokeStyle="#c3240f",X.lineWidth=9,X.lineCap="round",X.setLineDash([24,17]),X.beginPath(),pt.forEach((dt,ft)=>ft?X.lineTo(...dt):X.moveTo(...dt)),X.stroke(),X.setLineDash([]);let Q=pt[0],tt=pt[5];X.lineWidth=10,X.beginPath(),X.ellipse(tt[0]+14,tt[1]-12,40,36,.3,.2,6.6),X.stroke(),X.fillStyle="#c3240f";for(let dt=0;dt<4;dt++)X.fillRect(Q[0]-26-dt*36,Q[1]-15-(dt===0?8:0),30,30+(dt===0?8:0));return{c:J,a:[Q[0]-20,Q[1]],b:tt,N:720}},share:1,clouds:G,photo3(){let I=Object.assign(document.createElement("canvas"),{width:720,height:720}),C=I.getContext("2d"),k=-3650,J=5375,X=2800,$=q/X*720;C.drawImage(w.image,(-q-k)/X*720,-J/X*720,$,$),C.globalCompositeOperation="soft-light",C.globalAlpha=.5,C.fillStyle="#ffe9b8",C.fillRect(0,0,720,720),C.globalCompositeOperation="source-over",C.globalAlpha=1;let Y=720/2,pt=720/2,Q=720/X;C.fillStyle="#b9b2a0",C.fillRect(Y-292*Q,pt-172*Q,584*Q,344*Q),C.fillStyle="#4b463d";for(let[tt,dt,ft,Ct]of[[-170,48,62,27],[-170,-30,62,27],[-48,48,42,24],[-48,-30,42,24],[50,40,23,24],[42,-42,31,11],[122,62,11,31]])C.fillRect(Y+(tt-ft)*Q,pt+(dt-Ct)*Q,ft*2*Q,Ct*2*Q);for(let[tt,dt,ft]of[[212,88,28],[212,18,28],[148,-48,13],[184,-48,13],[148,-86,13],[184,-86,13]])C.beginPath(),C.arc(Y+tt*Q,pt+dt*Q,ft*Q,0,7),C.fill();return C.strokeStyle="#c3240f",C.lineWidth=10,C.beginPath(),C.ellipse(Y,pt,112,84,.1,.2,6.6),C.stroke(),{c:I,a:[Y,pt],b:[Y,pt],N:720}},photo4(){let I=Object.assign(document.createElement("canvas"),{width:720,height:720}),C=I.getContext("2d"),k=C.createLinearGradient(0,0,0,720);k.addColorStop(0,"#7d9a97"),k.addColorStop(1,"#4e6f78"),C.fillStyle=k,C.fillRect(0,0,720,720),C.strokeStyle="rgba(230,240,235,.16)",C.lineWidth=2;for(let Y=0;Y<150;Y++){let pt=Math.random()*720,Q=190+Math.random()*530;C.beginPath(),C.moveTo(pt,Q),C.quadraticCurveTo(pt+14,Q-5,pt+30,Q),C.stroke()}let J=Y=>{C.beginPath(),C.moveTo(0,0),C.lineTo(0,150+Y);for(let pt=0;pt<=720;pt+=24)C.lineTo(pt,150+Y+Math.sin(pt*.013)*26+Math.sin(pt*.041)*7);C.lineTo(720,0),C.closePath()};C.fillStyle="#e2d3a4",J(20),C.fill(),C.save(),J(0),C.clip(),C.drawImage(_.image,900,900,1500,460,0,0,720,221),C.restore();let X=[430,600],$=[340,190];C.strokeStyle=C.fillStyle="#c3240f",C.lineWidth=9,C.lineCap="round",C.setLineDash([24,18]),C.beginPath(),C.moveTo(X[0]-8,X[1]-60),C.lineTo($[0]+8,$[1]+40),C.stroke(),C.setLineDash([]);for(let[Y,pt]of[[0,0],[-60,28],[60,30],[-26,56],[32,62]])C.beginPath(),C.moveTo(X[0]+Y,X[1]+pt-34),C.lineTo(X[0]+Y+11,X[1]+pt-12),C.lineTo(X[0]+Y+9,X[1]+pt+16),C.lineTo(X[0]+Y-9,X[1]+pt+16),C.lineTo(X[0]+Y-11,X[1]+pt-12),C.fill();return C.beginPath(),C.ellipse($[0],$[1]-8,88,38,0,.2,6.6),C.stroke(),{c:I,a:X,b:$,N:720}},photo(){let J=Object.assign(document.createElement("canvas"),{width:720,height:720}),X=J.getContext("2d"),$=(tt,dt)=>[(tt- -11200)/17200*720,(dt- -11600)/17200*720],Y=q/17200*720;for(let[tt,dt,ft]of[[_,-q,-q],[g,0,-q],[w,-q,0],[M,0,0]])X.drawImage(tt.image,...$(dt,ft),Y+1,Y+1);X.globalCompositeOperation="saturation",X.fillStyle="#777",X.globalAlpha=.75,X.fillRect(0,0,720,720),X.globalAlpha=.55,X.globalCompositeOperation="soft-light",X.fillStyle="#ffe9b8",X.fillRect(0,0,720,720),X.globalAlpha=.26,X.globalCompositeOperation="screen",X.fillStyle="#e8d6a8",X.fillRect(0,0,720,720),X.globalAlpha=1,X.globalCompositeOperation="source-over";let pt=$(-9200,-9900),Q=$(gs.x,gs.z);return X.strokeStyle="#c3240f",X.lineWidth=9,X.lineCap="round",X.setLineDash([26,20]),X.beginPath(),X.moveTo(...pt),X.lineTo(Q[0]-40,Q[1]-43),X.stroke(),X.setLineDash([]),X.lineWidth=10,X.beginPath(),X.ellipse(Q[0],Q[1],50,44,.3,.2,6.6),X.stroke(),X.save(),X.translate(pt[0]+30,pt[1]+32),X.rotate(Math.atan2(Q[1]-pt[1],Q[0]-pt[0])),X.fillStyle="#c3240f",X.fillRect(-9,-48,18,96),X.fillRect(-44,-8,84,16),X.fillRect(-46,-20,13,40),X.restore(),{c:J,a:pt,b:Q,N:720}},inside(z){let I=0;for(let C of o){let k=z.x-C.x,J=z.z-C.z,X=C.s*.33;if(Math.abs(k)>X||Math.abs(J)>X)continue;let $=(z.y-C.y+C.s*.02)*1.35,Y=Math.hypot(k,$,J)/X;Y<1&&(I=Math.max(I,Math.min(1,(1-Y)*2.6)))}return I},update(z,I,C){Bt.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),wt.setFromProjectionMatrix(Bt);for(let J of ut)lt.center.copy(J.box[0]).sub(I),lt.radius=J.box[1],J.visible=R.noland?!1:C.isXR?!0:wt.intersectsSphere(lt);if(f.position.set(0,0,0),it-- >0)return;it=6;for(let J of o)J.d=(J.x-I.x)**2+(J.y-I.y)**2+(J.z-I.z)**2;o.sort((J,X)=>X.d-J.d);let k=0;for(let J of o)R.share<1&&(J.id*37+Math.round(J.s))%100>R.share*100||(V.iP.setXYZW(k,J.x,J.y,J.z,J.s),V.iD.setXY(k++,J.id,J.m));V.g.instanceCount=k,V.iP.needsUpdate=V.iD.needsUpdate=!0}};return R}var be={loco:{car:!0,name:"\u05D4\u05E7\u05D8\u05E8",len:28.4,span:15,mid:[0,3,-3],hits:[[0,2.9,-4.4,1.6,2,9.3,"body"],[0,2.4,9.3,1.75,2,4.7,"body"]]},box:{car:!0,len:13,span:7,mid:[0,2.7,0],hits:[[0,2.5,0,1.75,2.2,6.1,"body"]]},fuel:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.7,0,1.6,2,6.1,"body"]]},flat:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.5,0,1.9,2,6.1,"body"]]},flak:{car:!0,len:13,span:7,mid:[0,3,0],hits:[[0,2.5,0,1.8,2.2,6.1,"body"]]},jeep:{car:!0,len:5.2,span:3,mid:[0,1.2,0],hits:[[0,1.1,0,1.2,1.2,2.6,"body"]]},truck:{car:!0,len:9.4,span:5,mid:[0,1.9,0],hits:[[0,2,0,1.6,2.1,4.7,"body"]]},half:{car:!0,len:8.2,span:4.5,mid:[0,1.5,0],hits:[[0,1.5,0,1.6,1.6,4.1,"body"]]},scout:{car:!0,len:6.6,span:4,mid:[0,1.5,0],hits:[[0,1.4,0,1.5,1.5,3.3,"body"]]},panz:{car:!0,len:8,span:5,mid:[0,1.6,0],hits:[[0,1.5,0,1.9,1.6,3.9,"body"]]},post:{car:!0,len:4,span:3,mid:[0,1.4,0],hits:[[0,1.5,0,1.6,1.6,2,"body"]]},p51:{props:[[0,-.2,-2.91,1.42]],eye:[0,.52,.7],name:"\u05DE\u05D5\u05E1\u05D8\u05E0\u05D2 P-51",max:190,roll:1.75,turn:.92,hull:100,rockets:6,guns:[[-2.45,-.95,-1.2],[-2.2,-.95,-1.2],[2.2,-.95,-1.2],[2.45,-.95,-1.2]],note:"\u05D4\u05DE\u05D4\u05D9\u05E8 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#16181a"},spit:{props:[[0,2.03,-4.33,1.55]],eye:[0,2.72,.02],name:"\u05E1\u05E4\u05D9\u05D8\u05E4\u05D9\u05D9\u05E8",max:172,roll:2.25,turn:1.12,hull:85,rockets:4,guns:[[-2.1,-.95,-2.2],[2.1,-.95,-2.2],[-3.1,-.9,-1.4],[3.1,-.9,-1.4]],note:"\u05D4\u05D6\u05E8\u05D9\u05D6 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#1a1613"},f6f:{props:[[0,2.43,-3.68,1.98]],eye:[0,3.6,.16],name:"\u05D4\u05DC\u05E7\u05D8 F6F",max:160,roll:1.5,turn:.86,hull:150,rockets:8,guns:[[-2.6,-1.35,-1.4],[-2.3,-1.35,-1.4],[2.3,-1.35,-1.4],[2.6,-1.35,-1.4]],note:"\u05D4\u05D7\u05D6\u05E7 \u05D1\u05D9\u05D5\u05EA\u05E8, 8 \u05E8\u05E7\u05D8\u05D5\u05EA",blade:"#121314"},fw:{props:[[0,.19,-2.55,1.65]],eng:[[0,.2,-2]],span:5.25,len:[-2.6,5],hits:[[0,.35,.9,.75,.85,3.6,"body"],[0,-.1,-.2,5.1,.4,1.1,"wing"]],mid:[0,.2,.5],hp:28},bf:{props:[[0,1.87,-3.47,1.5]],eng:[[0,1.9,-2.6]],span:4.96,len:[-3.8,4.9],hits:[[0,2,.2,.7,.85,4,"body"],[0,1.65,-.7,4.9,.4,1.1,"wing"]],mid:[0,1.9,0],hp:24},he:{props:[[-2.71,-.46,-7.72,1.68],[2.63,-.46,-7.72,1.68]],eng:[[-2.7,-.4,-6],[2.65,-.4,-6]],span:11.3,len:[-8.8,8.2],hits:[[-2.7,-.4,-5.6,.95,.95,2.1,"e0"],[2.65,-.4,-5.6,.95,.95,2.1,"e1"],[0,.5,0,1.05,1.35,8.3,"body"],[-6.2,.1,-3.6,5.2,.5,1.9,"w0"],[6.2,.1,-3.6,5.2,.5,1.9,"w1"]],mid:[0,.2,0],guns:[[0,2.1,-.4],[0,-1.3,0]]},ju:{props:[[-2.69,-.2,-5.98,1.84],[2.69,-.2,-5.98,1.84]],eng:[[-2.7,-.1,-4.6],[2.7,-.1,-4.6]],span:10,len:[-6.7,7.8],hits:[[-2.7,-.15,-4,.95,.95,2.2,"e0"],[2.7,-.15,-4,.95,.95,2.2,"e1"],[0,.3,.5,1,1.2,7.2,"body"],[-5.8,.2,-1.6,4.6,.5,2,"w0"],[5.8,.2,-1.6,4.6,.5,2,"w1"]],mid:[0,.2,0],guns:[[0,1.4,-3],[0,-1,-3]]}},Ke=1.6,ri=1.35,tf={he:1.9,ju:1.9,fw:1.5,bf:1.5};for(let i in tf){let t=be[i],e=tf[i],n=s=>s.map(r=>r.map(a=>typeof a=="number"?a*e:a));t.size=e,t.eng0=t.eng,t.eng=n(t.eng),t.span*=e,t.len=t.len.map(s=>s*e),t.hits=n(t.hits),t.mid=t.mid.map(s=>s*e),t.guns&&(t.guns=n(t.guns))}for(let i in be){let t=be[i],e=["loco","box","fuel","flat","flak"].includes(i)?Ke:t.car?ri:1;e!==1&&(t.len*=e,t.span*=e,t.mid=t.mid.map(n=>n*e),t.hits=t.hits.map(n=>n.map(s=>typeof s=="number"?s*e:s)))}var Yl=i=>`vec4 q=texture2D(uA,vU); vec3 t=q.rgb; vec3 n=normalize(gl_FrontFacing?vN:-vN); float g=vM.y, n1=ns(vL*3.1), n2=ns(vL*vec3(21.,21.,7.)); t*=.90+.2*n1; t=mix(t,t*.72,smoothstep(.62,.9,n2)*.5); float soot=vD.y*smoothstep(1.4,.2,abs(vS))*(.55+.45*n1); t=mix(t,vec3(.012),clamp(soot,0.,.93)); float bright=dot(t,vec3(.33)); ${i?"float olive=smoothstep(.25,.5,vD.w+uUp)*smoothstep(.42,.36,abs(vL.x))*step(vL.z,uZ); t=mix(t,vec3(.062,.068,.034)*(.75+.5*n1),olive*.96);":""} float ro=mix(${i?".42,.55":".40,.52"},n2); vec3 f0=vec3(.045)+t*smoothstep(.45,.75,bright)*.25; if(g>.5){ t=vec3(.02,.03,.035); ro=.08; f0=vec3(.16); } c=lit(vP,n,t,ro,f0,vA,1.)+vec3(1.,.8,.5)*vD.z; ${i?"":"c=air(c,vP);"}`;async function ef(i,t){let e=Object.keys(be).filter(y=>!be[y].car),n={},s={};await Promise.all(e.map(async y=>{n[y]=await Hn(y+".webp",{size:an&&y in{p51:1,spit:1,f6f:1}?1024:0}),t()}));let r="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; float part=floor(mat.x*255.+.5); vM=vec2(part,mat.y); vD=dm; vS=uE.y>.5?min(abs(position.x-uE.x),abs(position.x+uE.x))+max(0.,uE.z-position.z)*.2:position.x*1.5;",a="float br=floor(dm.x+.5); bool off=dm.w>.5?abs(part-dm.w)>.5:((part>.5&&part<1.5&&mod(br,2.)>.5)||(part>1.5&&br>1.5)); if(off) gl_Position=vec4(2.,2.,2.,0.);",l={};for(let y of e){let S=be[y],x=S.eng0,_={uK:{value:{he:.42,ju:.72,fw:.8,bf:.8}[y]||1},uA:{value:n[y]},uE:{value:j(x?.length===2?2.7:0,x?.length===2?1:0,x?.[0][2]||0)}};l[y]=["","_low"].map(M=>{let g=Ci(y+M,!0),w=14,P={};for(let U of["r0","r1","r2","dm"])P[U]=new un(new Float32Array(w*4),4),P[U].setUsage(Fn),g.setAttribute(U,P[U]);g.instanceCount=0;let T=new re(g,Ae("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",r,Yl(!1).replace("t*=.90","t*=uK; t*=.90"),{side:Ve,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm; uniform vec3 uE;",def:"uniform sampler2D uA; uniform float uK;",u:_,vend:a}));return T.frustumCulled=!1,T.renderOrder=-6,i.add(T),{g,t:P,m:T,n:0,N:w}})}let u=Pi(48,{r0:4,r1:4,r2:4,col:4}),h=new re(u.g,Ae("varying vec2 vU; varying vec4 vC;","mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position*2.,1.)).xyz; vU=position.xy*2.; vC=col;","float r=length(vU); if(r>1.||r<.07) discard; float a=atan(vU.y,vU.x); float b=.5+.5*cos(a*3.+vC.w); float w=mix(.075,.26,pow(b,3.)*(.5+.5*sin(uT*2.1+vC.w))); w*=smoothstep(1.,.96,r)*(.55+.45*smoothstep(.95,.2,r)); vec3 v=normalize(vP); c=mix(vC.rgb,vec3(.85,.62,.06),smoothstep(.90,.92,r)); c=c*(vec3(.5,.6,.75)+SC*.5)+SC*.35*pow(abs(sin(a+uT*.7)),40.)*.35; al=w; c=air(c,vP);",{blend:An,side:Ve,vdef:"attribute vec4 r0,r1,r2,col;"}));h.frustumCulled=!1,h.renderOrder=4,i.add(h);let f=0,c=new Me,o=j(1,1,1),m=j(),d=new Me,b=(y,S,x)=>{let _=x.elements;y.r0.setXYZW(S,_[0],_[4],_[8],_[12]),y.r1.setXYZW(S,_[1],_[5],_[9],_[13]),y.r2.setXYZW(S,_[2],_[6],_[10],_[14])},v=new Be("#1a1a1a"),p={};for(let y of["p51","spit","f6f"]){let S=new re(Ci(y+"_own"),Ae("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=vec4(0.,uSoot*smoothstep(1.2,-2.5,position.z),0.,nor.y); vS=position.x*.8;",Yl(!0),{vdef:"attribute vec4 nor,mat; uniform float uSoot;",def:"uniform sampler2D uA; uniform float uUp,uZ;",u:{uA:{value:n[y]},uSoot:{value:0},uUp:{value:0},uZ:{value:y==="p51"?0:-99}}}));S.frustumCulled=!1,S.visible=!1,S.matrixAutoUpdate=!1,S.renderOrder=-19,i.add(S),p[y]=S}return{own:p,map:n,photos(y){let S={},M=new Bn(640,380,{samples:4}),g=new Ti,w=new kn(17,640/380,1,200),P=new Uint8Array(640*380*4),T=new Be,U=y.getClearAlpha();y.getClearColor(T);let D=j(),B=new ye().setFromEuler(new Mn(.85,-2.45,.12,"YXZ")),q=xi.uO.value.clone();xi.uO.value.set(0,0,0);for(let K of["p51","spit","f6f"]){let ut=j(...be[K].props[0].slice(0,2),.8).applyQuaternion(B);this.begin(),this.put(K,j(0,0,K==="f6f"?-29:-26).sub(ut),B,D,{fine:!0}),this.end();let A=[l[K][0].m,h];for(let it of A)g.add(it);y.setRenderTarget(M),y.setClearColor(0,0),y.clear(),y.render(g,w),y.readRenderTargetPixels(M,0,0,640,380,P);for(let it of A)i.add(it);let O=Object.assign(document.createElement("canvas"),{width:640,height:380}),V=O.getContext("2d"),G=V.createImageData(640,380);for(let it=0;it<380;it++)G.data.set(P.subarray((379-it)*640*4,(380-it)*640*4),it*640*4);for(let it=0;it<G.data.length;it++)it%4<3&&(G.data[it]=255*(G.data[it]/255)**.72);V.putImageData(G,0,0),S[K]=O}return y.setRenderTarget(null),y.setClearColor(T,U),xi.uO.value.copy(q),M.dispose(),S},begin(){for(let y in l)for(let S of l[y])S.n=0;f=0},put(y,S,x,_,M={}){m.copy(S).sub(_);let g=be[y].size||1,w=m.length()/g,P=l[y][w<(an?260:480)||M.fine?0:1];P.n>=P.N||(c.compose(m,x,o.setScalar(g)),b(P.t,P.n,c),P.t.dm.setXYZW(P.n++,M.broken||0,M.soot||0,M.flash||0,M.only||0),M.only||be[y].props.forEach((T,U)=>{M.dead?.[U]||f>=48||(d.makeScale(T[3],T[3],T[3]).setPosition(T[0],T[1],T[2]).premultiply(c),b(u,f,d),u.col.setXYZW(f++,.03,.03,.03,(S.x*.01+U*2)%6))}))},spin(y,S){let x=be[y].props[0];d.makeScale(x[3],x[3],x[3]).setPosition(x[0],x[1],x[2]-.02).premultiply(S),f<48&&(b(u,f,d),u.col.setXYZW(f++,.02,.02,.02,1))},end(){for(let y in l)for(let S of l[y]){S.g.instanceCount=S.n,S.m.visible=S.n>0;for(let x in S.t)S.t[x].needsUpdate=!0}u.g.instanceCount=f;for(let y of["r0","r1","r2","col"])u[y].needsUpdate=!0}}}var Ds=(i,t,e="")=>i.font=`${e} ${t}px Secular, sans-serif`,Tv=()=>{let i=document.createElement("canvas");i.width=i.height=2048;let t=i.getContext("2d"),e=512;t.fillStyle="#0b0c0d",t.fillRect(0,0,2048,2048),t.textAlign="center",t.textBaseline="middle";let n="#dfe6c4",s=(a,l)=>{let u=a%4*e+e/2,h=Math.floor(a/4)*e+e/2;t.save(),t.translate(u,h);let f=t.createRadialGradient(0,-60,30,0,0,260);f.addColorStop(0,"#1b1d1f"),f.addColorStop(1,"#0a0b0c"),t.fillStyle=f,t.beginPath(),t.arc(0,0,254,0,7),t.fill();let{a0:c=-135,a1:o=135,n:m=10,sub:d=5,from:b=0,by:v=1,size:p=52,bands:y=[],name:S="",unit:x=""}=l;for(let[_,M,g]of y){t.strokeStyle=g,t.lineWidth=14,t.beginPath();let w=P=>(c+(o-c)*P-90)*Math.PI/180;t.arc(0,0,238,w(_),w(M)),t.stroke()}t.strokeStyle=n;for(let _=0;_<=m*d&&!(l.full&&_===m*d);_++){let M=(c+(o-c)*_/(m*d))*Math.PI/180,g=_%d===0;t.lineWidth=g?9:4,t.beginPath(),t.moveTo(Math.sin(M)*244,-Math.cos(M)*244),t.lineTo(Math.sin(M)*(g?204:222),-Math.cos(M)*(g?204:222)),t.stroke(),g&&!(l.skip&&_/d%2)&&(t.fillStyle=n,Ds(t,p),t.fillText(String(Math.round((b+v*_/d)*10)/10),Math.sin(M)*160,-Math.cos(M)*160+4))}t.fillStyle="#b8bda5",Ds(t,32),t.fillText(S,0,l.ny??78),Ds(t,25),t.fillText(x,0,(l.ny??78)+36),l.more?.(),t.restore()};s(0,{a0:-150,a1:150,n:8,from:0,by:100,size:46,name:"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",unit:"\u05E7\u05DE\u05F4\u05E9",bands:[[.75,1,"#a5281c"],[.2,.6,"#3f7d46"]]}),s(1,{a0:0,a1:360,n:10,sub:5,full:1,name:"\u05D2\u05D5\u05D1\u05D4",unit:"\xD7100 \u05DE\u05F3",ny:66}),s(3,{a0:-170,a1:170,n:8,sub:4,from:-40,by:10,size:40,name:"\u05D8\u05D9\u05E4\u05D5\u05E1",unit:"\u05DE\u05F3 \u05DC\u05E9\u05E0\u05D9\u05D9\u05D4",ny:56}),s(4,{a0:-40,a1:40,n:2,sub:2,from:0,by:0,size:1,name:"",more(){t.fillStyle="#d9dcc8",t.strokeStyle="#d9dcc8",t.lineWidth=6,t.strokeRect(-120,96,240,50),Ds(t,40),t.fillText("L",-170,-60),t.fillText("R",170,-60),Ds(t,28),t.fillText("\u05E4\u05E0\u05D9\u05D9\u05D4",0,30)}}),s(6,{n:6,from:10,by:10,name:"\u05DC\u05D7\u05E5",unit:"\u05D0\u05D9\u05E0\u05E5\u05F3",bands:[[.55,.8,"#3f7d46"],[.9,1,"#a5281c"]]}),s(7,{n:5,from:0,by:10,name:"\u05E1\u05DC\u05F4\u05D3",unit:"\xD7100",bands:[[.4,.6,"#3f7d46"]]}),s(8,{n:4,from:0,by:40,size:62,name:"\u05DE\u05D9\u05DD",unit:"\xB0C",bands:[[.6,.78,"#3f7d46"],[.85,1,"#a5281c"]]}),s(9,{n:4,from:0,by:25,size:62,name:"\u05E9\u05DE\u05DF",unit:"",bands:[[.5,.8,"#3f7d46"]]}),s(10,{n:4,sub:2,from:0,by:25,size:62,name:"\u05D3\u05DC\u05E7",unit:"%"}),s(11,{a0:0,a1:360,n:12,full:1,skip:1,size:58,name:"",unit:""});{t.save(),t.translate(e*1.5,e*1.5),t.fillStyle="#101214",t.beginPath(),t.arc(0,0,254,0,7),t.fill(),t.strokeStyle=t.fillStyle=n;for(let a=0;a<72;a++){let l=a*5*Math.PI/180;t.save(),t.rotate(l),t.lineWidth=a%2?4:7,t.beginPath(),t.moveTo(0,-244),t.lineTo(0,a%2?-226:-212),t.stroke(),a%6===0&&(Ds(t,a%18?46:66),t.fillText(["N","3","6","E","12","15","S","21","24","W","30","33"][a/6],0,-172)),t.restore()}t.restore()}["GUNS","SIGHT","PITOT","FUEL","LIGHTS","RADIO","PUMP","ROCKETS"].forEach((a,l)=>{t.fillStyle="#111",t.fillRect(1024+l%4*256,1536+Math.floor(l/4)*64,256,64),t.fillStyle="#d6d2bd",Ds(t,44),t.fillText(a,1152+l%4*256,1570+Math.floor(l/4)*64)}),["THROTTLE","ELECTRIC"].forEach((a,l)=>{let u=1024+l*512;t.fillStyle="#16171a",t.fillRect(u,1664,512,128),t.strokeStyle="#8d897d",t.lineWidth=5,t.strokeRect(u+12,1676,488,104),t.fillStyle="#d6d2bd",Ds(t,62),t.fillText(a,u+256,1732)});let r=new Xi(i);return r.flipY=!1,r.colorSpace=Tn,r.anisotropy=8,r},Gr=(i,t,e,n={})=>{let s=Object.assign(document.createElement("canvas"),{width:e,height:Math.round(e*t/i)}),r=s.getContext("2d"),a=new Xi(s);a.colorSpace=Tn,a.anisotropy=8;let l=new re(new gn(i,t),new Sn({transparent:!0,depthTest:n.test??!1,depthWrite:!1,uniforms:{t:{value:a},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float a; varying vec2 u; void main(){ vec4 c=texture2D(t,u); c.rgb=mix(c.rgb*12.92,1.055*pow(c.rgb,vec3(.41667))-.055,step(.0031308,c.rgb)); gl_FragColor=vec4(c.rgb,c.a*a); }"})),u="";return l.draw=(h,f)=>{h=String(h),h!==u&&(u=h,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,s.width,s.height),r.direction="rtl",r.textAlign="center",r.textBaseline="middle",f(r,s.width,s.height),a.needsUpdate=!0)},l.cv=s,l},Zl={p51:{in:"#5d6a3c",out:"#aeb2ae"},spit:{in:"#6d7f68",out:"#54452f"},f6f:{in:"#4d5b3a",out:"#22344a"}};async function nf(i,t){let e=new Dn;e.matrixAutoUpdate=!1,i.add(e);let n=Tv(),s=an?1024:2048,r=new Bn(s,s,{depthBuffer:!0,format:La,type:Yn});r.depthTexture=new Ai(s,s,ii),r.depthTexture.compareFunction=Ba,r.depthTexture.magFilter=r.depthTexture.minFilter=Pn;let a={uM:{value:new Me},uSh:{value:r.depthTexture},uShM:{value:new Me},uF:{value:n},uN:{value:Array.from({length:12},()=>new Oe)},uAtt:{value:new Oe},uIn:{value:new Be(Zl.p51.in)},uOut:{value:new Be(Zl.p51.out)},uFlash:{value:0},uWarn:{value:new Oe}},l="varying vec3 vN,vL; varying vec2 vU; varying vec4 vM; varying float vA;",u="vec4 l=modelMatrix*vec4(position,1.); vL=l.xyz; vP=(uM*l).xyz; vN=mat3(uM)*mat3(modelMatrix)*nor.xyz; vU=uv; vM=mat; vA=nor.w;",h=`vec3 n=normalize(gl_FrontFacing?vN:-vN); float k=floor(vM.a*255.+.5); vec3 t=vM.rgb*vM.rgb; float ro=.6; vec3 f0=vec3(.035); float g1=ns(vL*17.), g2=ns(vL*90.), g3=${an?"fract(sin(dot(floor(vL.xy*420.),vec2(12.9,78.2)))*43758.5)*.4+.3":"ns(vL*420.)"};
    if(k==5.) { t=uIn*(.86+.24*g1); ro=.62; } if(k==7.) { t=uOut*(.8+.24*g1); ro=.5; }
    if(k==0.||k==5.||k==7.){ float w=smoothstep(.70,.86,g2*.55+g1*.5)*.75; t=mix(t,vec3(.34,.34,.32),w); ro=mix(ro,.36,w); f0=mix(f0,vec3(.4),w); t*=.93+.12*g3; }
    if(k==1.){ ${an?"n=normalize(n+(vec3(g2,g3,g1)-.5)*.2);":"n=normalize(n+(vec3(ns(vL*900.),ns(vL*900.+7.),ns(vL*900.+13.))-.5)*.35);"} t*=.85+.4*g2; ro=.55; f0=vec3(.04); } if(k==2.){ f0=t*.85; t*=.25; ro=.30+.2*g2; } if(k==3.){ t*=.7+.55*g1*g2+.2*g3; ro=.5+.2*g1; }
    vec3 em=vec3(0.); if(k==6.){ float on=vM.r>vM.g?uWarn.x:uWarn.y; em=t*on*4.; ro=.15; }
    vec4 q=uShM*vec4(vL,1.); vec3 s=q.xyz*.5+.5; float nl=dot(n,uSun), sh=1.; if(s.x>.001&&s.x<.999&&s.y>.001&&s.y<.999&&s.z<1.){ float b=.0016+.0022*(1.-clamp(nl,0.,1.)), e=${(1.1/(an?1024:2048)).toFixed(6)}; sh=(texture(uSh,vec3(s.xy+vec2(-e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(-e,e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,e),s.z-b)))*.25; }
    if(k==4.){ vec2 u2=vU; vec2 cell=floor(vU*4.); float id=cell.y*4.+cell.x; vec2 p=(fract(vU*4.)*2.-1.)*vec2(1.,-1.); float r=length(p); vec3 lum=vec3(.86,.88,.72);
      if(cell.y<2.5){ if(id==5.){ float a=-uN[5].x, cs=cos(a), sn=sin(a); vec2 w=mat2(cs,sn,-sn,cs)*p; u2=(cell+(w*vec2(1.,-1.)*.5+.5))*.25; } t=textureGrad(uF,u2,dFdx(vU),dFdy(vU)).rgb;
        if(id==2.){ float cs=cos(uAtt.y), sn=sin(uAtt.y); vec2 w=mat2(cs,-sn,sn,cs)*p; float y=w.y+uAtt.x*.95; float aa=fwidth(y); t=mix(vec3(.13,.075,.035),vec3(.10,.24,.42),smoothstep(-aa,aa,y)); t=mix(t,lum,smoothstep(.016+aa,.016,abs(y))); for(int i=-2;i<3;i++) if(i!=0) t=mix(t,lum,smoothstep(.01+aa,.01,abs(y-float(i)*.22))*step(abs(w.x),.24)); t=mix(t,vec3(1.,.72,.1),smoothstep(.03,.02,abs(p.y))*step(.12,abs(p.x))*step(abs(p.x),.55)); t=mix(t,vec3(1.,.72,.1),smoothstep(.055,.045,r)); t*=smoothstep(1.,.93,r); }
        else { vec2 N; for(int i=0;i<12;i++) if(float(i)==id) N=uN[i]; float aa=fwidth(p.x)*1.2; if(id==5.){ t=mix(t,vec3(1.,.72,.1),smoothstep(.03+aa,.03,abs(p.x))*step(.35,p.y)); } else { vec2 d=vec2(sin(N.x),cos(N.x)); float al2=dot(p,d), w=abs(dot(p,vec2(d.y,-d.x))); float wd=mix(.055,.014,clamp(al2/.86,0.,1.)); if(id==1.||id==11.){ vec2 e=vec2(sin(N.y),cos(N.y)); float a2=dot(p,e), w2=abs(dot(p,vec2(e.y,-e.x))); t=mix(t,lum,smoothstep(.07+aa,.07,w2)*step(0.,a2)*step(a2,.5)); } float nd=smoothstep(wd+aa,wd,w)*step(-.2,al2)*step(al2,.88); t*=1.-.5*smoothstep(wd*2.+.05,wd,abs(dot(p-vec2(.03,-.04),vec2(d.y,-d.x))))*step(-.2,al2)*step(al2,.88); t=mix(t,lum,nd); t=mix(t,vec3(.02),smoothstep(.095+aa,.095,r)); if(id==4.){ vec2 bq=p-vec2(N.y,-.47+N.y*N.y*.3); t=mix(t,vec3(.03),smoothstep(.09,.08,length(bq))); t+=.3*smoothstep(.04,.0,length(bq-vec2(-.02,.03))); } } }
        em=t*.10; ro=.06; f0=vec3(.05); t*=.8; } else { t=texture2D(uF,vU).rgb; ro=.5; } }
    c=lit(vP,n,t,ro,f0*(k==4.?1.:vA*vA),vA*.72,sh*smoothstep(-.02,.12,nl))+em+t*vec3(1.,.62,.25)*uFlash*smoothstep(.2,-.9,vL.z)*max(0.,n.y*.5+.6)*1.6; c=mix(c,vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.08,1.,.86),smoothstep(-.34,-.75,vL.y)*(k==5.?.25:.8));`,f=Ae(l,u,h,{side:Ve,prec:`precision highp sampler2DShadow; uniform sampler2DShadow uSh;
`,vdef:"attribute vec4 nor,mat; uniform mat4 uM;",def:"uniform sampler2D uF; uniform mat4 uShM; uniform vec2 uN[12]; uniform vec2 uAtt,uWarn; uniform vec3 uIn,uOut; uniform float uFlash;",u:a}),c=A=>{let O=new re(Ci(A),f);return O.frustumCulled=!1,O.visible=!0,O.renderOrder=-20,i.add(O),O},o=c("cab"),m={p51:c("cab_p51"),spit:c("cab_spit"),f6f:c("cab_f6f")},d={a:c("cab_stick"),b:c("cab_spade")},b=c("cab_lever");b.position.set(-.327,-.56,-.36);for(let A in d)d[A].position.set(0,-.93,-.3);let v=new Sn({side:Ve,uniforms:{m:a.uShM},vertexShader:"uniform mat4 m; void main(){ gl_Position=m*modelMatrix*vec4(position,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),p=new Ti,y=[o,m.p51,m.spit,m.f6f,d.a,d.b,b].map(A=>{let O=new re(A.geometry,v);return O.frustumCulled=!1,O.matrixAutoUpdate=!1,p.add(O),[A,O]}),S=new Ur(-1.05,1.05,1.05,-1.05,.1,4),x=j(),_=new ye,M=new Ks,g=new Xe;{let A=[-.13,-.262,-1.06],O=[.13,-.262,-1.06],V=[.13,.165,-.66],G=[-.13,.165,-.66],it=[-.372,-.36,-.5],wt=[.372,-.36,-.5],Bt=[-.2,.2,-.5],lt=[.2,.2,-.5],R=[[A,O,V],[A,V,G],[it,A,G],[it,G,Bt],[O,wt,lt],[O,lt,V]];g.setAttribute("position",new xe(R.flat(2),3)),g.computeVertexNormals()}let w=Array.from({length:6},()=>new fn(0,0,0,0)),P=new re(g,Ae("varying vec3 vN,vL;","vL=position; vP=(uM*vec4(position,1.)).xyz; vN=mat3(uM)*normal;","vec3 v=normalize(vP), n=normalize(vN); if(dot(n,v)>0.) n=-n; float s=max(dot(v,uSun),0.); float f=.02+.4*pow(1.-abs(dot(n,v)),4.); float scr=smoothstep(.80,.98,ns(vL*vec3(240.,14.,14.)))*pow(s,3.)*.5+pow(s,24.)*.10*(.6+.8*ns(vL*60.)); c=sky(reflect(v,n))*f+SC*scr*.5; al=f*.5+scr*.10; for(int i=0;i<6;i++){ vec4 h=uH[i]; if(h.w<.5) continue; vec2 q=(vL-h.xyz).xy*vec2(1.,1.35); float r=length(q), a=atan(q.y,q.x); float ray=pow(abs(sin(a*4.5+h.w*7.+sin(r*90.+h.w)*.10)),26.)*smoothstep(.075,.01,r)+pow(abs(sin(a*7.+h.w*3.)),40.)*smoothstep(.045,.01,r); float ring=smoothstep(.0016,.0,abs(r-.020-.004*sin(a*5.+h.w)))*.7; float hole=smoothstep(.0085,.0065,r), rim=smoothstep(.016,.008,r); float k=clamp(ray*.5+ring+rim*.8,0.,1.); c=mix(c,vec3(.75,.85,.95)*(.5+s),k); al=max(al,k*.75); c=mix(c,vec3(.02),hole); al=mix(al,.35,hole); }",{side:Ve,blend:Rn,vdef:"uniform mat4 uM;",def:"uniform vec4 uH[6];",u:{uM:a.uM,uH:{value:w}},end:ms}));P.frustumCulled=!1,P.renderOrder=8,i.add(P);let T=0,U={uM:a.uM,uI:{value:new Me},uOn:{value:1},uHit:{value:0}},D=new re(new gn(.118,.135),Ae("varying vec3 vL; varying vec2 vU;","vL=(modelMatrix*vec4(position,1.)).xyz; vP=(uM*vec4(vL,1.)).xyz; vU=uv;","vec3 e=(uI*vec4(cameraPosition,1.)).xyz, d=normalize(vL-e); vec2 q=d.xy/-d.z; float r=length(q), w=fwidth(q.x)*.9+.0004; float a=atan(q.y,q.x); float k=smoothstep(w,0.,abs(r-.052))*step(.18,abs(sin(a*2.)))+smoothstep(w*1.9+.0008,w*.6,r)+smoothstep(w,0.,abs(q.y))*step(.058,abs(q.x))*step(abs(q.x),.074)+smoothstep(w,0.,abs(q.x))*step(-.074,q.y)*step(q.y,-.058); vec3 am=mix(vec3(3.4,1.35,.18),vec3(4.,.25,.1),uHit); vec2 b=abs(vU-.5)*2.; float edge=smoothstep(.93,1.,max(b.x,b.y)); c=am*k*1.5+am*exp(-r*r*520.)*.03+vec3(.5,.6,.62)*edge*.5+sky(vec3(d.x,abs(d.y),d.z))*.03; al=clamp(k,0.,1.)*.5+edge*.35+.05;",{side:Ve,blend:Rn,vdef:"uniform mat4 uM;",def:"uniform mat4 uI; uniform float uHit;",u:U,end:ms}));D.position.set(0,-.083,-.655),D.rotation.x=-.6,D.frustumCulled=!1,D.renderOrder=9,i.add(D);let B=[-1,1].map(A=>{let O=Gr(.152,.068,640,{test:!0});return O.position.set(A*.205,-.2025,-.6495),O.rotation.set(-.12,-A*.22,0,"YXZ"),O.renderOrder=3,e.add(O),O}),q="p51",K=new Me,ut={u:a,cab:o,fr:m,stick:d,lever:b,words:B,glass:P,sight:U,G:e,get kind(){return q},dress(A){q=A;for(let O in m)m[O].visible=O===A;d.a.visible=A!=="spit",d.b.visible=A==="spit",a.uIn.value.set(Zl[A].in),a.uOut.value.set(Zl[A].out)},hole(){let A=w[T++%6],O=Math.random(),V=(Math.random()-.5)*.22;A.set(V,$t(-.24,.14,O),$t(-1.06,-.66,O),1+Math.random()*5)},whole(){for(let A of w)A.w=0;T=0},pose(A,O,V,G,it){a.uM.value.copy(A),U.uI.value.copy(A).invert(),e.matrix.copy(A),e.matrixWorldNeedsUpdate=!0;for(let wt in d)d[wt].rotation.set(G*.3,0,-V*.32);b.rotation.x=$t(.55,-.6,it)},shade(A){_.copy(A).invert(),x.copy(ps).applyQuaternion(_),S.position.copy(x).multiplyScalar(2).add(j(0,-.35,-.25)),S.up.set(Math.abs(x.y)>.9?1:0,Math.abs(x.y)>.9?0:1,0),S.lookAt(0,-.35,-.25),S.updateMatrixWorld(!0),a.uShM.value.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse);for(let[G,it]of y)it.visible=G.visible,G.updateMatrixWorld(),it.matrix.copy(G.matrixWorld),it.matrixWorldNeedsUpdate=!0;let O=t.getRenderTarget(),V=t.xr.enabled;t.xr.enabled=!1,t.setRenderTarget(r),t.clear(),t.render(p,M),t.setRenderTarget(O),t.xr.enabled=V}};return ut.dress("p51"),ut}async function sf(i){let t=await Hn("boom.webp",{srgb:!1,aniso:2}),e=an||on,n=160,s=Pi(n,{a0:3,a1:3,tc:4}),r=new re(s.g,Ae("varying vec2 vU; varying vec4 vC;","vec3 a=a0-uO,b=a1-uO, m=mix(a,b,position.y+.5), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=tc.w*(.020+length(m)*.0013); vP=m+s*position.x*w*2.+d*(position.y*w*.5); vU=position.xy*2.; vC=tc;","float x=abs(vU.x), y=vU.y*.5+.5; float core=smoothstep(.34,.06,x), glow=exp(-x*x*5.)*.35; float k=(core+glow)*smoothstep(0.,.35,y)*smoothstep(1.,.93,y)*smoothstep(5.,40.,length(vP)); c=mix(vC.rgb,vec3(1.,.95,.8),core*.65)*k*5.; al=k*.35;",{blend:Rn,vdef:"attribute vec3 a0,a1; attribute vec4 tc;",end:ms.replace("gl_FragColor.a","1.")}));r.frustumCulled=!1,r.renderOrder=7,i.add(r);let a=e?210:420,l=Pi(a,{iP:4,iD:4,iC:4}),u=new re(l.g,Ae("varying vec2 vU; varying vec4 vD,vC; varying vec3 vL;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,.001),f)), o=cross(f,r); float cs=cos(iD.y),sn=sin(iD.y); vec2 p=mat2(cs,sn,-sn,cs)*position.xy; vP=q+(r*p.x+o*p.y)*iP.w; vU=position.xy*2.; vD=iD; vC=iC; vL=vec3(dot(uSun,r*cs+o*sn),dot(uSun,-r*sn+o*cs),dot(uSun,f));",`float l=length(vU); if(l>1.4||(vD.w<1.5&&l>1.)) discard;
    if(vD.w>2.5){ float g=max(0.,exp(-l*l*4.5)-.011); float k=pow(g,7.); c=(vC.rgb*g*g*1.1+mix(vC.rgb,vec3(1.,.95,.8),.6)*k*7.)*vD.z; al=0.; } else if(vD.w>1.5){ float f=clamp(vD.x,0.,.999)*63., i=floor(f); vec2 u=vec2(vU.x,-vU.y)*.49+.5; vec4 a=texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+u)*.125), b=texture2D(uB,(vec2(mod(i+1.,8.),floor((i+1.)/8.+.001))+u)*.125), t=mix(a,b,f-i); if(t.a<.01) discard; float g=t.g; c=mix(vec3(.05,.042,.036),vec3(.16,.15,.14),smoothstep(.2,.9,vD.x))*(SC*pow(t.r,1.35)*.62+vec3(.36,.47,.66)*t.b*.8)+vec3(pow(g,1.5)*11.,pow(g,2.1)*6.4,pow(g,3.8)*3.); al=t.a*vD.z; c=air(c,vP); }
    else { float n=ns(vec3(vU*1.9+vD.y*7.,vD.x*2.+vD.y))*.62+ns(vec3(vU*4.7+vD.y*3.,vD.x*3.))*.38; if(vD.w>.5){ float y=l; al=smoothstep(.12,.8,(1.-l)*1.1+(n-.5)*1.5)*vD.z; vec3 h=mix(vec3(3.2,.42,.04),vec3(9.,4.6,1.3),smoothstep(.35,.95,al*(1.2-vD.x*.8))); c=h*al; al*=.55; c/=max(al,.01); }
      else { al=smoothstep(.10,.78,(1.-l)*1.15+(n-.5)*1.05)*vD.z; if(al<.008) discard; vec3 nn=normalize(vec3(vU*1.1+(n-.5)*1.3,sqrt(max(0.,1.-l*l))+.25)); float d=clamp(dot(nn,vL)*.6+.45,0.,1.); c=vC.rgb*(SC*d*.55+vec3(.36,.47,.66)*.8)+vec3(1.4,.4,.08)*vC.a*smoothstep(.45,.0,l)*n; } c=air(c,vP); }`,{blend:Rn,vdef:"attribute vec4 iP,iD,iC; uniform vec3 uSun;",def:"uniform sampler2D uB;",u:{uB:{value:t}},end:"gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(1.))*(vD.w>2.5?1.:gl_FragColor.a);"}));u.frustumCulled=!1,u.renderOrder=6,i.add(u);let h=[],f=e?70:140,c=new wn,o=new Yi(1,.06,.6).toNonIndexed();c.setAttribute("position",o.attributes.position),c.setAttribute("nor",o.attributes.normal);let m={};for(let I of["r0","r1","r2"])m[I]=new un(new Float32Array(f*4),4),m[I].setUsage(Fn),c.setAttribute(I,m[I]);c.instanceCount=0;let d=new re(c,Ae("varying vec3 vN;","vec4 q=vec4(position,1.); vP=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); vN=vec3(dot(r0.xyz,nor),dot(r1.xyz,nor),dot(r2.xyz,nor));","c=air(lit(vP,normalize(vN),vec3(.07,.075,.07),.4,vec3(.25),1.,1.),vP);",{vdef:"attribute vec3 nor; attribute vec4 r0,r1,r2;"}));d.frustumCulled=!1,i.add(d);let b=Array.from({length:f},()=>({t:0,p:j(),v:j(),q:new ye,a:j(),w:0,s:1,hot:0})),v=0,p=e?12:22,y=e?40:64,S=new Xe,x=new dn(new Float32Array(p*y*2*3),3),_=new dn(new Float32Array(p*y*2*3),3),M=new dn(new Float32Array(p*y*2*4),4),g=new dn(new Float32Array(p*y*2*3),3),w=[];for(let I=0;I<p;I++)for(let C=0;C+1<y;C++){let k=(I*y+C)*2;w.push(k,k+1,k+2,k+2,k+1,k+3)}for(let[I,C]of[["position",x],["dir",_],["rd",M],["rc",g]])C.setUsage(Fn),S.setAttribute(I,C);S.setIndex(w);let P=new re(S,Ae("varying vec4 vD; varying vec3 vC;","vec3 q=position-uO; vec3 s=cross(normalize(dir),-normalize(q)); s/=max(length(s),.12); vP=q+s*rd.x*rd.y; vD=rd; vC=rc;","float n=ns(vec3(vD.x*1.6,vD.w*.09,1.))*.6+ns(vec3(vD.x*3.7,vD.w*.23,5.))*.4; float e=1.-abs(vD.x); al=smoothstep(.02,.75,e+(n-.5)*.95)*vD.z*smoothstep(5.,45.,length(vP)); if(al<.006) discard; float d=clamp(.55-vD.x*.0+(n-.5)*.7,0.,1.); c=vC*(SC*d*.6+vec3(.36,.47,.66)*.75); c=air(c,vP);",{side:Ve,blend:Rn,vdef:"attribute vec3 dir,rc; attribute vec4 rd;",end:ms}));P.frustumCulled=!1,P.renderOrder=5,i.add(P);let T=Array.from({length:p},()=>({on:!1,k:[],used:!1,age:0})),U=e?34:60,D=Pi(U,{iS:4}),B={uV:{value:j()},uK:{value:0}},q=new re(D.g,Ae("varying vec2 vU; varying float vA;","vec3 o=mod(iS.xyz*90.-uO,90.)-45.; vec3 d=normalize(uV+vec3(0.,0.,.001)); float L=length(uV)*.028; vec3 s=normalize(cross(d,-normalize(o+d*.01))); vP=o+d*(position.y*L)+s*position.x*(.010+.0011*length(o)); vU=position.xy*2.; float r=length(o); vA=smoothstep(4.,11.,r)*smoothstep(44.,26.,r)*iS.w*uK;","al=vA*(1.-vU.x*vU.x)*(1.-abs(vU.y)); if(al<.004) discard; c=vec3(.95,.97,1.);",{blend:An,vdef:"attribute vec4 iS; uniform vec3 uV; uniform float uK;",u:B}));for(let I=0;I<U;I++)D.iS.setXYZW(I,Math.random(),Math.random(),Math.random(),F(.15,.5));D.g.instanceCount=U,q.frustumCulled=!1,q.renderOrder=4,i.add(q);let K=[];{let I=[],C=[],k=[],J=(tt,dt,ft,Ct,Lt)=>{let Ht=j().crossVectors(j().subVectors(dt,tt),j().subVectors(ft,tt)).normalize();for(let Nt of[tt,dt,ft])I.push(Nt.x,Nt.y,Nt.z),C.push(Ht.x,Ht.y,Ht.z),k.push(...Ct)},$=(tt,dt)=>{let ft=tt/18*6.2832,Ct=Math.sin(dt*1.5)*3.7*(1-.05*Math.abs(Math.sin(ft*18/2))*dt),Lt=Math.cos(dt*1.5)*2.7+5.4;return j(Math.cos(ft)*Ct,Lt,Math.sin(ft)*Ct)};for(let tt=0;tt<18;tt++)for(let dt=0;dt<5;dt++){let ft=tt%3?[.78,.76,.68]:[.66,.64,.56],Ct=$(tt,dt/5+.02),Lt=$(tt+1,dt/5+.02),Ht=$(tt,(dt+1)/5),Nt=$(tt+1,(dt+1)/5);J(Ct,Lt,Ht,ft),J(Lt,Nt,Ht,ft)}for(let tt=0;tt<18;tt+=2){let dt=$(tt,1),ft=j(-dt.z,0,dt.x).normalize().multiplyScalar(.018);J(dt.clone().add(ft),dt.clone().sub(ft),j(tt<18/2?.16:-.16,.55,0),[.6,.58,.5])}let Y=[[.21,.62,.15,0,0,0,.1],[.13,.15,.13,0,.44,0,0],[.08,.5,.09,-.12,-.52,.02,.12],[.08,.5,.09,.12,-.52,.05,-.1],[.07,.46,.07,-.23,.34,0,.35],[.07,.46,.07,.23,.34,0,-.35]];for(let[tt,dt,ft,Ct,Lt,Ht,Nt]of Y){let Ot=new Ma(tt*.8,dt,3,8).rotateZ(Nt).translate(Ct,Lt,Ht).toNonIndexed(),Z=Ot.attributes.position;for(let de=0;de<Z.count;de+=3)J(...[0,1,2].map(Re=>j(Z.getX(de+Re),Z.getY(de+Re),Z.getZ(de+Re))),Lt>.4&&tt>.1?[.12,.08,.05]:[.13,.13,.11])}let pt=new Xe;pt.setAttribute("position",new xe(I,3)),pt.setAttribute("nor",new xe(C,3)),pt.setAttribute("col",new xe(k,3));let Q=Ae("varying vec3 vN,vC;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor; vC=col;","vec3 n=normalize(gl_FrontFacing?vN:-vN); c=lit(vP,n,vC,.8,vec3(.03),1.,1.); c+=vC*SC*max(0.,-dot(n,uSun))*.28; c=air(c,vP);",{side:Ve,vdef:"attribute vec3 nor,col;"});for(let tt=0;tt<8;tt++){let dt=new re(pt,Q);dt.visible=!1,dt.frustumCulled=!1,i.add(dt),K.push({o:dt,t:0,p:j(),v:j(),s:0})}}let ut=20,A=Pi(ut,{a0:3,a1:3}),O=new re(A.g,Ae("varying vec2 vU; varying float vD;","float t=pow(position.y+.5,1.8); vec3 a=a0-uO,b=a1-uO, m=mix(a,b,t), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=mix(1.6,17.,sqrt(t)); vP=m+s*position.x*w*2.; vU=vec2(position.x*2.,t); vD=dot(m-a,d);","float n=ns(vec3(vU.x*1.6,vD*.045-uT*3.,1.))*.6+ns(vec3(vU.x*3.7,vD*.13-uT*8.,5.))*.4; al=smoothstep(.05,.9,1.-abs(vU.x)+(n-.5)*.7)*smoothstep(0.,.03,vU.y)*pow(1.-vU.y,1.4)*.62*smoothstep(30.,260.,length(vP)); if(al<.006) discard; c=vec3(1.35,1.38,1.42)*(.8+.35*n); c=air(c,vP);",{blend:Rn,vdef:"attribute vec3 a0,a1;",end:ms}));O.frustumCulled=!1,O.renderOrder=3,i.add(O);let V=0,G=new mi,it=j(),wt=j(),Bt=new ye,lt=new Me,R=0,z={begin(){R=0,V=0},vapour(I,C){V>=ut||(A.a0.setXYZ(V,I.x,I.y,I.z),A.a1.setXYZ(V++,I.x-C.x*900,I.y-C.y*900+6,I.z-C.z*900))},flush(){A.g.instanceCount=V,O.visible=V>0,A.a0.needsUpdate=A.a1.needsUpdate=!0,V=0},wind(I,C){B.uV.value.copy(I),B.uK.value=C},tracer(I,C,k,J,X=1){R>=n||(s.a0.setXYZ(R,I.x-C.x*k,I.y-C.y*k,I.z-C.z*k),s.a1.setXYZ(R,I.x,I.y,I.z),s.tc.setXYZW(R++,J[0],J[1],J[2],X))},puff(I,C,k,J,X,$={}){h.length>=a-1&&h.splice(Math.max(0,h.findIndex(Y=>!Y.keep)),1),h.push({p:I.clone(),v:C?C.clone():j(),s0:k,s1:J,life:X,t:0,a:$.a??.6,r:F(0,6.28),k:$.kind||0,c:$.c||[.05,.047,.045],hot:$.hot||0,up:$.up||0,drag:$.drag??.8,fix:$.fix,keep:$.keep})},glow(I,C,k,J=1,X=.07){z.puff(I,null,C,C*.6,X,{kind:3,c:k,a:J})},chunk(I,C,k,J=.4,X=18){for(let $=0;$<k;$++){let Y=b[v++%f];Y.t=F(2,5),Y.p.copy(I),Y.v.copy(C).multiplyScalar(F(.7,1)).add(it.randomDirection().multiplyScalar(F(.2,1)*X)),Y.a.randomDirection(),Y.w=F(4,16),Y.s=J*F(.35,1.4),Y.hot=Math.random()<.2?1:0}},spark(I,C,k=3){for(let J=0;J<k;J++)z.puff(I,it.randomDirection().multiplyScalar(F(8,26)).add(C),F(.5,1),.15,F(.1,.28),{kind:3,c:[1,.62,.2],a:.8,drag:2});z.glow(I,F(2,3.4),[1,.72,.32],.9,.06),Math.random()<.5&&z.puff(I,C,.5,F(2,3.4),.5,{c:[.16,.16,.16],a:.4})},boom(I,C,k=1){let J=wt.copy(C).multiplyScalar(.45).clone();z.puff(I,J,17*k,30*k,2.6+k*.5,{kind:2,a:1,drag:.9}),z.puff(I,J,11*k,20*k,1.8,{kind:2,a:1,drag:1}),z.L[z.L.length-1].p.add(it.randomDirection().multiplyScalar(5*k)),z.glow(I,95*k,[1,.66,.32],1,.16),z.glow(I,34*k,[1,.9,.7],1,.11);for(let X=0;X<6*k;X++)z.puff(I,it.randomDirection().multiplyScalar(F(12,34)*k).add(J),F(2,4)*k,F(8,15)*k,F(2,4.2),{c:[.045,.042,.04],a:.7,hot:1,drag:1.3});for(let X=0;X<9*k;X++)z.puff(I,it.randomDirection().multiplyScalar(F(30,75)*k).add(J),F(.45,.95),.2,F(.5,1.3),{kind:3,c:[1,.55,.15],a:.7,drag:1});z.chunk(I,C,Math.round(12*k),.9*k,34)},flak(I){z.puff(I,null,5,10,.5,{kind:1,a:.9}),z.glow(I,40,[1,.7,.4],.8,.09);for(let C=0;C<3;C++)z.puff(I,it.randomDirection().multiplyScalar(7),6,F(16,24),F(5,8),{c:[.03,.03,.032],a:.8})},trail(I={}){let C=T.find(k=>!k.on);return C||(C=T.filter(k=>!k.used).sort((k,J)=>J.age-k.age)[0]),C?(Object.assign(C,{on:!0,used:!0,k:[],age:0,w0:I.w0??.7,w1:I.w1??9,life:I.life??9,a:I.a??.8,c:I.c||[.04,.038,.037],gap:I.gap??14,id:Math.random()*90,len:0}),C):null},lay(I,C,k=1){if(!I)return;let J=I.k[0];(!J||J.p.distanceTo(C)>I.gap)&&(J&&(I.len+=I.gap),I.k.unshift({p:C.clone(),t:0,s:I.len,a:k}),I.k.length>y-1&&I.k.pop()),I.tip=(I.tip||j()).copy(C),I.now=k},drop(I){I&&(I.used=!1)},jump(I,C){let k=K.find(J=>J.t<=0);k&&(k.t=45,k.p.copy(I),k.v.copy(C),k.s=0,k.a=F(0,6))},clear(){for(let I of K)I.t=0;h.length=0;for(let I of T)I.on=I.used=!1,I.k.length=0;for(let I of b)I.t=0},L:h,update(I,C,k){s.g.instanceCount=R,r.visible=R>0,s.a0.needsUpdate=s.a1.needsUpdate=s.tc.needsUpdate=!0;for(let $=h.length-1;$>=0;$--){let Y=h[$];if(Y.t+=I/Y.life,Y.t>=1){h.splice($,1);continue}Y.v.multiplyScalar(Math.exp(-Y.drag*I)),Y.v.y+=Y.up*I,Y.p.addScaledVector(Y.v,I),Y.fix&&Y.p.add(Y.fix),Y.z=Y.p.distanceToSquared(C)}h.sort(($,Y)=>Y.z-$.z);let J=0;for(let $ of h){let Y=$.k===2?$t($.s0,$.s1,$.t):$t($.s0,$.s1,1-(1-$.t)**2.2),pt=$.k===3?St((Math.sqrt($.z)-Y*.9)/(Y*($.life>.4?60:3)+1)):St((Math.sqrt($.z)-Y*.15)/(Y*.6));l.iP.setXYZW(J,$.p.x,$.p.y,$.p.z,Y),l.iD.setXYZW(J,$.t,$.r,$.a*pt*($.k===2?Math.min(1,(1-$.t)*4):$.k===3?1-$.t:Math.min(1,$.t*9)*Math.min(1,(1-$.t)*1.6)),$.k),l.iC.setXYZW(J++,$.c[0],$.c[1],$.c[2],$.hot*Math.max(0,1-$.t*3))}l.g.instanceCount=J,u.visible=J>0,l.iP.needsUpdate=l.iD.needsUpdate=l.iC.needsUpdate=!0,J=0;for(let $ of b){if($.t<=0)continue;$.t-=I,$.v.y-=9.8*I,$.v.multiplyScalar(1-.35*I),$.p.addScaledVector($.v,I),$.q.premultiply(Bt.setFromAxisAngle($.a,$.w*I)),$.hot&&Math.random()<.3&&z.puff($.p,null,.7,2.4,.8,{a:.4}),lt.compose(it.copy($.p).sub(C),$.q,wt.set($.s,$.s,$.s));let Y=lt.elements;m.r0.setXYZW(J,Y[0],Y[4],Y[8],Y[12]),m.r1.setXYZW(J,Y[1],Y[5],Y[9],Y[13]),m.r2.setXYZW(J++,Y[2],Y[6],Y[10],Y[14])}c.instanceCount=J,d.visible=J>0;for(let $ in m)m[$].needsUpdate=!0;for(let $ of K){if($.o.visible=$.t>0,$.t<=0)continue;$.t-=I;let Y=St((45-$.t-.9)/.9);$.v.y-=9.8*I,$.v.multiplyScalar(Math.exp(-I*$t(.25,1.7,Y))),$.p.addScaledVector($.v,I),$.p.y<k($.p.x,$.p.z)&&($.t=0);let pt=Math.sin($.t*1.3+$.a)*.16,Q=$t(.12,1,Y);$.o.position.copy($.p).sub(C),$.o.rotation.set(pt,$.a,pt*.7),$.o.scale.set(Q,1,Q)}let X=!1;T.forEach(($,Y)=>{if(!$.on){if($.shown){for(let Q=0;Q<y*2;Q++)M.setXYZW(Y*y*2+Q,0,0,0,0);$.shown=!1,X=!0}return}$.age+=I;for(let Q of $.k)Q.t+=I;for(;$.k.length&&$.k[$.k.length-1].t>$.life;)$.k.pop();if(!$.k.length&&!$.used){$.on=!1;return}X=$.shown=!0;let pt=$.k.length;for(let Q=0;Q<y;Q++){let tt=(Y*y+Q)*2,dt=Q===0&&$.used&&$.tip?{p:$.tip,t:0,s:$.len+($.k[0]?$.k[0].p.distanceTo($.tip):0),a:$.now}:$.k[Math.min(pt-1,$.used?Q-1:Q)];if(!dt){M.setXYZW(tt,0,0,0,0),M.setXYZW(tt+1,0,0,0,0);continue}let ft=$.k[Math.min(pt-1,($.used?Q-1:Q)+1)]||dt,Ct=$.k[Math.max(0,($.used?Q-1:Q)-1)]||dt;it.copy(Ct.p).sub(ft.p),it.lengthSq()<.01&&it.copy(dt.p).sub(ft.p),it.lengthSq()<.01&&it.set(0,1,0);let Lt=dt.t/$.life,Ht=$t($.w0,$.w1,Math.sqrt(Lt)),Nt=Q>=pt?0:$.a*dt.a*Math.min(1,(1-Lt)*1.5)*(Q===pt-1?0:1);for(let Ot of[0,1])x.setXYZ(tt+Ot,dt.p.x,dt.p.y,dt.p.z),_.setXYZ(tt+Ot,it.x,it.y,it.z),M.setXYZW(tt+Ot,Ot*2-1,Ht,Nt,dt.s+$.id),g.setXYZ(tt+Ot,$.c[0],$.c[1],$.c[2])}}),P.visible=T.some($=>$.on),X&&(x.needsUpdate=_.needsUpdate=M.needsUpdate=g.needsUpdate=!0)}};return z}var Av=["engine","cabin","fire","gun","guntail","rocket","boom1","boom2","boom3"],Rv=["start","bandits","six","kill1","kill2","kill3","wing","fighter","half","near","last","hurt","smoke","win","lose","down","again","rockets","t_start","t_half","t_near","t_last","t_hurt","t_loco","t_fuel","t_hit1","t_hit2","t_flak","t_win","t_lose","f_start","f_hit1","f_hit2","f_hit3","f_tank","f_run","p_start","p_hit1","p_hit2","p_stack","p_tank","p_last","p_win","s_start","s_half","s_near","s_last","s_big","s_land","s_hit1","s_hit2","s_win","s_lose","heavy","duel","o_jeep","o_truck","o_panz","o_rail","o_fight","o_bomb","o_done1","o_done2","i_start","i_half","i_last","i_win","i_plane","i_ship","i_hit1","i_hit2","i_up","o_gun","o_park","o_fuel","o_ship","j_start","j_sub","j_win","d_start","d_up","d_win","v_start","v_boom","v_win","w_start","w_break","w_win","r_start","r_ready","r_air","r_win","x_half","oi_start","oi_gush","oi_win","zp_start","zp_hit","zp_win","cv_start","cv_up","cv_win","cn_start","cn_train","cn_win"],Cv=[...Av,...Rv.map(i=>"radio/"+i)].map(i=>[i,fetch(`assets/${i}.mp3`).then(t=>t.ok?t.arrayBuffer():null).catch(()=>null)]),Qi,rf=0,qa,$l,Kl=[],af=0,of=0,Lu,yi,qt,hn,Xa,sr,ji={},Jl,Nu,Du,lf,Wr,cf=0,uf=null,Uu=0,ir,vs=(i,t,e,n,s=hn)=>{let r=qt.createBufferSource(),a=qt.createBiquadFilter(),l=qt.createGain();return r.buffer=i,r.loop=!0,e&&(r.loopStart=t,r.loopEnd=e),a.type="lowpass",a.frequency.value=6e3,l.gain.value=n,r.connect(a).connect(l).connect(s),r.start(0,t),{s:r,g:l.gain,f:a.frequency,r:r.playbackRate,stop(){try{r.stop()}catch{}}}},qr=(i,t=30)=>{let e=qt.createPanner();return e.panningModel="equalpower",e.distanceModel="inverse",e.refDistance=t,e.rolloffFactor=1,e.positionX.value=i.x,e.positionY.value=i.y,e.positionZ.value=i.z,e.connect(hn),e},Us=(i,t,e=1,n=hn,s=0,r=0,a)=>{let l=ji[i];if(!qt||!l||Uu>26)return null;let u=qt.createBufferSource(),h=qt.createGain();if(u.buffer=l,u.playbackRate.value=e,h.gain.value=t,s){let f=qt.createBiquadFilter();f.type="lowpass",f.frequency.value=s,u.connect(f).connect(h)}else u.connect(h);return h.connect(n),Uu++,u.onended=()=>{Uu--,h.disconnect()},u.start(0,r,a),u},Fs=(i,t=70,e=28,n=.3)=>{let s=qt.currentTime,r=qt.createOscillator(),a=qt.createGain();r.frequency.setValueAtTime(t,s),r.frequency.exponentialRampToValueAtTime(e,s+n),a.gain.setValueAtTime(i,s),a.gain.exponentialRampToValueAtTime(.001,s+n),r.connect(a).connect(hn),r.start(s),r.stop(s+n)},ai=(i,t,e,n,s,r="bandpass")=>{let a=qt.currentTime,l=qt.createBufferSource(),u=qt.createBiquadFilter(),h=qt.createGain();l.buffer=sr,u.type=r,u.frequency.setValueAtTime(t,a),u.frequency.exponentialRampToValueAtTime(e,a+n),h.gain.setValueAtTime(s,a),h.gain.exponentialRampToValueAtTime(.001,a+n),l.connect(u).connect(h).connect(i),l.start(a,Math.random()*2),l.stop(a+n)},Pv=()=>{let t=qt.createBuffer(1,8192,qt.sampleRate),e=t.getChannelData(0),n=0;for(let s=0;s<12;s++){let r=(s+F(-.05,.05))/12*8192,a=[1,.72,.9,.68,.95,.75,1,.66,.86,.74,.93,.7][s];for(let l=0;l<8192*.3;l++){let u=l/682.6666666666666;e[Math.floor(r+l+8192)%8192]+=a*(Math.exp(-u*2.4)*Math.sin(u*5.6+Math.exp(-u*4)*2.5)+.3*Math.exp(-u*5)*(Math.random()*2-1))}}for(let s of e)n=Math.max(n,Math.abs(s));for(let s=0;s<8192;s++)e[s]/=n;return t},Dt={get tap(){return{X:qt,out:hn,end:qt&&Dt.last}},async start(){if(qt)return qt.resume();qt=new AudioContext;let i=qt.createDynamicsCompressor(),t=qt.createDynamicsCompressor(),e=qt.createGain();i.threshold.value=-12,i.ratio.value=2.5,i.attack.value=.012,i.release.value=.18,t.threshold.value=-5,t.knee.value=0,t.ratio.value=20,t.attack.value=.001,t.release.value=.09,e.gain.value=.72,hn=qt.createGain(),hn.gain.value=.9,hn.connect(i).connect(t).connect(e).connect(qt.destination),Dt.last=e;let n=(u,h,f,c=0)=>{let o=Math.floor(qt.sampleRate*u),m=qt.createBuffer(2,o,qt.sampleRate),d=qt.createConvolver(),b=qt.createGain();for(let v of[0,1]){let p=m.getChannelData(v),y=0;for(let S=0;S<o;S++){let x=S/o;y+=(Math.random()*2-1-y)*(1-h*(.4+x*.6)),p[S]=S<c*qt.sampleRate?0:y*(1-x)**3}}return d.buffer=m,b.gain.value=f,b.connect(d).connect(hn),b};qa=n(.22,.35,.5),$l=n(2.6,.93,1.1,.05),Xa=qt.createGain(),Xa.connect(t),sr=qt.createBuffer(1,qt.sampleRate*3,qt.sampleRate);let s=sr.getChannelData(0);for(let u=0;u<s.length;u++)s[u]=Math.random()*2-1;ir=qt.createGain(),ir.connect(hn),Lu=vs(sr,0,0,0),Lu.f.value=90,yi=(u,h,f,c="sine",o=0,m=hn,d)=>{let b=qt.currentTime+o,v=qt.createOscillator(),p=qt.createGain();v.type=c,v.frequency.setValueAtTime(u,b),d&&v.frequency.exponentialRampToValueAtTime(d,b+h),p.gain.setValueAtTime(1e-4,b),p.gain.linearRampToValueAtTime(f,b+.004),p.gain.exponentialRampToValueAtTime(1e-4,b+h),v.connect(p).connect(m),v.start(b),v.stop(b+h+.02)},Du=vs(sr,0,0,0);let r=qt.createWaveShaper(),a=new Float32Array(257);for(let u=0;u<257;u++)a[u]=Math.tanh((u/128-1)*1.8);r.curve=a;let l=qt.createGain();l.gain.value=.55,r.connect(l).connect(ir),Jl=vs(Pv(),0,0,0,r);for(let[u,h]of Cv)h.then(f=>f&&qt.decodeAudioData(f.slice(0)).then(c=>{ji[u]=c,u==="cabin"&&(Nu=vs(c,.1,9.1,0,ir)),u==="engine"&&(Dt.rec=vs(c,.1,6.9,0,ir)),u==="fire"&&(lf=vs(c,.1,6.1,0))},()=>{}))},ears(i,t){if(!qt)return;let e=qt.listener;e.forwardX?(e.forwardX.value=i.x,e.forwardY.value=i.y,e.forwardZ.value=i.z,e.upX.value=t.x,e.upY.value=t.y,e.upZ.value=t.z):e.setOrientation(i.x,i.y,i.z,t.x,t.y,t.z)},fly(i,t,e,n,s,r=1){if(!qt)return;let a=qt.currentTime,l=.12;if(Jl.r.setTargetAtTime((1500+i*1500)/120*8192/qt.sampleRate,a,l),Jl.g.setTargetAtTime(r*(.055+t*.085),a,l),Jl.f.setTargetAtTime(700+t*2600+i*700,a,l),Dt.rec?.g.setTargetAtTime(r*(.055+t*.055),a,l),Dt.rec?.f.setTargetAtTime(2500+t*5e3,a,l),Dt.rec?.r.setTargetAtTime(.72+i*.42,a,l),Nu?.g.setTargetAtTime(r*.13,a,l),Nu?.r.setTargetAtTime(.8+i*.35,a,l),Du.g.setTargetAtTime(r*St((e-60)/160)**1.6*.1+r*St(Math.abs(n)-1.5,0,5)*.03,a,.1),Du.f.setTargetAtTime(420+e*9,a,.1),lf?.g.setTargetAtTime(s*.22,a,.2),r===1&&Math.abs(n)>3.4&&a>of){of=a+F(.35,1.1);let u=F(95,210);yi(u,F(.12,.3),.05,"sawtooth",0,qa,u*F(.8,1.3))}},air(i,t){if(!qt)return;let e=qt.currentTime;if(Lu?.g.setTargetAtTime(i*1.5,e,.05),t&&e>af){af=e+.85;for(let n of[0,.16])yi(720,.1,.05,"square",n)}},others(i){if(!qt||!ji.engine)return;for(;Kl.length<3;){let e=qt.createPanner();e.panningModel="HRTF",e.distanceModel="inverse",e.refDistance=38,e.rolloffFactor=1.25,e.connect(hn);let n=vs(ji.engine,.1+Kl.length*.4,6.9,0,e);Kl.push({n:e,l:n})}let t=qt.currentTime;Kl.forEach(({n:e,l:n},s)=>{let r=i[s];if(n.g.setTargetAtTime(r?.75:0,t,.15),!r)return;let a=Math.hypot(r.p.x,r.p.y,r.p.z)||1;e.positionX.setTargetAtTime(r.p.x,t,.03),e.positionY.setTargetAtTime(r.p.y,t,.03),e.positionZ.setTargetAtTime(r.p.z,t,.03);let l=-(r.v.x*r.p.x+r.v.y*r.p.y+r.v.z*r.p.z)/a;n.r.setTargetAtTime((r.big?.82:1.15)*St(340/(340-St(l,-220,220)),.6,2.2),t,.06),n.f.setTargetAtTime(St(7e3-a*12,700,7e3),t,.1)})},guns(i){if(!(!qt||!ji.gun)){if(i&&!Wr)Wr=[[1.12,1],[1.27,.8],[.81,.9]].map(([t,e],n)=>{let s=qt.createBiquadFilter();s.type="highshelf",s.frequency.value=2600,s.gain.value=n===2?0:11,s.connect(hn);let r=vs(ji.gun,.0035,.4575,0,s);return r.g.setValueAtTime(e*.92,qt.currentTime),r.r.value=t,r.f.value=n===2?1500:15e3,r}),Us("gun",.9,1,qa,0,0,.3),Fs(1.1,120,42,.16);else if(!i&&Wr){for(let t of Wr)t.g.setTargetAtTime(0,qt.currentTime,.012),setTimeout(()=>t.stop(),120);Wr=null,Us("guntail",1.3,1),Us("guntail",.7,.8,$l);for(let t=0;t<5;t++)yi(F(2600,5200),.07,.022,"triangle",.08+t*F(.03,.07),qa)}Wr?ir.gain.setTargetAtTime(.35,qt.currentTime,.03):ir.gain.setTargetAtTime(1,qt.currentTime,.3)}},knock(){qt&&(Fs(.85,130,48,.06),ai(qa,5200,1800,.03,.5))},bite(){qt&&(yi(1500,.035,.13,"triangle",0,hn,700),ai(hn,5200,2600,.03,.28))},down(){qt&&(Fs(1.2,105,24,.7),yi(392,.5,.05,"triangle",.05),yi(587,.8,.05,"triangle",.16))},switch(i=!0){qt&&(ai(hn,i?4200:3e3,1500,.022,.5),yi(i?340:260,.045,.12,"square",.004,hn,120))},hover(){qt&&ai(hn,3e3,2200,.014,.13)},slow(){qt&&(yi(150,1.1,.16,"sine",0,hn,38),ai(hn,900,120,.9,.25,"lowpass"))},power(i){qt&&(Fs(i?1.3:.5,i?60:90,i?130:30,.4),(i?[330,440,660]:[440,330]).forEach((t,e)=>yi(t,.35,.09,"triangle",e*.08)),i&&ai(hn,500,5e3,.45,.4))},train(i,t=0){if(!qt||!sr)return;if(!Qi){let n=qt.createPanner();n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=55,n.rolloffFactor=1.3,n.connect(hn),Qi={n,l:vs(sr,0,0,0,n)},Qi.l.f.value=900}let e=qt.currentTime;if(!i||Math.hypot(i.x,i.y,i.z)>1500)return void Qi.l.g.setTargetAtTime(0,e,.2);Qi.n.positionX.setTargetAtTime(i.x,e,.03),Qi.n.positionY.setTargetAtTime(i.y,e,.03),Qi.n.positionZ.setTargetAtTime(i.z,e,.03),e>rf&&(rf=e+St(3.2/Math.max(t,1),.16,1),Qi.l.g.cancelScheduledValues(e),Qi.l.g.setTargetAtTime(1.5,e,.012),Qi.l.g.setTargetAtTime(.22,e+.06,.05))},whistle(i){if(!qt)return;let t=qr(i.clone().setLength(Math.min(i.length(),260)),120);for(let[e,n]of[[0,.5],[.75,1.5]])for(let s of[415,523,622])yi(s,n,.22,"triangle",e,t,s*.97),yi(s*2,n,.05,"sine",e,t,s*1.94)},steam(i){qt&&ai(qr(i,90),5200,2400,1.8,1.1,"highpass")},hit(i){if(!qt)return;let t=qr(i,90);ai(t,3400,1300,.07,.7)},clang(i=1){if(qt){ai(hn,2600,500,.16,.9*i),Fs(.8*i,160,60,.16);for(let t of[830,1270,2110]){let e=qt.currentTime,n=qt.createOscillator(),s=qt.createGain();n.type="triangle",n.frequency.value=t*F(.9,1.1),s.gain.setValueAtTime(.1*i,e),s.gain.exponentialRampToValueAtTime(.001,e+.28),n.connect(s).connect(hn),n.start(e),n.stop(e+.3)}}},whizz(i){qt&&ai(qr(i,6),2600,700,.16,.8)},rocket(){qt&&(Us("rocket",1.9,.8),Us("rocket",.8,.6,$l),Fs(1.2,150,36,.35),ai(hn,1800,260,.9,.7,"lowpass"),Fs(.7,90,34,.3))},boom(i,t=1){if(!qt)return;let e=Math.hypot(i.x,i.y,i.z),n=St(9e3-e*6,700,9e3),s=qr(i,130*t);setTimeout(()=>{Us(e<500?"boom3":"boom1",1.9*t,F(.72,.92),s,n),Us("boom2",1.5,F(.9,1.15),s,n);let r=qt.createGain();r.gain.value=St(1.1-e/1100,.15,1),r.connect($l),Us("boom1",.8*t,F(.6,.75),r),e<260&&ai(s,7e3,900,.12,1.6*t,"highpass"),e<450&&Fs((1-e/450)*1.2,62,22,.8)},Math.min(900,e/700*1e3))},pass(i){if(!qt||!ji.engine)return;let t=qr(i,45),e=qt.createBufferSource(),n=qt.createGain(),s=qt.currentTime;e.buffer=ji.engine,e.playbackRate.setValueAtTime(1.75,s),e.playbackRate.exponentialRampToValueAtTime(1.05,s+.8),n.gain.setValueAtTime(.01,s),n.gain.linearRampToValueAtTime(2.2,s+.3),n.gain.exponentialRampToValueAtTime(.001,s+1.7),e.connect(n).connect(t),e.start(s,.5),e.stop(s+1.8)},say(i,t){if(!qt||!ji["radio/"+i])return;let e=qt.currentTime;if(e<cf&&!t)return;try{t&&uf?.stop()}catch{}let n=ji["radio/"+i],s=qt.createBufferSource();s.buffer=n,s.connect(Xa),Xa.gain.value=1,ai(Xa,2400,1900,.05,.35),s.start(e+.05),cf=e+n.duration+1.2,uf=s,hn.gain.setTargetAtTime(.62,e,.05),hn.gain.setTargetAtTime(.9,e+n.duration,.2)},beep(i=880,t=.09,e=.16){if(!qt)return;let n=qt.currentTime,s=qt.createOscillator(),r=qt.createGain();s.frequency.value=i,r.gain.setValueAtTime(e,n),r.gain.exponentialRampToValueAtTime(.001,n+t),s.connect(r).connect(hn),s.start(n),s.stop(n+t)},quiet(){qt?.suspend()},loud(){qt?.resume()}};var hf=j(0,1,0),Iv={loco:"loco",tiger:"tiger",box:"cars",fuel:"cars",flat:"cars",flak:"cars",gun:"cars"};async function xs(i,t="train.bin",e=Iv,n=["loco","tiger","gun"],s=24,r=0){await Xl(t);let a={};await Promise.all([...new Set(Object.values(e))].map(async o=>{a[o]=await Hn(o+".webp")}));let l="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=dm; vS=0.;",u={},h=new Me,f=j(1,1,1),c=j();for(let o in e)u[o]=(n.includes(o)?["","_low"]:[""]).map(m=>{let d=Ci(o+m,!0),b={};for(let p of["r0","r1","r2","dm"])b[p]=new un(new Float32Array(s*4),4),b[p].setUsage(Fn),d.setAttribute(p,b[p]);d.instanceCount=0;let v=new re(d,Ae("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",l,Yl(!1),{side:Ve,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm;",def:"uniform sampler2D uA;",u:{uA:{value:a[e[o]]}}}));return v.frustumCulled=!1,v.renderOrder=-6,v.visible=!1,i.add(v),{g:d,t:b,m:v,n:0,N:s}});return{begin(){for(let o in u)for(let m of u[o])m.n=0},put(o,m,d,b,v={},p=1){c.copy(m).sub(b),f.set(p,p*(v.sy??1),p);let y=c.length()/p-r,S=u[o],x=S[y<(an?230:480)?0:S.length-1];if(x.n>=x.N)return;h.compose(c,d,f);let _=h.elements,M=x.n++;x.t.r0.setXYZW(M,_[0],_[4],_[8],_[12]),x.t.r1.setXYZW(M,_[1],_[5],_[9],_[13]),x.t.r2.setXYZW(M,_[2],_[6],_[10],_[14]),x.t.dm.setXYZW(M,0,v.soot||0,v.flash||0,0)},end(){for(let o in u)for(let m of u[o])if(m.g.instanceCount=m.n,m.m.visible=m.n>0,m.n)for(let d in m.t)m.t[d].needsUpdate=!0}}}var df={loco:120,flak:30,box:38,fuel:22,flat:48},Lv={L:"loco",F:"flak",B:"box",T:"fuel",P:"flat"},Fu=6400;function ff(i){let{G:t,me:e,fx:n,on:s,W:r,L:a,shake:l,after:u,shoot:h,fires:f}=i,c=j(),o=j(),m=j(),d=j(),b=new ye,v=new Me,p=null,y=null,S=[],x=null,_=!1,M=!1,g=0,w=0,P=0,T=0,U=()=>K.cars,D=A=>A.state==="fly",B=A=>be[A.k].len/2,q=A=>{let O=B(A)*.62;p.spot(A.s+O,c),p.spot(A.s-O,o),A.p.copy(c).add(o).multiplyScalar(.5),A.fw.copy(c).sub(o).normalize(),v.lookAt(o.set(0,0,0),A.fw,hf),A.q.setFromRotationMatrix(v),A.v>1&&A.q.multiply(b.setFromAxisAngle(o.set(0,0,1),Math.sin(t.t*3.1+A.i*1.7)*.006)),A.qi.copy(A.q).invert(),A.v2.copy(A.fw).multiplyScalar(A.v)},K={cars:[],get R(){return p},get ready(){return!!p},wrecks:()=>S,equip(A,O){p=A,y=O},get stock(){return y},get head(){return K.cars[0]},get tail(){return K.cars[K.cars.length-1]},dir(A){let O=K.cars.find(D)||K.cars[0];return A.copy(O.fw).setY(0).normalize()},start(A=!0){A&&(n.clear(),p.clean()),x&&n.drop(x),S=[],x=null,_=M=!1,g=0,T=0;let O=[...a().cars].map(G=>Lv[G]),V=p.end-Fu;return K.cars=O.map((G,it)=>{it&&(V-=B({k:O[it-1]})+B({k:G})+.35);let wt={k:G,i:it,s:V,v:a().rail,car:!0,big:!0,p:j(),v2:j(),fw:j(),q:new ye,qi:new ye,aimq:new ye,state:"fly",wound:0,flash:0,soot:0,gun:F(2,4),burst:0,seed:F(0,9),free:!1};return q(wt),wt}),t.togo=Fu,K.cars},nearest(A){let O=null,V=1e9;for(let G of K.cars)if(D(G)){let it=G.p.distanceTo(A);it<V&&(V=it,O=G)}return O&&{f:O,r:V}},dist(A,O){c.copy(O).sub(A.p).applyQuaternion(A.qi);let V=B(A);return c.z-=St(c.z,-V,V),c.y-=St(c.y,0,4*Ke),c.length()},hurt(A,O,V){D(A)&&(A.flash=.5,A.wound+=O/(df[A.k]*a().tough),A.soot=St(A.wound*.8),A.wound>.45&&!A.burning&&(A.burning=!0,t.score+=100,A.k==="loco"&&Dt.steam?.(c.copy(A.p).sub(e.p))),A.wound>=1&&K.kill(A))},kill(A){if(!D(A))return;A.state="gone",A.burst=0,t.free||t.left--,t.kills++,t.down++,t.run=t.t-(t.lastKill??-99)<9?(t.run||1)+1:1,t.lastKill=t.t,t.score+={loco:2500,fuel:1e3,box:800,flat:1200,flak:1e3}[A.k]*Math.min(t.run,5),Dt.down(),s.pulse(.9,160);let O=A.p.distanceTo(e.p),V=o.copy(A.p).add(j(0,3*Ke,0)).clone(),G=A.v2.clone().multiplyScalar(.5),it={fuel:4.4,box:3.6,loco:3.6,flat:2.6,flak:2.3}[A.k];if(O<700&&(A.k==="fuel"||A.k==="loco"||!t.left&&!t.free)&&(t.slow=Math.max(t.slow||0,t.left||t.free?.55:1.6)),n.boom(V,G,it),Dt.boom(c.copy(V).sub(e.p),A.k==="flak"?1.1:1.7),l(V,520),p.hole(A.p,6+it*2.4),f.push({p:A.p.clone(),t:70,n:0,k:A.k==="fuel"?1.8:1.1}),A.k==="fuel")for(let R=0;R<4;R++){let z=V.clone().addScaledVector(A.fw,F(-15,15)).add(j(F(-8,8),F(4,24),F(-8,8)));u(.12+R*.13,()=>n.boom(z,j(0,9,0),F(2,3.1)))}if(A.k==="box")for(let R=0;R<5;R++)u(.2+R*F(.16,.3),()=>{let z=A.p.clone().add(j(F(-11,11),F(3,17),F(-11,11)));n.boom(z,j(0,8,0),F(.8,1.5)),Dt.boom(c.copy(z).sub(e.p),.7),n.spark(z,j(0,20,0),8)});if(A.k==="loco")for(let R=0;R<16;R++)n.puff(V,j(F(-14,14),F(12,34),F(-14,14)),4,F(22,40),F(3,7),{c:[.62,.64,.66],a:.75,drag:1.1});let wt=(R,z,I=0)=>{let C=Math.random()<.5?-1:1;S.push({k:R,p:A.p.clone().add(j(0,I,0)),q:A.q.clone(),v:A.v2.clone().multiplyScalar(.8).add(j(-A.fw.z,0,A.fw.x).multiplyScalar(C*F(2,6))).add(j(0,z,0)),ax:A.fw.clone(),w:C*F(.8,2),rest:!1,h:(R==="gun"||R==="tiger"?.3:1.1)*Ke,t:0})};wt(A.k,A.k==="loco"?3.5:F(8,14)),A.k==="flat"&&wt("tiger",F(11,17),1.6*Ke),A.k==="flak"&&wt("gun",F(16,24),1.6*Ke);let Bt={fuel:.7,box:.5,loco:.25,flat:.15,flak:.2}[A.k];for(let R of K.cars)if(D(R)&&Math.abs(R.i-A.i)<=1){let z=Math.min(Bt*(R.k==="loco"?.4:1),A.k==="fuel"?1:.92-R.wound)*df[R.k]*a().tough;z>0&&u(.28,()=>K.hurt(R,z,A.p))}let lt=K.cars[A.i+1];lt&&(lt.free=!0),A.k==="loco"?(t.free||(t.stopped=!0),K.halt=t.t,x&&(n.drop(x),x=null),s.shout(t.left||t.free?"\u05D4\u05E7\u05D8\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3! \u05D4\u05E8\u05DB\u05D1\u05EA \u05E0\u05E2\u05E6\u05E8\u05EA":"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!",2.4,"#ffd45e"),Dt.say("t_loco",!0)):(s.shout(!t.left&&!t.free?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!":{fuel:"\u05DE\u05DB\u05DC\u05D9\u05EA \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D4!",box:"\u05E7\u05E8\u05D5\u05DF \u05EA\u05D7\u05DE\u05D5\u05E9\u05EA \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!",flat:"\u05D8\u05E0\u05E7 \u05D4\u05D5\u05E9\u05DE\u05D3!",flak:"\u05EA\u05D5\u05EA\u05D7 \u05E0\u05F4\u05DE \u05D4\u05D5\u05E9\u05DE\u05D3!"}[A.k]+(t.free?"":` \u05E0\u05E9\u05D0\u05E8\u05D5 ${t.left}`),1.9,"#ffd45e"),t.left===1&&!t.free?Dt.say("t_last",!0):(t.left||t.free)&&Dt.say(A.k==="fuel"?"t_fuel":A.k==="flak"?"t_flak":g++%2?"t_hit2":"t_hit1")),t.run>1&&(t.left||t.free)&&u(.7,()=>s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][t.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.2,"#ff8a4a"))},update(A,O){P-=A;let V=K.cars[0];for(let G of K.cars){if(!D(G))continue;G.flash=Math.max(0,G.flash-A*5);let it=K.cars[G.i-1];G.i?!G.free&&D(it)?(G.s=it.s-B(it)-B(G)-.35,G.v=it.v):(G.v=Math.max(0,G.v-A*3.6),G.s+=G.v*A,G.v>2&&Math.random()<A*14&&n.puff(o.copy(G.p).add(j(F(-1.5,1.5),.3,F(-3,3))),j(F(-3,3),F(2,6),F(-3,3)),.35,.1,.3,{kind:3,c:[1,.6,.2],a:.8})):(G.v+=St(a().rail-G.v,-A*4,A*1.5),G.s+=G.v*A),(G.v||G.dirty!==!1)&&(q(G),G.dirty=G.v>0),G.burning&&Math.random()<A*16&&(o.set(F(-1,1)*Ke,3.2*Ke,F(-4,4)*Ke).applyQuaternion(G.q).add(G.p),n.puff(o,c.set(0,F(3,6),0).addScaledVector(G.v2,.7),1.6,4.5,F(.35,.6),{kind:1,a:1,drag:.3}),Math.random()<.4&&n.puff(o,c.set(1,6,0).addScaledVector(G.v2,.5),2,12,3.5,{a:.55})),G.k==="flak"&&ut(G,A,O)}if(V&&D(V)){if(o.set(0,5.2*Ke,-9.9*Ke).applyQuaternion(V.q).add(V.p),!x&&(x=n.trail({w0:3.6,w1:56,life:28,a:1,c:[.04,.04,.043],gap:13}),x))for(let G=30;G>0;G--){let it=G*13/Math.max(V.v,5);p.spot(V.s+9.9*Ke-G*13,c),c.y+=7*Ke+it*4.6,n.lay(x,c),x.k[0].t=it}if(x){for(let G of x.k)G.p.y+=A*4.6,G.p.x+=A*.8;c.copy(o).y+=2+Math.sin(t.t*9)*.25,n.lay(x,c,.85+.15*Math.sin(t.t*9))}if((w-=A)<0){w=.22,n.puff(o,c.set(F(-1,1),11,F(-1,1)).addScaledVector(V.v2,.8),.9,F(6,9),1.9,{c:[.16,.16,.165],a:.6,drag:1.2});for(let G of[-1,1])Math.random()<.5&&n.puff(o.set(G*1.9*Ke,.9*Ke,-8*Ke).applyQuaternion(V.q).add(V.p),c.set(G*5,.8,0).applyQuaternion(V.q).addScaledVector(V.v2,.9),.5,3,.8,{c:[.7,.72,.74],a:.4,drag:1.6})}t.togo=Math.max(0,p.end-V.s)}if(t.mode==="fly"&&!t.closing&&!t.free&&(!_&&!t.stopped&&t.togo<Fu/2&&(_=!0,Dt.say("t_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05EA\u05D7\u05E0\u05D4",1.8)),!M&&!t.stopped&&t.togo<1300&&(M=!0,Dt.say("t_near",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DB\u05DE\u05E2\u05D8 \u05D1\u05EA\u05D7\u05E0\u05D4!",2.2,"#ff9a7a"),Dt.whistle?.(c.copy(V.p).sub(e.p))),!t.stopped&&t.togo<=5?(Dt.say("t_lose",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D2\u05D9\u05E2\u05D4 \u05DC\u05EA\u05D7\u05E0\u05D4",3,"#ff9a7a"),i.finish(!1)):t.left<=0&&i.finish(!0)),O&&P<0){for(let G of K.cars)if(D(G)&&(c.copy(e.p).sub(G.p),c.y<22&&Math.hypot(c.x,c.z)<16)){P=9,t.score+=300,t.shake=Math.max(t.shake,.35),s.pulse(.8,180),s.shout("\u05DE\u05E2\u05D1\u05E8 \u05E0\u05DE\u05D5\u05DA! +300",1.2,"#7dffb0");break}}for(let G of S){if(G.t+=A,G.rest)continue;G.v.y-=9.8*1.3*A,G.p.addScaledVector(G.v,A),G.q.premultiply(b.setFromAxisAngle(G.ax,G.w*A));let it=r.h(G.p.x,G.p.z)+G.h;G.p.y<it?(G.p.y=it,G.v.y<-5?(n.puff(G.p,j(0,6,0),5,17,2.6,{c:[.24,.19,.14],a:.55}),G.v.y*=-.22,G.w*=.5):(G.v.y=0,G.w*=Math.exp(-A*5)),G.v.x*=Math.exp(-A*2.4),G.v.z*=Math.exp(-A*2.4),G.v.lengthSq()<.4&&G.t>2&&(G.rest=!0)):Math.random()<A*14&&n.puff(G.p,c.copy(G.v).multiplyScalar(.6),1.4,5,.5,{kind:1,a:.9})}},draw(A){if(p){if(p.begin(),y.begin(),K.cars.length)for(let O of K.cars){if(!D(O))continue;y.put(O.k,O.p,O.q,A,O,Ke),O.k==="flat"&&y.put("tiger",c.set(0,1.55*Ke,0).applyQuaternion(O.q).add(O.p),O.q,A,O,Ke),O.k==="flak"&&y.put("gun",c.set(0,1.5*Ke,0).applyQuaternion(O.q).add(O.p),O.aimq,A,O,Ke);let V=Math.atan2(O.fw.x,O.fw.z);d.copy(O.p),d.y-=.18,d.x+=1.6*Ke,d.z-=1.15*Ke,p.shadow(d,V,3.3*Ke,B(O)+.3,.62)}for(let O of S)y.put(O.k,O.p,O.q,A,{soot:1},Ke)}},last(){y?.end()},hide(){y&&(y.begin(),y.end())}},ut=(A,O,V)=>{c.copy(e.p).sub(A.p);let G=c.length(),it=Math.atan2(-c.x,-c.z);if(b.setFromAxisAngle(hf,it),A.aimq.slerp(b,tn(O,3.2)),A.gun-=O,A.flash>0&&(A.gun=Math.max(A.gun,1.6),A.burst=0),!V||t.calm>0||G>950||G<90||A.gun>0)return;if(!A.burst){if(t.guns>=(t.level>1?2:1)||t.rest>0)return;A.burst=Math.round(F(8,13))}t.guns++,A.gun=.075,--A.burst<=0&&(A.burst=0,A.gun=F(3,6),t.rest=[2.2,1.5,.8][t.level]);let wt=A.burst%2?1:-1;if(m.set(wt*.62,3.9+(A.burst%4>1?.4:0),-2.2).multiplyScalar(Ke).applyQuaternion(A.aimq).add(A.p),h(m,A.v2,640,a().aim*1.5,.55,"flak"),A.burst===1&&G<800&&e.p.y-A.p.y>90){o.copy(e.p).addScaledVector(e.vel,1.1).add(d.randomDirection().multiplyScalar(75));let Bt=o.clone();u(.8,()=>n.flak(Bt))}};return K}var pf=j(0,1,0),mf=an||on,Ql={jeep:{hp:5,v:17,pts:300,k:.8},truck:{hp:9,v:12,pts:400,k:1.25},scout:{hp:11,v:15,pts:500,k:1},half:{hp:13,v:11,pts:600,k:1.2},panz:{hp:22,v:7,pts:1e3,k:1.6},post:{hp:12,v:0,pts:700,k:1.3}},gf=[["road",["jeep","jeep","jeep"]],["road",["scout","truck","truck","truck","half"]],["field",["panz","panz","panz"]],["road",["jeep","jeep"]],["road",["half","half","truck","truck"]],["stand",["post"]],["road",["panz","panz","panz","truck"]],["field",["half","panz","half"]],["road",["truck","truck","truck","truck"]],["stand",["post"]],["road",["jeep","scout","jeep"]]];function vf(i){let{G:t,me:e,fx:n,on:s,W:r,shake:a,after:l,shoot:u,fires:h}=i,f=j(),c=j(),o=j(),m=j(),d=new ye,b=new Me,v=null,p=null,y=null,S=[],x=[],_=0,M=2,g=0,w=0,P=10,T=[],U=R=>R[Math.floor(Math.random()*R.length)],D=R=>R.state==="fly",B=(R,z,I)=>{let C=R.path,k=C.length;if(k){let J=C[k-1],X=Math.hypot(z-J.x,I-J.z);if(X<.6)return;C.push({x:z,z:I,s:J.s+X})}else C.push({x:z,z:I,s:0})},q=(R,z,I)=>{let C=v.e[z],k=C.p;for(let J=0;J<k.length;J++){let X=k[I?k.length-1-J:J];B(R,X[0],X[1])}R.at=I?C.a:C.b,R.last=z},K=R=>{let z=R.path,I=z[z.length-1],C=z[Math.max(0,z.length-2)],k=I.x-C.x,J=I.z-C.z,X=Math.hypot(k,J)||1,$=null,Y=-9;for(let pt of v.at[R.at]){if(pt===R.last)continue;let Q=v.e[pt],tt=Q.b===R.at,dt=tt?Q.p[Q.p.length-2]:Q.p[1],ft=dt[0]-I.x,Ct=dt[1]-I.z,Lt=(ft*k+Ct*J)/(Math.hypot(ft,Ct)||1)/X+F(0,.9)-v.h[pt]*.13;Lt>Y&&(Y=Lt,$=[pt,tt])}if(!$){let pt=v.e[R.last];$=[R.last,pt.b===R.at]}q(R,...$)},ut=(R,z,I)=>{let C=R.path,k=R.i||0;for(;k>0&&C[k].s>z;)k--;for(;k<C.length-2&&C[k+1].s<z;)k++;R.i=k;let J=C[k],X=C[Math.min(C.length-1,k+1)],$=X.s>J.s?St((z-J.s)/(X.s-J.s)):0;return I.x=$t(J.x,X.x,$),I.z=$t(J.z,X.z,$),I},A=(R,z)=>Math.hypot(R-e.p.x,z-e.p.z),O=(R,z,I,C)=>{let k=null,J=1e9;for(let X=0;X<26;X++){let $=U(R),[Y,pt]=z($),Q=A(Y,pt),tt=Q<I?(I-Q)*4:Q>C?Q-C:0;for(let dt of S)dt.men[0]&&(tt+=Math.max(0,330-Math.hypot(dt.men[0].p.x-Y,dt.men[0].p.z-pt)));tt<J&&(J=tt,k=$)}return k},V=(R,z)=>{let[I,C]=gf[_++%gf.length],k={kind:I,v:0,s:0,men:[],t:0,gap:0,quick:0,seed:F(0,9)};if(I==="road"){let J=O(v.long,$=>v.e[$].p[0],R,z);k.path=[],q(k,J,Math.random()<.5),k.gap=C[0]==="jeep"?19:25;let X=C.length*k.gap+60;for(let $=0;$<40&&k.path[k.path.length-1].s<X;$++)K(k);k.s=C.length*k.gap}else if(I==="field"){let J=O(v.f,X=>X,R,z);k.f=J,k.len=Math.hypot(J[2]-J[0],J[3]-J[1]),k.way=1,k.s=F(.1,.6)*k.len,k.fw=j((J[2]-J[0])/k.len,0,(J[3]-J[1])/k.len)}else k.c=O(v.s,J=>J,R,z);k.top=Math.min(...C.map(J=>Ql[J].v)),C.forEach((J,X)=>{let $={k:J,i:X,g:k,car:!0,ground:!0,big:!1,p:j(),v:j(),v2:j(),fw:j(0,0,-1),q:new ye,qi:new ye,aimq:new ye,state:"fly",wound:0,flash:0,soot:0,off:0,gun:F(1,5),burst:0,seed:F(0,9)};k.men.push($),t.foes.push($)}),S.push(k),k.v=k.top;for(let J of k.men)it(J,1)},G=(R,z)=>{let I=(be[R.k].len||6)*.36;f.copy(R.p).addScaledVector(R.fw,I),f.y=r.h(f.x,f.z),c.copy(R.p).addScaledVector(R.fw,-I),c.y=r.h(c.x,c.z),R.p.y=(f.y+c.y)/2+.06+(y?.G.visible?.1:0),b.lookAt(o.set(0,0,0),m.copy(f).sub(c),pf),d.setFromRotationMatrix(b),R.q.slerp(d,z),R.g.v>2&&R.q.multiply(d.setFromAxisAngle(o.set(1,0,0),Math.sin(t.t*9+R.seed)*.012)),R.qi.copy(R.q).invert()},it=(R,z)=>{let I=R.g;if(I.kind==="road"){let C=I.s-R.i*I.gap;ut(I,C+2.5,f);let k=f.x,J=f.z;ut(I,C-2.5,f);let X=k-f.x,$=J-f.z,Y=Math.hypot(X,$)||1;R.off=$t(R.off,1.9+(I.quick>0&&R.k==="jeep"?Math.sin(t.t*1.9+R.seed)*3.4:0),tn(z,2));let pt=(k+f.x)/2-$/Y*R.off,Q=(J+f.z)/2+X/Y*R.off;z<1&&z>0?(m.set(pt-R.p.x,0,Q-R.p.z),m.lengthSq()>1e-5&&R.fw.lerp(m.normalize(),tn(z,8)).normalize()):R.fw.set(X/Y,0,$/Y),R.p.x=pt,R.p.z=Q}else if(I.kind==="field"){let C=(R.i-(I.men.length-1)/2)*19;R.p.set(I.f[0]+I.fw.x*I.s-I.fw.z*C,0,I.f[1]+I.fw.z*I.s+I.fw.x*C),R.fw.lerp(m.copy(I.fw).multiplyScalar(I.way),z>=1?1:tn(z,.9)),R.fw.lengthSq()<.01&&R.fw.set(-I.fw.z,0,I.fw.x),R.fw.normalize()}else R.p.set(I.c[0],0,I.c[1]);R.v2.copy(R.fw).multiplyScalar(I.kind==="stand"?0:I.v),R.v.copy(R.v2),G(R,z>=1?1:tn(z,7))},wt={equip(R,z,I){v=R,p=z,y=I,v.at=v.n.map(()=>[]),v.e=v.e.map((C,k)=>{let J=[];for(let X=2;X<C.length;X+=2)J.push([C[X],C[X+1]]);return v.at[C[0]].push(k),v.at[C[1]].push(k),{a:C[0],b:C[1],p:J}}),v.long=v.e.map((C,k)=>k).filter(C=>v.e[C].p.reduce((k,J,X,$)=>X?k+Math.hypot(J[0]-$[X-1][0],J[1]-$[X-1][1]):0,0)>90&&v.h[C]<3)},get ready(){return!!v},get groups(){return S},get hulks(){return x},start(){S=[],x=[],_=0,w=0,P=10,M=2,g=6,T=[];for(let R=0;R<(mf?9:11);R++)V(R<4?420:800,R<4?900:2300);for(let R=0;R<4;R++){let z=O(v.s,I=>I,900,2600);h.push({p:j(z[0],r.h(z[0],z[1])+2,z[1]),t:1e9,n:F(0,1),k:F(.5,.9)})}},dist(R,z){f.copy(z).sub(R.p).applyQuaternion(R.qi);let I=be[R.k].len/2;return f.z-=St(f.z,-I,I),f.y-=St(f.y,0,3),f.length()},hurt(R,z){D(R)&&(R.flash=.5,R.wound+=z/Ql[R.k].hp,R.soot=St(R.wound*.7),R.g.quick=7,R.wound>.5&&!R.burning&&(R.burning=!0),R.wound>=1&&wt.kill(R))},kill(R){if(!D(R))return;let z=Ql[R.k];R.state="gone",t.kills++,t.down++,t.run=t.t-(t.lastKill??-99)<6?(t.run||1)+1:1,t.lastKill=t.t,t.score+=z.pts*Math.min(t.run,8),Dt.down(),s.pulse(.9,140);let I=R.p.distanceTo(e.p),C=R.p.clone().add(j(0,2,0)),k=R.v2.clone().multiplyScalar(.5);if(n.boom(C,k,z.k*1.5),Dt.boom(f.copy(C).sub(e.p),R.k==="panz"?1.6:1.2),a(C,260),y.hole(R.p,4+z.k*3),h.push({p:R.p.clone(),t:40,n:0,k:.34*z.k}),R.k==="truck"&&Math.random()<.6)for(let $=0;$<4;$++)l(.15+$*F(.12,.25),()=>{let Y=R.p.clone().add(j(F(-5,5),F(2,9),F(-5,5)));n.boom(Y,j(0,7,0),F(.6,1.3)),Dt.boom(f.copy(Y).sub(e.p),.7)});I<420&&(R.k==="panz"||t.run===3)&&(t.slow=Math.max(t.slow||0,.4));let J=Math.random()<.5?-1:1,X=R.k==="panz"?F(3,6):R.k==="post"?F(12,18):F(8,15);x.push({k:R.k,p:R.p.clone(),q:R.q.clone(),v:R.v2.clone().multiplyScalar(.9).add(j(-R.fw.z,0,R.fw.x).multiplyScalar(J*F(1,5))).add(j(0,X,0)),ax:Math.random()<.6?R.fw.clone():j(-R.fw.z,0,R.fw.x),w:J*F(1.4,3.4)*(R.k==="panz"?.3:1),rest:!1,t:0}),x.length>(mf?12:20)&&x.shift();for(let $ of R.g.men)D($)&&$.p.distanceTo(R.p)<13&&l(.2,()=>wt.hurt($,Ql[R.k].k*4)),$.g.quick=9;t.run>1?s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][t.run]||`${t.run} \u05D1\u05E8\u05E6\u05E3!`,1.1,"#ff8a4a"):t.kills>=P&&(s.shout(`${P} \u05DE\u05D8\u05E8\u05D5\u05EA!`,1.8,"#ffd45e"),P+=P<50?10:25),g<0&&(g=7,Dt.say(R.k==="panz"?"f_tank":U(["f_hit1","f_hit2","f_hit3"])))},update(R,z){g-=R;for(let I=S.length-1;I>=0;I--){let C=S[I],k=C.men.filter(D);C.t+=R,C.quick-=R;let J=k[0]||C.men[0],X=A(J.p.x,J.p.z);if(!k.length||X>3300&&C.t>10){for(let Y of C.men)D(Y)&&(Y.state="gone");S.splice(I,1),V(750,1700);continue}X<460&&C.kind==="road"&&f.copy(J.p).sub(e.p).dot(e.vel)>0&&(C.quick<0&&X<330&&g<0&&J.k==="jeep"&&(g=9,Dt.say("f_run")),C.quick=Math.max(C.quick,2));let $=C.top*(C.quick>0&&C.kind==="road"?1.5:1);if(C.v+=St($-C.v,-6*R,4*R),C.kind==="road"){C.s+=C.v*R;for(let Y=0;Y<6&&C.path[C.path.length-1].s<C.s+40;Y++)K(C);C.path.length>900&&C.path[400].s<C.s-200&&(C.path.splice(0,400),C.i=0)}else C.kind==="field"&&(C.s+=C.v*C.way*R,C.s>C.len&&(C.way=-1),C.s<0&&(C.way=1));for(let Y of k){Y.flash=Math.max(0,Y.flash-R*5),it(Y,R);let pt=Y.p.distanceToSquared(e.p)<81e4;if(pt&&C.v>3&&C.kind!=="stand"&&Math.random()<R*(Y.k==="panz"||C.quick>0?7:3)&&n.puff(c.copy(Y.p).addScaledVector(Y.fw,-be[Y.k].len*.45).add(j(F(-1,1),.5,F(-1,1))),j(F(-1,1),1.6,F(-1,1)),1.1,F(5,8),F(1.4,2.4),{c:[.34,.28,.2],a:.34,drag:1}),Y.burning&&Math.random()<R*12&&n.puff(c.copy(Y.p).add(j(F(-1,1),2.4,F(-1,1))),f.set(0,5,0).addScaledVector(Y.v2,.6),1.1,3.4,.45,{kind:1,a:1,drag:.3}),Y.k==="post")lt(Y,R,z);else if(Y.k==="panz"&&(Y.gun-=R)<0&&C.kind==="field"&&(Y.gun=F(4,9),f.set(0,3,-7.2).multiplyScalar(ri).applyQuaternion(Y.q).add(Y.p),pt||Y.p.distanceToSquared(e.p)<4e6)){n.boom(f.clone(),Y.fw.clone().multiplyScalar(14),.42),Dt.boom(c.copy(f).sub(e.p),.5);let Q=Y.p.clone().addScaledVector(Y.fw,F(300,420)).add(j(F(-50,50),0,F(-50,50)));l(.7,()=>Bt(Q,.8))}}}if((M-=R)<0){M=F(1.2,4);let I=O(v.s,C=>C,350,1500);Bt(j(I[0]+F(-20,20),0,I[1]+F(-20,20)),F(.8,1.4))}for(let I of x){if(I.t+=R,I.rest)continue;I.v.y-=13*R,I.p.addScaledVector(I.v,R),I.q.premultiply(d.setFromAxisAngle(I.ax,I.w*R));let C=r.h(I.p.x,I.p.z)+.3;I.p.y<C?(I.p.y=C,I.v.y<-5?(n.puff(I.p,j(0,5,0),3,11,2,{c:[.24,.19,.14],a:.5}),I.v.y*=-.25,I.w*=.5):(I.v.y=0,I.w*=Math.exp(-R*6)),I.v.x*=Math.exp(-R*2.4),I.v.z*=Math.exp(-R*2.4),I.v.lengthSq()<.4&&I.t>2&&(I.rest=!0)):Math.random()<R*14&&n.puff(I.p,f.copy(I.v).multiplyScalar(.6),1,3.6,.5,{kind:1,a:.9})}},draw(R,z){let I=(C,k,J)=>{m.copy(C.p),m.y+=.12,m.x+=.9,m.z-=.65,y.shadow(m,Math.atan2(C.fw.x,C.fw.z),J,k,.6)};for(let C of S)for(let k of C.men){if(!D(k))continue;let J=k.p.distanceToSquared(R);J>9e6||(k.k==="post"?z.put("gun",k.p,k.aimq,R,k,ri):k.k==="panz"?z.put("tiger",k.p,k.q,R,k,ri):p.put(k.k,k.p,k.q,R,k,ri),J<17e5&&I(k,be[k.k].len/2+.3,(k.k==="panz"?2.4:1.7)*ri))}for(let C of x)C.k==="post"?z.put("gun",C.p,C.q,R,{soot:1},ri):C.k==="panz"?z.put("tiger",C.p,C.q,R,{soot:1},ri):p.put(C.k,C.p,C.q,R,{soot:1},ri)},begin(){p?.begin()},last(){p?.end()},hide(){S=[],x=[],p&&(p.begin(),p.end())}},Bt=(R,z)=>{R.y=r.h(R.x,R.z)+1,n.boom(R,j(0,6,0),z),Dt.boom(f.copy(R).sub(e.p),.6*z),i.dirt(R,6,.7*z),y.hole(R,4*z)},lt=(R,z,I)=>{f.copy(e.p).sub(R.p);let C=f.length();if(d.setFromAxisAngle(pf,Math.atan2(-f.x,-f.z)),R.aimq.slerp(d,tn(z,3)),R.gun-=z,!I||C>1300||C<70||R.gun>0)return;R.burst||(R.burst=Math.round(F(7,13))),R.gun=.085,--R.burst<=0&&(R.burst=0,R.gun=F(2.5,6));let k=R.burst%2?1:-1;o.set(k*.62,2.4+(R.burst%4>1?.4:0),-2.2).multiplyScalar(ri).applyQuaternion(R.aimq).add(R.p),u(o,j(),640,7,0,"flak")};return wt}var Ou=j(0,1,0);var We={hall:{h:[27,21.6,62],hp:130,pts:1500,k:3.4,name:"\u05D0\u05D5\u05DC\u05DD \u05D4\u05E8\u05DB\u05D1\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!"},shop:{h:[24,27,42],hp:110,pts:1200,k:3.2,name:"\u05D1\u05D9\u05EA \u05DE\u05DC\u05D0\u05DB\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!"},main:{h:[23,40,24],hp:160,pts:1800,k:3.6,name:"\u05D4\u05D1\u05E0\u05D9\u05D9\u05DF \u05D4\u05E8\u05D0\u05E9\u05D9 \u05E7\u05E8\u05E1!"},brick:{h:[10.5,27,31],hp:100,pts:1e3,k:3,name:"\u05DE\u05E4\u05E2\u05DC \u05D4\u05DC\u05D1\u05E0\u05D9\u05DD \u05E7\u05E8\u05E1!"},cool:{h:[24,58,24],hp:130,pts:1500,k:3.4,name:"\u05DE\u05D2\u05D3\u05DC \u05E7\u05D9\u05E8\u05D5\u05E8 \u05E7\u05E8\u05E1!"},stack:{h:[4,74,4],hp:55,pts:900,k:1.8,name:"\u05D0\u05E8\u05D5\u05D1\u05D4 \u05E0\u05D5\u05E4\u05DC\u05EA!"},silo:{h:[13,21,13],hp:50,pts:1e3,k:4.6,fuel:!0,name:"\u05DE\u05DB\u05DC \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},ball:{h:[17,18,10.7],hp:55,pts:1200,k:4.8,fuel:!0,name:"\u05DE\u05DB\u05DC\u05D9 \u05D2\u05D6 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D5!"},still:{h:[8,30,24],hp:90,pts:1200,k:3.4,fuel:!0,name:"\u05D1\u05D9\u05EA \u05D4\u05D6\u05D9\u05E7\u05D5\u05E7 \u05E2\u05D5\u05DC\u05D4 \u05D1\u05D0\u05E9!"},acid:{h:[5.5,22,12],hp:55,pts:900,k:3,fuel:!0,name:"\u05DE\u05DB\u05DC\u05D9 \u05D4\u05D7\u05D5\u05DE\u05E6\u05D4 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D5!"},nest:{h:[3,5,3.6],hp:30,pts:900,k:1.7,gun:[0,5.6,-3.5],name:"\u05EA\u05D5\u05EA\u05D7 \u05E0\u05F4\u05DE \u05D4\u05D5\u05E9\u05DE\u05D3!"},tank:{h:[2.8,4,6],hp:22,pts:600,k:1.7,extra:!0,name:"\u05D8\u05E0\u05E7 \u05D4\u05D5\u05E9\u05DE\u05D3!"},des:{h:[7,12,70],up:[5,27,22,-4],hp:210,pts:3e3,k:3.6,ship:!0,gun:[0,12,12],name:"\u05DE\u05E9\u05D7\u05EA\u05EA \u05D8\u05D5\u05D1\u05E2\u05EA!"},bism:{h:[17,14,118],up:[11,46,42,0],hp:400,pts:6e3,k:5,ship:!0,gun:[0,24,-20],name:"\u05D0\u05D5\u05E0\u05D9\u05D9\u05EA \u05D4\u05DE\u05E2\u05E8\u05DB\u05D4 \u05D8\u05D5\u05D1\u05E2\u05EA!"},trans:{h:[11.6,20,61],hp:150,pts:2e3,k:3.8,ship:!0,name:"\u05D0\u05D5\u05E0\u05D9\u05D9\u05EA \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D8\u05D5\u05D1\u05E2\u05EA!"},land:{h:[8,9,23],hp:48,pts:900,k:2.4,ship:!0,name:"\u05E0\u05D7\u05EA\u05EA \u05D8\u05D5\u05D1\u05E2\u05EA!"},barge:{h:[8.6,9,30],hp:52,pts:1e3,k:2.8,ship:!0,name:"\u05D3\u05D5\u05D1\u05E8\u05EA \u05D8\u05E0\u05E7\u05D9\u05DD \u05D8\u05D5\u05D1\u05E2\u05EA!"},hang:{h:[27,21,31],hp:110,pts:1500,k:3.3,name:"\u05D4\u05D0\u05E0\u05D2\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3!"},hut:{h:[10,10,22],hp:50,pts:800,k:2.2,name:"\u05E6\u05E8\u05D9\u05E3 \u05D4\u05D5\u05E9\u05DE\u05D3!"},bunk:{h:[15,11,15],hp:90,pts:1500,k:2.7,gun:[0,9,0],name:"\u05D1\u05D5\u05E0\u05E7\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3!"},ctrl:{h:[15,25,11],hp:80,pts:1500,k:2.8,name:"\u05DE\u05D2\u05D3\u05DC \u05D4\u05E4\u05D9\u05E7\u05D5\u05D7 \u05E7\u05E8\u05E1!"},radar:{h:[16,29,16],hp:50,pts:1500,k:2.4,name:"\u05D4\u05DE\u05DB\u05F4\u05DD \u05D4\u05D5\u05E9\u05DE\u05D3!"},pk_he:{h:[20,8,16],hp:30,pts:900,k:2.3,fuel:!0,name:"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D7\u05D5\u05E0\u05D4 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},pk_ju:{h:[19,8,14],hp:30,pts:900,k:2.3,fuel:!0,name:"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D7\u05D5\u05E0\u05D4 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},pk_fw:{h:[8,6,7],hp:18,pts:700,k:1.6,name:"\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D7\u05D5\u05E0\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!"},lorry:{h:[3.2,7,9],hp:12,pts:500,k:1.6,extra:!0,name:"\u05DE\u05E9\u05D0\u05D9\u05EA \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D4!"},derrick:{h:[5.4,42,5.4],hp:15,pts:800,k:2.6,fuel:!0,name:"\u05DE\u05D2\u05D3\u05DC \u05E7\u05D9\u05D3\u05D5\u05D7 \u05E2\u05D5\u05DC\u05D4 \u05D1\u05D0\u05E9!"},balloon:{h:[5,11,11],hp:5,pts:500,k:1.6,extra:!0,name:"\u05D1\u05DC\u05D5\u05DF \u05D4\u05D2\u05E0\u05D4 \u05D4\u05D5\u05E4\u05DC!"},shed:{h:[46,62,114],hp:210,pts:3500,k:4.4,name:"\u05D0\u05E0\u05D2\u05E8 \u05D4\u05E6\u05E4\u05DC\u05D9\u05E0\u05D9\u05DD \u05E7\u05E8\u05E1!"},zep:{h:[14,35,86],hp:120,pts:5e3,k:4.2,gun:[0,0,0],name:"\u05E6\u05E4\u05DC\u05D9\u05DF \u05D1\u05D5\u05E2\u05E8!"},mast:{h:[4,50,4],hp:24,pts:500,k:1.6,name:"\u05EA\u05D5\u05E8\u05DF \u05D4\u05E2\u05D2\u05D9\u05E0\u05D4 \u05E0\u05E4\u05DC!"},carrier:{h:[17,20,122],up:[4,50,21,8],hp:460,pts:9e3,k:5,ship:!0,gun:[14,24,-34],name:"\u05E0\u05D5\u05E9\u05D0\u05EA \u05D4\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD \u05D8\u05D5\u05D1\u05E2\u05EA!"},span:{h:[226,30,7],hp:170,pts:4e3,k:3.6,name:"\u05D4\u05D2\u05E9\u05E8 \u05D4\u05D2\u05D3\u05D5\u05DC \u05E0\u05E4\u05DC!"},r_loco:{h:[3,9,21],hp:70,pts:2e3,k:2.8,extra:!0,name:"\u05D4\u05E7\u05D8\u05E8 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},r_box:{h:[3,8,11],hp:24,pts:800,k:2.4,extra:!0,name:"\u05E7\u05E8\u05D5\u05DF \u05EA\u05D7\u05DE\u05D5\u05E9\u05EA \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},r_fuel:{h:[3,8,11],hp:16,pts:1e3,k:3,extra:!0,name:"\u05E7\u05E8\u05D5\u05DF \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},v2:{h:[4.6,40,4.6],hp:46,pts:2e3,k:3.8,fuel:!0,name:"\u05D4\u05D8\u05D9\u05DC \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},pen:{h:[39,24,34],hp:170,pts:2500,k:3.4,name:"\u05D1\u05D5\u05E0\u05E7\u05E8 \u05D4\u05E6\u05D5\u05DC\u05DC\u05D5\u05EA \u05E7\u05E8\u05E1!"},sub:{h:[5,13,38],hp:60,pts:2e3,k:2.8,ship:!0,name:"\u05E6\u05D5\u05DC\u05DC\u05EA \u05D8\u05D5\u05D1\u05E2\u05EA!"},dam:{h:[262,78,30],hp:760,pts:9e3,k:5,name:"\u05D4\u05E1\u05DB\u05E8 \u05E0\u05E4\u05E8\u05E5!"},bridge:{h:[78,22,9],hp:60,pts:1500,k:2.6,name:"\u05D4\u05D2\u05E9\u05E8 \u05E7\u05E8\u05E1!"},tent:{h:[7.5,7,10],hp:8,pts:300,k:1.3,extra:!0,name:"\u05D0\u05D5\u05D4\u05DC \u05E2\u05E3 \u05D1\u05D0\u05D5\u05D5\u05D9\u05E8!"}},xf=1.35;for(let i of["hall","shop","main","brick","cool","stack","silo","ball","still","acid"])We[i].h=We[i].h.map(t=>t*xf);for(let i in We){let{h:t,up:e}=We[i];be[i]={car:!0,site:!0,len:t[2]*2,span:Math.hypot(...t),mid:[0,t[1]*.5,0],hits:[[0,t[1]/2,0,t[0],t[1]/2,t[2],"body"],...e?[[0,e[1]/2,e[3],e[0],e[1]/2,e[2],"body"]]:[]]}}function jl(i,t){let{G:e,me:n,fx:s,on:r,L:a,shake:l,after:u,shoot:h,fires:f}=i,c=j(),o=j(),m=j(),d=j(),b=new ye,v=_=>_.state==="fly",p=0,y=0,S={cars:[],wrecks:[],get head(){return S.cars.find(v)||S.cars[0]},dir:_=>_.copy(t.way),nearest(_){let M=null,g=1e9;for(let w of S.cars)if(v(w)){let P=w.p.distanceTo(_);P<g&&(g=P,M=w)}return M&&{f:M,r:g}},make(_,M={}){let g={k:_,car:!0,big:!0,site:!0,extra:We[_].extra,p:j(),v2:j(),fw:j(0,0,-1),q:new ye,qi:new ye,aimq:new ye,state:"fly",wound:0,flash:0,soot:0,gun:F(2,5),burst:0,seed:F(0,9),...M};return S.cars.push(g),g},dist(_,M){c.copy(M).sub(_.p).applyQuaternion(_.qi);let g=We[_.k].h;return c.x-=St(c.x,-g[0],g[0]),c.z-=St(c.z,-g[2],g[2]),c.y-=St(c.y,0,g[1]),c.length()},hurt(_,M,g){if(v(_)){if(_.flash=.35,_.wound+=M/(We[_.k].hp*Math.min(t.tough||9,a().tough)),_.soot=St(_.wound*.75),M>8&&g&&_.wound<1){let w=g.clone();u(.1,()=>s.boom(w,j(0,6,0),.8)),(_.burns||=[]).push(w.clone().sub(_.p).applyQuaternion(_.qi)),_.burns.length>4&&_.burns.shift()}_.wound>=1&&S.kill(_)}},kill(_){if(!v(_))return;let M=We[_.k];_.state="gone",_.burst=0,_.extra?e.tanks=(e.tanks||0)+1:e.left--,e.kills++,e.down++,e.run=e.t-(e.lastKill??-99)<9?(e.run||1)+1:1,e.lastKill=e.t,e.score+=M.pts*Math.min(e.run,5),Dt.down(),r.pulse(.9,160);let g=_.p.clone().add(j(0,M.h[1]*.45,0)),w=g.distanceTo(n.p);s.boom(g,j(0,6,0),M.k),Dt.boom(c.copy(g).sub(n.p),M.k>2.5?1.7:1.2),l(g,200+M.k*90),s.chunk(g,j(0,16,0),14,2.4,34),w<900&&M.k>3&&e.left%3===0&&(e.slow=Math.max(e.slow||0,.5)),!e.left&&!_.extra&&(e.slow=1.6);let P=(T,U,D,B,q=1)=>{for(let K=0;K<T;K++)u(D+K*B,()=>{let ut=j(F(-.8,.8)*M.h[0],F(.1,q)*M.h[1],(K/Math.max(1,T-1)*2-1)*M.h[2]*.85).applyQuaternion(_.q).add(_.p);s.boom(ut,j(0,7,0),U*F(.8,1.25)),Dt.boom(c.copy(ut).sub(n.p),.8)})};if(M.fuel?P(5,2.3,.15,.14,1.8):M.h[2]>20&&P(M.ship?5:4,M.ship?1.9:1.7,.2,.24,.7),t.wreck(_,M,S),M.fuel){for(let T of S.cars)if(v(T)&&T!==_){let U=S.dist(T,_.p);U<42&&u(.45+U*.008,()=>S.hurt(T,We[T.k].hp*Math.min(t.tough||9,a().tough)*(We[T.k].fuel?1:.45),null))}}r.shout(!e.left&&!_.extra?t.all:M.name+(_.extra?"":` \u05E0\u05E9\u05D0\u05E8\u05D5 ${e.left}`),1.9,"#ffd45e"),e.left===1&&!_.extra?Dt.say(t.key+"_last",!0):e.left&&Dt.say(t.talk(_,p++)),e.run>1&&e.left&&u(.7,()=>r.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][e.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.2,"#ff8a4a"))},update(_,M){y-=_;for(let g of S.cars)if(v(g)){if(g.flash=Math.max(0,g.flash-_*5),t.move?.(g,_),g.burns)for(let w of g.burns)Math.random()<_*7&&(o.copy(w).applyQuaternion(g.q).add(g.p),s.puff(o,c.set(1,7,0).addScaledVector(g.v2,.6),2.2,7,F(.4,.7),{kind:1,a:1,drag:.3}),Math.random()<.3&&s.puff(o,c.set(2,9,0),3,17,3.5,{a:.55}));We[g.k].gun&&x(g,_,M)}if(t.live?.(_,M,S),e.mode==="fly"&&!e.closing&&e.left<=0&&i.finish(!0),M&&y<0){for(let g of S.cars)if(v(g)&&We[g.k].h[2]>18&&S.dist(g,n.p)<13){y=9,e.score+=300,e.shake=Math.max(e.shake,.35),r.pulse(.8,180),r.shout("\u05DE\u05E2\u05D1\u05E8 \u05E0\u05DE\u05D5\u05DA! +300",1.2,"#7dffb0");break}}}};Object.defineProperties(S,Object.getOwnPropertyDescriptors(t.own));let x=(_,M,g)=>{c.copy(n.p).sub(_.p);let w=c.length();if(b.setFromAxisAngle(Ou,Math.atan2(-c.x,-c.z)),_.aimq.slerp(b,tn(M,3.2)),_.gun-=M,_.flash>0&&(_.gun=Math.max(_.gun,1.6),_.burst=0),!g||e.calm>0||w>1e3||w<90||_.gun>0)return;if(!_.burst){if(e.guns>=(e.level>1&&!e.soft?2:1)||e.rest>0)return;_.burst=Math.round(F(8,13))}e.guns++,_.gun=.075,--_.burst<=0&&(_.burst=0,_.gun=F(3,6),e.rest=[2.2,1.5,.8][e.level]);let P=We[_.k].gun;if(m.set(...P).applyQuaternion(We[_.k].ship?_.q:_.aimq).add(_.p),m.x+=_.burst%2?1:-1,h(m,_.v2,640,a().aim*1.5,.55,"flak"),_.burst===1&&w<850&&n.p.y-_.p.y>80){let T=o.copy(n.p).addScaledVector(n.vel,1.1).add(d.randomDirection().multiplyScalar(75)).clone();u(.8,()=>s.flak(T))}};return S}var ks=j(-2250,0,6775),Nv=[322,184],Dv=[["hall",-205,78,1],["hall",-205,-22,1],["shop",-52,78,1],["shop",-52,-22,1],["main",60,78,0],["brick",58,-18,1],["brick",122,82,0],["cool",246,118,0],["cool",246,34,0],["stack",118,-14,0],["stack",118,-40,0],["stack",118,-66,0],["still",172,82,0],["acid",172,14,0],["silo",168,-58,0],["silo",218,-58,0],["silo",168,-112,0],["silo",218,-112,0],["ball",278,-84,1]],Uv=[[-296,146],[60,-152],[296,160],[-130,-152],[286,-152],[4,150],[-296,-140]];function yf(i){let{G:t,me:e,fx:n,W:s,fires:r}=i,a=j(),l=new ye,u=new ye,h=null,f=null,c=null,o=null,m=[],d,b=0,v=(p,y,S,x)=>{p.p.set(ks.x+y,0,ks.z+S);let[_,,M]=We[p.k].h,g=x?M:_,w=x?_:M,P=1e9;for(let[T,U]of[[0,0],[-1,-1],[1,-1],[1,1],[-1,1]])P=Math.min(P,s.h(p.p.x+T*g,p.p.z+U*w));p.p.y=P,p.q.setFromAxisAngle(Ou,x*Math.PI/2+0),p.qi.copy(p.q).invert(),p.turned=x};return d=jl(i,{way:j(1,0,.55).normalize(),key:"p",all:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E2\u05DC \u05D4\u05D5\u05E9\u05DE\u05D3!",talk:(p,y)=>p.k==="stack"?"p_stack":We[p.k].fuel?"p_tank":p.k==="nest"?"t_flak":["p_hit1","p_hit2"][y%2],wreck(p,y){let S=p.p,x=p.k==="nest"||p.k==="tank";if(h.hole(S,8+y.k*5),d.wrecks.push({k:p.k,p:S.clone(),q:p.q.clone(),t:0,side:Math.random()<.5?1:-1,ax:j(F(-1,1),0,F(-1,1)).normalize(),low:y.fuel?.16:.2,turned:p.turned}),r.length<8&&!x&&r.push({p:S.clone().add(j(0,4,0)),t:80,n:0,k:y.fuel?1.7:1.2}),!x)for(let _=0;_<12;_++)i.after(.2+_*.13,()=>{let M=j(F(-1,1)*y.h[0],2,F(-1,1)*y.h[2]).applyQuaternion(p.q).add(S);n.puff(M,j(F(-14,14),F(4,12),F(-14,14)),9,F(28,46),F(3,6),{c:[.42,.37,.31],a:.7,drag:1.1})})},live(p,y){for(let S of d.wrecks){if(S.k==="stack"&&S.t<3.1&&S.t+p>=3.1){for(let x=0;x<9;x++){let _=j(S.ax.z,0,-S.ax.x).multiplyScalar(-(x/8)*70).add(S.p);_.y=s.h(_.x,_.z)+2,n.puff(_,j(F(-9,9),F(3,9),F(-9,9)),6,F(20,32),F(3,5),{c:[.42,.36,.3],a:.7,drag:1.2})}Dt.boom(a.copy(S.p).sub(e.p),1.1),i.shake(S.p,420)}S.t+=p}if(b-=p,b<0){b=.5;for(let S of d.cars)S.state==="fly"&&(S.k==="stack"||S.k==="cool")&&n.puff(a.copy(S.p).add(j(0,We[S.k].h[1]+3,0)),j(4,7,2),S.k==="cool"?24:5,S.k==="cool"?60:34,9,S.k==="cool"?{c:[.8,.82,.84],a:.32,drag:.05}:{c:[.1,.095,.09],a:.55,drag:.05})}},own:{get R(){return h},get ready(){return!!h},equip(p,y,S,x){h=p,f=y,c=S,o=Fv(x,s,p)},start(){n.clear(),h.clean(),t.tanks=0,d.cars=[],d.wrecks=[];for(let[p,y,S,x]of Dv)v(d.make(p),y,S,x);for(let[p,y]of Uv.slice(0,[4,5,7][t.level]))v(d.make("nest"),p,y,0);for(let p=0;p<12;p++)v(d.make("tank"),-262+p*19,p%2?-92:-96,0);return t.togo=0,d.cars},get part(){let p=d.cars.filter(y=>!y.extra);return p.length?Math.round(p.filter(y=>y.state==="gone").length/p.length*100):0},show(p){o&&(o.visible=p)},begin(){},draw(p){if(!h)return;h.begin(),f.begin(),c.begin();let y=(S,x,_,M)=>S==="nest"?f.put("gun",x,M.aimq||_,p,M,2):S==="tank"?f.put("tiger",x,_,p,M,1.5):c.put(S,x,_,p,M,xf);for(let S of d.cars){if(S.state!=="fly")continue;y(S.k,S.p,S.q,S);let[x,_,M]=We[S.k].h,g=S.turned;a.copy(S.p),a.y+=.7,a.x+=_*.42,a.z-=_*.3,h.shadow(a,0,(g?M:x)+_*.4,(g?x:M)+_*.28,.5)}for(let S of d.wrecks){let x=St(S.t/2.4),_=x*x;if(S.k==="stack"){let M=St(S.t/3.1);u.setFromAxisAngle(S.ax,M*M*M*1.54).multiply(S.q),y(S.k,S.p,u,{soot:.8})}else S.k==="nest"||S.k==="tank"?(l.setFromAxisAngle(S.ax,x*.5),y(S.k,S.p,u.copy(l).multiply(S.q),{soot:1})):(l.setFromAxisAngle(S.ax,_*.07*S.side),a.copy(S.p),a.y-=_*1.5,y(S.k,a,u.copy(l).multiply(S.q),{soot:$t(.6,1,x),sy:$t(1,S.low,_)}))}},last(){f?.end(),c?.end()},hide(){o&&(o.visible=!1),f&&(f.begin(),f.end()),c&&(c.begin(),c.end())}}}),d}function Fv(i,t,e){let n=new Dn,[s,r]=Nv,a=60,l=36,u=[],h=[],f=[];for(let m=0;m<=l;m++)for(let d=0;d<=a;d++){let b=(d/a*2-1)*s,v=(m/l*2-1)*r;u.push(ks.x+b,e.h(ks.x+b,ks.z+v)+.35,ks.z+v),h.push(b,v)}for(let m=0;m<l;m++)for(let d=0;d<a;d++){let b=m*(a+1)+d;f.push(b,b+a+1,b+1,b+1,b+a+1,b+a+2)}let c=new Xe;c.setAttribute("position",new xe(u,3)),c.setAttribute("uv",new xe(h,2)),c.setIndex(f);let o=new re(c,Ae("varying vec2 vU;","vP=position-uO; vU=uv;",`vec2 p=vU; float n=ns(vec3(p*.06,1.)), n2=ns(vec3(p*.5,3.)), n3=ns(vec3(p*2.1,5.)); vec3 t=mix(vec3(.20,.19,.17),vec3(.32,.305,.275),n*.6+n2*.4)*(.84+.3*n3); vec2 q=abs(fract(p/7.5)-.5); float fw=max(fwidth(p.x),fwidth(p.y)); t*=1.-.22*smoothstep(.47,.5,max(q.x,q.y))*smoothstep(1.4,.2,fw); float road=max(smoothstep(8.,7.,abs(p.y-28.)),max(smoothstep(6.5,5.5,abs(p.x-7.)),max(smoothstep(6.5,5.5,abs(p.x-143.)),smoothstep(6.5,5.5,abs(p.y+122.))))); t=mix(t,vec3(.085,.083,.08)*(.8+.4*n2),road*.85); { float a1=abs(fract(p.x/5.)-.5), ln=smoothstep(.06,.02,a1)*step(-112.,p.y)*step(p.y,-78.)*step(p.x,-40.); t=mix(t,vec3(.5,.48,.4),ln*.35*smoothstep(1.2,.3,fw)); } t=mix(t,vec3(.05,.045,.04),smoothstep(.62,.85,ns(vec3(p*.045,9.)))*.55); vec2 e=vec2(${s}.,${r}.)-abs(p); float ed=min(e.x,e.y)+(n2-.5)*7.; al=smoothstep(0.,6.,ed); float gr=smoothstep(26.,8.,ed)*smoothstep(.4,.6,n2*.6+n*.4); t=mix(t,vec3(.085,.105,.045),gr*.8); c=t*(SC*uSun.y*.62+vec3(.36,.47,.66)*.9); c=air(c,vP);`,{blend:An,vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*1.006,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}));return o.frustumCulled=!1,o.renderOrder=-4.8,n.add(o),n.visible=!1,i.add(n),n}var ku=j(600,0,3300),oi=j(-.22,0,-.975).normalize(),Ya=j().crossVectors(oi,Ou).normalize(),Za=4700,kv=[["bism",0,0],["des",-210,60],["des",210,90],["land",-95,190],["land",95,205],["barge",0,240],["trans",-200,330],["trans",200,350],["barge",-80,370],["land",60,395],["barge",130,500],["land",-30,510],["des",-300,480],["trans",0,640],["land",-140,570],["barge",260,600],["des",330,420],["land",90,760],["trans",-200,740],["barge",-90,840]];function _f(i){let{G:t,me:e,fx:n,on:s,W:r,L:a,fires:l}=i,u=j(),h=j(),f=new ye,c=new Mn(0,0,0,"YXZ"),o=Math.atan2(-oi.x,-oi.z),m=null,d=null,b=null,v,p=0,y,S,x=null,_={hole(){},clean(){},begin(){},shadow(){},spot:(w,P)=>P.copy(ku).addScaledVector(oi,Za),end:0},M=(w,P)=>{let T=t.t;w.p.copy(ku).addScaledVector(oi,p-w.back).addScaledVector(Ya,w.off+Math.sin(T*.11+w.seed)*7);let U=St(60/We[w.k].h[2],.4,2.2);w.p.y=Math.sin(T*.7+w.seed)*.35*U,c.set(Math.sin(T*.62+w.seed)*.01*U,o+Math.sin(T*.11+w.seed+1.57)*-.03,Math.sin(T*.81+w.seed*2)*.018*U),w.q.setFromEuler(c),w.qi.copy(w.q).invert(),w.fw.copy(oi),w.v2.copy(oi).multiplyScalar(w.v)};v=jl(i,{way:oi,key:"s",all:"\u05DB\u05DC \u05D4\u05E6\u05D9 \u05D4\u05D5\u05D8\u05D1\u05E2!",talk:(w,P)=>w.k==="bism"?"s_big":w.k==="land"||w.k==="barge"?"s_land":["s_hit1","s_hit2"][P%2],move:M,wreck(w,P){v.wrecks.push({f:w,k:w.k,p:w.p.clone(),q:w.q.clone(),v:w.v2.clone(),t:0,len:w.k==="bism"?30:P.h[2]>40?20:11,roll:F(.25,.8)*(Math.random()<.5?-1:1),nose:Math.random()<.5?1:-1}),w.k==="bism"&&(Dt.say("s_big",!0),t.slow=Math.max(t.slow||0,1.1))},live(w,P){let T=a().sea;t.mode==="fly"&&(p+=T*w),t.togo=Math.max(0,Za-p);for(let D of v.cars)D.state==="fly"&&(D.v=T);let U=v.cars;for(let D of U)D.state!=="fly"||!["des","bism","trans"].includes(D.k)||Math.random()<w*2.2&&n.puff(h.set(0,D.k==="bism"?44:24,D.k==="des"?8:2).applyQuaternion(D.q).add(D.p),u.set(3,6,1).addScaledVector(D.v2,.4),4,F(20,32),6,{c:[.07,.068,.066],a:.42,drag:.12});for(let D of v.wrecks){D.t+=w;let B=St(D.t/D.len);if(D.t>D.len+6)continue;D.v.multiplyScalar(Math.exp(-w*.25)),D.p.addScaledVector(D.v,w);let q=We[D.k];if(Math.random()<w*9&&B<.85&&(h.set(F(-.6,.6)*q.h[0],q.h[1]*.7,F(-.7,.7)*q.h[2]).applyQuaternion(D.q).add(D.p),h.y-B*q.h[1]>0&&(h.y-=B*q.h[1],n.puff(h,u.set(1,9,0),4,13,F(.5,.9),{kind:1,a:1,drag:.3}),n.puff(h,u.set(4,12,2),6,40,6,{a:.6,drag:.1}))),Math.random()<w*8*B&&g(h.set(F(-1,1)*q.h[0],0,F(-1,1)*q.h[2]).applyQuaternion(D.q).add(D.p),.7),D.t<D.len*.75&&Math.random()<w*.5){let K=h.set(0,4,F(-.7,.7)*q.h[2]).applyQuaternion(D.q).add(D.p).clone();n.boom(K,j(0,6,0),F(1,1.9)),Dt.boom(u.copy(K).sub(e.p),.8)}}t.mode==="fly"&&!t.closing&&(!y&&p>Za/2&&(y=!0,Dt.say("s_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D7\u05D5\u05E3",1.8)),!S&&t.togo<1e3&&(S=!0,Dt.say("s_near",!0),s.shout("\u05D4\u05E6\u05D9 \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D7\u05D5\u05E3!",2.2,"#ff9a7a")),t.togo<=5&&t.left>0&&(Dt.say("s_lose",!0),s.shout("\u05D4\u05E6\u05D9 \u05D4\u05D2\u05D9\u05E2 \u05DC\u05D7\u05D5\u05E3",3,"#ff9a7a"),i.finish(!1)))},own:{get R(){return _},get ready(){return!!m},equip(w,P,T){d=w,b=P,m=zu(T,r)},foam:(...w)=>g(...w),start(){n.clear(),t.tanks=0,v.cars=[],v.wrecks=[],p=0,y=S=!1;for(let[w,P,T]of kv.slice(0,a().ships))M(v.make(w,{off:P,back:T,v:a().sea}),0);return t.togo=Za,v.cars},get part(){return 0},show(w){if(m&&w!==m.G.visible){m.G.visible=w;for(let P of r.lands)P.visible=!w;r.noland=w,w?(x=r.h,r.h=m.h):r.h=x}},begin(){},draw(w){if(!m)return;d.begin(),b.begin(),m.begin(w);let P=(T,U,D,B)=>{if(T==="barge")for(let q of[-19,-5,8])d.put("tiger",u.set(0,3.5,q).applyQuaternion(D).add(U),D,w,B,1.35)};for(let T of v.cars)T.state==="fly"&&(b.put(T.k,T.p,T.q,w,T),P(T.k,T.p,T.q,T),m.wake(T.p,o,We[T.k].h[0],We[T.k].h[2],1));for(let T of v.wrecks){if(T.t>T.len){m.wake(T.p,o,We[T.k].h[0]*2.4,We[T.k].h[2]*.5,St(1-(T.t-T.len)/25)*-1);continue}let U=T.t/T.len,D=U*U,B=We[T.k];c.set(T.nose*D*(B.h[2]>40?.34:.6),0,T.roll*Math.min(1,U*1.4)*.8),f.setFromEuler(c),h.copy(T.p),h.y-=D*(B.h[1]*.9+B.h[2]*.5);let q=f.premultiply(T.q);b.put(T.k,h,q,w,{soot:St(.5+U)}),P(T.k,h,q,{soot:1}),m.wake(T.p,o,B.h[0]*(1+U),B.h[2],(1-U)*.8)}m.end()},last(){d?.end(),b?.end()},hide(){v.show(!1),d&&(d.begin(),d.end()),b&&(b.begin(),b.end())}}});let g=(w,P=1)=>{for(let T=0;T<4;T++)n.puff(u.set(w.x+F(-3,3)*P,.5,w.z+F(-3,3)*P),j(F(-4,4)*P,F(12,30)*P,F(-4,4)*P),2.4*P,F(9,15)*P,F(1,1.9),{c:[.75,.8,.84],a:.75,drag:1.5})};return v}var Bu=`vec2 w=vP.xz+uO.xz; float d=length(vP), t=uT; vec3 v=vP/d; float f1=smoothstep(2600.,300.,d), f2=smoothstep(700.,60.,d); float n0=ns(vec3(w*.0042,t*.03)), n1=ns(vec3(w*.021+vec2(t*.10,0.),t*.12)); vec2 s=vec2(0.); float ph=n1*5.; s+=vec2(.94,.34)*cos(dot(w,vec2(.94,.34))*.085+t*.95+ph)*.075; s+=vec2(.62,-.78)*cos(dot(w,vec2(.62,-.78))*.13+t*1.2+ph*1.4)*.06; s+=vec2(.99,-.1)*cos(dot(w,vec2(.99,-.1))*.29+t*1.8+ph*2.)*.055*f1; s+=vec2(.3,.95)*cos(dot(w,vec2(.3,.95))*.47+t*2.3+ph*2.6)*.05*f1; ${Vr?"s+=(vec2(ns(vec3(w*.8+t*.6,1.)),ns(vec3(w*.8-t*.5,7.)))-.5)*.34*f2; s+=(vec2(ns(vec3(w*.24+t*.3,3.)),ns(vec3(w*.24-t*.25,5.)))-.5)*.22*f1;":"s+=(vec2(n1,ns(vec3(w*.33-t*.3,5.)))-.5)*.26*f1;"} s*=.65+.7*n0; vec3 n=normalize(vec3(-s.x,1.,-s.y)); float nv=max(.02,-dot(n,v)), rough=mix(.30,.12,f1); float F=.02+.98*pow(1.-nv,5.)*(1.-rough*.9); vec3 r=reflect(v,n); r.y=abs(r.y)+.02; vec3 deep=mix(vec3(.010,.050,.075),vec3(.018,.095,.105),n0)*1.25+vec3(.0,.05,.05)*max(0.,s.x*2.+.1)*f1; c=mix(deep,sky(normalize(r)),clamp(F,0.,1.)); float gl=max(dot(normalize(r),uSun),0.); c+=vec3(5.,4.3,3.2)*(pow(gl,mix(70.,420.,f1))*mix(.35,1.5,f1)); vec2 cw=vec2(dot(w,vec2(.94,.34)),dot(w,vec2(-.34,.94))); float cap=smoothstep(.66,1.0,ns(vec3(cw*vec2(.16,.045)+t*.09,t*.2)))*smoothstep(3000.,400.,d); if(cap>.01){ /* torn into strands: turned and bent, so no squares show */ vec2 e=cw*vec2(.42,.17)+vec2(n1,n0)*4.+s*5.; float k1=ns(vec3(e,t*.35)), k2=ns(vec3(mat2(.80,.60,-.60,.80)*e*2.3+k1*.8,t*.5)), k3=ns(vec3(mat2(.36,.93,-.93,.36)*e*5.1+k2*.7,t*.7)); float web=1.-abs(k1*.5+k2*.32+k3*.18-.5)*8.; cap*=mix(.35,smoothstep(0.,1.,web),smoothstep(900.,250.,d)); } c=mix(c,vec3(1.05,1.1,1.15),min(cap*.9,.6)); c=air(c,vP);`;function zu(i,t,e,n={}){let s=e||(M=>M),r=new Dn;r.visible=!1,i.add(r);let a=M=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${M},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`,l=[0,0,0],u=[],h=72,f=[40,120,350,1e3,3e3,9e3,27e3,85e3];for(let M of f)for(let g=0;g<h;g++){let w=g/h*6.28318;l.push(Math.cos(w)*M,0,Math.sin(w)*M)}for(let M=0;M<h;M++)u.push(0,1+(M+1)%h,1+M);for(let M=0;M<f.length-1;M++)for(let g=0;g<h;g++){let w=1+M*h+g,P=1+M*h+(g+1)%h;u.push(w,P,w+h,P,P+h,w+h)}let c=new Xe;c.setAttribute("position",new xe(l,3)),c.setIndex(u);let o=new re(c,Ae("","vP=vec3(position.x,-uO.y,position.z);",s(Bu),{vend:a("1.0006"),...n}));o.frustumCulled=!1,o.renderOrder=-5,r.add(o);let m=ku.clone().addScaledVector(oi,Za+90),d=(M,g)=>{let w=(K,ut)=>{let A=Math.sin(K*127.1+ut*311.7)*43758.5453;return A-Math.floor(A)},P=Math.floor(M),T=Math.floor(g),U=M-P,D=g-T,B=U*U*(3-2*U),q=D*D*(3-2*D);return $t($t(w(P,T),w(P+1,T),B),$t(w(P,T+1),w(P+1,T+1),B),q)},b=(M,g,w)=>{let P=St((w-M)/(g-M));return P*P*(3-2*P)},v=(M,g)=>{let w=(d(M*.0011+5,1)-.5)*520*b(250,1500,Math.abs(M)),P=g+w,T=b(500,1500,Math.abs(M));if(P<-60)return-8;let U=-2+b(-60,110,P)*6,D=b($t(110,25,T),$t(420,70,T),P)*(16+34*T+d(M*.0016,g*.0016)*38);return U+D+b(300,2600,P)*d(M*7e-4+3,g*7e-4)*110},p=(M,g)=>{let w=M-m.x,P=g-m.z,T=w*oi.x+P*oi.z;return T<-400?0:Math.max(0,v(w*Ya.x+P*Ya.z,T))};if(!e){let M=[],g=[],w=[],P=[];for(let K=0;K<=46;K++)for(let ut=0;ut<=150;ut++){let A=ut/150*2-1,O=(A*.25+A*A*A*.75)*16e3,V=K/46,G=-380+V*900+V*V*V*9e3,it=v(O,G);M.push(m.x+Ya.x*O+oi.x*G,it,m.z+Ya.z*O+oi.z*G),g.push(.5+O/12288*.96,.5+(G-4e3)/12288*.96),w.push(O,G)}for(let K=0;K<46;K++)for(let ut=0;ut<150;ut++){let A=K*151+ut;P.push(A,A+1,A+150+1,A+1,A+150+2,A+150+1)}let D=new Xe;D.setAttribute("position",new xe(M,3)),D.setAttribute("uv",new xe(g,2)),D.setAttribute("k",new xe(w,2)),D.setIndex(P),D.computeVertexNormals();let B=t.lands[0].material.uniforms.uA.value,q=new re(D,Ae("varying vec2 vU,vK; varying vec3 vN;","vP=position-uO; vU=uv; vK=k; vN=normal;","vec3 w=vP+uO, n=normalize(vN); float d=length(vP), n1=ns(vec3(w.xz*.02,1.)), n2=ns(vec3(w.xz*.21,3.)); vec2 uu=abs(fract(vU*.5)*2.-1.); vec3 t=texture2D(uA,uu).rgb*vec3(1.,1.02,.95)*(.85+.3*n2); float y=w.y; vec3 sand=mix(vec3(.55,.46,.31),vec3(.66,.57,.41),n2)*(.85+.25*n1); sand*=mix(.55,1.,smoothstep(.2,2.2,y+n2)); t=mix(sand,t,smoothstep(4.5,8.,y+n1*3.)); t=mix(t,mix(vec3(.62,.60,.52),vec3(.42,.38,.29),n2),smoothstep(.86,.62,n.y)*.9); float nl=max(dot(n,uSun),0.); c=t*(vec3(.34,.42,.58)+SC*nl*.75); float surf=smoothstep(1.5,.0,abs(y-.4-.8*sin(uT*.5+n1*9.)))*smoothstep(.35,.6,n2+.2); c=mix(c,vec3(1.1,1.15,1.2),surf*.8); c=air(c,vP);",{side:Ve,vdef:"attribute vec2 k;",def:"uniform sampler2D uA;",u:{uA:{value:B}}}));q.frustumCulled=!1,q.renderOrder=-5.2,r.add(q)}let y=48,S=Pi(y,{iA:4,iB:4}),x=new re(S.g,Ae("varying vec2 vU; varying vec4 vB;","float W=iB.x*2.+iB.y*1.15, L=iB.y*3.6; vec2 q=vec2(position.x*2.*W,(position.y+.5)*L-iB.y*1.06); float s=sin(iA.w),k=cos(iA.w); vP=vec3(iA.x+q.x*k+q.y*s,.25,iA.z-q.x*s+q.y*k)-uO; vU=q; vB=iB;","float hx=vB.x, hz=vB.y, a=abs(vB.z), z=vU.y, x=abs(vU.x); vec3 w=vP+uO; float n=ns(vec3(w.xz*.22,uT*.5)), n2=ns(vec3(mat2(.80,.60,-.60,.80)*w.xz*.62+n*.8,uT*.9)); n2=n2*.65+.35*ns(vec3(mat2(.36,.93,-.93,.36)*w.xz*1.7+n2*.7,uT*1.3)); float f=0.; if(vB.z>0.){ float back=z+hz, arm=hx*.55+back*.30, wd=1.6+back*.05; f=smoothstep(wd*2.2,0.,abs(x-arm))*smoothstep(hz*3.6,hz*.2,back)*step(0.,back)*.95; float st=smoothstep(hx*(1.+max(0.,z-hz)*.012),hx*.3,x)*smoothstep(hz*.85,hz*1.02,z)*smoothstep(hz*2.5,hz*1.,z); f=max(f,st); f=max(f,smoothstep(hx*1.35,hx*.9,x)*step(-hz,z)*step(z,hz)*.55); } else { float r=length(vec2(vU.x/hx,(z)/hz)); f=smoothstep(1.,.2,r)*.8; } al=clamp(f*(.35+1.1*smoothstep(.3,.7,n*.6+n2*.4)),0.,1.)*a*.9; if(al<.01) discard; c=vec3(1.05,1.12,1.18); c=air(c,vP);",{blend:An,vdef:"attribute vec4 iA,iB;",side:Ve,vend:a(".9995")}));x.frustumCulled=!1,x.renderOrder=-4.9,r.add(x);let _=0;return{G:r,h:p,begin(){_=0},wake(M,g,w,P,T){_>=y||(S.iA.setXYZW(_,M.x,0,M.z,g),S.iB.setXYZW(_++,w,P,T,0))},end(){S.g.instanceCount=_,S.iA.needsUpdate=S.iB.needsUpdate=!0}}}var Ov=i=>!i.car&&!i.big,bf=[{id:"jeep",n:3,name:"\u05D2\u05F3\u05D9\u05E4\u05D9\u05DD",t:"\u05DC\u05EA\u05E4\u05D5\u05E1 3 \u05D2\u05F3\u05D9\u05E4\u05D9\u05DD!",is:i=>i.k==="jeep"},{id:"truck",n:3,name:"\u05DE\u05E9\u05D0\u05D9\u05D5\u05EA",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05DE\u05E9\u05D0\u05D9\u05D5\u05EA!",is:i=>i.k==="truck"},{id:"panz",n:3,name:"\u05D8\u05E0\u05E7\u05D9\u05DD",t:"\u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 3 \u05D8\u05E0\u05E7\u05D9\u05DD!",is:i=>i.k==="panz"},{id:"rail",n:3,name:"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05E9\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA!",is:i=>i.car&&!i.ground&&!i.site},{id:"fight",n:2,name:"\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1",t:"\u05E7\u05E8\u05D1 \u05D0\u05D5\u05D5\u05D9\u05E8! \u05DC\u05D4\u05E4\u05D9\u05DC 2 \u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1!",is:Ov,air:1},{id:"bomb",n:2,name:"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",t:"\u05DC\u05D4\u05E4\u05D9\u05DC 2 \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD!",is:i=>i.big&&!i.car,air:2}],Xr=(...i)=>t=>i.includes(t.k),Bv=[{id:"gun",n:2,name:"\u05EA\u05D5\u05EA\u05D7\u05D9\u05DD",t:"\u05DC\u05D4\u05E9\u05EA\u05D9\u05E7 2 \u05EA\u05D5\u05EA\u05D7\u05D9\u05DD!",is:Xr("nest","bunk")},{id:"park",n:3,name:"\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD \u05D7\u05D5\u05E0\u05D9\u05DD",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05DE\u05D8\u05D5\u05E1\u05D9\u05DD \u05E2\u05DC \u05D4\u05E7\u05E8\u05E7\u05E2!",is:Xr("pk_he","pk_ju","pk_fw")},{id:"fuel",n:2,name:"\u05DE\u05DB\u05DC\u05D9 \u05D3\u05DC\u05E7",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 2 \u05DE\u05DB\u05DC\u05D9 \u05D3\u05DC\u05E7!",is:Xr("silo")},{id:"ship",n:2,name:"\u05D0\u05D5\u05E0\u05D9\u05D5\u05EA",t:"\u05DC\u05D4\u05D8\u05D1\u05D9\u05E2 2 \u05D0\u05D5\u05E0\u05D9\u05D5\u05EA!",is:Xr("land","barge","des","trans")},{id:"panz",n:3,name:"\u05D8\u05E0\u05E7\u05D9\u05DD",t:"\u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 3 \u05D8\u05E0\u05E7\u05D9\u05DD!",is:Xr("tank")},{id:"truck",n:3,name:"\u05DE\u05E9\u05D0\u05D9\u05D5\u05EA",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05DE\u05E9\u05D0\u05D9\u05D5\u05EA!",is:Xr("lorry")},bf.find(i=>i.id==="fight")],tc={time:12,hit:2};function Mf({G:i,me:t,on:e,after:n,call:s}){let r=j(),a="",l=0,u=0,h=0,f=v=>v.state!=="gone"&&v.state!=="fall",c=v=>!!i.order&&i.order.is(v),o=()=>{i.power=1,i.heavy=tc.time,i.heat=0,i.jam=0,e.shout("\u05D0\u05E9 \u05DB\u05D1\u05D3\u05D4!",1.6,"#ffe28a"),Dt.power(!0),Dt.say("heavy",!0),e.pulse(1,220)},m=v=>{i.heavy>0||i.mode!=="fly"||(i.power=St((i.power||0)+v),i.power>=.999&&n(.9,()=>{!(i.heavy>0)&&i.mode==="fly"&&!i.falling&&o()}))},d=()=>{let v=S=>i.foes.filter(x=>f(x)&&S.is(x)&&x.p.distanceTo(t.p)<2600).length,p=(i.soft?Bv:bf).filter(S=>S.id!==a&&(S.air||v(S)>=S.n)),y=p[Math.floor(Math.random()*p.length)];if(!y){l=3;return}a=y.id,u=0,i.order=y,i.got=0,h=6,y.air&&s(y.air),e.shout(y.t,2.6,"#7dffb0"),Dt.say("o_"+y.id,!0)},b=()=>{i.order=null,i.orders++,i.score+=2500,l=7,n(.8,()=>{e.shout("\u05D4\u05E4\u05E7\u05D5\u05D3\u05D4 \u05D1\u05D5\u05E6\u05E2\u05D4!",1.7,"#7dffb0"),Dt.say(i.orders%2?"o_done1":"o_done2",!0)}),i.power=0,n(2.6,()=>{(i.free||i.soft)&&i.mode==="fly"&&!i.closing&&!(i.heavy>0)&&o()})};return{want:c,charge:m,start(){Object.assign(i,{power:0,heavy:0,order:null,got:0,orders:0,top:0,dodged:-9}),l=9,u=0,a=""},count(){for(let v of i.foes)if(!v.told&&!f(v)&&v.wound>=1){if(v.told=!0,i.top=Math.max(i.top,i.run||1),c(v)&&(u=0,++i.got>=i.order.n)){b();continue}m(v.ground||v.extra?.1:v.big?.17:.25)}},dodge(){i.t-i.dodged<2||(i.dodged=i.t,i.score+=200,m(.15),e.shout("\u05D4\u05EA\u05D7\u05DE\u05E7\u05EA!",1,"#a9dcff"))},update(v,p){i.heavy>0&&(i.heavy-=v,i.power=St(i.heavy/tc.time),i.heat=0,i.heavy<=0&&(i.heavy=i.power=0,Dt.power(!1))),!(!(i.free||i.soft)||!p||i.closing)&&(i.order?(i.order.air&&(h-=v)<0&&(h=3,i.foes.some(y=>f(y)&&c(y)&&y.p.distanceTo(t.p)<2300)||s(i.order.air)),(u+=v)>75&&(i.order=null,l=0)):(l-=v)<0&&d())}}}var Hu=j(0,1,0),ec=Math.PI,$a=an||on,zv=i=>i[Math.floor(Math.random()*i.length)],Ii=(i,t,e)=>{let n=St((e-i)/(t-i));return n*n*(3-2*n)},li=j(600,0,1200),nc=820,ic=470,sc=[-610,-140],Sf=i=>1+.09*Math.sin(2*i+1)+.06*Math.sin(3*i+.5)+.035*Math.sin(5*i+2)+.018*Math.sin(9*i),wf=`vec2 iq=(w-vec2(${li.x.toFixed(1)},${li.z.toFixed(1)}))/vec2(${nc}.,${ic}.); float ith=atan(iq.y,iq.x), ir=length(iq)/(1.+.09*sin(2.*ith+1.)+.06*sin(3.*ith+.5)+.035*sin(5.*ith+2.)+.018*sin(9.*ith));`,Vu=(i,t)=>Math.hypot(i/nc,t/ic)/Sf(Math.atan2(t/ic,i/nc)),Yr=(i,t)=>{let e=(h,f)=>{let c=Math.sin(h*127.1+f*311.7)*43758.5453;return c-Math.floor(c)},n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s,l=r*r*(3-2*r),u=a*a*(3-2*a);return $t($t(e(n,s),e(n+1,s),l),$t(e(n,s+1),e(n+1,s+1),l),u)},rr=(i,t)=>{let e=Vu(i,t);if(e>1)return-Ii(1,1.12,e)*9;let n=Math.hypot(i-sc[0],t-sc[1]),s=64*Ii(200,46,n+(Yr(i*.02,t*.02)-.5)*50*Ii(46,90,n))*Ii(1,.9,e),r=Ii(620,540,Math.abs(i))*Ii(320,270,Math.abs(t)),a=(Yr(i*.012+3,t*.012)*9+Yr(i*.04,t*.04+7)*3)*(1-r);return Ii(1,.86,e)*(6+a*Ii(.98,.8,e))+s},Ef=(i,t)=>Math.max(0,rr(i-li.x,t-li.z)),Gu=[["hang",[3,3,3],[[-150,-165],[0,-165],[150,-165]]],["ctrl",[1,1,1],[[262,-140]]],["radar",[1,1,1],[sc]],["silo",[4,4,4],[[375,-115],[433,-115],[375,-172],[433,-172]]],["hut",[3,3,4],[[-265,-140],[-312,-140],[-359,-140],[-406,-140]]],["bunk",[2,2,3],[[-250,250],[215,252],[640,30]]],["pk_he",[2,2,3],[[-180,-82],[60,-82],[-60,-82]]],["pk_ju",[1,2,2],[[180,-82],[-300,-70]]],["pk_fw",[2,3,3],[[-245,62],[-205,62],[-165,62]]],["nest",[4,5,7],[[-60,112],[330,92],[-440,70],[525,-70],[130,112],[-215,-225],[470,150]]],["trans",[1,1,1],[[88,585]]]],Tf=[["land",1.3],["des",1.85],["barge",.95],["land",2.35],["land",5.6],["barge",3.6],["des",4.6],["land",.35],["barge",2.9],["des",5.9]],Hv=[6,8,10],Af=i=>[0,1,2].map(t=>i.plan.reduce((e,n)=>e+(We[n[0]].extra&&!n[3]?0:n[1][t]),0)+(i.nship?.[t]||0));function Rf(i,t=Yu){let{G:e,me:n,fx:s,on:r,W:a,L:l,fires:u,craft:h}=i,f=j(),c=j(),o=new ye,m=new ye,d=new Mn(0,0,0,"YXZ"),b=t.O,v=t.h,p=null,y=null,S=null,x=null,_=null,M=null,g,w=null,P={},T=0,U=!1,D=!1,B=null,q={hole:(R,z)=>{M?.hole(R,z),B?.hole?.(R)},clean:()=>M?.clean(),begin(){},shadow:(...R)=>M?.shadow(...R),spot:(R,z)=>z.copy(b),end:0},K=R=>R.startsWith("pk_")&&R.slice(3),ut=R=>We[R.k].ship,A=(R,z,I,C=0,k)=>(R.p.set(b.x+z,0,b.z+I),R.p.y=k!==void 0?k:ut(R)?0:v(R.p.x,R.p.z)+(K(R.k)?P[K(R.k)]:0),d.set(0,K(R.k)?ec+C+z*7%5*.03:C,0),R.yaw=C,R.q.setFromEuler(d),R.qi.copy(R.q).invert(),R),O=(R,z,I,C,k,J,X,$=0)=>{R.p.set(z,I,C),R.fw.set(k,$,J).normalize(),R.yaw=Math.atan2(-k,-J),d.set(Math.asin(St(R.fw.y,-1,1)),R.yaw,0),R.q.setFromEuler(d),R.qi.copy(R.q).invert(),R.v2.copy(R.fw).multiplyScalar(X)},V=R=>{let z=e.t,[I,C,k,J]=t.orbit||[1240,860,1040,740],X=R.k==="des"?I:k,$=R.k==="des"?C:J,Y=R.at+z*R.v/950;R.p.set(b.x+Math.cos(Y)*X,Math.sin(z*.7+R.seed)*.3,b.z+Math.sin(Y)*$),R.fw.set(-Math.sin(Y)*X,0,Math.cos(Y)*$).normalize(),R.yaw=Math.atan2(-R.fw.x,-R.fw.z),d.set(Math.sin(z*.62+R.seed)*.012,R.yaw,Math.sin(z*.8+R.seed*2)*.02),R.q.setFromEuler(d),R.qi.copy(R.q).invert(),R.v2.copy(R.fw).multiplyScalar(R.v)},[G,it,wt]=t.road||[-410,205,860],Bt=R=>{let z=(R.s0+e.t*13)%(wt*2),I=z>wt,C=b.x+G+(I?wt*2-z:z),k=b.z+it+(I?-6:6);O(R,C,v(C,k)+.3,k,I?-1:1,0,13)},lt=(R,z=1)=>{for(let I=0;I<4;I++)s.puff(f.set(R.x+F(-3,3)*z,R.y>9?R.y:.5,R.z+F(-3,3)*z),j(F(-4,4)*z,F(12,30)*z,F(-4,4)*z),2.4*z,F(9,15)*z,F(1,1.9),{c:[.75,.8,.84],a:.75,drag:1.5})};return g=jl(i,{way:j(0,0,-1),key:"i",tough:1,all:t.words.all,talk:(R,z)=>K(R.k)?"i_plane":We[R.k].ship?zv(["i_ship","s_hit1"]):We[R.k].fuel?"p_tank":R.k==="nest"?"t_flak":["i_hit1","i_hit2","p_hit1"][z%3],move:(R,z)=>{R.at!==void 0?V(R):R.s0!==void 0?Bt(R):B?.move&&B.move(R,z)},wreck(R,z){let I=R.p.clone(),C={k:R.k,p:I,q:R.q.clone(),v:R.v2.clone(),yaw:R.yaw||0,t:0,side:Math.random()<.5?1:-1,ax:j(F(-1,1),0,F(-1,1)).normalize(),low:z.fuel?.16:.25,len:z.h[2]>40?18:10,nose:Math.random()<.5?1:-1,ship:z.ship,y0:z.ship?I.y:0};if(B?.wreck?.(R,z,C)||(g.wrecks.push(C),z.ship))return;q.hole(I,7+z.k*4.5);let k=z.h[0]>11;if(u.length<($a?6:9)&&z.k>1.8&&u.push({p:I.clone().add(j(0,3,0)),t:80,n:0,k:z.fuel?1.7:k?1.1:.7}),k)for(let J=0;J<9;J++)i.after(.2+J*.13,()=>{let X=j(F(-1,1)*z.h[0],2,F(-1,1)*z.h[2]).applyQuaternion(C.q).add(I);s.puff(X,j(F(-14,14),F(4,12),F(-14,14)),8,F(22,38),F(3,5),{c:t.dust||[.5,.44,.34],a:.65,drag:1.1})})},live(R,z){!U&&z&&e.left<=e.all/2&&(U=!0,Dt.say(t.words.sHalf||"i_half",!0),r.shout(t.words.half,1.8,"#7dffb0")),T+=R;for(let I of g.cars)I.state==="fly"&&I.k==="des"&&Math.random()<R*2&&s.puff(c.set(0,24,8).applyQuaternion(I.q).add(I.p),f.set(3,6,1),4,F(20,30),6,{c:[.07,.068,.066],a:.42,drag:.12});B?.live?.(R,z);for(let I of g.wrecks){if(I.t+=R,!I.ship||I.t>I.len+6)continue;let C=We[I.k],k=St(I.t/I.len);if(I.v.multiplyScalar(Math.exp(-R*.25)),I.p.addScaledVector(I.v,R),c.set(F(-.6,.6)*C.h[0],C.h[1]*(.7-k),F(-.7,.7)*C.h[2]).applyQuaternion(I.q).add(I.p),c.y>I.y0&&k<.85&&Math.random()<R*9&&(s.puff(c,f.set(1,9,0),4,13,F(.5,.9),{kind:1,a:1,drag:.3}),s.puff(c,f.set(4,12,2),6,38,6,{a:.6,drag:.1})),Math.random()<R*8*k&&lt(c.setY(I.y0),.7),k<.75&&Math.random()<R*.5){let J=c.clone().setY(I.y0+5);s.boom(J,j(0,6,0),F(1,1.7)),Dt.boom(f.copy(J).sub(n.p),.8)}}},own:{get R(){return q},get ready(){return!!M},get ex(){return B},foam:lt,core:b,D:t,words:t.words,from:t.from||[1120,-140,215],steep:t.steep,wet:R=>t.wet?t.wet(R):v(R.x,R.z)<.6,strip:t.strip&&((R,z)=>{let[I,C]=t.strip;R.p.set(b.x+I+z*70,0,b.z+C+(z?9:-9)),R.p.y=v(R.p.x,R.p.z)+5,R.v.set(1,0,0),R.sp=48,R.q.setFromAxisAngle(Hu,-ec/2),R.state="roll",R.st=0,R.side=z?1:-1}),async equip(R,z,I,C,k){y=R,S=z,_=I,x=C;for(let X of["he","ju","fw"]){let $=Ci(X),Y=$.attributes.position,pt=0;for(let Q=0;Q<Y.count;Q++)pt=Math.min(pt,Y.getY(Q));P[X]=-pt*(be[X].size||1)+.15}let J=await t.ground(k,a);p=t.sea?zu(k,a,t.sea,t.wash?.()):null,B=t.make?.({C:i,D:t,O:b,h:v,set:A,pose:O,foam:lt,scene:k,x:J,base:P,get T(){return g},get X(){return J},get Fl(){return _}}),M=J},start(){s.clear(),q.clean(),e.tanks=0,g.cars=[],g.wrecks=[],U=!1;let R=e.soft?0:e.level;for(let[z,I,C,k]of t.plan)for(let[J,X,$,Y]of C.slice(0,I[R]))A(g.make(z,k?{...k}:{}),J,X,$,Y);if(t.ships)for(let[z,I]of t.ships.slice(0,t.nship[R]))V(g.make(z,{at:I,v:z==="des"?12:9}));for(let[z,I]of t.tanks)A(g.make("tank"),z,I);for(let z=0;z<(t.lorries??5);z++)Bt(g.make("lorry",{s0:z<3?180+z*34:1050+z*34}));return B?.start?.(R),e.togo=0,g.cars},get part(){let R=g.cars.filter(z=>!z.extra);return R.length?Math.round(R.filter(z=>z.state==="gone").length/R.length*100):0},show(R){if(!(!M||R===D)){D=R,p&&(p.G.visible=R),M.G.visible=R;for(let z of a.lands)z.visible=!R;a.noland=R,R?(w=a.h,a.h=v):a.h=w}},begin(){},draw(R){if(!M)return;y.begin(),S?.begin(),_?.begin(),x?.begin(),M.begin(),p?.begin(R);let z=(C,k,J)=>{for(let X of[-19,-5,8])y.put("tiger",f.set(0,3.5,X).applyQuaternion(k).add(C),k,R,J,1.35)},I=(C,k,J,X)=>{let $=K(C);$?h.put($,k,J,R,{soot:X.soot,flash:X.flash,dead:X.run?void 0:[!0,!0]}):C==="nest"?y.put("gun",k,X.aimq||J,R,X,2):C==="tank"?y.put("tiger",k,J,R,X,1.5):C[1]==="_"&&C[0]==="r"?y.put(C.slice(2),k,J,R,X,1.55):C==="lorry"?x.put("truck",k,J,R,X,ri*1.5):M.has(C)?M.put(C,k,J,R,X):We[C].ship?(_.put(C,k,J,R,X),C==="barge"&&z(k,J,X)):S.put(C,k,J,R,X,1.35)};t.deco?.((C,k,J,X=0,$)=>M.put(C,f.set(b.x+k,$??v(b.x+k,b.z+J),b.z+J).clone(),m.setFromAxisAngle(Hu,X),R,{})),B?.draw?.(R,I);for(let C of g.cars){if(C.state!=="fly"||C.hide)continue;let k=We[C.k],[J,X,$]=k.h;if(C.k==="radar"?(o.setFromAxisAngle(Hu,T*.5),I(C.k,C.p,o,C)):I(C.k,C.p,C.q,C),k.ship){p?.wake(C.p,C.yaw||0,J,$,C.at===void 0?C.wake??.35:1);continue}if(C.k==="radar"||C.noshade)continue;let Y=v(C.p.x,C.p.z),pt=C.p.y-Y;if(pt>60)continue;if(c.copy(C.p),c.y=Y+.45,c.x+=X*.4,c.z-=X*.28,K(C.k)){c.copy(C.p),c.y=Y+.45,c.x+=1.5+pt,c.z-=1+pt*.7,M.shadow(c,C.yaw||0,J*1.02,$*.26,.42),M.shadow(c,C.yaw||0,J*.13,$*.95,.42);continue}let Q=C.k==="lorry";M.shadow(c,Q?0:C.yaw||0,(Q?$:J)+X*.38,(Q?J:$)+X*.26,.5)}for(let C of g.wrecks){let k=We[C.k];if(C.own)continue;if(C.ship){if(C.t>C.len){p?.wake(C.p,C.yaw,k.h[0]*2.4,k.h[2]*.5,-St(1-(C.t-C.len)/25));continue}let $=C.t/C.len,Y=$*$;d.set(C.nose*Y*(k.h[2]>40?.34:.6),0,C.side*Math.min(1,$*1.4)*.5),o.setFromEuler(d),c.copy(C.p),c.y-=Y*(k.h[1]*.9+k.h[2]*.5),I(C.k,c.clone(),o.premultiply(C.q).clone(),{soot:St(.5+$)}),p?.wake(C.p,C.yaw,k.h[0]*(1+$),k.h[2],(1-$)*.8);continue}let J=St(C.t/2.2),X=J*J;o.setFromAxisAngle(C.ax,C.k==="radar"||C.k==="ctrl"?X*.5:C.k==="stack"?X*1.5:k.h[0]<11?J*.35:X*.07*C.side),c.copy(C.p),k.h[0]>=11&&(c.y-=X*1.2),I(C.k,c.clone(),m.copy(o).multiply(C.q),{soot:$t(.7,1,J),sy:k.h[0]>=11||C.k==="hut"?$t(1,C.low,X):1})}p?.end(),M.end()},last(){for(let R of[y,S,_,x])R?.end()},hide(){g.show(!1);for(let R of[y,S,_,x])R&&(R.begin(),R.end())}}}),t.T=g,g}var rc=i=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${i},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`,ts=(i,t)=>new xe(t,i),Wu=i=>{let t=new Dn;return t.visible=!1,i.add(t),{G:t,add:(e,n)=>(e.frustumCulled=!1,e.renderOrder=n,t.add(e),e)}};function Vv(i){let{G:t,add:e}=Wu(i),n=11,s=()=>(n=n*16807%2147483647)/2147483647;{let l=$a?104:190,u=$a?66:120,h=[],f=[];for(let o=0;o<=u;o++)for(let m=0;m<=l;m++){let d=(m/l*2-1)*990,b=(o/u*2-1)*580;h.push(li.x+d,rr(d,b),li.z+b)}for(let o=0;o<u;o++)for(let m=0;m<l;m++){let d=o*(l+1)+m;Math.max(h[d*3+1],h[d*3+4],h[(d+l+1)*3+1],h[(d+l+2)*3+1])<-7||f.push(d,d+l+1,d+1,d+1,d+l+1,d+l+2)}let c=new Xe;c.setAttribute("position",ts(3,h)),c.setIndex(f),c.computeVertexNormals(),e(new re(c,Ae("varying vec3 vN;","vP=position-uO; vN=normal;",`vec3 w3=vP+uO, n=normalize(vN); vec2 w=w3.xz, p=w-vec2(${li.x.toFixed(1)},${li.z.toFixed(1)}); ${wf} float d=length(vP), n1=ns(vec3(w*.017,1.)), n2=ns(vec3(w*.11,3.)), n3=ns(vec3(w*.7,5.)), nf=smoothstep(1400.,150.,d);
      vec3 sand=mix(vec3(.56,.47,.32),vec3(.70,.61,.45),n2)*(.88+.2*n1+.14*(n3-.5)*nf); sand*=mix(.58,1.,smoothstep(.1,1.6,w3.y+n2*.6)); vec3 dry=mix(vec3(.27,.26,.12),vec3(.40,.35,.19),n2*.6+n3*.4), green=mix(vec3(.075,.115,.035),vec3(.15,.185,.07),n3); float gr=smoothstep(.36,.62,n1*.6+n2*.4); vec3 t=mix(dry,green,gr*.85); t=mix(sand,t,smoothstep(.93,.80,ir+(n2-.5)*.10)); vec3 rock=mix(vec3(.30,.255,.205),vec3(.48,.42,.34),ns(vec3(w3.x*.06,w3.y*.35,w3.z*.06)))*(.75+.4*n3); t=mix(t,rock,smoothstep(.90,.72,n.y));
      float fw=max(fwidth(p.x),fwidth(p.y)); float apron=smoothstep(3.,0.,max(abs(p.x)-250.,abs(p.y+92.)-42.)+(n2-.5)*4.); float link=smoothstep(2.,0.,max(min(abs(p.x+240.),abs(p.x-240.))-11.,abs(p.y+40.)-40.)); apron=max(apron,link); apron=max(apron,smoothstep(3.,0.,max(abs(p.x+205.)-62.,abs(p.y-54.)-26.)+(n2-.5)*3.)); t=mix(t,mix(vec3(.33,.315,.28),vec3(.44,.42,.375),n2)*(.85+.25*n3),apron*.93); { vec2 q=abs(fract(p/12.)-.5); t*=1.-.2*apron*smoothstep(.48,.5,max(q.x,q.y))*smoothstep(1.8,.3,fw); }
      float run=smoothstep(1.5,0.,max(abs(p.x-80.)-480.,abs(p.y)-26.)); vec3 tar=mix(vec3(.105,.103,.10),vec3(.17,.165,.155),n2*.6+n3*.4)*(1.-.35*smoothstep(9.,2.,abs(abs(p.y)-5.))*n1); t=mix(t,tar,run); float ln=smoothstep(1.+fw,.6,abs(p.y))*step(.45,fract(p.x/44.))*step(abs(p.x-80.),415.); ln=max(ln,step(abs(abs(p.x-80.)-452.),16.)*step(.5,fract(p.y/6.5))*step(abs(p.y),23.)); ln=max(ln,smoothstep(.9+fw,.4,abs(abs(p.y)-24.5))); t=mix(t,vec3(.62,.60,.54),ln*run*.75*(.6+.5*n3)); 
      float road=smoothstep(1.5,0.,max(abs(p.y-205.)-11.,abs(p.x-20.)-450.)+(n3-.5)); road=max(road,smoothstep(1.5,0.,max(abs(p.x-60.)-7.,abs(p.y-320.)-125.)+(n3-.5))); road=max(road,smoothstep(1.5,0.,max(abs(p.x+480.)-6.,abs(p.y-30.)-180.)+(n3-.5))); road=max(road,smoothstep(1.5,0.,max(abs(p.y+125.)-6.,abs(p.x+440.)-130.)+(n3-.5))); t=mix(t,vec3(.47,.40,.28)*(.8+.35*n2),road*(1.-run)*.85);
      t*=1.-.55*smoothstep(1.,.2,length((p-vec2(404.,-143.))/62.)+(n2-.5)*.5)*.7; float nl=max(dot(n,uSun),0.); c=t*(vec3(.34,.42,.58)+SC*nl*.72); float su=smoothstep(1.1,.0,abs(w3.y-.35-.5*sin(uT*.5+n1*9.)))*smoothstep(.3,.6,n2+.15); c=mix(c,vec3(1.05,1.1,1.15),su*.8); c=air(c,vP);`,{vend:rc("1.0015")})),-5.1)}let r=[...Gu.flatMap(l=>l[2]),...Array.from({length:8},(l,u)=>[-160+u*40,162])],a=(l,u)=>Math.abs(l-60)>45&&!(Math.abs(l)<600&&u>-245&&u<290)&&r.every(h=>Math.hypot(h[0]-l,h[1]-u)>(h===sc?75:95));{let l=[],u=$a?150:330;for(let h=0;h<9e3&&l.length<u*4;h++){let f=(s()*2-1)*900,c=(s()*2-1)*520,o=Vu(f,c);if(o>.95||o<.5||!a(f,c)||Yr(f*.013+9,c*.013)<.42)continue;let m=rr(f,c);Math.abs(rr(f+6,c)-m)+Math.abs(rr(f,c+6)-m)>5||l.push(li.x+f,m-.3,li.z+c,Math.floor(s()*60)+.6+s()*.39)}qu(e,l)}{let l=new wa(1,$a?1:2),u=[],h=l.attributes.position;for(let c=0;c<h.count;c++){let o=.72+.5*Yr(h.getX(c)*1.7+5,h.getY(c)*1.7+h.getZ(c)*1.3+9);h.setXYZ(c,h.getX(c)*o,h.getY(c)*o,h.getZ(c)*o)}l.computeVertexNormals();for(let c=0;c<26;c++){let o=2.3+s()*2.6,m=1+s()*.06,d=Sf(o)*m,b=Math.cos(o)*nc*d,v=Math.sin(o)*ic*d;u.push(li.x+b,s()*2,li.z+v,5+s()*13)}let f=new wn;f.setAttribute("position",h),f.setAttribute("nor",l.attributes.normal),f.setAttribute("iT",new un(new Float32Array(u),4)),e(new re(f,Ae("varying vec3 vN;","float s=sin(iT.x),k=cos(iT.x); mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*(position*vec3(1.,.8,1.)*iT.w)+iT.xyz-uO; vN=R*nor;","vec3 w=vP+uO,n=normalize(vN); vec3 t=mix(vec3(.22,.19,.155),vec3(.45,.39,.31),ns(w*vec3(.1,.5,.1)))*(.7+.5*ns(w*.8)); t*=mix(.35,1.,smoothstep(.5,3.,w.y)); c=t*(vec3(.34,.42,.58)+SC*max(dot(n,uSun),0.)*.72); c=mix(c,vec3(1.05,1.1,1.15),smoothstep(1.3,.2,w.y+ns(w*.5+uT*.3)*1.2)*.8); c=air(c,vP);",{vdef:"attribute vec3 nor; attribute vec4 iT;"})),-6)}return Object.assign({G:t},Xu(e,Ef))}function qu(i,t){{let e=[],n=[],s=[],r=(f,c,o,m,d)=>{e.push(...f,...c,...o);for(let b=0;b<3;b++)n.push(...m),s.push(...d)},a=f=>[f*f*.012,f,0],l=[.2,.155,.105];for(let f=0;f<3;f++)for(let c=0;c<5;c++){let o=f*4,m=o+4,[d,b]=[c/5*6.283,(c+1)/5*6.283],v=.52-f*.1,p=v-.1,y=(x,_,M)=>{let g=a(x);return[g[0]+Math.cos(_)*M,g[1],Math.sin(_)*M]},S=[Math.cos((d+b)/2),.1,Math.sin((d+b)/2)];r(y(o,d,v),y(m,d,p),y(m,b,p),S,l),r(y(o,d,v),y(m,b,p),y(o,b,v),S,l)}let u=a(12);for(let f=0;f<9;f++){let c=f/9*6.283+f%2*.2,o=Math.cos(c),m=Math.sin(c),d=f%2?1.6:.7,b=(x,_,M)=>[u[0]+o*x-m*M,u[1]+_,m*x+o*M],v=[.1,.155,.04],p=[.17,.22,.07],y=[b(0,0,0),b(2.6,d,0),b(5.4,d*.4-.8,0),b(7,d*.1-3,0)],S=[.15,1.15,.95,.1];for(let x=0;x<3;x++)for(let _ of[-1,1]){let M=y[x],g=y[x+1],w=[2.6,5.4,7],P=b([0,2.6,5.4][x],y[x][1]-u[1]-S[x]*.45,_*S[x]),T=b(w[x],y[x+1][1]-u[1]-S[x+1]*.45,_*S[x+1]),U=[o*.2-m*_*.4,.9,m*.2+o*_*.4];r(M,g,T,U,x?p:v),r(M,T,P,U,x?p:v)}}let h=new wn;h.setAttribute("position",ts(3,e)),h.setAttribute("nor",ts(3,n)),h.setAttribute("col",ts(3,s)),h.setAttribute("iT",new un(new Float32Array(t),4)),i(new re(h,Ae("varying vec3 vN,vC;","float an=floor(iT.w)*.1047, z=fract(iT.w)*1.35, s=sin(an),k=cos(an); vec3 p=position; float sw=smoothstep(3.,13.,p.y); p.xz+=sw*vec2(sin(uT*1.1+iT.x),cos(uT*.9+iT.z))*.28; p*=z; mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*p+iT.xyz-uO; vN=R*nor; vC=col;","vec3 n=normalize(vN); float nl=abs(dot(n,uSun))*.75+.15; c=vC*(vec3(.40,.50,.62)*.8+SC*nl*.75); c=air(c,vP);",{side:Ve,vdef:"attribute vec3 nor,col; attribute vec4 iT;"})),-6)}}function Xu(i,t,e){let n={},s=_=>{let M=[],g=[],w=[],P=j(),T=j(),U=(A,O,V=0,G)=>{P.set(...A[1]).sub(T.set(...A[0]));let it=P.cross(j(...A[2]).sub(T)).normalize().toArray();for(let wt of A.length===3?[0,1,2]:[0,1,2,0,2,3])M.push(...A[wt]),g.push(...G?G[wt]:it),w.push(...O,V)};_(U,(A,O,V,G,it,wt,Bt,lt)=>{let[R,z,I,C,k,J]=[A-G,A+G,O,O+it,V-wt,V+wt];U([[R,I,J],[z,I,J],[z,C,J],[R,C,J]],Bt,lt),U([[z,I,k],[R,I,k],[R,C,k],[z,C,k]],Bt,lt),U([[z,I,J],[z,I,k],[z,C,k],[z,C,J]],Bt,lt),U([[R,I,k],[R,I,J],[R,C,J],[R,C,k]],Bt,lt),U([[R,C,J],[z,C,J],[z,C,k],[R,C,k]],Bt,lt)});let B=new wn,q=16,K={};B.setAttribute("position",ts(3,M)),B.setAttribute("nor",ts(3,g)),B.setAttribute("col",ts(4,w));for(let A of["r0","r1","r2","dm"])K[A]=new un(new Float32Array(q*4),4),K[A].setUsage(Fn),B.setAttribute(A,K[A]);B.instanceCount=0;let ut=i(new re(B,r),-6);return{g:B,t:K,m:ut,n:0,M:q}},r=Ae("varying vec3 vN,vL; varying vec4 vC,vD;","mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor; vL=position; vC=col; vD=dm;","vec3 n=normalize(gl_FrontFacing?vN:-vN), t=vC.rgb; float k=vC.a, n1=ns(vL*.35), n2=ns(vL*vec3(1.6,.5,1.6)), f=fwidth(vL.z); t*=.72+.35*n1+.25*n2; float ro=.75; vec3 f0=vec3(.03); if(k>.2&&k<.4){ t*=1.-.30*smoothstep(.25,.5,abs(fract(vL.z/1.3)-.5))*smoothstep(.9,.15,f); t=mix(t,vec3(.23,.12,.06),smoothstep(.60,.82,ns(vL*vec3(.4,.9,.4)))*.55); ro=.55; } else if(k>.5&&k<.7){ t=vec3(.03,.05,.06); ro=.12; f0=vec3(.10); } t*=mix(.55,1.,smoothstep(0.,5.,vL.y)); t=mix(t,vec3(.012),clamp(vD.y*(.6+.4*n1),0.,.95)); c=lit(vP,n,t,ro,f0,1.,1.)+vec3(1.,.8,.5)*vD.z; c=air(c,vP);",{side:Ve,vdef:"attribute vec3 nor; attribute vec4 col,r0,r1,r2,dm;"}),a=[.3,.31,.24],l=[.5,.47,.4],u=[.035,.035,.035],h=(_,M,g,w,P,T,U)=>{let D=q=>{let K=q/P*ec;return[-Math.cos(K)*M,Math.sin(K)**.8*g]},B=q=>{let K=q/P*ec;return[-Math.cos(K)*.8,Math.sin(K),0]};for(let q=0;q<P;q++){let K=D(q),ut=D(q+1),A=B(q),O=B(q+1);_([[K[0],K[1],w],[ut[0],ut[1],w],[ut[0],ut[1],-w],[K[0],K[1],-w]],T,.3,[A,O,O,A]);for(let V of[w,-w])_([[K[0],0,V*.995],[ut[0],0,V*.995],[ut[0],ut[1],V*.995],[K[0],K[1],V*.995]],T.map(G=>G*.9),.3,Array(4).fill([0,0,Math.sign(V)]))}_([[-M*U[0],0,w],[M*U[0],0,w],[M*U[0],g*U[1],w],[-M*U[0],g*U[1],w]],u,0,Array(4).fill([0,0,1]))};n.hang=s((_,M)=>{h(_,27,21,30,16,a,[.72,.68]);for(let g of[-1,1])M(g*23.2,0,31,3.6,13,.6,[.36,.36,.28],.3);for(let g of[-10,0,10])M(g,0,30.2,.35,14.2,.3,[.2,.2,.16])}),n.hut=s((_,M)=>{h(_,10,10,22,10,[.36,.35,.27],[.22,.55]);for(let g of[-1,1])M(g*5.4,4,22,1.3,2.4,.25,u,.6)}),n.bunk=s((_,M)=>{let g=[.58,.55,.47],w=[[17,0],[14,6.5],[13,7.5]],P=(T,U)=>[[-T,U,T],[T,U,T],[T,U,-T],[-T,U,-T]];for(let T=0;T<2;T++){let U=P(...w[T]),D=P(...w[T+1]);for(let B=0;B<4;B++)_([U[B],U[(B+1)%4],D[(B+1)%4],D[B]],g)}_(P(13,7.5),g),M(0,7.5,-1,8,3.4,8,g);for(let[T,U,D,B]of[[0,7.2,6,1],[0,-9.2,6,1],[7.2,-1,1,6],[-7.2,-1,1,6]])M(T,8.4,U,D,1.3,B,u,.6);M(0,8.6,11,.5,.9,5.5,[.1,.1,.1])}),n.ctrl=s((_,M)=>{let g=[.62,.58,.48];M(0,0,0,15,9,11,g),M(0,9,0,15.6,.8,11.6,[.4,.38,.33]),M(0,9.8,0,7.5,9,7.5,g),M(0,18.8,0,9.4,5,9.4,u,.6),M(0,23.8,0,10.4,1.2,10.4,[.38,.36,.31]),M(4,25,4,.22,11,.22,[.5,.12,.08]);for(let w of[-10,-5,0,5,10])for(let P of[11.05,-11.05])M(w,3,P,1.4,3,.1,u,.6);M(0,18.2,0,11,.6,11,[.4,.38,.33])}),n.radar=s((_,M)=>{let g=[.16,.17,.13];M(0,0,0,6,5,6,[.52,.49,.42]),M(0,5,0,.9,6,.9,g);for(let w=0;w<=6;w++)M(-15+w*5,8,0,.3,21,.3,g);for(let w=0;w<=6;w++)M(0,8+w*3.4,0,15.3,.5,.3,g);for(let w=0;w<6;w++)for(let P of[0,1,2])M(-12.5+w*5,10+P*6.8,1.6,1.7,.3,.2,[.6,.58,.5])}),n.pier=s((_,M)=>{M(0,3.2,0,11,1.4,118,[.42,.36,.27],.3);for(let w=-110;w<=112;w+=18)for(let P of[-1,1])M(P*9,-6,w,.9,9.4,.9,[.16,.13,.1]);for(let[w,P]of[[-5,60],[-5,48],[-5.5,20],[-5,74]])M(w,4.6,P,3,4,4,[.33,.29,.17]);for(let w of[40,95])M(-7,4.6,w,1.2,17,1.2,[.15,.16,.15]),M(4,20,w,13,1,.7,[.15,.16,.15])}),e?.(n,s,{IRON:a,CON:l,DARK:u,arch:h});let f=90,c=new wn,o=new gn(2,2),m=new un(new Float32Array(f*4),4),d=new un(new Float32Array(f*4),4);c.setIndex(o.index),c.setAttribute("position",o.attributes.position);for(let _ of[m,d])_.setUsage(Fn);c.setAttribute("iA",m),c.setAttribute("iB",d);let b=i(new re(c,Ae("varying vec2 vU; varying float vK;","vec2 f=vec2(sin(iB.x),cos(iB.x)); vP=iA.xyz-uO+vec3(f.x*position.y*iB.z+f.y*position.x*iB.y,0.,f.y*position.y*iB.z-f.x*position.x*iB.y); vU=position.xy; vK=iB.w; ","if(vK<0.){ vec3 w=vP+uO; float r=length(vU)+(ns(w*.45)-.5)*.5+(ns(w*1.6)-.5)*.2; al=smoothstep(.95,.35,r)*.92; c=mix(vec3(.012),vec3(.09,.066,.045),smoothstep(.30,.62,r)); c=air(c,vP)*al; } else { vec2 q=abs(vU); al=smoothstep(1.,.62,q.x)*smoothstep(1.,.72,q.y)*vK; c=vec3(0.); }",{side:Ve,blend:Rn,vdef:"attribute vec4 iA,iB;"})),-4),v=[],p=0,y=new Me,S=j(1,1,1),x=j();return{has:_=>!!n[_],hole(_,M){let g=t(_.x,_.z);g<.8||(v.unshift([_.x,g+.5,_.z,Math.random()*6,M]),v.length=Math.min(v.length,30))},clean(){v.length=0},begin(){p=0;for(let _ in n)n[_].n=0},shadow(_,M,g,w,P){p>=f||(m.setXYZW(p,_.x,_.y,_.z,0),d.setXYZW(p++,M,g,w,P))},put(_,M,g,w,P){let T=n[_];if(!T||T.n>=T.M)return;y.compose(x.copy(M).sub(w),g,S.set(1,P.sy??1,1));let U=y.elements,D=T.n++;T.t.r0.setXYZW(D,U[0],U[4],U[8],U[12]),T.t.r1.setXYZW(D,U[1],U[5],U[9],U[13]),T.t.r2.setXYZW(D,U[2],U[6],U[10],U[14]),T.t.dm.setXYZW(D,0,P.soot||0,P.flash||0,0)},end(){for(let _ in n){let M=n[_];M.g.instanceCount=M.n,M.m.visible=M.n>0;for(let g in M.t)M.t[g].needsUpdate=!0}for(let _ of v){if(p>=f)break;m.setXYZW(p,_[0],_[1],_[2],0),d.setXYZW(p++,_[3],_[4],_[4],-1)}c.instanceCount=p,b.visible=p>0,m.needsUpdate=d.needsUpdate=!0}}}var Gv=i=>i.replace("c=mix(deep,sky",`${wf} float sh=smoothstep(1.42,1.,ir+(n0-.5)*.16); deep=mix(deep,mix(vec3(.018,.155,.17),vec3(.10,.40,.36),sh*sh)*1.15,smoothstep(0.,.55,sh)); c=mix(deep,sky`).replace(/c=air\(c,vP\);$/,"{ float dm=(ir-1.)*560.; float wv=sin(dm*.17+t*.8+n1*5.)*.5+.5, fr=ns(vec3(w*.33,t*.3)); float su=smoothstep(.72,.98,wv)*smoothstep(62.,6.,dm)*smoothstep(.25,.6,fr)+smoothstep(9.,0.,dm+fr*5.-2.); c=mix(c,vec3(1.05,1.1,1.15),clamp(su,0.,1.)*.82); } c=air(c,vP);"),Yu={id:5,name:"\u05D4\u05D0\u05D9",O:li,h:Ef,plan:Gu,ships:Tf,nship:Hv,tanks:Array.from({length:8},(i,t)=>[-160+t*40,160+t%2*7]),ground:Vv,sea:Gv,strip:[-330,0],deco:i=>i("pier",60,520,0,0),chart:()=>Wv(),words:{title:"\u05D4\u05D0\u05D9 \u05D4\u05DE\u05D1\u05D5\u05E6\u05E8, 1944",go:"\u05D4\u05D0\u05D9 \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05E0\u05E7\u05D5\u05EA \u05D0\u05D5\u05EA\u05D5 \u05DE\u05DB\u05DC \u05D0\u05D5\u05D9\u05D1!",soft:"\u05D4\u05D0\u05D9 \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",all:"\u05DB\u05DC \u05D4\u05D0\u05D9 \u05E0\u05D5\u05E7\u05D4!",half:"\u05D7\u05E6\u05D9 \u05D4\u05D0\u05D9 \u05E0\u05E7\u05D9!",up:"\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DE\u05E8\u05D9\u05D0\u05D9\u05DD \u05DE\u05D4\u05D0\u05D9!",won:"\u05D4\u05D0\u05D9 \u05E0\u05E7\u05D9, \u05DC\u05D0 \u05E0\u05E9\u05D0\u05E8 \u05D0\u05E3 \u05D0\u05D5\u05D9\u05D1",say:"i_start",win:"i_win"}};function Wv(){let t=Object.assign(document.createElement("canvas"),{width:720,height:720}),e=t.getContext("2d"),n=e.createImageData(720,720),s=2150/720;for(let r=0;r<720;r++)for(let a=0;a<720;a++){let l=(a-360)*s,u=(r-720/2)*s,h=Vu(l,u),f=rr(l,u),c=Yr(l*.02,u*.02)*20,o=(rr(l+9,u+9)-f)*5,m=(r*720+a)*4,d=h>1?[$t(150,88,Ii(1,1.4,h)),$t(180,122,Ii(1,1.4,h)),$t(168,130,Ii(1,1.4,h))]:h>.9?[226,211,166]:[142+c-o,140+c-o,98+c*.6-o];h<1&&Math.abs(u)<26&&Math.abs(l-80)<480?d=[74,72,68]:h<1&&Math.abs(l)<250&&Math.abs(u+92)<42&&(d=[178,170,150]),n.data.set([...d,255],m)}e.putImageData(n,0,0),e.fillStyle="#3f3a30";for(let[r,,a]of Gu)if(!["trans","nest"].includes(r))for(let[l,u]of a){let h=r==="hang"?20:11;e.fillRect(720/2+l/s-h/2,720/2+u/s-h/2,h,h)}e.fillRect(720/2+49/s,720/2+402/s,22/s,236/s),e.strokeStyle=e.fillStyle="#c3240f";for(let[r,a]of Tf.slice(0,7)){let l=360+Math.cos(a)*1010/s,u=720/2+Math.sin(a)*720/s;e.beginPath(),e.ellipse(l,u,r==="des"?24:14,8,Math.atan2(Math.cos(a)*.72,-Math.sin(a)),0,7),e.fill()}return e.lineWidth=10,e.beginPath(),e.ellipse(720/2,720/2,314,186,.03,.2,6.6),e.stroke(),{c:t,a:[720/2,720/2],b:[720/2,720/2],N:720}}var $u=(i,t,e=!1,n="")=>{let s=`float id=fract(iT.x*.731+iT.z*.317), dark=dot(iC,vec3(.33)); float cone=${e?"1.":"step(.66-smoothstep(.34,.2,dark)*.3,id)"}, two=step(.5,fract(id*17.)); float S=iT.w*mix(1.62,2.2,cone);`,a=Ae("varying vec2 vU,vW; varying vec3 vC,vL; varying float vB,vF;",s+" vec3 m=iT.xyz+vec3(0.,S*mix(.86,.92,cone),0.)-uO, f=normalize(-m), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); float fl=fract(id*31.)<.5?-1.:1.; vP=m+(r*position.x*fl+o*position.y)*2.*S; vL=vec3(dot(uSun,r)*fl,dot(uSun,o),dot(uSun,f)); float e=degrees(asin(clamp(f.y,0.,1.))), row=e<33.?clamp((e-5.)/28.,0.,1.):1.+clamp((e-33.)/31.,0.,1.), a=min(floor(row),1.); vB=smoothstep(.35,.65,row-a+(fract(id*53.)-.5)*.3); vec2 u=vec2(position.x+.5,.5-position.y); u=u*.985+.0075; vU=(vec2(two+cone*2.,a)+u)/vec2(4.,3.); vW=vU+vec2(0.,1./3.); vF=length(m); vP=mix(m,vP,step(S*1.15,vF)); "+"vec2 su=iT.xz/36000.+.5; float sh=texture2D(uS,su).r; vC=pow(iC*(.86+.26*fract(id*7.3)),vec3(2.2))*vec3(1.20,1.,.52)*mix(vec3(.34,.42,.50),vec3(1.95,1.76,1.40),sh);",`vec4 t=mix(texture2D(uA,vU),texture2D(uA,vW),vB); float cut=mix(.5,.30,smoothstep(150.,1200.,vF)); if(t.a<cut) discard; vec3 N=vec3(t.rg*2.-1.,0.); N.z=sqrt(max(0.,1.-dot(N.xy,N.xy))); float nl=clamp(dot(N,vL)*1.05+.06,0.,1.), b=t.b*1.3; c=vC*(vec3(.20,.24,.30)+nl*1.6)*(.10+1.25*b); ${n} c+=vC*pow(max(dot(normalize(vP),uSun),0.),4.)*.6*b; c=air(c,vP);`,{side:Ve,vdef:"attribute vec4 iT; attribute vec3 iC; uniform sampler2D uS; uniform vec3 uSun;",def:"uniform sampler2D uA;",u:{uS:{value:i.shade},uA:{value:t}}}),l=Ae("varying vec2 vU; varying float vA;",s+" vec2 d=-normalize(uSun.xz), s=vec2(-d.y,d.x); float L=S*mix(.62,.95,cone); vec2 q=d*(position.x*2.*L+L*.8)+s*position.y*2.*S*.62; vP=iT.xyz+vec3(q.x,.5,q.y)-uO; vU=position.xy*2.; vA=.62*texture2D(uS,iT.xz/36000.+.5).r*smoothstep(1500.,500.,length(vP));","float r=length(vU); if(r>1.) discard; al=vA*smoothstep(1.,.35,r); c=vec3(.012,.02,.03);",{blend:An,side:Ve,vdef:"attribute vec4 iT; attribute vec3 iC; uniform sampler2D uS; uniform vec3 uSun;",u:{uS:{value:i.shade}},vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*.985,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"});return{treeMat:a,dropMat:l}},Zu=i=>282*i+418*i*i*i,qv=i=>{let t=St(i/700,-1,1);for(let e=0;e<7;e++)t-=(Zu(t)-i)/(282+1254*t*t);return t},Zr=(i,t,e)=>{let n=St((e-i)/(t-i));return n*n*(3-2*n)},Cf=i=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${i},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`;async function Pf(i,t){let e=an||on,n=await(await Ns("rail.bin")).arrayBuffer(),s=new DataView(n).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s))),a=4+s,l=Q=>{let tt=new Int16Array(n,a,Q);return a+=Q*2,tt},u=Q=>{let tt=new Uint8Array(n,a,Q);return a+=Q,tt},{X0:h,X1:f,PIECES:c}=r,o=Float32Array.from(l(r.line),Q=>Q/4),m=Float32Array.from(l(r.route*2),Q=>Q/5),d=l(r.houses*6),b=l(r.trees*2),v=u(r.trees),p=u(r.trees*3),y=(f-h)/c,S=await Promise.all(Array.from({length:c},(Q,tt)=>Hn(`rail_${tt}.webp`,{aniso:e?4:12,size:on?[1024,512]:0}))),x=new Dn;x.visible=!1,i.add(x);let _=(Q,tt,dt)=>(Q.frustumCulled=!1,Q.renderOrder=tt,Q.box=dt,x.add(Q),Q),M=t.h,g=r.line,w=Q=>{let tt=St((Q-h)/(f-h)*(g-1),0,g-1.001),dt=Math.floor(tt);return $t(o[dt],o[dt+1],tt-dt)},P=Float32Array.from({length:g},(Q,tt)=>M(h+tt/(g-1)*(f-h),o[tt])),T=P.map((Q,tt)=>{let dt=0,ft=0;for(let Ct=-18;Ct<=18;Ct++){let Lt=Math.exp(-Ct*Ct/120);dt+=P[St(tt+Ct,0,g-1)]*Lt,ft+=Lt}return dt/ft}),U=Q=>{let tt=St((Q-h)/(f-h)*(g-1),0,g-1.001),dt=Math.floor(tt);return $t(T[dt],T[dt+1],tt-dt)},D=(Q,tt)=>{let dt=M(Q,tt);if(Q<h||Q>f)return dt;let ft=Math.abs(tt-w(Q));return ft>160?dt:$t(dt,U(Q),Zr(160,14,ft)*Zr(h,h+200,Q)*Zr(f,f-200,Q))},B=e?34:68,q=e?26:44;S.forEach((Q,tt)=>{let dt=[],ft=[],Ct=[];for(let Ht=0;Ht<=q;Ht++)for(let Nt=0;Nt<=B;Nt++){let Ot=h+(tt+Nt/B)*y,Z=Ht/q*2-1,de=w(Ot)+Zu(Z);dt.push(Ot,D(Ot,de),de),ft.push(Nt/B,Ht/q)}for(let Ht=0;Ht<q;Ht++)for(let Nt=0;Nt<B;Nt++){let Ot=Ht*(B+1)+Nt;Ct.push(Ot,Ot+B+1,Ot+1,Ot+1,Ot+B+1,Ot+B+2)}let Lt=new Xe;Lt.setAttribute("position",new xe(dt,3)),Lt.setAttribute("uv",new xe(ft,2)),Lt.setIndex(Ct),_(new re(Lt,Ae("varying vec2 vU;","vP=position-uO; vU=uv;",t.skin+(e?" c*=1.+(1.-smoothstep(60.,420.,d))*(ns(vec3(w.xz*2.3,5.))-.5)*.6;":"").concat(e?"":" { float q=1.-smoothstep(60.,420.,d); if(q>0.) c*=1.+q*((ns(vec3(w.xz*2.3,5.))-.5)*.5+(ns(vec3(w.xz*.9,2.))-.5)*.3); }")+` al=smoothstep(1.,.88,abs(vU.y*2.-1.))*smoothstep(${h}.,${h+160}.,w.x)*smoothstep(${f}.,${f-160}.,w.x);`,{blend:An,write:!0,def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:Q},uS:{value:t.shade},uW:{value:0}},vend:Cf("1.012")})),-5,[j(h+(tt+.5)*y,20,w(h+(tt+.5)*y)),1e3])});let K=(r.route-1)*10,ut=(Q,tt)=>{let dt=St(Q/10,0,r.route-1.001),ft=Math.floor(dt),Ct=dt-ft;return tt.x=$t(m[ft*2],m[ft*2+2],Ct),tt.z=$t(m[ft*2+1],m[ft*2+3],Ct),tt.y=U(tt.x)+.72*Ke,tt};{let Q=[],tt=[],dt=[],ft=[[-4.6,-.6],[-2.5,.42],[2.5,.42],[4.6,-.6]],Ct=j(),Lt=j();for(let Nt=0;Nt<r.route;Nt++){ut(Nt*10-5,Ct),ut(Nt*10+5,Lt);let Ot=Lt.x-Ct.x,Z=Lt.z-Ct.z,de=Math.hypot(Ot,Z)||1;ut(Nt*10,Ct);for(let[Re,Pe]of ft)Q.push(Ct.x-Z/de*Re*Ke,Ct.y+(Pe-.72)*Ke,Ct.z+Ot/de*Re*Ke),tt.push(Re,Nt*10);if(Nt)for(let Re=0;Re<3;Re++){let Pe=(Nt-1)*4+Re;dt.push(Pe,Pe+4,Pe+1,Pe+1,Pe+4,Pe+5)}}let Ht=new Xe;Ht.setAttribute("position",new xe(Q,3)),Ht.setAttribute("uv",new xe(tt,2)),Ht.setIndex(dt),_(new re(Ht,Ae("varying vec2 vU;","vP=position-uO; vU=uv;","vec3 w=vP+uO; float d=length(vP), n=ns(w*3.1), n2=ns(w*.35); vec3 t=mix(vec3(.13,.115,.10),vec3(.25,.23,.205),n*.6+n2*.4); float fw=fwidth(vU.y), sl=smoothstep(.0,.06+fw,.21-abs(fract(vU.y/.72)-.5)*.72)*step(abs(vU.x),1.62); sl=mix(sl,.5*step(abs(vU.x),1.62),smoothstep(.25,.8,fw)); t=mix(t,vec3(.085,.062,.045)*(.7+.6*n),sl*.85); t=mix(t,vec3(.07,.055,.045),smoothstep(.5,.0,abs(abs(vU.x)-.9))*.45); float fx=fwidth(vU.x), r=smoothstep(.075+fx,.075-fx*.3,abs(abs(vU.x)-.9))*min(1.,.16/(fx+.001)); vec3 v=normalize(vP), rf=reflect(v,vec3(0.,1.,0.)); c=t*(SC*uSun.y*.62+vec3(.36,.47,.66)*.9); c=mix(c,vec3(.16,.15,.15)*SC*.5+sky(rf)*.55+SC*pow(max(dot(rf,uSun),0.),40.)*.8,r); c=air(c,vP);",{side:Ve,vend:Cf("1.004")})),-5)}let A=new Map;for(let Q=0;Q<r.trees;Q++){let tt=b[Q*2]/5,dt=b[Q*2+1]/5;if(Math.abs(tt+2250)<345&&Math.abs(dt-6775)<205)continue;let ft=Math.floor((tt-h)/380)*2+(Math.abs(dt-w(tt))>260?1:0);(A.get(ft)||A.set(ft,[]).get(ft)).push(Q)}let O=await Hn("trees.webp",{srgb:!1,aniso:4}),{treeMat:V,dropMat:G}=$u(t,O),it=new gn(1,1),wt=[];for(let Q of A.values()){let tt=new Float32Array(Q.length*4),dt=new Uint8Array(Q.length*3),ft=j();Q.forEach((Nt,Ot)=>{let Z=b[Nt*2]/5,de=b[Nt*2+1]/5;tt.set([Z,D(Z,de),de,v[Nt]/16],Ot*4),dt.set(p.subarray(Nt*3,Nt*3+3),Ot*3),ft.x+=Z/Q.length,ft.z+=de/Q.length});let Ct=new un(tt,4),Lt=new un(dt,3,!0),Ht=new wn;Ht.setAttribute("position",it.attributes.position),Ht.setIndex(it.index),Ht.setAttribute("iT",Ct),Ht.setAttribute("iC",Lt),wt.push({c:ft.setY(20),n:Q.length,g:Ht,m:_(new re(Ht,V),-3),s:_(new re(Ht,G),-4.5)})}{let Q=Array.from({length:c},()=>({p:[],n:[],t:[],k:[],ix:[]})),tt=j(),dt=j(),ft=j();for(let Ct=0;Ct<r.houses;Ct++){let[Lt,Ht,Nt,Ot,Z,de]=[d[Ct*6]/5,d[Ct*6+1]/5,d[Ct*6+2]/20,d[Ct*6+3]/20,d[Ct*6+4]/1e3,d[Ct*6+5]],Re=St(Math.floor((Lt-h)/y),0,c-1),Pe=Q[Re],Zt=Math.cos(Z),cn=Math.sin(Z),ae=D(Lt,Ht)-.4,pe=Ct*7919%101/101,W=Nt*Ot,L=de===1?W>2500?9:6.5:de===2?9:W<45?2.7:4.3+pe*1.7,ot=de===1?0:de===2?Ot*.75:Math.min(W<45?1.2:6,Ot*.42),at=(H,xt,Rt)=>[Lt+H*Zt-Rt*cn,ae+xt,Ht+H*cn+Rt*Zt],Mt=([H,,xt])=>[(H-h)/y-Re,(qv(xt-w(H))+1)/2],zt=(H,xt,Rt)=>{let Vt=Pe.p.length/3;tt.set(...H[0]),dt.set(...H[1]).sub(tt),ft.set(...H[2]).sub(tt),dt.cross(ft).normalize(),H.forEach((Wt,bt)=>{Pe.p.push(...Wt),Pe.n.push(dt.x,dt.y,dt.z),Pe.t.push(...Rt?Rt[bt]:Mt(Wt)),Pe.k.push(xt)});for(let Wt=1;Wt+1<H.length;Wt++)Pe.ix.push(Vt,Vt+Wt,Vt+Wt+1)},Ut=Nt/2,ht=Ot/2,Tt=de===0?1+pe*.98:2.05+pe*.4,It=L+.4,Jt=.5;if(zt([at(-Ut,0,ht),at(Ut,0,ht),at(Ut,It,ht),at(-Ut,It,ht)],Tt,[[0,0],[Nt,0],[Nt,It],[0,It]]),zt([at(Ut,0,-ht),at(-Ut,0,-ht),at(-Ut,It,-ht),at(Ut,It,-ht)],Tt,[[0,0],[Nt,0],[Nt,It],[0,It]]),ot){zt([at(Ut,0,ht),at(Ut,0,-ht),at(Ut,It,-ht),at(Ut,It+ot,0),at(Ut,It,ht)],Tt,[[0,0],[Ot,0],[Ot,It],[ht,It+ot],[0,It]]),zt([at(-Ut,0,-ht),at(-Ut,0,ht),at(-Ut,It,ht),at(-Ut,It+ot,0),at(-Ut,It,-ht)],Tt,[[0,0],[Ot,0],[Ot,It],[ht,It+ot],[0,It]]);let H=ot/ht*Jt;zt([at(-Ut-Jt,It-H,ht+Jt),at(Ut+Jt,It-H,ht+Jt),at(Ut+Jt,It+ot,0),at(-Ut-Jt,It+ot,0)],0),zt([at(Ut+Jt,It-H,-ht-Jt),at(-Ut-Jt,It-H,-ht-Jt),at(-Ut-Jt,It+ot,0),at(Ut+Jt,It+ot,0)],0)}else zt([at(Ut,0,ht),at(Ut,0,-ht),at(Ut,It,-ht),at(Ut,It,ht)],Tt,[[0,0],[Ot,0],[Ot,It],[0,It]]),zt([at(-Ut,0,-ht),at(-Ut,0,ht),at(-Ut,It,ht),at(-Ut,It,-ht)],Tt,[[0,0],[Ot,0],[Ot,It],[0,It]]),zt([at(-Ut,It,ht),at(Ut,It,ht),at(Ut,It,-ht),at(-Ut,It,-ht)],0);if(de===2){let H=Math.min(3.4,ht*.8),xt=27,Rt=-Ut+H,Vt=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let Wt=0;Wt<4;Wt++){let[bt,ce]=Vt[Wt],[kt,Se]=Vt[(Wt+1)%4];zt([at(Rt+bt*H,0,ce*H),at(Rt+kt*H,0,Se*H),at(Rt+kt*H,xt,Se*H),at(Rt+bt*H,xt,ce*H)],2.1,[[0,0],[H*2,0],[H*2,xt],[0,xt]]),zt([at(Rt+bt*H*1.12,xt-.3,ce*H*1.12),at(Rt+kt*H*1.12,xt-.3,Se*H*1.12),at(Rt,xt+15,0)],3,[[0,0],[1,0],[.5,1]])}}}Q.forEach((Ct,Lt)=>{if(!Ct.ix.length)return;let Ht=new Xe;Ht.setAttribute("position",new xe(Ct.p,3)),Ht.setAttribute("nor",new xe(Ct.n,3)),Ht.setAttribute("uv",new xe(Ct.t,2)),Ht.setAttribute("k",new xe(Ct.k,1)),Ht.setIndex(Ct.ix),_(new re(Ht,Ae("varying vec2 vU; varying vec3 vN; varying float vK;","vP=position-uO; vU=uv; vN=nor; vK=k;","vec3 w=vP+uO, n=normalize(vN); float nl=max(dot(n,uSun),0.), sh=texture2D(uS,w.xz/36000.+.5).r; if(vK<.5){ c=texture2D(uA,vU).rgb*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*(.62+.62*nl)*(.86+.28*ns(w*vec3(1.7,5.,1.7))); } else if(vK>2.5){ c=vec3(.10,.115,.12)*(SC*nl*.8*sh+vec3(.36,.47,.66)); } else { float r=fract(vK); vec3 t=mix(vec3(.62,.56,.43),mix(vec3(.66,.63,.58),vec3(.55,.42,.27),step(.75,r)),step(.35,r)); t*=.84+.2*ns(w*.8)-.25*smoothstep(1.4,.2,vU.y); vec2 q=vec2(fract(vU.x/2.7),fract((vU.y-.55)/2.75)); float f=max(fwidth(vU.x),fwidth(vU.y)), e=.02+f*.35; float wi=smoothstep(.17-e,.17+e,.5-abs(q.x-.5)-.17)*smoothstep(-e,e,.24-abs(q.y-.5))*smoothstep(1.6,.4,f); if(vK>2.){ t=mix(vec3(.36,.35,.32),vec3(.55,.50,.40),step(.2,r))*(.8+.25*ns(w*.8))*(1.-.12*smoothstep(.0,.12,abs(fract(vU.x/1.2)-.5)-.40)*smoothstep(1.,.2,f)); wi=0.; } t=mix(t,vec3(.05,.06,.07),wi*.85); c=t*(SC*nl*.62*sh+vec3(.36,.47,.66)*.72+vec3(.05,.06,.035)); } c=air(c,vP);",{side:Ve,vdef:"attribute vec3 nor; attribute float k;",def:"uniform sampler2D uA,uS;",u:{uA:{value:S[Lt]},uS:{value:t.shade}}})),-6,[j(h+(Lt+.5)*y,10,w(h+(Lt+.5)*y)),1e3])})}{let Q=[[.16,8.4,.16,0,4.2],[2.3,.13,.13,0,7.9],[1.8,.13,.13,0,7.2]],tt=[],dt=[];for(let[Nt,Ot,Z,,de]of Q){let Re=new Yi(Nt*1.3,Ot,Z*1.3).toNonIndexed();Re.translate(0,de,0),tt.push(...Re.attributes.position.array),dt.push(...Re.attributes.normal.array)}let ft=new wn;ft.setAttribute("position",new xe(tt,3)),ft.setAttribute("nor",new xe(dt,3));let Ct=[],Lt=j(),Ht=j();for(let Nt=60;Nt<K-60;Nt+=52){ut(Nt-4,Lt),ut(Nt+4,Ht);let Ot=Math.atan2(Ht.x-Lt.x,Ht.z-Lt.z);ut(Nt,Lt);let Z=Lt.x-Math.cos(Ot)*10,de=Lt.z+Math.sin(Ot)*10;Ct.push(Z,D(Z,de),de,Ot)}ft.setAttribute("iT",new un(new Float32Array(Ct),4)),_(new re(ft,Ae("varying vec3 vN;","float s=sin(iT.w),k=cos(iT.w); mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*position+iT.xyz-uO; vN=R*nor;","c=vec3(.13,.10,.075)*(SC*max(dot(normalize(vN),uSun),0.)*.7+vec3(.36,.47,.66)*.8); c=air(c,vP);",{vdef:"attribute vec3 nor; attribute vec4 iT;"})),-6)}let Bt=110,lt=new wn,R=new gn(2,2),z=new un(new Float32Array(Bt*4),4),I=new un(new Float32Array(Bt*4),4);lt.setIndex(R.index),lt.setAttribute("position",R.attributes.position),z.setUsage(Fn),I.setUsage(Fn),lt.setAttribute("iA",z),lt.setAttribute("iB",I);let C=_(new re(lt,Ae("varying vec2 vU; varying float vK;","vec2 f=vec2(sin(iB.x),cos(iB.x)); vP=iA.xyz-uO+vec3(f.x*position.y*iB.z+f.y*position.x*iB.y,0.,f.y*position.y*iB.z-f.x*position.x*iB.y); vU=position.xy; vK=iB.w; ","if(vK<0.){ vec3 w=vP+uO; float r=length(vU)+(ns(w*.45)-.5)*.5+(ns(w*1.6)-.5)*.2; al=smoothstep(.95,.35,r)*.92; c=mix(vec3(.012),vec3(.09,.066,.045),smoothstep(.30,.62,r)); c=air(c,vP)*al; } else { vec2 q=abs(vU); al=smoothstep(1.,.62,q.x)*smoothstep(1.,.9,q.y)*vK; c=vec3(0.); }",{side:Ve,blend:Rn,vdef:"attribute vec4 iA,iB;",end:"gl_FragColor.rgb*=gl_FragColor.a>0.?1.:0.;"})),-4),k=[],J=0,X=Q=>{for(let tt of t.lands){let dt=tt.geometry.attributes.position,ft=dt.array;if(tt.flat0||=ft.slice(),!Q)ft.set(tt.flat0);else for(let Ct=0;Ct<ft.length;Ct+=3){let Lt=ft[Ct],Ht=Math.abs(ft[Ct+2]-w(Lt));Lt>h+200&&Lt<f-200&&Ht<600&&(ft[Ct+1]-=45*Zr(600,470,Ht)*Zr(h+200,h+420,Lt)*Zr(f-200,f-420,Lt))}dt.needsUpdate=!0}},$=j(),Y=j();return{G:x,h:D,spot:ut,mid:w,level:U,side:Zu,LEN:K,end:r.end*10,maps:S,SUN:ps,show(Q){Q!==x.visible&&X(Q),x.visible=Q,t.h=Q?D:M},get on(){return x.visible},hole(Q,tt){k.unshift([Q.x,D(Q.x,Q.z)+.25,Q.z,Math.random()*6,tt]),k.length=Math.min(k.length,26)},clean(){k.length=0},begin(){J=0},shadow(Q,tt,dt,ft,Ct){J>=Bt||(z.setXYZW(J,Q.x,Q.y,Q.z,0),I.setXYZW(J++,tt,dt,ft,Ct))},update(Q,tt){if(!x.visible)return;for(let ft of k){if(J>=Bt)break;z.setXYZW(J,ft[0],ft[1],ft[2],0),I.setXYZW(J++,ft[3],ft[4],ft[4],-1)}lt.instanceCount=J,C.visible=J>0,z.needsUpdate=I.needsUpdate=!0,tt.getWorldDirection(Y);let dt=(ft,Ct)=>{$.copy(ft).sub(Q);let Lt=$.length();return Lt<Ct*1.6||$.dot(Y)>Lt*.42-Ct};for(let ft of x.children)ft.box&&(ft.visible=dt(ft.box[0],ft.box[1]));for(let ft of wt){let Ct=$.copy(ft.c).sub(Q).length(),Lt=Ct<(e?4200:8e3)&&dt(ft.c,420);ft.m.visible=Lt,ft.s.visible=Lt&&Ct<(e?1100:1800),ft.g.instanceCount=Math.ceil(ft.n*(e?St(1.25-Ct/3600,.4,1)*(.5+.5*t.share):1))}}}}var $r=Math.PI,Ku=an||on,Ju=j(600,0,1200),Qu=j(0,1,0);function If(i,t,{arch:e},n){let s=[.035,.035,.035],r=(l,u,h,f,c,o,m,d=.3)=>{let b=p=>$t(h,f,p/c),v=(p,y,S,x,_,M)=>{for(let[g,w]of[[d,0],[0,d]])l([[p-g,y,S-w],[p+g,y,S+w],[x+g,_,M+w],[x-g,_,M-w]],m)};for(let p of[-1,1])for(let y of[-1,1])v(p*h,0,y*h,p*f,c,y*f);for(let p=0;p<o;p++){let y=p/o*c,S=(p+1)/o*c,x=b(y),_=b(S);for(let M of[-1,1])v(-x,y,M*x,_,S,M*_),v(x,y,M*x,-_,S,M*_),v(M*x,y,-x,M*_,S,_),v(M*x,y,x,M*_,S,-_);for(let M of[-1,1])u(0,S-d,M*_,_,d*1.6,d,m),u(M*_,S-d,0,d,d*1.6,_,m)}};i.derrick=t((l,u)=>{let h=[.26,.2,.13];r(l,u,5.2,1.5,40,6,h,.28),u(0,0,0,6.5,1.2,6.5,[.2,.17,.13]),u(0,40,0,2.3,1,2.3,h),u(0,41,0,.8,2.2,.8,[.12,.12,.11]),u(9,0,1,4,5,5,[.3,.25,.17],.3),u(9,5,1,4.6,.6,5.6,[.24,.15,.1],.3),u(0,1.2,0,.35,30,.35,[.1,.1,.1])}),i.jack=t((l,u)=>{let h=[.13,.14,.12];u(0,0,1,1.6,.8,7.5,[.38,.36,.32]),r(l,u,1.8,.4,7.2,1,h,.22),u(0,.8,6,1.3,2.4,1.6,[.2,.07,.05]),u(0,.8,-7.4,.5,1.4,.5,h)}),i.beam=t((l,u)=>{let h=[.2,.07,.05];u(0,-.5,0,.5,1.1,7.2,h),l([[-.55,-2.4,-7.2],[.55,-2.4,-7.2],[.55,1.7,-8.2],[-.55,1.7,-8.2]],h),u(0,-2,-7.4,.55,3.6,.7,h),u(0,-1.6,6.3,.9,2.4,1.1,[.12,.12,.11])}),i.balloon=t((l,u)=>{let h=[.5,.52,.52],f=[.36,.38,.39];n(l,[[-11,.2,5],[-9.5,2.6,5],[-5,4.3,5],[1,4.6,5],[6,3.4,5.2],[11,.6,5.6]],12,(c,o)=>o<6?h:f);for(let[c,o]of[[0,1],[4.4,7.4],[-4.4,7.4]])l([[c*.35,o*.7+1.4,6],[c,o,9],[c*1.15,o*1.02,14],[c*.3,o*.7+1.5,11]],f);u(0,-420,0,.1,421,.1,[.08,.08,.08])}),i.shed=t((l,u)=>{e(l,44,62,112,20,[.27,.29,.25],[.8,.86]);for(let h of[-1,1]){u(h*42,0,118,9,52,1.4,[.33,.34,.28],.3),u(h*46.5,0,0,3,16,112,[.42,.4,.35]);for(let f=-90;f<=90;f+=30)u(h*50,3,f,.4,5,7,s,.6)}for(let h of[-60,0,60])u(0,61,h,7,3,12,[.2,.21,.18])}),i.mast=t((l,u)=>{let h=[.35,.08,.06];r(l,u,4,1,46,6,[.3,.31,.3],.26),u(0,46,0,1.6,2.2,1.6,h),u(0,48.2,0,.5,3.4,.5,h)});let a=[[-92,.3],[-88,4.6],[-80,8.4],[-66,12.2],[-46,14.7],[-20,15.4],[12,15.4],[40,13.8],[64,10.6],[82,5.8],[92,.4]].map(([l,u])=>[l,u,20]);i.zep=t((l,u)=>{let h=[.6,.61,.6],f=[.47,.48,.48],c=[.4,.41,.41],o=[.34,.05,.04];n(l,a,20,(m,d)=>d%2?d<10?h:f:d<10?h.map(b=>b*.95):f.map(b=>b*.94));for(let[m,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let b=(p,y)=>[m*p,20+d*p,y],v=[d*1,m*1,0];for(let p of[-.25,.25]){let y=(S,x)=>{let _=b(S,x);return[_[0]+v[0]*p,_[1]+v[1]*p,_[2]]};l([y(9,58),y(19,70),y(19,86),y(3,86)],m?c:c.map(S=>S*.9)),l([y(12,73),y(18,73),y(18,84),y(12,84)],o)}}u(0,1.2,-58,2.6,4,9,[.3,.31,.31]),u(0,2.6,-58,2.7,1.5,7.5,s,.6);for(let[m,d]of[[-15,-12],[15,-12],[-14,26],[14,26]])u(m,8,d,1.7,3,4.4,[.25,.26,.26]),u(m,9.2,d+4.6,3.9,.3,.1,[.15,.11,.07]),u(m*.9,10.6,d,.2,5,.2,c);for(let m of[-1,1])for(let d=0;d<2;d++)u(m*15.2,16+d*4,-30+d*2,.15,2.6,7,o)}),i.zep_b=t((l,u)=>{let h=[.05,.045,.042];for(let f=0;f<a.length;f++)for(let c of f+1<a.length?[0,.5]:[0]){let o=a[f],m=a[Math.min(f+1,a.length-1)],d=$t(o[0],m[0],c),b=$t(o[1],m[1],c)*(.93-.2*Math.abs(Math.sin(f*2.7+c))),v=14;for(let p=0;p<v;p++){if((p*7+f*5)%11===0)continue;let y=p/v*2*$r,S=(p+1)/v*2*$r,x=(_,M,g)=>[Math.cos(_)*M,14*.7+Math.sin(_)*M*.7,d+g];l([x(y,b,-.35),x(S,b,-.35),x(S,b,.35),x(y,b,.35)],h)}}for(let f=0;f<10;f++)for(let c=1;c+2<a.length;c++){let o=f/10*2*$r+.2,m=a[c],d=a[c+1],b=(v,p,y)=>[Math.cos(o+y)*p,9.8+Math.sin(o+y)*p*.7,v];(f*3+c)%5&&l([b(m[0],m[1]*.88,-.02),b(m[0],m[1]*.88,.03),b(d[0],d[1]*.88,.03),b(d[0],d[1]*.88,-.02)],h)}}),i.carrier=t((l,u)=>{let h=[.215,.245,.265],f=[.1,.045,.04],c=[.27,.205,.135],o=[.68,.67,.62],m=[.28,.31,.325],d=[[-122,.8,2],[-112,4.6,5],[-92,9.5,9],[-60,13,12],[0,14,13],[60,13.6,13],[100,11.5,12],[118,8.5,10]];for(let b=0;b+1<d.length;b++)for(let v of[-1,1]){let[p,y,S]=d[b],[x,_,M]=d[b+1];l([[v*S*.8,-4,p],[v*M*.8,-4,x],[v*M,2,x],[v*S,2,p]],f),l([[v*S,2,p],[v*M,2,x],[v*(_+1),17.5,x],[v*(y+1),17.5,p]],b%2?h:h.map(g=>g*1.06))}l([[-9,-4,118],[9,-4,118],[9.5,17.5,118],[-9.5,17.5,118]],h),u(0,17.5,2,16.5,2.5,122,[.2,.22,.235]),u(0,20,2,16.5,.15,122,c);for(let b=-116;b<120;b+=9)u(0,20.15,b,16.4,.06,.22,[.19,.145,.1]);for(let b=-112;b<116;b+=16)u(-1,20.2,b,.5,.08,5,o);for(let b of[-15.6,15.6])u(b,20.2,2,.25,.08,120,o);for(let b of[-78,6,70])u(-2,20.2,b,7.4,.1,7.4,[.34,.33,.3]),u(-2,20.26,b,6.6,.1,6.6,[.2,.165,.12]);for(let b=0;b<6;b++)u(-7+b*2.6,20.25,112,.8,.08,6,o);u(14.5,20,6,3.6,9,20,m),u(14.5,29,2,3.1,7,9,m),u(14.5,31.6,-7.2,2.9,2,.3,s,.6),u(14.5,36,0,3.8,1,6,[.22,.24,.25]),u(14.5,29,18,2.6,14,6,[.15,.16,.17]),u(14.5,43,18,2.9,1.4,6.4,s),u(14.5,37,2,.4,16,.4,m),u(14.5,46,2,4,.5,.5,m),u(14.5,50,2,3,2.4,.4,[.2,.21,.21]);for(let b of[-30,-38,40,48])u(15.5,20,b,2.2,2.6,2.6,m),u(15.5,21.6,b+(b<0?-4:4),.35,.35,3,s);for(let b of[-1,1])for(let v of[-88,-66,84,100])u(b*17.6,15.6,v,2.4,.6,5,m),u(b*18,16.2,v,.9,2,.9,s),u(b*20,17.8,v,2,.25,.25,s);for(let b of[-1,1])for(let v=-50;v<90;v+=22)u(b*15.2,12.6,v,.3,2.4,4.2,s)}),i.span=t((l,u)=>{let h=[.24,.13,.085],f=240,c=24;u(0,27,0,f,2.4,6,[.2,.11,.075]);for(let m of[-5.6,5.6]){u(0,0,m,f-26,1.6,.7,h);for(let d=0;d<c;d++){let b=-f+d/c*2*f,v=b+2*f/c,p=(b+v)/2;if(!(Math.abs(p)>f-20)){for(let y of[-.5,.5])l([[b-.6,1,m+y],[b+.6,1,m+y],[p+.6,27,m+y],[p-.6,27,m+y]],h),l([[v-.6,1,m+y],[v+.6,1,m+y],[p+.6,27,m+y],[p-.6,27,m+y]],h);u(b,1,m,.45,26,.45,h)}}}for(let m of[-95,95])for(let d of[-7,7]){l([[m-9,-190,d*2.2],[m-5,-190,d*2.2],[m-1,1,d],[m-4,1,d]],h),l([[m+9,-190,d*2.2],[m+5,-190,d*2.2],[m+1,1,d],[m+4,1,d]],h);for(let b=-180;b<0;b+=30){let v=$t(8,3,(b+190)/190),p=d*$t(2.2,1,(b+190)/190);u(m,b,p,v,.8,.5,h),l([[m-v,b,p],[m-v+1,b,p],[m+v,b+30,p*.93],[m+v-1,b+30,p*.93]],h)}}for(let m of[-5.9,5.9])u(0,29.4,m,f,.25,.2,h);for(let m of[-1.9,1.9])u(0,29.4,m,f,.5,.22,[.3,.28,.26])}),i.portal=t((l,u)=>{let h=[.34,.24,.17];for(let f of[-1,1])u(0,0,f*11,9,20,4,h);u(0,15,0,9,9,15,h),u(0,24,0,10,1.6,16,h.map(f=>f*.8)),u(0,0,0,7.5,15,7,s)})}function Lf({level:i,clearOf:t,terrain:e,shore:n,drawn:s,fromList:r,tell:a,peaks:l,nz:u,sm:h,LAND:f,road:c}){let o=[],m=(A,O,V=950)=>(A.O=Ju,A.land=i(O,A.plan,A.flat||[]),A.open=t(A.plan,A.free||100),A.ground=(G,it)=>e(G,it,A),A.h=(G,it)=>Math.max(A.sub?0:-1e9,A.land(G-Ju.x,it-Ju.z)),A.chart=s(A,A.tone,V),o.push(A),A),d="vec3 fc; { vec2 fq=mat2(.96,.28,-.28,.96)*p/vec2(260.,170.); vec2 fi=floor(fq); float fh=h1(vec3(fi,3.)); vec2 fe=abs(fract(fq)-.5); fc=fh<.25?vec3(.34,.29,.13):fh<.5?vec3(.14,.20,.06):fh<.7?vec3(.25,.26,.10):fh<.82?vec3(.24,.17,.11):vec3(.105,.16,.045); fc*=(.88+.2*n3)*(1.-.55*smoothstep(.478,.496,max(fe.x,fe.y))); } vec3 fo=mix(vec3(.033,.055,.02),vec3(.07,.10,.036),n2)*(.65+.7*n3);",b="vec3 con=mix(vec3(.30,.295,.27),vec3(.42,.41,.375),n2)*(.85+.25*n3); { vec2 q=abs(fract(p/9.)-.5); con*=1.-.22*smoothstep(.47,.5,max(q.x,q.y))*smoothstep(1.6,.3,fw); }",v=[[-560,-170],[-470,-250],[-380,-160],[-290,-250],[-500,-60],[-400,-30],[-560,60],[-460,110],[-350,90],[-260,-130],[-250,190],[-380,220]],p=[[-510,-130],[-430,-200],[-335,-200],[-450,-90],[-520,20],[-410,50],[-300,20],[-310,160]],y=(A,O)=>{let V=h(1e3,700,Math.abs(A))*h(680,420,Math.abs(O)),G=Math.hypot(A,O);return 9+(1-V)*(u(A*.0014+8,O*.0014)*52+u(A*.005,O*.005)*9-14+h(3e3,12e3,G)*420*l(A*22e-5+3,O*22e-5,3))},S=m({id:16,name:"\u05E9\u05D3\u05D5\u05EA \u05D4\u05E0\u05E4\u05D8",from:[1250,-130,220],plan:[["derrick",[8,10,12],v],["still",[2,2,2],[[40,-140],[40,-40]]],["acid",[2,2,2],[[110,-150],[110,-70]]],["cool",[1,1,1],[[215,-170]]],["ball",[2,2,2],[[200,20],[200,80]]],["stack",[3,3,3],[[-40,-150],[-40,-100],[-40,-50]]],["silo",[6,6,6],[[330,-120],[390,-120],[450,-120],[330,-60],[390,-60],[450,-60]]],["brick",[1,1,1],[[60,70,$r/2]]],["hut",[3,3,4],[[330,120],[380,120],[430,120],[480,120]]],["bunk",[2,2,3],[[-640,260],[580,200],[600,-230]]],["radar",[1,1,1],[[600,-20]]],["balloon",[5,5,5],[[-120,240,.3,150],[140,200,.3,175],[290,-230,.3,165],[-200,-330,.3,180],[520,40,.3,150]]],["nest",[4,5,7],[[-180,60],[130,150],[270,40],[-90,-240],[520,-190],[-600,-90],[-320,290]]]],skin:`float yardk=smoothstep(900.,800.,abs(p.x)+(n1-.5)*140.)*smoothstep(560.,460.,abs(p.y)+(n1-.5)*120.); vec3 gra=mix(vec3(.145,.145,.05),vec3(.29,.25,.12),n2*.4+n1*.6)*(.85+.3*n3); gra=mix(gra,vec3(.30,.235,.14),smoothstep(.5,.75,ns(vec3(w*.02,4.)))*.6); ${d} float fm=smoothstep(.50,.56,ns(vec3(w*.0013,7.))*.7+n1*.3+smoothstep(1500.,900.,length(p))*.2); t=mix(mix(fc,fo,fm),gra,yardk); ${b}
      float ap=bx(p,vec2(70.,-60.),vec2(190.,135.)+(n2-.5)*9.,6.); ap=max(ap,bx(p,vec2(390.,-90.),vec2(98.,68.)+(n2-.5)*9.,6.)); t=mix(t,con*.9,ap*.92); float oil=0.; ${v.map(([A,O])=>`oil=max(oil,smoothstep(30.,11.,length(p-vec2(${A}.,${O}.))+(n2-.5)*20.));`).join(" ")} ${p.map(([A,O])=>`oil=max(oil,smoothstep(17.,6.,length(p-vec2(${A}.,${O}.))+(n2-.5)*12.)*.8);`).join(" ")} oil=max(oil,ap*smoothstep(.60,.82,ns(vec3(w*.05,9.)))*.7); t=mix(t,vec3(.030,.026,.022)*(.7+.6*n2),oil*.9);
      float rd=bx(p,vec2(0.,330.),vec2(900.,7.)+(n3-.5)*3.,3.); rd=max(rd,bx(p,vec2(-320.,-100.),vec2(300.,4.5)+(n3-.5)*3.,3.)); rd=max(rd,bx(p,vec2(-310.,135.),vec2(5.,200.)+(n3-.5)*3.,3.)); rd=max(rd,bx(p,vec2(270.,120.),vec2(6.,212.)+(n3-.5)*3.,3.)); t=mix(t,vec3(.36,.31,.235)*(.8+.35*n2),rd*.85); { float pp=smoothstep(1.3+fw,.5,abs(p.y+84.))*step(-600.,p.x)*step(p.x,-120.); t=mix(t,vec3(.13,.125,.12),pp*.8); }`,trees:r(A=>{let O=(A()*2-1)*2300,V=(A()*2-1)*1900;if(Math.abs(O)<840&&Math.abs(V)<500||u(O*.0045+2,V*.0045)<.46||!S.open(O,V))return null;let G=.8+A()*.4;return[O,V,5.5+A()*4,A()<.5?[.2*G,.27*G,.14*G]:[.34*G,.37*G,.17*G]]},20),words:{title:"\u05E9\u05D3\u05D5\u05EA \u05D4\u05E0\u05E4\u05D8, 1944",go:"\u05E9\u05D3\u05D5\u05EA \u05D4\u05E0\u05E4\u05D8! \u05DB\u05DC \u05DE\u05D2\u05D3\u05DC \u05E7\u05D9\u05D3\u05D5\u05D7 \u05D4\u05D5\u05E4\u05DA \u05DC\u05DC\u05E4\u05D9\u05D3 \u05E2\u05E0\u05E7",soft:"\u05E9\u05D3\u05D5\u05EA \u05D4\u05E0\u05E4\u05D8 \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",all:"\u05DB\u05DC \u05E9\u05D3\u05D5\u05EA \u05D4\u05E0\u05E4\u05D8 \u05D1\u05D5\u05E2\u05E8\u05D9\u05DD!",half:"\u05D7\u05E6\u05D9 \u05DE\u05D4\u05E0\u05E4\u05D8 \u05E2\u05D5\u05DC\u05D4 \u05D1\u05D0\u05E9!",won:"\u05E9\u05D3\u05D5\u05EA \u05D4\u05E0\u05E4\u05D8 \u05E9\u05E8\u05D5\u05E4\u05D9\u05DD, \u05D0\u05D9\u05DF \u05DC\u05D4\u05DD \u05D3\u05DC\u05E7",say:"oi_start",win:"oi_win",sHalf:"x_half"},tanks:Array.from({length:6},(A,O)=>[-120+O*32,316+O%2*6]),lorries:5,road:[-430,330,860],tone:(A,O)=>Math.abs(A)<860&&Math.abs(O)<480?[186,168,116]:u(A*.0045+2,O*.0045)<.46?[176,168,112]:[98,112,72],make({C:{G:A,me:O,fx:V,on:G,shake:it},O:wt,h:Bt,x:lt}){let R=j(),z=j(),I=j(),C=[],k=new ye,J=new Mn,X=0,$=!1,Y=0,pt=()=>f[16].T(),Q=new wn,tt=new gn(1,1),dt=new un(new Float32Array(56),4);return dt.setUsage(Fn),Q.setIndex(tt.index),Q.setAttribute("position",tt.attributes.position),Q.setAttribute("iF",dt),Q.instanceCount=0,lt.add(new re(Q,Ae("varying vec2 vU; varying float vS;","vec3 q=iF.xyz-uO; vec3 s=normalize(vec3(-q.z,0.,q.x)); float H=118.*iF.w; vP=q+s*position.x*64.*iF.w+vec3(0.,(position.y+.5)*H,0.); vU=vec2(position.x*2.,position.y+.5); vS=iF.x*.13+iF.z*.07;","float y=vU.y, t=uT*1.5; vec2 p=vec2(vU.x*1.5,y*3.2-t*2.1+vS); float a=ns(vec3(p*1.25,vS+t*.35)), b=ns(vec3(p*vec2(3.1,2.5)+a*1.4,vS*2.+t*.7)), d=ns(vec3(p*vec2(7.,5.)+b*1.6,t)); float sway=(a-.5)*y*1.15+(ns(vec3(y*1.3-t*.9,vS,2.))-.5)*y*.9, x=abs(vU.x-sway), wd=mix(.13,.52,smoothstep(0.,.42,y))*(1.-smoothstep(.45,1.02,y)*.82); float f=(1.-smoothstep(wd*.30,wd*1.12,x))*1.25-(1.-b)*(.25+y*.85)-(1.-d)*.28; f*=smoothstep(0.,.03,y)*smoothstep(1.,.80,y); al=smoothstep(.02,.34,f); if(al<.01) discard; vec3 h=mix(vec3(.95,.10,.008),vec3(1.7,.50,.05),smoothstep(.06,.42,f)); h=mix(h,vec3(2.6,1.45,.34),smoothstep(.55,1.05,f+(.35-y)*.35)); c=air(h,vP)*al; al*=.72;",{side:Ve,blend:Rn,vdef:"attribute vec4 iF;"})),5.5),{start(){C.length=0,$=!1,Y=0},wreck(ft,Ct,Lt){if(ft.k==="balloon"){for(let Ht=0;Ht<5;Ht++)V.puff(R.copy(ft.p).add(z.set(F(-4,4),F(1,9),F(-8,8))),z.set(F(-3,3),F(-14,-3),F(-3,3)),5,F(10,18),F(1.4,2.6),{kind:1,a:1,drag:.4});return!0}return ft.k!=="derrick"?!1:(C.push({p:ft.p.clone().setY(ft.p.y+2),t:0,k:F(.85,1.25)}),it(ft.p,420),$||($=!0,a(G,"\u05D4\u05D1\u05D0\u05E8 \u05D1\u05D5\u05E2\u05E8\u05EA!","#ffb45e","oi_gush")),pt().wrecks.push(Lt),pt().R.hole(ft.p,19),!0)},move(ft){if(ft.k==="balloon"){let Ct=A.t*.5+ft.seed*3;ft.x0??=ft.p.x,ft.y0??=ft.p.y,ft.p.x=ft.x0+Math.sin(Ct)*3,ft.p.y=ft.y0+Math.sin(Ct*.7)*2}},live(ft){if(X+=ft,!C.length)return;let Ct=Math.min(C.length,6)*(Ku?1.3:2);for(let Lt of C)Lt.t+=ft,V.glow(z.copy(O.p).sub(Lt.p).setY(0).setLength(14).add(Lt.p).setY(Lt.p.y+30),120*Lt.k,[1,.46,.12],.35,ft*1.5);for(let Lt=Math.floor(Ct*ft+Math.random());Lt>0;Lt--){let Ht=C[Y++%C.length],Nt=Ht.k;Ht.p.distanceTo(O.p)>4200||V.puff(z.copy(Ht.p).setY(Ht.p.y+96*Nt),R.set(F(3,8),F(24,34),F(-3,3)),20,F(75,115),F(6,9),{c:[.035,.032,.03],a:.7,hot:1.3,drag:.18})}},draw(ft){C.slice(0,14).sort((Ct,Lt)=>Lt.p.distanceToSquared(ft)-Ct.p.distanceToSquared(ft)).forEach((Ct,Lt)=>dt.setXYZW(Lt,Ct.p.x,Ct.p.y-1,Ct.p.z,Ct.k*Math.min(1,.25+Ct.t*.6))),Q.instanceCount=Math.min(14,C.length),dt.needsUpdate=!0;for(let Ct=0;Ct<p.length;Ct++){let[Lt,Ht]=p[Ct],Nt=wt.x+Lt,Ot=wt.z+Ht,Z=Bt(Nt,Ot),de=Ct*.8;lt.put("jack",R.set(Nt,Z,Ot),k.setFromAxisAngle(Qu,de),ft,{}),lt.put("beam",R.set(Nt,Z+7.6,Ot),k.setFromEuler(J.set(Math.sin(X*1.5+Ct*1.3)*.34,de,0,"YXZ")),ft,{})}}}}},y),x=(A,O)=>{let V=h(960,660,Math.abs(A))*h(700,440,Math.abs(O)),G=Math.hypot(A,O*1.15),it=h(330,260,Math.hypot((A+60)/1.5,O-900));return 9+(1-V)*(u(A*.0015+1,O*.0015)*50+u(A*.0055,O*.0055)*10-12)*(1-it)+h(1700,5200,G)*640*l(A*42e-5+5,O*42e-5+1,4)-it*4},_=[[620,400,265,.2,1],[760,520,370,2.3,-1],[470,620,315,4.3,1],[880,380,440,1.2,1],[540,760,410,5.4,-1]],M=m({id:17,name:"\u05D4\u05E6\u05E4\u05DC\u05D9\u05E0\u05D9\u05DD",from:[1500,-120,330],free:130,plan:[["zep",[3,4,5],_.map((A,O)=>[0,0,0,300+O])],["shed",[2,2,2],[[-230,-150],[-80,-150]]],["mast",[2,2,2],[[120,-60],[330,-60]]],["ball",[2,2,2],[[110,-210],[165,-210]]],["silo",[2,2,2],[[240,-210],[300,-210]]],["brick",[1,1,1],[[420,-190,$r/2]]],["ctrl",[1,1,1],[[40,60]]],["hut",[3,3,4],[[-420,60],[-370,60],[-320,60],[-270,60]]],["pk_fw",[3,4,5],[[-120,110],[-80,110],[-40,110],[-160,110],[-200,110]]],["bunk",[2,2,3],[[-560,170],[520,170],[580,-200]]],["radar",[1,1,1],[[-560,-200]]],["nest",[4,5,7],[[200,90],[-440,-80],[440,20],[0,210],[-300,230],[320,220],[650,60]]]],skin:`float yardk=smoothstep(880.,790.,abs(p.x)+(n1-.5)*120.)*smoothstep(580.,490.,abs(p.y)+(n1-.5)*120.); vec3 gra=mix(vec3(.085,.14,.04),vec3(.18,.225,.085),n2*.4+n1*.6)*(.85+.3*n3); ${d} float fm=max(smoothstep(.49,.55,ns(vec3(w*.0013,2.))*.7+n1*.3+smoothstep(1500.,900.,length(p))*.2),smoothstep(.95,.88,n.y)); t=mix(mix(fc,fo,fm*(1.-.0*n0)),gra,yardk); vec3 rk=mix(vec3(.16,.155,.15),vec3(.35,.34,.32),ns(vec3(w3.x*.012,w3.y*.05,w3.z*.012)))*(.75+.45*n2); t=mix(t,rk,max(smoothstep(.72,.58,n.y+(n2-.5)*.12),smoothstep(300.,420.,w3.y+(n1-.5)*120.)*.8)); t=mix(t,vec3(.72,.75,.80),smoothstep(380.,470.,w3.y+(n1-.5)*130.)*smoothstep(.45,.66,n.y)); ${b}
      float ap=bx(p,vec2(-155.,20.),vec2(150.,62.)+(n2-.5)*9.,6.); ap=max(ap,bx(p,vec2(-120.,110.),vec2(110.,26.)+(n2-.5)*7.,5.)); t=mix(t,con,ap*.9); { float m=max(smoothstep(74.,72.,length(p-vec2(120.,-60.))),smoothstep(74.,72.,length(p-vec2(330.,-60.)))); t=mix(t,con*.95,m*.75); float r=min(abs(length(p-vec2(120.,-60.))-64.),abs(length(p-vec2(330.,-60.))-64.)); t=mix(t,vec3(.70,.68,.60),smoothstep(1.3+fw,.6,r)*.7); } t=mix(t,con*.8,bx(p,vec2(200.,-210.),vec2(130.,34.)+(n2-.5)*8.,6.)*.85); float rd=bx(p,vec2(0.,300.),vec2(900.,7.)+(n3-.5)*3.,3.); rd=max(rd,bx(p,vec2(10.,205.),vec2(6.,96.)+(n3-.5)*3.,3.)); t=mix(t,vec3(.36,.32,.25)*(.8+.35*n2),rd*.85); float lk=smoothstep(7.2,6.4,w3.y+(n2-.5)*.4);`,glow:"if(lk>.01){ vec3 vv=normalize(vP), rn=normalize(vec3((ns(vec3(w*.12,uT*.4))-.5)*.10,1.,(ns(vec3(w*.12+5.,uT*.35))-.5)*.10)), rr=reflect(vv,rn); rr.y=abs(rr.y)+.02; float F0=.03+.97*pow(1.-max(.02,-dot(rn,vv)),5.); c=mix(c,mix(vec3(.02,.07,.075),sky(normalize(rr)),clamp(F0,0.,1.)),lk); }",trees:r(A=>{let O=(A()*2-1)*2400,V=(A()*2-1)*2e3;if(Math.abs(O)<820&&Math.abs(V)<520||u(O*.0042+6,V*.0042)<.42||!M.open(O,V))return null;let G=M.land(O,V);if(G<8.4||G>300||Math.abs(M.land(O+9,V)-G)>9)return null;let it=.8+A()*.4;return[O,V,5.5+A()*4.5,A()<.62?[.18*it,.27*it,.15*it]:[.3*it,.38*it,.17*it]]},20),words:{title:"\u05D1\u05E1\u05D9\u05E1 \u05D4\u05E6\u05E4\u05DC\u05D9\u05E0\u05D9\u05DD",go:"\u05E6\u05E4\u05DC\u05D9\u05E0\u05D9\u05DD \u05DE\u05E2\u05DC \u05D4\u05D1\u05E1\u05D9\u05E1! \u05DC\u05D4\u05E6\u05D9\u05EA \u05D0\u05EA \u05DB\u05D5\u05DC\u05DD",soft:"\u05D4\u05E6\u05E4\u05DC\u05D9\u05E0\u05D9\u05DD \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",all:"\u05DB\u05DC \u05D4\u05E6\u05E4\u05DC\u05D9\u05E0\u05D9\u05DD \u05E0\u05E4\u05DC\u05D5!",half:"\u05D7\u05E6\u05D9 \u05D4\u05D1\u05E1\u05D9\u05E1 \u05D4\u05D5\u05E9\u05DE\u05D3!",won:"\u05D4\u05E9\u05DE\u05D9\u05D9\u05DD \u05E0\u05E7\u05D9\u05D9\u05DD, \u05D0\u05E3 \u05E6\u05E4\u05DC\u05D9\u05DF \u05DC\u05D0 \u05E0\u05E9\u05D0\u05E8",say:"zp_start",win:"zp_win",sHalf:"x_half"},tanks:[],lorries:5,road:[-430,300,860],tone:(A,O,V)=>Math.hypot((A+60)/1.5,O-900)<290?[104,140,148]:V>90?[128,124,112]:Math.abs(A)<830&&Math.abs(O)<520?[150,166,108]:[110,128,80],make({C:{G:A,me:O,fx:V,on:G,shake:it,after:wt},O:Bt,h:lt,pose:R,x:z}){let I=j(),C=j(),k=j(),J=[],X=new ye,$=new Mn(0,0,0,"YXZ"),Y=!1,pt=()=>f[17].T();return{start(){J.length=0,Y=!1;let Q=0;for(let tt of pt().cars)tt.k==="zep"&&(tt.tr=_[Q++],tt.an=tt.tr[3],tt.noshade=!0)},wreck(Q){return Q.k!=="zep"?!1:(J.push({p:Q.p.clone(),v:Q.v2.clone(),yaw:Q.yaw,t:0,dy:0,n:0,tip:Math.random()<.5?1:-1,down:!1,roll:F(-.25,.25)}),A.slow=Math.max(A.slow||0,1),a(G,Y?"\u05E2\u05D5\u05D3 \u05E6\u05E4\u05DC\u05D9\u05DF \u05D1\u05D5\u05E2\u05E8!":"\u05D4\u05E6\u05E4\u05DC\u05D9\u05DF \u05D1\u05D5\u05E2\u05E8 \u05D5\u05E0\u05D5\u05E4\u05DC!","#ffb45e",Y?null:"zp_hit",2.2),Y=!0,!0)},move(Q,tt){if(Q.k!=="zep")return;let[dt,ft,Ct,,Lt]=Q.tr;Q.an+=Lt*tt*15/((dt+ft)/2);let Ht=Q.an;R(Q,Bt.x+Math.cos(Ht)*dt,Ct+Math.sin(A.t*.25+Q.seed)*6,Bt.z-40+Math.sin(Ht)*ft,-Math.sin(Ht)*dt*Lt,Math.cos(Ht)*ft*Lt,15)},live(Q){for(let tt of J){if(tt.t+=Q,tt.down)continue;let dt=St(tt.t/3.5);tt.dy=Math.min(34,tt.dy+Q*(2+dt*7)),tt.v.multiplyScalar(Math.exp(-Q*.12)),tt.p.addScaledVector(tt.v,Q),tt.p.y-=tt.dy*Q,$.set(tt.tip*.42*h(0,7,tt.t),tt.yaw,tt.roll*h(1,8,tt.t)),X.setFromEuler($);let ft=Q*(Ku?17:34);for(let Lt=Math.floor(ft+Math.random());Lt>0;Lt--){let Ht=tt.tip*(88-F(0,176)*dt),Nt=14*Math.sqrt(Math.max(.05,1-(Ht/96)**2)),Ot=F(0,6.28);k.set(Math.cos(Ot)*Nt,20+Math.sin(Ot)*Nt,Ht).applyQuaternion(X).add(tt.p),V.puff(k,I.set(F(-4,4),F(16,34),F(-4,4)).addScaledVector(tt.v,.5),11,F(26,42),F(.8,1.4),{kind:1,a:1,drag:.6}),V.puff(k,I.set(F(-5,5),F(20,44),F(-5,5)).addScaledVector(tt.v,.5),F(20,34),9,F(.6,1.1),{kind:3,c:[1,F(.28,.45),.06],a:.8,drag:.6}),Math.random()<.3&&V.puff(k,I.set(F(0,6),F(18,30),F(-3,3)),14,F(60,95),F(5,8),{c:[.045,.04,.037],a:.68,hot:1.5,drag:.25})}if(V.glow(k.copy(tt.p).setY(tt.p.y+20),190,[1,.52,.16],.5,.08),(tt.n-=Q)<0&&(tt.n=F(.5,1.1),k.set(0,20,F(-70,70)).applyQuaternion(X).add(tt.p),V.boom(k,I.set(0,8,0),F(1.6,2.8)),Dt.boom(I.copy(k).sub(O.p),1),V.chunk(k,C.set(0,-6,0),5,2.6,22)),tt.p.y+20-15-88*Math.abs(Math.sin($.x))<lt(tt.p.x,tt.p.z)){tt.down=!0,tt.at=tt.t,tt.y=lt(tt.p.x,tt.p.z),it(tt.p,900);for(let Lt=0;Lt<9;Lt++)wt(Lt*.12,()=>{let Ht=k.set(0,4,-80+Lt*20).applyAxisAngle(Qu,tt.yaw).add(tt.p).setY(tt.y+5).clone();V.boom(Ht,j(0,8,0),F(2,3.4)),pt().R.hole(Ht,17),Lt%3===0&&Dt.boom(Ht.clone().sub(O.p),1.7);for(let Nt of pt().cars)Nt.state==="fly"&&Nt.k!=="zep"&&pt().dist(Nt,Ht)<22&&pt().hurt(Nt,80,Ht)})}}},draw(Q){for(let tt of J){if(!tt.down){z.put("zep",tt.p,X.setFromEuler($.set(tt.tip*.42*h(0,7,tt.t),tt.yaw,tt.roll*h(1,8,tt.t))),Q,{soot:St(tt.t/3.2)});continue}let dt=St((tt.t-tt.at)/1.3),ft=tt.tip*.42;dt<1&&z.put("zep",k.copy(tt.p).setY($t(tt.p.y,tt.y-24,dt)),X.setFromEuler($.set(ft*(1-dt),tt.yaw,0)),Q,{soot:1,sy:1-dt*.5}),z.put("zep_b",k.copy(tt.p).setY(tt.y-3-(1-dt)*20),X.setFromEuler($.set(0,tt.yaw,.06)),Q,{soot:.6}),tt.t-tt.at<60&&Math.random()<.12&&V.puff(I.set(F(-6,6),4,F(-75,75)).applyAxisAngle(Qu,tt.yaw).add(tt.p).setY(tt.y+5),C.set(F(0,4),F(9,15),0),7,F(18,30),F(1,1.6),{kind:1,a:1,drag:.5})}}}}},x,1e3),g=(A,O)=>{let V=Math.atan2(O,A),G=Math.hypot(A,O),it=1500+120*Math.sin(V*2+1)+70*Math.sin(V*3+2)+30*Math.sin(V*7),wt=105+75*u(Math.cos(V)*3+9,Math.sin(V)*3+4)+110*h(.35,0,Math.abs(Math.atan2(Math.sin(V+1.57),Math.cos(V+1.57)))),Bt=Math.max(h(.17,.1,Math.abs(Math.atan2(Math.sin(V-1.5),Math.cos(V-1.5)))),h(.13,.07,Math.abs(Math.atan2(Math.sin(V-3.6),Math.cos(V-3.6)))));return[(Math.abs(G-it)-wt)/1,Bt,G,it]},w=(A,O)=>{let[V,G,it,wt]=g(A,O),Bt=it>wt?1:0,lt=$t(Bt?-12:-5.2-2.5*u(A*.004,O*.004),3.6+1.4*u(A*.02,O*.02),h(Bt?46:150,-34,V));return $t(lt,Bt?-12:-6,G)},P=-1560,T=m({id:18,name:"\u05E0\u05D5\u05E9\u05D0\u05EA \u05D4\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD",from:[1150,-160,230],sub:!0,orbit:[900,820,760,660],flat:[[0,P,130],[150,P+14,70],[-150,P+14,70]],plan:[["carrier",[1,1,1],[[520,0]],{deckof:!0}],["pk_fw",[5,6,7],[[-6,96,0,21],[6,96,0,21],[-6,78,0,21],[6,78,0,21],[-6,60,0,21],[6,60,0,21],[6,42,0,21]],{deck:!0}],["pk_fw",[1,1,1],[[0,-60,0,21]],{run:!0}],["radar",[1,1,1],[[0,P]]],["silo",[3,3,3],[[130,P+14],[185,P+14],[130,P-34]]],["hut",[3,3,3],[[-120,P+14],[-165,P+14],[-210,P+20]]],["bunk",[1,1,2],[[60,P+40],[-60,P+44]]],["nest",[2,3,4],[[35,P-40],[-90,P-30],[230,P+20],[-250,P+30]]]],ships:[["des",.9],["trans",2.4],["des",2.9],["barge",3.7],["des",4.6],["land",5.4],["trans",.2],["des",1.9]],nship:[5,6,8],skin:`vec3 sand=mix(vec3(.60,.51,.36),vec3(.74,.66,.50),n2)*(.88+.2*n1+.14*(n3-.5)*nf); sand*=mix(.55,1.,smoothstep(.1,1.5,w3.y+n2*.6)); vec3 green=mix(vec3(.06,.105,.03),vec3(.14,.19,.07),n3); t=mix(sand,green,smoothstep(2.9,3.6,w3.y+(n2-.5)*.9)*smoothstep(.34,.56,n1*.6+n2*.4)); t=mix(t,vec3(.42,.38,.29)*(.8+.35*n2),max(bx(p,vec2(0.,${P+2}.),vec2(250.,9.)+(n2-.5)*4.,3.),bx(p,vec2(150.,${P+2}.),vec2(62.,62.)+(n2-.5)*9.,6.))*.8);`,palms:r(A=>{let O=A()*6.283,V=Math.cos(O)*1560,G=Math.sin(O)*1560,[,,,it]=g(V,G),wt=it+(A()-.45)*190,Bt=Math.cos(O)*wt,lt=Math.sin(O)*wt;return T.land(Bt,lt)<2.4||!T.open(Bt,lt)||u(Bt*.011,lt*.011)<.38?null:[Bt,lt,Math.floor(A()*60)+.6+A()*.39]},51,30),words:{title:"\u05DC\u05D2\u05D5\u05E0\u05D4 \u05D1\u05D0\u05D5\u05E7\u05D9\u05D9\u05E0\u05D5\u05E1 \u05D4\u05E9\u05E7\u05D8, 1944",go:"\u05E0\u05D5\u05E9\u05D0\u05EA \u05DE\u05D8\u05D5\u05E1\u05D9\u05DD \u05D1\u05DC\u05D2\u05D5\u05E0\u05D4! \u05DC\u05D4\u05D8\u05D1\u05D9\u05E2 \u05D0\u05D5\u05EA\u05D4",soft:"\u05D4\u05DC\u05D2\u05D5\u05E0\u05D4 \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",all:"\u05DB\u05DC \u05D4\u05E6\u05D9 \u05D1\u05DC\u05D2\u05D5\u05E0\u05D4 \u05D4\u05D5\u05D8\u05D1\u05E2!",half:"\u05D7\u05E6\u05D9 \u05DE\u05D4\u05DB\u05D5\u05D7 \u05D4\u05D5\u05E9\u05DE\u05D3!",won:"\u05E0\u05D5\u05E9\u05D0\u05EA \u05D4\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD \u05D1\u05DE\u05E6\u05D5\u05DC\u05D5\u05EA",say:"cv_start",win:"cv_win",sHalf:"x_half"},tanks:[],lorries:0,tone:(A,O,V)=>V<0?g(A,O)[2]<g(A,O)[3]?[112,168,164]:[72,112,132]:[214,196,146],make({C:{G:A,me:O,fx:V,on:G,after:it,shake:wt},O:Bt,pose:lt,base:R}){let z=j(),I=j(),C=new ye,k=null,J=-1,X=()=>f[18].T(),$=(Y,pt,Q,tt=0)=>{z.set(pt,20.3+R.fw+tt,Q).applyQuaternion(k.q).add(k.p),Y.p.copy(z),Y.q.copy(k.q).multiply(C.setFromAxisAngle(I.set(1,0,0),Y.up0??0)),Y.qi.copy(Y.q).invert(),Y.yaw=k.yaw,Y.v2.copy(k.v2)};return{start(){J=-1,k=X().cars.find(Y=>Y.k==="carrier"),k.an=.35;for(let Y of X().cars)(Y.deck||Y.run)&&(Y.noshade=!0,Y.at0=[Y.p.x-Bt.x,Y.p.z-Bt.z],Y.t=10,Y.go=!1)},wreck(Y){if(Y===k){J=0,A.slow=1.8,wt(Y.p,1500),a(G,"\u05E0\u05D5\u05E9\u05D0\u05EA \u05D4\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD \u05D8\u05D5\u05D1\u05E2\u05EA!","#ffd45e",null,2.6);let pt=Y.p.clone(),Q=Y.q.clone();for(let tt=0;tt<14;tt++)it(.15+tt*.17,()=>{let dt=j(F(-13,13),F(14,26),F(-105,105)).applyQuaternion(Q).add(pt);V.boom(dt,j(0,10,0),F(2,3.8)),V.chunk(dt,j(0,24,0),6,3,30),tt%3===0&&Dt.boom(z.copy(dt).sub(O.p),1.7)});for(let tt of X().cars)tt.state==="fly"&&(tt.deck||tt.run&&!tt.go)&&it(F(.3,1.8),()=>X().kill(tt));return!1}return Y.deck||Y.run?(Y.up||k.state==="fly"&&X().hurt(k,9,Y.p),!0):!1},move(Y,pt){if(Y===k){Y.an+=pt*9/470;let Q=Y.an;lt(Y,Bt.x+Math.cos(Q)*520,Math.sin(A.t*.5)*.3,Bt.z+Math.sin(Q)*400,-Math.sin(Q)*520,Math.cos(Q)*400,9),Y.wake=.7;return}if(!(k.state!=="fly"&&!Y.up)){if(Y.deck)return $(Y,...Y.at0);if(Y.run){if(!Y.up){if(Y.t-=pt,Y.t>0)return Y.s=0,Y.z=30,$(Y,0,30);Y.go||(Y.go=!0,Y.s=2,a(G,"\u05DE\u05D8\u05D5\u05E1 \u05DE\u05DE\u05E8\u05D9\u05D0 \u05DE\u05D4\u05E1\u05D9\u05E4\u05D5\u05DF!","#ff9a7a","cv_up")),Y.s+=pt*17,Y.z-=Y.s*pt,$(Y,0,Y.z),Y.z<-124&&(Y.up=1,Y.hd=k.fw.clone(),Y.sp=Y.s+9,Y.c=Y.p.clone(),Y.rise=0);return}Y.up+=pt,Y.sp=Math.min(105,Y.sp+pt*9),Y.rise=Math.min(17,Y.rise+pt*7-(Y.up<1.8?pt*9:0)),Y.hd.applyAxisAngle(I.set(0,1,0),pt*.13),Y.c.addScaledVector(Y.hd,Y.sp*pt),Y.c.y=Math.max(7,Y.c.y+Y.rise*pt),lt(Y,Y.c.x,Y.c.y,Y.c.z,Y.hd.x,Y.hd.z,Y.sp,St(Y.rise/Y.sp,-.1,.3)),Y.up>42&&(Y.up=0,Y.go=!1,Y.t=k.state==="fly"?6:1e9)}}},live(Y){k?.state==="fly"&&Math.random()<Y*3&&V.puff(z.set(14.5,45,18).applyQuaternion(k.q).add(k.p),I.set(3,7,1),4,F(18,30),F(4,6),{c:[.09,.088,.086],a:.4,drag:.12})}}}},w,1900);Object.assign(T,n(T.land,2e3,"mix(vec3(.008,.060,.105),vec3(.012,.115,.15),n0)*1.25","vec3(.05,.36,.33)",".7"));let U=-60,D=A=>110*(1-Math.cos(A*.0041888))*h(5e3,1500,Math.abs(A)),B=(A,O)=>66*h(104,128,A+O*.5)+14*h(128,176,A)+62*h(172,192,A+O)+50*h(196,214,A+O*.8),q=(A,O)=>{let V=h(40,190,Math.abs(O-U)),G=Math.abs(A-D(O)),it=(u(A*.012,O*.012)-.5)*46*V+(u(A*.045,O*.045)-.5)*12*V,wt=Math.hypot(A,O),Bt=h(240,900,G)*u(A*.0017+2,O*.0017)*36*V,lt=u(A*7e-4+1.7,O*7e-4+4.2)*.65+u(A*.0023,O*.0023)*.35,R=(h(.54,.58,lt)*110+h(.63,.665,lt)*90)*h(900,1700,Math.abs(A-D(O)))*(.85+.3*u(A*.004,O*.004))*h(150,420,Math.abs(O-U));return 6-9*h(40,22,G+(u(O*.01,3)-.5)*14)+B(G,it)+(G<104?u(A*.03,O*.03)*1.5:0)+Bt+R+h(3e3,9e3,wt)*60},K=(A,O,V)=>[D(A)+O,A,V],ut=m({id:19,name:"\u05D4\u05E7\u05E0\u05D9\u05D5\u05DF",steep:!0,from:[1500,0,70],free:60,flat:[[D(U)-262,U,30,0],[D(U)+262,U,30,0]],plan:[["span",[1,1,1],[[D(U),U,0,168.6]]],["silo",[4,4,4],[K(160,66),K(215,66),K(-230,-66),K(-285,-66)]],["still",[1,1,1],[K(290,-62)]],["acid",[1,1,1],[K(230,-62)]],["hut",[4,4,5],[K(60,-66),K(8,-66),K(-170,66),K(-225,66),K(-280,66)]],["brick",[1,1,1],[K(400,64)]],["bridge",[1,1,1],[[D(520),520,0,4]]],["bunk",[2,2,3],[[D(40)+152,40],[D(-380)-152,-380],[D(330)-152,330]]],["radar",[1,1,1],[[D(200)+290,200]]],["ctrl",[1,1,1],[[D(-250)+300,-250]]],["tent",[6,6,6],[0,1,2,3,4,5].map(A=>[D(150)-300-A%3*30,120+Math.floor(A/3)*34])],["nest",[4,5,7],[K(110,-64),K(-110,64),[D(-120)-245,-130],[D(120)+245,100],K(600,64),[D(430)+152,430],K(-420,64)]]],skin:`float cc=110.*(1.-cos(p.y*.0041888))*smoothstep(5000.,1500.,abs(p.y)), e=abs(p.x-cc); float ly=w3.y+(n1-.5)*9.+(n2-.5)*2.5; vec3 b1=mix(vec3(.36,.155,.075),vec3(.52,.285,.155),ns(vec3(ly*.16,1.,3.))); b1=mix(b1,vec3(.60,.43,.28),smoothstep(.62,.72,ns(vec3(ly*.075,7.,2.)))); b1=mix(b1,vec3(.25,.095,.055),smoothstep(.66,.78,ns(vec3(ly*.31,2.,9.)))*.7); b1*=(.72+.45*n2)*(.9+.2*n3); vec3 sand=mix(vec3(.40,.225,.12),vec3(.54,.345,.205),n0*.4+n1*.35+n2*.25)*(.9+.2*n3); float sl=smoothstep(.90,.72,n.y+(n2-.5)*.08); t=mix(sand,b1,sl); float sc=smoothstep(.56,.72,ns(vec3(w*.085,6.)))*smoothstep(.86,.95,n.y); t=mix(t,vec3(.135,.145,.065)*(.7+.6*n3),sc*.75*smoothstep(30.,50.,e)); float gb=smoothstep(64.,34.,e+(n2-.5)*22.)*step(w3.y,20.); t=mix(t,mix(vec3(.085,.135,.04),vec3(.17,.21,.07),n3),gb*.85);
      float rd=smoothstep(6.5,5.,abs(e-46.)+(n3-.5)*1.5)*step(0.,p.x-cc)*step(abs(p.y),900.); rd=max(rd,smoothstep(6.,4.5,abs(p.y-520.)+(n3-.5))*step(e,90.)); t=mix(t,vec3(.50,.37,.25)*(.8+.35*n2),rd*.85); { float q=abs(p.y-(${U}.)), tk=step(230.,e)*step(w3.y,230.); t=mix(t,vec3(.27,.225,.19)*(.7+.6*n3),smoothstep(7.,5.,q+(n3-.5)*2.)*tk); t=mix(t,vec3(.10,.065,.045),smoothstep(4.2,3.9,q)*step(.5,fract(p.x/2.4))*tk*smoothstep(1.6,.4,fw)); t=mix(t,vec3(.42,.40,.38),smoothstep(.35+fw*.5,.15,abs(q-1.9))*tk*.8); } float lk=smoothstep(3.6,2.4,w3.y+(n2-.5)*1.2)*step(e,70.); t=mix(t,t*.5,smoothstep(5.6,3.8,w3.y)*step(e,70.));`,glow:"if(lk>.01){ vec3 vv=normalize(vP), rn=normalize(vec3((ns(vec3(w*vec2(.2,.09)+vec2(0.,uT*.8),uT*.5))-.5)*.22,1.,(ns(vec3(w*vec2(.2,.09)+vec2(5.,uT*.9),uT*.4))-.5)*.22)), rr=reflect(vv,rn); rr.y=abs(rr.y)+.02; float F0=.03+.97*pow(1.-max(.02,-dot(rn,vv)),5.); vec3 wc=mix(vec3(.045,.115,.085),sky(normalize(rr)),clamp(F0,0.,1.)); wc+=vec3(.55,.58,.56)*smoothstep(.66,.84,ns(vec3(w*vec2(.28,.10)+vec2(0.,uT*1.6),2.)))*.5; c=mix(c,wc,lk); }",words:{title:"\u05D4\u05E7\u05E0\u05D9\u05D5\u05DF \u05D4\u05D0\u05D3\u05D5\u05DD",go:"\u05DC\u05EA\u05D5\u05DA \u05D4\u05E7\u05E0\u05D9\u05D5\u05DF! \u05DC\u05E4\u05D5\u05E6\u05E5 \u05D0\u05EA \u05D4\u05D2\u05E9\u05E8 \u05E2\u05DD \u05D4\u05E8\u05DB\u05D1\u05EA",soft:"\u05D4\u05E7\u05E0\u05D9\u05D5\u05DF \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",all:"\u05DB\u05DC \u05D4\u05E7\u05E0\u05D9\u05D5\u05DF \u05E0\u05D5\u05E7\u05D4!",half:"\u05D7\u05E6\u05D9 \u05D4\u05E7\u05E0\u05D9\u05D5\u05DF \u05E0\u05E7\u05D9!",won:"\u05D4\u05D2\u05E9\u05E8 \u05E0\u05E4\u05DC, \u05D4\u05E7\u05E0\u05D9\u05D5\u05DF \u05E0\u05E7\u05D9",say:"cn_start",win:"cn_win",sHalf:"x_half"},tanks:Array.from({length:6},(A,O)=>[D(-460-O*30)+46,-460-O*30]),lorries:0,dust:[.56,.36,.23],tone:(A,O,V)=>{let G=Math.abs(A-D(O));return G<30?[104,132,120]:G<104?[172,138,92]:V<170?[150,84,56]:[204,148,102]},deco:A=>{for(let O of[-1,1])A("portal",D(U)+O*640,U,O>0?$r:0,ut.land(D(U)+O*640,U)-.5)},make({C:{G:A,me:O,fx:V,on:G,after:it,shake:wt},O:Bt,pose:lt}){let R=j(),z=j(),I=new ye,C=new ye,k=D(U),J=30,X=240,$=[0,36,62,88,114,140],Y=[],pt=-700,Q=4,tt=!1,dt=!1,ft=0,Ct=()=>f[19].T(),Lt=["r_loco","r_box","r_fuel","r_box","r_fuel","r_box"],Ht=()=>{for(let Nt of Ct().cars)Nt.rail!==void 0&&(Nt.state="gone");Ct().cars.splice(0,Ct().cars.length,...Ct().cars.filter(Nt=>Nt.rail===void 0)),Lt.forEach((Nt,Ot)=>{let Z=Ct().make(Nt,{rail:Ot,noshade:!0});Z.hide=!0,Z.p.set(Bt.x+k-900,-3e3,Bt.z+U),A.foes?.push(Z)}),A.foes&&(A.foes=A.foes.filter(Nt=>Nt.state!=="gone"||Nt.rail===void 0)),pt=-640,dt=!1};return{start(){Y.length=0,tt=!1,Q=2,Ht()},wreck(Nt){if(Nt.k==="span"){tt=!0,A.slow=1.6,wt(Nt.p,900),a(G,"\u05D4\u05D2\u05E9\u05E8 \u05E0\u05D5\u05E4\u05DC!","#ffd45e",null,2.4);let Ot=Nt.p.clone();for(let Z=0;Z<12;Z++)it(Z*.11,()=>{let de=j(Ot.x+(Z/11*2-1)*200,Ot.y+F(0,26),Ot.z+F(-5,5));V.boom(de,j(0,4,0),F(1.6,2.8)),V.chunk(de,j(0,6,0),7,4,24),Z%3===0&&Dt.boom(R.copy(de).sub(O.p),1.6)});Y.push({k:"span",p:Ot,t:0,v:0});for(let Z=0;Z<10;Z++)it(3.4+Z*.09,()=>V.puff(j(Ot.x+F(-90,90),12,Ot.z+F(-20,20)),j(F(-16,16),F(8,20),F(-16,16)),14,F(50,80),F(4,7),{c:[.5,.33,.21],a:.7,drag:.8}));return!0}return Nt.rail===void 0?!1:(Y.push({k:Nt.k,p:Nt.p.clone(),q:Nt.q.clone(),v:0,vx:Nt.v2.x,t:0,r:F(-1,1)}),!0)},move(Nt,Ot){if(Nt.rail===void 0)return;let Z=pt-$[Nt.rail];if(Nt.hide=Z<-640||Z>640,tt&&Math.abs(Z)<X-6){dt||(dt=!0,A.score+=2e3,a(G,"\u05D4\u05E8\u05DB\u05D1\u05EA \u05E0\u05D5\u05E4\u05DC\u05EA \u05DC\u05E7\u05E0\u05D9\u05D5\u05DF! +2000","#7dffb0","cn_train",2.4)),Ct().kill(Nt);return}lt(Nt,Bt.x+k+Z,Nt.hide?-3e3:198.5,Bt.z+U,1,0,J)},live(Nt){ft+=Nt,Q>0?Q-=Nt:(pt+=J*Nt,pt>800&&(Q=Ct().cars.filter(de=>de.rail!==void 0&&de.state==="fly").length?5:14,Ht()));let Ot=Ct().cars.find(Z=>Z.k==="r_loco"&&Z.state==="fly");Ot&&!Ot.hide&&Math.random()<Nt*(Ku?7:12)&&V.puff(R.set(0,9,-17).applyQuaternion(Ot.q).add(Ot.p),z.set(4,F(10,15),0),2.6,F(13,20),F(2.4,3.8),{c:[.16,.155,.15],a:.6,drag:.5});for(let Z of Y){if(Z.t+=Nt,Z.k==="span"){Z.t>.5&&(Z.v+=24*Nt,Z.p.y=Math.max(-16,Z.p.y-Z.v*Nt));continue}let de=Math.max(ut.h(Z.p.x,Z.p.z),tt||Math.abs(Z.p.x-Bt.x-k)>X?-99:198);Z.p.y>de+3?(Z.v+=24*Nt,Z.p.x+=Z.vx*Nt,Z.p.y=Math.max(de+2,Z.p.y-Z.v*Nt),Z.q.premultiply(C.setFromAxisAngle(R.set(.2,0,-1).normalize(),Nt*(.5+Z.r*.5))),Math.random()<Nt*9&&V.puff(Z.p,z.set(0,6,0),4,F(12,20),F(1,2),{kind:1,a:1,drag:.5}),Z.p.y<=de+2.01&&(V.boom(R.copy(Z.p),z.set(0,8,0),2.6),Dt.boom(R.copy(Z.p).sub(O.p),1.5),Ct().R.hole(Z.p,14),wt(Z.p,400))):Z.t<40&&Math.random()<Nt*3&&V.puff(R.copy(Z.p).add(z.set(F(-4,4),3,F(-4,4))),z.set(2,11,0),4,F(12,22),F(.8,1.3),{kind:1,a:1,drag:.5})}},draw(Nt,Ot){for(let Z of Y)Z.k==="span"?Z.p.y>-15?Ot("span",Z.p,I.setFromAxisAngle(R.set(0,0,1),Math.min(.16,Z.t*.03)),{soot:.4}):Ot("span",Z.p,I.setFromAxisAngle(R.set(0,0,1),.16),{soot:.5,sy:.34}):Ot(Z.k,Z.p,Z.q,{soot:1})}}}},q);return o}var Zn=Math.PI,ui=an||on,De=(i,t,e)=>{let n=St((e-i)/(t-i));return n*n*(3-2*n)},Vn=j(600,0,1200),Uf="600.,1200.",ac=(i,t)=>{let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)},xn=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,a=s*s*(3-2*s),l=r*r*(3-2*r);return $t($t(ac(e,n),ac(e+1,n),a),$t(ac(e,n+1),ac(e+1,n+1),a),l)},Os=(i,t,e=4)=>{let n=0,s=.5,r=1;for(let a=0;a<e;a++){let l=1-Math.abs(xn(i+a*17.3,t-a*9.1)*2-1),u=l*l*r;n+=u*s,r=St(u*1.7),s*=.5;let h=i*.8-t*.6;t=(i*.6+t*.8)*2.07,i=h*2.07}return n},Xv=i=>()=>(i=i*16807%2147483647)/2147483647,Ff=(i,t,e=[])=>{let n=[...e];for(let[s,,r]of t){let a=We[s];if(!(!a||a.ship))for(let[l,u,,h]of r)h===void 0&&n.push([l,u,Math.max(a.h[0],a.h[2])*1.15+6])}for(let s of n)s[3]=Math.max(4,i(s[0],s[1]));return(s,r)=>{let a=i(s,r);if(Math.abs(s)<1500&&Math.abs(r)<1500)for(let[l,u,h,f]of n){let c=s-l,o=r-u,m=h*2;if(c>m||c<-m||o>m||o<-m)continue;let d=Math.sqrt(c*c+o*o);d<m&&(a=$t(a,f,De(m,h,d)))}return a}},kf=(i,t=100)=>{let e=i.flatMap(n=>n[2]);return(n,s)=>e.every(r=>Math.abs(r[0]-n)>t||Math.abs(r[1]-s)>t)},Yv=`vec2 p=w-vec2(${Uf}); `,Zv=`float bx(vec2 p,vec2 c,vec2 h,float s){ vec2 q=abs(p-c)-h; return smoothstep(s,0.,max(q.x,q.y)); }
`;async function Of(i,t,e){let{G:n,add:s}=Wu(i),r=ui?136:236,a=1120,l=m=>{let d=m/r*2-1,b=Math.abs(d);return Math.sign(d)*(a*b+68e3*b**7)},u=[],h=[],f=e.sea?-9:-1e9;for(let m=0;m<=r;m++)for(let d=0;d<=r;d++){let b=l(d),v=l(m);u.push(Vn.x+b,e.land(b,v),Vn.z+v)}let c=m=>u[m*3+1];for(let m=0;m<r;m++)for(let d=0;d<r;d++){let b=m*(r+1)+d,v=b+r+1;Math.max(c(b),c(b+1),c(v),c(v+1))<f||((d+m)%2?h.push(b,v,b+1,b+1,v,v+1):h.push(b,v,v+1,b,v+1,b+1))}let o=new Xe;if(o.setAttribute("position",ts(3,u)),o.setIndex(h),o.computeVertexNormals(),s(new re(o,Ae("varying vec3 vN;","vP=position-uO; vN=normal;",`vec3 w3=vP+uO, n=normalize(vN); vec2 w=w3.xz; ${Yv} float d=length(vP), n0=ns(vec3(w*.0021,2.)), n1=ns(vec3(w*.017,1.)), n2=ns(vec3(w*.11,3.)), n3=ns(vec3(w*.7,5.)), nf=smoothstep(1400.,150.,d), fw=max(fwidth(p.x),fwidth(p.y)); n3=mix(.5,n3,smoothstep(1.6,.4,fw)); vec3 t; float sh=texture2D(uS,w/36000.+.5).r*step(max(abs(w.x),abs(w.y)),17900.)+step(17900.,max(abs(w.x),abs(w.y))); { float k=smoothstep(.93,.75,n.y); if(k>.01&&d<5000.) n=normalize(n+(vec3(ns(w3*.055),.5,ns(w3.zyx*.055+7.))-.5)*k*.9); } ${e.skin} float nl=max(dot(n,uSun),0.)*mix(.25,1.,sh); c=t*(vec3(.34,.42,.58)+SC*nl*.72); ${e.glow||""} c=air(c,vP);`,{vend:rc("1.0015"),def:`uniform sampler2D uS;
`+Zv,u:{uS:{value:t.shade}}})),-5.1),e.palms&&qu(s,e.palms(ui?130:300).flatMap(([m,d,b])=>[Vn.x+m,e.land(m,d)-.3,Vn.z+d,b])),e.trees){let m=e.leaf||=await Hn("trees.webp",{srgb:!1,aniso:4}),{treeMat:d,dropMat:b}=$u(t,m,e.pine,e.tint),v=e.trees(ui?1500:4200),p=new gn(1,1),y=new wn;y.setAttribute("position",p.attributes.position),y.setIndex(p.index),y.setAttribute("iT",new un(new Float32Array(v.flatMap(([S,x,_])=>[Vn.x+S,e.land(S,x)-.4,Vn.z+x,_])),4)),y.setAttribute("iC",new un(new Float32Array(v.flatMap(S=>S[3])),3)),y.instanceCount=v.length,s(new re(y,d),-3),ui||s(new re(y,b),-4.5)}return Object.assign({G:n,add:s},Xu(s,e.h,$v))}var eh=(i,t,e,n,s=.82)=>({sea:r=>r.replace("c=mix(deep,sky",`vec2 dq=(w-vec2(${Uf}))/${t.toFixed(1)}*.5+.5; float dep=max(abs(dq.x-.5),abs(dq.y-.5))<.5?texture2D(uD,dq).r*16.-12.:-12.; float shl=smoothstep(-10.,0.,dep); deep=mix(${e},${n},shl*shl); c=mix(deep,sky`).replace(/c=air\(c,vP\);$/,`{ float fr=ns(vec3(w*.33,t*.3)); float su=smoothstep(-2.6,-.2,dep+(fr-.5)*2.+sin(t*.7+n1*9.)*.5); c=mix(c,vec3(1.05,1.1,1.15),clamp(su,0.,1.)*${s}); } c=air(c,vP);`),wash:()=>{let a=new Uint8Array(589824);for(let u=0;u<384;u++)for(let h=0;h<384;h++)a[(u*384+h)*4]=St((i(((h+.5)/384*2-1)*t,((u+.5)/384*2-1)*t)+12)/16)*255;let l=new Dr(a,384,384);return l.magFilter=l.minFilter=Pn,l.needsUpdate=!0,{def:"uniform sampler2D uD;",u:{uD:{value:l}}}}}),Bf=(i,t,e=1150)=>{let n;return()=>{if(n)return n;let s=720,r=240,a=Object.assign(document.createElement("canvas"),{width:r,height:r}),l=a.getContext("2d"),u=l.createImageData(r,r),h=e*2/r;for(let m=0;m<r;m++)for(let d=0;d<r;d++){let b=(d-r/2)*h,v=(m-r/2)*h,p=i.land(b,v),y=t(b,v,p),S=p<0&&i.sea?0:St((i.land(b+h,v+h)-p)*3.2,-70,70);u.data.set([y[0]-S,y[1]-S,y[2]-S*.8,255],(m*r+d)*4)}l.putImageData(u,0,0);let f=Object.assign(document.createElement("canvas"),{width:s,height:s}),c=f.getContext("2d");c.imageSmoothingQuality="high",c.drawImage(a,0,0,s,s),c.globalAlpha=.18,c.fillStyle="#e8d6a8",c.fillRect(0,0,s,s),c.globalAlpha=1;let o=s/2/e;for(let[m,,d,b]of i.plan){if(m==="nest"||m==="tent"||m==="balloon"||m==="zep"||b?.deck||b?.run)continue;let v=We[m].h;c.fillStyle=We[m].ship||m==="dam"||m==="v2"?"#c3240f":"#3f3a30";for(let[p,y,S=0]of d){let x=Math.abs(Math.sin(S))>.7,_=Math.max(5,(x?v[2]:v[0])*o),M=Math.max(5,(x?v[0]:v[2])*o);c.fillRect(s/2+p*o-_,s/2+y*o-M,_*2,M*2)}}return c.strokeStyle="#c3240f",c.lineWidth=10,c.beginPath(),c.ellipse(s/2,s/2,268,220,.03,.2,6.6),c.stroke(),n={c:f,a:[s/2,s/2],b:[s/2,s/2],N:s}}};function $v(i,t,{IRON:e,CON:n,DARK:s,arch:r}){let a=(h,f,c,o,m=!1,d=1)=>{let b=([p,y,S=0],x)=>{let _=x/c*2*Zn,M=Math.cos(_)*y,g=Math.sin(_)*y*d;return m?[M,p,g]:[M,g+S,p]},v=p=>{let y=p/c*2*Zn;return m?[Math.cos(y),.1,Math.sin(y)]:[Math.cos(y),Math.sin(y),0]};for(let p=0;p+1<f.length;p++)for(let y=0;y<c;y++)h([b(f[p],y),b(f[p],y+1),b(f[p+1],y+1),b(f[p+1],y)],o(p,y),0,[v(y),v(y+1),v(y+1),v(y)])};i.sub=t((h,f)=>{let c=[.105,.115,.12],o=[.17,.18,.18];a(h,[[-38,.2,1.2],[-34,2,.9],[-24,3.9,.3],[-8,4.7,0],[10,4.7,0],[26,3.5,.4],[35,1.5,1],[38,.2,1.4]],12,(m,d)=>d<6?o:c,!1,.8),f(0,3.1,-2,1.9,1,33,[.13,.125,.115],.3),f(0,4,0,2.3,5,6,o),f(0,4,6.5,2,2.6,2.4,o),f(0,9,0,2.5,.5,6.2,c),f(.4,9,-1,.22,6.5,.22,c),f(-.5,9,1,.16,4.6,.16,c),f(0,4,-14,.9,1.8,.9,c),f(0,5.4,-17,.22,.4,3.6,c)}),If(i,t,{arch:r},a),i.pen=t((h,f)=>{let c=[.47,.46,.43],o=[.4,.39,.365];for(let m of[-36.5,-18.5,0,18.5,36.5])f(m,-4,1,2.6,19,32,c);f(0,15,0,39.5,6.5,34.5,c),f(0,21.5,-2,36,2.6,30,o),f(0,-4,-31,38,20,1.6,o);for(let m of[-27.5,-9.2,9.2,27.5])f(m,-4,-14,6.6,19,1,s),f(m,12.4,33.4,6.6,2.6,.5,[.3,.2,.13],.3),f(m,17.2,34.7,3.4,2.2,.3,[.75,.72,.62]);for(let m of[-28,28])f(m,24.1,-6,4,3,4,c),f(m,27.1,-6,3,.8,3,s)});let l=(h,f,c)=>{let o=p=>-42*(1-(p/264)**2)+10,b=[.56,.54,.49],v=(p,y,S)=>[[0,29],[.25,19],[.55,9],[.85,2.5],[1,1]].map(([_,M])=>[p,_*y,o(p)+M*(y>60?1:.9)+S]);for(let p=0;p<28;p++){let y=-264+p/28*2*264,S=-264+(p+1)/28*2*264,x=c(p,28),_=p%2?.93:1.04,M=v(y,x,0),g=v(S,x,0),w=b.map(D=>D*_);for(let D=0;D+1<M.length;D++)h([M[D],g[D],g[D+1],M[D+1]],w);let P=M.length-1,T=D=>[D,x,o(D)-8],U=D=>[D,0,o(D)-12];h([M[P],g[P],T(S),T(y)],[.36,.35,.32]),h([T(S),U(S),U(y),T(y)],w);for(let[D,B]of[[M,y],[g,S]])for(let q=0;q+1<D.length;q++)h([D[q],D[q+1],[B,D[q+1][1],o(B)-8],[B,D[q][1],o(B)-10]],[.4,.37,.32]);if(x>70){let D=(y+S)/2;for(let B of[1,-7.4])f(D,x,o(D)+B,9.6,1.5,.5,[.6,.58,.52]);p%2&&(f(D,x-9,o(D)+3.3,3,5.5,1.2,s),h([[y+2,x-9,o(y)+4],[S-2,x-9,o(S)+4],[S-2,0,o(S)+30],[y+2,0,o(y)+30]],[.43,.42,.38]))}}};i.dam=t((h,f)=>{l(h,f,()=>74);for(let c of[-96,96]){let o=-42*(1-(c/264)**2)+7;f(c,60,o,9,30,8,[.6,.57,.5]),f(c,90,o,10.5,1.6,9.5,[.36,.22,.17]),f(c,91.6,o,6,4.5,5.5,[.34,.2,.15]);for(let m of[-4,0,4])f(c+m,78,o+8.1,1.1,5,.2,s,.6)}});let u={9:62,10:41,11:22,12:11,13:7,14:9,15:8,16:19,17:47,18:66};i.dam_b=t((h,f)=>{l(h,f,c=>u[c]??74);for(let c of[-96,96]){let o=-42*(1-(c/264)**2)+7;f(c,44,o,9,34,8,[.5,.47,.41])}}),i.bridge=t((h,f)=>{let c=[.21,.235,.2],o=14,m=d=>[-66+d/o*132,9+Math.sin(d/o*Zn)*20];f(0,8,0,78,1.5,6.5,[.36,.34,.3]);for(let d of[-6.8,6.8]){for(let b=0;b<o;b++){let[v,p]=m(b),[y,S]=m(b+1);for(let x of[-.7,.7])h([[v,p-1,d+x],[y,S-1,d+x],[y,S+1,d+x],[v,p+1,d+x]],c);h([[v,p+1,d-.7],[y,S+1,d-.7],[y,S+1,d+.7],[v,p+1,d+.7]],c),b&&f(v,9.5,d,.35,p-9.5,.35,c)}f(0,9.5,d,78,1.3,.25,c)}for(let d=3;d<o-2;d+=2)f(m(d)[0],m(d)[1]-.6,0,.6,1,6.8,c);for(let d of[-69,69])f(d,-8,0,5,17,8,[.52,.49,.43])}),i.tent=t((h,f)=>{let c=[.5,.44,.3],o=[.42,.37,.25];for(let m of[-1,1])h([[m*7,2,9.5],[m*7,2,-9.5],[0,7,-9.5],[0,7,9.5]],c),h([[m*7,0,9.5],[m*7,0,-9.5],[m*7,2,-9.5],[m*7,2,9.5]],o),h([[-7,2,m*9.5],[7,2,m*9.5],[0,7,m*9.5]],o),h([[-7,0,m*9.5],[7,0,m*9.5],[7,2,m*9.5],[-7,2,m*9.5]],o);f(0,0,9.6,1.5,3.6,.1,s)}),i.v2=t((h,f)=>{let c=[.045,.045,.048],o=[.74,.73,.68];a(h,[[2.2,1.7],[5,2.1],[10,2.55],[16,2.75],[22,2.65],[27.5,2.15],[32,1.4],[36,.55],[38.6,.04]],16,(m,d)=>(Math.floor(d/4)+(m<3?0:m<5?1:0))%2?c:o,!0);for(let m=0;m<4;m++){let d=m*Zn/2+Zn/4,b=Math.cos(d),v=Math.sin(d),p=(y,S)=>[b*y,S,v*y];h([p(1.4,2),p(4.9,1.2),p(4.9,5.4),p(2.1,13)],m%2?c:o)}f(0,1.2,0,1.3,1.4,1.3,s)}),i.pad=t((h,f)=>{let c=[.13,.145,.11];f(0,-1,0,7.5,1.9,7.5,[.42,.41,.38]);for(let[m,d]of[[-3,-3],[3,-3],[3,3],[-3,3]])f(m,.9,d,.4,1,.4,c);let o=-12;for(let[m,d]of[[-2.4,-2.4],[2.4,-2.4],[2.4,2.4],[-2.4,2.4]])f(o+m,0,d,.35,37,.35,c);for(let m=4;m<37;m+=5.4)for(let d of[-2.4,2.4])f(o,m,d,2.4,.35,.25,c),f(o+d,m,0,.25,.35,2.4,c),h([[o-2.4,m,d],[o+2.4,m+5,d],[o+2.4,m+5.5,d],[o-2.4,m+.5,d]],c);for(let m of[14,25,33])f(o+5,m,0,4.2,.35,1.5,[.2,.21,.17]),f(o+5,m+1.3,1.5,4.2,.2,.12,c),f(o+5,m+1.3,-1.5,4.2,.2,.12,c);f(o,37,0,3.2,.6,3.2,[.2,.21,.17])})}var ta=i=>(t,e=31,n=14)=>{let s=Xv(e),r=[];for(let a=0;a<t*n&&r.length<t;a++){let l=i(s);l&&r.push(l)}return r},Bs=(i,t,e="#ff9a7a",n,s=2)=>{i.shout(t,s,e),n&&Dt.say(n,!0)},ar=i=>170*Math.sin(i*.0012+.4),or=i=>$t(-300,560,De(-1750,-800,i))+300*De(700,2600,i),Li=(i,t,e)=>[ar(i)-or(i)-t,i,e],es=(i,t,e)=>[ar(i)+or(i)+t,i,e],ys=(i,t,e)=>[ar(i)+or(i)*t,i,e],Kv=(i,t)=>{let e=Math.abs(i-ar(t))-or(t)+(xn(i*.006,t*.006)-.5)*60*De(150,260,Math.abs(i-ar(t))-or(t)),n=De(5200,3300,t+(xn(i*6e-4,4)-.5)*1800);if(e<0)return-12*De(0,-46,e);let s=De(900,3800,e),r=De(165,760,e)*(270+330*Os(i*.0011+3,t*.0011))+s*620*Os(i*37e-5,t*37e-5+5,3),a=De(190,420,e)*46*(Os(i*.0052,t*.0052+2,3)-.4);return $t(-12,4.5*De(-1,9,e)+.6*xn(i*.05,t*.05)+Math.max(0,r+a),n)},_s={id:11,name:"\u05D4\u05E4\u05D9\u05D5\u05E8\u05D3",O:Vn,steep:!0,sub:!0,from:[1500,-90,200],way:[0,-1],plan:[["bism",[1,1,1],[ys(-260,.12,.06)]],["pen",[2,2,2],[Li(-120,38,Zn/2),Li(-330,38,Zn/2)]],["sub",[3,3,3],[ys(-120,-.84,Zn/2),ys(-330,-.84,Zn/2),ys(-225,-.8,Zn/2)]],["des",[1,2,2],[ys(330,.42,.3),ys(-690,-.2,-.5)]],["trans",[1,1,1],[ys(60,.84,.05)]],["barge",[1,2,2],[ys(560,-.5,.4),ys(-520,.74,0)]],["silo",[4,4,4],[es(-120,52),es(-176,52),es(-120,108),es(-176,108)]],["hut",[3,3,4],[Li(70,90,Zn/2),Li(120,90,Zn/2),Li(170,90,Zn/2),Li(220,90,Zn/2)]],["bunk",[2,2,3],[Li(430,60),es(470,64),es(-620,60)]],["radar",[1,1,1],[es(200,150)]],["nest",[4,5,7],[Li(-20,34),es(60,40),es(-330,40),Li(560,40),Li(-560,40),es(660,40),Li(300,34)]]],skin:`float cx=170.*sin(p.y*.0012+.4), fww=mix(-300.,560.,smoothstep(-1750.,-800.,p.y))+300.*smoothstep(700.,2600.,p.y), e=abs(p.x-cx)-fww; vec3 rock=mix(vec3(.085,.088,.095),vec3(.25,.245,.24),ns(vec3(w3.x*.035,w3.y*.16,w3.z*.035)))*(.7+.5*n2); vec3 snow=mix(vec3(.60,.64,.70),vec3(.74,.76,.79),n1)*(.93+.1*n3*nf); float s=smoothstep(.60,.78,n.y+(n2-.5)*.22+(n1-.5)*.12); s*=smoothstep(1.,5.,w3.y+n2*3.); t=mix(rock,snow,s); float fo=smoothstep(.52,.68,n1*.5+n0*.5)*smoothstep(150.,230.,e)*smoothstep(330.,200.,w3.y); t=mix(t,vec3(.055,.075,.06)*(.6+.8*n2),fo*.55*s);
    float quay=step(0.,e)*smoothstep(15.,13.,e)*smoothstep(700.,660.,abs(p.y+20.)); t=mix(t,mix(vec3(.30,.295,.28),vec3(.42,.41,.39),n2)*(1.-.25*step(.94,fract(p.y/9.))*smoothstep(1.5,.3,fw)),quay); float road=smoothstep(7.,5.,abs(e-132.)+(n3-.5)*1.5)*smoothstep(760.,700.,abs(p.y+20.)); road=max(road,smoothstep(8.,5.,abs(p.y+60.)+(n3-.5))*step(10.,e)*step(e,132.)); t=mix(t,mix(vec3(.20,.18,.16),vec3(.46,.46,.47),n3*.6+n2*.3),road*.8); t=mix(t,vec3(.31,.30,.28)*(.8+.4*n2),smoothstep(60.,44.,length(p-vec2(cx+fww+80.,-148.))+(n2-.5)*16.)*.7); t=mix(t,vec3(.07,.07,.065),smoothstep(3.2,.6,w3.y+(n2-.5)*1.5)*.8);`,pine:!0,tint:"c=mix(c,vec3(.75,.80,.88)*(.25+nl*.8),smoothstep(.42,.75,b)*.5*smoothstep(-.3,.5,N.y));",trees:ta(i=>{let t=i()<.5?-1:1,e=-1500+i()*2900,n=165+i()*i()*420,s=ar(e)+t*(or(e)+n);if(xn(s*.012,e*.012)<.36||!_s.open(s,e))return null;let r=_s.land(s,e);if(r>300||Math.abs(_s.land(s+9,e)-r)>11)return null;let a=.8+i()*.35;return[s,e,5.5+i()*4,[.2*a,.27*a,.17*a]]}),words:{title:"\u05D4\u05E4\u05D9\u05D5\u05E8\u05D3 \u05D4\u05E7\u05E4\u05D5\u05D0, 1944",go:"\u05D0\u05D5\u05E0\u05D9\u05D9\u05EA \u05DE\u05E2\u05E8\u05DB\u05D4 \u05DE\u05E1\u05EA\u05EA\u05E8\u05EA \u05D1\u05E4\u05D9\u05D5\u05E8\u05D3. \u05DC\u05D4\u05D8\u05D1\u05D9\u05E2 \u05D4\u05DB\u05D5\u05DC!",soft:"\u05D4\u05E4\u05D9\u05D5\u05E8\u05D3 \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",all:"\u05DB\u05DC \u05D4\u05E4\u05D9\u05D5\u05E8\u05D3 \u05E0\u05D5\u05E7\u05D4!",half:"\u05D7\u05E6\u05D9 \u05D4\u05E4\u05D9\u05D5\u05E8\u05D3 \u05E0\u05E7\u05D9!",won:"\u05D4\u05E4\u05D9\u05D5\u05E8\u05D3 \u05E0\u05E7\u05D9, \u05D4\u05E6\u05D9 \u05D4\u05D2\u05E8\u05DE\u05E0\u05D9 \u05D1\u05DE\u05E6\u05D5\u05DC\u05D5\u05EA",say:"j_start",win:"j_win",sHalf:"x_half"},tanks:[],lorries:0,dust:[.62,.64,.68],tone:(i,t,e)=>e<0?[74,104,118]:e<8?[196,198,200]:[214,218,224],make({C:{G:i,on:t},O:e,pose:n}){return{start(){let s=Di[11].T(),r=0;for(let a of s.cars)a.k==="sub"&&(a.home=[a.p.x-e.x,a.p.z-e.z],a.t=16+r++*34,a.s=0,a.wake=0)},move(s,r){if(s.k!=="sub")return;s.t-=r;let[a,l]=s.home;if(s.t>0){n(s,e.x+a,Math.sin(i.t*.8+s.seed)*.25,e.z+l,1,.05,0),s.wake=0;return}s.s||Bs(t,"\u05E6\u05D5\u05DC\u05DC\u05EA \u05D1\u05D5\u05E8\u05D7\u05EA \u05DC\u05D9\u05DD \u05D4\u05E4\u05EA\u05D5\u05D7!","#ff9a7a","j_sub");let u=Math.min(21,3-s.t*1.6);s.s+=u*r;let h=o=>{let m=De(0,300,o),d=l+Math.max(0,o-60)*De(0,140,o);return[$t(a+Math.min(o,90),ar(d)-or(d)*.36,m),d]},f=h(s.s),c=h(s.s+6);n(s,e.x+f[0],Math.sin(i.t*.8+s.seed)*.25,e.z+f[1],c[0]-f[0],c[1]-f[1],u),s.wake=u/21,f[1]>2700&&(s.t=F(14,24),s.s=0)}}}},Jv=(i,t)=>{let e=Math.hypot(i,t*1.3),n=De(1e3,720,Math.abs(i))*De(640,430,Math.abs(t)),s=i*.0062+xn(i*.0021,t*.0021)*4.5+t*.0017,r=s-Math.floor(s),a=(r<.74?De(0,1,r/.74):De(1,0,(r-.74)/.26))*(8+26*xn(i*.0012+3,t*.0012))*De(.25,.55,xn(i*8e-4,t*8e-4+9))*De(5200,2400,e),l=xn(i*42e-5+1.7,t*42e-5+2.2)*.7+xn(i*.0016,t*.0016)*.3,u=(De(.55,.585,l)*120+De(.63,.66,l)*90)*De(2e3,3e3,e)*(.85+.3*xn(i*.003,t*.003));return 12+(1-n)*(a+xn(i*7e-4,t*7e-4)*26-6)+u},Kr=[720,400],nh={id:12,name:"\u05D4\u05DE\u05D3\u05D1\u05E8",O:Vn,strip:[-430,60],from:[1250,-160,210],plan:[["hang",[3,4,4],[[-280,-185],[-180,-185],[-80,-185],[20,-185]]],["ctrl",[1,1,1],[[150,-175]]],["radar",[1,1,1],[[-560,-260]]],["silo",[4,4,4],[[300,-150],[360,-150],[300,-210],[360,-210]]],["pk_he",[3,3,4],[[-280,-90],[-215,-90],[-150,-90],[-85,-90]]],["pk_ju",[2,3,3],[[0,-90],[62,-90],[124,-90]]],["pk_fw",[3,4,5],[[-330,165],[-290,165],[-250,165],[-210,165],[-170,165]]],["bunk",[2,2,3],[[-560,270],[520,290],[640,-130]]],["tank",[5,6,8],Array.from({length:8},(i,t)=>[0,440+t*20]),{extra:!1,col:!0}],["pk_ju",[1,1,1],[[-500,60]],{run:!0}],["tent",[10,10,10],Array.from({length:10},(i,t)=>[60+t%5*34,230+Math.floor(t/5)*40])],["nest",[4,5,7],[[-60,150],[420,130],[-430,60],[460,-70],[230,150],[-400,-220],[-600,90]]]],skin:`vec3 sand=mix(vec3(.34,.215,.105),vec3(.50,.345,.185),n0*.55+n1*.3+n2*.15)*(.93+.14*n3); { float rp=sin(dot(w,vec2(.92,.38))*1.15+n2*7.+n1*9.); sand*=1.+.10*rp*smoothstep(420.,40.,d); } t=sand; float ro=smoothstep(.90,.76,n.y); vec3 rk=mix(vec3(.22,.12,.065),vec3(.42,.255,.145),ns(vec3(w3.x*.006,w3.y*.17,w3.z*.006)))*(.75+.45*n2); t=mix(t,rk,ro*smoothstep(30.,60.,w3.y)); t=mix(t,sand*.82,smoothstep(.5,.75,ns(vec3(w*.045,8.)))*.35);
    vec3 hard=mix(vec3(.30,.245,.175),vec3(.40,.335,.245),n2)*(.9+.16*n3); float ap=bx(p,vec2(-60.,-115.),vec2(300.,62.)+(n2-.5)*9.,6.); ap=max(ap,bx(p,vec2(-250.,150.),vec2(115.,34.)+(n2-.5)*9.,6.)); ap=max(ap,bx(p,vec2(-200.,0.),vec2(13.,60.),3.)); ap=max(ap,bx(p,vec2(120.,0.),vec2(13.,60.),3.)); ap=max(ap,bx(p,vec2(-250.,100.),vec2(11.,30.),3.)); t=mix(t,hard,ap*.9); float run=bx(p,vec2(0.,60.),vec2(560.,26.)+(n2-.5)*3.,3.); t=mix(t,mix(vec3(.17,.15,.125),vec3(.25,.22,.18),n2*.6+n3*.4)*(1.-.3*smoothstep(9.,2.,abs(abs(p.y-60.)-5.))*n1),run); float ln=smoothstep(1.1+fw,.5,abs(p.y-60.))*step(.45,fract(p.x/46.))*step(abs(p.x),520.); ln=max(ln,step(abs(abs(p.x)-530.),15.)*step(.5,fract((p.y-60.)/6.5))*step(abs(p.y-60.),23.)); t=mix(t,vec3(.70,.68,.60),ln*run*.65*(.5+.6*n3));
    float ov=length((p-vec2(0.,40.))/vec2(${Kr[0]}.,${Kr[1]}.)); float tr=smoothstep(.030,.012,abs(ov-1.)); t=mix(t,t*vec3(.74,.72,.70),tr*(.6+.6*n3)); float rd=bx(p,vec2(0.,205.),vec2(470.,7.)+(n3-.5)*3.,3.); t=mix(t,hard*.86,rd*.8); t*=1.-.45*smoothstep(52.,20.,length(p-vec2(330.,-180.))+(n2-.5)*22.);`,palms:ta(i=>{let t=Math.floor(i()*4),[e,n,s]=[[-800,330,90],[830,260,80],[-760,-380,100],[700,-420,90]][t],r=i()*6.28,a=Math.sqrt(i())*s,l=e+Math.cos(r)*a,u=n+Math.sin(r)*a;return[l,u,Math.floor(i()*60)+.6+i()*.39]}),words:{title:"\u05E9\u05D3\u05D4 \u05EA\u05E2\u05D5\u05E4\u05D4 \u05D1\u05DE\u05D3\u05D1\u05E8, 1942",go:"\u05E9\u05D3\u05D4 \u05EA\u05E2\u05D5\u05E4\u05D4 \u05D1\u05DE\u05D3\u05D1\u05E8. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D4\u05DB\u05D5\u05DC \u05DC\u05E4\u05E0\u05D9 \u05E9\u05D9\u05DE\u05E8\u05D9\u05D0\u05D5!",soft:"\u05D4\u05DE\u05D3\u05D1\u05E8 \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",all:"\u05DB\u05DC \u05D4\u05E9\u05D3\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!",half:"\u05D7\u05E6\u05D9 \u05D4\u05E9\u05D3\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!",up:"\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DE\u05E8\u05D9\u05D0\u05D9\u05DD!",won:"\u05D4\u05E9\u05D3\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3, \u05DC\u05D0 \u05E0\u05E9\u05D0\u05E8 \u05D0\u05E3 \u05DE\u05D8\u05D5\u05E1",say:"d_start",win:"d_win",sHalf:"x_half"},tanks:[],lorries:5,road:[-430,205,860],tone:(i,t,e)=>e>60?[150,108,78]:Math.abs(t-60)<26&&Math.abs(i)<560?[122,106,84]:[206,174,124],dust:[.58,.45,.29],make({C:{G:i,on:t,fx:e},O:n,h:s,pose:r,base:a}){let l=j(),u=j(),h=8;return{start(){let f=Di[12].T().cars.filter(c=>c.col);h=f.length,f.forEach((c,o)=>{c.i=o});for(let c of Di[12].T().cars)c.run&&(c.t=12)},move(f,c){if(f.col){let b=i.t*.0165-f.i*.052+1.2,v=Math.cos(b)*Kr[0],p=40+Math.sin(b)*Kr[1];r(f,n.x+v,s(n.x+v,n.z+p),n.z+p,-Math.sin(b)*Kr[0],Math.cos(b)*Kr[1],10),Math.random()<c*(ui?.9:1.8)&&e.puff(l.copy(f.p).addScaledVector(f.fw,-9).setY(f.p.y+1.5),u.set(1,2.2,0),4,F(13,20),F(2,3.4),{c:[.6,.47,.31],a:.34,drag:.5});return}if(!f.run)return;f.t-=c;let o=b=>s(n.x+b,n.z+60)+a.ju;if(f.t>0)return r(f,n.x-500,o(-500),n.z+60,1,0,0);f.go||(f.go=!0,f.sp=4,f.x=-500,f.up=0,Bs(t,"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05DE\u05DE\u05E8\u05D9\u05D0! \u05DC\u05E2\u05E6\u05D5\u05E8 \u05D0\u05D5\u05EA\u05D5","#ff9a7a","d_up")),f.sp=Math.min(96,f.sp+c*9),f.x+=f.sp*c,f.x>230&&(f.up+=c);let m=Math.min(f.up*f.up*3.2,26*f.up),d=f.up>0?Math.min(.26,f.up*.09):0;r(f,n.x+f.x,o(Math.min(f.x,600))+m*.62,n.z+60,1,0,f.sp,d),f.up===0&&Math.random()<c*5&&e.puff(l.copy(f.p).add(u.set(-12,0,F(-9,9))),u.set(-6,2,0),4,20,2.4,{c:[.6,.47,.31],a:.4,drag:.6}),f.x>4200&&(f.go=!1,f.t=9)}}}},Nf=1180,Df=1060,Jr=-70,Qr=-330,Qv=i=>1+.08*Math.sin(2*i+2)+.06*Math.sin(3*i+1.5)+.035*Math.sin(5*i)+.018*Math.sin(9*i+1),th=(i,t)=>Math.hypot(i/Nf,t/Df)/Qv(Math.atan2(t/Df,i/Nf)),jv=(i,t)=>{let e=th(i,t);if(e>1)return-12*De(1,1.07,e);let n=i-Jr,s=t-Qr,r=Math.hypot(n,s),a=Math.atan2(s,n),l=(xn(Math.cos(a)*5+9,Math.sin(a)*5+r*.0016)-.5)*De(90,260,r)*De(780,420,r)*78,u=455*De(745,-60,r)**1.25*1.12,h=92*De(122,36,r)+8*De(150,110,r)*xn(a*3,2);return De(1,.9,e)*10+De(.99,.82,e)*(xn(i*.011,t*.011)*7*De(420,300,t))+Math.max(0,u+l*De(0,60,u)-h)},ju=[[2.62,15,900],[-.42,13,1050],[-1.9,13,800],[1.22,12,560]],ns={id:13,name:"\u05D4\u05E8 \u05D4\u05D2\u05E2\u05E9",O:Vn,steep:!0,from:[1750,-170,260],orbit:[1640,1480,1450,1290],sub:!0,plan:[["hang",[2,2,2],[[-170,500],[-80,500]]],["hut",[3,3,4],[[-420,520],[-375,520],[-330,520],[-285,520]]],["ctrl",[1,1,1],[[20,510]]],["silo",[4,4,4],[[150,480],[208,480],[150,538],[208,538]]],["pk_fw",[3,3,4],[[-190,600],[-150,600],[-110,600],[-70,600]]],["bunk",[2,3,3],[[-640,380],[520,560],[60,800]]],["radar",[1,1,1],[[420,130]]],["brick",[1,1,1],[[330,520,Zn/2]]],["nest",[4,5,7],[[-30,690],[-520,560],[420,660],[660,330],[-240,690],[-760,120],[230,250]]],["trans",[1,1,1],[[90,1120,.1]]]],ships:[["land",1.3],["des",1.9],["barge",.9],["land",2.5],["des",4.6],["barge",5.6],["land",.3],["land",3.5]],nship:[5,6,8],skin:`vec2 q=p-vec2(${Jr}.,${Qr}.); float R=length(q), an=atan(q.y,q.x); vec3 ash=mix(vec3(.060,.056,.054),vec3(.155,.135,.12),n1*.5+n2*.5); ash=mix(ash,vec3(.23,.115,.07),smoothstep(.5,.8,ns(vec3(w*.006,w3.y*.02)))*smoothstep(90.,300.,w3.y)*.8); ash*=.8+.35*n3; vec3 gre=mix(vec3(.055,.10,.03),vec3(.13,.18,.06),n3*.5+n2*.5); float gr=smoothstep(.36,.56,n1*.55+n2*.25+n0*.2)*smoothstep(.72,.86,n.y)*smoothstep(190.,70.,w3.y+n1*60.); t=mix(ash,gre,gr*.92); t=mix(vec3(.075,.07,.066)*(.8+.5*n2),t,smoothstep(2.,8.,w3.y+n2*2.)); t=mix(t,mix(vec3(.23,.215,.19),vec3(.33,.31,.27),n2)*(.85+.25*n3),max(bx(p,vec2(-60.,560.),vec2(215.,76.)+(n2-.5)*10.,6.),bx(p,vec2(180.,508.),vec2(64.,64.)+(n2-.5)*10.,6.))*.9); float rd=bx(p,vec2(-60.,655.),vec2(500.,7.)+(n3-.5)*3.,3.); rd=max(rd,bx(p,vec2(60.,800.),vec2(7.,150.)+(n3-.5)*3.,3.)); t=mix(t,vec3(.20,.17,.14)*(.8+.4*n2),rd*.85);
    float lava=0., hot=0.; { ${ju.map(([i,t,e])=>`{ float da=mod(an-(${i.toFixed(2)})+.15*sin(R*.0085+1.)+.04*sin(R*.023)+3.14159,6.28318)-3.14159, x=abs(da)*R, wd=${t.toFixed(1)}+R*.030, k=smoothstep(wd*1.9,wd*.9,x+(n2-.5)*14.)*smoothstep(38.,70.,R)*smoothstep(${e}.,${e-60}.,R); lava=max(lava,k); hot=max(hot,k*smoothstep(wd*.95,0.,x+(n2-.5)*9.)); }`).join(" ")} float pool=smoothstep(66.,44.,R+(n2-.5)*14.); lava=max(lava,pool); hot=max(hot,pool); } t=mix(t,vec3(.022,.019,.018),lava*.95);`,glow:"if(lava>.01){ float s1=ns(vec3(vec2(an*R*.6,R)*vec2(.09,.055)-vec2(0.,uT*.16),uT*.05)), s2=ns(vec3(vec2(an*R*.6,R)*vec2(.26,.17)-vec2(0.,uT*.3),4.)); float cr=smoothstep(.34,.74,s1*.62+s2*.38+hot*.16-.05); c+=mix(vec3(1.5,.13,.01),vec3(7.,1.9,.18),cr*hot)*lava*(.10+1.15*cr)*(.25+hot); } c+=vec3(1.1,.20,.04)*smoothstep(150.,40.,R)*.35;",palms:ta(i=>{let t=(i()*2-1)*1100,e=(i()*2-1)*1e3,n=th(t,e),s=Math.atan2(e-Qr,t-Jr);if(n>.95||n<.55||!ns.open(t,e)||xn(t*.013+9,e*.013)<.4||ju.some(([a])=>Math.abs(Math.atan2(Math.sin(s-a),Math.cos(s-a)))<.16))return null;let r=ns.land(t,e);return r>90||Math.abs(ns.land(t+6,e)-r)+Math.abs(ns.land(t,e+6)-r)>6?null:[t,e,Math.floor(i()*60)+.6+i()*.39]}),words:{title:"\u05D0\u05D9 \u05D4\u05E8 \u05D4\u05D2\u05E2\u05E9, 1944",go:"\u05D1\u05E1\u05D9\u05E1 \u05E2\u05DC \u05D4\u05E8 \u05D2\u05E2\u05E9. \u05E8\u05E7\u05D8\u05D4 \u05DC\u05DC\u05D5\u05E2 \u05DE\u05E2\u05D9\u05E8\u05D4 \u05D0\u05D5\u05EA\u05D5!",soft:"\u05D4\u05E8 \u05D4\u05D2\u05E2\u05E9 \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",all:"\u05DB\u05DC \u05D4\u05D0\u05D9 \u05E0\u05D5\u05E7\u05D4!",half:"\u05D7\u05E6\u05D9 \u05D4\u05D0\u05D9 \u05E0\u05E7\u05D9!",won:"\u05D4\u05D1\u05E1\u05D9\u05E1 \u05D4\u05D5\u05E9\u05DE\u05D3, \u05D5\u05D4\u05D4\u05E8 \u05D4\u05EA\u05E4\u05E8\u05E5",say:"v_start",win:"v_win",sHalf:"x_half"},tanks:Array.from({length:6},(i,t)=>[-420+t*36,625+t%2*6]),lorries:4,road:[-500,655,860],tone:(i,t,e)=>{let n=Math.hypot(i-Jr,t-Qr);return e<0?[96,132,140]:n<60?[238,92,30]:e>120?[104,92,84]:[112,124,84]},deco:i=>i("pier",60,1010,0,0),make({C:{G:i,me:t,fx:e,on:n,shake:s,after:r},O:a,h:l}){let u=j(),h=j(),f=j(a.x+Jr,446,a.z+Qr),c=[],o=0,m=20,d=0,b=0,v=ju.filter(S=>S[2]>700).map(([S,,x])=>{for(let _=200;_<1400;_+=8){let M=Jr+Math.cos(S-.15*Math.sin(_*.0085+1)-.04*Math.sin(_*.023))*_,g=Qr+Math.sin(S-.15*Math.sin(_*.0085+1)-.04*Math.sin(_*.023))*_;if(th(M,g)>1)return j(a.x+M,1,a.z+g)}return null}).filter(Boolean),p=(S,x=F(5,7.5))=>{let _=u.copy(S).sub(f).divideScalar(x).clone();_.y+=.5*14*x,c.push({p:f.clone(),v:_,t:0,to:S.clone(),life:x})},y=S=>{d=S?13:5,m=F(26,40),e.boom(f,j(0,60,0),S?9:5),Dt.boom(u.copy(f).sub(t.p),2.2),i.shake=Math.max(i.shake,S?.8:.4),n.pulse(S?1:.5,300);for(let _=0;_<(ui?8:14);_++)r(_*.12,()=>e.puff(h.copy(f).add(u.set(F(-40,40),F(0,60),F(-40,40))),u.set(F(-45,45),F(90,210),F(-45,45)),60,F(190,320),F(9,14),{c:[.05,.043,.04],a:.85,hot:2.5,drag:.5,keep:1}));for(let _=0;_<(ui?14:26);_++)r(F(0,1.6),()=>e.puff(f,u.set(F(-55,55),F(70,190),F(-55,55)),F(16,34),6,F(1.6,3),{kind:3,c:[1,.36,.07],a:.9,drag:.35,up:-32}));let x=S?Di[13].T().cars.filter(_=>_.state==="fly"&&_.p.y<300).sort(()=>Math.random()-.5).slice(0,4):[];for(let _ of x)p(_.p);for(let _=0;_<(S?5:7);_++){let M=F(0,6.28),g=F(260,900),w=j(f.x+Math.cos(M)*g,0,f.z+Math.sin(M)*g);w.y=l(w.x,w.z),p(w)}};return{erupt:y,start(){c.length=0,m=16,d=0},hole(S){d>0||i.mode!=="fly"||Math.hypot(S.x-f.x,S.z-f.z)>150||S.y<250||(i.score+=1500,Bs(n,"\u05D4\u05D4\u05E8 \u05D4\u05EA\u05E4\u05E8\u05E5 \u05E2\u05DC \u05D4\u05D1\u05E1\u05D9\u05E1! +1500","#ffb45e","v_boom",2.4),y(!0))},wreck(){return i.left||r(1.5,()=>y(!0)),!1},live(S){if(d-=S,(m-=S)<0&&y(!1),(o-=S)<0&&(o=ui?.62:.38,e.puff(h.copy(f).add(u.set(F(-30,30),-20,F(-30,30))),u.set(F(3,9),F(20,32),F(-3,3)),46,F(150,230),F(11,15),{c:[.085,.078,.075],a:.62,hot:.7,drag:.09,keep:1})),(b-=S)<0){b=.5;let x=v[Math.floor(Math.random()*v.length)];x&&e.puff(h.copy(x).add(u.set(F(-16,16),0,F(-16,16))),u.set(3,F(9,15),0),12,F(50,80),F(4,6),{c:[.8,.82,.84],a:.45,drag:.3})}for(let x=c.length-1;x>=0;x--){let _=c[x];if(_.t+=S,_.v.y-=14*S,_.p.addScaledVector(_.v,S),e.glow(_.p,42,[1,.4,.09],1,.07),Math.random()<S*(ui?2:5)&&e.puff(_.p,h.copy(_.v).multiplyScalar(.1),9,F(22,36),F(2,3.4),{c:[.06,.05,.048],a:.7,hot:1.5,drag:.6}),_.t>_.life*.6&&_.p.y<l(_.p.x,_.p.z)+2){c.splice(x,1),l(_.p.x,_.p.z)<.6?Di[13].T().foam(_.p,2):(e.boom(_.p.setY(_.p.y+3),j(0,5,0),1.8),Di[13].T().R.hole?.(u.copy(_.p).setY(20),8)),Dt.boom(u.copy(_.p).sub(t.p),1),s(_.p,240);for(let g of Di[13].T().cars)g.state==="fly"&&Di[13].T().dist(g,_.p)<26&&Di[13].T().hurt(g,75,_.p)}}}}}},ci=60,Ni=i=>130*Math.sin(i*.0016)*De(150,900,Math.abs(i)),zf=i=>i>0?$t(236,400,De(60,620,i)):$t(246,560,De(-90,-700,i)),tx=(i,t)=>{let e=Math.abs(i-Ni(t)),n=e-zf(t),s=$t(300,780,De(90,560,Math.abs(t))),r=n<=0?0:De(0,s,n)*(230+250*Os(i*.0012+7,t*.0012+1))+De(500,3200,n)*560*Os(i*4e-4+2,t*4e-4,3)+De(40,300,n)*34*(Os(i*.006,t*.006,3)-.35);return(t<0?-14:6+xn(i*.03,t*.03)*.8-9*De(46,26,e+(xn(t*.01,3)-.5)*12))+Math.max(0,r)+De(2600,9e3,Math.abs(t))*60},jr=i=>-42*(1-(i/264)**2),Jn={id:14,name:"\u05D4\u05E1\u05DB\u05E8",O:Vn,steep:!0,from:[1350,-60,170],lake:ci,plan:[["dam",[1,1,1],[[0,-10,0,-2]]],["nest",[3,3,3],[[-165,jr(-165)-3,0,72],[165,jr(165)-3,0,72],[0,jr(0)-3,0,72]]],["brick",[1,1,1],[[-120,110]]],["shop",[1,1,1],[[130,130]]],["main",[1,1,1],[[190,250]]],["stack",[2,2,2],[[-185,110],[-185,160]]],["bridge",[1,1,2],[[Ni(380),380,0,4],[Ni(900),900,0,4]]],["silo",[4,4,4],[[-210,300],[-152,300],[-210,358],[-152,358]]],["hall",[1,1,1],[[180,520]]],["hut",[3,3,4],[[-190,480],[-145,480],[-100,480],[-235,480]]],["bunk",[2,2,3],[[-430,190],[450,330],[420,-230]]],["radar",[1,1,1],[[-520,-120]]],["barge",[1,2,2],[[-130,-420,.5,ci],[170,-640,-.6,ci]]],["land",[1,1,2],[[60,-300,1.2,ci],[-200,-760,.2,ci]]],["nest",[1,2,4],[[-60,250],[90,430],[-330,420],[300,640]]]],skin:`float cc=130.*sin(p.y*.0016)*smoothstep(150.,900.,abs(p.y)), wv=p.y>0.?mix(236.,400.,smoothstep(60.,620.,p.y)):560., e=abs(p.x-cc); vec3 gra=mix(vec3(.085,.135,.035),vec3(.17,.215,.075),n2*.5+n1*.5)*(.85+.3*n3); { vec2 fq=mat2(.94,.34,-.34,.94)*p/vec2(150.,92.); vec2 fi=floor(fq); float fh=h1(vec3(fi,3.)); vec2 fe=abs(fract(fq)-.5); vec3 fc=fh<.3?vec3(.33,.28,.12):fh<.55?vec3(.15,.20,.06):fh<.75?vec3(.24,.24,.10):vec3(.10,.155,.045); fc*=.9+.18*n3; float fl=smoothstep(.97,.995,n.y)*step(0.,p.y)*smoothstep(700.,900.,p.y); gra=mix(gra,fc*(1.-.5*smoothstep(.47,.495,max(fe.x,fe.y))),fl); } vec3 fo=mix(vec3(.035,.06,.022),vec3(.075,.11,.04),n2)*(.7+.6*n3); float fm=smoothstep(.97,.90,n.y+(n1-.5)*.10)*smoothstep(430.,330.,w3.y+n1*90.); t=mix(gra,fo,fm); vec3 rk=mix(vec3(.17,.16,.145),vec3(.36,.345,.315),ns(vec3(w3.x*.04,w3.y*.14,w3.z*.04)))*(.75+.45*n2); t=mix(t,rk,smoothstep(.76,.62,n.y+(n2-.5)*.12)); t=mix(t,vec3(.70,.73,.78),smoothstep(430.,520.,w3.y+(n1-.5)*120.)*smoothstep(.55,.72,n.y)); t=mix(t,mix(vec3(.25,.235,.205),vec3(.38,.36,.32),n2),smoothstep(4.8,2.5,w3.y)*step(0.,p.y)); if(p.y<30.) t=mix(t,mix(vec3(.26,.235,.20),vec3(.36,.33,.28),n2),smoothstep(${ci+7}.,${ci+2}.,w3.y+n2*3.));
    float rd=smoothstep(8.,6.,abs(p.x-cc-98.)+(n3-.5)*1.5)*step(70.,p.y); rd=max(rd,smoothstep(7.,5.,abs(p.y-380.)+(n3-.5))*step(e,330.)*step(70.,e)); rd=max(rd,bx(p,vec2(0.,230.),vec2(230.,5.),2.)*step(40.,e)); t=mix(t,mix(vec3(.32,.295,.25),vec3(.44,.41,.35),n2),rd*.85); float ap=max(bx(p,vec2(-140.,120.),vec2(75.,72.)+(n2-.5)*9.,5.),bx(p,vec2(160.,170.),vec2(72.,118.)+(n2-.5)*9.,5.)); ap=max(ap,bx(p,vec2(-181.,329.),vec2(58.,58.)+(n2-.5)*9.,5.)); t=mix(t,mix(vec3(.28,.27,.245),vec3(.38,.365,.33),n2)*(.85+.25*n3),ap*.9);`,trees:ta(i=>{let t=-1300+i()*3300,e=i()<.5?-1:1,n=60+Math.pow(i(),1.4)*620,s=Ni(t)+e*(zf(t)+n);if(!Jn.open(s,t)||xn(s*.01,t*.01)<.3)return null;let r=Jn.land(s,t);if(r<ci+9&&t<30||r>330||Math.abs(Jn.land(s+9,t)-r)>10)return null;let a=.8+i()*.4,l=i();return[s,t,5.5+i()*4,l<.7?[.19*a,.28*a,.15*a]:[.3*a,.37*a,.17*a]]}),words:{title:"\u05D4\u05E1\u05DB\u05E8 \u05D4\u05D2\u05D3\u05D5\u05DC, 1943",go:"\u05D4\u05E1\u05DB\u05E8 \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05E4\u05E8\u05D5\u05E5 \u05D0\u05D5\u05EA\u05D5, \u05D5\u05D4\u05DE\u05D9\u05DD \u05D9\u05E2\u05E9\u05D5 \u05D0\u05EA \u05D4\u05E9\u05D0\u05E8!",soft:"\u05D4\u05E1\u05DB\u05E8 \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",all:"\u05DB\u05DC \u05D4\u05E2\u05DE\u05E7 \u05E0\u05D5\u05E7\u05D4!",half:"\u05D7\u05E6\u05D9 \u05D4\u05E2\u05DE\u05E7 \u05E0\u05E7\u05D9!",won:"\u05D4\u05E1\u05DB\u05E8 \u05E0\u05E4\u05E8\u05E5, \u05D4\u05E2\u05DE\u05E7 \u05E0\u05E7\u05D9",say:"w_start",win:"w_win",sHalf:"x_half"},tanks:Array.from({length:7},(i,t)=>[Ni(560+t*34)+98,560+t*34]),lorries:0,tone:(i,t,e)=>t<0&&e<ci?[92,130,140]:Math.abs(i-Ni(t))<36&&t>0?[104,138,142]:e>60?[104,118,82]:[150,160,104],wet:i=>{let t=i.x-Vn.x,e=i.z-Vn.z;return e<jr(St(t,-262,262))+4?i.y<Jn.lake+4:Math.abs(t-Ni(e))<36&&Jn.h(i.x,i.z)<4},make({C:{G:i,me:t,fx:e,on:n,W:s,shake:r,after:a},O:l,pose:u,x:h}){let f=j(),c=j(),o={uF:{value:-400},uG:{value:0},uL:{value:ci},uH:{value:0}},m=-1,d=-400,b=0,v=(y,S,x,_,M)=>{let g=[],w=[];for(let T=0;T<=S;T++)for(let U=0;U<=y;U++)g.push(...x(U/y*2-1,T/S));for(let T=0;T<S;T++)for(let U=0;U<y;U++){let D=T*(y+1)+U,B=D+y+1;w.push(D,B,D+1,D+1,B,B+1)}let P=new Xe;return P.setAttribute("position",ts(3,g)),P.setIndex(w),h.add(new re(P,Ae("",_,M(Bu),{side:Ve,vdef:"uniform float uF,uG,uL,uH;",def:"uniform float uF,uG;",u:o,vend:rc("1.0006")})),-5)};v(20,40,(y,S)=>{let x=y*900,_=jr(St(x,-262,262))-1;return[l.x+x,0,l.z+$t(_,-5200,S**1.8)]},"vP=vec3(position.x,uL,position.z)-uO;",y=>y.replace("c=mix(deep,sky","deep=mix(vec3(.010,.060,.060),vec3(.020,.105,.090),n0); c=mix(deep,sky")),v(ui?22:40,ui?120:220,(y,S)=>{let x=-60+S**1.5*7e3;return[y*520+Ni(x),0,x]},`float v=position.z, u=position.x; float k=smoothstep(uF,uF-170.,v), y=.9+uH*k*(1.+.55*smoothstep(uF-230.,uF-70.,v)*uG)+k*uG*sin(v*.09+uT*3.+u*.05)*1.1; y=mix(y,mix(uL,y,smoothstep(-58.,70.,v)),uG*smoothstep(112.,66.,abs(u))*step(v,71.)); y=mix(-30.,y,max(step(1.,v),uG*step(abs(u),112.))); vP=vec3(${l.x}.+u,y,${l.z}.+v)-uO;`,y=>y.replace("c=mix(deep,sky",`float fv=w.y-${l.z}.-uF, br=smoothstep(30.,-120.,fv)*uG; deep=mix(mix(vec3(.02,.075,.07),vec3(.035,.12,.10),n0),vec3(.20,.155,.10)*(.7+.6*n1),br); F=mix(F,F*.35,br); c=mix(deep,sky`).replace(/c=air\(c,vP\);$/,`{ vec2 fw2=w*vec2(.10,.035)+vec2(0.,-t*1.9); float q1=ns(vec3(fw2,t*.4)), q2=ns(vec3(fw2*3.1+q1*2.,t*.9)); float fo=smoothstep(-330.,-20.,fv)*step(fv,40.)*(.45+.75*q2); fo=max(fo,smoothstep(260.,20.,w.y-${l.z}.)*smoothstep(170.,90.,abs(w.x-${l.x}.))*(.4+.8*q2)); fo=max(fo,smoothstep(.62,.80,q1*.6+q2*.4)*.65); c=mix(c,vec3(.98,1.,1.)*(.75+.35*q2),clamp(fo,0.,1.)*uG*br); } c=air(c,vP);`));let p=()=>Di[14].T();return{start(){m=-1,d=-400,Jn.lake=ci,o.uF.value=-400,o.uG.value=0,o.uL.value=ci,o.uH.value=0},wreck(y,S,x){if(y.k!=="dam")return y.p.y>60&&y.k==="nest"&&x.v.set(0,0,0),!1;m=0,x.own=!0,p().wrecks.push(x),i.slow=1.7,Bs(n,"\u05D4\u05E1\u05DB\u05E8 \u05E0\u05E4\u05E8\u05E5! \u05D4\u05E9\u05D9\u05D8\u05E4\u05D5\u05DF \u05D1\u05D3\u05E8\u05DA","#9fe0ff","w_break",3);for(let _=0;_<16;_++)a(_*.09,()=>{let M=j(l.x+F(-90,90),F(12,74),l.z+F(-30,6));e.boom(M,j(0,6,20),F(1.6,3)),_%3===0&&Dt.boom(f.copy(M).sub(t.p),1.7),e.chunk(M,j(F(-10,10),22,40),8,4.5,30)});for(let _ of p().cars)_.state==="fly"&&_.k==="nest"&&_.p.y>60&&Math.abs(_.p.x-l.x)<110&&a(.5,()=>p().kill(_));return!0},move(y){We[y.k].ship&&(y.p.y=Jn.lake+Math.sin(i.t*.7+y.seed)*.25,y.v2.set(0,0,0))},live(y){if(m<0)return;m+=y,d=-40+Math.max(0,m-.5)*82;let S=De(0,2.2,m);if(o.uG.value=S,o.uF.value=d,o.uH.value=$t(0,$t(19,10,De(8,60,m)),S),Jn.lake=o.uL.value=ci-26*De(1,45,m),d<5200){let x=f.set(l.x+Ni(d)+F(-230,230),9,l.z+d).clone();if(x.distanceTo(t.p)<3200)for(let _=0;_<(ui?1:2);_++)x.x=l.x+Ni(d)+F(-260,260),e.puff(x,j(F(-6,6),F(10,24),F(26,50)),9,F(24,42),F(1,1.9),{c:[.8,.82,.82],a:.75,drag:.8});r(f.set(l.x+Ni(d),10,l.z+d),330),(b-=y)<0&&(b=.55,Dt.boom(f.sub(t.p),.7))}Math.random()<y*9&&e.puff(f.set(l.x+F(-80,80),F(8,30),l.z+F(10,70)),j(F(-5,5),F(8,22),F(12,30)),14,F(40,70),F(1.6,3),{c:[.82,.85,.87],a:.6,drag:.5});for(let x of p().cars){if(x.state!=="fly"||We[x.k].ship)continue;let _=x.p.z-l.z;_>30&&_<d&&x.p.y<15&&p().kill(x)}},draw(y,S){for(let x of p().wrecks)x.k==="dam"&&h.put("dam_b",x.p,x.q,y,{soot:.12})}}}},ex=(i,t)=>{let e=De(900,640,Math.abs(i))*De(640,400,Math.abs(t)),n=Math.hypot(i,t);return 9+(1-e)*(xn(i*.0016+4,t*.0016)*46+xn(i*.0055,t*.0055)*9-12+De(3500,14e3,n)*330*Os(i*21e-5,t*21e-5+3,3))},oc=[[-250,-60],[-85,-130],[85,-60],[250,-130],[0,50]],lc={id:15,name:"\u05D4\u05D8\u05D9\u05DC\u05D9\u05DD",O:Vn,from:[1200,-150,210],plan:[["v2",[5,5,5],oc],["hall",[1,1,1],[[-430,60]]],["shop",[1,1,1],[[440,40]]],["still",[1,1,1],[[-270,180]]],["silo",[4,4,4],[[170,170],[228,170],[170,228],[228,228]]],["acid",[1,1,1],[[-180,190]]],["brick",[1,1,1],[[340,190]]],["hut",[3,3,4],[[-420,-190],[-370,-190],[-320,-190],[-470,-190]]],["bunk",[2,2,3],[[-560,250],[560,260],[470,-230]]],["radar",[1,1,1],[[620,-230]]],["nest",[4,5,7],[[-80,190],[60,-240],[400,250],[-520,-70],[330,-40],[-160,-250],[90,250]]]],skin:`float yardk=smoothstep(860.,780.,abs(p.x)+(n1-.5)*120.)*smoothstep(560.,480.,abs(p.y)+(n1-.5)*120.); vec3 gra=mix(vec3(.095,.14,.04),vec3(.205,.225,.085),n2*.4+n1*.6)*(.85+.3*n3); gra=mix(gra,vec3(.27,.23,.13),smoothstep(.55,.8,ns(vec3(w*.03,4.)))*.5); vec3 fc; { vec2 fq=mat2(.96,.28,-.28,.96)*p/vec2(260.,170.); vec2 fi=floor(fq); float fh=h1(vec3(fi,3.)); vec2 fe=abs(fract(fq)-.5); fc=fh<.25?vec3(.34,.29,.13):fh<.5?vec3(.14,.20,.06):fh<.7?vec3(.25,.26,.10):fh<.82?vec3(.24,.17,.11):vec3(.105,.16,.045); fc*=(.88+.2*n3)*(1.-.55*smoothstep(.478,.496,max(fe.x,fe.y))); } vec3 fo=mix(vec3(.033,.055,.02),vec3(.07,.10,.036),n2)*(.65+.7*n3); float fm=smoothstep(.47,.53,ns(vec3(w*.0013,7.))*.7+n1*.3+smoothstep(1500.,900.,length(p))*.25); t=mix(mix(fc,fo,fm),gra,yardk);
    vec3 con=mix(vec3(.30,.295,.27),vec3(.42,.41,.375),n2)*(.85+.25*n3); { vec2 q=abs(fract(p/9.)-.5); con*=1.-.22*smoothstep(.47,.5,max(q.x,q.y))*smoothstep(1.6,.3,fw); } float pad=0.,bu=0.,pl=0.; ${oc.map(([i,t])=>`{ float r=length(p-vec2(${i}.,${t}.)); pad=max(pad,smoothstep(31.,29.5,r)); bu=max(bu,smoothstep(24.,5.,r+(n2-.5)*9.)); pad=max(pad,bx(p,vec2(${i}.,${t>0?"78.":"-10."}),vec2(7.,${Math.abs(t>0?t-78:t+10)}.),1.5)); pl=max(pl,smoothstep(1.,.3,abs(r-27.))); }`).join(" ")} pad=max(pad,bx(p,vec2(0.,-10.),vec2(560.,8.),1.5)); pad=max(pad,bx(p,vec2(0.,105.),vec2(470.,8.),1.5)); pad=max(pad,bx(p,vec2(0.,45.),vec2(8.,62.),1.5)); pad=max(pad,bx(p,vec2(-440.,60.),vec2(62.,105.)+(n2-.5)*7.,4.)); pad=max(pad,bx(p,vec2(440.,40.),vec2(56.,80.)+(n2-.5)*7.,4.)); pad=max(pad,bx(p,vec2(199.,199.),vec2(58.,58.)+(n2-.5)*7.,4.)); pad=max(pad,bx(p,vec2(-226.,184.),vec2(76.,48.)+(n2-.5)*7.,4.)); t=mix(t,con,pad); t=mix(t,vec3(.68,.62,.40),pl*.6*(.5+.6*n3)); t*=1.-.72*bu; float rd=bx(p,vec2(0.,300.),vec2(900.,7.)+(n3-.5)*3.,3.); t=mix(t,vec3(.36,.32,.25)*(.8+.35*n2),rd*.85);`,trees:ta(i=>{let t=(i()*2-1)*2300,e=(i()*2-1)*1900;if(Math.abs(t)<800&&Math.abs(e)<480||xn(t*.0045+2,e*.0045)<.42||!lc.open(t,e))return null;let n=.8+i()*.4;return[t,e,5.5+i()*4.5,i()<.62?[.19*n,.27*n,.14*n]:[.31*n,.38*n,.17*n]]},20),words:{title:"\u05DE\u05E9\u05D2\u05E8\u05D9 \u05D4\u05D8\u05D9\u05DC\u05D9\u05DD, 1944",go:"\u05D4\u05D8\u05D9\u05DC\u05D9\u05DD \u05E2\u05D5\u05DE\u05D3\u05D9\u05DD \u05DC\u05D4\u05E9\u05EA\u05D2\u05E8. \u05DC\u05E4\u05D5\u05E6\u05E5 \u05D0\u05D5\u05EA\u05DD \u05E2\u05DC \u05D4\u05DE\u05E9\u05D2\u05E8!",soft:"\u05D4\u05DE\u05E9\u05D2\u05E8\u05D9\u05DD \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",all:"\u05DB\u05DC \u05D4\u05D0\u05EA\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3!",half:"\u05D7\u05E6\u05D9 \u05D4\u05D0\u05EA\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3!",won:"\u05D4\u05D0\u05EA\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3, \u05D0\u05E3 \u05D8\u05D9\u05DC \u05DC\u05D0 \u05D9\u05E4\u05D2\u05E2",say:"r_start",win:"r_win",sHalf:"x_half"},tanks:Array.from({length:8},(i,t)=>[-180+t*30,285+t%2*6]),lorries:5,road:[-430,300,860],tone:(i,t)=>Math.abs(i)<820&&Math.abs(t)<520?[158,164,108]:xn(i*.0045+2,t*.0045)<.42?[170,166,110]:[92,110,72],deco:i=>{for(let[t,e]of oc)i("pad",t,e)},make({C:{G:i,me:t,fx:e,on:n,shake:s},O:r,h:a,pose:l}){let u=j(),h=j(),f=null,c=9,o=0,m=()=>Di[15].T(),d=b=>{b.p.set(r.x+b.home[0],a(r.x+b.home[0],r.z+b.home[1])+.9,r.z+b.home[1]),b.q.identity(),b.qi.identity(),b.v2.set(0,0,0)};return{start(){f=null,c=8;let b=0;for(let v of m().cars)v.k==="v2"&&(v.home=oc[b++],v.v=0,v.fly=!1,d(v))},wreck(b){if(b===f){if(b.fly)return i.score+=3e3,Bs(n,"\u05D9\u05D9\u05E8\u05D5\u05D8! \u05D4\u05D8\u05D9\u05DC \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5 \u05D1\u05D0\u05D5\u05D5\u05D9\u05E8 +3000","#7dffb0","r_air"),f=null,c=7,!0;f=null,c=7}return!1},move(b,v){if(b!==f)return;b.t-=v;let p=Math.ceil(b.t);if(b.t>0){p!==o&&(p===20||p===10||p<=5)&&(o=p,p===20?Bs(n,"\u05D8\u05D9\u05DC \u05DE\u05EA\u05DB\u05D5\u05E0\u05DF \u05DC\u05E9\u05D9\u05D2\u05D5\u05E8!","#ffb45e","r_ready"):p===10?n.shout("\u05E9\u05D9\u05D2\u05D5\u05E8 \u05D1\u05E2\u05D5\u05D3 10 \u05E9\u05E0\u05D9\u05D5\u05EA!",1.5,"#ff9a7a"):(n.shout(String(p),.8,"#ff9a7a"),Dt.beep(700,.1,.12))),Math.random()<v*5&&e.puff(u.copy(b.p).add(h.set(F(-4,4),F(1,9),F(-4,4))),h.set(F(2,7),1,F(-3,3)),3,F(10,17),F(1.2,2.2),{c:[.82,.84,.87],a:.5,drag:.6});return}if(!b.fly){b.fly=!0,b.v=0,b.noshade=!0,n.shout("\u05E9\u05D5\u05D2\u05E8! \u05D0\u05E4\u05E9\u05E8 \u05E2\u05D5\u05D3 \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05D5\u05EA\u05D5",2,"#ff9a7a"),Dt.rocket(),Dt.boom(u.copy(b.p).sub(t.p),1.8),s(b.p,700);for(let S=0;S<14;S++){let x=S/14*6.28;e.puff(u.copy(b.p).setY(b.p.y+3),h.set(Math.cos(x)*46,5,Math.sin(x)*46),10,F(38,58),F(3,5),{c:[.72,.69,.64],a:.75,drag:1.3})}}b.v+=v*(7+b.v*.09),b.p.y+=b.v*v;let y=b.p.y-10;b.p.z-=v*b.v*Math.min(.22,y*2e-4),b.v2.set(0,b.v,0),e.glow(u.copy(b.p).add(h.set(0,-3,0)),62,[1,.62,.25],1,.07),e.puff(u,h.set(F(-4,4),-30,F(-4,4)),5,13,.32,{kind:1,a:1,drag:.4}),Math.random()<v*(ui?9:16)&&e.puff(u.copy(b.p).add(h.set(0,-12,0)),h.set(F(-6,6),-12,F(-6,6)),7,F(26,44),F(4,7),{c:[.78,.77,.75],a:.7,drag:.6}),b.p.y>2300&&(b.fly=b.noshade=!1,b.v=0,d(b),f=null,c=12,Bs(n,"\u05D4\u05D8\u05D9\u05DC \u05D1\u05E8\u05D7, \u05D4\u05D1\u05D0 \u05DB\u05D1\u05E8 \u05E2\u05DC \u05D4\u05DE\u05E9\u05D2\u05E8","#ffb45e"))},live(b,v){if(f||!v||(c-=b)>0)return;let p=m().cars.filter(y=>y.k==="v2"&&y.state==="fly");p.length&&(f=p.sort((y,S)=>S.p.distanceTo(t.p)-y.p.distanceTo(t.p))[Math.floor(F(0,Math.min(2,p.length)))],f.t=20.4,o=0)}}}};for(let[i,t,e]of[[_s,Kv],[nh,Jv],[ns,jv],[Jn,tx],[lc,ex]])i.land=Ff(t,i.plan),i.open=kf(i.plan),i.ground=(n,s)=>Of(n,s,i),i.h=(n,s)=>Math.max(i.sub?0:-1e9,i.land(n-Vn.x,s-Vn.z)),i.chart=null;Jn.h=(i,t)=>{let e=i-Vn.x,n=t-Vn.z,s=Jn.land(e,n);return n<jr(St(e,-262,262))+2?Math.max(s,Jn.lake):s};Object.assign(_s,eh(_s.land,2900,"mix(vec3(.006,.032,.045),vec3(.012,.060,.068),n0)","vec3(.045,.13,.125)",".45"));Object.assign(ns,eh(ns.land,1700,"mix(vec3(.008,.055,.095),vec3(.012,.10,.13),n0)*1.2","vec3(.05,.27,.25)"));for(let i of[_s,nh,ns,Jn,lc])i.chart=Bf(i,i.tone,i===_s?1250:i===ns?1700:950);var Hf={},Ui=[Yu,_s,nh,ns,Jn,lc,...Lf({level:Ff,clearOf:kf,terrain:Of,shore:eh,drawn:Bf,fromList:ta,tell:Bs,peaks:Os,nz:xn,sm:De,LAND:Hf})],ea=Object.fromEntries(Ui.map(i=>[i.id,i])),hi=i=>i===5||i>10,Di=Object.assign(Hf,Object.fromEntries(Ui.map(i=>[i.id,{T:()=>i.T}])));var vn=j(0,1,0),na=Math.PI/180,ih=2250,lr=18370,cc=j(12442,0,13517).normalize(),en=cc.clone(),Fi=j(),cr=new ye,Vf=830,ur=i=>{en.copy(i),Fi.crossVectors(en,vn).normalize(),cr.setFromAxisAngle(vn,Math.atan2(-en.x,-en.z))};ur(cc);var ia=[{name:"\u05E7\u05DC",duel:[4,2],n:6,more:6,waves:4,pair:1,aim:3.4,hurt:.55,lives:4,help:5,need:[44,12],slow:66,cars:"LFBTPBBFPTBPBT",rail:15,ships:11,sea:10,tough:.75},{name:"\u05E8\u05D2\u05D9\u05DC",duel:[5,2],n:8,more:8,waves:4,pair:2,aim:2.5,hurt:.9,lives:3,help:4,need:[58,16],slow:72,cars:"LFBTPBFPBTBPBFBTP",rail:17,ships:15,sea:12,tough:1},{name:"\u05E7\u05E9\u05D4",duel:[6,3],n:9,more:9,waves:5,pair:2,aim:2.1,hurt:1,lives:3,help:2.8,need:[76,21],slow:77,cars:"LFBTPBFPBTPFBBTPFBTB",rail:20,ships:20,sea:14,tough:1.25}],nx=[[0,0,0],[-68,-6,58],[68,10,64],[-140,20,125],[140,-10,118],[-205,14,190],[205,2,184],[-72,40,180],[72,-26,188]];function Gf(i,t,e,n){let s=j(),r=j(),a=j(),l=j(),u=new ye,h=new ye,f=new Me,c={p:j(),q:cr.clone(),v:130,vel:j(),roll:0,pit:0,yaw:0,thr:.75,pull:1,bank:0},o={mission:1,mode:"menu",kind:"p51",level:1,t:0,hull:100,heat:0,jam:0,rockets:6,lives:3,kills:0,down:0,left:0,togo:lr,foes:[],score:0,shots:0,hits:0,mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,calm:0},m=!1,d=0,b=0,v=!1,p=0,y=0,S=0,x=[],_=[],M=[],g=[],w=[],P=0,T=0,U=0,D=0,B=0,q=j(),K=[],ut,A,O=0,V=0,G=null,it=()=>o.mission>1,wt=()=>ia[o.free||o.soft?0:o.level],Bt=()=>be[o.kind],lt=(E,st)=>K.push([E,st]),R=(E,st)=>st.set(0,0,-1).applyQuaternion(E),z=()=>{x=[],_=[],o.stopped=!1,g=[],w.length=0,K=[],e.clear(),G=null,o.tips=null,o.slow=0,o.run=0,o.lastKill=-99,o.lever=0,o.tanks=0,o.duel=0,d=0,v=!1,Bi.start(),Object.assign(o,{falling:0,rest:4,foes:[],mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,heat:0,jam:0})},I=(E=1e3)=>{let st=it()&&o.mode!=="menu";if(st)o.free||ur(bt.dir(s)),q.copy((bt.nearest(c.p)?.f||bt.head).p),ln()?c.p.copy(q.copy(bt.core||(bt===kt?ks:bt.head.p))).setY(i.h(q.x,q.z)).addScaledVector(en,-(bt.from?.[0]||900)).addScaledVector(Fi,bt.from?.[1]||-330).addScaledVector(vn,bt.from?.[2]||210):c.p.copy(q).addScaledVector(en,-760).addScaledVector(Fi,-430).addScaledVector(vn,175);else{let Et=E<=1e3;c.p.copy(q).addScaledVector(en,Et?-470:-E).addScaledVector(vn,Et?-62:95)}c.q.copy(cr),!st&&E<=1e3&&c.q.multiply(u.setFromAxisAngle(s.set(1,0,0),.1)),st&&(f.lookAt(c.p,s.copy(q).add(j(0,30,0)),vn),c.q.setFromRotationMatrix(f)),c.v=150,c.roll=c.pit=c.yaw=0,o.hull=Bt().hull,o.rockets=Bt().rockets,o.heat=0,o.calm=3,G&&(e.drop(G),G=null)},C=E=>{let st=E>2&&E<7?"ju":"he",Et=nx[E];return{k:st,big:!0,slot:Et,p:j(),v:j(),q:cr.clone(),qi:new ye,hp:{body:120,e0:27,e1:27,w0:62,w1:62},dead:[!1,!1],burn:[0,0],soot:0,flash:0,broken:0,seed:F(0,9),gun:F(1,4),trails:[null,null],state:"fly"}},k=(E,st)=>({k:E,big:!1,p:j().copy(c.p).setY(Math.max(c.p.y,i.h(c.p.x,c.p.z)+260)).addScaledVector(en,1500+st*120).addScaledVector(Fi,(st?1:-1)*190).addScaledVector(vn,130),v:en.clone().multiplyScalar(-1),sp:150,q:new ye().setFromAxisAngle(vn,Math.atan2(en.x,en.z)),qi:new ye,hp:{body:be[E].hp,wing:20},dead:[!1],burn:[0],soot:0,flash:0,broken:0,seed:F(0,9),gun:0,trails:[null],state:"come",st:0,side:st?1:-1,bank:0}),J=()=>{if(z(),o.free=o.mission===9,o.soft=hi(o.mission)&&!!o.fun,Ce(),ce.R?.show(it()&&!Cn()),ln()&&bt.show(!0),o.free)return Q();if(it())return X();ur(cc),bt.hide(),D=0,B=6,ut=A=!1,V=0,q.copy(gs).addScaledVector(en,-lr).setY(ih),Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,togo:lr,lives:wt().lives,won:!1,planes:1}),o.foes=Array.from({length:wt().n},(E,st)=>C(st)),o.left=o.all=wt().n+wt().more,y=wt().more,S=3.2,I(),Tt(),ht.n=0,lt(1.2,()=>{Dt.say("start",!0),n.shout("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05EA \u05DB\u05D5\u05DC\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D2\u05E9\u05E8!",3.6)})},X=()=>{D=0,B=24,Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:wt().lives,won:!1,planes:1}),o.foes=[...bt.start()],o.left=o.all=o.foes.filter(E=>!E.extra).length,I(),o.calm=5,Tt(),ht.n=0,lt(1.2,()=>{if(ln()){Dt.say(bt===kt?"p_start":bt.words?bt.words.say:"s_start",!0),n.shout(bt===kt?"\u05D4\u05DE\u05E4\u05E2\u05DC \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05EA \u05DB\u05D5\u05DC\u05D5!":bt.words?o.soft?bt.words.soft:bt.words.go:"\u05D4\u05E6\u05D9 \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05D8\u05D1\u05D9\u05E2 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D7\u05D5\u05E3!",3.6);return}Dt.say("t_start",!0),n.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05D5\u05EA\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05EA\u05D7\u05E0\u05D4!",3.6),Dt.whistle?.(s.copy(bt.head.p).sub(c.p))})},$=j(),Y=0,pt=0,Q=()=>{B=14,D=0,Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:0,won:!1,planes:1,togo:0,left:0,all:0}),bt.start(),ur(bt.dir(s)),o.foes=[...bt.cars],I(),$n.start(),Y=5,pt=0,Tt(),ht.n=0,lt(1.2,()=>{Dt.say("f_start",!0),n.shout("\u05D4\u05DB\u05D5\u05DC \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",3.6,"#7dffb0"),Dt.whistle?.(s.copy(bt.head.p).sub(c.p))})},tt=E=>E.state!=="gone"&&E.state!=="fall",dt=(E,st)=>{bt.update(E,st),$n.update(E,st);let Et=bt.cars.some(rt=>rt.state==="fly"),te=bt.head;(!Et||o.togo<=5||te.state==="gone"&&o.t-bt.halt>50&&te.p.distanceTo(c.p)>1500)&&(pt+=E)>(Et?.1:14)&&(pt=0,o.foes=o.foes.filter(rt=>!bt.cars.includes(rt)),o.foes.push(...bt.start(!1)),Dt.whistle?.(s.copy(bt.head.p).sub(c.p)),n.shout("\u05E8\u05DB\u05D1\u05EA \u05D7\u05D3\u05E9\u05D4 \u05D9\u05E6\u05D0\u05D4 \u05DC\u05D3\u05E8\u05DA",1.8,"#ffd45e"));let ge=o.foes.filter(rt=>rt.big&&!rt.car&&tt(rt));if(ge.length){if(q.addScaledVector(en,62*E),q.distanceTo(c.p)>6500)for(let rt of ge)rt.state="gone",rt.trails.forEach(oe=>e.drop(oe));Y=22}else if((Y-=E)<0&&st){m&&(s.copy(R(c.q,r)).setY(0),s.lengthSq()>.05&&ur(s.normalize().clone())),q.copy(c.p).addScaledVector(en,m?1e3:1500).addScaledVector(Fi,F(-200,200)).setY(i.h(c.p.x,c.p.z)+(bt.steep?640:m?380:520)),m=!1;for(let rt of[0,1,2]){let oe=C(rt);o.foes.push(oe),W(oe,.01)}n.shout("\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DE\u05E2\u05DC\u05D9\u05DA!",1.6,"#ffd45e")}if(!o.foes.filter(rt=>!rt.big&&!rt.car&&tt(rt)).length&&st&&(B-=E)<0){for(let rt=0;rt<2;rt++)o.foes.push(k(rt?"bf":"fw",rt));B=16,n.shout("\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1! \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E8\u05D3\u05D5\u05E3 \u05D0\u05D7\u05E8\u05D9\u05D4\u05DD",1.8,"#ff9a7a")}o.foes=o.foes.filter(rt=>rt.state!=="gone"||bt.cars.includes(rt))},ft=()=>bt.steep,Ct=()=>{z(),o.free=o.soft=!1,ce.R?.show(!1),bt.hide(),bt=ce,$n.hide(),ur(cc),q.copy(gs).addScaledVector(en,-lr).setY(ih),o.mode="menu",I(1500)},Lt=()=>{let E=["kill1","kill2","kill3"][V++%3];Dt.say(E)},Ht=(E,st)=>{if(!(E.state==="fall"||E.state==="gone")){if(E.how=st,o.down+=E.big?1:0,o.kills++,o.run=o.t-(o.lastKill??-99)<11?(o.run||1)+1:1,o.lastKill=o.t,o.score+=(E.big?1e3:600)*o.run,Dt.down(),o.left===1&&E.big&&!o.free?o.slow=1.5:E.p.distanceTo(c.p)<420&&st!=="fall"&&(o.slow=Math.max(o.slow||0,.5)),o.free?(n.shout(E.big?"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC!":"\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.8,"#ffd45e"),E.big?Lt():Dt.say("fighter")):E.big?(o.left--,n.shout(o.left?`\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC! \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.left}`:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5!",2.2,"#ffd45e"),o.left===1?Dt.say("last",!0):o.left&&(st==="wing"?Dt.say("wing"):Lt())):(n.shout("\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.6,"#ffd45e"),Dt.say("fighter")),o.run>1&&(o.left||o.free)&&lt(.75,()=>n.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][o.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.3,"#ff8a4a")),n.pulse(.7,120),st==="blow"){e.boom(E.p,E.v2||E.v,E.big?3.3:1.6),Dt.boom(s.copy(E.p).sub(c.p),E.big?1.5:1),Ot(E.p,E.big?260:140);for(let Et of[1,2])g.push(Nt(E,Et,E.big?40:28));if(E.state="gone",E.big)for(let Et of o.foes)Et!==E&&Et.big&&Et.state==="fly"&&Et.p.distanceTo(E.p)<62&&Z(Et,"body",16,Et.p);E.trails.forEach(Et=>e.drop(Et));return}if(E.state="fall",E.ft=0,E.big)for(let Et=0,te=2+Math.floor(F(0,3));Et<te;Et++)lt(.7+Et*.55+F(0,.4),()=>{E.state==="fall"&&e.jump(l.set(0,-1.5,1).applyQuaternion(E.q).add(E.p),E.vel)});if(E.spin=j(F(-.25,-.12),F(-.2,.2),F(.3,.9)*(Math.random()<.5?-1:1)),st==="wing"){let Et=E.broken===1?1:2;g.push(Nt(E,Et,9)),E.spin.z=(Et===1?1:-1)*F(2.2,3.4),E.spin.x=-.35,e.boom(a.set((Et===1?-1:1)*be[E.k].span*.45,0,be[E.k].eng[0][2]+2).applyQuaternion(E.q).add(E.p),E.v2||E.v,.75),Dt.boom(s.copy(E.p).sub(c.p),.9)}E.vel=(E.v2||E.v).clone(),E.trails[0]||(E.trails[0]=e.trail({w0:E.big?2.4:1.1,w1:E.big?26:13,life:13,a:.85}))}},Nt=(E,st,Et)=>({k:E.k,p:E.p.clone(),q:E.q.clone(),v:(E.v2||E.v).clone().multiplyScalar(.75).add(j((st===1?-1:1)*Et,F(4,12),0).applyQuaternion(E.q)),a:j().randomDirection(),w:F(2,5),only:st,t:9}),Ot=(E,st)=>{let Et=St(1-E.distanceTo(c.p)/st);o.shake=Math.max(o.shake,Et),o.flash=Math.max(o.flash,Et*1.4),Et>.1&&n.pulse(Et,200)},Z=(E,st,Et,te)=>{if(E.car)return(E.ground?$n:bt).hurt(E,Et,te);if(E.flash=.5,E.state==="fall"){E.extra=(E.extra||0)+Et,E.extra>(E.big?22:8)&&E.ft>.5&&(e.boom(E.p,E.vel,E.big?1.8:1),Dt.boom(s.copy(E.p).sub(c.p),1.2),Ot(E.p,200),o.score+=200,E.trails.forEach(Pt=>e.drop(Pt)),E.state="gone");return}let ge=Et/wt().need[E.big?0:1];if(E.wound=(E.wound||0)+ge,E.last=st,E.big){let Pt=st==="e1"||st==="w1"?1:st==="e0"||st==="w0"||Math.random()<.5?0:1;st[0]==="e"&&(E.eng=(E.eng||0)+ge),!E.trails[Pt]&&E.wound>.22&&!E.trails[1-Pt]&&(E.trails[Pt]=e.trail({w0:1.2,w1:13,life:7,a:.55,c:[.3,.3,.3]})),!E.burn[0]&&!E.burn[1]&&(E.eng>.22||E.wound>.55)&&(E.dead[Pt]=!0,E.burn[Pt]=.01,E.soot=1,o.score+=150,e.boom(a.set(...be[E.k].eng[Pt]).applyQuaternion(E.q).add(E.p),E.v2,.42),Dt.boom(s.copy(E.p).sub(c.p),.55),e.drop(E.trails[Pt]),E.trails[Pt]=e.trail({w0:1.8,w1:20,life:10,a:.85}))}else!E.trails[0]&&E.wound>.3&&(E.trails[0]=e.trail({w0:.5,w1:6,life:5,a:.6,c:[.2,.2,.2]}),E.soot=.5);E.wound>=1&&de(E)},de=E=>{let st=E.last||"body";st[0]==="w"||Math.random()<.2?(E.broken=st==="w0"?1:st==="w1"?2:Math.random()<.5?1:2,Ht(E,"wing")):Ht(E,st==="body"&&Math.random()<.65?"blow":"fall")},Re=(E,st,Et,te)=>{s.copy(st).sub(E.p);let ge=be[E.k].span+4+te;r.copy(Et).sub(st);let Pt=r.length(),rt=St(-s.dot(r)/(Pt*Pt));if(a.copy(s).addScaledVector(r,rt).lengthSq()>ge*ge)return null;s.applyQuaternion(E.qi),r.applyQuaternion(E.qi);let oe=null,ee=2;for(let Ne of be[E.k].hits){let we=0,me=1;for(let Je=0;Je<3;Je++){let Qe=s.getComponent(Je)-Ne[Je],N=r.getComponent(Je),nt=Ne[Je+3]+te;if(Math.abs(N)<1e-6){Math.abs(Qe)>nt&&(we=9);continue}let yt=(-nt-Qe)/N,ct=(nt-Qe)/N;yt>ct&&([yt,ct]=[ct,yt]),we=Math.max(we,yt),me=Math.min(me,ct)}we<=me&&we<ee&&!(Ne[6]==="w0"&&E.broken===1)&&!(Ne[6]==="w1"&&E.broken===2)&&(ee=we,oe=Ne[6])}return oe&&[oe,ee]},Pe=(E,st,Et="")=>{o.free||o.soft||o.calm>0||o.mode!=="fly"||o.falling||o.immune||(o.hull-=E*wt().hurt,(o.by??={})[Et]=(o.by[Et]||0)+E*wt().hurt,o.hurt=1,o.from=st,o.shake=Math.max(o.shake,.28),Dt.clang(.6+E*.1),n.pulse(.8,70),Math.random()<.35&&n.hole(),o.hull<Bt().hull*.35&&!o.warned?(o.warned=!0,Dt.say("smoke",!0),n.shout("\u05D4\u05DE\u05D8\u05D5\u05E1 \u05E2\u05E9\u05DF! \u05DC\u05D4\u05EA\u05E8\u05D7\u05E7 \u05E8\u05D2\u05E2",2,"#ff9a7a")):o.hull<Bt().hull*.8&&!o.told&&(o.told=!0,Dt.say(it()?"t_hurt":"hurt")),o.hull<=0&&Zt())},Zt=()=>{o.falling=.01,Dt.say("down",!0),n.shout("\u05E0\u05E4\u05D2\u05E2\u05EA!",2,"#ff8a6a"),e.boom(s.copy(c.p).addScaledVector(R(c.q,r),9).add(j(0,-2,0)),c.vel,.6),Dt.boom(j(0,-2,-9),1.2),o.shake=1},cn=()=>{if(o.falling=0,o.lives--,o.warned=o.told=!1,n.whole(),o.lives<=0){ae(!1,"\u05D0\u05D6\u05DC\u05D5 \u05D4\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD"),o.dark=1,I(1800);return}I(850),o.dark=1,o.calm=5,Dt.say("again",!0),n.shout(`\u05DE\u05D8\u05D5\u05E1 \u05D7\u05D3\u05E9. \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.lives}`,2.4)},ae=(E,st="")=>{if(o.mode==="end"||o.closing)return;o.closing=!0,o.won=E,o.why=st;let Et=()=>{o.closing=!1,o.mode="end",E&&(o.score+=Math.round(o.togo/1e3)*250+o.lives*500);let te="air-best-"+(["","","t","p","s","i"][o.mission]??"i"+o.mission)+(o.soft?"f":o.level);o.stars=E?[!0,o.lives>=wt().lives,o.top>=3]:[!1,!1,!1];{let ge="air-star-"+o.mission+(o.soft?"f":o.level),Pt=o.stars.filter(Boolean).length;Pt>+(localStorage.getItem(ge)||0)&&localStorage.setItem(ge,Pt)}o.best=+(localStorage.getItem(te)||0),o.record=o.score>o.best,o.record&&localStorage.setItem(te,o.best=o.score),n.end()};E?(Dt.say(bt.words?.win||["","win","t_win","p_win","s_win"][o.mission],!0),lt(5,Et)):lt(st?1.2:7,Et)},pe=()=>{o.bombed=!0,Dt.say("lose",!0),n.shout("\u05D4\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8",3,"#ff9a7a");let E=o.left;for(let st=0;st<4+E*3;st++)lt(2.2+st*.28+F(0,.2),()=>{let Et=gs.clone().add(j(F(-190,190),0,F(-190,190)));Et.y=i.h(Et.x,Et.z)+6,e.boom(Et,j(),3.4),Dt.boom(s.copy(Et).sub(c.p),1.6),st%3===0&&w.push({p:Et,t:50,n:0,k:2.4})});ae(!1)},W=(E,st)=>{let Et=E.slot,te=o.t*.5+E.seed;r.copy(q).addScaledVector(Fi,Et[0]+Math.sin(te*.9)*2.5).addScaledVector(vn,Et[1]+Math.sin(te*1.3)*2).addScaledVector(en,-Et[2]),E.v2===void 0&&(E.p.copy(r),E.v2=j(),E.lag=0);let ge=(E.burn[0]>0)+(E.burn[1]>0);if(E.lag+=ge*st*5,r.addScaledVector(en,-E.lag).addScaledVector(vn,-E.lag*.5),E.v2.copy(r).sub(E.p).divideScalar(Math.max(st,.001)).clampLength(0,130),E.p.copy(r),u.setFromAxisAngle(s.set(0,0,1),Math.sin(te*.7)*.035+(E.burn[0]>0?.13:0)-(E.burn[1]>0?.13:0)),E.q.copy(cr).multiply(u),E.qi.copy(E.q).invert(),E.trails.forEach((rt,oe)=>{rt&&!E.burn[oe]&&e.lay(rt,a.set(...be[E.k].eng[oe]).applyQuaternion(E.q).add(E.p))}),E.burn.forEach((rt,oe)=>{if(!rt||E.state!=="fly")return;E.burn[oe]+=st;let ee=be[E.k].eng[oe];a.set(...ee).applyQuaternion(E.q).add(E.p),ot(a,E.v2,4.4,st),ot(r.copy(a).addScaledVector(E.v2,-.06),E.v2,5.6,st),e.lay(E.trails[oe],a),E.wound+=st*.06,E.wound>=1&&E.state==="fly"&&(E.last=oe?"w1":"w0",de(E))}),E.state!=="fly"||o.mode!=="fly"||o.falling)return;let Pt=E.p.distanceTo(c.p);if(E.gun-=st,E.flash>0&&(E.gun=Math.max(E.gun,2.2),E.burst=0),E.gun<0&&Pt<430&&(E.burst||o.guns<(o.level>1?2:1)&&o.rest<0)){o.guns++,E.burst=E.burst||Math.round(F(5,9)),E.gun=.1,--E.burst<=0&&(E.burst=0,E.gun=F(4,8),o.rest=[2.6,1.7,.9][o.level]);let rt=c.p.y>E.p.y,oe=be[E.k].guns[rt?0:1];a.set(...oe).applyQuaternion(E.q).add(E.p),L(a,E.v2,720,wt().aim*1.7,.4)}},L=(E,st,Et,te,ge,Pt="gunner")=>{let rt=E.distanceTo(c.p),oe=rt/Et;r.copy(c.p).addScaledVector(c.vel,oe).addScaledVector(st,-oe).sub(E).normalize();let ee=te*na*$t(1,.62,St(o.t/200));r.add(l.randomDirection().multiplyScalar(ee*Math.sqrt(Math.random()))).normalize(),x.push({p:E.clone(),o:E.clone(),v:r.clone().multiplyScalar(Et).add(st),t:1.15,foe:!0,dmg:ge,by:Pt}),e.glow(E,2.2,[1,.75,.4],.7,.05)},ot=(E,st,Et,te)=>{Math.random()<te*34&&e.puff(E,s.copy(st).multiplyScalar(.82),Et*.9,Et*2.6,F(.22,.4),{kind:1,a:1,drag:.3})},at=j(),Mt=j(),zt=j(),Ut=(E,st)=>{E.st+=st;let Et=Mt.copy(c.p).sub(E.p),te=Et.length(),ge=R(c.q,zt),Pt=at,rt=150,oe=.95,ee=-Et.dot(ge)/Math.max(te,1);if(E.state==="come"){Pt.copy(Et).addScaledVector(c.vel,te/700*.4).addScaledVector(vn,te<420?26:0).addScaledVector(Fi,te<420?E.side*24:0).normalize(),rt=135;let me=E.v.dot(Et)/te;if(E.gun-=st,te<720&&te>110&&me>.985&&E.gun<0&&o.mode==="fly"&&!o.falling){E.gun=.075;for(let Je of[-1,1])L(r.set(Je*1.8,0,-3).applyQuaternion(E.q).add(E.p).clone(),s.copy(E.v).multiplyScalar(E.sp),780,wt().aim*1.05,1.1,"fighter")}(te<120||ee<0||E.st>16)&&(E.state="over",E.st=0,te<220&&Dt.pass(s.copy(E.p).sub(c.p)))}else if(E.state==="over"){Pt.copy(c.p).addScaledVector(ge,380).addScaledVector(r.set(1,0,0).applyQuaternion(c.q),E.side*90).addScaledVector(vn,25).sub(E.p);let me=Pt.length();Pt.divideScalar(me),rt=c.v+St(me*.2,20,95),oe=2.3,ee>.86&&te>190&&E.st>1.5&&(E.state="tease",E.st=0),E.st>3&&ee<-.2&&!o.six&&(o.six=1,Dt.say("six"))}else if(E.state==="tease"){let me=E.st*1.15+E.seed;Pt.copy(ge).setY(St(ge.y,-.35,.35)),Pt.addScaledVector(r.set(1,0,0).applyQuaternion(c.q).setY(0),Math.sin(me)*(.34+o.level*.08)).addScaledVector(vn,Math.sin(me*.73)*.26),r.copy(c.p).addScaledVector(ge,175).sub(E.p),Pt.addScaledVector(r,.0022).normalize(),rt=c.v+St((175-te)*.3,-28,60),oe=1.05,E.st>11+E.seed*.5&&(E.state="away",E.st=0)}else E.state==="roll"?(Pt.set(1,E.st<1.6?0:.22,0).normalize(),rt=105,E.st>5.5&&(E.state=te>400?"come":"over",E.st=0)):(Pt.copy(en).lerp(ge,.5).addScaledVector(vn,.34).addScaledVector(Fi,E.side*.3).normalize(),rt=c.v+85,oe=1.1,(te>1e3||E.st>11)&&(E.state="come",E.st=0));E.p.y-(bt.steep?Math.max(i.h(E.p.x,E.p.z),i.h(E.p.x+E.v.x*330,E.p.z+E.v.z*330)):i.h(E.p.x,E.p.z))<(it()?120:350)&&E.state!=="roll"&&(Pt.y=Math.max(Pt.y,bt.steep?.8:.35),Pt.normalize()),E.sp+=St(rt-E.sp,-45*st,60*st);let we=E.v.angleTo(Pt);if(we>1e-4){r.crossVectors(E.v,Pt),r.lengthSq()<1e-8&&r.copy(vn),r.normalize();let me=Math.min(we,oe*st);E.v.applyAxisAngle(r,me).normalize();let Je=r.dot(vn);E.bank=$t(E.bank,St(Je*Math.min(we*3,1.3)*1.15,-1.35,1.35),tn(st,3.4))}E.p.addScaledVector(E.v,E.sp*st),E.v2=(E.v2||j()).copy(E.v).multiplyScalar(E.sp),f.lookAt(j(),E.v,vn),u.setFromRotationMatrix(f).multiply(h.setFromAxisAngle(s.set(0,0,1),E.bank)),E.q.slerp(u,tn(st,9)),E.qi.copy(E.q).invert(),E.trails[0]&&e.lay(E.trails[0],a.set(...be[E.k].eng[0]).applyQuaternion(E.q).add(E.p))},ht={p:j(),v:j(0,0,-1),v2:j(),q:cr.clone(),sp:130,bank:0,st:0,to:null,gun:0,got:0,n:0,k:"p51"},Tt=()=>{ht.k=o.kind==="p51"?"spit":"p51",ht.p.copy(c.p).addScaledVector(en,60).addScaledVector(Fi,46),ht.v.copy(en),ht.q.copy(cr),ht.sp=c.v,ht.to=null,ht.st=0},It=E=>{let st=ht,Et=R(c.q,zt);if(st.st+=E,st.to&&(st.to.state==="gone"||st.to.state==="fall"||st.st>13)&&(st.to=null,st.st=0),!st.to&&st.st>(st.n?15:9)&&o.mode==="fly"&&!o.closing){let ee=o.foes.filter(we=>!(o.free&&we.car)&&we.state!=="fall"&&we.state!=="gone"&&(!we.big||o.left>2||o.free)&&we!==o.mark),Ne=ee.filter(we=>!we.big);st.to=Ne[0]||ee[Math.floor(Math.random()*ee.length)]||null,st.st=0,st.n++,st.to&&n.shout(st.to.car?"\u05DE\u05E1\u05E4\u05E8 2 \u05EA\u05D5\u05E7\u05E3 \u05D0\u05D9\u05EA\u05DA!":st.to.big?"\u05DE\u05E1\u05E4\u05E8 2 \u05EA\u05D5\u05E7\u05E3 \u05DE\u05E4\u05E6\u05D9\u05E5!":"\u05DE\u05E1\u05E4\u05E8 2 \u05E2\u05DC \u05DE\u05D8\u05D5\u05E1 \u05D4\u05E7\u05E8\u05D1!",1.6,"#a9dcff")}let te,ge=1.15;if(st.to){let ee=st.to,Ne=ee.p.distanceTo(st.p);at.copy(ee.p).addScaledVector(ee.v2||ee.v,Ne/830).sub(st.p),ee.big&&Ne<190&&at.addScaledVector(vn,100),at.normalize(),te=St((ee.v2||en).length()+(Ne-150)*.3,80,190),Ne<520&&Ne>90&&st.v.dot(at)>.992&&(st.gun-=E)<0&&(st.gun=.07,st.side=-(st.side||1),x.push({p:r.set(st.side*2.2,-.4,-2).applyQuaternion(st.q).add(st.p).clone(),o:j(),v:at.clone().add(l.randomDirection().multiplyScalar(.012)).normalize().multiplyScalar(830).add(st.v2),t:1.1,n:st.n,mate:!0}),st.n+=2)}else{Mt.copy(c.p).addScaledVector(c.vel,.9).addScaledVector(Et,34).addScaledVector(r.set(1,0,0).applyQuaternion(c.q).setY(0).normalize(),48).addScaledVector(vn,5),at.copy(Mt).sub(st.p);let ee=at.length(),Ne=at.dot(Et);at.addScaledVector(Et,130).normalize(),te=St(c.v+Ne*.35-c.v*.3,60,230),ge=1.6+St(ee/300),ee>2600&&Tt()}st.p.y-(bt.steep?Math.max(i.h(st.p.x,st.p.z),i.h(st.p.x+st.v.x*330,st.p.z+st.v.z*330)):i.h(st.p.x,st.p.z))<(it()?95:260)&&(at.y=Math.max(at.y,bt.steep?.8:.3),at.normalize()),s.copy(st.p).sub(c.p);let rt=s.length();rt<24&&at.addScaledVector(s.divideScalar(rt||1),1.2).normalize(),st.sp+=St(te-st.sp,-40*E,45*E);let oe=st.v.angleTo(at);oe>1e-4&&(r.crossVectors(st.v,at),r.lengthSq()>1e-9&&(r.normalize(),st.v.applyAxisAngle(r,Math.min(oe,ge*E)).normalize(),st.bank=$t(st.bank,St(r.dot(vn)*Math.min(oe*3,1.2),-1.2,1.2),tn(E,2.6)))),st.p.addScaledVector(st.v,st.sp*E),st.v2.copy(st.v).multiplyScalar(st.sp),f.lookAt(s.set(0,0,0),st.v,vn),u.setFromRotationMatrix(f).multiply(h.setFromAxisAngle(s.set(0,0,1),st.bank)),st.q.slerp(u,tn(E,7))},Jt=(E,st)=>{if(E.ft+=st,E.vel.y-=9.8*st*(E.how==="wing"?1:.72),E.vel.multiplyScalar(Math.exp(-st*.045)),E.p.addScaledVector(E.vel,st),u.setFromAxisAngle(s.set(0,0,1),E.spin.z*st),E.q.multiply(u),f.lookAt(j(),E.vel,vn),h.setFromRotationMatrix(f),E.how!=="wing")E.q.slerp(h,st*.35);else{r.copy(E.vel).normalize();let Pt=R(E.q,s);h.setFromUnitVectors(Pt,r),E.q.premultiply(u.identity().slerp(h,st*.6))}E.qi.copy(E.q).invert(),E.soot=1;let Et=E.big?4:1.7,te=be[E.k].eng[E.broken===2&&be[E.k].eng[1]?1:0];a.set(...te).applyQuaternion(E.q).add(E.p),ot(a,E.vel,Et,st),ot(a,E.vel,Et,st),e.lay(E.trails[0],a),E.trails[1]&&e.lay(E.trails[1],r.set(...be[E.k].eng[1]||te).applyQuaternion(E.q).add(E.p));let ge=i.h(E.p.x,E.p.z);(E.p.y<ge+3||E.ft>45)&&(E.p.y=ge+4,e.boom(E.p,j(),E.big?3:1.8),Dt.boom(s.copy(E.p).sub(c.p),1.2),w.push({p:E.p.clone(),t:45,n:0,k:E.big?2:1.2}),E.trails.forEach(Pt=>e.drop(Pt)),E.state="gone")},H=()=>{let E=null,st=9,Et=R(c.q,a).clone();o.mark=null;for(let te of o.foes){if(te.state==="fall"||te.state==="gone")continue;let ge=be[te.k],Pt=te.big?[[...ge.mid],...(ge.eng||[]).filter((rt,oe)=>!te.dead[oe])]:[ge.mid];for(let rt of Pt){let oe=l.set(...rt).applyQuaternion(te.q).add(te.p),ee=oe.distanceTo(c.p);if(ee>1300)continue;let Ne=ee/Vf;r.copy(oe).addScaledVector(te.v2||te.v,Ne).addScaledVector(c.vel,-Ne).sub(c.p);let we=r.clone().normalize(),me=we.angleTo(Et),Je=me/na+ee*.0012+(rt===Pt[0]&&te.big?.25:0);me<14*na&&Je<st+8&&(!E||Je<E.s)&&(E={f:te,r:ee,an:me,s:Je,dir:we,at:r.clone(),p:oe.clone()})}}return E?(o.mark=E.f,o.lead=E):o.lead=null,E},xt=(E,st)=>{let Et=H(),te=o.jam>0;if(o.firing=st.fire&&!te&&!o.falling,o.heat=o.free||o.soft?0:St(o.heat+(o.firing?E/7.5:-E/3.2)),o.heat>=1&&(o.jam=1.6,n.shout("\u05D4\u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \u05D4\u05EA\u05D7\u05DE\u05DE\u05D5",1.2,"#ffb08a")),o.jam-=E,P-=E,o.firing){for(o.flash=Math.max(o.flash,.16+Math.random()*.16),o.shake=Math.max(o.shake,.1);P<0;){P+=1/24,T=(T+1)%4;let ge=Bt().guns[[0,3,1,2][T]],Pt=s.set(...ge).applyQuaternion(c.q).add(c.p).clone(),rt=R(c.q,r).clone(),oe=rt;if(Et&&Et.r<1100){let me=wt().help*na;oe=Et.an<=me?Et.dir.clone():rt.clone().lerp(Et.dir,me/Et.an*.9).normalize(),Et.an>me*2.6&&(oe=rt)}let ee=Et&&oe!==rt?Et.r:420,we=c.p.clone().addScaledVector(oe,ee).sub(Pt).normalize().add(l.randomDirection().multiplyScalar(.0022)).normalize().multiplyScalar(Vf).add(c.vel);x.push({p:Pt,o:Pt.clone(),v:we,t:1.25,n:o.shots++,k:o.heavy>0?tc.hit:1}),o.kick=1,T%2&&Dt.knock(),e.glow(Pt.clone().addScaledVector(rt,1.2),F(.4,.85),[1,.6,.22],.8,.035),Rt(Pt,rt)}n.pulse(.45,24)}else P=Math.max(P,0);if(Dt.guns(o.firing),U-=E,st.rocket&&U<0&&o.rockets>0&&!o.falling){U=o.free||o.soft||o.heavy>0?.24:it()?.3:.55,o.heavy>0||o.rockets--,o.rocketed=!0;let ge=o.wing=-(o.wing||1),Pt=s.set(ge*3,-1.3,-1.5).applyQuaternion(c.q).add(c.p).clone();_.push({p:Pt,v:c.vel.clone().addScaledVector(R(c.q,r),30),t:0,tr:e.trail({w0:.5,w1:5,life:4,a:.6,c:[.7,.7,.68],gap:10}),aim:Et&&Et.r<1200&&Et.an<9*na?Et.f:null}),Dt.rocket(),Math.random()<.3&&Dt.say("rockets"),n.pulse(1,160),o.shake=Math.max(o.shake,.3)}o.rockets<Bt().rockets&&(o.load=(o.load||0)+E)>(it()?4:14)&&(o.load=0,o.rockets++),(o.free||o.soft)&&(o.rockets=Bt().rockets)},Rt=(E,st)=>{let Et=e.L[e.L.length-1];Et&&Et.v.copy(c.vel)},Vt=(E,st)=>{let Et=Bt(),te=s.set(1,0,0).applyQuaternion(c.q),ge=te.y,Pt=r.set(0,1,0).applyQuaternion(c.q),rt=R(c.q,a),oe=Math.sqrt(1-Math.min(1,rt.y*rt.y));c.bank=Math.atan2(-ge,Pt.y);let ee,Ne=st.y*Et.turn,we=0;st.free?(ee=st.x*Et.roll,we=Math.sin(c.bank)*.28*oe):(ee=St((st.x*1.25-c.bank)*3,-Et.roll,Et.roll)*zs(oe),we=Math.sin(c.bank)*.62*Et.turn*oe*St(Math.abs(st.x)*1.5+.15),!st.aimed&&Math.abs(st.y)<.06&&oe>.3&&!(it()&&rt.y<0&&(o.lead||o.t<9)&&c.p.y-i.h(c.p.x,c.p.z)>90)&&(Ne=-Math.asin(St(rt.y,-1,1))*.32)),o.falling&&(ee=Math.sin(o.falling*3)*.5,Ne=-.22,we=.05);let me=c.p.y-i.h(c.p.x,c.p.z);if(o.alt=me,it()&&!o.falling){let ct=Kt=>c.p.y+c.vel.y*Kt-i.h(c.p.x+c.vel.x*Kt,c.p.z+c.vel.z*Kt),mt=ft()?Math.min(ct(.8),ct(1.6),ct(2.5)):ct(1.15),Xt=ft()?.78:.22,se=St((52-Math.min(mt,me))/34);se>0&&rt.y<Xt&&(Ne=Math.max(Ne,se*1.5*St((Xt-rt.y)*4))),me<13&&(c.p.y+=13-me,rt.y<0&&(c.pit=Math.max(c.pit,1)),o.shake=Math.max(o.shake,.4),Pe(E*14,null,"land"))}else if(me<420&&!o.falling){let ct=St((420-me)/260),mt=-rt.y;mt>-.2&&(Ne=Math.max(Ne,ct*(1.1*St(mt*3+.5)))),me<45&&(c.p.y+=45-me,Pe(E*30,null,"land")),(!o.low||o.t-o.low>5)&&me<300&&(o.low=o.t,n.shout("\u05DC\u05DE\u05E9\u05D5\u05DA \u05DC\u05DE\u05E2\u05DC\u05D4!",1.2,"#ff9a7a"))}o.spin=(o.spin??-9)-E,o.spin>0?(ee=o.spinWay*6.283/.95,Ne*=.3,o.immune=!0):o.immune=!1;let Je=tn(E,6.5);c.roll+=(ee-c.roll)*Je,c.pit+=(Ne-c.pit)*Je,c.yaw+=((st.yaw||0)*.35-c.yaw)*Je,u.setFromAxisAngle(s.set(0,0,1),-c.roll*E),c.q.multiply(u),u.setFromAxisAngle(s.set(1,0,0),c.pit*E),c.q.multiply(u),u.setFromAxisAngle(s.set(0,1,0),-c.yaw*E),c.q.multiply(u),u.setFromAxisAngle(vn,-we*E),c.q.premultiply(u).normalize();let Qe=Et.max*.8,N=o.lead;{let ct=1e9,mt=wt().slow;for(let Xt of o.foes)Xt.big&&Xt.state==="fly"&&!(o.free&&Xt.car)&&(ct=Math.min(ct,Xt.p.distanceTo(c.p)));ct<1500&&(Qe=Math.min(Qe,mt+14+St((ct-180)/1300)*75)),N&&N.r<900&&N.an<16*na&&!o.falling&&(Qe=St((N.f.v2||c.vel).length()+(N.r-(N.f.big?190:150))*(N.f.big?.11:.2),56,Et.max))}if(o.free)(!N||N.f.car)&&(Qe=N&&N.r<1e3?St(60+(N.r-220)*.06,60,105):105);else if(it()&&!o.falling){let ct=ce.nearest(c.p);ct&&(Qe=s.copy(ct.f.p).sub(c.p).dot(R(c.q,r))/ct.r>.3?St(82+(ct.r-250)*.075,82,Et.max*.82):112)}let nt=o.lever||0;nt>0&&(Qe=$t(Qe,Et.max*1.08,nt)),nt<0&&(Qe=$t(Qe,50,-nt)),st.thr?o.lever=St(nt+st.thr*E*1.1,-1,1):Math.abs(nt)<.12&&(o.lever=0),o.mode!=="fly"&&(Qe=125),c.thr=$t(c.thr,St((Qe-48)/(Et.max-48)+(Qe-c.v)*.02),tn(E,3)),c.v+=St((Qe-c.v)*.9,-38,28)*E-9.8*rt.y*.55*E,c.v=St(c.v,48,Et.max*1.3),c.vel.copy(R(c.q,a)).multiplyScalar(c.v),c.p.addScaledVector(c.vel,E);let yt=Math.hypot(c.pit,we)*c.v/9.8+1;c.pull=$t(c.pull,yt,tn(E,5))},Wt=(E,st,Et)=>{for(let te=0;te<st;te++)e.puff(E,j(F(-13,13)*Et,F(9,34)*Et,F(-13,13)*Et),2*Et,F(8,15)*Et,F(1.4,3),{c:[.17,.125,.085],a:.75,drag:1.4})},bt=ff({G:o,me:c,fx:e,on:n,W:i,L:wt,shake:Ot,after:lt,shoot:(...E)=>L(...E),fires:w,finish:(...E)=>ae(...E)}),ce=bt,kt=yf({G:o,me:c,fx:e,on:n,W:i,L:wt,shake:Ot,after:lt,shoot:(...E)=>L(...E),fires:w,finish:(...E)=>ae(...E)}),Se=_f({G:o,me:c,fx:e,on:n,W:i,L:wt,shake:Ot,after:lt,shoot:(...E)=>L(...E),fires:w,finish:(...E)=>ae(...E)}),le=Object.fromEntries(Ui.map(E=>[E.id,Rf({G:o,me:c,fx:e,on:n,W:i,L:wt,craft:t,shake:Ot,after:lt,shoot:(...st)=>L(...st),fires:w,finish:(...st)=>ae(...st)},E)])),jt=le[5],Ce=()=>{bt.hide(),bt=o.mission===3?kt:o.mission===4?Se:hi(o.mission)?le[o.mission]:ce},ln=()=>bt!==ce,Cn=E=>(bt===Se||bt.words&&(!E||bt.wet(E)))&&o.mode!=="menu",$n=vf({G:o,me:c,fx:e,on:n,W:i,shake:Ot,after:lt,dirt:Wt,shoot:(...E)=>L(...E),fires:w}),_i=E=>{if(v)return!1;let st=o.foes.filter(Et=>!Et.big&&tt(Et)).length;if(o.duel>0||(o.duel=1,d=0,b=wt().duel[0],o.gap=1.4,n.shout("\u05E7\u05E8\u05D1 \u05D0\u05D5\u05D5\u05D9\u05E8! \u05D4\u05DD \u05D1\u05D0\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA",2.4,"#ff9a7a"),Dt.say("duel",!0)),d+=E,b<=0&&!st||d>80)return o.duel=0,v=!0,S=2.6,!1;if(b>0&&st<wt().duel[1]&&(o.gap-=E)<0){let Et=k(b%2?"fw":"bf",b%2);s.copy(R(c.q,r)).setY(0),s.lengthSq()<.05&&s.copy(en),s.normalize(),Et.p.copy(c.p).addScaledVector(s,1250).addScaledVector(r.set(-s.z,0,s.x),Et.side*170).addScaledVector(vn,90),Et.v.copy(s).negate(),o.foes.push(Et),b--,o.gap=1.6}return!0},Bi=Mf({G:o,me:c,on:n,after:lt,call:E=>{for(let st of o.foes)!st.car&&st.big===(E===2)&&tt(st)&&st.p.distanceTo(c.p)>1900&&(st.state="gone",st.trails.forEach(Et=>e.drop(Et)));E===1?(B=0,o.soft&&(D=0)):(Y=0,m=!o.foes.some(st=>st.big&&!st.car&&tt(st)))}}),zs=E=>St((E-.15)/.4),fr={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1};Ct();let Xn=E=>{let st=o.foes.filter(Et=>!Et.big&&Et.state!=="gone"&&Et.state!=="fall").length;if(o.mode==="fly"&&!o.closing&&!st&&!(o.duel>0)&&D<Math.min(it()?3:9,wt().waves-(it()?1:0))&&!(y&&o.left<=y)&&(B-=E)<0&&o.left>1){let Et=D++%2?"bf":"fw";for(let te=0;te<wt().pair;te++){let ge=k(Et,te);bt.strip?.(ge,te),o.foes.push(ge)}B=it()?26:12,Dt.say(bt.strip?"i_up":"bandits",!0),n.shout(bt.strip?bt.words.up:"\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DC\u05E4\u05E0\u05D9\u05DD!",1.8,"#ff9a7a")}};return{get T(){return bt},train:ce,works:kt,ships:Se,island:jt,lands:le,Fd:$n,L:wt,G:o,me:c,start:J,menu:Ct,lead:q,H:en,SIDE:Fi,BRIDGE:gs,get shots(){return x},kill:Ht,hurt:Z,ouch:Pe,finish:ae,spin(E){return o.mode!=="fly"||o.falling||o.spin>-1.2?!1:(o.spin=.95,o.spinWay=E,!0)},update(E,st){o.t+=E,e.begin();for(let Pt=K.length-1;Pt>=0;Pt--)if((K[Pt][0]-=E)<=0){let rt=K.splice(Pt,1)[0][1];rt()}Bi.count();let Et=o.mode==="fly"&&!o.falling;Et||(st={...fr}),o.mode==="menu"&&(q.addScaledVector(en,0),(c.p.distanceTo(gs)<5e3||c.p.z>2e3)&&c.p.copy(q).addScaledVector(en,-1500),st.x=Math.sin(o.t*.16)*.12),Vt(E,st),o.calm-=E,o.shake=Math.max(0,o.shake-E*2.4),o.bite=Math.max(0,(o.bite||0)-E*7),o.kick=Math.max(0,(o.kick||0)-E*16),o.rough=0;for(let Pt of o.foes)if(Pt.state==="fly"||Pt.state==="tease"){s.copy(Pt.p).sub(c.p);let rt=s.length(),oe=s.dot(R(c.q,r))/rt,ee=Pt.big?210:100;rt<ee&&oe>.93&&(o.rough=Math.max(o.rough,(1-rt/ee)*(Pt.big?1:.6)))}if(o.hurt=Math.max(0,o.hurt-E*1.6),o.flash=Math.max(0,o.flash-E*7),o.dark=Math.max(0,o.dark-E*.9),o.falling&&(o.falling+=E,o.dark=St((o.falling-1.7)/.8),o.falling>2.7&&cn()),o.free&&o.mode!=="menu")dt(E,Et);else if(it()&&o.mode!=="menu")ur(bt.dir(s)),bt.update(E,Et),q.copy(bt.head.p),Xn(E);else if(o.mode==="fly"||o.mode==="end"){if(o.duel>0||q.addScaledVector(en,wt().slow*E),!o.closing&&o.mode==="fly"){if(o.togo=Math.max(0,lr-q.distanceTo(s.copy(gs).addScaledVector(en,-lr).setY(ih))),o.togo<lr/2&&!ut&&(ut=!0,Dt.say("half",!0),n.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D2\u05E9\u05E8",1.8)),o.togo<3600&&!A&&(A=!0,Dt.say("near",!0),n.shout("\u05D4\u05DD \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D2\u05E9\u05E8!",2.2,"#ff9a7a")),A&&Math.random()<E*3&&o.togo<3600&&e.flak(s.copy(q).addScaledVector(en,F(60,300)).addScaledVector(Fi,F(-200,200)).addScaledVector(vn,F(-90,60)).clone()),y&&!o.falling&&!o.foes.some(Pt=>Pt.big&&Pt.state==="fly")&&!_i(E)&&(S-=E)<0){let Pt=s.copy(c.p).sub(q).dot(en);q.addScaledVector(en,Math.max(0,Pt+1050)),o.foes=o.foes.filter(rt=>!rt.big||rt.state==="fall");for(let rt=0;rt<y;rt++){let oe=C(rt);o.foes.push(oe),W(oe,.01)}y=0,n.shout("\u05E2\u05D5\u05D3 \u05DE\u05D1\u05E0\u05D4 \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA!",2.4,"#ffd45e"),Dt.say("bandits",!0)}o.left>0&&o.togo<300?pe():o.left<=0&&ae(!0)}Xn(E)}if(o.mode!=="menu"&&It(E),Et&&!o.closing){for(let Pt of o.foes)if(Pt.big&&!Pt.car&&Pt.state==="fly"){s.copy(c.p).sub(Pt.p).applyQuaternion(Pt.qi);let rt=Math.abs(s.z),oe=Math.hypot(Math.max(0,Math.abs(s.x)-18),s.y);Pt.passT=(Pt.passT||0)-E,rt<13&&oe<20&&c.v>wt().slow+22&&Pt.passT<0&&(Pt.passT=12,o.score+=300,o.slow=Math.max(o.slow||0,.45),o.shake=Math.max(o.shake,.35),Dt.pass(r.copy(Pt.p).sub(c.p)),n.pulse(.8,180),n.shout("\u05DE\u05E2\u05D1\u05E8 \u05E6\u05DE\u05D5\u05D3! +300",1.2,"#7dffb0"))}}o.guns=0,o.rest=(o.rest??0)-E;for(let Pt of o.foes)Pt.burst&&o.guns++;for(let Pt of o.foes)if(Pt.flash=Math.max(0,Pt.flash-E*5),Pt.state!=="gone"&&(Pt.car||(Pt.state==="fall"?Jt(Pt,E):Pt.big?W(Pt,E):Ut(Pt,E)),Et&&Pt.state!=="gone"&&Pt.p.distanceToSquared(c.p)<(Pt.site?(be[Pt.k].span+20)**2:900))){let rt=Re(Pt,s.copy(c.p).clone(),r.copy(c.p).addScaledVector(c.vel,E).clone(),1.6);rt&&o.calm<0&&(Pe(34/wt().hurt,Pt.p,"ram"),o.mode==="fly"&&(o.calm=1.2),Z(Pt,rt[0],24,c.p),e.spark(s.copy(c.p).addScaledVector(R(c.q,r),5).clone(),c.vel,8),c.pit+=.5)}o.foes.length>14&&!o.free&&(o.foes=o.foes.filter(Pt=>Pt.state!=="gone"||Pt.big)),o.mode==="fly"?xt(E,st):(o.firing=!1,o.lead=o.mark=null,Dt.guns(!1)),O-=E;for(let Pt=x.length-1;Pt>=0;Pt--){let rt=x[Pt];rt.t-=E,rt.o.copy(rt.p),rt.p.addScaledVector(rt.v,E);let oe=rt.t<0;if(rt.foe){s.copy(rt.p).sub(rt.o);let ee=s.length(),Ne=St(r.copy(c.p).sub(rt.o).dot(s)/(ee*ee)),we=r.copy(rt.o).addScaledVector(s,Ne).distanceTo(c.p);we<2.3&&Et?(Pe(rt.dmg*F(2.2,4),rt.o.clone().addScaledVector(rt.v,-1),rt.by),e.spark(s.copy(c.p).addScaledVector(R(c.q,r),3).add(j(F(-2,2),-.7,0).applyQuaternion(c.q)).clone(),c.vel,3),oe=!0):we<9&&!rt.near&&(rt.near=!0,o.spin>0&&Et&&!o.free&&Bi.dodge(),Math.random()<.5&&Dt.whizz(r.sub(c.p)))}else for(let ee of o.foes){if(ee.state==="gone")continue;let Ne=Re(ee,rt.o,rt.p,ee.big?1.1:1.9);if(Ne&&rt.mate){e.spark(l.copy(rt.p).clone(),ee.v2||ee.vel||ee.v,1),(!ee.big||o.left>1||o.free)&&Z(ee,Ne[0],ee.big?.5:.9,rt.p),oe=!0;break}if(Ne){let we=l.copy(rt.o).lerp(rt.p,Math.min(1,Ne[1])).clone();e.spark(we,ee.v2||ee.vel||ee.v,2),o.bite=1,O<0&&(O=.075,Dt.bite(),Dt.hit(s.copy(we).sub(c.p))),Math.random()<.16&&e.chunk(we,ee.v2||ee.vel||ee.v,1,.5,12),o.hits++,o.score+=5,rt.k>1&&p<0&&(p=.13,e.boom(we,(ee.v2||ee.vel||ee.v).clone(),.24)),Z(ee,Ne[0],rt.k||1,we),oe=!0;break}}if(oe){x.splice(Pt,1);continue}if(it()&&!rt.foe&&rt.p.y<i.h(rt.p.x,rt.p.z)){rt.p.y=i.h(rt.p.x,rt.p.z)+.5,rt.n%2?e.puff(rt.p,j(F(-2,2),F(5,11),F(-2,2)),.5,F(2.5,4.5),F(.5,.9),{c:Cn(rt.p)?[.75,.8,.84]:[.24,.19,.13],a:.6,drag:1.5}):e.glow(rt.p,1.6,[1,.7,.35],.7,.05),x.splice(Pt,1);continue}(rt.foe||rt.n%2===0)&&e.tracer(rt.p,rt.v,rt.foe?.026:.022,rt.foe?[.55,1,.45]:rt.k>1?[1,.7,.26]:[1,.42,.1],rt.foe?1.1:rt.k>1?1.9:1)}for(let Pt=_.length-1;Pt>=0;Pt--){let rt=_[Pt];rt.t+=E;let oe=rt.v.length(),ee=rt.aim;ee&&ee.state!=="gone"&&ee.state!=="fall"&&(s.copy(ee.p),ee.site&&(s.y+=be[ee.k].mid[1]*.8),s.addScaledVector(ee.v2||ee.v,ee.p.distanceTo(rt.p)/620).sub(rt.p).normalize(),rt.v.normalize().lerp(s,tn(E,2.6)).normalize().multiplyScalar(oe)),rt.v.addScaledVector(r.copy(rt.v).normalize(),(oe<560?420:0)*E);let Ne=rt.p.clone();rt.p.addScaledVector(rt.v,E),e.lay(rt.tr,rt.p),e.puff(rt.p,s.copy(rt.v).multiplyScalar(.9),.6,1.1,.08,{kind:3,c:[1,.7,.35],a:.9});let we=rt.t>3.2||rt.p.y<i.h(rt.p.x,rt.p.z);for(let me of o.foes)if(me.state!=="gone"&&Re(me,Ne,rt.p,me.car?1.2:5)){we=!0;break}if(we&&it()&&rt.p.y<i.h(rt.p.x,rt.p.z)+4&&(rt.p.y=i.h(rt.p.x,rt.p.z)+2,Cn(rt.p)?bt.foam(rt.p,1.6):(bt.R.hole(rt.p,7),Wt(rt.p,11,.8))),we){e.boom(rt.p,s.copy(rt.v).multiplyScalar(.12).clone(),it()?1.9:1.25),Dt.boom(s.copy(rt.p).sub(c.p),it()?1.5:1.1),Ot(rt.p,it()?300:150);for(let me of o.foes){if(me.state==="gone"||me.state==="fall")continue;if(me.car){let Qe=bt.dist(me,rt.p);me.ground?Qe<14&&$n.hurt(me,30*(1.15-Qe/14)):Qe<15&&bt.hurt(me,52*(1.15-Qe/15),rt.p);continue}let Je=me.p.distanceTo(rt.p)*(me.big?.55:.75);if(Je<26){let Qe=s.copy(rt.p).sub(me.p).applyQuaternion(me.qi).x;me.big?(Z(me,Qe<0?"e0":"e1",30,rt.p),me.state==="fly"&&Z(me,Qe<0?"w0":"w1",26*(1.35-Je/26),rt.p),me.state==="fly"&&Z(me,"body",24,rt.p)):Z(me,"body",60,rt.p)}}e.drop(rt.tr),_.splice(Pt,1)}}Bi.count(),Bi.update(E,Et),p-=E;for(let Pt=g.length-1;Pt>=0;Pt--){let rt=g[Pt];rt.t-=E,rt.v.y-=9.8*E,rt.v.multiplyScalar(Math.exp(-E*.35)),rt.p.addScaledVector(rt.v,E),rt.q.premultiply(u.setFromAxisAngle(rt.a,rt.w*E)),Math.random()<E*20&&ot(rt.p,rt.v,1.2,.1),rt.t<0&&g.splice(Pt,1)}for(let Pt=w.length-1;Pt>=0;Pt--){let rt=w[Pt];rt.t-=E,rt.n-=E,rt.n<0&&(rt.n=.75,e.puff(rt.p,j(6,17,3),16*rt.k,75*rt.k,15,{a:.6,drag:.03,c:[.05,.048,.046],hot:.6})),rt.t<0&&w.splice(Pt,1)}let te=o.mode==="fly"&&!o.falling&&c.pull>3.1;te&&!o.tips&&(o.tips=[0,1].map(()=>e.trail({w0:.1,w1:1.1,life:1.5,a:.55,c:[.8,.82,.85],gap:6}))),o.tips&&(o.tips.forEach((Pt,rt)=>{te?e.lay(Pt,s.set((rt?1:-1)*5.3,-.8,.3).applyQuaternion(c.q).add(c.p),St((c.pull-3.1)*.8)):e.drop(Pt)}),te||(o.tips=null));let ge=1-o.hull/Bt().hull;o.mode==="fly"&&ge>.62&&(G||(G=e.trail({w0:1,w1:8,life:5,a:.5})),e.lay(G,s.set(0,-.5,4).applyQuaternion(c.q).add(c.p)),Math.random()<E*22&&e.puff(s.set(F(-.4,.4),-.75,-3).applyQuaternion(c.q).add(c.p),r.copy(c.vel).multiplyScalar(.86),.5,1.8,.4,{a:.3*ge,drag:0})),o.mode==="fly"&&(o.hull=Math.min(Bt().hull,o.hull+(o.hurt<=0?E*1.1:0)))},mate:ht,fun:Bi,draw(){for(let E of o.foes)E.big&&!E.car&&E.state==="fly"&&E.v2&&be[E.k].eng.forEach((st,Et)=>{!E.burn[Et]&&!E.trails[Et]&&e.vapour(a.set(st[0],st[1],st[2]+8).applyQuaternion(E.q).add(E.p),en)});o.mode!=="menu"&&t.put(ht.k,ht.p,ht.q,c.p,{}),it()&&o.mode!=="menu"&&($n.begin(),bt.draw(c.p),o.free&&$n.draw(c.p,bt.stock),bt.last(),$n.last());for(let E of o.foes)E.state!=="gone"&&!E.car&&t.put(E.k,E.p,E.q,c.p,E);for(let E of g)t.put(E.k,E.p,E.q,c.p,{only:E.only,soot:.7})}}}async function Wf(i){let t=Ci("glove"),e=await Hn("glove.webp"),n=t.attributes.position,s=t.attributes.normal,r=n.count,a=.0082,l=[],u=h=>{let f=new Float32Array(r*3),c=j(),o=-3.4,m=8.1,d=3.15;for(let b=0;b<r;b++){let v=n.getX(b),p=n.getY(b),y=n.getZ(b),S=St((v-3.1)/1.3)*St((p+13)/3)*(p<1.4?1:0)*(p>-13?1:0);if(v>3.6+Math.max(0,(p+4)*.12)&&p<1.5&&p>-12.5&&h>0){let _=1.25*h*St((v-3.2)/1.6),M=v-3.2,g=y-m+.5,w=Math.cos(_),P=Math.sin(_);v=3.2+M*w-g*P*.4,y=m-.5+M*P+g*w,p=$t(p,p*.55-5.4,h*St((v-2.6)/1.4))}else if(p>o){let _=(p-o)*h,M=Math.min(3.3,_/d),g=m+d-y,w=o+Math.sin(M)*g,P=m+d-Math.cos(M)*g;p=h<.02?p:w,y=h<.02?y:P}f[b*3]=v,f[b*3+1]=p-o,f[b*3+2]=y-m-d}return f};for(let h of[!1,!0]){let f=new Xe,c=S=>{if(h)for(let x=0;x<S.length;x+=3)S[x]*=-1;return S},o=c(u(1)),m=c(u(.12));f.setAttribute("position",new dn(o,3)),f.setAttribute("open",new dn(m,3)),f.setAttribute("uv",t.attributes.uv);let d=t.index.array.slice();if(h)for(let S=0;S<d.length;S+=3)[d[S],d[S+1]]=[d[S+1],d[S]];f.setIndex(new dn(d,1));{let S=new Map,x=[],_=new Int32Array(r);for(let T=0;T<r;T++){let U=[n.getX(T),n.getY(T),n.getZ(T)].map(B=>Math.round(B*200)).join(),D=S.get(U);D===void 0&&(S.set(U,D=x.length),x.push(j())),_[T]=D}let M=j(),g=j(),w=j();for(let T=0;T<d.length;T+=3){M.fromArray(o,d[T]*3),g.fromArray(o,d[T+1]*3).sub(M),w.fromArray(o,d[T+2]*3).sub(M),g.cross(w);for(let U=0;U<3;U++)x[_[d[T+U]]].add(g)}let P=new Float32Array(r*3);for(let T=0;T<r;T++)x[_[T]].clone().normalize().toArray(P,T*3);f.setAttribute("normal",new dn(P,3))}let b={uH:{value:new Me},uOp:{value:0},uA:{value:e},uM:{value:new Me},u0:{value:j()},u1:{value:j()},u2:{value:j()}},v=new re(f,Ae("varying vec3 vN; varying vec2 vU;",`vec3 p=mix(position,open,uOp)*${a}; vec4 w=uH*vec4(p,1.); vP=(uM*w).xyz; vN=mat3(uM)*mat3(uH)*normal; vU=uv;`,"vec3 t=texture2D(uA,vU).rgb; float l=dot(t,vec3(.3,.5,.2)), w=ns(vec3(vU*23.,1.)); t=mix(vec3(.10,.048,.02),vec3(.27,.145,.065),smoothstep(.0,.55,l+w*.16)); c=lit(vP,normalize(vN),t,.52,vec3(.04),.75,.8);",{vdef:"attribute vec3 open; uniform mat4 uH,uM; uniform float uOp;",def:"uniform sampler2D uA;",u:b}));v.frustumCulled=!1,i.add(v);let p=new $s(1,1,1,18,34,!0),y=new re(p,Ae("varying vec3 vN,vO;","float t=position.y+.5, a=atan(position.x,position.z); vec3 A=mix(u0,u1,t), B=mix(u1,u2,t); vec3 q=mix(A,B,t), T=normalize(mix(u1-u0,u2-u1,t)), X=normalize(cross(T,vec3(.01,1.,.02))), Y=cross(X,T); float r=mix(.043,.072,smoothstep(0.,.45,t)); r=mix(r,.086,smoothstep(.6,1.,t)); r*=1.+.055*sin(t*52.+sin(a*2.)*1.6)*(1.-t*.4)+.03*sin(t*31.-a*3.); r=mix(.05,r,smoothstep(0.,.045,t)); vec3 d=X*sin(a)+Y*cos(a); vP=(uM*vec4(q+d*r,1.)).xyz; vN=mat3(uM)*normalize(d-T*.16*cos(t*52.+sin(a*2.)*1.6)); vO=vec3(a,t,0.);","float w=ns(vec3(vO.x*3.,vO.y*26.,1.)), g=ns(vec3(vO.x*30.,vO.y*200.,4.)); vec3 ab=mix(vec3(.075,.036,.018),vec3(.20,.105,.048),w*.7+g*.3); if(vO.y<.13) ab=vec3(.05,.03,.018)*(.6+.8*step(.5,fract(vO.x*14.))); c=lit(vP,normalize(vN),ab,.5,vec3(.04),.7,.75);",{vdef:"uniform vec3 u0,u1,u2; uniform mat4 uM;",u:b,side:Ve}));y.frustumCulled=!1,i.add(y),l.push({left:h,hand:v,sleeve:y,u:b})}return l}var ix={},sx=i=>ix[i]||=Af(ea[i]),di=(i,t)=>i.font=`${t}px Secular, sans-serif`;function qf(i){let t=[],e=new gn(2,2);for(let s=0;s<16;s++){let r=new re(e,new Sn({transparent:!0,depthTest:!1,depthWrite:!1,blending:An,uniforms:{v:{value:1},k:{value:0},col:{value:new Be},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k,a,v; uniform vec3 col; varying vec2 u; float L(float d,float w){ float e=fwidth(d); return smoothstep(w+e,w-e,abs(d)); }
    void main(){ float r=length(u), x=0.; if(k<.5) x=max(L(r-.72,.055),smoothstep(.13,.09,r)); else if(k<1.5){ vec2 q=abs(u); float b=max(q.x,q.y); x=L(b-.86,.035)*step(.52,min(q.x,q.y)); } else if(k<2.5){ vec2 q=vec2(abs(u.x),u.y); float d=max(dot(q-vec2(0.,.8),normalize(vec2(1.,.62))),-(q.y+.55)-0.); float d2=dot(q-vec2(0.,.05),normalize(vec2(1.,.62))); x=smoothstep(.03,-.03,d)*smoothstep(-.03,.03,d2); } else if(k<3.5) x=smoothstep(.5,.4,abs(u.x)+abs(u.y)); else if(k<4.5) x=L(r-.6,.045); else if(k<5.5){ float an=atan(u.x,u.y)/6.2832+.5; x=max(L(r-.9,.05)*step(an,v),L(r-.9,.05)*.22); } else if(k<6.5){ vec2 q=abs(u); x=L(q.x-q.y,.075)*step(.45,q.x)*step(q.x,.95); } else if(k>7.5){ x=max(L(r-.82,.07),max(L(u.x,.045),L(u.y,.045))*step(.32,r)*step(r,.82)); x=max(x,smoothstep(.15,.10,r)); } else x=smoothstep(.09,.0,abs(r-.86))*smoothstep(.45,.15,abs(atan(u.x,u.y))); float s=x; if(s*a<.01) discard; gl_FragColor=vec4(col,s*a); }`}));r.renderOrder=20,r.frustumCulled=!1,r.visible=!1,i.add(r),t.push(r)}let n=0;return{begin(){n=0},put(s,r,a,l,u,h=1,f=0,c=40,o=1){if(n>=t.length)return;let m=t[n++];m.visible=!0,m.position.copy(r).multiplyScalar(c),m.scale.setScalar(a*c),m.quaternion.copy(u),f&&m.rotateZ(f),m.material.uniforms.k.value=s,m.material.uniforms.col.value.set(l),m.material.uniforms.a.value=h,m.material.uniforms.v.value=o},end(){for(let s=n;s<t.length;s++)t[s].visible=!1}}}var is=1600,hr=1e3,dr=[2.72,1.7];function Xf(){let i=Gr(dr[0],dr[1],is),t=[];i.renderOrder=30;let e="menu",n="#26241c",s="#a8260f",r="rgba(38,36,28,.62)",a=(d,b,v,p,y,S=n,x="center")=>{di(d,y),d.textAlign=x,d.fillStyle=S,d.fillText(b,v,p)},l=Object.assign(document.createElement("canvas"),{width:is,height:hr});{let d=l.getContext("2d");d.fillStyle="#3b2c1d",d.beginPath(),d.roundRect(4,4,is-8,hr-8,34),d.fill(),d.strokeStyle="#1f160d",d.lineWidth=8,d.stroke(),d.save(),d.shadowColor="rgba(0,0,0,.55)",d.shadowBlur=22,d.shadowOffsetY=6;let b=d.createLinearGradient(0,0,is,hr);b.addColorStop(0,"#e6dabb"),b.addColorStop(.6,"#dccfab"),b.addColorStop(1,"#cdbd93"),d.fillStyle=b,d.fillRect(34,34,is-68,hr-68),d.restore();for(let p=0;p<5200;p++)d.fillStyle=`rgba(${p%2?"90,70,35":"255,250,230"},${Math.random()*.11})`,d.fillRect(34+Math.random()*(is-70),34+Math.random()*(hr-70),1+Math.random()*3,1+Math.random()*3);d.strokeStyle="rgba(90,65,30,.13)",d.lineWidth=3;for(let p of[is/3,is*2/3])d.beginPath(),d.moveTo(p,34),d.lineTo(p+3,hr-34),d.stroke();let v=d.createLinearGradient(0,0,0,62);v.addColorStop(0,"#c9c6bb"),v.addColorStop(1,"#6f6c62"),d.fillStyle=v,d.beginPath(),d.roundRect(is/2-150,0,300,46,12),d.fill()}let u=(d,b,v,p,y,S,x,_)=>{t.push([b,v,p,y,S]),d.fillStyle=_?"rgba(255,252,238,.85)":x?"rgba(255,250,232,.6)":"rgba(255,250,232,.26)",d.fillRect(v,p,y,S),d.strokeStyle=_?n:"rgba(38,36,28,.45)",d.lineWidth=_?6:3,d.strokeRect(v,p,y,S),x&&(d.strokeStyle=s,d.lineWidth=8,d.lineJoin="round",d.beginPath(),d.moveTo(v-7,p-4),d.lineTo(v+y+5,p-7),d.lineTo(v+y+7,p+S+5),d.lineTo(v-5,p+S+7),d.lineTo(v-8,p-12),d.stroke(),S>200&&(d.lineWidth=11,d.lineCap="round",d.beginPath(),d.moveTo(v+22,p+36),d.lineTo(v+38,p+54),d.lineTo(v+70,p+14),d.stroke()))},h=(d,b,v,p,y,S,x,_,M)=>{t.push([b,v,p,y,S]),d.save(),d.shadowColor="rgba(0,0,0,.4)",d.shadowBlur=M?20:8,d.shadowOffsetY=5,d.fillStyle=M?"#c93217":s,d.beginPath(),d.roundRect(v,p,y,S,14),d.fill(),d.restore(),d.strokeStyle="rgba(255,240,205,.6)",d.lineWidth=4,d.beginPath(),d.roundRect(v+9,p+9,y-18,S-18,8),d.stroke(),a(d,x,v+y/2,p+S/2+4,_,"#fff4da")},f=(d,b,v,p)=>{d.save(),d.translate(b,v),d.transform(1,-.05,-.2,1,0,0),d.direction="ltr",d.lineJoin="round",di(d,p),d.textAlign="right",d.strokeStyle=n,d.lineWidth=p*.17,d.strokeText("Mustang",0,0),d.fillStyle="#f0b429",d.fillText("Mustang",0,0),d.restore(),d.direction="rtl"},c=(d,b,v,p,y,S)=>{d.save(),d.translate(v,p),d.rotate(-.16),d.globalAlpha=.82,di(d,y);let x=d.measureText(b).width+y*.9;d.strokeStyle=S,d.lineWidth=y*.09,d.strokeRect(-x/2,-y*.78,x,y*1.5),a(d,b,0,y*.05,y,S),d.restore()},o=(d,b,v,p,y)=>{d.beginPath();for(let S=0;S<10;S++){let x=S*Math.PI/5-Math.PI/2,_=S%2?p*.44:p;d.lineTo(b+Math.cos(x)*_,v+Math.sin(x)*_)}d.closePath(),d.fillStyle=y?"#e0a01e":"rgba(38,36,28,.10)",d.fill(),d.strokeStyle=y?n:"rgba(38,36,28,.35)",d.lineWidth=p*.1,d.stroke()},m=(d,b)=>+(localStorage.getItem("air-star-"+d+b)||0);return i.paint=(d,b,v)=>i.draw([e=v.mode,d.kind,d.level,b,v.flip,v.how,d.score,d.mission,v.wait,d.mission===9&&d.kills,hi(d.mission)&&d.fun].join(),(p,y,S)=>{t.length=0;let x=d.mission>1,_=d.mission===9,M=ea[d.mission];if(p.drawImage(l,0,0),e==="menu"){f(p,y-84,M?122:132,M?80:104),[["1","\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",910,146],["2","\u05D4\u05E8\u05DB\u05D1\u05EA",794,106],["3","\u05D4\u05DE\u05E4\u05E2\u05DC",678,106],["4","\u05D4\u05E6\u05D9",608,60],["p","\u05D9\u05E2\u05D3\u05D9\u05DD",490,108],["9","\u05D7\u05D5\u05E4\u05E9\u05D9",374,106]].forEach(([g,w,P,T])=>{u(p,"mission:"+g,P,66,T,78,g==="p"?!!M:d.mission===+g,b==="mission:"+g),a(p,w,P+T/2,107,32)}),M&&Ui.forEach((g,w)=>{let T=w%5,U=y-70-(T+1)*177-T*8.75,D=164+Math.floor(w/5)*62;u(p,"mission:"+g.id,U,D,177,55,d.mission===g.id,b==="mission:"+g.id),a(p,g.name,U+177/2,D+29,g.name.length>10?25:29)});{let g={1:i.map,2:i.map2,3:i.map3,4:i.map4,9:i.map2}[d.mission]||i.place,w=d.mission===3,P=d.mission===4,T=!!M;p.save(),p.translate(330,w||P||T||_?432:420),p.scale(.92,.92),p.rotate(-.028),p.shadowColor="rgba(0,0,0,.45)",p.shadowBlur=16,p.shadowOffsetY=6,p.fillStyle="#f7f2e2",p.fillRect(-258,-300,516,600),p.shadowColor="transparent";let U=484;if(g){p.drawImage(g.c,-U/2,-284,U,U);let D=ut=>[ut[0]/g.N*U-U/2,ut[1]/g.N*U-284],B=(ut,A,O)=>{di(p,34);let V=p.measureText(ut).width;p.fillStyle="rgba(247,242,226,.88)",p.fillRect(A-V/2-10,O-24,V+20,46),a(p,ut,A,O+2,34,s)},q=D(g.a),K=D(g.b);w?B("\u05D4\u05DE\u05E4\u05E2\u05DC",K[0],K[1]+92):T?B(M.name,K[0],K[1]+196):P?(B("\u05D4\u05E6\u05D9",q[0],q[1]+62),B("\u05D7\u05D5\u05E3 \u05D4\u05E0\u05D7\u05D9\u05EA\u05D4",K[0],K[1]-34)):_?(B("\u05D2\u05F3\u05D9\u05E4\u05D9\u05DD \u05D5\u05D8\u05E0\u05E7\u05D9\u05DD",q[0]+130,q[1]+58),B("\u05E8\u05DB\u05D1\u05EA",K[0]-60,K[1]-40)):x?(B("\u05D4\u05E8\u05DB\u05D1\u05EA",q[0]+30,q[1]+52),B("\u05D4\u05EA\u05D7\u05E0\u05D4",K[0]-6,K[1]-62)):(B("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",q[0]+150,q[1]+6),B("\u05D4\u05D2\u05E9\u05E8",K[0]+6,K[1]+62))}a(p,w?"\u05DE\u05E4\u05E2\u05DC \u05D4\u05D8\u05E0\u05E7\u05D9\u05DD, 1944":P?"\u05D4\u05E6\u05D9 \u05D4\u05D2\u05E8\u05DE\u05E0\u05D9, 1944":T?M.words.title:_?"\u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1, 1944":x?"\u05D4\u05DE\u05E1\u05D9\u05DC\u05D4 \u05DC\u05E0\u05D5\u05D9\u05D1\u05D5\u05E8\u05D2, 1944":"\u05D4\u05D3\u05E0\u05D5\u05D1\u05D4, 1944",0,250,36,n),p.restore()}["p51","spit","f6f"].forEach((g,w)=>{let P=be[g],T=292,U=y-70-(w+1)*T-w*22,D=M?298:200,B=d.kind===g,q=M?158:T-8,K=M?78:0;u(p,"kind:"+g,U,D,T,M?272:350,B,b==="kind:"+g),i.pics&&p.drawImage(i.pics[g],U+(T-q)/2,D+6,q,q*380/640),a(p,P.name,U+T/2,D+196-K,M?34:38),[["\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",P.max/190],["\u05D6\u05E8\u05D9\u05D6\u05D5\u05EA",(P.roll/2.25+P.turn/1.12)/2],["\u05D7\u05D5\u05D6\u05E7",P.hull/150]].forEach(([ut,A],O)=>{let V=D+240-K+O*(M?34:36);a(p,ut,U+T-22,V,28,n,"right");for(let G=0;G<5;G++)p.beginPath(),p.arc(U+T-140-G*27,V-1,9,0,7),p.fillStyle=G<Math.round(A*5)?n:"rgba(38,36,28,.18)",p.fill()})}),_?(p.fillStyle="rgba(61,106,44,.13)",p.fillRect(y-70-920,592,920,92),a(p,"\u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA. \u05DC\u05E8\u05D3\u05D5\u05E3, \u05DC\u05D9\u05E8\u05D5\u05EA \u05D5\u05DC\u05D9\u05D4\u05E0\u05D5\u05EA",y-530,640,42,"#2f5520")):M?[...ia.map((g,w)=>[w,g.name,sx(d.mission)[w]+" \u05DE\u05D8\u05E8\u05D5\u05EA"]),["f","\u05DB\u05D9\u05E3","\u05DC\u05D0 \u05E0\u05E4\u05D2\u05E2\u05D9\u05DD"]].forEach(([g,w,P],T)=>{let D=y-70-(T+1)*213-T*22.6,B=592,q=g==="f";if(u(p,"level:"+g,D,B,213,92,q?!!d.fun:!d.fun&&d.level===g,b==="level:"+g),a(p,w,D+213-20,B+33,40,q?"#2f5520":n,"right"),a(p,P,D+14,B+72,25,r,"left"),!q)for(let K=0;K<3;K++)o(p,D+213-28-K*27,B+72,11,K<m(d.mission,g))}):ia.forEach((g,w)=>{let T=y-70-(w+1)*292-w*22,U=592;u(p,"level:"+w,T,U,292,92,d.level===w,b==="level:"+w),a(p,g.name,T+292-24,U+36,42,n,"right");for(let D=0;D<3;D++)o(p,T+292-38-D*32,U+73,13,D<m(d.mission,w));a(p,d.mission===3?`${19+[4,5,7][w]} \u05DE\u05D8\u05E8\u05D5\u05EA`:d.mission===4?`${g.ships} \u05D0\u05D5\u05E0\u05D9\u05D5\u05EA`:x?`${g.cars.length} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA`:`${g.n+g.more} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD`,T+24,U+48,32,r,"left")}),h(p,"go",y-70-920,726,920,122,x&&v.wait?{2:"\u05D4\u05E8\u05DB\u05D1\u05EA \u05D1\u05D3\u05E8\u05DA\u2026",3:"\u05D4\u05DE\u05E4\u05E2\u05DC \u05D1\u05D3\u05E8\u05DA\u2026",4:"\u05D4\u05E6\u05D9 \u05D1\u05D3\u05E8\u05DA\u2026",9:"\u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1 \u05D1\u05D3\u05E8\u05DA\u2026"}[d.mission]||"\u05D4\u05D9\u05E2\u05D3 \u05D1\u05D3\u05E8\u05DA\u2026":"\u05DC\u05D4\u05DE\u05E8\u05D9\u05D0",78,b==="go"),u(p,"flip",90,726,480,122,!1,b==="flip"),a(p,v.dev==="vr"?"\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D0\u05D2\u05D5\u05D3\u05DC \u05D0\u05DC\u05D9\u05DA:":"\u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D0\u05DC\u05D9\u05DA:",330,768,32,r),a(p,v.flip?"\u05D4\u05D0\u05E3 \u05D9\u05D5\u05E8\u05D3":"\u05D4\u05D0\u05E3 \u05E2\u05D5\u05DC\u05D4",330,814,40),a(p,v.how,y/2,912,34,n)}else{let g=e==="end";if(f(p,y-80,120,84),a(p,g?"\u05D3\u05D5\u05D7 \u05DE\u05E9\u05D9\u05DE\u05D4":"\u05D4\u05E4\u05E1\u05E7\u05D4",y/2-40,130,88,n),g?(a(p,M?d.won?M.words.won:d.why||`${d.left} \u05DE\u05D8\u05E8\u05D5\u05EA \u05E0\u05E9\u05D0\u05E8\u05D5`:d.mission===3?d.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E2\u05DC \u05D4\u05D5\u05E9\u05DE\u05D3":d.why||`${d.left} \u05DE\u05D8\u05E8\u05D5\u05EA \u05E0\u05E9\u05D0\u05E8\u05D5`:d.mission===4?d.won?"\u05DB\u05DC \u05D4\u05E6\u05D9 \u05D4\u05D5\u05D8\u05D1\u05E2, \u05D4\u05D7\u05D5\u05E3 \u05E0\u05D9\u05E6\u05DC":d.why||`${d.left} \u05D0\u05D5\u05E0\u05D9\u05D5\u05EA \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D7\u05D5\u05E3`:x?d.won?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4":d.why||`${d.left} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05EA\u05D7\u05E0\u05D4`:d.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5, \u05D4\u05D2\u05E9\u05E8 \u05E0\u05D9\u05E6\u05DC":d.why||`${d.left} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8`,y/2-40,214,44,r),[[d.mission===3||M?"\u05DE\u05D8\u05E8\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DE\u05D3\u05D5":d.mission===4?"\u05D0\u05D5\u05E0\u05D9\u05D5\u05EA \u05E9\u05D4\u05D5\u05D8\u05D1\u05E2\u05D5":x?"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DE\u05D3\u05D5":"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",`${d.all-d.left} \u05DE\u05EA\u05D5\u05DA ${d.all}`],["\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",d.kills-(d.all-d.left)-(d.tanks||0)],["\u05E4\u05D2\u05D9\u05E2\u05D5\u05EA",d.shots?Math.round(d.hits/d.shots*100)+"%":"0%"],["\u05E0\u05D9\u05E7\u05D5\u05D3",d.score.toLocaleString("en")],["\u05E9\u05D9\u05D0",d.record?"\u05E9\u05D9\u05D0 \u05D7\u05D3\u05E9!":(d.best||0).toLocaleString("en")]].forEach(([w,P],T)=>{let U=312+T*82;a(p,w,y-190,U,46,n,"right"),a(p,String(P),640,U,50,T===4&&d.record?s:n,"left"),p.strokeStyle="rgba(38,36,28,.3)",p.lineWidth=2,p.beginPath(),p.moveTo(630,U+38),p.lineTo(y-180,U+38),p.stroke()}),["\u05E0\u05D9\u05E6\u05D7\u05D5\u05DF","\u05D1\u05DC\u05D9 \u05DC\u05D4\u05EA\u05E8\u05E1\u05E7","\u05E8\u05E6\u05E3 \u05E9\u05DC 3"].forEach((w,P)=>{let T=520-P*160;o(p,T,600,54,d.stars?.[P]),a(p,w,T,684,30,d.stars?.[P]?n:r)}),c(p,d.won?"\u05D4\u05D5\u05E9\u05DC\u05DE\u05D4":"\u05E0\u05DB\u05E9\u05DC\u05D4",360,420,96,d.won?"#3d6a2c":s)):[...v.help].forEach((w,P)=>{di(p,44);let T=p.measureText(w).width;a(p,w,y/2,290+P*84,Math.min(44,44*(y-200)/T))}),g&&d.won){h(p,"next",y/2+180,760,480,130,v.next(d.mission)!==9?"\u05DC\u05DE\u05E9\u05D9\u05DE\u05D4 \u05D4\u05D1\u05D0\u05D4":"\u05DC\u05D8\u05D9\u05E1\u05D4 \u05D7\u05D5\u05E4\u05E9\u05D9\u05EA",58,b==="next"),u(p,"go",y/2-230,760,380,130,!1,b==="go"),a(p,"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD",y/2-40,828,52),u(p,"menu",y/2-660,760,400,130,!1,b==="menu"),a(p,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",y/2-460,828,52);return}h(p,g?"go":"on",y/2+20,760,640,130,g?"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD":"\u05DC\u05D4\u05DE\u05E9\u05D9\u05DA",68,b===(g?"go":"on")),u(p,"menu",y/2-660,760,640,130,!1,b==="menu"),a(p,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",y/2-340,828,56)}}),i.at=(d,b)=>{let v=(d/dr[0]+.5)*is,p=(.5-b/dr[1])*hr;return t.find(([,y,S,x,_])=>v>y&&v<y+x&&p>S&&p<S+_)?.[0]||""},i.hot=t,i.next=(d,b,v)=>{let p=t.find(M=>M[0]===d);if(!p)return t.find(M=>M[0]==="go"||M[0]==="on")?.[0]||"";let y=p[1]+p[3]/2,S=p[2]+p[4]/2,x=d,_=1e9;for(let M of t){if(M===p)continue;let g=M[1]+M[3]/2-y,w=M[2]+M[4]/2-S,P=g*b+w*v,T=Math.abs(g*v)+Math.abs(w*b);if(P<40)continue;let U=P+T*1.6;U<_&&(_=U,x=M[0])}return x},i}var hc=1024,Ka=704,uc=(i,t)=>i.font=`${t}px Secular, sans-serif`,dc=100,sh=700,rh=i=>St((i-dc)/(sh-dc),-.04,1.04)*300-150,rx=()=>{let i=Object.assign(document.createElement("canvas"),{width:hc,height:1024}),t=i.getContext("2d");t.textAlign="center",t.textBaseline="middle";let e=t.createLinearGradient(0,0,0,Ka);e.addColorStop(0,"#33363a"),e.addColorStop(.5,"#1d1f22"),e.addColorStop(1,"#141517"),t.fillStyle=e,t.beginPath(),t.roundRect(4,4,262,Ka-8,44),t.fill(),t.strokeStyle="#5b5f63",t.lineWidth=7,t.stroke(),t.fillStyle="#050506",t.beginPath(),t.roundRect(120,104,32,496,16),t.fill(),t.strokeStyle="#6d7176",t.lineWidth=4,t.stroke();for(let a=0;a<=10;a++){let l=152+a*40,u=a%5===0;t.strokeStyle=u?"#dfe6c4":"#7d8071",t.lineWidth=u?8:4;for(let h of[-1,1])t.beginPath(),t.moveTo(136+h*34,l),t.lineTo(136+h*(u?72:54),l),t.stroke()}t.fillStyle="#fff",uc(t,64),t.fillText("\u05DE\u05D4\u05E8",136,58),t.fillText("\u05DC\u05D0\u05D8",136,650),t.save(),t.translate(660,352);let n=t.createLinearGradient(-300,-300,300,300);n.addColorStop(0,"#8b9094"),n.addColorStop(.45,"#33363a"),n.addColorStop(1,"#16181a"),t.fillStyle=n,t.beginPath(),t.arc(0,0,346,0,7),t.fill();let s=t.createRadialGradient(0,-70,30,0,0,320);s.addColorStop(0,"#1d2023"),s.addColorStop(1,"#08090a"),t.fillStyle=s,t.beginPath(),t.arc(0,0,316,0,7),t.fill(),t.strokeStyle=t.fillStyle="#eef2d8";for(let a=dc;a<=sh;a+=20){let l=rh(a)*Math.PI/180,u=a%100===0;t.lineWidth=u?12:5,t.beginPath(),t.moveTo(Math.sin(l)*272,-Math.cos(l)*272),t.lineTo(Math.sin(l)*(u?232:252),-Math.cos(l)*(u?232:252)),t.stroke(),u&&a>dc&&a<sh&&(uc(t,62),t.fillText(a,Math.sin(l)*184,-Math.cos(l)*184+4))}uc(t,36),t.fillStyle="#b8bda5",t.fillText("\u05E7\u05DE\u05F4\u05E9",0,262),t.restore(),t.fillStyle="#fff",uc(t,150);for(let a=0;a<10;a++)t.fillText(a,50+a*100,790);let r=new Xi(i);return r.flipY=!1,r.anisotropy=8,r};function Yf(i){let t={t:{value:rx()},n:{value:0},k:{value:0},tr:{value:0},b:{value:-9},d:{value:new vt},s:{value:0},lit:{value:0}},e=new re(new gn(1,Ka/hc),new Sn({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:"varying vec2 u; void main(){ u=vec2(uv.x*1024.,(1.-uv.y)*704.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D t; uniform float n,k,tr,b,s,lit; uniform vec3 d; varying vec2 u;
    void main(){ float w=fwidth(u.y)*.8+.5; vec4 c=texture2D(t,u/1024.); vec3 up=vec3(.35,1.,.42), dn=vec3(1.,.55,.16), go=tr>0.?up:dn; float g=min(1.,abs(tr)); vec2 p=u-vec2(660.,352.); float r=length(p);
      if(u.x<275.){ float on=u.y<100.?smoothstep(.1,.3,k):u.y>610.?smoothstep(.1,.3,-k):-1.; if(on>=0.) c.rgb=mix(c.rgb,mix(vec3(.72),(u.y<100.?up:dn)*1.15,on),smoothstep(.35,.7,c.r));
        float y=352.-k*200.; vec3 kc=k>.01?up:k<-.01?dn:vec3(.92); float in1=smoothstep(w,-w,abs(u.x-136.)-11.)*step(min(y,352.),u.y)*step(u.y,max(y,352.)); c.rgb=mix(c.rgb,kc,in1);
        vec2 q=abs(u-vec2(136.,y))-vec2(74.,16.); float e=length(max(q,0.))+min(max(q.x,q.y),0.)-20.; c.rgb*=1.-.6*smoothstep(26.,0.,e); float sh=clamp(.5-(u.y-y)/72.,0.,1.); vec3 kn=mix(vec3(.30,.02,.01),vec3(.95,.16,.09),sh)+.35*smoothstep(.72,.9,sh); kn=mix(kn,vec3(1.),.8*smoothstep(3.+w,3.,abs(u.y-y))); c.rgb=mix(c.rgb,kn,smoothstep(w,-w,e)); }
      else if(r<330.){ float a=atan(p.x,-p.y); float arc=smoothstep(w,-w,abs(r-294.)-15.); c.rgb=mix(c.rgb,vec3(.07),arc*step(abs(a),2.62)); c.rgb=mix(c.rgb,mix(vec3(.55,.80,.95),go,g),arc*step(-2.62,a)*step(a,n));
        if(b>-5.){ vec2 x=vec2(sin(b),-cos(b)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))); float z=max(ac-(al-262.)*.62,al-318.); c.rgb=mix(c.rgb,vec3(0.),smoothstep(6.+w,6.,z)); c.rgb=mix(c.rgb,vec3(1.,.79,.2),smoothstep(w,-w,z)); }
        vec2 q=p-vec2(0.,176.); float i=floor(q.x/74.+1.5); if(i>=0.&&i<3.&&abs(q.y)<56.){ float v=i<.5?d.x:i<1.5?d.y:d.z; vec2 f=vec2((q.x/74.+1.5-i)*100.,q.y/.74); c.rgb=mix(c.rgb,mix(vec3(1.),go,g*.8),textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).r*step(.5,textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).a)); }
        vec2 h=vec2(abs(p.x),(p.y+88.)*sign(tr)); float ch=0.; for(int j=0;j<3;j++){ float jj=float(j), z=abs(h.y+(jj-1.)*34.-h.x*.62+16.)-8.; ch=max(ch,smoothstep(w,-w,z)*step(h.x,52.)*(.35+.65*step(abs(mod(s,3.)-jj-.5),.5))); } c.rgb=mix(c.rgb,go,ch*smoothstep(.15,.5,g));
        vec2 x=vec2(sin(n),-cos(n)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))), nd=max(ac-mix(13.,4.,clamp(al/270.,0.,1.)),max(al-272.,-al-50.)); c.rgb*=1.-.5*smoothstep(16.,0.,nd); c.rgb=mix(c.rgb,vec3(1.,.36,.16),smoothstep(w,-w,nd)); c.rgb=mix(c.rgb,vec3(.13),smoothstep(w,-w,r-30.)); }
      c.rgb*=1.+.25*lit; if(c.a<.02) discard; gl_FragColor=c; }`}));e.renderOrder=4,e.frustumCulled=!1,i.add(e);let n=0,s=0,r=0,a=0,l=0,u=new vt,h=(f,c,o)=>(u.set(f/hc-.5,(.5-c/Ka)*Ka/hc,0).applyMatrix4(e.matrixWorld).project(o),[(u.x+1)/2*innerWidth,(1-u.y)/2*innerHeight]);return{mesh:e,u:t,finger(f,c,o){if(!e.visible)return 0;let[m,d]=h(136,20,o),[b,v]=h(136,684,o),p=Math.max(26,(v-d)*.26);return Math.abs(f-(m+b)/2)<p&&c>d-10&&c<v+10?(v-d)*400/664:0},draw(f,{v:c,mark:o,lever:m,moving:d,on:b,half:v,xr:p},y){if(e.visible=b,!b){n=c,s=0;return}let S=c*3.6;s=$t(s,(c-n)/Math.max(f,.004),tn(f,5)),n=c,t.tr.value=St(s/7,-1,1)*(Math.abs(s)>.9?1:0),t.s.value=(t.s.value+f*7)%3,t.n.value=$t(t.n.value,rh(S)*Math.PI/180,tn(f,12)),t.b.value=o?rh(o*3.6)*Math.PI/180:-9,t.k.value=m;let x=Math.round(St(S,0,999)/5)*5;t.d.value.set(Math.floor(x/100),Math.floor(x/10)%10,x%10);let _=Math.round(m*10);_!==a&&(a=_,y(_)),l=d?1.2:l-f,r=$t(r,l>0?1:0,tn(f,9)),t.lit.value=r;let M=(p?.142:.176)*(1+.3*r),g=v*.43-M/2-.004,w=St((.25-g)/.06);e.scale.setScalar(M),p?e.position.set(-.215+.017*r,-.062+.016*r,-.43):e.position.set(-Math.min(.274+.016*r,g),-.106+.075*w+.028*r,-.43),e.rotation.set(-.2,.42,0,"YXZ")}}}var Nn=i=>document.getElementById(i),pn=new Gl({antialias:!0,powerPreference:"high-performance"}),yn=new Ti,_n=new kn(68,innerWidth/innerHeight,.07,9e4),ki=new Dn,sa=Math.PI/180;pn.toneMapping=gi;pn.lightSky=new URLSearchParams(location.search).has("light");pn.outputColorSpace=Tn;pn.setPixelRatio(Math.min(devicePixelRatio,1.5));pn.xr.enabled=!0;pn.xr.setReferenceSpaceType("local-floor");pn.xr.setFoveation(1);document.body.prepend(pn.domElement);yn.add(ki);ki.add(_n);var ah=()=>{if(pn.xr.isPresenting)return;let i=innerWidth/innerHeight;_n.aspect=i,_n.fov=i>1?68:90,_n.updateProjectionMatrix(),pn.setSize(innerWidth,innerHeight)};ah();addEventListener("resize",ah);var fc=[],Oi=i=>{let t=String(i?.message||i).slice(0,300);if(fc.length>3||fc.includes(t))return;fc.push(t),console.error(i);let e=Nn("fault")||Nn("page").appendChild(Object.assign(document.createElement("p"),{id:"fault",dir:"ltr"}));e.style.cssText="font:15px/1.4 monospace;color:#ffb0a0",e.textContent=fc.join(" | ")};pn.debug.onShaderError=(i,t,e,n)=>Oi("shader: "+(i.getShaderInfoLog(e)||"")+(i.getShaderInfoLog(n)||"")+(i.getProgramInfoLog(t)||""));pn.domElement.addEventListener("webglcontextlost",()=>Oi("graphics memory lost"));addEventListener("error",i=>Oi(i.error||i.message));addEventListener("unhandledrejection",i=>Oi(i.reason));(async()=>{let i=0,t=()=>{Nn("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.min(99,Math.round(++i/17*100))}%`};await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]),await Xl(),t();let[e,n,s,r,a]=await Promise.all([jd(yn,t,pn),ef(yn,t),nf(yn,pn),sf(yn),Wf(yn)]),l={mode:"menu",flip:localStorage.getItem("air-flip")==="1",how:"",help:[],paused:!1},u=qf(yn),h=Xf(),f=Gr(3.2,.52,1280),c=Gr(1,.3,256);yn.add(h,f,c),f.renderOrder=28,c.renderOrder=21;let o=1,m=0,d="go",b=()=>{},v=Yf(s.G),p={id:null,way:0,y:0,from:0},y=(et,_t=1.8,gt="#ffffff")=>{f.draw(et+gt,(Yt,Qt,Ye)=>{Yt.shadowColor="rgba(0,0,0,.6)",Yt.shadowBlur=18,di(Yt,118);let He=Yt.measureText(et).width;He>Qt*.94&&di(Yt,118*Qt*.94/He),Yt.lineJoin="round",Yt.lineWidth=16,Yt.strokeStyle="rgba(8,12,18,.85)",Yt.strokeText(et,Qt/2,Ye/2),Yt.shadowBlur=0,Yt.fillStyle=gt,Yt.fillText(et,Qt/2,Ye/2)}),m=o=_t},S=Gf(e,n,r,{shout:y,pulse:(et,_t)=>b(et,_t),hole:()=>s.hole(),whole:()=>s.whole(),end:()=>{l.mode="end",d=x.won?"next":"go",M=.7,document.exitPointerLock?.()}}),x=S.G,_=S.me,M=0,g=null,w=()=>g||=xs(yn).catch(et=>{throw g=null,et}),P=null,T=()=>P||=(l.wait=!0,Promise.all([Pf(yn,e),w()]).then(([et,_t])=>{S.train.equip(et,_t),l.wait=!1,x.mission===9&&D()}).catch(et=>{P=null,l.wait=!1,l.lost=!0,Oi(et)})),U=null,D=()=>U||=(l.wait=!0,T().then(()=>Promise.all([Ns("roads.json").then(et=>et.json()),xs(yn,"field.bin",{jeep:"jeep",truck:"truck",half:"half",scout:"scout"},["jeep","truck","half","scout"])])).then(([et,_t])=>{S.Fd.equip(et,_t,S.train.R),l.wait=!1}).catch(et=>{U=null,l.wait=!1,Oi(et)})),B=et=>Object.fromEntries(et.map(_t=>[_t,_t])),q=["hall","shop","main","brick","cool","stack","silo","ball","still","acid"],K=["des","bism","trans","land","barge"],ut=null,A=null,O=()=>ut||=(l.wait=!0,T().then(()=>Promise.all([w(),xs(yn,"plant.bin",B(q),q,8,70)])).then(([et,_t])=>{S.works.equip(S.train.R,et,_t,yn),l.wait=!1}).catch(et=>{ut=null,l.wait=!1,Oi(et)})),V=()=>A||=(l.wait=!0,Promise.all([w(),xs(yn,"fleet.bin",B(K),K,14,130)]).then(([et,_t])=>{S.ships.equip(et,_t,yn),l.wait=!1}).catch(et=>{A=null,l.wait=!1,Oi(et)})),G={},it=(et,_t)=>G[et]||=_t().catch(gt=>{throw delete G[et],gt}),wt=["des","trans","land","barge"],Bt={},lt=et=>()=>Bt[et]||=(l.wait=!0,Promise.all([w(),et===5||et===11||et===12?it("silo",()=>xs(yn,"plant.bin",{silo:"silo"},["silo"],6,70)):it("plant",()=>xs(yn,"plant.bin",B(q),q,8,70)),et===11||et===14||et===13||et===5||et===18?it(et===11?"fleetB":"fleet",()=>xs(yn,"fleet.bin",B(et===11?K:wt),K,8,130)):null,[5,12,13,15,16,17].includes(et)?it("truck",()=>xs(yn,"field.bin",{truck:"truck"},["truck"],8)):null]).then(([_t,gt,Yt,Qt])=>S.lands[et].equip(_t,gt,Yt,Qt,yn)).then(()=>{l.wait=!1}).catch(_t=>{delete Bt[et],l.wait=!1,Oi(_t)})),R={2:T,3:O,4:V,9:D,...Object.fromEntries(Ui.map(et=>[et.id,lt(et.id)]))},z=et=>({2:S.train.ready,3:S.works.ready,4:S.ships.ready,9:S.Fd.ready})[et]??S.lands[et]?.ready??!0,I=et=>{x.kind=et,s.dress(et);for(let _t in n.own)n.own[_t].visible=_t===et};I(localStorage.getItem("air-kind")in{p51:1,spit:1,f6f:1}?localStorage.getItem("air-kind"):"p51"),x.level=St(+(localStorage.getItem("air-level")??0),0,2);let C=et=>{x.mission=et,localStorage.setItem("air-mission",et),l.wait=!1,R[et]?.(),hi(et)&&(l.place=et,h&&(h.place=ea[et].chart()))};x.fun=localStorage.getItem("air-fun")==="1",C([1,2,3,4,9,...Ui.map(et=>et.id)].includes(+localStorage.getItem("air-mission"))?+localStorage.getItem("air-mission"):9);let k=new re(new gn(2,2),new Sn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{d:{value:0},h:{value:0},g:{value:0}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform float d,h,g; varying vec2 u; void main(){ float r=length(u); float p=h*smoothstep(.55,1.35,r)*.75, q=g*smoothstep(.45,1.2,r); float a=1.-(1.-d)*(1.-p)*(1.-q); gl_FragColor=vec4(vec3(.5,.02,.0)*p*(1.-d)/max(a,.001),a); }"}));k.renderOrder=40,k.frustumCulled=!1,yn.add(k);let J=et=>{let _t=Ui.findIndex(gt=>gt.id===et);return _t<0?et+1:Ui[_t+1]?.id||9};l.next=J;let X=et=>{if(!et||M>0)return;Dt.switch(et!=="menu");let[_t,gt]=et.split(":");if(_t==="next"){let Yt=J(x.mission);X("menu"),C(Yt),nn(l.dev)}else if(_t==="kind")I(gt),localStorage.setItem("air-kind",gt);else if(_t==="mission")C(gt==="p"?l.place||11:+gt),nn(l.dev);else if(_t==="level")hi(x.mission)&&(x.fun=gt==="f",localStorage.setItem("air-fun",x.fun?1:0)),gt!=="f"&&(x.level=+gt,localStorage.setItem("air-level",gt)),nn(l.dev);else if(_t==="flip")l.flip=!l.flip,localStorage.setItem("air-flip",l.flip?1:0);else if(_t==="go"){if(!z(x.mission)){R[x.mission](),M=.3;return}nn(l.dev),l.mode="fly",l.paused=!1,s.whole(),S.start(),tt.set(0,0,-1).applyQuaternion(_.q),Y(),M=.4}else _t==="on"?(l.mode="fly",l.paused=!1,Dt.loud(),Y(),M=.3):_t==="menu"&&(l.mode="menu",l.paused=!1,Dt.loud(),s.whole(),S.menu(),d="go",M=.3)},$=()=>{l.mode==="fly"&&(l.mode="pause",l.paused=!0,d="on",M=.3,Dt.guns(!1),document.exitPointerLock?.())},Y=()=>{Q.on&&!on&&pn.domElement.requestPointerLock?.()?.catch?.(()=>{})},pt={},Q={on:!1,fire:!1,rocket:!1,mx:0,my:0,look:0,x:0,y:0,held:!1},tt=j(0,0,-1),dt=new Aa,ft=j(),Ct=new ei;addEventListener("keydown",et=>{if(!et.repeat&&(pt[et.code]=!0,!!Q.on)){if(et.code==="KeyP"&&(l.paused?X("on"):$()),l.mode==="fly"&&["KeyX","KeyE","Enter","NumpadEnter"].includes(et.code)&&(Q.rkey=et.code),et.code==="KeyQ"){let _t=pt.ArrowLeft||!pt.ArrowRight&&at.x<0?-1:1;S.spin(_t)&&Dt.whizz(j(3*_t,0,0))}if(l.mode!=="fly"){let _t={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[et.code];_t&&(d=h.next(d,..._t)),(et.code==="Enter"||et.code==="Space")&&X(d)}}}),addEventListener("keyup",et=>{pt[et.code]=!1,et.code===Q.rkey&&(Q.rkey="")}),addEventListener("blur",()=>{for(let et in pt)pt[et]=!1;Q.fire=Q.rocket=!1,Q.rkey=""});let Lt=pn.domElement;Lt.addEventListener("contextmenu",et=>et.preventDefault());let Ht=(et,_t)=>(dt.setFromCamera({x:et/innerWidth*2-1,y:1-_t/innerHeight*2},_n),Nt(dt.ray)),Nt=et=>{if(h.updateMatrixWorld(!0),Ct.setFromNormalAndCoplanarPoint(j(0,0,1).transformDirection(h.matrixWorld),j().setFromMatrixPosition(h.matrixWorld)),!et.intersectPlane(Ct,ft))return null;let _t=h.worldToLocal(ft.clone());return Math.abs(_t.x)<dr[0]/2&&Math.abs(_t.y)<dr[1]/2?h.at(_t.x,_t.y):null};Lt.addEventListener("mousemove",et=>{if(!on){if(document.pointerLockElement)Q.mx+=et.movementX,Q.my+=et.movementY;else if(l.mode!=="fly"){let _t=Ht(et.clientX,et.clientY);_t&&_t!==d&&Dt.hover(),_t&&(d=_t),Lt.style.cursor=_t?"pointer":""}}}),Lt.addEventListener("mousedown",et=>{if(!(on||!Q.on)){if(l.mode!=="fly"){let _t=Ht(et.clientX,et.clientY);_t&&X(_t);return}if(!document.pointerLockElement)return Y();et.button===2?Q.rocket=!0:Q.fire=!0}}),addEventListener("mouseup",et=>{et.button===2?Q.rocket=!1:Q.fire=!1}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&l.mode==="fly"&&Q.on&&!on&&$()});let Ot={id:null,x:0,y:0,sx:0,sy:0},Z=Nn("pad");Lt.addEventListener("touchstart",et=>{et.preventDefault();for(let _t of et.changedTouches)if(l.mode!=="fly"){let gt=Ht(_t.clientX,_t.clientY);gt&&X(gt)}else p.id===null&&(p.way=v.finger(_t.clientX,_t.clientY,_n))?Object.assign(p,{id:_t.identifier,y:_t.clientY,from:x.lever||0}):Ot.id===null&&Object.assign(Ot,{id:_t.identifier,x:_t.clientX,y:_t.clientY,sx:0,sy:0})},{passive:!1});for(let et of["touchend","touchcancel"])Lt.addEventListener(et,_t=>{for(let gt of _t.changedTouches)gt.identifier===p.id&&(p.id=null)});Lt.addEventListener("touchmove",et=>{et.preventDefault();for(let _t of et.changedTouches)if(_t.identifier===p.id){let gt=St(p.from+(p.y-_t.clientY)/(p.way/2),-1,1);x.lever=Math.abs(gt)<.12?0:gt,ge("speed")}else if(_t.identifier===Ot.id){let gt=Math.min(innerWidth,innerHeight)*.17;Ot.sx=St((_t.clientX-Ot.x)/gt,-1,1),Ot.sy=St((_t.clientY-Ot.y)/gt,-1,1)}},{passive:!1});for(let et of["touchend","touchcancel"])Lt.addEventListener(et,_t=>{for(let gt of _t.changedTouches)gt.identifier===Ot.id&&(Ot.id=null,Ot.sx=Ot.sy=0)});for(let[et,_t]of[["bfire","fire"],["brock","rocket"]]){Nn(et).addEventListener("touchstart",gt=>{gt.preventDefault(),Q[_t]=!0},{passive:!1});for(let gt of["touchend","touchcancel"])Nn(et).addEventListener(gt,()=>{Q[_t]=!1})}Nn("broll").addEventListener("touchstart",et=>{et.preventDefault(),S.spin(Ot.sx<0?-1:1)},{passive:!1}),Nn("bstop").addEventListener("touchstart",et=>{et.preventDefault(),$()},{passive:!1});let de=et=>[0,1].map(_t=>{let gt=pn.xr[et](_t);return gt.addEventListener("connected",Yt=>{gt.userData.side=Yt.data.handedness,gt.userData.src=Yt.data}),gt.addEventListener("disconnected",()=>{gt.userData.side=gt.userData.src=null}),ki.add(gt),gt}),Re=de("getControllerGrip"),Pe=de("getController"),Zt=(et,_t=Re)=>_t.find(gt=>gt.userData.side===et),cn=et=>Zt(et)?.userData.src?.gamepad;b=(et,_t)=>{for(let gt of["left","right"])cn(gt)?.hapticActuators?.[0]?.pulse?.(St(et),_t)};let ae=new re(new $s(.0025,.0025,1,6).rotateX(Math.PI/2).translate(0,0,-.5),new Zs({color:"#ffd98a",transparent:!0,opacity:.75,depthTest:!1})),pe=new re(new Sa(.016,20),new Zs({color:"#ffffff",depthTest:!1}));ae.renderOrder=31,pe.renderOrder=32,ae.visible=pe.visible=!1,yn.add(ae,pe);let W="right",L={},ot=null,at={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1},Mt=new ye,zt=new ye,Ut=new ye,ht=new ye,Tt=new Me,It=new Me,Jt=new Me,H=j(),xt=j(),Rt=j(),Vt=j(1,1,1),Wt=new Mn(0,0,0,"YXZ"),bt=j(0,1,0),ce=et=>{let _t=St((Math.abs(et)-.05)/.95);return Math.sign(et)*_t*(.68+.32*_t)},kt=et=>Math.abs(et)<.12?0:(et-Math.sign(et)*.12)/.88,Se=0,le=(et,_t)=>{Object.assign(at,{x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1});let gt=0;if(_t){let Yt=cn("left"),Qt=cn("right"),Ye=!!Qt?.buttons[4]?.pressed,He=!!Qt?.buttons[5]?.pressed,Gt=!!Yt?.buttons[5]?.pressed,Ft=!!Yt?.buttons[4]?.pressed,fe=(Qt?.buttons[0]?.value||0)>.5,At=(Yt?.buttons[0]?.value||0)>.5,ue=kt(Qt?.axes[2]||0),_e=kt(Qt?.axes[3]||0),Ue=kt(Yt?.axes[2]||0),ke=kt(Yt?.axes[3]||0),Ie=Zt("right"),je=!!ot;if((Qt?.buttons[1]?.value||0)>(ot?.3:.5)&&Ie&&l.mode==="fly"){ot||(ot={q:Ie.quaternion.clone().invert(),p:Ie.position.clone(),x:0,y:0});let Kn=ht.setFromAxisAngle(bt,-(Je?.y||0));zt.copy(ot.q).premultiply(Ie.quaternion),H.set(0,1,0).applyQuaternion(zt).applyQuaternion(Kn),xt.copy(Ie.position).sub(ot.p).applyQuaternion(Kn);let bi=tn(et,22);ot.x=$t(ot.x,ce(xt.x/.13+Math.atan2(H.x,H.y)/.75),bi),ot.y=$t(ot.y,ce(xt.z/.13+Math.atan2(H.z,H.y)/.7),bi),ue=ot.x,_e=ot.y,ge("grab")}else ot=null;if(je!==!!ot&&b(ot?.6:.25,ot?35:20),l.mode==="fly"){at.x=ue,gt=_e,at.yaw=Ue,at.thr=-ke,at.fire=fe,at.rocket=At||Ye||He;let Kn=Ft;Kn&&!L.k&&S.spin(ue<0?-1:1)&&Dt.whizz(j(2,0,0)),L.k=Kn,Gt&&!L.y&&$()}else{fe&&!L.tr&&(W==="right"?X(d):W="right"),At&&!L.tl&&(W==="left"?X(d):W="left");let Kn=Math.abs(ue)>Math.abs(Ue)?ue:Ue,bi=Math.abs(_e)>Math.abs(ke)?_e:ke,Qn=Math.max(Math.abs(Kn),Math.abs(bi))>.6;Qn&&!L.big&&(d=Math.abs(Kn)>Math.abs(bi)?h.next(d,Math.sign(Kn),0):h.next(d,0,Math.sign(bi)),L.stick=3),L.big=Qn,Gt&&!L.y&&l.mode==="pause"&&X("on")}Object.assign(L,{tr:fe,tl:At,y:Gt}),L.stick=(L.stick||0)-et}else if(Q.on){at.thr=(pt.KeyW?1:0)-(pt.KeyS?1:0),at.yaw=(pt.KeyD?1:0)-(pt.KeyA?1:0),at.fire=Q.fire||!!pt.Space,at.rocket=Q.rocket||!!Q.rkey;let Yt=(pt.ArrowRight?1:0)-(pt.ArrowLeft?1:0),Qt=(pt.ArrowDown?1:0)-(pt.ArrowUp?1:0);if(on)at.x=Math.sign(Ot.sx)*Math.abs(Ot.sx)**1.4,gt=Math.sign(Ot.sy)*Math.abs(Ot.sy)**1.4;else if(Yt||Qt)Q.kx=$t(Q.kx||0,Yt,tn(et,7)),Q.ky=$t(Q.ky||0,Qt,tn(et,7)),at.x=Q.kx,gt=Q.ky,tt.set(0,0,-1).applyQuaternion(_.q);else{Q.kx=Q.ky=0;let Ye=H.set(1,0,0).applyQuaternion(_n.getWorldQuaternion(Mt)),He=xt.set(0,1,0).applyQuaternion(Mt),Gt=.0021*(l.flip?-1:1);tt.addScaledVector(Ye,Q.mx*.0021).addScaledVector(He,-Q.my*Gt).normalize(),Rt.copy(tt).applyQuaternion(Ut.copy(_.q).invert()),Math.acos(St(-Rt.z,-1,1))>.62&&(Rt.set(Rt.x,Rt.y,0).normalize().multiplyScalar(Math.sin(.62)),Rt.z=-Math.cos(.62),tt.copy(Rt).applyQuaternion(_.q));let fe=Math.atan2(Rt.x,-Rt.z),At=Math.atan2(Rt.y,-Rt.z),ue=Math.abs(fe)<.02?0:fe;at.x=St(ue*3.4,-1,1),at.y=St(At*4.2,-.8,1),at.yaw=St(fe*5,-1,1),at.aimed=!0}}Q.mx=Q.my=0,Se=gt,at.aimed||(at.y=St(gt*(l.flip&&!ot?-1:1),-1,1)),(M>0||l.mode!=="fly")&&(at.fire=at.rocket=!1)},jt={right:new Me().makeBasis(j(0,1,0),j(0,0,-1),j(-1,0,0)),left:new Me().makeBasis(j(0,-1,0),j(0,0,-1),j(1,0,0)),flat:new Me().makeBasis(j(-1,0,0),j(0,0,-1),j(0,-1,0))},Ce=[0,0],ln=j(),Cn=j(),$n=(et,_t)=>{a.forEach((gt,Yt)=>{let Qt=gt.left?"left":"right",Ye=Zt(Qt),He=gt.left?s.lever:s.stick.a.visible?s.stick.a:s.stick.b;He.updateMatrix(),It.copy(He.matrix).multiply(Jt.makeTranslation(...gt.left?_i.left:_i.right)).multiply(Jt.makeRotationFromEuler(gt.left?_i.le:_i.re)).multiply(gt.left?jt.flat:jt.right),It.decompose(ln,Mt,Rt);let Gt=0;_t&&Ye?.visible&&Ye.position.lengthSq()>.001&&(Ye.updateMatrixWorld(!0),Jt.copy(Tt).invert().multiply(Ye.matrixWorld).multiply(jt[Qt]).decompose(Cn,zt,Rt),Gt=!gt.left&&ot?0:ln.distanceTo(Cn)>(gt.left?.4:.24)||l.mode!=="fly"?1:0),Ce[Yt]=$t(Ce[Yt],Gt,tn(et,9)),Ce[Yt]>.01&&(ln.lerp(Cn,Ce[Yt]),Mt.slerp(zt,Ce[Yt]));let Ft=gt.u;Ft.uM.value=Tt,Ft.uH.value.compose(ln,Mt,Vt),Ft.uOp.value=Ce[Yt]*.6,Ft.u0.value.set(0,-.116,-.025).applyMatrix4(Ft.uH.value);let fe=gt.left?-1:1;Ft.u2.value.set(fe*.2,-.27,.1),Ft.u1.value.copy(Ft.u2.value).add(Ft.u0.value).multiplyScalar(.5).add(H.set(fe*.13,-.12,.05))})},_i={right:j(0,.425,.031),left:j(.022,.15,0),re:new Mn(-.12,.25,0),le:new Mn(.25,0,0)},Bi=et=>{let _t=s.u.uN.value,gt=_.v*3.6,Yt=Math.max(0,_.p.y-0),Qt=H.set(0,0,-1).applyQuaternion(_.q),Ye=_.vel.y,He=Math.atan2(Qt.x,-Qt.z),Gt=x.falling?1:0,Ft=tn(et,6),fe=(_e,Ue)=>{_t[_e].x+=(Ue*sa-_t[_e].x)*Ft};fe(0,-150+300*St(gt/800)),_t[1].x=Yt%1e3/1e3*6.2832,_t[1].y=Yt/1e4*6.2832,fe(3,St(Ye/40,-1,1)*170),fe(4,St(_.bank,-1,1)*26),_t[4].y=$t(_t[4].y,St(-_.yaw*.5,-.3,.3),Ft),_t[5].x=He,fe(6,-135+270*(.25+.62*_.thr)*(Gt?.1:1)),fe(7,-135+270*(.42+.26*_.thr));let At=1-x.hull/be[x.kind].hull;fe(8,-135+270*(.66+At*.3)),fe(9,-135+270*(.68-At*.5)),fe(10,-135+270*(.86-x.t*4e-4));let ue=new Date;_t[11].x=ue.getMinutes()/60*6.2832,_t[11].y=(ue.getHours()%12/12+ue.getMinutes()/720)*6.2832,s.u.uAtt.value.set(Math.asin(St(Qt.y,-1,1)),_.bank),s.u.uWarn.value.set(At>.62&&x.t%.6<.3?1:.04,x.rockets>0?1:.04)},zs=(et,_t,gt,Yt)=>{for(let Qt=0;Qt<_t.n;Qt++)et.beginPath(),et.arc(gt*.78+((_t.n-1)/2-Qt)*78,Yt*.6,29,0,7),et.fillStyle=Qt<x.got?"#7dffb0":"rgba(125,255,176,.13)",et.fill(),et.strokeStyle="#7dffb0",et.lineWidth=5,et.stroke()},fr=()=>{let et=be[x.kind];if(x.mode==="menu"){s.words.forEach(At=>{At.visible=!1});return}s.words.forEach(At=>{At.visible=!0});let _t=(At,ue,_e)=>{let Ue=At.createLinearGradient(0,0,0,_e);Ue.addColorStop(0,"#26282a"),Ue.addColorStop(1,"#121314"),At.fillStyle=Ue,At.beginPath(),At.roundRect(2,2,ue-4,_e-4,22),At.fill(),At.strokeStyle="#5e6058",At.lineWidth=5,At.stroke();for(let[ke,Ie]of[[20,20],[ue-20,20],[20,_e-20],[ue-20,_e-20]])At.fillStyle="#8b887d",At.beginPath(),At.arc(ke,Ie,8,0,7),At.fill(),At.strokeStyle="#222",At.lineWidth=3,At.beginPath(),At.moveTo(ke-5,Ie-4),At.lineTo(ke+5,Ie+4),At.stroke()},gt="#e9e2c8",Yt=(At,ue,_e,Ue,ke,Ie=74,je=124)=>{let Kn=[...Ue],bi=Kn.reduce((ss,Hs)=>ss+(Hs==="."?24:Ie+6),0),Qn=ue-bi/2;for(let ss of Kn){if(ss==="."){At.fillStyle=gt,At.beginPath(),At.arc(Qn+11,_e+je/2-12,7,0,7),At.fill(),Qn+=24;continue}let Hs=At.createLinearGradient(0,_e-je/2,0,_e+je/2);Hs.addColorStop(0,"#77715c"),Hs.addColorStop(.3,"#f3ecd2"),Hs.addColorStop(.7,"#e6dcbb"),Hs.addColorStop(1,"#6a6450"),At.fillStyle=Hs,At.fillRect(Qn,_e-je/2,Ie,je),At.fillStyle=ke,di(At,je*.86),At.textAlign="center",At.fillText(ss,Qn+Ie/2,_e+5),Qn+=Ie+6}},Qt=(x.togo/1e3).toFixed(1),Ye=x.togo<5e3,He=x.mission===3?S.works.part:hi(x.mission)?S.lands[x.mission].part:0;s.words[0].draw([Qt,x.left,Ye,x.mission,He,x.free&&x.kills,x.free&&x.score,x.order?.id,x.got].join(),(At,ue,_e)=>{if(_t(At,ue,_e),At.fillStyle=gt,di(At,44),x.free){let ke=x.order;At.fillText(ke?ke.name:"\u05DE\u05D8\u05E8\u05D5\u05EA",ue*.78,_e*.21),At.fillText("\u05E0\u05D9\u05E7\u05D5\u05D3",ue*.32,_e*.21),ke?zs(At,ke,ue,_e):Yt(At,ue*.78,_e*.6,String(x.kills),"#1b1a16");let Ie=String(Math.round(x.score)),je=Ie.length>4?4.2/Ie.length:1;Yt(At,ue*.32,_e*.6,Ie,"#1b1a16",74*je,124*Math.max(.6,je));return}let Ue=hi(x.mission)?5:x.mission;if(At.fillText(x.soft&&x.order?x.order.name:["","\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD","\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA","\u05DE\u05D8\u05E8\u05D5\u05EA","\u05D0\u05D5\u05E0\u05D9\u05D5\u05EA","\u05DE\u05D8\u05E8\u05D5\u05EA"][Ue],ue*.78,_e*.21),At.fillText(["","\u05E7\u05F4\u05DE \u05DC\u05D2\u05E9\u05E8","\u05E7\u05F4\u05DE \u05DC\u05EA\u05D7\u05E0\u05D4","\u05D0\u05D7\u05D5\u05D6 \u05D4\u05E8\u05D5\u05E1","\u05E7\u05F4\u05DE \u05DC\u05D7\u05D5\u05E3","\u05D0\u05D7\u05D5\u05D6 \u05E0\u05E7\u05D9"][Ue],ue*.32,_e*.21),Ue===3||Ue===5){x.soft&&x.order?zs(At,x.order,ue,_e):Yt(At,ue*.78,_e*.6,String(x.left),"#1b1a16"),Yt(At,ue*.32,_e*.6,String(He),"#1b1a16");return}Yt(At,ue*.78,_e*.6,String(x.left),"#1b1a16"),Yt(At,ue*.32,_e*.6,Qt.padStart(4,"0"),Ye?"#b3220f":"#1b1a16")});let Gt=Math.round(St(x.hull/et.hull)*24),Ft=Math.round(x.heat*24),fe=Math.round((x.power||0)*24);s.words[1].draw([Gt,Ft,fe,x.heavy>0,x.rockets,x.lives,x.jam>0].join(),(At,ue,_e)=>{_t(At,ue,_e);let Ue=(ke,Ie,je,Kn)=>{At.fillStyle=gt,di(At,42),At.textAlign="right",At.fillText(ke,ue-38,Ie);let bi=40,Qn=ue-210;At.fillStyle="#060707",At.fillRect(bi,Ie-19,Qn,36);for(let ss=0;ss<24;ss++)At.fillStyle=ss<je?Kn:"rgba(233,226,200,.10)",At.fillRect(bi+Qn-(ss+1)*Qn/24+2,Ie-15,Qn/24-4,28)};Ue("\u05DE\u05D8\u05D5\u05E1",_e*.16,Gt,Gt>14?"#b9cf8a":Gt>7?"#f0b83f":"#f0573a"),Ue("\u05D7\u05D5\u05DD",_e*.36,Ft,x.jam>0?"#ff4a2a":"#e9964a"),Ue("\u05DB\u05D5\u05D7",_e*.56,fe,x.heavy>0?"#fff3b0":"#6fc7ff"),At.fillStyle=gt,di(At,42),At.textAlign="right",At.fillText("\u05E8\u05E7\u05D8\u05D5\u05EA",ue-38,_e*.81);for(let ke=0;ke<et.rockets;ke++){let Ie=ue-208-ke*34,je=_e*.81;At.fillStyle=ke<x.rockets?"#f0b83f":"rgba(233,226,200,.16)",At.beginPath(),At.moveTo(Ie,je-34),At.quadraticCurveTo(Ie+11,je-20,Ie+10,je-6),At.lineTo(Ie+10,je+18),At.lineTo(Ie+15,je+32),At.lineTo(Ie-15,je+32),At.lineTo(Ie-10,je+18),At.lineTo(Ie-10,je-6),At.quadraticCurveTo(Ie-11,je-20,Ie,je-34),At.fill()}for(let ke=0;ke<Math.max(0,x.lives);ke++){let Ie=52+ke*38,je=_e*.81;At.fillStyle=gt,At.fillRect(Ie-15,je-7,30,9),At.fillRect(Ie-3,je-22,6,42),At.fillRect(Ie-8,je+13,16,6)}At.textAlign="center"})},Xn=j(),E=j(),st=j(),Et=()=>{if(u.begin(),c.visible=!1,l.mode!=="fly"||x.falling)return u.end();Mt.copy(_n.getWorldQuaternion(zt)),st.set(0,0,-1).applyQuaternion(_.q),Xn.set(1,0,0).applyQuaternion(_.q),E.set(0,1,0).applyQuaternion(_.q);let et=null,_t=1e9,gt=Gt=>S.fun.want(Gt)?.3:1,Yt=[];for(let Gt of x.foes){if(Gt.state==="fall"||Gt.state==="gone")continue;H.copy(Gt.p).sub(_.p),Gt.car&&(H.y+=Gt.ground?1.2:2.5);let Ft=H.length(),fe=H.dot(st)/Ft;if(Gt.ground)fe>.5&&Ft<1700&&x.mark!==Gt&&Ft>140&&Yt.push([Ft*gt(Gt),H.clone().addScaledVector(E,5+Ft*.012).normalize(),S.fun.want(Gt)?"#7dffb0":""]),x.mark===Gt&&Ft>120&&u.put(1,H.clone().divideScalar(Ft),St(5/Ft,.012,.1),"#ffc94d",Mt,.95),Ft*gt(Gt)*(fe>.7?1:2.2)<_t&&(_t=Ft*gt(Gt)*(fe>.7?1:2.2),et={f:Gt,d:Ft,fr:fe,dir:H.clone().divideScalar(Ft)});else if(Gt.site){H.y+=be[Gt.k].mid[1],fe>.5&&x.mark!==Gt&&Ft>160&&Yt.push([(Ft+(Gt.extra?900:0))*gt(Gt),H.clone().addScaledVector(E,be[Gt.k].mid[1]*1.25+4+Ft*.008).normalize(),S.fun.want(Gt)?"#7dffb0":Gt.k==="nest"||Gt.k==="des"||Gt.k==="bunk"||Gt.k==="v2"?"#ff6a4a":"#ffd45e"]),x.mark===Gt&&Ft>150&&u.put(1,H.clone().normalize(),St(be[Gt.k].span*.62/Ft,.014,.2),"#ffc94d",Mt,.95);let At=(Ft*(fe>.7?1:2.2)+(Gt.extra?500:0))*gt(Gt);At<_t&&(_t=At,et={f:Gt,d:Ft,fr:fe,dir:H.clone().normalize()})}else if(Gt.car)fe>.2&&(x.mark===Gt?Ft>190:Gt.k==="flak"?Ft>150&&Ft<1700:Gt.k==="loco"&&Ft>330)&&u.put(1,H.clone().divideScalar(Ft),St(9/Ft,.009,.1),Gt.k==="flak"?"#ff6a4a":"#ffc94d",Mt,x.mark===Gt?.95:.6),Ft*gt(Gt)<_t&&(_t=Ft*gt(Gt),et={f:Gt,d:Ft,fr:fe,dir:H.clone().divideScalar(Ft)});else if(Gt.big||Ft<2500){let At=St(be[Gt.k].span*1.25/Ft,.01,.3);fe>.2&&(Ft>330||x.mark===Gt&&Ft>190)&&u.put(1,H.clone().divideScalar(Ft),At,Gt.big?"#ffc94d":"#ff6a4a",Mt,x.mark===Gt?.95:.55);let ue=Ft*gt(Gt)*(Gt.big?1:.45)*(fe>.75?1:1.5);ue<_t&&(_t=ue,et={f:Gt,d:Ft,fr:fe,dir:H.clone().divideScalar(Ft)})}}if(x.free||x.mission>2)for(let[Gt,Ft,fe]of Yt.sort((At,ue)=>At[0]-ue[0]).slice(0,7))u.put(3,Ft,.0075,fe||"#ffd45e",Mt,St(1.25-Gt/1900,.4,.95));let Qt=x.lead;if(Qt&&Qt.r<1150&&u.put(0,Qt.dir,.016,Qt.an<S.L().help*sa&&Qt.r<(Qt.f.big?1e3:480)?"#ff4a2a":"#ffffff",Mt,1),Qt&&Qt.r<1150){let Gt=1-(Qt.f.wound||0);u.put(5,Qt.dir,.025,Gt>.6?"#ffffff":Gt>.3?"#ffc94d":"#ff5a3a",Mt,.9,0,40,St(Gt)),x.bite>.05&&u.put(6,Qt.dir,.021+(1-x.bite)*.008,"#ffffff",Mt,x.bite)}if(x.hurt>.05&&x.from){xt.copy(x.from).sub(_.p);let Gt=xt.dot(Xn),Ft=xt.dot(E);u.put(7,st,.23,"#ff3a22",_.q,x.hurt*.9,Math.atan2(-Gt,Ft))}if(et)if(et.fr<.86){let Gt=et.dir.dot(Xn),Ft=et.dir.dot(E),fe=Math.hypot(Gt,Ft)||1,At=S.fun.want(et.f);(!x.mark||At&&!S.fun.want(x.mark))&&u.put(2,H.copy(st).addScaledVector(Xn,Gt/fe*.21).addScaledVector(E,Ft/fe*.21).normalize(),.036,At?"#7dffb0":et.f.big?"#ffc94d":"#ff6a4a",_.q,.95,Math.atan2(-Gt,Ft))}else{let Gt=x.mark?{dir:H.copy(x.mark.p).sub(_.p).normalize().clone(),d:x.mark.p.distanceTo(_.p)}:et;if(Gt.d>180){let Ft=Gt.d>950?(Gt.d/1e3).toFixed(1)+" \u05E7\u05F4\u05DE":Math.round(Gt.d/10)*10+" \u05DE\u05F3";c.draw(Ft,(At,ue,_e)=>{di(At,52),At.lineWidth=9,At.strokeStyle="rgba(8,12,18,.7)",At.strokeText(Ft,ue/2,_e/2),At.fillStyle="#fff",At.fillText(Ft,ue/2,_e/2)}),c.visible=!0;let fe=St(be[et.f.k].span*1.25/Gt.d,.01,.3);c.position.copy(Gt.dir).multiplyScalar(40).addScaledVector(xt.set(0,1,0).applyQuaternion(Mt),-(fe+.014)*40),c.quaternion.copy(Mt),c.scale.setScalar(3.4)}}{H.copy(S.mate.p).sub(_.p);let Gt=H.length();Gt>60&&Gt<1500&&H.dot(st)/Gt>.3&&u.put(3,H.divideScalar(Gt).clone().addScaledVector(E,.02),.007,"#8fd0ff",Mt,.75)}if(at.aimed&&!pn.xr.isPresenting&&u.put(4,tt,.021,"#ffffff",Mt,.8),x.free||x.mission===3||hi(x.mission))return u.end();let Ye=H.copy((x.mission===2||x.mission===4)&&S.T.ready?S.T.R.spot(S.T.R.end,xt):S.BRIDGE).sub(_.p),He=Ye.length();Ye.dot(st)/He>.3&&x.togo<12e3&&u.put(3,Ye.divideScalar(He).clone(),.012,"#6fd0ff",Mt,.9),u.end()},te=new Set(JSON.parse(localStorage.getItem("air-told")||"[]")),ge=et=>{te.has(et)||(te.add(et),localStorage.setItem("air-told",JSON.stringify([...te])))},Pt=0,rt=(et,_t)=>{if(l.mode!=="fly"||x.falling)return;let gt=(Ye,He,Gt)=>_t?Ye:on?Gt:He;if(Math.abs(at.x)>.3&&ge("fly"),at.thr&&ge("speed"),x.shots>12&&ge("gun"),x.rocketed&&ge("rocket"),x.spin>0&&ge("roll"),(Pt-=et)>0||m>-.6||x.t<5)return;let Yt=x.lead?.r??9999,Qt=[["grab",_t,"\u05DC\u05EA\u05E4\u05D5\u05E1 \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7: \u05DC\u05DC\u05D7\u05D5\u05E5 \u05E2\u05DC \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D1\u05D9\u05D3 \u05D9\u05DE\u05D9\u05DF \u05D5\u05DC\u05D4\u05D6\u05D9\u05D6"],["same",_t&&!!ot,"\u05D1\u05D0\u05D5\u05EA\u05D4 \u05D9\u05D3: \u05D4\u05D3\u05E7 \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 A \u05D0\u05D5 B \u05E8\u05E7\u05D8\u05D5\u05EA"],["fly",x.t>5,gt("\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D4\u05D6\u05D9\u05D6 \u05D0\u05EA \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA")],["gun",Yt<800,gt("\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05D0\u05E9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC")],["rocket",x.mission>1?Yt<1e3:Yt<420&&te.has("gun"),gt("A \u05D0\u05D5 B: \u05E8\u05E7\u05D8\u05D4","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D4","\u05E8\u05E7\u05D8\u05D4: \u05E4\u05D9\u05E6\u05D5\u05E5 \u05D2\u05D3\u05D5\u05DC")],["speed",x.t>16&&te.has("gun"),gt("\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","W \u05D5-S: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05EA \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA")],["roll",x.hurt>0&&te.has("gun"),gt("\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! X \u05D1\u05D9\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! Q: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! \u05D2\u05DC\u05D2\u05D5\u05DC: \u05DC\u05D4\u05EA\u05D7\u05DE\u05E7")]].find(([Ye,He])=>He&&!te.has(Ye));Qt&&(Qt[0]==="same"&&ge("same"),y(Qt[2],Qt[0]==="grab"||Qt[0]==="same"?4:2.6,"#bfe6ff"),Pt=7)},oe=0,ee=+(localStorage.getItem("air-scale")||1),Ne=1,we=1,me=0,Je=null,Qe=0,N=0,nt=0,yt=0,ct=0,mt=0,Xt=0,se=j(),Kt=new URLSearchParams(location.search).has("fps");function ne(et){let _t=et-Qe,gt=St(_t/1e3||.014,.001,.045);Qe=et;let Yt=pn.xr.isPresenting;if(Yt&&(ct++,(mt+=_t)>2e3)){let Ft=ct/mt*1e3;Kt&&y(`${Math.round(Ft)}`,1.2),Ft<64&&l.mode==="fly"&&(e.share>.45?e.share-=.2:oe<1?oe=1:++Xt>3&&(Xt=0,localStorage.setItem("air-scale",Math.max(.7,ee-.1).toFixed(2)))),ct=mt=0}if(M-=gt,le(gt,Yt),!l.paused){if(N+=gt,xi.uT.value=N,Ne=x.slow>0?.34:1,x.slow=(x.slow||0)-gt,Ne<1&&we>.95&&Dt.slow(),we=$t(we,Ne,tn(gt,Ne<1?22:5)),x.lead&&!at.aimed&&x.lead.r<900&&x.lead.an<5*sa){let Ft=$t(.5,1,St(x.lead.an/(5*sa)));at.x*=Ft,at.y*=Ft}if(S.update(gt*we,at),(x.mission===2||x.mission===9)&&S.T.ready&&l.mode==="fly"&&S.T.head){let Ft=S.T.head;Dt.train(Ft.state==="fly"?H.copy(Ft.p).sub(_.p):null,Ft.v)}else Dt.train(null);r.wind(_.vel,l.mode==="fly"?St((_.v-60)/110):.4)}let Qt=x.shake*(Yt?.35:1)+x.rough*(Yt?.12:.35);if(se.set(F(-1,1),F(-1,1),F(-1,1)).multiplyScalar(l.paused?0:Qt*.008+(_.pull>3?.001:3e-4)),l.paused||(se.z+=x.kick*(Yt?.0035:.01),se.y+=x.kick*.0016),Yt){!Je&&_n.position.lengthSq()>.001&&(H.set(0,0,-1).applyQuaternion(_n.quaternion),Je={p:_n.position.clone(),y:Math.atan2(-H.x,-H.z)});let Ft=Je||{p:j(0,1.6,0),y:0};Mt.setFromAxisAngle(bt,-Ft.y),ki.quaternion.copy(_.q).multiply(Mt),ki.position.copy(Ft.p).applyQuaternion(ki.quaternion).multiplyScalar(-1).add(se)}else{ki.quaternion.copy(_.q),ki.position.copy(se),_n.position.set(0,0,0),Rt.copy(tt).applyQuaternion(Ut.copy(_.q).invert());let Ft=at.aimed&&l.mode==="fly"?St(Math.atan2(Rt.x,-Rt.z),-.6,.6)*.5:at.x*.1,fe=at.aimed&&l.mode==="fly"?St(Math.atan2(Rt.y,-Rt.z),-.6,.6)*.45:at.y*.06,At=tn(gt,7);Q.x=$t(Q.x,l.mode==="fly"?-Ft:0,At),Q.y=$t(Q.y,l.mode==="fly"?fe:-.03,At),_n.rotation.set(Q.y-.045,Q.x+se.x*1.2,se.y,"YXZ"),pt.KeyC&&(_n.rotation.y+=Math.PI*.8)}x.mission>1&&ki.position.addScaledVector(xt.set(0,1,0).applyQuaternion(_.q),.05),ki.updateMatrixWorld(!0),_n.isXR=Yt,xi.uO.value.copy(_.p),Tt.makeRotationFromQuaternion(_.q);let Ye=e.inside(_.p);xi.uWhite.value=Ye*Ye*.03,Ye>.3&&(x.shake=Math.max(x.shake,.14*Ye)),xi.uGlow.value.setRGB(1,.62,.3).multiplyScalar(Math.max(0,x.flash-.35)*.9),s.pose(Tt,_.q,at.x,at.aimed?at.y:Se,.5+.5*(x.lever||0)),s.u.uFlash.value=Math.min(1.4,x.flash),s.sight.uHit.value=x.lead&&x.lead.an<S.L().help*sa&&x.lead.r<(x.lead.f.big?1e3:480)?1:0,Bi(gt),fr(),$n(gt,Yt);let He=n.own[x.kind],Gt=be[x.kind].eye;if(It.copy(Tt).multiply(Jt.makeTranslation(-Gt[0],-Gt[1]-.06,-Gt[2])),He.matrix.copy(It),He.matrixWorldNeedsUpdate=!0,He.material.uniforms.uSoot.value=St(1-x.hull/be[x.kind].hull-.3),n.begin(),S.draw(),r.flush(),l.mode==="menu"&&(zt.setFromAxisAngle(bt,.62+Math.sin(N*.35)*.22).premultiply(_.q).multiply(Mt.setFromAxisAngle(H.set(0,0,1),.32+Math.sin(N*.5)*.12)),xt.set(Math.sin(N*.4)*.6,6.1+Math.sin(N*.7)*.25,-19).applyQuaternion(_.q).add(_.p),H.set(...be[x.kind].props[0].slice(0,2),0).applyQuaternion(zt),xt.sub(H),n.put(x.kind,xt,zt,_.p,{fine:!0})),n.spin(x.kind,It),n.end(),l.paused||r.update(gt*we,_.p,e.h),e.update(gt,_.p,_n),S.train.ready&&S.train.R.update(_.p,_n),Et(),h.visible=l.mode!=="fly",h.visible&&(h.paint(x,d,l),H.set(0,l.mode==="menu"?-.12:.05,Yt?-2.5:-2.05).applyQuaternion(_.q),h.position.copy(H),h.quaternion.copy(_.q),!Yt&&_n.aspect<1.62&&h.position.copy(H.multiplyScalar(1.62/_n.aspect))),ae.visible=pe.visible=!1,Yt&&h.visible){let Ft=Zt(W,Pe);if(Ft?.visible){Ft.updateMatrixWorld(!0),dt.ray.origin.setFromMatrixPosition(Ft.matrixWorld),dt.ray.direction.set(0,0,-1).transformDirection(Ft.matrixWorld);let fe=Nt(dt.ray);ae.position.copy(dt.ray.origin),ae.quaternion.setFromRotationMatrix(Ft.matrixWorld),ae.scale.z=fe===null?1.2:ft.distanceTo(dt.ray.origin),ae.visible=!0,fe!==null&&(pe.visible=!0,pe.position.copy(ft),pe.quaternion.copy(h.quaternion),fe&&!(L.stick>0)&&(fe!==d&&(b(.25,20),Dt.hover()),d=fe))}}if(l.paused||v.draw(gt,{v:_.v,mark:x.mission>1?0:ia[x.level].slow,lever:x.lever||0,moving:l.mode==="fly"&&(at.thr||p.id!==null),on:l.mode==="fly",xr:Yt,half:Math.tan(_n.fov*sa/2)*_n.aspect},Ft=>{l.mode==="fly"&&(Dt.hover(),b(Ft===0||Math.abs(Ft)===10?.7:.3,Ft===0?45:18))}),rt(gt,Yt),m-=gt,f.visible=m>0&&!h.visible,f.visible){f.position.set(0,Yt?1.15:.98,-4.4).applyQuaternion(_.q),f.quaternion.copy(_.q),f.material.uniforms.a.value=St(m*3);{let Ft=o-m;f.scale.setScalar(1+.35*Math.exp(-Ft*14)-.06*Math.exp(-Ft*5))}}k.material.uniforms.d.value=x.dark,k.material.uniforms.h.value=x.hurt,k.material.uniforms.g.value=St((_.pull-5)*.22,0,.7),k.visible=x.dark>.002||x.hurt>.002||_.pull>5,st.set(0,0,-1).applyQuaternion(_n.getWorldQuaternion(Mt)),E.set(0,1,0).applyQuaternion(Mt),Dt.ears(st,E),Dt.air(l.mode==="fly"&&!l.paused?Math.max(x.rough*.8,St(x.shake)*.3,xi.uWhite.value>.004?.4:0):0,l.mode==="fly"&&!l.paused&&!x.falling&&x.hull<be[x.kind].hull*.3),(me-=gt)<0&&(me=.06,Dt.others(l.paused||l.mode!=="fly"?[]:x.foes.filter(Ft=>Ft.state!=="gone"&&!Ft.car).map(Ft=>({d:Ft.p.distanceToSquared(_.p),f:Ft})).sort((Ft,fe)=>Ft.d-fe.d).slice(0,3).filter(Ft=>Ft.d<49e4).map(({f:Ft})=>({big:Ft.big,p:Ft.p.clone().sub(_.p),v:(Ft.vel&&Ft.state==="fall"?Ft.vel:Ft.v2||Ft.v).clone().sub(_.vel)})))),Dt.fly(.45+_.thr*.5,_.thr,_.v,_.pull,l.mode==="fly"&&x.hull<be[x.kind].hull*.38?1:0,l.paused?.15:x.falling?.5:1),Yt&&l.mode==="fly"&&Math.random()<.2&&b(.04+_.thr*.05,16),Z&&(Z.hidden=!(on&&Q.on&&l.mode==="fly")),Yt||(Lt.style.cursor=l.mode==="fly"?"none":Lt.style.cursor==="none"?"":Lt.style.cursor),(!an||nt++%(oe?5:2)===0)&&s.shade(_.q),pn.render(yn,_n)}let ve=["\u05DC\u05D4\u05D7\u05D6\u05D9\u05E7 \u05D0\u05EA \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D1\u05D9\u05D3 \u05D9\u05DE\u05D9\u05DF: \u05EA\u05D5\u05E4\u05E1\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7. \u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05DC\u05D9\u05DA: \u05DC\u05DE\u05E2\u05DC\u05D4, \u05DC\u05D3\u05D7\u05D5\u05E3: \u05DC\u05DE\u05D8\u05D4","\u05D1\u05D0\u05D5\u05EA\u05D4 \u05D9\u05D3: \u05D4\u05D3\u05E7 \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 A \u05D0\u05D5 B \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 X \u05D1\u05D9\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05E7\u05D3\u05D9\u05DE\u05D4 \u05DE\u05D4\u05E8, \u05D0\u05D7\u05D5\u05E8\u05D4 \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],Ee=["\u05D4\u05E2\u05DB\u05D1\u05E8: \u05DC\u05D0\u05DF \u05DC\u05D8\u05D5\u05E1 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA","W \u05DE\u05D4\u05E8, S \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 Q: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA \xB7 P: \u05D4\u05E4\u05E1\u05E7\u05D4","C: \u05DE\u05D1\u05D8 \u05DC\u05D0\u05D7\u05D5\u05E8 \xB7 \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05D7\u05E6\u05D9\u05DD, \u05E8\u05D5\u05D5\u05D7, \u05D5-X \u05D0\u05D5 Enter \u05DC\u05E8\u05E7\u05D8\u05D5\u05EA","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],qe=["\u05D0\u05E6\u05D1\u05E2 \u05D1\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA","\u05DE\u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \u05D5\u05E8\u05E7\u05D8\u05D5\u05EA \xB7 \u05DC\u05DE\u05E2\u05DC\u05D4 \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D2\u05DC\u05D2\u05D5\u05DC","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],he="\u05D4\u05E8\u05E7\u05D8\u05D5\u05EA \u05D4\u05DF \u05D4\u05E0\u05E9\u05E7 \u05D4\u05E2\u05D9\u05E7\u05E8\u05D9. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D7\u05D6\u05D9\u05E7 \u05D0\u05EA \u05D4\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D5\u05DC\u05D9\u05E8\u05D5\u05EA \u05DB\u05DE\u05D4 \u05D1\u05E8\u05E6\u05E3",Ge=et=>[...et.slice(0,-1),he],nn=et=>{l.dev=et;let _t=x.mission>1&&x.mission!==9,gt=x.mission===9||hi(x.mission)&&x.fun,Yt=et==="vr"?ve:on?qe:Ee;l.help=gt?[...Yt.slice(0,-1),"\u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA. \u05DC\u05E8\u05D3\u05D5\u05E3, \u05DC\u05D9\u05E8\u05D5\u05EA \u05D5\u05DC\u05D9\u05D4\u05E0\u05D5\u05EA"]:_t?Ge(Yt):Yt,l.how=et==="vr"?"\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05EA\u05E4\u05D5\u05E1 \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \xB7 \u05D4\u05D3\u05E7: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 A \u05D0\u05D5 B: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 X \u05D1\u05D9\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D2\u05DC\u05D2\u05D5\u05DC \xB7 \u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA":on?"\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D9\u05E8\u05D9 \u05D5\u05E8\u05E7\u05D8\u05D5\u05EA":"\u05E2\u05DB\u05D1\u05E8: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC"};nn("pc"),h.pics=n.photos(pn),h.map=e.photo(),h.map2=e.photo2(),h.map3=e.photo3(),h.map4=e.photo4(),hi(x.mission)&&(h.place=ea[x.mission].chart()),h.visible=f.visible=c.visible=!1,pn.setAnimationLoop(ne),Nn("say").textContent="\u05D0\u05EA\u05D4 \u05D1\u05EA\u05D0 \u05D4\u05D8\u05D9\u05D9\u05E1. \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD, \u05E8\u05DB\u05D1\u05EA, \u05DE\u05E4\u05E2\u05DC, \u05E6\u05D9, \u05E9\u05D9\u05E9\u05D4 \u05D9\u05E2\u05D3\u05D9\u05DD \u05DC\u05E0\u05E7\u05D5\u05EA, \u05D0\u05D5 \u05D8\u05D9\u05E1\u05D4 \u05D7\u05D5\u05E4\u05E9\u05D9\u05EA.",Nn("pc").disabled=!1;for(let[et,_t]of[["day",0],["eve",1]])Nn(et).classList.toggle("on",!!_t===Wa),Nn(et).onclick=()=>{if(!!_t!==Wa){try{localStorage.setItem("air-eve",_t?"1":"0")}catch{}location.reload()}};let sn=et=>{Nn("page").hidden=!et,Nn("page").style.display=et?"":"none"};Nn("pc").onclick=()=>{Dt.start(),Q.on=!0,nn("pc"),sn(!1),on&&document.documentElement.requestFullscreen?.()?.then?.(()=>screen.orientation?.lock?.("landscape")?.catch?.(()=>{}))?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(Nn("vr").hidden=!1,Nn("vr").disabled=!1,Nn("vr").onclick=async()=>{Dt.start();let et;try{et=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]})}catch(_t){return Oi(_t)}sn(!1),Q.on=!1,Je=null,nn("vr"),et.addEventListener("end",()=>{sn(!0),ah(),l.mode==="fly"&&$()}),et.addEventListener("visibilitychange",()=>{et.visibilityState==="hidden"&&$()}),pn.xr.setFramebufferScaleFactor(ee);try{await pn.xr.setSession(et),pn.xr.setFoveation(1)}catch(_t){Oi(_t),et.end().catch(()=>{});return}try{et.supportedFrameRates?.includes(72)&&et.updateTargetFrameRate(72)?.catch?.(()=>{})}catch{}pn.xr.getReferenceSpace()?.addEventListener?.("reset",()=>{Je=null})}),window.air={pick:C,TH:v,get R(){return S.train.R},sound:Dt,r:pn,scene:yn,cam:_n,rig:ki,W:e,C:s,F:S,G:x,me:_,S:l,fx:r,U:xi,pc:Q,keys:pt,H:a,HOLD:_i,B:h,inp:at,aim:tt,press:X,pause:$,tick:ne,dress:I,craft:n,V:j,home:()=>Je,over:()=>d}})().catch(i=>{Nn("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
