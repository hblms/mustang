(()=>{var ku=0,cc=1,Bu=2;var Jr=1,zu=2,mr=3,Ui=0,Cn=1,Yt=2,Ds=0,wn=1,uc=2,hc=3,dc=4,Pn=5;var Ns=100,Hu=101,Vu=102,Gu=103,Wu=104,qu=200,Qr=201,Xu=202,Yu=203,fc=204,gr=205,Zu=206,$u=207,Ku=208,Ju=209,Qu=210,ju=211,eh=212,th=213,nh=214,Xa=0,Ya=1,Za=2,lr=3,$a=4,Ka=5,Ja=6,Qa=7,pc=0,ih=1,sh=2,ci=0,mc=1,gc=2,vc=3,xc=4,yc=5,_c=6,bc=7;var Mc=300,$i=301,hs=302,jr=303,ea=304,cr=1e3,Ci=1001,ja=1002,gn=1003,So=1004;var Sc=1005;var Dn=1006,rh=1007;var Us=1008;var Gn=1009,wc=1010,Tc=1011,vr=1012,wo=1013,Qn=1014,jn=1015,ei=1016,To=1017,Eo=1018,Fs=1020,Ec=35902,Ac=35899,Rc=1021,Cc=1022,yi=1023,Ii=1026,Fi=1027,ta=1028,Ao=1029,ds=1030,Ro=1031;var Co=1033,na=33776,ia=33777,sa=33778,ra=33779,Po=35840,Io=35841,Lo=35842,Do=35843,No=36196,Uo=37492,Fo=37496,Oo=37488,ko=37489,aa=37490,Bo=37491,zo=37808,Ho=37809,Vo=37810,Go=37811,Wo=37812,qo=37813,Xo=37814,Yo=37815,Zo=37816,$o=37817,Ko=37818,Jo=37819,Qo=37820,jo=37821,el=36492,tl=36494,nl=36495,il=36283,sl=36284,oa=36285,rl=36286;var Ur=2300,eo=2301,Wa=2302,nc=2303,ic=2400,sc=2401,rc=2402;var ah=3200;var Pc=0,oh=1,Ki="",bn="srgb",Fr="srgb-linear",Or="linear",en="srgb";var qa=7680;var lh=519,ch=512,uh=513,hh=514,la=515,dh=516,fh=517,Ic=518,Lc=519,ph=35044,Hn=35048;var Dc="300 es",oi=2e3,kr=2001;function qd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Xd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xd.Float16Array=Float16Array);function Yd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mh(){let i=Br("canvas");return i.style.display="block",i}var du={},ur=null;function Nc(...i){let e="THREE."+i.shift();ur?ur("log",e,...i):console.log(e,...i)}function gh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function It(...i){i=gh(i);let e="THREE."+i.shift();if(ur)ur("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Et(...i){i=gh(i);let e="THREE."+i.shift();if(ur)ur("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Pi(...i){let e=i.join(" ");e in du||(du[e]=!0,It(...i))}function vh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var xh={[Xa]:Xa,[Za]:Ja,[$a]:$a,[lr]:Ka,[Ya]:Ya,[Ja]:Za,[Qa]:Qa,[Ka]:lr},Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Dl=Math.PI/180,to=180/Math.PI;function ca(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function qt(i,e,t){return Math.max(e,Math.min(t,i))}function Zd(i,e){return(i%e+e)%e}function Nl(i,e,t){return(1-t)*i+t*e}function al(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $d(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Kd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ft=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qt(this.x,e.x,t.x),this.y=qt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qt(this.x,e,t),this.y=qt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let u=n[s+0],h=n[s+1],p=n[s+2],c=n[s+3],o=r[a+0],_=r[a+1],f=r[a+2],E=r[a+3];if(c!==E||u!==o||h!==_||p!==f){let v=u*o+h*_+p*f+c*E;v<0&&(o=-o,_=-_,f=-f,E=-E,v=-v);let d=1-l;if(v<.9995){let y=Math.acos(v),M=Math.sin(y);d=Math.sin(d*y)/M,l=Math.sin(l*y)/M,u=u*d+o*l,h=h*d+_*l,p=p*d+f*l,c=c*d+E*l}else{u=u*d+o*l,h=h*d+_*l,p=p*d+f*l,c=c*d+E*l;let y=1/Math.sqrt(u*u+h*h+p*p+c*c);u*=y,h*=y,p*=y,c*=y}}e[t]=u,e[t+1]=h,e[t+2]=p,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],u=n[s+1],h=n[s+2],p=n[s+3],c=r[a],o=r[a+1],_=r[a+2],f=r[a+3];return e[t]=l*f+p*c+u*_-h*o,e[t+1]=u*f+p*o+h*c-l*_,e[t+2]=h*f+p*_+l*o-u*c,e[t+3]=p*f-l*c-u*o-h*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,u=Math.sin,h=l(n/2),p=l(s/2),c=l(r/2),o=u(n/2),_=u(s/2),f=u(r/2);switch(a){case"XYZ":this._x=o*p*c+h*_*f,this._y=h*_*c-o*p*f,this._z=h*p*f+o*_*c,this._w=h*p*c-o*_*f;break;case"YXZ":this._x=o*p*c+h*_*f,this._y=h*_*c-o*p*f,this._z=h*p*f-o*_*c,this._w=h*p*c+o*_*f;break;case"ZXY":this._x=o*p*c-h*_*f,this._y=h*_*c+o*p*f,this._z=h*p*f+o*_*c,this._w=h*p*c-o*_*f;break;case"ZYX":this._x=o*p*c-h*_*f,this._y=h*_*c+o*p*f,this._z=h*p*f-o*_*c,this._w=h*p*c+o*_*f;break;case"YZX":this._x=o*p*c+h*_*f,this._y=h*_*c+o*p*f,this._z=h*p*f-o*_*c,this._w=h*p*c-o*_*f;break;case"XZY":this._x=o*p*c-h*_*f,this._y=h*_*c-o*p*f,this._z=h*p*f+o*_*c,this._w=h*p*c+o*_*f;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],u=t[9],h=t[2],p=t[6],c=t[10],o=n+l+c;if(o>0){let _=.5/Math.sqrt(o+1);this._w=.25/_,this._x=(p-u)*_,this._y=(r-h)*_,this._z=(a-s)*_}else if(n>l&&n>c){let _=2*Math.sqrt(1+n-l-c);this._w=(p-u)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+h)/_}else if(l>c){let _=2*Math.sqrt(1+l-n-c);this._w=(r-h)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(u+p)/_}else{let _=2*Math.sqrt(1+c-n-l);this._w=(a-s)/_,this._x=(r+h)/_,this._y=(u+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,u=t._y,h=t._z,p=t._w;return this._x=n*p+a*l+s*h-r*u,this._y=s*p+a*u+r*l-n*h,this._z=r*p+a*h+n*u-s*l,this._w=a*p-n*l-s*u-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let u=1-t;if(l<.9995){let h=Math.acos(l),p=Math.sin(h);u=Math.sin(u*h)/p,t=Math.sin(t*h)/p,this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+a*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fe=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,u=e.w,h=2*(a*s-l*n),p=2*(l*t-r*s),c=2*(r*n-a*t);return this.x=t+u*h+a*c-l*p,this.y=n+u*p+l*h-r*c,this.z=s+u*c+r*p-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qt(this.x,e.x,t.x),this.y=qt(this.y,e.y,t.y),this.z=qt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qt(this.x,e,t),this.y=qt(this.y,e,t),this.z=qt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,u=t.z;return this.x=s*u-r*l,this.y=r*a-n*u,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ul.copy(this).projectOnVector(e),this.sub(Ul)}reflect(e){return this.sub(Ul.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ul=new fe,fu=new At,Dt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,u,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,u,h)}set(e,t,n,s,r,a,l,u,h){let p=this.elements;return p[0]=e,p[1]=s,p[2]=l,p[3]=t,p[4]=r,p[5]=u,p[6]=n,p[7]=a,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],u=n[6],h=n[1],p=n[4],c=n[7],o=n[2],_=n[5],f=n[8],E=s[0],v=s[3],d=s[6],y=s[1],M=s[4],g=s[7],x=s[2],b=s[5],m=s[8];return r[0]=a*E+l*y+u*x,r[3]=a*v+l*M+u*b,r[6]=a*d+l*g+u*m,r[1]=h*E+p*y+c*x,r[4]=h*v+p*M+c*b,r[7]=h*d+p*g+c*m,r[2]=o*E+_*y+f*x,r[5]=o*v+_*M+f*b,r[8]=o*d+_*g+f*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],u=e[6],h=e[7],p=e[8];return t*a*p-t*l*h-n*r*p+n*l*u+s*r*h-s*a*u}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],u=e[6],h=e[7],p=e[8],c=p*a-l*h,o=l*u-p*r,_=h*r-a*u,f=t*c+n*o+s*_;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/f;return e[0]=c*E,e[1]=(s*h-p*n)*E,e[2]=(l*n-s*a)*E,e[3]=o*E,e[4]=(p*t-s*u)*E,e[5]=(s*r-l*t)*E,e[6]=_*E,e[7]=(n*u-h*t)*E,e[8]=(a*t-n*r)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let u=Math.cos(r),h=Math.sin(r);return this.set(n*u,n*h,-n*(u*a+h*l)+a+e,-s*h,s*u,-s*(-h*a+u*l)+l+t,0,0,1),this}scale(e,t){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Fl.makeScale(e,t)),this}rotate(e){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Fl.makeRotation(-e)),this}translate(e,t){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Fl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fl=new Dt,pu=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jd(){let i={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===en&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===en&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fr]:{primaries:e,whitePoint:n,transfer:Or,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:n,transfer:en,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var Wt=Jd();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,no=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=Br("canvas")),Zs.width=e.width,Zs.height=e.height;let s=Zs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qd=0,hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=ca(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Ol(s[a].image)):r.push(Ol(s[a]))}else r=Ol(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?no.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var jd=0,kl=new fe,Nn=class i extends Li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=Dn,a=Us,l=yi,u=Gn,h=i.DEFAULT_ANISOTROPY,p=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=ca(),this.name="",this.source=new hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=u,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){It(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){It(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cr:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cr:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Mc;Nn.DEFAULT_ANISOTROPY=1;var rn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=qt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,u=e.elements,h=u[0],p=u[4],c=u[8],o=u[1],_=u[5],f=u[9],E=u[2],v=u[6],d=u[10];if(Math.abs(p-o)<.01&&Math.abs(c-E)<.01&&Math.abs(f-v)<.01){if(Math.abs(p+o)<.1&&Math.abs(c+E)<.1&&Math.abs(f+v)<.1&&Math.abs(h+_+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(h+1)/2,g=(_+1)/2,x=(d+1)/2,b=(p+o)/4,m=(c+E)/4,S=(f+v)/4;return M>g&&M>x?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=m/n):g>x?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=b/s,r=S/s):x<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),n=m/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((v-f)*(v-f)+(c-E)*(c-E)+(o-p)*(o-p));return Math.abs(y)<.001&&(y=1),this.x=(v-f)/y,this.y=(c-E)/y,this.z=(o-p)/y,this.w=Math.acos((h+_+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qt(this.x,e.x,t.x),this.y=qt(this.y,e.y,t.y),this.z=qt(this.z,e.z,t.z),this.w=qt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qt(this.x,e,t),this.y=qt(this.y,e,t),this.z=qt(this.z,e,t),this.w=qt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],u=l.images?l.images[0]:l.image;u.width=e,u.height=t,u.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=u.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new hr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends io{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zr=class extends Nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var so=class extends Nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var bt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,u,h,p,c,o,_,f,E,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,u,h,p,c,o,_,f,E,v)}set(e,t,n,s,r,a,l,u,h,p,c,o,_,f,E,v){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=l,d[13]=u,d[2]=h,d[6]=p,d[10]=c,d[14]=o,d[3]=_,d[7]=f,d[11]=E,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),a=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),u=Math.cos(s),h=Math.sin(s),p=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){let o=a*p,_=a*c,f=l*p,E=l*c;t[0]=u*p,t[4]=-u*c,t[8]=h,t[1]=_+f*h,t[5]=o-E*h,t[9]=-l*u,t[2]=E-o*h,t[6]=f+_*h,t[10]=a*u}else if(e.order==="YXZ"){let o=u*p,_=u*c,f=h*p,E=h*c;t[0]=o+E*l,t[4]=f*l-_,t[8]=a*h,t[1]=a*c,t[5]=a*p,t[9]=-l,t[2]=_*l-f,t[6]=E+o*l,t[10]=a*u}else if(e.order==="ZXY"){let o=u*p,_=u*c,f=h*p,E=h*c;t[0]=o-E*l,t[4]=-a*c,t[8]=f+_*l,t[1]=_+f*l,t[5]=a*p,t[9]=E-o*l,t[2]=-a*h,t[6]=l,t[10]=a*u}else if(e.order==="ZYX"){let o=a*p,_=a*c,f=l*p,E=l*c;t[0]=u*p,t[4]=f*h-_,t[8]=o*h+E,t[1]=u*c,t[5]=E*h+o,t[9]=_*h-f,t[2]=-h,t[6]=l*u,t[10]=a*u}else if(e.order==="YZX"){let o=a*u,_=a*h,f=l*u,E=l*h;t[0]=u*p,t[4]=E-o*c,t[8]=f*c+_,t[1]=c,t[5]=a*p,t[9]=-l*p,t[2]=-h*p,t[6]=_*c+f,t[10]=o-E*c}else if(e.order==="XZY"){let o=a*u,_=a*h,f=l*u,E=l*h;t[0]=u*p,t[4]=-c,t[8]=h*p,t[1]=o*c+E,t[5]=a*p,t[9]=_*c-f,t[2]=f*c-_,t[6]=l*p,t[10]=E*c+o}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ef,e,tf)}lookAt(e,t,n){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ts.crossVectors(n,Zn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ts.crossVectors(n,Zn)),ts.normalize(),ya.crossVectors(Zn,ts),s[0]=ts.x,s[4]=ya.x,s[8]=Zn.x,s[1]=ts.y,s[5]=ya.y,s[9]=Zn.y,s[2]=ts.z,s[6]=ya.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],u=n[8],h=n[12],p=n[1],c=n[5],o=n[9],_=n[13],f=n[2],E=n[6],v=n[10],d=n[14],y=n[3],M=n[7],g=n[11],x=n[15],b=s[0],m=s[4],S=s[8],C=s[12],A=s[1],D=s[5],L=s[9],F=s[13],k=s[2],W=s[6],U=s[10],T=s[14],H=s[3],B=s[7],V=s[11],$=s[15];return r[0]=a*b+l*A+u*k+h*H,r[4]=a*m+l*D+u*W+h*B,r[8]=a*S+l*L+u*U+h*V,r[12]=a*C+l*F+u*T+h*$,r[1]=p*b+c*A+o*k+_*H,r[5]=p*m+c*D+o*W+_*B,r[9]=p*S+c*L+o*U+_*V,r[13]=p*C+c*F+o*T+_*$,r[2]=f*b+E*A+v*k+d*H,r[6]=f*m+E*D+v*W+d*B,r[10]=f*S+E*L+v*U+d*V,r[14]=f*C+E*F+v*T+d*$,r[3]=y*b+M*A+g*k+x*H,r[7]=y*m+M*D+g*W+x*B,r[11]=y*S+M*L+g*U+x*V,r[15]=y*C+M*F+g*T+x*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],u=e[9],h=e[13],p=e[2],c=e[6],o=e[10],_=e[14],f=e[3],E=e[7],v=e[11],d=e[15],y=u*_-h*o,M=l*_-h*c,g=l*o-u*c,x=a*_-h*p,b=a*o-u*p,m=a*c-l*p;return t*(E*y-v*M+d*g)-n*(f*y-v*x+d*b)+s*(f*M-E*x+d*m)-r*(f*g-E*b+v*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],u=e[2],h=e[6],p=e[10];return t*(a*p-l*h)-n*(r*p-l*u)+s*(r*h-a*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],u=e[6],h=e[7],p=e[8],c=e[9],o=e[10],_=e[11],f=e[12],E=e[13],v=e[14],d=e[15],y=t*l-n*a,M=t*u-s*a,g=t*h-r*a,x=n*u-s*l,b=n*h-r*l,m=s*h-r*u,S=p*E-c*f,C=p*v-o*f,A=p*d-_*f,D=c*v-o*E,L=c*d-_*E,F=o*d-_*v,k=y*F-M*L+g*D+x*A-b*C+m*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/k;return e[0]=(l*F-u*L+h*D)*W,e[1]=(s*L-n*F-r*D)*W,e[2]=(E*m-v*b+d*x)*W,e[3]=(o*b-c*m-_*x)*W,e[4]=(u*A-a*F-h*C)*W,e[5]=(t*F-s*A+r*C)*W,e[6]=(v*g-f*m-d*M)*W,e[7]=(p*m-o*g+_*M)*W,e[8]=(a*L-l*A+h*S)*W,e[9]=(n*A-t*L-r*S)*W,e[10]=(f*b-E*g+d*y)*W,e[11]=(c*g-p*b-_*y)*W,e[12]=(l*C-a*D-u*S)*W,e[13]=(t*D-n*C+s*S)*W,e[14]=(E*M-f*x-v*y)*W,e[15]=(p*x-c*M+o*y)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,u=e.z,h=r*a,p=r*l;return this.set(h*a+n,h*l-s*u,h*u+s*l,0,h*l+s*u,p*l+n,p*u-s*a,0,h*u-s*l,p*u+s*a,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,u=t._w,h=r+r,p=a+a,c=l+l,o=r*h,_=r*p,f=r*c,E=a*p,v=a*c,d=l*c,y=u*h,M=u*p,g=u*c,x=n.x,b=n.y,m=n.z;return s[0]=(1-(E+d))*x,s[1]=(_+g)*x,s[2]=(f-M)*x,s[3]=0,s[4]=(_-g)*b,s[5]=(1-(o+d))*b,s[6]=(v+y)*b,s[7]=0,s[8]=(f+M)*m,s[9]=(v-y)*m,s[10]=(1-(o+E))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=$s.set(s[0],s[1],s[2]).length(),l=$s.set(s[4],s[5],s[6]).length(),u=$s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let h=1/a,p=1/l,c=1/u;return fi.elements[0]*=h,fi.elements[1]*=h,fi.elements[2]*=h,fi.elements[4]*=p,fi.elements[5]*=p,fi.elements[6]*=p,fi.elements[8]*=c,fi.elements[9]*=c,fi.elements[10]*=c,t.setFromRotationMatrix(fi),n.x=a,n.y=l,n.z=u,this}makePerspective(e,t,n,s,r,a,l=oi,u=!1){let h=this.elements,p=2*r/(t-e),c=2*r/(n-s),o=(t+e)/(t-e),_=(n+s)/(n-s),f,E;if(u)f=r/(a-r),E=a*r/(a-r);else if(l===oi)f=-(a+r)/(a-r),E=-2*a*r/(a-r);else if(l===kr)f=-a/(a-r),E=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=p,h[4]=0,h[8]=o,h[12]=0,h[1]=0,h[5]=c,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=oi,u=!1){let h=this.elements,p=2/(t-e),c=2/(n-s),o=-(t+e)/(t-e),_=-(n+s)/(n-s),f,E;if(u)f=1/(a-r),E=a/(a-r);else if(l===oi)f=-2/(a-r),E=-(a+r)/(a-r);else if(l===kr)f=-1/(a-r),E=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=p,h[4]=0,h[8]=0,h[12]=o,h[1]=0,h[5]=c,h[9]=0,h[13]=_,h[2]=0,h[6]=0,h[10]=f,h[14]=E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$s=new fe,fi=new bt,ef=new fe(0,0,0),tf=new fe(1,1,1),ts=new fe,ya=new fe,Zn=new fe,gu=new bt,vu=new At,Rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],u=s[1],h=s[5],p=s[9],c=s[2],o=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(o,h),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,_),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-c,_),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(o,_),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(l,_));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(o,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-p,_),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vu.setFromEuler(this),this.setFromQuaternion(vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nf=0,xu=new fe,Ks=new At,Vi=new bt,_a=new fe,Ir=new fe,sf=new fe,rf=new At,yu=new fe(1,0,0),_u=new fe(0,1,0),bu=new fe(0,0,1),Mu={type:"added"},af={type:"removed"},Js={type:"childadded",child:null},Bl={type:"childremoved",child:null},zl=!0,Hl=!0,li=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new fe,t=new Rn,n=new At,s=new fe(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Dt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=zl,this.matrixWorldAutoUpdate=Hl,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(yu,e)}rotateY(e){return this.rotateOnAxis(_u,e)}rotateZ(e){return this.rotateOnAxis(bu,e)}translateOnAxis(e,t){return xu.copy(e).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yu,e)}translateY(e){return this.translateOnAxis(_u,e)}translateZ(e){return this.translateOnAxis(bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_a.copy(e):_a.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Ir,_a,this.up):Vi.lookAt(_a,Ir,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Vi),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mu),Js.child=e,this.dispatchEvent(Js),Js.child=null):Et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(af),Bl.child=e,this.dispatchEvent(Bl),Bl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mu),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,sf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,rf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let u=l.shapes;if(Array.isArray(u))for(let h=0,p=u.length;h<p;h++){let c=u[h];r(e.shapes,c)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let u=0,h=this.material.length;u<h;u++)l.push(r(e.materials,this.material[u]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let u=this.animations[l];s.animations.push(r(e.animations,u))}}if(t){let l=a(e.geometries),u=a(e.materials),h=a(e.textures),p=a(e.images),c=a(e.shapes),o=a(e.skeletons),_=a(e.animations),f=a(e.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),c.length>0&&(n.shapes=c),o.length>0&&(n.skeletons=o),_.length>0&&(n.animations=_),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(l){let u=[];for(let h in l){let p=l[h];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hl=e}};li.DEFAULT_UP=new fe(0,1,0);var An=class extends li{constructor(){super(),this.isGroup=!0,this.type="Group"}},of={type:"move"},fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new fe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new fe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new fe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new fe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let E of e.hand.values()){let v=t.getJointPose(E,n),d=this._getHandJoint(h,E);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}let p=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],o=p.position.distanceTo(c.position),_=.02,f=.005;h.inputState.pinching&&o>_+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&o<=_-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(of)))}return l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},bs={h:0,s:0,l:0};function Vl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var kt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Wt.workingColorSpace){if(e=Zd(e,1),t=qt(t,0,1),n=qt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Vl(a,r,e+1/3),this.g=Vl(a,r,e),this.b=Vl(a,r,e-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(e,t=bn){function n(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:It("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);It("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let n=yh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):It("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return Wt.workingToColorSpace(zn.copy(this),e),Math.round(qt(zn.r*255,0,255))*65536+Math.round(qt(zn.g*255,0,255))*256+Math.round(qt(zn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(zn.copy(this),t);let n=zn.r,s=zn.g,r=zn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),u,h,p=(l+a)/2;if(l===a)u=0,h=0;else{let c=a-l;switch(h=p<=.5?c/(a+l):c/(2-a-l),a){case n:u=(s-r)/c+(s<r?6:0);break;case s:u=(r-n)/c+2;break;case r:u=(n-s)/c+4;break}u/=6}return e.h=u,e.s=h,e.l=p,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=bn){Wt.workingToColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,s=zn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(bs),pi.s===0&&(pi.h=bs.h),bs.s===0&&(bs.h=pi.h);let n=Nl(pi.h,bs.h,t),s=Nl(pi.s,bs.s,t),r=Nl(pi.l,bs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new kt;kt.NAMES=yh;var vi=class extends li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new fe,Gi=new fe,Gl=new fe,Wi=new fe,Qs=new fe,js=new fe,Su=new fe,Wl=new fe,ql=new fe,Xl=new fe,Yl=new rn,Zl=new rn,$l=new rn,Hr=class i{constructor(e=new fe,t=new fe,n=new fe){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),Gi.subVectors(n,t),Gl.subVectors(e,t);let a=mi.dot(mi),l=mi.dot(Gi),u=mi.dot(Gl),h=Gi.dot(Gi),p=Gi.dot(Gl),c=a*h-l*l;if(c===0)return r.set(0,0,0),null;let o=1/c,_=(h*u-l*p)*o,f=(a*p-l*u)*o;return r.set(1-_-f,f,_)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,s,r,a,l,u){return this.getBarycoord(e,t,n,s,Wi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Wi.x),u.addScaledVector(a,Wi.y),u.addScaledVector(l,Wi.z),u)}static getInterpolatedAttribute(e,t,n,s,r,a){return Yl.setScalar(0),Zl.setScalar(0),$l.setScalar(0),Yl.fromBufferAttribute(e,t),Zl.fromBufferAttribute(e,n),$l.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yl,r.x),a.addScaledVector(Zl,r.y),a.addScaledVector($l,r.z),a}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),Gi.subVectors(e,t),mi.cross(Gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),mi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Qs.subVectors(s,n),js.subVectors(r,n),Wl.subVectors(e,n);let u=Qs.dot(Wl),h=js.dot(Wl);if(u<=0&&h<=0)return t.copy(n);ql.subVectors(e,s);let p=Qs.dot(ql),c=js.dot(ql);if(p>=0&&c<=p)return t.copy(s);let o=u*c-p*h;if(o<=0&&u>=0&&p<=0&&u-p>0)return a=u/(u-p),t.copy(n).addScaledVector(Qs,a);Xl.subVectors(e,r);let _=Qs.dot(Xl),f=js.dot(Xl);if(f>=0&&_<=f)return t.copy(r);let E=_*h-u*f;if(E<=0&&h>=0&&f<=0)return l=h/(h-f),t.copy(n).addScaledVector(js,l);let v=p*f-_*c;if(v<=0&&c-p>=0&&_-f>=0)return Su.subVectors(r,s),l=(c-p)/(c-p+(_-f)),t.copy(s).addScaledVector(Su,l);let d=1/(v+E+o);return a=E*d,l=o*d,t.copy(n).addScaledVector(Qs,a).addScaledVector(js,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rs=class{constructor(e=new fe(1/0,1/0,1/0),t=new fe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Lr),Ma.subVectors(this.max,Lr),er.subVectors(e.a,Lr),tr.subVectors(e.b,Lr),nr.subVectors(e.c,Lr),!Kl(lf,er,tr,nr,Ma)))return!1;ns.subVectors(tr,er),is.subVectors(nr,tr),Ms.subVectors(er,nr);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Ms.z,Ms.y,ns.z,0,-ns.x,is.z,0,-is.x,Ms.z,0,-Ms.x,-ns.y,ns.x,0,-is.y,is.x,0,-Ms.y,Ms.x,0];return Kl(t,er,tr,nr,Ma)?(Sa.crossVectors(ns,is),t=[Sa.x,Sa.y,Sa.z],Kl(t,er,tr,nr,Ma)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new fe,new fe,new fe,new fe,new fe,new fe,new fe,new fe],gi=new fe,ba=new rs,er=new fe,tr=new fe,nr=new fe,ns=new fe,is=new fe,Ms=new fe,Lr=new fe,Ma=new fe,Sa=new fe,Ss=new fe,lf=[1,0,0,0,1,0,0,0,1];function Kl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let l=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),u=e.dot(Ss),h=t.dot(Ss),p=n.dot(Ss);if(Math.max(-Math.max(u,h,p),Math.min(u,h,p))>l)return!1}return!0}var _n=new fe,wa=new Ft,cf=0,sn=class extends Li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ph,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=e!==void 0?Uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$d(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kd(e,this.array)}};var Es=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var As=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},uf=new rs,Dr=new fe,Jl=new fe,as=class{constructor(e=new fe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):uf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Jl)),this.expandByPoint(Dr.copy(e.center).sub(Jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hf=0,ai=new bt,Ql=new li,ir=new fe,$n=new rs,Nr=new rs,Ai=new fe,Ta=new fe,Ea=new fe,Xt=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qd(e)?As:Es)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return Ql.lookAt(e),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new fe(-1/0,-1/0,-1/0),new fe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(Ta.addVectors(this.boundingBox.min,$n.min),Ea.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(Ta),this.boundingBox.expandByPoint(Ea)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new fe,1/0);return}if(e){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Nr.setFromBufferAttribute(l),this.morphTargetsRelative?(Ta.addVectors($n.min,Nr.min),Ea.addVectors($n.max,Nr.max),$n.expandByPoint(Ta),$n.expandByPoint(Ea)):($n.expandByPoint(Nr.min),$n.expandByPoint(Nr.max))}$n.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ai.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ai));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],u=this.morphTargetsRelative;for(let h=0,p=l.count;h<p;h++)Ai.fromBufferAttribute(l,h),u&&(ir.fromBufferAttribute(e,h),Ai.add(ir)),s=Math.max(s,n.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],u=[],h=new Uint8Array(n.count);for(let C=0;C<n.count;C++)l[C]=new fe,u[C]=new fe;let p=new fe,c=new fe,o=new fe,_=new Ft,f=new Ft,E=new Ft,v=new fe,d=new fe;function y(C,A,D){h[C]=h[A]=h[D]=1,p.fromBufferAttribute(n,C),c.fromBufferAttribute(n,A),o.fromBufferAttribute(n,D),_.fromBufferAttribute(r,C),f.fromBufferAttribute(r,A),E.fromBufferAttribute(r,D),c.sub(p),o.sub(p),f.sub(_),E.sub(_);let L=1/(f.x*E.y-E.x*f.y);isFinite(L)&&(v.copy(c).multiplyScalar(E.y).addScaledVector(o,-f.y).multiplyScalar(L),d.copy(o).multiplyScalar(f.x).addScaledVector(c,-E.x).multiplyScalar(L),l[C].add(v),l[A].add(v),l[D].add(v),u[C].add(d),u[A].add(d),u[D].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let C=0,A=M.length;C<A;++C){let D=M[C],L=D.start,F=D.count;for(let k=L,W=Math.min(e.count,L+F);k<W;k+=3)y(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let g=new fe,x=new fe,b=new fe,m=new fe;function S(C){b.fromBufferAttribute(s,C),m.copy(b);let A=l[C];g.copy(A),g.sub(b.multiplyScalar(b.dot(A))).normalize(),g.lengthSq()===0&&(Math.abs(m.x)<.9?g.set(1,0,0):g.set(0,1,0),g.crossVectors(m,g).normalize()),x.crossVectors(m,A);let L=x.dot(u[C])<0?-1:1;a.setXYZW(C,g.x,g.y,g.z,L)}for(let C=0,A=n.count;C<A;++C)h[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let o=0,_=n.count;o<_;o++)n.setXYZ(o,0,0,0);let s=new fe,r=new fe,a=new fe,l=new fe,u=new fe,h=new fe,p=new fe,c=new fe;if(e)for(let o=0,_=e.count;o<_;o+=3){let f=e.getX(o+0),E=e.getX(o+1),v=e.getX(o+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,E),a.fromBufferAttribute(t,v),p.subVectors(a,r),c.subVectors(s,r),p.cross(c),l.fromBufferAttribute(n,f),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,v),l.add(p),u.add(p),h.add(p),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(E,u.x,u.y,u.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let o=0,_=t.count;o<_;o+=3)s.fromBufferAttribute(t,o+0),r.fromBufferAttribute(t,o+1),a.fromBufferAttribute(t,o+2),p.subVectors(a,r),c.subVectors(s,r),p.cross(c),n.setXYZ(o+0,p.x,p.y,p.z),n.setXYZ(o+1,p.x,p.y,p.z),n.setXYZ(o+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ai.fromBufferAttribute(e,t),Ai.normalize(),e.setXYZ(t,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function e(l,u){let h=l.array,p=l.itemSize,c=l.normalized,o=new h.constructor(u.length*p),_=0,f=0;for(let E=0,v=u.length;E<v;E++){l.isInterleavedBufferAttribute?_=u[E]*l.data.stride+l.offset:_=u[E]*p;for(let d=0;d<p;d++)o[f++]=h[_++]}return new sn(o,p,c)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let u=s[l],h=e(u,n);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let u=[],h=r[l];for(let p=0,c=h.length;p<c;p++){let o=h[p],_=e(o,n);u.push(_)}t.morphAttributes[l]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let h=n[u];e.data.attributes[u]=h.toJSON(e.data)}let s={},r=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],p=[];for(let c=0,o=h.length;c<o;c++){let _=h[c];p.push(_.toJSON(e.data))}p.length>0&&(s[u]=p,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let p=s[h];this.setAttribute(h,p.clone(t))}let r=e.morphAttributes;for(let h in r){let p=[],c=r[h];for(let o=0,_=c.length;o<_;o++)p.push(c[o].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,p=a.length;h<p;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jl=new fe,df=new fe,ff=new Dt,Kn=class{constructor(e=new fe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=jl.subVectors(n,t).cross(df.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ff.getNormalMatrix(e),s=this.coplanarPoint(jl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pf=0,Rs=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=ca(),this.name="",this.type="Material",this.blending=wn,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fc,this.blendDst=gr,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qa,this.stencilZFail=qa,this.stencilZPass=qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){It(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){It(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let u=r[l];delete u.metadata,a.push(u)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xi=new fe,ec=new fe,Aa=new fe,Ra=new fe,Vr=class{constructor(e=new fe,t=new fe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ec.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),Ra.copy(this.origin).sub(ec);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Aa),l=Ra.dot(this.direction),u=-Ra.dot(Aa),h=Ra.lengthSq(),p=Math.abs(1-a*a),c,o,_,f;if(p>0)if(c=a*u-l,o=a*l-u,f=r*p,c>=0)if(o>=-f)if(o<=f){let E=1/p;c*=E,o*=E,_=c*(c+a*o+2*l)+o*(a*c+o+2*u)+h}else o=r,c=Math.max(0,-(a*o+l)),_=-c*c+o*(o+2*u)+h;else o=-r,c=Math.max(0,-(a*o+l)),_=-c*c+o*(o+2*u)+h;else o<=-f?(c=Math.max(0,-(-a*r+l)),o=c>0?-r:Math.min(Math.max(-r,-u),r),_=-c*c+o*(o+2*u)+h):o<=f?(c=0,o=Math.min(Math.max(-r,-u),r),_=o*(o+2*u)+h):(c=Math.max(0,-(a*r+l)),o=c>0?r:Math.min(Math.max(-r,-u),r),_=-c*c+o*(o+2*u)+h);else o=a>0?-r:r,c=Math.max(0,-(a*o+l)),_=-c*c+o*(o+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(ec).addScaledVector(Aa,o),_}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,u=n+a;return u<0?null:l<0?this.at(u,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,u,h=1/this.direction.x,p=1/this.direction.y,c=1/this.direction.z,o=this.origin;return h>=0?(n=(e.min.x-o.x)*h,s=(e.max.x-o.x)*h):(n=(e.max.x-o.x)*h,s=(e.min.x-o.x)*h),p>=0?(r=(e.min.y-o.y)*p,a=(e.max.y-o.y)*p):(r=(e.max.y-o.y)*p,a=(e.min.y-o.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),c>=0?(l=(e.min.z-o.z)*c,u=(e.max.z-o.z)*c):(l=(e.max.z-o.z)*c,u=(e.min.z-o.z)*c),n>u||l>s)||((l>n||n!==n)&&(n=l),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,u=l.x,h=l.y,p=l.z,c=e.x-a.x,o=e.y-a.y,_=e.z-a.z,f=t.x-a.x,E=t.y-a.y,v=t.z-a.z,d=n.x-a.x,y=n.y-a.y,M=n.z-a.z,g=Math.abs(u),x=Math.abs(h),b=Math.abs(p),m,S,C,A,D,L,F,k,W,U,T,H;if(g>=x&&g>=b?(C=u,L=c,W=f,H=d,u>=0?(m=h,S=p,A=o,D=_,F=E,k=v,U=y,T=M):(m=p,S=h,A=_,D=o,F=v,k=E,U=M,T=y)):x>=b?(C=h,L=o,W=E,H=y,h>=0?(m=p,S=u,A=_,D=c,F=v,k=f,U=M,T=d):(m=u,S=p,A=c,D=_,F=f,k=v,U=d,T=M)):(C=p,L=_,W=v,H=M,p>=0?(m=u,S=h,A=c,D=o,F=f,k=E,U=d,T=y):(m=h,S=u,A=o,D=c,F=E,k=f,U=y,T=d)),C===0)return null;let B=m/C,V=S/C,$=1/C,ue=A-B*L,Pe=D-V*L,ae=F-B*W,N=k-V*W,Z=U-B*H,O=T-V*H,P=Z*N-O*ae,X=ue*O-Pe*Z,ee=ae*Pe-N*ue;if(s){if(P<0||X<0||ee<0)return null}else if((P<0||X<0||ee<0)&&(P>0||X>0||ee>0))return null;let G=P+X+ee;if(G===0)return null;let q=$*(P*L+X*W+ee*H);return(G>0?q<0:q>0)?null:this.at(q/G,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cs=class extends Rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wu=new bt,ws=new Vr,Ca=new as,Tu=new fe,Pa=new fe,Ia=new fe,La=new fe,Eu=new fe,Au=new fe,Ru=new fe,Da=new Ft,Na=new Ft,Ua=new Ft,tc=new rn,Fa=new rn,Cu=new fe,Oa=new fe,ut=class extends li{constructor(e=new Xt,t=new Cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let u=this.morphTargetInfluences;if(a&&u){Fa.setScalar(0);for(let h=0,p=a.length;h<p;h++){let c=u[h];c!==0&&(tc.fromBufferAttribute(a[h],t),l?Fa.addScaledVector(tc,c):Fa.addScaledVector(tc.sub(n),c))}n.add(Fa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ca.copy(n.boundingSphere),Ca.applyMatrix4(r),ws.copy(e.ray).recast(e.near),!(Ca.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Ca,Tu)===null||ws.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(wu.copy(r).invert(),ws.copy(e.ray).applyMatrix4(wu),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,u=r.attributes.position,h=r.attributes.uv,p=r.attributes.uv1,c=r.attributes.normal,o=r.groups,_=r.drawRange;if(l!==null)if(Array.isArray(a))for(let f=0,E=o.length;f<E;f++){let v=o[f],d=a[v.materialIndex],y=Math.max(v.start,_.start),M=Math.min(l.count,Math.min(v.start+v.count,_.start+_.count));for(let g=y,x=M;g<x;g+=3){let b=l.getX(g),m=l.getX(g+1),S=l.getX(g+2);s=ka(this,d,e,n,h,p,c,b,m,S),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let f=Math.max(0,_.start),E=Math.min(l.count,_.start+_.count);for(let v=f,d=E;v<d;v+=3){let y=l.getX(v),M=l.getX(v+1),g=l.getX(v+2);s=ka(this,a,e,n,h,p,c,y,M,g),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(a))for(let f=0,E=o.length;f<E;f++){let v=o[f],d=a[v.materialIndex],y=Math.max(v.start,_.start),M=Math.min(u.count,Math.min(v.start+v.count,_.start+_.count));for(let g=y,x=M;g<x;g+=3){let b=g,m=g+1,S=g+2;s=ka(this,d,e,n,h,p,c,b,m,S),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let f=Math.max(0,_.start),E=Math.min(u.count,_.start+_.count);for(let v=f,d=E;v<d;v+=3){let y=v,M=v+1,g=v+2;s=ka(this,a,e,n,h,p,c,y,M,g),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function mf(i,e,t,n,s,r,a,l){let u;if(e.side===Cn?u=n.intersectTriangle(a,r,s,!0,l):u=n.intersectTriangle(s,r,a,e.side===Ui,l),u===null)return null;Oa.copy(l),Oa.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Oa);return h<t.near||h>t.far?null:{distance:h,point:Oa.clone(),object:i}}function ka(i,e,t,n,s,r,a,l,u,h){i.getVertexAttribute("position",l,Pa),i.getVertexAttribute("position",u,Ia),i.getVertexAttribute("position",h,La);let p=mf(i,e,t,n,Pa,Ia,La,Cu);if(p){let c=new fe;Hr.getBarycoord(Cu,Pa,Ia,La,c),s&&(i.getVertexAttribute("uv",l,Da),i.getVertexAttribute("uv",u,Na),i.getVertexAttribute("uv",h,Ua),p.uv=new Ft().addScaledVector(Da,c.x).addScaledVector(Na,c.y).addScaledVector(Ua,c.z)),r&&(i.getVertexAttribute("uv1",l,Da),i.getVertexAttribute("uv1",u,Na),i.getVertexAttribute("uv1",h,Ua),p.uv1=new Ft().addScaledVector(Da,c.x).addScaledVector(Na,c.y).addScaledVector(Ua,c.z)),a&&(i.getVertexAttribute("normal",l,Eu),i.getVertexAttribute("normal",u,Au),i.getVertexAttribute("normal",h,Ru),p.normal=new fe().addScaledVector(Eu,c.x).addScaledVector(Au,c.y).addScaledVector(Ru,c.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let o={a:l,b:u,c:h,normal:new fe,materialIndex:0};Hr.getNormal(Pa,Ia,La,o.normal),p.face=o,p.barycoord=c}return p}var ro=class extends Nn{constructor(e=null,t=1,n=1,s,r,a,l,u,h=gn,p=gn,c,o){super(null,a,l,u,h,p,s,r,c,o),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class extends sn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ts=new as,gf=new Ft(.5,.5),Ba=new fe,Zi=class{constructor(e=new Kn,t=new Kn,n=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],u=r[2],h=r[3],p=r[4],c=r[5],o=r[6],_=r[7],f=r[8],E=r[9],v=r[10],d=r[11],y=r[12],M=r[13],g=r[14],x=r[15];if(s[0].setComponents(h-a,_-p,d-f,x-y).normalize(),s[1].setComponents(h+a,_+p,d+f,x+y).normalize(),s[2].setComponents(h+l,_+c,d+E,x+M).normalize(),s[3].setComponents(h-l,_-c,d-E,x-M).normalize(),n)s[4].setComponents(u,o,v,g).normalize(),s[5].setComponents(h-u,_-o,d-v,x-g).normalize();else if(s[4].setComponents(h-u,_-o,d-v,x-g).normalize(),t===oi)s[5].setComponents(h+u,_+o,d+v,x+g).normalize();else if(t===kr)s[5].setComponents(u,o,v,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){Ts.center.set(0,0,0);let t=gf.distanceTo(e.center);return Ts.radius=.7071067811865476+t,Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ba.x=s.normal.x>0?e.max.x:e.min.x,Ba.y=s.normal.y>0?e.max.y:e.min.y,Ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new bt,ao=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(Pu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Zi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Gr=class extends Nn{constructor(e=[],t=$i,n,s,r,a,l,u,h,p){super(e,t,n,s,r,a,l,u,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Di=class extends Nn{constructor(e,t,n,s,r,a,l,u,h){super(e,t,n,s,r,a,l,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends Nn{constructor(e,t,n=Qn,s,r,a,l=gn,u=gn,h,p=Ii,c=1){if(p!==Ii&&p!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let o={width:e,height:t,depth:c};super(o,s,r,a,l,u,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wr=class extends xi{constructor(e,t=Qn,n=$i,s,r,a=gn,l=gn,u,h=Ii){let p={width:e,height:e,depth:1},c=[p,p,p,p,p,p];super(e,e,t,n,s,r,a,l,u,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qr=class extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ni=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let u=[],h=[],p=[],c=[],o=0,_=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,s,a,2),f("x","z","y",1,-1,e,n,-t,s,a,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(p,3)),this.setAttribute("uv",new gt(c,2));function f(E,v,d,y,M,g,x,b,m,S,C){let A=g/m,D=x/S,L=g/2,F=x/2,k=b/2,W=m+1,U=S+1,T=0,H=0,B=new fe;for(let V=0;V<U;V++){let $=V*D-F;for(let ue=0;ue<W;ue++){let Pe=ue*A-L;B[E]=Pe*y,B[v]=$*M,B[d]=k,h.push(B.x,B.y,B.z),B[E]=0,B[v]=0,B[d]=b>0?1:-1,p.push(B.x,B.y,B.z),c.push(ue/m),c.push(1-V/S),T+=1}}for(let V=0;V<S;V++)for(let $=0;$<m;$++){let ue=o+$+W*V,Pe=o+$+W*(V+1),ae=o+($+1)+W*(V+1),N=o+($+1)+W*V;u.push(ue,Pe,N),u.push(Pe,ae,N),H+=6}l.addGroup(_,H,C),_+=H,o+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Xr=class i extends Xt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],u=[],h=[],p=t/2,c=Math.PI/2*e,o=t,_=2*c+o,f=n*2+r,E=s+1,v=new fe,d=new fe;for(let y=0;y<=f;y++){let M=0,g=0,x=0,b=0;if(y<=n){let C=y/n,A=C*Math.PI/2;g=-p-e*Math.cos(A),x=e*Math.sin(A),b=-e*Math.cos(A),M=C*c}else if(y<=n+r){let C=(y-n)/r;g=-p+C*t,x=e,b=0,M=c+C*o}else{let C=(y-n-r)/n,A=C*Math.PI/2;g=p+e*Math.sin(A),x=e*Math.cos(A),b=e*Math.sin(A),M=c+o+C*c}let m=Math.max(0,Math.min(1,M/_)),S=0;y===0?S=-.5/s:y===f&&(S=.5/s);for(let C=0;C<=s;C++){let A=C/s,D=A*Math.PI*2,L=Math.sin(D),F=Math.cos(D);d.x=-x*F,d.y=g,d.z=x*L,l.push(d.x,d.y,d.z),v.set(-x*F,b,x*L),v.normalize(),u.push(v.x,v.y,v.z),h.push(A+S,m)}if(y>0){let C=(y-1)*E;for(let A=0;A<s;A++){let D=C+A,L=C+A+1,F=y*E+A,k=y*E+A+1;a.push(D,L,F),a.push(L,k,F)}}}this.setIndex(a),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Yr=class i extends Xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],u=[],h=new fe,p=new Ft;a.push(0,0,0),l.push(0,0,1),u.push(.5,.5);for(let c=0,o=3;c<=t;c++,o+=3){let _=n+c/t*s;h.x=e*Math.cos(_),h.y=e*Math.sin(_),a.push(h.x,h.y,h.z),l.push(0,0,1),p.x=(a[o]/e+1)/2,p.y=(a[o+1]/e+1)/2,u.push(p.x,p.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ps=class i extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:u};let h=this;s=Math.floor(s),r=Math.floor(r);let p=[],c=[],o=[],_=[],f=0,E=[],v=n/2,d=0;y(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(p),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(_,2));function y(){let g=new fe,x=new fe,b=0,m=(t-e)/n;for(let S=0;S<=r;S++){let C=[],A=S/r,D=A*(t-e)+e;for(let L=0;L<=s;L++){let F=L/s,k=F*u+l,W=Math.sin(k),U=Math.cos(k);x.x=D*W,x.y=-A*n+v,x.z=D*U,c.push(x.x,x.y,x.z),g.set(W,m,U).normalize(),o.push(g.x,g.y,g.z),_.push(F,1-A),C.push(f++)}E.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let A=E[C][S],D=E[C+1][S],L=E[C+1][S+1],F=E[C][S+1];(e>0||C!==0)&&(p.push(A,D,F),b+=3),(t>0||C!==r-1)&&(p.push(D,L,F),b+=3)}h.addGroup(d,b,0),d+=b}function M(g){let x=f,b=new Ft,m=new fe,S=0,C=g===!0?e:t,A=g===!0?1:-1;for(let L=1;L<=s;L++)c.push(0,v*A,0),o.push(0,A,0),_.push(.5,.5),f++;let D=f;for(let L=0;L<=s;L++){let k=L/s*u+l,W=Math.cos(k),U=Math.sin(k);m.x=C*U,m.y=v*A,m.z=C*W,c.push(m.x,m.y,m.z),o.push(0,A,0),b.x=W*.5+.5,b.y=U*.5*A+.5,_.push(b.x,b.y),f++}for(let L=0;L<s;L++){let F=x+L,k=D+L;g===!0?p.push(k,k+1,F):p.push(k+1,k,F),S+=3}h.addGroup(d,S,g===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var oo=class i extends Xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),h(n),p(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let M=new fe,g=new fe,x=new fe;for(let b=0;b<t.length;b+=3)_(t[b+0],M),_(t[b+1],g),_(t[b+2],x),u(M,g,x,y)}function u(y,M,g,x){let b=x+1,m=[];for(let S=0;S<=b;S++){m[S]=[];let C=y.clone().lerp(g,S/b),A=M.clone().lerp(g,S/b),D=b-S;for(let L=0;L<=D;L++)L===0&&S===b?m[S][L]=C:m[S][L]=C.clone().lerp(A,L/D)}for(let S=0;S<b;S++)for(let C=0;C<2*(b-S)-1;C++){let A=Math.floor(C/2);C%2===0?(o(m[S][A+1]),o(m[S+1][A]),o(m[S][A])):(o(m[S][A+1]),o(m[S+1][A+1]),o(m[S+1][A]))}}function h(y){let M=new fe;for(let g=0;g<r.length;g+=3)M.x=r[g+0],M.y=r[g+1],M.z=r[g+2],M.normalize().multiplyScalar(y),r[g+0]=M.x,r[g+1]=M.y,r[g+2]=M.z}function p(){let y=new fe;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let g=v(y)/2/Math.PI+.5,x=d(y)/Math.PI+.5;a.push(g,1-x)}f(),c()}function c(){for(let y=0;y<a.length;y+=6){let M=a[y+0],g=a[y+2],x=a[y+4],b=Math.max(M,g,x),m=Math.min(M,g,x);b>.9&&m<.1&&(M<.2&&(a[y+0]+=1),g<.2&&(a[y+2]+=1),x<.2&&(a[y+4]+=1))}}function o(y){r.push(y.x,y.y,y.z)}function _(y,M){let g=y*3;M.x=e[g+0],M.y=e[g+1],M.z=e[g+2]}function f(){let y=new fe,M=new fe,g=new fe,x=new fe,b=new Ft,m=new Ft,S=new Ft;for(let C=0,A=0;C<r.length;C+=9,A+=6){y.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),g.set(r[C+6],r[C+7],r[C+8]),b.set(a[A+0],a[A+1]),m.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),x.copy(y).add(M).add(g).divideScalar(3);let D=v(x);E(b,A+0,y,D),E(m,A+2,M,D),E(S,A+4,g,D)}}function E(y,M,g,x){x<0&&y.x===1&&(a[M]=y.x-1),g.x===0&&g.z===0&&(a[M]=x/2/Math.PI+.5)}function v(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Is=class i extends oo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Mn=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),u=Math.floor(s),h=l+1,p=u+1,c=e/l,o=t/u,_=[],f=[],E=[],v=[];for(let d=0;d<p;d++){let y=d*o-a;for(let M=0;M<h;M++){let g=M*c-r;f.push(g,-y,0),E.push(0,0,1),v.push(M/l),v.push(1-d/u)}}for(let d=0;d<u;d++)for(let y=0;y<l;y++){let M=y+h*d,g=y+h*(d+1),x=y+1+h*(d+1),b=y+1+h*d;_.push(M,g,b),_.push(g,x,b)}this.setIndex(_),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(E,3)),this.setAttribute("uv",new gt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zr=class i extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(a+l,Math.PI),h=0,p=[],c=new fe,o=new fe,_=[],f=[],E=[],v=[];for(let d=0;d<=n;d++){let y=[],M=d/n,g=a+M*l,x=e*Math.cos(g),b=Math.sqrt(e*e-x*x),m=0;d===0&&a===0?m=.5/t:d===n&&u===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let C=S/t,A=s+C*r;c.x=-b*Math.cos(A),c.y=x,c.z=b*Math.sin(A),f.push(c.x,c.y,c.z),o.copy(c).normalize(),E.push(o.x,o.y,o.z),v.push(C+m,1-M),y.push(h++)}p.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){let M=p[d][y+1],g=p[d][y],x=p[d+1][y],b=p[d+1][y+1];(d!==0||a>0)&&_.push(M,g,b),(d!==n-1||u<Math.PI)&&_.push(g,x,b)}this.setIndex(_),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(E,3)),this.setAttribute("uv",new gt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Iu(s))s.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Iu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=Os(i[t]);for(let s in n)e[s]=n[s]}return e}function Iu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}var _h={clone:Os,merge:Vn},xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends Rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new fe().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lo=class extends yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var co=class extends Rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ah,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uo=class extends Rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ho=class extends os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],u=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case sc:r=e,l=2*t-n;break;case rc:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(u===void 0)switch(this.getSettings_().endingEnd){case sc:a=e,u=2*n-t;break;case rc:a=1,u=n+s[1]-s[0];break;default:a=e-1,u=t}let h=(n-t)*.5,p=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(u-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,p=this._offsetPrev,c=this._offsetNext,o=this._weightPrev,_=this._weightNext,f=(n-t)/(s-t),E=f*f,v=E*f,d=-o*v+2*o*E-o*f,y=(1+o)*v+(-1.5-2*o)*E+(-.5+o)*f+1,M=(-1-_)*v+(1.5+_)*E+.5*f,g=_*v-_*E;for(let x=0;x!==l;++x)r[x]=d*a[p+x]+y*a[h+x]+M*a[u+x]+g*a[c+x];return r}},fo=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,p=(n-t)/(s-t),c=1-p;for(let o=0;o!==l;++o)r[o]=a[h+o]*c+a[u+o]*p;return r}},po=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mo=class extends os{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,p=this.inTangents,c=this.outTangents;if(!p||!c){let f=(n-t)/(s-t),E=1-f;for(let v=0;v!==l;++v)r[v]=a[h+v]*E+a[u+v]*f;return r}let o=l*2,_=e-1;for(let f=0;f!==l;++f){let E=a[h+f],v=a[u+f],d=_*o+f*2,y=c[d],M=c[d+1],g=e*o+f*2,x=p[g],b=p[g+1],m=bf(n,t,y,x,s);r[f]=bh(m,E,M,b,v)}return r}};function bh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function _f(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=bh(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let u=_f(r,e,t,n,s);if(Math.abs(u)<1e-10)break;r=Math.max(0,Math.min(1,r-l/u))}return r}var Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sr(t,this.TimeBufferType),this.values=sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sr(e.times,Array),values:sr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),za(e.settings)&&(n.settings={inTangents:sr(e.settings.inTangents,Array),outTangents:sr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new mo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ur:t=this.InterpolantFactoryMethodDiscrete;break;case eo:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break;case nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return It("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;za(this.settings)&&(Lu(this.settings.inTangents,e),Lu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;za(this.settings)&&(Du(this.settings.inTangents,e),Du(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let u=n[l];if(typeof u=="number"&&isNaN(u)){Et("KeyframeTrack: Time is not a valid number.",this,l,u),e=!1;break}if(a!==null&&a>u){Et("KeyframeTrack: Out of order keys.",this,l,u,a),e=!1;break}a=u}if(s!==void 0&&Yd(s))for(let l=0,u=s.length;l!==u;++l){let h=s[l];if(isNaN(h)){Et("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wa,r=e.length-1,a=1;for(let l=1;l<r;++l){let u=!1,h=e[l],p=e[l+1];if(h!==p&&(l!==1||h!==e[0]))if(s)u=!0;else{let c=l*n,o=c-n,_=c+n;for(let f=0;f!==n;++f){let E=t[c+f];if(E!==t[o+f]||E!==t[_+f]){u=!0;break}}}if(u){if(l!==a){e[a]=e[l];let c=l*n,o=a*n;for(let _=0;_!==n;++_)t[o+_]=t[c+_]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,u=a*n,h=0;h!==n;++h)t[u+h]=t[l+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Du(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=eo;var ls=class extends Jn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Ur;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};go.prototype.ValueTypeName="color";var vo=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};vo.prototype.ValueTypeName="number";var xo=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=(n-t)/(s-t),h=e*l;for(let p=h+l;h!==p;h+=4)At.slerpFlat(r,0,a,h-l,a,h,u);return r}},$r=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Jn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Ur;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};yo.prototype.ValueTypeName="vector";var _o=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,u,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){l++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,l),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,c){return h.push(p,c),this},this.removeHandler=function(p){let c=h.indexOf(p);return c!==-1&&h.splice(c,2),this},this.getHandler=function(p){for(let c=0,o=h.length;c<o;c+=2){let _=h[c],f=h[c+1];if(_.global&&(_.lastIndex=0),_.test(p))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mh=new _o,bo=class{constructor(e){this.manager=e!==void 0?e:Mh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ha=new fe,Va=new At,Ri=new fe,Ls=class extends li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ha,Va,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Va,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ha,Va,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Va,Ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ss=new fe,Nu=new Ft,Uu=new Ft,Ln=class extends Ls{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=to*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Dl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return to*2*Math.atan(Math.tan(Dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,Nu,Uu),t.subVectors(Uu,Nu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Dl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/u,t-=a.offsetY*n/h,s*=a.width/u,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pr=class extends Ls{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,u=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=p*this.view.offsetY,u=l-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Fn=class extends Xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var rr=-90,ar=1,us=class extends li{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(rr,ar,e,t);s.layers=this.layers,this.add(s);let r=new Ln(rr,ar,e,t);r.layers=this.layers,this.add(r);let a=new Ln(rr,ar,e,t);a.layers=this.layers,this.add(a);let l=new Ln(rr,ar,e,t);l.layers=this.layers,this.add(l);let u=new Ln(rr,ar,e,t);u.layers=this.layers,this.add(u);let h=new Ln(rr,ar,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,u]=t;for(let h of t)this.remove(h);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,u,h,p]=this.children,c=e.getRenderTarget(),o=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=E,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(c,o,_),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Mo=class extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Oc="\\[\\]\\.:\\/",Mf=new RegExp("["+Oc+"]","g"),kc="[^"+Oc+"]",Sf="[^"+Oc.replace("\\.","")+"]",wf=/((?:WC+[\/:])*)/.source.replace("WC",kc),Tf=/(WCOD+)?/.source.replace("WCOD",Sf),Ef=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kc),Af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kc),Rf=new RegExp("^"+wf+Tf+Ef+Af+"$"),Cf=["material","materials","bones","map"],Ga=["__proto__","constructor","prototype"],ac=class{constructor(e,t,n){let s=n||hn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mf,"")}static parseTrackName(e){let t=Rf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let u=n(l.children);if(u)return u}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ga.includes(n)||Ga.includes(t.objectIndex)||Ga.includes(s)||Ga.includes(r)){Et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===h){h=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;Et("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=ac;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zv=new Float32Array(1);var Fu=new bt,Kr=class{constructor(e,t,n=0,s=1/0){this.ray=new Vr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Et("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fu),this}intersectObject(e,t=!0,n=[]){return oc(e,this,n,t),n.sort(Ou),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)oc(e[s],this,n,t);return n.sort(Ou),n}};function Ou(i,e){return i.distance-e.distance}function oc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)oc(r[a],e,t,!0)}}var lc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Bc(i,e,t,n){let s=Pf(n);switch(t){case Rc:return i*e;case ta:return i*e/s.components*s.byteLength;case Ao:return i*e/s.components*s.byteLength;case ds:return i*e*2/s.components*s.byteLength;case Ro:return i*e*2/s.components*s.byteLength;case Cc:return i*e*3/s.components*s.byteLength;case yi:return i*e*4/s.components*s.byteLength;case Co:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:case Do:return Math.max(i,16)*Math.max(e,8)/4;case Po:case Lo:return Math.max(i,8)*Math.max(e,8)/2;case No:case Uo:case Oo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fo:case aa:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case el:case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case il:case sl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oa:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pf(i){switch(i){case Gn:case wc:return{byteLength:1,components:1};case vr:case Tc:case ei:return{byteLength:2,components:1};case To:case Eo:return{byteLength:2,components:4};case Qn:case wo:case jn:return{byteLength:4,components:1};case Ec:case Ac:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kf(i){let e=new WeakMap;function t(u,h){let p=u.array,c=u.usage,o=p.byteLength,_=i.createBuffer();i.bindBuffer(h,_),i.bufferData(h,p,c),u.onUploadCallback();let f;if(p instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)f=i.HALF_FLOAT;else if(p instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)f=i.SHORT;else if(p instanceof Uint32Array)f=i.UNSIGNED_INT;else if(p instanceof Int32Array)f=i.INT;else if(p instanceof Int8Array)f=i.BYTE;else if(p instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:f,bytesPerElement:p.BYTES_PER_ELEMENT,version:u.version,size:o}}function n(u,h,p){let c=h.array,o=h.updateRanges;if(i.bindBuffer(p,u),o.length===0)i.bufferSubData(p,0,c);else{o.sort(s);let _=0;for(let f=1;f<o.length;f++){let E=o[_],v=o[f];v.start<=E.start+E.count+1?E.count=Math.max(E.count,v.start+v.count-E.start):(++_,o[_]=v)}o.length=_+1;for(let f=0,E=o.length;f<E;f++){let v=o[f];i.bufferSubData(p,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(u,h){return u.start-h.start}function r(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);let h=e.get(u);h&&(i.deleteBuffer(h.buffer),e.delete(u))}function l(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let c=e.get(u);(!c||c.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let p=e.get(u);if(p===void 0)e.set(u,t(u,h));else if(p.version<u.version){if(p.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,u,h),p.version=u.version}}return{get:r,remove:a,update:l}}var Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zf=`#ifdef USE_ALPHAHASH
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
#endif`,Hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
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
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yf=`#ifdef USE_BATCHING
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
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qf=`#ifdef USE_IRIDESCENCE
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
#endif`,jf=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lp=`#define PI 3.141592653589793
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
} // validated`,cp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tp=`#ifdef USE_GRADIENTMAP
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
}`,Ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pp=`#ifdef USE_ANISOTROPY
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
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Up=`PhysicalMaterial material;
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
#endif`,Fp=`uniform sampler2D dfgLUT;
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
}`,Op=`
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zp=`#if defined( USE_POINTS_UV )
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
#endif`,$p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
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
#endif`,lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`uniform float backgroundBlurriness;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Xm=`#define DISTANCE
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,t0=`#define LAMBERT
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
}`,n0=`#define MATCAP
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
}`,i0=`#define MATCAP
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
}`,s0=`#define NORMAL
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
}`,r0=`#define NORMAL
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
}`,a0=`#define PHONG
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
}`,o0=`#define PHONG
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
}`,l0=`#define STANDARD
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
}`,c0=`#define STANDARD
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
}`,u0=`#define TOON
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
}`,h0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 color;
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
}`,g0=`uniform float rotation;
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
}`,v0=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Bf,alphahash_pars_fragment:zf,alphamap_fragment:Hf,alphamap_pars_fragment:Vf,alphatest_fragment:Gf,alphatest_pars_fragment:Wf,aomap_fragment:qf,aomap_pars_fragment:Xf,batching_pars_vertex:Yf,batching_vertex:Zf,begin_vertex:$f,beginnormal_vertex:Kf,bsdfs:Jf,iridescence_fragment:Qf,bumpmap_pars_fragment:jf,clipping_planes_fragment:ep,clipping_planes_pars_fragment:tp,clipping_planes_pars_vertex:np,clipping_planes_vertex:ip,color_fragment:sp,color_pars_fragment:rp,color_pars_vertex:ap,color_vertex:op,common:lp,defaultnormal_vertex:cp,displacementmap_pars_vertex:up,displacementmap_vertex:hp,emissivemap_fragment:dp,emissivemap_pars_fragment:fp,colorspace_fragment:pp,colorspace_pars_fragment:mp,envmap_fragment:gp,envmap_common_pars_fragment:vp,envmap_pars_fragment:xp,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Pp,envmap_vertex:_p,fog_vertex:bp,fog_pars_vertex:Mp,fog_fragment:Sp,fog_pars_fragment:wp,gradientmap_pars_fragment:Tp,lightmap_pars_fragment:Ep,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:Rp,lights_pars_begin:Cp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Lp,lights_phong_fragment:Dp,lights_phong_pars_fragment:Np,lights_physical_fragment:Up,lights_physical_pars_fragment:Fp,lights_fragment_begin:Op,lights_fragment_maps:kp,lights_fragment_end:Bp,lightprobes_pars_fragment:zp,logdepthbuf_fragment:Hp,logdepthbuf_pars_fragment:Vp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Wp,map_fragment:qp,map_pars_fragment:Xp,map_particle_fragment:Yp,map_particle_pars_fragment:Zp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:Kp,morphinstance_vertex:Jp,morphcolor_vertex:Qp,morphnormal_vertex:jp,morphtarget_pars_vertex:em,morphtarget_vertex:tm,normal_fragment_begin:nm,normal_fragment_maps:im,normal_pars_fragment:sm,normal_pars_vertex:rm,normal_vertex:am,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:lm,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:um,iridescence_pars_fragment:hm,opaque_fragment:dm,packing:fm,premultiplied_alpha_fragment:pm,project_vertex:mm,dithering_fragment:gm,dithering_pars_fragment:vm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:ym,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:bm,shadowmap_vertex:Mm,shadowmask_pars_fragment:Sm,skinbase_vertex:wm,skinning_pars_vertex:Tm,skinning_vertex:Em,skinnormal_vertex:Am,specularmap_fragment:Rm,specularmap_pars_fragment:Cm,tonemapping_fragment:Pm,tonemapping_pars_fragment:Im,transmission_fragment:Lm,transmission_pars_fragment:Dm,uv_pars_fragment:Nm,uv_pars_vertex:Um,uv_vertex:Fm,worldpos_vertex:Om,background_vert:km,background_frag:Bm,backgroundCube_vert:zm,backgroundCube_frag:Hm,cube_vert:Vm,cube_frag:Gm,depth_vert:Wm,depth_frag:qm,distance_vert:Xm,distance_frag:Ym,equirect_vert:Zm,equirect_frag:$m,linedashed_vert:Km,linedashed_frag:Jm,meshbasic_vert:Qm,meshbasic_frag:jm,meshlambert_vert:e0,meshlambert_frag:t0,meshmatcap_vert:n0,meshmatcap_frag:i0,meshnormal_vert:s0,meshnormal_frag:r0,meshphong_vert:a0,meshphong_frag:o0,meshphysical_vert:l0,meshphysical_frag:c0,meshtoon_vert:u0,meshtoon_frag:h0,points_vert:d0,points_frag:f0,shadow_vert:p0,shadow_frag:m0,sprite_vert:g0,sprite_frag:v0},ks=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ni(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:Ds});r.uniforms.tEquirect.value=t;let a=new ut(s,r),l=t.minFilter;return t.minFilter===Us&&(t.minFilter=Dn),new us(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},cl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new us(1,10,null),this._boxMesh=new ut(new Ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===$i||e.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ul(i,e,t){return new ks(i,{minFilter:Us,generateMipmaps:e,type:ei,colorSpace:Fr,depthBuffer:t})}function yr(i,e,t){return new yn({name:i,uniforms:e,vertexShader:Bt.cube_vert,fragmentShader:t,side:Cn,blending:Ds,depthTest:!1,depthWrite:!1})}function Sh(i){return yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wh(i){return yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var x0=256,Th=256,y0=512,Vc=class{constructor(e){this._cubeMapGenerator=new cl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(al(6/r),16),x0),l=Math.min(2*a,Th),u=2/l,h=2/a,p=Math.max(Math.sqrt(Math.max(r*r-h*h/3-u*u/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ul(a,!1,!1),n.texture.minFilter=Dn);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_0());let o=this._blurMaterial.uniforms;return o.envMap.value=c.texture,o.falloff.value=-.5/(p*p),o.level.value=Math.log2(c.width/l),o.sourceSize.value=l,o.radius.value=a>16?Math.ceil(4*p/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===$i||e.mapping===hs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(al(s),Th),y0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ul(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function _0(){return yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var st={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},ki={basic:{uniforms:Vn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Vn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Vn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Vn([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Vn([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new kt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Vn([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Vn([st.points,st.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Vn([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Vn([st.common,st.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Vn([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Vn([st.sprite,st.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:Vn([st.common,st.displacementmap,{referencePosition:{value:new fe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:Vn([st.lights,st.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};ki.physical={uniforms:Vn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var ol={r:0,b:0,g:0},b0=new bt,qh=new Dt;qh.set(-1,0,0,0,1,0,0,0,1);function M0(i,e,t,n,s,r){let a=new kt(0),l=s===!0?0:1,u,h,p=null,c=0,o=null,_=new WeakMap,f=null;function E(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){let m=b.mapping;(m===$i||m===hs||m===jr||m===ea)&&x.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=v(x):b=e.get(b)}return b}function v(x){let b=x.background,m=_.get(x);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},_.set(x,m));let S=x.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==S){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;f===null&&(f=new Vc(i)),m.renderTarget=f.fromTexture(b,S,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function d(x){let b=!1,m=E(x);m===null?M(a,l):m&&m.isColor&&(M(m,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(x,b){let m=E(b);m&&m.isCubeTexture?(h===void 0&&(h=new ut(new Ni(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:Os(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(qh),h.material.toneMapped=Wt.getTransfer(m.colorSpace)!==en,(p!==m||c!==m.version||o!==i.toneMapping)&&(h.material.needsUpdate=!0,p=m,c=m.version,o=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(u===void 0&&(u=new ut(new Mn(2,2),new yn({name:"BackgroundMaterial",uniforms:Os(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=m,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.toneMapped=Wt.getTransfer(m.colorSpace)!==en,m.matrixAutoUpdate===!0&&m.updateMatrix(),u.material.uniforms.uvTransform.value.copy(m.matrix),(p!==m||c!==m.version||o!==i.toneMapping)&&(u.material.needsUpdate=!0,p=m,c=m.version,o=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null))}function M(x,b){x.getRGB(ol,Fc(i)),t.buffers.color.setClear(ol.r,ol.g,ol.b,b,r)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),_=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),l=b,M(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,M(a,l)},render:d,addToRenderList:y,dispose:g}}function S0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=o(null),r=s,a=!1;function l(D,L,F,k,W){let U=!1,T=c(D,k,F,L);r!==T&&(r=T,h(r.object)),U=_(D,k,F,W),U&&f(D,k,F,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,g(D,L,F,k),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function u(){return i.createVertexArray()}function h(D){return i.bindVertexArray(D)}function p(D){return i.deleteVertexArray(D)}function c(D,L,F,k){let W=k.wireframe===!0,U=n[L.id];U===void 0&&(U={},n[L.id]=U);let T=D.isInstancedMesh===!0?D.id:0,H=U[T];H===void 0&&(H={},U[T]=H);let B=H[F.id];B===void 0&&(B={},H[F.id]=B);let V=B[W];return V===void 0&&(V=o(u()),B[W]=V),V}function o(D){let L=[],F=[],k=[];for(let W=0;W<t;W++)L[W]=0,F[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:k,object:D,attributes:{},index:null}}function _(D,L,F,k){let W=r.attributes,U=L.attributes,T=0,H=F.getAttributes();for(let B in H)if(H[B].location>=0){let $=W[B],ue=U[B];if(ue===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(ue=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(ue=D.instanceColor)),$===void 0||$.attribute!==ue||ue&&$.data!==ue.data)return!0;T++}return r.attributesNum!==T||r.index!==k}function f(D,L,F,k){let W={},U=L.attributes,T=0,H=F.getAttributes();for(let B in H)if(H[B].location>=0){let $=U[B];$===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&($=D.instanceColor));let ue={};ue.attribute=$,$&&$.data&&(ue.data=$.data),W[B]=ue,T++}r.attributes=W,r.attributesNum=T,r.index=k}function E(){let D=r.newAttributes;for(let L=0,F=D.length;L<F;L++)D[L]=0}function v(D){d(D,0)}function d(D,L){let F=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;F[D]=1,k[D]===0&&(i.enableVertexAttribArray(D),k[D]=1),W[D]!==L&&(i.vertexAttribDivisor(D,L),W[D]=L)}function y(){let D=r.newAttributes,L=r.enabledAttributes;for(let F=0,k=L.length;F<k;F++)L[F]!==D[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function M(D,L,F,k,W,U,T){T===!0?i.vertexAttribIPointer(D,L,F,W,U):i.vertexAttribPointer(D,L,F,k,W,U)}function g(D,L,F,k){E();let W=k.attributes,U=F.getAttributes(),T=L.defaultAttributeValues;for(let H in U){let B=U[H];if(B.location>=0){let V=W[H];if(V===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),V!==void 0){let $=V.normalized,ue=V.itemSize,Pe=e.get(V);if(Pe===void 0)continue;let ae=Pe.buffer,N=Pe.type,Z=Pe.bytesPerElement,O=N===i.INT||N===i.UNSIGNED_INT||V.gpuType===wo;if(V.isInterleavedBufferAttribute){let P=V.data,X=P.isInterleavedBuffer===!0?P.stride:P.itemSize,ee=V.offset;if(P.isInstancedInterleavedBuffer||P.isInstancedBufferAttribute){for(let G=0;G<B.locationSize;G++)d(B.location+G,P.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let G=0;G<B.locationSize;G++)v(B.location+G);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let G=0;G<B.locationSize;G++)M(B.location+G,ue/B.locationSize,N,$,X*Z,(ee+ue/B.locationSize*G)*Z,O)}else{if(V.isInstancedBufferAttribute){for(let P=0;P<B.locationSize;P++)d(B.location+P,V.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let P=0;P<B.locationSize;P++)v(B.location+P);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let P=0;P<B.locationSize;P++)M(B.location+P,ue/B.locationSize,N,$,ue*Z,ue/B.locationSize*P*Z,O)}}else if(T!==void 0){let $=T[H];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(B.location,$);break;case 3:i.vertexAttrib3fv(B.location,$);break;case 4:i.vertexAttrib4fv(B.location,$);break;default:i.vertexAttrib1fv(B.location,$)}}}}y()}function x(){C();for(let D in n){let L=n[D];for(let F in L){let k=L[F];for(let W in k){let U=k[W];for(let T in U)p(U[T].object),delete U[T];delete k[W]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;let L=n[D.id];for(let F in L){let k=L[F];for(let W in k){let U=k[W];for(let T in U)p(U[T].object),delete U[T];delete k[W]}}delete n[D.id]}function m(D){for(let L in n){let F=n[L];for(let k in F){let W=F[k];if(W[D.id]===void 0)continue;let U=W[D.id];for(let T in U)p(U[T].object),delete U[T];delete W[D.id]}}}function S(D){for(let L in n){let F=n[L],k=D.isInstancedMesh===!0?D.id:0,W=F[k];if(W!==void 0){for(let U in W){let T=W[U];for(let H in T)p(T[H].object),delete T[H];delete W[U]}delete F[k],Object.keys(F).length===0&&delete n[L]}}}function C(){A(),a=!0,r!==s&&(r=s,h(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:C,resetDefaultState:A,dispose:x,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:E,enableAttribute:v,disableUnusedAttributes:y}}function w0(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,p){p!==0&&(i.drawArraysInstanced(n,u,h,p),t.update(h,n,p))}function l(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,p);let o=0;for(let _=0;_<p;_++)o+=h[_];t.update(o,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function T0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==yi&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(m){let S=m===ei&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Gn&&m!==jn&&!S&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",p=u(h);p!==h&&(It("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);let c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),o=t.logarithmicDepthBuffer===!0&&c===!1;t.reversedDepthBuffer===!0&&c===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&c===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:o,reversedDepthBuffer:c,maxTextures:_,maxVertexTextures:f,maxTextureSize:E,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:g,maxSamples:x,samples:b}}function E0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Kn,l=new Dt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(c,o){let _=c.length!==0||o||n!==0||s;return s=o,n=c.length,_},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,o){t=p(c,o,0)},this.setState=function(c,o,_){let f=c.clippingPlanes,E=c.clipIntersection,v=c.clipShadows,d=i.get(c);if(!s||f===null||f.length===0||r&&!v)r?p(null):h();else{let y=r?0:n,M=y*4,g=d.clippingState||null;u.value=g,g=p(f,o,M,_);for(let x=0;x!==M;++x)g[x]=t[x];d.clippingState=g,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=y}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(c,o,_,f){let E=c!==null?c.length:0,v=null;if(E!==0){if(v=u.value,f!==!0||v===null){let d=_+E*4,y=o.matrixWorldInverse;l.getNormalMatrix(y),(v===null||v.length<d)&&(v=new Float32Array(d));for(let M=0,g=_;M!==E;++M,g+=4)a.copy(c[M]).applyMatrix4(y,l),a.normal.toArray(v,g),v[g+3]=a.constant}u.value=v,u.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,v}}var Eh=256,A0=3,R0=20,Xh=256,Yh=16,C0=3,P0=new fe,I0=new kt,hl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=P0}=r,u=this._renderer;this._setSize(a);let h=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);let c=u.autoClear,o=u.autoClearColor,_=u.autoClearDepth,f=u.autoClearStencil,E=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,E===null&&(e.background=u.getClearColor(I0));let v=new us(n,s,p);return v.position.copy(l),v.update(u,e),u.autoClear=c,u.autoClearColor=o,u.autoClearDepth=_,u.autoClearStencil=f,e.background=E,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Eh,al(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===hs?this._setSize(e.image.length===0?Eh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ul(e,!1,!1),n=Math.log2(e)-A0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ul(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=L0(),this._integrationMaterial=D0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Yh);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-C0)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let u=l>0?Math.log2(t)+.5*Math.log2(6/(Xh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=u,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=N0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function L0(){return yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xh}u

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
	`)}function D0(){return yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yh}},`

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
	`)}function N0(){return yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R0}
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
	`)}function U0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(o,_=!1){return o==null?null:_?a(o):r(o)}function r(o){if(o&&o.isTexture){let _=o.mapping;if(_===jr||_===ea)if(e.has(o)){let f=e.get(o).texture;return l(f,o.mapping)}else{let f=o.image;if(f&&f.height>0){let E=new ks(f.height);return E.fromEquirectangularTexture(i,o),e.set(o,E),o.addEventListener("dispose",h),l(E.texture,o.mapping)}else return null}}return o}function a(o){if(o&&o.isTexture&&o.isPMREMTexture!==!0){let _=o.mapping,f=_===jr||_===ea,E=_===$i||_===hs;if(f||E){let v=t.get(o),d=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return n===null&&(n=new hl(i)),v=f?n.fromEquirectangular(o,v):n.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,t.set(o,v),v.texture;if(v!==void 0)return v.texture;{let y=o.image;return f&&y&&y.height>0||E&&y&&u(y)?(n===null&&(n=new hl(i)),v=f?n.fromEquirectangular(o):n.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,t.set(o,v),o.addEventListener("dispose",p),v.texture):null}}}return o}function l(o,_){return _===jr?o.mapping=$i:_===ea&&(o.mapping=hs),o}function u(o){let _=0,f=6;for(let E=0;E<f;E++)o[E]!==void 0&&_++;return _===f}function h(o){let _=o.target;_.removeEventListener("dispose",h);let f=e.get(_);f!==void 0&&(e.delete(_),f.dispose())}function p(o){let _=o.target;_.removeEventListener("dispose",p);let f=t.get(_);f!==void 0&&(t.delete(_),f.dispose())}function c(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:c}}function F0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Pi("WebGLRenderer: "+n+" extension not supported."),s}}}function O0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function l(f){u(f.target)}function u(f){f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",l),delete s[f.id],a.unregister(f);let E=r.get(f);E&&(e.remove(E),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function h(f,E){return s[E.id]!==void 0||(E.addEventListener("dispose",l),s[E.id]=new WeakRef(E),a.register(E,E.id,E),t.memory.geometries++),E}function p(f){let E=f.attributes;for(let v in E)e.update(E[v],i.ARRAY_BUFFER)}function c(f){let E=f.index,v=f.attributes.position,d=0;if(v===void 0)return;let y=E!==null?E.count:v.count-1,M=v.count>=65535?As:Es,g=new M(Math.ceil(y/3)*6,1),x=g.array;if(E!==null){let m=E.array;d=E.version;for(let S=0,C=0;S<y;S+=3){let A=m[S+0],D=m[S+1],L=m[S+2];x[C++]=A,x[C++]=D,x[C++]=D,x[C++]=L,x[C++]=L,x[C++]=A}}else{d=v.version;for(let m=0,S=0;m<y;m+=3){let C=m+0,A=m+1,D=m+2;x[S++]=C,x[S++]=A,x[S++]=A,x[S++]=D,x[S++]=D,x[S++]=C}}g.version=d;let b=r.get(f);b&&e.remove(b),r.set(f,g)}function o(f){let E=r.get(f);if(E){let v=f.index;v!==null&&E.version<v.version&&c(f)}else c(f);return r.get(f)}function _(){for(let f in s){let E=s[f].deref();E!==void 0&&u(E)}}return{get:h,update:p,getWireframeAttribute:o,dispose:_}}function k0(i,e,t){let n;function s(c){n=c}let r,a;function l(c){r=c.type,a=c.bytesPerElement}function u(c,o){i.drawElements(n,o,r,c*a),t.update(o,n,1)}function h(c,o,_){_!==0&&(i.drawElementsInstanced(n,o,r,c*a,_),t.update(o,n,_))}function p(c,o,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,c,0,_);let E=0;for(let v=0;v<_;v++)E+=o[v];t.update(E,n,1)}this.setMode=s,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=p}function B0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function z0(i,e,t){let n=new WeakMap,s=new rn;function r(a,l,u){let h=a.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,c=p!==void 0?p.length:0,o=n.get(l);if(o===void 0||o.count!==c){let C=function(){m.dispose(),n.delete(l),l.removeEventListener("dispose",C)};o!==void 0&&o.texture.dispose();let _=l.morphAttributes.position!==void 0,f=l.morphAttributes.normal!==void 0,E=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],M=0;_===!0&&(M=1),f===!0&&(M=2),E===!0&&(M=3);let g=l.attributes.position.count*M,x=1;g>e.maxTextureSize&&(x=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let b=new Float32Array(g*x*4*c),m=new zr(b,g,x,c);m.type=jn,m.needsUpdate=!0;let S=M*4;for(let A=0;A<c;A++){let D=v[A],L=d[A],F=y[A],k=g*x*4*A;for(let W=0;W<D.count;W++){let U=W*S;_===!0&&(s.fromBufferAttribute(D,W),b[k+U+0]=s.x,b[k+U+1]=s.y,b[k+U+2]=s.z,b[k+U+3]=0),f===!0&&(s.fromBufferAttribute(L,W),b[k+U+4]=s.x,b[k+U+5]=s.y,b[k+U+6]=s.z,b[k+U+7]=0),E===!0&&(s.fromBufferAttribute(F,W),b[k+U+8]=s.x,b[k+U+9]=s.y,b[k+U+10]=s.z,b[k+U+11]=F.itemSize===4?s.w:1)}}o={count:c,texture:m,size:new Ft(g,x)},n.set(l,o),l.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let E=0;E<h.length;E++)_+=h[E];let f=l.morphTargetsRelative?1:1-_;u.getUniforms().setValue(i,"morphTargetBaseInfluence",f),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",o.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",o.size)}return{update:r}}function H0(i,e,t,n,s){let r=new WeakMap;function a(h){let p=s.render.frame,c=h.geometry,o=e.get(h,c);if(r.get(o)!==p&&(e.update(o),r.set(o,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),r.get(h)!==p&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,p))),h.isSkinnedMesh){let _=h.skeleton;r.get(_)!==p&&(_.update(),r.set(_,p))}return o}function l(){r=new WeakMap}function u(h){let p=h.target;p.removeEventListener("dispose",u),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:a,dispose:l}}var V0={[mc]:"LINEAR_TONE_MAPPING",[gc]:"REINHARD_TONE_MAPPING",[vc]:"CINEON_TONE_MAPPING",[xc]:"ACES_FILMIC_TONE_MAPPING",[_c]:"AGX_TONE_MAPPING",[bc]:"NEUTRAL_TONE_MAPPING",[yc]:"CUSTOM_TONE_MAPPING"};function G0(i,e,t,n,s,r){let a=new Un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,h=null,p=new Xt;p.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new gt([0,2,0,0,2,0],2));let c=new lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),o=new ut(p,c),_=new pr(-1,1,1,-1,0,1),f=null,E=null,v=!1,d,y=null,M=[],g=!1,x=performance.now();this.setSize=function(b,m){a.setSize(b,m),l!==null&&l.setSize(b,m),u!==null&&u.setSize(b,m);for(let S=0;S<M.length;S++){let C=M[S];C.setSize&&C.setSize(b,m)}},this.setEffects=function(b){M=b,g=M.length>0&&M[0].isRenderPass===!0;let m=a.width,S=a.height;M.length>0&&l===null&&(l=new Un(m,S,{type:ei,depthBuffer:!1,stencilBuffer:!1}),u=new Un(m,S,{type:ei,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&M.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&h===null&&(h=new xi(m,S),r===!0&&(h.format=Fi,h.type=Fs)),a.dispose(),a.depthTexture=C?h:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<M.length;A++){let D=M[A];D.setSize&&D.setSize(m,S),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(h)}},this.begin=function(b,m){if(v||b.toneMapping===ci&&M.length===0)return!1;if(y=m,m!==null){let S=m.width,C=m.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return g===!1&&b.setRenderTarget(a),d=b.toneMapping,b.toneMapping=ci,!0},this.hasRenderPass=function(){return g},this.end=function(b){b.toneMapping=d,v=!0;let m=performance.now(),S=(m-x)/1e3;x=m;let C=a,A=l;for(let D=0;D<M.length;D++){let L=M[D];L.enabled!==!1&&(L.render(b,A,C,S),L.needsSwap!==!1&&(C=A,A=A===l?u:l))}if(f!==b.outputColorSpace||E!==b.toneMapping){f=b.outputColorSpace,E=b.toneMapping,c.defines={},Wt.getTransfer(f)===en&&(c.defines.SRGB_TRANSFER="");let D=V0[E];D&&(c.defines[D]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(y),b.render(o,_),y=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h!==null&&h.dispose(),p.dispose(),c.dispose()}}var Zh=new Nn,$h=new xi(1,1),Kh=new Wr(1),Jh=new zr,Qh=new so,jh=new Gr,Ah=[],Rh=[],Ch=new Float32Array(16),Ph=new Float32Array(9),Ih=new Float32Array(4);function _r(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ah[s];if(r===void 0&&(r=new Float32Array(s),Ah[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fl(i,e){let t=Rh[e];t===void 0&&(t=new Int32Array(e),Rh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function W0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function Y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function Z0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;Ih.set(n),i.uniformMatrix2fv(this.addr,!1,Ih),En(t,n)}}function $0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;Ph.set(n),i.uniformMatrix3fv(this.addr,!1,Ph),En(t,n)}}function K0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;Ch.set(n),i.uniformMatrix4fv(this.addr,!1,Ch),En(t,n)}}function J0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function tg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function pl(i){return i.version===0&&(i.compareFunction=Lc,i.needsUpdate=!0),i}function rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pl($h):r=Zh,t.setTexture2D(e||r,s)}function ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Qh,s)}function og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pl(Kh):r=jh,t.setTextureCube(e||r,s)}function lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jh,s)}function cg(i){switch(i){case 5126:return W0;case 35664:return q0;case 35665:return X0;case 35666:return Y0;case 35674:return Z0;case 35675:return $0;case 35676:return K0;case 5124:case 35670:return J0;case 35667:case 35671:return Q0;case 35668:case 35672:return j0;case 35669:case 35673:return eg;case 5125:return tg;case 36294:return ng;case 36295:return ig;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}function ug(i,e){i.uniform1fv(this.addr,e)}function hg(i,e){let t=_r(e,this.size,2);i.uniform2fv(this.addr,t)}function dg(i,e){let t=_r(e,this.size,3);i.uniform3fv(this.addr,t)}function fg(i,e){let t=_r(e,this.size,4);i.uniform4fv(this.addr,t)}function pg(i,e){let t=_r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mg(i,e){let t=_r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gg(i,e){let t=_r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function vg(i,e){i.uniform1iv(this.addr,e)}function xg(i,e){i.uniform2iv(this.addr,e)}function yg(i,e){i.uniform3iv(this.addr,e)}function _g(i,e){i.uniform4iv(this.addr,e)}function bg(i,e){i.uniform1uiv(this.addr,e)}function Mg(i,e){i.uniform2uiv(this.addr,e)}function Sg(i,e){i.uniform3uiv(this.addr,e)}function wg(i,e){i.uniform4uiv(this.addr,e)}function Tg(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=pl($h):a=Zh;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Eg(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Qh,r[a])}function Ag(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=pl(Kh):a=jh;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Rg(i,e,t){let n=this.cache,s=e.length,r=fl(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jh,r[a])}function Cg(i){switch(i){case 5126:return ug;case 35664:return hg;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return vg;case 35667:case 35671:return xg;case 35668:case 35672:return yg;case 35669:case 35673:return _g;case 5125:return bg;case 36294:return Mg;case 36295:return Sg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Rg}}var Gc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=cg(t.type)}},Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cg(t.type)}},qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},zc=/(\w+)(\])?(\[|\.)?/g;function Lh(i,e){i.seq.push(e),i.map[e.id]=e}function Pg(i,e,t){let n=i.name,s=n.length;for(zc.lastIndex=0;;){let r=zc.exec(n),a=zc.lastIndex,l=r[1],u=r[2]==="]",h=r[3];if(u&&(l=l|0),h===void 0||h==="["&&a+2===s){Lh(t,h===void 0?new Gc(l,i,e):new Wc(l,i,e));break}else{let c=t.map[l];c===void 0&&(c=new qc(l),Lh(t,c)),t=c}}}var xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);Pg(l,u,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],u=n[l.id];u.needsUpdate!==!1&&l.setValue(e,u.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Dh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ig=37297,Lg=0;function Dg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Nh=new Dt;function Ng(i){Wt._getMatrix(Nh,Wt.workingColorSpace,i);let e=`mat3( ${Nh.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(i)){case Or:return[e,"LinearTransferOETF"];case en:return[e,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Uh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Dg(i.getShaderSource(e),l)}else return r}function Ug(i,e){let t=Ng(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fg={[mc]:"Linear",[gc]:"Reinhard",[vc]:"Cineon",[xc]:"ACESFilmic",[_c]:"AgX",[bc]:"Neutral",[yc]:"Custom"};function Og(i,e){let t=Fg[e];return t===void 0?(It("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ll=new fe;function kg(){Wt.getLuminanceCoefficients(ll);let i=ll.x.toFixed(4),e=ll.y.toFixed(4),t=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function zg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function ha(i){return i!==""}function Fh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Oh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(Vg,Gg)}function Gg(i,e){let t=Bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xc(t)}var Wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(Wg,qg)}function qg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Xg={[Jr]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function Yg(i){return Xg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zg={[hs]:"ENVMAP_MODE_REFRACTION"};function $g(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kg={[pc]:"ENVMAP_BLENDING_MULTIPLY",[ih]:"ENVMAP_BLENDING_MIX",[sh]:"ENVMAP_BLENDING_ADD"};function Jg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kg[i.combine]||"ENVMAP_BLENDING_NONE"}function Qg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,u=Yg(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=$g(t),c=Jg(t),o=Bg(t),_=zg(r),f=s.createProgram(),E,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ha).join(`
`),E.length>0&&(E+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ha).join(`
`),v.length>0&&(v+=`
`)):(E=[Bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),v=[Bh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+c:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?Bt.tonemapping_pars_fragment:"",t.toneMapping!==ci?Og("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Ug("linearToOutputTexel",t.outputColorSpace),kg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),a=Xc(a),a=Fh(a,t),a=Oh(a,t),l=Xc(l),l=Fh(l,t),l=Oh(l,t),a=kh(a),l=kh(l),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,E=[o,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,v=["#define varying in",t.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=d+E+a,M=d+v+l,g=Dh(s,s.VERTEX_SHADER,y),x=Dh(s,s.FRAGMENT_SHADER,M);s.attachShader(f,g),s.attachShader(f,x),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function b(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(f)||"",L=s.getShaderInfoLog(g)||"",F=s.getShaderInfoLog(x)||"",k=D.trim(),W=L.trim(),U=F.trim(),T=!0,H=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(T=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,g,x);else{let B=Uh(s,g,"vertex"),V=Uh(s,x,"fragment");Et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+B+`
`+V)}else k!==""?It("WebGLProgram: Program Info Log:",k):(W===""||U==="")&&(H=!1);H&&(A.diagnostics={runnable:T,programLog:k,vertexShader:{log:W,prefix:E},fragmentShader:{log:U,prefix:v}})}s.deleteShader(g),s.deleteShader(x),m=new xr(s,f),S=Hg(s,f)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(f,Ig)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lg++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=g,this.fragmentShader=x,this}var jg=0,Yc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zc(e),t.set(e,n)),n}},Zc=class{constructor(e){this.id=jg++,this.code=e,this.usedTimes=0}};function ev(i){return i===ds||i===aa||i===oa}function tv(i,e,t,n,s,r){let a=new dr,l=new Yc,u=new Set,h=[],p=new Map,c=n.logarithmicDepthBuffer,o={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){return u.add(m),m===0?"uv":`uv${m}`}function f(m,S,C,A,D,L){let F=A.fog,k=D.geometry,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,U=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,T=e.get(m.envMap||W,U),H=o[m.type],B=n.precision;m.precision!==null&&(B=n.getMaxPrecision(m.precision),B!==m.precision&&It("WebGLProgram.getParameters:",m.precision,"not supported, using",B,"instead."));let V=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,$=V!==void 0?V.length:0,ue=0;k.morphAttributes.position!==void 0&&(ue=1),k.morphAttributes.normal!==void 0&&(ue=2),k.morphAttributes.color!==void 0&&(ue=3);let Pe,ae,N,Z;if(H){let Je=ki[H];Pe=Je.vertexShader,ae=Je.fragmentShader}else{Pe=m.vertexShader,ae=m.fragmentShader;let Je=l.getVertexShaderStage(m),Tt=l.getFragmentShaderStage(m);l.update(m,Je,Tt),N=Je.id,Z=Tt.id}let O=i.getRenderTarget(),P=i.state.buffers.depth.getReversed(),X=D.isInstancedMesh===!0,ee=D.isBatchedMesh===!0,G=!!m.map,q=!!m.matcap,oe=!!T,ne=oe&&T.isPMREMTexture===!0,he=!!m.aoMap,ve=!!m.lightMap,xe=!!m.bumpMap&&m.wireframe===!1,Ae=!!m.normalMap,He=!!m.displacementMap,We=!!m.emissiveMap,Qe=!!m.metalnessMap,je=!!m.roughnessMap,mt=m.anisotropy>0,te=m.clearcoat>0,zt=m.diffuseRoughness>0,pt=m.dispersion>0,Vt=m.retroreflectivity>0,Ge=m.iridescence>0,Nt=m.sheen>0,tt=m.transmission>0,qe=mt&&!!m.anisotropyMap,z=te&&!!m.clearcoatMap,R=te&&!!m.clearcoatNormalMap,K=te&&!!m.clearcoatRoughnessMap,Fe=zt&&!!m.diffuseRoughnessMap,Se=Ge&&!!m.iridescenceMap,Re=Ge&&!!m.iridescenceThicknessMap,we=Nt&&!!m.sheenColorMap,ce=Nt&&!!m.sheenRoughnessMap,le=!!m.specularMap,Le=!!m.specularColorMap,ze=!!m.specularIntensityMap,Y=tt&&!!m.transmissionMap,_e=tt&&!!m.thicknessMap,Ne=!!m.gradientMap,Oe=!!m.alphaMap,Me=m.alphaTest>0,Xe=!!m.alphaHash,ct=!!m.extensions,De=ci;m.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(De=i.toneMapping);let yt=ne?T.isCompressedCubeTexture?T.image[0].mipmaps:T.mipmaps:null,at={shaderID:H,shaderType:m.type,shaderName:m.name,vertexShader:Pe,fragmentShader:ae,defines:m.defines,customVertexShaderID:N,customFragmentShaderID:Z,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:B,batching:ee,batchingColor:ee&&D._colorsTexture!==null,instancing:X,instancingColor:X&&D.instanceColor!==null,instancingMorph:X&&D.morphTexture!==null,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:G,matcap:q,envMap:oe,envMapMode:oe&&T.mapping,envMapPMREM:ne,envMapMaxLod:ne?yt.length-1:null,envMapSize:ne?yt[0].width:null,aoMap:he,lightMap:ve,bumpMap:xe,normalMap:Ae,displacementMap:He,emissiveMap:We,normalMapObjectSpace:Ae&&m.normalMapType===oh,normalMapTangentSpace:Ae&&m.normalMapType===Pc,packedNormalMap:Ae&&m.normalMapType===Pc&&ev(m.normalMap.format),metalnessMap:Qe,roughnessMap:je,anisotropy:mt,anisotropyMap:qe,clearcoat:te,clearcoatMap:z,clearcoatNormalMap:R,clearcoatRoughnessMap:K,diffuseRoughness:zt,diffuseRoughnessMap:Fe,dispersion:pt,retroreflection:Vt,iridescence:Ge,iridescenceMap:Se,iridescenceThicknessMap:Re,sheen:Nt,sheenColorMap:we,sheenRoughnessMap:ce,specularMap:le,specularColorMap:Le,specularIntensityMap:ze,transmission:tt,transmissionMap:Y,thicknessMap:_e,gradientMap:Ne,opaque:m.transparent===!1&&m.blending===wn&&m.alphaToCoverage===!1,alphaMap:Oe,alphaTest:Me,alphaHash:Xe,combine:m.combine,mapUv:G&&_(m.map.channel),aoMapUv:he&&_(m.aoMap.channel),lightMapUv:ve&&_(m.lightMap.channel),bumpMapUv:xe&&_(m.bumpMap.channel),normalMapUv:Ae&&_(m.normalMap.channel),displacementMapUv:He&&_(m.displacementMap.channel),emissiveMapUv:We&&_(m.emissiveMap.channel),metalnessMapUv:Qe&&_(m.metalnessMap.channel),roughnessMapUv:je&&_(m.roughnessMap.channel),anisotropyMapUv:qe&&_(m.anisotropyMap.channel),clearcoatMapUv:z&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:R&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&_(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Fe&&_(m.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:we&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:ce&&_(m.sheenRoughnessMap.channel),specularMapUv:le&&_(m.specularMap.channel),specularColorMapUv:Le&&_(m.specularColorMap.channel),specularIntensityMapUv:ze&&_(m.specularIntensityMap.channel),transmissionMapUv:Y&&_(m.transmissionMap.channel),thicknessMapUv:_e&&_(m.thicknessMap.channel),alphaMapUv:Oe&&_(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ae||mt),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(G||Oe),fog:!!F,useFog:m.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&Ae===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:P,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ue,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Je=>Je.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:G&&m.map.isVideoTexture===!0&&Wt.getTransfer(m.map.colorSpace)===en,decodeVideoTextureEmissive:We&&m.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(m.emissiveMap.colorSpace)===en,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Yt,flipSided:m.side===Cn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ct&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&m.extensions.multiDraw===!0||ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return at.vertexUv1s=u.has(1),at.vertexUv2s=u.has(2),at.vertexUv3s=u.has(3),u.clear(),at}function E(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)S.push(C),S.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(v(S,m),d(S,m)),S.push(m.customProgramCacheKey),S.join()}function v(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function d(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function y(m){let S=o[m.type],C;if(S){let A=ki[S];C=_h.clone(A.uniforms)}else C=m.uniforms;return C}function M(m,S){let C=p.get(S);return C!==void 0?++C.usedTimes:(C=new Qg(i,S,m,s),h.push(C),p.set(S,C)),C}function g(m){if(--m.usedTimes===0){let S=h.indexOf(m);h[S]=h[h.length-1],h.pop(),p.delete(m.cacheKey),m.destroy()}}function x(m){l.remove(m)}function b(){l.dispose()}return{getParameters:f,getProgramCacheKey:E,getUniforms:y,acquireProgram:M,releaseProgram:g,releaseShaderCache:x,programs:h,dispose:b}}function nv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,u){i.get(a)[l]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function iv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function zh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(o){let _=0;return o.isInstancedMesh&&(_+=2),o.isSkinnedMesh&&(_+=1),_}function l(o,_,f,E,v,d){let y=i[e];return y===void 0?(y={id:o.id,object:o,geometry:_,material:f,materialVariant:a(o),groupOrder:E,renderOrder:o.renderOrder,z:v,group:d},i[e]=y):(y.id=o.id,y.object=o,y.geometry=_,y.material=f,y.materialVariant=a(o),y.groupOrder=E,y.renderOrder=o.renderOrder,y.z=v,y.group=d),e++,y}function u(o,_,f,E,v,d,y){y.reversedDepth===!0&&(v=-v);let M=l(o,_,f,E,v,d);f.transmission>0?n.push(M):f.transparent===!0?s.push(M):t.push(M)}function h(o,_,f,E,v,d){let y=l(o,_,f,E,v,d);f.transmission>0?n.unshift(y):f.transparent===!0?s.unshift(y):t.unshift(y)}function p(o,_){t.length>1&&t.sort(o||iv),n.length>1&&n.sort(_||zh),s.length>1&&s.sort(_||zh)}function c(){for(let o=e,_=i.length;o<_;o++){let f=i[o];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:u,unshift:h,finish:c,sort:p}}function sv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Hh,i.set(n,[a])):s>=r.length?(a=new Hh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function rv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new fe,color:new kt};break;case"SpotLight":t={position:new fe,direction:new fe,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new fe,color:new kt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new fe,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":t={color:new kt,position:new fe,halfWidth:new fe,halfHeight:new fe};break}return i[e.id]=t,t}}}function av(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ov=0;function lv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cv(i){let e=new rv,t=av(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new fe,r=new bt,a=new bt;function l(h){let p=0,c=0,o=0,_=0,f=0,E=0,v=0,d=0,y=0,M=0,g=0,x=0,b=0,m=0,S=0,C=0;h.sort(lv);for(let D=0,L=h.length;D<L;D++){let F=h[D],k=F.color,W=F.intensity,U=F.distance,T=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ds?T=F.shadow.map.texture:T=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)p+=k.r*W,c+=k.g*W,o+=k.b*W;else if(F.isSunLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let B=F.shadow,V=t.get(F);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[f]=V,n.sunShadowMap[f]=T;let $=B.getViewportCount();for(let ue=0;ue<$;ue++)n.sunShadowMatrix[E+ue]=B.getMatrix(ue),n.sunShadowCascade[E+ue]=B._cascadeData[ue];E+=$,f++}n.sun[_]=H,_++}else if(F.isDirectionalLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let B=F.shadow,V=t.get(F);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,n.directionalShadow[v]=V,n.directionalShadowMap[v]=T,n.directionalShadowMatrix[v]=F.shadow.matrix,x++}n.directional[v]=H,v++}else if(F.isSpotLight){let H=e.get(F);H.position.setFromMatrixPosition(F.matrixWorld),H.color.copy(k).multiplyScalar(W),H.distance=U,H.coneCos=Math.cos(F.angle),H.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),H.decay=F.decay,n.spot[y]=H;let B=F.shadow;if(F.map&&(n.spotLightMap[S]=F.map,S++,B.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[y]=B.matrix,F.castShadow){let V=t.get(F);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=T,m++}y++}else if(F.isRectAreaLight){let H=e.get(F);H.color.copy(k).multiplyScalar(W),H.halfWidth.set(F.width*.5,0,0),H.halfHeight.set(0,F.height*.5,0),n.rectArea[M]=H,M++}else if(F.isPointLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),H.distance=F.distance,H.decay=F.decay,F.castShadow){let B=F.shadow,V=t.get(F);V.shadowIntensity=B.intensity,V.shadowBias=B.bias,V.shadowNormalBias=B.normalBias,V.shadowRadius=B.radius,V.shadowMapSize=B.mapSize,V.shadowCameraNear=B.camera.near,V.shadowCameraFar=B.camera.far,n.pointShadow[d]=V,n.pointShadowMap[d]=T,n.pointShadowMatrix[d]=F.shadow.matrix,b++}n.point[d]=H,d++}else if(F.isHemisphereLight){let H=e.get(F);H.skyColor.copy(F.color).multiplyScalar(W),H.groundColor.copy(F.groundColor).multiplyScalar(W),n.hemi[g]=H,g++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=c,n.ambient[2]=o;let A=n.hash;(A.sunLength!==_||A.directionalLength!==v||A.pointLength!==d||A.spotLength!==y||A.rectAreaLength!==M||A.hemiLength!==g||A.numSunShadows!==f||A.numDirectionalShadows!==x||A.numPointShadows!==b||A.numSpotShadows!==m||A.numSpotMaps!==S)&&(n.sun.length=_,n.directional.length=v,n.spot.length=y,n.rectArea.length=M,n.point.length=d,n.hemi.length=g,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.directionalShadowMatrix.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,A.sunLength=_,A.directionalLength=v,A.pointLength=d,A.spotLength=y,A.rectAreaLength=M,A.hemiLength=g,A.numSunShadows=f,A.numDirectionalShadows=x,A.numPointShadows=b,A.numSpotShadows=m,A.numSpotMaps=S,n.version=ov++)}function u(h,p){let c=0,o=0,_=0,f=0,E=0,v=0,d=p.matrixWorldInverse;for(let y=0,M=h.length;y<M;y++){let g=h[y];if(g.isSunLight){let x=n.sun[c];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(d),c++}else if(g.isDirectionalLight){let x=n.directional[o];x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(d),o++}else if(g.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(d),f++}else if(g.isRectAreaLight){let x=n.rectArea[E];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(d),a.identity(),r.copy(g.matrixWorld),r.premultiply(d),a.extractRotation(r),x.halfWidth.set(g.width*.5,0,0),x.halfHeight.set(0,g.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),E++}else if(g.isPointLight){let x=n.point[_];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(d),_++}else if(g.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(d),v++}}}return{setup:l,setupView:u,state:n}}function Vh(i){let e=new cv(i),t=[],n=[],s=[];function r(c){p.camera=c,t.length=0,n.length=0,s.length=0}function a(c){c.isLightProbeGrid?s.push(c):t.push(c)}function l(c){n.push(c)}function u(){e.setup(t),s.sort((c,o)=>c.priority-o.priority||c.id-o.id)}function h(c){e.setupView(t,c)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:u,setupLightsView:h,pushLight:a,pushShadow:l}}function uv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Vh(i),e.set(s,[l])):r>=a.length?(l=new Vh(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`,fv=[new fe(1,0,0),new fe(-1,0,0),new fe(0,1,0),new fe(0,-1,0),new fe(0,0,1),new fe(0,0,-1)],pv=[new fe(0,-1,0),new fe(0,-1,0),new fe(0,0,1),new fe(0,0,-1),new fe(0,-1,0),new fe(0,-1,0)],Gh=new bt,ua=new fe,Hc=new fe;function mv(i,e,t){let n=new Zi,s=new Ft,r=new Ft,a=new rn,l=new co,u=new uo,h={},p=t.maxTextureSize,c={[Ui]:Cn,[Cn]:Ui,[Yt]:Yt},o=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:hv,fragmentShader:dv}),_=o.clone();_.defines.HORIZONTAL_PASS=1;let f=new Xt;f.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new ut(f,o),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let d=this.type;this.render=function(b,m,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||b.length===0)return;this.type===zu&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ds),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=d!==this.type;F&&m.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(W=>W.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,W=b.length;k<W;k++){let U=b[k],T=U.shadow;if(T===void 0){It("WebGLShadowMap:",U,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);let H=T.getFrameExtents();s.multiply(H),r.copy(T.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/H.x),s.x=r.x*H.x,T.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/H.y),s.y=r.y*H.y,T.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(T.camera._reversedDepth=B,T.map===null||F===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===mr){if(U.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new Un(s.x,s.y,{format:ds,type:ei,minFilter:Dn,magFilter:Dn,generateMipmaps:!1}),T.map.texture.name=U.name+".shadowMap",T.map.depthTexture=new xi(s.x,s.y,jn),T.map.depthTexture.name=U.name+".shadowMapDepth",T.map.depthTexture.format=Ii,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=gn,T.map.depthTexture.magFilter=gn}else U.isPointLight?(T.map=new ks(s.x),T.map.depthTexture=new Wr(s.x,Qn)):(T.map=new Un(s.x,s.y),T.map.depthTexture=new xi(s.x,s.y,Qn)),T.map.depthTexture.name=U.name+".shadowMap",T.map.depthTexture.format=Ii,this.type===Jr?(T.map.depthTexture.compareFunction=B?Ic:la,T.map.depthTexture.minFilter=Dn,T.map.depthTexture.magFilter=Dn):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=gn,T.map.depthTexture.magFilter=gn);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==s.x||T.map.height!==s.y)&&T.map.setSize(s.x,s.y);let V=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();U.isPointLight!==!0&&T.updateMatrices(U,S);let $=(T.camera.layers.mask&4294967294)!==0?T.camera.layers:S.layers;for(let ue=0;ue<V;ue++){let Pe=T.getCamera(ue);if(U.isPointLight){let ae=T.camera,N=T.matrix,Z=U.distance||ae.far;Z!==ae.far&&(ae.far=Z,ae.updateProjectionMatrix()),ua.setFromMatrixPosition(U.matrixWorld),ae.position.copy(ua),Hc.copy(ae.position),Hc.add(fv[ue]),ae.up.copy(pv[ue]),ae.lookAt(Hc),ae.updateMatrixWorld(),N.makeTranslation(-ua.x,-ua.y,-ua.z),Gh.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),T._frustum.setFromProjectionMatrix(Gh,ae.coordinateSystem,ae.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)i.setRenderTarget(T.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(T.map),i.clear());let ae=T.getViewport(ue);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),L.viewport(a)}n=T.getFrustum(ue),g(m,S,Pe,U,$,this.type)}T.isPointLightShadow!==!0&&this.type===mr&&y(T,S),T.needsUpdate=!1}d=this.type,v.needsUpdate=!1,i.setRenderTarget(C,A,D)};function y(b,m){let S=e.update(E);o.defines.VSM_SAMPLES!==b.blurSamples&&(o.defines.VSM_SAMPLES=b.blurSamples,_.defines.VSM_SAMPLES=b.blurSamples,o.needsUpdate=!0,_.needsUpdate=!0),b.mapPass===null?b.mapPass=new Un(s.x,s.y,{format:ds,type:ei}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),o.uniforms.shadow_pass.value=b.map.depthTexture,o.uniforms.resolution.value.set(b.map.width,b.map.height),o.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(m,null,S,o,E,null),_.uniforms.shadow_pass.value=b.mapPass.texture,_.uniforms.resolution.value.set(b.map.width,b.map.height),_.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(m,null,S,_,E,null)}function M(b,m,S,C){let A=null,D=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)A=D;else if(A=S.isPointLight===!0?u:l,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let L=A.uuid,F=m.uuid,k=h[L];k===void 0&&(k={},h[L]=k);let W=k[F];W===void 0&&(W=A.clone(),k[F]=W,m.addEventListener("dispose",x)),A=W}if(A.visible=m.visible,A.wireframe=m.wireframe,C===mr?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:c[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=i.properties.get(A);L.light=S}return A}function g(b,m,S,C,A,D){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===mr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let k=e.update(b),W=b.material;if(Array.isArray(W)){let U=k.groups;for(let T=0,H=U.length;T<H;T++){let B=U[T],V=W[B.materialIndex];if(V&&V.visible){let $=M(b,V,C,D);b.onBeforeShadow(i,b,m,S,k,$,B),i.renderBufferDirect(S,null,k,$,b,B),b.onAfterShadow(i,b,m,S,k,$,B)}}}else if(W.visible){let U=M(b,W,C,D);b.onBeforeShadow(i,b,m,S,k,U,null),i.renderBufferDirect(S,null,k,U,b,null),b.onAfterShadow(i,b,m,S,k,U,null)}}let F=b.children;for(let k=0,W=F.length;k<W;k++)g(F[k],m,S,C,A,D)}function x(b){b.target.removeEventListener("dispose",x);for(let S in h){let C=h[S],A=b.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function gv(i,e){function t(){let Y=!1,_e=new rn,Ne=null,Oe=new rn(0,0,0,0);return{setMask:function(Me){Ne!==Me&&!Y&&(i.colorMask(Me,Me,Me,Me),Ne=Me)},setLocked:function(Me){Y=Me},setClear:function(Me,Xe,ct,De,yt){yt===!0&&(Me*=De,Xe*=De,ct*=De),_e.set(Me,Xe,ct,De),Oe.equals(_e)===!1&&(i.clearColor(Me,Xe,ct,De),Oe.copy(_e))},reset:function(){Y=!1,Ne=null,Oe.set(-1,0,0,0)}}}function n(){let Y=!1,_e=!1,Ne=null,Oe=null,Me=null;return{setReversed:function(Xe){if(_e!==Xe){let ct=e.get("EXT_clip_control");Xe?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT),_e=Xe;let De=Me;Me=null,this.setClear(De)}},getReversed:function(){return _e},setTest:function(Xe){Xe?P(i.DEPTH_TEST):X(i.DEPTH_TEST)},setMask:function(Xe){Ne!==Xe&&!Y&&(i.depthMask(Xe),Ne=Xe)},setFunc:function(Xe){if(_e&&(Xe=xh[Xe]),Oe!==Xe){switch(Xe){case Xa:i.depthFunc(i.NEVER);break;case Ya:i.depthFunc(i.ALWAYS);break;case Za:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case $a:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Oe=Xe}},setLocked:function(Xe){Y=Xe},setClear:function(Xe){Me!==Xe&&(Me=Xe,_e&&(Xe=1-Xe),i.clearDepth(Xe))},reset:function(){Y=!1,Ne=null,Oe=null,Me=null,_e=!1}}}function s(){let Y=!1,_e=null,Ne=null,Oe=null,Me=null,Xe=null,ct=null,De=null,yt=null;return{setTest:function(at){Y||(at?P(i.STENCIL_TEST):X(i.STENCIL_TEST))},setMask:function(at){_e!==at&&!Y&&(i.stencilMask(at),_e=at)},setFunc:function(at,Je,Tt){(Ne!==at||Oe!==Je||Me!==Tt)&&(i.stencilFunc(at,Je,Tt),Ne=at,Oe=Je,Me=Tt)},setOp:function(at,Je,Tt){(Xe!==at||ct!==Je||De!==Tt)&&(i.stencilOp(at,Je,Tt),Xe=at,ct=Je,De=Tt)},setLocked:function(at){Y=at},setClear:function(at){yt!==at&&(i.clearStencil(at),yt=at)},reset:function(){Y=!1,_e=null,Ne=null,Oe=null,Me=null,Xe=null,ct=null,De=null,yt=null}}}let r=new t,a=new n,l=new s,u={},h=new WeakMap,p={},c={},o={},_=new WeakMap,f=[],E=null,v=!1,d=null,y=null,M=null,g=null,x=null,b=null,m=null,S=new kt(0,0,0),C=0,A=!1,D=null,L=null,F=null,k=null,W=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,H=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),T=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),T=H>=2);let V=null,$={},ue=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),ae=new rn().fromArray(ue),N=new rn().fromArray(Pe);function Z(Y,_e,Ne,Oe){let Me=new Uint8Array(4),Xe=i.createTexture();i.bindTexture(Y,Xe),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<Ne;ct++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(_e,0,i.RGBA,1,1,Oe,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(_e+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return Xe}let O={};O[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),P(i.DEPTH_TEST),a.setFunc(lr),Ae(!1),He(cc),P(i.CULL_FACE),ve(Ds);function P(Y){p[Y]!==!0&&(i.enable(Y),p[Y]=!0)}function X(Y){p[Y]!==!1&&(i.disable(Y),p[Y]=!1)}function ee(Y,_e){return Y===i.FRAMEBUFFER?o[i.DRAW_FRAMEBUFFER]===_e&&o[i.READ_FRAMEBUFFER]===_e?!1:(i.bindFramebuffer(i.FRAMEBUFFER,_e),o[i.DRAW_FRAMEBUFFER]=_e,o[i.READ_FRAMEBUFFER]=_e,!0):o[Y]===_e?!1:(i.bindFramebuffer(Y,_e),o[Y]=_e,!0)}function G(Y){return Y===i.FRAMEBUFFER&&(Y=i.DRAW_FRAMEBUFFER),o[Y]||null}function q(Y,_e){let Ne=f,Oe=!1;if(Y){Ne=_.get(_e),Ne===void 0&&(Ne=[],_.set(_e,Ne));let Me=Y.textures;if(Ne.length!==Me.length||Ne[0]!==i.COLOR_ATTACHMENT0){for(let Xe=0,ct=Me.length;Xe<ct;Xe++)Ne[Xe]=i.COLOR_ATTACHMENT0+Xe;Ne.length=Me.length,Oe=!0}}else Ne[0]!==i.BACK&&(Ne[0]=i.BACK,Oe=!0);Oe&&i.drawBuffers(Ne)}function oe(Y){return E!==Y?(i.useProgram(Y),E=Y,!0):!1}let ne={[Ns]:i.FUNC_ADD,[Hu]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};ne[Gu]=i.MIN,ne[Wu]=i.MAX;let he={[qu]:i.ZERO,[Qr]:i.ONE,[Xu]:i.SRC_COLOR,[fc]:i.SRC_ALPHA,[Qu]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Zu]:i.DST_ALPHA,[Yu]:i.ONE_MINUS_SRC_COLOR,[gr]:i.ONE_MINUS_SRC_ALPHA,[Ju]:i.ONE_MINUS_DST_COLOR,[$u]:i.ONE_MINUS_DST_ALPHA,[ju]:i.CONSTANT_COLOR,[eh]:i.ONE_MINUS_CONSTANT_COLOR,[th]:i.CONSTANT_ALPHA,[nh]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(Y,_e,Ne,Oe,Me,Xe,ct,De,yt,at){if(Y===Ds){v===!0&&(X(i.BLEND),v=!1);return}if(v===!1&&(P(i.BLEND),v=!0),Y!==Pn){if(Y!==d||at!==A){if((y!==Ns||x!==Ns)&&(i.blendEquation(i.FUNC_ADD),y=Ns,x=Ns),at)switch(Y){case wn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uc:i.blendFunc(i.ONE,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Et("WebGLState: Invalid blending: ",Y);break}else switch(Y){case wn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hc:Et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dc:Et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Et("WebGLState: Invalid blending: ",Y);break}M=null,g=null,b=null,m=null,S.set(0,0,0),C=0,d=Y,A=at}return}Me=Me||_e,Xe=Xe||Ne,ct=ct||Oe,(_e!==y||Me!==x)&&(i.blendEquationSeparate(ne[_e],ne[Me]),y=_e,x=Me),(Ne!==M||Oe!==g||Xe!==b||ct!==m)&&(i.blendFuncSeparate(he[Ne],he[Oe],he[Xe],he[ct]),M=Ne,g=Oe,b=Xe,m=ct),(De.equals(S)===!1||yt!==C)&&(i.blendColor(De.r,De.g,De.b,yt),S.copy(De),C=yt),d=Y,A=!1}function xe(Y,_e){Y.side===Yt?X(i.CULL_FACE):P(i.CULL_FACE);let Ne=Y.side===Cn;_e&&(Ne=!Ne),Ae(Ne),Y.blending===wn&&Y.transparent===!1?ve(Ds):ve(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let Oe=Y.stencilWrite;l.setTest(Oe),Oe&&(l.setMask(Y.stencilWriteMask),l.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),l.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Qe(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?P(i.SAMPLE_ALPHA_TO_COVERAGE):X(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(Y){D!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),D=Y)}function He(Y){Y!==ku?(P(i.CULL_FACE),Y!==L&&(Y===cc?i.cullFace(i.BACK):Y===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):X(i.CULL_FACE),L=Y}function We(Y){Y!==F&&(T&&i.lineWidth(Y),F=Y)}function Qe(Y,_e,Ne){Y?(P(i.POLYGON_OFFSET_FILL),(k!==_e||W!==Ne)&&(k=_e,W=Ne,a.getReversed()&&(_e=-_e,Ne=-Ne),i.polygonOffset(_e,Ne))):X(i.POLYGON_OFFSET_FILL)}function je(Y){Y?P(i.SCISSOR_TEST):X(i.SCISSOR_TEST)}function mt(Y){Y===void 0&&(Y=i.TEXTURE0+U-1),V!==Y&&(i.activeTexture(Y),V=Y)}function te(Y,_e,Ne){Ne===void 0&&(V===null?Ne=i.TEXTURE0+U-1:Ne=V);let Oe=$[Ne];Oe===void 0&&(Oe={type:void 0,texture:void 0},$[Ne]=Oe),(Oe.type!==Y||Oe.texture!==_e)&&(V!==Ne&&(i.activeTexture(Ne),V=Ne),i.bindTexture(Y,_e||O[Y]),Oe.type=Y,Oe.texture=_e)}function zt(){let Y=$[V];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(Y){Et("WebGLState:",Y)}}function Vt(){try{i.compressedTexImage3D(...arguments)}catch(Y){Et("WebGLState:",Y)}}function Ge(){try{i.texSubImage2D(...arguments)}catch(Y){Et("WebGLState:",Y)}}function Nt(){try{i.texSubImage3D(...arguments)}catch(Y){Et("WebGLState:",Y)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){Et("WebGLState:",Y)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){Et("WebGLState:",Y)}}function z(){try{i.texStorage2D(...arguments)}catch(Y){Et("WebGLState:",Y)}}function R(){try{i.texStorage3D(...arguments)}catch(Y){Et("WebGLState:",Y)}}function K(){try{i.texImage2D(...arguments)}catch(Y){Et("WebGLState:",Y)}}function Fe(){try{i.texImage3D(...arguments)}catch(Y){Et("WebGLState:",Y)}}function Se(Y){return c[Y]!==void 0?c[Y]:i.getParameter(Y)}function Re(Y,_e){c[Y]!==_e&&(i.pixelStorei(Y,_e),c[Y]=_e)}function we(Y){ae.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),ae.copy(Y))}function ce(Y){N.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),N.copy(Y))}function le(Y,_e){let Ne=h.get(_e);Ne===void 0&&(Ne=new WeakMap,h.set(_e,Ne));let Oe=Ne.get(Y);Oe===void 0&&(Oe=i.getUniformBlockIndex(_e,Y.name),i.uniformBlockBinding(_e,Oe,Oe),Ne.set(Y,Oe))}function Le(Y,_e,Ne){let Me=h.get(_e).get(Y);u[Me]!==Ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,Ne),u[Me]=Ne)}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},c={},V=null,$={},o={},u={},_=new WeakMap,f=[],E=null,v=!1,d=null,y=null,M=null,g=null,x=null,b=null,m=null,S=new kt(0,0,0),C=0,A=!1,D=null,L=null,F=null,k=null,W=null,ae.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:P,disable:X,bindFramebuffer:ee,getBoundFramebuffer:G,drawBuffers:q,useProgram:oe,setBlending:ve,setMaterial:xe,setFlipSided:Ae,setCullFace:He,setLineWidth:We,setPolygonOffset:Qe,setScissorTest:je,activeTexture:mt,bindTexture:te,unbindTexture:zt,compressedTexImage2D:pt,compressedTexImage3D:Vt,texImage2D:K,texImage3D:Fe,pixelStorei:Re,getParameter:Se,updateUBOMapping:le,uniformBlockBinding:Le,texStorage2D:z,texStorage3D:R,texSubImage2D:Ge,texSubImage3D:Nt,compressedTexSubImage2D:tt,compressedTexSubImage3D:qe,scissor:we,viewport:ce,reset:ze}}function vv(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ft,p=new WeakMap,c=new Set,o,_=new WeakMap,f=new Set,E=new FinalizationRegistry(z=>f.delete(z)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(z,R){return v?new OffscreenCanvas(z,R):Br("canvas")}function y(z,R,K){let Fe=1,Se=qe(z);if((Se.width>K||Se.height>K)&&(Fe=K/Math.max(Se.width,Se.height)),Fe<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let Re=Math.floor(Fe*Se.width),we=Math.floor(Fe*Se.height);o===void 0&&(o=d(Re,we));let ce=R?d(Re,we):o;return ce.width=Re,ce.height=we,ce.getContext("2d").drawImage(z,0,0,Re,we),It("WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+Re+"x"+we+")."),ce}else return"data"in z&&It("WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),z;return z}function M(z){return z.type===jn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function g(z){i.generateMipmap(z)}function x(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(z,R,K,Fe,Se,Re=!1){if(z!==null){if(i[z]!==void 0)return i[z];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let we;Fe&&(we=e.get("EXT_texture_norm16"),we||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=R;if(R===i.RED&&(K===i.FLOAT&&(ce=i.R32F),K===i.HALF_FLOAT&&(ce=i.R16F),K===i.UNSIGNED_BYTE&&(ce=i.R8),K===i.UNSIGNED_SHORT&&we&&(ce=we.R16_EXT),K===i.SHORT&&we&&(ce=we.R16_SNORM_EXT)),R===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.R8UI),K===i.UNSIGNED_SHORT&&(ce=i.R16UI),K===i.UNSIGNED_INT&&(ce=i.R32UI),K===i.BYTE&&(ce=i.R8I),K===i.SHORT&&(ce=i.R16I),K===i.INT&&(ce=i.R32I)),R===i.RG&&(K===i.FLOAT&&(ce=i.RG32F),K===i.HALF_FLOAT&&(ce=i.RG16F),K===i.UNSIGNED_BYTE&&(ce=i.RG8),K===i.UNSIGNED_SHORT&&we&&(ce=we.RG16_EXT),K===i.SHORT&&we&&(ce=we.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.RG8UI),K===i.UNSIGNED_SHORT&&(ce=i.RG16UI),K===i.UNSIGNED_INT&&(ce=i.RG32UI),K===i.BYTE&&(ce=i.RG8I),K===i.SHORT&&(ce=i.RG16I),K===i.INT&&(ce=i.RG32I)),R===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),K===i.UNSIGNED_INT&&(ce=i.RGB32UI),K===i.BYTE&&(ce=i.RGB8I),K===i.SHORT&&(ce=i.RGB16I),K===i.INT&&(ce=i.RGB32I)),R===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),K===i.UNSIGNED_INT&&(ce=i.RGBA32UI),K===i.BYTE&&(ce=i.RGBA8I),K===i.SHORT&&(ce=i.RGBA16I),K===i.INT&&(ce=i.RGBA32I)),R===i.RGB&&(K===i.UNSIGNED_SHORT&&we&&(ce=we.RGB16_EXT),K===i.SHORT&&we&&(ce=we.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),R===i.RGBA){let le=Re?Or:Wt.getTransfer(Se);K===i.FLOAT&&(ce=i.RGBA32F),K===i.HALF_FLOAT&&(ce=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ce=le===en?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&we&&(ce=we.RGBA16_EXT),K===i.SHORT&&we&&(ce=we.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function m(z,R){let K;return z?R===null||R===Qn||R===Fs?K=i.DEPTH24_STENCIL8:R===jn?K=i.DEPTH32F_STENCIL8:R===vr&&(K=i.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Qn||R===Fs?K=i.DEPTH_COMPONENT24:R===jn?K=i.DEPTH_COMPONENT32F:R===vr&&(K=i.DEPTH_COMPONENT16),K}function S(z,R){return M(z)===!0||z.isFramebufferTexture&&z.minFilter!==gn&&z.minFilter!==Dn?Math.log2(Math.max(R.width,R.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?R.mipmaps.length:1}function C(z){let R=new WeakRef(z);n.get(z).__ref=R,f.add(R),E.register(z,R,R)}function A(z){let R=n.get(z).__ref;R!==void 0&&(f.delete(R),E.unregister(R))}function D(z){F(z.target)}function L(z){k(z.target)}function F(z){z.removeEventListener("dispose",D),A(z),U(z),z.isVideoTexture&&p.delete(z),z.isHTMLTexture&&c.delete(z)}function k(z){z.removeEventListener("dispose",L),A(z),H(z)}function W(){for(let z of f){let R=z.deref();R!==void 0&&(R.isRenderTarget===!0?k(R):F(R))}f.clear(),c.clear()}function U(z){let R=n.get(z);if(R.__webglInit===void 0)return;let K=z.source,Fe=_.get(K);if(Fe){let Se=Fe[R.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&T(z),Object.keys(Fe).length===0&&_.delete(K)}n.remove(z)}function T(z){let R=n.get(z);i.deleteTexture(R.__webglTexture);let K=z.source,Fe=_.get(K);delete Fe[R.__cacheKey],a.memory.textures--}function H(z){let R=n.get(z);R.__depthDisposeCallback&&R.__depthDisposeCallback();let K=z.depthTexture;if(K&&K.renderTarget===z&&F(K),z.isWebGLCubeRenderTarget)for(let Se=0;Se<6;Se++){if(Array.isArray(R.__webglFramebuffer[Se]))for(let Re=0;Re<R.__webglFramebuffer[Se].length;Re++)i.deleteFramebuffer(R.__webglFramebuffer[Se][Re]);else i.deleteFramebuffer(R.__webglFramebuffer[Se]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[Se])}else{if(Array.isArray(R.__webglFramebuffer))for(let Se=0;Se<R.__webglFramebuffer.length;Se++)i.deleteFramebuffer(R.__webglFramebuffer[Se]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Se=0;Se<R.__webglColorRenderbuffer.length;Se++)R.__webglColorRenderbuffer[Se]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[Se]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Fe=z.textures;for(let Se=0,Re=Fe.length;Se<Re;Se++){let we=n.get(Fe[Se]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(Fe[Se])}n.remove(z)}let B=0;function V(){B=0}function $(){return B}function ue(z){B=z}function Pe(){let z=B;return z>=s.maxTextures&&It("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,z}function ae(z){let R=[];return R.push(z.wrapS),R.push(z.wrapT),R.push(z.wrapR||0),R.push(z.magFilter),R.push(z.minFilter),R.push(z.anisotropy),R.push(z.internalFormat),R.push(z.format),R.push(z.type),R.push(z.generateMipmaps),R.push(z.mipmapsAutoUpdate),R.push(z.premultiplyAlpha),R.push(z.flipY),R.push(z.unpackAlignment),R.push(z.colorSpace),R.join()}function N(z,R){let K=n.get(z);if(z.isVideoTexture&&Nt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&K.__version!==z.version){let Fe=z.image;if(Fe===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(Fe.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(K,z,R);return}}else z.isExternalTexture&&(K.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+R)}function Z(z,R){let K=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){ve(K,z,R);return}else z.isExternalTexture&&(K.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+R)}function O(z,R){let K=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&K.__version!==z.version){ve(K,z,R);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+R)}function P(z,R){let K=n.get(z);if(z.version>0&&K.__version!==z.version){xe(K,z,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+R)}let X={[cr]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},ee={[gn]:i.NEAREST,[So]:i.NEAREST_MIPMAP_NEAREST,[Sc]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[rh]:i.LINEAR_MIPMAP_NEAREST,[Us]:i.LINEAR_MIPMAP_LINEAR},G={[ch]:i.NEVER,[Lc]:i.ALWAYS,[uh]:i.LESS,[la]:i.LEQUAL,[hh]:i.EQUAL,[Ic]:i.GEQUAL,[dh]:i.GREATER,[fh]:i.NOTEQUAL};function q(z,R){let K=R.magFilter,Fe=R.minFilter;if(R.type===jn&&R.format!==Ii&&R.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((K!==gn||Fe!==gn&&Fe!==So)&&Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=gn,Fe=Fe!==gn&&Fe!==Dn&&R.mipmaps.length>0?So:gn),i.texParameteri(z,i.TEXTURE_WRAP_S,X[R.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,X[R.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,X[R.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,ee[K]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,ee[Fe]),R.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,G[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===gn||R.minFilter!==Sc&&R.minFilter!==Us||R.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,Se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function oe(z,R){let K=!1;z.__webglInit===void 0&&(z.__webglInit=!0,R.addEventListener("dispose",D),C(R));let Fe=R.source,Se=_.get(Fe);Se===void 0&&(Se={},_.set(Fe,Se));let Re=ae(R);if(Re!==z.__cacheKey){Se[Re]===void 0&&(Se[Re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),Se[Re].usedTimes++;let we=Se[z.__cacheKey];we!==void 0&&(Se[z.__cacheKey].usedTimes--,we.usedTimes===0&&T(R)),z.__cacheKey=Re,z.__webglTexture=Se[Re].texture}return K}function ne(z,R,K){return Math.floor(Math.floor(z/K)/R)}function he(z,R,K,Fe){let Re=z.updateRanges;if(Re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,K,Fe,R.data);else{Re.sort((ze,Y)=>ze.start-Y.start);let we=0;for(let ze=1;ze<Re.length;ze++){let Y=Re[we],_e=Re[ze],Ne=Y.start+Y.count,Oe=ne(_e.start,R.width,4),Me=ne(Y.start,R.width,4);_e.start<=Ne+1&&Oe===Me&&ne(_e.start+_e.count-1,R.width,4)===Oe?Y.count=Math.max(Y.count,_e.start+_e.count-Y.start):(++we,Re[we]=_e)}Re.length=we+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),Le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let ze=0,Y=Re.length;ze<Y;ze++){let _e=Re[ze],Ne=Math.floor(_e.start/4),Oe=Math.ceil(_e.count/4),Me=Ne%R.width,Xe=Math.floor(Ne/R.width),ct=Oe,De=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(i.TEXTURE_2D,0,Me,Xe,ct,De,K,Fe,R.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function ve(z,R,K){let Fe=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Fe=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Fe=i.TEXTURE_3D);let Se=oe(z,R),Re=R.source;t.bindTexture(Fe,z.__webglTexture,i.TEXTURE0+K);let we=n.get(Re);if(Re.version!==we.__version||Se===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let De=Wt.getPrimaries(Wt.workingColorSpace),yt=R.colorSpace===Ki?null:Wt.getPrimaries(R.colorSpace),at=R.colorSpace===Ki||De===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let le=y(R.image,!1,s.maxTextureSize);le=tt(R,le);let Le=r.convert(R.format,R.colorSpace),ze=r.convert(R.type),Y=b(R.internalFormat,Le,ze,R.normalized,R.colorSpace,R.isVideoTexture);q(Fe,R);let _e,Ne=R.mipmaps,Oe=R.isVideoTexture!==!0,Me=we.__version===void 0||Se===!0,Xe=Re.dataReady,ct=S(R,le);if(R.isDepthTexture)Y=m(R.format===Fi,R.type),Me&&(Oe?t.texStorage2D(i.TEXTURE_2D,1,Y,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Y,le.width,le.height,0,Le,ze,null));else if(R.isDataTexture)if(Ne.length>0){Oe&&Me&&t.texStorage2D(i.TEXTURE_2D,ct,Y,Ne[0].width,Ne[0].height);for(let De=0,yt=Ne.length;De<yt;De++)_e=Ne[De],Oe?Xe&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,_e.width,_e.height,Le,ze,_e.data):t.texImage2D(i.TEXTURE_2D,De,Y,_e.width,_e.height,0,Le,ze,_e.data);R.generateMipmaps=!1}else Oe?(Me&&t.texStorage2D(i.TEXTURE_2D,ct,Y,le.width,le.height),Xe&&he(R,le,Le,ze)):t.texImage2D(i.TEXTURE_2D,0,Y,le.width,le.height,0,Le,ze,le.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Oe&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Y,Ne[0].width,Ne[0].height,le.depth);for(let De=0,yt=Ne.length;De<yt;De++)if(_e=Ne[De],R.format!==yi)if(Le!==null)if(Oe){if(Xe)if(R.layerUpdates.size>0){let at=Bc(_e.width,_e.height,R.format,R.type);for(let Je of R.layerUpdates){let Tt=_e.data.subarray(Je*at/_e.data.BYTES_PER_ELEMENT,(Je+1)*at/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,Je,_e.width,_e.height,1,Le,Tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,_e.width,_e.height,le.depth,Le,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,De,Y,_e.width,_e.height,le.depth,0,_e.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,_e.width,_e.height,le.depth,Le,ze,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,De,Y,_e.width,_e.height,le.depth,0,Le,ze,_e.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Oe&&Me&&t.texStorage2D(i.TEXTURE_2D,ct,Y,Ne[0].width,Ne[0].height);for(let De=0,yt=Ne.length;De<yt;De++)_e=Ne[De],R.format!==yi?Le!==null?Oe?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,De,0,0,_e.width,_e.height,Le,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,De,Y,_e.width,_e.height,0,_e.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?Xe&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,_e.width,_e.height,Le,ze,_e.data):t.texImage2D(i.TEXTURE_2D,De,Y,_e.width,_e.height,0,Le,ze,_e.data)}else if(R.isDataArrayTexture)if(Oe){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Y,le.width,le.height,le.depth),Xe)if(R.layerUpdates.size>0){let De=Bc(le.width,le.height,R.format,R.type);for(let yt of R.layerUpdates){let at=le.data.subarray(yt*De/le.data.BYTES_PER_ELEMENT,(yt+1)*De/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,yt,le.width,le.height,1,Le,ze,at)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Le,ze,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Y,le.width,le.height,le.depth,0,Le,ze,le.data);else if(R.isData3DTexture)Oe?(Me&&t.texStorage3D(i.TEXTURE_3D,ct,Y,le.width,le.height,le.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Le,ze,le.data)):t.texImage3D(i.TEXTURE_3D,0,Y,le.width,le.height,le.depth,0,Le,ze,le.data);else if(R.isFramebufferTexture){if(Me)if(Oe)t.texStorage2D(i.TEXTURE_2D,ct,Y,le.width,le.height);else{let De=le.width,yt=le.height;for(let at=0;at<ct;at++)t.texImage2D(i.TEXTURE_2D,at,Y,De,yt,0,Le,ze,null),De>>=1,yt>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let De=i.canvas;if(De.getAttribute("content")!=="drawable"&&De.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==De){De.appendChild(le),c.add(R),De.onpaint=Tt=>{let $t=Tt.changedElements;for(let kn of c)$t.includes(kn.image)&&(kn.needsUpdate=!0)},De.requestPaint();return}let yt;try{yt=De.getElementImageDefaultSize(le)}catch(Tt){if(Tt.name!=="InvalidStateError")throw Tt;De.requestPaint();return}let at=Math.ceil(yt.width),Je=Math.ceil(yt.height);if(at===0||Je===0)return;(Me||z.__width!==at||z.__height!==Je)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,at,Je,0,i.RGBA,i.UNSIGNED_BYTE,null),z.__width=at,z.__height=Je),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,le,{width:at,height:Je}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Oe&&Me){let De=qe(Ne[0]);t.texStorage2D(i.TEXTURE_2D,ct,Y,De.width,De.height)}for(let De=0,yt=Ne.length;De<yt;De++)_e=Ne[De],Oe?Xe&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,Le,ze,_e):t.texImage2D(i.TEXTURE_2D,De,Y,Le,ze,_e);R.generateMipmaps=!1}else if(Oe){if(Me){let De=qe(le);t.texStorage2D(i.TEXTURE_2D,ct,Y,De.width,De.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,ze,le)}else t.texImage2D(i.TEXTURE_2D,0,Y,Le,ze,le);M(R)&&R.mipmapsAutoUpdate===!0&&g(Fe),we.__version=Re.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function xe(z,R,K){if(R.image.length!==6)return;let Fe=oe(z,R),Se=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+K);let Re=n.get(Se);if(Se.version!==Re.__version||Fe===!0){t.activeTexture(i.TEXTURE0+K);let we=Wt.getPrimaries(Wt.workingColorSpace),ce=R.colorSpace===Ki?null:Wt.getPrimaries(R.colorSpace),le=R.colorSpace===Ki||we===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Le=R.isCompressedTexture||R.image[0].isCompressedTexture,ze=R.image[0]&&R.image[0].isDataTexture,Y=[];for(let Je=0;Je<6;Je++)!Le&&!ze?Y[Je]=y(R.image[Je],!0,s.maxCubemapSize):Y[Je]=ze?R.image[Je].image:R.image[Je],Y[Je]=tt(R,Y[Je]);let _e=Y[0],Ne=r.convert(R.format,R.colorSpace),Oe=r.convert(R.type),Me=b(R.internalFormat,Ne,Oe,R.normalized,R.colorSpace),Xe=R.isVideoTexture!==!0,ct=Re.__version===void 0||Fe===!0,De=Se.dataReady,yt=S(R,_e);q(i.TEXTURE_CUBE_MAP,R);let at;if(R.isDepthTexture){if(Me=m(R.format===Fi,R.type),ct)if(Xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Me,_e.width,_e.height);else for(let Je=0;Je<6;Je++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0,Me,_e.width,_e.height,0,Ne,Oe,null)}else if(Le){Xe&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Me,_e.width,_e.height);for(let Je=0;Je<6;Je++){at=Y[Je].mipmaps;for(let Tt=0;Tt<at.length;Tt++){let $t=at[Tt];R.format!==yi?Ne!==null?Xe?De&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,Tt,0,0,$t.width,$t.height,Ne,$t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,Tt,Me,$t.width,$t.height,0,$t.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,Tt,0,0,$t.width,$t.height,Ne,Oe,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,Tt,Me,$t.width,$t.height,0,Ne,Oe,$t.data)}}}else{if(at=R.mipmaps,Xe&&ct){at.length>0&&yt++;let Je=qe(Y[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,yt,Me,Je.width,Je.height)}for(let Je=0;Je<6;Je++)if(ze){Xe?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0,0,0,Y[Je].width,Y[Je].height,Ne,Oe,Y[Je].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0,Me,Y[Je].width,Y[Je].height,0,Ne,Oe,Y[Je].data);for(let Tt=0;Tt<at.length;Tt++){let kn=at[Tt].image[Je].image;Xe?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,Tt+1,0,0,kn.width,kn.height,Ne,Oe,kn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,Tt+1,Me,kn.width,kn.height,0,Ne,Oe,kn.data)}}else{Xe?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0,0,0,Ne,Oe,Y[Je]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0,Me,Ne,Oe,Y[Je]);for(let Tt=0;Tt<at.length;Tt++){let $t=at[Tt];Xe?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,Tt+1,0,0,Ne,Oe,$t.image[Je]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Je,Tt+1,Me,Ne,Oe,$t.image[Je])}}}M(R)&&R.mipmapsAutoUpdate===!0&&g(i.TEXTURE_CUBE_MAP),Re.__version=Se.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function Ae(z,R,K,Fe,Se,Re){let we=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),le=b(K.internalFormat,we,ce,K.normalized,K.colorSpace),Le=n.get(R),ze=n.get(K);if(ze.__renderTarget=R,!Le.__hasExternalTextures){let Y=Math.max(1,R.width>>Re),_e=Math.max(1,R.height>>Re);Se===i.TEXTURE_3D||Se===i.TEXTURE_2D_ARRAY?t.texImage3D(Se,Re,le,Y,_e,R.depth,0,we,ce,null):t.texImage2D(Se,Re,le,Y,_e,0,we,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Ge(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Fe,Se,ze.__webglTexture,0,Vt(R)):(Se===i.TEXTURE_2D||Se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Fe,Se,ze.__webglTexture,Re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(z,R,K){if(i.bindRenderbuffer(i.RENDERBUFFER,z),R.depthBuffer){let Fe=R.depthTexture,Se=Fe&&Fe.isDepthTexture?Fe.type:null,Re=m(R.stencilBuffer,Se),we=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ge(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(R),Re,R.width,R.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(R),Re,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Re,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,z)}else{let Fe=R.textures;for(let Se=0;Se<Fe.length;Se++){let Re=Fe[Se],we=r.convert(Re.format,Re.colorSpace),ce=r.convert(Re.type),le=b(Re.internalFormat,we,ce,Re.normalized,Re.colorSpace);Ge(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(R),le,R.width,R.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(R),le,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,le,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(z,R,K){let Fe=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Se=n.get(R.depthTexture);Se.__renderTarget=R;let Re=Fe?R.depthTexture.image[0]:R.depthTexture.image;(!Se.__webglTexture||Re.width!==R.width||Re.height!==R.height)&&(Re.width=R.width,Re.height=R.height,R.depthTexture.needsUpdate=!0),Fe?P(R.depthTexture,0):N(R.depthTexture,0);let we=Se.__webglTexture,ce=Vt(R),le=Fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Le=R.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ii)Ge(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,le,we,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Le,le,we,0);else if(R.depthTexture.format===Fi)Ge(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,le,we,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Le,le,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(z){let R=n.get(z),K=z.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==z.depthTexture){let Fe=z.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Fe){let Se=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Fe.removeEventListener("dispose",Se)};Fe.addEventListener("dispose",Se),R.__depthDisposeCallback=Se}R.__boundDepthTexture=Fe}if(z.depthTexture&&!R.__autoAllocateDepthBuffer)if(K)for(let Fe=0;Fe<6;Fe++)We(R.__webglFramebuffer[Fe],z,Fe);else z.texture.mipmaps.length>0?We(R.__webglFramebuffer[0],z,0):We(R.__webglFramebuffer,z,0);else if(K){R.__webglDepthbuffer=[];for(let Fe=0;Fe<6;Fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Fe]),R.__webglDepthbuffer[Fe]===void 0)R.__webglDepthbuffer[Fe]=i.createRenderbuffer(),He(R.__webglDepthbuffer[Fe],z,!1);else{let Se=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=R.__webglDepthbuffer[Fe];i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,Re)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),He(R.__webglDepthbuffer,z,!1);else{let Se=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,Re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(z,R,K){let Fe=n.get(z);R!==void 0&&Ae(Fe.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Qe(z)}function mt(z){let R=z.texture,K=n.get(z),Fe=n.get(R);z.addEventListener("dispose",L),C(z);let Se=z.textures,Re=z.isWebGLCubeRenderTarget===!0,we=Se.length>1;if(we||(Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture()),Fe.__version=R.version,a.memory.textures++),Re){K.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(R.mipmaps.length>0){K.__webglFramebuffer[ce]=[];for(let le=0;le<R.mipmaps.length;le++)K.__webglFramebuffer[ce][le]=i.createFramebuffer()}else K.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(R.mipmaps.length>0){K.__webglFramebuffer=[];for(let ce=0;ce<R.mipmaps.length;ce++)K.__webglFramebuffer[ce]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(we)for(let ce=0,le=Se.length;ce<le;ce++){let Le=n.get(Se[ce]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&Ge(z)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ce=0;ce<Se.length;ce++){let le=Se[ce];K.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ce]);let Le=r.convert(le.format,le.colorSpace),ze=r.convert(le.type),Y=b(le.internalFormat,Le,ze,le.normalized,le.colorSpace,z.isXRRenderTarget===!0),_e=Vt(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,Y,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,K.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),He(K.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,Fe.__webglTexture),q(i.TEXTURE_CUBE_MAP,R);for(let ce=0;ce<6;ce++)if(R.mipmaps.length>0)for(let le=0;le<R.mipmaps.length;le++)Ae(K.__webglFramebuffer[ce][le],z,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,le);else Ae(K.__webglFramebuffer[ce],z,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);M(R)?g(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ce=0,le=Se.length;ce<le;ce++){let Le=Se[ce],ze=n.get(Le),Y=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Y=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,ze.__webglTexture),q(Y,Le),Ae(K.__webglFramebuffer,z,Le,i.COLOR_ATTACHMENT0+ce,Y,0),M(Le)&&g(Y)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ce=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Fe.__webglTexture),q(ce,R),R.mipmaps.length>0)for(let le=0;le<R.mipmaps.length;le++)Ae(K.__webglFramebuffer[le],z,R,i.COLOR_ATTACHMENT0,ce,le);else Ae(K.__webglFramebuffer,z,R,i.COLOR_ATTACHMENT0,ce,0);M(R)?g(ce):R.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&Qe(z)}function te(z){let R=z.textures;for(let K=0,Fe=R.length;K<Fe;K++){let Se=R[K];if(M(Se)&&Se.mipmapsAutoUpdate===!0){let Re=x(z),we=n.get(Se).__webglTexture;t.bindTexture(Re,we),g(Re),t.unbindTexture()}}}let zt=[];function pt(z){if(z.samples>0){if(Ge(z)===!1){let R=z.textures,K=z.width,Fe=z.height,Se=i.COLOR_BUFFER_BIT,Re=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(z),ce=R.length>1;if(ce)for(let Le=0;Le<R.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Le=0;Le<R.length;Le++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Se|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Se|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Le]);let ze=n.get(R[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,K,Fe,0,0,K,Fe,Se,i.NEAREST),u===!0&&(zt.length=0,zt.push(i.COLOR_ATTACHMENT0+Le),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&zt.push(Re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Le=0;Le<R.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,we.__webglColorRenderbuffer[Le]);let ze=n.get(R[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&u){let R=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Vt(z){return Math.min(s.maxSamples,z.samples)}function Ge(z){let R=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Nt(z){let R=a.render.frame;p.get(z)!==R&&(p.set(z,R),z.update())}function tt(z,R){let K=z.colorSpace,Fe=z.format,Se=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||K!==Fr&&K!==Ki&&(Wt.getTransfer(K)===en?(Fe!==yi||Se!==Gn)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Et("WebGLTextures: Unsupported texture color space:",K)),R}function qe(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(h.width=z.naturalWidth||z.width,h.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(h.width=z.displayWidth,h.height=z.displayHeight):(h.width=z.width,h.height=z.height),h}this.allocateTextureUnit=Pe,this.resetTextureUnits=V,this.getTextureUnits=$,this.setTextureUnits=ue,this.setTexture2D=N,this.setTexture2DArray=Z,this.setTexture3D=O,this.setTextureCube=P,this.rebindTextures=je,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Ge,this.dispose=W}function xv(i,e){function t(n,s=Ki){let r,a=Wt.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===To)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ac)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wc)return i.BYTE;if(n===Tc)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===wo)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===Rc)return i.ALPHA;if(n===Cc)return i.RGB;if(n===yi)return i.RGBA;if(n===Ii)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===ta)return i.RED;if(n===Ao)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===Ro)return i.RG_INTEGER;if(n===Co)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(a===en)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Po||n===Io||n===Lo||n===Do)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===Uo||n===Fo||n===Oo||n===ko||n===aa||n===Bo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===No||n===Uo)return a===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fo)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oo)return r.COMPRESSED_R11_EAC;if(n===ko)return r.COMPRESSED_SIGNED_R11_EAC;if(n===aa)return r.COMPRESSED_RG11_EAC;if(n===Bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zo||n===Ho||n===Vo||n===Go||n===Wo||n===qo||n===Xo||n===Yo||n===Zo||n===$o||n===Ko||n===Jo||n===Qo||n===jo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ho)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vo)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wo)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qo)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yo)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zo)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$o)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ko)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jo)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===el||n===tl||n===nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===el)return a===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===il||n===sl||n===oa||n===rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_v=`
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

}`,$c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yn({vertexShader:yv,fragmentShader:_v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kc=class extends Li{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",u=1,h=null,p=null,c=null,o=null,_=null,f=null,E=typeof XRWebGLBinding<"u",v=new $c,d={},y=t.getContextAttributes(),M=null,g=null,x=[],b=[],m=new Ft,S=null,C=null,A=new Ln;A.viewport=new rn;let D=new Ln;D.viewport=new rn;let L=[A,D],F=new Mo,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let N=x[ae];return N===void 0&&(N=new fr,x[ae]=N),N.getTargetRaySpace()},this.getControllerGrip=function(ae){let N=x[ae];return N===void 0&&(N=new fr,x[ae]=N),N.getGripSpace()},this.getHand=function(ae){let N=x[ae];return N===void 0&&(N=new fr,x[ae]=N),N.getHandSpace()};function U(ae){let N=b.indexOf(ae.inputSource);if(N===-1)return;let Z=x[N];Z!==void 0&&(Z.update(ae.inputSource,ae.frame,h||a),Z.dispatchEvent({type:ae.type,data:ae.inputSource}))}function T(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",H);for(let ae=0;ae<x.length;ae++){let N=b[ae];N!==null&&(b[ae]=null,x[ae].disconnect(N))}k=null,W=null,v.reset();for(let ae in d)delete d[ae];if(e.setRenderTarget(M),_=null,o=null,c=null,s=null,g=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),C!==null){let ae=C.camera;ae.fov=C.fov,ae.zoom=C.zoom,ae.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){l=ae,n.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ae){h=ae},this.getBaseLayer=function(){return o!==null?o:_},this.getBinding=function(){return c===null&&E&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",T),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,O=null,P=null;y.depth&&(P=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=y.stencil?Fi:Ii,O=y.stencil?Fs:Qn);let X={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:r};c=this.getBinding(),o=c.createProjectionLayer(X),s.updateRenderState({layers:[o]}),e.setPixelRatio(1),e.setSize(o.textureWidth,o.textureHeight,!1),g=new Un(o.textureWidth,o.textureHeight,{format:yi,type:Gn,depthTexture:new xi(o.textureWidth,o.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:o.ignoreDepthValues===!1,resolveStencilBuffer:o.ignoreDepthValues===!1,storeMultisampledDepthBuffer:o.ignoreDepthValues===!1,storeMultisampledStencilBuffer:o.ignoreDepthValues===!1})}else{let Z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),g=new Un(_.framebufferWidth,_.framebufferHeight,{format:yi,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(u),h=null,a=await s.requestReferenceSpace(l),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(ae){for(let N=0;N<ae.removed.length;N++){let Z=ae.removed[N],O=b.indexOf(Z);O>=0&&(b[O]=null,x[O].disconnect(Z))}for(let N=0;N<ae.added.length;N++){let Z=ae.added[N],O=b.indexOf(Z);if(O===-1){for(let X=0;X<x.length;X++)if(X>=b.length){b.push(Z),O=X;break}else if(b[X]===null){b[X]=Z,O=X;break}if(O===-1)break}let P=x[O];P&&P.connect(Z)}}function B(ae,N){N===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(N.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let N=ae.near,Z=ae.far;v.texture!==null&&(v.depthNear>0&&(N=v.depthNear),v.depthFar>0&&(Z=v.depthFar)),F.near=D.near=A.near=N,F.far=D.far=A.far=Z,(k!==F.near||W!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,W=F.far),F.layers.mask=ae.layers.mask|6,A.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let O=ae.parent,P=F.cameras;B(F,O);for(let X=0;X<P.length;X++)B(P[X],O);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&ae.isPerspectiveCamera&&(C={camera:ae,fov:ae.fov,zoom:ae.zoom}),V(ae,F,O)};function V(ae,N,Z){Z===null?ae.matrix.copy(N.matrixWorld):(ae.matrix.copy(Z.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(N.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(N.projectionMatrix),ae.projectionMatrixInverse.copy(N.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=to*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(o===null&&_===null))return u},this.setFoveation=function(ae){u=ae,o!==null&&(o.fixedFoveation=ae),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=ae)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(F)},this.getCameraTexture=function(ae){return d[ae]};let $=null;function ue(ae,N){if(p=N.getViewerPose(h||a),f=N,p!==null){let Z=p.views;_!==null&&(e.setRenderTargetFramebuffer(g,_.framebuffer),e.setRenderTarget(g));let O=!1;Z.length!==F.cameras.length&&(F.cameras.length=0,O=!0);for(let G=0;G<Z.length;G++){let q=Z[G],oe=null;if(_!==null)oe=_.getViewport(q);else{let he=c.getViewSubImage(o,q);oe=he.viewport,G===0&&(e.setRenderTargetTextures(g,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(g))}let ne=L[G];ne===void 0&&(ne=new Ln,ne.layers.enable(G),ne.viewport=new rn,L[G]=ne),ne.matrix.fromArray(q.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(q.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(oe.x,oe.y,oe.width,oe.height),G===0&&(F.matrix.copy(ne.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),O===!0&&F.cameras.push(ne)}let P=s.enabledFeatures;if(P&&P.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){c=n.getBinding();let G=c.getDepthInformation(Z[0]);G&&G.isValid&&G.texture&&v.init(G,s.renderState)}if(P&&P.includes("camera-access")&&E){e.state.unbindTexture(),c=n.getBinding();for(let G=0;G<Z.length;G++){let q=Z[G].camera;if(q){let oe=d[q];oe||(oe=new qr,d[q]=oe);let ne=c.getCameraImage(q);oe.sourceTexture=ne}}}}for(let Z=0;Z<x.length;Z++){let O=b[Z],P=x[Z];O!==null&&P!==void 0&&P.update(O,N,h||a)}$&&$(ae,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),f=null}let Pe=new Wh;Pe.setAnimationLoop(ue),this.setAnimationLoop=function(ae){$=ae},this.dispose=function(){}}},bv=new bt,ed=new Dt;ed.set(-1,0,0,0,1,0,0,0,1);function Mv(i,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function n(v,d){d.color.getRGB(v.fogColor.value,Fc(i)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function s(v,d,y,M,g){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(v,d):d.isMeshLambertMaterial?(r(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(v,d),c(v,d)):d.isMeshPhongMaterial?(r(v,d),p(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(v,d),o(v,d),d.isMeshPhysicalMaterial&&_(v,d,g)):d.isMeshMatcapMaterial?(r(v,d),f(v,d)):d.isMeshDepthMaterial?r(v,d):d.isMeshDistanceMaterial?(r(v,d),E(v,d)):d.isMeshNormalMaterial?r(v,d):d.isLineBasicMaterial?(a(v,d),d.isLineDashedMaterial&&l(v,d)):d.isPointsMaterial?u(v,d,y,M):d.isSpriteMaterial?h(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Cn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Cn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);let y=e.get(d),M=y.envMap,g=y.envMapRotation;M&&(v.envMap.value=M,v.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(g)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(ed),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function a(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function l(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function u(v,d,y,M){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*y,v.scale.value=M*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function h(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function p(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function c(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function o(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function _(v,d,y){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Cn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=y.texture,v.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function f(v,d){d.matcap&&(v.matcap.value=d.matcap)}function E(v,d){let y=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(y.matrixWorld),v.nearDistance.value=y.shadow.camera.near,v.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sv(i,e,t,n){let s={},r={};function a(y,M){let g=M.program;n.uniformBlockBinding(y,g,s[y.id])}function l(y,M){let g=s[y.id];g===void 0&&(f(y),g=u(y),s[y.id]=g,y.addEventListener("dispose",v));let x=M.program;n.updateUBOMapping(y,x);let b=e.render.frame;r[y.id]!==b&&(h(y),r[y.id]=b)}function u(y){let M=i.createBuffer(),g=y.__size,x=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,g,x),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function h(y){let M=s[y.id],g=y.uniforms,x=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,m=g.length;b<m;b++){let S=g[b];if(Array.isArray(S))for(let C=0,A=S.length;C<A;C++)p(S[C],b,C,x);else p(S,b,0,x)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,M,g,x){if(o(y,M,g,x)===!0){let b=y.__offset,m=y.value;if(Array.isArray(m)){let S=0;for(let C=0;C<m.length;C++){let A=m[C],D=E(A,!0);c(A,y.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else c(m,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function c(y,M,g){typeof y=="number"||typeof y=="boolean"?M[g]=y:y.isMatrix3?(M[g]=y.elements[0],M[g+1]=y.elements[1],M[g+2]=y.elements[2],M[g+3]=0,M[g+4]=y.elements[3],M[g+5]=y.elements[4],M[g+6]=y.elements[5],M[g+7]=0,M[g+8]=y.elements[6],M[g+9]=y.elements[7],M[g+10]=y.elements[8],M[g+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-g),g):y.toArray(M,g)}function o(y,M,g,x){let b=y.value,m=M+"_"+g;if(Array.isArray(b)){x[m]===void 0&&(x[m]=[]);let S=x[m],C=!1;for(let A=0;A<b.length;A++)_(b[A],S,A)===!0&&(C=!0);return C}return _(b,x,m)}function _(y,M,g){if(M[g]===void 0)return typeof y=="number"||typeof y=="boolean"?M[g]=y:ArrayBuffer.isView(y)?M[g]=y.slice():M[g]=y.clone(),!0;{let x=M[g];if(typeof y=="number"||typeof y=="boolean"){if(x!==y)return M[g]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(x.equals(y)===!1)return x.copy(y),!0}}return!1}function f(y){let M=y.uniforms,g=0,x=16;for(let m=0,S=M.length;m<S;m++){let C=Array.isArray(M[m])?M[m]:[M[m]];for(let A=0,D=C.length;A<D;A++){let L=C[A],F=Array.isArray(L.value)?L.value:[L.value],k=Array.isArray(M[m])||Array.isArray(L.value),W=g;for(let T=0,H=F.length;T<H;T++){let B=F[T],V=E(B,k),$=g%x,ue=$%V.boundary,Pe=$+ue;g+=ue,Pe!==0&&x-Pe<V.storage&&(g+=x-Pe),T===0&&(W=g),g+=V.storage}let U=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new U((g-W)/Float32Array.BYTES_PER_ELEMENT),L.__offset=W}}let b=g%x;return b>0&&(g+=x-b),y.__size=g,y.__cache={},this}function E(y,M){let g={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(g.boundary=4,g.storage=4):y.isVector2?(g.boundary=8,g.storage=8):y.isVector3||y.isColor?(g.boundary=16,g.storage=12):y.isVector4?(g.boundary=16,g.storage=16):y.isMatrix3?(g.boundary=16,g.storage=48):y.isMatrix4?(g.boundary=16,g.storage=64):y.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(g.boundary=16,g.storage=y.byteLength):It("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function v(y){let M=y.target;M.removeEventListener("dispose",v),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:d}}var wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function Tv(){return Oi===null&&(Oi=new ro(wv,16,16,ds,ei),Oi.name="DFG_LUT",Oi.minFilter=Dn,Oi.magFilter=Dn,Oi.wrapS=Ci,Oi.wrapT=Ci,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var dl=class{constructor(e={}){let{canvas:t=mh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:o=!1,outputBufferType:_=Gn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let E=_,v=new Set([Co,Ro,Ao]),d=new Set([Gn,Qn,vr,Fs,To,Eo]),y=new Uint32Array(4),M=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[],intensity:[]},x=null,b=null,m=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,L=null,F=null,k=null,W=null;this._outputColorSpace=bn;let U=0,T=0,H=null,B=-1,V=null,$=new rn,ue=new rn,Pe=null,ae=new kt(0),N=0,Z=t.width,O=t.height,P=1,X=null,ee=null,G=new rn(0,0,Z,O),q=new rn(0,0,Z,O),oe=!1,ne=new Zi,he=new ao,ve=!1,xe=!1,Ae=new bt,He=new fe,We=new rn,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function mt(){return H===null?P:1}let te=n;function zt(I,J){return t.getContext(I,J)}let pt,Vt,Ge,Nt,tt,qe,z,R,K,Fe,Se,Re,we,ce,le,Le,ze,Y,_e,Ne,Oe,Me,Xe;try{let I={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",yt,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",Je,!1),te===null){let J="webgl2";if(te=zt(J,I),te===null)throw zt(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ct()}catch(I){throw t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Je,!1),Et("WebGLRenderer: "+I.message),I}function ct(){pt=new F0(te),pt.init(),Oe=new xv(te,pt),Vt=new T0(te,pt,e,Oe),Ge=new gv(te,pt),Vt.reversedDepthBuffer&&o&&Ge.buffers.depth.setReversed(!0),F=te.createFramebuffer(),k=te.createFramebuffer(),W=te.createFramebuffer(),Nt=new B0(te),tt=new nv,qe=new vv(te,pt,Ge,tt,Vt,Oe,Nt),z=new U0(A),R=new kf(te),Me=new S0(te,R),K=new O0(te,R,Nt,Me),Fe=new H0(te,K,R,Me,Nt),Y=new z0(te,Vt,qe),le=new E0(tt),Se=new tv(A,z,pt,Vt,Me,le),Re=new Mv(A,tt),we=new sv,ce=new uv(pt),ze=new M0(A,z,Ge,Fe,f,u),Le=new mv(A,Fe,Vt),Xe=new Sv(te,Nt,Vt,Ge),_e=new w0(te,pt,Nt),Ne=new k0(te,pt,Nt),Nt.programs=Se.programs,A.capabilities=Vt,A.extensions=pt,A.properties=tt,A.renderLists=we,A.shadowMap=Le,A.state=Ge,A.info=Nt}E!==Gn&&(C=new G0(E,t.width,t.height,l,s,r));let De=new Kc(A,te);this.xr=De,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){let I=pt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=pt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(I){I===void 0||I===P||(P=I,this.setSize(Z,O,!1))},this.getSize=function(I){return I.set(Z,O)},this.setSize=function(I,J,pe=!0){if(De.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=I,O=J,t.width=Math.floor(I*P),t.height=Math.floor(J*P),pe===!0&&(t.style.width=I+"px",t.style.height=J+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,I,J)},this.getDrawingBufferSize=function(I){return I.set(Z*P,O*P).floor()},this.setDrawingBufferSize=function(I,J,pe){Z=I,O=J,P=pe,t.width=Math.floor(I*pe),t.height=Math.floor(J*pe),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,I,J)},this.setEffects=function(I){if(E===Gn){Et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let J=0;J<I.length;J++)if(I[J].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy($)},this.getViewport=function(I){return I.copy(G)},this.setViewport=function(I,J,pe,de){I.isVector4?G.set(I.x,I.y,I.z,I.w):G.set(I,J,pe,de),Ge.viewport($.copy(G).multiplyScalar(mt()).round())},this.getScissor=function(I){return I.copy(q)},this.setScissor=function(I,J,pe,de){I.isVector4?q.set(I.x,I.y,I.z,I.w):q.set(I,J,pe,de),Ge.scissor(ue.copy(q).multiplyScalar(mt()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(I){Ge.setScissorTest(oe=I)},this.setOpaqueSort=function(I){X=I},this.setTransparentSort=function(I){ee=I},this.getClearColor=function(I){return I.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(I=!0,J=!0,pe=!0){let de=0;if(I){let me=!1;if(H!==null){let $e=H.texture.format;me=v.has($e)}if(me){let $e=H.texture.type,ot=d.has($e),Ke=ze.getClearColor(),it=ze.getClearAlpha(),vt=Ke.r,xt=Ke.g,Ht=Ke.b;ot?(y[0]=vt,y[1]=xt,y[2]=Ht,y[3]=it,te.clearBufferuiv(te.COLOR,0,y)):(M[0]=vt,M[1]=xt,M[2]=Ht,M[3]=it,te.clearBufferiv(te.COLOR,0,M))}else de|=te.COLOR_BUFFER_BIT}J&&(de|=te.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pe&&(de|=te.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),de!==0&&te.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),L=I},this.dispose=function(){t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Je,!1),C!==null&&C.dispose(),ze.dispose(),we.dispose(),ce.dispose(),qe.dispose(),tt.dispose(),z.dispose(),Fe.dispose(),K.dispose(),Me.dispose(),Xe.dispose(),Se.dispose(),De.dispose(),De.removeEventListener("sessionstart",qn),De.removeEventListener("sessionend",w),re.stop()};function yt(I){I.preventDefault(),Nc("WebGLRenderer: Context Lost."),D=!0}function at(){Nc("WebGLRenderer: Context Restored."),D=!1;let I=Nt.autoReset,J=Le.enabled,pe=Le.autoUpdate,de=Le.needsUpdate,me=Le.type;ct(),Nt.autoReset=I,Le.enabled=J,Le.autoUpdate=pe,Le.needsUpdate=de,Le.type=me}function Je(I){Et("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Tt(I){let J=I.target;J.removeEventListener("dispose",Tt),$t(J)}function $t(I){kn(I),tt.remove(I)}function kn(I){let J=tt.get(I).programs;J!==void 0&&(J.forEach(function(pe){Se.releaseProgram(pe)}),(I.isShaderMaterial||I.isNodeMaterial)&&Se.releaseShaderCache(I))}this.renderBufferDirect=function(I,J,pe,de,me,$e){J===null&&(J=Qe);let ot=me.isMesh&&me.matrixWorld.determinantAffine()<0,Ke=jt(I,J,pe,de,me);Ge.setMaterial(de,ot);let it=pe.index,vt=1;if(de.wireframe===!0){if(it=K.getWireframeAttribute(pe),it===void 0)return;vt=2}let xt=pe.drawRange,Ht=pe.attributes.position,Q=xt.start*vt,ge=(xt.start+xt.count)*vt;$e!==null&&(Q=Math.max(Q,$e.start*vt),ge=Math.min(ge,($e.start+$e.count)*vt)),it!==null?(Q=Math.max(Q,0),ge=Math.min(ge,it.count)):Ht!=null&&(Q=Math.max(Q,0),ge=Math.min(ge,Ht.count));let Ie=ge-Q;if(Ie<0||Ie===1/0)return;Me.setup(me,de,Ke,pe,it);let Be,et=_e;if(it!==null&&(Be=R.get(it),et=Ne,et.setIndex(Be)),me.isMesh)de.wireframe===!0?(Ge.setLineWidth(de.wireframeLinewidth*mt()),et.setMode(te.LINES)):et.setMode(te.TRIANGLES);else if(me.isLine){let Lt=de.linewidth;Lt===void 0&&(Lt=1),Ge.setLineWidth(Lt*mt()),me.isLineSegments?et.setMode(te.LINES):me.isLineLoop?et.setMode(te.LINE_LOOP):et.setMode(te.LINE_STRIP)}else me.isPoints?et.setMode(te.POINTS):me.isSprite&&et.setMode(te.TRIANGLES);if(me.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))et.renderMultiDraw(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount);else{let Lt=me._multiDrawStarts,Ye=me._multiDrawCounts,ke=me._multiDrawCount,be=it?R.get(it).bytesPerElement:1,ft=tt.get(de).currentProgram.getUniforms();for(let Ce=0;Ce<ke;Ce++)ft.setValue(te,"_gl_DrawID",Ce),et.render(Lt[Ce]/be,Ye[Ce])}else if(me.isInstancedMesh)et.renderInstances(Q,Ie,me.count);else if(pe.isInstancedBufferGeometry){let Lt=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,Ye=Math.min(pe.instanceCount,Lt);et.renderInstances(Q,Ie,Ye)}else et.render(Q,Ie)};function di(I,J,pe,de){L!==null&&I.isNodeMaterial&&L.setObject(de,I),ve===!0&&le.setState(I,pe,!1),I.transparent===!0&&I.side===Yt&&I.forceSinglePass===!1?(I.side=Cn,I.needsUpdate=!0,Ze(I,J,de),I.side=Ui,I.needsUpdate=!0,Ze(I,J,de),I.side=Yt):Ze(I,J,de)}this.compile=function(I,J,pe=null){pe===null&&(pe=I),L!==null&&L.renderStart(I,J,pe),b=ce.get(pe),b.init(J),S.push(b),pe.traverseVisible(function(me){me.isLight&&me.layers.test(J.layers)&&(b.pushLight(me),me.castShadow&&b.pushShadow(me))}),I!==pe&&I.traverseVisible(function(me){me.isLight&&me.layers.test(J.layers)&&(b.pushLight(me),me.castShadow&&b.pushShadow(me))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),xe=this.localClippingEnabled,ve=le.init(this.clippingPlanes,xe),ve===!0&&le.setGlobalState(this.clippingPlanes,J),L!==null&&Le.render(b.state.shadowsArray,pe,J);let de=new Set;return I.traverse(function(me){if(!(me.isMesh||me.isPoints||me.isLine||me.isSprite))return;let $e=me.material;if($e)if(Array.isArray($e))for(let ot=0;ot<$e.length;ot++){let Ke=$e[ot];di(Ke,pe,J,me),de.add(Ke)}else di($e,pe,J,me),de.add($e)}),b=S.pop(),L!==null&&L.renderEnd(),de},this.compileAsync=function(I,J,pe=null){let de=this.compile(I,J,pe);return new Promise(me=>{function $e(){if(de.forEach(function(ot){let it=tt.get(ot).currentProgram;(it===void 0||it.isReady())&&de.delete(ot)}),de.size===0){me(I);return}setTimeout($e,10)}pt.get("KHR_parallel_shader_compile")!==null?$e():setTimeout($e,10)})};let Ei=null;function Yn(I){Ei&&Ei(I)}function qn(){re.stop()}function w(){re.start()}let re=new Wh;re.setAnimationLoop(Yn),typeof self<"u"&&re.setContext(self),this.setAnimationLoop=function(I){Ei=I,De.setAnimationLoop(I),I===null?re.stop():re.start()},De.addEventListener("sessionstart",qn),De.addEventListener("sessionend",w),this.render=function(I,J){if(J!==void 0&&J.isCamera!==!0){Et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(I,J);let pe=De.enabled===!0&&De.isPresenting===!0,de=C!==null&&(H===null||pe)&&C.begin(A,H);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(J),J=De.getCamera()),I.isScene===!0&&I.onBeforeRender(A,I,J,H),b=ce.get(I,S.length),b.init(J),b.state.textureUnits=qe.getTextureUnits(),S.push(b),Ae.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?he.setFromArrayCamera(J):ne.setFromProjectionMatrix(Ae,oi,J.reversedDepth),xe=this.localClippingEnabled,ve=le.init(this.clippingPlanes,xe),x=we.get(I,m.length),x.init(),m.push(x),this.info.render.frame++,De.enabled===!0&&De.isPresenting===!0){let ot=A.xr.getDepthSensingMesh();ot!==null&&ye(ot,J,-1/0,A.sortObjects)}ye(I,J,0,A.sortObjects),x.finish(),L!==null&&L.updateLights(b.state.lightsArray),A.sortObjects===!0&&x.sort(X,ee),je=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,je&&ze.addToRenderList(x,I),this.info.autoReset===!0&&this.info.reset(),ve===!0&&le.beginShadows();let me=b.state.shadowsArray;if(Le.render(me,I,J),ve===!0&&le.endShadows(),(de&&C.hasRenderPass())===!1){let ot=x.opaque,Ke=x.transmissive;if(b.setupLights(),J.isArrayCamera){let it=J.cameras;if(Ke.length>0)for(let vt=0,xt=it.length;vt<xt;vt++){let Ht=it[vt];Rt(ot,Ke,I,Ht)}je&&ze.render(I);for(let vt=0,xt=it.length;vt<xt;vt++){let Ht=it[vt];nt(x,I,Ht,Ht.viewport)}}else Ke.length>0&&Rt(ot,Ke,I,J),je&&ze.render(I),nt(x,I,J)}H!==null&&T===0&&(qe.updateMultisampleRenderTarget(H),qe.updateRenderTargetMipmap(H)),de&&C.end(A),I.isScene===!0&&I.onAfterRender(A,I,J),Me.resetDefaultState(),B=-1,V=null,S.pop(),S.length>0?(b=S[S.length-1],qe.setTextureUnits(b.state.textureUnits),ve===!0&&le.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?x=m[m.length-1]:x=null,L!==null&&L.renderEnd()};function ye(I,J,pe,de){if(I.visible===!1)return;if(I.layers.test(J.layers)){if(I.isGroup)pe=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(J);else if(I.isLight)b.pushLight(I),I.castShadow&&b.pushShadow(I);else if(I.isSprite){let ot=J.isArrayCamera?he:ne;if(!I.frustumCulled||I.intersectsFrustum(ot)){de&&We.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ae);let Ke=Fe.update(I),it=I.material;it.visible&&x.push(I,Ke,it,pe,We.z,null,J)}}else if(I.isMesh||I.isLine||I.isPoints){let ot=J.isArrayCamera?he:ne;if(!I.frustumCulled||I.intersectsFrustum(ot)){let Ke=Fe.update(I),it=I.material;if(de&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),We.copy(I.boundingSphere.center)):(Ke.boundingSphere===null&&Ke.computeBoundingSphere(),We.copy(Ke.boundingSphere.center)),We.applyMatrix4(I.matrixWorld).applyMatrix4(Ae)),Array.isArray(it)){let vt=Ke.groups;for(let xt=0,Ht=vt.length;xt<Ht;xt++){let Q=vt[xt],ge=it[Q.materialIndex];ge&&ge.visible&&x.push(I,Ke,ge,pe,We.z,Q,J)}}else it.visible&&x.push(I,Ke,it,pe,We.z,null,J)}}}let $e=I.children;for(let ot=0,Ke=$e.length;ot<Ke;ot++)ye($e[ot],J,pe,de)}function nt(I,J,pe,de){let{opaque:me,transmissive:$e,transparent:ot}=I;b.setupLightsView(pe),ve===!0&&le.setGlobalState(A.clippingPlanes,pe),de&&Ge.viewport($.copy(de)),me.length>0&&Te(me,J,pe),$e.length>0&&Te($e,J,pe),ot.length>0&&Te(ot,J,pe),Ge.buffers.depth.setTest(!0),Ge.buffers.depth.setMask(!0),Ge.buffers.color.setMask(!0),Ge.setPolygonOffset(!1)}function Rt(I,J,pe,de){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[de.id]===void 0){let Q=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[de.id]=new Un(1,1,{generateMipmaps:!0,type:Q?ei:Gn,minFilter:Us,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let $e=b.state.transmissionRenderTarget[de.id],ot=de.viewport||$;$e.setSize(ot.z*A.transmissionResolutionScale,ot.w*A.transmissionResolutionScale);let Ke=A.getRenderTarget(),it=A.getActiveCubeFace(),vt=A.getActiveMipmapLevel();A.setRenderTarget($e),A.getClearColor(ae),N=A.getClearAlpha(),N<1&&A.setClearColor(16777215,.5),A.clear(),je&&ze.render(pe);let xt=A.toneMapping;A.toneMapping=ci;let Ht=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),b.setupLightsView(de),ve===!0&&le.setGlobalState(A.clippingPlanes,de),Te(I,pe,de),qe.updateMultisampleRenderTarget($e),qe.updateRenderTargetMipmap($e),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Q=!1;for(let ge=0,Ie=J.length;ge<Ie;ge++){let Be=J[ge],{object:et,geometry:Lt,material:Ye,group:ke}=Be;if(Ye.side===Yt&&et.layers.test(de.layers)){let be=Ye.side;Ye.side=Cn,Ye.needsUpdate=!0,se(et,pe,de,Lt,Ye,ke),Ye.side=be,Ye.needsUpdate=!0,Q=!0}}Q===!0&&(qe.updateMultisampleRenderTarget($e),qe.updateRenderTargetMipmap($e))}A.setRenderTarget(Ke,it,vt),A.setClearColor(ae,N),Ht!==void 0&&(de.viewport=Ht),A.toneMapping=xt}function Te(I,J,pe){let de=J.isScene===!0?J.overrideMaterial:null;for(let me=0,$e=I.length;me<$e;me++){let ot=I[me],{object:Ke,geometry:it,group:vt}=ot,xt=ot.material;xt.allowOverride===!0&&de!==null&&(xt=de),Ke.layers.test(pe.layers)&&se(Ke,J,pe,it,xt,vt)}}function se(I,J,pe,de,me,$e){L!==null&&me.isNodeMaterial&&L.setObject(I,me),I.onBeforeRender(A,J,pe,de,me,$e),I.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),me.onBeforeRender(A,J,pe,de,I,$e),me.transparent===!0&&me.side===Yt&&me.forceSinglePass===!1?(me.side=Cn,me.needsUpdate=!0,A.renderBufferDirect(pe,J,de,me,I,$e),me.side=Ui,me.needsUpdate=!0,A.renderBufferDirect(pe,J,de,me,I,$e),me.side=Yt):A.renderBufferDirect(pe,J,de,me,I,$e),I.onAfterRender(A,J,pe,de,me,$e)}function rt(I){let J=0;for(let pe of I)pe.texture!==null&&J++;return J}function Ze(I,J,pe){J.isScene!==!0&&(J=Qe);let de=tt.get(I),me=b.state.lights,$e=b.state.shadowsArray,ot=me.state.version,Ke=Se.getParameters(I,me.state,$e,J,pe,b.state.lightProbeGridArray),it=Se.getProgramCacheKey(Ke),vt=de.programs;de.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?J.environment:null,de.fog=J.fog;let xt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;de.envMap=z.get(I.envMap||de.environment,xt),de.envMapRotation=de.environment!==null&&I.envMap===null?J.environmentRotation:I.envMapRotation,vt===void 0&&(I.addEventListener("dispose",Tt),vt=new Map,de.programs=vt,de.programVariants=new Map);let Ht=vt.get(it);if(Ht!==void 0){if(de.currentProgram===Ht&&de.lightsStateVersion===ot)return dt(I,Ke),Ht}else Ke.uniforms=Se.getUniforms(I),L!==null&&I.isNodeMaterial&&L.build(I,pe,Ke),I.onBeforeCompile(Ke,A),Ht=Se.acquireProgram(Ke,it),vt.set(it,Ht),de.uniforms=Ke.uniforms;let Q=de.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Q.clippingPlanes=le.uniform),dt(I,Ke),de.needsLights=Sn(I),de.lightsStateVersion=ot,de.needsLights&&(Q.ambientLightColor.value=me.state.ambient,Q.sunLights.value=me.state.sun,Q.sunLightShadows.value=me.state.sunShadow,Q.directionalLights.value=me.state.directional,Q.directionalLightShadows.value=me.state.directionalShadow,Q.spotLights.value=me.state.spot,Q.spotLightShadows.value=me.state.spotShadow,Q.rectAreaLights.value=me.state.rectArea,Q.ltc_1.value=me.state.rectAreaLTC1,Q.ltc_2.value=me.state.rectAreaLTC2,Q.pointLights.value=me.state.point,Q.pointLightShadows.value=me.state.pointShadow,Q.hemisphereLights.value=me.state.hemi,Q.sunShadowMatrix.value=me.state.sunShadowMatrix,Q.sunShadowCascade.value=me.state.sunShadowCascade,Q.directionalShadowMatrix.value=me.state.directionalShadowMatrix,Q.spotLightMatrix.value=me.state.spotLightMatrix,Q.spotLightMap.value=me.state.spotLightMap,Q.pointShadowMatrix.value=me.state.pointShadowMatrix),de.numLightProbeGrids=rt(b.state.lightProbeGridArray),de.currentProgram=Ht,de.uniformsList=null,Ht}function Ut(I,J,pe,de,me){let $e=tt.get(I),ot=$e.currentProgram.id+","+de+","+me,Ke=$e.programVariants.get(ot);return Ke===void 0?(Ke=Ze(I,J,pe),$e.programVariants.set(ot,Ke)):($e.currentProgram=Ke,$e.uniformsList=null,$e.outputColorSpace=de,$e.toneMapping=me),Ke}function Mt(I){if(I.uniformsList===null){let J=I.currentProgram.getUniforms();I.uniformsList=xr.seqWithValue(J.seq,I.uniforms)}return I.uniformsList}function dt(I,J){let pe=tt.get(I);pe.outputColorSpace=J.outputColorSpace,pe.batching=J.batching,pe.batchingColor=J.batchingColor,pe.instancing=J.instancing,pe.instancingColor=J.instancingColor,pe.instancingMorph=J.instancingMorph,pe.skinning=J.skinning,pe.morphTargets=J.morphTargets,pe.morphNormals=J.morphNormals,pe.morphColors=J.morphColors,pe.morphTargetsCount=J.morphTargetsCount,pe.numClippingPlanes=J.numClippingPlanes,pe.numIntersection=J.numClipIntersection,pe.vertexAlphas=J.vertexAlphas,pe.vertexTangents=J.vertexTangents,pe.toneMapping=J.toneMapping}function jt(I,J,pe,de,me){J.isScene!==!0&&(J=Qe),qe.resetTextureUnits();let $e=J.fog,ot=de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial?J.environment:null,Ke=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Wt.workingColorSpace,it=de.isMeshStandardMaterial||de.isMeshLambertMaterial&&!de.envMap||de.isMeshPhongMaterial&&!de.envMap,vt=z.get(de.envMap||ot,it),xt=de.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,Ht=!!pe.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),Q=!!pe.morphAttributes.position,ge=!!pe.morphAttributes.normal,Ie=!!pe.morphAttributes.color,Be=ci;de.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Be=A.toneMapping);let et=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,Lt=et!==void 0?et.length:0,Ye=tt.get(de),ke=b.state.lights;if(ve===!0&&(xe===!0||I!==V)){let Gt=I===V&&de.id===B;le.setState(de,I,Gt)}let be=!1,ft=!1;de.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==ke.state.version||me.isBatchedMesh&&Ye.batching===!1||!me.isBatchedMesh&&Ye.batching===!0||me.isBatchedMesh&&Ye.batchingColor===!0&&me._colorsTexture===null||me.isBatchedMesh&&Ye.batchingColor===!1&&me._colorsTexture!==null||me.isInstancedMesh&&Ye.instancing===!1||!me.isInstancedMesh&&Ye.instancing===!0||me.isSkinnedMesh&&Ye.skinning===!1||!me.isSkinnedMesh&&Ye.skinning===!0||me.isInstancedMesh&&Ye.instancingColor===!0&&me.instanceColor===null||me.isInstancedMesh&&Ye.instancingColor===!1&&me.instanceColor!==null||me.isInstancedMesh&&Ye.instancingMorph===!0&&me.morphTexture===null||me.isInstancedMesh&&Ye.instancingMorph===!1&&me.morphTexture!==null||Ye.envMap!==vt||de.fog===!0&&Ye.fog!==$e||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==le.numPlanes||Ye.numIntersection!==le.numIntersection)||Ye.vertexAlphas!==xt||Ye.vertexTangents!==Ht||Ye.morphTargets!==Q||Ye.morphNormals!==ge||Ye.morphColors!==Ie||Ye.morphTargetsCount!==Lt||Ye.numLightProbeGrids!==rt(b.state.lightProbeGridArray)?be=!0:(Ye.outputColorSpace!==Ke||Ye.toneMapping!==Be)&&(ft=!0):(be=!0,Ye.__version=de.version);let Ce=Ye.currentProgram;(be===!0||ft===!0)&&(Ce=ft===!0?Ut(de,J,me,Ke,Be):Ze(de,J,me),L&&de.isNodeMaterial&&L.onUpdateProgram(de,Ce,Ye));let Ct=!1,wt=!1,nn=!1,ht=Ce.getUniforms(),St=Ye.uniforms;if(Ge.useProgram(Ce.program)&&(Ct=!0,wt=!0,nn=!0),de.id!==B&&(B=de.id,wt=!0),Ct||V!==I){Ge.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ht.setValue(te,"projectionMatrix",I.projectionMatrix),ht.setValue(te,"viewMatrix",I.matrixWorldInverse);let on=ht.map.cameraPosition;on!==void 0&&on.setValue(te,He.setFromMatrixPosition(I.matrixWorld)),Vt.logarithmicDepthBuffer&&ht.setValue(te,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&ht.setValue(te,"isOrthographic",I.isOrthographicCamera===!0),V!==I&&(V=I,wt=!0,nn=!0)}if(Ye.needsLights&&(ke.state.sunShadowMap.length>0&&ht.setValue(te,"sunShadowMap",ke.state.sunShadowMap,qe),ke.state.directionalShadowMap.length>0&&ht.setValue(te,"directionalShadowMap",ke.state.directionalShadowMap,qe),ke.state.spotShadowMap.length>0&&ht.setValue(te,"spotShadowMap",ke.state.spotShadowMap,qe),ke.state.pointShadowMap.length>0&&ht.setValue(te,"pointShadowMap",ke.state.pointShadowMap,qe)),me.isSkinnedMesh){ht.setOptional(te,me,"bindMatrix"),ht.setOptional(te,me,"bindMatrixInverse");let Gt=me.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),ht.setValue(te,"boneTexture",Gt.boneTexture,qe))}me.isBatchedMesh&&(ht.setOptional(te,me,"batchingTexture"),ht.setValue(te,"batchingTexture",me._matricesTexture,qe),ht.setOptional(te,me,"batchingIdTexture"),ht.setValue(te,"batchingIdTexture",me._indirectTexture,qe),ht.setOptional(te,me,"batchingColorTexture"),me._colorsTexture!==null&&ht.setValue(te,"batchingColorTexture",me._colorsTexture,qe));let Pt=pe.morphAttributes;if((Pt.position!==void 0||Pt.normal!==void 0||Pt.color!==void 0)&&Y.update(me,pe,Ce),(wt||Ye.receiveShadow!==me.receiveShadow)&&(Ye.receiveShadow=me.receiveShadow,ht.setValue(te,"receiveShadow",me.receiveShadow)),(de.isMeshStandardMaterial||de.isMeshLambertMaterial||de.isMeshPhongMaterial)&&de.envMap===null&&J.environment!==null&&(St.envMapIntensity.value=J.environmentIntensity),St.dfgLUT!==void 0&&(St.dfgLUT.value=Tv()),wt){if(ht.setValue(te,"toneMappingExposure",A.toneMappingExposure),Ye.needsLights&&tn(St,nn),$e&&de.fog===!0&&Re.refreshFogUniforms(St,$e),Re.refreshMaterialUniforms(St,de,P,O,b.state.transmissionRenderTarget[I.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Gt=g,on=0;for(let xn of b.state.lightProbeGridArray)xn.texture!==null&&(Gt.textures[on]=xn.texture,Gt.min[on]=xn.boundingBox.min,Gt.max[on]=xn.boundingBox.max,Gt.resolution[on]=xn.resolution,Gt.intensity[on]=xn.intensity,on++);for(let xn in Gt)Gt[xn].length=on;St.probesSH.value=Gt.textures,St.probesMin.value=Gt.min,St.probesMax.value=Gt.max,St.probesResolution.value=Gt.resolution,St.probesIntensity.value=Gt.intensity}xr.upload(te,Mt(Ye),St,qe)}if(de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(xr.upload(te,Mt(Ye),St,qe),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&ht.setValue(te,"center",me.center),ht.setValue(te,"modelViewMatrix",me.modelViewMatrix),ht.setValue(te,"normalMatrix",me.normalMatrix),ht.setValue(te,"modelMatrix",me.matrixWorld),de.uniformsGroups!==void 0){let Gt=de.uniformsGroups;for(let on=0,xn=Gt.length;on<xn;on++){let ri=Gt[on];Xe.update(ri,Ce),Xe.bind(ri,Ce)}}return Ce}function tn(I,J){I.ambientLightColor.needsUpdate=J,I.sunLights.needsUpdate=J,I.sunLightShadows.needsUpdate=J,I.directionalLights.needsUpdate=J,I.directionalLightShadows.needsUpdate=J,I.pointLights.needsUpdate=J,I.pointLightShadows.needsUpdate=J,I.spotLights.needsUpdate=J,I.spotLightShadows.needsUpdate=J,I.rectAreaLights.needsUpdate=J,I.hemisphereLights.needsUpdate=J}function Sn(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(I,J,pe){let de=tt.get(I);de.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),tt.get(I.texture).__webglTexture=J,tt.get(I.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:pe,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,J){let pe=tt.get(I);pe.__webglFramebuffer=J,pe.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(I,J=0,pe=0){H=I,U=J,T=pe;let de=null,me=!1,$e=!1;if(I){let Ke=tt.get(I);if(Ke.__useDefaultFramebuffer!==void 0){Ge.bindFramebuffer(te.FRAMEBUFFER,Ke.__webglFramebuffer),$.copy(I.viewport),ue.copy(I.scissor),Pe=I.scissorTest,Ge.viewport($),Ge.scissor(ue),Ge.setScissorTest(Pe),B=-1;return}else if(Ke.__webglFramebuffer===void 0)qe.setupRenderTarget(I);else if(Ke.__hasExternalTextures)qe.rebindTextures(I,tt.get(I.texture).__webglTexture,tt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let xt=I.depthTexture;if(Ke.__boundDepthTexture!==xt){if(xt!==null&&tt.has(xt)&&(I.width!==xt.image.width||I.height!==xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(I)}}let it=I.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&($e=!0);let vt=tt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(vt[J])?de=vt[J][pe]:de=vt[J],me=!0):I.samples>0&&qe.useMultisampledRTT(I)===!1?de=tt.get(I).__webglMultisampledFramebuffer:Array.isArray(vt)?de=vt[pe]:de=vt,$.copy(I.viewport),ue.copy(I.scissor),Pe=I.scissorTest}else $.copy(G).multiplyScalar(P).round(),ue.copy(q).multiplyScalar(P).round(),Pe=oe;if(pe!==0&&(de=F),Ge.bindFramebuffer(te.FRAMEBUFFER,de)&&Ge.drawBuffers(I,de),Ge.viewport($),Ge.scissor(ue),Ge.setScissorTest(Pe),me){let Ke=tt.get(I.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ke.__webglTexture,pe)}else if($e){let Ke=J;for(let it=0;it<I.textures.length;it++){let vt=tt.get(I.textures[it]);te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0+it,vt.__webglTexture,pe,Ke)}}else if(I!==null&&pe!==0){let Ke=tt.get(I.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,Ke.__webglTexture,pe)}B=-1};function In(I){let J=tt.get(I);return(J.__readFormat!==I.format||J.__readType!==I.type)&&(J.__readFormat=I.format,J.__readType=I.type,J.__formatReadable=Vt.textureFormatReadable(I.format),J.__typeReadable=Vt.textureTypeReadable(I.type)),J}this.readRenderTargetPixels=function(I,J,pe,de,me,$e,ot,Ke=0){if(!(I&&I.isWebGLRenderTarget)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=tt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ot!==void 0&&(it=it[ot]),Array.isArray(it)&&(it=it[0]),it){let vt=Ge.getBoundFramebuffer(te.READ_FRAMEBUFFER);Ge.bindFramebuffer(te.READ_FRAMEBUFFER,it);try{let xt=I.textures[Ke],Ht=xt.format,Q=xt.type;I.textures.length>1&&te.readBuffer(te.COLOR_ATTACHMENT0+Ke);let ge=In(xt);if(ge.__formatReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=I.width-de&&pe>=0&&pe<=I.height-me&&te.readPixels(J,pe,de,me,Oe.convert(Ht),Oe.convert(Q),$e)}finally{Ge.bindFramebuffer(te.READ_FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(I,J,pe,de,me,$e,ot,Ke=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=tt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ot!==void 0&&(it=it[ot]),Array.isArray(it)&&(it=it[0]),it)if(J>=0&&J<=I.width-de&&pe>=0&&pe<=I.height-me){let vt=Ge.getBoundFramebuffer(te.READ_FRAMEBUFFER);Ge.bindFramebuffer(te.READ_FRAMEBUFFER,it);let xt=I.textures[Ke],Ht=xt.format,Q=xt.type;I.textures.length>1&&te.readBuffer(te.COLOR_ATTACHMENT0+Ke);let ge=In(xt);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=te.createBuffer();te.bindBuffer(te.PIXEL_PACK_BUFFER,Ie),te.bufferData(te.PIXEL_PACK_BUFFER,$e.byteLength,te.STREAM_READ),te.readPixels(J,pe,de,me,Oe.convert(Ht),Oe.convert(Q),0),te.bindBuffer(te.PIXEL_PACK_BUFFER,null),Ge.bindFramebuffer(te.READ_FRAMEBUFFER,vt);let Be=te.fenceSync(te.SYNC_GPU_COMMANDS_COMPLETE,0);return te.flush(),await vh(te,Be,4),te.bindBuffer(te.PIXEL_PACK_BUFFER,Ie),te.getBufferSubData(te.PIXEL_PACK_BUFFER,0,$e),te.bindBuffer(te.PIXEL_PACK_BUFFER,null),te.deleteBuffer(Ie),te.deleteSync(Be),$e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,J=null,pe=0){let de=Math.pow(2,-pe),me=Math.floor(I.image.width*de),$e=Math.floor(I.image.height*de),ot=J!==null?J.x:0,Ke=J!==null?J.y:0;qe.setTexture2D(I,0),Ge.activeTexture(te.TEXTURE0),te.copyTexSubImage2D(te.TEXTURE_2D,pe,0,0,ot,Ke,me,$e),Ge.unbindTexture()},this.copyTextureToTexture=function(I,J,pe=null,de=null,me=0,$e=0){let ot,Ke,it,vt,xt,Ht,Q,ge,Ie,Be=I.isCompressedTexture?I.mipmaps[$e]:I.image;if(pe!==null)ot=pe.max.x-pe.min.x,Ke=pe.max.y-pe.min.y,it=pe.isBox3?pe.max.z-pe.min.z:1,vt=pe.min.x,xt=pe.min.y,Ht=pe.isBox3?pe.min.z:0;else{let ht=Math.pow(2,-me);ot=Math.floor(I.width*ht),Ke=Math.floor(I.height*ht),I.isDataArrayTexture?it=Be.depth:I.isData3DTexture?it=Math.floor(Be.depth*ht):it=1,vt=0,xt=0,Ht=0}de!==null?(Q=de.x,ge=de.y,Ie=de.z):(Q=0,ge=0,Ie=0);let et=Oe.convert(J.format),Lt=Oe.convert(J.type),Ye;J.isData3DTexture?(qe.setTexture3D(J,0),Ye=te.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(qe.setTexture2DArray(J,0),Ye=te.TEXTURE_2D_ARRAY):(qe.setTexture2D(J,0),Ye=te.TEXTURE_2D),Ge.activeTexture(te.TEXTURE0),Ge.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,J.flipY),Ge.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Ge.pixelStorei(te.UNPACK_ALIGNMENT,J.unpackAlignment);let ke=Ge.getParameter(te.UNPACK_ROW_LENGTH),be=Ge.getParameter(te.UNPACK_IMAGE_HEIGHT),ft=Ge.getParameter(te.UNPACK_SKIP_PIXELS),Ce=Ge.getParameter(te.UNPACK_SKIP_ROWS),Ct=Ge.getParameter(te.UNPACK_SKIP_IMAGES);Ge.pixelStorei(te.UNPACK_ROW_LENGTH,Be.width),Ge.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Be.height),Ge.pixelStorei(te.UNPACK_SKIP_PIXELS,vt),Ge.pixelStorei(te.UNPACK_SKIP_ROWS,xt),Ge.pixelStorei(te.UNPACK_SKIP_IMAGES,Ht);let wt=I.isDataArrayTexture||I.isData3DTexture,nn=J.isDataArrayTexture||J.isData3DTexture;if(I.isDepthTexture){let ht=tt.get(I),St=tt.get(J),Pt=tt.get(ht.__renderTarget),Gt=tt.get(St.__renderTarget);Ge.bindFramebuffer(te.READ_FRAMEBUFFER,Pt.__webglFramebuffer),Ge.bindFramebuffer(te.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let on=0;on<it;on++)wt&&(te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,tt.get(I).__webglTexture,me,Ht+on),te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,tt.get(J).__webglTexture,$e,Ie+on)),te.blitFramebuffer(vt,xt,vt+ot,xt+Ke,Q,ge,Q+ot,ge+Ke,te.DEPTH_BUFFER_BIT,te.NEAREST);Ge.bindFramebuffer(te.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else if(me!==0||I.isRenderTargetTexture||tt.has(I)){let ht=tt.get(I),St=tt.get(J);Ge.bindFramebuffer(te.READ_FRAMEBUFFER,k),Ge.bindFramebuffer(te.DRAW_FRAMEBUFFER,W);for(let Pt=0;Pt<it;Pt++)wt?te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,ht.__webglTexture,me,Ht+Pt):te.framebufferTexture2D(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,ht.__webglTexture,me),nn?te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,St.__webglTexture,$e,Ie+Pt):te.framebufferTexture2D(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,St.__webglTexture,$e),me!==0?te.blitFramebuffer(vt,xt,vt+ot,xt+Ke,Q,ge,Q+ot,ge+Ke,te.COLOR_BUFFER_BIT,te.NEAREST):nn?te.copyTexSubImage3D(Ye,$e,Q,ge,Ie+Pt,vt,xt,ot,Ke):te.copyTexSubImage2D(Ye,$e,Q,ge,vt,xt,ot,Ke);Ge.bindFramebuffer(te.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else nn?I.isDataTexture||I.isData3DTexture?te.texSubImage3D(Ye,$e,Q,ge,Ie,ot,Ke,it,et,Lt,Be.data):J.isCompressedArrayTexture?te.compressedTexSubImage3D(Ye,$e,Q,ge,Ie,Be.width,Be.height,it,et,Be.data):te.texSubImage3D(Ye,$e,Q,ge,Ie,ot,Ke,it,et,Lt,Be):I.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,$e,Q,ge,ot,Ke,et,Lt,Be.data):I.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,$e,Q,ge,Be.width,Be.height,et,Be.data):te.texSubImage2D(te.TEXTURE_2D,$e,Q,ge,ot,Ke,et,Lt,Be);Ge.pixelStorei(te.UNPACK_ROW_LENGTH,ke),Ge.pixelStorei(te.UNPACK_IMAGE_HEIGHT,be),Ge.pixelStorei(te.UNPACK_SKIP_PIXELS,ft),Ge.pixelStorei(te.UNPACK_SKIP_ROWS,Ce),Ge.pixelStorei(te.UNPACK_SKIP_IMAGES,Ct),$e===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&te.generateMipmap(Ye),Ge.unbindTexture()},this.initRenderTarget=function(I){tt.get(I).__webglFramebuffer===void 0&&qe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?qe.setTextureCube(I,0):I.isData3DTexture?qe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?qe.setTexture2DArray(I,0):qe.setTexture2D(I,0),Ge.unbindTexture()},this.resetState=function(){U=0,T=0,H=null,Ge.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}};var td=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;Bt.common+=`
`+td;Bt.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var j=(i=0,e=0,t=0)=>new fe(i,e,t),Ee=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),lt=(i,e,t)=>i+(e-i)*t,ie=(i=0,e=1)=>i+Math.random()*(e-i),Jt=(i,e)=>1-Math.exp(-i*e),cn=/OculusBrowser|Quest|Pico/i.test(navigator.userAgent),un=!cn&&matchMedia("(pointer: coarse)").matches,fs=!cn&&!un,Ev={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},nd={},ps=async i=>{let e=await fetch("assets/"+i);if(!e.ok)throw Error(i);return e},ml=async(i="shapes.bin")=>{let e=await ps(i),t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=4+n+(4-n%4)%4;for(let a in s)nd[a]={...s[a],buf:t,start:r}},da=(i,e)=>{let t=nd[i],n=t[e];return new Ev[n[0]](t.buf,t.start+n[1],n[2])},_i=(i,e)=>{let t=e?new Fn:new Xt;return t.setAttribute("position",new sn(da(i,"pos"),3)),t.setAttribute("nor",new sn(da(i,"nor"),4,!0)),t.setAttribute("mat",new sn(da(i,"mat"),4,!0)),t.setAttribute("uv",new sn(da(i,"uv"),2)),t.setIndex(new sn(da(i,"idx"),1)),t},Xn=async(i,{srgb:e=!0,repeat:t=!1,size:n=0,aniso:s=8}={})=>{let r=await(await ps(i)).blob(),a={colorSpaceConversion:"none",premultiplyAlpha:"none"};n&&Object.assign(a,{resizeWidth:n[0]||n,resizeHeight:n[1]||n,resizeQuality:"high"});let l=new Nn(await createImageBitmap(r,a));return l.flipY=!1,e&&(l.colorSpace=bn),t&&(l.wrapS=l.wrapT=cr),l.anisotropy=s,l.needsUpdate=!0,l},Ji=j(-.5,.52,.36).normalize(),ui={uSun:{value:Ji},uO:{value:j()},uT:{value:0},uWhite:{value:0},uGlow:{value:new kt(0,0,0)}},Av=`uniform vec3 uSun,uO,uGlow; uniform float uT,uWhite;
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
`,Ot=(i,e,t,n={})=>new yn({side:n.side??Ui,transparent:!!n.blend,depthWrite:n.write??!n.blend,depthTest:n.test??!0,blending:n.blend||wn,...n.blend===Pn?{blendSrc:Qr,blendDst:gr,blendSrcAlpha:Qr,blendDstAlpha:gr}:{},uniforms:{...ui,...n.u},vertexShader:`uniform vec3 uO; uniform float uT; varying vec3 vP; ${i} ${n.vdef||""} void main(){ ${e} gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); ${n.vend||""} }`,fragmentShader:`${n.prec||""}${Av} varying vec3 vP; ${i}
#include <common>
${n.def||""}
void main(){ vec3 c=vec3(0.); float al=1.; ${t} gl_FragColor=vec4(c,al);
${n.data?"":"#include <colorspace_fragment>"}
${n.end||""} }`}),bi=(i,e)=>{let t=new Fn,n=new Mn(1,1),s={g:t};t.index=n.index,t.setAttribute("position",n.attributes.position);for(let[r,a]of Object.entries(e))s[r]=new fn(new Float32Array(i*a),a),s[r].setUsage(Hn),t.setAttribute(r,s[r]);return t.instanceCount=0,s},Qi="gl_FragColor.rgb*=gl_FragColor.a;";var ji=j(3226,8,3533),Rv=1500;async function id(i,e,t){let n=await(await ps("land.bin")).arrayBuffer(),s=new Int16Array(n,0,257*257),r=new Int16Array(n,257*257*2,16641),a=24576,l=98304;e();let u=(Z,O,P,X,ee)=>{let G=Ee((X/P+.5)*(O-1),0,O-1.001),q=Ee((ee/P+.5)*(O-1),0,O-1.001),oe=Math.floor(G),ne=Math.floor(q),he=G-oe,ve=q-ne,xe=ne*O+oe;return((Z[xe]*(1-he)+Z[xe+1]*he)*(1-ve)+(Z[xe+O]*(1-he)+Z[xe+O+1]*he)*ve)/10},h=(Z,O)=>Math.abs(Z)<a/2&&Math.abs(O)<a/2?u(s,257,a,Z,O):u(r,129,l,Z,O),p=new ut(new Zr(1,48,32),Ot("","vP=position*100.;","vec3 d=normalize(vP); c=sky(d); float s=dot(d,uSun); c+=vec3(1.,.9,.72)*(smoothstep(.99955,.9998,s)*26.+pow(max(s,0.),900.)*2.2+pow(max(s,0.),120.)*.35); if(d.y>.02){ vec2 q=d.xz/(d.y+.16); float n=ns(vec3(q*vec2(1.1,3.2)+vec2(4.,1.),1.))*.55+ns(vec3(q*vec2(2.7,8.)+7.,4.))*.3+ns(vec3(q*vec2(6.,19.)+3.,2.))*.15; float w=smoothstep(.52,.86,n+.16*ns(vec3(q*.55,9.)))*smoothstep(.03,.3,d.y)*.42; c=mix(c,vec3(1.05,1.05,1.06)+vec3(.5,.35,.2)*pow(max(s,0.),6.),w); } c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:Cn,write:!1,data:!fs||t.lightSky,vend:"gl_Position.z=gl_Position.w*.99999;"}));if(p.renderOrder=-4,p.frustumCulled=!1,i.add(p),!fs||t.lightSky){let Z=new ks(1024,{type:ei}),O=new vi,P=new us(1,1e3,Z),X=p.material;O.add(p),P.update(t,O),i.add(p),X.dispose(),p.material=Ot("","vP=position*100.;","vec3 d=normalize(vP); c=textureCube(uC,d).rgb; float s=dot(d,uSun); c+=vec3(1.,.9,.72)*smoothstep(.99955,.9998,s)*26.; c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:Cn,write:!1,vend:"gl_Position.z=gl_Position.w*.99999;",def:"uniform samplerCube uC;",u:{uC:{value:Z.texture}}})}let c=(()=>{let Z=77;return()=>(Z=Z*16807%2147483647)/2147483647})(),o=[],_=(Z,O,P,X)=>{let ee=Rv+(c()-.5)*180;for(let G=0;G<X;G++){let q=c()*6.28,oe=G?P*(.35+.5*c()):0,ne=P*(G?.62+.5*c():1.15);o.push({x:Z+Math.cos(q)*oe,z:O+Math.sin(q)*oe,y:ee+ne*.23,s:ne,id:Math.floor(c()*8),m:c()<.5?-1:1})}},f=cn||un?52:84;for(let Z=0;Z<f;Z++){let O=c(),P=lt(-10500,5200,O)+(c()-.5)*13e3,X=lt(-11200,5600,O)+(c()-.5)*13e3,ee=Math.abs((P+9200)*.7-(X+9900)*.62);_(P,X,420+c()*780*(ee<700?.55:1),cn?2+Math.floor(c()*2):3+Math.floor(c()*3))}for(let Z=0;Z<(fs?130:70);Z++){let O=c()*6.28,P=15e3+c()*26e3;_(Math.cos(O)*P-2e3,Math.sin(O)*P-2e3,1100+c()*2100,1+(c()<.4))}let E=36e3,v=document.createElement("canvas");v.width=v.height=1024;let d=v.getContext("2d");d.fillStyle="#fff",d.fillRect(0,0,1024,1024);for(let Z of o){let O=(Z.y-60)/Ji.y,P=((Z.x-Ji.x*O)/E+.5)*1024,X=((Z.z-Ji.z*O)/E+.5)*1024,ee=Z.s*.4/E*1024,G=d.createRadialGradient(P,X,ee*.25,P,X,ee);G.addColorStop(0,"rgba(0,0,0,.62)"),G.addColorStop(.7,"rgba(0,0,0,.38)"),G.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=G,d.fillRect(P-ee,X-ee,ee*2,ee*2)}let y=new Di(v);y.flipY=!1;let M=cn||un,g=(Z,O)=>Xn("land_"+Z+".webp",{size:O,aniso:M?4:12}).then(P=>(e(),P)),[x,b,m,S,C,A]=await Promise.all([g("nw",un?2048:0),g("se",un?2048:0),g("ne",0),g("sw",M?2048:0),g("far",M?1024:0),g("mid",M?2048:0)]),D=`vec3 w=vP+uO; vec3 t=texture2D(uA,vU).rgb; float d=length(vP); float n1=ns(vec3(w.xz*.09,1.)), n2=ns(vec3(w.xz*.41,3.)); float k=1.-smoothstep(400.,3200.,d); t*=1.+k*((n1-.5)*.34+(n2-.5)*.42); float sh=mix(1.,texture2D(uS,w.xz/${E}.+.5).r,step(abs(w.x),${E/2}.)*step(abs(w.z),${E/2}.)); float l=dot(t,vec3(.3,.5,.2)); float water=smoothstep(.0,.03,t.b-t.r*1.1)*smoothstep(.14,.05,l)*uW*.16; { float fo=smoothstep(.0,.03,t.b-t.r*1.05)*smoothstep(.17,.07,l); t=mix(t,vec3(l)*vec3(.62,1.08,.50),fo*.75); } vec3 r=reflect(normalize(vP),vec3(0.,1.,0.)); c=t*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*1.08; c=mix(c,vec3(.02,.05,.07)+sky(r)*(.12+.88*pow(1.-max(r.y,0.),5.))+vec3(5.,4.3,3.2)*pow(max(dot(r,uSun),0.),260.)*sh,water*.8); c=air(c,vP);`,L=[],F=(Z,O,P,X,ee,G,q,oe=1)=>{let ne=[],he=[],ve=[];for(let He=0;He<=ee;He++)for(let We=0;We<=ee;We++){let Qe=O+We/ee*X,je=P+He/ee*X;ne.push(Qe,G(Qe,je),je),he.push(We/ee,He/ee)}for(let He=0;He<ee;He++)for(let We=0;We<ee;We++){let Qe=O+(We+.5)/ee*X,je=P+(He+.5)/ee*X;if(q&&Math.abs(Qe)<q&&Math.abs(je)<q)continue;let mt=He*(ee+1)+We;ve.push(mt,mt+ee+1,mt+1,mt+1,mt+ee+1,mt+ee+2)}let xe=new Xt;xe.setAttribute("position",new gt(ne,3)),xe.setAttribute("uv",new gt(he,2)),xe.setIndex(ve);let Ae=new ut(xe,Ot("varying vec2 vU;","vP=position-uO; vU=uv;",D,{def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:Z},uS:{value:y},uW:{value:oe}},vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*1.1,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}));return Ae.frustumCulled=!1,Ae.renderOrder=-5,Ae.box=[j(O+X/2,60,P+X/2),X*.72],i.add(Ae),L.push(Ae),Ae},k=a/2,W=M?48:96,U=[F(x,-k,-k,k,W,h),F(m,0,-k,k,W,h),F(S,-k,0,k,W,h),F(b,0,0,k,W,h),F(A,-a,-a,a*2,64,(Z,O)=>h(Z,O)-(Math.abs(Z)<=k+10&&Math.abs(O)<=k+10?4:0),k,0),F(C,-l/2,-l/2,l,64,(Z,O)=>h(Z,O)-(Math.abs(Z)<=a+10&&Math.abs(O)<=a+10?9:0),a,0)],[T,H]=await Promise.all([Xn("clouds_a.webp",{srgb:!1}),Xn("clouds_b.webp",{srgb:!1})]);e();let B=bi(o.length,{iP:4,iD:2}),V=new ut(B.g,Ot("varying vec2 vU,vS; varying vec3 vL; varying float vA;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); vP=q+(r*position.x+o*position.y)*iP.w; vec2 u=position.xy*vec2(iD.y,-1.)*.985+.5; vU=(vec2(mod(iD.x,4.),floor(iD.x/4.))+u)/vec2(4.,2.); vL=vec3(dot(uSun,r)*iD.y,dot(uSun,o),dot(uSun,f)); float d=length(q); vA=smoothstep(iP.w*.10,iP.w*.55,d);","vec4 a=texture2D(uA,vU); al=a.a*vA; if(al<.006) discard; vec3 b=texture2D(uB,vU).rgb; vec3 w=vL*vL; float s=w.x*(vL.x>0.?a.r:a.g)+w.y*(vL.y>0.?a.b:b.r)+w.z*(vL.z>0.?b.g:b.b); vec3 d=normalize(vP); float fw=pow(max(dot(d,uSun),0.),6.); c=vec3(1.62,1.46,1.24)*s*(1.+fw*.8*(1.-a.a))+vec3(.30,.38,.52)*(a.b*.75+.25)+vec3(.13,.14,.11)*b.r; c=air(c,vP);",{blend:Pn,vdef:"attribute vec4 iP; attribute vec2 iD; uniform vec3 uSun;",def:"uniform sampler2D uA,uB;",u:{uA:{value:T},uB:{value:H}},end:Qi}));V.frustumCulled=!1,V.renderOrder=2,i.add(V);let $=0,ue=new Zi,Pe=new bt,ae=new as,N={lands:L,h,C:o,skin:D,shade:y,photo2(){let ee=Object.assign(document.createElement("canvas"),{width:720,height:720}),G=ee.getContext("2d"),q=(xe,Ae)=>[(xe- -6200)/10600*720,(Ae-700)/10600*720],oe=k/10600*720;for(let[xe,Ae,He]of[[S,-k,0],[b,0,0]])G.drawImage(xe.image,...q(Ae,He),oe+1,oe+1);G.globalCompositeOperation="saturation",G.fillStyle="#777",G.globalAlpha=.75,G.fillRect(0,0,720,720),G.globalAlpha=.55,G.globalCompositeOperation="soft-light",G.fillStyle="#ffe9b8",G.fillRect(0,0,720,720),G.globalAlpha=.26,G.globalCompositeOperation="screen",G.fillStyle="#e8d6a8",G.fillRect(0,0,720,720),G.globalAlpha=1,G.globalCompositeOperation="source-over";let ne=[[-3700,6190],[-3157,6096],[-2550,6319],[1160,6266],[2172,5461],[2870,4895]].map(xe=>q(...xe));G.strokeStyle="#c3240f",G.lineWidth=9,G.lineCap="round",G.setLineDash([24,17]),G.beginPath(),ne.forEach((xe,Ae)=>Ae?G.lineTo(...xe):G.moveTo(...xe)),G.stroke(),G.setLineDash([]);let he=ne[0],ve=ne[5];G.lineWidth=10,G.beginPath(),G.ellipse(ve[0]+14,ve[1]-12,40,36,.3,.2,6.6),G.stroke(),G.fillStyle="#c3240f";for(let xe=0;xe<4;xe++)G.fillRect(he[0]-26-xe*36,he[1]-15-(xe===0?8:0),30,30+(xe===0?8:0));return{c:ee,a:[he[0]-20,he[1]],b:ve,N:720}},share:1,clouds:V,photo3(){let O=Object.assign(document.createElement("canvas"),{width:720,height:720}),P=O.getContext("2d"),X=-3650,ee=5375,G=2800,q=k/G*720;P.drawImage(S.image,(-k-X)/G*720,-ee/G*720,q,q),P.globalCompositeOperation="soft-light",P.globalAlpha=.5,P.fillStyle="#ffe9b8",P.fillRect(0,0,720,720),P.globalCompositeOperation="source-over",P.globalAlpha=1;let oe=720/2,ne=720/2,he=720/G;P.fillStyle="#b9b2a0",P.fillRect(oe-292*he,ne-172*he,584*he,344*he),P.fillStyle="#4b463d";for(let[ve,xe,Ae,He]of[[-170,48,62,27],[-170,-30,62,27],[-48,48,42,24],[-48,-30,42,24],[50,40,23,24],[42,-42,31,11],[122,62,11,31]])P.fillRect(oe+(ve-Ae)*he,ne+(xe-He)*he,Ae*2*he,He*2*he);for(let[ve,xe,Ae]of[[212,88,28],[212,18,28],[148,-48,13],[184,-48,13],[148,-86,13],[184,-86,13]])P.beginPath(),P.arc(oe+ve*he,ne+xe*he,Ae*he,0,7),P.fill();return P.strokeStyle="#c3240f",P.lineWidth=10,P.beginPath(),P.ellipse(oe,ne,112,84,.1,.2,6.6),P.stroke(),{c:O,a:[oe,ne],b:[oe,ne],N:720}},photo4(){let O=Object.assign(document.createElement("canvas"),{width:720,height:720}),P=O.getContext("2d"),X=P.createLinearGradient(0,0,0,720);X.addColorStop(0,"#7d9a97"),X.addColorStop(1,"#4e6f78"),P.fillStyle=X,P.fillRect(0,0,720,720),P.strokeStyle="rgba(230,240,235,.16)",P.lineWidth=2;for(let oe=0;oe<150;oe++){let ne=Math.random()*720,he=190+Math.random()*530;P.beginPath(),P.moveTo(ne,he),P.quadraticCurveTo(ne+14,he-5,ne+30,he),P.stroke()}let ee=oe=>{P.beginPath(),P.moveTo(0,0),P.lineTo(0,150+oe);for(let ne=0;ne<=720;ne+=24)P.lineTo(ne,150+oe+Math.sin(ne*.013)*26+Math.sin(ne*.041)*7);P.lineTo(720,0),P.closePath()};P.fillStyle="#e2d3a4",ee(20),P.fill(),P.save(),ee(0),P.clip(),P.drawImage(x.image,900,900,1500,460,0,0,720,221),P.restore();let G=[430,600],q=[340,190];P.strokeStyle=P.fillStyle="#c3240f",P.lineWidth=9,P.lineCap="round",P.setLineDash([24,18]),P.beginPath(),P.moveTo(G[0]-8,G[1]-60),P.lineTo(q[0]+8,q[1]+40),P.stroke(),P.setLineDash([]);for(let[oe,ne]of[[0,0],[-60,28],[60,30],[-26,56],[32,62]])P.beginPath(),P.moveTo(G[0]+oe,G[1]+ne-34),P.lineTo(G[0]+oe+11,G[1]+ne-12),P.lineTo(G[0]+oe+9,G[1]+ne+16),P.lineTo(G[0]+oe-9,G[1]+ne+16),P.lineTo(G[0]+oe-11,G[1]+ne-12),P.fill();return P.beginPath(),P.ellipse(q[0],q[1]-8,88,38,0,.2,6.6),P.stroke(),{c:O,a:G,b:q,N:720}},photo(){let ee=Object.assign(document.createElement("canvas"),{width:720,height:720}),G=ee.getContext("2d"),q=(ve,xe)=>[(ve- -11200)/17200*720,(xe- -11600)/17200*720],oe=k/17200*720;for(let[ve,xe,Ae]of[[x,-k,-k],[m,0,-k],[S,-k,0],[b,0,0]])G.drawImage(ve.image,...q(xe,Ae),oe+1,oe+1);G.globalCompositeOperation="saturation",G.fillStyle="#777",G.globalAlpha=.75,G.fillRect(0,0,720,720),G.globalAlpha=.55,G.globalCompositeOperation="soft-light",G.fillStyle="#ffe9b8",G.fillRect(0,0,720,720),G.globalAlpha=.26,G.globalCompositeOperation="screen",G.fillStyle="#e8d6a8",G.fillRect(0,0,720,720),G.globalAlpha=1,G.globalCompositeOperation="source-over";let ne=q(-9200,-9900),he=q(ji.x,ji.z);return G.strokeStyle="#c3240f",G.lineWidth=9,G.lineCap="round",G.setLineDash([26,20]),G.beginPath(),G.moveTo(...ne),G.lineTo(he[0]-40,he[1]-43),G.stroke(),G.setLineDash([]),G.lineWidth=10,G.beginPath(),G.ellipse(he[0],he[1],50,44,.3,.2,6.6),G.stroke(),G.save(),G.translate(ne[0]+30,ne[1]+32),G.rotate(Math.atan2(he[1]-ne[1],he[0]-ne[0])),G.fillStyle="#c3240f",G.fillRect(-9,-48,18,96),G.fillRect(-44,-8,84,16),G.fillRect(-46,-20,13,40),G.restore(),{c:ee,a:ne,b:he,N:720}},inside(Z){let O=0;for(let P of o){let X=Z.x-P.x,ee=Z.z-P.z,G=P.s*.33;if(Math.abs(X)>G||Math.abs(ee)>G)continue;let q=(Z.y-P.y+P.s*.02)*1.35,oe=Math.hypot(X,q,ee)/G;oe<1&&(O=Math.max(O,Math.min(1,(1-oe)*2.6)))}return O},update(Z,O,P){Pe.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),ue.setFromProjectionMatrix(Pe);for(let ee of U)ae.center.copy(ee.box[0]).sub(O),ae.radius=ee.box[1],ee.visible=N.noland?!1:P.isXR?!0:ue.intersectsSphere(ae);if(p.position.set(0,0,0),$-- >0)return;$=6;for(let ee of o)ee.d=(ee.x-O.x)**2+(ee.y-O.y)**2+(ee.z-O.z)**2;o.sort((ee,G)=>G.d-ee.d);let X=0;for(let ee of o)N.share<1&&(ee.id*37+Math.round(ee.s))%100>N.share*100||(B.iP.setXYZW(X,ee.x,ee.y,ee.z,ee.s),B.iD.setXY(X++,ee.id,ee.m));B.g.instanceCount=X,B.iP.needsUpdate=B.iD.needsUpdate=!0}};return N}var _t={loco:{car:!0,name:"\u05D4\u05E7\u05D8\u05E8",len:28.4,span:15,mid:[0,3,-3],hits:[[0,2.9,-4.4,1.6,2,9.3,"body"],[0,2.4,9.3,1.75,2,4.7,"body"]]},box:{car:!0,len:13,span:7,mid:[0,2.7,0],hits:[[0,2.5,0,1.75,2.2,6.1,"body"]]},fuel:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.7,0,1.6,2,6.1,"body"]]},flat:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.5,0,1.9,2,6.1,"body"]]},flak:{car:!0,len:13,span:7,mid:[0,3,0],hits:[[0,2.5,0,1.8,2.2,6.1,"body"]]},jeep:{car:!0,len:5.2,span:3,mid:[0,1.2,0],hits:[[0,1.1,0,1.2,1.2,2.6,"body"]]},truck:{car:!0,len:9.4,span:5,mid:[0,1.9,0],hits:[[0,2,0,1.6,2.1,4.7,"body"]]},half:{car:!0,len:8.2,span:4.5,mid:[0,1.5,0],hits:[[0,1.5,0,1.6,1.6,4.1,"body"]]},scout:{car:!0,len:6.6,span:4,mid:[0,1.5,0],hits:[[0,1.4,0,1.5,1.5,3.3,"body"]]},panz:{car:!0,len:8,span:5,mid:[0,1.6,0],hits:[[0,1.5,0,1.9,1.6,3.9,"body"]]},post:{car:!0,len:4,span:3,mid:[0,1.4,0],hits:[[0,1.5,0,1.6,1.6,2,"body"]]},p51:{props:[[0,-.2,-2.91,1.42]],eye:[0,.52,.7],name:"\u05DE\u05D5\u05E1\u05D8\u05E0\u05D2 P-51",max:190,roll:1.75,turn:.92,hull:100,rockets:6,guns:[[-2.45,-.95,-1.2],[-2.2,-.95,-1.2],[2.2,-.95,-1.2],[2.45,-.95,-1.2]],note:"\u05D4\u05DE\u05D4\u05D9\u05E8 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#16181a"},spit:{props:[[0,2.03,-4.33,1.55]],eye:[0,2.72,.02],name:"\u05E1\u05E4\u05D9\u05D8\u05E4\u05D9\u05D9\u05E8",max:172,roll:2.25,turn:1.12,hull:85,rockets:4,guns:[[-2.1,-.95,-2.2],[2.1,-.95,-2.2],[-3.1,-.9,-1.4],[3.1,-.9,-1.4]],note:"\u05D4\u05D6\u05E8\u05D9\u05D6 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#1a1613"},f6f:{props:[[0,2.43,-3.68,1.98]],eye:[0,3.6,.16],name:"\u05D4\u05DC\u05E7\u05D8 F6F",max:160,roll:1.5,turn:.86,hull:150,rockets:8,guns:[[-2.6,-1.35,-1.4],[-2.3,-1.35,-1.4],[2.3,-1.35,-1.4],[2.6,-1.35,-1.4]],note:"\u05D4\u05D7\u05D6\u05E7 \u05D1\u05D9\u05D5\u05EA\u05E8, 8 \u05E8\u05E7\u05D8\u05D5\u05EA",blade:"#121314"},fw:{props:[[0,.19,-2.55,1.65]],eng:[[0,.2,-2]],span:5.25,len:[-2.6,5],hits:[[0,.35,.9,.75,.85,3.6,"body"],[0,-.1,-.2,5.1,.4,1.1,"wing"]],mid:[0,.2,.5],hp:28},bf:{props:[[0,1.87,-3.47,1.5]],eng:[[0,1.9,-2.6]],span:4.96,len:[-3.8,4.9],hits:[[0,2,.2,.7,.85,4,"body"],[0,1.65,-.7,4.9,.4,1.1,"wing"]],mid:[0,1.9,0],hp:24},he:{props:[[-2.71,-.46,-7.72,1.68],[2.63,-.46,-7.72,1.68]],eng:[[-2.7,-.4,-6],[2.65,-.4,-6]],span:11.3,len:[-8.8,8.2],hits:[[-2.7,-.4,-5.6,.95,.95,2.1,"e0"],[2.65,-.4,-5.6,.95,.95,2.1,"e1"],[0,.5,0,1.05,1.35,8.3,"body"],[-6.2,.1,-3.6,5.2,.5,1.9,"w0"],[6.2,.1,-3.6,5.2,.5,1.9,"w1"]],mid:[0,.2,0],guns:[[0,2.1,-.4],[0,-1.3,0]]},ju:{props:[[-2.69,-.2,-5.98,1.84],[2.69,-.2,-5.98,1.84]],eng:[[-2.7,-.1,-4.6],[2.7,-.1,-4.6]],span:10,len:[-6.7,7.8],hits:[[-2.7,-.15,-4,.95,.95,2.2,"e0"],[2.7,-.15,-4,.95,.95,2.2,"e1"],[0,.3,.5,1,1.2,7.2,"body"],[-5.8,.2,-1.6,4.6,.5,2,"w0"],[5.8,.2,-1.6,4.6,.5,2,"w1"]],mid:[0,.2,0],guns:[[0,1.4,-3],[0,-1,-3]]}},Kt=1.6,ti=1.35,sd={he:1.9,ju:1.9,fw:1.5,bf:1.5};for(let i in sd){let e=_t[i],t=sd[i],n=s=>s.map(r=>r.map(a=>typeof a=="number"?a*t:a));e.size=t,e.eng0=e.eng,e.eng=n(e.eng),e.span*=t,e.len=e.len.map(s=>s*t),e.hits=n(e.hits),e.mid=e.mid.map(s=>s*t),e.guns&&(e.guns=n(e.guns))}for(let i in _t){let e=_t[i],t=["loco","box","fuel","flat","flak"].includes(i)?Kt:e.car?ti:1;t!==1&&(e.len*=t,e.span*=t,e.mid=e.mid.map(n=>n*t),e.hits=e.hits.map(n=>n.map(s=>typeof s=="number"?s*t:s)))}var gl=i=>`vec4 q=texture2D(uA,vU); vec3 t=q.rgb; vec3 n=normalize(gl_FrontFacing?vN:-vN); float g=vM.y, n1=ns(vL*3.1), n2=ns(vL*vec3(21.,21.,7.)); t*=.90+.2*n1; t=mix(t,t*.72,smoothstep(.62,.9,n2)*.5); float soot=vD.y*smoothstep(1.4,.2,abs(vS))*(.55+.45*n1); t=mix(t,vec3(.012),clamp(soot,0.,.93)); float bright=dot(t,vec3(.33)); ${i?"float olive=smoothstep(.25,.5,vD.w+uUp)*smoothstep(.42,.36,abs(vL.x))*step(vL.z,uZ); t=mix(t,vec3(.062,.068,.034)*(.75+.5*n1),olive*.96);":""} float ro=mix(${i?".42,.55":".40,.52"},n2); vec3 f0=vec3(.045)+t*smoothstep(.45,.75,bright)*.25; if(g>.5){ t=vec3(.02,.03,.035); ro=.08; f0=vec3(.16); } c=lit(vP,n,t,ro,f0,vA,1.)+vec3(1.,.8,.5)*vD.z; ${i?"":"c=air(c,vP);"}`;async function rd(i,e){let t=Object.keys(_t).filter(y=>!_t[y].car),n={},s={};await Promise.all(t.map(async y=>{n[y]=await Xn(y+".webp",{size:cn&&y in{p51:1,spit:1,f6f:1}?1024:0}),e()}));let r="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; float part=floor(mat.x*255.+.5); vM=vec2(part,mat.y); vD=dm; vS=uE.y>.5?min(abs(position.x-uE.x),abs(position.x+uE.x))+max(0.,uE.z-position.z)*.2:position.x*1.5;",a="float br=floor(dm.x+.5); bool off=dm.w>.5?abs(part-dm.w)>.5:((part>.5&&part<1.5&&mod(br,2.)>.5)||(part>1.5&&br>1.5)); if(off) gl_Position=vec4(2.,2.,2.,0.);",l={};for(let y of t){let M=_t[y],g=M.eng0,x={uK:{value:{he:.42,ju:.72,fw:.8,bf:.8}[y]||1},uA:{value:n[y]},uE:{value:j(g?.length===2?2.7:0,g?.length===2?1:0,g?.[0][2]||0)}};l[y]=["","_low"].map(b=>{let m=_i(y+b,!0),S=14,C={};for(let D of["r0","r1","r2","dm"])C[D]=new fn(new Float32Array(S*4),4),C[D].setUsage(Hn),m.setAttribute(D,C[D]);m.instanceCount=0;let A=new ut(m,Ot("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",r,gl(!1).replace("t*=.90","t*=uK; t*=.90"),{side:Yt,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm; uniform vec3 uE;",def:"uniform sampler2D uA; uniform float uK;",u:x,vend:a}));return A.frustumCulled=!1,A.renderOrder=-6,i.add(A),{g:m,t:C,m:A,n:0,N:S}})}let u=bi(48,{r0:4,r1:4,r2:4,col:4}),h=new ut(u.g,Ot("varying vec2 vU; varying vec4 vC;","mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position*2.,1.)).xyz; vU=position.xy*2.; vC=col;","float r=length(vU); if(r>1.||r<.07) discard; float a=atan(vU.y,vU.x); float b=.5+.5*cos(a*3.+vC.w); float w=mix(.075,.26,pow(b,3.)*(.5+.5*sin(uT*2.1+vC.w))); w*=smoothstep(1.,.96,r)*(.55+.45*smoothstep(.95,.2,r)); vec3 v=normalize(vP); c=mix(vC.rgb,vec3(.85,.62,.06),smoothstep(.90,.92,r)); c=c*(vec3(.5,.6,.75)+SC*.5)+SC*.35*pow(abs(sin(a+uT*.7)),40.)*.35; al=w; c=air(c,vP);",{blend:wn,side:Yt,vdef:"attribute vec4 r0,r1,r2,col;"}));h.frustumCulled=!1,h.renderOrder=4,i.add(h);let p=0,c=new bt,o=j(1,1,1),_=j(),f=new bt,E=(y,M,g)=>{let x=g.elements;y.r0.setXYZW(M,x[0],x[4],x[8],x[12]),y.r1.setXYZW(M,x[1],x[5],x[9],x[13]),y.r2.setXYZW(M,x[2],x[6],x[10],x[14])},v=new kt("#1a1a1a"),d={};for(let y of["p51","spit","f6f"]){let M=new ut(_i(y+"_own"),Ot("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=vec4(0.,uSoot*smoothstep(1.2,-2.5,position.z),0.,nor.y); vS=position.x*.8;",gl(!0),{vdef:"attribute vec4 nor,mat; uniform float uSoot;",def:"uniform sampler2D uA; uniform float uUp,uZ;",u:{uA:{value:n[y]},uSoot:{value:0},uUp:{value:0},uZ:{value:y==="p51"?0:-99}}}));M.frustumCulled=!1,M.visible=!1,M.matrixAutoUpdate=!1,M.renderOrder=-19,i.add(M),d[y]=M}return{own:d,map:n,photos(y){let M={},b=new Un(640,380,{samples:4}),m=new vi,S=new Ln(17,640/380,1,200),C=new Uint8Array(640*380*4),A=new kt,D=y.getClearAlpha();y.getClearColor(A);let L=j(),F=new At().setFromEuler(new Rn(.85,-2.45,.12,"YXZ")),k=ui.uO.value.clone();ui.uO.value.set(0,0,0);for(let W of["p51","spit","f6f"]){let U=j(..._t[W].props[0].slice(0,2),.8).applyQuaternion(F);this.begin(),this.put(W,j(0,0,W==="f6f"?-29:-26).sub(U),F,L,{fine:!0}),this.end();let T=[l[W][0].m,h];for(let $ of T)m.add($);y.setRenderTarget(b),y.setClearColor(0,0),y.clear(),y.render(m,S),y.readRenderTargetPixels(b,0,0,640,380,C);for(let $ of T)i.add($);let H=Object.assign(document.createElement("canvas"),{width:640,height:380}),B=H.getContext("2d"),V=B.createImageData(640,380);for(let $=0;$<380;$++)V.data.set(C.subarray((379-$)*640*4,(380-$)*640*4),$*640*4);for(let $=0;$<V.data.length;$++)$%4<3&&(V.data[$]=255*(V.data[$]/255)**.72);B.putImageData(V,0,0),M[W]=H}return y.setRenderTarget(null),y.setClearColor(A,D),ui.uO.value.copy(k),b.dispose(),M},begin(){for(let y in l)for(let M of l[y])M.n=0;p=0},put(y,M,g,x,b={}){_.copy(M).sub(x);let m=_t[y].size||1,S=_.length()/m,C=l[y][S<(cn?260:480)||b.fine?0:1];C.n>=C.N||(c.compose(_,g,o.setScalar(m)),E(C.t,C.n,c),C.t.dm.setXYZW(C.n++,b.broken||0,b.soot||0,b.flash||0,b.only||0),b.only||_t[y].props.forEach((A,D)=>{b.dead?.[D]||p>=48||(f.makeScale(A[3],A[3],A[3]).setPosition(A[0],A[1],A[2]).premultiply(c),E(u,p,f),u.col.setXYZW(p++,.03,.03,.03,(M.x*.01+D*2)%6))}))},spin(y,M){let g=_t[y].props[0];f.makeScale(g[3],g[3],g[3]).setPosition(g[0],g[1],g[2]-.02).premultiply(M),p<48&&(E(u,p,f),u.col.setXYZW(p++,.02,.02,.02,1))},end(){for(let y in l)for(let M of l[y]){M.g.instanceCount=M.n,M.m.visible=M.n>0;for(let g in M.t)M.t[g].needsUpdate=!0}u.g.instanceCount=p;for(let y of["r0","r1","r2","col"])u[y].needsUpdate=!0}}}var ms=(i,e,t="")=>i.font=`${t} ${e}px Secular, sans-serif`,Cv=()=>{let i=document.createElement("canvas");i.width=i.height=2048;let e=i.getContext("2d"),t=512;e.fillStyle="#0b0c0d",e.fillRect(0,0,2048,2048),e.textAlign="center",e.textBaseline="middle";let n="#dfe6c4",s=(a,l)=>{let u=a%4*t+t/2,h=Math.floor(a/4)*t+t/2;e.save(),e.translate(u,h);let p=e.createRadialGradient(0,-60,30,0,0,260);p.addColorStop(0,"#1b1d1f"),p.addColorStop(1,"#0a0b0c"),e.fillStyle=p,e.beginPath(),e.arc(0,0,254,0,7),e.fill();let{a0:c=-135,a1:o=135,n:_=10,sub:f=5,from:E=0,by:v=1,size:d=52,bands:y=[],name:M="",unit:g=""}=l;for(let[x,b,m]of y){e.strokeStyle=m,e.lineWidth=14,e.beginPath();let S=C=>(c+(o-c)*C-90)*Math.PI/180;e.arc(0,0,238,S(x),S(b)),e.stroke()}e.strokeStyle=n;for(let x=0;x<=_*f&&!(l.full&&x===_*f);x++){let b=(c+(o-c)*x/(_*f))*Math.PI/180,m=x%f===0;e.lineWidth=m?9:4,e.beginPath(),e.moveTo(Math.sin(b)*244,-Math.cos(b)*244),e.lineTo(Math.sin(b)*(m?204:222),-Math.cos(b)*(m?204:222)),e.stroke(),m&&!(l.skip&&x/f%2)&&(e.fillStyle=n,ms(e,d),e.fillText(String(Math.round((E+v*x/f)*10)/10),Math.sin(b)*160,-Math.cos(b)*160+4))}e.fillStyle="#b8bda5",ms(e,32),e.fillText(M,0,l.ny??78),ms(e,25),e.fillText(g,0,(l.ny??78)+36),l.more?.(),e.restore()};s(0,{a0:-150,a1:150,n:8,from:0,by:100,size:46,name:"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",unit:"\u05E7\u05DE\u05F4\u05E9",bands:[[.75,1,"#a5281c"],[.2,.6,"#3f7d46"]]}),s(1,{a0:0,a1:360,n:10,sub:5,full:1,name:"\u05D2\u05D5\u05D1\u05D4",unit:"\xD7100 \u05DE\u05F3",ny:66}),s(3,{a0:-170,a1:170,n:8,sub:4,from:-40,by:10,size:40,name:"\u05D8\u05D9\u05E4\u05D5\u05E1",unit:"\u05DE\u05F3 \u05DC\u05E9\u05E0\u05D9\u05D9\u05D4",ny:56}),s(4,{a0:-40,a1:40,n:2,sub:2,from:0,by:0,size:1,name:"",more(){e.fillStyle="#d9dcc8",e.strokeStyle="#d9dcc8",e.lineWidth=6,e.strokeRect(-120,96,240,50),ms(e,40),e.fillText("L",-170,-60),e.fillText("R",170,-60),ms(e,28),e.fillText("\u05E4\u05E0\u05D9\u05D9\u05D4",0,30)}}),s(6,{n:6,from:10,by:10,name:"\u05DC\u05D7\u05E5",unit:"\u05D0\u05D9\u05E0\u05E5\u05F3",bands:[[.55,.8,"#3f7d46"],[.9,1,"#a5281c"]]}),s(7,{n:5,from:0,by:10,name:"\u05E1\u05DC\u05F4\u05D3",unit:"\xD7100",bands:[[.4,.6,"#3f7d46"]]}),s(8,{n:4,from:0,by:40,size:62,name:"\u05DE\u05D9\u05DD",unit:"\xB0C",bands:[[.6,.78,"#3f7d46"],[.85,1,"#a5281c"]]}),s(9,{n:4,from:0,by:25,size:62,name:"\u05E9\u05DE\u05DF",unit:"",bands:[[.5,.8,"#3f7d46"]]}),s(10,{n:4,sub:2,from:0,by:25,size:62,name:"\u05D3\u05DC\u05E7",unit:"%"}),s(11,{a0:0,a1:360,n:12,full:1,skip:1,size:58,name:"",unit:""});{e.save(),e.translate(t*1.5,t*1.5),e.fillStyle="#101214",e.beginPath(),e.arc(0,0,254,0,7),e.fill(),e.strokeStyle=e.fillStyle=n;for(let a=0;a<72;a++){let l=a*5*Math.PI/180;e.save(),e.rotate(l),e.lineWidth=a%2?4:7,e.beginPath(),e.moveTo(0,-244),e.lineTo(0,a%2?-226:-212),e.stroke(),a%6===0&&(ms(e,a%18?46:66),e.fillText(["N","3","6","E","12","15","S","21","24","W","30","33"][a/6],0,-172)),e.restore()}e.restore()}["GUNS","SIGHT","PITOT","FUEL","LIGHTS","RADIO","PUMP","ROCKETS"].forEach((a,l)=>{e.fillStyle="#111",e.fillRect(1024+l%4*256,1536+Math.floor(l/4)*64,256,64),e.fillStyle="#d6d2bd",ms(e,44),e.fillText(a,1152+l%4*256,1570+Math.floor(l/4)*64)}),["THROTTLE","ELECTRIC"].forEach((a,l)=>{let u=1024+l*512;e.fillStyle="#16171a",e.fillRect(u,1664,512,128),e.strokeStyle="#8d897d",e.lineWidth=5,e.strokeRect(u+12,1676,488,104),e.fillStyle="#d6d2bd",ms(e,62),e.fillText(a,u+256,1732)});let r=new Di(i);return r.flipY=!1,r.colorSpace=bn,r.anisotropy=8,r},br=(i,e,t,n={})=>{let s=Object.assign(document.createElement("canvas"),{width:t,height:Math.round(t*e/i)}),r=s.getContext("2d"),a=new Di(s);a.colorSpace=bn,a.anisotropy=8;let l=new ut(new Mn(i,e),new yn({transparent:!0,depthTest:n.test??!1,depthWrite:!1,uniforms:{t:{value:a},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float a; varying vec2 u; void main(){ vec4 c=texture2D(t,u); c.rgb=mix(c.rgb*12.92,1.055*pow(c.rgb,vec3(.41667))-.055,step(.0031308,c.rgb)); gl_FragColor=vec4(c.rgb,c.a*a); }"})),u="";return l.draw=(h,p)=>{h=String(h),h!==u&&(u=h,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,s.width,s.height),r.direction="rtl",r.textAlign="center",r.textBaseline="middle",p(r,s.width,s.height),a.needsUpdate=!0)},l.cv=s,l},vl={p51:{in:"#5d6a3c",out:"#aeb2ae"},spit:{in:"#6d7f68",out:"#54452f"},f6f:{in:"#4d5b3a",out:"#22344a"}};async function ad(i,e){let t=new An;t.matrixAutoUpdate=!1,i.add(t);let n=Cv(),s=cn?1024:2048,r=new Un(s,s,{depthBuffer:!0,format:ta,type:Gn});r.depthTexture=new xi(s,s,Qn),r.depthTexture.compareFunction=la,r.depthTexture.magFilter=r.depthTexture.minFilter=Dn;let a={uM:{value:new bt},uSh:{value:r.depthTexture},uShM:{value:new bt},uF:{value:n},uN:{value:Array.from({length:12},()=>new Ft)},uAtt:{value:new Ft},uIn:{value:new kt(vl.p51.in)},uOut:{value:new kt(vl.p51.out)},uFlash:{value:0},uWarn:{value:new Ft}},l="varying vec3 vN,vL; varying vec2 vU; varying vec4 vM; varying float vA;",u="vec4 l=modelMatrix*vec4(position,1.); vL=l.xyz; vP=(uM*l).xyz; vN=mat3(uM)*mat3(modelMatrix)*nor.xyz; vU=uv; vM=mat; vA=nor.w;",h=`vec3 n=normalize(gl_FrontFacing?vN:-vN); float k=floor(vM.a*255.+.5); vec3 t=vM.rgb*vM.rgb; float ro=.6; vec3 f0=vec3(.035); float g1=ns(vL*17.), g2=ns(vL*90.), g3=${cn?"fract(sin(dot(floor(vL.xy*420.),vec2(12.9,78.2)))*43758.5)*.4+.3":"ns(vL*420.)"};
    if(k==5.) { t=uIn*(.86+.24*g1); ro=.62; } if(k==7.) { t=uOut*(.8+.24*g1); ro=.5; }
    if(k==0.||k==5.||k==7.){ float w=smoothstep(.70,.86,g2*.55+g1*.5)*.75; t=mix(t,vec3(.34,.34,.32),w); ro=mix(ro,.36,w); f0=mix(f0,vec3(.4),w); t*=.93+.12*g3; }
    if(k==1.){ ${cn?"n=normalize(n+(vec3(g2,g3,g1)-.5)*.2);":"n=normalize(n+(vec3(ns(vL*900.),ns(vL*900.+7.),ns(vL*900.+13.))-.5)*.35);"} t*=.85+.4*g2; ro=.55; f0=vec3(.04); } if(k==2.){ f0=t*.85; t*=.25; ro=.30+.2*g2; } if(k==3.){ t*=.7+.55*g1*g2+.2*g3; ro=.5+.2*g1; }
    vec3 em=vec3(0.); if(k==6.){ float on=vM.r>vM.g?uWarn.x:uWarn.y; em=t*on*4.; ro=.15; }
    vec4 q=uShM*vec4(vL,1.); vec3 s=q.xyz*.5+.5; float nl=dot(n,uSun), sh=1.; if(s.x>.001&&s.x<.999&&s.y>.001&&s.y<.999&&s.z<1.){ float b=.0016+.0022*(1.-clamp(nl,0.,1.)), e=${(1.1/(cn?1024:2048)).toFixed(6)}; sh=(texture(uSh,vec3(s.xy+vec2(-e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(-e,e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,e),s.z-b)))*.25; }
    if(k==4.){ vec2 u2=vU; vec2 cell=floor(vU*4.); float id=cell.y*4.+cell.x; vec2 p=(fract(vU*4.)*2.-1.)*vec2(1.,-1.); float r=length(p); vec3 lum=vec3(.86,.88,.72);
      if(cell.y<2.5){ if(id==5.){ float a=-uN[5].x, cs=cos(a), sn=sin(a); vec2 w=mat2(cs,sn,-sn,cs)*p; u2=(cell+(w*vec2(1.,-1.)*.5+.5))*.25; } t=textureGrad(uF,u2,dFdx(vU),dFdy(vU)).rgb;
        if(id==2.){ float cs=cos(uAtt.y), sn=sin(uAtt.y); vec2 w=mat2(cs,-sn,sn,cs)*p; float y=w.y+uAtt.x*.95; float aa=fwidth(y); t=mix(vec3(.13,.075,.035),vec3(.10,.24,.42),smoothstep(-aa,aa,y)); t=mix(t,lum,smoothstep(.016+aa,.016,abs(y))); for(int i=-2;i<3;i++) if(i!=0) t=mix(t,lum,smoothstep(.01+aa,.01,abs(y-float(i)*.22))*step(abs(w.x),.24)); t=mix(t,vec3(1.,.72,.1),smoothstep(.03,.02,abs(p.y))*step(.12,abs(p.x))*step(abs(p.x),.55)); t=mix(t,vec3(1.,.72,.1),smoothstep(.055,.045,r)); t*=smoothstep(1.,.93,r); }
        else { vec2 N; for(int i=0;i<12;i++) if(float(i)==id) N=uN[i]; float aa=fwidth(p.x)*1.2; if(id==5.){ t=mix(t,vec3(1.,.72,.1),smoothstep(.03+aa,.03,abs(p.x))*step(.35,p.y)); } else { vec2 d=vec2(sin(N.x),cos(N.x)); float al2=dot(p,d), w=abs(dot(p,vec2(d.y,-d.x))); float wd=mix(.055,.014,clamp(al2/.86,0.,1.)); if(id==1.||id==11.){ vec2 e=vec2(sin(N.y),cos(N.y)); float a2=dot(p,e), w2=abs(dot(p,vec2(e.y,-e.x))); t=mix(t,lum,smoothstep(.07+aa,.07,w2)*step(0.,a2)*step(a2,.5)); } float nd=smoothstep(wd+aa,wd,w)*step(-.2,al2)*step(al2,.88); t*=1.-.5*smoothstep(wd*2.+.05,wd,abs(dot(p-vec2(.03,-.04),vec2(d.y,-d.x))))*step(-.2,al2)*step(al2,.88); t=mix(t,lum,nd); t=mix(t,vec3(.02),smoothstep(.095+aa,.095,r)); if(id==4.){ vec2 bq=p-vec2(N.y,-.47+N.y*N.y*.3); t=mix(t,vec3(.03),smoothstep(.09,.08,length(bq))); t+=.3*smoothstep(.04,.0,length(bq-vec2(-.02,.03))); } } }
        em=t*.10; ro=.06; f0=vec3(.05); t*=.8; } else { t=texture2D(uF,vU).rgb; ro=.5; } }
    c=lit(vP,n,t,ro,f0*(k==4.?1.:vA*vA),vA*.72,sh*smoothstep(-.02,.12,nl))+em+t*vec3(1.,.62,.25)*uFlash*smoothstep(.2,-.9,vL.z)*max(0.,n.y*.5+.6)*1.6; c=mix(c,vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.08,1.,.86),smoothstep(-.34,-.75,vL.y)*(k==5.?.25:.8));`,p=Ot(l,u,h,{side:Yt,prec:`precision highp sampler2DShadow; uniform sampler2DShadow uSh;
`,vdef:"attribute vec4 nor,mat; uniform mat4 uM;",def:"uniform sampler2D uF; uniform mat4 uShM; uniform vec2 uN[12]; uniform vec2 uAtt,uWarn; uniform vec3 uIn,uOut; uniform float uFlash;",u:a}),c=T=>{let H=new ut(_i(T),p);return H.frustumCulled=!1,H.visible=!0,H.renderOrder=-20,i.add(H),H},o=c("cab"),_={p51:c("cab_p51"),spit:c("cab_spit"),f6f:c("cab_f6f")},f={a:c("cab_stick"),b:c("cab_spade")},E=c("cab_lever");E.position.set(-.327,-.56,-.36);for(let T in f)f[T].position.set(0,-.93,-.3);let v=new yn({side:Yt,uniforms:{m:a.uShM},vertexShader:"uniform mat4 m; void main(){ gl_Position=m*modelMatrix*vec4(position,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),d=new vi,y=[o,_.p51,_.spit,_.f6f,f.a,f.b,E].map(T=>{let H=new ut(T.geometry,v);return H.frustumCulled=!1,H.matrixAutoUpdate=!1,d.add(H),[T,H]}),M=new pr(-1.05,1.05,1.05,-1.05,.1,4),g=j(),x=new At,b=new Ls,m=new Xt;{let T=[-.13,-.262,-1.06],H=[.13,-.262,-1.06],B=[.13,.165,-.66],V=[-.13,.165,-.66],$=[-.372,-.36,-.5],ue=[.372,-.36,-.5],Pe=[-.2,.2,-.5],ae=[.2,.2,-.5],N=[[T,H,B],[T,B,V],[$,T,V],[$,V,Pe],[H,ue,ae],[H,ae,B]];m.setAttribute("position",new gt(N.flat(2),3)),m.computeVertexNormals()}let S=Array.from({length:6},()=>new rn(0,0,0,0)),C=new ut(m,Ot("varying vec3 vN,vL;","vL=position; vP=(uM*vec4(position,1.)).xyz; vN=mat3(uM)*normal;","vec3 v=normalize(vP), n=normalize(vN); if(dot(n,v)>0.) n=-n; float s=max(dot(v,uSun),0.); float f=.02+.4*pow(1.-abs(dot(n,v)),4.); float scr=smoothstep(.80,.98,ns(vL*vec3(240.,14.,14.)))*pow(s,3.)*.5+pow(s,24.)*.10*(.6+.8*ns(vL*60.)); c=sky(reflect(v,n))*f+SC*scr*.5; al=f*.5+scr*.10; for(int i=0;i<6;i++){ vec4 h=uH[i]; if(h.w<.5) continue; vec2 q=(vL-h.xyz).xy*vec2(1.,1.35); float r=length(q), a=atan(q.y,q.x); float ray=pow(abs(sin(a*4.5+h.w*7.+sin(r*90.+h.w)*.10)),26.)*smoothstep(.075,.01,r)+pow(abs(sin(a*7.+h.w*3.)),40.)*smoothstep(.045,.01,r); float ring=smoothstep(.0016,.0,abs(r-.020-.004*sin(a*5.+h.w)))*.7; float hole=smoothstep(.0085,.0065,r), rim=smoothstep(.016,.008,r); float k=clamp(ray*.5+ring+rim*.8,0.,1.); c=mix(c,vec3(.75,.85,.95)*(.5+s),k); al=max(al,k*.75); c=mix(c,vec3(.02),hole); al=mix(al,.35,hole); }",{side:Yt,blend:Pn,vdef:"uniform mat4 uM;",def:"uniform vec4 uH[6];",u:{uM:a.uM,uH:{value:S}},end:Qi}));C.frustumCulled=!1,C.renderOrder=8,i.add(C);let A=0,D={uM:a.uM,uI:{value:new bt},uOn:{value:1},uHit:{value:0}},L=new ut(new Mn(.118,.135),Ot("varying vec3 vL; varying vec2 vU;","vL=(modelMatrix*vec4(position,1.)).xyz; vP=(uM*vec4(vL,1.)).xyz; vU=uv;","vec3 e=(uI*vec4(cameraPosition,1.)).xyz, d=normalize(vL-e); vec2 q=d.xy/-d.z; float r=length(q), w=fwidth(q.x)*.9+.0004; float a=atan(q.y,q.x); float k=smoothstep(w,0.,abs(r-.052))*step(.18,abs(sin(a*2.)))+smoothstep(w*1.9+.0008,w*.6,r)+smoothstep(w,0.,abs(q.y))*step(.058,abs(q.x))*step(abs(q.x),.074)+smoothstep(w,0.,abs(q.x))*step(-.074,q.y)*step(q.y,-.058); vec3 am=mix(vec3(3.4,1.35,.18),vec3(4.,.25,.1),uHit); vec2 b=abs(vU-.5)*2.; float edge=smoothstep(.93,1.,max(b.x,b.y)); c=am*k*1.5+am*exp(-r*r*520.)*.03+vec3(.5,.6,.62)*edge*.5+sky(vec3(d.x,abs(d.y),d.z))*.03; al=clamp(k,0.,1.)*.5+edge*.35+.05;",{side:Yt,blend:Pn,vdef:"uniform mat4 uM;",def:"uniform mat4 uI; uniform float uHit;",u:D,end:Qi}));L.position.set(0,-.083,-.655),L.rotation.x=-.6,L.frustumCulled=!1,L.renderOrder=9,i.add(L);let F=[-1,1].map(T=>{let H=br(.152,.068,640,{test:!0});return H.position.set(T*.205,-.2025,-.6495),H.rotation.set(-.12,-T*.22,0,"YXZ"),H.renderOrder=3,t.add(H),H}),k="p51",W=new bt,U={u:a,cab:o,fr:_,stick:f,lever:E,words:F,glass:C,sight:D,G:t,get kind(){return k},dress(T){k=T;for(let H in _)_[H].visible=H===T;f.a.visible=T!=="spit",f.b.visible=T==="spit",a.uIn.value.set(vl[T].in),a.uOut.value.set(vl[T].out)},hole(){let T=S[A++%6],H=Math.random(),B=(Math.random()-.5)*.22;T.set(B,lt(-.24,.14,H),lt(-1.06,-.66,H),1+Math.random()*5)},whole(){for(let T of S)T.w=0;A=0},pose(T,H,B,V,$){a.uM.value.copy(T),D.uI.value.copy(T).invert(),t.matrix.copy(T),t.matrixWorldNeedsUpdate=!0;for(let ue in f)f[ue].rotation.set(V*.3,0,-B*.32);E.rotation.x=lt(.55,-.6,$)},shade(T){x.copy(T).invert(),g.copy(Ji).applyQuaternion(x),M.position.copy(g).multiplyScalar(2).add(j(0,-.35,-.25)),M.up.set(Math.abs(g.y)>.9?1:0,Math.abs(g.y)>.9?0:1,0),M.lookAt(0,-.35,-.25),M.updateMatrixWorld(!0),a.uShM.value.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse);for(let[V,$]of y)$.visible=V.visible,V.updateMatrixWorld(),$.matrix.copy(V.matrixWorld),$.matrixWorldNeedsUpdate=!0;let H=e.getRenderTarget(),B=e.xr.enabled;e.xr.enabled=!1,e.setRenderTarget(r),e.clear(),e.render(d,b),e.setRenderTarget(H),e.xr.enabled=B}};return U.dress("p51"),U}async function od(i){let e=await Xn("boom.webp",{srgb:!1,aniso:2}),t=cn||un,n=160,s=bi(n,{a0:3,a1:3,tc:4}),r=new ut(s.g,Ot("varying vec2 vU; varying vec4 vC;","vec3 a=a0-uO,b=a1-uO, m=mix(a,b,position.y+.5), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=tc.w*(.020+length(m)*.0013); vP=m+s*position.x*w*2.+d*(position.y*w*.5); vU=position.xy*2.; vC=tc;","float x=abs(vU.x), y=vU.y*.5+.5; float core=smoothstep(.34,.06,x), glow=exp(-x*x*5.)*.35; float k=(core+glow)*smoothstep(0.,.35,y)*smoothstep(1.,.93,y)*smoothstep(5.,40.,length(vP)); c=mix(vC.rgb,vec3(1.,.95,.8),core*.65)*k*5.; al=k*.35;",{blend:Pn,vdef:"attribute vec3 a0,a1; attribute vec4 tc;",end:Qi.replace("gl_FragColor.a","1.")}));r.frustumCulled=!1,r.renderOrder=7,i.add(r);let a=t?210:420,l=bi(a,{iP:4,iD:4,iC:4}),u=new ut(l.g,Ot("varying vec2 vU; varying vec4 vD,vC; varying vec3 vL;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,.001),f)), o=cross(f,r); float cs=cos(iD.y),sn=sin(iD.y); vec2 p=mat2(cs,sn,-sn,cs)*position.xy; vP=q+(r*p.x+o*p.y)*iP.w; vU=position.xy*2.; vD=iD; vC=iC; vL=vec3(dot(uSun,r*cs+o*sn),dot(uSun,-r*sn+o*cs),dot(uSun,f));",`float l=length(vU); if(l>1.4||(vD.w<1.5&&l>1.)) discard;
    if(vD.w>2.5){ float g=max(0.,exp(-l*l*4.5)-.011); float k=pow(g,7.); c=(vC.rgb*g*g*1.1+mix(vC.rgb,vec3(1.,.95,.8),.6)*k*7.)*vD.z; al=0.; } else if(vD.w>1.5){ float f=clamp(vD.x,0.,.999)*63., i=floor(f); vec2 u=vec2(vU.x,-vU.y)*.49+.5; vec4 a=texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+u)*.125), b=texture2D(uB,(vec2(mod(i+1.,8.),floor((i+1.)/8.+.001))+u)*.125), t=mix(a,b,f-i); if(t.a<.01) discard; float g=t.g; c=mix(vec3(.05,.042,.036),vec3(.16,.15,.14),smoothstep(.2,.9,vD.x))*(SC*pow(t.r,1.35)*.62+vec3(.36,.47,.66)*t.b*.8)+vec3(pow(g,1.5)*11.,pow(g,2.1)*6.4,pow(g,3.8)*3.); al=t.a*vD.z; c=air(c,vP); }
    else { float n=ns(vec3(vU*1.9+vD.y*7.,vD.x*2.+vD.y))*.62+ns(vec3(vU*4.7+vD.y*3.,vD.x*3.))*.38; if(vD.w>.5){ float y=l; al=smoothstep(.12,.8,(1.-l)*1.1+(n-.5)*1.5)*vD.z; vec3 h=mix(vec3(3.2,.42,.04),vec3(9.,4.6,1.3),smoothstep(.35,.95,al*(1.2-vD.x*.8))); c=h*al; al*=.55; c/=max(al,.01); }
      else { al=smoothstep(.10,.78,(1.-l)*1.15+(n-.5)*1.05)*vD.z; if(al<.008) discard; vec3 nn=normalize(vec3(vU*1.1+(n-.5)*1.3,sqrt(max(0.,1.-l*l))+.25)); float d=clamp(dot(nn,vL)*.6+.45,0.,1.); c=vC.rgb*(SC*d*.55+vec3(.36,.47,.66)*.8)+vec3(1.4,.4,.08)*vC.a*smoothstep(.45,.0,l)*n; } c=air(c,vP); }`,{blend:Pn,vdef:"attribute vec4 iP,iD,iC; uniform vec3 uSun;",def:"uniform sampler2D uB;",u:{uB:{value:e}},end:"gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(1.))*(vD.w>2.5?1.:gl_FragColor.a);"}));u.frustumCulled=!1,u.renderOrder=6,i.add(u);let h=[],p=t?70:140,c=new Fn,o=new Ni(1,.06,.6).toNonIndexed();c.setAttribute("position",o.attributes.position),c.setAttribute("nor",o.attributes.normal);let _={};for(let O of["r0","r1","r2"])_[O]=new fn(new Float32Array(p*4),4),_[O].setUsage(Hn),c.setAttribute(O,_[O]);c.instanceCount=0;let f=new ut(c,Ot("varying vec3 vN;","vec4 q=vec4(position,1.); vP=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); vN=vec3(dot(r0.xyz,nor),dot(r1.xyz,nor),dot(r2.xyz,nor));","c=air(lit(vP,normalize(vN),vec3(.07,.075,.07),.4,vec3(.25),1.,1.),vP);",{vdef:"attribute vec3 nor; attribute vec4 r0,r1,r2;"}));f.frustumCulled=!1,i.add(f);let E=Array.from({length:p},()=>({t:0,p:j(),v:j(),q:new At,a:j(),w:0,s:1,hot:0})),v=0,d=t?12:22,y=t?40:64,M=new Xt,g=new sn(new Float32Array(d*y*2*3),3),x=new sn(new Float32Array(d*y*2*3),3),b=new sn(new Float32Array(d*y*2*4),4),m=new sn(new Float32Array(d*y*2*3),3),S=[];for(let O=0;O<d;O++)for(let P=0;P+1<y;P++){let X=(O*y+P)*2;S.push(X,X+1,X+2,X+2,X+1,X+3)}for(let[O,P]of[["position",g],["dir",x],["rd",b],["rc",m]])P.setUsage(Hn),M.setAttribute(O,P);M.setIndex(S);let C=new ut(M,Ot("varying vec4 vD; varying vec3 vC;","vec3 q=position-uO; vec3 s=cross(normalize(dir),-normalize(q)); s/=max(length(s),.12); vP=q+s*rd.x*rd.y; vD=rd; vC=rc;","float n=ns(vec3(vD.x*1.6,vD.w*.09,1.))*.6+ns(vec3(vD.x*3.7,vD.w*.23,5.))*.4; float e=1.-abs(vD.x); al=smoothstep(.02,.75,e+(n-.5)*.95)*vD.z*smoothstep(5.,45.,length(vP)); if(al<.006) discard; float d=clamp(.55-vD.x*.0+(n-.5)*.7,0.,1.); c=vC*(SC*d*.6+vec3(.36,.47,.66)*.75); c=air(c,vP);",{side:Yt,blend:Pn,vdef:"attribute vec3 dir,rc; attribute vec4 rd;",end:Qi}));C.frustumCulled=!1,C.renderOrder=5,i.add(C);let A=Array.from({length:d},()=>({on:!1,k:[],used:!1,age:0})),D=t?34:60,L=bi(D,{iS:4}),F={uV:{value:j()},uK:{value:0}},k=new ut(L.g,Ot("varying vec2 vU; varying float vA;","vec3 o=mod(iS.xyz*90.-uO,90.)-45.; vec3 d=normalize(uV+vec3(0.,0.,.001)); float L=length(uV)*.028; vec3 s=normalize(cross(d,-normalize(o+d*.01))); vP=o+d*(position.y*L)+s*position.x*(.010+.0011*length(o)); vU=position.xy*2.; float r=length(o); vA=smoothstep(4.,11.,r)*smoothstep(44.,26.,r)*iS.w*uK;","al=vA*(1.-vU.x*vU.x)*(1.-abs(vU.y)); if(al<.004) discard; c=vec3(.95,.97,1.);",{blend:wn,vdef:"attribute vec4 iS; uniform vec3 uV; uniform float uK;",u:F}));for(let O=0;O<D;O++)L.iS.setXYZW(O,Math.random(),Math.random(),Math.random(),ie(.15,.5));L.g.instanceCount=D,k.frustumCulled=!1,k.renderOrder=4,i.add(k);let W=[];{let O=[],P=[],X=[],ee=(ve,xe,Ae,He,We)=>{let Qe=j().crossVectors(j().subVectors(xe,ve),j().subVectors(Ae,ve)).normalize();for(let je of[ve,xe,Ae])O.push(je.x,je.y,je.z),P.push(Qe.x,Qe.y,Qe.z),X.push(...He)},q=(ve,xe)=>{let Ae=ve/18*6.2832,He=Math.sin(xe*1.5)*3.7*(1-.05*Math.abs(Math.sin(Ae*18/2))*xe),We=Math.cos(xe*1.5)*2.7+5.4;return j(Math.cos(Ae)*He,We,Math.sin(Ae)*He)};for(let ve=0;ve<18;ve++)for(let xe=0;xe<5;xe++){let Ae=ve%3?[.78,.76,.68]:[.66,.64,.56],He=q(ve,xe/5+.02),We=q(ve+1,xe/5+.02),Qe=q(ve,(xe+1)/5),je=q(ve+1,(xe+1)/5);ee(He,We,Qe,Ae),ee(We,je,Qe,Ae)}for(let ve=0;ve<18;ve+=2){let xe=q(ve,1),Ae=j(-xe.z,0,xe.x).normalize().multiplyScalar(.018);ee(xe.clone().add(Ae),xe.clone().sub(Ae),j(ve<18/2?.16:-.16,.55,0),[.6,.58,.5])}let oe=[[.21,.62,.15,0,0,0,.1],[.13,.15,.13,0,.44,0,0],[.08,.5,.09,-.12,-.52,.02,.12],[.08,.5,.09,.12,-.52,.05,-.1],[.07,.46,.07,-.23,.34,0,.35],[.07,.46,.07,.23,.34,0,-.35]];for(let[ve,xe,Ae,He,We,Qe,je]of oe){let mt=new Xr(ve*.8,xe,3,8).rotateZ(je).translate(He,We,Qe).toNonIndexed(),te=mt.attributes.position;for(let zt=0;zt<te.count;zt+=3)ee(...[0,1,2].map(pt=>j(te.getX(zt+pt),te.getY(zt+pt),te.getZ(zt+pt))),We>.4&&ve>.1?[.12,.08,.05]:[.13,.13,.11])}let ne=new Xt;ne.setAttribute("position",new gt(O,3)),ne.setAttribute("nor",new gt(P,3)),ne.setAttribute("col",new gt(X,3));let he=Ot("varying vec3 vN,vC;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor; vC=col;","vec3 n=normalize(gl_FrontFacing?vN:-vN); c=lit(vP,n,vC,.8,vec3(.03),1.,1.); c+=vC*SC*max(0.,-dot(n,uSun))*.28; c=air(c,vP);",{side:Yt,vdef:"attribute vec3 nor,col;"});for(let ve=0;ve<8;ve++){let xe=new ut(ne,he);xe.visible=!1,xe.frustumCulled=!1,i.add(xe),W.push({o:xe,t:0,p:j(),v:j(),s:0})}}let U=20,T=bi(U,{a0:3,a1:3}),H=new ut(T.g,Ot("varying vec2 vU; varying float vD;","float t=pow(position.y+.5,1.8); vec3 a=a0-uO,b=a1-uO, m=mix(a,b,t), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=mix(1.6,17.,sqrt(t)); vP=m+s*position.x*w*2.; vU=vec2(position.x*2.,t); vD=dot(m-a,d);","float n=ns(vec3(vU.x*1.6,vD*.045-uT*3.,1.))*.6+ns(vec3(vU.x*3.7,vD*.13-uT*8.,5.))*.4; al=smoothstep(.05,.9,1.-abs(vU.x)+(n-.5)*.7)*smoothstep(0.,.03,vU.y)*pow(1.-vU.y,1.4)*.62*smoothstep(30.,260.,length(vP)); if(al<.006) discard; c=vec3(1.35,1.38,1.42)*(.8+.35*n); c=air(c,vP);",{blend:Pn,vdef:"attribute vec3 a0,a1;",end:Qi}));H.frustumCulled=!1,H.renderOrder=3,i.add(H);let B=0,V=new li,$=j(),ue=j(),Pe=new At,ae=new bt,N=0,Z={begin(){N=0,B=0},vapour(O,P){B>=U||(T.a0.setXYZ(B,O.x,O.y,O.z),T.a1.setXYZ(B++,O.x-P.x*900,O.y-P.y*900+6,O.z-P.z*900))},flush(){T.g.instanceCount=B,H.visible=B>0,T.a0.needsUpdate=T.a1.needsUpdate=!0,B=0},wind(O,P){F.uV.value.copy(O),F.uK.value=P},tracer(O,P,X,ee,G=1){N>=n||(s.a0.setXYZ(N,O.x-P.x*X,O.y-P.y*X,O.z-P.z*X),s.a1.setXYZ(N,O.x,O.y,O.z),s.tc.setXYZW(N++,ee[0],ee[1],ee[2],G))},puff(O,P,X,ee,G,q={}){h.length>=a-1&&h.shift(),h.push({p:O.clone(),v:P?P.clone():j(),s0:X,s1:ee,life:G,t:0,a:q.a??.6,r:ie(0,6.28),k:q.kind||0,c:q.c||[.05,.047,.045],hot:q.hot||0,up:q.up||0,drag:q.drag??.8,fix:q.fix})},glow(O,P,X,ee=1,G=.07){Z.puff(O,null,P,P*.6,G,{kind:3,c:X,a:ee})},chunk(O,P,X,ee=.4,G=18){for(let q=0;q<X;q++){let oe=E[v++%p];oe.t=ie(2,5),oe.p.copy(O),oe.v.copy(P).multiplyScalar(ie(.7,1)).add($.randomDirection().multiplyScalar(ie(.2,1)*G)),oe.a.randomDirection(),oe.w=ie(4,16),oe.s=ee*ie(.35,1.4),oe.hot=Math.random()<.2?1:0}},spark(O,P,X=3){for(let ee=0;ee<X;ee++)Z.puff(O,$.randomDirection().multiplyScalar(ie(8,26)).add(P),ie(.5,1),.15,ie(.1,.28),{kind:3,c:[1,.62,.2],a:.8,drag:2});Z.glow(O,ie(2,3.4),[1,.72,.32],.9,.06),Math.random()<.5&&Z.puff(O,P,.5,ie(2,3.4),.5,{c:[.16,.16,.16],a:.4})},boom(O,P,X=1){let ee=ue.copy(P).multiplyScalar(.45).clone();Z.puff(O,ee,17*X,30*X,2.6+X*.5,{kind:2,a:1,drag:.9}),Z.puff(O,ee,11*X,20*X,1.8,{kind:2,a:1,drag:1}),Z.L[Z.L.length-1].p.add($.randomDirection().multiplyScalar(5*X)),Z.glow(O,95*X,[1,.66,.32],1,.16),Z.glow(O,34*X,[1,.9,.7],1,.11);for(let G=0;G<6*X;G++)Z.puff(O,$.randomDirection().multiplyScalar(ie(12,34)*X).add(ee),ie(2,4)*X,ie(8,15)*X,ie(2,4.2),{c:[.045,.042,.04],a:.7,hot:1,drag:1.3});for(let G=0;G<9*X;G++)Z.puff(O,$.randomDirection().multiplyScalar(ie(30,75)*X).add(ee),ie(.45,.95),.2,ie(.5,1.3),{kind:3,c:[1,.55,.15],a:.7,drag:1});Z.chunk(O,P,Math.round(12*X),.9*X,34)},flak(O){Z.puff(O,null,5,10,.5,{kind:1,a:.9}),Z.glow(O,40,[1,.7,.4],.8,.09);for(let P=0;P<3;P++)Z.puff(O,$.randomDirection().multiplyScalar(7),6,ie(16,24),ie(5,8),{c:[.03,.03,.032],a:.8})},trail(O={}){let P=A.find(X=>!X.on);return P||(P=A.filter(X=>!X.used).sort((X,ee)=>ee.age-X.age)[0]),P?(Object.assign(P,{on:!0,used:!0,k:[],age:0,w0:O.w0??.7,w1:O.w1??9,life:O.life??9,a:O.a??.8,c:O.c||[.04,.038,.037],gap:O.gap??14,id:Math.random()*90,len:0}),P):null},lay(O,P,X=1){if(!O)return;let ee=O.k[0];(!ee||ee.p.distanceTo(P)>O.gap)&&(ee&&(O.len+=O.gap),O.k.unshift({p:P.clone(),t:0,s:O.len,a:X}),O.k.length>y-1&&O.k.pop()),O.tip=(O.tip||j()).copy(P),O.now=X},drop(O){O&&(O.used=!1)},jump(O,P){let X=W.find(ee=>ee.t<=0);X&&(X.t=45,X.p.copy(O),X.v.copy(P),X.s=0,X.a=ie(0,6))},clear(){for(let O of W)O.t=0;h.length=0;for(let O of A)O.on=O.used=!1,O.k.length=0;for(let O of E)O.t=0},L:h,update(O,P,X){s.g.instanceCount=N,r.visible=N>0,s.a0.needsUpdate=s.a1.needsUpdate=s.tc.needsUpdate=!0;for(let q=h.length-1;q>=0;q--){let oe=h[q];if(oe.t+=O/oe.life,oe.t>=1){h.splice(q,1);continue}oe.v.multiplyScalar(Math.exp(-oe.drag*O)),oe.v.y+=oe.up*O,oe.p.addScaledVector(oe.v,O),oe.fix&&oe.p.add(oe.fix),oe.z=oe.p.distanceToSquared(P)}h.sort((q,oe)=>oe.z-q.z);let ee=0;for(let q of h){let oe=q.k===2?lt(q.s0,q.s1,q.t):lt(q.s0,q.s1,1-(1-q.t)**2.2),ne=q.k===3?Ee((Math.sqrt(q.z)-oe*.9)/(oe*(q.life>.4?60:3)+1)):Ee((Math.sqrt(q.z)-oe*.15)/(oe*.6));l.iP.setXYZW(ee,q.p.x,q.p.y,q.p.z,oe),l.iD.setXYZW(ee,q.t,q.r,q.a*ne*(q.k===2?Math.min(1,(1-q.t)*4):q.k===3?1-q.t:Math.min(1,q.t*9)*Math.min(1,(1-q.t)*1.6)),q.k),l.iC.setXYZW(ee++,q.c[0],q.c[1],q.c[2],q.hot*Math.max(0,1-q.t*3))}l.g.instanceCount=ee,u.visible=ee>0,l.iP.needsUpdate=l.iD.needsUpdate=l.iC.needsUpdate=!0,ee=0;for(let q of E){if(q.t<=0)continue;q.t-=O,q.v.y-=9.8*O,q.v.multiplyScalar(1-.35*O),q.p.addScaledVector(q.v,O),q.q.premultiply(Pe.setFromAxisAngle(q.a,q.w*O)),q.hot&&Math.random()<.3&&Z.puff(q.p,null,.7,2.4,.8,{a:.4}),ae.compose($.copy(q.p).sub(P),q.q,ue.set(q.s,q.s,q.s));let oe=ae.elements;_.r0.setXYZW(ee,oe[0],oe[4],oe[8],oe[12]),_.r1.setXYZW(ee,oe[1],oe[5],oe[9],oe[13]),_.r2.setXYZW(ee++,oe[2],oe[6],oe[10],oe[14])}c.instanceCount=ee,f.visible=ee>0;for(let q in _)_[q].needsUpdate=!0;for(let q of W){if(q.o.visible=q.t>0,q.t<=0)continue;q.t-=O;let oe=Ee((45-q.t-.9)/.9);q.v.y-=9.8*O,q.v.multiplyScalar(Math.exp(-O*lt(.25,1.7,oe))),q.p.addScaledVector(q.v,O),q.p.y<X(q.p.x,q.p.z)&&(q.t=0);let ne=Math.sin(q.t*1.3+q.a)*.16,he=lt(.12,1,oe);q.o.position.copy(q.p).sub(P),q.o.rotation.set(ne,q.a,ne*.7),q.o.scale.set(he,1,he)}let G=!1;A.forEach((q,oe)=>{if(!q.on){if(q.shown){for(let he=0;he<y*2;he++)b.setXYZW(oe*y*2+he,0,0,0,0);q.shown=!1,G=!0}return}q.age+=O;for(let he of q.k)he.t+=O;for(;q.k.length&&q.k[q.k.length-1].t>q.life;)q.k.pop();if(!q.k.length&&!q.used){q.on=!1;return}G=q.shown=!0;let ne=q.k.length;for(let he=0;he<y;he++){let ve=(oe*y+he)*2,xe=he===0&&q.used&&q.tip?{p:q.tip,t:0,s:q.len+(q.k[0]?q.k[0].p.distanceTo(q.tip):0),a:q.now}:q.k[Math.min(ne-1,q.used?he-1:he)];if(!xe){b.setXYZW(ve,0,0,0,0),b.setXYZW(ve+1,0,0,0,0);continue}let Ae=q.k[Math.min(ne-1,(q.used?he-1:he)+1)]||xe,He=q.k[Math.max(0,(q.used?he-1:he)-1)]||xe;$.copy(He.p).sub(Ae.p),$.lengthSq()<.01&&$.copy(xe.p).sub(Ae.p),$.lengthSq()<.01&&$.set(0,1,0);let We=xe.t/q.life,Qe=lt(q.w0,q.w1,Math.sqrt(We)),je=he>=ne?0:q.a*xe.a*Math.min(1,(1-We)*1.5)*(he===ne-1?0:1);for(let mt of[0,1])g.setXYZ(ve+mt,xe.p.x,xe.p.y,xe.p.z),x.setXYZ(ve+mt,$.x,$.y,$.z),b.setXYZW(ve+mt,mt*2-1,Qe,je,xe.s+q.id),m.setXYZ(ve+mt,q.c[0],q.c[1],q.c[2])}}),C.visible=A.some(q=>q.on),G&&(g.needsUpdate=x.needsUpdate=b.needsUpdate=m.needsUpdate=!0)}};return Z}var Pv=["engine","cabin","fire","gun","guntail","rocket","boom1","boom2","boom3"],Iv=["start","bandits","six","kill1","kill2","kill3","wing","fighter","half","near","last","hurt","smoke","win","lose","down","again","rockets","t_start","t_half","t_near","t_last","t_hurt","t_loco","t_fuel","t_hit1","t_hit2","t_flak","t_win","t_lose","f_start","f_hit1","f_hit2","f_hit3","f_tank","f_run","p_start","p_hit1","p_hit2","p_stack","p_tank","p_last","p_win","s_start","s_half","s_near","s_last","s_big","s_land","s_hit1","s_hit2","s_win","s_lose","heavy","duel","o_jeep","o_truck","o_panz","o_rail","o_fight","o_bomb","o_done1","o_done2","i_start","i_half","i_last","i_win","i_plane","i_ship","i_hit1","i_hit2","i_up","o_gun","o_park","o_fuel","o_ship"],Lv=[...Pv,...Iv.map(i=>"radio/"+i)].map(i=>[i,fetch(`assets/${i}.mp3`).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null)]),Bi,ld=0,fa,xl,yl=[],cd=0,ud=0,Jc,hi,Ve,an,pa,zs,zi={},_l,Qc,jc,hd,Mr,dd=0,fd=null,eu=0,Bs,es=(i,e,t,n,s=an)=>{let r=Ve.createBufferSource(),a=Ve.createBiquadFilter(),l=Ve.createGain();return r.buffer=i,r.loop=!0,t&&(r.loopStart=e,r.loopEnd=t),a.type="lowpass",a.frequency.value=6e3,l.gain.value=n,r.connect(a).connect(l).connect(s),r.start(0,e),{s:r,g:l.gain,f:a.frequency,r:r.playbackRate,stop(){try{r.stop()}catch{}}}},Sr=(i,e=30)=>{let t=Ve.createPanner();return t.panningModel="equalpower",t.distanceModel="inverse",t.refDistance=e,t.rolloffFactor=1,t.positionX.value=i.x,t.positionY.value=i.y,t.positionZ.value=i.z,t.connect(an),t},gs=(i,e,t=1,n=an,s=0,r=0,a)=>{let l=zi[i];if(!Ve||!l||eu>26)return null;let u=Ve.createBufferSource(),h=Ve.createGain();if(u.buffer=l,u.playbackRate.value=t,h.gain.value=e,s){let p=Ve.createBiquadFilter();p.type="lowpass",p.frequency.value=s,u.connect(p).connect(h)}else u.connect(h);return h.connect(n),eu++,u.onended=()=>{eu--,h.disconnect()},u.start(0,r,a),u},vs=(i,e=70,t=28,n=.3)=>{let s=Ve.currentTime,r=Ve.createOscillator(),a=Ve.createGain();r.frequency.setValueAtTime(e,s),r.frequency.exponentialRampToValueAtTime(t,s+n),a.gain.setValueAtTime(i,s),a.gain.exponentialRampToValueAtTime(.001,s+n),r.connect(a).connect(an),r.start(s),r.stop(s+n)},ni=(i,e,t,n,s,r="bandpass")=>{let a=Ve.currentTime,l=Ve.createBufferSource(),u=Ve.createBiquadFilter(),h=Ve.createGain();l.buffer=zs,u.type=r,u.frequency.setValueAtTime(e,a),u.frequency.exponentialRampToValueAtTime(t,a+n),h.gain.setValueAtTime(s,a),h.gain.exponentialRampToValueAtTime(.001,a+n),l.connect(u).connect(h).connect(i),l.start(a,Math.random()*2),l.stop(a+n)},Dv=()=>{let e=Ve.createBuffer(1,8192,Ve.sampleRate),t=e.getChannelData(0),n=0;for(let s=0;s<12;s++){let r=(s+ie(-.05,.05))/12*8192,a=[1,.72,.9,.68,.95,.75,1,.66,.86,.74,.93,.7][s];for(let l=0;l<8192*.3;l++){let u=l/682.6666666666666;t[Math.floor(r+l+8192)%8192]+=a*(Math.exp(-u*2.4)*Math.sin(u*5.6+Math.exp(-u*4)*2.5)+.3*Math.exp(-u*5)*(Math.random()*2-1))}}for(let s of t)n=Math.max(n,Math.abs(s));for(let s=0;s<8192;s++)t[s]/=n;return e},Ue={get tap(){return{X:Ve,out:an,end:Ve&&Ue.last}},async start(){if(Ve)return Ve.resume();Ve=new AudioContext;let i=Ve.createDynamicsCompressor(),e=Ve.createDynamicsCompressor(),t=Ve.createGain();i.threshold.value=-12,i.ratio.value=2.5,i.attack.value=.012,i.release.value=.18,e.threshold.value=-5,e.knee.value=0,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,t.gain.value=.72,an=Ve.createGain(),an.gain.value=.9,an.connect(i).connect(e).connect(t).connect(Ve.destination),Ue.last=t;let n=(u,h,p,c=0)=>{let o=Math.floor(Ve.sampleRate*u),_=Ve.createBuffer(2,o,Ve.sampleRate),f=Ve.createConvolver(),E=Ve.createGain();for(let v of[0,1]){let d=_.getChannelData(v),y=0;for(let M=0;M<o;M++){let g=M/o;y+=(Math.random()*2-1-y)*(1-h*(.4+g*.6)),d[M]=M<c*Ve.sampleRate?0:y*(1-g)**3}}return f.buffer=_,E.gain.value=p,E.connect(f).connect(an),E};fa=n(.22,.35,.5),xl=n(2.6,.93,1.1,.05),pa=Ve.createGain(),pa.connect(e),zs=Ve.createBuffer(1,Ve.sampleRate*3,Ve.sampleRate);let s=zs.getChannelData(0);for(let u=0;u<s.length;u++)s[u]=Math.random()*2-1;Bs=Ve.createGain(),Bs.connect(an),Jc=es(zs,0,0,0),Jc.f.value=90,hi=(u,h,p,c="sine",o=0,_=an,f)=>{let E=Ve.currentTime+o,v=Ve.createOscillator(),d=Ve.createGain();v.type=c,v.frequency.setValueAtTime(u,E),f&&v.frequency.exponentialRampToValueAtTime(f,E+h),d.gain.setValueAtTime(1e-4,E),d.gain.linearRampToValueAtTime(p,E+.004),d.gain.exponentialRampToValueAtTime(1e-4,E+h),v.connect(d).connect(_),v.start(E),v.stop(E+h+.02)},jc=es(zs,0,0,0);let r=Ve.createWaveShaper(),a=new Float32Array(257);for(let u=0;u<257;u++)a[u]=Math.tanh((u/128-1)*1.8);r.curve=a;let l=Ve.createGain();l.gain.value=.55,r.connect(l).connect(Bs),_l=es(Dv(),0,0,0,r);for(let[u,h]of Lv)h.then(p=>p&&Ve.decodeAudioData(p.slice(0)).then(c=>{zi[u]=c,u==="cabin"&&(Qc=es(c,.1,9.1,0,Bs)),u==="engine"&&(Ue.rec=es(c,.1,6.9,0,Bs)),u==="fire"&&(hd=es(c,.1,6.1,0))},()=>{}))},ears(i,e){if(!Ve)return;let t=Ve.listener;t.forwardX?(t.forwardX.value=i.x,t.forwardY.value=i.y,t.forwardZ.value=i.z,t.upX.value=e.x,t.upY.value=e.y,t.upZ.value=e.z):t.setOrientation(i.x,i.y,i.z,e.x,e.y,e.z)},fly(i,e,t,n,s,r=1){if(!Ve)return;let a=Ve.currentTime,l=.12;if(_l.r.setTargetAtTime((1500+i*1500)/120*8192/Ve.sampleRate,a,l),_l.g.setTargetAtTime(r*(.055+e*.085),a,l),_l.f.setTargetAtTime(700+e*2600+i*700,a,l),Ue.rec?.g.setTargetAtTime(r*(.055+e*.055),a,l),Ue.rec?.f.setTargetAtTime(2500+e*5e3,a,l),Ue.rec?.r.setTargetAtTime(.72+i*.42,a,l),Qc?.g.setTargetAtTime(r*.13,a,l),Qc?.r.setTargetAtTime(.8+i*.35,a,l),jc.g.setTargetAtTime(r*Ee((t-60)/160)**1.6*.1+r*Ee(Math.abs(n)-1.5,0,5)*.03,a,.1),jc.f.setTargetAtTime(420+t*9,a,.1),hd?.g.setTargetAtTime(s*.22,a,.2),r===1&&Math.abs(n)>3.4&&a>ud){ud=a+ie(.35,1.1);let u=ie(95,210);hi(u,ie(.12,.3),.05,"sawtooth",0,fa,u*ie(.8,1.3))}},air(i,e){if(!Ve)return;let t=Ve.currentTime;if(Jc?.g.setTargetAtTime(i*1.5,t,.05),e&&t>cd){cd=t+.85;for(let n of[0,.16])hi(720,.1,.05,"square",n)}},others(i){if(!Ve||!zi.engine)return;for(;yl.length<3;){let t=Ve.createPanner();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=38,t.rolloffFactor=1.25,t.connect(an);let n=es(zi.engine,.1+yl.length*.4,6.9,0,t);yl.push({n:t,l:n})}let e=Ve.currentTime;yl.forEach(({n:t,l:n},s)=>{let r=i[s];if(n.g.setTargetAtTime(r?.75:0,e,.15),!r)return;let a=Math.hypot(r.p.x,r.p.y,r.p.z)||1;t.positionX.setTargetAtTime(r.p.x,e,.03),t.positionY.setTargetAtTime(r.p.y,e,.03),t.positionZ.setTargetAtTime(r.p.z,e,.03);let l=-(r.v.x*r.p.x+r.v.y*r.p.y+r.v.z*r.p.z)/a;n.r.setTargetAtTime((r.big?.82:1.15)*Ee(340/(340-Ee(l,-220,220)),.6,2.2),e,.06),n.f.setTargetAtTime(Ee(7e3-a*12,700,7e3),e,.1)})},guns(i){if(!(!Ve||!zi.gun)){if(i&&!Mr)Mr=[[1.12,1],[1.27,.8],[.81,.9]].map(([e,t],n)=>{let s=Ve.createBiquadFilter();s.type="highshelf",s.frequency.value=2600,s.gain.value=n===2?0:11,s.connect(an);let r=es(zi.gun,.0035,.4575,0,s);return r.g.setValueAtTime(t*.92,Ve.currentTime),r.r.value=e,r.f.value=n===2?1500:15e3,r}),gs("gun",.9,1,fa,0,0,.3),vs(1.1,120,42,.16);else if(!i&&Mr){for(let e of Mr)e.g.setTargetAtTime(0,Ve.currentTime,.012),setTimeout(()=>e.stop(),120);Mr=null,gs("guntail",1.3,1),gs("guntail",.7,.8,xl);for(let e=0;e<5;e++)hi(ie(2600,5200),.07,.022,"triangle",.08+e*ie(.03,.07),fa)}Mr?Bs.gain.setTargetAtTime(.35,Ve.currentTime,.03):Bs.gain.setTargetAtTime(1,Ve.currentTime,.3)}},knock(){Ve&&(vs(.85,130,48,.06),ni(fa,5200,1800,.03,.5))},bite(){Ve&&(hi(1500,.035,.13,"triangle",0,an,700),ni(an,5200,2600,.03,.28))},down(){Ve&&(vs(1.2,105,24,.7),hi(392,.5,.05,"triangle",.05),hi(587,.8,.05,"triangle",.16))},switch(i=!0){Ve&&(ni(an,i?4200:3e3,1500,.022,.5),hi(i?340:260,.045,.12,"square",.004,an,120))},hover(){Ve&&ni(an,3e3,2200,.014,.13)},slow(){Ve&&(hi(150,1.1,.16,"sine",0,an,38),ni(an,900,120,.9,.25,"lowpass"))},power(i){Ve&&(vs(i?1.3:.5,i?60:90,i?130:30,.4),(i?[330,440,660]:[440,330]).forEach((e,t)=>hi(e,.35,.09,"triangle",t*.08)),i&&ni(an,500,5e3,.45,.4))},train(i,e=0){if(!Ve||!zs)return;if(!Bi){let n=Ve.createPanner();n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=55,n.rolloffFactor=1.3,n.connect(an),Bi={n,l:es(zs,0,0,0,n)},Bi.l.f.value=900}let t=Ve.currentTime;if(!i||Math.hypot(i.x,i.y,i.z)>1500)return void Bi.l.g.setTargetAtTime(0,t,.2);Bi.n.positionX.setTargetAtTime(i.x,t,.03),Bi.n.positionY.setTargetAtTime(i.y,t,.03),Bi.n.positionZ.setTargetAtTime(i.z,t,.03),t>ld&&(ld=t+Ee(3.2/Math.max(e,1),.16,1),Bi.l.g.cancelScheduledValues(t),Bi.l.g.setTargetAtTime(1.5,t,.012),Bi.l.g.setTargetAtTime(.22,t+.06,.05))},whistle(i){if(!Ve)return;let e=Sr(i.clone().setLength(Math.min(i.length(),260)),120);for(let[t,n]of[[0,.5],[.75,1.5]])for(let s of[415,523,622])hi(s,n,.22,"triangle",t,e,s*.97),hi(s*2,n,.05,"sine",t,e,s*1.94)},steam(i){Ve&&ni(Sr(i,90),5200,2400,1.8,1.1,"highpass")},hit(i){if(!Ve)return;let e=Sr(i,90);ni(e,3400,1300,.07,.7)},clang(i=1){if(Ve){ni(an,2600,500,.16,.9*i),vs(.8*i,160,60,.16);for(let e of[830,1270,2110]){let t=Ve.currentTime,n=Ve.createOscillator(),s=Ve.createGain();n.type="triangle",n.frequency.value=e*ie(.9,1.1),s.gain.setValueAtTime(.1*i,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(s).connect(an),n.start(t),n.stop(t+.3)}}},whizz(i){Ve&&ni(Sr(i,6),2600,700,.16,.8)},rocket(){Ve&&(gs("rocket",1.9,.8),gs("rocket",.8,.6,xl),vs(1.2,150,36,.35),ni(an,1800,260,.9,.7,"lowpass"),vs(.7,90,34,.3))},boom(i,e=1){if(!Ve)return;let t=Math.hypot(i.x,i.y,i.z),n=Ee(9e3-t*6,700,9e3),s=Sr(i,130*e);setTimeout(()=>{gs(t<500?"boom3":"boom1",1.9*e,ie(.72,.92),s,n),gs("boom2",1.5,ie(.9,1.15),s,n);let r=Ve.createGain();r.gain.value=Ee(1.1-t/1100,.15,1),r.connect(xl),gs("boom1",.8*e,ie(.6,.75),r),t<260&&ni(s,7e3,900,.12,1.6*e,"highpass"),t<450&&vs((1-t/450)*1.2,62,22,.8)},Math.min(900,t/700*1e3))},pass(i){if(!Ve||!zi.engine)return;let e=Sr(i,45),t=Ve.createBufferSource(),n=Ve.createGain(),s=Ve.currentTime;t.buffer=zi.engine,t.playbackRate.setValueAtTime(1.75,s),t.playbackRate.exponentialRampToValueAtTime(1.05,s+.8),n.gain.setValueAtTime(.01,s),n.gain.linearRampToValueAtTime(2.2,s+.3),n.gain.exponentialRampToValueAtTime(.001,s+1.7),t.connect(n).connect(e),t.start(s,.5),t.stop(s+1.8)},say(i,e){if(!Ve||!zi["radio/"+i])return;let t=Ve.currentTime;if(t<dd&&!e)return;try{e&&fd?.stop()}catch{}let n=zi["radio/"+i],s=Ve.createBufferSource();s.buffer=n,s.connect(pa),pa.gain.value=1,ni(pa,2400,1900,.05,.35),s.start(t+.05),dd=t+n.duration+1.2,fd=s,an.gain.setTargetAtTime(.62,t,.05),an.gain.setTargetAtTime(.9,t+n.duration,.2)},beep(i=880,e=.09,t=.16){if(!Ve)return;let n=Ve.currentTime,s=Ve.createOscillator(),r=Ve.createGain();s.frequency.value=i,r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(r).connect(an),s.start(n),s.stop(n+e)},quiet(){Ve?.suspend()},loud(){Ve?.resume()}};var pd=j(0,1,0),Nv={loco:"loco",tiger:"tiger",box:"cars",fuel:"cars",flat:"cars",flak:"cars",gun:"cars"};async function xs(i,e="train.bin",t=Nv,n=["loco","tiger","gun"],s=24,r=0){await ml(e);let a={};await Promise.all([...new Set(Object.values(t))].map(async o=>{a[o]=await Xn(o+".webp")}));let l="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=dm; vS=0.;",u={},h=new bt,p=j(1,1,1),c=j();for(let o in t)u[o]=(n.includes(o)?["","_low"]:[""]).map(_=>{let f=_i(o+_,!0),E={};for(let d of["r0","r1","r2","dm"])E[d]=new fn(new Float32Array(s*4),4),E[d].setUsage(Hn),f.setAttribute(d,E[d]);f.instanceCount=0;let v=new ut(f,Ot("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",l,gl(!1),{side:Yt,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm;",def:"uniform sampler2D uA;",u:{uA:{value:a[t[o]]}}}));return v.frustumCulled=!1,v.renderOrder=-6,v.visible=!1,i.add(v),{g:f,t:E,m:v,n:0,N:s}});return{begin(){for(let o in u)for(let _ of u[o])_.n=0},put(o,_,f,E,v={},d=1){c.copy(_).sub(E),p.set(d,d*(v.sy??1),d);let y=c.length()/d-r,M=u[o],g=M[y<(cn?230:480)?0:M.length-1];if(g.n>=g.N)return;h.compose(c,f,p);let x=h.elements,b=g.n++;g.t.r0.setXYZW(b,x[0],x[4],x[8],x[12]),g.t.r1.setXYZW(b,x[1],x[5],x[9],x[13]),g.t.r2.setXYZW(b,x[2],x[6],x[10],x[14]),g.t.dm.setXYZW(b,0,v.soot||0,v.flash||0,0)},end(){for(let o in u)for(let _ of u[o])if(_.g.instanceCount=_.n,_.m.visible=_.n>0,_.n)for(let f in _.t)_.t[f].needsUpdate=!0}}}var md={loco:120,flak:30,box:38,fuel:22,flat:48},Uv={L:"loco",F:"flak",B:"box",T:"fuel",P:"flat"},tu=6400;function gd(i){let{G:e,me:t,fx:n,on:s,W:r,L:a,shake:l,after:u,shoot:h,fires:p}=i,c=j(),o=j(),_=j(),f=j(),E=new At,v=new bt,d=null,y=null,M=[],g=null,x=!1,b=!1,m=0,S=0,C=0,A=0,D=()=>W.cars,L=T=>T.state==="fly",F=T=>_t[T.k].len/2,k=T=>{let H=F(T)*.62;d.spot(T.s+H,c),d.spot(T.s-H,o),T.p.copy(c).add(o).multiplyScalar(.5),T.fw.copy(c).sub(o).normalize(),v.lookAt(o.set(0,0,0),T.fw,pd),T.q.setFromRotationMatrix(v),T.v>1&&T.q.multiply(E.setFromAxisAngle(o.set(0,0,1),Math.sin(e.t*3.1+T.i*1.7)*.006)),T.qi.copy(T.q).invert(),T.v2.copy(T.fw).multiplyScalar(T.v)},W={cars:[],get R(){return d},get ready(){return!!d},wrecks:()=>M,equip(T,H){d=T,y=H},get stock(){return y},get head(){return W.cars[0]},get tail(){return W.cars[W.cars.length-1]},dir(T){let H=W.cars.find(L)||W.cars[0];return T.copy(H.fw).setY(0).normalize()},start(T=!0){T&&(n.clear(),d.clean()),g&&n.drop(g),M=[],g=null,x=b=!1,m=0,A=0;let H=[...a().cars].map(V=>Uv[V]),B=d.end-tu;return W.cars=H.map((V,$)=>{$&&(B-=F({k:H[$-1]})+F({k:V})+.35);let ue={k:V,i:$,s:B,v:a().rail,car:!0,big:!0,p:j(),v2:j(),fw:j(),q:new At,qi:new At,aimq:new At,state:"fly",wound:0,flash:0,soot:0,gun:ie(2,4),burst:0,seed:ie(0,9),free:!1};return k(ue),ue}),e.togo=tu,W.cars},nearest(T){let H=null,B=1e9;for(let V of W.cars)if(L(V)){let $=V.p.distanceTo(T);$<B&&(B=$,H=V)}return H&&{f:H,r:B}},dist(T,H){c.copy(H).sub(T.p).applyQuaternion(T.qi);let B=F(T);return c.z-=Ee(c.z,-B,B),c.y-=Ee(c.y,0,4*Kt),c.length()},hurt(T,H,B){L(T)&&(T.flash=.5,T.wound+=H/(md[T.k]*a().tough),T.soot=Ee(T.wound*.8),T.wound>.45&&!T.burning&&(T.burning=!0,e.score+=100,T.k==="loco"&&Ue.steam?.(c.copy(T.p).sub(t.p))),T.wound>=1&&W.kill(T))},kill(T){if(!L(T))return;T.state="gone",T.burst=0,e.free||e.left--,e.kills++,e.down++,e.run=e.t-(e.lastKill??-99)<9?(e.run||1)+1:1,e.lastKill=e.t,e.score+={loco:2500,fuel:1e3,box:800,flat:1200,flak:1e3}[T.k]*Math.min(e.run,5),Ue.down(),s.pulse(.9,160);let H=T.p.distanceTo(t.p),B=o.copy(T.p).add(j(0,3*Kt,0)).clone(),V=T.v2.clone().multiplyScalar(.5),$={fuel:4.4,box:3.6,loco:3.6,flat:2.6,flak:2.3}[T.k];if(H<700&&(T.k==="fuel"||T.k==="loco"||!e.left&&!e.free)&&(e.slow=Math.max(e.slow||0,e.left||e.free?.55:1.6)),n.boom(B,V,$),Ue.boom(c.copy(B).sub(t.p),T.k==="flak"?1.1:1.7),l(B,520),d.hole(T.p,6+$*2.4),p.push({p:T.p.clone(),t:70,n:0,k:T.k==="fuel"?1.8:1.1}),T.k==="fuel")for(let N=0;N<4;N++){let Z=B.clone().addScaledVector(T.fw,ie(-15,15)).add(j(ie(-8,8),ie(4,24),ie(-8,8)));u(.12+N*.13,()=>n.boom(Z,j(0,9,0),ie(2,3.1)))}if(T.k==="box")for(let N=0;N<5;N++)u(.2+N*ie(.16,.3),()=>{let Z=T.p.clone().add(j(ie(-11,11),ie(3,17),ie(-11,11)));n.boom(Z,j(0,8,0),ie(.8,1.5)),Ue.boom(c.copy(Z).sub(t.p),.7),n.spark(Z,j(0,20,0),8)});if(T.k==="loco")for(let N=0;N<16;N++)n.puff(B,j(ie(-14,14),ie(12,34),ie(-14,14)),4,ie(22,40),ie(3,7),{c:[.62,.64,.66],a:.75,drag:1.1});let ue=(N,Z,O=0)=>{let P=Math.random()<.5?-1:1;M.push({k:N,p:T.p.clone().add(j(0,O,0)),q:T.q.clone(),v:T.v2.clone().multiplyScalar(.8).add(j(-T.fw.z,0,T.fw.x).multiplyScalar(P*ie(2,6))).add(j(0,Z,0)),ax:T.fw.clone(),w:P*ie(.8,2),rest:!1,h:(N==="gun"||N==="tiger"?.3:1.1)*Kt,t:0})};ue(T.k,T.k==="loco"?3.5:ie(8,14)),T.k==="flat"&&ue("tiger",ie(11,17),1.6*Kt),T.k==="flak"&&ue("gun",ie(16,24),1.6*Kt);let Pe={fuel:.7,box:.5,loco:.25,flat:.15,flak:.2}[T.k];for(let N of W.cars)if(L(N)&&Math.abs(N.i-T.i)<=1){let Z=Math.min(Pe*(N.k==="loco"?.4:1),T.k==="fuel"?1:.92-N.wound)*md[N.k]*a().tough;Z>0&&u(.28,()=>W.hurt(N,Z,T.p))}let ae=W.cars[T.i+1];ae&&(ae.free=!0),T.k==="loco"?(e.free||(e.stopped=!0),W.halt=e.t,g&&(n.drop(g),g=null),s.shout(e.left||e.free?"\u05D4\u05E7\u05D8\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3! \u05D4\u05E8\u05DB\u05D1\u05EA \u05E0\u05E2\u05E6\u05E8\u05EA":"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!",2.4,"#ffd45e"),Ue.say("t_loco",!0)):(s.shout(!e.left&&!e.free?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!":{fuel:"\u05DE\u05DB\u05DC\u05D9\u05EA \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D4!",box:"\u05E7\u05E8\u05D5\u05DF \u05EA\u05D7\u05DE\u05D5\u05E9\u05EA \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!",flat:"\u05D8\u05E0\u05E7 \u05D4\u05D5\u05E9\u05DE\u05D3!",flak:"\u05EA\u05D5\u05EA\u05D7 \u05E0\u05F4\u05DE \u05D4\u05D5\u05E9\u05DE\u05D3!"}[T.k]+(e.free?"":` \u05E0\u05E9\u05D0\u05E8\u05D5 ${e.left}`),1.9,"#ffd45e"),e.left===1&&!e.free?Ue.say("t_last",!0):(e.left||e.free)&&Ue.say(T.k==="fuel"?"t_fuel":T.k==="flak"?"t_flak":m++%2?"t_hit2":"t_hit1")),e.run>1&&(e.left||e.free)&&u(.7,()=>s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][e.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.2,"#ff8a4a"))},update(T,H){C-=T;let B=W.cars[0];for(let V of W.cars){if(!L(V))continue;V.flash=Math.max(0,V.flash-T*5);let $=W.cars[V.i-1];V.i?!V.free&&L($)?(V.s=$.s-F($)-F(V)-.35,V.v=$.v):(V.v=Math.max(0,V.v-T*3.6),V.s+=V.v*T,V.v>2&&Math.random()<T*14&&n.puff(o.copy(V.p).add(j(ie(-1.5,1.5),.3,ie(-3,3))),j(ie(-3,3),ie(2,6),ie(-3,3)),.35,.1,.3,{kind:3,c:[1,.6,.2],a:.8})):(V.v+=Ee(a().rail-V.v,-T*4,T*1.5),V.s+=V.v*T),(V.v||V.dirty!==!1)&&(k(V),V.dirty=V.v>0),V.burning&&Math.random()<T*16&&(o.set(ie(-1,1)*Kt,3.2*Kt,ie(-4,4)*Kt).applyQuaternion(V.q).add(V.p),n.puff(o,c.set(0,ie(3,6),0).addScaledVector(V.v2,.7),1.6,4.5,ie(.35,.6),{kind:1,a:1,drag:.3}),Math.random()<.4&&n.puff(o,c.set(1,6,0).addScaledVector(V.v2,.5),2,12,3.5,{a:.55})),V.k==="flak"&&U(V,T,H)}if(B&&L(B)){if(o.set(0,5.2*Kt,-9.9*Kt).applyQuaternion(B.q).add(B.p),!g&&(g=n.trail({w0:3.6,w1:56,life:28,a:1,c:[.04,.04,.043],gap:13}),g))for(let V=30;V>0;V--){let $=V*13/Math.max(B.v,5);d.spot(B.s+9.9*Kt-V*13,c),c.y+=7*Kt+$*4.6,n.lay(g,c),g.k[0].t=$}if(g){for(let V of g.k)V.p.y+=T*4.6,V.p.x+=T*.8;c.copy(o).y+=2+Math.sin(e.t*9)*.25,n.lay(g,c,.85+.15*Math.sin(e.t*9))}if((S-=T)<0){S=.22,n.puff(o,c.set(ie(-1,1),11,ie(-1,1)).addScaledVector(B.v2,.8),.9,ie(6,9),1.9,{c:[.16,.16,.165],a:.6,drag:1.2});for(let V of[-1,1])Math.random()<.5&&n.puff(o.set(V*1.9*Kt,.9*Kt,-8*Kt).applyQuaternion(B.q).add(B.p),c.set(V*5,.8,0).applyQuaternion(B.q).addScaledVector(B.v2,.9),.5,3,.8,{c:[.7,.72,.74],a:.4,drag:1.6})}e.togo=Math.max(0,d.end-B.s)}if(e.mode==="fly"&&!e.closing&&!e.free&&(!x&&!e.stopped&&e.togo<tu/2&&(x=!0,Ue.say("t_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05EA\u05D7\u05E0\u05D4",1.8)),!b&&!e.stopped&&e.togo<1300&&(b=!0,Ue.say("t_near",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DB\u05DE\u05E2\u05D8 \u05D1\u05EA\u05D7\u05E0\u05D4!",2.2,"#ff9a7a"),Ue.whistle?.(c.copy(B.p).sub(t.p))),!e.stopped&&e.togo<=5?(Ue.say("t_lose",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D2\u05D9\u05E2\u05D4 \u05DC\u05EA\u05D7\u05E0\u05D4",3,"#ff9a7a"),i.finish(!1)):e.left<=0&&i.finish(!0)),H&&C<0){for(let V of W.cars)if(L(V)&&(c.copy(t.p).sub(V.p),c.y<22&&Math.hypot(c.x,c.z)<16)){C=9,e.score+=300,e.shake=Math.max(e.shake,.35),s.pulse(.8,180),s.shout("\u05DE\u05E2\u05D1\u05E8 \u05E0\u05DE\u05D5\u05DA! +300",1.2,"#7dffb0");break}}for(let V of M){if(V.t+=T,V.rest)continue;V.v.y-=9.8*1.3*T,V.p.addScaledVector(V.v,T),V.q.premultiply(E.setFromAxisAngle(V.ax,V.w*T));let $=r.h(V.p.x,V.p.z)+V.h;V.p.y<$?(V.p.y=$,V.v.y<-5?(n.puff(V.p,j(0,6,0),5,17,2.6,{c:[.24,.19,.14],a:.55}),V.v.y*=-.22,V.w*=.5):(V.v.y=0,V.w*=Math.exp(-T*5)),V.v.x*=Math.exp(-T*2.4),V.v.z*=Math.exp(-T*2.4),V.v.lengthSq()<.4&&V.t>2&&(V.rest=!0)):Math.random()<T*14&&n.puff(V.p,c.copy(V.v).multiplyScalar(.6),1.4,5,.5,{kind:1,a:.9})}},draw(T){if(d){if(d.begin(),y.begin(),W.cars.length)for(let H of W.cars){if(!L(H))continue;y.put(H.k,H.p,H.q,T,H,Kt),H.k==="flat"&&y.put("tiger",c.set(0,1.55*Kt,0).applyQuaternion(H.q).add(H.p),H.q,T,H,Kt),H.k==="flak"&&y.put("gun",c.set(0,1.5*Kt,0).applyQuaternion(H.q).add(H.p),H.aimq,T,H,Kt);let B=Math.atan2(H.fw.x,H.fw.z);f.copy(H.p),f.y-=.18,f.x+=1.6*Kt,f.z-=1.15*Kt,d.shadow(f,B,3.3*Kt,F(H)+.3,.62)}for(let H of M)y.put(H.k,H.p,H.q,T,{soot:1},Kt)}},last(){y?.end()},hide(){y&&(y.begin(),y.end())}},U=(T,H,B)=>{c.copy(t.p).sub(T.p);let V=c.length(),$=Math.atan2(-c.x,-c.z);if(E.setFromAxisAngle(pd,$),T.aimq.slerp(E,Jt(H,3.2)),T.gun-=H,T.flash>0&&(T.gun=Math.max(T.gun,1.6),T.burst=0),!B||e.calm>0||V>950||V<90||T.gun>0)return;if(!T.burst){if(e.guns>=(e.level>1?2:1)||e.rest>0)return;T.burst=Math.round(ie(8,13))}e.guns++,T.gun=.075,--T.burst<=0&&(T.burst=0,T.gun=ie(3,6),e.rest=[2.2,1.5,.8][e.level]);let ue=T.burst%2?1:-1;if(_.set(ue*.62,3.9+(T.burst%4>1?.4:0),-2.2).multiplyScalar(Kt).applyQuaternion(T.aimq).add(T.p),h(_,T.v2,640,a().aim*1.5,.55,"flak"),T.burst===1&&V<800&&t.p.y-T.p.y>90){o.copy(t.p).addScaledVector(t.vel,1.1).add(f.randomDirection().multiplyScalar(75));let Pe=o.clone();u(.8,()=>n.flak(Pe))}};return W}var vd=j(0,1,0),xd=cn||un,bl={jeep:{hp:5,v:17,pts:300,k:.8},truck:{hp:9,v:12,pts:400,k:1.25},scout:{hp:11,v:15,pts:500,k:1},half:{hp:13,v:11,pts:600,k:1.2},panz:{hp:22,v:7,pts:1e3,k:1.6},post:{hp:12,v:0,pts:700,k:1.3}},yd=[["road",["jeep","jeep","jeep"]],["road",["scout","truck","truck","truck","half"]],["field",["panz","panz","panz"]],["road",["jeep","jeep"]],["road",["half","half","truck","truck"]],["stand",["post"]],["road",["panz","panz","panz","truck"]],["field",["half","panz","half"]],["road",["truck","truck","truck","truck"]],["stand",["post"]],["road",["jeep","scout","jeep"]]];function _d(i){let{G:e,me:t,fx:n,on:s,W:r,shake:a,after:l,shoot:u,fires:h}=i,p=j(),c=j(),o=j(),_=j(),f=new At,E=new bt,v=null,d=null,y=null,M=[],g=[],x=0,b=2,m=0,S=0,C=10,A=[],D=N=>N[Math.floor(Math.random()*N.length)],L=N=>N.state==="fly",F=(N,Z,O)=>{let P=N.path,X=P.length;if(X){let ee=P[X-1],G=Math.hypot(Z-ee.x,O-ee.z);if(G<.6)return;P.push({x:Z,z:O,s:ee.s+G})}else P.push({x:Z,z:O,s:0})},k=(N,Z,O)=>{let P=v.e[Z],X=P.p;for(let ee=0;ee<X.length;ee++){let G=X[O?X.length-1-ee:ee];F(N,G[0],G[1])}N.at=O?P.a:P.b,N.last=Z},W=N=>{let Z=N.path,O=Z[Z.length-1],P=Z[Math.max(0,Z.length-2)],X=O.x-P.x,ee=O.z-P.z,G=Math.hypot(X,ee)||1,q=null,oe=-9;for(let ne of v.at[N.at]){if(ne===N.last)continue;let he=v.e[ne],ve=he.b===N.at,xe=ve?he.p[he.p.length-2]:he.p[1],Ae=xe[0]-O.x,He=xe[1]-O.z,We=(Ae*X+He*ee)/(Math.hypot(Ae,He)||1)/G+ie(0,.9)-v.h[ne]*.13;We>oe&&(oe=We,q=[ne,ve])}if(!q){let ne=v.e[N.last];q=[N.last,ne.b===N.at]}k(N,...q)},U=(N,Z,O)=>{let P=N.path,X=N.i||0;for(;X>0&&P[X].s>Z;)X--;for(;X<P.length-2&&P[X+1].s<Z;)X++;N.i=X;let ee=P[X],G=P[Math.min(P.length-1,X+1)],q=G.s>ee.s?Ee((Z-ee.s)/(G.s-ee.s)):0;return O.x=lt(ee.x,G.x,q),O.z=lt(ee.z,G.z,q),O},T=(N,Z)=>Math.hypot(N-t.p.x,Z-t.p.z),H=(N,Z,O,P)=>{let X=null,ee=1e9;for(let G=0;G<26;G++){let q=D(N),[oe,ne]=Z(q),he=T(oe,ne),ve=he<O?(O-he)*4:he>P?he-P:0;for(let xe of M)xe.men[0]&&(ve+=Math.max(0,330-Math.hypot(xe.men[0].p.x-oe,xe.men[0].p.z-ne)));ve<ee&&(ee=ve,X=q)}return X},B=(N,Z)=>{let[O,P]=yd[x++%yd.length],X={kind:O,v:0,s:0,men:[],t:0,gap:0,quick:0,seed:ie(0,9)};if(O==="road"){let ee=H(v.long,q=>v.e[q].p[0],N,Z);X.path=[],k(X,ee,Math.random()<.5),X.gap=P[0]==="jeep"?19:25;let G=P.length*X.gap+60;for(let q=0;q<40&&X.path[X.path.length-1].s<G;q++)W(X);X.s=P.length*X.gap}else if(O==="field"){let ee=H(v.f,G=>G,N,Z);X.f=ee,X.len=Math.hypot(ee[2]-ee[0],ee[3]-ee[1]),X.way=1,X.s=ie(.1,.6)*X.len,X.fw=j((ee[2]-ee[0])/X.len,0,(ee[3]-ee[1])/X.len)}else X.c=H(v.s,ee=>ee,N,Z);X.top=Math.min(...P.map(ee=>bl[ee].v)),P.forEach((ee,G)=>{let q={k:ee,i:G,g:X,car:!0,ground:!0,big:!1,p:j(),v:j(),v2:j(),fw:j(0,0,-1),q:new At,qi:new At,aimq:new At,state:"fly",wound:0,flash:0,soot:0,off:0,gun:ie(1,5),burst:0,seed:ie(0,9)};X.men.push(q),e.foes.push(q)}),M.push(X),X.v=X.top;for(let ee of X.men)$(ee,1)},V=(N,Z)=>{let O=(_t[N.k].len||6)*.36;p.copy(N.p).addScaledVector(N.fw,O),p.y=r.h(p.x,p.z),c.copy(N.p).addScaledVector(N.fw,-O),c.y=r.h(c.x,c.z),N.p.y=(p.y+c.y)/2+.06+(y?.G.visible?.1:0),E.lookAt(o.set(0,0,0),_.copy(p).sub(c),vd),f.setFromRotationMatrix(E),N.q.slerp(f,Z),N.g.v>2&&N.q.multiply(f.setFromAxisAngle(o.set(1,0,0),Math.sin(e.t*9+N.seed)*.012)),N.qi.copy(N.q).invert()},$=(N,Z)=>{let O=N.g;if(O.kind==="road"){let P=O.s-N.i*O.gap;U(O,P+2.5,p);let X=p.x,ee=p.z;U(O,P-2.5,p);let G=X-p.x,q=ee-p.z,oe=Math.hypot(G,q)||1;N.off=lt(N.off,1.9+(O.quick>0&&N.k==="jeep"?Math.sin(e.t*1.9+N.seed)*3.4:0),Jt(Z,2));let ne=(X+p.x)/2-q/oe*N.off,he=(ee+p.z)/2+G/oe*N.off;Z<1&&Z>0?(_.set(ne-N.p.x,0,he-N.p.z),_.lengthSq()>1e-5&&N.fw.lerp(_.normalize(),Jt(Z,8)).normalize()):N.fw.set(G/oe,0,q/oe),N.p.x=ne,N.p.z=he}else if(O.kind==="field"){let P=(N.i-(O.men.length-1)/2)*19;N.p.set(O.f[0]+O.fw.x*O.s-O.fw.z*P,0,O.f[1]+O.fw.z*O.s+O.fw.x*P),N.fw.lerp(_.copy(O.fw).multiplyScalar(O.way),Z>=1?1:Jt(Z,.9)),N.fw.lengthSq()<.01&&N.fw.set(-O.fw.z,0,O.fw.x),N.fw.normalize()}else N.p.set(O.c[0],0,O.c[1]);N.v2.copy(N.fw).multiplyScalar(O.kind==="stand"?0:O.v),N.v.copy(N.v2),V(N,Z>=1?1:Jt(Z,7))},ue={equip(N,Z,O){v=N,d=Z,y=O,v.at=v.n.map(()=>[]),v.e=v.e.map((P,X)=>{let ee=[];for(let G=2;G<P.length;G+=2)ee.push([P[G],P[G+1]]);return v.at[P[0]].push(X),v.at[P[1]].push(X),{a:P[0],b:P[1],p:ee}}),v.long=v.e.map((P,X)=>X).filter(P=>v.e[P].p.reduce((X,ee,G,q)=>G?X+Math.hypot(ee[0]-q[G-1][0],ee[1]-q[G-1][1]):0,0)>90&&v.h[P]<3)},get ready(){return!!v},get groups(){return M},get hulks(){return g},start(){M=[],g=[],x=0,S=0,C=10,b=2,m=6,A=[];for(let N=0;N<(xd?9:11);N++)B(N<4?420:800,N<4?900:2300);for(let N=0;N<4;N++){let Z=H(v.s,O=>O,900,2600);h.push({p:j(Z[0],r.h(Z[0],Z[1])+2,Z[1]),t:1e9,n:ie(0,1),k:ie(.5,.9)})}},dist(N,Z){p.copy(Z).sub(N.p).applyQuaternion(N.qi);let O=_t[N.k].len/2;return p.z-=Ee(p.z,-O,O),p.y-=Ee(p.y,0,3),p.length()},hurt(N,Z){L(N)&&(N.flash=.5,N.wound+=Z/bl[N.k].hp,N.soot=Ee(N.wound*.7),N.g.quick=7,N.wound>.5&&!N.burning&&(N.burning=!0),N.wound>=1&&ue.kill(N))},kill(N){if(!L(N))return;let Z=bl[N.k];N.state="gone",e.kills++,e.down++,e.run=e.t-(e.lastKill??-99)<6?(e.run||1)+1:1,e.lastKill=e.t,e.score+=Z.pts*Math.min(e.run,8),Ue.down(),s.pulse(.9,140);let O=N.p.distanceTo(t.p),P=N.p.clone().add(j(0,2,0)),X=N.v2.clone().multiplyScalar(.5);if(n.boom(P,X,Z.k*1.5),Ue.boom(p.copy(P).sub(t.p),N.k==="panz"?1.6:1.2),a(P,260),y.hole(N.p,4+Z.k*3),h.push({p:N.p.clone(),t:40,n:0,k:.34*Z.k}),N.k==="truck"&&Math.random()<.6)for(let q=0;q<4;q++)l(.15+q*ie(.12,.25),()=>{let oe=N.p.clone().add(j(ie(-5,5),ie(2,9),ie(-5,5)));n.boom(oe,j(0,7,0),ie(.6,1.3)),Ue.boom(p.copy(oe).sub(t.p),.7)});O<420&&(N.k==="panz"||e.run===3)&&(e.slow=Math.max(e.slow||0,.4));let ee=Math.random()<.5?-1:1,G=N.k==="panz"?ie(3,6):N.k==="post"?ie(12,18):ie(8,15);g.push({k:N.k,p:N.p.clone(),q:N.q.clone(),v:N.v2.clone().multiplyScalar(.9).add(j(-N.fw.z,0,N.fw.x).multiplyScalar(ee*ie(1,5))).add(j(0,G,0)),ax:Math.random()<.6?N.fw.clone():j(-N.fw.z,0,N.fw.x),w:ee*ie(1.4,3.4)*(N.k==="panz"?.3:1),rest:!1,t:0}),g.length>(xd?12:20)&&g.shift();for(let q of N.g.men)L(q)&&q.p.distanceTo(N.p)<13&&l(.2,()=>ue.hurt(q,bl[N.k].k*4)),q.g.quick=9;e.run>1?s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][e.run]||`${e.run} \u05D1\u05E8\u05E6\u05E3!`,1.1,"#ff8a4a"):e.kills>=C&&(s.shout(`${C} \u05DE\u05D8\u05E8\u05D5\u05EA!`,1.8,"#ffd45e"),C+=C<50?10:25),m<0&&(m=7,Ue.say(N.k==="panz"?"f_tank":D(["f_hit1","f_hit2","f_hit3"])))},update(N,Z){m-=N;for(let O=M.length-1;O>=0;O--){let P=M[O],X=P.men.filter(L);P.t+=N,P.quick-=N;let ee=X[0]||P.men[0],G=T(ee.p.x,ee.p.z);if(!X.length||G>3300&&P.t>10){for(let oe of P.men)L(oe)&&(oe.state="gone");M.splice(O,1),B(750,1700);continue}G<460&&P.kind==="road"&&p.copy(ee.p).sub(t.p).dot(t.vel)>0&&(P.quick<0&&G<330&&m<0&&ee.k==="jeep"&&(m=9,Ue.say("f_run")),P.quick=Math.max(P.quick,2));let q=P.top*(P.quick>0&&P.kind==="road"?1.5:1);if(P.v+=Ee(q-P.v,-6*N,4*N),P.kind==="road"){P.s+=P.v*N;for(let oe=0;oe<6&&P.path[P.path.length-1].s<P.s+40;oe++)W(P);P.path.length>900&&P.path[400].s<P.s-200&&(P.path.splice(0,400),P.i=0)}else P.kind==="field"&&(P.s+=P.v*P.way*N,P.s>P.len&&(P.way=-1),P.s<0&&(P.way=1));for(let oe of X){oe.flash=Math.max(0,oe.flash-N*5),$(oe,N);let ne=oe.p.distanceToSquared(t.p)<81e4;if(ne&&P.v>3&&P.kind!=="stand"&&Math.random()<N*(oe.k==="panz"||P.quick>0?7:3)&&n.puff(c.copy(oe.p).addScaledVector(oe.fw,-_t[oe.k].len*.45).add(j(ie(-1,1),.5,ie(-1,1))),j(ie(-1,1),1.6,ie(-1,1)),1.1,ie(5,8),ie(1.4,2.4),{c:[.34,.28,.2],a:.34,drag:1}),oe.burning&&Math.random()<N*12&&n.puff(c.copy(oe.p).add(j(ie(-1,1),2.4,ie(-1,1))),p.set(0,5,0).addScaledVector(oe.v2,.6),1.1,3.4,.45,{kind:1,a:1,drag:.3}),oe.k==="post")ae(oe,N,Z);else if(oe.k==="panz"&&(oe.gun-=N)<0&&P.kind==="field"&&(oe.gun=ie(4,9),p.set(0,3,-7.2).multiplyScalar(ti).applyQuaternion(oe.q).add(oe.p),ne||oe.p.distanceToSquared(t.p)<4e6)){n.boom(p.clone(),oe.fw.clone().multiplyScalar(14),.42),Ue.boom(c.copy(p).sub(t.p),.5);let he=oe.p.clone().addScaledVector(oe.fw,ie(300,420)).add(j(ie(-50,50),0,ie(-50,50)));l(.7,()=>Pe(he,.8))}}}if((b-=N)<0){b=ie(1.2,4);let O=H(v.s,P=>P,350,1500);Pe(j(O[0]+ie(-20,20),0,O[1]+ie(-20,20)),ie(.8,1.4))}for(let O of g){if(O.t+=N,O.rest)continue;O.v.y-=13*N,O.p.addScaledVector(O.v,N),O.q.premultiply(f.setFromAxisAngle(O.ax,O.w*N));let P=r.h(O.p.x,O.p.z)+.3;O.p.y<P?(O.p.y=P,O.v.y<-5?(n.puff(O.p,j(0,5,0),3,11,2,{c:[.24,.19,.14],a:.5}),O.v.y*=-.25,O.w*=.5):(O.v.y=0,O.w*=Math.exp(-N*6)),O.v.x*=Math.exp(-N*2.4),O.v.z*=Math.exp(-N*2.4),O.v.lengthSq()<.4&&O.t>2&&(O.rest=!0)):Math.random()<N*14&&n.puff(O.p,p.copy(O.v).multiplyScalar(.6),1,3.6,.5,{kind:1,a:.9})}},draw(N,Z){let O=(P,X,ee)=>{_.copy(P.p),_.y+=.12,_.x+=.9,_.z-=.65,y.shadow(_,Math.atan2(P.fw.x,P.fw.z),ee,X,.6)};for(let P of M)for(let X of P.men){if(!L(X))continue;let ee=X.p.distanceToSquared(N);ee>9e6||(X.k==="post"?Z.put("gun",X.p,X.aimq,N,X,ti):X.k==="panz"?Z.put("tiger",X.p,X.q,N,X,ti):d.put(X.k,X.p,X.q,N,X,ti),ee<17e5&&O(X,_t[X.k].len/2+.3,(X.k==="panz"?2.4:1.7)*ti))}for(let P of g)P.k==="post"?Z.put("gun",P.p,P.q,N,{soot:1},ti):P.k==="panz"?Z.put("tiger",P.p,P.q,N,{soot:1},ti):d.put(P.k,P.p,P.q,N,{soot:1},ti)},begin(){d?.begin()},last(){d?.end()},hide(){M=[],g=[],d&&(d.begin(),d.end())}},Pe=(N,Z)=>{N.y=r.h(N.x,N.z)+1,n.boom(N,j(0,6,0),Z),Ue.boom(p.copy(N).sub(t.p),.6*Z),i.dirt(N,6,.7*Z),y.hole(N,4*Z)},ae=(N,Z,O)=>{p.copy(t.p).sub(N.p);let P=p.length();if(f.setFromAxisAngle(vd,Math.atan2(-p.x,-p.z)),N.aimq.slerp(f,Jt(Z,3)),N.gun-=Z,!O||P>1300||P<70||N.gun>0)return;N.burst||(N.burst=Math.round(ie(7,13))),N.gun=.085,--N.burst<=0&&(N.burst=0,N.gun=ie(2.5,6));let X=N.burst%2?1:-1;o.set(X*.62,2.4+(N.burst%4>1?.4:0),-2.2).multiplyScalar(ti).applyQuaternion(N.aimq).add(N.p),u(o,j(),640,7,0,"flak")};return ue}var iu=j(0,1,0);var Zt={hall:{h:[27,21.6,62],hp:130,pts:1500,k:3.4,name:"\u05D0\u05D5\u05DC\u05DD \u05D4\u05E8\u05DB\u05D1\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!"},shop:{h:[24,27,42],hp:110,pts:1200,k:3.2,name:"\u05D1\u05D9\u05EA \u05DE\u05DC\u05D0\u05DB\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!"},main:{h:[23,40,24],hp:160,pts:1800,k:3.6,name:"\u05D4\u05D1\u05E0\u05D9\u05D9\u05DF \u05D4\u05E8\u05D0\u05E9\u05D9 \u05E7\u05E8\u05E1!"},brick:{h:[10.5,27,31],hp:100,pts:1e3,k:3,name:"\u05DE\u05E4\u05E2\u05DC \u05D4\u05DC\u05D1\u05E0\u05D9\u05DD \u05E7\u05E8\u05E1!"},cool:{h:[24,58,24],hp:130,pts:1500,k:3.4,name:"\u05DE\u05D2\u05D3\u05DC \u05E7\u05D9\u05E8\u05D5\u05E8 \u05E7\u05E8\u05E1!"},stack:{h:[4,74,4],hp:55,pts:900,k:1.8,name:"\u05D0\u05E8\u05D5\u05D1\u05D4 \u05E0\u05D5\u05E4\u05DC\u05EA!"},silo:{h:[13,21,13],hp:50,pts:1e3,k:4.6,fuel:!0,name:"\u05DE\u05DB\u05DC \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},ball:{h:[17,18,10.7],hp:55,pts:1200,k:4.8,fuel:!0,name:"\u05DE\u05DB\u05DC\u05D9 \u05D2\u05D6 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D5!"},still:{h:[8,30,24],hp:90,pts:1200,k:3.4,fuel:!0,name:"\u05D1\u05D9\u05EA \u05D4\u05D6\u05D9\u05E7\u05D5\u05E7 \u05E2\u05D5\u05DC\u05D4 \u05D1\u05D0\u05E9!"},acid:{h:[5.5,22,12],hp:55,pts:900,k:3,fuel:!0,name:"\u05DE\u05DB\u05DC\u05D9 \u05D4\u05D7\u05D5\u05DE\u05E6\u05D4 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D5!"},nest:{h:[3,5,3.6],hp:30,pts:900,k:1.7,gun:[0,5.6,-3.5],name:"\u05EA\u05D5\u05EA\u05D7 \u05E0\u05F4\u05DE \u05D4\u05D5\u05E9\u05DE\u05D3!"},tank:{h:[2.8,4,6],hp:22,pts:600,k:1.7,extra:!0,name:"\u05D8\u05E0\u05E7 \u05D4\u05D5\u05E9\u05DE\u05D3!"},des:{h:[7,12,70],up:[5,27,22,-4],hp:210,pts:3e3,k:3.6,ship:!0,gun:[0,12,12],name:"\u05DE\u05E9\u05D7\u05EA\u05EA \u05D8\u05D5\u05D1\u05E2\u05EA!"},bism:{h:[17,14,118],up:[11,46,42,0],hp:400,pts:6e3,k:5,ship:!0,gun:[0,24,-20],name:"\u05D0\u05D5\u05E0\u05D9\u05D9\u05EA \u05D4\u05DE\u05E2\u05E8\u05DB\u05D4 \u05D8\u05D5\u05D1\u05E2\u05EA!"},trans:{h:[11.6,20,61],hp:150,pts:2e3,k:3.8,ship:!0,name:"\u05D0\u05D5\u05E0\u05D9\u05D9\u05EA \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D8\u05D5\u05D1\u05E2\u05EA!"},land:{h:[8,9,23],hp:48,pts:900,k:2.4,ship:!0,name:"\u05E0\u05D7\u05EA\u05EA \u05D8\u05D5\u05D1\u05E2\u05EA!"},barge:{h:[8.6,9,30],hp:52,pts:1e3,k:2.8,ship:!0,name:"\u05D3\u05D5\u05D1\u05E8\u05EA \u05D8\u05E0\u05E7\u05D9\u05DD \u05D8\u05D5\u05D1\u05E2\u05EA!"},hang:{h:[27,21,31],hp:110,pts:1500,k:3.3,name:"\u05D4\u05D0\u05E0\u05D2\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3!"},hut:{h:[10,10,22],hp:50,pts:800,k:2.2,name:"\u05E6\u05E8\u05D9\u05E3 \u05D4\u05D5\u05E9\u05DE\u05D3!"},bunk:{h:[15,11,15],hp:90,pts:1500,k:2.7,gun:[0,9,0],name:"\u05D1\u05D5\u05E0\u05E7\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3!"},ctrl:{h:[15,25,11],hp:80,pts:1500,k:2.8,name:"\u05DE\u05D2\u05D3\u05DC \u05D4\u05E4\u05D9\u05E7\u05D5\u05D7 \u05E7\u05E8\u05E1!"},radar:{h:[16,29,16],hp:50,pts:1500,k:2.4,name:"\u05D4\u05DE\u05DB\u05F4\u05DD \u05D4\u05D5\u05E9\u05DE\u05D3!"},pk_he:{h:[20,8,16],hp:30,pts:900,k:2.3,fuel:!0,name:"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D7\u05D5\u05E0\u05D4 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},pk_ju:{h:[19,8,14],hp:30,pts:900,k:2.3,fuel:!0,name:"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D7\u05D5\u05E0\u05D4 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},pk_fw:{h:[8,6,7],hp:18,pts:700,k:1.6,name:"\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D7\u05D5\u05E0\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!"},lorry:{h:[3.2,7,9],hp:12,pts:500,k:1.6,extra:!0,name:"\u05DE\u05E9\u05D0\u05D9\u05EA \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D4!"}},bd=1.35;for(let i of["hall","shop","main","brick","cool","stack","silo","ball","still","acid"])Zt[i].h=Zt[i].h.map(e=>e*bd);for(let i in Zt){let{h:e,up:t}=Zt[i];_t[i]={car:!0,site:!0,len:e[2]*2,span:Math.hypot(...e),mid:[0,e[1]*.5,0],hits:[[0,e[1]/2,0,e[0],e[1]/2,e[2],"body"],...t?[[0,t[1]/2,t[3],t[0],t[1]/2,t[2],"body"]]:[]]}}function Ml(i,e){let{G:t,me:n,fx:s,on:r,L:a,shake:l,after:u,shoot:h,fires:p}=i,c=j(),o=j(),_=j(),f=j(),E=new At,v=x=>x.state==="fly",d=0,y=0,M={cars:[],wrecks:[],get head(){return M.cars.find(v)||M.cars[0]},dir:x=>x.copy(e.way),nearest(x){let b=null,m=1e9;for(let S of M.cars)if(v(S)){let C=S.p.distanceTo(x);C<m&&(m=C,b=S)}return b&&{f:b,r:m}},make(x,b={}){let m={k:x,car:!0,big:!0,site:!0,extra:Zt[x].extra,p:j(),v2:j(),fw:j(0,0,-1),q:new At,qi:new At,aimq:new At,state:"fly",wound:0,flash:0,soot:0,gun:ie(2,5),burst:0,seed:ie(0,9),...b};return M.cars.push(m),m},dist(x,b){c.copy(b).sub(x.p).applyQuaternion(x.qi);let m=Zt[x.k].h;return c.x-=Ee(c.x,-m[0],m[0]),c.z-=Ee(c.z,-m[2],m[2]),c.y-=Ee(c.y,0,m[1]),c.length()},hurt(x,b,m){if(v(x)){if(x.flash=.35,x.wound+=b/(Zt[x.k].hp*Math.min(e.tough||9,a().tough)),x.soot=Ee(x.wound*.75),b>8&&m&&x.wound<1){let S=m.clone();u(.1,()=>s.boom(S,j(0,6,0),.8)),(x.burns||=[]).push(S.clone().sub(x.p).applyQuaternion(x.qi)),x.burns.length>4&&x.burns.shift()}x.wound>=1&&M.kill(x)}},kill(x){if(!v(x))return;let b=Zt[x.k];x.state="gone",x.burst=0,x.extra?t.tanks=(t.tanks||0)+1:t.left--,t.kills++,t.down++,t.run=t.t-(t.lastKill??-99)<9?(t.run||1)+1:1,t.lastKill=t.t,t.score+=b.pts*Math.min(t.run,5),Ue.down(),r.pulse(.9,160);let m=x.p.clone().add(j(0,b.h[1]*.45,0)),S=m.distanceTo(n.p);s.boom(m,j(0,6,0),b.k),Ue.boom(c.copy(m).sub(n.p),b.k>2.5?1.7:1.2),l(m,200+b.k*90),s.chunk(m,j(0,16,0),14,2.4,34),S<900&&b.k>3&&t.left%3===0&&(t.slow=Math.max(t.slow||0,.5)),!t.left&&!x.extra&&(t.slow=1.6);let C=(A,D,L,F,k=1)=>{for(let W=0;W<A;W++)u(L+W*F,()=>{let U=j(ie(-.8,.8)*b.h[0],ie(.1,k)*b.h[1],(W/Math.max(1,A-1)*2-1)*b.h[2]*.85).applyQuaternion(x.q).add(x.p);s.boom(U,j(0,7,0),D*ie(.8,1.25)),Ue.boom(c.copy(U).sub(n.p),.8)})};if(b.fuel?C(5,2.3,.15,.14,1.8):b.h[2]>20&&C(b.ship?5:4,b.ship?1.9:1.7,.2,.24,.7),e.wreck(x,b,M),b.fuel){for(let A of M.cars)if(v(A)&&A!==x){let D=M.dist(A,x.p);D<42&&u(.45+D*.008,()=>M.hurt(A,Zt[A.k].hp*Math.min(e.tough||9,a().tough)*(Zt[A.k].fuel?1:.45),null))}}r.shout(!t.left&&!x.extra?e.all:b.name+(x.extra?"":` \u05E0\u05E9\u05D0\u05E8\u05D5 ${t.left}`),1.9,"#ffd45e"),t.left===1&&!x.extra?Ue.say(e.key+"_last",!0):t.left&&Ue.say(e.talk(x,d++)),t.run>1&&t.left&&u(.7,()=>r.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][t.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.2,"#ff8a4a"))},update(x,b){y-=x;for(let m of M.cars)if(v(m)){if(m.flash=Math.max(0,m.flash-x*5),e.move?.(m,x),m.burns)for(let S of m.burns)Math.random()<x*7&&(o.copy(S).applyQuaternion(m.q).add(m.p),s.puff(o,c.set(1,7,0).addScaledVector(m.v2,.6),2.2,7,ie(.4,.7),{kind:1,a:1,drag:.3}),Math.random()<.3&&s.puff(o,c.set(2,9,0),3,17,3.5,{a:.55}));Zt[m.k].gun&&g(m,x,b)}if(e.live?.(x,b,M),t.mode==="fly"&&!t.closing&&t.left<=0&&i.finish(!0),b&&y<0){for(let m of M.cars)if(v(m)&&Zt[m.k].h[2]>18&&M.dist(m,n.p)<13){y=9,t.score+=300,t.shake=Math.max(t.shake,.35),r.pulse(.8,180),r.shout("\u05DE\u05E2\u05D1\u05E8 \u05E0\u05DE\u05D5\u05DA! +300",1.2,"#7dffb0");break}}}};Object.defineProperties(M,Object.getOwnPropertyDescriptors(e.own));let g=(x,b,m)=>{c.copy(n.p).sub(x.p);let S=c.length();if(E.setFromAxisAngle(iu,Math.atan2(-c.x,-c.z)),x.aimq.slerp(E,Jt(b,3.2)),x.gun-=b,x.flash>0&&(x.gun=Math.max(x.gun,1.6),x.burst=0),!m||t.calm>0||S>1e3||S<90||x.gun>0)return;if(!x.burst){if(t.guns>=(t.level>1&&!t.soft?2:1)||t.rest>0)return;x.burst=Math.round(ie(8,13))}t.guns++,x.gun=.075,--x.burst<=0&&(x.burst=0,x.gun=ie(3,6),t.rest=[2.2,1.5,.8][t.level]);let C=Zt[x.k].gun;if(_.set(...C).applyQuaternion(Zt[x.k].ship?x.q:x.aimq).add(x.p),_.x+=x.burst%2?1:-1,h(_,x.v2,640,a().aim*1.5,.55,"flak"),x.burst===1&&S<850&&n.p.y-x.p.y>80){let A=o.copy(n.p).addScaledVector(n.vel,1.1).add(f.randomDirection().multiplyScalar(75)).clone();u(.8,()=>s.flak(A))}};return M}var ys=j(-2250,0,6775),Fv=[322,184],Ov=[["hall",-205,78,1],["hall",-205,-22,1],["shop",-52,78,1],["shop",-52,-22,1],["main",60,78,0],["brick",58,-18,1],["brick",122,82,0],["cool",246,118,0],["cool",246,34,0],["stack",118,-14,0],["stack",118,-40,0],["stack",118,-66,0],["still",172,82,0],["acid",172,14,0],["silo",168,-58,0],["silo",218,-58,0],["silo",168,-112,0],["silo",218,-112,0],["ball",278,-84,1]],kv=[[-296,146],[60,-152],[296,160],[-130,-152],[286,-152],[4,150],[-296,-140]];function Md(i){let{G:e,me:t,fx:n,W:s,fires:r}=i,a=j(),l=new At,u=new At,h=null,p=null,c=null,o=null,_=[],f,E=0,v=(d,y,M,g)=>{d.p.set(ys.x+y,0,ys.z+M);let[x,,b]=Zt[d.k].h,m=g?b:x,S=g?x:b,C=1e9;for(let[A,D]of[[0,0],[-1,-1],[1,-1],[1,1],[-1,1]])C=Math.min(C,s.h(d.p.x+A*m,d.p.z+D*S));d.p.y=C,d.q.setFromAxisAngle(iu,g*Math.PI/2+0),d.qi.copy(d.q).invert(),d.turned=g};return f=Ml(i,{way:j(1,0,.55).normalize(),key:"p",all:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E2\u05DC \u05D4\u05D5\u05E9\u05DE\u05D3!",talk:(d,y)=>d.k==="stack"?"p_stack":Zt[d.k].fuel?"p_tank":d.k==="nest"?"t_flak":["p_hit1","p_hit2"][y%2],wreck(d,y){let M=d.p,g=d.k==="nest"||d.k==="tank";if(h.hole(M,8+y.k*5),f.wrecks.push({k:d.k,p:M.clone(),q:d.q.clone(),t:0,side:Math.random()<.5?1:-1,ax:j(ie(-1,1),0,ie(-1,1)).normalize(),low:y.fuel?.16:.2,turned:d.turned}),r.length<8&&!g&&r.push({p:M.clone().add(j(0,4,0)),t:80,n:0,k:y.fuel?1.7:1.2}),!g)for(let x=0;x<12;x++)i.after(.2+x*.13,()=>{let b=j(ie(-1,1)*y.h[0],2,ie(-1,1)*y.h[2]).applyQuaternion(d.q).add(M);n.puff(b,j(ie(-14,14),ie(4,12),ie(-14,14)),9,ie(28,46),ie(3,6),{c:[.42,.37,.31],a:.7,drag:1.1})})},live(d,y){for(let M of f.wrecks){if(M.k==="stack"&&M.t<3.1&&M.t+d>=3.1){for(let g=0;g<9;g++){let x=j(M.ax.z,0,-M.ax.x).multiplyScalar(-(g/8)*70).add(M.p);x.y=s.h(x.x,x.z)+2,n.puff(x,j(ie(-9,9),ie(3,9),ie(-9,9)),6,ie(20,32),ie(3,5),{c:[.42,.36,.3],a:.7,drag:1.2})}Ue.boom(a.copy(M.p).sub(t.p),1.1),i.shake(M.p,420)}M.t+=d}if(E-=d,E<0){E=.5;for(let M of f.cars)M.state==="fly"&&(M.k==="stack"||M.k==="cool")&&n.puff(a.copy(M.p).add(j(0,Zt[M.k].h[1]+3,0)),j(4,7,2),M.k==="cool"?24:5,M.k==="cool"?60:34,9,M.k==="cool"?{c:[.8,.82,.84],a:.32,drag:.05}:{c:[.1,.095,.09],a:.55,drag:.05})}},own:{get R(){return h},get ready(){return!!h},equip(d,y,M,g){h=d,p=y,c=M,o=Bv(g,s,d)},start(){n.clear(),h.clean(),e.tanks=0,f.cars=[],f.wrecks=[];for(let[d,y,M,g]of Ov)v(f.make(d),y,M,g);for(let[d,y]of kv.slice(0,[4,5,7][e.level]))v(f.make("nest"),d,y,0);for(let d=0;d<12;d++)v(f.make("tank"),-262+d*19,d%2?-92:-96,0);return e.togo=0,f.cars},get part(){let d=f.cars.filter(y=>!y.extra);return d.length?Math.round(d.filter(y=>y.state==="gone").length/d.length*100):0},show(d){o&&(o.visible=d)},begin(){},draw(d){if(!h)return;h.begin(),p.begin(),c.begin();let y=(M,g,x,b)=>M==="nest"?p.put("gun",g,b.aimq||x,d,b,2):M==="tank"?p.put("tiger",g,x,d,b,1.5):c.put(M,g,x,d,b,bd);for(let M of f.cars){if(M.state!=="fly")continue;y(M.k,M.p,M.q,M);let[g,x,b]=Zt[M.k].h,m=M.turned;a.copy(M.p),a.y+=.7,a.x+=x*.42,a.z-=x*.3,h.shadow(a,0,(m?b:g)+x*.4,(m?g:b)+x*.28,.5)}for(let M of f.wrecks){let g=Ee(M.t/2.4),x=g*g;if(M.k==="stack"){let b=Ee(M.t/3.1);u.setFromAxisAngle(M.ax,b*b*b*1.54).multiply(M.q),y(M.k,M.p,u,{soot:.8})}else M.k==="nest"||M.k==="tank"?(l.setFromAxisAngle(M.ax,g*.5),y(M.k,M.p,u.copy(l).multiply(M.q),{soot:1})):(l.setFromAxisAngle(M.ax,x*.07*M.side),a.copy(M.p),a.y-=x*1.5,y(M.k,a,u.copy(l).multiply(M.q),{soot:lt(.6,1,g),sy:lt(1,M.low,x)}))}},last(){p?.end(),c?.end()},hide(){o&&(o.visible=!1),p&&(p.begin(),p.end()),c&&(c.begin(),c.end())}}}),f}function Bv(i,e,t){let n=new An,[s,r]=Fv,a=60,l=36,u=[],h=[],p=[];for(let _=0;_<=l;_++)for(let f=0;f<=a;f++){let E=(f/a*2-1)*s,v=(_/l*2-1)*r;u.push(ys.x+E,t.h(ys.x+E,ys.z+v)+.35,ys.z+v),h.push(E,v)}for(let _=0;_<l;_++)for(let f=0;f<a;f++){let E=_*(a+1)+f;p.push(E,E+a+1,E+1,E+1,E+a+1,E+a+2)}let c=new Xt;c.setAttribute("position",new gt(u,3)),c.setAttribute("uv",new gt(h,2)),c.setIndex(p);let o=new ut(c,Ot("varying vec2 vU;","vP=position-uO; vU=uv;",`vec2 p=vU; float n=ns(vec3(p*.06,1.)), n2=ns(vec3(p*.5,3.)), n3=ns(vec3(p*2.1,5.)); vec3 t=mix(vec3(.20,.19,.17),vec3(.32,.305,.275),n*.6+n2*.4)*(.84+.3*n3); vec2 q=abs(fract(p/7.5)-.5); float fw=max(fwidth(p.x),fwidth(p.y)); t*=1.-.22*smoothstep(.47,.5,max(q.x,q.y))*smoothstep(1.4,.2,fw); float road=max(smoothstep(8.,7.,abs(p.y-28.)),max(smoothstep(6.5,5.5,abs(p.x-7.)),max(smoothstep(6.5,5.5,abs(p.x-143.)),smoothstep(6.5,5.5,abs(p.y+122.))))); t=mix(t,vec3(.085,.083,.08)*(.8+.4*n2),road*.85); { float a1=abs(fract(p.x/5.)-.5), ln=smoothstep(.06,.02,a1)*step(-112.,p.y)*step(p.y,-78.)*step(p.x,-40.); t=mix(t,vec3(.5,.48,.4),ln*.35*smoothstep(1.2,.3,fw)); } t=mix(t,vec3(.05,.045,.04),smoothstep(.62,.85,ns(vec3(p*.045,9.)))*.55); vec2 e=vec2(${s}.,${r}.)-abs(p); float ed=min(e.x,e.y)+(n2-.5)*7.; al=smoothstep(0.,6.,ed); float gr=smoothstep(26.,8.,ed)*smoothstep(.4,.6,n2*.6+n*.4); t=mix(t,vec3(.085,.105,.045),gr*.8); c=t*(SC*uSun.y*.62+vec3(.36,.47,.66)*.9); c=air(c,vP);`,{blend:wn,vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*1.006,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}));return o.frustumCulled=!1,o.renderOrder=-4.8,n.add(o),n.visible=!1,i.add(n),n}var nu=j(600,0,3300),ii=j(-.22,0,-.975).normalize(),ma=j().crossVectors(ii,iu).normalize(),ga=4700,zv=[["bism",0,0],["des",-210,60],["des",210,90],["land",-95,190],["land",95,205],["barge",0,240],["trans",-200,330],["trans",200,350],["barge",-80,370],["land",60,395],["barge",130,500],["land",-30,510],["des",-300,480],["trans",0,640],["land",-140,570],["barge",260,600],["des",330,420],["land",90,760],["trans",-200,740],["barge",-90,840]];function Sd(i){let{G:e,me:t,fx:n,on:s,W:r,L:a,fires:l}=i,u=j(),h=j(),p=new At,c=new Rn(0,0,0,"YXZ"),o=Math.atan2(-ii.x,-ii.z),_=null,f=null,E=null,v,d=0,y,M,g=null,x={hole(){},clean(){},begin(){},shadow(){},spot:(S,C)=>C.copy(nu).addScaledVector(ii,ga),end:0},b=(S,C)=>{let A=e.t;S.p.copy(nu).addScaledVector(ii,d-S.back).addScaledVector(ma,S.off+Math.sin(A*.11+S.seed)*7);let D=Ee(60/Zt[S.k].h[2],.4,2.2);S.p.y=Math.sin(A*.7+S.seed)*.35*D,c.set(Math.sin(A*.62+S.seed)*.01*D,o+Math.sin(A*.11+S.seed+1.57)*-.03,Math.sin(A*.81+S.seed*2)*.018*D),S.q.setFromEuler(c),S.qi.copy(S.q).invert(),S.fw.copy(ii),S.v2.copy(ii).multiplyScalar(S.v)};v=Ml(i,{way:ii,key:"s",all:"\u05DB\u05DC \u05D4\u05E6\u05D9 \u05D4\u05D5\u05D8\u05D1\u05E2!",talk:(S,C)=>S.k==="bism"?"s_big":S.k==="land"||S.k==="barge"?"s_land":["s_hit1","s_hit2"][C%2],move:b,wreck(S,C){v.wrecks.push({f:S,k:S.k,p:S.p.clone(),q:S.q.clone(),v:S.v2.clone(),t:0,len:S.k==="bism"?30:C.h[2]>40?20:11,roll:ie(.25,.8)*(Math.random()<.5?-1:1),nose:Math.random()<.5?1:-1}),S.k==="bism"&&(Ue.say("s_big",!0),e.slow=Math.max(e.slow||0,1.1))},live(S,C){let A=a().sea;e.mode==="fly"&&(d+=A*S),e.togo=Math.max(0,ga-d);for(let L of v.cars)L.state==="fly"&&(L.v=A);let D=v.cars;for(let L of D)L.state!=="fly"||!["des","bism","trans"].includes(L.k)||Math.random()<S*2.2&&n.puff(h.set(0,L.k==="bism"?44:24,L.k==="des"?8:2).applyQuaternion(L.q).add(L.p),u.set(3,6,1).addScaledVector(L.v2,.4),4,ie(20,32),6,{c:[.07,.068,.066],a:.42,drag:.12});for(let L of v.wrecks){L.t+=S;let F=Ee(L.t/L.len);if(L.t>L.len+6)continue;L.v.multiplyScalar(Math.exp(-S*.25)),L.p.addScaledVector(L.v,S);let k=Zt[L.k];if(Math.random()<S*9&&F<.85&&(h.set(ie(-.6,.6)*k.h[0],k.h[1]*.7,ie(-.7,.7)*k.h[2]).applyQuaternion(L.q).add(L.p),h.y-F*k.h[1]>0&&(h.y-=F*k.h[1],n.puff(h,u.set(1,9,0),4,13,ie(.5,.9),{kind:1,a:1,drag:.3}),n.puff(h,u.set(4,12,2),6,40,6,{a:.6,drag:.1}))),Math.random()<S*8*F&&m(h.set(ie(-1,1)*k.h[0],0,ie(-1,1)*k.h[2]).applyQuaternion(L.q).add(L.p),.7),L.t<L.len*.75&&Math.random()<S*.5){let W=h.set(0,4,ie(-.7,.7)*k.h[2]).applyQuaternion(L.q).add(L.p).clone();n.boom(W,j(0,6,0),ie(1,1.9)),Ue.boom(u.copy(W).sub(t.p),.8)}}e.mode==="fly"&&!e.closing&&(!y&&d>ga/2&&(y=!0,Ue.say("s_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D7\u05D5\u05E3",1.8)),!M&&e.togo<1e3&&(M=!0,Ue.say("s_near",!0),s.shout("\u05D4\u05E6\u05D9 \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D7\u05D5\u05E3!",2.2,"#ff9a7a")),e.togo<=5&&e.left>0&&(Ue.say("s_lose",!0),s.shout("\u05D4\u05E6\u05D9 \u05D4\u05D2\u05D9\u05E2 \u05DC\u05D7\u05D5\u05E3",3,"#ff9a7a"),i.finish(!1)))},own:{get R(){return x},get ready(){return!!_},equip(S,C,A){f=S,E=C,_=su(A,r)},foam:(...S)=>m(...S),start(){n.clear(),e.tanks=0,v.cars=[],v.wrecks=[],d=0,y=M=!1;for(let[S,C,A]of zv.slice(0,a().ships))b(v.make(S,{off:C,back:A,v:a().sea}),0);return e.togo=ga,v.cars},get part(){return 0},show(S){if(_&&S!==_.G.visible){_.G.visible=S;for(let C of r.lands)C.visible=!S;r.noland=S,S?(g=r.h,r.h=_.h):r.h=g}},begin(){},draw(S){if(!_)return;f.begin(),E.begin(),_.begin(S);let C=(A,D,L,F)=>{if(A==="barge")for(let k of[-19,-5,8])f.put("tiger",u.set(0,3.5,k).applyQuaternion(L).add(D),L,S,F,1.35)};for(let A of v.cars)A.state==="fly"&&(E.put(A.k,A.p,A.q,S,A),C(A.k,A.p,A.q,A),_.wake(A.p,o,Zt[A.k].h[0],Zt[A.k].h[2],1));for(let A of v.wrecks){if(A.t>A.len){_.wake(A.p,o,Zt[A.k].h[0]*2.4,Zt[A.k].h[2]*.5,Ee(1-(A.t-A.len)/25)*-1);continue}let D=A.t/A.len,L=D*D,F=Zt[A.k];c.set(A.nose*L*(F.h[2]>40?.34:.6),0,A.roll*Math.min(1,D*1.4)*.8),p.setFromEuler(c),h.copy(A.p),h.y-=L*(F.h[1]*.9+F.h[2]*.5);let k=p.premultiply(A.q);E.put(A.k,h,k,S,{soot:Ee(.5+D)}),C(A.k,h,k,{soot:1}),_.wake(A.p,o,F.h[0]*(1+D),F.h[2],(1-D)*.8)}_.end()},last(){f?.end(),E?.end()},hide(){v.show(!1),f&&(f.begin(),f.end()),E&&(E.begin(),E.end())}}});let m=(S,C=1)=>{for(let A=0;A<4;A++)n.puff(u.set(S.x+ie(-3,3)*C,.5,S.z+ie(-3,3)*C),j(ie(-4,4)*C,ie(12,30)*C,ie(-4,4)*C),2.4*C,ie(9,15)*C,ie(1,1.9),{c:[.75,.8,.84],a:.75,drag:1.5})};return v}function su(i,e,t){let n=t||(x=>x),s=new An;s.visible=!1,i.add(s);let r=x=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${x},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`,a=[0,0,0],l=[],u=72,h=[40,120,350,1e3,3e3,9e3,27e3,85e3];for(let x of h)for(let b=0;b<u;b++){let m=b/u*6.28318;a.push(Math.cos(m)*x,0,Math.sin(m)*x)}for(let x=0;x<u;x++)l.push(0,1+(x+1)%u,1+x);for(let x=0;x<h.length-1;x++)for(let b=0;b<u;b++){let m=1+x*u+b,S=1+x*u+(b+1)%u;l.push(m,S,m+u,S,S+u,m+u)}let p=new Xt;p.setAttribute("position",new gt(a,3)),p.setIndex(l);let c=new ut(p,Ot("","vP=vec3(position.x,-uO.y,position.z);",n(`vec2 w=vP.xz+uO.xz; float d=length(vP), t=uT; vec3 v=vP/d; float f1=smoothstep(2600.,300.,d), f2=smoothstep(700.,60.,d); float n0=ns(vec3(w*.0042,t*.03)), n1=ns(vec3(w*.021+vec2(t*.10,0.),t*.12)); vec2 s=vec2(0.); float ph=n1*5.; s+=vec2(.94,.34)*cos(dot(w,vec2(.94,.34))*.085+t*.95+ph)*.075; s+=vec2(.62,-.78)*cos(dot(w,vec2(.62,-.78))*.13+t*1.2+ph*1.4)*.06; s+=vec2(.99,-.1)*cos(dot(w,vec2(.99,-.1))*.29+t*1.8+ph*2.)*.055*f1; s+=vec2(.3,.95)*cos(dot(w,vec2(.3,.95))*.47+t*2.3+ph*2.6)*.05*f1; ${fs?"s+=(vec2(ns(vec3(w*.8+t*.6,1.)),ns(vec3(w*.8-t*.5,7.)))-.5)*.34*f2; s+=(vec2(ns(vec3(w*.24+t*.3,3.)),ns(vec3(w*.24-t*.25,5.)))-.5)*.22*f1;":"s+=(vec2(n1,ns(vec3(w*.33-t*.3,5.)))-.5)*.26*f1;"} s*=.65+.7*n0; vec3 n=normalize(vec3(-s.x,1.,-s.y)); float nv=max(.02,-dot(n,v)), rough=mix(.30,.12,f1); float F=.02+.98*pow(1.-nv,5.)*(1.-rough*.9); vec3 r=reflect(v,n); r.y=abs(r.y)+.02; vec3 deep=mix(vec3(.010,.050,.075),vec3(.018,.095,.105),n0)*1.25+vec3(.0,.05,.05)*max(0.,s.x*2.+.1)*f1; c=mix(deep,sky(normalize(r)),clamp(F,0.,1.)); float gl=max(dot(normalize(r),uSun),0.); c+=vec3(5.,4.3,3.2)*(pow(gl,mix(70.,420.,f1))*mix(.35,1.5,f1)); vec2 cw=vec2(dot(w,vec2(.94,.34)),dot(w,vec2(-.34,.94))); float cap=smoothstep(.66,1.0,ns(vec3(cw*vec2(.16,.045)+t*.09,t*.2)))*smoothstep(3000.,400.,d); if(cap>.01){ /* torn into strands: turned and bent, so no squares show */ vec2 e=cw*vec2(.42,.17)+vec2(n1,n0)*4.+s*5.; float k1=ns(vec3(e,t*.35)), k2=ns(vec3(mat2(.80,.60,-.60,.80)*e*2.3+k1*.8,t*.5)), k3=ns(vec3(mat2(.36,.93,-.93,.36)*e*5.1+k2*.7,t*.7)); float web=1.-abs(k1*.5+k2*.32+k3*.18-.5)*8.; cap*=mix(.35,smoothstep(0.,1.,web),smoothstep(900.,250.,d)); } c=mix(c,vec3(1.05,1.1,1.15),min(cap*.9,.6)); c=air(c,vP);`),{vend:r("1.0006")}));c.frustumCulled=!1,c.renderOrder=-5,s.add(c);let o=nu.clone().addScaledVector(ii,ga+90),_=(x,b)=>{let m=(k,W)=>{let U=Math.sin(k*127.1+W*311.7)*43758.5453;return U-Math.floor(U)},S=Math.floor(x),C=Math.floor(b),A=x-S,D=b-C,L=A*A*(3-2*A),F=D*D*(3-2*D);return lt(lt(m(S,C),m(S+1,C),L),lt(m(S,C+1),m(S+1,C+1),L),F)},f=(x,b,m)=>{let S=Ee((m-x)/(b-x));return S*S*(3-2*S)},E=(x,b)=>{let m=(_(x*.0011+5,1)-.5)*520*f(250,1500,Math.abs(x)),S=b+m,C=f(500,1500,Math.abs(x));if(S<-60)return-8;let A=-2+f(-60,110,S)*6,D=f(lt(110,25,C),lt(420,70,C),S)*(16+34*C+_(x*.0016,b*.0016)*38);return A+D+f(300,2600,S)*_(x*7e-4+3,b*7e-4)*110},v=(x,b)=>{let m=x-o.x,S=b-o.z,C=m*ii.x+S*ii.z;return C<-400?0:Math.max(0,E(m*ma.x+S*ma.z,C))};if(!t){let x=[],b=[],m=[],S=[];for(let k=0;k<=46;k++)for(let W=0;W<=150;W++){let U=W/150*2-1,T=(U*.25+U*U*U*.75)*16e3,H=k/46,B=-380+H*900+H*H*H*9e3,V=E(T,B);x.push(o.x+ma.x*T+ii.x*B,V,o.z+ma.z*T+ii.z*B),b.push(.5+T/12288*.96,.5+(B-4e3)/12288*.96),m.push(T,B)}for(let k=0;k<46;k++)for(let W=0;W<150;W++){let U=k*151+W;S.push(U,U+1,U+150+1,U+1,U+150+2,U+150+1)}let D=new Xt;D.setAttribute("position",new gt(x,3)),D.setAttribute("uv",new gt(b,2)),D.setAttribute("k",new gt(m,2)),D.setIndex(S),D.computeVertexNormals();let L=e.lands[0].material.uniforms.uA.value,F=new ut(D,Ot("varying vec2 vU,vK; varying vec3 vN;","vP=position-uO; vU=uv; vK=k; vN=normal;","vec3 w=vP+uO, n=normalize(vN); float d=length(vP), n1=ns(vec3(w.xz*.02,1.)), n2=ns(vec3(w.xz*.21,3.)); vec2 uu=abs(fract(vU*.5)*2.-1.); vec3 t=texture2D(uA,uu).rgb*vec3(1.,1.02,.95)*(.85+.3*n2); float y=w.y; vec3 sand=mix(vec3(.55,.46,.31),vec3(.66,.57,.41),n2)*(.85+.25*n1); sand*=mix(.55,1.,smoothstep(.2,2.2,y+n2)); t=mix(sand,t,smoothstep(4.5,8.,y+n1*3.)); t=mix(t,mix(vec3(.62,.60,.52),vec3(.42,.38,.29),n2),smoothstep(.86,.62,n.y)*.9); float nl=max(dot(n,uSun),0.); c=t*(vec3(.34,.42,.58)+SC*nl*.75); float surf=smoothstep(1.5,.0,abs(y-.4-.8*sin(uT*.5+n1*9.)))*smoothstep(.35,.6,n2+.2); c=mix(c,vec3(1.1,1.15,1.2),surf*.8); c=air(c,vP);",{side:Yt,vdef:"attribute vec2 k;",def:"uniform sampler2D uA;",u:{uA:{value:L}}}));F.frustumCulled=!1,F.renderOrder=-5.2,s.add(F)}let d=48,y=bi(d,{iA:4,iB:4}),M=new ut(y.g,Ot("varying vec2 vU; varying vec4 vB;","float W=iB.x*2.+iB.y*1.15, L=iB.y*3.6; vec2 q=vec2(position.x*2.*W,(position.y+.5)*L-iB.y*1.06); float s=sin(iA.w),k=cos(iA.w); vP=vec3(iA.x+q.x*k+q.y*s,.25,iA.z-q.x*s+q.y*k)-uO; vU=q; vB=iB;","float hx=vB.x, hz=vB.y, a=abs(vB.z), z=vU.y, x=abs(vU.x); vec3 w=vP+uO; float n=ns(vec3(w.xz*.22,uT*.5)), n2=ns(vec3(mat2(.80,.60,-.60,.80)*w.xz*.62+n*.8,uT*.9)); n2=n2*.65+.35*ns(vec3(mat2(.36,.93,-.93,.36)*w.xz*1.7+n2*.7,uT*1.3)); float f=0.; if(vB.z>0.){ float back=z+hz, arm=hx*.55+back*.30, wd=1.6+back*.05; f=smoothstep(wd*2.2,0.,abs(x-arm))*smoothstep(hz*3.6,hz*.2,back)*step(0.,back)*.95; float st=smoothstep(hx*(1.+max(0.,z-hz)*.012),hx*.3,x)*smoothstep(hz*.85,hz*1.02,z)*smoothstep(hz*2.5,hz*1.,z); f=max(f,st); f=max(f,smoothstep(hx*1.35,hx*.9,x)*step(-hz,z)*step(z,hz)*.55); } else { float r=length(vec2(vU.x/hx,(z)/hz)); f=smoothstep(1.,.2,r)*.8; } al=clamp(f*(.35+1.1*smoothstep(.3,.7,n*.6+n2*.4)),0.,1.)*a*.9; if(al<.01) discard; c=vec3(1.05,1.12,1.18); c=air(c,vP);",{blend:wn,vdef:"attribute vec4 iA,iB;",side:Yt,vend:r(".9995")}));M.frustumCulled=!1,M.renderOrder=-4.9,s.add(M);let g=0;return{G:s,h:v,begin(){g=0},wake(x,b,m,S,C){g>=d||(y.iA.setXYZW(g,x.x,0,x.z,b),y.iB.setXYZW(g++,m,S,C,0))},end(){y.g.instanceCount=g,y.iA.needsUpdate=y.iB.needsUpdate=!0}}}var Hv=i=>!i.car&&!i.big,wd=[{id:"jeep",n:3,name:"\u05D2\u05F3\u05D9\u05E4\u05D9\u05DD",t:"\u05DC\u05EA\u05E4\u05D5\u05E1 3 \u05D2\u05F3\u05D9\u05E4\u05D9\u05DD!",is:i=>i.k==="jeep"},{id:"truck",n:3,name:"\u05DE\u05E9\u05D0\u05D9\u05D5\u05EA",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05DE\u05E9\u05D0\u05D9\u05D5\u05EA!",is:i=>i.k==="truck"},{id:"panz",n:3,name:"\u05D8\u05E0\u05E7\u05D9\u05DD",t:"\u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 3 \u05D8\u05E0\u05E7\u05D9\u05DD!",is:i=>i.k==="panz"},{id:"rail",n:3,name:"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05E9\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA!",is:i=>i.car&&!i.ground&&!i.site},{id:"fight",n:2,name:"\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1",t:"\u05E7\u05E8\u05D1 \u05D0\u05D5\u05D5\u05D9\u05E8! \u05DC\u05D4\u05E4\u05D9\u05DC 2 \u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1!",is:Hv,air:1},{id:"bomb",n:2,name:"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",t:"\u05DC\u05D4\u05E4\u05D9\u05DC 2 \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD!",is:i=>i.big&&!i.car,air:2}],wr=(...i)=>e=>i.includes(e.k),Vv=[{id:"gun",n:2,name:"\u05EA\u05D5\u05EA\u05D7\u05D9\u05DD",t:"\u05DC\u05D4\u05E9\u05EA\u05D9\u05E7 2 \u05EA\u05D5\u05EA\u05D7\u05D9\u05DD!",is:wr("nest","bunk")},{id:"park",n:3,name:"\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD \u05D7\u05D5\u05E0\u05D9\u05DD",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05DE\u05D8\u05D5\u05E1\u05D9\u05DD \u05E2\u05DC \u05D4\u05E7\u05E8\u05E7\u05E2!",is:wr("pk_he","pk_ju","pk_fw")},{id:"fuel",n:2,name:"\u05DE\u05DB\u05DC\u05D9 \u05D3\u05DC\u05E7",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 2 \u05DE\u05DB\u05DC\u05D9 \u05D3\u05DC\u05E7!",is:wr("silo")},{id:"ship",n:2,name:"\u05D0\u05D5\u05E0\u05D9\u05D5\u05EA",t:"\u05DC\u05D4\u05D8\u05D1\u05D9\u05E2 2 \u05D0\u05D5\u05E0\u05D9\u05D5\u05EA!",is:wr("land","barge","des","trans")},{id:"panz",n:3,name:"\u05D8\u05E0\u05E7\u05D9\u05DD",t:"\u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 3 \u05D8\u05E0\u05E7\u05D9\u05DD!",is:wr("tank")},{id:"truck",n:3,name:"\u05DE\u05E9\u05D0\u05D9\u05D5\u05EA",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05DE\u05E9\u05D0\u05D9\u05D5\u05EA!",is:wr("lorry")},wd.find(i=>i.id==="fight")],Sl={time:12,hit:2};function Td({G:i,me:e,on:t,after:n,call:s}){let r=j(),a="",l=0,u=0,h=0,p=v=>v.state!=="gone"&&v.state!=="fall",c=v=>!!i.order&&i.order.is(v),o=()=>{i.power=1,i.heavy=Sl.time,i.heat=0,i.jam=0,t.shout("\u05D0\u05E9 \u05DB\u05D1\u05D3\u05D4!",1.6,"#ffe28a"),Ue.power(!0),Ue.say("heavy",!0),t.pulse(1,220)},_=v=>{i.heavy>0||i.mode!=="fly"||(i.power=Ee((i.power||0)+v),i.power>=.999&&n(.9,()=>{!(i.heavy>0)&&i.mode==="fly"&&!i.falling&&o()}))},f=()=>{let v=M=>i.foes.filter(g=>p(g)&&M.is(g)&&g.p.distanceTo(e.p)<2600).length,d=(i.soft?Vv:wd).filter(M=>M.id!==a&&(M.air||v(M)>=M.n)),y=d[Math.floor(Math.random()*d.length)];if(!y){l=3;return}a=y.id,u=0,i.order=y,i.got=0,h=6,y.air&&s(y.air),t.shout(y.t,2.6,"#7dffb0"),Ue.say("o_"+y.id,!0)},E=()=>{i.order=null,i.orders++,i.score+=2500,l=7,n(.8,()=>{t.shout("\u05D4\u05E4\u05E7\u05D5\u05D3\u05D4 \u05D1\u05D5\u05E6\u05E2\u05D4!",1.7,"#7dffb0"),Ue.say(i.orders%2?"o_done1":"o_done2",!0)}),i.power=0,n(2.6,()=>{(i.free||i.soft)&&i.mode==="fly"&&!i.closing&&!(i.heavy>0)&&o()})};return{want:c,charge:_,start(){Object.assign(i,{power:0,heavy:0,order:null,got:0,orders:0,top:0,dodged:-9}),l=9,u=0,a=""},count(){for(let v of i.foes)if(!v.told&&!p(v)&&v.wound>=1){if(v.told=!0,i.top=Math.max(i.top,i.run||1),c(v)&&(u=0,++i.got>=i.order.n)){E();continue}_(v.ground||v.extra?.1:v.big?.17:.25)}},dodge(){i.t-i.dodged<2||(i.dodged=i.t,i.score+=200,_(.15),t.shout("\u05D4\u05EA\u05D7\u05DE\u05E7\u05EA!",1,"#a9dcff"))},update(v,d){i.heavy>0&&(i.heavy-=v,i.power=Ee(i.heavy/Sl.time),i.heat=0,i.heavy<=0&&(i.heavy=i.power=0,Ue.power(!1))),!(!(i.free||i.soft)||!d||i.closing)&&(i.order?(i.order.air&&(h-=v)<0&&(h=3,i.foes.some(y=>p(y)&&c(y)&&y.p.distanceTo(e.p)<2300)||s(i.order.air)),(u+=v)>75&&(i.order=null,l=0)):(l-=v)<0&&f())}}}var ru=j(0,1,0),Tr=Math.PI,va=cn||un,Gv=i=>i[Math.floor(Math.random()*i.length)],Mi=(i,e,t)=>{let n=Ee((t-i)/(e-i));return n*n*(3-2*n)},pn=j(600,0,1200),wl=820,Tl=470,El=[-610,-140],Ed=i=>1+.09*Math.sin(2*i+1)+.06*Math.sin(3*i+.5)+.035*Math.sin(5*i+2)+.018*Math.sin(9*i),Ad=`vec2 iq=(w-vec2(${pn.x.toFixed(1)},${pn.z.toFixed(1)}))/vec2(${wl}.,${Tl}.); float ith=atan(iq.y,iq.x), ir=length(iq)/(1.+.09*sin(2.*ith+1.)+.06*sin(3.*ith+.5)+.035*sin(5.*ith+2.)+.018*sin(9.*ith));`,au=(i,e)=>Math.hypot(i/wl,e/Tl)/Ed(Math.atan2(e/Tl,i/wl)),Er=(i,e)=>{let t=(h,p)=>{let c=Math.sin(h*127.1+p*311.7)*43758.5453;return c-Math.floor(c)},n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,l=r*r*(3-2*r),u=a*a*(3-2*a);return lt(lt(t(n,s),t(n+1,s),l),lt(t(n,s+1),t(n+1,s+1),l),u)},Vs=(i,e)=>{let t=au(i,e);if(t>1)return-Mi(1,1.12,t)*9;let n=Math.hypot(i-El[0],e-El[1]),s=64*Mi(200,46,n+(Er(i*.02,e*.02)-.5)*50*Mi(46,90,n))*Mi(1,.9,t),r=Mi(620,540,Math.abs(i))*Mi(320,270,Math.abs(e)),a=(Er(i*.012+3,e*.012)*9+Er(i*.04,e*.04+7)*3)*(1-r);return Mi(1,.86,t)*(6+a*Mi(.98,.8,t))+s},Hs=(i,e)=>Math.max(0,Vs(i-pn.x,e-pn.z)),Al=[["hang",[3,3,3],[[-150,-165],[0,-165],[150,-165]]],["ctrl",[1,1,1],[[262,-140]]],["radar",[1,1,1],[El]],["silo",[4,4,4],[[375,-115],[433,-115],[375,-172],[433,-172]]],["hut",[3,3,4],[[-265,-140],[-312,-140],[-359,-140],[-406,-140]]],["bunk",[2,2,3],[[-250,250],[215,252],[640,30]]],["pk_he",[2,2,3],[[-180,-82],[60,-82],[-60,-82]]],["pk_ju",[1,2,2],[[180,-82],[-300,-70]]],["pk_fw",[2,3,3],[[-245,62],[-205,62],[-165,62]]],["nest",[4,5,7],[[-60,112],[330,92],[-440,70],[525,-70],[130,112],[-215,-225],[470,150]]],["trans",[1,1,1],[[88,585]]]],Rd=[["land",1.3],["des",1.85],["barge",.95],["land",2.35],["land",5.6],["barge",3.6],["des",4.6],["land",.35],["barge",2.9],["des",5.9]],Cd=[6,8,10],Pd=[0,1,2].map(i=>Al.reduce((e,t)=>e+t[1][i],0)+Cd[i]);function Id(i){let{G:e,me:t,fx:n,on:s,W:r,L:a,fires:l,craft:u}=i,h=j(),p=j(),c=new At,o=new At,_=new Rn(0,0,0,"YXZ"),f=null,E=null,v=null,d=null,y=null,M=null,g,x=null,b={},m=0,S=!1,C={hole:(U,T)=>M?.hole(U,T),clean:()=>M?.clean(),begin(){},shadow:(...U)=>M?.shadow(...U),spot:(U,T)=>T.copy(pn),end:0},A=U=>U.startsWith("pk_")&&U.slice(3),D=U=>Zt[U.k].ship,L=(U,T,H)=>{U.p.set(pn.x+T,0,pn.z+H),U.p.y=D(U)?0:Hs(U.p.x,U.p.z)+(A(U.k)?b[A(U.k)]:0),A(U.k)?_.set(0,Tr+T*7%5*.03,0):_.set(0,0,0),U.q.setFromEuler(_),U.qi.copy(U.q).invert()},F=U=>{let T=e.t,H=U.k==="des"?1240:1040,B=U.k==="des"?860:740,V=U.at+T*U.v/950;U.p.set(pn.x+Math.cos(V)*H,Math.sin(T*.7+U.seed)*.3,pn.z+Math.sin(V)*B),U.fw.set(-Math.sin(V)*H,0,Math.cos(V)*B).normalize(),U.yaw=Math.atan2(-U.fw.x,-U.fw.z),_.set(Math.sin(T*.62+U.seed)*.012,U.yaw,Math.sin(T*.8+U.seed*2)*.02),U.q.setFromEuler(_),U.qi.copy(U.q).invert(),U.v2.copy(U.fw).multiplyScalar(U.v)},k=U=>{let H=(U.s0+e.t*13)%1720,B=H>860;U.p.set(pn.x-410+(B?860*2-H:H),0,pn.z+(B?199:211)),U.p.y=Hs(U.p.x,U.p.z)+.3,U.fw.set(B?-1:1,0,0),c.setFromAxisAngle(ru,B?Tr/2:-Tr/2),U.q.copy(c),U.qi.copy(U.q).invert(),U.v2.copy(U.fw).multiplyScalar(13)},W=(U,T=1)=>{for(let H=0;H<4;H++)n.puff(h.set(U.x+ie(-3,3)*T,.5,U.z+ie(-3,3)*T),j(ie(-4,4)*T,ie(12,30)*T,ie(-4,4)*T),2.4*T,ie(9,15)*T,ie(1,1.9),{c:[.75,.8,.84],a:.75,drag:1.5})};return g=Ml(i,{way:j(0,0,-1),key:"i",tough:1,all:"\u05DB\u05DC \u05D4\u05D0\u05D9 \u05E0\u05D5\u05E7\u05D4!",talk:(U,T)=>A(U.k)?"i_plane":Zt[U.k].ship?Gv(["i_ship","s_hit1"]):Zt[U.k].fuel?"p_tank":U.k==="nest"?"t_flak":["i_hit1","i_hit2","p_hit1"][T%3],move:U=>{U.at!==void 0?F(U):U.k==="lorry"&&k(U)},wreck(U,T){let H=U.p.clone(),B={k:U.k,p:H,q:U.q.clone(),v:U.v2.clone(),yaw:U.yaw||0,t:0,side:Math.random()<.5?1:-1,ax:j(ie(-1,1),0,ie(-1,1)).normalize(),low:T.fuel?.16:.25,len:T.h[2]>40?18:10,nose:Math.random()<.5?1:-1,ship:T.ship};if(g.wrecks.push(B),T.ship)return;C.hole(H,7+T.k*4.5);let V=T.h[0]>11;if(l.length<(va?6:9)&&T.k>1.8&&l.push({p:H.clone().add(j(0,3,0)),t:80,n:0,k:T.fuel?1.7:V?1.1:.7}),V)for(let $=0;$<9;$++)i.after(.2+$*.13,()=>{let ue=j(ie(-1,1)*T.h[0],2,ie(-1,1)*T.h[2]).applyQuaternion(B.q).add(H);n.puff(ue,j(ie(-14,14),ie(4,12),ie(-14,14)),8,ie(22,38),ie(3,5),{c:[.5,.44,.34],a:.65,drag:1.1})})},live(U,T){!S&&T&&e.left<=e.all/2&&(S=!0,Ue.say("i_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D0\u05D9 \u05E0\u05E7\u05D9!",1.8,"#7dffb0")),m+=U;for(let H of g.cars)H.state==="fly"&&H.k==="des"&&Math.random()<U*2&&n.puff(p.set(0,24,8).applyQuaternion(H.q).add(H.p),h.set(3,6,1),4,ie(20,30),6,{c:[.07,.068,.066],a:.42,drag:.12});for(let H of g.wrecks){if(H.t+=U,!H.ship||H.t>H.len+6)continue;let B=Zt[H.k],V=Ee(H.t/H.len);if(H.v.multiplyScalar(Math.exp(-U*.25)),H.p.addScaledVector(H.v,U),p.set(ie(-.6,.6)*B.h[0],B.h[1]*(.7-V),ie(-.7,.7)*B.h[2]).applyQuaternion(H.q).add(H.p),p.y>0&&V<.85&&Math.random()<U*9&&(n.puff(p,h.set(1,9,0),4,13,ie(.5,.9),{kind:1,a:1,drag:.3}),n.puff(p,h.set(4,12,2),6,38,6,{a:.6,drag:.1})),Math.random()<U*8*V&&W(p.setY(0),.7),V<.75&&Math.random()<U*.5){let $=p.clone().setY(5);n.boom($,j(0,6,0),ie(1,1.7)),Ue.boom(h.copy($).sub(t.p),.8)}}},own:{get R(){return C},get ready(){return!!f},foam:W,core:pn,from:[1120,-140,215],strip:(U,T)=>{U.p.set(pn.x-330+T*70,0,pn.z+(T?9:-9)),U.p.y=Hs(U.p.x,U.p.z)+5,U.v.set(1,0,0),U.sp=48,U.q.setFromAxisAngle(ru,-Tr/2),U.state="roll",U.st=0,U.side=T?1:-1},equip(U,T,H,B,V){E=U,v=T,y=H,d=B;for(let $ of["he","ju","fw"]){let ue=_i($),Pe=ue.attributes.position,ae=0;for(let N=0;N<Pe.count;N++)ae=Math.min(ae,Pe.getY(N));b[$]=-ae*(_t[$].size||1)+.15}M=Wv(V),f=su(V,r,$=>$.replace("c=mix(deep,sky",`${Ad} float sh=smoothstep(1.42,1.,ir+(n0-.5)*.16); deep=mix(deep,mix(vec3(.018,.155,.17),vec3(.10,.40,.36),sh*sh)*1.15,smoothstep(0.,.55,sh)); c=mix(deep,sky`).replace(/c=air\(c,vP\);$/,"{ float dm=(ir-1.)*560.; float wv=sin(dm*.17+t*.8+n1*5.)*.5+.5, fr=ns(vec3(w*.33,t*.3)); float su=smoothstep(.72,.98,wv)*smoothstep(62.,6.,dm)*smoothstep(.25,.6,fr)+smoothstep(9.,0.,dm+fr*5.-2.); c=mix(c,vec3(1.05,1.1,1.15),clamp(su,0.,1.)*.82); } c=air(c,vP);"))},start(){n.clear(),C.clean(),e.tanks=0,g.cars=[],g.wrecks=[],S=!1;let U=e.soft?0:e.level;for(let[T,H,B]of Al)for(let[V,$]of B.slice(0,H[U]))L(g.make(T),V,$);for(let[T,H]of Rd.slice(0,Cd[U]))F(g.make(T,{at:H,v:T==="des"?12:9}));for(let T=0;T<8;T++)L(g.make("tank"),-160+T*40,160+T%2*7);for(let T=0;T<5;T++)k(g.make("lorry",{s0:T<3?180+T*34:1050+T*34}));return e.togo=0,g.cars},get part(){let U=g.cars.filter(T=>!T.extra);return U.length?Math.round(U.filter(T=>T.state==="gone").length/U.length*100):0},show(U){if(!(!f||U===f.G.visible)){f.G.visible=M.G.visible=U;for(let T of r.lands)T.visible=!U;r.noland=U,U?(x=r.h,r.h=Hs):r.h=x}},begin(){},draw(U){if(!f)return;E.begin(),v.begin(),y.begin(),d.begin(),M.begin(),f.begin(U);let T=(B,V,$)=>{for(let ue of[-19,-5,8])E.put("tiger",h.set(0,3.5,ue).applyQuaternion(V).add(B),V,U,$,1.35)},H=(B,V,$,ue)=>{let Pe=A(B);Pe?u.put(Pe,V,$,U,{soot:ue.soot,flash:ue.flash,dead:[!0,!0]}):B==="nest"?E.put("gun",V,ue.aimq||$,U,ue,2):B==="tank"?E.put("tiger",V,$,U,ue,1.5):B==="lorry"?d.put("truck",V,$,U,ue,ti*1.5):B==="silo"?v.put(B,V,$,U,ue,1.35):Zt[B].ship?(y.put(B,V,$,U,ue),B==="barge"&&T(V,$,ue)):M.put(B,V,$,U,ue)};M.put("pier",h.set(pn.x+60,0,pn.z+520).clone(),o.identity(),U,{});for(let B of g.cars){if(B.state!=="fly")continue;let V=Zt[B.k],[$,ue,Pe]=V.h;if(B.k==="radar"?(c.setFromAxisAngle(ru,m*.5),H(B.k,B.p,c,B)):H(B.k,B.p,B.q,B),V.ship){f.wake(B.p,B.yaw||0,$,Pe,B.at===void 0?.35:1);continue}if(B.k==="radar")continue;if(p.copy(B.p),p.y=Hs(B.p.x,B.p.z)+.45,p.x+=ue*.4,p.z-=ue*.28,A(B.k)){p.copy(B.p),p.y=Hs(B.p.x,B.p.z)+.45,p.x+=1.5,p.z-=1,M.shadow(p,0,$*1.02,Pe*.26,.42),M.shadow(p,0,$*.13,Pe*.95,.42);continue}let ae=B.k==="lorry";M.shadow(p,0,(ae?Pe:$)+ue*.38,(ae?$:Pe)+ue*.26,.5)}for(let B of g.wrecks){let V=Zt[B.k];if(B.ship){if(B.t>B.len){f.wake(B.p,B.yaw,V.h[0]*2.4,V.h[2]*.5,-Ee(1-(B.t-B.len)/25));continue}let Pe=B.t/B.len,ae=Pe*Pe;_.set(B.nose*ae*(V.h[2]>40?.34:.6),0,B.side*Math.min(1,Pe*1.4)*.5),c.setFromEuler(_),p.copy(B.p),p.y-=ae*(V.h[1]*.9+V.h[2]*.5),H(B.k,p.clone(),c.premultiply(B.q).clone(),{soot:Ee(.5+Pe)}),f.wake(B.p,B.yaw,V.h[0]*(1+Pe),V.h[2],(1-Pe)*.8);continue}let $=Ee(B.t/2.2),ue=$*$;c.setFromAxisAngle(B.ax,B.k==="radar"||B.k==="ctrl"?ue*.5:V.h[0]<11?$*.35:ue*.07*B.side),p.copy(B.p),V.h[0]>=11&&(p.y-=ue*1.2),H(B.k,p.clone(),o.copy(c).multiply(B.q),{soot:lt(.7,1,$),sy:V.h[0]>=11||B.k==="hut"?lt(1,B.low,ue):1})}f.end(),M.end()},last(){for(let U of[E,v,y,d])U?.end()},hide(){g.show(!1);for(let U of[E,v,y,d])U&&(U.begin(),U.end())}}}),g}function Wv(i){let e=new An;e.visible=!1,i.add(e);let t=D=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${D},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`,n=(D,L)=>(D.frustumCulled=!1,D.renderOrder=L,e.add(D),D),s=(D,L)=>new gt(L,D),r=11,a=()=>(r=r*16807%2147483647)/2147483647;{let D=va?104:190,L=va?66:120,F=[],k=[];for(let U=0;U<=L;U++)for(let T=0;T<=D;T++){let H=(T/D*2-1)*990,B=(U/L*2-1)*580;F.push(pn.x+H,Vs(H,B),pn.z+B)}for(let U=0;U<L;U++)for(let T=0;T<D;T++){let H=U*(D+1)+T;Math.max(F[H*3+1],F[H*3+4],F[(H+D+1)*3+1],F[(H+D+2)*3+1])<-7||k.push(H,H+D+1,H+1,H+1,H+D+1,H+D+2)}let W=new Xt;W.setAttribute("position",s(3,F)),W.setIndex(k),W.computeVertexNormals(),n(new ut(W,Ot("varying vec3 vN;","vP=position-uO; vN=normal;",`vec3 w3=vP+uO, n=normalize(vN); vec2 w=w3.xz, p=w-vec2(${pn.x.toFixed(1)},${pn.z.toFixed(1)}); ${Ad} float d=length(vP), n1=ns(vec3(w*.017,1.)), n2=ns(vec3(w*.11,3.)), n3=ns(vec3(w*.7,5.)), nf=smoothstep(1400.,150.,d);
      vec3 sand=mix(vec3(.56,.47,.32),vec3(.70,.61,.45),n2)*(.88+.2*n1+.14*(n3-.5)*nf); sand*=mix(.58,1.,smoothstep(.1,1.6,w3.y+n2*.6)); vec3 dry=mix(vec3(.27,.26,.12),vec3(.40,.35,.19),n2*.6+n3*.4), green=mix(vec3(.075,.115,.035),vec3(.15,.185,.07),n3); float gr=smoothstep(.36,.62,n1*.6+n2*.4); vec3 t=mix(dry,green,gr*.85); t=mix(sand,t,smoothstep(.93,.80,ir+(n2-.5)*.10)); vec3 rock=mix(vec3(.30,.255,.205),vec3(.48,.42,.34),ns(vec3(w3.x*.06,w3.y*.35,w3.z*.06)))*(.75+.4*n3); t=mix(t,rock,smoothstep(.90,.72,n.y));
      float fw=max(fwidth(p.x),fwidth(p.y)); float apron=smoothstep(3.,0.,max(abs(p.x)-250.,abs(p.y+92.)-42.)+(n2-.5)*4.); float link=smoothstep(2.,0.,max(min(abs(p.x+240.),abs(p.x-240.))-11.,abs(p.y+40.)-40.)); apron=max(apron,link); apron=max(apron,smoothstep(3.,0.,max(abs(p.x+205.)-62.,abs(p.y-54.)-26.)+(n2-.5)*3.)); t=mix(t,mix(vec3(.33,.315,.28),vec3(.44,.42,.375),n2)*(.85+.25*n3),apron*.93); { vec2 q=abs(fract(p/12.)-.5); t*=1.-.2*apron*smoothstep(.48,.5,max(q.x,q.y))*smoothstep(1.8,.3,fw); }
      float run=smoothstep(1.5,0.,max(abs(p.x-80.)-480.,abs(p.y)-26.)); vec3 tar=mix(vec3(.105,.103,.10),vec3(.17,.165,.155),n2*.6+n3*.4)*(1.-.35*smoothstep(9.,2.,abs(abs(p.y)-5.))*n1); t=mix(t,tar,run); float ln=smoothstep(1.+fw,.6,abs(p.y))*step(.45,fract(p.x/44.))*step(abs(p.x-80.),415.); ln=max(ln,step(abs(abs(p.x-80.)-452.),16.)*step(.5,fract(p.y/6.5))*step(abs(p.y),23.)); ln=max(ln,smoothstep(.9+fw,.4,abs(abs(p.y)-24.5))); t=mix(t,vec3(.62,.60,.54),ln*run*.75*(.6+.5*n3)); 
      float road=smoothstep(1.5,0.,max(abs(p.y-205.)-11.,abs(p.x-20.)-450.)+(n3-.5)); road=max(road,smoothstep(1.5,0.,max(abs(p.x-60.)-7.,abs(p.y-320.)-125.)+(n3-.5))); road=max(road,smoothstep(1.5,0.,max(abs(p.x+480.)-6.,abs(p.y-30.)-180.)+(n3-.5))); road=max(road,smoothstep(1.5,0.,max(abs(p.y+125.)-6.,abs(p.x+440.)-130.)+(n3-.5))); t=mix(t,vec3(.47,.40,.28)*(.8+.35*n2),road*(1.-run)*.85);
      t*=1.-.55*smoothstep(1.,.2,length((p-vec2(404.,-143.))/62.)+(n2-.5)*.5)*.7; float nl=max(dot(n,uSun),0.); c=t*(vec3(.34,.42,.58)+SC*nl*.72); float su=smoothstep(1.1,.0,abs(w3.y-.35-.5*sin(uT*.5+n1*9.)))*smoothstep(.3,.6,n2+.15); c=mix(c,vec3(1.05,1.1,1.15),su*.8); c=air(c,vP);`,{vend:t("1.0015")})),-5.1)}let l=[...Al.flatMap(D=>D[2]),...Array.from({length:8},(D,L)=>[-160+L*40,162])],u=(D,L)=>Math.abs(D-60)>45&&!(Math.abs(D)<600&&L>-245&&L<290)&&l.every(F=>Math.hypot(F[0]-D,F[1]-L)>(F===El?75:95));{let D=[],L=[],F=[],k=($,ue,Pe,ae,N)=>{D.push(...$,...ue,...Pe);for(let Z=0;Z<3;Z++)L.push(...ae),F.push(...N)},W=$=>[$*$*.012,$,0],U=[.2,.155,.105];for(let $=0;$<3;$++)for(let ue=0;ue<5;ue++){let Pe=$*4,ae=Pe+4,[N,Z]=[ue/5*6.283,(ue+1)/5*6.283],O=.52-$*.1,P=O-.1,X=(G,q,oe)=>{let ne=W(G);return[ne[0]+Math.cos(q)*oe,ne[1],Math.sin(q)*oe]},ee=[Math.cos((N+Z)/2),.1,Math.sin((N+Z)/2)];k(X(Pe,N,O),X(ae,N,P),X(ae,Z,P),ee,U),k(X(Pe,N,O),X(ae,Z,P),X(Pe,Z,O),ee,U)}let T=W(12);for(let $=0;$<9;$++){let ue=$/9*6.283+$%2*.2,Pe=Math.cos(ue),ae=Math.sin(ue),N=$%2?1.6:.7,Z=(G,q,oe)=>[T[0]+Pe*G-ae*oe,T[1]+q,ae*G+Pe*oe],O=[.1,.155,.04],P=[.17,.22,.07],X=[Z(0,0,0),Z(2.6,N,0),Z(5.4,N*.4-.8,0),Z(7,N*.1-3,0)],ee=[.15,1.15,.95,.1];for(let G=0;G<3;G++)for(let q of[-1,1]){let oe=X[G],ne=X[G+1],he=[2.6,5.4,7],ve=Z([0,2.6,5.4][G],X[G][1]-T[1]-ee[G]*.45,q*ee[G]),xe=Z(he[G],X[G+1][1]-T[1]-ee[G+1]*.45,q*ee[G+1]),Ae=[Pe*.2-ae*q*.4,.9,ae*.2+Pe*q*.4];k(oe,ne,xe,Ae,G?P:O),k(oe,xe,ve,Ae,G?P:O)}}let H=[],B=va?150:330;for(let $=0;$<9e3&&H.length<B*4;$++){let ue=(a()*2-1)*900,Pe=(a()*2-1)*520,ae=au(ue,Pe);if(ae>.95||ae<.5||!u(ue,Pe)||Er(ue*.013+9,Pe*.013)<.42)continue;let N=Vs(ue,Pe);Math.abs(Vs(ue+6,Pe)-N)+Math.abs(Vs(ue,Pe+6)-N)>5||H.push(pn.x+ue,N-.3,pn.z+Pe,Math.floor(a()*60)+.6+a()*.39)}let V=new Fn;V.setAttribute("position",s(3,D)),V.setAttribute("nor",s(3,L)),V.setAttribute("col",s(3,F)),V.setAttribute("iT",new fn(new Float32Array(H),4)),n(new ut(V,Ot("varying vec3 vN,vC;","float an=floor(iT.w)*.1047, z=fract(iT.w)*1.35, s=sin(an),k=cos(an); vec3 p=position; float sw=smoothstep(3.,13.,p.y); p.xz+=sw*vec2(sin(uT*1.1+iT.x),cos(uT*.9+iT.z))*.28; p*=z; mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*p+iT.xyz-uO; vN=R*nor; vC=col;","vec3 n=normalize(vN); float nl=abs(dot(n,uSun))*.75+.15; c=vC*(vec3(.40,.50,.62)*.8+SC*nl*.75); c=air(c,vP);",{side:Yt,vdef:"attribute vec3 nor,col; attribute vec4 iT;"})),-6)}{let D=new Is(1,va?1:2),L=[],F=D.attributes.position;for(let W=0;W<F.count;W++){let U=.72+.5*Er(F.getX(W)*1.7+5,F.getY(W)*1.7+F.getZ(W)*1.3+9);F.setXYZ(W,F.getX(W)*U,F.getY(W)*U,F.getZ(W)*U)}D.computeVertexNormals();for(let W=0;W<26;W++){let U=2.3+a()*2.6,T=1+a()*.06,H=Ed(U)*T,B=Math.cos(U)*wl*H,V=Math.sin(U)*Tl*H;L.push(pn.x+B,a()*2,pn.z+V,5+a()*13)}let k=new Fn;k.setAttribute("position",F),k.setAttribute("nor",D.attributes.normal),k.setAttribute("iT",new fn(new Float32Array(L),4)),n(new ut(k,Ot("varying vec3 vN;","float s=sin(iT.x),k=cos(iT.x); mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*(position*vec3(1.,.8,1.)*iT.w)+iT.xyz-uO; vN=R*nor;","vec3 w=vP+uO,n=normalize(vN); vec3 t=mix(vec3(.22,.19,.155),vec3(.45,.39,.31),ns(w*vec3(.1,.5,.1)))*(.7+.5*ns(w*.8)); t*=mix(.35,1.,smoothstep(.5,3.,w.y)); c=t*(vec3(.34,.42,.58)+SC*max(dot(n,uSun),0.)*.72); c=mix(c,vec3(1.05,1.1,1.15),smoothstep(1.3,.2,w.y+ns(w*.5+uT*.3)*1.2)*.8); c=air(c,vP);",{vdef:"attribute vec3 nor; attribute vec4 iT;"})),-6)}let h={},p=D=>{let L=[],F=[],k=[],W=j(),U=j(),T=(Pe,ae,N=0,Z)=>{W.set(...Pe[1]).sub(U.set(...Pe[0]));let O=W.cross(j(...Pe[2]).sub(U)).normalize().toArray();for(let P of Pe.length===3?[0,1,2]:[0,1,2,0,2,3])L.push(...Pe[P]),F.push(...Z?Z[P]:O),k.push(...ae,N)};D(T,(Pe,ae,N,Z,O,P,X,ee)=>{let[G,q,oe,ne,he,ve]=[Pe-Z,Pe+Z,ae,ae+O,N-P,N+P];T([[G,oe,ve],[q,oe,ve],[q,ne,ve],[G,ne,ve]],X,ee),T([[q,oe,he],[G,oe,he],[G,ne,he],[q,ne,he]],X,ee),T([[q,oe,ve],[q,oe,he],[q,ne,he],[q,ne,ve]],X,ee),T([[G,oe,he],[G,oe,ve],[G,ne,ve],[G,ne,he]],X,ee),T([[G,ne,ve],[q,ne,ve],[q,ne,he],[G,ne,he]],X,ee)});let B=new Fn,V=8,$={};B.setAttribute("position",s(3,L)),B.setAttribute("nor",s(3,F)),B.setAttribute("col",s(4,k));for(let Pe of["r0","r1","r2","dm"])$[Pe]=new fn(new Float32Array(V*4),4),$[Pe].setUsage(Hn),B.setAttribute(Pe,$[Pe]);B.instanceCount=0;let ue=n(new ut(B,c),-6);return{g:B,t:$,m:ue,n:0,M:V}},c=Ot("varying vec3 vN,vL; varying vec4 vC,vD;","mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor; vL=position; vC=col; vD=dm;","vec3 n=normalize(gl_FrontFacing?vN:-vN), t=vC.rgb; float k=vC.a, n1=ns(vL*.35), n2=ns(vL*vec3(1.6,.5,1.6)), f=fwidth(vL.z); t*=.72+.35*n1+.25*n2; float ro=.75; vec3 f0=vec3(.03); if(k>.2&&k<.4){ t*=1.-.30*smoothstep(.25,.5,abs(fract(vL.z/1.3)-.5))*smoothstep(.9,.15,f); t=mix(t,vec3(.23,.12,.06),smoothstep(.60,.82,ns(vL*vec3(.4,.9,.4)))*.55); ro=.55; } else if(k>.5&&k<.7){ t=vec3(.03,.05,.06); ro=.12; f0=vec3(.10); } t*=mix(.55,1.,smoothstep(0.,5.,vL.y)); t=mix(t,vec3(.012),clamp(vD.y*(.6+.4*n1),0.,.95)); c=lit(vP,n,t,ro,f0,1.,1.)+vec3(1.,.8,.5)*vD.z; c=air(c,vP);",{side:Yt,vdef:"attribute vec3 nor; attribute vec4 col,r0,r1,r2,dm;"}),o=[.3,.31,.24],_=[.5,.47,.4],f=[.035,.035,.035],E=(D,L,F,k,W,U,T)=>{let H=V=>{let $=V/W*Tr;return[-Math.cos($)*L,Math.sin($)**.8*F]},B=V=>{let $=V/W*Tr;return[-Math.cos($)*.8,Math.sin($),0]};for(let V=0;V<W;V++){let $=H(V),ue=H(V+1),Pe=B(V),ae=B(V+1);D([[$[0],$[1],k],[ue[0],ue[1],k],[ue[0],ue[1],-k],[$[0],$[1],-k]],U,.3,[Pe,ae,ae,Pe]);for(let N of[k,-k])D([[$[0],0,N*.995],[ue[0],0,N*.995],[ue[0],ue[1],N*.995],[$[0],$[1],N*.995]],U.map(Z=>Z*.9),.3,Array(4).fill([0,0,Math.sign(N)]))}D([[-L*T[0],0,k],[L*T[0],0,k],[L*T[0],F*T[1],k],[-L*T[0],F*T[1],k]],f,0,Array(4).fill([0,0,1]))};h.hang=p((D,L)=>{E(D,27,21,30,16,o,[.72,.68]);for(let F of[-1,1])L(F*23.2,0,31,3.6,13,.6,[.36,.36,.28],.3);for(let F of[-10,0,10])L(F,0,30.2,.35,14.2,.3,[.2,.2,.16])}),h.hut=p((D,L)=>{E(D,10,10,22,10,[.36,.35,.27],[.22,.55]);for(let F of[-1,1])L(F*5.4,4,22,1.3,2.4,.25,f,.6)}),h.bunk=p((D,L)=>{let F=[.58,.55,.47],k=[[17,0],[14,6.5],[13,7.5]],W=(U,T)=>[[-U,T,U],[U,T,U],[U,T,-U],[-U,T,-U]];for(let U=0;U<2;U++){let T=W(...k[U]),H=W(...k[U+1]);for(let B=0;B<4;B++)D([T[B],T[(B+1)%4],H[(B+1)%4],H[B]],F)}D(W(13,7.5),F),L(0,7.5,-1,8,3.4,8,F);for(let[U,T,H,B]of[[0,7.2,6,1],[0,-9.2,6,1],[7.2,-1,1,6],[-7.2,-1,1,6]])L(U,8.4,T,H,1.3,B,f,.6);L(0,8.6,11,.5,.9,5.5,[.1,.1,.1])}),h.ctrl=p((D,L)=>{let F=[.62,.58,.48];L(0,0,0,15,9,11,F),L(0,9,0,15.6,.8,11.6,[.4,.38,.33]),L(0,9.8,0,7.5,9,7.5,F),L(0,18.8,0,9.4,5,9.4,f,.6),L(0,23.8,0,10.4,1.2,10.4,[.38,.36,.31]),L(4,25,4,.22,11,.22,[.5,.12,.08]);for(let k of[-10,-5,0,5,10])for(let W of[11.05,-11.05])L(k,3,W,1.4,3,.1,f,.6);L(0,18.2,0,11,.6,11,[.4,.38,.33])}),h.radar=p((D,L)=>{let F=[.16,.17,.13];L(0,0,0,6,5,6,[.52,.49,.42]),L(0,5,0,.9,6,.9,F);for(let k=0;k<=6;k++)L(-15+k*5,8,0,.3,21,.3,F);for(let k=0;k<=6;k++)L(0,8+k*3.4,0,15.3,.5,.3,F);for(let k=0;k<6;k++)for(let W of[0,1,2])L(-12.5+k*5,10+W*6.8,1.6,1.7,.3,.2,[.6,.58,.5])}),h.pier=p((D,L)=>{L(0,3.2,0,11,1.4,118,[.42,.36,.27],.3);for(let k=-110;k<=112;k+=18)for(let W of[-1,1])L(W*9,-6,k,.9,9.4,.9,[.16,.13,.1]);for(let[k,W]of[[-5,60],[-5,48],[-5.5,20],[-5,74]])L(k,4.6,W,3,4,4,[.33,.29,.17]);for(let k of[40,95])L(-7,4.6,k,1.2,17,1.2,[.15,.16,.15]),L(4,20,k,13,1,.7,[.15,.16,.15])});let v=90,d=new Fn,y=new Mn(2,2),M=new fn(new Float32Array(v*4),4),g=new fn(new Float32Array(v*4),4);d.setIndex(y.index),d.setAttribute("position",y.attributes.position);for(let D of[M,g])D.setUsage(Hn);d.setAttribute("iA",M),d.setAttribute("iB",g);let x=n(new ut(d,Ot("varying vec2 vU; varying float vK;","vec2 f=vec2(sin(iB.x),cos(iB.x)); vP=iA.xyz-uO+vec3(f.x*position.y*iB.z+f.y*position.x*iB.y,0.,f.y*position.y*iB.z-f.x*position.x*iB.y); vU=position.xy; vK=iB.w; ","if(vK<0.){ vec3 w=vP+uO; float r=length(vU)+(ns(w*.45)-.5)*.5+(ns(w*1.6)-.5)*.2; al=smoothstep(.95,.35,r)*.92; c=mix(vec3(.012),vec3(.09,.066,.045),smoothstep(.30,.62,r)); c=air(c,vP)*al; } else { vec2 q=abs(vU); al=smoothstep(1.,.62,q.x)*smoothstep(1.,.72,q.y)*vK; c=vec3(0.); }",{side:Yt,blend:Pn,vdef:"attribute vec4 iA,iB;"})),-4),b=[],m=0,S=new bt,C=j(1,1,1),A=j();return{G:e,hole(D,L){let F=Hs(D.x,D.z);F<.8||(b.unshift([D.x,F+.5,D.z,Math.random()*6,L]),b.length=Math.min(b.length,30))},clean(){b.length=0},begin(){m=0;for(let D in h)h[D].n=0},shadow(D,L,F,k,W){m>=v||(M.setXYZW(m,D.x,D.y,D.z,0),g.setXYZW(m++,L,F,k,W))},put(D,L,F,k,W){let U=h[D];if(!U||U.n>=U.M)return;S.compose(A.copy(L).sub(k),F,C.set(1,W.sy??1,1));let T=S.elements,H=U.n++;U.t.r0.setXYZW(H,T[0],T[4],T[8],T[12]),U.t.r1.setXYZW(H,T[1],T[5],T[9],T[13]),U.t.r2.setXYZW(H,T[2],T[6],T[10],T[14]),U.t.dm.setXYZW(H,0,W.soot||0,W.flash||0,0)},end(){for(let D in h){let L=h[D];L.g.instanceCount=L.n,L.m.visible=L.n>0;for(let F in L.t)L.t[F].needsUpdate=!0}for(let D of b){if(m>=v)break;M.setXYZW(m,D[0],D[1],D[2],0),g.setXYZW(m++,D[3],D[4],D[4],-1)}d.instanceCount=m,x.visible=m>0,M.needsUpdate=g.needsUpdate=!0}}}function Ld(){let e=Object.assign(document.createElement("canvas"),{width:720,height:720}),t=e.getContext("2d"),n=t.createImageData(720,720),s=2150/720;for(let r=0;r<720;r++)for(let a=0;a<720;a++){let l=(a-360)*s,u=(r-720/2)*s,h=au(l,u),p=Vs(l,u),c=Er(l*.02,u*.02)*20,o=(Vs(l+9,u+9)-p)*5,_=(r*720+a)*4,f=h>1?[lt(150,88,Mi(1,1.4,h)),lt(180,122,Mi(1,1.4,h)),lt(168,130,Mi(1,1.4,h))]:h>.9?[226,211,166]:[142+c-o,140+c-o,98+c*.6-o];h<1&&Math.abs(u)<26&&Math.abs(l-80)<480?f=[74,72,68]:h<1&&Math.abs(l)<250&&Math.abs(u+92)<42&&(f=[178,170,150]),n.data.set([...f,255],_)}t.putImageData(n,0,0),t.fillStyle="#3f3a30";for(let[r,,a]of Al)if(!["trans","nest"].includes(r))for(let[l,u]of a){let h=r==="hang"?20:11;t.fillRect(720/2+l/s-h/2,720/2+u/s-h/2,h,h)}t.fillRect(720/2+49/s,720/2+402/s,22/s,236/s),t.strokeStyle=t.fillStyle="#c3240f";for(let[r,a]of Rd.slice(0,7)){let l=360+Math.cos(a)*1010/s,u=720/2+Math.sin(a)*720/s;t.beginPath(),t.ellipse(l,u,r==="des"?24:14,8,Math.atan2(Math.cos(a)*.72,-Math.sin(a)),0,7),t.fill()}return t.lineWidth=10,t.beginPath(),t.ellipse(720/2,720/2,314,186,.03,.2,6.6),t.stroke(),{c:e,a:[720/2,720/2],b:[720/2,720/2],N:720}}var dn=j(0,1,0),Ar=Math.PI/180,ou=2250,Gs=18370,Rl=j(12442,0,13517).normalize(),Qt=Rl.clone(),Si=j(),Ws=new At,Dd=830,qs=i=>{Qt.copy(i),Si.crossVectors(Qt,dn).normalize(),Ws.setFromAxisAngle(dn,Math.atan2(-Qt.x,-Qt.z))};qs(Rl);var Rr=[{name:"\u05E7\u05DC",duel:[4,2],n:6,more:6,waves:4,pair:1,aim:3.4,hurt:.55,lives:4,help:5,need:[44,12],slow:66,cars:"LFBTPBBFPTBPBT",rail:15,ships:11,sea:10,tough:.75},{name:"\u05E8\u05D2\u05D9\u05DC",duel:[5,2],n:8,more:8,waves:4,pair:2,aim:2.5,hurt:.9,lives:3,help:4,need:[58,16],slow:72,cars:"LFBTPBFPBTBPBFBTP",rail:17,ships:15,sea:12,tough:1},{name:"\u05E7\u05E9\u05D4",duel:[6,3],n:9,more:9,waves:5,pair:2,aim:2.1,hurt:1,lives:3,help:2.8,need:[76,21],slow:77,cars:"LFBTPBFPBTPFBBTPFBTB",rail:20,ships:20,sea:14,tough:1.25}],qv=[[0,0,0],[-68,-6,58],[68,10,64],[-140,20,125],[140,-10,118],[-205,14,190],[205,2,184],[-72,40,180],[72,-26,188]];function Nd(i,e,t,n){let s=j(),r=j(),a=j(),l=j(),u=new At,h=new At,p=new bt,c={p:j(),q:Ws.clone(),v:130,vel:j(),roll:0,pit:0,yaw:0,thr:.75,pull:1,bank:0},o={mission:1,mode:"menu",kind:"p51",level:1,t:0,hull:100,heat:0,jam:0,rockets:6,lives:3,kills:0,down:0,left:0,togo:Gs,foes:[],score:0,shots:0,hits:0,mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,calm:0},_=!1,f=0,E=0,v=!1,d=0,y=0,M=0,g=[],x=[],b=[],m=[],S=[],C=0,A=0,D=0,L=0,F=0,k=j(),W=[],U,T,H=0,B=0,V=null,$=()=>o.mission>1,ue=()=>Rr[o.free||o.soft?0:o.level],Pe=()=>_t[o.kind],ae=(w,re)=>W.push([w,re]),N=(w,re)=>re.set(0,0,-1).applyQuaternion(w),Z=()=>{g=[],x=[],o.stopped=!1,m=[],S.length=0,W=[],t.clear(),V=null,o.tips=null,o.slow=0,o.run=0,o.lastKill=-99,o.lever=0,o.tanks=0,o.duel=0,f=0,v=!1,di.start(),Object.assign(o,{falling:0,rest:4,foes:[],mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,heat:0,jam:0})},O=(w=1e3)=>{let re=$()&&o.mode!=="menu";if(re)o.free||qs(Me.dir(s)),k.copy((Me.nearest(c.p)?.f||Me.head).p),Je()?c.p.copy(k.copy(Me.core||(Me===ct?ys:Me.head.p))).setY(i.h(k.x,k.z)).addScaledVector(Qt,-(Me.from?.[0]||900)).addScaledVector(Si,Me.from?.[1]||-330).addScaledVector(dn,Me.from?.[2]||210):c.p.copy(k).addScaledVector(Qt,-760).addScaledVector(Si,-430).addScaledVector(dn,175);else{let ye=w<=1e3;c.p.copy(k).addScaledVector(Qt,ye?-470:-w).addScaledVector(dn,ye?-62:95)}c.q.copy(Ws),!re&&w<=1e3&&c.q.multiply(u.setFromAxisAngle(s.set(1,0,0),.1)),re&&(p.lookAt(c.p,s.copy(k).add(j(0,30,0)),dn),c.q.setFromRotationMatrix(p)),c.v=150,c.roll=c.pit=c.yaw=0,o.hull=Pe().hull,o.rockets=Pe().rockets,o.heat=0,o.calm=3,V&&(t.drop(V),V=null)},P=w=>{let re=w>2&&w<7?"ju":"he",ye=qv[w];return{k:re,big:!0,slot:ye,p:j(),v:j(),q:Ws.clone(),qi:new At,hp:{body:120,e0:27,e1:27,w0:62,w1:62},dead:[!1,!1],burn:[0,0],soot:0,flash:0,broken:0,seed:ie(0,9),gun:ie(1,4),trails:[null,null],state:"fly"}},X=(w,re)=>({k:w,big:!1,p:j().copy(c.p).setY(Math.max(c.p.y,i.h(c.p.x,c.p.z)+260)).addScaledVector(Qt,1500+re*120).addScaledVector(Si,(re?1:-1)*190).addScaledVector(dn,130),v:Qt.clone().multiplyScalar(-1),sp:150,q:new At().setFromAxisAngle(dn,Math.atan2(Qt.x,Qt.z)),qi:new At,hp:{body:_t[w].hp,wing:20},dead:[!1],burn:[0],soot:0,flash:0,broken:0,seed:ie(0,9),gun:0,trails:[null],state:"come",st:0,side:re?1:-1,bank:0}),ee=()=>{if(Z(),o.free=o.mission===9,o.soft=o.mission===5&&!!o.fun,at(),Xe.R?.show($()&&!Tt()),Je()&&Me.show(!0),o.free)return he();if($())return G();qs(Rl),Me.hide(),L=0,F=6,U=T=!1,B=0,k.copy(ji).addScaledVector(Qt,-Gs).setY(ou),Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,togo:Gs,lives:ue().lives,won:!1,planes:1}),o.foes=Array.from({length:ue().n},(w,re)=>P(re)),o.left=o.all=ue().n+ue().more,y=ue().more,M=3.2,O(),ce(),we.n=0,ae(1.2,()=>{Ue.say("start",!0),n.shout("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05EA \u05DB\u05D5\u05DC\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D2\u05E9\u05E8!",3.6)})},G=()=>{L=0,F=24,Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:ue().lives,won:!1,planes:1}),o.foes=[...Me.start()],o.left=o.all=o.foes.filter(w=>!w.extra).length,O(),o.calm=5,ce(),we.n=0,ae(1.2,()=>{if(Je()){Ue.say(Me===ct?"p_start":Me===yt?"i_start":"s_start",!0),n.shout(Me===ct?"\u05D4\u05DE\u05E4\u05E2\u05DC \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05EA \u05DB\u05D5\u05DC\u05D5!":Me===yt?o.soft?"\u05D4\u05D0\u05D9 \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!":"\u05D4\u05D0\u05D9 \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05E0\u05E7\u05D5\u05EA \u05D0\u05D5\u05EA\u05D5 \u05DE\u05DB\u05DC \u05D0\u05D5\u05D9\u05D1!":"\u05D4\u05E6\u05D9 \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05D8\u05D1\u05D9\u05E2 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D7\u05D5\u05E3!",3.6);return}Ue.say("t_start",!0),n.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05D5\u05EA\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05EA\u05D7\u05E0\u05D4!",3.6),Ue.whistle?.(s.copy(Me.head.p).sub(c.p))})},q=j(),oe=0,ne=0,he=()=>{F=14,L=0,Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:0,won:!1,planes:1,togo:0,left:0,all:0}),Me.start(),qs(Me.dir(s)),o.foes=[...Me.cars],O(),$t.start(),oe=5,ne=0,ce(),we.n=0,ae(1.2,()=>{Ue.say("f_start",!0),n.shout("\u05D4\u05DB\u05D5\u05DC \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",3.6,"#7dffb0"),Ue.whistle?.(s.copy(Me.head.p).sub(c.p))})},ve=w=>w.state!=="gone"&&w.state!=="fall",xe=(w,re)=>{Me.update(w,re),$t.update(w,re);let ye=Me.cars.some(se=>se.state==="fly"),nt=Me.head;(!ye||o.togo<=5||nt.state==="gone"&&o.t-Me.halt>50&&nt.p.distanceTo(c.p)>1500)&&(ne+=w)>(ye?.1:14)&&(ne=0,o.foes=o.foes.filter(se=>!Me.cars.includes(se)),o.foes.push(...Me.start(!1)),Ue.whistle?.(s.copy(Me.head.p).sub(c.p)),n.shout("\u05E8\u05DB\u05D1\u05EA \u05D7\u05D3\u05E9\u05D4 \u05D9\u05E6\u05D0\u05D4 \u05DC\u05D3\u05E8\u05DA",1.8,"#ffd45e"));let Rt=o.foes.filter(se=>se.big&&!se.car&&ve(se));if(Rt.length){if(k.addScaledVector(Qt,62*w),k.distanceTo(c.p)>6500)for(let se of Rt)se.state="gone",se.trails.forEach(rt=>t.drop(rt));oe=22}else if((oe-=w)<0&&re){_&&(s.copy(N(c.q,r)).setY(0),s.lengthSq()>.05&&qs(s.normalize().clone())),k.copy(c.p).addScaledVector(Qt,_?1e3:1500).addScaledVector(Si,ie(-200,200)).setY(i.h(c.p.x,c.p.z)+(_?380:520)),_=!1;for(let se of[0,1,2]){let rt=P(se);o.foes.push(rt),qe(rt,.01)}n.shout("\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DE\u05E2\u05DC\u05D9\u05DA!",1.6,"#ffd45e")}if(!o.foes.filter(se=>!se.big&&!se.car&&ve(se)).length&&re&&(F-=w)<0){for(let se=0;se<2;se++)o.foes.push(X(se?"bf":"fw",se));F=16,n.shout("\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1! \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E8\u05D3\u05D5\u05E3 \u05D0\u05D7\u05E8\u05D9\u05D4\u05DD",1.8,"#ff9a7a")}o.foes=o.foes.filter(se=>se.state!=="gone"||Me.cars.includes(se))},Ae=()=>{Z(),o.free=o.soft=!1,Xe.R?.show(!1),Me.hide(),Me=Xe,$t.hide(),qs(Rl),k.copy(ji).addScaledVector(Qt,-Gs).setY(ou),o.mode="menu",O(1500)},He=()=>{let w=["kill1","kill2","kill3"][B++%3];Ue.say(w)},We=(w,re)=>{if(!(w.state==="fall"||w.state==="gone")){if(w.how=re,o.down+=w.big?1:0,o.kills++,o.run=o.t-(o.lastKill??-99)<11?(o.run||1)+1:1,o.lastKill=o.t,o.score+=(w.big?1e3:600)*o.run,Ue.down(),o.left===1&&w.big&&!o.free?o.slow=1.5:w.p.distanceTo(c.p)<420&&re!=="fall"&&(o.slow=Math.max(o.slow||0,.5)),o.free?(n.shout(w.big?"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC!":"\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.8,"#ffd45e"),w.big?He():Ue.say("fighter")):w.big?(o.left--,n.shout(o.left?`\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC! \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.left}`:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5!",2.2,"#ffd45e"),o.left===1?Ue.say("last",!0):o.left&&(re==="wing"?Ue.say("wing"):He())):(n.shout("\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.6,"#ffd45e"),Ue.say("fighter")),o.run>1&&(o.left||o.free)&&ae(.75,()=>n.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][o.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.3,"#ff8a4a")),n.pulse(.7,120),re==="blow"){t.boom(w.p,w.v2||w.v,w.big?3.3:1.6),Ue.boom(s.copy(w.p).sub(c.p),w.big?1.5:1),je(w.p,w.big?260:140);for(let ye of[1,2])m.push(Qe(w,ye,w.big?40:28));if(w.state="gone",w.big)for(let ye of o.foes)ye!==w&&ye.big&&ye.state==="fly"&&ye.p.distanceTo(w.p)<62&&mt(ye,"body",16,ye.p);w.trails.forEach(ye=>t.drop(ye));return}if(w.state="fall",w.ft=0,w.big)for(let ye=0,nt=2+Math.floor(ie(0,3));ye<nt;ye++)ae(.7+ye*.55+ie(0,.4),()=>{w.state==="fall"&&t.jump(l.set(0,-1.5,1).applyQuaternion(w.q).add(w.p),w.vel)});if(w.spin=j(ie(-.25,-.12),ie(-.2,.2),ie(.3,.9)*(Math.random()<.5?-1:1)),re==="wing"){let ye=w.broken===1?1:2;m.push(Qe(w,ye,9)),w.spin.z=(ye===1?1:-1)*ie(2.2,3.4),w.spin.x=-.35,t.boom(a.set((ye===1?-1:1)*_t[w.k].span*.45,0,_t[w.k].eng[0][2]+2).applyQuaternion(w.q).add(w.p),w.v2||w.v,.75),Ue.boom(s.copy(w.p).sub(c.p),.9)}w.vel=(w.v2||w.v).clone(),w.trails[0]||(w.trails[0]=t.trail({w0:w.big?2.4:1.1,w1:w.big?26:13,life:13,a:.85}))}},Qe=(w,re,ye)=>({k:w.k,p:w.p.clone(),q:w.q.clone(),v:(w.v2||w.v).clone().multiplyScalar(.75).add(j((re===1?-1:1)*ye,ie(4,12),0).applyQuaternion(w.q)),a:j().randomDirection(),w:ie(2,5),only:re,t:9}),je=(w,re)=>{let ye=Ee(1-w.distanceTo(c.p)/re);o.shake=Math.max(o.shake,ye),o.flash=Math.max(o.flash,ye*1.4),ye>.1&&n.pulse(ye,200)},mt=(w,re,ye,nt)=>{if(w.car)return(w.ground?$t:Me).hurt(w,ye,nt);if(w.flash=.5,w.state==="fall"){w.extra=(w.extra||0)+ye,w.extra>(w.big?22:8)&&w.ft>.5&&(t.boom(w.p,w.vel,w.big?1.8:1),Ue.boom(s.copy(w.p).sub(c.p),1.2),je(w.p,200),o.score+=200,w.trails.forEach(Te=>t.drop(Te)),w.state="gone");return}let Rt=ye/ue().need[w.big?0:1];if(w.wound=(w.wound||0)+Rt,w.last=re,w.big){let Te=re==="e1"||re==="w1"?1:re==="e0"||re==="w0"||Math.random()<.5?0:1;re[0]==="e"&&(w.eng=(w.eng||0)+Rt),!w.trails[Te]&&w.wound>.22&&!w.trails[1-Te]&&(w.trails[Te]=t.trail({w0:1.2,w1:13,life:7,a:.55,c:[.3,.3,.3]})),!w.burn[0]&&!w.burn[1]&&(w.eng>.22||w.wound>.55)&&(w.dead[Te]=!0,w.burn[Te]=.01,w.soot=1,o.score+=150,t.boom(a.set(..._t[w.k].eng[Te]).applyQuaternion(w.q).add(w.p),w.v2,.42),Ue.boom(s.copy(w.p).sub(c.p),.55),t.drop(w.trails[Te]),w.trails[Te]=t.trail({w0:1.8,w1:20,life:10,a:.85}))}else!w.trails[0]&&w.wound>.3&&(w.trails[0]=t.trail({w0:.5,w1:6,life:5,a:.6,c:[.2,.2,.2]}),w.soot=.5);w.wound>=1&&te(w)},te=w=>{let re=w.last||"body";re[0]==="w"||Math.random()<.2?(w.broken=re==="w0"?1:re==="w1"?2:Math.random()<.5?1:2,We(w,"wing")):We(w,re==="body"&&Math.random()<.65?"blow":"fall")},zt=(w,re,ye,nt)=>{s.copy(re).sub(w.p);let Rt=_t[w.k].span+4+nt;r.copy(ye).sub(re);let Te=r.length(),se=Ee(-s.dot(r)/(Te*Te));if(a.copy(s).addScaledVector(r,se).lengthSq()>Rt*Rt)return null;s.applyQuaternion(w.qi),r.applyQuaternion(w.qi);let rt=null,Ze=2;for(let Ut of _t[w.k].hits){let Mt=0,dt=1;for(let jt=0;jt<3;jt++){let tn=s.getComponent(jt)-Ut[jt],Sn=r.getComponent(jt),In=Ut[jt+3]+nt;if(Math.abs(Sn)<1e-6){Math.abs(tn)>In&&(Mt=9);continue}let I=(-In-tn)/Sn,J=(In-tn)/Sn;I>J&&([I,J]=[J,I]),Mt=Math.max(Mt,I),dt=Math.min(dt,J)}Mt<=dt&&Mt<Ze&&!(Ut[6]==="w0"&&w.broken===1)&&!(Ut[6]==="w1"&&w.broken===2)&&(Ze=Mt,rt=Ut[6])}return rt&&[rt,Ze]},pt=(w,re,ye="")=>{o.free||o.soft||o.calm>0||o.mode!=="fly"||o.falling||o.immune||(o.hull-=w*ue().hurt,(o.by??={})[ye]=(o.by[ye]||0)+w*ue().hurt,o.hurt=1,o.from=re,o.shake=Math.max(o.shake,.28),Ue.clang(.6+w*.1),n.pulse(.8,70),Math.random()<.35&&n.hole(),o.hull<Pe().hull*.35&&!o.warned?(o.warned=!0,Ue.say("smoke",!0),n.shout("\u05D4\u05DE\u05D8\u05D5\u05E1 \u05E2\u05E9\u05DF! \u05DC\u05D4\u05EA\u05E8\u05D7\u05E7 \u05E8\u05D2\u05E2",2,"#ff9a7a")):o.hull<Pe().hull*.8&&!o.told&&(o.told=!0,Ue.say($()?"t_hurt":"hurt")),o.hull<=0&&Vt())},Vt=()=>{o.falling=.01,Ue.say("down",!0),n.shout("\u05E0\u05E4\u05D2\u05E2\u05EA!",2,"#ff8a6a"),t.boom(s.copy(c.p).addScaledVector(N(c.q,r),9).add(j(0,-2,0)),c.vel,.6),Ue.boom(j(0,-2,-9),1.2),o.shake=1},Ge=()=>{if(o.falling=0,o.lives--,o.warned=o.told=!1,n.whole(),o.lives<=0){Nt(!1,"\u05D0\u05D6\u05DC\u05D5 \u05D4\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD"),o.dark=1,O(1800);return}O(850),o.dark=1,o.calm=5,Ue.say("again",!0),n.shout(`\u05DE\u05D8\u05D5\u05E1 \u05D7\u05D3\u05E9. \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.lives}`,2.4)},Nt=(w,re="")=>{if(o.mode==="end"||o.closing)return;o.closing=!0,o.won=w,o.why=re;let ye=()=>{o.closing=!1,o.mode="end",w&&(o.score+=Math.round(o.togo/1e3)*250+o.lives*500);let nt="air-best-"+["","","t","p","s","i"][o.mission]+(o.soft?"f":o.level);o.stars=w?[!0,o.lives>=ue().lives,o.top>=3]:[!1,!1,!1];{let Rt="air-star-"+o.mission+(o.soft?"f":o.level),Te=o.stars.filter(Boolean).length;Te>+(localStorage.getItem(Rt)||0)&&localStorage.setItem(Rt,Te)}o.best=+(localStorage.getItem(nt)||0),o.record=o.score>o.best,o.record&&localStorage.setItem(nt,o.best=o.score),n.end()};w?(Ue.say(["","win","t_win","p_win","s_win","i_win"][o.mission],!0),ae(5,ye)):ae(re?1.2:7,ye)},tt=()=>{o.bombed=!0,Ue.say("lose",!0),n.shout("\u05D4\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8",3,"#ff9a7a");let w=o.left;for(let re=0;re<4+w*3;re++)ae(2.2+re*.28+ie(0,.2),()=>{let ye=ji.clone().add(j(ie(-190,190),0,ie(-190,190)));ye.y=i.h(ye.x,ye.z)+6,t.boom(ye,j(),3.4),Ue.boom(s.copy(ye).sub(c.p),1.6),re%3===0&&S.push({p:ye,t:50,n:0,k:2.4})});Nt(!1)},qe=(w,re)=>{let ye=w.slot,nt=o.t*.5+w.seed;r.copy(k).addScaledVector(Si,ye[0]+Math.sin(nt*.9)*2.5).addScaledVector(dn,ye[1]+Math.sin(nt*1.3)*2).addScaledVector(Qt,-ye[2]),w.v2===void 0&&(w.p.copy(r),w.v2=j(),w.lag=0);let Rt=(w.burn[0]>0)+(w.burn[1]>0);if(w.lag+=Rt*re*5,r.addScaledVector(Qt,-w.lag).addScaledVector(dn,-w.lag*.5),w.v2.copy(r).sub(w.p).divideScalar(Math.max(re,.001)).clampLength(0,130),w.p.copy(r),u.setFromAxisAngle(s.set(0,0,1),Math.sin(nt*.7)*.035+(w.burn[0]>0?.13:0)-(w.burn[1]>0?.13:0)),w.q.copy(Ws).multiply(u),w.qi.copy(w.q).invert(),w.trails.forEach((se,rt)=>{se&&!w.burn[rt]&&t.lay(se,a.set(..._t[w.k].eng[rt]).applyQuaternion(w.q).add(w.p))}),w.burn.forEach((se,rt)=>{if(!se||w.state!=="fly")return;w.burn[rt]+=re;let Ze=_t[w.k].eng[rt];a.set(...Ze).applyQuaternion(w.q).add(w.p),R(a,w.v2,4.4,re),R(r.copy(a).addScaledVector(w.v2,-.06),w.v2,5.6,re),t.lay(w.trails[rt],a),w.wound+=re*.06,w.wound>=1&&w.state==="fly"&&(w.last=rt?"w1":"w0",te(w))}),w.state!=="fly"||o.mode!=="fly"||o.falling)return;let Te=w.p.distanceTo(c.p);if(w.gun-=re,w.flash>0&&(w.gun=Math.max(w.gun,2.2),w.burst=0),w.gun<0&&Te<430&&(w.burst||o.guns<(o.level>1?2:1)&&o.rest<0)){o.guns++,w.burst=w.burst||Math.round(ie(5,9)),w.gun=.1,--w.burst<=0&&(w.burst=0,w.gun=ie(4,8),o.rest=[2.6,1.7,.9][o.level]);let se=c.p.y>w.p.y,rt=_t[w.k].guns[se?0:1];a.set(...rt).applyQuaternion(w.q).add(w.p),z(a,w.v2,720,ue().aim*1.7,.4)}},z=(w,re,ye,nt,Rt,Te="gunner")=>{let se=w.distanceTo(c.p),rt=se/ye;r.copy(c.p).addScaledVector(c.vel,rt).addScaledVector(re,-rt).sub(w).normalize();let Ze=nt*Ar*lt(1,.62,Ee(o.t/200));r.add(l.randomDirection().multiplyScalar(Ze*Math.sqrt(Math.random()))).normalize(),g.push({p:w.clone(),o:w.clone(),v:r.clone().multiplyScalar(ye).add(re),t:1.15,foe:!0,dmg:Rt,by:Te}),t.glow(w,2.2,[1,.75,.4],.7,.05)},R=(w,re,ye,nt)=>{Math.random()<nt*34&&t.puff(w,s.copy(re).multiplyScalar(.82),ye*.9,ye*2.6,ie(.22,.4),{kind:1,a:1,drag:.3})},K=j(),Fe=j(),Se=j(),Re=(w,re)=>{w.st+=re;let ye=Fe.copy(c.p).sub(w.p),nt=ye.length(),Rt=N(c.q,Se),Te=K,se=150,rt=.95,Ze=-ye.dot(Rt)/Math.max(nt,1);if(w.state==="come"){Te.copy(ye).addScaledVector(c.vel,nt/700*.4).addScaledVector(dn,nt<420?26:0).addScaledVector(Si,nt<420?w.side*24:0).normalize(),se=135;let dt=w.v.dot(ye)/nt;if(w.gun-=re,nt<720&&nt>110&&dt>.985&&w.gun<0&&o.mode==="fly"&&!o.falling){w.gun=.075;for(let jt of[-1,1])z(r.set(jt*1.8,0,-3).applyQuaternion(w.q).add(w.p).clone(),s.copy(w.v).multiplyScalar(w.sp),780,ue().aim*1.05,1.1,"fighter")}(nt<120||Ze<0||w.st>16)&&(w.state="over",w.st=0,nt<220&&Ue.pass(s.copy(w.p).sub(c.p)))}else if(w.state==="over"){Te.copy(c.p).addScaledVector(Rt,380).addScaledVector(r.set(1,0,0).applyQuaternion(c.q),w.side*90).addScaledVector(dn,25).sub(w.p);let dt=Te.length();Te.divideScalar(dt),se=c.v+Ee(dt*.2,20,95),rt=2.3,Ze>.86&&nt>190&&w.st>1.5&&(w.state="tease",w.st=0),w.st>3&&Ze<-.2&&!o.six&&(o.six=1,Ue.say("six"))}else if(w.state==="tease"){let dt=w.st*1.15+w.seed;Te.copy(Rt).setY(Ee(Rt.y,-.35,.35)),Te.addScaledVector(r.set(1,0,0).applyQuaternion(c.q).setY(0),Math.sin(dt)*(.34+o.level*.08)).addScaledVector(dn,Math.sin(dt*.73)*.26),r.copy(c.p).addScaledVector(Rt,175).sub(w.p),Te.addScaledVector(r,.0022).normalize(),se=c.v+Ee((175-nt)*.3,-28,60),rt=1.05,w.st>11+w.seed*.5&&(w.state="away",w.st=0)}else w.state==="roll"?(Te.set(1,w.st<1.6?0:.22,0).normalize(),se=105,w.st>5.5&&(w.state=nt>400?"come":"over",w.st=0)):(Te.copy(Qt).lerp(Rt,.5).addScaledVector(dn,.34).addScaledVector(Si,w.side*.3).normalize(),se=c.v+85,rt=1.1,(nt>1e3||w.st>11)&&(w.state="come",w.st=0));w.p.y-i.h(w.p.x,w.p.z)<($()?120:350)&&w.state!=="roll"&&(Te.y=Math.max(Te.y,.35),Te.normalize()),w.sp+=Ee(se-w.sp,-45*re,60*re);let Mt=w.v.angleTo(Te);if(Mt>1e-4){r.crossVectors(w.v,Te),r.lengthSq()<1e-8&&r.copy(dn),r.normalize();let dt=Math.min(Mt,rt*re);w.v.applyAxisAngle(r,dt).normalize();let jt=r.dot(dn);w.bank=lt(w.bank,Ee(jt*Math.min(Mt*3,1.3)*1.15,-1.35,1.35),Jt(re,3.4))}w.p.addScaledVector(w.v,w.sp*re),w.v2=(w.v2||j()).copy(w.v).multiplyScalar(w.sp),p.lookAt(j(),w.v,dn),u.setFromRotationMatrix(p).multiply(h.setFromAxisAngle(s.set(0,0,1),w.bank)),w.q.slerp(u,Jt(re,9)),w.qi.copy(w.q).invert(),w.trails[0]&&t.lay(w.trails[0],a.set(..._t[w.k].eng[0]).applyQuaternion(w.q).add(w.p))},we={p:j(),v:j(0,0,-1),v2:j(),q:Ws.clone(),sp:130,bank:0,st:0,to:null,gun:0,got:0,n:0,k:"p51"},ce=()=>{we.k=o.kind==="p51"?"spit":"p51",we.p.copy(c.p).addScaledVector(Qt,60).addScaledVector(Si,46),we.v.copy(Qt),we.q.copy(Ws),we.sp=c.v,we.to=null,we.st=0},le=w=>{let re=we,ye=N(c.q,Se);if(re.st+=w,re.to&&(re.to.state==="gone"||re.to.state==="fall"||re.st>13)&&(re.to=null,re.st=0),!re.to&&re.st>(re.n?15:9)&&o.mode==="fly"&&!o.closing){let Ze=o.foes.filter(Mt=>!(o.free&&Mt.car)&&Mt.state!=="fall"&&Mt.state!=="gone"&&(!Mt.big||o.left>2||o.free)&&Mt!==o.mark),Ut=Ze.filter(Mt=>!Mt.big);re.to=Ut[0]||Ze[Math.floor(Math.random()*Ze.length)]||null,re.st=0,re.n++,re.to&&n.shout(re.to.car?"\u05DE\u05E1\u05E4\u05E8 2 \u05EA\u05D5\u05E7\u05E3 \u05D0\u05D9\u05EA\u05DA!":re.to.big?"\u05DE\u05E1\u05E4\u05E8 2 \u05EA\u05D5\u05E7\u05E3 \u05DE\u05E4\u05E6\u05D9\u05E5!":"\u05DE\u05E1\u05E4\u05E8 2 \u05E2\u05DC \u05DE\u05D8\u05D5\u05E1 \u05D4\u05E7\u05E8\u05D1!",1.6,"#a9dcff")}let nt,Rt=1.15;if(re.to){let Ze=re.to,Ut=Ze.p.distanceTo(re.p);K.copy(Ze.p).addScaledVector(Ze.v2||Ze.v,Ut/830).sub(re.p),Ze.big&&Ut<190&&K.addScaledVector(dn,100),K.normalize(),nt=Ee((Ze.v2||Qt).length()+(Ut-150)*.3,80,190),Ut<520&&Ut>90&&re.v.dot(K)>.992&&(re.gun-=w)<0&&(re.gun=.07,re.side=-(re.side||1),g.push({p:r.set(re.side*2.2,-.4,-2).applyQuaternion(re.q).add(re.p).clone(),o:j(),v:K.clone().add(l.randomDirection().multiplyScalar(.012)).normalize().multiplyScalar(830).add(re.v2),t:1.1,n:re.n,mate:!0}),re.n+=2)}else{Fe.copy(c.p).addScaledVector(c.vel,.9).addScaledVector(ye,34).addScaledVector(r.set(1,0,0).applyQuaternion(c.q).setY(0).normalize(),48).addScaledVector(dn,5),K.copy(Fe).sub(re.p);let Ze=K.length(),Ut=K.dot(ye);K.addScaledVector(ye,130).normalize(),nt=Ee(c.v+Ut*.35-c.v*.3,60,230),Rt=1.6+Ee(Ze/300),Ze>2600&&ce()}re.p.y-i.h(re.p.x,re.p.z)<($()?95:260)&&(K.y=Math.max(K.y,.3),K.normalize()),s.copy(re.p).sub(c.p);let se=s.length();se<24&&K.addScaledVector(s.divideScalar(se||1),1.2).normalize(),re.sp+=Ee(nt-re.sp,-40*w,45*w);let rt=re.v.angleTo(K);rt>1e-4&&(r.crossVectors(re.v,K),r.lengthSq()>1e-9&&(r.normalize(),re.v.applyAxisAngle(r,Math.min(rt,Rt*w)).normalize(),re.bank=lt(re.bank,Ee(r.dot(dn)*Math.min(rt*3,1.2),-1.2,1.2),Jt(w,2.6)))),re.p.addScaledVector(re.v,re.sp*w),re.v2.copy(re.v).multiplyScalar(re.sp),p.lookAt(s.set(0,0,0),re.v,dn),u.setFromRotationMatrix(p).multiply(h.setFromAxisAngle(s.set(0,0,1),re.bank)),re.q.slerp(u,Jt(w,7))},Le=(w,re)=>{if(w.ft+=re,w.vel.y-=9.8*re*(w.how==="wing"?1:.72),w.vel.multiplyScalar(Math.exp(-re*.045)),w.p.addScaledVector(w.vel,re),u.setFromAxisAngle(s.set(0,0,1),w.spin.z*re),w.q.multiply(u),p.lookAt(j(),w.vel,dn),h.setFromRotationMatrix(p),w.how!=="wing")w.q.slerp(h,re*.35);else{r.copy(w.vel).normalize();let Te=N(w.q,s);h.setFromUnitVectors(Te,r),w.q.premultiply(u.identity().slerp(h,re*.6))}w.qi.copy(w.q).invert(),w.soot=1;let ye=w.big?4:1.7,nt=_t[w.k].eng[w.broken===2&&_t[w.k].eng[1]?1:0];a.set(...nt).applyQuaternion(w.q).add(w.p),R(a,w.vel,ye,re),R(a,w.vel,ye,re),t.lay(w.trails[0],a),w.trails[1]&&t.lay(w.trails[1],r.set(..._t[w.k].eng[1]||nt).applyQuaternion(w.q).add(w.p));let Rt=i.h(w.p.x,w.p.z);(w.p.y<Rt+3||w.ft>45)&&(w.p.y=Rt+4,t.boom(w.p,j(),w.big?3:1.8),Ue.boom(s.copy(w.p).sub(c.p),1.2),S.push({p:w.p.clone(),t:45,n:0,k:w.big?2:1.2}),w.trails.forEach(Te=>t.drop(Te)),w.state="gone")},ze=()=>{let w=null,re=9,ye=N(c.q,a).clone();o.mark=null;for(let nt of o.foes){if(nt.state==="fall"||nt.state==="gone")continue;let Rt=_t[nt.k],Te=nt.big?[[...Rt.mid],...(Rt.eng||[]).filter((se,rt)=>!nt.dead[rt])]:[Rt.mid];for(let se of Te){let rt=l.set(...se).applyQuaternion(nt.q).add(nt.p),Ze=rt.distanceTo(c.p);if(Ze>1300)continue;let Ut=Ze/Dd;r.copy(rt).addScaledVector(nt.v2||nt.v,Ut).addScaledVector(c.vel,-Ut).sub(c.p);let Mt=r.clone().normalize(),dt=Mt.angleTo(ye),jt=dt/Ar+Ze*.0012+(se===Te[0]&&nt.big?.25:0);dt<14*Ar&&jt<re+8&&(!w||jt<w.s)&&(w={f:nt,r:Ze,an:dt,s:jt,dir:Mt,at:r.clone(),p:rt.clone()})}}return w?(o.mark=w.f,o.lead=w):o.lead=null,w},Y=(w,re)=>{let ye=ze(),nt=o.jam>0;if(o.firing=re.fire&&!nt&&!o.falling,o.heat=o.free||o.soft?0:Ee(o.heat+(o.firing?w/7.5:-w/3.2)),o.heat>=1&&(o.jam=1.6,n.shout("\u05D4\u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \u05D4\u05EA\u05D7\u05DE\u05DE\u05D5",1.2,"#ffb08a")),o.jam-=w,C-=w,o.firing){for(o.flash=Math.max(o.flash,.16+Math.random()*.16),o.shake=Math.max(o.shake,.1);C<0;){C+=1/24,A=(A+1)%4;let Rt=Pe().guns[[0,3,1,2][A]],Te=s.set(...Rt).applyQuaternion(c.q).add(c.p).clone(),se=N(c.q,r).clone(),rt=se;if(ye&&ye.r<1100){let dt=ue().help*Ar;rt=ye.an<=dt?ye.dir.clone():se.clone().lerp(ye.dir,dt/ye.an*.9).normalize(),ye.an>dt*2.6&&(rt=se)}let Ze=ye&&rt!==se?ye.r:420,Mt=c.p.clone().addScaledVector(rt,Ze).sub(Te).normalize().add(l.randomDirection().multiplyScalar(.0022)).normalize().multiplyScalar(Dd).add(c.vel);g.push({p:Te,o:Te.clone(),v:Mt,t:1.25,n:o.shots++,k:o.heavy>0?Sl.hit:1}),o.kick=1,A%2&&Ue.knock(),t.glow(Te.clone().addScaledVector(se,1.2),ie(.4,.85),[1,.6,.22],.8,.035),_e(Te,se)}n.pulse(.45,24)}else C=Math.max(C,0);if(Ue.guns(o.firing),D-=w,re.rocket&&D<0&&o.rockets>0&&!o.falling){D=o.free||o.soft||o.heavy>0?.24:$()?.3:.55,o.heavy>0||o.rockets--,o.rocketed=!0;let Rt=o.wing=-(o.wing||1),Te=s.set(Rt*3,-1.3,-1.5).applyQuaternion(c.q).add(c.p).clone();x.push({p:Te,v:c.vel.clone().addScaledVector(N(c.q,r),30),t:0,tr:t.trail({w0:.5,w1:5,life:4,a:.6,c:[.7,.7,.68],gap:10}),aim:ye&&ye.r<1200&&ye.an<9*Ar?ye.f:null}),Ue.rocket(),Math.random()<.3&&Ue.say("rockets"),n.pulse(1,160),o.shake=Math.max(o.shake,.3)}o.rockets<Pe().rockets&&(o.load=(o.load||0)+w)>($()?4:14)&&(o.load=0,o.rockets++),(o.free||o.soft)&&(o.rockets=Pe().rockets)},_e=(w,re)=>{let ye=t.L[t.L.length-1];ye&&ye.v.copy(c.vel)},Ne=(w,re)=>{let ye=Pe(),nt=s.set(1,0,0).applyQuaternion(c.q),Rt=nt.y,Te=r.set(0,1,0).applyQuaternion(c.q),se=N(c.q,a),rt=Math.sqrt(1-Math.min(1,se.y*se.y));c.bank=Math.atan2(-Rt,Te.y);let Ze,Ut=re.y*ye.turn,Mt=0;re.free?(Ze=re.x*ye.roll,Mt=Math.sin(c.bank)*.28*rt):(Ze=Ee((re.x*1.25-c.bank)*3,-ye.roll,ye.roll)*Ei(rt),Mt=Math.sin(c.bank)*.62*ye.turn*rt*Ee(Math.abs(re.x)*1.5+.15),!re.aimed&&Math.abs(re.y)<.06&&rt>.3&&!($()&&se.y<0&&(o.lead||o.t<9)&&c.p.y-i.h(c.p.x,c.p.z)>90)&&(Ut=-Math.asin(Ee(se.y,-1,1))*.32)),o.falling&&(Ze=Math.sin(o.falling*3)*.5,Ut=-.22,Mt=.05);let dt=c.p.y-i.h(c.p.x,c.p.z);if(o.alt=dt,$()&&!o.falling){let J=c.p.y+c.vel.y*1.15-i.h(c.p.x+c.vel.x*1.15,c.p.z+c.vel.z*1.15),pe=Ee((52-Math.min(J,dt))/34);pe>0&&se.y<.22&&(Ut=Math.max(Ut,pe*1.5*Ee((.22-se.y)*4))),dt<13&&(c.p.y+=13-dt,se.y<0&&(c.pit=Math.max(c.pit,1)),o.shake=Math.max(o.shake,.4),pt(w*14,null,"land"))}else if(dt<420&&!o.falling){let J=Ee((420-dt)/260),pe=-se.y;pe>-.2&&(Ut=Math.max(Ut,J*(1.1*Ee(pe*3+.5)))),dt<45&&(c.p.y+=45-dt,pt(w*30,null,"land")),(!o.low||o.t-o.low>5)&&dt<300&&(o.low=o.t,n.shout("\u05DC\u05DE\u05E9\u05D5\u05DA \u05DC\u05DE\u05E2\u05DC\u05D4!",1.2,"#ff9a7a"))}o.spin=(o.spin??-9)-w,o.spin>0?(Ze=o.spinWay*6.283/.95,Ut*=.3,o.immune=!0):o.immune=!1;let jt=Jt(w,6.5);c.roll+=(Ze-c.roll)*jt,c.pit+=(Ut-c.pit)*jt,c.yaw+=((re.yaw||0)*.35-c.yaw)*jt,u.setFromAxisAngle(s.set(0,0,1),-c.roll*w),c.q.multiply(u),u.setFromAxisAngle(s.set(1,0,0),c.pit*w),c.q.multiply(u),u.setFromAxisAngle(s.set(0,1,0),-c.yaw*w),c.q.multiply(u),u.setFromAxisAngle(dn,-Mt*w),c.q.premultiply(u).normalize();let tn=ye.max*.8,Sn=o.lead;{let J=1e9,pe=ue().slow;for(let de of o.foes)de.big&&de.state==="fly"&&!(o.free&&de.car)&&(J=Math.min(J,de.p.distanceTo(c.p)));J<1500&&(tn=Math.min(tn,pe+14+Ee((J-180)/1300)*75)),Sn&&Sn.r<900&&Sn.an<16*Ar&&!o.falling&&(tn=Ee((Sn.f.v2||c.vel).length()+(Sn.r-(Sn.f.big?190:150))*(Sn.f.big?.11:.2),56,ye.max))}if(o.free)(!Sn||Sn.f.car)&&(tn=Sn&&Sn.r<1e3?Ee(60+(Sn.r-220)*.06,60,105):105);else if($()&&!o.falling){let J=Xe.nearest(c.p);J&&(tn=s.copy(J.f.p).sub(c.p).dot(N(c.q,r))/J.r>.3?Ee(82+(J.r-250)*.075,82,ye.max*.82):112)}let In=o.lever||0;In>0&&(tn=lt(tn,ye.max*1.08,In)),In<0&&(tn=lt(tn,50,-In)),re.thr?o.lever=Ee(In+re.thr*w*1.1,-1,1):Math.abs(In)<.12&&(o.lever=0),o.mode!=="fly"&&(tn=125),c.thr=lt(c.thr,Ee((tn-48)/(ye.max-48)+(tn-c.v)*.02),Jt(w,3)),c.v+=Ee((tn-c.v)*.9,-38,28)*w-9.8*se.y*.55*w,c.v=Ee(c.v,48,ye.max*1.3),c.vel.copy(N(c.q,a)).multiplyScalar(c.v),c.p.addScaledVector(c.vel,w);let I=Math.hypot(c.pit,Mt)*c.v/9.8+1;c.pull=lt(c.pull,I,Jt(w,5))},Oe=(w,re,ye)=>{for(let nt=0;nt<re;nt++)t.puff(w,j(ie(-13,13)*ye,ie(9,34)*ye,ie(-13,13)*ye),2*ye,ie(8,15)*ye,ie(1.4,3),{c:[.17,.125,.085],a:.75,drag:1.4})},Me=gd({G:o,me:c,fx:t,on:n,W:i,L:ue,shake:je,after:ae,shoot:(...w)=>z(...w),fires:S,finish:(...w)=>Nt(...w)}),Xe=Me,ct=Md({G:o,me:c,fx:t,on:n,W:i,L:ue,shake:je,after:ae,shoot:(...w)=>z(...w),fires:S,finish:(...w)=>Nt(...w)}),De=Sd({G:o,me:c,fx:t,on:n,W:i,L:ue,shake:je,after:ae,shoot:(...w)=>z(...w),fires:S,finish:(...w)=>Nt(...w)}),yt=Id({G:o,me:c,fx:t,on:n,W:i,L:ue,craft:e,shake:je,after:ae,shoot:(...w)=>z(...w),fires:S,finish:(...w)=>Nt(...w)}),at=()=>{Me.hide(),Me=o.mission===3?ct:o.mission===4?De:o.mission===5?yt:Xe},Je=()=>Me!==Xe,Tt=w=>(Me===De||Me===yt&&(!w||i.h(w.x,w.z)<.6))&&o.mode!=="menu",$t=_d({G:o,me:c,fx:t,on:n,W:i,shake:je,after:ae,dirt:Oe,shoot:(...w)=>z(...w),fires:S}),kn=w=>{if(v)return!1;let re=o.foes.filter(ye=>!ye.big&&ve(ye)).length;if(o.duel>0||(o.duel=1,f=0,E=ue().duel[0],o.gap=1.4,n.shout("\u05E7\u05E8\u05D1 \u05D0\u05D5\u05D5\u05D9\u05E8! \u05D4\u05DD \u05D1\u05D0\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA",2.4,"#ff9a7a"),Ue.say("duel",!0)),f+=w,E<=0&&!re||f>80)return o.duel=0,v=!0,M=2.6,!1;if(E>0&&re<ue().duel[1]&&(o.gap-=w)<0){let ye=X(E%2?"fw":"bf",E%2);s.copy(N(c.q,r)).setY(0),s.lengthSq()<.05&&s.copy(Qt),s.normalize(),ye.p.copy(c.p).addScaledVector(s,1250).addScaledVector(r.set(-s.z,0,s.x),ye.side*170).addScaledVector(dn,90),ye.v.copy(s).negate(),o.foes.push(ye),E--,o.gap=1.6}return!0},di=Td({G:o,me:c,on:n,after:ae,call:w=>{for(let re of o.foes)!re.car&&re.big===(w===2)&&ve(re)&&re.p.distanceTo(c.p)>1900&&(re.state="gone",re.trails.forEach(ye=>t.drop(ye)));w===1?(F=0,o.soft&&(L=0)):(oe=0,_=!o.foes.some(re=>re.big&&!re.car&&ve(re)))}}),Ei=w=>Ee((w-.15)/.4),Yn={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1};Ae();let qn=w=>{let re=o.foes.filter(ye=>!ye.big&&ye.state!=="gone"&&ye.state!=="fall").length;if(o.mode==="fly"&&!o.closing&&!re&&!(o.duel>0)&&L<Math.min($()?3:9,ue().waves-($()?1:0))&&!(y&&o.left<=y)&&(F-=w)<0&&o.left>1){let ye=L++%2?"bf":"fw";for(let nt=0;nt<ue().pair;nt++){let Rt=X(ye,nt);Me.strip?.(Rt,nt),o.foes.push(Rt)}F=$()?26:12,Ue.say(Me===yt?"i_up":"bandits",!0),n.shout(Me===yt?"\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DE\u05E8\u05D9\u05D0\u05D9\u05DD \u05DE\u05D4\u05D0\u05D9!":"\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DC\u05E4\u05E0\u05D9\u05DD!",1.8,"#ff9a7a")}};return{get T(){return Me},train:Xe,works:ct,ships:De,island:yt,Fd:$t,L:ue,G:o,me:c,start:ee,menu:Ae,lead:k,H:Qt,SIDE:Si,BRIDGE:ji,get shots(){return g},kill:We,hurt:mt,ouch:pt,finish:Nt,spin(w){return o.mode!=="fly"||o.falling||o.spin>-1.2?!1:(o.spin=.95,o.spinWay=w,!0)},update(w,re){o.t+=w,t.begin();for(let Te=W.length-1;Te>=0;Te--)if((W[Te][0]-=w)<=0){let se=W.splice(Te,1)[0][1];se()}di.count();let ye=o.mode==="fly"&&!o.falling;ye||(re={...Yn}),o.mode==="menu"&&(k.addScaledVector(Qt,0),(c.p.distanceTo(ji)<5e3||c.p.z>2e3)&&c.p.copy(k).addScaledVector(Qt,-1500),re.x=Math.sin(o.t*.16)*.12),Ne(w,re),o.calm-=w,o.shake=Math.max(0,o.shake-w*2.4),o.bite=Math.max(0,(o.bite||0)-w*7),o.kick=Math.max(0,(o.kick||0)-w*16),o.rough=0;for(let Te of o.foes)if(Te.state==="fly"||Te.state==="tease"){s.copy(Te.p).sub(c.p);let se=s.length(),rt=s.dot(N(c.q,r))/se,Ze=Te.big?210:100;se<Ze&&rt>.93&&(o.rough=Math.max(o.rough,(1-se/Ze)*(Te.big?1:.6)))}if(o.hurt=Math.max(0,o.hurt-w*1.6),o.flash=Math.max(0,o.flash-w*7),o.dark=Math.max(0,o.dark-w*.9),o.falling&&(o.falling+=w,o.dark=Ee((o.falling-1.7)/.8),o.falling>2.7&&Ge()),o.free&&o.mode!=="menu")xe(w,ye);else if($()&&o.mode!=="menu")qs(Me.dir(s)),Me.update(w,ye),k.copy(Me.head.p),Me===yt&&qn(w);else if(o.mode==="fly"||o.mode==="end"){if(o.duel>0||k.addScaledVector(Qt,ue().slow*w),!o.closing&&o.mode==="fly"){if(o.togo=Math.max(0,Gs-k.distanceTo(s.copy(ji).addScaledVector(Qt,-Gs).setY(ou))),o.togo<Gs/2&&!U&&(U=!0,Ue.say("half",!0),n.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D2\u05E9\u05E8",1.8)),o.togo<3600&&!T&&(T=!0,Ue.say("near",!0),n.shout("\u05D4\u05DD \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D2\u05E9\u05E8!",2.2,"#ff9a7a")),T&&Math.random()<w*3&&o.togo<3600&&t.flak(s.copy(k).addScaledVector(Qt,ie(60,300)).addScaledVector(Si,ie(-200,200)).addScaledVector(dn,ie(-90,60)).clone()),y&&!o.falling&&!o.foes.some(Te=>Te.big&&Te.state==="fly")&&!kn(w)&&(M-=w)<0){let Te=s.copy(c.p).sub(k).dot(Qt);k.addScaledVector(Qt,Math.max(0,Te+1050)),o.foes=o.foes.filter(se=>!se.big||se.state==="fall");for(let se=0;se<y;se++){let rt=P(se);o.foes.push(rt),qe(rt,.01)}y=0,n.shout("\u05E2\u05D5\u05D3 \u05DE\u05D1\u05E0\u05D4 \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA!",2.4,"#ffd45e"),Ue.say("bandits",!0)}o.left>0&&o.togo<300?tt():o.left<=0&&Nt(!0)}qn(w)}if(o.mode!=="menu"&&le(w),ye&&!o.closing){for(let Te of o.foes)if(Te.big&&!Te.car&&Te.state==="fly"){s.copy(c.p).sub(Te.p).applyQuaternion(Te.qi);let se=Math.abs(s.z),rt=Math.hypot(Math.max(0,Math.abs(s.x)-18),s.y);Te.passT=(Te.passT||0)-w,se<13&&rt<20&&c.v>ue().slow+22&&Te.passT<0&&(Te.passT=12,o.score+=300,o.slow=Math.max(o.slow||0,.45),o.shake=Math.max(o.shake,.35),Ue.pass(r.copy(Te.p).sub(c.p)),n.pulse(.8,180),n.shout("\u05DE\u05E2\u05D1\u05E8 \u05E6\u05DE\u05D5\u05D3! +300",1.2,"#7dffb0"))}}o.guns=0,o.rest=(o.rest??0)-w;for(let Te of o.foes)Te.burst&&o.guns++;for(let Te of o.foes)if(Te.flash=Math.max(0,Te.flash-w*5),Te.state!=="gone"&&(Te.car||(Te.state==="fall"?Le(Te,w):Te.big?qe(Te,w):Re(Te,w)),ye&&Te.state!=="gone"&&Te.p.distanceToSquared(c.p)<(Te.site?(_t[Te.k].span+20)**2:900))){let se=zt(Te,s.copy(c.p).clone(),r.copy(c.p).addScaledVector(c.vel,w).clone(),1.6);se&&o.calm<0&&(pt(34/ue().hurt,Te.p,"ram"),o.mode==="fly"&&(o.calm=1.2),mt(Te,se[0],24,c.p),t.spark(s.copy(c.p).addScaledVector(N(c.q,r),5).clone(),c.vel,8),c.pit+=.5)}o.foes.length>14&&!o.free&&(o.foes=o.foes.filter(Te=>Te.state!=="gone"||Te.big)),o.mode==="fly"?Y(w,re):(o.firing=!1,o.lead=o.mark=null,Ue.guns(!1)),H-=w;for(let Te=g.length-1;Te>=0;Te--){let se=g[Te];se.t-=w,se.o.copy(se.p),se.p.addScaledVector(se.v,w);let rt=se.t<0;if(se.foe){s.copy(se.p).sub(se.o);let Ze=s.length(),Ut=Ee(r.copy(c.p).sub(se.o).dot(s)/(Ze*Ze)),Mt=r.copy(se.o).addScaledVector(s,Ut).distanceTo(c.p);Mt<2.3&&ye?(pt(se.dmg*ie(2.2,4),se.o.clone().addScaledVector(se.v,-1),se.by),t.spark(s.copy(c.p).addScaledVector(N(c.q,r),3).add(j(ie(-2,2),-.7,0).applyQuaternion(c.q)).clone(),c.vel,3),rt=!0):Mt<9&&!se.near&&(se.near=!0,o.spin>0&&ye&&!o.free&&di.dodge(),Math.random()<.5&&Ue.whizz(r.sub(c.p)))}else for(let Ze of o.foes){if(Ze.state==="gone")continue;let Ut=zt(Ze,se.o,se.p,Ze.big?1.1:1.9);if(Ut&&se.mate){t.spark(l.copy(se.p).clone(),Ze.v2||Ze.vel||Ze.v,1),(!Ze.big||o.left>1||o.free)&&mt(Ze,Ut[0],Ze.big?.5:.9,se.p),rt=!0;break}if(Ut){let Mt=l.copy(se.o).lerp(se.p,Math.min(1,Ut[1])).clone();t.spark(Mt,Ze.v2||Ze.vel||Ze.v,2),o.bite=1,H<0&&(H=.075,Ue.bite(),Ue.hit(s.copy(Mt).sub(c.p))),Math.random()<.16&&t.chunk(Mt,Ze.v2||Ze.vel||Ze.v,1,.5,12),o.hits++,o.score+=5,se.k>1&&d<0&&(d=.13,t.boom(Mt,(Ze.v2||Ze.vel||Ze.v).clone(),.24)),mt(Ze,Ut[0],se.k||1,Mt),rt=!0;break}}if(rt){g.splice(Te,1);continue}if($()&&!se.foe&&se.p.y<i.h(se.p.x,se.p.z)){se.p.y=i.h(se.p.x,se.p.z)+.5,se.n%2?t.puff(se.p,j(ie(-2,2),ie(5,11),ie(-2,2)),.5,ie(2.5,4.5),ie(.5,.9),{c:Tt(se.p)?[.75,.8,.84]:[.24,.19,.13],a:.6,drag:1.5}):t.glow(se.p,1.6,[1,.7,.35],.7,.05),g.splice(Te,1);continue}(se.foe||se.n%2===0)&&t.tracer(se.p,se.v,se.foe?.026:.022,se.foe?[.55,1,.45]:se.k>1?[1,.7,.26]:[1,.42,.1],se.foe?1.1:se.k>1?1.9:1)}for(let Te=x.length-1;Te>=0;Te--){let se=x[Te];se.t+=w;let rt=se.v.length(),Ze=se.aim;Ze&&Ze.state!=="gone"&&Ze.state!=="fall"&&(s.copy(Ze.p),Ze.site&&(s.y+=_t[Ze.k].mid[1]*.8),s.addScaledVector(Ze.v2||Ze.v,Ze.p.distanceTo(se.p)/620).sub(se.p).normalize(),se.v.normalize().lerp(s,Jt(w,2.6)).normalize().multiplyScalar(rt)),se.v.addScaledVector(r.copy(se.v).normalize(),(rt<560?420:0)*w);let Ut=se.p.clone();se.p.addScaledVector(se.v,w),t.lay(se.tr,se.p),t.puff(se.p,s.copy(se.v).multiplyScalar(.9),.6,1.1,.08,{kind:3,c:[1,.7,.35],a:.9});let Mt=se.t>3.2||se.p.y<i.h(se.p.x,se.p.z);for(let dt of o.foes)if(dt.state!=="gone"&&zt(dt,Ut,se.p,dt.car?1.2:5)){Mt=!0;break}if(Mt&&$()&&se.p.y<i.h(se.p.x,se.p.z)+4&&(se.p.y=i.h(se.p.x,se.p.z)+2,Tt(se.p)?Me.foam(se.p,1.6):(Me.R.hole(se.p,7),Oe(se.p,11,.8))),Mt){t.boom(se.p,s.copy(se.v).multiplyScalar(.12).clone(),$()?1.9:1.25),Ue.boom(s.copy(se.p).sub(c.p),$()?1.5:1.1),je(se.p,$()?300:150);for(let dt of o.foes){if(dt.state==="gone"||dt.state==="fall")continue;if(dt.car){let tn=Me.dist(dt,se.p);dt.ground?tn<14&&$t.hurt(dt,30*(1.15-tn/14)):tn<15&&Me.hurt(dt,52*(1.15-tn/15),se.p);continue}let jt=dt.p.distanceTo(se.p)*(dt.big?.55:.75);if(jt<26){let tn=s.copy(se.p).sub(dt.p).applyQuaternion(dt.qi).x;dt.big?(mt(dt,tn<0?"e0":"e1",30,se.p),dt.state==="fly"&&mt(dt,tn<0?"w0":"w1",26*(1.35-jt/26),se.p),dt.state==="fly"&&mt(dt,"body",24,se.p)):mt(dt,"body",60,se.p)}}t.drop(se.tr),x.splice(Te,1)}}di.count(),di.update(w,ye),d-=w;for(let Te=m.length-1;Te>=0;Te--){let se=m[Te];se.t-=w,se.v.y-=9.8*w,se.v.multiplyScalar(Math.exp(-w*.35)),se.p.addScaledVector(se.v,w),se.q.premultiply(u.setFromAxisAngle(se.a,se.w*w)),Math.random()<w*20&&R(se.p,se.v,1.2,.1),se.t<0&&m.splice(Te,1)}for(let Te=S.length-1;Te>=0;Te--){let se=S[Te];se.t-=w,se.n-=w,se.n<0&&(se.n=.75,t.puff(se.p,j(6,17,3),16*se.k,75*se.k,15,{a:.6,drag:.03,c:[.05,.048,.046],hot:.6})),se.t<0&&S.splice(Te,1)}let nt=o.mode==="fly"&&!o.falling&&c.pull>3.1;nt&&!o.tips&&(o.tips=[0,1].map(()=>t.trail({w0:.1,w1:1.1,life:1.5,a:.55,c:[.8,.82,.85],gap:6}))),o.tips&&(o.tips.forEach((Te,se)=>{nt?t.lay(Te,s.set((se?1:-1)*5.3,-.8,.3).applyQuaternion(c.q).add(c.p),Ee((c.pull-3.1)*.8)):t.drop(Te)}),nt||(o.tips=null));let Rt=1-o.hull/Pe().hull;o.mode==="fly"&&Rt>.62&&(V||(V=t.trail({w0:1,w1:8,life:5,a:.5})),t.lay(V,s.set(0,-.5,4).applyQuaternion(c.q).add(c.p)),Math.random()<w*22&&t.puff(s.set(ie(-.4,.4),-.75,-3).applyQuaternion(c.q).add(c.p),r.copy(c.vel).multiplyScalar(.86),.5,1.8,.4,{a:.3*Rt,drag:0})),o.mode==="fly"&&(o.hull=Math.min(Pe().hull,o.hull+(o.hurt<=0?w*1.1:0)))},mate:we,fun:di,draw(){for(let w of o.foes)w.big&&!w.car&&w.state==="fly"&&w.v2&&_t[w.k].eng.forEach((re,ye)=>{!w.burn[ye]&&!w.trails[ye]&&t.vapour(a.set(re[0],re[1],re[2]+8).applyQuaternion(w.q).add(w.p),Qt)});o.mode!=="menu"&&e.put(we.k,we.p,we.q,c.p,{}),$()&&o.mode!=="menu"&&($t.begin(),Me.draw(c.p),o.free&&$t.draw(c.p,Me.stock),Me.last(),$t.last());for(let w of o.foes)w.state!=="gone"&&!w.car&&e.put(w.k,w.p,w.q,c.p,w);for(let w of m)e.put(w.k,w.p,w.q,c.p,{only:w.only,soot:.7})}}}async function Ud(i){let e=_i("glove"),t=await Xn("glove.webp"),n=e.attributes.position,s=e.attributes.normal,r=n.count,a=.0082,l=[],u=h=>{let p=new Float32Array(r*3),c=j(),o=-3.4,_=8.1,f=3.15;for(let E=0;E<r;E++){let v=n.getX(E),d=n.getY(E),y=n.getZ(E),M=Ee((v-3.1)/1.3)*Ee((d+13)/3)*(d<1.4?1:0)*(d>-13?1:0);if(v>3.6+Math.max(0,(d+4)*.12)&&d<1.5&&d>-12.5&&h>0){let x=1.25*h*Ee((v-3.2)/1.6),b=v-3.2,m=y-_+.5,S=Math.cos(x),C=Math.sin(x);v=3.2+b*S-m*C*.4,y=_-.5+b*C+m*S,d=lt(d,d*.55-5.4,h*Ee((v-2.6)/1.4))}else if(d>o){let x=(d-o)*h,b=Math.min(3.3,x/f),m=_+f-y,S=o+Math.sin(b)*m,C=_+f-Math.cos(b)*m;d=h<.02?d:S,y=h<.02?y:C}p[E*3]=v,p[E*3+1]=d-o,p[E*3+2]=y-_-f}return p};for(let h of[!1,!0]){let p=new Xt,c=M=>{if(h)for(let g=0;g<M.length;g+=3)M[g]*=-1;return M},o=c(u(1)),_=c(u(.12));p.setAttribute("position",new sn(o,3)),p.setAttribute("open",new sn(_,3)),p.setAttribute("uv",e.attributes.uv);let f=e.index.array.slice();if(h)for(let M=0;M<f.length;M+=3)[f[M],f[M+1]]=[f[M+1],f[M]];p.setIndex(new sn(f,1));{let M=new Map,g=[],x=new Int32Array(r);for(let A=0;A<r;A++){let D=[n.getX(A),n.getY(A),n.getZ(A)].map(F=>Math.round(F*200)).join(),L=M.get(D);L===void 0&&(M.set(D,L=g.length),g.push(j())),x[A]=L}let b=j(),m=j(),S=j();for(let A=0;A<f.length;A+=3){b.fromArray(o,f[A]*3),m.fromArray(o,f[A+1]*3).sub(b),S.fromArray(o,f[A+2]*3).sub(b),m.cross(S);for(let D=0;D<3;D++)g[x[f[A+D]]].add(m)}let C=new Float32Array(r*3);for(let A=0;A<r;A++)g[x[A]].clone().normalize().toArray(C,A*3);p.setAttribute("normal",new sn(C,3))}let E={uH:{value:new bt},uOp:{value:0},uA:{value:t},uM:{value:new bt},u0:{value:j()},u1:{value:j()},u2:{value:j()}},v=new ut(p,Ot("varying vec3 vN; varying vec2 vU;",`vec3 p=mix(position,open,uOp)*${a}; vec4 w=uH*vec4(p,1.); vP=(uM*w).xyz; vN=mat3(uM)*mat3(uH)*normal; vU=uv;`,"vec3 t=texture2D(uA,vU).rgb; float l=dot(t,vec3(.3,.5,.2)), w=ns(vec3(vU*23.,1.)); t=mix(vec3(.10,.048,.02),vec3(.27,.145,.065),smoothstep(.0,.55,l+w*.16)); c=lit(vP,normalize(vN),t,.52,vec3(.04),.75,.8);",{vdef:"attribute vec3 open; uniform mat4 uH,uM; uniform float uOp;",def:"uniform sampler2D uA;",u:E}));v.frustumCulled=!1,i.add(v);let d=new Ps(1,1,1,18,34,!0),y=new ut(d,Ot("varying vec3 vN,vO;","float t=position.y+.5, a=atan(position.x,position.z); vec3 A=mix(u0,u1,t), B=mix(u1,u2,t); vec3 q=mix(A,B,t), T=normalize(mix(u1-u0,u2-u1,t)), X=normalize(cross(T,vec3(.01,1.,.02))), Y=cross(X,T); float r=mix(.043,.072,smoothstep(0.,.45,t)); r=mix(r,.086,smoothstep(.6,1.,t)); r*=1.+.055*sin(t*52.+sin(a*2.)*1.6)*(1.-t*.4)+.03*sin(t*31.-a*3.); r=mix(.05,r,smoothstep(0.,.045,t)); vec3 d=X*sin(a)+Y*cos(a); vP=(uM*vec4(q+d*r,1.)).xyz; vN=mat3(uM)*normalize(d-T*.16*cos(t*52.+sin(a*2.)*1.6)); vO=vec3(a,t,0.);","float w=ns(vec3(vO.x*3.,vO.y*26.,1.)), g=ns(vec3(vO.x*30.,vO.y*200.,4.)); vec3 ab=mix(vec3(.075,.036,.018),vec3(.20,.105,.048),w*.7+g*.3); if(vO.y<.13) ab=vec3(.05,.03,.018)*(.6+.8*step(.5,fract(vO.x*14.))); c=lit(vP,normalize(vN),ab,.5,vec3(.04),.7,.75);",{vdef:"uniform vec3 u0,u1,u2; uniform mat4 uM;",u:E,side:Yt}));y.frustumCulled=!1,i.add(y),l.push({left:h,hand:v,sleeve:y,u:E})}return l}var si=(i,e)=>i.font=`${e}px Secular, sans-serif`;function Fd(i){let e=[],t=new Mn(2,2);for(let s=0;s<16;s++){let r=new ut(t,new yn({transparent:!0,depthTest:!1,depthWrite:!1,blending:wn,uniforms:{v:{value:1},k:{value:0},col:{value:new kt},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k,a,v; uniform vec3 col; varying vec2 u; float L(float d,float w){ float e=fwidth(d); return smoothstep(w+e,w-e,abs(d)); }
    void main(){ float r=length(u), x=0.; if(k<.5) x=max(L(r-.72,.055),smoothstep(.13,.09,r)); else if(k<1.5){ vec2 q=abs(u); float b=max(q.x,q.y); x=L(b-.86,.035)*step(.52,min(q.x,q.y)); } else if(k<2.5){ vec2 q=vec2(abs(u.x),u.y); float d=max(dot(q-vec2(0.,.8),normalize(vec2(1.,.62))),-(q.y+.55)-0.); float d2=dot(q-vec2(0.,.05),normalize(vec2(1.,.62))); x=smoothstep(.03,-.03,d)*smoothstep(-.03,.03,d2); } else if(k<3.5) x=smoothstep(.5,.4,abs(u.x)+abs(u.y)); else if(k<4.5) x=L(r-.6,.045); else if(k<5.5){ float an=atan(u.x,u.y)/6.2832+.5; x=max(L(r-.9,.05)*step(an,v),L(r-.9,.05)*.22); } else if(k<6.5){ vec2 q=abs(u); x=L(q.x-q.y,.075)*step(.45,q.x)*step(q.x,.95); } else if(k>7.5){ x=max(L(r-.82,.07),max(L(u.x,.045),L(u.y,.045))*step(.32,r)*step(r,.82)); x=max(x,smoothstep(.15,.10,r)); } else x=smoothstep(.09,.0,abs(r-.86))*smoothstep(.45,.15,abs(atan(u.x,u.y))); float s=x; if(s*a<.01) discard; gl_FragColor=vec4(col,s*a); }`}));r.renderOrder=20,r.frustumCulled=!1,r.visible=!1,i.add(r),e.push(r)}let n=0;return{begin(){n=0},put(s,r,a,l,u,h=1,p=0,c=40,o=1){if(n>=e.length)return;let _=e[n++];_.visible=!0,_.position.copy(r).multiplyScalar(c),_.scale.setScalar(a*c),_.quaternion.copy(u),p&&_.rotateZ(p),_.material.uniforms.k.value=s,_.material.uniforms.col.value.set(l),_.material.uniforms.a.value=h,_.material.uniforms.v.value=o},end(){for(let s=n;s<e.length;s++)e[s].visible=!1}}}var Hi=1600,Xs=1e3,Ys=[2.72,1.7];function Od(){let i=br(Ys[0],Ys[1],Hi),e=[];i.renderOrder=30;let t="menu",n="#26241c",s="#a8260f",r="rgba(38,36,28,.62)",a=(f,E,v,d,y,M=n,g="center")=>{si(f,y),f.textAlign=g,f.fillStyle=M,f.fillText(E,v,d)},l=Object.assign(document.createElement("canvas"),{width:Hi,height:Xs});{let f=l.getContext("2d");f.fillStyle="#3b2c1d",f.beginPath(),f.roundRect(4,4,Hi-8,Xs-8,34),f.fill(),f.strokeStyle="#1f160d",f.lineWidth=8,f.stroke(),f.save(),f.shadowColor="rgba(0,0,0,.55)",f.shadowBlur=22,f.shadowOffsetY=6;let E=f.createLinearGradient(0,0,Hi,Xs);E.addColorStop(0,"#e6dabb"),E.addColorStop(.6,"#dccfab"),E.addColorStop(1,"#cdbd93"),f.fillStyle=E,f.fillRect(34,34,Hi-68,Xs-68),f.restore();for(let d=0;d<5200;d++)f.fillStyle=`rgba(${d%2?"90,70,35":"255,250,230"},${Math.random()*.11})`,f.fillRect(34+Math.random()*(Hi-70),34+Math.random()*(Xs-70),1+Math.random()*3,1+Math.random()*3);f.strokeStyle="rgba(90,65,30,.13)",f.lineWidth=3;for(let d of[Hi/3,Hi*2/3])f.beginPath(),f.moveTo(d,34),f.lineTo(d+3,Xs-34),f.stroke();let v=f.createLinearGradient(0,0,0,62);v.addColorStop(0,"#c9c6bb"),v.addColorStop(1,"#6f6c62"),f.fillStyle=v,f.beginPath(),f.roundRect(Hi/2-150,0,300,46,12),f.fill()}let u=(f,E,v,d,y,M,g,x)=>{e.push([E,v,d,y,M]),f.fillStyle=x?"rgba(255,252,238,.85)":g?"rgba(255,250,232,.6)":"rgba(255,250,232,.26)",f.fillRect(v,d,y,M),f.strokeStyle=x?n:"rgba(38,36,28,.45)",f.lineWidth=x?6:3,f.strokeRect(v,d,y,M),g&&(f.strokeStyle=s,f.lineWidth=8,f.lineJoin="round",f.beginPath(),f.moveTo(v-7,d-4),f.lineTo(v+y+5,d-7),f.lineTo(v+y+7,d+M+5),f.lineTo(v-5,d+M+7),f.lineTo(v-8,d-12),f.stroke(),M>200&&(f.lineWidth=11,f.lineCap="round",f.beginPath(),f.moveTo(v+22,d+36),f.lineTo(v+38,d+54),f.lineTo(v+70,d+14),f.stroke()))},h=(f,E,v,d,y,M,g,x,b)=>{e.push([E,v,d,y,M]),f.save(),f.shadowColor="rgba(0,0,0,.4)",f.shadowBlur=b?20:8,f.shadowOffsetY=5,f.fillStyle=b?"#c93217":s,f.beginPath(),f.roundRect(v,d,y,M,14),f.fill(),f.restore(),f.strokeStyle="rgba(255,240,205,.6)",f.lineWidth=4,f.beginPath(),f.roundRect(v+9,d+9,y-18,M-18,8),f.stroke(),a(f,g,v+y/2,d+M/2+4,x,"#fff4da")},p=(f,E,v,d)=>{f.save(),f.translate(E,v),f.transform(1,-.05,-.2,1,0,0),f.direction="ltr",f.lineJoin="round",si(f,d),f.textAlign="right",f.strokeStyle=n,f.lineWidth=d*.17,f.strokeText("Mustang",0,0),f.fillStyle="#f0b429",f.fillText("Mustang",0,0),f.restore(),f.direction="rtl"},c=(f,E,v,d,y,M)=>{f.save(),f.translate(v,d),f.rotate(-.16),f.globalAlpha=.82,si(f,y);let g=f.measureText(E).width+y*.9;f.strokeStyle=M,f.lineWidth=y*.09,f.strokeRect(-g/2,-y*.78,g,y*1.5),a(f,E,0,y*.05,y,M),f.restore()},o=(f,E,v,d,y)=>{f.beginPath();for(let M=0;M<10;M++){let g=M*Math.PI/5-Math.PI/2,x=M%2?d*.44:d;f.lineTo(E+Math.cos(g)*x,v+Math.sin(g)*x)}f.closePath(),f.fillStyle=y?"#e0a01e":"rgba(38,36,28,.10)",f.fill(),f.strokeStyle=y?n:"rgba(38,36,28,.35)",f.lineWidth=d*.1,f.stroke()},_=(f,E)=>+(localStorage.getItem("air-star-"+f+E)||0);return i.paint=(f,E,v)=>i.draw([t=v.mode,f.kind,f.level,E,v.flip,v.how,f.score,f.mission,v.wait,f.mission===9&&f.kills,f.mission===5&&f.fun].join(),(d,y,M)=>{e.length=0;let g=f.mission>1,x=f.mission===9;if(d.drawImage(l,0,0),t==="menu"){p(d,y-84,132,104),[["1","\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",910,146],["2","\u05D4\u05E8\u05DB\u05D1\u05EA",794,106],["3","\u05D4\u05DE\u05E4\u05E2\u05DC",678,106],["4","\u05D4\u05E6\u05D9",592,76],["5","\u05D4\u05D0\u05D9",506,76],["9","\u05D7\u05D5\u05E4\u05E9\u05D9",390,106]].forEach(([b,m,S,C])=>{u(d,"mission:"+b,S,66,C,78,f.mission===+b,E==="mission:"+b),a(d,m,S+C/2,107,32)});{let b={1:i.map,2:i.map2,3:i.map3,4:i.map4,5:i.map5,9:i.map2}[f.mission],m=f.mission===3,S=f.mission===4,C=f.mission===5;d.save(),d.translate(330,m||S||C||x?432:420),d.scale(.92,.92),d.rotate(-.028),d.shadowColor="rgba(0,0,0,.45)",d.shadowBlur=16,d.shadowOffsetY=6,d.fillStyle="#f7f2e2",d.fillRect(-258,-300,516,600),d.shadowColor="transparent";let A=484;if(b){d.drawImage(b.c,-A/2,-284,A,A);let D=W=>[W[0]/b.N*A-A/2,W[1]/b.N*A-284],L=(W,U,T)=>{si(d,34);let H=d.measureText(W).width;d.fillStyle="rgba(247,242,226,.88)",d.fillRect(U-H/2-10,T-24,H+20,46),a(d,W,U,T+2,34,s)},F=D(b.a),k=D(b.b);m?L("\u05D4\u05DE\u05E4\u05E2\u05DC",k[0],k[1]+92):C?L("\u05D4\u05D0\u05D9",k[0],k[1]+160):S?(L("\u05D4\u05E6\u05D9",F[0],F[1]+62),L("\u05D7\u05D5\u05E3 \u05D4\u05E0\u05D7\u05D9\u05EA\u05D4",k[0],k[1]-34)):x?(L("\u05D2\u05F3\u05D9\u05E4\u05D9\u05DD \u05D5\u05D8\u05E0\u05E7\u05D9\u05DD",F[0]+130,F[1]+58),L("\u05E8\u05DB\u05D1\u05EA",k[0]-60,k[1]-40)):g?(L("\u05D4\u05E8\u05DB\u05D1\u05EA",F[0]+30,F[1]+52),L("\u05D4\u05EA\u05D7\u05E0\u05D4",k[0]-6,k[1]-62)):(L("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",F[0]+150,F[1]+6),L("\u05D4\u05D2\u05E9\u05E8",k[0]+6,k[1]+62))}a(d,m?"\u05DE\u05E4\u05E2\u05DC \u05D4\u05D8\u05E0\u05E7\u05D9\u05DD, 1944":S?"\u05D4\u05E6\u05D9 \u05D4\u05D2\u05E8\u05DE\u05E0\u05D9, 1944":C?"\u05D4\u05D0\u05D9 \u05D4\u05DE\u05D1\u05D5\u05E6\u05E8, 1944":x?"\u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1, 1944":g?"\u05D4\u05DE\u05E1\u05D9\u05DC\u05D4 \u05DC\u05E0\u05D5\u05D9\u05D1\u05D5\u05E8\u05D2, 1944":"\u05D4\u05D3\u05E0\u05D5\u05D1\u05D4, 1944",0,250,36,n),d.restore()}["p51","spit","f6f"].forEach((b,m)=>{let S=_t[b],C=292,A=y-70-(m+1)*C-m*22,D=200,L=f.kind===b;u(d,"kind:"+b,A,D,C,350,L,E==="kind:"+b),i.pics&&d.drawImage(i.pics[b],A+4,D+6,C-8,(C-8)*380/640),a(d,S.name,A+C/2,D+196,38),[["\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",S.max/190],["\u05D6\u05E8\u05D9\u05D6\u05D5\u05EA",(S.roll/2.25+S.turn/1.12)/2],["\u05D7\u05D5\u05D6\u05E7",S.hull/150]].forEach(([F,k],W)=>{let U=D+240+W*36;a(d,F,A+C-22,U,28,n,"right");for(let T=0;T<5;T++)d.beginPath(),d.arc(A+C-140-T*27,U-1,9,0,7),d.fillStyle=T<Math.round(k*5)?n:"rgba(38,36,28,.18)",d.fill()})}),x?(d.fillStyle="rgba(61,106,44,.13)",d.fillRect(y-70-920,592,920,92),a(d,"\u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA. \u05DC\u05E8\u05D3\u05D5\u05E3, \u05DC\u05D9\u05E8\u05D5\u05EA \u05D5\u05DC\u05D9\u05D4\u05E0\u05D5\u05EA",y-530,640,42,"#2f5520")):f.mission===5?[...Rr.map((b,m)=>[m,b.name,Pd[m]+" \u05DE\u05D8\u05E8\u05D5\u05EA"]),["f","\u05DB\u05D9\u05E3","\u05DC\u05D0 \u05E0\u05E4\u05D2\u05E2\u05D9\u05DD"]].forEach(([b,m,S],C)=>{let D=y-70-(C+1)*213-C*22.6,L=592,F=b==="f";if(u(d,"level:"+b,D,L,213,92,F?!!f.fun:!f.fun&&f.level===b,E==="level:"+b),a(d,m,D+213-20,L+33,40,F?"#2f5520":n,"right"),a(d,S,D+14,L+72,25,r,"left"),!F)for(let k=0;k<3;k++)o(d,D+213-28-k*27,L+72,11,k<_(5,b))}):Rr.forEach((b,m)=>{let C=y-70-(m+1)*292-m*22,A=592;u(d,"level:"+m,C,A,292,92,f.level===m,E==="level:"+m),a(d,b.name,C+292-24,A+36,42,n,"right");for(let D=0;D<3;D++)o(d,C+292-38-D*32,A+73,13,D<_(f.mission,m));a(d,f.mission===3?`${19+[4,5,7][m]} \u05DE\u05D8\u05E8\u05D5\u05EA`:f.mission===4?`${b.ships} \u05D0\u05D5\u05E0\u05D9\u05D5\u05EA`:g?`${b.cars.length} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA`:`${b.n+b.more} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD`,C+24,A+48,32,r,"left")}),h(d,"go",y-70-920,726,920,122,g&&v.wait?{2:"\u05D4\u05E8\u05DB\u05D1\u05EA \u05D1\u05D3\u05E8\u05DA\u2026",3:"\u05D4\u05DE\u05E4\u05E2\u05DC \u05D1\u05D3\u05E8\u05DA\u2026",4:"\u05D4\u05E6\u05D9 \u05D1\u05D3\u05E8\u05DA\u2026",5:"\u05D4\u05D0\u05D9 \u05D1\u05D3\u05E8\u05DA\u2026",9:"\u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1 \u05D1\u05D3\u05E8\u05DA\u2026"}[f.mission]:"\u05DC\u05D4\u05DE\u05E8\u05D9\u05D0",78,E==="go"),u(d,"flip",90,726,480,122,!1,E==="flip"),a(d,v.dev==="vr"?"\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D0\u05D2\u05D5\u05D3\u05DC \u05D0\u05DC\u05D9\u05DA:":"\u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D0\u05DC\u05D9\u05DA:",330,768,32,r),a(d,v.flip?"\u05D4\u05D0\u05E3 \u05D9\u05D5\u05E8\u05D3":"\u05D4\u05D0\u05E3 \u05E2\u05D5\u05DC\u05D4",330,814,40),a(d,v.how,y/2,912,34,n)}else{let b=t==="end";if(p(d,y-80,120,84),a(d,b?"\u05D3\u05D5\u05D7 \u05DE\u05E9\u05D9\u05DE\u05D4":"\u05D4\u05E4\u05E1\u05E7\u05D4",y/2-40,130,88,n),b?(a(d,f.mission===5?f.won?"\u05D4\u05D0\u05D9 \u05E0\u05E7\u05D9, \u05DC\u05D0 \u05E0\u05E9\u05D0\u05E8 \u05D0\u05E3 \u05D0\u05D5\u05D9\u05D1":f.why||`${f.left} \u05DE\u05D8\u05E8\u05D5\u05EA \u05E0\u05E9\u05D0\u05E8\u05D5`:f.mission===3?f.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E2\u05DC \u05D4\u05D5\u05E9\u05DE\u05D3":f.why||`${f.left} \u05DE\u05D8\u05E8\u05D5\u05EA \u05E0\u05E9\u05D0\u05E8\u05D5`:f.mission===4?f.won?"\u05DB\u05DC \u05D4\u05E6\u05D9 \u05D4\u05D5\u05D8\u05D1\u05E2, \u05D4\u05D7\u05D5\u05E3 \u05E0\u05D9\u05E6\u05DC":f.why||`${f.left} \u05D0\u05D5\u05E0\u05D9\u05D5\u05EA \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D7\u05D5\u05E3`:g?f.won?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4":f.why||`${f.left} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05EA\u05D7\u05E0\u05D4`:f.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5, \u05D4\u05D2\u05E9\u05E8 \u05E0\u05D9\u05E6\u05DC":f.why||`${f.left} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8`,y/2-40,214,44,r),[[f.mission===3||f.mission===5?"\u05DE\u05D8\u05E8\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DE\u05D3\u05D5":f.mission===4?"\u05D0\u05D5\u05E0\u05D9\u05D5\u05EA \u05E9\u05D4\u05D5\u05D8\u05D1\u05E2\u05D5":g?"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DE\u05D3\u05D5":"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",`${f.all-f.left} \u05DE\u05EA\u05D5\u05DA ${f.all}`],["\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",f.kills-(f.all-f.left)-(f.tanks||0)],["\u05E4\u05D2\u05D9\u05E2\u05D5\u05EA",f.shots?Math.round(f.hits/f.shots*100)+"%":"0%"],["\u05E0\u05D9\u05E7\u05D5\u05D3",f.score.toLocaleString("en")],["\u05E9\u05D9\u05D0",f.record?"\u05E9\u05D9\u05D0 \u05D7\u05D3\u05E9!":(f.best||0).toLocaleString("en")]].forEach(([m,S],C)=>{let A=312+C*82;a(d,m,y-190,A,46,n,"right"),a(d,String(S),640,A,50,C===4&&f.record?s:n,"left"),d.strokeStyle="rgba(38,36,28,.3)",d.lineWidth=2,d.beginPath(),d.moveTo(630,A+38),d.lineTo(y-180,A+38),d.stroke()}),["\u05E0\u05D9\u05E6\u05D7\u05D5\u05DF","\u05D1\u05DC\u05D9 \u05DC\u05D4\u05EA\u05E8\u05E1\u05E7","\u05E8\u05E6\u05E3 \u05E9\u05DC 3"].forEach((m,S)=>{let C=520-S*160;o(d,C,600,54,f.stars?.[S]),a(d,m,C,684,30,f.stars?.[S]?n:r)}),c(d,f.won?"\u05D4\u05D5\u05E9\u05DC\u05DE\u05D4":"\u05E0\u05DB\u05E9\u05DC\u05D4",360,420,96,f.won?"#3d6a2c":s)):[...v.help].forEach((m,S)=>{si(d,44);let C=d.measureText(m).width;a(d,m,y/2,290+S*84,Math.min(44,44*(y-200)/C))}),b&&f.won){h(d,"next",y/2+180,760,480,130,f.mission<5?"\u05DC\u05DE\u05E9\u05D9\u05DE\u05D4 \u05D4\u05D1\u05D0\u05D4":"\u05DC\u05D8\u05D9\u05E1\u05D4 \u05D7\u05D5\u05E4\u05E9\u05D9\u05EA",58,E==="next"),u(d,"go",y/2-230,760,380,130,!1,E==="go"),a(d,"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD",y/2-40,828,52),u(d,"menu",y/2-660,760,400,130,!1,E==="menu"),a(d,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",y/2-460,828,52);return}h(d,b?"go":"on",y/2+20,760,640,130,b?"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD":"\u05DC\u05D4\u05DE\u05E9\u05D9\u05DA",68,E===(b?"go":"on")),u(d,"menu",y/2-660,760,640,130,!1,E==="menu"),a(d,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",y/2-340,828,56)}}),i.at=(f,E)=>{let v=(f/Ys[0]+.5)*Hi,d=(.5-E/Ys[1])*Xs;return e.find(([,y,M,g,x])=>v>y&&v<y+g&&d>M&&d<M+x)?.[0]||""},i.hot=e,i.next=(f,E,v)=>{let d=e.find(b=>b[0]===f);if(!d)return e.find(b=>b[0]==="go"||b[0]==="on")?.[0]||"";let y=d[1]+d[3]/2,M=d[2]+d[4]/2,g=f,x=1e9;for(let b of e){if(b===d)continue;let m=b[1]+b[3]/2-y,S=b[2]+b[4]/2-M,C=m*E+S*v,A=Math.abs(m*v)+Math.abs(S*E);if(C<40)continue;let D=C+A*1.6;D<x&&(x=D,g=b[0])}return g},i}var zd=new Float64Array(1),kd=new Int32Array(zd.buffer);function Hd(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let b of n)s+=b.itemSize;let r=n.length>0?n[0].count:0,a=t?t.count:r,l=e*.5,u=Math.pow(10,Math.log10(1/e)),h=l*u,p=new Float64Array(r*s),c=0;for(let b of n){let m=b.itemSize;for(let S=0;S<r;S++)for(let C=0;C<m;C++){let A=Math.trunc(b.getComponent(S,C)*u+h)+0;p[S*s+c+C]=A===A?A:.5}c+=m}let o=1;for(;o<r*2;)o<<=1;let _=o-1,f=new Uint32Array(o).fill(4294967295),E=new Uint32Array(r).fill(4294967295),v=new Uint32Array(r),d=new Uint32Array(a),y=0;for(let b=0;b<a;b++){let m=t?t.getX(b):b,S=E[m];if(S===4294967295){let C=m*s,A=-2128831035;for(let L=0;L<s;L++)zd[0]=p[C+L],A^=kd[0]^kd[1],A=Math.imul(A,2654435761),A^=A>>>16;A=Math.imul(A,2246822507),A^=A>>>13,A=Math.imul(A,3266489909),A^=A>>>16;let D=A&_;for(;;){let L=f[D];if(L===4294967295){v[y]=m,S=y++,f[D]=m;break}let F=L*s,k=!0;for(let W=0;W<s;W++)if(p[F+W]!==p[C+W]){k=!1;break}if(k){S=E[L];break}D=D+1&_}E[m]=S}d[b]=S}let M=v.subarray(0,y),g=new Map,x=i.clone();for(let b in i.attributes)x.setAttribute(b,Bd(i.attributes[b],M,g));for(let b in i.morphAttributes)x.morphAttributes[b]=i.morphAttributes[b].map(m=>Bd(m,M,g));return x.setIndex(y>65535?new As(d.buffer,1):new Es(d,1)),x}function Bd(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?t.get(s):void 0;if(a===void 0){let u=new s.array.constructor(e.length*r);for(let h=0;h<e.length;h++)for(let p=0;p<r;p++)u[h*r+p]=s.array[e[h]*r+p];a=n?new s.constructor(u,r,s.meshPerAttribute):new i.constructor(u,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&t.set(s,a)}let l=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return l.name=i.name,n||(l.gpuType=i.gpuType),l}var lu=i=>282*i+418*i*i*i,Xv=i=>{let e=Ee(i/700,-1,1);for(let t=0;t<7;t++)e-=(lu(e)-i)/(282+1254*e*e);return e},Cr=(i,e,t)=>{let n=Ee((t-i)/(e-i));return n*n*(3-2*n)},Vd=i=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${i},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`;async function Gd(i,e){let t=cn||un,n=await(await ps("rail.bin")).arrayBuffer(),s=new DataView(n).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s))),a=4+s,l=ne=>{let he=new Int16Array(n,a,ne);return a+=ne*2,he},u=ne=>{let he=new Uint8Array(n,a,ne);return a+=ne,he},{X0:h,X1:p,PIECES:c}=r,o=Float32Array.from(l(r.line),ne=>ne/4),_=Float32Array.from(l(r.route*2),ne=>ne/5),f=l(r.houses*6),E=l(r.trees*2),v=u(r.trees),d=u(r.trees*3),y=(p-h)/c,M=await Promise.all(Array.from({length:c},(ne,he)=>Xn(`rail_${he}.webp`,{aniso:t?4:12,size:un?[1024,512]:0}))),g=new An;g.visible=!1,i.add(g);let x=(ne,he,ve)=>(ne.frustumCulled=!1,ne.renderOrder=he,ne.box=ve,g.add(ne),ne),b=e.h,m=r.line,S=ne=>{let he=Ee((ne-h)/(p-h)*(m-1),0,m-1.001),ve=Math.floor(he);return lt(o[ve],o[ve+1],he-ve)},C=Float32Array.from({length:m},(ne,he)=>b(h+he/(m-1)*(p-h),o[he])),A=C.map((ne,he)=>{let ve=0,xe=0;for(let Ae=-18;Ae<=18;Ae++){let He=Math.exp(-Ae*Ae/120);ve+=C[Ee(he+Ae,0,m-1)]*He,xe+=He}return ve/xe}),D=ne=>{let he=Ee((ne-h)/(p-h)*(m-1),0,m-1.001),ve=Math.floor(he);return lt(A[ve],A[ve+1],he-ve)},L=(ne,he)=>{let ve=b(ne,he);if(ne<h||ne>p)return ve;let xe=Math.abs(he-S(ne));return xe>160?ve:lt(ve,D(ne),Cr(160,14,xe)*Cr(h,h+200,ne)*Cr(p,p-200,ne))},F=t?34:68,k=t?26:44;M.forEach((ne,he)=>{let ve=[],xe=[],Ae=[];for(let We=0;We<=k;We++)for(let Qe=0;Qe<=F;Qe++){let je=h+(he+Qe/F)*y,mt=We/k*2-1,te=S(je)+lu(mt);ve.push(je,L(je,te),te),xe.push(Qe/F,We/k)}for(let We=0;We<k;We++)for(let Qe=0;Qe<F;Qe++){let je=We*(F+1)+Qe;Ae.push(je,je+F+1,je+1,je+1,je+F+1,je+F+2)}let He=new Xt;He.setAttribute("position",new gt(ve,3)),He.setAttribute("uv",new gt(xe,2)),He.setIndex(Ae),x(new ut(He,Ot("varying vec2 vU;","vP=position-uO; vU=uv;",e.skin+(t?" c*=1.+(1.-smoothstep(60.,420.,d))*(ns(vec3(w.xz*2.3,5.))-.5)*.6;":"").concat(t?"":" { float q=1.-smoothstep(60.,420.,d); if(q>0.) c*=1.+q*((ns(vec3(w.xz*2.3,5.))-.5)*.5+(ns(vec3(w.xz*.9,2.))-.5)*.3); }")+` al=smoothstep(1.,.88,abs(vU.y*2.-1.))*smoothstep(${h}.,${h+160}.,w.x)*smoothstep(${p}.,${p-160}.,w.x);`,{blend:wn,write:!0,def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:ne},uS:{value:e.shade},uW:{value:0}},vend:Vd("1.012")})),-5,[j(h+(he+.5)*y,20,S(h+(he+.5)*y)),1e3])});let W=(r.route-1)*10,U=(ne,he)=>{let ve=Ee(ne/10,0,r.route-1.001),xe=Math.floor(ve),Ae=ve-xe;return he.x=lt(_[xe*2],_[xe*2+2],Ae),he.z=lt(_[xe*2+1],_[xe*2+3],Ae),he.y=D(he.x)+.72*Kt,he};{let ne=[],he=[],ve=[],xe=[[-4.6,-.6],[-2.5,.42],[2.5,.42],[4.6,-.6]],Ae=j(),He=j();for(let Qe=0;Qe<r.route;Qe++){U(Qe*10-5,Ae),U(Qe*10+5,He);let je=He.x-Ae.x,mt=He.z-Ae.z,te=Math.hypot(je,mt)||1;U(Qe*10,Ae);for(let[zt,pt]of xe)ne.push(Ae.x-mt/te*zt*Kt,Ae.y+(pt-.72)*Kt,Ae.z+je/te*zt*Kt),he.push(zt,Qe*10);if(Qe)for(let zt=0;zt<3;zt++){let pt=(Qe-1)*4+zt;ve.push(pt,pt+4,pt+1,pt+1,pt+4,pt+5)}}let We=new Xt;We.setAttribute("position",new gt(ne,3)),We.setAttribute("uv",new gt(he,2)),We.setIndex(ve),x(new ut(We,Ot("varying vec2 vU;","vP=position-uO; vU=uv;","vec3 w=vP+uO; float d=length(vP), n=ns(w*3.1), n2=ns(w*.35); vec3 t=mix(vec3(.13,.115,.10),vec3(.25,.23,.205),n*.6+n2*.4); float fw=fwidth(vU.y), sl=smoothstep(.0,.06+fw,.21-abs(fract(vU.y/.72)-.5)*.72)*step(abs(vU.x),1.62); sl=mix(sl,.5*step(abs(vU.x),1.62),smoothstep(.25,.8,fw)); t=mix(t,vec3(.085,.062,.045)*(.7+.6*n),sl*.85); t=mix(t,vec3(.07,.055,.045),smoothstep(.5,.0,abs(abs(vU.x)-.9))*.45); float fx=fwidth(vU.x), r=smoothstep(.075+fx,.075-fx*.3,abs(abs(vU.x)-.9))*min(1.,.16/(fx+.001)); vec3 v=normalize(vP), rf=reflect(v,vec3(0.,1.,0.)); c=t*(SC*uSun.y*.62+vec3(.36,.47,.66)*.9); c=mix(c,vec3(.16,.15,.15)*SC*.5+sky(rf)*.55+SC*pow(max(dot(rf,uSun),0.),40.)*.8,r); c=air(c,vP);",{side:Yt,vend:Vd("1.004")})),-5)}let T=new Map,H=ne=>{let he=new Is(1,ne);return he.deleteAttribute("normal"),he.deleteAttribute("uv"),Hd(he,.001)},B=fs?[H(2),H(1),H(0)]:[H(1),H(0)];for(let ne=0;ne<r.trees;ne++){let he=E[ne*2]/5,ve=E[ne*2+1]/5;if(Math.abs(he+2250)<345&&Math.abs(ve-6775)<205)continue;let xe=Math.floor((he-h)/380)*2+(Math.abs(ve-S(he))>260?1:0);(T.get(xe)||T.set(xe,[]).get(xe)).push(ne)}let V=Ot("varying vec3 vN,vC,vL; varying float vH;","float id=fract(iT.x*.731+iT.z*.317), dark=dot(iC,vec3(.33)); float cone=step(.66-smoothstep(.34,.2,dark)*.3,id); vec3 p=position; float k=.72+.56*ns(p*2.3+iT.xzy*.7); p*=k; float t=clamp(p.y*.5+.5,0.,1.); vec3 q=mix(vec3(p.x*1.04,p.y*1.12+1.02,p.z*1.04),vec3(p.x*mix(1.0,.16,t),t*3.7,p.z*mix(1.0,.16,t)),cone); vP=vec3(iT.x,iT.y,iT.z)+q*iT.w-uO; vN=normalize(mix(position,vec3(position.x,.45,position.z),cone)); vL=position*2.+id*9.; vH=mix(p.y*.5+.5,t*.8+.2,cone); vec2 su=(iT.xz)/36000.+.5; float sh=texture2D(uS,su).r; vC=pow(iC*(.86+.26*fract(id*7.3)),vec3(2.2))*vec3(1.04,1.,.72)*mix(vec3(.34,.42,.50),vec3(1.95,1.76,1.40),sh);",(t?"float n=smoothstep(.2,.8,ns(vL*3.6)); vec3 N=normalize(normalize(vN)+(n-.5)*.8); float nl=clamp(dot(N,uSun)*.7+.30,0.,1.); c=vC*(.18+1.25*nl)*(.22+.85*clamp(vH,0.,1.))*(.45+.92*n);":"float far=smoothstep(160.,700.,length(vP)); float n=ns(vL*2.4)*.45+ns(vL*6.3)*.35+ns(vL*15.)*.2; n=mix(smoothstep(.22,.78,n),.5,far*.5); vec3 N=normalize(normalize(vN)+(vec3(ns(vL*4.),ns(vL*4.+7.),ns(vL*4.+13.))-.5)*1.3); float nl=clamp(dot(N,uSun)*.7+.30,0.,1.); c=vC*(.16+1.25*nl)*(.22+.85*clamp(vH,0.,1.))*(.38+1.05*n); ")+"c+=vC*pow(max(dot(normalize(vP),uSun),0.),4.)*.5; c=air(c,vP);",{vdef:"attribute vec4 iT; attribute vec3 iC; uniform sampler2D uS; float h2(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); } float ns(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h2(i),h2(i+vec3(1,0,0)),f.x),mix(h2(i+vec3(0,1,0)),h2(i+vec3(1,1,0)),f.x),f.y),mix(mix(h2(i+vec3(0,0,1)),h2(i+vec3(1,0,1)),f.x),mix(h2(i+vec3(0,1,1)),h2(i+vec3(1,1,1)),f.x),f.y),f.z); }",u:{uS:{value:e.shade}}}),$=[];for(let ne of T.values()){let he=new Float32Array(ne.length*4),ve=new Uint8Array(ne.length*3),xe=j();ne.forEach((We,Qe)=>{let je=E[We*2]/5,mt=E[We*2+1]/5;he.set([je,L(je,mt),mt,v[We]/16*(t?1.24:1)],Qe*4),ve.set(d.subarray(We*3,We*3+3),Qe*3),xe.x+=je/ne.length,xe.z+=mt/ne.length});let Ae=new fn(he,4),He=new fn(ve,3,!0);$.push({c:xe.setY(20),n:ne.length,m:B.map(We=>{let Qe=new Fn;return Qe.setAttribute("position",We.attributes.position),Qe.setIndex(We.index),Qe.setAttribute("iT",Ae),Qe.setAttribute("iC",He),x(new ut(Qe,V),-6)})})}{let ne=Array.from({length:c},()=>({p:[],n:[],t:[],k:[],ix:[]})),he=j(),ve=j(),xe=j();for(let Ae=0;Ae<r.houses;Ae++){let[He,We,Qe,je,mt,te]=[f[Ae*6]/5,f[Ae*6+1]/5,f[Ae*6+2]/20,f[Ae*6+3]/20,f[Ae*6+4]/1e3,f[Ae*6+5]],zt=Ee(Math.floor((He-h)/y),0,c-1),pt=ne[zt],Vt=Math.cos(mt),Ge=Math.sin(mt),Nt=L(He,We)-.4,tt=Ae*7919%101/101,qe=Qe*je,z=te===1?qe>2500?9:6.5:te===2?9:qe<45?2.7:4.3+tt*1.7,R=te===1?0:te===2?je*.75:Math.min(qe<45?1.2:6,je*.42),K=(ze,Y,_e)=>[He+ze*Vt-_e*Ge,Nt+Y,We+ze*Ge+_e*Vt],Fe=([ze,,Y])=>[(ze-h)/y-zt,(Xv(Y-S(ze))+1)/2],Se=(ze,Y,_e)=>{let Ne=pt.p.length/3;he.set(...ze[0]),ve.set(...ze[1]).sub(he),xe.set(...ze[2]).sub(he),ve.cross(xe).normalize(),ze.forEach((Oe,Me)=>{pt.p.push(...Oe),pt.n.push(ve.x,ve.y,ve.z),pt.t.push(..._e?_e[Me]:Fe(Oe)),pt.k.push(Y)});for(let Oe=1;Oe+1<ze.length;Oe++)pt.ix.push(Ne,Ne+Oe,Ne+Oe+1)},Re=Qe/2,we=je/2,ce=te===0?1+tt*.98:2.05+tt*.4,le=z+.4,Le=.5;if(Se([K(-Re,0,we),K(Re,0,we),K(Re,le,we),K(-Re,le,we)],ce,[[0,0],[Qe,0],[Qe,le],[0,le]]),Se([K(Re,0,-we),K(-Re,0,-we),K(-Re,le,-we),K(Re,le,-we)],ce,[[0,0],[Qe,0],[Qe,le],[0,le]]),R){Se([K(Re,0,we),K(Re,0,-we),K(Re,le,-we),K(Re,le+R,0),K(Re,le,we)],ce,[[0,0],[je,0],[je,le],[we,le+R],[0,le]]),Se([K(-Re,0,-we),K(-Re,0,we),K(-Re,le,we),K(-Re,le+R,0),K(-Re,le,-we)],ce,[[0,0],[je,0],[je,le],[we,le+R],[0,le]]);let ze=R/we*Le;Se([K(-Re-Le,le-ze,we+Le),K(Re+Le,le-ze,we+Le),K(Re+Le,le+R,0),K(-Re-Le,le+R,0)],0),Se([K(Re+Le,le-ze,-we-Le),K(-Re-Le,le-ze,-we-Le),K(-Re-Le,le+R,0),K(Re+Le,le+R,0)],0)}else Se([K(Re,0,we),K(Re,0,-we),K(Re,le,-we),K(Re,le,we)],ce,[[0,0],[je,0],[je,le],[0,le]]),Se([K(-Re,0,-we),K(-Re,0,we),K(-Re,le,we),K(-Re,le,-we)],ce,[[0,0],[je,0],[je,le],[0,le]]),Se([K(-Re,le,we),K(Re,le,we),K(Re,le,-we),K(-Re,le,-we)],0);if(te===2){let ze=Math.min(3.4,we*.8),Y=27,_e=-Re+ze,Ne=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let Oe=0;Oe<4;Oe++){let[Me,Xe]=Ne[Oe],[ct,De]=Ne[(Oe+1)%4];Se([K(_e+Me*ze,0,Xe*ze),K(_e+ct*ze,0,De*ze),K(_e+ct*ze,Y,De*ze),K(_e+Me*ze,Y,Xe*ze)],2.1,[[0,0],[ze*2,0],[ze*2,Y],[0,Y]]),Se([K(_e+Me*ze*1.12,Y-.3,Xe*ze*1.12),K(_e+ct*ze*1.12,Y-.3,De*ze*1.12),K(_e,Y+15,0)],3,[[0,0],[1,0],[.5,1]])}}}ne.forEach((Ae,He)=>{if(!Ae.ix.length)return;let We=new Xt;We.setAttribute("position",new gt(Ae.p,3)),We.setAttribute("nor",new gt(Ae.n,3)),We.setAttribute("uv",new gt(Ae.t,2)),We.setAttribute("k",new gt(Ae.k,1)),We.setIndex(Ae.ix),x(new ut(We,Ot("varying vec2 vU; varying vec3 vN; varying float vK;","vP=position-uO; vU=uv; vN=nor; vK=k;","vec3 w=vP+uO, n=normalize(vN); float nl=max(dot(n,uSun),0.), sh=texture2D(uS,w.xz/36000.+.5).r; if(vK<.5){ c=texture2D(uA,vU).rgb*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*(.62+.62*nl)*(.86+.28*ns(w*vec3(1.7,5.,1.7))); } else if(vK>2.5){ c=vec3(.10,.115,.12)*(SC*nl*.8*sh+vec3(.36,.47,.66)); } else { float r=fract(vK); vec3 t=mix(vec3(.62,.56,.43),mix(vec3(.66,.63,.58),vec3(.55,.42,.27),step(.75,r)),step(.35,r)); t*=.84+.2*ns(w*.8)-.25*smoothstep(1.4,.2,vU.y); vec2 q=vec2(fract(vU.x/2.7),fract((vU.y-.55)/2.75)); float f=max(fwidth(vU.x),fwidth(vU.y)), e=.02+f*.35; float wi=smoothstep(.17-e,.17+e,.5-abs(q.x-.5)-.17)*smoothstep(-e,e,.24-abs(q.y-.5))*smoothstep(1.6,.4,f); if(vK>2.){ t=mix(vec3(.36,.35,.32),vec3(.55,.50,.40),step(.2,r))*(.8+.25*ns(w*.8))*(1.-.12*smoothstep(.0,.12,abs(fract(vU.x/1.2)-.5)-.40)*smoothstep(1.,.2,f)); wi=0.; } t=mix(t,vec3(.05,.06,.07),wi*.85); c=t*(SC*nl*.62*sh+vec3(.36,.47,.66)*.72+vec3(.05,.06,.035)); } c=air(c,vP);",{side:Yt,vdef:"attribute vec3 nor; attribute float k;",def:"uniform sampler2D uA,uS;",u:{uA:{value:M[He]},uS:{value:e.shade}}})),-6,[j(h+(He+.5)*y,10,S(h+(He+.5)*y)),1e3])})}{let ne=[[.16,8.4,.16,0,4.2],[2.3,.13,.13,0,7.9],[1.8,.13,.13,0,7.2]],he=[],ve=[];for(let[Qe,je,mt,,te]of ne){let zt=new Ni(Qe*1.3,je,mt*1.3).toNonIndexed();zt.translate(0,te,0),he.push(...zt.attributes.position.array),ve.push(...zt.attributes.normal.array)}let xe=new Fn;xe.setAttribute("position",new gt(he,3)),xe.setAttribute("nor",new gt(ve,3));let Ae=[],He=j(),We=j();for(let Qe=60;Qe<W-60;Qe+=52){U(Qe-4,He),U(Qe+4,We);let je=Math.atan2(We.x-He.x,We.z-He.z);U(Qe,He);let mt=He.x-Math.cos(je)*10,te=He.z+Math.sin(je)*10;Ae.push(mt,L(mt,te),te,je)}xe.setAttribute("iT",new fn(new Float32Array(Ae),4)),x(new ut(xe,Ot("varying vec3 vN;","float s=sin(iT.w),k=cos(iT.w); mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*position+iT.xyz-uO; vN=R*nor;","c=vec3(.13,.10,.075)*(SC*max(dot(normalize(vN),uSun),0.)*.7+vec3(.36,.47,.66)*.8); c=air(c,vP);",{vdef:"attribute vec3 nor; attribute vec4 iT;"})),-6)}let ue=110,Pe=new Fn,ae=new Mn(2,2),N=new fn(new Float32Array(ue*4),4),Z=new fn(new Float32Array(ue*4),4);Pe.setIndex(ae.index),Pe.setAttribute("position",ae.attributes.position),N.setUsage(Hn),Z.setUsage(Hn),Pe.setAttribute("iA",N),Pe.setAttribute("iB",Z);let O=x(new ut(Pe,Ot("varying vec2 vU; varying float vK;","vec2 f=vec2(sin(iB.x),cos(iB.x)); vP=iA.xyz-uO+vec3(f.x*position.y*iB.z+f.y*position.x*iB.y,0.,f.y*position.y*iB.z-f.x*position.x*iB.y); vU=position.xy; vK=iB.w; ","if(vK<0.){ vec3 w=vP+uO; float r=length(vU)+(ns(w*.45)-.5)*.5+(ns(w*1.6)-.5)*.2; al=smoothstep(.95,.35,r)*.92; c=mix(vec3(.012),vec3(.09,.066,.045),smoothstep(.30,.62,r)); c=air(c,vP)*al; } else { vec2 q=abs(vU); al=smoothstep(1.,.62,q.x)*smoothstep(1.,.9,q.y)*vK; c=vec3(0.); }",{side:Yt,blend:Pn,vdef:"attribute vec4 iA,iB;",end:"gl_FragColor.rgb*=gl_FragColor.a>0.?1.:0.;"})),-4),P=[],X=0,ee=ne=>{for(let he of e.lands){let ve=he.geometry.attributes.position,xe=ve.array;if(he.flat0||=xe.slice(),!ne)xe.set(he.flat0);else for(let Ae=0;Ae<xe.length;Ae+=3){let He=xe[Ae],We=Math.abs(xe[Ae+2]-S(He));He>h+200&&He<p-200&&We<600&&(xe[Ae+1]-=45*Cr(600,470,We)*Cr(h+200,h+420,He)*Cr(p-200,p-420,He))}ve.needsUpdate=!0}},G=j(),q=j();return{G:g,h:L,spot:U,mid:S,level:D,side:lu,LEN:W,end:r.end*10,maps:M,SUN:Ji,show(ne){ne!==g.visible&&ee(ne),g.visible=ne,e.h=ne?L:b},get on(){return g.visible},hole(ne,he){P.unshift([ne.x,L(ne.x,ne.z)+.25,ne.z,Math.random()*6,he]),P.length=Math.min(P.length,26)},clean(){P.length=0},begin(){X=0},shadow(ne,he,ve,xe,Ae){X>=ue||(N.setXYZW(X,ne.x,ne.y,ne.z,0),Z.setXYZW(X++,he,ve,xe,Ae))},update(ne,he){if(!g.visible)return;for(let xe of P){if(X>=ue)break;N.setXYZW(X,xe[0],xe[1],xe[2],0),Z.setXYZW(X++,xe[3],xe[4],xe[4],-1)}Pe.instanceCount=X,O.visible=X>0,N.needsUpdate=Z.needsUpdate=!0,he.getWorldDirection(q);let ve=(xe,Ae)=>{G.copy(xe).sub(ne);let He=G.length();return He<Ae*1.6||G.dot(q)>He*.42-Ae};for(let xe of g.children)xe.box&&(xe.visible=ve(xe.box[0],xe.box[1]));for(let xe of $){let Ae=G.copy(xe.c).sub(ne).length(),He=Ae<(t?2700:6e3)&&ve(xe.c,420),We=t?Ae<400?0:1:Ae<430?0:Ae<1300?1:2,Qe=t?Ee(1.02-Ae/2600,.3,.62)*(.45+.55*e.share):1;xe.m.forEach((je,mt)=>{je.visible=He&&mt===We,je.geometry.instanceCount=Math.ceil(xe.n*Qe)})}}}}var Pl=1024,xa=704,Cl=(i,e)=>i.font=`${e}px Secular, sans-serif`,Il=100,cu=700,uu=i=>Ee((i-Il)/(cu-Il),-.04,1.04)*300-150,Yv=()=>{let i=Object.assign(document.createElement("canvas"),{width:Pl,height:1024}),e=i.getContext("2d");e.textAlign="center",e.textBaseline="middle";let t=e.createLinearGradient(0,0,0,xa);t.addColorStop(0,"#33363a"),t.addColorStop(.5,"#1d1f22"),t.addColorStop(1,"#141517"),e.fillStyle=t,e.beginPath(),e.roundRect(4,4,262,xa-8,44),e.fill(),e.strokeStyle="#5b5f63",e.lineWidth=7,e.stroke(),e.fillStyle="#050506",e.beginPath(),e.roundRect(120,104,32,496,16),e.fill(),e.strokeStyle="#6d7176",e.lineWidth=4,e.stroke();for(let a=0;a<=10;a++){let l=152+a*40,u=a%5===0;e.strokeStyle=u?"#dfe6c4":"#7d8071",e.lineWidth=u?8:4;for(let h of[-1,1])e.beginPath(),e.moveTo(136+h*34,l),e.lineTo(136+h*(u?72:54),l),e.stroke()}e.fillStyle="#fff",Cl(e,64),e.fillText("\u05DE\u05D4\u05E8",136,58),e.fillText("\u05DC\u05D0\u05D8",136,650),e.save(),e.translate(660,352);let n=e.createLinearGradient(-300,-300,300,300);n.addColorStop(0,"#8b9094"),n.addColorStop(.45,"#33363a"),n.addColorStop(1,"#16181a"),e.fillStyle=n,e.beginPath(),e.arc(0,0,346,0,7),e.fill();let s=e.createRadialGradient(0,-70,30,0,0,320);s.addColorStop(0,"#1d2023"),s.addColorStop(1,"#08090a"),e.fillStyle=s,e.beginPath(),e.arc(0,0,316,0,7),e.fill(),e.strokeStyle=e.fillStyle="#eef2d8";for(let a=Il;a<=cu;a+=20){let l=uu(a)*Math.PI/180,u=a%100===0;e.lineWidth=u?12:5,e.beginPath(),e.moveTo(Math.sin(l)*272,-Math.cos(l)*272),e.lineTo(Math.sin(l)*(u?232:252),-Math.cos(l)*(u?232:252)),e.stroke(),u&&a>Il&&a<cu&&(Cl(e,62),e.fillText(a,Math.sin(l)*184,-Math.cos(l)*184+4))}Cl(e,36),e.fillStyle="#b8bda5",e.fillText("\u05E7\u05DE\u05F4\u05E9",0,262),e.restore(),e.fillStyle="#fff",Cl(e,150);for(let a=0;a<10;a++)e.fillText(a,50+a*100,790);let r=new Di(i);return r.flipY=!1,r.anisotropy=8,r};function Wd(i){let e={t:{value:Yv()},n:{value:0},k:{value:0},tr:{value:0},b:{value:-9},d:{value:new fe},s:{value:0},lit:{value:0}},t=new ut(new Mn(1,xa/Pl),new yn({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 u; void main(){ u=vec2(uv.x*1024.,(1.-uv.y)*704.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D t; uniform float n,k,tr,b,s,lit; uniform vec3 d; varying vec2 u;
    void main(){ float w=fwidth(u.y)*.8+.5; vec4 c=texture2D(t,u/1024.); vec3 up=vec3(.35,1.,.42), dn=vec3(1.,.55,.16), go=tr>0.?up:dn; float g=min(1.,abs(tr)); vec2 p=u-vec2(660.,352.); float r=length(p);
      if(u.x<275.){ float on=u.y<100.?smoothstep(.1,.3,k):u.y>610.?smoothstep(.1,.3,-k):-1.; if(on>=0.) c.rgb=mix(c.rgb,mix(vec3(.72),(u.y<100.?up:dn)*1.15,on),smoothstep(.35,.7,c.r));
        float y=352.-k*200.; vec3 kc=k>.01?up:k<-.01?dn:vec3(.92); float in1=smoothstep(w,-w,abs(u.x-136.)-11.)*step(min(y,352.),u.y)*step(u.y,max(y,352.)); c.rgb=mix(c.rgb,kc,in1);
        vec2 q=abs(u-vec2(136.,y))-vec2(74.,16.); float e=length(max(q,0.))+min(max(q.x,q.y),0.)-20.; c.rgb*=1.-.6*smoothstep(26.,0.,e); float sh=clamp(.5-(u.y-y)/72.,0.,1.); vec3 kn=mix(vec3(.30,.02,.01),vec3(.95,.16,.09),sh)+.35*smoothstep(.72,.9,sh); kn=mix(kn,vec3(1.),.8*smoothstep(3.+w,3.,abs(u.y-y))); c.rgb=mix(c.rgb,kn,smoothstep(w,-w,e)); }
      else if(r<330.){ float a=atan(p.x,-p.y); float arc=smoothstep(w,-w,abs(r-294.)-15.); c.rgb=mix(c.rgb,vec3(.07),arc*step(abs(a),2.62)); c.rgb=mix(c.rgb,mix(vec3(.55,.80,.95),go,g),arc*step(-2.62,a)*step(a,n));
        if(b>-5.){ vec2 x=vec2(sin(b),-cos(b)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))); float z=max(ac-(al-262.)*.62,al-318.); c.rgb=mix(c.rgb,vec3(0.),smoothstep(6.+w,6.,z)); c.rgb=mix(c.rgb,vec3(1.,.79,.2),smoothstep(w,-w,z)); }
        vec2 q=p-vec2(0.,176.); float i=floor(q.x/74.+1.5); if(i>=0.&&i<3.&&abs(q.y)<56.){ float v=i<.5?d.x:i<1.5?d.y:d.z; vec2 f=vec2((q.x/74.+1.5-i)*100.,q.y/.74); c.rgb=mix(c.rgb,mix(vec3(1.),go,g*.8),textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).r*step(.5,textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).a)); }
        vec2 h=vec2(abs(p.x),(p.y+88.)*sign(tr)); float ch=0.; for(int j=0;j<3;j++){ float jj=float(j), z=abs(h.y+(jj-1.)*34.-h.x*.62+16.)-8.; ch=max(ch,smoothstep(w,-w,z)*step(h.x,52.)*(.35+.65*step(abs(mod(s,3.)-jj-.5),.5))); } c.rgb=mix(c.rgb,go,ch*smoothstep(.15,.5,g));
        vec2 x=vec2(sin(n),-cos(n)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))), nd=max(ac-mix(13.,4.,clamp(al/270.,0.,1.)),max(al-272.,-al-50.)); c.rgb*=1.-.5*smoothstep(16.,0.,nd); c.rgb=mix(c.rgb,vec3(1.,.36,.16),smoothstep(w,-w,nd)); c.rgb=mix(c.rgb,vec3(.13),smoothstep(w,-w,r-30.)); }
      c.rgb*=1.+.25*lit; if(c.a<.02) discard; gl_FragColor=c; }`}));t.renderOrder=4,t.frustumCulled=!1,i.add(t);let n=0,s=0,r=0,a=0,l=0,u=new fe,h=(p,c,o)=>(u.set(p/Pl-.5,(.5-c/xa)*xa/Pl,0).applyMatrix4(t.matrixWorld).project(o),[(u.x+1)/2*innerWidth,(1-u.y)/2*innerHeight]);return{mesh:t,u:e,finger(p,c,o){if(!t.visible)return 0;let[_,f]=h(136,20,o),[E,v]=h(136,684,o),d=Math.max(26,(v-f)*.26);return Math.abs(p-(_+E)/2)<d&&c>f-10&&c<v+10?(v-f)*400/664:0},draw(p,{v:c,mark:o,lever:_,moving:f,on:E,half:v,xr:d},y){if(t.visible=E,!E){n=c,s=0;return}let M=c*3.6;s=lt(s,(c-n)/Math.max(p,.004),Jt(p,5)),n=c,e.tr.value=Ee(s/7,-1,1)*(Math.abs(s)>.9?1:0),e.s.value=(e.s.value+p*7)%3,e.n.value=lt(e.n.value,uu(M)*Math.PI/180,Jt(p,12)),e.b.value=o?uu(o*3.6)*Math.PI/180:-9,e.k.value=_;let g=Math.round(Ee(M,0,999)/5)*5;e.d.value.set(Math.floor(g/100),Math.floor(g/10)%10,g%10);let x=Math.round(_*10);x!==a&&(a=x,y(x)),l=f?1.2:l-p,r=lt(r,l>0?1:0,Jt(p,9)),e.lit.value=r;let b=(d?.142:.176)*(1+.3*r),m=v*.43-b/2-.004,S=Ee((.25-m)/.06);t.scale.setScalar(b),d?t.position.set(-.215+.017*r,-.062+.016*r,-.43):t.position.set(-Math.min(.274+.016*r,m),-.106+.075*S+.028*r,-.43),t.rotation.set(-.2,.42,0,"YXZ")}}}var On=i=>document.getElementById(i),ln=new dl({antialias:!0,powerPreference:"high-performance"}),vn=new vi,mn=new Ln(68,innerWidth/innerHeight,.07,9e4),wi=new An,Pr=Math.PI/180;ln.toneMapping=ci;ln.lightSky=new URLSearchParams(location.search).has("light");ln.outputColorSpace=bn;ln.setPixelRatio(Math.min(devicePixelRatio,1.5));ln.xr.enabled=!0;ln.xr.setReferenceSpaceType("local-floor");ln.xr.setFoveation(1);document.body.prepend(ln.domElement);vn.add(wi);wi.add(mn);var hu=()=>{if(ln.xr.isPresenting)return;let i=innerWidth/innerHeight;mn.aspect=i,mn.fov=i>1?68:90,mn.updateProjectionMatrix(),ln.setSize(innerWidth,innerHeight)};hu();addEventListener("resize",hu);var Ll=[],Ti=i=>{let e=String(i?.message||i).slice(0,300);if(Ll.length>3||Ll.includes(e))return;Ll.push(e),console.error(i);let t=On("fault")||On("page").appendChild(Object.assign(document.createElement("p"),{id:"fault",dir:"ltr"}));t.style.cssText="font:15px/1.4 monospace;color:#ffb0a0",t.textContent=Ll.join(" | ")};ln.debug.onShaderError=(i,e,t,n)=>Ti("shader: "+(i.getShaderInfoLog(t)||"")+(i.getShaderInfoLog(n)||"")+(i.getProgramInfoLog(e)||""));ln.domElement.addEventListener("webglcontextlost",()=>Ti("graphics memory lost"));addEventListener("error",i=>Ti(i.error||i.message));addEventListener("unhandledrejection",i=>Ti(i.reason));(async()=>{let i=0,e=()=>{On("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.min(99,Math.round(++i/17*100))}%`};await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]),await ml(),e();let[t,n,s,r,a]=await Promise.all([id(vn,e,ln),rd(vn,e),ad(vn,ln),od(vn),Ud(vn)]),l={mode:"menu",flip:localStorage.getItem("air-flip")==="1",how:"",help:[],paused:!1},u=Fd(vn),h=Od(),p=br(3.2,.52,1280),c=br(1,.3,256);vn.add(h,p,c),p.renderOrder=28,c.renderOrder=21;let o=1,_=0,f="go",E=()=>{},v=Wd(s.G),d={id:null,way:0,y:0,from:0},y=(Q,ge=1.8,Ie="#ffffff")=>{p.draw(Q+Ie,(Be,et,Lt)=>{Be.shadowColor="rgba(0,0,0,.6)",Be.shadowBlur=18,si(Be,118);let Ye=Be.measureText(Q).width;Ye>et*.94&&si(Be,118*et*.94/Ye),Be.lineJoin="round",Be.lineWidth=16,Be.strokeStyle="rgba(8,12,18,.85)",Be.strokeText(Q,et/2,Lt/2),Be.shadowBlur=0,Be.fillStyle=Ie,Be.fillText(Q,et/2,Lt/2)}),_=o=ge},M=Nd(t,n,r,{shout:y,pulse:(Q,ge)=>E(Q,ge),hole:()=>s.hole(),whole:()=>s.whole(),end:()=>{l.mode="end",f=g.won?"next":"go",b=.7,document.exitPointerLock?.()}}),g=M.G,x=M.me,b=0,m=null,S=()=>m||=xs(vn).catch(Q=>{throw m=null,Q}),C=null,A=()=>C||=(l.wait=!0,Promise.all([Gd(vn,t),S()]).then(([Q,ge])=>{M.train.equip(Q,ge),l.wait=!1,g.mission===9&&L()}).catch(Q=>{C=null,l.wait=!1,l.lost=!0,Ti(Q)})),D=null,L=()=>D||=(l.wait=!0,A().then(()=>Promise.all([ps("roads.json").then(Q=>Q.json()),xs(vn,"field.bin",{jeep:"jeep",truck:"truck",half:"half",scout:"scout"},["jeep","truck","half","scout"])])).then(([Q,ge])=>{M.Fd.equip(Q,ge,M.train.R),l.wait=!1}).catch(Q=>{D=null,l.wait=!1,Ti(Q)})),F=Q=>Object.fromEntries(Q.map(ge=>[ge,ge])),k=["hall","shop","main","brick","cool","stack","silo","ball","still","acid"],W=["des","bism","trans","land","barge"],U=null,T=null,H=()=>U||=(l.wait=!0,A().then(()=>Promise.all([S(),xs(vn,"plant.bin",F(k),k,8,70)])).then(([Q,ge])=>{M.works.equip(M.train.R,Q,ge,vn),l.wait=!1}).catch(Q=>{U=null,l.wait=!1,Ti(Q)})),B=()=>T||=(l.wait=!0,Promise.all([S(),xs(vn,"fleet.bin",F(W),W,14,130)]).then(([Q,ge])=>{M.ships.equip(Q,ge,vn),l.wait=!1}).catch(Q=>{T=null,l.wait=!1,Ti(Q)})),V=null,ue={2:A,3:H,4:B,5:()=>V||=(l.wait=!0,Promise.all([S(),xs(vn,"plant.bin",{silo:"silo"},["silo"],6,70),xs(vn,"fleet.bin",F(["des","trans","land","barge"]),W,8,130),xs(vn,"field.bin",{truck:"truck"},["truck"],8)]).then(([Q,ge,Ie,Be])=>{M.island.equip(Q,ge,Ie,Be,vn),l.wait=!1}).catch(Q=>{V=null,l.wait=!1,Ti(Q)})),9:L},Pe=Q=>({2:M.train.ready,3:M.works.ready,4:M.ships.ready,5:M.island.ready,9:M.Fd.ready})[Q]??!0,ae=Q=>{g.kind=Q,s.dress(Q);for(let ge in n.own)n.own[ge].visible=ge===Q};ae(localStorage.getItem("air-kind")in{p51:1,spit:1,f6f:1}?localStorage.getItem("air-kind"):"p51"),g.level=Ee(+(localStorage.getItem("air-level")??0),0,2);let N=Q=>{g.mission=Q,localStorage.setItem("air-mission",Q),ue[Q]?.()};g.fun=localStorage.getItem("air-fun")==="1",N([1,2,3,4,5,9].includes(+localStorage.getItem("air-mission"))?+localStorage.getItem("air-mission"):9);let Z=new ut(new Mn(2,2),new yn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{d:{value:0},h:{value:0},g:{value:0}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform float d,h,g; varying vec2 u; void main(){ float r=length(u); float p=h*smoothstep(.55,1.35,r)*.75, q=g*smoothstep(.45,1.2,r); float a=1.-(1.-d)*(1.-p)*(1.-q); gl_FragColor=vec4(vec3(.5,.02,.0)*p*(1.-d)/max(a,.001),a); }"}));Z.renderOrder=40,Z.frustumCulled=!1,vn.add(Z);let O=Q=>{if(!Q||b>0)return;Ue.switch(Q!=="menu");let[ge,Ie]=Q.split(":");if(ge==="next"){let Be=g.mission<5?g.mission+1:9;O("menu"),N(Be),xt(l.dev)}else if(ge==="kind")ae(Ie),localStorage.setItem("air-kind",Ie);else if(ge==="mission")N(+Ie),xt(l.dev);else if(ge==="level")g.mission===5&&(g.fun=Ie==="f",localStorage.setItem("air-fun",g.fun?1:0)),Ie!=="f"&&(g.level=+Ie,localStorage.setItem("air-level",Ie)),xt(l.dev);else if(ge==="flip")l.flip=!l.flip,localStorage.setItem("air-flip",l.flip?1:0);else if(ge==="go"){if(!Pe(g.mission)){ue[g.mission](),b=.3;return}xt(l.dev),l.mode="fly",l.paused=!1,s.whole(),M.start(),q.set(0,0,-1).applyQuaternion(x.q),X(),b=.4}else ge==="on"?(l.mode="fly",l.paused=!1,Ue.loud(),X(),b=.3):ge==="menu"&&(l.mode="menu",l.paused=!1,Ue.loud(),s.whole(),M.menu(),f="go",b=.3)},P=()=>{l.mode==="fly"&&(l.mode="pause",l.paused=!0,f="on",b=.3,Ue.guns(!1),document.exitPointerLock?.())},X=()=>{G.on&&!un&&ln.domElement.requestPointerLock?.()?.catch?.(()=>{})},ee={},G={on:!1,fire:!1,rocket:!1,mx:0,my:0,look:0,x:0,y:0,held:!1},q=j(0,0,-1),oe=new Kr,ne=j(),he=new Kn;addEventListener("keydown",Q=>{if(!Q.repeat&&(ee[Q.code]=!0,!!G.on&&(Q.code==="KeyP"&&(l.paused?O("on"):P()),Q.code==="KeyQ"&&M.spin(-1)&&Ue.whizz(j(-3,0,0)),Q.code==="KeyE"&&M.spin(1)&&Ue.whizz(j(3,0,0)),l.mode!=="fly"))){let ge={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[Q.code];ge&&(f=h.next(f,...ge)),(Q.code==="Enter"||Q.code==="Space")&&O(f)}}),addEventListener("keyup",Q=>{ee[Q.code]=!1}),addEventListener("blur",()=>{for(let Q in ee)ee[Q]=!1;G.fire=G.rocket=!1});let ve=ln.domElement;ve.addEventListener("contextmenu",Q=>Q.preventDefault());let xe=(Q,ge)=>(oe.setFromCamera({x:Q/innerWidth*2-1,y:1-ge/innerHeight*2},mn),Ae(oe.ray)),Ae=Q=>{if(h.updateMatrixWorld(!0),he.setFromNormalAndCoplanarPoint(j(0,0,1).transformDirection(h.matrixWorld),j().setFromMatrixPosition(h.matrixWorld)),!Q.intersectPlane(he,ne))return null;let ge=h.worldToLocal(ne.clone());return Math.abs(ge.x)<Ys[0]/2&&Math.abs(ge.y)<Ys[1]/2?h.at(ge.x,ge.y):null};ve.addEventListener("mousemove",Q=>{if(!un){if(document.pointerLockElement)G.mx+=Q.movementX,G.my+=Q.movementY;else if(l.mode!=="fly"){let ge=xe(Q.clientX,Q.clientY);ge&&ge!==f&&Ue.hover(),ge&&(f=ge),ve.style.cursor=ge?"pointer":""}}}),ve.addEventListener("mousedown",Q=>{if(!(un||!G.on)){if(l.mode!=="fly"){let ge=xe(Q.clientX,Q.clientY);ge&&O(ge);return}if(!document.pointerLockElement)return X();Q.button===2?G.rocket=!0:G.fire=!0}}),addEventListener("mouseup",Q=>{Q.button===2?G.rocket=!1:G.fire=!1}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&l.mode==="fly"&&G.on&&!un&&P()});let He={id:null,x:0,y:0,sx:0,sy:0},We=On("pad");ve.addEventListener("touchstart",Q=>{Q.preventDefault();for(let ge of Q.changedTouches)if(l.mode!=="fly"){let Ie=xe(ge.clientX,ge.clientY);Ie&&O(Ie)}else d.id===null&&(d.way=v.finger(ge.clientX,ge.clientY,mn))?Object.assign(d,{id:ge.identifier,y:ge.clientY,from:g.lever||0}):He.id===null&&Object.assign(He,{id:ge.identifier,x:ge.clientX,y:ge.clientY,sx:0,sy:0})},{passive:!1});for(let Q of["touchend","touchcancel"])ve.addEventListener(Q,ge=>{for(let Ie of ge.changedTouches)Ie.identifier===d.id&&(d.id=null)});ve.addEventListener("touchmove",Q=>{Q.preventDefault();for(let ge of Q.changedTouches)if(ge.identifier===d.id){let Ie=Ee(d.from+(d.y-ge.clientY)/(d.way/2),-1,1);g.lever=Math.abs(Ie)<.12?0:Ie,ye("speed")}else if(ge.identifier===He.id){let Ie=Math.min(innerWidth,innerHeight)*.17;He.sx=Ee((ge.clientX-He.x)/Ie,-1,1),He.sy=Ee((ge.clientY-He.y)/Ie,-1,1)}},{passive:!1});for(let Q of["touchend","touchcancel"])ve.addEventListener(Q,ge=>{for(let Ie of ge.changedTouches)Ie.identifier===He.id&&(He.id=null,He.sx=He.sy=0)});for(let[Q,ge]of[["bfire","fire"],["brock","rocket"]]){On(Q).addEventListener("touchstart",Ie=>{Ie.preventDefault(),G[ge]=!0},{passive:!1});for(let Ie of["touchend","touchcancel"])On(Q).addEventListener(Ie,()=>{G[ge]=!1})}On("broll").addEventListener("touchstart",Q=>{Q.preventDefault(),M.spin(He.sx<0?-1:1)},{passive:!1}),On("bstop").addEventListener("touchstart",Q=>{Q.preventDefault(),P()},{passive:!1});let Qe=Q=>[0,1].map(ge=>{let Ie=ln.xr[Q](ge);return Ie.addEventListener("connected",Be=>{Ie.userData.side=Be.data.handedness,Ie.userData.src=Be.data}),Ie.addEventListener("disconnected",()=>{Ie.userData.side=Ie.userData.src=null}),wi.add(Ie),Ie}),je=Qe("getControllerGrip"),mt=Qe("getController"),te=(Q,ge=je)=>ge.find(Ie=>Ie.userData.side===Q),zt=Q=>te(Q)?.userData.src?.gamepad;E=(Q,ge)=>{for(let Ie of["left","right"])zt(Ie)?.hapticActuators?.[0]?.pulse?.(Ee(Q),ge)};let pt=new ut(new Ps(.0025,.0025,1,6).rotateX(Math.PI/2).translate(0,0,-.5),new Cs({color:"#ffd98a",transparent:!0,opacity:.75,depthTest:!1})),Vt=new ut(new Yr(.016,20),new Cs({color:"#ffffff",depthTest:!1}));pt.renderOrder=31,Vt.renderOrder=32,pt.visible=Vt.visible=!1,vn.add(pt,Vt);let Ge="right",Nt={},tt=null,qe={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1},z=new At,R=new At,K=new At,Fe=new At,Se=new bt,Re=new bt,we=new bt,ce=j(),le=j(),Le=j(),ze=j(1,1,1),Y=new Rn(0,0,0,"YXZ"),_e=j(0,1,0),Ne=Q=>{let ge=Ee((Math.abs(Q)-.05)/.95);return Math.sign(Q)*ge*(.68+.32*ge)},Oe=Q=>Math.abs(Q)<.12?0:(Q-Math.sign(Q)*.12)/.88,Me=0,Xe=(Q,ge)=>{Object.assign(qe,{x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1});let Ie=0;if(ge){let Be=zt("left"),et=zt("right"),Lt=!!et?.buttons[4]?.pressed,Ye=!!et?.buttons[5]?.pressed,ke=!!Be?.buttons[5]?.pressed||!!Be?.buttons[4]?.pressed,be=(et?.buttons[0]?.value||0)>.5,ft=(Be?.buttons[0]?.value||0)>.5,Ce=Oe(et?.axes[2]||0),Ct=Oe(et?.axes[3]||0),wt=Oe(Be?.axes[2]||0),nn=Oe(Be?.axes[3]||0),ht=te("right"),St=!!tt;if((et?.buttons[1]?.value||0)>(tt?.3:.5)&&ht&&l.mode==="fly"){tt||(tt={q:ht.quaternion.clone().invert(),p:ht.position.clone(),x:0,y:0});let Pt=Fe.setFromAxisAngle(_e,-(Mt?.y||0));R.copy(tt.q).premultiply(ht.quaternion),ce.set(0,1,0).applyQuaternion(R).applyQuaternion(Pt),le.copy(ht.position).sub(tt.p).applyQuaternion(Pt);let Gt=Jt(Q,22);tt.x=lt(tt.x,Ne(le.x/.13+Math.atan2(ce.x,ce.y)/.75),Gt),tt.y=lt(tt.y,Ne(le.z/.13+Math.atan2(ce.z,ce.y)/.7),Gt),Ce=tt.x,Ct=tt.y,ye("grab")}else tt=null;if(St!==!!tt&&E(tt?.6:.25,tt?35:20),l.mode==="fly"){qe.x=Ce,Ie=Ct,qe.yaw=wt,qe.thr=-nn,qe.fire=be,qe.rocket=ft||Lt;let Pt=!!et?.buttons[3]?.pressed||Ye;Pt&&!Nt.k&&M.spin(Ce<0?-1:1)&&Ue.whizz(j(2,0,0)),Nt.k=Pt,ke&&!Nt.y&&P()}else{be&&!Nt.tr&&(Ge==="right"?O(f):Ge="right"),ft&&!Nt.tl&&(Ge==="left"?O(f):Ge="left");let Pt=Math.abs(Ce)>Math.abs(wt)?Ce:wt,Gt=Math.abs(Ct)>Math.abs(nn)?Ct:nn,on=Math.max(Math.abs(Pt),Math.abs(Gt))>.6;on&&!Nt.big&&(f=Math.abs(Pt)>Math.abs(Gt)?h.next(f,Math.sign(Pt),0):h.next(f,0,Math.sign(Gt)),Nt.stick=3),Nt.big=on,ke&&!Nt.y&&l.mode==="pause"&&O("on")}Object.assign(Nt,{tr:be,tl:ft,y:ke}),Nt.stick=(Nt.stick||0)-Q}else if(G.on){qe.thr=(ee.KeyW?1:0)-(ee.KeyS?1:0),qe.yaw=(ee.KeyD?1:0)-(ee.KeyA?1:0),qe.fire=G.fire||!!ee.Space,qe.rocket=G.rocket||!!ee.KeyX;let Be=(ee.ArrowRight?1:0)-(ee.ArrowLeft?1:0),et=(ee.ArrowDown?1:0)-(ee.ArrowUp?1:0);if(un)qe.x=Math.sign(He.sx)*Math.abs(He.sx)**1.4,Ie=Math.sign(He.sy)*Math.abs(He.sy)**1.4;else if(Be||et)G.kx=lt(G.kx||0,Be,Jt(Q,7)),G.ky=lt(G.ky||0,et,Jt(Q,7)),qe.x=G.kx,Ie=G.ky,q.set(0,0,-1).applyQuaternion(x.q);else{G.kx=G.ky=0;let Lt=ce.set(1,0,0).applyQuaternion(mn.getWorldQuaternion(z)),Ye=le.set(0,1,0).applyQuaternion(z),ke=.0021*(l.flip?-1:1);q.addScaledVector(Lt,G.mx*.0021).addScaledVector(Ye,-G.my*ke).normalize(),Le.copy(q).applyQuaternion(K.copy(x.q).invert()),Math.acos(Ee(-Le.z,-1,1))>.62&&(Le.set(Le.x,Le.y,0).normalize().multiplyScalar(Math.sin(.62)),Le.z=-Math.cos(.62),q.copy(Le).applyQuaternion(x.q));let ft=Math.atan2(Le.x,-Le.z),Ce=Math.atan2(Le.y,-Le.z),Ct=Math.abs(ft)<.02?0:ft;qe.x=Ee(Ct*3.4,-1,1),qe.y=Ee(Ce*4.2,-.8,1),qe.yaw=Ee(ft*5,-1,1),qe.aimed=!0}}G.mx=G.my=0,Me=Ie,qe.aimed||(qe.y=Ee(Ie*(l.flip&&!tt?-1:1),-1,1)),(b>0||l.mode!=="fly")&&(qe.fire=qe.rocket=!1)},ct={right:new bt().makeBasis(j(0,1,0),j(0,0,-1),j(-1,0,0)),left:new bt().makeBasis(j(0,-1,0),j(0,0,-1),j(1,0,0)),flat:new bt().makeBasis(j(-1,0,0),j(0,0,-1),j(0,-1,0))},De=[0,0],yt=j(),at=j(),Je=(Q,ge)=>{a.forEach((Ie,Be)=>{let et=Ie.left?"left":"right",Lt=te(et),Ye=Ie.left?s.lever:s.stick.a.visible?s.stick.a:s.stick.b;Ye.updateMatrix(),Re.copy(Ye.matrix).multiply(we.makeTranslation(...Ie.left?Tt.left:Tt.right)).multiply(we.makeRotationFromEuler(Ie.left?Tt.le:Tt.re)).multiply(Ie.left?ct.flat:ct.right),Re.decompose(yt,z,Le);let ke=0;ge&&Lt?.visible&&Lt.position.lengthSq()>.001&&(Lt.updateMatrixWorld(!0),we.copy(Se).invert().multiply(Lt.matrixWorld).multiply(ct[et]).decompose(at,R,Le),ke=!Ie.left&&tt?0:yt.distanceTo(at)>(Ie.left?.4:.24)||l.mode!=="fly"?1:0),De[Be]=lt(De[Be],ke,Jt(Q,9)),De[Be]>.01&&(yt.lerp(at,De[Be]),z.slerp(R,De[Be]));let be=Ie.u;be.uM.value=Se,be.uH.value.compose(yt,z,ze),be.uOp.value=De[Be]*.6,be.u0.value.set(0,-.116,-.025).applyMatrix4(be.uH.value);let ft=Ie.left?-1:1;be.u2.value.set(ft*.2,-.27,.1),be.u1.value.copy(be.u2.value).add(be.u0.value).multiplyScalar(.5).add(ce.set(ft*.13,-.12,.05))})},Tt={right:j(0,.425,.031),left:j(.022,.15,0),re:new Rn(-.12,.25,0),le:new Rn(.25,0,0)},$t=Q=>{let ge=s.u.uN.value,Ie=x.v*3.6,Be=Math.max(0,x.p.y-0),et=ce.set(0,0,-1).applyQuaternion(x.q),Lt=x.vel.y,Ye=Math.atan2(et.x,-et.z),ke=g.falling?1:0,be=Jt(Q,6),ft=(wt,nn)=>{ge[wt].x+=(nn*Pr-ge[wt].x)*be};ft(0,-150+300*Ee(Ie/800)),ge[1].x=Be%1e3/1e3*6.2832,ge[1].y=Be/1e4*6.2832,ft(3,Ee(Lt/40,-1,1)*170),ft(4,Ee(x.bank,-1,1)*26),ge[4].y=lt(ge[4].y,Ee(-x.yaw*.5,-.3,.3),be),ge[5].x=Ye,ft(6,-135+270*(.25+.62*x.thr)*(ke?.1:1)),ft(7,-135+270*(.42+.26*x.thr));let Ce=1-g.hull/_t[g.kind].hull;ft(8,-135+270*(.66+Ce*.3)),ft(9,-135+270*(.68-Ce*.5)),ft(10,-135+270*(.86-g.t*4e-4));let Ct=new Date;ge[11].x=Ct.getMinutes()/60*6.2832,ge[11].y=(Ct.getHours()%12/12+Ct.getMinutes()/720)*6.2832,s.u.uAtt.value.set(Math.asin(Ee(et.y,-1,1)),x.bank),s.u.uWarn.value.set(Ce>.62&&g.t%.6<.3?1:.04,g.rockets>0?1:.04)},kn=(Q,ge,Ie,Be)=>{for(let et=0;et<ge.n;et++)Q.beginPath(),Q.arc(Ie*.78+((ge.n-1)/2-et)*78,Be*.6,29,0,7),Q.fillStyle=et<g.got?"#7dffb0":"rgba(125,255,176,.13)",Q.fill(),Q.strokeStyle="#7dffb0",Q.lineWidth=5,Q.stroke()},di=()=>{let Q=_t[g.kind];if(g.mode==="menu"){s.words.forEach(Ce=>{Ce.visible=!1});return}s.words.forEach(Ce=>{Ce.visible=!0});let ge=(Ce,Ct,wt)=>{let nn=Ce.createLinearGradient(0,0,0,wt);nn.addColorStop(0,"#26282a"),nn.addColorStop(1,"#121314"),Ce.fillStyle=nn,Ce.beginPath(),Ce.roundRect(2,2,Ct-4,wt-4,22),Ce.fill(),Ce.strokeStyle="#5e6058",Ce.lineWidth=5,Ce.stroke();for(let[ht,St]of[[20,20],[Ct-20,20],[20,wt-20],[Ct-20,wt-20]])Ce.fillStyle="#8b887d",Ce.beginPath(),Ce.arc(ht,St,8,0,7),Ce.fill(),Ce.strokeStyle="#222",Ce.lineWidth=3,Ce.beginPath(),Ce.moveTo(ht-5,St-4),Ce.lineTo(ht+5,St+4),Ce.stroke()},Ie="#e9e2c8",Be=(Ce,Ct,wt,nn,ht,St=74,Pt=124)=>{let Gt=[...nn],on=Gt.reduce((ri,_s)=>ri+(_s==="."?24:St+6),0),xn=Ct-on/2;for(let ri of Gt){if(ri==="."){Ce.fillStyle=Ie,Ce.beginPath(),Ce.arc(xn+11,wt+Pt/2-12,7,0,7),Ce.fill(),xn+=24;continue}let _s=Ce.createLinearGradient(0,wt-Pt/2,0,wt+Pt/2);_s.addColorStop(0,"#77715c"),_s.addColorStop(.3,"#f3ecd2"),_s.addColorStop(.7,"#e6dcbb"),_s.addColorStop(1,"#6a6450"),Ce.fillStyle=_s,Ce.fillRect(xn,wt-Pt/2,St,Pt),Ce.fillStyle=ht,si(Ce,Pt*.86),Ce.textAlign="center",Ce.fillText(ri,xn+St/2,wt+5),xn+=St+6}},et=(g.togo/1e3).toFixed(1),Lt=g.togo<5e3,Ye=g.mission===3?M.works.part:g.mission===5?M.island.part:0;s.words[0].draw([et,g.left,Lt,g.mission,Ye,g.free&&g.kills,g.free&&g.score,g.order?.id,g.got].join(),(Ce,Ct,wt)=>{if(ge(Ce,Ct,wt),Ce.fillStyle=Ie,si(Ce,44),g.free){let ht=g.order;Ce.fillText(ht?ht.name:"\u05DE\u05D8\u05E8\u05D5\u05EA",Ct*.78,wt*.21),Ce.fillText("\u05E0\u05D9\u05E7\u05D5\u05D3",Ct*.32,wt*.21),ht?kn(Ce,ht,Ct,wt):Be(Ce,Ct*.78,wt*.6,String(g.kills),"#1b1a16");let St=String(Math.round(g.score)),Pt=St.length>4?4.2/St.length:1;Be(Ce,Ct*.32,wt*.6,St,"#1b1a16",74*Pt,124*Math.max(.6,Pt));return}let nn=g.mission;if(Ce.fillText(g.soft&&g.order?g.order.name:["","\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD","\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA","\u05DE\u05D8\u05E8\u05D5\u05EA","\u05D0\u05D5\u05E0\u05D9\u05D5\u05EA","\u05DE\u05D8\u05E8\u05D5\u05EA"][nn],Ct*.78,wt*.21),Ce.fillText(["","\u05E7\u05F4\u05DE \u05DC\u05D2\u05E9\u05E8","\u05E7\u05F4\u05DE \u05DC\u05EA\u05D7\u05E0\u05D4","\u05D0\u05D7\u05D5\u05D6 \u05D4\u05E8\u05D5\u05E1","\u05E7\u05F4\u05DE \u05DC\u05D7\u05D5\u05E3","\u05D0\u05D7\u05D5\u05D6 \u05E0\u05E7\u05D9"][nn],Ct*.32,wt*.21),nn===3||nn===5){g.soft&&g.order?kn(Ce,g.order,Ct,wt):Be(Ce,Ct*.78,wt*.6,String(g.left),"#1b1a16"),Be(Ce,Ct*.32,wt*.6,String(Ye),"#1b1a16");return}Be(Ce,Ct*.78,wt*.6,String(g.left),"#1b1a16"),Be(Ce,Ct*.32,wt*.6,et.padStart(4,"0"),Lt?"#b3220f":"#1b1a16")});let ke=Math.round(Ee(g.hull/Q.hull)*24),be=Math.round(g.heat*24),ft=Math.round((g.power||0)*24);s.words[1].draw([ke,be,ft,g.heavy>0,g.rockets,g.lives,g.jam>0].join(),(Ce,Ct,wt)=>{ge(Ce,Ct,wt);let nn=(ht,St,Pt,Gt)=>{Ce.fillStyle=Ie,si(Ce,42),Ce.textAlign="right",Ce.fillText(ht,Ct-38,St);let on=40,xn=Ct-210;Ce.fillStyle="#060707",Ce.fillRect(on,St-19,xn,36);for(let ri=0;ri<24;ri++)Ce.fillStyle=ri<Pt?Gt:"rgba(233,226,200,.10)",Ce.fillRect(on+xn-(ri+1)*xn/24+2,St-15,xn/24-4,28)};nn("\u05DE\u05D8\u05D5\u05E1",wt*.16,ke,ke>14?"#b9cf8a":ke>7?"#f0b83f":"#f0573a"),nn("\u05D7\u05D5\u05DD",wt*.36,be,g.jam>0?"#ff4a2a":"#e9964a"),nn("\u05DB\u05D5\u05D7",wt*.56,ft,g.heavy>0?"#fff3b0":"#6fc7ff"),Ce.fillStyle=Ie,si(Ce,42),Ce.textAlign="right",Ce.fillText("\u05E8\u05E7\u05D8\u05D5\u05EA",Ct-38,wt*.81);for(let ht=0;ht<Q.rockets;ht++){let St=Ct-208-ht*34,Pt=wt*.81;Ce.fillStyle=ht<g.rockets?"#f0b83f":"rgba(233,226,200,.16)",Ce.beginPath(),Ce.moveTo(St,Pt-34),Ce.quadraticCurveTo(St+11,Pt-20,St+10,Pt-6),Ce.lineTo(St+10,Pt+18),Ce.lineTo(St+15,Pt+32),Ce.lineTo(St-15,Pt+32),Ce.lineTo(St-10,Pt+18),Ce.lineTo(St-10,Pt-6),Ce.quadraticCurveTo(St-11,Pt-20,St,Pt-34),Ce.fill()}for(let ht=0;ht<Math.max(0,g.lives);ht++){let St=52+ht*38,Pt=wt*.81;Ce.fillStyle=Ie,Ce.fillRect(St-15,Pt-7,30,9),Ce.fillRect(St-3,Pt-22,6,42),Ce.fillRect(St-8,Pt+13,16,6)}Ce.textAlign="center"})},Ei=j(),Yn=j(),qn=j(),w=()=>{if(u.begin(),c.visible=!1,l.mode!=="fly"||g.falling)return u.end();z.copy(mn.getWorldQuaternion(R)),qn.set(0,0,-1).applyQuaternion(x.q),Ei.set(1,0,0).applyQuaternion(x.q),Yn.set(0,1,0).applyQuaternion(x.q);let Q=null,ge=1e9,Ie=ke=>M.fun.want(ke)?.3:1,Be=[];for(let ke of g.foes){if(ke.state==="fall"||ke.state==="gone")continue;ce.copy(ke.p).sub(x.p),ke.car&&(ce.y+=ke.ground?1.2:2.5);let be=ce.length(),ft=ce.dot(qn)/be;if(ke.ground)ft>.5&&be<1700&&g.mark!==ke&&be>140&&Be.push([be*Ie(ke),ce.clone().addScaledVector(Yn,5+be*.012).normalize(),M.fun.want(ke)?"#7dffb0":""]),g.mark===ke&&be>120&&u.put(1,ce.clone().divideScalar(be),Ee(5/be,.012,.1),"#ffc94d",z,.95),be*Ie(ke)*(ft>.7?1:2.2)<ge&&(ge=be*Ie(ke)*(ft>.7?1:2.2),Q={f:ke,d:be,fr:ft,dir:ce.clone().divideScalar(be)});else if(ke.site){ce.y+=_t[ke.k].mid[1],ft>.5&&g.mark!==ke&&be>160&&Be.push([(be+(ke.extra?900:0))*Ie(ke),ce.clone().addScaledVector(Yn,_t[ke.k].mid[1]*1.25+4+be*.008).normalize(),M.fun.want(ke)?"#7dffb0":ke.k==="nest"||ke.k==="des"||ke.k==="bunk"?"#ff6a4a":"#ffd45e"]),g.mark===ke&&be>150&&u.put(1,ce.clone().normalize(),Ee(_t[ke.k].span*.62/be,.014,.2),"#ffc94d",z,.95);let Ce=(be*(ft>.7?1:2.2)+(ke.extra?500:0))*Ie(ke);Ce<ge&&(ge=Ce,Q={f:ke,d:be,fr:ft,dir:ce.clone().normalize()})}else if(ke.car)ft>.2&&(g.mark===ke?be>190:ke.k==="flak"?be>150&&be<1700:ke.k==="loco"&&be>330)&&u.put(1,ce.clone().divideScalar(be),Ee(9/be,.009,.1),ke.k==="flak"?"#ff6a4a":"#ffc94d",z,g.mark===ke?.95:.6),be*Ie(ke)<ge&&(ge=be*Ie(ke),Q={f:ke,d:be,fr:ft,dir:ce.clone().divideScalar(be)});else if(ke.big||be<2500){let Ce=Ee(_t[ke.k].span*1.25/be,.01,.3);ft>.2&&(be>330||g.mark===ke&&be>190)&&u.put(1,ce.clone().divideScalar(be),Ce,ke.big?"#ffc94d":"#ff6a4a",z,g.mark===ke?.95:.55);let Ct=be*Ie(ke)*(ke.big?1:.45)*(ft>.75?1:1.5);Ct<ge&&(ge=Ct,Q={f:ke,d:be,fr:ft,dir:ce.clone().divideScalar(be)})}}if(g.free||g.mission>2)for(let[ke,be,ft]of Be.sort((Ce,Ct)=>Ce[0]-Ct[0]).slice(0,7))u.put(3,be,.0075,ft||"#ffd45e",z,Ee(1.25-ke/1900,.4,.95));let et=g.lead;if(et&&et.r<1150&&u.put(0,et.dir,.016,et.an<M.L().help*Pr&&et.r<(et.f.big?1e3:480)?"#ff4a2a":"#ffffff",z,1),et&&et.r<1150){let ke=1-(et.f.wound||0);u.put(5,et.dir,.025,ke>.6?"#ffffff":ke>.3?"#ffc94d":"#ff5a3a",z,.9,0,40,Ee(ke)),g.bite>.05&&u.put(6,et.dir,.021+(1-g.bite)*.008,"#ffffff",z,g.bite)}if(g.hurt>.05&&g.from){le.copy(g.from).sub(x.p);let ke=le.dot(Ei),be=le.dot(Yn);u.put(7,qn,.23,"#ff3a22",x.q,g.hurt*.9,Math.atan2(-ke,be))}if(Q)if(Q.fr<.86){let ke=Q.dir.dot(Ei),be=Q.dir.dot(Yn),ft=Math.hypot(ke,be)||1,Ce=M.fun.want(Q.f);(!g.mark||Ce&&!M.fun.want(g.mark))&&u.put(2,ce.copy(qn).addScaledVector(Ei,ke/ft*.21).addScaledVector(Yn,be/ft*.21).normalize(),.036,Ce?"#7dffb0":Q.f.big?"#ffc94d":"#ff6a4a",x.q,.95,Math.atan2(-ke,be))}else{let ke=g.mark?{dir:ce.copy(g.mark.p).sub(x.p).normalize().clone(),d:g.mark.p.distanceTo(x.p)}:Q;if(ke.d>180){let be=ke.d>950?(ke.d/1e3).toFixed(1)+" \u05E7\u05F4\u05DE":Math.round(ke.d/10)*10+" \u05DE\u05F3";c.draw(be,(Ce,Ct,wt)=>{si(Ce,52),Ce.lineWidth=9,Ce.strokeStyle="rgba(8,12,18,.7)",Ce.strokeText(be,Ct/2,wt/2),Ce.fillStyle="#fff",Ce.fillText(be,Ct/2,wt/2)}),c.visible=!0;let ft=Ee(_t[Q.f.k].span*1.25/ke.d,.01,.3);c.position.copy(ke.dir).multiplyScalar(40).addScaledVector(le.set(0,1,0).applyQuaternion(z),-(ft+.014)*40),c.quaternion.copy(z),c.scale.setScalar(3.4)}}{ce.copy(M.mate.p).sub(x.p);let ke=ce.length();ke>60&&ke<1500&&ce.dot(qn)/ke>.3&&u.put(3,ce.divideScalar(ke).clone().addScaledVector(Yn,.02),.007,"#8fd0ff",z,.75)}if(qe.aimed&&!ln.xr.isPresenting&&u.put(4,q,.021,"#ffffff",z,.8),g.free||g.mission===3||g.mission===5)return u.end();let Lt=ce.copy((g.mission===2||g.mission===4)&&M.T.ready?M.T.R.spot(M.T.R.end,le):M.BRIDGE).sub(x.p),Ye=Lt.length();Lt.dot(qn)/Ye>.3&&g.togo<12e3&&u.put(3,Lt.divideScalar(Ye).clone(),.012,"#6fd0ff",z,.9),u.end()},re=new Set(JSON.parse(localStorage.getItem("air-told")||"[]")),ye=Q=>{re.has(Q)||(re.add(Q),localStorage.setItem("air-told",JSON.stringify([...re])))},nt=0,Rt=(Q,ge)=>{if(l.mode!=="fly"||g.falling)return;let Ie=(Lt,Ye,ke)=>ge?Lt:un?ke:Ye;if(Math.abs(qe.x)>.3&&ye("fly"),qe.thr&&ye("speed"),g.shots>12&&ye("gun"),g.rocketed&&ye("rocket"),g.spin>0&&ye("roll"),(nt-=Q)>0||_>-.6||g.t<5)return;let Be=g.lead?.r??9999,et=[["grab",ge,"\u05DC\u05EA\u05E4\u05D5\u05E1 \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7: \u05DC\u05DC\u05D7\u05D5\u05E5 \u05E2\u05DC \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D1\u05D9\u05D3 \u05D9\u05DE\u05D9\u05DF \u05D5\u05DC\u05D4\u05D6\u05D9\u05D6"],["same",ge&&!!tt,"\u05D1\u05D0\u05D5\u05EA\u05D4 \u05D9\u05D3: \u05D4\u05D3\u05E7 \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 A \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 B \u05D2\u05DC\u05D2\u05D5\u05DC"],["fly",g.t>5,Ie("\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D4\u05D6\u05D9\u05D6 \u05D0\u05EA \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA")],["gun",Be<800,Ie("\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05D0\u05E9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC")],["rocket",g.mission>1?Be<1e3:Be<420&&re.has("gun"),Ie("A: \u05E8\u05E7\u05D8\u05D4","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D4","\u05E8\u05E7\u05D8\u05D4: \u05E4\u05D9\u05E6\u05D5\u05E5 \u05D2\u05D3\u05D5\u05DC")],["speed",g.t>16&&re.has("gun"),Ie("\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","W \u05D5-S: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05EA \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA")],["roll",g.hurt>0&&re.has("gun"),Ie("\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! B: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! \u05D2\u05DC\u05D2\u05D5\u05DC: \u05DC\u05D4\u05EA\u05D7\u05DE\u05E7")]].find(([Lt,Ye])=>Ye&&!re.has(Lt));et&&(et[0]==="same"&&ye("same"),y(et[2],et[0]==="grab"||et[0]==="same"?4:2.6,"#bfe6ff"),nt=7)},Te=0,se=+(localStorage.getItem("air-scale")||1),rt=1,Ze=1,Ut=0,Mt=null,dt=0,jt=0,tn=0,Sn=0,In=0,I=0,J=0,pe=j(),de=new URLSearchParams(location.search).has("fps");function me(Q){let ge=Q-dt,Ie=Ee(ge/1e3||.014,.001,.045);dt=Q;let Be=ln.xr.isPresenting;if(Be&&(In++,(I+=ge)>2e3)){let be=In/I*1e3;de&&y(`${Math.round(be)}`,1.2),be<64&&l.mode==="fly"&&(t.share>.45?t.share-=.2:Te<1?Te=1:++J>3&&(J=0,localStorage.setItem("air-scale",Math.max(.7,se-.1).toFixed(2)))),In=I=0}if(b-=Ie,Xe(Ie,Be),!l.paused){if(jt+=Ie,ui.uT.value=jt,rt=g.slow>0?.34:1,g.slow=(g.slow||0)-Ie,rt<1&&Ze>.95&&Ue.slow(),Ze=lt(Ze,rt,Jt(Ie,rt<1?22:5)),g.lead&&!qe.aimed&&g.lead.r<900&&g.lead.an<5*Pr){let be=lt(.5,1,Ee(g.lead.an/(5*Pr)));qe.x*=be,qe.y*=be}if(M.update(Ie*Ze,qe),(g.mission===2||g.mission===9)&&M.T.ready&&l.mode==="fly"&&M.T.head){let be=M.T.head;Ue.train(be.state==="fly"?ce.copy(be.p).sub(x.p):null,be.v)}else Ue.train(null);r.wind(x.vel,l.mode==="fly"?Ee((x.v-60)/110):.4)}let et=g.shake*(Be?.35:1)+g.rough*(Be?.12:.35);if(pe.set(ie(-1,1),ie(-1,1),ie(-1,1)).multiplyScalar(l.paused?0:et*.008+(x.pull>3?.001:3e-4)),l.paused||(pe.z+=g.kick*(Be?.0035:.01),pe.y+=g.kick*.0016),Be){!Mt&&mn.position.lengthSq()>.001&&(ce.set(0,0,-1).applyQuaternion(mn.quaternion),Mt={p:mn.position.clone(),y:Math.atan2(-ce.x,-ce.z)});let be=Mt||{p:j(0,1.6,0),y:0};z.setFromAxisAngle(_e,-be.y),wi.quaternion.copy(x.q).multiply(z),wi.position.copy(be.p).applyQuaternion(wi.quaternion).multiplyScalar(-1).add(pe)}else{wi.quaternion.copy(x.q),wi.position.copy(pe),mn.position.set(0,0,0),Le.copy(q).applyQuaternion(K.copy(x.q).invert());let be=qe.aimed&&l.mode==="fly"?Ee(Math.atan2(Le.x,-Le.z),-.6,.6)*.5:qe.x*.1,ft=qe.aimed&&l.mode==="fly"?Ee(Math.atan2(Le.y,-Le.z),-.6,.6)*.45:qe.y*.06,Ce=Jt(Ie,7);G.x=lt(G.x,l.mode==="fly"?-be:0,Ce),G.y=lt(G.y,l.mode==="fly"?ft:-.03,Ce),mn.rotation.set(G.y-.045,G.x+pe.x*1.2,pe.y,"YXZ"),ee.KeyC&&(mn.rotation.y+=Math.PI*.8)}g.mission>1&&wi.position.addScaledVector(le.set(0,1,0).applyQuaternion(x.q),.05),wi.updateMatrixWorld(!0),mn.isXR=Be,ui.uO.value.copy(x.p),Se.makeRotationFromQuaternion(x.q);let Lt=t.inside(x.p);ui.uWhite.value=Lt*Lt*.03,Lt>.3&&(g.shake=Math.max(g.shake,.14*Lt)),ui.uGlow.value.setRGB(1,.62,.3).multiplyScalar(Math.max(0,g.flash-.35)*.9),s.pose(Se,x.q,qe.x,qe.aimed?qe.y:Me,.5+.5*(g.lever||0)),s.u.uFlash.value=Math.min(1.4,g.flash),s.sight.uHit.value=g.lead&&g.lead.an<M.L().help*Pr&&g.lead.r<(g.lead.f.big?1e3:480)?1:0,$t(Ie),di(),Je(Ie,Be);let Ye=n.own[g.kind],ke=_t[g.kind].eye;if(Re.copy(Se).multiply(we.makeTranslation(-ke[0],-ke[1]-.06,-ke[2])),Ye.matrix.copy(Re),Ye.matrixWorldNeedsUpdate=!0,Ye.material.uniforms.uSoot.value=Ee(1-g.hull/_t[g.kind].hull-.3),n.begin(),M.draw(),r.flush(),l.mode==="menu"&&(R.setFromAxisAngle(_e,.62+Math.sin(jt*.35)*.22).premultiply(x.q).multiply(z.setFromAxisAngle(ce.set(0,0,1),.32+Math.sin(jt*.5)*.12)),le.set(Math.sin(jt*.4)*.6,6.1+Math.sin(jt*.7)*.25,-19).applyQuaternion(x.q).add(x.p),ce.set(..._t[g.kind].props[0].slice(0,2),0).applyQuaternion(R),le.sub(ce),n.put(g.kind,le,R,x.p,{fine:!0})),n.spin(g.kind,Re),n.end(),l.paused||r.update(Ie*Ze,x.p,t.h),t.update(Ie,x.p,mn),M.train.ready&&M.train.R.update(x.p,mn),w(),h.visible=l.mode!=="fly",h.visible&&(h.paint(g,f,l),ce.set(0,l.mode==="menu"?-.12:.05,Be?-2.5:-2.05).applyQuaternion(x.q),h.position.copy(ce),h.quaternion.copy(x.q),!Be&&mn.aspect<1.62&&h.position.copy(ce.multiplyScalar(1.62/mn.aspect))),pt.visible=Vt.visible=!1,Be&&h.visible){let be=te(Ge,mt);if(be?.visible){be.updateMatrixWorld(!0),oe.ray.origin.setFromMatrixPosition(be.matrixWorld),oe.ray.direction.set(0,0,-1).transformDirection(be.matrixWorld);let ft=Ae(oe.ray);pt.position.copy(oe.ray.origin),pt.quaternion.setFromRotationMatrix(be.matrixWorld),pt.scale.z=ft===null?1.2:ne.distanceTo(oe.ray.origin),pt.visible=!0,ft!==null&&(Vt.visible=!0,Vt.position.copy(ne),Vt.quaternion.copy(h.quaternion),ft&&!(Nt.stick>0)&&(ft!==f&&(E(.25,20),Ue.hover()),f=ft))}}if(l.paused||v.draw(Ie,{v:x.v,mark:g.mission>1?0:Rr[g.level].slow,lever:g.lever||0,moving:l.mode==="fly"&&(qe.thr||d.id!==null),on:l.mode==="fly",xr:Be,half:Math.tan(mn.fov*Pr/2)*mn.aspect},be=>{l.mode==="fly"&&(Ue.hover(),E(be===0||Math.abs(be)===10?.7:.3,be===0?45:18))}),Rt(Ie,Be),_-=Ie,p.visible=_>0&&!h.visible,p.visible){p.position.set(0,Be?1.15:.98,-4.4).applyQuaternion(x.q),p.quaternion.copy(x.q),p.material.uniforms.a.value=Ee(_*3);{let be=o-_;p.scale.setScalar(1+.35*Math.exp(-be*14)-.06*Math.exp(-be*5))}}Z.material.uniforms.d.value=g.dark,Z.material.uniforms.h.value=g.hurt,Z.material.uniforms.g.value=Ee((x.pull-5)*.22,0,.7),Z.visible=g.dark>.002||g.hurt>.002||x.pull>5,qn.set(0,0,-1).applyQuaternion(mn.getWorldQuaternion(z)),Yn.set(0,1,0).applyQuaternion(z),Ue.ears(qn,Yn),Ue.air(l.mode==="fly"&&!l.paused?Math.max(g.rough*.8,Ee(g.shake)*.3,ui.uWhite.value>.004?.4:0):0,l.mode==="fly"&&!l.paused&&!g.falling&&g.hull<_t[g.kind].hull*.3),(Ut-=Ie)<0&&(Ut=.06,Ue.others(l.paused||l.mode!=="fly"?[]:g.foes.filter(be=>be.state!=="gone"&&!be.car).map(be=>({d:be.p.distanceToSquared(x.p),f:be})).sort((be,ft)=>be.d-ft.d).slice(0,3).filter(be=>be.d<49e4).map(({f:be})=>({big:be.big,p:be.p.clone().sub(x.p),v:(be.vel&&be.state==="fall"?be.vel:be.v2||be.v).clone().sub(x.vel)})))),Ue.fly(.45+x.thr*.5,x.thr,x.v,x.pull,l.mode==="fly"&&g.hull<_t[g.kind].hull*.38?1:0,l.paused?.15:g.falling?.5:1),Be&&l.mode==="fly"&&Math.random()<.2&&E(.04+x.thr*.05,16),We&&(We.hidden=!(un&&G.on&&l.mode==="fly")),Be||(ve.style.cursor=l.mode==="fly"?"none":ve.style.cursor==="none"?"":ve.style.cursor),(!cn||tn++%(Te?5:2)===0)&&s.shade(x.q),ln.render(vn,mn)}let $e=["\u05DC\u05D4\u05D7\u05D6\u05D9\u05E7 \u05D0\u05EA \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D1\u05D9\u05D3 \u05D9\u05DE\u05D9\u05DF: \u05EA\u05D5\u05E4\u05E1\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7. \u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05DC\u05D9\u05DA: \u05DC\u05DE\u05E2\u05DC\u05D4, \u05DC\u05D3\u05D7\u05D5\u05E3: \u05DC\u05DE\u05D8\u05D4","\u05D1\u05D0\u05D5\u05EA\u05D4 \u05D9\u05D3: \u05D4\u05D3\u05E7 \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 A \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 B \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05E7\u05D3\u05D9\u05DE\u05D4 \u05DE\u05D4\u05E8, \u05D0\u05D7\u05D5\u05E8\u05D4 \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],ot=["\u05D4\u05E2\u05DB\u05D1\u05E8: \u05DC\u05D0\u05DF \u05DC\u05D8\u05D5\u05E1 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA","W \u05DE\u05D4\u05E8, S \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA \xB7 P: \u05D4\u05E4\u05E1\u05E7\u05D4","C: \u05DE\u05D1\u05D8 \u05DC\u05D0\u05D7\u05D5\u05E8 \xB7 \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05D7\u05E6\u05D9\u05DD, \u05E8\u05D5\u05D5\u05D7 \u05D5-X","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],Ke=["\u05D0\u05E6\u05D1\u05E2 \u05D1\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA","\u05D4\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD, \u05E8\u05E7\u05D8\u05D5\u05EA \u05D5\u05D2\u05DC\u05D2\u05D5\u05DC","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],it="\u05D4\u05E8\u05E7\u05D8\u05D5\u05EA \u05D4\u05DF \u05D4\u05E0\u05E9\u05E7 \u05D4\u05E2\u05D9\u05E7\u05E8\u05D9. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D7\u05D6\u05D9\u05E7 \u05D0\u05EA \u05D4\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D5\u05DC\u05D9\u05E8\u05D5\u05EA \u05DB\u05DE\u05D4 \u05D1\u05E8\u05E6\u05E3",vt=Q=>[...Q.slice(0,-1),it],xt=Q=>{l.dev=Q;let ge=g.mission>1&&g.mission<9,Ie=g.mission===9||g.mission===5&&g.fun,Be=Q==="vr"?$e:un?Ke:ot;l.help=Ie?[...Be.slice(0,-1),"\u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA. \u05DC\u05E8\u05D3\u05D5\u05E3, \u05DC\u05D9\u05E8\u05D5\u05EA \u05D5\u05DC\u05D9\u05D4\u05E0\u05D5\u05EA"]:ge?vt(Be):Be,l.how=Q==="vr"?"\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05EA\u05E4\u05D5\u05E1 \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \xB7 \u05D4\u05D3\u05E7: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 A: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 B: \u05D2\u05DC\u05D2\u05D5\u05DC \xB7 \u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA":un?"\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D9\u05E8\u05D9 \u05D5\u05E8\u05E7\u05D8\u05D5\u05EA":"\u05E2\u05DB\u05D1\u05E8: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC"};xt("pc"),h.pics=n.photos(ln),h.map=t.photo(),h.map2=t.photo2(),h.map3=t.photo3(),h.map4=t.photo4(),h.map5=Ld(),h.visible=p.visible=c.visible=!1,ln.setAnimationLoop(me),On("say").textContent="\u05D0\u05EA\u05D4 \u05D1\u05EA\u05D0 \u05D4\u05D8\u05D9\u05D9\u05E1. \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD, \u05E8\u05DB\u05D1\u05EA, \u05DE\u05E4\u05E2\u05DC, \u05E6\u05D9 \u05D1\u05D9\u05DD, \u05D0\u05D9 \u05DE\u05D1\u05D5\u05E6\u05E8, \u05D0\u05D5 \u05D8\u05D9\u05E1\u05D4 \u05D7\u05D5\u05E4\u05E9\u05D9\u05EA \u05DE\u05E2\u05DC \u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1.",On("pc").disabled=!1;let Ht=Q=>{On("page").hidden=!Q,On("page").style.display=Q?"":"none"};On("pc").onclick=()=>{Ue.start(),G.on=!0,xt("pc"),Ht(!1),un&&document.documentElement.requestFullscreen?.()?.then?.(()=>screen.orientation?.lock?.("landscape")?.catch?.(()=>{}))?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(On("vr").hidden=!1,On("vr").disabled=!1,On("vr").onclick=async()=>{Ue.start();let Q;try{Q=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]})}catch(ge){return Ti(ge)}Ht(!1),G.on=!1,Mt=null,xt("vr"),Q.addEventListener("end",()=>{Ht(!0),hu(),l.mode==="fly"&&P()}),Q.addEventListener("visibilitychange",()=>{Q.visibilityState==="hidden"&&P()}),ln.xr.setFramebufferScaleFactor(se);try{await ln.xr.setSession(Q),ln.xr.setFoveation(1)}catch(ge){Ti(ge),Q.end().catch(()=>{});return}try{Q.supportedFrameRates?.includes(72)&&Q.updateTargetFrameRate(72)?.catch?.(()=>{})}catch{}ln.xr.getReferenceSpace()?.addEventListener?.("reset",()=>{Mt=null})}),window.air={pick:N,TH:v,get R(){return M.train.R},sound:Ue,r:ln,scene:vn,cam:mn,rig:wi,W:t,C:s,F:M,G:g,me:x,S:l,fx:r,U:ui,pc:G,keys:ee,H:a,HOLD:Tt,B:h,inp:qe,aim:q,press:O,pause:P,tick:me,dress:ae,craft:n,V:j,home:()=>Mt,over:()=>f}})().catch(i=>{On("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
