(()=>{var Bu=0,uc=1,zu=2;var Jr=1,Hu=2,hr=3,Ui=0,Pn=1,Wt=2,Cs=0,Sn=1,hc=2,dc=3,fc=4,In=5;var Ps=100,Vu=101,Gu=102,Wu=103,qu=104,Xu=200,Qr=201,Yu=202,Zu=203,pc=204,dr=205,$u=206,Ku=207,Ju=208,Qu=209,ju=210,eh=211,th=212,nh=213,ih=214,Ya=0,Za=1,$a=2,sr=3,Ka=4,Ja=5,Qa=6,ja=7,mc=0,sh=1,rh=2,li=0,gc=1,vc=2,xc=3,yc=4,_c=5,bc=6,Mc=7;var Sc=300,$i=301,hs=302,jr=303,ea=304,rr=1e3,Ci=1001,eo=1002,gn=1003,wo=1004;var wc=1005;var Nn=1006,ah=1007;var Is=1008;var Gn=1009,Tc=1010,Ec=1011,fr=1012,To=1013,Qn=1014,ci=1015,jn=1016,Eo=1017,Ao=1018,Ls=1020,Ac=35902,Rc=35899,Cc=1021,Pc=1022,yi=1023,Ii=1026,Fi=1027,ta=1028,Ro=1029,ds=1030,Co=1031;var Po=1033,na=33776,ia=33777,sa=33778,ra=33779,Io=35840,Lo=35841,Do=35842,No=35843,Uo=36196,Fo=37492,Oo=37496,ko=37488,Bo=37489,aa=37490,zo=37491,Ho=37808,Vo=37809,Go=37810,Wo=37811,qo=37812,Xo=37813,Yo=37814,Zo=37815,$o=37816,Ko=37817,Jo=37818,Qo=37819,jo=37820,el=37821,tl=36492,nl=36494,il=36495,sl=36283,rl=36284,oa=36285,al=36286;var Lr=2300,to=2301,qa=2302,ic=2303,sc=2400,rc=2401,ac=2402;var oh=3200;var Ic=0,lh=1,Ki="",Mn="srgb",Dr="srgb-linear",Nr="linear",tn="srgb";var Xa=7680;var ch=519,uh=512,hh=513,dh=514,la=515,fh=516,ph=517,Lc=518,Dc=519,mh=35044,Hn=35048;var Nc="300 es",ai=2e3,Ur=2001;function Gd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Wd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wd.Float16Array=Float16Array);function qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gh(){let i=Fr("canvas");return i.style.display="block",i}var fu={},ar=null;function Uc(...i){let e="THREE."+i.shift();ar?ar("log",e,...i):console.log(e,...i)}function vh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Dt(...i){i=vh(i);let e="THREE."+i.shift();if(ar)ar("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Pt(...i){i=vh(i);let e="THREE."+i.shift();if(ar)ar("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Pi(...i){let e=i.join(" ");e in fu||(fu[e]=!0,Dt(...i))}function xh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yh={[Ya]:Ya,[$a]:Qa,[Ka]:Ka,[sr]:Ja,[Za]:Za,[Qa]:$a,[ja]:ja,[Ja]:sr},Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nl=Math.PI/180,no=180/Math.PI;function ca(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function Xt(i,e,t){return Math.max(e,Math.min(t,i))}function Xd(i,e){return(i%e+e)%e}function Ul(i,e,t){return(1-t)*i+t*e}function ol(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Zd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var kt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xt(this.x,e.x,t.x),this.y=Xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xt(this.x,e,t),this.y=Xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let u=n[s+0],h=n[s+1],p=n[s+2],c=n[s+3],o=r[a+0],_=r[a+1],f=r[a+2],E=r[a+3];if(c!==E||u!==o||h!==_||p!==f){let v=u*o+h*_+p*f+c*E;v<0&&(o=-o,_=-_,f=-f,E=-E,v=-v);let d=1-l;if(v<.9995){let y=Math.acos(v),b=Math.sin(y);d=Math.sin(d*y)/b,l=Math.sin(l*y)/b,u=u*d+o*l,h=h*d+_*l,p=p*d+f*l,c=c*d+E*l}else{u=u*d+o*l,h=h*d+_*l,p=p*d+f*l,c=c*d+E*l;let y=1/Math.sqrt(u*u+h*h+p*p+c*c);u*=y,h*=y,p*=y,c*=y}}e[t]=u,e[t+1]=h,e[t+2]=p,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],u=n[s+1],h=n[s+2],p=n[s+3],c=r[a],o=r[a+1],_=r[a+2],f=r[a+3];return e[t]=l*f+p*c+u*_-h*o,e[t+1]=u*f+p*o+h*c-l*_,e[t+2]=h*f+p*_+l*o-u*c,e[t+3]=p*f-l*c-u*o-h*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,u=Math.sin,h=l(n/2),p=l(s/2),c=l(r/2),o=u(n/2),_=u(s/2),f=u(r/2);switch(a){case"XYZ":this._x=o*p*c+h*_*f,this._y=h*_*c-o*p*f,this._z=h*p*f+o*_*c,this._w=h*p*c-o*_*f;break;case"YXZ":this._x=o*p*c+h*_*f,this._y=h*_*c-o*p*f,this._z=h*p*f-o*_*c,this._w=h*p*c+o*_*f;break;case"ZXY":this._x=o*p*c-h*_*f,this._y=h*_*c+o*p*f,this._z=h*p*f+o*_*c,this._w=h*p*c-o*_*f;break;case"ZYX":this._x=o*p*c-h*_*f,this._y=h*_*c+o*p*f,this._z=h*p*f-o*_*c,this._w=h*p*c+o*_*f;break;case"YZX":this._x=o*p*c+h*_*f,this._y=h*_*c+o*p*f,this._z=h*p*f-o*_*c,this._w=h*p*c-o*_*f;break;case"XZY":this._x=o*p*c-h*_*f,this._y=h*_*c-o*p*f,this._z=h*p*f+o*_*c,this._w=h*p*c+o*_*f;break;default:Dt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],u=t[9],h=t[2],p=t[6],c=t[10],o=n+l+c;if(o>0){let _=.5/Math.sqrt(o+1);this._w=.25/_,this._x=(p-u)*_,this._y=(r-h)*_,this._z=(a-s)*_}else if(n>l&&n>c){let _=2*Math.sqrt(1+n-l-c);this._w=(p-u)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+h)/_}else if(l>c){let _=2*Math.sqrt(1+l-n-c);this._w=(r-h)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(u+p)/_}else{let _=2*Math.sqrt(1+c-n-l);this._w=(a-s)/_,this._x=(r+h)/_,this._y=(u+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,u=t._y,h=t._z,p=t._w;return this._x=n*p+a*l+s*h-r*u,this._y=s*p+a*u+r*l-n*h,this._z=r*p+a*h+n*u-s*l,this._w=a*p-n*l-s*u-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let u=1-t;if(l<.9995){let h=Math.acos(l),p=Math.sin(h);u=Math.sin(u*h)/p,t=Math.sin(t*h)/p,this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+a*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fe=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,u=e.w,h=2*(a*s-l*n),p=2*(l*t-r*s),c=2*(r*n-a*t);return this.x=t+u*h+a*c-l*p,this.y=n+u*p+l*h-r*c,this.z=s+u*c+r*p-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xt(this.x,e.x,t.x),this.y=Xt(this.y,e.y,t.y),this.z=Xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xt(this.x,e,t),this.y=Xt(this.y,e,t),this.z=Xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,u=t.z;return this.x=s*u-r*l,this.y=r*a-n*u,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fl.copy(this).projectOnVector(e),this.sub(Fl)}reflect(e){return this.sub(Fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fl=new fe,pu=new It,Ut=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,l,u,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,u,h)}set(e,t,n,s,r,a,l,u,h){let p=this.elements;return p[0]=e,p[1]=s,p[2]=l,p[3]=t,p[4]=r,p[5]=u,p[6]=n,p[7]=a,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],u=n[6],h=n[1],p=n[4],c=n[7],o=n[2],_=n[5],f=n[8],E=s[0],v=s[3],d=s[6],y=s[1],b=s[4],g=s[7],x=s[2],M=s[5],m=s[8];return r[0]=a*E+l*y+u*x,r[3]=a*v+l*b+u*M,r[6]=a*d+l*g+u*m,r[1]=h*E+p*y+c*x,r[4]=h*v+p*b+c*M,r[7]=h*d+p*g+c*m,r[2]=o*E+_*y+f*x,r[5]=o*v+_*b+f*M,r[8]=o*d+_*g+f*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],u=e[6],h=e[7],p=e[8];return t*a*p-t*l*h-n*r*p+n*l*u+s*r*h-s*a*u}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],u=e[6],h=e[7],p=e[8],c=p*a-l*h,o=l*u-p*r,_=h*r-a*u,f=t*c+n*o+s*_;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/f;return e[0]=c*E,e[1]=(s*h-p*n)*E,e[2]=(l*n-s*a)*E,e[3]=o*E,e[4]=(p*t-s*u)*E,e[5]=(s*r-l*t)*E,e[6]=_*E,e[7]=(n*u-h*t)*E,e[8]=(a*t-n*r)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let u=Math.cos(r),h=Math.sin(r);return this.set(n*u,n*h,-n*(u*a+h*l)+a+e,-s*h,s*u,-s*(-h*a+u*l)+l+t,0,0,1),this}scale(e,t){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ol.makeScale(e,t)),this}rotate(e){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ol.makeRotation(-e)),this}translate(e,t){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new Ut,mu=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){let i={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tn&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tn&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dr]:{primaries:e,whitePoint:n,transfer:Nr,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:n,transfer:tn,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var qt=$d();function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ws===void 0&&(Ws=Fr("canvas")),Ws.width=e.width,Ws.height=e.height;let s=Ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return Dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kd=0,or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ca(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(kl(s[a].image)):r.push(kl(s[a]))}else r=kl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function kl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Dt("Texture: Unable to serialize Texture."),{})}var Jd=0,Bl=new fe,Un=class i extends Li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=Nn,a=Is,l=yi,u=Gn,h=i.DEFAULT_ANISOTROPY,p=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=ca(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=u,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bl).x}get height(){return this.source.getSize(Bl).y}get depth(){return this.source.getSize(Bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Dt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rr:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rr:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=Sc;Un.DEFAULT_ANISOTROPY=1;var on=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Xt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,u=e.elements,h=u[0],p=u[4],c=u[8],o=u[1],_=u[5],f=u[9],E=u[2],v=u[6],d=u[10];if(Math.abs(p-o)<.01&&Math.abs(c-E)<.01&&Math.abs(f-v)<.01){if(Math.abs(p+o)<.1&&Math.abs(c+E)<.1&&Math.abs(f+v)<.1&&Math.abs(h+_+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(h+1)/2,g=(_+1)/2,x=(d+1)/2,M=(p+o)/4,m=(c+E)/4,S=(f+v)/4;return b>g&&b>x?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=m/n):g>x?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=M/s,r=S/s):x<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),n=m/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((v-f)*(v-f)+(c-E)*(c-E)+(o-p)*(o-p));return Math.abs(y)<.001&&(y=1),this.x=(v-f)/y,this.y=(c-E)/y,this.z=(o-p)/y,this.w=Math.acos((h+_+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xt(this.x,e.x,t.x),this.y=Xt(this.y,e.y,t.y),this.z=Xt(this.z,e.z,t.z),this.w=Xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xt(this.x,e,t),this.y=Xt(this.y,e,t),this.z=Xt(this.z,e,t),this.w=Xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},so=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new on(0,0,e,t),this.scissorTest=!1,this.viewport=new on(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],u=l.images?l.images[0]:l.image;u.width=e,u.height=t,u.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=u.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends so{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Or=class extends Un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ro=class extends Un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Tt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,l,u,h,p,c,o,_,f,E,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,u,h,p,c,o,_,f,E,v)}set(e,t,n,s,r,a,l,u,h,p,c,o,_,f,E,v){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=l,d[13]=u,d[2]=h,d[6]=p,d[10]=c,d[14]=o,d[3]=_,d[7]=f,d[11]=E,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/qs.setFromMatrixColumn(e,0).length(),r=1/qs.setFromMatrixColumn(e,1).length(),a=1/qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),u=Math.cos(s),h=Math.sin(s),p=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){let o=a*p,_=a*c,f=l*p,E=l*c;t[0]=u*p,t[4]=-u*c,t[8]=h,t[1]=_+f*h,t[5]=o-E*h,t[9]=-l*u,t[2]=E-o*h,t[6]=f+_*h,t[10]=a*u}else if(e.order==="YXZ"){let o=u*p,_=u*c,f=h*p,E=h*c;t[0]=o+E*l,t[4]=f*l-_,t[8]=a*h,t[1]=a*c,t[5]=a*p,t[9]=-l,t[2]=_*l-f,t[6]=E+o*l,t[10]=a*u}else if(e.order==="ZXY"){let o=u*p,_=u*c,f=h*p,E=h*c;t[0]=o-E*l,t[4]=-a*c,t[8]=f+_*l,t[1]=_+f*l,t[5]=a*p,t[9]=E-o*l,t[2]=-a*h,t[6]=l,t[10]=a*u}else if(e.order==="ZYX"){let o=a*p,_=a*c,f=l*p,E=l*c;t[0]=u*p,t[4]=f*h-_,t[8]=o*h+E,t[1]=u*c,t[5]=E*h+o,t[9]=_*h-f,t[2]=-h,t[6]=l*u,t[10]=a*u}else if(e.order==="YZX"){let o=a*u,_=a*h,f=l*u,E=l*h;t[0]=u*p,t[4]=E-o*c,t[8]=f*c+_,t[1]=c,t[5]=a*p,t[9]=-l*p,t[2]=-h*p,t[6]=_*c+f,t[10]=o-E*c}else if(e.order==="XZY"){let o=a*u,_=a*h,f=l*u,E=l*h;t[0]=u*p,t[4]=-c,t[8]=h*p,t[1]=o*c+E,t[5]=a*p,t[9]=_*c-f,t[2]=f*c-_,t[6]=l*p,t[10]=E*c+o}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qd,e,jd)}lookAt(e,t,n){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ts.crossVectors(n,Zn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ts.crossVectors(n,Zn)),ts.normalize(),_a.crossVectors(Zn,ts),s[0]=ts.x,s[4]=_a.x,s[8]=Zn.x,s[1]=ts.y,s[5]=_a.y,s[9]=Zn.y,s[2]=ts.z,s[6]=_a.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],u=n[8],h=n[12],p=n[1],c=n[5],o=n[9],_=n[13],f=n[2],E=n[6],v=n[10],d=n[14],y=n[3],b=n[7],g=n[11],x=n[15],M=s[0],m=s[4],S=s[8],I=s[12],A=s[1],D=s[5],L=s[9],F=s[13],k=s[2],q=s[6],U=s[10],T=s[14],H=s[3],B=s[7],G=s[11],$=s[15];return r[0]=a*M+l*A+u*k+h*H,r[4]=a*m+l*D+u*q+h*B,r[8]=a*S+l*L+u*U+h*G,r[12]=a*I+l*F+u*T+h*$,r[1]=p*M+c*A+o*k+_*H,r[5]=p*m+c*D+o*q+_*B,r[9]=p*S+c*L+o*U+_*G,r[13]=p*I+c*F+o*T+_*$,r[2]=f*M+E*A+v*k+d*H,r[6]=f*m+E*D+v*q+d*B,r[10]=f*S+E*L+v*U+d*G,r[14]=f*I+E*F+v*T+d*$,r[3]=y*M+b*A+g*k+x*H,r[7]=y*m+b*D+g*q+x*B,r[11]=y*S+b*L+g*U+x*G,r[15]=y*I+b*F+g*T+x*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],u=e[9],h=e[13],p=e[2],c=e[6],o=e[10],_=e[14],f=e[3],E=e[7],v=e[11],d=e[15],y=u*_-h*o,b=l*_-h*c,g=l*o-u*c,x=a*_-h*p,M=a*o-u*p,m=a*c-l*p;return t*(E*y-v*b+d*g)-n*(f*y-v*x+d*M)+s*(f*b-E*x+d*m)-r*(f*g-E*M+v*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],u=e[2],h=e[6],p=e[10];return t*(a*p-l*h)-n*(r*p-l*u)+s*(r*h-a*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],u=e[6],h=e[7],p=e[8],c=e[9],o=e[10],_=e[11],f=e[12],E=e[13],v=e[14],d=e[15],y=t*l-n*a,b=t*u-s*a,g=t*h-r*a,x=n*u-s*l,M=n*h-r*l,m=s*h-r*u,S=p*E-c*f,I=p*v-o*f,A=p*d-_*f,D=c*v-o*E,L=c*d-_*E,F=o*d-_*v,k=y*F-b*L+g*D+x*A-M*I+m*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/k;return e[0]=(l*F-u*L+h*D)*q,e[1]=(s*L-n*F-r*D)*q,e[2]=(E*m-v*M+d*x)*q,e[3]=(o*M-c*m-_*x)*q,e[4]=(u*A-a*F-h*I)*q,e[5]=(t*F-s*A+r*I)*q,e[6]=(v*g-f*m-d*b)*q,e[7]=(p*m-o*g+_*b)*q,e[8]=(a*L-l*A+h*S)*q,e[9]=(n*A-t*L-r*S)*q,e[10]=(f*M-E*g+d*y)*q,e[11]=(c*g-p*M-_*y)*q,e[12]=(l*I-a*D-u*S)*q,e[13]=(t*D-n*I+s*S)*q,e[14]=(E*b-f*x-v*y)*q,e[15]=(p*x-c*b+o*y)*q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,u=e.z,h=r*a,p=r*l;return this.set(h*a+n,h*l-s*u,h*u+s*l,0,h*l+s*u,p*l+n,p*u-s*a,0,h*u-s*l,p*u+s*a,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,u=t._w,h=r+r,p=a+a,c=l+l,o=r*h,_=r*p,f=r*c,E=a*p,v=a*c,d=l*c,y=u*h,b=u*p,g=u*c,x=n.x,M=n.y,m=n.z;return s[0]=(1-(E+d))*x,s[1]=(_+g)*x,s[2]=(f-b)*x,s[3]=0,s[4]=(_-g)*M,s[5]=(1-(o+d))*M,s[6]=(v+y)*M,s[7]=0,s[8]=(f+b)*m,s[9]=(v-y)*m,s[10]=(1-(o+E))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=qs.set(s[0],s[1],s[2]).length(),l=qs.set(s[4],s[5],s[6]).length(),u=qs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let h=1/a,p=1/l,c=1/u;return fi.elements[0]*=h,fi.elements[1]*=h,fi.elements[2]*=h,fi.elements[4]*=p,fi.elements[5]*=p,fi.elements[6]*=p,fi.elements[8]*=c,fi.elements[9]*=c,fi.elements[10]*=c,t.setFromRotationMatrix(fi),n.x=a,n.y=l,n.z=u,this}makePerspective(e,t,n,s,r,a,l=ai,u=!1){let h=this.elements,p=2*r/(t-e),c=2*r/(n-s),o=(t+e)/(t-e),_=(n+s)/(n-s),f,E;if(u)f=r/(a-r),E=a*r/(a-r);else if(l===ai)f=-(a+r)/(a-r),E=-2*a*r/(a-r);else if(l===Ur)f=-a/(a-r),E=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=p,h[4]=0,h[8]=o,h[12]=0,h[1]=0,h[5]=c,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=ai,u=!1){let h=this.elements,p=2/(t-e),c=2/(n-s),o=-(t+e)/(t-e),_=-(n+s)/(n-s),f,E;if(u)f=1/(a-r),E=a/(a-r);else if(l===ai)f=-2/(a-r),E=-(a+r)/(a-r);else if(l===Ur)f=-1/(a-r),E=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=p,h[4]=0,h[8]=0,h[12]=o,h[1]=0,h[5]=c,h[9]=0,h[13]=_,h[2]=0,h[6]=0,h[10]=f,h[14]=E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qs=new fe,fi=new Tt,Qd=new fe(0,0,0),jd=new fe(1,1,1),ts=new fe,_a=new fe,Zn=new fe,vu=new Tt,xu=new It,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],u=s[1],h=s[5],p=s[9],c=s[2],o=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(o,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,_),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-c,_),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-Xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(o,_),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(l,_));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(o,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-p,_),this._y=0);break;default:Dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xu.setFromEuler(this),this.setFromQuaternion(xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ef=0,yu=new fe,Xs=new It,Vi=new Tt,ba=new fe,Rr=new fe,tf=new fe,nf=new It,_u=new fe(1,0,0),bu=new fe(0,1,0),Mu=new fe(0,0,1),Su={type:"added"},sf={type:"removed"},Ys={type:"childadded",child:null},zl={type:"childremoved",child:null},Hl=!0,Vl=!0,oi=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new fe,t=new Cn,n=new It,s=new fe(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Ut}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=Hl,this.matrixWorldAutoUpdate=Vl,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(e,t){return Xs.setFromAxisAngle(e,t),this.quaternion.premultiply(Xs),this}rotateX(e){return this.rotateOnAxis(_u,e)}rotateY(e){return this.rotateOnAxis(bu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return yu.copy(e).applyQuaternion(this.quaternion),this.position.add(yu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_u,e)}translateY(e){return this.translateOnAxis(bu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ba.copy(e):ba.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(Rr,ba,this.up):Vi.lookAt(ba,Rr,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(Vi),this.quaternion.premultiply(Xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Su),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):Pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sf),zl.child=e,this.dispatchEvent(zl),zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Su),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,tf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,nf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let u=l.shapes;if(Array.isArray(u))for(let h=0,p=u.length;h<p;h++){let c=u[h];r(e.shapes,c)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let u=0,h=this.material.length;u<h;u++)l.push(r(e.materials,this.material[u]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let u=this.animations[l];s.animations.push(r(e.animations,u))}}if(t){let l=a(e.geometries),u=a(e.materials),h=a(e.textures),p=a(e.images),c=a(e.shapes),o=a(e.skeletons),_=a(e.animations),f=a(e.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),c.length>0&&(n.shapes=c),o.length>0&&(n.skeletons=o),_.length>0&&(n.animations=_),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(l){let u=[];for(let h in l){let p=l[h];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl=e}};oi.DEFAULT_UP=new fe(0,1,0);var Rn=class extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},rf={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new fe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new fe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new fe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new fe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let E of e.hand.values()){let v=t.getJointPose(E,n),d=this._getHandJoint(h,E);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}let p=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],o=p.position.distanceTo(c.position),_=.02,f=.005;h.inputState.pinching&&o>_+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&o<=_-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(rf)))}return l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},_s={h:0,s:0,l:0};function Gl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Bt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=qt.workingColorSpace){return this.r=e,this.g=t,this.b=n,qt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=qt.workingColorSpace){if(e=Xd(e,1),t=Xt(t,0,1),n=Xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Gl(a,r,e+1/3),this.g=Gl(a,r,e),this.b=Gl(a,r,e-1/3)}return qt.colorSpaceToWorking(this,s),this}setStyle(e,t=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&Dt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Dt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let n=_h[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return qt.workingToColorSpace(zn.copy(this),e),Math.round(Xt(zn.r*255,0,255))*65536+Math.round(Xt(zn.g*255,0,255))*256+Math.round(Xt(zn.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qt.workingColorSpace){qt.workingToColorSpace(zn.copy(this),t);let n=zn.r,s=zn.g,r=zn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),u,h,p=(l+a)/2;if(l===a)u=0,h=0;else{let c=a-l;switch(h=p<=.5?c/(a+l):c/(2-a-l),a){case n:u=(s-r)/c+(s<r?6:0);break;case s:u=(r-n)/c+2;break;case r:u=(n-s)/c+4;break}u/=6}return e.h=u,e.s=h,e.l=p,e}getRGB(e,t=qt.workingColorSpace){return qt.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=Mn){qt.workingToColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,s=zn.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(_s),pi.s===0&&(pi.h=_s.h),_s.s===0&&(_s.h=pi.h);let n=Ul(pi.h,_s.h,t),s=Ul(pi.s,_s.s,t),r=Ul(pi.l,_s.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new Bt;Bt.NAMES=_h;var vi=class extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new fe,Gi=new fe,Wl=new fe,Wi=new fe,Zs=new fe,$s=new fe,wu=new fe,ql=new fe,Xl=new fe,Yl=new fe,Zl=new on,$l=new on,Kl=new on,kr=class i{constructor(e=new fe,t=new fe,n=new fe){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),Gi.subVectors(n,t),Wl.subVectors(e,t);let a=mi.dot(mi),l=mi.dot(Gi),u=mi.dot(Wl),h=Gi.dot(Gi),p=Gi.dot(Wl),c=a*h-l*l;if(c===0)return r.set(0,0,0),null;let o=1/c,_=(h*u-l*p)*o,f=(a*p-l*u)*o;return r.set(1-_-f,f,_)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,s,r,a,l,u){return this.getBarycoord(e,t,n,s,Wi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Wi.x),u.addScaledVector(a,Wi.y),u.addScaledVector(l,Wi.z),u)}static getInterpolatedAttribute(e,t,n,s,r,a){return Zl.setScalar(0),$l.setScalar(0),Kl.setScalar(0),Zl.fromBufferAttribute(e,t),$l.fromBufferAttribute(e,n),Kl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Zl,r.x),a.addScaledVector($l,r.y),a.addScaledVector(Kl,r.z),a}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),Gi.subVectors(e,t),mi.cross(Gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),mi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;Zs.subVectors(s,n),$s.subVectors(r,n),ql.subVectors(e,n);let u=Zs.dot(ql),h=$s.dot(ql);if(u<=0&&h<=0)return t.copy(n);Xl.subVectors(e,s);let p=Zs.dot(Xl),c=$s.dot(Xl);if(p>=0&&c<=p)return t.copy(s);let o=u*c-p*h;if(o<=0&&u>=0&&p<=0&&u-p>0)return a=u/(u-p),t.copy(n).addScaledVector(Zs,a);Yl.subVectors(e,r);let _=Zs.dot(Yl),f=$s.dot(Yl);if(f>=0&&_<=f)return t.copy(r);let E=_*h-u*f;if(E<=0&&h>=0&&f<=0)return l=h/(h-f),t.copy(n).addScaledVector($s,l);let v=p*f-_*c;if(v<=0&&c-p>=0&&_-f>=0)return wu.subVectors(r,s),l=(c-p)/(c-p+(_-f)),t.copy(s).addScaledVector(wu,l);let d=1/(v+E+o);return a=E*d,l=o*d,t.copy(n).addScaledVector(Zs,a).addScaledVector($s,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rs=class{constructor(e=new fe(1/0,1/0,1/0),t=new fe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Cr),Sa.subVectors(this.max,Cr),Ks.subVectors(e.a,Cr),Js.subVectors(e.b,Cr),Qs.subVectors(e.c,Cr),!Jl(af,Ks,Js,Qs,Sa)))return!1;ns.subVectors(Js,Ks),is.subVectors(Qs,Js),bs.subVectors(Ks,Qs);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-bs.z,bs.y,ns.z,0,-ns.x,is.z,0,-is.x,bs.z,0,-bs.x,-ns.y,ns.x,0,-is.y,is.x,0,-bs.y,bs.x,0];return Jl(t,Ks,Js,Qs,Sa)?(wa.crossVectors(ns,is),t=[wa.x,wa.y,wa.z],Jl(t,Ks,Js,Qs,Sa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new fe,new fe,new fe,new fe,new fe,new fe,new fe,new fe],gi=new fe,Ma=new rs,Ks=new fe,Js=new fe,Qs=new fe,ns=new fe,is=new fe,bs=new fe,Cr=new fe,Sa=new fe,wa=new fe,Ms=new fe,af=[1,0,0,0,1,0,0,0,1];function Jl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ms.fromArray(i,r);let l=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),u=e.dot(Ms),h=t.dot(Ms),p=n.dot(Ms);if(Math.max(-Math.max(u,h,p),Math.min(u,h,p))>l)return!1}return!0}var bn=new fe,Ta=new kt,of=0,an=class extends Li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:of++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=mh,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=e!==void 0?Fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ta.fromBufferAttribute(this,t),Ta.applyMatrix3(e),this.setXY(t,Ta.x,Ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zd(e,this.array)}};var Br=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zr=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},lf=new rs,Pr=new fe,Ql=new fe,as=class{constructor(e=new fe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Ql)),this.expandByPoint(Pr.copy(e.center).sub(Ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cf=0,ri=new Tt,jl=new oi,js=new fe,$n=new rs,Ir=new rs,Ai=new fe,Ea=new fe,Aa=new fe,Yt=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gd(e)?zr:Br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ri.makeRotationFromQuaternion(e),this.applyMatrix4(ri),this}rotateX(e){return ri.makeRotationX(e),this.applyMatrix4(ri),this}rotateY(e){return ri.makeRotationY(e),this.applyMatrix4(ri),this}rotateZ(e){return ri.makeRotationZ(e),this.applyMatrix4(ri),this}translate(e,t,n){return ri.makeTranslation(e,t,n),this.applyMatrix4(ri),this}scale(e,t,n){return ri.makeScale(e,t,n),this.applyMatrix4(ri),this}lookAt(e){return jl.lookAt(e),jl.updateMatrix(),this.applyMatrix4(jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new fe(-1/0,-1/0,-1/0),new fe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(Ea.addVectors(this.boundingBox.min,$n.min),Aa.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(Ea),this.boundingBox.expandByPoint(Aa)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new fe,1/0);return}if(e){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Ir.setFromBufferAttribute(l),this.morphTargetsRelative?(Ea.addVectors($n.min,Ir.min),Aa.addVectors($n.max,Ir.max),$n.expandByPoint(Ea),$n.expandByPoint(Aa)):($n.expandByPoint(Ir.min),$n.expandByPoint(Ir.max))}$n.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ai.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ai));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],u=this.morphTargetsRelative;for(let h=0,p=l.count;h<p;h++)Ai.fromBufferAttribute(l,h),u&&(js.fromBufferAttribute(e,h),Ai.add(js)),s=Math.max(s,n.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],u=[],h=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new fe,u[I]=new fe;let p=new fe,c=new fe,o=new fe,_=new kt,f=new kt,E=new kt,v=new fe,d=new fe;function y(I,A,D){h[I]=h[A]=h[D]=1,p.fromBufferAttribute(n,I),c.fromBufferAttribute(n,A),o.fromBufferAttribute(n,D),_.fromBufferAttribute(r,I),f.fromBufferAttribute(r,A),E.fromBufferAttribute(r,D),c.sub(p),o.sub(p),f.sub(_),E.sub(_);let L=1/(f.x*E.y-E.x*f.y);isFinite(L)&&(v.copy(c).multiplyScalar(E.y).addScaledVector(o,-f.y).multiplyScalar(L),d.copy(o).multiplyScalar(f.x).addScaledVector(c,-E.x).multiplyScalar(L),l[I].add(v),l[A].add(v),l[D].add(v),u[I].add(d),u[A].add(d),u[D].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,A=b.length;I<A;++I){let D=b[I],L=D.start,F=D.count;for(let k=L,q=Math.min(e.count,L+F);k<q;k+=3)y(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let g=new fe,x=new fe,M=new fe,m=new fe;function S(I){M.fromBufferAttribute(s,I),m.copy(M);let A=l[I];g.copy(A),g.sub(M.multiplyScalar(M.dot(A))).normalize(),g.lengthSq()===0&&(Math.abs(m.x)<.9?g.set(1,0,0):g.set(0,1,0),g.crossVectors(m,g).normalize()),x.crossVectors(m,A);let L=x.dot(u[I])<0?-1:1;a.setXYZW(I,g.x,g.y,g.z,L)}for(let I=0,A=n.count;I<A;++I)h[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let o=0,_=n.count;o<_;o++)n.setXYZ(o,0,0,0);let s=new fe,r=new fe,a=new fe,l=new fe,u=new fe,h=new fe,p=new fe,c=new fe;if(e)for(let o=0,_=e.count;o<_;o+=3){let f=e.getX(o+0),E=e.getX(o+1),v=e.getX(o+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,E),a.fromBufferAttribute(t,v),p.subVectors(a,r),c.subVectors(s,r),p.cross(c),l.fromBufferAttribute(n,f),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,v),l.add(p),u.add(p),h.add(p),n.setXYZ(f,l.x,l.y,l.z),n.setXYZ(E,u.x,u.y,u.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let o=0,_=t.count;o<_;o+=3)s.fromBufferAttribute(t,o+0),r.fromBufferAttribute(t,o+1),a.fromBufferAttribute(t,o+2),p.subVectors(a,r),c.subVectors(s,r),p.cross(c),n.setXYZ(o+0,p.x,p.y,p.z),n.setXYZ(o+1,p.x,p.y,p.z),n.setXYZ(o+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ai.fromBufferAttribute(e,t),Ai.normalize(),e.setXYZ(t,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function e(l,u){let h=l.array,p=l.itemSize,c=l.normalized,o=new h.constructor(u.length*p),_=0,f=0;for(let E=0,v=u.length;E<v;E++){l.isInterleavedBufferAttribute?_=u[E]*l.data.stride+l.offset:_=u[E]*p;for(let d=0;d<p;d++)o[f++]=h[_++]}return new an(o,p,c)}if(this.index===null)return Dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let u=s[l],h=e(u,n);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let u=[],h=r[l];for(let p=0,c=h.length;p<c;p++){let o=h[p],_=e(o,n);u.push(_)}t.morphAttributes[l]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let h=n[u];e.data.attributes[u]=h.toJSON(e.data)}let s={},r=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],p=[];for(let c=0,o=h.length;c<o;c++){let _=h[c];p.push(_.toJSON(e.data))}p.length>0&&(s[u]=p,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let p=s[h];this.setAttribute(h,p.clone(t))}let r=e.morphAttributes;for(let h in r){let p=[],c=r[h];for(let o=0,_=c.length;o<_;o++)p.push(c[o].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,p=a.length;h<p;h++){let c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ec=new fe,uf=new fe,hf=new Ut,Kn=class{constructor(e=new fe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ec.subVectors(n,t).cross(uf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hf.getNormalMatrix(e),s=this.coplanarPoint(ec).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},df=0,Ts=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=ca(),this.name="",this.type="Material",this.blending=Sn,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=dr,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Dt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let u=r[l];delete u.metadata,a.push(u)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Xi=new fe,tc=new fe,Ra=new fe,Ca=new fe,Hr=class{constructor(e=new fe,t=new fe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tc.copy(e).add(t).multiplyScalar(.5),Ra.copy(t).sub(e).normalize(),Ca.copy(this.origin).sub(tc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ra),l=Ca.dot(this.direction),u=-Ca.dot(Ra),h=Ca.lengthSq(),p=Math.abs(1-a*a),c,o,_,f;if(p>0)if(c=a*u-l,o=a*l-u,f=r*p,c>=0)if(o>=-f)if(o<=f){let E=1/p;c*=E,o*=E,_=c*(c+a*o+2*l)+o*(a*c+o+2*u)+h}else o=r,c=Math.max(0,-(a*o+l)),_=-c*c+o*(o+2*u)+h;else o=-r,c=Math.max(0,-(a*o+l)),_=-c*c+o*(o+2*u)+h;else o<=-f?(c=Math.max(0,-(-a*r+l)),o=c>0?-r:Math.min(Math.max(-r,-u),r),_=-c*c+o*(o+2*u)+h):o<=f?(c=0,o=Math.min(Math.max(-r,-u),r),_=o*(o+2*u)+h):(c=Math.max(0,-(a*r+l)),o=c>0?r:Math.min(Math.max(-r,-u),r),_=-c*c+o*(o+2*u)+h);else o=a>0?-r:r,c=Math.max(0,-(a*o+l)),_=-c*c+o*(o+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(tc).addScaledVector(Ra,o),_}intersectSphere(e,t){if(e.radius<0)return null;Xi.subVectors(e.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,u=n+a;return u<0?null:l<0?this.at(u,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,u,h=1/this.direction.x,p=1/this.direction.y,c=1/this.direction.z,o=this.origin;return h>=0?(n=(e.min.x-o.x)*h,s=(e.max.x-o.x)*h):(n=(e.max.x-o.x)*h,s=(e.min.x-o.x)*h),p>=0?(r=(e.min.y-o.y)*p,a=(e.max.y-o.y)*p):(r=(e.max.y-o.y)*p,a=(e.min.y-o.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),c>=0?(l=(e.min.z-o.z)*c,u=(e.max.z-o.z)*c):(l=(e.max.z-o.z)*c,u=(e.min.z-o.z)*c),n>u||l>s)||((l>n||n!==n)&&(n=l),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,u=l.x,h=l.y,p=l.z,c=e.x-a.x,o=e.y-a.y,_=e.z-a.z,f=t.x-a.x,E=t.y-a.y,v=t.z-a.z,d=n.x-a.x,y=n.y-a.y,b=n.z-a.z,g=Math.abs(u),x=Math.abs(h),M=Math.abs(p),m,S,I,A,D,L,F,k,q,U,T,H;if(g>=x&&g>=M?(I=u,L=c,q=f,H=d,u>=0?(m=h,S=p,A=o,D=_,F=E,k=v,U=y,T=b):(m=p,S=h,A=_,D=o,F=v,k=E,U=b,T=y)):x>=M?(I=h,L=o,q=E,H=y,h>=0?(m=p,S=u,A=_,D=c,F=v,k=f,U=b,T=d):(m=u,S=p,A=c,D=_,F=f,k=v,U=d,T=b)):(I=p,L=_,q=v,H=b,p>=0?(m=u,S=h,A=c,D=o,F=f,k=E,U=d,T=y):(m=h,S=u,A=o,D=c,F=E,k=f,U=y,T=d)),I===0)return null;let B=m/I,G=S/I,$=1/I,ce=A-B*L,Pe=D-G*L,se=F-B*q,N=k-G*q,Z=U-B*H,O=T-G*H,C=Z*N-O*se,Y=ce*O-Pe*Z,ee=se*Pe-N*ce;if(s){if(C<0||Y<0||ee<0)return null}else if((C<0||Y<0||ee<0)&&(C>0||Y>0||ee>0))return null;let V=C+Y+ee;if(V===0)return null;let X=$*(C*L+Y*q+ee*H);return(V>0?X<0:X>0)?null:this.at(X/V,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Es=class extends Ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tu=new Tt,Ss=new Hr,Pa=new as,Eu=new fe,Ia=new fe,La=new fe,Da=new fe,Au=new fe,Ru=new fe,Cu=new fe,Na=new kt,Ua=new kt,Fa=new kt,nc=new on,Oa=new on,Pu=new fe,ka=new fe,ht=class extends oi{constructor(e=new Yt,t=new Es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let u=this.morphTargetInfluences;if(a&&u){Oa.setScalar(0);for(let h=0,p=a.length;h<p;h++){let c=u[h];c!==0&&(nc.fromBufferAttribute(a[h],t),l?Oa.addScaledVector(nc,c):Oa.addScaledVector(nc.sub(n),c))}n.add(Oa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),Ss.copy(e.ray).recast(e.near),!(Pa.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(Pa,Eu)===null||Ss.origin.distanceToSquared(Eu)>(e.far-e.near)**2))&&(Tu.copy(r).invert(),Ss.copy(e.ray).applyMatrix4(Tu),!(n.boundingBox!==null&&Ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,u=r.attributes.position,h=r.attributes.uv,p=r.attributes.uv1,c=r.attributes.normal,o=r.groups,_=r.drawRange;if(l!==null)if(Array.isArray(a))for(let f=0,E=o.length;f<E;f++){let v=o[f],d=a[v.materialIndex],y=Math.max(v.start,_.start),b=Math.min(l.count,Math.min(v.start+v.count,_.start+_.count));for(let g=y,x=b;g<x;g+=3){let M=l.getX(g),m=l.getX(g+1),S=l.getX(g+2);s=Ba(this,d,e,n,h,p,c,M,m,S),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let f=Math.max(0,_.start),E=Math.min(l.count,_.start+_.count);for(let v=f,d=E;v<d;v+=3){let y=l.getX(v),b=l.getX(v+1),g=l.getX(v+2);s=Ba(this,a,e,n,h,p,c,y,b,g),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(a))for(let f=0,E=o.length;f<E;f++){let v=o[f],d=a[v.materialIndex],y=Math.max(v.start,_.start),b=Math.min(u.count,Math.min(v.start+v.count,_.start+_.count));for(let g=y,x=b;g<x;g+=3){let M=g,m=g+1,S=g+2;s=Ba(this,d,e,n,h,p,c,M,m,S),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let f=Math.max(0,_.start),E=Math.min(u.count,_.start+_.count);for(let v=f,d=E;v<d;v+=3){let y=v,b=v+1,g=v+2;s=Ba(this,a,e,n,h,p,c,y,b,g),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function ff(i,e,t,n,s,r,a,l){let u;if(e.side===Pn?u=n.intersectTriangle(a,r,s,!0,l):u=n.intersectTriangle(s,r,a,e.side===Ui,l),u===null)return null;ka.copy(l),ka.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(ka);return h<t.near||h>t.far?null:{distance:h,point:ka.clone(),object:i}}function Ba(i,e,t,n,s,r,a,l,u,h){i.getVertexAttribute("position",l,Ia),i.getVertexAttribute("position",u,La),i.getVertexAttribute("position",h,Da);let p=ff(i,e,t,n,Ia,La,Da,Pu);if(p){let c=new fe;kr.getBarycoord(Pu,Ia,La,Da,c),s&&(i.getVertexAttribute("uv",l,Na),i.getVertexAttribute("uv",u,Ua),i.getVertexAttribute("uv",h,Fa),p.uv=new kt().addScaledVector(Na,c.x).addScaledVector(Ua,c.y).addScaledVector(Fa,c.z)),r&&(i.getVertexAttribute("uv1",l,Na),i.getVertexAttribute("uv1",u,Ua),i.getVertexAttribute("uv1",h,Fa),p.uv1=new kt().addScaledVector(Na,c.x).addScaledVector(Ua,c.y).addScaledVector(Fa,c.z)),a&&(i.getVertexAttribute("normal",l,Au),i.getVertexAttribute("normal",u,Ru),i.getVertexAttribute("normal",h,Cu),p.normal=new fe().addScaledVector(Au,c.x).addScaledVector(Ru,c.y).addScaledVector(Cu,c.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let o={a:l,b:u,c:h,normal:new fe,materialIndex:0};kr.getNormal(Ia,La,Da,o.normal),p.face=o,p.barycoord=c}return p}var ao=class extends Un{constructor(e=null,t=1,n=1,s,r,a,l,u,h=gn,p=gn,c,o){super(null,a,l,u,h,p,s,r,c,o),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class extends an{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ws=new as,pf=new kt(.5,.5),za=new fe,Zi=class{constructor(e=new Kn,t=new Kn,n=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],u=r[2],h=r[3],p=r[4],c=r[5],o=r[6],_=r[7],f=r[8],E=r[9],v=r[10],d=r[11],y=r[12],b=r[13],g=r[14],x=r[15];if(s[0].setComponents(h-a,_-p,d-f,x-y).normalize(),s[1].setComponents(h+a,_+p,d+f,x+y).normalize(),s[2].setComponents(h+l,_+c,d+E,x+b).normalize(),s[3].setComponents(h-l,_-c,d-E,x-b).normalize(),n)s[4].setComponents(u,o,v,g).normalize(),s[5].setComponents(h-u,_-o,d-v,x-g).normalize();else if(s[4].setComponents(h-u,_-o,d-v,x-g).normalize(),t===ai)s[5].setComponents(h+u,_+o,d+v,x+g).normalize();else if(t===Ur)s[5].setComponents(u,o,v,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=pf.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(za.x=s.normal.x>0?e.max.x:e.min.x,za.y=s.normal.y>0?e.max.y:e.min.y,za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Iu=new Tt,oo=class i{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(Iu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Zi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Vr=class extends Un{constructor(e=[],t=$i,n,s,r,a,l,u,h,p){super(e,t,n,s,r,a,l,u,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Di=class extends Un{constructor(e,t,n,s,r,a,l,u,h){super(e,t,n,s,r,a,l,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends Un{constructor(e,t,n=Qn,s,r,a,l=gn,u=gn,h,p=Ii,c=1){if(p!==Ii&&p!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let o={width:e,height:t,depth:c};super(o,s,r,a,l,u,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gr=class extends xi{constructor(e,t=Qn,n=$i,s,r,a=gn,l=gn,u,h=Ii){let p={width:e,height:e,depth:1},c=[p,p,p,p,p,p];super(e,e,t,n,s,r,a,l,u,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wr=class extends Un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ni=class i extends Yt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let u=[],h=[],p=[],c=[],o=0,_=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,s,a,2),f("x","z","y",1,-1,e,n,-t,s,a,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new St(h,3)),this.setAttribute("normal",new St(p,3)),this.setAttribute("uv",new St(c,2));function f(E,v,d,y,b,g,x,M,m,S,I){let A=g/m,D=x/S,L=g/2,F=x/2,k=M/2,q=m+1,U=S+1,T=0,H=0,B=new fe;for(let G=0;G<U;G++){let $=G*D-F;for(let ce=0;ce<q;ce++){let Pe=ce*A-L;B[E]=Pe*y,B[v]=$*b,B[d]=k,h.push(B.x,B.y,B.z),B[E]=0,B[v]=0,B[d]=M>0?1:-1,p.push(B.x,B.y,B.z),c.push(ce/m),c.push(1-G/S),T+=1}}for(let G=0;G<S;G++)for(let $=0;$<m;$++){let ce=o+$+q*G,Pe=o+$+q*(G+1),se=o+($+1)+q*(G+1),N=o+($+1)+q*G;u.push(ce,Pe,N),u.push(Pe,se,N),H+=6}l.addGroup(_,H,I),_+=H,o+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},qr=class i extends Yt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],u=[],h=[],p=t/2,c=Math.PI/2*e,o=t,_=2*c+o,f=n*2+r,E=s+1,v=new fe,d=new fe;for(let y=0;y<=f;y++){let b=0,g=0,x=0,M=0;if(y<=n){let I=y/n,A=I*Math.PI/2;g=-p-e*Math.cos(A),x=e*Math.sin(A),M=-e*Math.cos(A),b=I*c}else if(y<=n+r){let I=(y-n)/r;g=-p+I*t,x=e,M=0,b=c+I*o}else{let I=(y-n-r)/n,A=I*Math.PI/2;g=p+e*Math.sin(A),x=e*Math.cos(A),M=e*Math.sin(A),b=c+o+I*c}let m=Math.max(0,Math.min(1,b/_)),S=0;y===0?S=-.5/s:y===f&&(S=.5/s);for(let I=0;I<=s;I++){let A=I/s,D=A*Math.PI*2,L=Math.sin(D),F=Math.cos(D);d.x=-x*F,d.y=g,d.z=x*L,l.push(d.x,d.y,d.z),v.set(-x*F,M,x*L),v.normalize(),u.push(v.x,v.y,v.z),h.push(A+S,m)}if(y>0){let I=(y-1)*E;for(let A=0;A<s;A++){let D=I+A,L=I+A+1,F=y*E+A,k=y*E+A+1;a.push(D,L,F),a.push(L,k,F)}}}this.setIndex(a),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Xr=class i extends Yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],l=[],u=[],h=new fe,p=new kt;a.push(0,0,0),l.push(0,0,1),u.push(.5,.5);for(let c=0,o=3;c<=t;c++,o+=3){let _=n+c/t*s;h.x=e*Math.cos(_),h.y=e*Math.sin(_),a.push(h.x,h.y,h.z),l.push(0,0,1),p.x=(a[o]/e+1)/2,p.y=(a[o+1]/e+1)/2,u.push(p.x,p.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},As=class i extends Yt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,l=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:u};let h=this;s=Math.floor(s),r=Math.floor(r);let p=[],c=[],o=[],_=[],f=0,E=[],v=n/2,d=0;y(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(p),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(o,3)),this.setAttribute("uv",new St(_,2));function y(){let g=new fe,x=new fe,M=0,m=(t-e)/n;for(let S=0;S<=r;S++){let I=[],A=S/r,D=A*(t-e)+e;for(let L=0;L<=s;L++){let F=L/s,k=F*u+l,q=Math.sin(k),U=Math.cos(k);x.x=D*q,x.y=-A*n+v,x.z=D*U,c.push(x.x,x.y,x.z),g.set(q,m,U).normalize(),o.push(g.x,g.y,g.z),_.push(F,1-A),I.push(f++)}E.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let A=E[I][S],D=E[I+1][S],L=E[I+1][S+1],F=E[I][S+1];(e>0||I!==0)&&(p.push(A,D,F),M+=3),(t>0||I!==r-1)&&(p.push(D,L,F),M+=3)}h.addGroup(d,M,0),d+=M}function b(g){let x=f,M=new kt,m=new fe,S=0,I=g===!0?e:t,A=g===!0?1:-1;for(let L=1;L<=s;L++)c.push(0,v*A,0),o.push(0,A,0),_.push(.5,.5),f++;let D=f;for(let L=0;L<=s;L++){let k=L/s*u+l,q=Math.cos(k),U=Math.sin(k);m.x=I*U,m.y=v*A,m.z=I*q,c.push(m.x,m.y,m.z),o.push(0,A,0),M.x=q*.5+.5,M.y=U*.5*A+.5,_.push(M.x,M.y),f++}for(let L=0;L<s;L++){let F=x+L,k=D+L;g===!0?p.push(k,k+1,F):p.push(k+1,k,F),S+=3}h.addGroup(d,S,g===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var lo=class i extends Yt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];l(s),h(n),p(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let b=new fe,g=new fe,x=new fe;for(let M=0;M<t.length;M+=3)_(t[M+0],b),_(t[M+1],g),_(t[M+2],x),u(b,g,x,y)}function u(y,b,g,x){let M=x+1,m=[];for(let S=0;S<=M;S++){m[S]=[];let I=y.clone().lerp(g,S/M),A=b.clone().lerp(g,S/M),D=M-S;for(let L=0;L<=D;L++)L===0&&S===M?m[S][L]=I:m[S][L]=I.clone().lerp(A,L/D)}for(let S=0;S<M;S++)for(let I=0;I<2*(M-S)-1;I++){let A=Math.floor(I/2);I%2===0?(o(m[S][A+1]),o(m[S+1][A]),o(m[S][A])):(o(m[S][A+1]),o(m[S+1][A+1]),o(m[S+1][A]))}}function h(y){let b=new fe;for(let g=0;g<r.length;g+=3)b.x=r[g+0],b.y=r[g+1],b.z=r[g+2],b.normalize().multiplyScalar(y),r[g+0]=b.x,r[g+1]=b.y,r[g+2]=b.z}function p(){let y=new fe;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let g=v(y)/2/Math.PI+.5,x=d(y)/Math.PI+.5;a.push(g,1-x)}f(),c()}function c(){for(let y=0;y<a.length;y+=6){let b=a[y+0],g=a[y+2],x=a[y+4],M=Math.max(b,g,x),m=Math.min(b,g,x);M>.9&&m<.1&&(b<.2&&(a[y+0]+=1),g<.2&&(a[y+2]+=1),x<.2&&(a[y+4]+=1))}}function o(y){r.push(y.x,y.y,y.z)}function _(y,b){let g=y*3;b.x=e[g+0],b.y=e[g+1],b.z=e[g+2]}function f(){let y=new fe,b=new fe,g=new fe,x=new fe,M=new kt,m=new kt,S=new kt;for(let I=0,A=0;I<r.length;I+=9,A+=6){y.set(r[I+0],r[I+1],r[I+2]),b.set(r[I+3],r[I+4],r[I+5]),g.set(r[I+6],r[I+7],r[I+8]),M.set(a[A+0],a[A+1]),m.set(a[A+2],a[A+3]),S.set(a[A+4],a[A+5]),x.copy(y).add(b).add(g).divideScalar(3);let D=v(x);E(M,A+0,y,D),E(m,A+2,b,D),E(S,A+4,g,D)}}function E(y,b,g,x){x<0&&y.x===1&&(a[b]=y.x-1),g.x===0&&g.z===0&&(a[b]=x/2/Math.PI+.5)}function v(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Yr=class i extends lo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var yn=class i extends Yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),u=Math.floor(s),h=l+1,p=u+1,c=e/l,o=t/u,_=[],f=[],E=[],v=[];for(let d=0;d<p;d++){let y=d*o-a;for(let b=0;b<h;b++){let g=b*c-r;f.push(g,-y,0),E.push(0,0,1),v.push(b/l),v.push(1-d/u)}}for(let d=0;d<u;d++)for(let y=0;y<l;y++){let b=y+h*d,g=y+h*(d+1),x=y+1+h*(d+1),M=y+1+h*d;_.push(b,g,M),_.push(g,x,M)}this.setIndex(_),this.setAttribute("position",new St(f,3)),this.setAttribute("normal",new St(E,3)),this.setAttribute("uv",new St(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zr=class i extends Yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(a+l,Math.PI),h=0,p=[],c=new fe,o=new fe,_=[],f=[],E=[],v=[];for(let d=0;d<=n;d++){let y=[],b=d/n,g=a+b*l,x=e*Math.cos(g),M=Math.sqrt(e*e-x*x),m=0;d===0&&a===0?m=.5/t:d===n&&u===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let I=S/t,A=s+I*r;c.x=-M*Math.cos(A),c.y=x,c.z=M*Math.sin(A),f.push(c.x,c.y,c.z),o.copy(c).normalize(),E.push(o.x,o.y,o.z),v.push(I+m,1-b),y.push(h++)}p.push(y)}for(let d=0;d<n;d++)for(let y=0;y<t;y++){let b=p[d][y+1],g=p[d][y],x=p[d+1][y],M=p[d+1][y+1];(d!==0||a>0)&&_.push(b,g,M),(d!==n-1||u<Math.PI)&&_.push(g,x,M)}this.setIndex(_),this.setAttribute("position",new St(f,3)),this.setAttribute("normal",new St(E,3)),this.setAttribute("uv",new St(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Lu(s))s.isRenderTargetTexture?(Dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=Ds(i[t]);for(let s in n)e[s]=n[s]}return e}function Lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function mf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Oc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qt.workingColorSpace}var bh={clone:Ds,merge:Vn},gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gf,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=mf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new fe().fromArray(s.value);break;case"v4":this.uniforms[n].value=new on().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},co=class extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var uo=class extends Ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=oh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ho=class extends Ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function er(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fo=class extends os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],u=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case rc:r=e,l=2*t-n;break;case ac:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(u===void 0)switch(this.getSettings_().endingEnd){case rc:a=e,u=2*n-t;break;case ac:a=1,u=n+s[1]-s[0];break;default:a=e-1,u=t}let h=(n-t)*.5,p=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(u-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,p=this._offsetPrev,c=this._offsetNext,o=this._weightPrev,_=this._weightNext,f=(n-t)/(s-t),E=f*f,v=E*f,d=-o*v+2*o*E-o*f,y=(1+o)*v+(-1.5-2*o)*E+(-.5+o)*f+1,b=(-1-_)*v+(1.5+_)*E+.5*f,g=_*v-_*E;for(let x=0;x!==l;++x)r[x]=d*a[p+x]+y*a[h+x]+b*a[u+x]+g*a[c+x];return r}},po=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,p=(n-t)/(s-t),c=1-p;for(let o=0;o!==l;++o)r[o]=a[h+o]*c+a[u+o]*p;return r}},mo=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},go=class extends os{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,p=this.inTangents,c=this.outTangents;if(!p||!c){let f=(n-t)/(s-t),E=1-f;for(let v=0;v!==l;++v)r[v]=a[h+v]*E+a[u+v]*f;return r}let o=l*2,_=e-1;for(let f=0;f!==l;++f){let E=a[h+f],v=a[u+f],d=_*o+f*2,y=c[d],b=c[d+1],g=e*o+f*2,x=p[g],M=p[g+1],m=yf(n,t,y,x,s);r[f]=Mh(m,E,b,M,v)}return r}};function Mh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function xf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function yf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=Mh(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let u=xf(r,e,t,n,s);if(Math.abs(u)<1e-10)break;r=Math.max(0,Math.min(1,r-l/u))}return r}var Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=er(t,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:er(e.times,Array),values:er(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ha(e.settings)&&(n.settings={inTangents:er(e.settings.inTangents,Array),outTangents:er(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new go(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Lr:t=this.InterpolantFactoryMethodDiscrete;break;case to:t=this.InterpolantFactoryMethodLinear;break;case qa:t=this.InterpolantFactoryMethodSmooth;break;case ic:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Dt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return to;case this.InterpolantFactoryMethodSmooth:return qa;case this.InterpolantFactoryMethodBezier:return ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ha(this.settings)&&(Du(this.settings.inTangents,e),Du(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ha(this.settings)&&(Nu(this.settings.inTangents,e),Nu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Pt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let u=n[l];if(typeof u=="number"&&isNaN(u)){Pt("KeyframeTrack: Time is not a valid number.",this,l,u),e=!1;break}if(a!==null&&a>u){Pt("KeyframeTrack: Out of order keys.",this,l,u,a),e=!1;break}a=u}if(s!==void 0&&qd(s))for(let l=0,u=s.length;l!==u;++l){let h=s[l];if(isNaN(h)){Pt("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,r=e.length-1,a=1;for(let l=1;l<r;++l){let u=!1,h=e[l],p=e[l+1];if(h!==p&&(l!==1||h!==e[0]))if(s)u=!0;else{let c=l*n,o=c-n,_=c+n;for(let f=0;f!==n;++f){let E=t[c+f];if(E!==t[o+f]||E!==t[_+f]){u=!0;break}}}if(u){if(l!==a){e[a]=e[l];let c=l*n,o=a*n;for(let _=0;_!==n;++_)t[o+_]=t[c+_]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,u=a*n,h=0;h!==n;++h)t[u+h]=t[l+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Du(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Nu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=to;var ls=class extends Jn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Lr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};vo.prototype.ValueTypeName="color";var xo=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};xo.prototype.ValueTypeName="number";var yo=class extends os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,u=(n-t)/(s-t),h=e*l;for(let p=h+l;h!==p;h+=4)It.slerpFlat(r,0,a,h-l,a,h,u);return r}},$r=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new yo(this.times,this.values,this.getValueSize(),e)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Jn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Lr;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};_o.prototype.ValueTypeName="vector";var bo=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,u,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){l++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,l),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,c){return h.push(p,c),this},this.removeHandler=function(p){let c=h.indexOf(p);return c!==-1&&h.splice(c,2),this},this.getHandler=function(p){for(let c=0,o=h.length;c<o;c+=2){let _=h[c],f=h[c+1];if(_.global&&(_.lastIndex=0),_.test(p))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sh=new bo,Mo=class{constructor(e){this.manager=e!==void 0?e:Sh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Va=new fe,Ga=new It,Ri=new fe,Rs=class extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Va,Ga,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ga,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Va,Ga,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Va,Ga,Ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ss=new fe,Uu=new kt,Fu=new kt,Dn=class extends Rs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,Uu,Fu),t.subVectors(Fu,Uu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/u,t-=a.offsetY*n/h,s*=a.width/u,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ur=class extends Rs{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,u=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=p*this.view.offsetY,u=l-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var On=class extends Yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var tr=-90,nr=1,us=class extends oi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(tr,nr,e,t);s.layers=this.layers,this.add(s);let r=new Dn(tr,nr,e,t);r.layers=this.layers,this.add(r);let a=new Dn(tr,nr,e,t);a.layers=this.layers,this.add(a);let l=new Dn(tr,nr,e,t);l.layers=this.layers,this.add(l);let u=new Dn(tr,nr,e,t);u.layers=this.layers,this.add(u);let h=new Dn(tr,nr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,u]=t;for(let h of t)this.remove(h);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,u,h,p]=this.children,c=e.getRenderTarget(),o=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=E,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(c,o,_),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},So=class extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var kc="\\[\\]\\.:\\/",_f=new RegExp("["+kc+"]","g"),Bc="[^"+kc+"]",bf="[^"+kc.replace("\\.","")+"]",Mf=/((?:WC+[\/:])*)/.source.replace("WC",Bc),Sf=/(WCOD+)?/.source.replace("WCOD",bf),wf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),Tf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),Ef=new RegExp("^"+Mf+Sf+wf+Tf+"$"),Af=["material","materials","bones","map"],Wa=["__proto__","constructor","prototype"],oc=class{constructor(e,t,n){let s=n||hn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},hn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_f,"")}static parseTrackName(e){let t=Ef.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Af.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let u=n(l.children);if(u)return u}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Dt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wa.includes(n)||Wa.includes(t.objectIndex)||Wa.includes(s)||Wa.includes(r)){Pt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===h){h=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;Pt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Pt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=oc;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hv=new Float32Array(1);var Ou=new Tt,Kr=class{constructor(e,t,n=0,s=1/0){this.ray=new Hr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ou.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ou),this}intersectObject(e,t=!0,n=[]){return lc(e,this,n,t),n.sort(ku),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)lc(e[s],this,n,t);return n.sort(ku),n}};function ku(i,e){return i.distance-e.distance}function lc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)lc(r[a],e,t,!0)}}var cc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function zc(i,e,t,n){let s=Rf(n);switch(t){case Cc:return i*e;case ta:return i*e/s.components*s.byteLength;case Ro:return i*e/s.components*s.byteLength;case ds:return i*e*2/s.components*s.byteLength;case Co:return i*e*2/s.components*s.byteLength;case Pc:return i*e*3/s.components*s.byteLength;case yi:return i*e*4/s.components*s.byteLength;case Po:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:case No:return Math.max(i,16)*Math.max(e,8)/4;case Io:case Do:return Math.max(i,8)*Math.max(e,8)/2;case Uo:case Fo:case ko:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oo:case aa:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tl:case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oa:case al:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rf(i){switch(i){case Gn:case Tc:return{byteLength:1,components:1};case fr:case Ec:case jn:return{byteLength:2,components:1};case Eo:case Ao:return{byteLength:2,components:4};case Qn:case To:case ci:return{byteLength:4,components:1};case Ac:case Rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Pf(i){let e=new WeakMap;function t(u,h){let p=u.array,c=u.usage,o=p.byteLength,_=i.createBuffer();i.bindBuffer(h,_),i.bufferData(h,p,c),u.onUploadCallback();let f;if(p instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)f=i.HALF_FLOAT;else if(p instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)f=i.SHORT;else if(p instanceof Uint32Array)f=i.UNSIGNED_INT;else if(p instanceof Int32Array)f=i.INT;else if(p instanceof Int8Array)f=i.BYTE;else if(p instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:f,bytesPerElement:p.BYTES_PER_ELEMENT,version:u.version,size:o}}function n(u,h,p){let c=h.array,o=h.updateRanges;if(i.bindBuffer(p,u),o.length===0)i.bufferSubData(p,0,c);else{o.sort(s);let _=0;for(let f=1;f<o.length;f++){let E=o[_],v=o[f];v.start<=E.start+E.count+1?E.count=Math.max(E.count,v.start+v.count-E.start):(++_,o[_]=v)}o.length=_+1;for(let f=0,E=o.length;f<E;f++){let v=o[f];i.bufferSubData(p,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(u,h){return u.start-h.start}function r(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);let h=e.get(u);h&&(i.deleteBuffer(h.buffer),e.delete(u))}function l(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let c=e.get(u);(!c||c.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let p=e.get(u);if(p===void 0)e.set(u,t(u,h));else if(p.version<u.version){if(p.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,u,h),p.version=u.version}}return{get:r,remove:a,update:l}}var If=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lf=`#ifdef USE_ALPHAHASH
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
#endif`,Df=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Of=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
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
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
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
#endif`,qf=`#ifdef USE_BUMPMAP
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ep=`#define PI 3.141592653589793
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
} // validated`,tp=`vec3 transformedNormal = objectNormal;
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
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vp=`#ifdef USE_GRADIENTMAP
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
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mp=`#ifdef USE_ANISOTROPY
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
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ap=`PhysicalMaterial material;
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
#endif`,Rp=`uniform sampler2D dfgLUT;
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
}`,Cp=`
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`#if defined( USE_POINTS_UV )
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
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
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
#endif`,qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,Yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$p=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jp=`#ifdef USE_NORMALMAP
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
#endif`,em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mm=`float getShadowMask() {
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,_m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Im=`uniform sampler2D t2D;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`uniform float backgroundBlurriness;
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,km=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,qm=`uniform vec3 diffuse;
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
}`,Xm=`#define LAMBERT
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
}`,Ym=`#define LAMBERT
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
}`,Zm=`#define MATCAP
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
}`,$m=`#define MATCAP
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
}`,Km=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,Qm=`#define PHONG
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
}`,jm=`#define PHONG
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
}`,e0=`#define STANDARD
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
}`,t0=`#define STANDARD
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
}`,n0=`#define TOON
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
}`,i0=`#define TOON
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
}`,s0=`uniform float size;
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,o0=`uniform vec3 color;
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
}`,l0=`uniform float rotation;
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
}`,c0=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:If,alphahash_pars_fragment:Lf,alphamap_fragment:Df,alphamap_pars_fragment:Nf,alphatest_fragment:Uf,alphatest_pars_fragment:Ff,aomap_fragment:Of,aomap_pars_fragment:kf,batching_pars_vertex:Bf,batching_vertex:zf,begin_vertex:Hf,beginnormal_vertex:Vf,bsdfs:Gf,iridescence_fragment:Wf,bumpmap_pars_fragment:qf,clipping_planes_fragment:Xf,clipping_planes_pars_fragment:Yf,clipping_planes_pars_vertex:Zf,clipping_planes_vertex:$f,color_fragment:Kf,color_pars_fragment:Jf,color_pars_vertex:Qf,color_vertex:jf,common:ep,defaultnormal_vertex:tp,displacementmap_pars_vertex:np,displacementmap_vertex:ip,emissivemap_fragment:sp,emissivemap_pars_fragment:rp,colorspace_fragment:ap,colorspace_pars_fragment:op,envmap_fragment:lp,envmap_common_pars_fragment:cp,envmap_pars_fragment:up,envmap_pars_vertex:hp,envmap_physical_pars_fragment:Mp,envmap_vertex:dp,fog_vertex:fp,fog_pars_vertex:pp,fog_fragment:mp,fog_pars_fragment:gp,gradientmap_pars_fragment:vp,lightmap_pars_fragment:xp,lights_lambert_fragment:yp,lights_lambert_pars_fragment:_p,lights_pars_begin:bp,lights_toon_fragment:Sp,lights_toon_pars_fragment:wp,lights_phong_fragment:Tp,lights_phong_pars_fragment:Ep,lights_physical_fragment:Ap,lights_physical_pars_fragment:Rp,lights_fragment_begin:Cp,lights_fragment_maps:Pp,lights_fragment_end:Ip,lightprobes_pars_fragment:Lp,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Np,logdepthbuf_pars_vertex:Up,logdepthbuf_vertex:Fp,map_fragment:Op,map_pars_fragment:kp,map_particle_fragment:Bp,map_particle_pars_fragment:zp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Gp,morphcolor_vertex:Wp,morphnormal_vertex:qp,morphtarget_pars_vertex:Xp,morphtarget_vertex:Yp,normal_fragment_begin:Zp,normal_fragment_maps:$p,normal_pars_fragment:Kp,normal_pars_vertex:Jp,normal_vertex:Qp,normalmap_pars_fragment:jp,clearcoat_normal_fragment_begin:em,clearcoat_normal_fragment_maps:tm,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:am,project_vertex:om,dithering_fragment:lm,dithering_pars_fragment:cm,roughnessmap_fragment:um,roughnessmap_pars_fragment:hm,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:fm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:vm,skinning_vertex:xm,skinnormal_vertex:ym,specularmap_fragment:_m,specularmap_pars_fragment:bm,tonemapping_fragment:Mm,tonemapping_pars_fragment:Sm,transmission_fragment:wm,transmission_pars_fragment:Tm,uv_pars_fragment:Em,uv_pars_vertex:Am,uv_vertex:Rm,worldpos_vertex:Cm,background_vert:Pm,background_frag:Im,backgroundCube_vert:Lm,backgroundCube_frag:Dm,cube_vert:Nm,cube_frag:Um,depth_vert:Fm,depth_frag:Om,distance_vert:km,distance_frag:Bm,equirect_vert:zm,equirect_frag:Hm,linedashed_vert:Vm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:qm,meshlambert_vert:Xm,meshlambert_frag:Ym,meshmatcap_vert:Zm,meshmatcap_frag:$m,meshnormal_vert:Km,meshnormal_frag:Jm,meshphong_vert:Qm,meshphong_frag:jm,meshphysical_vert:e0,meshphysical_frag:t0,meshtoon_vert:n0,meshtoon_frag:i0,points_vert:s0,points_frag:r0,shadow_vert:a0,shadow_frag:o0,sprite_vert:l0,sprite_frag:c0},Ns=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ni(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Cs});r.uniforms.tEquirect.value=t;let a=new ht(s,r),l=t.minFilter;return t.minFilter===Is&&(t.minFilter=Nn),new us(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ul=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new us(1,10,null),this._boxMesh=new ht(new Ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===$i||e.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hl(i,e,t){return new Ns(i,{minFilter:Is,generateMipmaps:e,type:jn,colorSpace:Dr,depthBuffer:t})}function mr(i,e,t){return new _n({name:i,uniforms:e,vertexShader:zt.cube_vert,fragmentShader:t,side:Pn,blending:Cs,depthTest:!1,depthWrite:!1})}function wh(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Th(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var u0=256,Eh=256,h0=512,Gc=class{constructor(e){this._cubeMapGenerator=new ul(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ol(6/r),16),u0),l=Math.min(2*a,Eh),u=2/l,h=2/a,p=Math.max(Math.sqrt(Math.max(r*r-h*h/3-u*u/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=hl(a,!1,!1),n.texture.minFilter=Nn);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=d0());let o=this._blurMaterial.uniforms;return o.envMap.value=c.texture,o.falloff.value=-.5/(p*p),o.level.value=Math.log2(c.width/l),o.sourceSize.value=l,o.radius.value=a>16?Math.ceil(4*p/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===$i||e.mapping===hs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ol(s),Eh),h0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function d0(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var st={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},ki={basic:{uniforms:Vn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Vn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Bt(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Vn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Vn([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Vn([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Bt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Vn([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Vn([st.points,st.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Vn([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Vn([st.common,st.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Vn([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Vn([st.sprite,st.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Vn([st.common,st.displacementmap,{referencePosition:{value:new fe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Vn([st.lights,st.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};ki.physical={uniforms:Vn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var ll={r:0,b:0,g:0},f0=new Tt,Xh=new Ut;Xh.set(-1,0,0,0,1,0,0,0,1);function p0(i,e,t,n,s,r){let a=new Bt(0),l=s===!0?0:1,u,h,p=null,c=0,o=null,_=new WeakMap,f=null;function E(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let m=M.mapping;(m===$i||m===hs||m===jr||m===ea)&&x.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=v(x):M=e.get(M)}return M}function v(x){let M=x.background,m=_.get(x);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},_.set(x,m));let S=x.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==S){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;f===null&&(f=new Gc(i)),m.renderTarget=f.fromTexture(M,S,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function d(x){let M=!1,m=E(x);m===null?b(a,l):m&&m.isColor&&(b(m,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(x,M){let m=E(M);m&&m.isCubeTexture?(h===void 0&&(h=new ht(new Ni(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Ds(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(f0.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Xh),h.material.toneMapped=qt.getTransfer(m.colorSpace)!==tn,(p!==m||c!==m.version||o!==i.toneMapping)&&(h.material.needsUpdate=!0,p=m,c=m.version,o=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(u===void 0&&(u=new ht(new yn(2,2),new _n({name:"BackgroundMaterial",uniforms:Ds(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=m,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.toneMapped=qt.getTransfer(m.colorSpace)!==tn,m.matrixAutoUpdate===!0&&m.updateMatrix(),u.material.uniforms.uvTransform.value.copy(m.matrix),(p!==m||c!==m.version||o!==i.toneMapping)&&(u.material.needsUpdate=!0,p=m,c=m.version,o=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null))}function b(x,M){x.getRGB(ll,Oc(i)),t.buffers.color.setClear(ll.r,ll.g,ll.b,M,r)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),_=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,b(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,b(a,l)},render:d,addToRenderList:y,dispose:g}}function m0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=o(null),r=s,a=!1;function l(D,L,F,k,q){let U=!1,T=c(D,k,F,L);r!==T&&(r=T,h(r.object)),U=_(D,k,F,q),U&&f(D,k,F,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,g(D,L,F,k),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function u(){return i.createVertexArray()}function h(D){return i.bindVertexArray(D)}function p(D){return i.deleteVertexArray(D)}function c(D,L,F,k){let q=k.wireframe===!0,U=n[L.id];U===void 0&&(U={},n[L.id]=U);let T=D.isInstancedMesh===!0?D.id:0,H=U[T];H===void 0&&(H={},U[T]=H);let B=H[F.id];B===void 0&&(B={},H[F.id]=B);let G=B[q];return G===void 0&&(G=o(u()),B[q]=G),G}function o(D){let L=[],F=[],k=[];for(let q=0;q<t;q++)L[q]=0,F[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:k,object:D,attributes:{},index:null}}function _(D,L,F,k){let q=r.attributes,U=L.attributes,T=0,H=F.getAttributes();for(let B in H)if(H[B].location>=0){let $=q[B],ce=U[B];if(ce===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(ce=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(ce=D.instanceColor)),$===void 0||$.attribute!==ce||ce&&$.data!==ce.data)return!0;T++}return r.attributesNum!==T||r.index!==k}function f(D,L,F,k){let q={},U=L.attributes,T=0,H=F.getAttributes();for(let B in H)if(H[B].location>=0){let $=U[B];$===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&($=D.instanceColor));let ce={};ce.attribute=$,$&&$.data&&(ce.data=$.data),q[B]=ce,T++}r.attributes=q,r.attributesNum=T,r.index=k}function E(){let D=r.newAttributes;for(let L=0,F=D.length;L<F;L++)D[L]=0}function v(D){d(D,0)}function d(D,L){let F=r.newAttributes,k=r.enabledAttributes,q=r.attributeDivisors;F[D]=1,k[D]===0&&(i.enableVertexAttribArray(D),k[D]=1),q[D]!==L&&(i.vertexAttribDivisor(D,L),q[D]=L)}function y(){let D=r.newAttributes,L=r.enabledAttributes;for(let F=0,k=L.length;F<k;F++)L[F]!==D[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function b(D,L,F,k,q,U,T){T===!0?i.vertexAttribIPointer(D,L,F,q,U):i.vertexAttribPointer(D,L,F,k,q,U)}function g(D,L,F,k){E();let q=k.attributes,U=F.getAttributes(),T=L.defaultAttributeValues;for(let H in U){let B=U[H];if(B.location>=0){let G=q[H];if(G===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(G=D.instanceColor)),G!==void 0){let $=G.normalized,ce=G.itemSize,Pe=e.get(G);if(Pe===void 0)continue;let se=Pe.buffer,N=Pe.type,Z=Pe.bytesPerElement,O=N===i.INT||N===i.UNSIGNED_INT||G.gpuType===To;if(G.isInterleavedBufferAttribute){let C=G.data,Y=C.isInterleavedBuffer===!0?C.stride:C.itemSize,ee=G.offset;if(C.isInstancedInterleavedBuffer||C.isInstancedBufferAttribute){for(let V=0;V<B.locationSize;V++)d(B.location+V,C.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let V=0;V<B.locationSize;V++)v(B.location+V);i.bindBuffer(i.ARRAY_BUFFER,se);for(let V=0;V<B.locationSize;V++)b(B.location+V,ce/B.locationSize,N,$,Y*Z,(ee+ce/B.locationSize*V)*Z,O)}else{if(G.isInstancedBufferAttribute){for(let C=0;C<B.locationSize;C++)d(B.location+C,G.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let C=0;C<B.locationSize;C++)v(B.location+C);i.bindBuffer(i.ARRAY_BUFFER,se);for(let C=0;C<B.locationSize;C++)b(B.location+C,ce/B.locationSize,N,$,ce*Z,ce/B.locationSize*C*Z,O)}}else if(T!==void 0){let $=T[H];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(B.location,$);break;case 3:i.vertexAttrib3fv(B.location,$);break;case 4:i.vertexAttrib4fv(B.location,$);break;default:i.vertexAttrib1fv(B.location,$)}}}}y()}function x(){I();for(let D in n){let L=n[D];for(let F in L){let k=L[F];for(let q in k){let U=k[q];for(let T in U)p(U[T].object),delete U[T];delete k[q]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let L=n[D.id];for(let F in L){let k=L[F];for(let q in k){let U=k[q];for(let T in U)p(U[T].object),delete U[T];delete k[q]}}delete n[D.id]}function m(D){for(let L in n){let F=n[L];for(let k in F){let q=F[k];if(q[D.id]===void 0)continue;let U=q[D.id];for(let T in U)p(U[T].object),delete U[T];delete q[D.id]}}}function S(D){for(let L in n){let F=n[L],k=D.isInstancedMesh===!0?D.id:0,q=F[k];if(q!==void 0){for(let U in q){let T=q[U];for(let H in T)p(T[H].object),delete T[H];delete q[U]}delete F[k],Object.keys(F).length===0&&delete n[L]}}}function I(){A(),a=!0,r!==s&&(r=s,h(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:I,resetDefaultState:A,dispose:x,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:E,enableAttribute:v,disableUnusedAttributes:y}}function g0(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,p){p!==0&&(i.drawArraysInstanced(n,u,h,p),t.update(h,n,p))}function l(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,p);let o=0;for(let _=0;_<p;_++)o+=h[_];t.update(o,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function v0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==yi&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(m){let S=m===jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Gn&&m!==ci&&!S&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",p=u(h);p!==h&&(Dt("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);let c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),o=t.logarithmicDepthBuffer===!0&&c===!1;t.reversedDepthBuffer===!0&&c===!1&&Dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&c===!0&&Dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:o,reversedDepthBuffer:c,maxTextures:_,maxVertexTextures:f,maxTextureSize:E,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:g,maxSamples:x,samples:M}}function x0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Kn,l=new Ut,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(c,o){let _=c.length!==0||o||n!==0||s;return s=o,n=c.length,_},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,o){t=p(c,o,0)},this.setState=function(c,o,_){let f=c.clippingPlanes,E=c.clipIntersection,v=c.clipShadows,d=i.get(c);if(!s||f===null||f.length===0||r&&!v)r?p(null):h();else{let y=r?0:n,b=y*4,g=d.clippingState||null;u.value=g,g=p(f,o,b,_);for(let x=0;x!==b;++x)g[x]=t[x];d.clippingState=g,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=y}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(c,o,_,f){let E=c!==null?c.length:0,v=null;if(E!==0){if(v=u.value,f!==!0||v===null){let d=_+E*4,y=o.matrixWorldInverse;l.getNormalMatrix(y),(v===null||v.length<d)&&(v=new Float32Array(d));for(let b=0,g=_;b!==E;++b,g+=4)a.copy(c[b]).applyMatrix4(y,l),a.normal.toArray(v,g),v[g+3]=a.constant}u.value=v,u.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,v}}var Ah=256,y0=3,_0=20,Yh=256,Zh=16,b0=3,M0=new fe,S0=new Bt,dl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ul(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=M0}=r,u=this._renderer;this._setSize(a);let h=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);let c=u.autoClear,o=u.autoClearColor,_=u.autoClearDepth,f=u.autoClearStencil,E=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,E===null&&(e.background=u.getClearColor(S0));let v=new us(n,s,p);return v.position.copy(l),v.update(u,e),u.autoClear=c,u.autoClearColor=o,u.autoClearDepth=_,u.autoClearStencil=f,e.background=E,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ah,ol(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===hs?this._setSize(e.image.length===0?Ah:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hl(e,!1,!1),n=Math.log2(e)-y0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=w0(),this._integrationMaterial=T0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Zh);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-b0)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let u=l>0?Math.log2(t)+.5*Math.log2(6/(Yh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=u,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function w0(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yh}u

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
	`)}function T0(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zh}},`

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
	`)}function E0(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_0}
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
	`)}function A0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(o,_=!1){return o==null?null:_?a(o):r(o)}function r(o){if(o&&o.isTexture){let _=o.mapping;if(_===jr||_===ea)if(e.has(o)){let f=e.get(o).texture;return l(f,o.mapping)}else{let f=o.image;if(f&&f.height>0){let E=new Ns(f.height);return E.fromEquirectangularTexture(i,o),e.set(o,E),o.addEventListener("dispose",h),l(E.texture,o.mapping)}else return null}}return o}function a(o){if(o&&o.isTexture&&o.isPMREMTexture!==!0){let _=o.mapping,f=_===jr||_===ea,E=_===$i||_===hs;if(f||E){let v=t.get(o),d=v!==void 0?v.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return n===null&&(n=new dl(i)),v=f?n.fromEquirectangular(o,v):n.fromCubemap(o,v),v.texture.pmremVersion=o.pmremVersion,t.set(o,v),v.texture;if(v!==void 0)return v.texture;{let y=o.image;return f&&y&&y.height>0||E&&y&&u(y)?(n===null&&(n=new dl(i)),v=f?n.fromEquirectangular(o):n.fromCubemap(o),v.texture.pmremVersion=o.pmremVersion,t.set(o,v),o.addEventListener("dispose",p),v.texture):null}}}return o}function l(o,_){return _===jr?o.mapping=$i:_===ea&&(o.mapping=hs),o}function u(o){let _=0,f=6;for(let E=0;E<f;E++)o[E]!==void 0&&_++;return _===f}function h(o){let _=o.target;_.removeEventListener("dispose",h);let f=e.get(_);f!==void 0&&(e.delete(_),f.dispose())}function p(o){let _=o.target;_.removeEventListener("dispose",p);let f=t.get(_);f!==void 0&&(t.delete(_),f.dispose())}function c(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:c}}function R0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Pi("WebGLRenderer: "+n+" extension not supported."),s}}}function C0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function l(f){u(f.target)}function u(f){f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",l),delete s[f.id],a.unregister(f);let E=r.get(f);E&&(e.remove(E),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function h(f,E){return s[E.id]!==void 0||(E.addEventListener("dispose",l),s[E.id]=new WeakRef(E),a.register(E,E.id,E),t.memory.geometries++),E}function p(f){let E=f.attributes;for(let v in E)e.update(E[v],i.ARRAY_BUFFER)}function c(f){let E=f.index,v=f.attributes.position,d=0;if(v===void 0)return;let y=E!==null?E.count:v.count-1,b=v.count>=65535?zr:Br,g=new b(Math.ceil(y/3)*6,1),x=g.array;if(E!==null){let m=E.array;d=E.version;for(let S=0,I=0;S<y;S+=3){let A=m[S+0],D=m[S+1],L=m[S+2];x[I++]=A,x[I++]=D,x[I++]=D,x[I++]=L,x[I++]=L,x[I++]=A}}else{d=v.version;for(let m=0,S=0;m<y;m+=3){let I=m+0,A=m+1,D=m+2;x[S++]=I,x[S++]=A,x[S++]=A,x[S++]=D,x[S++]=D,x[S++]=I}}g.version=d;let M=r.get(f);M&&e.remove(M),r.set(f,g)}function o(f){let E=r.get(f);if(E){let v=f.index;v!==null&&E.version<v.version&&c(f)}else c(f);return r.get(f)}function _(){for(let f in s){let E=s[f].deref();E!==void 0&&u(E)}}return{get:h,update:p,getWireframeAttribute:o,dispose:_}}function P0(i,e,t){let n;function s(c){n=c}let r,a;function l(c){r=c.type,a=c.bytesPerElement}function u(c,o){i.drawElements(n,o,r,c*a),t.update(o,n,1)}function h(c,o,_){_!==0&&(i.drawElementsInstanced(n,o,r,c*a,_),t.update(o,n,_))}function p(c,o,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,r,c,0,_);let E=0;for(let v=0;v<_;v++)E+=o[v];t.update(E,n,1)}this.setMode=s,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=p}function I0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:Pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function L0(i,e,t){let n=new WeakMap,s=new on;function r(a,l,u){let h=a.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,c=p!==void 0?p.length:0,o=n.get(l);if(o===void 0||o.count!==c){let I=function(){m.dispose(),n.delete(l),l.removeEventListener("dispose",I)};o!==void 0&&o.texture.dispose();let _=l.morphAttributes.position!==void 0,f=l.morphAttributes.normal!==void 0,E=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],b=0;_===!0&&(b=1),f===!0&&(b=2),E===!0&&(b=3);let g=l.attributes.position.count*b,x=1;g>e.maxTextureSize&&(x=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let M=new Float32Array(g*x*4*c),m=new Or(M,g,x,c);m.type=ci,m.needsUpdate=!0;let S=b*4;for(let A=0;A<c;A++){let D=v[A],L=d[A],F=y[A],k=g*x*4*A;for(let q=0;q<D.count;q++){let U=q*S;_===!0&&(s.fromBufferAttribute(D,q),M[k+U+0]=s.x,M[k+U+1]=s.y,M[k+U+2]=s.z,M[k+U+3]=0),f===!0&&(s.fromBufferAttribute(L,q),M[k+U+4]=s.x,M[k+U+5]=s.y,M[k+U+6]=s.z,M[k+U+7]=0),E===!0&&(s.fromBufferAttribute(F,q),M[k+U+8]=s.x,M[k+U+9]=s.y,M[k+U+10]=s.z,M[k+U+11]=F.itemSize===4?s.w:1)}}o={count:c,texture:m,size:new kt(g,x)},n.set(l,o),l.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let _=0;for(let E=0;E<h.length;E++)_+=h[E];let f=l.morphTargetsRelative?1:1-_;u.getUniforms().setValue(i,"morphTargetBaseInfluence",f),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",o.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",o.size)}return{update:r}}function D0(i,e,t,n,s){let r=new WeakMap;function a(h){let p=s.render.frame,c=h.geometry,o=e.get(h,c);if(r.get(o)!==p&&(e.update(o),r.set(o,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),r.get(h)!==p&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,p))),h.isSkinnedMesh){let _=h.skeleton;r.get(_)!==p&&(_.update(),r.set(_,p))}return o}function l(){r=new WeakMap}function u(h){let p=h.target;p.removeEventListener("dispose",u),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:a,dispose:l}}var N0={[gc]:"LINEAR_TONE_MAPPING",[vc]:"REINHARD_TONE_MAPPING",[xc]:"CINEON_TONE_MAPPING",[yc]:"ACES_FILMIC_TONE_MAPPING",[bc]:"AGX_TONE_MAPPING",[Mc]:"NEUTRAL_TONE_MAPPING",[_c]:"CUSTOM_TONE_MAPPING"};function U0(i,e,t,n,s,r){let a=new Fn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,h=null,p=new Yt;p.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new St([0,2,0,0,2,0],2));let c=new co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),o=new ht(p,c),_=new ur(-1,1,1,-1,0,1),f=null,E=null,v=!1,d,y=null,b=[],g=!1,x=performance.now();this.setSize=function(M,m){a.setSize(M,m),l!==null&&l.setSize(M,m),u!==null&&u.setSize(M,m);for(let S=0;S<b.length;S++){let I=b[S];I.setSize&&I.setSize(M,m)}},this.setEffects=function(M){b=M,g=b.length>0&&b[0].isRenderPass===!0;let m=a.width,S=a.height;b.length>0&&l===null&&(l=new Fn(m,S,{type:jn,depthBuffer:!1,stencilBuffer:!1}),u=new Fn(m,S,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(A=>A.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&h===null&&(h=new xi(m,S),r===!0&&(h.format=Fi,h.type=Ls)),a.dispose(),a.depthTexture=I?h:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let A=0;A<b.length;A++){let D=b[A];D.setSize&&D.setSize(m,S),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(h)}},this.begin=function(M,m){if(v||M.toneMapping===li&&b.length===0)return!1;if(y=m,m!==null){let S=m.width,I=m.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return g===!1&&M.setRenderTarget(a),d=M.toneMapping,M.toneMapping=li,!0},this.hasRenderPass=function(){return g},this.end=function(M){M.toneMapping=d,v=!0;let m=performance.now(),S=(m-x)/1e3;x=m;let I=a,A=l;for(let D=0;D<b.length;D++){let L=b[D];L.enabled!==!1&&(L.render(M,A,I,S),L.needsSwap!==!1&&(I=A,A=A===l?u:l))}if(f!==M.outputColorSpace||E!==M.toneMapping){f=M.outputColorSpace,E=M.toneMapping,c.defines={},qt.getTransfer(f)===tn&&(c.defines.SRGB_TRANSFER="");let D=N0[E];D&&(c.defines[D]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(y),M.render(o,_),y=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h!==null&&h.dispose(),p.dispose(),c.dispose()}}var $h=new Un,Kh=new xi(1,1),Jh=new Gr(1),Qh=new Or,jh=new ro,ed=new Vr,Rh=[],Ch=[],Ph=new Float32Array(16),Ih=new Float32Array(9),Lh=new Float32Array(4);function gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function pl(i,e){let t=Ch[e];t===void 0&&(t=new Int32Array(e),Ch[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function F0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function O0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function k0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function B0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function z0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;Lh.set(n),i.uniformMatrix2fv(this.addr,!1,Lh),En(t,n)}}function H0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;Ih.set(n),i.uniformMatrix3fv(this.addr,!1,Ih),En(t,n)}}function V0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(Tn(t,n))return;Ph.set(n),i.uniformMatrix4fv(this.addr,!1,Ph),En(t,n)}}function G0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function Y0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function ml(i){return i.version===0&&(i.compareFunction=Dc,i.needsUpdate=!0),i}function J0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ml(Kh):r=$h,t.setTexture2D(e||r,s)}function Q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jh,s)}function j0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ml(Jh):r=ed,t.setTextureCube(e||r,s)}function eg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qh,s)}function tg(i){switch(i){case 5126:return F0;case 35664:return O0;case 35665:return k0;case 35666:return B0;case 35674:return z0;case 35675:return H0;case 35676:return V0;case 5124:case 35670:return G0;case 35667:case 35671:return W0;case 35668:case 35672:return q0;case 35669:case 35673:return X0;case 5125:return Y0;case 36294:return Z0;case 36295:return $0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return eg}}function ng(i,e){i.uniform1fv(this.addr,e)}function ig(i,e){let t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function sg(i,e){let t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function rg(i,e){let t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function ag(i,e){let t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function og(i,e){let t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lg(i,e){let t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cg(i,e){i.uniform1iv(this.addr,e)}function ug(i,e){i.uniform2iv(this.addr,e)}function hg(i,e){i.uniform3iv(this.addr,e)}function dg(i,e){i.uniform4iv(this.addr,e)}function fg(i,e){i.uniform1uiv(this.addr,e)}function pg(i,e){i.uniform2uiv(this.addr,e)}function mg(i,e){i.uniform3uiv(this.addr,e)}function gg(i,e){i.uniform4uiv(this.addr,e)}function vg(i,e,t){let n=this.cache,s=e.length,r=pl(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ml(Kh):a=$h;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function xg(i,e,t){let n=this.cache,s=e.length,r=pl(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jh,r[a])}function yg(i,e,t){let n=this.cache,s=e.length,r=pl(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ml(Jh):a=ed;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function _g(i,e,t){let n=this.cache,s=e.length,r=pl(t,s);Tn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Qh,r[a])}function bg(i){switch(i){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return ug;case 35668:case 35672:return hg;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return _g}}var Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tg(t.type)}},qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bg(t.type)}},Xc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},Hc=/(\w+)(\])?(\[|\.)?/g;function Dh(i,e){i.seq.push(e),i.map[e.id]=e}function Mg(i,e,t){let n=i.name,s=n.length;for(Hc.lastIndex=0;;){let r=Hc.exec(n),a=Hc.lastIndex,l=r[1],u=r[2]==="]",h=r[3];if(u&&(l=l|0),h===void 0||h==="["&&a+2===s){Dh(t,h===void 0?new Wc(l,i,e):new qc(l,i,e));break}else{let c=t.map[l];c===void 0&&(c=new Xc(l),Dh(t,c)),t=c}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);Mg(l,u,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],u=n[l.id];u.needsUpdate!==!1&&l.setValue(e,u.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Nh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Sg=37297,wg=0;function Tg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var Uh=new Ut;function Eg(i){qt._getMatrix(Uh,qt.workingColorSpace,i);let e=`mat3( ${Uh.elements.map(t=>t.toFixed(4))} )`;switch(qt.getTransfer(i)){case Nr:return[e,"LinearTransferOETF"];case tn:return[e,"sRGBTransferOETF"];default:return Dt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Tg(i.getShaderSource(e),l)}else return r}function Ag(i,e){let t=Eg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rg={[gc]:"Linear",[vc]:"Reinhard",[xc]:"Cineon",[yc]:"ACESFilmic",[bc]:"AgX",[Mc]:"Neutral",[_c]:"Custom"};function Cg(i,e){let t=Rg[e];return t===void 0?(Dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cl=new fe;function Pg(){qt.getLuminanceCoefficients(cl);let i=cl.x.toFixed(4),e=cl.y.toFixed(4),t=cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ig(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function Lg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Dg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function ha(i){return i!==""}function Oh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function kh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(i){return i.replace(Ng,Ug)}function Ug(i,e){let t=zt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yc(t)}var Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bh(i){return i.replace(Fg,Og)}function Og(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var kg={[Jr]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function Bg(i){return kg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var zg={[hs]:"ENVMAP_MODE_REFRACTION"};function Hg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":zg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vg={[mc]:"ENVMAP_BLENDING_MULTIPLY",[sh]:"ENVMAP_BLENDING_MIX",[rh]:"ENVMAP_BLENDING_ADD"};function Gg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vg[i.combine]||"ENVMAP_BLENDING_NONE"}function Wg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,u=Bg(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Hg(t),c=Gg(t),o=Ig(t),_=Lg(r),f=s.createProgram(),E,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ha).join(`
`),E.length>0&&(E+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ha).join(`
`),v.length>0&&(v+=`
`)):(E=[zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),v=[zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+c:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?zt.tonemapping_pars_fragment:"",t.toneMapping!==li?Cg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Pg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ha).join(`
`)),a=Yc(a),a=Oh(a,t),a=kh(a,t),l=Yc(l),l=Oh(l,t),l=kh(l,t),a=Bh(a),l=Bh(l),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,E=[o,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,v=["#define varying in",t.glslVersion===Nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=d+E+a,b=d+v+l,g=Nh(s,s.VERTEX_SHADER,y),x=Nh(s,s.FRAGMENT_SHADER,b);s.attachShader(f,g),s.attachShader(f,x),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function M(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(f)||"",L=s.getShaderInfoLog(g)||"",F=s.getShaderInfoLog(x)||"",k=D.trim(),q=L.trim(),U=F.trim(),T=!0,H=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(T=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,g,x);else{let B=Fh(s,g,"vertex"),G=Fh(s,x,"fragment");Pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+B+`
`+G)}else k!==""?Dt("WebGLProgram: Program Info Log:",k):(q===""||U==="")&&(H=!1);H&&(A.diagnostics={runnable:T,programLog:k,vertexShader:{log:q,prefix:E},fragmentShader:{log:U,prefix:v}})}s.deleteShader(g),s.deleteShader(x),m=new pr(s,f),S=Dg(s,f)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(f,Sg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wg++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=g,this.fragmentShader=x,this}var qg=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $c(e),t.set(e,n)),n}},$c=class{constructor(e){this.id=qg++,this.code=e,this.usedTimes=0}};function Xg(i){return i===ds||i===aa||i===oa}function Yg(i,e,t,n,s,r){let a=new lr,l=new Zc,u=new Set,h=[],p=new Map,c=n.logarithmicDepthBuffer,o={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){return u.add(m),m===0?"uv":`uv${m}`}function f(m,S,I,A,D,L){let F=A.fog,k=D.geometry,q=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,U=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,T=e.get(m.envMap||q,U),H=o[m.type],B=n.precision;m.precision!==null&&(B=n.getMaxPrecision(m.precision),B!==m.precision&&Dt("WebGLProgram.getParameters:",m.precision,"not supported, using",B,"instead."));let G=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,$=G!==void 0?G.length:0,ce=0;k.morphAttributes.position!==void 0&&(ce=1),k.morphAttributes.normal!==void 0&&(ce=2),k.morphAttributes.color!==void 0&&(ce=3);let Pe,se,N,Z;if(H){let Ze=ki[H];Pe=Ze.vertexShader,se=Ze.fragmentShader}else{Pe=m.vertexShader,se=m.fragmentShader;let Ze=l.getVertexShaderStage(m),Rt=l.getFragmentShaderStage(m);l.update(m,Ze,Rt),N=Ze.id,Z=Rt.id}let O=i.getRenderTarget(),C=i.state.buffers.depth.getReversed(),Y=D.isInstancedMesh===!0,ee=D.isBatchedMesh===!0,V=!!m.map,X=!!m.matcap,re=!!T,_e=re&&T.isPMREMTexture===!0,Le=!!m.aoMap,Ue=!!m.lightMap,ue=!!m.bumpMap&&m.wireframe===!1,Ae=!!m.normalMap,ke=!!m.displacementMap,De=!!m.emissiveMap,qe=!!m.metalnessMap,Qe=!!m.roughnessMap,je=m.anisotropy>0,K=m.clearcoat>0,dt=m.diffuseRoughness>0,ft=m.dispersion>0,yt=m.retroreflectivity>0,ze=m.iridescence>0,vt=m.sheen>0,rt=m.transmission>0,Xe=je&&!!m.anisotropyMap,z=K&&!!m.clearcoatMap,R=K&&!!m.clearcoatNormalMap,ae=K&&!!m.clearcoatRoughnessMap,Oe=dt&&!!m.diffuseRoughnessMap,Se=ze&&!!m.iridescenceMap,we=ze&&!!m.iridescenceThicknessMap,He=vt&&!!m.sheenColorMap,oe=vt&&!!m.sheenRoughnessMap,le=!!m.specularMap,be=!!m.specularColorMap,tt=!!m.specularIntensityMap,W=rt&&!!m.transmissionMap,ve=rt&&!!m.thicknessMap,Me=!!m.gradientMap,Fe=!!m.alphaMap,xe=m.alphaTest>0,We=!!m.alphaHash,at=!!m.extensions,Ie=li;m.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ie=i.toneMapping);let xt=_e?T.isCompressedCubeTexture?T.image[0].mipmaps:T.mipmaps:null,ot={shaderID:H,shaderType:m.type,shaderName:m.name,vertexShader:Pe,fragmentShader:se,defines:m.defines,customVertexShaderID:N,customFragmentShaderID:Z,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:B,batching:ee,batchingColor:ee&&D._colorsTexture!==null,instancing:Y,instancingColor:Y&&D.instanceColor!==null,instancingMorph:Y&&D.morphTexture!==null,outputColorSpace:O===null?i.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:V,matcap:X,envMap:re,envMapMode:re&&T.mapping,envMapPMREM:_e,envMapMaxLod:_e?xt.length-1:null,envMapSize:_e?xt[0].width:null,aoMap:Le,lightMap:Ue,bumpMap:ue,normalMap:Ae,displacementMap:ke,emissiveMap:De,normalMapObjectSpace:Ae&&m.normalMapType===lh,normalMapTangentSpace:Ae&&m.normalMapType===Ic,packedNormalMap:Ae&&m.normalMapType===Ic&&Xg(m.normalMap.format),metalnessMap:qe,roughnessMap:Qe,anisotropy:je,anisotropyMap:Xe,clearcoat:K,clearcoatMap:z,clearcoatNormalMap:R,clearcoatRoughnessMap:ae,diffuseRoughness:dt,diffuseRoughnessMap:Oe,dispersion:ft,retroreflection:yt,iridescence:ze,iridescenceMap:Se,iridescenceThicknessMap:we,sheen:vt,sheenColorMap:He,sheenRoughnessMap:oe,specularMap:le,specularColorMap:be,specularIntensityMap:tt,transmission:rt,transmissionMap:W,thicknessMap:ve,gradientMap:Me,opaque:m.transparent===!1&&m.blending===Sn&&m.alphaToCoverage===!1,alphaMap:Fe,alphaTest:xe,alphaHash:We,combine:m.combine,mapUv:V&&_(m.map.channel),aoMapUv:Le&&_(m.aoMap.channel),lightMapUv:Ue&&_(m.lightMap.channel),bumpMapUv:ue&&_(m.bumpMap.channel),normalMapUv:Ae&&_(m.normalMap.channel),displacementMapUv:ke&&_(m.displacementMap.channel),emissiveMapUv:De&&_(m.emissiveMap.channel),metalnessMapUv:qe&&_(m.metalnessMap.channel),roughnessMapUv:Qe&&_(m.roughnessMap.channel),anisotropyMapUv:Xe&&_(m.anisotropyMap.channel),clearcoatMapUv:z&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:R&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&_(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Oe&&_(m.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:we&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:He&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:oe&&_(m.sheenRoughnessMap.channel),specularMapUv:le&&_(m.specularMap.channel),specularColorMapUv:be&&_(m.specularColorMap.channel),specularIntensityMapUv:tt&&_(m.specularIntensityMap.channel),transmissionMapUv:W&&_(m.transmissionMap.channel),thicknessMapUv:ve&&_(m.thicknessMap.channel),alphaMapUv:Fe&&_(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ae||je),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(V||Fe),fog:!!F,useFog:m.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&Ae===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:C,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ce,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Ze=>Ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ie,decodeVideoTexture:V&&m.map.isVideoTexture===!0&&qt.getTransfer(m.map.colorSpace)===tn,decodeVideoTextureEmissive:De&&m.emissiveMap.isVideoTexture===!0&&qt.getTransfer(m.emissiveMap.colorSpace)===tn,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Wt,flipSided:m.side===Pn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:at&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&m.extensions.multiDraw===!0||ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ot.vertexUv1s=u.has(1),ot.vertexUv2s=u.has(2),ot.vertexUv3s=u.has(3),u.clear(),ot}function E(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let I in m.defines)S.push(I),S.push(m.defines[I]);return m.isRawShaderMaterial===!1&&(v(S,m),d(S,m)),S.push(m.customProgramCacheKey),S.join()}function v(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function d(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function y(m){let S=o[m.type],I;if(S){let A=ki[S];I=bh.clone(A.uniforms)}else I=m.uniforms;return I}function b(m,S){let I=p.get(S);return I!==void 0?++I.usedTimes:(I=new Wg(i,S,m,s),h.push(I),p.set(S,I)),I}function g(m){if(--m.usedTimes===0){let S=h.indexOf(m);h[S]=h[h.length-1],h.pop(),p.delete(m.cacheKey),m.destroy()}}function x(m){l.remove(m)}function M(){l.dispose()}return{getParameters:f,getProgramCacheKey:E,getUniforms:y,acquireProgram:b,releaseProgram:g,releaseShaderCache:x,programs:h,dispose:M}}function Zg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,u){i.get(a)[l]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function $g(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Hh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(o){let _=0;return o.isInstancedMesh&&(_+=2),o.isSkinnedMesh&&(_+=1),_}function l(o,_,f,E,v,d){let y=i[e];return y===void 0?(y={id:o.id,object:o,geometry:_,material:f,materialVariant:a(o),groupOrder:E,renderOrder:o.renderOrder,z:v,group:d},i[e]=y):(y.id=o.id,y.object=o,y.geometry=_,y.material=f,y.materialVariant=a(o),y.groupOrder=E,y.renderOrder=o.renderOrder,y.z=v,y.group=d),e++,y}function u(o,_,f,E,v,d,y){y.reversedDepth===!0&&(v=-v);let b=l(o,_,f,E,v,d);f.transmission>0?n.push(b):f.transparent===!0?s.push(b):t.push(b)}function h(o,_,f,E,v,d){let y=l(o,_,f,E,v,d);f.transmission>0?n.unshift(y):f.transparent===!0?s.unshift(y):t.unshift(y)}function p(o,_){t.length>1&&t.sort(o||$g),n.length>1&&n.sort(_||Hh),s.length>1&&s.sort(_||Hh)}function c(){for(let o=e,_=i.length;o<_;o++){let f=i[o];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:u,unshift:h,finish:c,sort:p}}function Kg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Vh,i.set(n,[a])):s>=r.length?(a=new Vh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Jg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new fe,color:new Bt};break;case"SpotLight":t={position:new fe,direction:new fe,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new fe,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new fe,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":t={color:new Bt,position:new fe,halfWidth:new fe,halfHeight:new fe};break}return i[e.id]=t,t}}}function Qg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jg=0;function ev(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function tv(i){let e=new Jg,t=Qg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new fe,r=new Tt,a=new Tt;function l(h){let p=0,c=0,o=0,_=0,f=0,E=0,v=0,d=0,y=0,b=0,g=0,x=0,M=0,m=0,S=0,I=0;h.sort(ev);for(let D=0,L=h.length;D<L;D++){let F=h[D],k=F.color,q=F.intensity,U=F.distance,T=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ds?T=F.shadow.map.texture:T=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)p+=k.r*q,c+=k.g*q,o+=k.b*q;else if(F.isSunLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let B=F.shadow,G=t.get(F);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[f]=G,n.sunShadowMap[f]=T;let $=B.getViewportCount();for(let ce=0;ce<$;ce++)n.sunShadowMatrix[E+ce]=B.getMatrix(ce),n.sunShadowCascade[E+ce]=B._cascadeData[ce];E+=$,f++}n.sun[_]=H,_++}else if(F.isDirectionalLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let B=F.shadow,G=t.get(F);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,n.directionalShadow[v]=G,n.directionalShadowMap[v]=T,n.directionalShadowMatrix[v]=F.shadow.matrix,x++}n.directional[v]=H,v++}else if(F.isSpotLight){let H=e.get(F);H.position.setFromMatrixPosition(F.matrixWorld),H.color.copy(k).multiplyScalar(q),H.distance=U,H.coneCos=Math.cos(F.angle),H.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),H.decay=F.decay,n.spot[y]=H;let B=F.shadow;if(F.map&&(n.spotLightMap[S]=F.map,S++,B.updateMatrices(F),F.castShadow&&I++),n.spotLightMatrix[y]=B.matrix,F.castShadow){let G=t.get(F);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=T,m++}y++}else if(F.isRectAreaLight){let H=e.get(F);H.color.copy(k).multiplyScalar(q),H.halfWidth.set(F.width*.5,0,0),H.halfHeight.set(0,F.height*.5,0),n.rectArea[b]=H,b++}else if(F.isPointLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),H.distance=F.distance,H.decay=F.decay,F.castShadow){let B=F.shadow,G=t.get(F);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,G.shadowCameraNear=B.camera.near,G.shadowCameraFar=B.camera.far,n.pointShadow[d]=G,n.pointShadowMap[d]=T,n.pointShadowMatrix[d]=F.shadow.matrix,M++}n.point[d]=H,d++}else if(F.isHemisphereLight){let H=e.get(F);H.skyColor.copy(F.color).multiplyScalar(q),H.groundColor.copy(F.groundColor).multiplyScalar(q),n.hemi[g]=H,g++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=c,n.ambient[2]=o;let A=n.hash;(A.sunLength!==_||A.directionalLength!==v||A.pointLength!==d||A.spotLength!==y||A.rectAreaLength!==b||A.hemiLength!==g||A.numSunShadows!==f||A.numDirectionalShadows!==x||A.numPointShadows!==M||A.numSpotShadows!==m||A.numSpotMaps!==S)&&(n.sun.length=_,n.directional.length=v,n.spot.length=y,n.rectArea.length=b,n.point.length=d,n.hemi.length=g,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.directionalShadowMatrix.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,A.sunLength=_,A.directionalLength=v,A.pointLength=d,A.spotLength=y,A.rectAreaLength=b,A.hemiLength=g,A.numSunShadows=f,A.numDirectionalShadows=x,A.numPointShadows=M,A.numSpotShadows=m,A.numSpotMaps=S,n.version=jg++)}function u(h,p){let c=0,o=0,_=0,f=0,E=0,v=0,d=p.matrixWorldInverse;for(let y=0,b=h.length;y<b;y++){let g=h[y];if(g.isSunLight){let x=n.sun[c];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(d),c++}else if(g.isDirectionalLight){let x=n.directional[o];x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(d),o++}else if(g.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(d),x.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(d),f++}else if(g.isRectAreaLight){let x=n.rectArea[E];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(d),a.identity(),r.copy(g.matrixWorld),r.premultiply(d),a.extractRotation(r),x.halfWidth.set(g.width*.5,0,0),x.halfHeight.set(0,g.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),E++}else if(g.isPointLight){let x=n.point[_];x.position.setFromMatrixPosition(g.matrixWorld),x.position.applyMatrix4(d),_++}else if(g.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(g.matrixWorld),x.direction.transformDirection(d),v++}}}return{setup:l,setupView:u,state:n}}function Gh(i){let e=new tv(i),t=[],n=[],s=[];function r(c){p.camera=c,t.length=0,n.length=0,s.length=0}function a(c){c.isLightProbeGrid?s.push(c):t.push(c)}function l(c){n.push(c)}function u(){e.setup(t),s.sort((c,o)=>c.priority-o.priority||c.id-o.id)}function h(c){e.setupView(t,c)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:u,setupLightsView:h,pushLight:a,pushShadow:l}}function nv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new Gh(i),e.set(s,[l])):r>=a.length?(l=new Gh(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sv=`uniform sampler2D shadow_pass;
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
}`,rv=[new fe(1,0,0),new fe(-1,0,0),new fe(0,1,0),new fe(0,-1,0),new fe(0,0,1),new fe(0,0,-1)],av=[new fe(0,-1,0),new fe(0,-1,0),new fe(0,0,1),new fe(0,0,-1),new fe(0,-1,0),new fe(0,-1,0)],Wh=new Tt,ua=new fe,Vc=new fe;function ov(i,e,t){let n=new Zi,s=new kt,r=new kt,a=new on,l=new uo,u=new ho,h={},p=t.maxTextureSize,c={[Ui]:Pn,[Pn]:Ui,[Wt]:Wt},o=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:iv,fragmentShader:sv}),_=o.clone();_.defines.HORIZONTAL_PASS=1;let f=new Yt;f.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new ht(f,o),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let d=this.type;this.render=function(M,m,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||M.length===0)return;this.type===Hu&&(Dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let I=i.getRenderTarget(),A=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Cs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=d!==this.type;F&&m.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(q=>q.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,q=M.length;k<q;k++){let U=M[k],T=U.shadow;if(T===void 0){Dt("WebGLShadowMap:",U,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);let H=T.getFrameExtents();s.multiply(H),r.copy(T.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/H.x),s.x=r.x*H.x,T.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/H.y),s.y=r.y*H.y,T.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(T.camera._reversedDepth=B,T.map===null||F===!0){if(T.map!==null&&(T.map.depthTexture!==null&&(T.map.depthTexture.dispose(),T.map.depthTexture=null),T.map.dispose()),this.type===hr){if(U.isPointLight){Dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}T.map=new Fn(s.x,s.y,{format:ds,type:jn,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),T.map.texture.name=U.name+".shadowMap",T.map.depthTexture=new xi(s.x,s.y,ci),T.map.depthTexture.name=U.name+".shadowMapDepth",T.map.depthTexture.format=Ii,T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=gn,T.map.depthTexture.magFilter=gn}else U.isPointLight?(T.map=new Ns(s.x),T.map.depthTexture=new Gr(s.x,Qn)):(T.map=new Fn(s.x,s.y),T.map.depthTexture=new xi(s.x,s.y,Qn)),T.map.depthTexture.name=U.name+".shadowMap",T.map.depthTexture.format=Ii,this.type===Jr?(T.map.depthTexture.compareFunction=B?Lc:la,T.map.depthTexture.minFilter=Nn,T.map.depthTexture.magFilter=Nn):(T.map.depthTexture.compareFunction=null,T.map.depthTexture.minFilter=gn,T.map.depthTexture.magFilter=gn);T.camera.updateProjectionMatrix()}T.map.isWebGLCubeRenderTarget!==!0&&(T.map.width!==s.x||T.map.height!==s.y)&&T.map.setSize(s.x,s.y);let G=T.map.isWebGLCubeRenderTarget?6:T.getViewportCount();U.isPointLight!==!0&&T.updateMatrices(U,S);let $=(T.camera.layers.mask&4294967294)!==0?T.camera.layers:S.layers;for(let ce=0;ce<G;ce++){let Pe=T.getCamera(ce);if(U.isPointLight){let se=T.camera,N=T.matrix,Z=U.distance||se.far;Z!==se.far&&(se.far=Z,se.updateProjectionMatrix()),ua.setFromMatrixPosition(U.matrixWorld),se.position.copy(ua),Vc.copy(se.position),Vc.add(rv[ce]),se.up.copy(av[ce]),se.lookAt(Vc),se.updateMatrixWorld(),N.makeTranslation(-ua.x,-ua.y,-ua.z),Wh.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),T._frustum.setFromProjectionMatrix(Wh,se.coordinateSystem,se.reversedDepth)}if(T.map.isWebGLCubeRenderTarget)i.setRenderTarget(T.map,ce),i.clear();else{ce===0&&(i.setRenderTarget(T.map),i.clear());let se=T.getViewport(ce);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),L.viewport(a)}n=T.getFrustum(ce),g(m,S,Pe,U,$,this.type)}T.isPointLightShadow!==!0&&this.type===hr&&y(T,S),T.needsUpdate=!1}d=this.type,v.needsUpdate=!1,i.setRenderTarget(I,A,D)};function y(M,m){let S=e.update(E);o.defines.VSM_SAMPLES!==M.blurSamples&&(o.defines.VSM_SAMPLES=M.blurSamples,_.defines.VSM_SAMPLES=M.blurSamples,o.needsUpdate=!0,_.needsUpdate=!0),M.mapPass===null?M.mapPass=new Fn(s.x,s.y,{format:ds,type:jn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),o.uniforms.shadow_pass.value=M.map.depthTexture,o.uniforms.resolution.value.set(M.map.width,M.map.height),o.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(m,null,S,o,E,null),_.uniforms.shadow_pass.value=M.mapPass.texture,_.uniforms.resolution.value.set(M.map.width,M.map.height),_.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(m,null,S,_,E,null)}function b(M,m,S,I){let A=null,D=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)A=D;else if(A=S.isPointLight===!0?u:l,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let L=A.uuid,F=m.uuid,k=h[L];k===void 0&&(k={},h[L]=k);let q=k[F];q===void 0&&(q=A.clone(),k[F]=q,m.addEventListener("dispose",x)),A=q}if(A.visible=m.visible,A.wireframe=m.wireframe,I===hr?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:c[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=i.properties.get(A);L.light=S}return A}function g(M,m,S,I,A,D){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===hr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let k=e.update(M),q=M.material;if(Array.isArray(q)){let U=k.groups;for(let T=0,H=U.length;T<H;T++){let B=U[T],G=q[B.materialIndex];if(G&&G.visible){let $=b(M,G,I,D);M.onBeforeShadow(i,M,m,S,k,$,B),i.renderBufferDirect(S,null,k,$,M,B),M.onAfterShadow(i,M,m,S,k,$,B)}}}else if(q.visible){let U=b(M,q,I,D);M.onBeforeShadow(i,M,m,S,k,U,null),i.renderBufferDirect(S,null,k,U,M,null),M.onAfterShadow(i,M,m,S,k,U,null)}}let F=M.children;for(let k=0,q=F.length;k<q;k++)g(F[k],m,S,I,A,D)}function x(M){M.target.removeEventListener("dispose",x);for(let S in h){let I=h[S],A=M.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function lv(i,e){function t(){let W=!1,ve=new on,Me=null,Fe=new on(0,0,0,0);return{setMask:function(xe){Me!==xe&&!W&&(i.colorMask(xe,xe,xe,xe),Me=xe)},setLocked:function(xe){W=xe},setClear:function(xe,We,at,Ie,xt){xt===!0&&(xe*=Ie,We*=Ie,at*=Ie),ve.set(xe,We,at,Ie),Fe.equals(ve)===!1&&(i.clearColor(xe,We,at,Ie),Fe.copy(ve))},reset:function(){W=!1,Me=null,Fe.set(-1,0,0,0)}}}function n(){let W=!1,ve=!1,Me=null,Fe=null,xe=null;return{setReversed:function(We){if(ve!==We){let at=e.get("EXT_clip_control");We?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),ve=We;let Ie=xe;xe=null,this.setClear(Ie)}},getReversed:function(){return ve},setTest:function(We){We?C(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(We){Me!==We&&!W&&(i.depthMask(We),Me=We)},setFunc:function(We){if(ve&&(We=yh[We]),Fe!==We){switch(We){case Ya:i.depthFunc(i.NEVER);break;case Za:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case Qa:i.depthFunc(i.GREATER);break;case ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=We}},setLocked:function(We){W=We},setClear:function(We){xe!==We&&(xe=We,ve&&(We=1-We),i.clearDepth(We))},reset:function(){W=!1,Me=null,Fe=null,xe=null,ve=!1}}}function s(){let W=!1,ve=null,Me=null,Fe=null,xe=null,We=null,at=null,Ie=null,xt=null;return{setTest:function(ot){W||(ot?C(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(ot){ve!==ot&&!W&&(i.stencilMask(ot),ve=ot)},setFunc:function(ot,Ze,Rt){(Me!==ot||Fe!==Ze||xe!==Rt)&&(i.stencilFunc(ot,Ze,Rt),Me=ot,Fe=Ze,xe=Rt)},setOp:function(ot,Ze,Rt){(We!==ot||at!==Ze||Ie!==Rt)&&(i.stencilOp(ot,Ze,Rt),We=ot,at=Ze,Ie=Rt)},setLocked:function(ot){W=ot},setClear:function(ot){xt!==ot&&(i.clearStencil(ot),xt=ot)},reset:function(){W=!1,ve=null,Me=null,Fe=null,xe=null,We=null,at=null,Ie=null,xt=null}}}let r=new t,a=new n,l=new s,u={},h=new WeakMap,p={},c={},o={},_=new WeakMap,f=[],E=null,v=!1,d=null,y=null,b=null,g=null,x=null,M=null,m=null,S=new Bt(0,0,0),I=0,A=!1,D=null,L=null,F=null,k=null,q=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,H=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),T=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),T=H>=2);let G=null,$={},ce=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),se=new on().fromArray(ce),N=new on().fromArray(Pe);function Z(W,ve,Me,Fe){let xe=new Uint8Array(4),We=i.createTexture();i.bindTexture(W,We),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let at=0;at<Me;at++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(ve+at,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return We}let O={};O[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),C(i.DEPTH_TEST),a.setFunc(sr),Ae(!1),ke(uc),C(i.CULL_FACE),Ue(Cs);function C(W){p[W]!==!0&&(i.enable(W),p[W]=!0)}function Y(W){p[W]!==!1&&(i.disable(W),p[W]=!1)}function ee(W,ve){return W===i.FRAMEBUFFER?o[i.DRAW_FRAMEBUFFER]===ve&&o[i.READ_FRAMEBUFFER]===ve?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ve),o[i.DRAW_FRAMEBUFFER]=ve,o[i.READ_FRAMEBUFFER]=ve,!0):o[W]===ve?!1:(i.bindFramebuffer(W,ve),o[W]=ve,!0)}function V(W){return W===i.FRAMEBUFFER&&(W=i.DRAW_FRAMEBUFFER),o[W]||null}function X(W,ve){let Me=f,Fe=!1;if(W){Me=_.get(ve),Me===void 0&&(Me=[],_.set(ve,Me));let xe=W.textures;if(Me.length!==xe.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let We=0,at=xe.length;We<at;We++)Me[We]=i.COLOR_ATTACHMENT0+We;Me.length=xe.length,Fe=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Me)}function re(W){return E!==W?(i.useProgram(W),E=W,!0):!1}let _e={[Ps]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Gu]:i.FUNC_REVERSE_SUBTRACT};_e[Wu]=i.MIN,_e[qu]=i.MAX;let Le={[Xu]:i.ZERO,[Qr]:i.ONE,[Yu]:i.SRC_COLOR,[pc]:i.SRC_ALPHA,[ju]:i.SRC_ALPHA_SATURATE,[Ju]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[dr]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[eh]:i.CONSTANT_COLOR,[th]:i.ONE_MINUS_CONSTANT_COLOR,[nh]:i.CONSTANT_ALPHA,[ih]:i.ONE_MINUS_CONSTANT_ALPHA};function Ue(W,ve,Me,Fe,xe,We,at,Ie,xt,ot){if(W===Cs){v===!0&&(Y(i.BLEND),v=!1);return}if(v===!1&&(C(i.BLEND),v=!0),W!==In){if(W!==d||ot!==A){if((y!==Ps||x!==Ps)&&(i.blendEquation(i.FUNC_ADD),y=Ps,x=Ps),ot)switch(W){case Sn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFunc(i.ONE,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Pt("WebGLState: Invalid blending: ",W);break}else switch(W){case Sn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dc:Pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fc:Pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pt("WebGLState: Invalid blending: ",W);break}b=null,g=null,M=null,m=null,S.set(0,0,0),I=0,d=W,A=ot}return}xe=xe||ve,We=We||Me,at=at||Fe,(ve!==y||xe!==x)&&(i.blendEquationSeparate(_e[ve],_e[xe]),y=ve,x=xe),(Me!==b||Fe!==g||We!==M||at!==m)&&(i.blendFuncSeparate(Le[Me],Le[Fe],Le[We],Le[at]),b=Me,g=Fe,M=We,m=at),(Ie.equals(S)===!1||xt!==I)&&(i.blendColor(Ie.r,Ie.g,Ie.b,xt),S.copy(Ie),I=xt),d=W,A=!1}function ue(W,ve){W.side===Wt?Y(i.CULL_FACE):C(i.CULL_FACE);let Me=W.side===Pn;ve&&(Me=!Me),Ae(Me),W.blending===Sn&&W.transparent===!1?Ue(Cs):Ue(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let Fe=W.stencilWrite;l.setTest(Fe),Fe&&(l.setMask(W.stencilWriteMask),l.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),l.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),qe(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?C(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(W){D!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),D=W)}function ke(W){W!==Bu?(C(i.CULL_FACE),W!==L&&(W===uc?i.cullFace(i.BACK):W===zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),L=W}function De(W){W!==F&&(T&&i.lineWidth(W),F=W)}function qe(W,ve,Me){W?(C(i.POLYGON_OFFSET_FILL),(k!==ve||q!==Me)&&(k=ve,q=Me,a.getReversed()&&(ve=-ve,Me=-Me),i.polygonOffset(ve,Me))):Y(i.POLYGON_OFFSET_FILL)}function Qe(W){W?C(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function je(W){W===void 0&&(W=i.TEXTURE0+U-1),G!==W&&(i.activeTexture(W),G=W)}function K(W,ve,Me){Me===void 0&&(G===null?Me=i.TEXTURE0+U-1:Me=G);let Fe=$[Me];Fe===void 0&&(Fe={type:void 0,texture:void 0},$[Me]=Fe),(Fe.type!==W||Fe.texture!==ve)&&(G!==Me&&(i.activeTexture(Me),G=Me),i.bindTexture(W,ve||O[W]),Fe.type=W,Fe.texture=ve)}function dt(){let W=$[G];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ft(){try{i.compressedTexImage2D(...arguments)}catch(W){Pt("WebGLState:",W)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(W){Pt("WebGLState:",W)}}function ze(){try{i.texSubImage2D(...arguments)}catch(W){Pt("WebGLState:",W)}}function vt(){try{i.texSubImage3D(...arguments)}catch(W){Pt("WebGLState:",W)}}function rt(){try{i.compressedTexSubImage2D(...arguments)}catch(W){Pt("WebGLState:",W)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(W){Pt("WebGLState:",W)}}function z(){try{i.texStorage2D(...arguments)}catch(W){Pt("WebGLState:",W)}}function R(){try{i.texStorage3D(...arguments)}catch(W){Pt("WebGLState:",W)}}function ae(){try{i.texImage2D(...arguments)}catch(W){Pt("WebGLState:",W)}}function Oe(){try{i.texImage3D(...arguments)}catch(W){Pt("WebGLState:",W)}}function Se(W){return c[W]!==void 0?c[W]:i.getParameter(W)}function we(W,ve){c[W]!==ve&&(i.pixelStorei(W,ve),c[W]=ve)}function He(W){se.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),se.copy(W))}function oe(W){N.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),N.copy(W))}function le(W,ve){let Me=h.get(ve);Me===void 0&&(Me=new WeakMap,h.set(ve,Me));let Fe=Me.get(W);Fe===void 0&&(Fe=i.getUniformBlockIndex(ve,W.name),i.uniformBlockBinding(ve,Fe,Fe),Me.set(W,Fe))}function be(W,ve,Me){let xe=h.get(ve).get(W);u[xe]!==Me&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,Me),u[xe]=Me)}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},c={},G=null,$={},o={},u={},_=new WeakMap,f=[],E=null,v=!1,d=null,y=null,b=null,g=null,x=null,M=null,m=null,S=new Bt(0,0,0),I=0,A=!1,D=null,L=null,F=null,k=null,q=null,se.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:C,disable:Y,bindFramebuffer:ee,getBoundFramebuffer:V,drawBuffers:X,useProgram:re,setBlending:Ue,setMaterial:ue,setFlipSided:Ae,setCullFace:ke,setLineWidth:De,setPolygonOffset:qe,setScissorTest:Qe,activeTexture:je,bindTexture:K,unbindTexture:dt,compressedTexImage2D:ft,compressedTexImage3D:yt,texImage2D:ae,texImage3D:Oe,pixelStorei:we,getParameter:Se,updateUBOMapping:le,uniformBlockBinding:be,texStorage2D:z,texStorage3D:R,texSubImage2D:ze,texSubImage3D:vt,compressedTexSubImage2D:rt,compressedTexSubImage3D:Xe,scissor:He,viewport:oe,reset:tt}}function cv(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new kt,p=new WeakMap,c=new Set,o,_=new WeakMap,f=new Set,E=new FinalizationRegistry(z=>f.delete(z)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(z,R){return v?new OffscreenCanvas(z,R):Fr("canvas")}function y(z,R,ae){let Oe=1,Se=Xe(z);if((Se.width>ae||Se.height>ae)&&(Oe=ae/Math.max(Se.width,Se.height)),Oe<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let we=Math.floor(Oe*Se.width),He=Math.floor(Oe*Se.height);o===void 0&&(o=d(we,He));let oe=R?d(we,He):o;return oe.width=we,oe.height=He,oe.getContext("2d").drawImage(z,0,0,we,He),Dt("WebGLRenderer: Texture has been resized from ("+Se.width+"x"+Se.height+") to ("+we+"x"+He+")."),oe}else return"data"in z&&Dt("WebGLRenderer: Image in DataTexture is too big ("+Se.width+"x"+Se.height+")."),z;return z}function b(z){return z.type===ci&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:z.generateMipmaps}function g(z){i.generateMipmap(z)}function x(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(z,R,ae,Oe,Se,we=!1){if(z!==null){if(i[z]!==void 0)return i[z];Dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let He;Oe&&(He=e.get("EXT_texture_norm16"),He||Dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=R;if(R===i.RED&&(ae===i.FLOAT&&(oe=i.R32F),ae===i.HALF_FLOAT&&(oe=i.R16F),ae===i.UNSIGNED_BYTE&&(oe=i.R8),ae===i.UNSIGNED_SHORT&&He&&(oe=He.R16_EXT),ae===i.SHORT&&He&&(oe=He.R16_SNORM_EXT)),R===i.RED_INTEGER&&(ae===i.UNSIGNED_BYTE&&(oe=i.R8UI),ae===i.UNSIGNED_SHORT&&(oe=i.R16UI),ae===i.UNSIGNED_INT&&(oe=i.R32UI),ae===i.BYTE&&(oe=i.R8I),ae===i.SHORT&&(oe=i.R16I),ae===i.INT&&(oe=i.R32I)),R===i.RG&&(ae===i.FLOAT&&(oe=i.RG32F),ae===i.HALF_FLOAT&&(oe=i.RG16F),ae===i.UNSIGNED_BYTE&&(oe=i.RG8),ae===i.UNSIGNED_SHORT&&He&&(oe=He.RG16_EXT),ae===i.SHORT&&He&&(oe=He.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(ae===i.UNSIGNED_BYTE&&(oe=i.RG8UI),ae===i.UNSIGNED_SHORT&&(oe=i.RG16UI),ae===i.UNSIGNED_INT&&(oe=i.RG32UI),ae===i.BYTE&&(oe=i.RG8I),ae===i.SHORT&&(oe=i.RG16I),ae===i.INT&&(oe=i.RG32I)),R===i.RGB_INTEGER&&(ae===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),ae===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),ae===i.UNSIGNED_INT&&(oe=i.RGB32UI),ae===i.BYTE&&(oe=i.RGB8I),ae===i.SHORT&&(oe=i.RGB16I),ae===i.INT&&(oe=i.RGB32I)),R===i.RGBA_INTEGER&&(ae===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),ae===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),ae===i.UNSIGNED_INT&&(oe=i.RGBA32UI),ae===i.BYTE&&(oe=i.RGBA8I),ae===i.SHORT&&(oe=i.RGBA16I),ae===i.INT&&(oe=i.RGBA32I)),R===i.RGB&&(ae===i.UNSIGNED_SHORT&&He&&(oe=He.RGB16_EXT),ae===i.SHORT&&He&&(oe=He.RGB16_SNORM_EXT),ae===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),ae===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),R===i.RGBA){let le=we?Nr:qt.getTransfer(Se);ae===i.FLOAT&&(oe=i.RGBA32F),ae===i.HALF_FLOAT&&(oe=i.RGBA16F),ae===i.UNSIGNED_BYTE&&(oe=le===tn?i.SRGB8_ALPHA8:i.RGBA8),ae===i.UNSIGNED_SHORT&&He&&(oe=He.RGBA16_EXT),ae===i.SHORT&&He&&(oe=He.RGBA16_SNORM_EXT),ae===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),ae===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function m(z,R){let ae;return z?R===null||R===Qn||R===Ls?ae=i.DEPTH24_STENCIL8:R===ci?ae=i.DEPTH32F_STENCIL8:R===fr&&(ae=i.DEPTH24_STENCIL8,Dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Qn||R===Ls?ae=i.DEPTH_COMPONENT24:R===ci?ae=i.DEPTH_COMPONENT32F:R===fr&&(ae=i.DEPTH_COMPONENT16),ae}function S(z,R){return b(z)===!0||z.isFramebufferTexture&&z.minFilter!==gn&&z.minFilter!==Nn?Math.log2(Math.max(R.width,R.height))+1:z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?R.mipmaps.length:1}function I(z){let R=new WeakRef(z);n.get(z).__ref=R,f.add(R),E.register(z,R,R)}function A(z){let R=n.get(z).__ref;R!==void 0&&(f.delete(R),E.unregister(R))}function D(z){F(z.target)}function L(z){k(z.target)}function F(z){z.removeEventListener("dispose",D),A(z),U(z),z.isVideoTexture&&p.delete(z),z.isHTMLTexture&&c.delete(z)}function k(z){z.removeEventListener("dispose",L),A(z),H(z)}function q(){for(let z of f){let R=z.deref();R!==void 0&&(R.isRenderTarget===!0?k(R):F(R))}f.clear(),c.clear()}function U(z){let R=n.get(z);if(R.__webglInit===void 0)return;let ae=z.source,Oe=_.get(ae);if(Oe){let Se=Oe[R.__cacheKey];Se.usedTimes--,Se.usedTimes===0&&T(z),Object.keys(Oe).length===0&&_.delete(ae)}n.remove(z)}function T(z){let R=n.get(z);i.deleteTexture(R.__webglTexture);let ae=z.source,Oe=_.get(ae);delete Oe[R.__cacheKey],a.memory.textures--}function H(z){let R=n.get(z);R.__depthDisposeCallback&&R.__depthDisposeCallback();let ae=z.depthTexture;if(ae&&ae.renderTarget===z&&F(ae),z.isWebGLCubeRenderTarget)for(let Se=0;Se<6;Se++){if(Array.isArray(R.__webglFramebuffer[Se]))for(let we=0;we<R.__webglFramebuffer[Se].length;we++)i.deleteFramebuffer(R.__webglFramebuffer[Se][we]);else i.deleteFramebuffer(R.__webglFramebuffer[Se]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[Se])}else{if(Array.isArray(R.__webglFramebuffer))for(let Se=0;Se<R.__webglFramebuffer.length;Se++)i.deleteFramebuffer(R.__webglFramebuffer[Se]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Se=0;Se<R.__webglColorRenderbuffer.length;Se++)R.__webglColorRenderbuffer[Se]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[Se]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Oe=z.textures;for(let Se=0,we=Oe.length;Se<we;Se++){let He=n.get(Oe[Se]);He.__webglTexture&&(i.deleteTexture(He.__webglTexture),a.memory.textures--),n.remove(Oe[Se])}n.remove(z)}let B=0;function G(){B=0}function $(){return B}function ce(z){B=z}function Pe(){let z=B;return z>=s.maxTextures&&Dt("WebGLTextures: Trying to use "+(z+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,z}function se(z){let R=[];return R.push(z.wrapS),R.push(z.wrapT),R.push(z.wrapR||0),R.push(z.magFilter),R.push(z.minFilter),R.push(z.anisotropy),R.push(z.internalFormat),R.push(z.format),R.push(z.type),R.push(z.generateMipmaps),R.push(z.mipmapsAutoUpdate),R.push(z.premultiplyAlpha),R.push(z.flipY),R.push(z.unpackAlignment),R.push(z.colorSpace),R.join()}function N(z,R){let ae=n.get(z);if(z.isVideoTexture&&vt(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ae.__version!==z.version){let Oe=z.image;if(Oe===null)Dt("WebGLRenderer: Texture marked for update but no image data found.");else if(Oe.complete===!1)Dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(ae,z,R);return}}else z.isExternalTexture&&(ae.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture,i.TEXTURE0+R)}function Z(z,R){let ae=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ae.__version!==z.version){Ue(ae,z,R);return}else z.isExternalTexture&&(ae.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ae.__webglTexture,i.TEXTURE0+R)}function O(z,R){let ae=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ae.__version!==z.version){Ue(ae,z,R);return}t.bindTexture(i.TEXTURE_3D,ae.__webglTexture,i.TEXTURE0+R)}function C(z,R){let ae=n.get(z);if(z.version>0&&ae.__version!==z.version){ue(ae,z,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture,i.TEXTURE0+R)}let Y={[rr]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[eo]:i.MIRRORED_REPEAT},ee={[gn]:i.NEAREST,[wo]:i.NEAREST_MIPMAP_NEAREST,[wc]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[ah]:i.LINEAR_MIPMAP_NEAREST,[Is]:i.LINEAR_MIPMAP_LINEAR},V={[uh]:i.NEVER,[Dc]:i.ALWAYS,[hh]:i.LESS,[la]:i.LEQUAL,[dh]:i.EQUAL,[Lc]:i.GEQUAL,[fh]:i.GREATER,[ph]:i.NOTEQUAL};function X(z,R){let ae=R.magFilter,Oe=R.minFilter;if(R.type===ci&&R.format!==Ii&&R.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((ae!==gn||Oe!==gn&&Oe!==wo)&&Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ae=gn,Oe=Oe!==gn&&Oe!==Nn&&R.mipmaps.length>0?wo:gn),i.texParameteri(z,i.TEXTURE_WRAP_S,Y[R.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,Y[R.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,Y[R.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,ee[ae]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,ee[Oe]),R.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,V[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===gn||R.minFilter!==wc&&R.minFilter!==Is||R.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Se=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,Se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function re(z,R){let ae=!1;z.__webglInit===void 0&&(z.__webglInit=!0,R.addEventListener("dispose",D),I(R));let Oe=R.source,Se=_.get(Oe);Se===void 0&&(Se={},_.set(Oe,Se));let we=se(R);if(we!==z.__cacheKey){Se[we]===void 0&&(Se[we]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ae=!0),Se[we].usedTimes++;let He=Se[z.__cacheKey];He!==void 0&&(Se[z.__cacheKey].usedTimes--,He.usedTimes===0&&T(R)),z.__cacheKey=we,z.__webglTexture=Se[we].texture}return ae}function _e(z,R,ae){return Math.floor(Math.floor(z/ae)/R)}function Le(z,R,ae,Oe){let we=z.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,ae,Oe,R.data);else{we.sort((tt,W)=>tt.start-W.start);let He=0;for(let tt=1;tt<we.length;tt++){let W=we[He],ve=we[tt],Me=W.start+W.count,Fe=_e(ve.start,R.width,4),xe=_e(W.start,R.width,4);ve.start<=Me+1&&Fe===xe&&_e(ve.start+ve.count-1,R.width,4)===Fe?W.count=Math.max(W.count,ve.start+ve.count-W.start):(++He,we[He]=ve)}we.length=He+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let tt=0,W=we.length;tt<W;tt++){let ve=we[tt],Me=Math.floor(ve.start/4),Fe=Math.ceil(ve.count/4),xe=Me%R.width,We=Math.floor(Me/R.width),at=Fe,Ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,xe,We,at,Ie,ae,Oe,R.data)}z.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function Ue(z,R,ae){let Oe=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Oe=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Oe=i.TEXTURE_3D);let Se=re(z,R),we=R.source;t.bindTexture(Oe,z.__webglTexture,i.TEXTURE0+ae);let He=n.get(we);if(we.version!==He.__version||Se===!0){if(t.activeTexture(i.TEXTURE0+ae),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Ie=qt.getPrimaries(qt.workingColorSpace),xt=R.colorSpace===Ki?null:qt.getPrimaries(R.colorSpace),ot=R.colorSpace===Ki||Ie===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let le=y(R.image,!1,s.maxTextureSize);le=rt(R,le);let be=r.convert(R.format,R.colorSpace),tt=r.convert(R.type),W=M(R.internalFormat,be,tt,R.normalized,R.colorSpace,R.isVideoTexture);X(Oe,R);let ve,Me=R.mipmaps,Fe=R.isVideoTexture!==!0,xe=He.__version===void 0||Se===!0,We=we.dataReady,at=S(R,le);if(R.isDepthTexture)W=m(R.format===Fi,R.type),xe&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,W,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,W,le.width,le.height,0,be,tt,null));else if(R.isDataTexture)if(Me.length>0){Fe&&xe&&t.texStorage2D(i.TEXTURE_2D,at,W,Me[0].width,Me[0].height);for(let Ie=0,xt=Me.length;Ie<xt;Ie++)ve=Me[Ie],Fe?We&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,ve.width,ve.height,be,tt,ve.data):t.texImage2D(i.TEXTURE_2D,Ie,W,ve.width,ve.height,0,be,tt,ve.data);R.generateMipmaps=!1}else Fe?(xe&&t.texStorage2D(i.TEXTURE_2D,at,W,le.width,le.height),We&&Le(R,le,be,tt)):t.texImage2D(i.TEXTURE_2D,0,W,le.width,le.height,0,be,tt,le.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Fe&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,W,Me[0].width,Me[0].height,le.depth);for(let Ie=0,xt=Me.length;Ie<xt;Ie++)if(ve=Me[Ie],R.format!==yi)if(be!==null)if(Fe){if(We)if(R.layerUpdates.size>0){let ot=zc(ve.width,ve.height,R.format,R.type);for(let Ze of R.layerUpdates){let Rt=ve.data.subarray(Ze*ot/ve.data.BYTES_PER_ELEMENT,(Ze+1)*ot/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,Ze,ve.width,ve.height,1,be,Rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,ve.width,ve.height,le.depth,be,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ie,W,ve.width,ve.height,le.depth,0,ve.data,0,0);else Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ie,0,0,0,ve.width,ve.height,le.depth,be,tt,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ie,W,ve.width,ve.height,le.depth,0,be,tt,ve.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Fe&&xe&&t.texStorage2D(i.TEXTURE_2D,at,W,Me[0].width,Me[0].height);for(let Ie=0,xt=Me.length;Ie<xt;Ie++)ve=Me[Ie],R.format!==yi?be!==null?Fe?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ie,0,0,ve.width,ve.height,be,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,Ie,W,ve.width,ve.height,0,ve.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?We&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,ve.width,ve.height,be,tt,ve.data):t.texImage2D(i.TEXTURE_2D,Ie,W,ve.width,ve.height,0,be,tt,ve.data)}else if(R.isDataArrayTexture)if(Fe){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,W,le.width,le.height,le.depth),We)if(R.layerUpdates.size>0){let Ie=zc(le.width,le.height,R.format,R.type);for(let xt of R.layerUpdates){let ot=le.data.subarray(xt*Ie/le.data.BYTES_PER_ELEMENT,(xt+1)*Ie/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xt,le.width,le.height,1,be,tt,ot)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,be,tt,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,W,le.width,le.height,le.depth,0,be,tt,le.data);else if(R.isData3DTexture)Fe?(xe&&t.texStorage3D(i.TEXTURE_3D,at,W,le.width,le.height,le.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,be,tt,le.data)):t.texImage3D(i.TEXTURE_3D,0,W,le.width,le.height,le.depth,0,be,tt,le.data);else if(R.isFramebufferTexture){if(xe)if(Fe)t.texStorage2D(i.TEXTURE_2D,at,W,le.width,le.height);else{let Ie=le.width,xt=le.height;for(let ot=0;ot<at;ot++)t.texImage2D(i.TEXTURE_2D,ot,W,Ie,xt,0,be,tt,null),Ie>>=1,xt>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ie=i.canvas;if(Ie.getAttribute("content")!=="drawable"&&Ie.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==Ie){Ie.appendChild(le),c.add(R),Ie.onpaint=Rt=>{let $t=Rt.changedElements;for(let kn of c)$t.includes(kn.image)&&(kn.needsUpdate=!0)},Ie.requestPaint();return}let xt;try{xt=Ie.getElementImageDefaultSize(le)}catch(Rt){if(Rt.name!=="InvalidStateError")throw Rt;Ie.requestPaint();return}let ot=Math.ceil(xt.width),Ze=Math.ceil(xt.height);if(ot===0||Ze===0)return;(xe||z.__width!==ot||z.__height!==Ze)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ot,Ze,0,i.RGBA,i.UNSIGNED_BYTE,null),z.__width=ot,z.__height=Ze),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,le,{width:ot,height:Ze}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Fe&&xe){let Ie=Xe(Me[0]);t.texStorage2D(i.TEXTURE_2D,at,W,Ie.width,Ie.height)}for(let Ie=0,xt=Me.length;Ie<xt;Ie++)ve=Me[Ie],Fe?We&&t.texSubImage2D(i.TEXTURE_2D,Ie,0,0,be,tt,ve):t.texImage2D(i.TEXTURE_2D,Ie,W,be,tt,ve);R.generateMipmaps=!1}else if(Fe){if(xe){let Ie=Xe(le);t.texStorage2D(i.TEXTURE_2D,at,W,Ie.width,Ie.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,tt,le)}else t.texImage2D(i.TEXTURE_2D,0,W,be,tt,le);b(R)&&R.mipmapsAutoUpdate===!0&&g(Oe),He.__version=we.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function ue(z,R,ae){if(R.image.length!==6)return;let Oe=re(z,R),Se=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+ae);let we=n.get(Se);if(Se.version!==we.__version||Oe===!0){t.activeTexture(i.TEXTURE0+ae);let He=qt.getPrimaries(qt.workingColorSpace),oe=R.colorSpace===Ki?null:qt.getPrimaries(R.colorSpace),le=R.colorSpace===Ki||He===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let be=R.isCompressedTexture||R.image[0].isCompressedTexture,tt=R.image[0]&&R.image[0].isDataTexture,W=[];for(let Ze=0;Ze<6;Ze++)!be&&!tt?W[Ze]=y(R.image[Ze],!0,s.maxCubemapSize):W[Ze]=tt?R.image[Ze].image:R.image[Ze],W[Ze]=rt(R,W[Ze]);let ve=W[0],Me=r.convert(R.format,R.colorSpace),Fe=r.convert(R.type),xe=M(R.internalFormat,Me,Fe,R.normalized,R.colorSpace),We=R.isVideoTexture!==!0,at=we.__version===void 0||Oe===!0,Ie=Se.dataReady,xt=S(R,ve);X(i.TEXTURE_CUBE_MAP,R);let ot;if(R.isDepthTexture){if(xe=m(R.format===Fi,R.type),at)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,ve.width,ve.height);else for(let Ze=0;Ze<6;Ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,xe,ve.width,ve.height,0,Me,Fe,null)}else if(be){We&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,xe,ve.width,ve.height);for(let Ze=0;Ze<6;Ze++){ot=W[Ze].mipmaps;for(let Rt=0;Rt<ot.length;Rt++){let $t=ot[Rt];R.format!==yi?Me!==null?We?Ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Rt,0,0,$t.width,$t.height,Me,$t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Rt,xe,$t.width,$t.height,0,$t.data):Dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Rt,0,0,$t.width,$t.height,Me,Fe,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Rt,xe,$t.width,$t.height,0,Me,Fe,$t.data)}}}else{if(ot=R.mipmaps,We&&at){ot.length>0&&xt++;let Ze=Xe(W[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,xe,Ze.width,Ze.height)}for(let Ze=0;Ze<6;Ze++)if(tt){We?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,0,0,W[Ze].width,W[Ze].height,Me,Fe,W[Ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,xe,W[Ze].width,W[Ze].height,0,Me,Fe,W[Ze].data);for(let Rt=0;Rt<ot.length;Rt++){let kn=ot[Rt].image[Ze].image;We?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Rt+1,0,0,kn.width,kn.height,Me,Fe,kn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Rt+1,xe,kn.width,kn.height,0,Me,Fe,kn.data)}}else{We?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,0,0,Me,Fe,W[Ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,xe,Me,Fe,W[Ze]);for(let Rt=0;Rt<ot.length;Rt++){let $t=ot[Rt];We?Ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Rt+1,0,0,Me,Fe,$t.image[Ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,Rt+1,xe,Me,Fe,$t.image[Ze])}}}b(R)&&R.mipmapsAutoUpdate===!0&&g(i.TEXTURE_CUBE_MAP),we.__version=Se.version,R.onUpdate&&R.onUpdate(R)}z.__version=R.version}function Ae(z,R,ae,Oe,Se,we){let He=r.convert(ae.format,ae.colorSpace),oe=r.convert(ae.type),le=M(ae.internalFormat,He,oe,ae.normalized,ae.colorSpace),be=n.get(R),tt=n.get(ae);if(tt.__renderTarget=R,!be.__hasExternalTextures){let W=Math.max(1,R.width>>we),ve=Math.max(1,R.height>>we);Se===i.TEXTURE_3D||Se===i.TEXTURE_2D_ARRAY?t.texImage3D(Se,we,le,W,ve,R.depth,0,He,oe,null):t.texImage2D(Se,we,le,W,ve,0,He,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),ze(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Oe,Se,tt.__webglTexture,0,yt(R)):(Se===i.TEXTURE_2D||Se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Oe,Se,tt.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(z,R,ae){if(i.bindRenderbuffer(i.RENDERBUFFER,z),R.depthBuffer){let Oe=R.depthTexture,Se=Oe&&Oe.isDepthTexture?Oe.type:null,we=m(R.stencilBuffer,Se),He=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ze(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(R),we,R.width,R.height):ae?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(R),we,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,we,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,He,i.RENDERBUFFER,z)}else{let Oe=R.textures;for(let Se=0;Se<Oe.length;Se++){let we=Oe[Se],He=r.convert(we.format,we.colorSpace),oe=r.convert(we.type),le=M(we.internalFormat,He,oe,we.normalized,we.colorSpace);ze(R)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(R),le,R.width,R.height):ae?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(R),le,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,le,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(z,R,ae){let Oe=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Se=n.get(R.depthTexture);Se.__renderTarget=R;let we=Oe?R.depthTexture.image[0]:R.depthTexture.image;(!Se.__webglTexture||we.width!==R.width||we.height!==R.height)&&(we.width=R.width,we.height=R.height,R.depthTexture.needsUpdate=!0),Oe?C(R.depthTexture,0):N(R.depthTexture,0);let He=Se.__webglTexture,oe=yt(R),le=Oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ae:i.TEXTURE_2D,be=R.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ii)ze(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,le,He,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,be,le,He,0);else if(R.depthTexture.format===Fi)ze(R)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,le,He,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,be,le,He,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(z){let R=n.get(z),ae=z.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==z.depthTexture){let Oe=z.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Oe){let Se=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Oe.removeEventListener("dispose",Se)};Oe.addEventListener("dispose",Se),R.__depthDisposeCallback=Se}R.__boundDepthTexture=Oe}if(z.depthTexture&&!R.__autoAllocateDepthBuffer)if(ae)for(let Oe=0;Oe<6;Oe++)De(R.__webglFramebuffer[Oe],z,Oe);else z.texture.mipmaps.length>0?De(R.__webglFramebuffer[0],z,0):De(R.__webglFramebuffer,z,0);else if(ae){R.__webglDepthbuffer=[];for(let Oe=0;Oe<6;Oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Oe]),R.__webglDepthbuffer[Oe]===void 0)R.__webglDepthbuffer[Oe]=i.createRenderbuffer(),ke(R.__webglDepthbuffer[Oe],z,!1);else{let Se=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=R.__webglDepthbuffer[Oe];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,we)}}else if(z.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),ke(R.__webglDepthbuffer,z,!1);else{let Se=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(z,R,ae){let Oe=n.get(z);R!==void 0&&Ae(Oe.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ae!==void 0&&qe(z)}function je(z){let R=z.texture,ae=n.get(z),Oe=n.get(R);z.addEventListener("dispose",L),I(z);let Se=z.textures,we=z.isWebGLCubeRenderTarget===!0,He=Se.length>1;if(He||(Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture()),Oe.__version=R.version,a.memory.textures++),we){ae.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(R.mipmaps.length>0){ae.__webglFramebuffer[oe]=[];for(let le=0;le<R.mipmaps.length;le++)ae.__webglFramebuffer[oe][le]=i.createFramebuffer()}else ae.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(R.mipmaps.length>0){ae.__webglFramebuffer=[];for(let oe=0;oe<R.mipmaps.length;oe++)ae.__webglFramebuffer[oe]=i.createFramebuffer()}else ae.__webglFramebuffer=i.createFramebuffer();if(He)for(let oe=0,le=Se.length;oe<le;oe++){let be=n.get(Se[oe]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(z.samples>0&&ze(z)===!1){ae.__webglMultisampledFramebuffer=i.createFramebuffer(),ae.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ae.__webglMultisampledFramebuffer);for(let oe=0;oe<Se.length;oe++){let le=Se[oe];ae.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ae.__webglColorRenderbuffer[oe]);let be=r.convert(le.format,le.colorSpace),tt=r.convert(le.type),W=M(le.internalFormat,be,tt,le.normalized,le.colorSpace,z.isXRRenderTarget===!0),ve=yt(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,W,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ae.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(ae.__webglDepthRenderbuffer=i.createRenderbuffer(),ke(ae.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,Oe.__webglTexture),X(i.TEXTURE_CUBE_MAP,R);for(let oe=0;oe<6;oe++)if(R.mipmaps.length>0)for(let le=0;le<R.mipmaps.length;le++)Ae(ae.__webglFramebuffer[oe][le],z,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,le);else Ae(ae.__webglFramebuffer[oe],z,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);b(R)?g(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(He){for(let oe=0,le=Se.length;oe<le;oe++){let be=Se[oe],tt=n.get(be),W=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(W=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,tt.__webglTexture),X(W,be),Ae(ae.__webglFramebuffer,z,be,i.COLOR_ATTACHMENT0+oe,W,0),b(be)&&g(W)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(oe=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,Oe.__webglTexture),X(oe,R),R.mipmaps.length>0)for(let le=0;le<R.mipmaps.length;le++)Ae(ae.__webglFramebuffer[le],z,R,i.COLOR_ATTACHMENT0,oe,le);else Ae(ae.__webglFramebuffer,z,R,i.COLOR_ATTACHMENT0,oe,0);b(R)?g(oe):R.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}z.depthBuffer&&qe(z)}function K(z){let R=z.textures;for(let ae=0,Oe=R.length;ae<Oe;ae++){let Se=R[ae];if(b(Se)&&Se.mipmapsAutoUpdate===!0){let we=x(z),He=n.get(Se).__webglTexture;t.bindTexture(we,He),g(we),t.unbindTexture()}}}let dt=[];function ft(z){if(z.samples>0){if(ze(z)===!1){let R=z.textures,ae=z.width,Oe=z.height,Se=i.COLOR_BUFFER_BIT,we=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=n.get(z),oe=R.length>1;if(oe)for(let be=0;be<R.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),z.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let be=0;be<R.length;be++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Se|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Se|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,He.__webglColorRenderbuffer[be]);let tt=n.get(R[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,ae,Oe,0,0,ae,Oe,Se,i.NEAREST),u===!0&&(dt.length=0,dt.push(i.COLOR_ATTACHMENT0+be),z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&dt.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let be=0;be<R.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,He.__webglColorRenderbuffer[be]);let tt=n.get(R[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,tt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.storeMultisampledDepthBuffer===!1&&u){let R=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function yt(z){return Math.min(s.maxSamples,z.samples)}function ze(z){let R=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function vt(z){let R=a.render.frame;p.get(z)!==R&&(p.set(z,R),z.update())}function rt(z,R){let ae=z.colorSpace,Oe=z.format,Se=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ae!==Dr&&ae!==Ki&&(qt.getTransfer(ae)===tn?(Oe!==yi||Se!==Gn)&&Dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pt("WebGLTextures: Unsupported texture color space:",ae)),R}function Xe(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(h.width=z.naturalWidth||z.width,h.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(h.width=z.displayWidth,h.height=z.displayHeight):(h.width=z.width,h.height=z.height),h}this.allocateTextureUnit=Pe,this.resetTextureUnits=G,this.getTextureUnits=$,this.setTextureUnits=ce,this.setTexture2D=N,this.setTexture2DArray=Z,this.setTexture3D=O,this.setTextureCube=C,this.rebindTextures=Qe,this.setupRenderTarget=je,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=ze,this.dispose=q}function uv(i,e){function t(n,s=Ki){let r,a=qt.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tc)return i.BYTE;if(n===Ec)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===To)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===Cc)return i.ALPHA;if(n===Pc)return i.RGB;if(n===yi)return i.RGBA;if(n===Ii)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===ta)return i.RED;if(n===Ro)return i.RED_INTEGER;if(n===ds)return i.RG;if(n===Co)return i.RG_INTEGER;if(n===Po)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(a===tn)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Io||n===Lo||n===Do||n===No)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uo||n===Fo||n===Oo||n===ko||n===Bo||n===aa||n===zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uo||n===Fo)return a===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oo)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ko)return r.COMPRESSED_R11_EAC;if(n===Bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===aa)return r.COMPRESSED_RG11_EAC;if(n===zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ho||n===Vo||n===Go||n===Wo||n===qo||n===Xo||n===Yo||n===Zo||n===$o||n===Ko||n===Jo||n===Qo||n===jo||n===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ho)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vo)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Go)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qo)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xo)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zo)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$o)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ko)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jo)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Qo)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jo)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===nl||n===il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return a===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===oa||n===al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _n({vertexShader:hv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends Li{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",u=1,h=null,p=null,c=null,o=null,_=null,f=null,E=typeof XRWebGLBinding<"u",v=new Kc,d={},y=t.getContextAttributes(),b=null,g=null,x=[],M=[],m=new kt,S=null,I=null,A=new Dn;A.viewport=new on;let D=new Dn;D.viewport=new on;let L=[A,D],F=new So,k=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let N=x[se];return N===void 0&&(N=new cr,x[se]=N),N.getTargetRaySpace()},this.getControllerGrip=function(se){let N=x[se];return N===void 0&&(N=new cr,x[se]=N),N.getGripSpace()},this.getHand=function(se){let N=x[se];return N===void 0&&(N=new cr,x[se]=N),N.getHandSpace()};function U(se){let N=M.indexOf(se.inputSource);if(N===-1)return;let Z=x[N];Z!==void 0&&(Z.update(se.inputSource,se.frame,h||a),Z.dispatchEvent({type:se.type,data:se.inputSource}))}function T(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",T),s.removeEventListener("inputsourceschange",H);for(let se=0;se<x.length;se++){let N=M[se];N!==null&&(M[se]=null,x[se].disconnect(N))}k=null,q=null,v.reset();for(let se in d)delete d[se];if(e.setRenderTarget(b),_=null,o=null,c=null,s=null,g=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),I!==null){let se=I.camera;se.fov=I.fov,se.zoom=I.zoom,se.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&Dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){l=se,n.isPresenting===!0&&Dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(se){h=se},this.getBaseLayer=function(){return o!==null?o:_},this.getBinding=function(){return c===null&&E&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",T),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,O=null,C=null;y.depth&&(C=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=y.stencil?Fi:Ii,O=y.stencil?Ls:Qn);let Y={colorFormat:t.RGBA8,depthFormat:C,scaleFactor:r};c=this.getBinding(),o=c.createProjectionLayer(Y),s.updateRenderState({layers:[o]}),e.setPixelRatio(1),e.setSize(o.textureWidth,o.textureHeight,!1),g=new Fn(o.textureWidth,o.textureHeight,{format:yi,type:Gn,depthTexture:new xi(o.textureWidth,o.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:o.ignoreDepthValues===!1,resolveStencilBuffer:o.ignoreDepthValues===!1,storeMultisampledDepthBuffer:o.ignoreDepthValues===!1,storeMultisampledStencilBuffer:o.ignoreDepthValues===!1})}else{let Z={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,t,Z),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),g=new Fn(_.framebufferWidth,_.framebufferHeight,{format:yi,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(u),h=null,a=await s.requestReferenceSpace(l),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(se){for(let N=0;N<se.removed.length;N++){let Z=se.removed[N],O=M.indexOf(Z);O>=0&&(M[O]=null,x[O].disconnect(Z))}for(let N=0;N<se.added.length;N++){let Z=se.added[N],O=M.indexOf(Z);if(O===-1){for(let Y=0;Y<x.length;Y++)if(Y>=M.length){M.push(Z),O=Y;break}else if(M[Y]===null){M[Y]=Z,O=Y;break}if(O===-1)break}let C=x[O];C&&C.connect(Z)}}function B(se,N){N===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(N.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let N=se.near,Z=se.far;v.texture!==null&&(v.depthNear>0&&(N=v.depthNear),v.depthFar>0&&(Z=v.depthFar)),F.near=D.near=A.near=N,F.far=D.far=A.far=Z,(k!==F.near||q!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,q=F.far),F.layers.mask=se.layers.mask|6,A.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let O=se.parent,C=F.cameras;B(F,O);for(let Y=0;Y<C.length;Y++)B(C[Y],O);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&se.isPerspectiveCamera&&(I={camera:se,fov:se.fov,zoom:se.zoom}),G(se,F,O)};function G(se,N,Z){Z===null?se.matrix.copy(N.matrixWorld):(se.matrix.copy(Z.matrixWorld),se.matrix.invert(),se.matrix.multiply(N.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(N.projectionMatrix),se.projectionMatrixInverse.copy(N.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=no*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(o===null&&_===null))return u},this.setFoveation=function(se){u=se,o!==null&&(o.fixedFoveation=se),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=se)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(F)},this.getCameraTexture=function(se){return d[se]};let $=null;function ce(se,N){if(p=N.getViewerPose(h||a),f=N,p!==null){let Z=p.views;_!==null&&(e.setRenderTargetFramebuffer(g,_.framebuffer),e.setRenderTarget(g));let O=!1;Z.length!==F.cameras.length&&(F.cameras.length=0,O=!0);for(let V=0;V<Z.length;V++){let X=Z[V],re=null;if(_!==null)re=_.getViewport(X);else{let Le=c.getViewSubImage(o,X);re=Le.viewport,V===0&&(e.setRenderTargetTextures(g,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(g))}let _e=L[V];_e===void 0&&(_e=new Dn,_e.layers.enable(V),_e.viewport=new on,L[V]=_e),_e.matrix.fromArray(X.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(X.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(re.x,re.y,re.width,re.height),V===0&&(F.matrix.copy(_e.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),O===!0&&F.cameras.push(_e)}let C=s.enabledFeatures;if(C&&C.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){c=n.getBinding();let V=c.getDepthInformation(Z[0]);V&&V.isValid&&V.texture&&v.init(V,s.renderState)}if(C&&C.includes("camera-access")&&E){e.state.unbindTexture(),c=n.getBinding();for(let V=0;V<Z.length;V++){let X=Z[V].camera;if(X){let re=d[X];re||(re=new Wr,d[X]=re);let _e=c.getCameraImage(X);re.sourceTexture=_e}}}}for(let Z=0;Z<x.length;Z++){let O=M[Z],C=x[Z];O!==null&&C!==void 0&&C.update(O,N,h||a)}$&&$(se,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),f=null}let Pe=new qh;Pe.setAnimationLoop(ce),this.setAnimationLoop=function(se){$=se},this.dispose=function(){}}},fv=new Tt,td=new Ut;td.set(-1,0,0,0,1,0,0,0,1);function pv(i,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function n(v,d){d.color.getRGB(v.fogColor.value,Oc(i)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function s(v,d,y,b,g){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(v,d):d.isMeshLambertMaterial?(r(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(v,d),c(v,d)):d.isMeshPhongMaterial?(r(v,d),p(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(v,d),o(v,d),d.isMeshPhysicalMaterial&&_(v,d,g)):d.isMeshMatcapMaterial?(r(v,d),f(v,d)):d.isMeshDepthMaterial?r(v,d):d.isMeshDistanceMaterial?(r(v,d),E(v,d)):d.isMeshNormalMaterial?r(v,d):d.isLineBasicMaterial?(a(v,d),d.isLineDashedMaterial&&l(v,d)):d.isPointsMaterial?u(v,d,y,b):d.isSpriteMaterial?h(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Pn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Pn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);let y=e.get(d),b=y.envMap,g=y.envMapRotation;b&&(v.envMap.value=b,v.envMapRotation.value.setFromMatrix4(fv.makeRotationFromEuler(g)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(td),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function a(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function l(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function u(v,d,y,b){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*y,v.scale.value=b*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function h(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function p(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function c(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function o(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function _(v,d,y){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Pn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=y.texture,v.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function f(v,d){d.matcap&&(v.matcap.value=d.matcap)}function E(v,d){let y=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(y.matrixWorld),v.nearDistance.value=y.shadow.camera.near,v.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mv(i,e,t,n){let s={},r={};function a(y,b){let g=b.program;n.uniformBlockBinding(y,g,s[y.id])}function l(y,b){let g=s[y.id];g===void 0&&(f(y),g=u(y),s[y.id]=g,y.addEventListener("dispose",v));let x=b.program;n.updateUBOMapping(y,x);let M=e.render.frame;r[y.id]!==M&&(h(y),r[y.id]=M)}function u(y){let b=i.createBuffer(),g=y.__size,x=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,g,x),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function h(y){let b=s[y.id],g=y.uniforms,x=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,m=g.length;M<m;M++){let S=g[M];if(Array.isArray(S))for(let I=0,A=S.length;I<A;I++)p(S[I],M,I,x);else p(S,M,0,x)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,b,g,x){if(o(y,b,g,x)===!0){let M=y.__offset,m=y.value;if(Array.isArray(m)){let S=0;for(let I=0;I<m.length;I++){let A=m[I],D=E(A,!0);c(A,y.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else c(m,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function c(y,b,g){typeof y=="number"||typeof y=="boolean"?b[g]=y:y.isMatrix3?(b[g]=y.elements[0],b[g+1]=y.elements[1],b[g+2]=y.elements[2],b[g+3]=0,b[g+4]=y.elements[3],b[g+5]=y.elements[4],b[g+6]=y.elements[5],b[g+7]=0,b[g+8]=y.elements[6],b[g+9]=y.elements[7],b[g+10]=y.elements[8],b[g+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-g),g):y.toArray(b,g)}function o(y,b,g,x){let M=y.value,m=b+"_"+g;if(Array.isArray(M)){x[m]===void 0&&(x[m]=[]);let S=x[m],I=!1;for(let A=0;A<M.length;A++)_(M[A],S,A)===!0&&(I=!0);return I}return _(M,x,m)}function _(y,b,g){if(b[g]===void 0)return typeof y=="number"||typeof y=="boolean"?b[g]=y:ArrayBuffer.isView(y)?b[g]=y.slice():b[g]=y.clone(),!0;{let x=b[g];if(typeof y=="number"||typeof y=="boolean"){if(x!==y)return b[g]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(x.equals(y)===!1)return x.copy(y),!0}}return!1}function f(y){let b=y.uniforms,g=0,x=16;for(let m=0,S=b.length;m<S;m++){let I=Array.isArray(b[m])?b[m]:[b[m]];for(let A=0,D=I.length;A<D;A++){let L=I[A],F=Array.isArray(L.value)?L.value:[L.value],k=Array.isArray(b[m])||Array.isArray(L.value),q=g;for(let T=0,H=F.length;T<H;T++){let B=F[T],G=E(B,k),$=g%x,ce=$%G.boundary,Pe=$+ce;g+=ce,Pe!==0&&x-Pe<G.storage&&(g+=x-Pe),T===0&&(q=g),g+=G.storage}let U=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new U((g-q)/Float32Array.BYTES_PER_ELEMENT),L.__offset=q}}let M=g%x;return M>0&&(g+=x-M),y.__size=g,y.__cache={},this}function E(y,b){let g={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(g.boundary=4,g.storage=4):y.isVector2?(g.boundary=8,g.storage=8):y.isVector3||y.isColor?(g.boundary=16,g.storage=12):y.isVector4?(g.boundary=16,g.storage=16):y.isMatrix3?(g.boundary=16,g.storage=48):y.isMatrix4?(g.boundary=16,g.storage=64):y.isTexture?Dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(g.boundary=16,g.storage=y.byteLength):Dt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function v(y){let b=y.target;b.removeEventListener("dispose",v),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:l,dispose:d}}var gv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function vv(){return Oi===null&&(Oi=new ao(gv,16,16,ds,jn),Oi.name="DFG_LUT",Oi.minFilter=Nn,Oi.magFilter=Nn,Oi.wrapS=Ci,Oi.wrapT=Ci,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var fl=class{constructor(e={}){let{canvas:t=gh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:o=!1,outputBufferType:_=Gn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let E=_,v=new Set([Po,Co,Ro]),d=new Set([Gn,Qn,fr,Ls,Eo,Ao]),y=new Uint32Array(4),b=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[],intensity:[]},x=null,M=null,m=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,L=null,F=null,k=null,q=null;this._outputColorSpace=Mn;let U=0,T=0,H=null,B=-1,G=null,$=new on,ce=new on,Pe=null,se=new Bt(0),N=0,Z=t.width,O=t.height,C=1,Y=null,ee=null,V=new on(0,0,Z,O),X=new on(0,0,Z,O),re=!1,_e=new Zi,Le=new oo,Ue=!1,ue=!1,Ae=new Tt,ke=new fe,De=new on,qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qe=!1;function je(){return H===null?C:1}let K=n;function dt(P,Q){return t.getContext(P,Q)}let ft,yt,ze,vt,rt,Xe,z,R,ae,Oe,Se,we,He,oe,le,be,tt,W,ve,Me,Fe,xe,We;try{let P={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",xt,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",Ze,!1),K===null){let Q="webgl2";if(K=dt(Q,P),K===null)throw dt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(P){throw t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Ze,!1),Pt("WebGLRenderer: "+P.message),P}function at(){ft=new R0(K),ft.init(),Fe=new uv(K,ft),yt=new v0(K,ft,e,Fe),ze=new lv(K,ft),yt.reversedDepthBuffer&&o&&ze.buffers.depth.setReversed(!0),F=K.createFramebuffer(),k=K.createFramebuffer(),q=K.createFramebuffer(),vt=new I0(K),rt=new Zg,Xe=new cv(K,ft,ze,rt,yt,Fe,vt),z=new A0(A),R=new Pf(K),xe=new m0(K,R),ae=new C0(K,R,vt,xe),Oe=new D0(K,ae,R,xe,vt),W=new L0(K,yt,Xe),le=new x0(rt),Se=new Yg(A,z,ft,yt,xe,le),we=new pv(A,rt),He=new Kg,oe=new nv(ft),tt=new p0(A,z,ze,Oe,f,u),be=new ov(A,Oe,yt),We=new mv(K,vt,yt,ze),ve=new g0(K,ft,vt),Me=new P0(K,ft,vt),vt.programs=Se.programs,A.capabilities=yt,A.extensions=ft,A.properties=rt,A.renderLists=He,A.shadowMap=be,A.state=ze,A.info=vt}E!==Gn&&(I=new U0(E,t.width,t.height,l,s,r));let Ie=new Jc(A,K);this.xr=Ie,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let P=ft.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ft.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(P){P===void 0||P===C||(C=P,this.setSize(Z,O,!1))},this.getSize=function(P){return P.set(Z,O)},this.setSize=function(P,Q,pe=!0){if(Ie.isPresenting){Dt("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=P,O=Q,t.width=Math.floor(P*C),t.height=Math.floor(Q*C),pe===!0&&(t.style.width=P+"px",t.style.height=Q+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,P,Q)},this.getDrawingBufferSize=function(P){return P.set(Z*C,O*C).floor()},this.setDrawingBufferSize=function(P,Q,pe){Z=P,O=Q,C=pe,t.width=Math.floor(P*pe),t.height=Math.floor(Q*pe),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,P,Q)},this.setEffects=function(P){if(E===Gn){Pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let Q=0;Q<P.length;Q++)if(P[Q].isOutputPass===!0){Dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy($)},this.getViewport=function(P){return P.copy(V)},this.setViewport=function(P,Q,pe,he){P.isVector4?V.set(P.x,P.y,P.z,P.w):V.set(P,Q,pe,he),ze.viewport($.copy(V).multiplyScalar(je()).round())},this.getScissor=function(P){return P.copy(X)},this.setScissor=function(P,Q,pe,he){P.isVector4?X.set(P.x,P.y,P.z,P.w):X.set(P,Q,pe,he),ze.scissor(ce.copy(X).multiplyScalar(je()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(P){ze.setScissorTest(re=P)},this.setOpaqueSort=function(P){Y=P},this.setTransparentSort=function(P){ee=P},this.getClearColor=function(P){return P.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(P=!0,Q=!0,pe=!0){let he=0;if(P){let me=!1;if(H!==null){let Ke=H.texture.format;me=v.has(Ke)}if(me){let Ke=H.texture.type,ct=d.has(Ke),Je=tt.getClearColor(),it=tt.getClearAlpha(),_t=Je.r,bt=Je.g,Ht=Je.b;ct?(y[0]=_t,y[1]=bt,y[2]=Ht,y[3]=it,K.clearBufferuiv(K.COLOR,0,y)):(b[0]=_t,b[1]=bt,b[2]=Ht,b[3]=it,K.clearBufferiv(K.COLOR,0,b))}else he|=K.COLOR_BUFFER_BIT}Q&&(he|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pe&&(he|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),he!==0&&K.clear(he)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),L=P},this.dispose=function(){t.removeEventListener("webglcontextlost",xt,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Ze,!1),I!==null&&I.dispose(),tt.dispose(),He.dispose(),oe.dispose(),Xe.dispose(),rt.dispose(),z.dispose(),Oe.dispose(),ae.dispose(),xe.dispose(),We.dispose(),Se.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",Xn),Ie.removeEventListener("sessionend",w),ie.stop()};function xt(P){P.preventDefault(),Uc("WebGLRenderer: Context Lost."),D=!0}function ot(){Uc("WebGLRenderer: Context Restored."),D=!1;let P=vt.autoReset,Q=be.enabled,pe=be.autoUpdate,he=be.needsUpdate,me=be.type;at(),vt.autoReset=P,be.enabled=Q,be.autoUpdate=pe,be.needsUpdate=he,be.type=me}function Ze(P){Pt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Rt(P){let Q=P.target;Q.removeEventListener("dispose",Rt),$t(Q)}function $t(P){kn(P),rt.remove(P)}function kn(P){let Q=rt.get(P).programs;Q!==void 0&&(Q.forEach(function(pe){Se.releaseProgram(pe)}),(P.isShaderMaterial||P.isNodeMaterial)&&Se.releaseShaderCache(P))}this.renderBufferDirect=function(P,Q,pe,he,me,Ke){Q===null&&(Q=qe);let ct=me.isMesh&&me.matrixWorld.determinantAffine()<0,Je=en(P,Q,pe,he,me);ze.setMaterial(he,ct);let it=pe.index,_t=1;if(he.wireframe===!0){if(it=ae.getWireframeAttribute(pe),it===void 0)return;_t=2}let bt=pe.drawRange,Ht=pe.attributes.position,J=bt.start*_t,de=(bt.start+bt.count)*_t;Ke!==null&&(J=Math.max(J,Ke.start*_t),de=Math.min(de,(Ke.start+Ke.count)*_t)),it!==null?(J=Math.max(J,0),de=Math.min(de,it.count)):Ht!=null&&(J=Math.max(J,0),de=Math.min(de,Ht.count));let Ce=de-J;if(Ce<0||Ce===1/0)return;xe.setup(me,he,Je,pe,it);let Ve,et=ve;if(it!==null&&(Ve=R.get(it),et=Me,et.setIndex(Ve)),me.isMesh)he.wireframe===!0?(ze.setLineWidth(he.wireframeLinewidth*je()),et.setMode(K.LINES)):et.setMode(K.TRIANGLES);else if(me.isLine){let Nt=he.linewidth;Nt===void 0&&(Nt=1),ze.setLineWidth(Nt*je()),me.isLineSegments?et.setMode(K.LINES):me.isLineLoop?et.setMode(K.LINE_LOOP):et.setMode(K.LINE_STRIP)}else me.isPoints?et.setMode(K.POINTS):me.isSprite&&et.setMode(K.TRIANGLES);if(me.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))et.renderMultiDraw(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount);else{let Nt=me._multiDrawStarts,Ye=me._multiDrawCounts,Be=me._multiDrawCount,ye=it?R.get(it).bytesPerElement:1,mt=rt.get(he).currentProgram.getUniforms();for(let Re=0;Re<Be;Re++)mt.setValue(K,"_gl_DrawID",Re),et.render(Nt[Re]/ye,Ye[Re])}else if(me.isInstancedMesh)et.renderInstances(J,Ce,me.count);else if(pe.isInstancedBufferGeometry){let Nt=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,Ye=Math.min(pe.instanceCount,Nt);et.renderInstances(J,Ce,Ye)}else et.render(J,Ce)};function di(P,Q,pe,he){L!==null&&P.isNodeMaterial&&L.setObject(he,P),Ue===!0&&le.setState(P,pe,!1),P.transparent===!0&&P.side===Wt&&P.forceSinglePass===!1?(P.side=Pn,P.needsUpdate=!0,$e(P,Q,he),P.side=Ui,P.needsUpdate=!0,$e(P,Q,he),P.side=Wt):$e(P,Q,he)}this.compile=function(P,Q,pe=null){pe===null&&(pe=P),L!==null&&L.renderStart(P,Q,pe),M=oe.get(pe),M.init(Q),S.push(M),pe.traverseVisible(function(me){me.isLight&&me.layers.test(Q.layers)&&(M.pushLight(me),me.castShadow&&M.pushShadow(me))}),P!==pe&&P.traverseVisible(function(me){me.isLight&&me.layers.test(Q.layers)&&(M.pushLight(me),me.castShadow&&M.pushShadow(me))}),M.setupLights(),L!==null&&L.updateLights(M.state.lightsArray),ue=this.localClippingEnabled,Ue=le.init(this.clippingPlanes,ue),Ue===!0&&le.setGlobalState(this.clippingPlanes,Q),L!==null&&be.render(M.state.shadowsArray,pe,Q);let he=new Set;return P.traverse(function(me){if(!(me.isMesh||me.isPoints||me.isLine||me.isSprite))return;let Ke=me.material;if(Ke)if(Array.isArray(Ke))for(let ct=0;ct<Ke.length;ct++){let Je=Ke[ct];di(Je,pe,Q,me),he.add(Je)}else di(Ke,pe,Q,me),he.add(Ke)}),M=S.pop(),L!==null&&L.renderEnd(),he},this.compileAsync=function(P,Q,pe=null){let he=this.compile(P,Q,pe);return new Promise(me=>{function Ke(){if(he.forEach(function(ct){let it=rt.get(ct).currentProgram;(it===void 0||it.isReady())&&he.delete(ct)}),he.size===0){me(P);return}setTimeout(Ke,10)}ft.get("KHR_parallel_shader_compile")!==null?Ke():setTimeout(Ke,10)})};let Ei=null;function Yn(P){Ei&&Ei(P)}function Xn(){ie.stop()}function w(){ie.start()}let ie=new qh;ie.setAnimationLoop(Yn),typeof self<"u"&&ie.setContext(self),this.setAnimationLoop=function(P){Ei=P,Ie.setAnimationLoop(P),P===null?ie.stop():ie.start()},Ie.addEventListener("sessionstart",Xn),Ie.addEventListener("sessionend",w),this.render=function(P,Q){if(Q!==void 0&&Q.isCamera!==!0){Pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(P,Q);let pe=Ie.enabled===!0&&Ie.isPresenting===!0,he=I!==null&&(H===null||pe)&&I.begin(A,H);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(Q),Q=Ie.getCamera()),P.isScene===!0&&P.onBeforeRender(A,P,Q,H),M=oe.get(P,S.length),M.init(Q),M.state.textureUnits=Xe.getTextureUnits(),S.push(M),Ae.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?Le.setFromArrayCamera(Q):_e.setFromProjectionMatrix(Ae,ai,Q.reversedDepth),ue=this.localClippingEnabled,Ue=le.init(this.clippingPlanes,ue),x=He.get(P,m.length),x.init(),m.push(x),this.info.render.frame++,Ie.enabled===!0&&Ie.isPresenting===!0){let ct=A.xr.getDepthSensingMesh();ct!==null&&ge(ct,Q,-1/0,A.sortObjects)}ge(P,Q,0,A.sortObjects),x.finish(),L!==null&&L.updateLights(M.state.lightsArray),A.sortObjects===!0&&x.sort(Y,ee),Qe=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,Qe&&tt.addToRenderList(x,P),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&le.beginShadows();let me=M.state.shadowsArray;if(be.render(me,P,Q),Ue===!0&&le.endShadows(),(he&&I.hasRenderPass())===!1){let ct=x.opaque,Je=x.transmissive;if(M.setupLights(),Q.isArrayCamera){let it=Q.cameras;if(Je.length>0)for(let _t=0,bt=it.length;_t<bt;_t++){let Ht=it[_t];Lt(ct,Je,P,Ht)}Qe&&tt.render(P);for(let _t=0,bt=it.length;_t<bt;_t++){let Ht=it[_t];nt(x,P,Ht,Ht.viewport)}}else Je.length>0&&Lt(ct,Je,P,Q),Qe&&tt.render(P),nt(x,P,Q)}H!==null&&T===0&&(Xe.updateMultisampleRenderTarget(H),Xe.updateRenderTargetMipmap(H)),he&&I.end(A),P.isScene===!0&&P.onAfterRender(A,P,Q),xe.resetDefaultState(),B=-1,G=null,S.pop(),S.length>0?(M=S[S.length-1],Xe.setTextureUnits(M.state.textureUnits),Ue===!0&&le.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?x=m[m.length-1]:x=null,L!==null&&L.renderEnd()};function ge(P,Q,pe,he){if(P.visible===!1)return;if(P.layers.test(Q.layers)){if(P.isGroup)pe=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Q);else if(P.isLight)M.pushLight(P),P.castShadow&&M.pushShadow(P);else if(P.isSprite){let ct=Q.isArrayCamera?Le:_e;if(!P.frustumCulled||P.intersectsFrustum(ct)){he&&De.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Ae);let Je=Oe.update(P),it=P.material;it.visible&&x.push(P,Je,it,pe,De.z,null,Q)}}else if(P.isMesh||P.isLine||P.isPoints){let ct=Q.isArrayCamera?Le:_e;if(!P.frustumCulled||P.intersectsFrustum(ct)){let Je=Oe.update(P),it=P.material;if(he&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),De.copy(P.boundingSphere.center)):(Je.boundingSphere===null&&Je.computeBoundingSphere(),De.copy(Je.boundingSphere.center)),De.applyMatrix4(P.matrixWorld).applyMatrix4(Ae)),Array.isArray(it)){let _t=Je.groups;for(let bt=0,Ht=_t.length;bt<Ht;bt++){let J=_t[bt],de=it[J.materialIndex];de&&de.visible&&x.push(P,Je,de,pe,De.z,J,Q)}}else it.visible&&x.push(P,Je,it,pe,De.z,null,Q)}}}let Ke=P.children;for(let ct=0,Je=Ke.length;ct<Je;ct++)ge(Ke[ct],Q,pe,he)}function nt(P,Q,pe,he){let{opaque:me,transmissive:Ke,transparent:ct}=P;M.setupLightsView(pe),Ue===!0&&le.setGlobalState(A.clippingPlanes,pe),he&&ze.viewport($.copy(he)),me.length>0&&Te(me,Q,pe),Ke.length>0&&Te(Ke,Q,pe),ct.length>0&&Te(ct,Q,pe),ze.buffers.depth.setTest(!0),ze.buffers.depth.setMask(!0),ze.buffers.color.setMask(!0),ze.setPolygonOffset(!1)}function Lt(P,Q,pe,he){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[he.id]===void 0){let J=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[he.id]=new Fn(1,1,{generateMipmaps:!0,type:J?jn:Gn,minFilter:Is,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let Ke=M.state.transmissionRenderTarget[he.id],ct=he.viewport||$;Ke.setSize(ct.z*A.transmissionResolutionScale,ct.w*A.transmissionResolutionScale);let Je=A.getRenderTarget(),it=A.getActiveCubeFace(),_t=A.getActiveMipmapLevel();A.setRenderTarget(Ke),A.getClearColor(se),N=A.getClearAlpha(),N<1&&A.setClearColor(16777215,.5),A.clear(),Qe&&tt.render(pe);let bt=A.toneMapping;A.toneMapping=li;let Ht=he.viewport;if(he.viewport!==void 0&&(he.viewport=void 0),M.setupLightsView(he),Ue===!0&&le.setGlobalState(A.clippingPlanes,he),Te(P,pe,he),Xe.updateMultisampleRenderTarget(Ke),Xe.updateRenderTargetMipmap(Ke),ft.has("WEBGL_multisampled_render_to_texture")===!1){let J=!1;for(let de=0,Ce=Q.length;de<Ce;de++){let Ve=Q[de],{object:et,geometry:Nt,material:Ye,group:Be}=Ve;if(Ye.side===Wt&&et.layers.test(he.layers)){let ye=Ye.side;Ye.side=Pn,Ye.needsUpdate=!0,ne(et,pe,he,Nt,Ye,Be),Ye.side=ye,Ye.needsUpdate=!0,J=!0}}J===!0&&(Xe.updateMultisampleRenderTarget(Ke),Xe.updateRenderTargetMipmap(Ke))}A.setRenderTarget(Je,it,_t),A.setClearColor(se,N),Ht!==void 0&&(he.viewport=Ht),A.toneMapping=bt}function Te(P,Q,pe){let he=Q.isScene===!0?Q.overrideMaterial:null;for(let me=0,Ke=P.length;me<Ke;me++){let ct=P[me],{object:Je,geometry:it,group:_t}=ct,bt=ct.material;bt.allowOverride===!0&&he!==null&&(bt=he),Je.layers.test(pe.layers)&&ne(Je,Q,pe,it,bt,_t)}}function ne(P,Q,pe,he,me,Ke){L!==null&&me.isNodeMaterial&&L.setObject(P,me),P.onBeforeRender(A,Q,pe,he,me,Ke),P.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),me.onBeforeRender(A,Q,pe,he,P,Ke),me.transparent===!0&&me.side===Wt&&me.forceSinglePass===!1?(me.side=Pn,me.needsUpdate=!0,A.renderBufferDirect(pe,Q,he,me,P,Ke),me.side=Ui,me.needsUpdate=!0,A.renderBufferDirect(pe,Q,he,me,P,Ke),me.side=Wt):A.renderBufferDirect(pe,Q,he,me,P,Ke),P.onAfterRender(A,Q,pe,he,me,Ke)}function lt(P){let Q=0;for(let pe of P)pe.texture!==null&&Q++;return Q}function $e(P,Q,pe){Q.isScene!==!0&&(Q=qe);let he=rt.get(P),me=M.state.lights,Ke=M.state.shadowsArray,ct=me.state.version,Je=Se.getParameters(P,me.state,Ke,Q,pe,M.state.lightProbeGridArray),it=Se.getProgramCacheKey(Je),_t=he.programs;he.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Q.environment:null,he.fog=Q.fog;let bt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;he.envMap=z.get(P.envMap||he.environment,bt),he.envMapRotation=he.environment!==null&&P.envMap===null?Q.environmentRotation:P.envMapRotation,_t===void 0&&(P.addEventListener("dispose",Rt),_t=new Map,he.programs=_t,he.programVariants=new Map);let Ht=_t.get(it);if(Ht!==void 0){if(he.currentProgram===Ht&&he.lightsStateVersion===ct)return pt(P,Je),Ht}else Je.uniforms=Se.getUniforms(P),L!==null&&P.isNodeMaterial&&L.build(P,pe,Je),P.onBeforeCompile(Je,A),Ht=Se.acquireProgram(Je,it),_t.set(it,Ht),he.uniforms=Je.uniforms;let J=he.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(J.clippingPlanes=le.uniform),pt(P,Je),he.needsLights=wn(P),he.lightsStateVersion=ct,he.needsLights&&(J.ambientLightColor.value=me.state.ambient,J.sunLights.value=me.state.sun,J.sunLightShadows.value=me.state.sunShadow,J.directionalLights.value=me.state.directional,J.directionalLightShadows.value=me.state.directionalShadow,J.spotLights.value=me.state.spot,J.spotLightShadows.value=me.state.spotShadow,J.rectAreaLights.value=me.state.rectArea,J.ltc_1.value=me.state.rectAreaLTC1,J.ltc_2.value=me.state.rectAreaLTC2,J.pointLights.value=me.state.point,J.pointLightShadows.value=me.state.pointShadow,J.hemisphereLights.value=me.state.hemi,J.sunShadowMatrix.value=me.state.sunShadowMatrix,J.sunShadowCascade.value=me.state.sunShadowCascade,J.directionalShadowMatrix.value=me.state.directionalShadowMatrix,J.spotLightMatrix.value=me.state.spotLightMatrix,J.spotLightMap.value=me.state.spotLightMap,J.pointShadowMatrix.value=me.state.pointShadowMatrix),he.numLightProbeGrids=lt(M.state.lightProbeGridArray),he.currentProgram=Ht,he.uniformsList=null,Ht}function Ot(P,Q,pe,he,me){let Ke=rt.get(P),ct=Ke.currentProgram.id+","+he+","+me,Je=Ke.programVariants.get(ct);return Je===void 0?(Je=$e(P,Q,pe),Ke.programVariants.set(ct,Je)):(Ke.currentProgram=Je,Ke.uniformsList=null,Ke.outputColorSpace=he,Ke.toneMapping=me),Je}function Et(P){if(P.uniformsList===null){let Q=P.currentProgram.getUniforms();P.uniformsList=pr.seqWithValue(Q.seq,P.uniforms)}return P.uniformsList}function pt(P,Q){let pe=rt.get(P);pe.outputColorSpace=Q.outputColorSpace,pe.batching=Q.batching,pe.batchingColor=Q.batchingColor,pe.instancing=Q.instancing,pe.instancingColor=Q.instancingColor,pe.instancingMorph=Q.instancingMorph,pe.skinning=Q.skinning,pe.morphTargets=Q.morphTargets,pe.morphNormals=Q.morphNormals,pe.morphColors=Q.morphColors,pe.morphTargetsCount=Q.morphTargetsCount,pe.numClippingPlanes=Q.numClippingPlanes,pe.numIntersection=Q.numClipIntersection,pe.vertexAlphas=Q.vertexAlphas,pe.vertexTangents=Q.vertexTangents,pe.toneMapping=Q.toneMapping}function en(P,Q,pe,he,me){Q.isScene!==!0&&(Q=qe),Xe.resetTextureUnits();let Ke=Q.fog,ct=he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial?Q.environment:null,Je=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:qt.workingColorSpace,it=he.isMeshStandardMaterial||he.isMeshLambertMaterial&&!he.envMap||he.isMeshPhongMaterial&&!he.envMap,_t=z.get(he.envMap||ct,it),bt=he.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,Ht=!!pe.attributes.tangent&&(!!he.normalMap||he.anisotropy>0),J=!!pe.morphAttributes.position,de=!!pe.morphAttributes.normal,Ce=!!pe.morphAttributes.color,Ve=li;he.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ve=A.toneMapping);let et=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,Nt=et!==void 0?et.length:0,Ye=rt.get(he),Be=M.state.lights;if(Ue===!0&&(ue===!0||P!==G)){let Gt=P===G&&he.id===B;le.setState(he,P,Gt)}let ye=!1,mt=!1;he.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Be.state.version||me.isBatchedMesh&&Ye.batching===!1||!me.isBatchedMesh&&Ye.batching===!0||me.isBatchedMesh&&Ye.batchingColor===!0&&me._colorsTexture===null||me.isBatchedMesh&&Ye.batchingColor===!1&&me._colorsTexture!==null||me.isInstancedMesh&&Ye.instancing===!1||!me.isInstancedMesh&&Ye.instancing===!0||me.isSkinnedMesh&&Ye.skinning===!1||!me.isSkinnedMesh&&Ye.skinning===!0||me.isInstancedMesh&&Ye.instancingColor===!0&&me.instanceColor===null||me.isInstancedMesh&&Ye.instancingColor===!1&&me.instanceColor!==null||me.isInstancedMesh&&Ye.instancingMorph===!0&&me.morphTexture===null||me.isInstancedMesh&&Ye.instancingMorph===!1&&me.morphTexture!==null||Ye.envMap!==_t||he.fog===!0&&Ye.fog!==Ke||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==le.numPlanes||Ye.numIntersection!==le.numIntersection)||Ye.vertexAlphas!==bt||Ye.vertexTangents!==Ht||Ye.morphTargets!==J||Ye.morphNormals!==de||Ye.morphColors!==Ce||Ye.morphTargetsCount!==Nt||Ye.numLightProbeGrids!==lt(M.state.lightProbeGridArray)?ye=!0:(Ye.outputColorSpace!==Je||Ye.toneMapping!==Ve)&&(mt=!0):(ye=!0,Ye.__version=he.version);let Re=Ye.currentProgram;(ye===!0||mt===!0)&&(Re=mt===!0?Ot(he,Q,me,Je,Ve):$e(he,Q,me),L&&he.isNodeMaterial&&L.onUpdateProgram(he,Re,Ye));let Ct=!1,At=!1,sn=!1,gt=Re.getUniforms(),Mt=Ye.uniforms;if(ze.useProgram(Re.program)&&(Ct=!0,At=!0,sn=!0),he.id!==B&&(B=he.id,At=!0),Ct||G!==P){ze.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),gt.setValue(K,"projectionMatrix",P.projectionMatrix),gt.setValue(K,"viewMatrix",P.matrixWorldInverse);let Jt=gt.map.cameraPosition;Jt!==void 0&&Jt.setValue(K,ke.setFromMatrixPosition(P.matrixWorld)),yt.logarithmicDepthBuffer&&gt.setValue(K,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(he.isMeshPhongMaterial||he.isMeshToonMaterial||he.isMeshLambertMaterial||he.isMeshBasicMaterial||he.isMeshStandardMaterial||he.isShaderMaterial)&&gt.setValue(K,"isOrthographic",P.isOrthographicCamera===!0),G!==P&&(G=P,At=!0,sn=!0)}if(Ye.needsLights&&(Be.state.sunShadowMap.length>0&&gt.setValue(K,"sunShadowMap",Be.state.sunShadowMap,Xe),Be.state.directionalShadowMap.length>0&&gt.setValue(K,"directionalShadowMap",Be.state.directionalShadowMap,Xe),Be.state.spotShadowMap.length>0&&gt.setValue(K,"spotShadowMap",Be.state.spotShadowMap,Xe),Be.state.pointShadowMap.length>0&&gt.setValue(K,"pointShadowMap",Be.state.pointShadowMap,Xe)),me.isSkinnedMesh){gt.setOptional(K,me,"bindMatrix"),gt.setOptional(K,me,"bindMatrixInverse");let Gt=me.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),gt.setValue(K,"boneTexture",Gt.boneTexture,Xe))}me.isBatchedMesh&&(gt.setOptional(K,me,"batchingTexture"),gt.setValue(K,"batchingTexture",me._matricesTexture,Xe),gt.setOptional(K,me,"batchingIdTexture"),gt.setValue(K,"batchingIdTexture",me._indirectTexture,Xe),gt.setOptional(K,me,"batchingColorTexture"),me._colorsTexture!==null&&gt.setValue(K,"batchingColorTexture",me._colorsTexture,Xe));let Vt=pe.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0)&&W.update(me,pe,Re),(At||Ye.receiveShadow!==me.receiveShadow)&&(Ye.receiveShadow=me.receiveShadow,gt.setValue(K,"receiveShadow",me.receiveShadow)),(he.isMeshStandardMaterial||he.isMeshLambertMaterial||he.isMeshPhongMaterial)&&he.envMap===null&&Q.environment!==null&&(Mt.envMapIntensity.value=Q.environmentIntensity),Mt.dfgLUT!==void 0&&(Mt.dfgLUT.value=vv()),At){if(gt.setValue(K,"toneMappingExposure",A.toneMappingExposure),Ye.needsLights&&nn(Mt,sn),Ke&&he.fog===!0&&we.refreshFogUniforms(Mt,Ke),we.refreshMaterialUniforms(Mt,he,C,O,M.state.transmissionRenderTarget[P.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Gt=g,Jt=0;for(let fn of M.state.lightProbeGridArray)fn.texture!==null&&(Gt.textures[Jt]=fn.texture,Gt.min[Jt]=fn.boundingBox.min,Gt.max[Jt]=fn.boundingBox.max,Gt.resolution[Jt]=fn.resolution,Gt.intensity[Jt]=fn.intensity,Jt++);for(let fn in Gt)Gt[fn].length=Jt;Mt.probesSH.value=Gt.textures,Mt.probesMin.value=Gt.min,Mt.probesMax.value=Gt.max,Mt.probesResolution.value=Gt.resolution,Mt.probesIntensity.value=Gt.intensity}pr.upload(K,Et(Ye),Mt,Xe)}if(he.isShaderMaterial&&he.uniformsNeedUpdate===!0&&(pr.upload(K,Et(Ye),Mt,Xe),he.uniformsNeedUpdate=!1),he.isSpriteMaterial&&gt.setValue(K,"center",me.center),gt.setValue(K,"modelViewMatrix",me.modelViewMatrix),gt.setValue(K,"normalMatrix",me.normalMatrix),gt.setValue(K,"modelMatrix",me.matrixWorld),he.uniformsGroups!==void 0){let Gt=he.uniformsGroups;for(let Jt=0,fn=Gt.length;Jt<fn;Jt++){let si=Gt[Jt];We.update(si,Re),We.bind(si,Re)}}return Re}function nn(P,Q){P.ambientLightColor.needsUpdate=Q,P.sunLights.needsUpdate=Q,P.sunLightShadows.needsUpdate=Q,P.directionalLights.needsUpdate=Q,P.directionalLightShadows.needsUpdate=Q,P.pointLights.needsUpdate=Q,P.pointLightShadows.needsUpdate=Q,P.spotLights.needsUpdate=Q,P.spotLightShadows.needsUpdate=Q,P.rectAreaLights.needsUpdate=Q,P.hemisphereLights.needsUpdate=Q}function wn(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(P,Q,pe){let he=rt.get(P);he.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,he.__autoAllocateDepthBuffer===!1&&(he.__useRenderToTexture=!1),rt.get(P.texture).__webglTexture=Q,rt.get(P.depthTexture).__webglTexture=he.__autoAllocateDepthBuffer?void 0:pe,he.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Q){let pe=rt.get(P);pe.__webglFramebuffer=Q,pe.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(P,Q=0,pe=0){H=P,U=Q,T=pe;let he=null,me=!1,Ke=!1;if(P){let Je=rt.get(P);if(Je.__useDefaultFramebuffer!==void 0){ze.bindFramebuffer(K.FRAMEBUFFER,Je.__webglFramebuffer),$.copy(P.viewport),ce.copy(P.scissor),Pe=P.scissorTest,ze.viewport($),ze.scissor(ce),ze.setScissorTest(Pe),B=-1;return}else if(Je.__webglFramebuffer===void 0)Xe.setupRenderTarget(P);else if(Je.__hasExternalTextures)Xe.rebindTextures(P,rt.get(P.texture).__webglTexture,rt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let bt=P.depthTexture;if(Je.__boundDepthTexture!==bt){if(bt!==null&&rt.has(bt)&&(P.width!==bt.image.width||P.height!==bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(P)}}let it=P.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(Ke=!0);let _t=rt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(_t[Q])?he=_t[Q][pe]:he=_t[Q],me=!0):P.samples>0&&Xe.useMultisampledRTT(P)===!1?he=rt.get(P).__webglMultisampledFramebuffer:Array.isArray(_t)?he=_t[pe]:he=_t,$.copy(P.viewport),ce.copy(P.scissor),Pe=P.scissorTest}else $.copy(V).multiplyScalar(C).round(),ce.copy(X).multiplyScalar(C).round(),Pe=re;if(pe!==0&&(he=F),ze.bindFramebuffer(K.FRAMEBUFFER,he)&&ze.drawBuffers(P,he),ze.viewport($),ze.scissor(ce),ze.setScissorTest(Pe),me){let Je=rt.get(P.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Je.__webglTexture,pe)}else if(Ke){let Je=Q;for(let it=0;it<P.textures.length;it++){let _t=rt.get(P.textures[it]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+it,_t.__webglTexture,pe,Je)}}else if(P!==null&&pe!==0){let Je=rt.get(P.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Je.__webglTexture,pe)}B=-1};function Ln(P){let Q=rt.get(P);return(Q.__readFormat!==P.format||Q.__readType!==P.type)&&(Q.__readFormat=P.format,Q.__readType=P.type,Q.__formatReadable=yt.textureFormatReadable(P.format),Q.__typeReadable=yt.textureTypeReadable(P.type)),Q}this.readRenderTargetPixels=function(P,Q,pe,he,me,Ke,ct,Je=0){if(!(P&&P.isWebGLRenderTarget)){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let it=rt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ct!==void 0&&(it=it[ct]),Array.isArray(it)&&(it=it[0]),it){let _t=ze.getBoundFramebuffer(K.READ_FRAMEBUFFER);ze.bindFramebuffer(K.READ_FRAMEBUFFER,it);try{let bt=P.textures[Je],Ht=bt.format,J=bt.type;P.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Je);let de=Ln(bt);if(de.__formatReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){Pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=P.width-he&&pe>=0&&pe<=P.height-me&&K.readPixels(Q,pe,he,me,Fe.convert(Ht),Fe.convert(J),Ke)}finally{ze.bindFramebuffer(K.READ_FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(P,Q,pe,he,me,Ke,ct,Je=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let it=rt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ct!==void 0&&(it=it[ct]),Array.isArray(it)&&(it=it[0]),it)if(Q>=0&&Q<=P.width-he&&pe>=0&&pe<=P.height-me){let _t=ze.getBoundFramebuffer(K.READ_FRAMEBUFFER);ze.bindFramebuffer(K.READ_FRAMEBUFFER,it);let bt=P.textures[Je],Ht=bt.format,J=bt.type;P.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Je);let de=Ln(bt);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ce=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Ce),K.bufferData(K.PIXEL_PACK_BUFFER,Ke.byteLength,K.STREAM_READ),K.readPixels(Q,pe,he,me,Fe.convert(Ht),Fe.convert(J),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),ze.bindFramebuffer(K.READ_FRAMEBUFFER,_t);let Ve=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await xh(K,Ve,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Ce),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Ke),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(Ce),K.deleteSync(Ve),Ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Q=null,pe=0){let he=Math.pow(2,-pe),me=Math.floor(P.image.width*he),Ke=Math.floor(P.image.height*he),ct=Q!==null?Q.x:0,Je=Q!==null?Q.y:0;Xe.setTexture2D(P,0),ze.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,pe,0,0,ct,Je,me,Ke),ze.unbindTexture()},this.copyTextureToTexture=function(P,Q,pe=null,he=null,me=0,Ke=0){let ct,Je,it,_t,bt,Ht,J,de,Ce,Ve=P.isCompressedTexture?P.mipmaps[Ke]:P.image;if(pe!==null)ct=pe.max.x-pe.min.x,Je=pe.max.y-pe.min.y,it=pe.isBox3?pe.max.z-pe.min.z:1,_t=pe.min.x,bt=pe.min.y,Ht=pe.isBox3?pe.min.z:0;else{let gt=Math.pow(2,-me);ct=Math.floor(P.width*gt),Je=Math.floor(P.height*gt),P.isDataArrayTexture?it=Ve.depth:P.isData3DTexture?it=Math.floor(Ve.depth*gt):it=1,_t=0,bt=0,Ht=0}he!==null?(J=he.x,de=he.y,Ce=he.z):(J=0,de=0,Ce=0);let et=Fe.convert(Q.format),Nt=Fe.convert(Q.type),Ye;Q.isData3DTexture?(Xe.setTexture3D(Q,0),Ye=K.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Xe.setTexture2DArray(Q,0),Ye=K.TEXTURE_2D_ARRAY):(Xe.setTexture2D(Q,0),Ye=K.TEXTURE_2D),ze.activeTexture(K.TEXTURE0),ze.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,Q.flipY),ze.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),ze.pixelStorei(K.UNPACK_ALIGNMENT,Q.unpackAlignment);let Be=ze.getParameter(K.UNPACK_ROW_LENGTH),ye=ze.getParameter(K.UNPACK_IMAGE_HEIGHT),mt=ze.getParameter(K.UNPACK_SKIP_PIXELS),Re=ze.getParameter(K.UNPACK_SKIP_ROWS),Ct=ze.getParameter(K.UNPACK_SKIP_IMAGES);ze.pixelStorei(K.UNPACK_ROW_LENGTH,Ve.width),ze.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ve.height),ze.pixelStorei(K.UNPACK_SKIP_PIXELS,_t),ze.pixelStorei(K.UNPACK_SKIP_ROWS,bt),ze.pixelStorei(K.UNPACK_SKIP_IMAGES,Ht);let At=P.isDataArrayTexture||P.isData3DTexture,sn=Q.isDataArrayTexture||Q.isData3DTexture;if(P.isDepthTexture){let gt=rt.get(P),Mt=rt.get(Q),Vt=rt.get(gt.__renderTarget),Gt=rt.get(Mt.__renderTarget);ze.bindFramebuffer(K.READ_FRAMEBUFFER,Vt.__webglFramebuffer),ze.bindFramebuffer(K.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Jt=0;Jt<it;Jt++)At&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,rt.get(P).__webglTexture,me,Ht+Jt),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,rt.get(Q).__webglTexture,Ke,Ce+Jt)),K.blitFramebuffer(_t,bt,_t+ct,bt+Je,J,de,J+ct,de+Je,K.DEPTH_BUFFER_BIT,K.NEAREST);ze.bindFramebuffer(K.READ_FRAMEBUFFER,null),ze.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(me!==0||P.isRenderTargetTexture||rt.has(P)){let gt=rt.get(P),Mt=rt.get(Q);ze.bindFramebuffer(K.READ_FRAMEBUFFER,k),ze.bindFramebuffer(K.DRAW_FRAMEBUFFER,q);for(let Vt=0;Vt<it;Vt++)At?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,gt.__webglTexture,me,Ht+Vt):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,gt.__webglTexture,me),sn?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Mt.__webglTexture,Ke,Ce+Vt):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Mt.__webglTexture,Ke),me!==0?K.blitFramebuffer(_t,bt,_t+ct,bt+Je,J,de,J+ct,de+Je,K.COLOR_BUFFER_BIT,K.NEAREST):sn?K.copyTexSubImage3D(Ye,Ke,J,de,Ce+Vt,_t,bt,ct,Je):K.copyTexSubImage2D(Ye,Ke,J,de,_t,bt,ct,Je);ze.bindFramebuffer(K.READ_FRAMEBUFFER,null),ze.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else sn?P.isDataTexture||P.isData3DTexture?K.texSubImage3D(Ye,Ke,J,de,Ce,ct,Je,it,et,Nt,Ve.data):Q.isCompressedArrayTexture?K.compressedTexSubImage3D(Ye,Ke,J,de,Ce,Ve.width,Ve.height,it,et,Ve.data):K.texSubImage3D(Ye,Ke,J,de,Ce,ct,Je,it,et,Nt,Ve):P.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Ke,J,de,ct,Je,et,Nt,Ve.data):P.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Ke,J,de,Ve.width,Ve.height,et,Ve.data):K.texSubImage2D(K.TEXTURE_2D,Ke,J,de,ct,Je,et,Nt,Ve);ze.pixelStorei(K.UNPACK_ROW_LENGTH,Be),ze.pixelStorei(K.UNPACK_IMAGE_HEIGHT,ye),ze.pixelStorei(K.UNPACK_SKIP_PIXELS,mt),ze.pixelStorei(K.UNPACK_SKIP_ROWS,Re),ze.pixelStorei(K.UNPACK_SKIP_IMAGES,Ct),Ke===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&K.generateMipmap(Ye),ze.unbindTexture()},this.initRenderTarget=function(P){rt.get(P).__webglFramebuffer===void 0&&Xe.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Xe.setTextureCube(P,0):P.isData3DTexture?Xe.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Xe.setTexture2DArray(P,0):Xe.setTexture2D(P,0),ze.unbindTexture()},this.resetState=function(){U=0,T=0,H=null,ze.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(e),t.unpackColorSpace=qt._getUnpackColorSpace()}};var nd=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;zt.common+=`
`+nd;zt.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var j=(i=0,e=0,t=0)=>new fe(i,e,t),Ee=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ut=(i,e,t)=>i+(e-i)*t,te=(i=0,e=1)=>i+Math.random()*(e-i),Qt=(i,e)=>1-Math.exp(-i*e),cn=/OculusBrowser|Quest|Pico/i.test(navigator.userAgent),un=!cn&&matchMedia("(pointer: coarse)").matches,vr=!cn&&!un,xv={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},sd={},fs=async i=>{let e=await fetch("assets/"+i);if(!e.ok)throw Error(i);return e},gl=async(i="shapes.bin")=>{let e=await fs(i),t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=4+n+(4-n%4)%4;for(let a in s)sd[a]={...s[a],buf:t,start:r}},da=(i,e)=>{let t=sd[i],n=t[e];return new xv[n[0]](t.buf,t.start+n[1],n[2])},_i=(i,e)=>{let t=e?new On:new Yt;return t.setAttribute("position",new an(da(i,"pos"),3)),t.setAttribute("nor",new an(da(i,"nor"),4,!0)),t.setAttribute("mat",new an(da(i,"mat"),4,!0)),t.setAttribute("uv",new an(da(i,"uv"),2)),t.setIndex(new an(da(i,"idx"),1)),t},qn=async(i,{srgb:e=!0,repeat:t=!1,size:n=0,aniso:s=8}={})=>{let r=await(await fs(i)).blob(),a={colorSpaceConversion:"none",premultiplyAlpha:"none"};n&&Object.assign(a,{resizeWidth:n[0]||n,resizeHeight:n[1]||n,resizeQuality:"high"});let l=new Un(await createImageBitmap(r,a));return l.flipY=!1,e&&(l.colorSpace=Mn),t&&(l.wrapS=l.wrapT=rr),l.anisotropy=s,l.needsUpdate=!0,l},fa=(()=>{try{return localStorage.getItem("air-eve")==="1"}catch{return!1}})(),yv=[["const vec3 SC=vec3(3.5,3.12,2.55), HZ=vec3(.50,.62,.76), ZN=vec3(.075,.175,.42);","const vec3 SC=vec3(4.2,2.25,1.02), HZ=vec3(.66,.47,.42), ZN=vec3(.085,.135,.31);"],["vec3(.62,.42,.20)*(pow(s,5.)*.45","vec3(1.25,.52,.13)*(pow(s,4.)*.75"],["vec3(.17,.19,.13),vec3(.36,.47,.66)","vec3(.19,.155,.12),vec3(.34,.34,.50)"],["vec3(1.95,1.76,1.46)","vec3(1.95,1.22,.72)"],["vec3(1.95,1.76,1.40)","vec3(2.05,1.22,.66)"],["vec3(.34,.42,.58)","vec3(.34,.33,.46)"],["vec3(.34,.42,.50)","vec3(.34,.33,.42)"],["vec3(1.62,1.46,1.24)","vec3(2.0,1.05,.52)"],["vec3(.30,.38,.52)","vec3(.33,.30,.43)"],["vec3(1.05,1.05,1.06)+vec3(.5,.35,.2)","vec3(1.05,.66,.52)+vec3(1.1,.42,.1)"],["vec3(.86,.89,.93)","vec3(.80,.66,.60)"],["vec3(1.,.9,.72)","vec3(1.,.62,.28)"]],id=i=>{if(fa)for(let[e,t]of yv)i=i.replaceAll(e,t);return i},Ji=(fa?j(-.66,.2,.47):j(-.5,.52,.36)).normalize(),ui={uSun:{value:Ji},uO:{value:j()},uT:{value:0},uWhite:{value:0},uGlow:{value:new Bt(0,0,0)}},_v=`uniform vec3 uSun,uO,uGlow; uniform float uT,uWhite;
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
`,Ft=(i,e,t,n={})=>new _n({side:n.side??Ui,transparent:!!n.blend,depthWrite:n.write??!n.blend,depthTest:n.test??!0,blending:n.blend||Sn,...n.blend===In?{blendSrc:Qr,blendDst:dr,blendSrcAlpha:Qr,blendDstAlpha:dr}:{},uniforms:{...ui,...n.u},vertexShader:id(`uniform vec3 uO; uniform float uT; varying vec3 vP; ${i} ${n.vdef||""} void main(){ ${e} gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); ${n.vend||""} }`),fragmentShader:id(`${n.prec||""}${_v} varying vec3 vP; ${i}
#include <common>
${n.def||""}
void main(){ vec3 c=vec3(0.); float al=1.; ${t} gl_FragColor=vec4(c,al);
${n.data?"":"#include <colorspace_fragment>"}
${n.end||""} }`)}),bi=(i,e)=>{let t=new On,n=new yn(1,1),s={g:t};t.index=n.index,t.setAttribute("position",n.attributes.position);for(let[r,a]of Object.entries(e))s[r]=new vn(new Float32Array(i*a),a),s[r].setUsage(Hn),t.setAttribute(r,s[r]);return t.instanceCount=0,s},Qi="gl_FragColor.rgb*=gl_FragColor.a;";var ji=j(3226,8,3533),bv=1500;async function rd(i,e,t){let n=await(await fs("land.bin")).arrayBuffer(),s=new Int16Array(n,0,257*257),r=new Int16Array(n,257*257*2,16641),a=24576,l=98304;e();let u=(Z,O,C,Y,ee)=>{let V=Ee((Y/C+.5)*(O-1),0,O-1.001),X=Ee((ee/C+.5)*(O-1),0,O-1.001),re=Math.floor(V),_e=Math.floor(X),Le=V-re,Ue=X-_e,ue=_e*O+re;return((Z[ue]*(1-Le)+Z[ue+1]*Le)*(1-Ue)+(Z[ue+O]*(1-Le)+Z[ue+O+1]*Le)*Ue)/10},h=(Z,O)=>Math.abs(Z)<a/2&&Math.abs(O)<a/2?u(s,257,a,Z,O):u(r,129,l,Z,O),p=new ht(new Zr(1,48,32),Ft("","vP=position*100.;","vec3 d=normalize(vP); c=sky(d); float s=dot(d,uSun); c+=vec3(1.,.9,.72)*(smoothstep(.99955,.9998,s)*26.+pow(max(s,0.),900.)*2.2+pow(max(s,0.),120.)*.35); if(d.y>.02){ vec2 q=d.xz/(d.y+.16); float n=ns(vec3(q*vec2(1.1,3.2)+vec2(4.,1.),1.))*.55+ns(vec3(q*vec2(2.7,8.)+7.,4.))*.3+ns(vec3(q*vec2(6.,19.)+3.,2.))*.15; float w=smoothstep(.52,.86,n+.16*ns(vec3(q*.55,9.)))*smoothstep(.03,.3,d.y)*.42; c=mix(c,vec3(1.05,1.05,1.06)+vec3(.5,.35,.2)*pow(max(s,0.),6.),w); } c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:Pn,write:!1,data:!vr||t.lightSky,vend:"gl_Position.z=gl_Position.w*.99999;"}));if(p.renderOrder=-4,p.frustumCulled=!1,i.add(p),!vr||t.lightSky){let Z=new Ns(1024,{type:jn}),O=new vi,C=new us(1,1e3,Z),Y=p.material;O.add(p),C.update(t,O),i.add(p),Y.dispose(),p.material=Ft("","vP=position*100.;","vec3 d=normalize(vP); c=textureCube(uC,d).rgb; float s=dot(d,uSun); c+=vec3(1.,.9,.72)*smoothstep(.99955,.9998,s)*26.; c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:Pn,write:!1,vend:"gl_Position.z=gl_Position.w*.99999;",def:"uniform samplerCube uC;",u:{uC:{value:Z.texture}}})}let c=(()=>{let Z=77;return()=>(Z=Z*16807%2147483647)/2147483647})(),o=[],_=(Z,O,C,Y)=>{let ee=bv+(c()-.5)*180;for(let V=0;V<Y;V++){let X=c()*6.28,re=V?C*(.35+.5*c()):0,_e=C*(V?.62+.5*c():1.15);o.push({x:Z+Math.cos(X)*re,z:O+Math.sin(X)*re,y:ee+_e*.23,s:_e,id:Math.floor(c()*8),m:c()<.5?-1:1})}},f=cn||un?52:84;for(let Z=0;Z<f;Z++){let O=c(),C=ut(-10500,5200,O)+(c()-.5)*13e3,Y=ut(-11200,5600,O)+(c()-.5)*13e3,ee=Math.abs((C+9200)*.7-(Y+9900)*.62);_(C,Y,420+c()*780*(ee<700?.55:1),cn?2+Math.floor(c()*2):3+Math.floor(c()*3))}for(let Z=0;Z<(vr?130:70);Z++){let O=c()*6.28,C=15e3+c()*26e3;_(Math.cos(O)*C-2e3,Math.sin(O)*C-2e3,1100+c()*2100,1+(c()<.4))}let E=36e3,v=document.createElement("canvas");v.width=v.height=1024;let d=v.getContext("2d");d.fillStyle="#fff",d.fillRect(0,0,1024,1024);for(let Z of o){let O=(Z.y-60)/Ji.y,C=((Z.x-Ji.x*O)/E+.5)*1024,Y=((Z.z-Ji.z*O)/E+.5)*1024,ee=Z.s*.4/E*1024,V=d.createRadialGradient(C,Y,ee*.25,C,Y,ee);V.addColorStop(0,"rgba(0,0,0,.62)"),V.addColorStop(.7,"rgba(0,0,0,.38)"),V.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=V,d.fillRect(C-ee,Y-ee,ee*2,ee*2)}let y=new Di(v);y.flipY=!1;let b=cn||un,g=(Z,O)=>qn("land_"+Z+".webp",{size:O,aniso:b?4:12}).then(C=>(e(),C)),[x,M,m,S,I,A]=await Promise.all([g("nw",un?2048:0),g("se",un?2048:0),g("ne",0),g("sw",b?2048:0),g("far",b?1024:0),g("mid",b?2048:0)]),D=`vec3 w=vP+uO; vec3 t=texture2D(uA,vU).rgb; float d=length(vP); float n1=ns(vec3(w.xz*.09,1.)), n2=ns(vec3(w.xz*.41,3.)); float k=1.-smoothstep(400.,3200.,d); t*=1.+k*((n1-.5)*.34+(n2-.5)*.42); float sh=mix(1.,texture2D(uS,w.xz/${E}.+.5).r,step(abs(w.x),${E/2}.)*step(abs(w.z),${E/2}.)); float l=dot(t,vec3(.3,.5,.2)); float water=smoothstep(.0,.03,t.b-t.r*1.1)*smoothstep(.14,.05,l)*uW*.16; { float fo=smoothstep(.0,.03,t.b-t.r*1.05)*smoothstep(.17,.07,l); t=mix(t,vec3(l)*vec3(.62,1.08,.50),fo*.75); } vec3 r=reflect(normalize(vP),vec3(0.,1.,0.)); c=t*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*1.08; c=mix(c,vec3(.02,.05,.07)+sky(r)*(.12+.88*pow(1.-max(r.y,0.),5.))+vec3(5.,4.3,3.2)*pow(max(dot(r,uSun),0.),260.)*sh,water*.8); c=air(c,vP);`,L=[],F=(Z,O,C,Y,ee,V,X,re=1)=>{let _e=[],Le=[],Ue=[];for(let ke=0;ke<=ee;ke++)for(let De=0;De<=ee;De++){let qe=O+De/ee*Y,Qe=C+ke/ee*Y;_e.push(qe,V(qe,Qe),Qe),Le.push(De/ee,ke/ee)}for(let ke=0;ke<ee;ke++)for(let De=0;De<ee;De++){let qe=O+(De+.5)/ee*Y,Qe=C+(ke+.5)/ee*Y;if(X&&Math.abs(qe)<X&&Math.abs(Qe)<X)continue;let je=ke*(ee+1)+De;Ue.push(je,je+ee+1,je+1,je+1,je+ee+1,je+ee+2)}let ue=new Yt;ue.setAttribute("position",new St(_e,3)),ue.setAttribute("uv",new St(Le,2)),ue.setIndex(Ue);let Ae=new ht(ue,Ft("varying vec2 vU;","vP=position-uO; vU=uv;",D,{def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:Z},uS:{value:y},uW:{value:re}},vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*1.1,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}));return Ae.frustumCulled=!1,Ae.renderOrder=-5,Ae.box=[j(O+Y/2,60,C+Y/2),Y*.72],i.add(Ae),L.push(Ae),Ae},k=a/2,q=b?48:96,U=[F(x,-k,-k,k,q,h),F(m,0,-k,k,q,h),F(S,-k,0,k,q,h),F(M,0,0,k,q,h),F(A,-a,-a,a*2,64,(Z,O)=>h(Z,O)-(Math.abs(Z)<=k+10&&Math.abs(O)<=k+10?4:0),k,0),F(I,-l/2,-l/2,l,64,(Z,O)=>h(Z,O)-(Math.abs(Z)<=a+10&&Math.abs(O)<=a+10?9:0),a,0)],[T,H]=await Promise.all([qn("clouds_a.webp",{srgb:!1}),qn("clouds_b.webp",{srgb:!1})]);e();let B=bi(o.length,{iP:4,iD:2}),G=new ht(B.g,Ft("varying vec2 vU,vS; varying vec3 vL; varying float vA;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); vP=q+(r*position.x+o*position.y)*iP.w; vec2 u=position.xy*vec2(iD.y,-1.)*.985+.5; vU=(vec2(mod(iD.x,4.),floor(iD.x/4.))+u)/vec2(4.,2.); vL=vec3(dot(uSun,r)*iD.y,dot(uSun,o),dot(uSun,f)); float d=length(q); vA=smoothstep(iP.w*.10,iP.w*.55,d);","vec4 a=texture2D(uA,vU); al=a.a*vA; if(al<.006) discard; vec3 b=texture2D(uB,vU).rgb; vec3 w=vL*vL; float s=w.x*(vL.x>0.?a.r:a.g)+w.y*(vL.y>0.?a.b:b.r)+w.z*(vL.z>0.?b.g:b.b); vec3 d=normalize(vP); float fw=pow(max(dot(d,uSun),0.),6.); c=vec3(1.62,1.46,1.24)*s*(1.+fw*.8*(1.-a.a))+vec3(.30,.38,.52)*(a.b*.75+.25)+vec3(.13,.14,.11)*b.r; c=air(c,vP);",{blend:In,vdef:"attribute vec4 iP; attribute vec2 iD; uniform vec3 uSun;",def:"uniform sampler2D uA,uB;",u:{uA:{value:T},uB:{value:H}},end:Qi}));G.frustumCulled=!1,G.renderOrder=2,i.add(G);let $=0,ce=new Zi,Pe=new Tt,se=new as,N={lands:L,h,C:o,skin:D,shade:y,photo2(){let ee=Object.assign(document.createElement("canvas"),{width:720,height:720}),V=ee.getContext("2d"),X=(ue,Ae)=>[(ue- -6200)/10600*720,(Ae-700)/10600*720],re=k/10600*720;for(let[ue,Ae,ke]of[[S,-k,0],[M,0,0]])V.drawImage(ue.image,...X(Ae,ke),re+1,re+1);V.globalCompositeOperation="saturation",V.fillStyle="#777",V.globalAlpha=.75,V.fillRect(0,0,720,720),V.globalAlpha=.55,V.globalCompositeOperation="soft-light",V.fillStyle="#ffe9b8",V.fillRect(0,0,720,720),V.globalAlpha=.26,V.globalCompositeOperation="screen",V.fillStyle="#e8d6a8",V.fillRect(0,0,720,720),V.globalAlpha=1,V.globalCompositeOperation="source-over";let _e=[[-3700,6190],[-3157,6096],[-2550,6319],[1160,6266],[2172,5461],[2870,4895]].map(ue=>X(...ue));V.strokeStyle="#c3240f",V.lineWidth=9,V.lineCap="round",V.setLineDash([24,17]),V.beginPath(),_e.forEach((ue,Ae)=>Ae?V.lineTo(...ue):V.moveTo(...ue)),V.stroke(),V.setLineDash([]);let Le=_e[0],Ue=_e[5];V.lineWidth=10,V.beginPath(),V.ellipse(Ue[0]+14,Ue[1]-12,40,36,.3,.2,6.6),V.stroke(),V.fillStyle="#c3240f";for(let ue=0;ue<4;ue++)V.fillRect(Le[0]-26-ue*36,Le[1]-15-(ue===0?8:0),30,30+(ue===0?8:0));return{c:ee,a:[Le[0]-20,Le[1]],b:Ue,N:720}},share:1,clouds:G,photo3(){let O=Object.assign(document.createElement("canvas"),{width:720,height:720}),C=O.getContext("2d"),Y=-3650,ee=5375,V=2800,X=k/V*720;C.drawImage(S.image,(-k-Y)/V*720,-ee/V*720,X,X),C.globalCompositeOperation="soft-light",C.globalAlpha=.5,C.fillStyle="#ffe9b8",C.fillRect(0,0,720,720),C.globalCompositeOperation="source-over",C.globalAlpha=1;let re=720/2,_e=720/2,Le=720/V;C.fillStyle="#b9b2a0",C.fillRect(re-292*Le,_e-172*Le,584*Le,344*Le),C.fillStyle="#4b463d";for(let[Ue,ue,Ae,ke]of[[-170,48,62,27],[-170,-30,62,27],[-48,48,42,24],[-48,-30,42,24],[50,40,23,24],[42,-42,31,11],[122,62,11,31]])C.fillRect(re+(Ue-Ae)*Le,_e+(ue-ke)*Le,Ae*2*Le,ke*2*Le);for(let[Ue,ue,Ae]of[[212,88,28],[212,18,28],[148,-48,13],[184,-48,13],[148,-86,13],[184,-86,13]])C.beginPath(),C.arc(re+Ue*Le,_e+ue*Le,Ae*Le,0,7),C.fill();return C.strokeStyle="#c3240f",C.lineWidth=10,C.beginPath(),C.ellipse(re,_e,112,84,.1,.2,6.6),C.stroke(),{c:O,a:[re,_e],b:[re,_e],N:720}},photo4(){let O=Object.assign(document.createElement("canvas"),{width:720,height:720}),C=O.getContext("2d"),Y=C.createLinearGradient(0,0,0,720);Y.addColorStop(0,"#7d9a97"),Y.addColorStop(1,"#4e6f78"),C.fillStyle=Y,C.fillRect(0,0,720,720),C.strokeStyle="rgba(230,240,235,.16)",C.lineWidth=2;for(let re=0;re<150;re++){let _e=Math.random()*720,Le=190+Math.random()*530;C.beginPath(),C.moveTo(_e,Le),C.quadraticCurveTo(_e+14,Le-5,_e+30,Le),C.stroke()}let ee=re=>{C.beginPath(),C.moveTo(0,0),C.lineTo(0,150+re);for(let _e=0;_e<=720;_e+=24)C.lineTo(_e,150+re+Math.sin(_e*.013)*26+Math.sin(_e*.041)*7);C.lineTo(720,0),C.closePath()};C.fillStyle="#e2d3a4",ee(20),C.fill(),C.save(),ee(0),C.clip(),C.drawImage(x.image,900,900,1500,460,0,0,720,221),C.restore();let V=[430,600],X=[340,190];C.strokeStyle=C.fillStyle="#c3240f",C.lineWidth=9,C.lineCap="round",C.setLineDash([24,18]),C.beginPath(),C.moveTo(V[0]-8,V[1]-60),C.lineTo(X[0]+8,X[1]+40),C.stroke(),C.setLineDash([]);for(let[re,_e]of[[0,0],[-60,28],[60,30],[-26,56],[32,62]])C.beginPath(),C.moveTo(V[0]+re,V[1]+_e-34),C.lineTo(V[0]+re+11,V[1]+_e-12),C.lineTo(V[0]+re+9,V[1]+_e+16),C.lineTo(V[0]+re-9,V[1]+_e+16),C.lineTo(V[0]+re-11,V[1]+_e-12),C.fill();return C.beginPath(),C.ellipse(X[0],X[1]-8,88,38,0,.2,6.6),C.stroke(),{c:O,a:V,b:X,N:720}},photo(){let ee=Object.assign(document.createElement("canvas"),{width:720,height:720}),V=ee.getContext("2d"),X=(Ue,ue)=>[(Ue- -11200)/17200*720,(ue- -11600)/17200*720],re=k/17200*720;for(let[Ue,ue,Ae]of[[x,-k,-k],[m,0,-k],[S,-k,0],[M,0,0]])V.drawImage(Ue.image,...X(ue,Ae),re+1,re+1);V.globalCompositeOperation="saturation",V.fillStyle="#777",V.globalAlpha=.75,V.fillRect(0,0,720,720),V.globalAlpha=.55,V.globalCompositeOperation="soft-light",V.fillStyle="#ffe9b8",V.fillRect(0,0,720,720),V.globalAlpha=.26,V.globalCompositeOperation="screen",V.fillStyle="#e8d6a8",V.fillRect(0,0,720,720),V.globalAlpha=1,V.globalCompositeOperation="source-over";let _e=X(-9200,-9900),Le=X(ji.x,ji.z);return V.strokeStyle="#c3240f",V.lineWidth=9,V.lineCap="round",V.setLineDash([26,20]),V.beginPath(),V.moveTo(..._e),V.lineTo(Le[0]-40,Le[1]-43),V.stroke(),V.setLineDash([]),V.lineWidth=10,V.beginPath(),V.ellipse(Le[0],Le[1],50,44,.3,.2,6.6),V.stroke(),V.save(),V.translate(_e[0]+30,_e[1]+32),V.rotate(Math.atan2(Le[1]-_e[1],Le[0]-_e[0])),V.fillStyle="#c3240f",V.fillRect(-9,-48,18,96),V.fillRect(-44,-8,84,16),V.fillRect(-46,-20,13,40),V.restore(),{c:ee,a:_e,b:Le,N:720}},inside(Z){let O=0;for(let C of o){let Y=Z.x-C.x,ee=Z.z-C.z,V=C.s*.33;if(Math.abs(Y)>V||Math.abs(ee)>V)continue;let X=(Z.y-C.y+C.s*.02)*1.35,re=Math.hypot(Y,X,ee)/V;re<1&&(O=Math.max(O,Math.min(1,(1-re)*2.6)))}return O},update(Z,O,C){Pe.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),ce.setFromProjectionMatrix(Pe);for(let ee of U)se.center.copy(ee.box[0]).sub(O),se.radius=ee.box[1],ee.visible=N.noland?!1:C.isXR?!0:ce.intersectsSphere(se);if(p.position.set(0,0,0),$-- >0)return;$=6;for(let ee of o)ee.d=(ee.x-O.x)**2+(ee.y-O.y)**2+(ee.z-O.z)**2;o.sort((ee,V)=>V.d-ee.d);let Y=0;for(let ee of o)N.share<1&&(ee.id*37+Math.round(ee.s))%100>N.share*100||(B.iP.setXYZW(Y,ee.x,ee.y,ee.z,ee.s),B.iD.setXY(Y++,ee.id,ee.m));B.g.instanceCount=Y,B.iP.needsUpdate=B.iD.needsUpdate=!0}};return N}var wt={loco:{car:!0,name:"\u05D4\u05E7\u05D8\u05E8",len:28.4,span:15,mid:[0,3,-3],hits:[[0,2.9,-4.4,1.6,2,9.3,"body"],[0,2.4,9.3,1.75,2,4.7,"body"]]},box:{car:!0,len:13,span:7,mid:[0,2.7,0],hits:[[0,2.5,0,1.75,2.2,6.1,"body"]]},fuel:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.7,0,1.6,2,6.1,"body"]]},flat:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.5,0,1.9,2,6.1,"body"]]},flak:{car:!0,len:13,span:7,mid:[0,3,0],hits:[[0,2.5,0,1.8,2.2,6.1,"body"]]},jeep:{car:!0,len:5.2,span:3,mid:[0,1.2,0],hits:[[0,1.1,0,1.2,1.2,2.6,"body"]]},truck:{car:!0,len:9.4,span:5,mid:[0,1.9,0],hits:[[0,2,0,1.6,2.1,4.7,"body"]]},half:{car:!0,len:8.2,span:4.5,mid:[0,1.5,0],hits:[[0,1.5,0,1.6,1.6,4.1,"body"]]},scout:{car:!0,len:6.6,span:4,mid:[0,1.5,0],hits:[[0,1.4,0,1.5,1.5,3.3,"body"]]},panz:{car:!0,len:8,span:5,mid:[0,1.6,0],hits:[[0,1.5,0,1.9,1.6,3.9,"body"]]},post:{car:!0,len:4,span:3,mid:[0,1.4,0],hits:[[0,1.5,0,1.6,1.6,2,"body"]]},p51:{props:[[0,-.2,-2.91,1.42]],eye:[0,.52,.7],name:"\u05DE\u05D5\u05E1\u05D8\u05E0\u05D2 P-51",max:190,roll:1.75,turn:.92,hull:100,rockets:6,guns:[[-2.45,-.95,-1.2],[-2.2,-.95,-1.2],[2.2,-.95,-1.2],[2.45,-.95,-1.2]],note:"\u05D4\u05DE\u05D4\u05D9\u05E8 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#16181a"},spit:{props:[[0,2.03,-4.33,1.55]],eye:[0,2.72,.02],name:"\u05E1\u05E4\u05D9\u05D8\u05E4\u05D9\u05D9\u05E8",max:172,roll:2.25,turn:1.12,hull:85,rockets:4,guns:[[-2.1,-.95,-2.2],[2.1,-.95,-2.2],[-3.1,-.9,-1.4],[3.1,-.9,-1.4]],note:"\u05D4\u05D6\u05E8\u05D9\u05D6 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#1a1613"},f6f:{props:[[0,2.43,-3.68,1.98]],eye:[0,3.6,.16],name:"\u05D4\u05DC\u05E7\u05D8 F6F",max:160,roll:1.5,turn:.86,hull:150,rockets:8,guns:[[-2.6,-1.35,-1.4],[-2.3,-1.35,-1.4],[2.3,-1.35,-1.4],[2.6,-1.35,-1.4]],note:"\u05D4\u05D7\u05D6\u05E7 \u05D1\u05D9\u05D5\u05EA\u05E8, 8 \u05E8\u05E7\u05D8\u05D5\u05EA",blade:"#121314"},fw:{props:[[0,.19,-2.55,1.65]],eng:[[0,.2,-2]],span:5.25,len:[-2.6,5],hits:[[0,.35,.9,.75,.85,3.6,"body"],[0,-.1,-.2,5.1,.4,1.1,"wing"]],mid:[0,.2,.5],hp:28},bf:{props:[[0,1.87,-3.47,1.5]],eng:[[0,1.9,-2.6]],span:4.96,len:[-3.8,4.9],hits:[[0,2,.2,.7,.85,4,"body"],[0,1.65,-.7,4.9,.4,1.1,"wing"]],mid:[0,1.9,0],hp:24},he:{props:[[-2.71,-.46,-7.72,1.68],[2.63,-.46,-7.72,1.68]],eng:[[-2.7,-.4,-6],[2.65,-.4,-6]],span:11.3,len:[-8.8,8.2],hits:[[-2.7,-.4,-5.6,.95,.95,2.1,"e0"],[2.65,-.4,-5.6,.95,.95,2.1,"e1"],[0,.5,0,1.05,1.35,8.3,"body"],[-6.2,.1,-3.6,5.2,.5,1.9,"w0"],[6.2,.1,-3.6,5.2,.5,1.9,"w1"]],mid:[0,.2,0],guns:[[0,2.1,-.4],[0,-1.3,0]]},ju:{props:[[-2.69,-.2,-5.98,1.84],[2.69,-.2,-5.98,1.84]],eng:[[-2.7,-.1,-4.6],[2.7,-.1,-4.6]],span:10,len:[-6.7,7.8],hits:[[-2.7,-.15,-4,.95,.95,2.2,"e0"],[2.7,-.15,-4,.95,.95,2.2,"e1"],[0,.3,.5,1,1.2,7.2,"body"],[-5.8,.2,-1.6,4.6,.5,2,"w0"],[5.8,.2,-1.6,4.6,.5,2,"w1"]],mid:[0,.2,0],guns:[[0,1.4,-3],[0,-1,-3]]}},Kt=1.6,ei=1.35,ad={he:1.9,ju:1.9,fw:1.5,bf:1.5};for(let i in ad){let e=wt[i],t=ad[i],n=s=>s.map(r=>r.map(a=>typeof a=="number"?a*t:a));e.size=t,e.eng0=e.eng,e.eng=n(e.eng),e.span*=t,e.len=e.len.map(s=>s*t),e.hits=n(e.hits),e.mid=e.mid.map(s=>s*t),e.guns&&(e.guns=n(e.guns))}for(let i in wt){let e=wt[i],t=["loco","box","fuel","flat","flak"].includes(i)?Kt:e.car?ei:1;t!==1&&(e.len*=t,e.span*=t,e.mid=e.mid.map(n=>n*t),e.hits=e.hits.map(n=>n.map(s=>typeof s=="number"?s*t:s)))}var vl=i=>`vec4 q=texture2D(uA,vU); vec3 t=q.rgb; vec3 n=normalize(gl_FrontFacing?vN:-vN); float g=vM.y, n1=ns(vL*3.1), n2=ns(vL*vec3(21.,21.,7.)); t*=.90+.2*n1; t=mix(t,t*.72,smoothstep(.62,.9,n2)*.5); float soot=vD.y*smoothstep(1.4,.2,abs(vS))*(.55+.45*n1); t=mix(t,vec3(.012),clamp(soot,0.,.93)); float bright=dot(t,vec3(.33)); ${i?"float olive=smoothstep(.25,.5,vD.w+uUp)*smoothstep(.42,.36,abs(vL.x))*step(vL.z,uZ); t=mix(t,vec3(.062,.068,.034)*(.75+.5*n1),olive*.96);":""} float ro=mix(${i?".42,.55":".40,.52"},n2); vec3 f0=vec3(.045)+t*smoothstep(.45,.75,bright)*.25; if(g>.5){ t=vec3(.02,.03,.035); ro=.08; f0=vec3(.16); } c=lit(vP,n,t,ro,f0,vA,1.)+vec3(1.,.8,.5)*vD.z; ${i?"":"c=air(c,vP);"}`;async function od(i,e){let t=Object.keys(wt).filter(y=>!wt[y].car),n={},s={};await Promise.all(t.map(async y=>{n[y]=await qn(y+".webp",{size:cn&&y in{p51:1,spit:1,f6f:1}?1024:0}),e()}));let r="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; float part=floor(mat.x*255.+.5); vM=vec2(part,mat.y); vD=dm; vS=uE.y>.5?min(abs(position.x-uE.x),abs(position.x+uE.x))+max(0.,uE.z-position.z)*.2:position.x*1.5;",a="float br=floor(dm.x+.5); bool off=dm.w>.5?abs(part-dm.w)>.5:((part>.5&&part<1.5&&mod(br,2.)>.5)||(part>1.5&&br>1.5)); if(off) gl_Position=vec4(2.,2.,2.,0.);",l={};for(let y of t){let b=wt[y],g=b.eng0,x={uK:{value:{he:.42,ju:.72,fw:.8,bf:.8}[y]||1},uA:{value:n[y]},uE:{value:j(g?.length===2?2.7:0,g?.length===2?1:0,g?.[0][2]||0)}};l[y]=["","_low"].map(M=>{let m=_i(y+M,!0),S=14,I={};for(let D of["r0","r1","r2","dm"])I[D]=new vn(new Float32Array(S*4),4),I[D].setUsage(Hn),m.setAttribute(D,I[D]);m.instanceCount=0;let A=new ht(m,Ft("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",r,vl(!1).replace("t*=.90","t*=uK; t*=.90"),{side:Wt,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm; uniform vec3 uE;",def:"uniform sampler2D uA; uniform float uK;",u:x,vend:a}));return A.frustumCulled=!1,A.renderOrder=-6,i.add(A),{g:m,t:I,m:A,n:0,N:S}})}let u=bi(48,{r0:4,r1:4,r2:4,col:4}),h=new ht(u.g,Ft("varying vec2 vU; varying vec4 vC;","mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position*2.,1.)).xyz; vU=position.xy*2.; vC=col;","float r=length(vU); if(r>1.||r<.07) discard; float a=atan(vU.y,vU.x); float b=.5+.5*cos(a*3.+vC.w); float w=mix(.075,.26,pow(b,3.)*(.5+.5*sin(uT*2.1+vC.w))); w*=smoothstep(1.,.96,r)*(.55+.45*smoothstep(.95,.2,r)); vec3 v=normalize(vP); c=mix(vC.rgb,vec3(.85,.62,.06),smoothstep(.90,.92,r)); c=c*(vec3(.5,.6,.75)+SC*.5)+SC*.35*pow(abs(sin(a+uT*.7)),40.)*.35; al=w; c=air(c,vP);",{blend:Sn,side:Wt,vdef:"attribute vec4 r0,r1,r2,col;"}));h.frustumCulled=!1,h.renderOrder=4,i.add(h);let p=0,c=new Tt,o=j(1,1,1),_=j(),f=new Tt,E=(y,b,g)=>{let x=g.elements;y.r0.setXYZW(b,x[0],x[4],x[8],x[12]),y.r1.setXYZW(b,x[1],x[5],x[9],x[13]),y.r2.setXYZW(b,x[2],x[6],x[10],x[14])},v=new Bt("#1a1a1a"),d={};for(let y of["p51","spit","f6f"]){let b=new ht(_i(y+"_own"),Ft("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=vec4(0.,uSoot*smoothstep(1.2,-2.5,position.z),0.,nor.y); vS=position.x*.8;",vl(!0),{vdef:"attribute vec4 nor,mat; uniform float uSoot;",def:"uniform sampler2D uA; uniform float uUp,uZ;",u:{uA:{value:n[y]},uSoot:{value:0},uUp:{value:0},uZ:{value:y==="p51"?0:-99}}}));b.frustumCulled=!1,b.visible=!1,b.matrixAutoUpdate=!1,b.renderOrder=-19,i.add(b),d[y]=b}return{own:d,map:n,photos(y){let b={},M=new Fn(640,380,{samples:4}),m=new vi,S=new Dn(17,640/380,1,200),I=new Uint8Array(640*380*4),A=new Bt,D=y.getClearAlpha();y.getClearColor(A);let L=j(),F=new It().setFromEuler(new Cn(.85,-2.45,.12,"YXZ")),k=ui.uO.value.clone();ui.uO.value.set(0,0,0);for(let q of["p51","spit","f6f"]){let U=j(...wt[q].props[0].slice(0,2),.8).applyQuaternion(F);this.begin(),this.put(q,j(0,0,q==="f6f"?-29:-26).sub(U),F,L,{fine:!0}),this.end();let T=[l[q][0].m,h];for(let $ of T)m.add($);y.setRenderTarget(M),y.setClearColor(0,0),y.clear(),y.render(m,S),y.readRenderTargetPixels(M,0,0,640,380,I);for(let $ of T)i.add($);let H=Object.assign(document.createElement("canvas"),{width:640,height:380}),B=H.getContext("2d"),G=B.createImageData(640,380);for(let $=0;$<380;$++)G.data.set(I.subarray((379-$)*640*4,(380-$)*640*4),$*640*4);for(let $=0;$<G.data.length;$++)$%4<3&&(G.data[$]=255*(G.data[$]/255)**.72);B.putImageData(G,0,0),b[q]=H}return y.setRenderTarget(null),y.setClearColor(A,D),ui.uO.value.copy(k),M.dispose(),b},begin(){for(let y in l)for(let b of l[y])b.n=0;p=0},put(y,b,g,x,M={}){_.copy(b).sub(x);let m=wt[y].size||1,S=_.length()/m,I=l[y][S<(cn?260:480)||M.fine?0:1];I.n>=I.N||(c.compose(_,g,o.setScalar(m)),E(I.t,I.n,c),I.t.dm.setXYZW(I.n++,M.broken||0,M.soot||0,M.flash||0,M.only||0),M.only||wt[y].props.forEach((A,D)=>{M.dead?.[D]||p>=48||(f.makeScale(A[3],A[3],A[3]).setPosition(A[0],A[1],A[2]).premultiply(c),E(u,p,f),u.col.setXYZW(p++,.03,.03,.03,(b.x*.01+D*2)%6))}))},spin(y,b){let g=wt[y].props[0];f.makeScale(g[3],g[3],g[3]).setPosition(g[0],g[1],g[2]-.02).premultiply(b),p<48&&(E(u,p,f),u.col.setXYZW(p++,.02,.02,.02,1))},end(){for(let y in l)for(let b of l[y]){b.g.instanceCount=b.n,b.m.visible=b.n>0;for(let g in b.t)b.t[g].needsUpdate=!0}u.g.instanceCount=p;for(let y of["r0","r1","r2","col"])u[y].needsUpdate=!0}}}var ps=(i,e,t="")=>i.font=`${t} ${e}px Secular, sans-serif`,Mv=()=>{let i=document.createElement("canvas");i.width=i.height=2048;let e=i.getContext("2d"),t=512;e.fillStyle="#0b0c0d",e.fillRect(0,0,2048,2048),e.textAlign="center",e.textBaseline="middle";let n="#dfe6c4",s=(a,l)=>{let u=a%4*t+t/2,h=Math.floor(a/4)*t+t/2;e.save(),e.translate(u,h);let p=e.createRadialGradient(0,-60,30,0,0,260);p.addColorStop(0,"#1b1d1f"),p.addColorStop(1,"#0a0b0c"),e.fillStyle=p,e.beginPath(),e.arc(0,0,254,0,7),e.fill();let{a0:c=-135,a1:o=135,n:_=10,sub:f=5,from:E=0,by:v=1,size:d=52,bands:y=[],name:b="",unit:g=""}=l;for(let[x,M,m]of y){e.strokeStyle=m,e.lineWidth=14,e.beginPath();let S=I=>(c+(o-c)*I-90)*Math.PI/180;e.arc(0,0,238,S(x),S(M)),e.stroke()}e.strokeStyle=n;for(let x=0;x<=_*f&&!(l.full&&x===_*f);x++){let M=(c+(o-c)*x/(_*f))*Math.PI/180,m=x%f===0;e.lineWidth=m?9:4,e.beginPath(),e.moveTo(Math.sin(M)*244,-Math.cos(M)*244),e.lineTo(Math.sin(M)*(m?204:222),-Math.cos(M)*(m?204:222)),e.stroke(),m&&!(l.skip&&x/f%2)&&(e.fillStyle=n,ps(e,d),e.fillText(String(Math.round((E+v*x/f)*10)/10),Math.sin(M)*160,-Math.cos(M)*160+4))}e.fillStyle="#b8bda5",ps(e,32),e.fillText(b,0,l.ny??78),ps(e,25),e.fillText(g,0,(l.ny??78)+36),l.more?.(),e.restore()};s(0,{a0:-150,a1:150,n:8,from:0,by:100,size:46,name:"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",unit:"\u05E7\u05DE\u05F4\u05E9",bands:[[.75,1,"#a5281c"],[.2,.6,"#3f7d46"]]}),s(1,{a0:0,a1:360,n:10,sub:5,full:1,name:"\u05D2\u05D5\u05D1\u05D4",unit:"\xD7100 \u05DE\u05F3",ny:66}),s(3,{a0:-170,a1:170,n:8,sub:4,from:-40,by:10,size:40,name:"\u05D8\u05D9\u05E4\u05D5\u05E1",unit:"\u05DE\u05F3 \u05DC\u05E9\u05E0\u05D9\u05D9\u05D4",ny:56}),s(4,{a0:-40,a1:40,n:2,sub:2,from:0,by:0,size:1,name:"",more(){e.fillStyle="#d9dcc8",e.strokeStyle="#d9dcc8",e.lineWidth=6,e.strokeRect(-120,96,240,50),ps(e,40),e.fillText("L",-170,-60),e.fillText("R",170,-60),ps(e,28),e.fillText("\u05E4\u05E0\u05D9\u05D9\u05D4",0,30)}}),s(6,{n:6,from:10,by:10,name:"\u05DC\u05D7\u05E5",unit:"\u05D0\u05D9\u05E0\u05E5\u05F3",bands:[[.55,.8,"#3f7d46"],[.9,1,"#a5281c"]]}),s(7,{n:5,from:0,by:10,name:"\u05E1\u05DC\u05F4\u05D3",unit:"\xD7100",bands:[[.4,.6,"#3f7d46"]]}),s(8,{n:4,from:0,by:40,size:62,name:"\u05DE\u05D9\u05DD",unit:"\xB0C",bands:[[.6,.78,"#3f7d46"],[.85,1,"#a5281c"]]}),s(9,{n:4,from:0,by:25,size:62,name:"\u05E9\u05DE\u05DF",unit:"",bands:[[.5,.8,"#3f7d46"]]}),s(10,{n:4,sub:2,from:0,by:25,size:62,name:"\u05D3\u05DC\u05E7",unit:"%"}),s(11,{a0:0,a1:360,n:12,full:1,skip:1,size:58,name:"",unit:""});{e.save(),e.translate(t*1.5,t*1.5),e.fillStyle="#101214",e.beginPath(),e.arc(0,0,254,0,7),e.fill(),e.strokeStyle=e.fillStyle=n;for(let a=0;a<72;a++){let l=a*5*Math.PI/180;e.save(),e.rotate(l),e.lineWidth=a%2?4:7,e.beginPath(),e.moveTo(0,-244),e.lineTo(0,a%2?-226:-212),e.stroke(),a%6===0&&(ps(e,a%18?46:66),e.fillText(["N","3","6","E","12","15","S","21","24","W","30","33"][a/6],0,-172)),e.restore()}e.restore()}["GUNS","SIGHT","PITOT","FUEL","LIGHTS","RADIO","PUMP","ROCKETS"].forEach((a,l)=>{e.fillStyle="#111",e.fillRect(1024+l%4*256,1536+Math.floor(l/4)*64,256,64),e.fillStyle="#d6d2bd",ps(e,44),e.fillText(a,1152+l%4*256,1570+Math.floor(l/4)*64)}),["THROTTLE","ELECTRIC"].forEach((a,l)=>{let u=1024+l*512;e.fillStyle="#16171a",e.fillRect(u,1664,512,128),e.strokeStyle="#8d897d",e.lineWidth=5,e.strokeRect(u+12,1676,488,104),e.fillStyle="#d6d2bd",ps(e,62),e.fillText(a,u+256,1732)});let r=new Di(i);return r.flipY=!1,r.colorSpace=Mn,r.anisotropy=8,r},xr=(i,e,t,n={})=>{let s=Object.assign(document.createElement("canvas"),{width:t,height:Math.round(t*e/i)}),r=s.getContext("2d"),a=new Di(s);a.colorSpace=Mn,a.anisotropy=8;let l=new ht(new yn(i,e),new _n({transparent:!0,depthTest:n.test??!1,depthWrite:!1,uniforms:{t:{value:a},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float a; varying vec2 u; void main(){ vec4 c=texture2D(t,u); c.rgb=mix(c.rgb*12.92,1.055*pow(c.rgb,vec3(.41667))-.055,step(.0031308,c.rgb)); gl_FragColor=vec4(c.rgb,c.a*a); }"})),u="";return l.draw=(h,p)=>{h=String(h),h!==u&&(u=h,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,s.width,s.height),r.direction="rtl",r.textAlign="center",r.textBaseline="middle",p(r,s.width,s.height),a.needsUpdate=!0)},l.cv=s,l},xl={p51:{in:"#5d6a3c",out:"#aeb2ae"},spit:{in:"#6d7f68",out:"#54452f"},f6f:{in:"#4d5b3a",out:"#22344a"}};async function ld(i,e){let t=new Rn;t.matrixAutoUpdate=!1,i.add(t);let n=Mv(),s=cn?1024:2048,r=new Fn(s,s,{depthBuffer:!0,format:ta,type:Gn});r.depthTexture=new xi(s,s,Qn),r.depthTexture.compareFunction=la,r.depthTexture.magFilter=r.depthTexture.minFilter=Nn;let a={uM:{value:new Tt},uSh:{value:r.depthTexture},uShM:{value:new Tt},uF:{value:n},uN:{value:Array.from({length:12},()=>new kt)},uAtt:{value:new kt},uIn:{value:new Bt(xl.p51.in)},uOut:{value:new Bt(xl.p51.out)},uFlash:{value:0},uWarn:{value:new kt}},l="varying vec3 vN,vL; varying vec2 vU; varying vec4 vM; varying float vA;",u="vec4 l=modelMatrix*vec4(position,1.); vL=l.xyz; vP=(uM*l).xyz; vN=mat3(uM)*mat3(modelMatrix)*nor.xyz; vU=uv; vM=mat; vA=nor.w;",h=`vec3 n=normalize(gl_FrontFacing?vN:-vN); float k=floor(vM.a*255.+.5); vec3 t=vM.rgb*vM.rgb; float ro=.6; vec3 f0=vec3(.035); float g1=ns(vL*17.), g2=ns(vL*90.), g3=${cn?"fract(sin(dot(floor(vL.xy*420.),vec2(12.9,78.2)))*43758.5)*.4+.3":"ns(vL*420.)"};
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
    c=lit(vP,n,t,ro,f0*(k==4.?1.:vA*vA),vA*.72,sh*smoothstep(-.02,.12,nl))+em+t*vec3(1.,.62,.25)*uFlash*smoothstep(.2,-.9,vL.z)*max(0.,n.y*.5+.6)*1.6; c=mix(c,vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.08,1.,.86),smoothstep(-.34,-.75,vL.y)*(k==5.?.25:.8));`,p=Ft(l,u,h,{side:Wt,prec:`precision highp sampler2DShadow; uniform sampler2DShadow uSh;
`,vdef:"attribute vec4 nor,mat; uniform mat4 uM;",def:"uniform sampler2D uF; uniform mat4 uShM; uniform vec2 uN[12]; uniform vec2 uAtt,uWarn; uniform vec3 uIn,uOut; uniform float uFlash;",u:a}),c=T=>{let H=new ht(_i(T),p);return H.frustumCulled=!1,H.visible=!0,H.renderOrder=-20,i.add(H),H},o=c("cab"),_={p51:c("cab_p51"),spit:c("cab_spit"),f6f:c("cab_f6f")},f={a:c("cab_stick"),b:c("cab_spade")},E=c("cab_lever");E.position.set(-.327,-.56,-.36);for(let T in f)f[T].position.set(0,-.93,-.3);let v=new _n({side:Wt,uniforms:{m:a.uShM},vertexShader:"uniform mat4 m; void main(){ gl_Position=m*modelMatrix*vec4(position,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),d=new vi,y=[o,_.p51,_.spit,_.f6f,f.a,f.b,E].map(T=>{let H=new ht(T.geometry,v);return H.frustumCulled=!1,H.matrixAutoUpdate=!1,d.add(H),[T,H]}),b=new ur(-1.05,1.05,1.05,-1.05,.1,4),g=j(),x=new It,M=new Rs,m=new Yt;{let T=[-.13,-.262,-1.06],H=[.13,-.262,-1.06],B=[.13,.165,-.66],G=[-.13,.165,-.66],$=[-.372,-.36,-.5],ce=[.372,-.36,-.5],Pe=[-.2,.2,-.5],se=[.2,.2,-.5],N=[[T,H,B],[T,B,G],[$,T,G],[$,G,Pe],[H,ce,se],[H,se,B]];m.setAttribute("position",new St(N.flat(2),3)),m.computeVertexNormals()}let S=Array.from({length:6},()=>new on(0,0,0,0)),I=new ht(m,Ft("varying vec3 vN,vL;","vL=position; vP=(uM*vec4(position,1.)).xyz; vN=mat3(uM)*normal;","vec3 v=normalize(vP), n=normalize(vN); if(dot(n,v)>0.) n=-n; float s=max(dot(v,uSun),0.); float f=.02+.4*pow(1.-abs(dot(n,v)),4.); float scr=smoothstep(.80,.98,ns(vL*vec3(240.,14.,14.)))*pow(s,3.)*.5+pow(s,24.)*.10*(.6+.8*ns(vL*60.)); c=sky(reflect(v,n))*f+SC*scr*.5; al=f*.5+scr*.10; for(int i=0;i<6;i++){ vec4 h=uH[i]; if(h.w<.5) continue; vec2 q=(vL-h.xyz).xy*vec2(1.,1.35); float r=length(q), a=atan(q.y,q.x); float ray=pow(abs(sin(a*4.5+h.w*7.+sin(r*90.+h.w)*.10)),26.)*smoothstep(.075,.01,r)+pow(abs(sin(a*7.+h.w*3.)),40.)*smoothstep(.045,.01,r); float ring=smoothstep(.0016,.0,abs(r-.020-.004*sin(a*5.+h.w)))*.7; float hole=smoothstep(.0085,.0065,r), rim=smoothstep(.016,.008,r); float k=clamp(ray*.5+ring+rim*.8,0.,1.); c=mix(c,vec3(.75,.85,.95)*(.5+s),k); al=max(al,k*.75); c=mix(c,vec3(.02),hole); al=mix(al,.35,hole); }",{side:Wt,blend:In,vdef:"uniform mat4 uM;",def:"uniform vec4 uH[6];",u:{uM:a.uM,uH:{value:S}},end:Qi}));I.frustumCulled=!1,I.renderOrder=8,i.add(I);let A=0,D={uM:a.uM,uI:{value:new Tt},uOn:{value:1},uHit:{value:0}},L=new ht(new yn(.118,.135),Ft("varying vec3 vL; varying vec2 vU;","vL=(modelMatrix*vec4(position,1.)).xyz; vP=(uM*vec4(vL,1.)).xyz; vU=uv;","vec3 e=(uI*vec4(cameraPosition,1.)).xyz, d=normalize(vL-e); vec2 q=d.xy/-d.z; float r=length(q), w=fwidth(q.x)*.9+.0004; float a=atan(q.y,q.x); float k=smoothstep(w,0.,abs(r-.052))*step(.18,abs(sin(a*2.)))+smoothstep(w*1.9+.0008,w*.6,r)+smoothstep(w,0.,abs(q.y))*step(.058,abs(q.x))*step(abs(q.x),.074)+smoothstep(w,0.,abs(q.x))*step(-.074,q.y)*step(q.y,-.058); vec3 am=mix(vec3(3.4,1.35,.18),vec3(4.,.25,.1),uHit); vec2 b=abs(vU-.5)*2.; float edge=smoothstep(.93,1.,max(b.x,b.y)); c=am*k*1.5+am*exp(-r*r*520.)*.03+vec3(.5,.6,.62)*edge*.5+sky(vec3(d.x,abs(d.y),d.z))*.03; al=clamp(k,0.,1.)*.5+edge*.35+.05;",{side:Wt,blend:In,vdef:"uniform mat4 uM;",def:"uniform mat4 uI; uniform float uHit;",u:D,end:Qi}));L.position.set(0,-.083,-.655),L.rotation.x=-.6,L.frustumCulled=!1,L.renderOrder=9,i.add(L);let F=[-1,1].map(T=>{let H=xr(.152,.068,640,{test:!0});return H.position.set(T*.205,-.2025,-.6495),H.rotation.set(-.12,-T*.22,0,"YXZ"),H.renderOrder=3,t.add(H),H}),k="p51",q=new Tt,U={u:a,cab:o,fr:_,stick:f,lever:E,words:F,glass:I,sight:D,G:t,get kind(){return k},dress(T){k=T;for(let H in _)_[H].visible=H===T;f.a.visible=T!=="spit",f.b.visible=T==="spit",a.uIn.value.set(xl[T].in),a.uOut.value.set(xl[T].out)},hole(){let T=S[A++%6],H=Math.random(),B=(Math.random()-.5)*.22;T.set(B,ut(-.24,.14,H),ut(-1.06,-.66,H),1+Math.random()*5)},whole(){for(let T of S)T.w=0;A=0},pose(T,H,B,G,$){a.uM.value.copy(T),D.uI.value.copy(T).invert(),t.matrix.copy(T),t.matrixWorldNeedsUpdate=!0;for(let ce in f)f[ce].rotation.set(G*.3,0,-B*.32);E.rotation.x=ut(.55,-.6,$)},shade(T){x.copy(T).invert(),g.copy(Ji).applyQuaternion(x),b.position.copy(g).multiplyScalar(2).add(j(0,-.35,-.25)),b.up.set(Math.abs(g.y)>.9?1:0,Math.abs(g.y)>.9?0:1,0),b.lookAt(0,-.35,-.25),b.updateMatrixWorld(!0),a.uShM.value.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse);for(let[G,$]of y)$.visible=G.visible,G.updateMatrixWorld(),$.matrix.copy(G.matrixWorld),$.matrixWorldNeedsUpdate=!0;let H=e.getRenderTarget(),B=e.xr.enabled;e.xr.enabled=!1,e.setRenderTarget(r),e.clear(),e.render(d,M),e.setRenderTarget(H),e.xr.enabled=B}};return U.dress("p51"),U}async function cd(i){let e=await qn("boom.webp",{srgb:!1,aniso:2}),t=cn||un,n=160,s=bi(n,{a0:3,a1:3,tc:4}),r=new ht(s.g,Ft("varying vec2 vU; varying vec4 vC;","vec3 a=a0-uO,b=a1-uO, m=mix(a,b,position.y+.5), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=tc.w*(.020+length(m)*.0013); vP=m+s*position.x*w*2.+d*(position.y*w*.5); vU=position.xy*2.; vC=tc;","float x=abs(vU.x), y=vU.y*.5+.5; float core=smoothstep(.34,.06,x), glow=exp(-x*x*5.)*.35; float k=(core+glow)*smoothstep(0.,.35,y)*smoothstep(1.,.93,y)*smoothstep(5.,40.,length(vP)); c=mix(vC.rgb,vec3(1.,.95,.8),core*.65)*k*5.; al=k*.35;",{blend:In,vdef:"attribute vec3 a0,a1; attribute vec4 tc;",end:Qi.replace("gl_FragColor.a","1.")}));r.frustumCulled=!1,r.renderOrder=7,i.add(r);let a=t?210:420,l=bi(a,{iP:4,iD:4,iC:4}),u=new ht(l.g,Ft("varying vec2 vU; varying vec4 vD,vC; varying vec3 vL;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,.001),f)), o=cross(f,r); float cs=cos(iD.y),sn=sin(iD.y); vec2 p=mat2(cs,sn,-sn,cs)*position.xy; vP=q+(r*p.x+o*p.y)*iP.w; vU=position.xy*2.; vD=iD; vC=iC; vL=vec3(dot(uSun,r*cs+o*sn),dot(uSun,-r*sn+o*cs),dot(uSun,f));",`float l=length(vU); if(l>1.4||(vD.w<1.5&&l>1.)) discard;
    if(vD.w>2.5){ float g=max(0.,exp(-l*l*4.5)-.011); float k=pow(g,7.); c=(vC.rgb*g*g*1.1+mix(vC.rgb,vec3(1.,.95,.8),.6)*k*7.)*vD.z; al=0.; } else if(vD.w>1.5){ float f=clamp(vD.x,0.,.999)*63., i=floor(f); vec2 u=vec2(vU.x,-vU.y)*.49+.5; vec4 a=texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+u)*.125), b=texture2D(uB,(vec2(mod(i+1.,8.),floor((i+1.)/8.+.001))+u)*.125), t=mix(a,b,f-i); if(t.a<.01) discard; float g=t.g; c=mix(vec3(.05,.042,.036),vec3(.16,.15,.14),smoothstep(.2,.9,vD.x))*(SC*pow(t.r,1.35)*.62+vec3(.36,.47,.66)*t.b*.8)+vec3(pow(g,1.5)*11.,pow(g,2.1)*6.4,pow(g,3.8)*3.); al=t.a*vD.z; c=air(c,vP); }
    else { float n=ns(vec3(vU*1.9+vD.y*7.,vD.x*2.+vD.y))*.62+ns(vec3(vU*4.7+vD.y*3.,vD.x*3.))*.38; if(vD.w>.5){ float y=l; al=smoothstep(.12,.8,(1.-l)*1.1+(n-.5)*1.5)*vD.z; vec3 h=mix(vec3(3.2,.42,.04),vec3(9.,4.6,1.3),smoothstep(.35,.95,al*(1.2-vD.x*.8))); c=h*al; al*=.55; c/=max(al,.01); }
      else { al=smoothstep(.10,.78,(1.-l)*1.15+(n-.5)*1.05)*vD.z; if(al<.008) discard; vec3 nn=normalize(vec3(vU*1.1+(n-.5)*1.3,sqrt(max(0.,1.-l*l))+.25)); float d=clamp(dot(nn,vL)*.6+.45,0.,1.); c=vC.rgb*(SC*d*.55+vec3(.36,.47,.66)*.8)+vec3(1.4,.4,.08)*vC.a*smoothstep(.45,.0,l)*n; } c=air(c,vP); }`,{blend:In,vdef:"attribute vec4 iP,iD,iC; uniform vec3 uSun;",def:"uniform sampler2D uB;",u:{uB:{value:e}},end:"gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(1.))*(vD.w>2.5?1.:gl_FragColor.a);"}));u.frustumCulled=!1,u.renderOrder=6,i.add(u);let h=[],p=t?70:140,c=new On,o=new Ni(1,.06,.6).toNonIndexed();c.setAttribute("position",o.attributes.position),c.setAttribute("nor",o.attributes.normal);let _={};for(let O of["r0","r1","r2"])_[O]=new vn(new Float32Array(p*4),4),_[O].setUsage(Hn),c.setAttribute(O,_[O]);c.instanceCount=0;let f=new ht(c,Ft("varying vec3 vN;","vec4 q=vec4(position,1.); vP=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); vN=vec3(dot(r0.xyz,nor),dot(r1.xyz,nor),dot(r2.xyz,nor));","c=air(lit(vP,normalize(vN),vec3(.07,.075,.07),.4,vec3(.25),1.,1.),vP);",{vdef:"attribute vec3 nor; attribute vec4 r0,r1,r2;"}));f.frustumCulled=!1,i.add(f);let E=Array.from({length:p},()=>({t:0,p:j(),v:j(),q:new It,a:j(),w:0,s:1,hot:0})),v=0,d=t?12:22,y=t?40:64,b=new Yt,g=new an(new Float32Array(d*y*2*3),3),x=new an(new Float32Array(d*y*2*3),3),M=new an(new Float32Array(d*y*2*4),4),m=new an(new Float32Array(d*y*2*3),3),S=[];for(let O=0;O<d;O++)for(let C=0;C+1<y;C++){let Y=(O*y+C)*2;S.push(Y,Y+1,Y+2,Y+2,Y+1,Y+3)}for(let[O,C]of[["position",g],["dir",x],["rd",M],["rc",m]])C.setUsage(Hn),b.setAttribute(O,C);b.setIndex(S);let I=new ht(b,Ft("varying vec4 vD; varying vec3 vC;","vec3 q=position-uO; vec3 s=cross(normalize(dir),-normalize(q)); s/=max(length(s),.12); vP=q+s*rd.x*rd.y; vD=rd; vC=rc;","float n=ns(vec3(vD.x*1.6,vD.w*.09,1.))*.6+ns(vec3(vD.x*3.7,vD.w*.23,5.))*.4; float e=1.-abs(vD.x); al=smoothstep(.02,.75,e+(n-.5)*.95)*vD.z*smoothstep(5.,45.,length(vP)); if(al<.006) discard; float d=clamp(.55-vD.x*.0+(n-.5)*.7,0.,1.); c=vC*(SC*d*.6+vec3(.36,.47,.66)*.75); c=air(c,vP);",{side:Wt,blend:In,vdef:"attribute vec3 dir,rc; attribute vec4 rd;",end:Qi}));I.frustumCulled=!1,I.renderOrder=5,i.add(I);let A=Array.from({length:d},()=>({on:!1,k:[],used:!1,age:0})),D=t?34:60,L=bi(D,{iS:4}),F={uV:{value:j()},uK:{value:0}},k=new ht(L.g,Ft("varying vec2 vU; varying float vA;","vec3 o=mod(iS.xyz*90.-uO,90.)-45.; vec3 d=normalize(uV+vec3(0.,0.,.001)); float L=length(uV)*.028; vec3 s=normalize(cross(d,-normalize(o+d*.01))); vP=o+d*(position.y*L)+s*position.x*(.010+.0011*length(o)); vU=position.xy*2.; float r=length(o); vA=smoothstep(4.,11.,r)*smoothstep(44.,26.,r)*iS.w*uK;","al=vA*(1.-vU.x*vU.x)*(1.-abs(vU.y)); if(al<.004) discard; c=vec3(.95,.97,1.);",{blend:Sn,vdef:"attribute vec4 iS; uniform vec3 uV; uniform float uK;",u:F}));for(let O=0;O<D;O++)L.iS.setXYZW(O,Math.random(),Math.random(),Math.random(),te(.15,.5));L.g.instanceCount=D,k.frustumCulled=!1,k.renderOrder=4,i.add(k);let q=[];{let O=[],C=[],Y=[],ee=(Ue,ue,Ae,ke,De)=>{let qe=j().crossVectors(j().subVectors(ue,Ue),j().subVectors(Ae,Ue)).normalize();for(let Qe of[Ue,ue,Ae])O.push(Qe.x,Qe.y,Qe.z),C.push(qe.x,qe.y,qe.z),Y.push(...ke)},X=(Ue,ue)=>{let Ae=Ue/18*6.2832,ke=Math.sin(ue*1.5)*3.7*(1-.05*Math.abs(Math.sin(Ae*18/2))*ue),De=Math.cos(ue*1.5)*2.7+5.4;return j(Math.cos(Ae)*ke,De,Math.sin(Ae)*ke)};for(let Ue=0;Ue<18;Ue++)for(let ue=0;ue<5;ue++){let Ae=Ue%3?[.78,.76,.68]:[.66,.64,.56],ke=X(Ue,ue/5+.02),De=X(Ue+1,ue/5+.02),qe=X(Ue,(ue+1)/5),Qe=X(Ue+1,(ue+1)/5);ee(ke,De,qe,Ae),ee(De,Qe,qe,Ae)}for(let Ue=0;Ue<18;Ue+=2){let ue=X(Ue,1),Ae=j(-ue.z,0,ue.x).normalize().multiplyScalar(.018);ee(ue.clone().add(Ae),ue.clone().sub(Ae),j(Ue<18/2?.16:-.16,.55,0),[.6,.58,.5])}let re=[[.21,.62,.15,0,0,0,.1],[.13,.15,.13,0,.44,0,0],[.08,.5,.09,-.12,-.52,.02,.12],[.08,.5,.09,.12,-.52,.05,-.1],[.07,.46,.07,-.23,.34,0,.35],[.07,.46,.07,.23,.34,0,-.35]];for(let[Ue,ue,Ae,ke,De,qe,Qe]of re){let je=new qr(Ue*.8,ue,3,8).rotateZ(Qe).translate(ke,De,qe).toNonIndexed(),K=je.attributes.position;for(let dt=0;dt<K.count;dt+=3)ee(...[0,1,2].map(ft=>j(K.getX(dt+ft),K.getY(dt+ft),K.getZ(dt+ft))),De>.4&&Ue>.1?[.12,.08,.05]:[.13,.13,.11])}let _e=new Yt;_e.setAttribute("position",new St(O,3)),_e.setAttribute("nor",new St(C,3)),_e.setAttribute("col",new St(Y,3));let Le=Ft("varying vec3 vN,vC;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor; vC=col;","vec3 n=normalize(gl_FrontFacing?vN:-vN); c=lit(vP,n,vC,.8,vec3(.03),1.,1.); c+=vC*SC*max(0.,-dot(n,uSun))*.28; c=air(c,vP);",{side:Wt,vdef:"attribute vec3 nor,col;"});for(let Ue=0;Ue<8;Ue++){let ue=new ht(_e,Le);ue.visible=!1,ue.frustumCulled=!1,i.add(ue),q.push({o:ue,t:0,p:j(),v:j(),s:0})}}let U=20,T=bi(U,{a0:3,a1:3}),H=new ht(T.g,Ft("varying vec2 vU; varying float vD;","float t=pow(position.y+.5,1.8); vec3 a=a0-uO,b=a1-uO, m=mix(a,b,t), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=mix(1.6,17.,sqrt(t)); vP=m+s*position.x*w*2.; vU=vec2(position.x*2.,t); vD=dot(m-a,d);","float n=ns(vec3(vU.x*1.6,vD*.045-uT*3.,1.))*.6+ns(vec3(vU.x*3.7,vD*.13-uT*8.,5.))*.4; al=smoothstep(.05,.9,1.-abs(vU.x)+(n-.5)*.7)*smoothstep(0.,.03,vU.y)*pow(1.-vU.y,1.4)*.62*smoothstep(30.,260.,length(vP)); if(al<.006) discard; c=vec3(1.35,1.38,1.42)*(.8+.35*n); c=air(c,vP);",{blend:In,vdef:"attribute vec3 a0,a1;",end:Qi}));H.frustumCulled=!1,H.renderOrder=3,i.add(H);let B=0,G=new oi,$=j(),ce=j(),Pe=new It,se=new Tt,N=0,Z={begin(){N=0,B=0},vapour(O,C){B>=U||(T.a0.setXYZ(B,O.x,O.y,O.z),T.a1.setXYZ(B++,O.x-C.x*900,O.y-C.y*900+6,O.z-C.z*900))},flush(){T.g.instanceCount=B,H.visible=B>0,T.a0.needsUpdate=T.a1.needsUpdate=!0,B=0},wind(O,C){F.uV.value.copy(O),F.uK.value=C},tracer(O,C,Y,ee,V=1){N>=n||(s.a0.setXYZ(N,O.x-C.x*Y,O.y-C.y*Y,O.z-C.z*Y),s.a1.setXYZ(N,O.x,O.y,O.z),s.tc.setXYZW(N++,ee[0],ee[1],ee[2],V))},puff(O,C,Y,ee,V,X={}){h.length>=a-1&&h.shift(),h.push({p:O.clone(),v:C?C.clone():j(),s0:Y,s1:ee,life:V,t:0,a:X.a??.6,r:te(0,6.28),k:X.kind||0,c:X.c||[.05,.047,.045],hot:X.hot||0,up:X.up||0,drag:X.drag??.8,fix:X.fix})},glow(O,C,Y,ee=1,V=.07){Z.puff(O,null,C,C*.6,V,{kind:3,c:Y,a:ee})},chunk(O,C,Y,ee=.4,V=18){for(let X=0;X<Y;X++){let re=E[v++%p];re.t=te(2,5),re.p.copy(O),re.v.copy(C).multiplyScalar(te(.7,1)).add($.randomDirection().multiplyScalar(te(.2,1)*V)),re.a.randomDirection(),re.w=te(4,16),re.s=ee*te(.35,1.4),re.hot=Math.random()<.2?1:0}},spark(O,C,Y=3){for(let ee=0;ee<Y;ee++)Z.puff(O,$.randomDirection().multiplyScalar(te(8,26)).add(C),te(.5,1),.15,te(.1,.28),{kind:3,c:[1,.62,.2],a:.8,drag:2});Z.glow(O,te(2,3.4),[1,.72,.32],.9,.06),Math.random()<.5&&Z.puff(O,C,.5,te(2,3.4),.5,{c:[.16,.16,.16],a:.4})},boom(O,C,Y=1){let ee=ce.copy(C).multiplyScalar(.45).clone();Z.puff(O,ee,17*Y,30*Y,2.6+Y*.5,{kind:2,a:1,drag:.9}),Z.puff(O,ee,11*Y,20*Y,1.8,{kind:2,a:1,drag:1}),Z.L[Z.L.length-1].p.add($.randomDirection().multiplyScalar(5*Y)),Z.glow(O,95*Y,[1,.66,.32],1,.16),Z.glow(O,34*Y,[1,.9,.7],1,.11);for(let V=0;V<6*Y;V++)Z.puff(O,$.randomDirection().multiplyScalar(te(12,34)*Y).add(ee),te(2,4)*Y,te(8,15)*Y,te(2,4.2),{c:[.045,.042,.04],a:.7,hot:1,drag:1.3});for(let V=0;V<9*Y;V++)Z.puff(O,$.randomDirection().multiplyScalar(te(30,75)*Y).add(ee),te(.45,.95),.2,te(.5,1.3),{kind:3,c:[1,.55,.15],a:.7,drag:1});Z.chunk(O,C,Math.round(12*Y),.9*Y,34)},flak(O){Z.puff(O,null,5,10,.5,{kind:1,a:.9}),Z.glow(O,40,[1,.7,.4],.8,.09);for(let C=0;C<3;C++)Z.puff(O,$.randomDirection().multiplyScalar(7),6,te(16,24),te(5,8),{c:[.03,.03,.032],a:.8})},trail(O={}){let C=A.find(Y=>!Y.on);return C||(C=A.filter(Y=>!Y.used).sort((Y,ee)=>ee.age-Y.age)[0]),C?(Object.assign(C,{on:!0,used:!0,k:[],age:0,w0:O.w0??.7,w1:O.w1??9,life:O.life??9,a:O.a??.8,c:O.c||[.04,.038,.037],gap:O.gap??14,id:Math.random()*90,len:0}),C):null},lay(O,C,Y=1){if(!O)return;let ee=O.k[0];(!ee||ee.p.distanceTo(C)>O.gap)&&(ee&&(O.len+=O.gap),O.k.unshift({p:C.clone(),t:0,s:O.len,a:Y}),O.k.length>y-1&&O.k.pop()),O.tip=(O.tip||j()).copy(C),O.now=Y},drop(O){O&&(O.used=!1)},jump(O,C){let Y=q.find(ee=>ee.t<=0);Y&&(Y.t=45,Y.p.copy(O),Y.v.copy(C),Y.s=0,Y.a=te(0,6))},clear(){for(let O of q)O.t=0;h.length=0;for(let O of A)O.on=O.used=!1,O.k.length=0;for(let O of E)O.t=0},L:h,update(O,C,Y){s.g.instanceCount=N,r.visible=N>0,s.a0.needsUpdate=s.a1.needsUpdate=s.tc.needsUpdate=!0;for(let X=h.length-1;X>=0;X--){let re=h[X];if(re.t+=O/re.life,re.t>=1){h.splice(X,1);continue}re.v.multiplyScalar(Math.exp(-re.drag*O)),re.v.y+=re.up*O,re.p.addScaledVector(re.v,O),re.fix&&re.p.add(re.fix),re.z=re.p.distanceToSquared(C)}h.sort((X,re)=>re.z-X.z);let ee=0;for(let X of h){let re=X.k===2?ut(X.s0,X.s1,X.t):ut(X.s0,X.s1,1-(1-X.t)**2.2),_e=X.k===3?Ee((Math.sqrt(X.z)-re*.9)/(re*(X.life>.4?60:3)+1)):Ee((Math.sqrt(X.z)-re*.15)/(re*.6));l.iP.setXYZW(ee,X.p.x,X.p.y,X.p.z,re),l.iD.setXYZW(ee,X.t,X.r,X.a*_e*(X.k===2?Math.min(1,(1-X.t)*4):X.k===3?1-X.t:Math.min(1,X.t*9)*Math.min(1,(1-X.t)*1.6)),X.k),l.iC.setXYZW(ee++,X.c[0],X.c[1],X.c[2],X.hot*Math.max(0,1-X.t*3))}l.g.instanceCount=ee,u.visible=ee>0,l.iP.needsUpdate=l.iD.needsUpdate=l.iC.needsUpdate=!0,ee=0;for(let X of E){if(X.t<=0)continue;X.t-=O,X.v.y-=9.8*O,X.v.multiplyScalar(1-.35*O),X.p.addScaledVector(X.v,O),X.q.premultiply(Pe.setFromAxisAngle(X.a,X.w*O)),X.hot&&Math.random()<.3&&Z.puff(X.p,null,.7,2.4,.8,{a:.4}),se.compose($.copy(X.p).sub(C),X.q,ce.set(X.s,X.s,X.s));let re=se.elements;_.r0.setXYZW(ee,re[0],re[4],re[8],re[12]),_.r1.setXYZW(ee,re[1],re[5],re[9],re[13]),_.r2.setXYZW(ee++,re[2],re[6],re[10],re[14])}c.instanceCount=ee,f.visible=ee>0;for(let X in _)_[X].needsUpdate=!0;for(let X of q){if(X.o.visible=X.t>0,X.t<=0)continue;X.t-=O;let re=Ee((45-X.t-.9)/.9);X.v.y-=9.8*O,X.v.multiplyScalar(Math.exp(-O*ut(.25,1.7,re))),X.p.addScaledVector(X.v,O),X.p.y<Y(X.p.x,X.p.z)&&(X.t=0);let _e=Math.sin(X.t*1.3+X.a)*.16,Le=ut(.12,1,re);X.o.position.copy(X.p).sub(C),X.o.rotation.set(_e,X.a,_e*.7),X.o.scale.set(Le,1,Le)}let V=!1;A.forEach((X,re)=>{if(!X.on){if(X.shown){for(let Le=0;Le<y*2;Le++)M.setXYZW(re*y*2+Le,0,0,0,0);X.shown=!1,V=!0}return}X.age+=O;for(let Le of X.k)Le.t+=O;for(;X.k.length&&X.k[X.k.length-1].t>X.life;)X.k.pop();if(!X.k.length&&!X.used){X.on=!1;return}V=X.shown=!0;let _e=X.k.length;for(let Le=0;Le<y;Le++){let Ue=(re*y+Le)*2,ue=Le===0&&X.used&&X.tip?{p:X.tip,t:0,s:X.len+(X.k[0]?X.k[0].p.distanceTo(X.tip):0),a:X.now}:X.k[Math.min(_e-1,X.used?Le-1:Le)];if(!ue){M.setXYZW(Ue,0,0,0,0),M.setXYZW(Ue+1,0,0,0,0);continue}let Ae=X.k[Math.min(_e-1,(X.used?Le-1:Le)+1)]||ue,ke=X.k[Math.max(0,(X.used?Le-1:Le)-1)]||ue;$.copy(ke.p).sub(Ae.p),$.lengthSq()<.01&&$.copy(ue.p).sub(Ae.p),$.lengthSq()<.01&&$.set(0,1,0);let De=ue.t/X.life,qe=ut(X.w0,X.w1,Math.sqrt(De)),Qe=Le>=_e?0:X.a*ue.a*Math.min(1,(1-De)*1.5)*(Le===_e-1?0:1);for(let je of[0,1])g.setXYZ(Ue+je,ue.p.x,ue.p.y,ue.p.z),x.setXYZ(Ue+je,$.x,$.y,$.z),M.setXYZW(Ue+je,je*2-1,qe,Qe,ue.s+X.id),m.setXYZ(Ue+je,X.c[0],X.c[1],X.c[2])}}),I.visible=A.some(X=>X.on),V&&(g.needsUpdate=x.needsUpdate=M.needsUpdate=m.needsUpdate=!0)}};return Z}var Sv=["engine","cabin","fire","gun","guntail","rocket","boom1","boom2","boom3"],wv=["start","bandits","six","kill1","kill2","kill3","wing","fighter","half","near","last","hurt","smoke","win","lose","down","again","rockets","t_start","t_half","t_near","t_last","t_hurt","t_loco","t_fuel","t_hit1","t_hit2","t_flak","t_win","t_lose","f_start","f_hit1","f_hit2","f_hit3","f_tank","f_run","p_start","p_hit1","p_hit2","p_stack","p_tank","p_last","p_win","s_start","s_half","s_near","s_last","s_big","s_land","s_hit1","s_hit2","s_win","s_lose","heavy","duel","o_jeep","o_truck","o_panz","o_rail","o_fight","o_bomb","o_done1","o_done2","i_start","i_half","i_last","i_win","i_plane","i_ship","i_hit1","i_hit2","i_up","o_gun","o_park","o_fuel","o_ship"],Tv=[...Sv,...wv.map(i=>"radio/"+i)].map(i=>[i,fetch(`assets/${i}.mp3`).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null)]),Bi,ud=0,pa,yl,_l=[],hd=0,dd=0,Qc,hi,Ge,rn,ma,Fs,zi={},bl,jc,eu,fd,yr,pd=0,md=null,tu=0,Us,es=(i,e,t,n,s=rn)=>{let r=Ge.createBufferSource(),a=Ge.createBiquadFilter(),l=Ge.createGain();return r.buffer=i,r.loop=!0,t&&(r.loopStart=e,r.loopEnd=t),a.type="lowpass",a.frequency.value=6e3,l.gain.value=n,r.connect(a).connect(l).connect(s),r.start(0,e),{s:r,g:l.gain,f:a.frequency,r:r.playbackRate,stop(){try{r.stop()}catch{}}}},_r=(i,e=30)=>{let t=Ge.createPanner();return t.panningModel="equalpower",t.distanceModel="inverse",t.refDistance=e,t.rolloffFactor=1,t.positionX.value=i.x,t.positionY.value=i.y,t.positionZ.value=i.z,t.connect(rn),t},ms=(i,e,t=1,n=rn,s=0,r=0,a)=>{let l=zi[i];if(!Ge||!l||tu>26)return null;let u=Ge.createBufferSource(),h=Ge.createGain();if(u.buffer=l,u.playbackRate.value=t,h.gain.value=e,s){let p=Ge.createBiquadFilter();p.type="lowpass",p.frequency.value=s,u.connect(p).connect(h)}else u.connect(h);return h.connect(n),tu++,u.onended=()=>{tu--,h.disconnect()},u.start(0,r,a),u},gs=(i,e=70,t=28,n=.3)=>{let s=Ge.currentTime,r=Ge.createOscillator(),a=Ge.createGain();r.frequency.setValueAtTime(e,s),r.frequency.exponentialRampToValueAtTime(t,s+n),a.gain.setValueAtTime(i,s),a.gain.exponentialRampToValueAtTime(.001,s+n),r.connect(a).connect(rn),r.start(s),r.stop(s+n)},ti=(i,e,t,n,s,r="bandpass")=>{let a=Ge.currentTime,l=Ge.createBufferSource(),u=Ge.createBiquadFilter(),h=Ge.createGain();l.buffer=Fs,u.type=r,u.frequency.setValueAtTime(e,a),u.frequency.exponentialRampToValueAtTime(t,a+n),h.gain.setValueAtTime(s,a),h.gain.exponentialRampToValueAtTime(.001,a+n),l.connect(u).connect(h).connect(i),l.start(a,Math.random()*2),l.stop(a+n)},Ev=()=>{let e=Ge.createBuffer(1,8192,Ge.sampleRate),t=e.getChannelData(0),n=0;for(let s=0;s<12;s++){let r=(s+te(-.05,.05))/12*8192,a=[1,.72,.9,.68,.95,.75,1,.66,.86,.74,.93,.7][s];for(let l=0;l<8192*.3;l++){let u=l/682.6666666666666;t[Math.floor(r+l+8192)%8192]+=a*(Math.exp(-u*2.4)*Math.sin(u*5.6+Math.exp(-u*4)*2.5)+.3*Math.exp(-u*5)*(Math.random()*2-1))}}for(let s of t)n=Math.max(n,Math.abs(s));for(let s=0;s<8192;s++)t[s]/=n;return e},Ne={get tap(){return{X:Ge,out:rn,end:Ge&&Ne.last}},async start(){if(Ge)return Ge.resume();Ge=new AudioContext;let i=Ge.createDynamicsCompressor(),e=Ge.createDynamicsCompressor(),t=Ge.createGain();i.threshold.value=-12,i.ratio.value=2.5,i.attack.value=.012,i.release.value=.18,e.threshold.value=-5,e.knee.value=0,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,t.gain.value=.72,rn=Ge.createGain(),rn.gain.value=.9,rn.connect(i).connect(e).connect(t).connect(Ge.destination),Ne.last=t;let n=(u,h,p,c=0)=>{let o=Math.floor(Ge.sampleRate*u),_=Ge.createBuffer(2,o,Ge.sampleRate),f=Ge.createConvolver(),E=Ge.createGain();for(let v of[0,1]){let d=_.getChannelData(v),y=0;for(let b=0;b<o;b++){let g=b/o;y+=(Math.random()*2-1-y)*(1-h*(.4+g*.6)),d[b]=b<c*Ge.sampleRate?0:y*(1-g)**3}}return f.buffer=_,E.gain.value=p,E.connect(f).connect(rn),E};pa=n(.22,.35,.5),yl=n(2.6,.93,1.1,.05),ma=Ge.createGain(),ma.connect(e),Fs=Ge.createBuffer(1,Ge.sampleRate*3,Ge.sampleRate);let s=Fs.getChannelData(0);for(let u=0;u<s.length;u++)s[u]=Math.random()*2-1;Us=Ge.createGain(),Us.connect(rn),Qc=es(Fs,0,0,0),Qc.f.value=90,hi=(u,h,p,c="sine",o=0,_=rn,f)=>{let E=Ge.currentTime+o,v=Ge.createOscillator(),d=Ge.createGain();v.type=c,v.frequency.setValueAtTime(u,E),f&&v.frequency.exponentialRampToValueAtTime(f,E+h),d.gain.setValueAtTime(1e-4,E),d.gain.linearRampToValueAtTime(p,E+.004),d.gain.exponentialRampToValueAtTime(1e-4,E+h),v.connect(d).connect(_),v.start(E),v.stop(E+h+.02)},eu=es(Fs,0,0,0);let r=Ge.createWaveShaper(),a=new Float32Array(257);for(let u=0;u<257;u++)a[u]=Math.tanh((u/128-1)*1.8);r.curve=a;let l=Ge.createGain();l.gain.value=.55,r.connect(l).connect(Us),bl=es(Ev(),0,0,0,r);for(let[u,h]of Tv)h.then(p=>p&&Ge.decodeAudioData(p.slice(0)).then(c=>{zi[u]=c,u==="cabin"&&(jc=es(c,.1,9.1,0,Us)),u==="engine"&&(Ne.rec=es(c,.1,6.9,0,Us)),u==="fire"&&(fd=es(c,.1,6.1,0))},()=>{}))},ears(i,e){if(!Ge)return;let t=Ge.listener;t.forwardX?(t.forwardX.value=i.x,t.forwardY.value=i.y,t.forwardZ.value=i.z,t.upX.value=e.x,t.upY.value=e.y,t.upZ.value=e.z):t.setOrientation(i.x,i.y,i.z,e.x,e.y,e.z)},fly(i,e,t,n,s,r=1){if(!Ge)return;let a=Ge.currentTime,l=.12;if(bl.r.setTargetAtTime((1500+i*1500)/120*8192/Ge.sampleRate,a,l),bl.g.setTargetAtTime(r*(.055+e*.085),a,l),bl.f.setTargetAtTime(700+e*2600+i*700,a,l),Ne.rec?.g.setTargetAtTime(r*(.055+e*.055),a,l),Ne.rec?.f.setTargetAtTime(2500+e*5e3,a,l),Ne.rec?.r.setTargetAtTime(.72+i*.42,a,l),jc?.g.setTargetAtTime(r*.13,a,l),jc?.r.setTargetAtTime(.8+i*.35,a,l),eu.g.setTargetAtTime(r*Ee((t-60)/160)**1.6*.1+r*Ee(Math.abs(n)-1.5,0,5)*.03,a,.1),eu.f.setTargetAtTime(420+t*9,a,.1),fd?.g.setTargetAtTime(s*.22,a,.2),r===1&&Math.abs(n)>3.4&&a>dd){dd=a+te(.35,1.1);let u=te(95,210);hi(u,te(.12,.3),.05,"sawtooth",0,pa,u*te(.8,1.3))}},air(i,e){if(!Ge)return;let t=Ge.currentTime;if(Qc?.g.setTargetAtTime(i*1.5,t,.05),e&&t>hd){hd=t+.85;for(let n of[0,.16])hi(720,.1,.05,"square",n)}},others(i){if(!Ge||!zi.engine)return;for(;_l.length<3;){let t=Ge.createPanner();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=38,t.rolloffFactor=1.25,t.connect(rn);let n=es(zi.engine,.1+_l.length*.4,6.9,0,t);_l.push({n:t,l:n})}let e=Ge.currentTime;_l.forEach(({n:t,l:n},s)=>{let r=i[s];if(n.g.setTargetAtTime(r?.75:0,e,.15),!r)return;let a=Math.hypot(r.p.x,r.p.y,r.p.z)||1;t.positionX.setTargetAtTime(r.p.x,e,.03),t.positionY.setTargetAtTime(r.p.y,e,.03),t.positionZ.setTargetAtTime(r.p.z,e,.03);let l=-(r.v.x*r.p.x+r.v.y*r.p.y+r.v.z*r.p.z)/a;n.r.setTargetAtTime((r.big?.82:1.15)*Ee(340/(340-Ee(l,-220,220)),.6,2.2),e,.06),n.f.setTargetAtTime(Ee(7e3-a*12,700,7e3),e,.1)})},guns(i){if(!(!Ge||!zi.gun)){if(i&&!yr)yr=[[1.12,1],[1.27,.8],[.81,.9]].map(([e,t],n)=>{let s=Ge.createBiquadFilter();s.type="highshelf",s.frequency.value=2600,s.gain.value=n===2?0:11,s.connect(rn);let r=es(zi.gun,.0035,.4575,0,s);return r.g.setValueAtTime(t*.92,Ge.currentTime),r.r.value=e,r.f.value=n===2?1500:15e3,r}),ms("gun",.9,1,pa,0,0,.3),gs(1.1,120,42,.16);else if(!i&&yr){for(let e of yr)e.g.setTargetAtTime(0,Ge.currentTime,.012),setTimeout(()=>e.stop(),120);yr=null,ms("guntail",1.3,1),ms("guntail",.7,.8,yl);for(let e=0;e<5;e++)hi(te(2600,5200),.07,.022,"triangle",.08+e*te(.03,.07),pa)}yr?Us.gain.setTargetAtTime(.35,Ge.currentTime,.03):Us.gain.setTargetAtTime(1,Ge.currentTime,.3)}},knock(){Ge&&(gs(.85,130,48,.06),ti(pa,5200,1800,.03,.5))},bite(){Ge&&(hi(1500,.035,.13,"triangle",0,rn,700),ti(rn,5200,2600,.03,.28))},down(){Ge&&(gs(1.2,105,24,.7),hi(392,.5,.05,"triangle",.05),hi(587,.8,.05,"triangle",.16))},switch(i=!0){Ge&&(ti(rn,i?4200:3e3,1500,.022,.5),hi(i?340:260,.045,.12,"square",.004,rn,120))},hover(){Ge&&ti(rn,3e3,2200,.014,.13)},slow(){Ge&&(hi(150,1.1,.16,"sine",0,rn,38),ti(rn,900,120,.9,.25,"lowpass"))},power(i){Ge&&(gs(i?1.3:.5,i?60:90,i?130:30,.4),(i?[330,440,660]:[440,330]).forEach((e,t)=>hi(e,.35,.09,"triangle",t*.08)),i&&ti(rn,500,5e3,.45,.4))},train(i,e=0){if(!Ge||!Fs)return;if(!Bi){let n=Ge.createPanner();n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=55,n.rolloffFactor=1.3,n.connect(rn),Bi={n,l:es(Fs,0,0,0,n)},Bi.l.f.value=900}let t=Ge.currentTime;if(!i||Math.hypot(i.x,i.y,i.z)>1500)return void Bi.l.g.setTargetAtTime(0,t,.2);Bi.n.positionX.setTargetAtTime(i.x,t,.03),Bi.n.positionY.setTargetAtTime(i.y,t,.03),Bi.n.positionZ.setTargetAtTime(i.z,t,.03),t>ud&&(ud=t+Ee(3.2/Math.max(e,1),.16,1),Bi.l.g.cancelScheduledValues(t),Bi.l.g.setTargetAtTime(1.5,t,.012),Bi.l.g.setTargetAtTime(.22,t+.06,.05))},whistle(i){if(!Ge)return;let e=_r(i.clone().setLength(Math.min(i.length(),260)),120);for(let[t,n]of[[0,.5],[.75,1.5]])for(let s of[415,523,622])hi(s,n,.22,"triangle",t,e,s*.97),hi(s*2,n,.05,"sine",t,e,s*1.94)},steam(i){Ge&&ti(_r(i,90),5200,2400,1.8,1.1,"highpass")},hit(i){if(!Ge)return;let e=_r(i,90);ti(e,3400,1300,.07,.7)},clang(i=1){if(Ge){ti(rn,2600,500,.16,.9*i),gs(.8*i,160,60,.16);for(let e of[830,1270,2110]){let t=Ge.currentTime,n=Ge.createOscillator(),s=Ge.createGain();n.type="triangle",n.frequency.value=e*te(.9,1.1),s.gain.setValueAtTime(.1*i,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(s).connect(rn),n.start(t),n.stop(t+.3)}}},whizz(i){Ge&&ti(_r(i,6),2600,700,.16,.8)},rocket(){Ge&&(ms("rocket",1.9,.8),ms("rocket",.8,.6,yl),gs(1.2,150,36,.35),ti(rn,1800,260,.9,.7,"lowpass"),gs(.7,90,34,.3))},boom(i,e=1){if(!Ge)return;let t=Math.hypot(i.x,i.y,i.z),n=Ee(9e3-t*6,700,9e3),s=_r(i,130*e);setTimeout(()=>{ms(t<500?"boom3":"boom1",1.9*e,te(.72,.92),s,n),ms("boom2",1.5,te(.9,1.15),s,n);let r=Ge.createGain();r.gain.value=Ee(1.1-t/1100,.15,1),r.connect(yl),ms("boom1",.8*e,te(.6,.75),r),t<260&&ti(s,7e3,900,.12,1.6*e,"highpass"),t<450&&gs((1-t/450)*1.2,62,22,.8)},Math.min(900,t/700*1e3))},pass(i){if(!Ge||!zi.engine)return;let e=_r(i,45),t=Ge.createBufferSource(),n=Ge.createGain(),s=Ge.currentTime;t.buffer=zi.engine,t.playbackRate.setValueAtTime(1.75,s),t.playbackRate.exponentialRampToValueAtTime(1.05,s+.8),n.gain.setValueAtTime(.01,s),n.gain.linearRampToValueAtTime(2.2,s+.3),n.gain.exponentialRampToValueAtTime(.001,s+1.7),t.connect(n).connect(e),t.start(s,.5),t.stop(s+1.8)},say(i,e){if(!Ge||!zi["radio/"+i])return;let t=Ge.currentTime;if(t<pd&&!e)return;try{e&&md?.stop()}catch{}let n=zi["radio/"+i],s=Ge.createBufferSource();s.buffer=n,s.connect(ma),ma.gain.value=1,ti(ma,2400,1900,.05,.35),s.start(t+.05),pd=t+n.duration+1.2,md=s,rn.gain.setTargetAtTime(.62,t,.05),rn.gain.setTargetAtTime(.9,t+n.duration,.2)},beep(i=880,e=.09,t=.16){if(!Ge)return;let n=Ge.currentTime,s=Ge.createOscillator(),r=Ge.createGain();s.frequency.value=i,r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(r).connect(rn),s.start(n),s.stop(n+e)},quiet(){Ge?.suspend()},loud(){Ge?.resume()}};var gd=j(0,1,0),Av={loco:"loco",tiger:"tiger",box:"cars",fuel:"cars",flat:"cars",flak:"cars",gun:"cars"};async function vs(i,e="train.bin",t=Av,n=["loco","tiger","gun"],s=24,r=0){await gl(e);let a={};await Promise.all([...new Set(Object.values(t))].map(async o=>{a[o]=await qn(o+".webp")}));let l="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=dm; vS=0.;",u={},h=new Tt,p=j(1,1,1),c=j();for(let o in t)u[o]=(n.includes(o)?["","_low"]:[""]).map(_=>{let f=_i(o+_,!0),E={};for(let d of["r0","r1","r2","dm"])E[d]=new vn(new Float32Array(s*4),4),E[d].setUsage(Hn),f.setAttribute(d,E[d]);f.instanceCount=0;let v=new ht(f,Ft("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",l,vl(!1),{side:Wt,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm;",def:"uniform sampler2D uA;",u:{uA:{value:a[t[o]]}}}));return v.frustumCulled=!1,v.renderOrder=-6,v.visible=!1,i.add(v),{g:f,t:E,m:v,n:0,N:s}});return{begin(){for(let o in u)for(let _ of u[o])_.n=0},put(o,_,f,E,v={},d=1){c.copy(_).sub(E),p.set(d,d*(v.sy??1),d);let y=c.length()/d-r,b=u[o],g=b[y<(cn?230:480)?0:b.length-1];if(g.n>=g.N)return;h.compose(c,f,p);let x=h.elements,M=g.n++;g.t.r0.setXYZW(M,x[0],x[4],x[8],x[12]),g.t.r1.setXYZW(M,x[1],x[5],x[9],x[13]),g.t.r2.setXYZW(M,x[2],x[6],x[10],x[14]),g.t.dm.setXYZW(M,0,v.soot||0,v.flash||0,0)},end(){for(let o in u)for(let _ of u[o])if(_.g.instanceCount=_.n,_.m.visible=_.n>0,_.n)for(let f in _.t)_.t[f].needsUpdate=!0}}}var vd={loco:120,flak:30,box:38,fuel:22,flat:48},Rv={L:"loco",F:"flak",B:"box",T:"fuel",P:"flat"},nu=6400;function xd(i){let{G:e,me:t,fx:n,on:s,W:r,L:a,shake:l,after:u,shoot:h,fires:p}=i,c=j(),o=j(),_=j(),f=j(),E=new It,v=new Tt,d=null,y=null,b=[],g=null,x=!1,M=!1,m=0,S=0,I=0,A=0,D=()=>q.cars,L=T=>T.state==="fly",F=T=>wt[T.k].len/2,k=T=>{let H=F(T)*.62;d.spot(T.s+H,c),d.spot(T.s-H,o),T.p.copy(c).add(o).multiplyScalar(.5),T.fw.copy(c).sub(o).normalize(),v.lookAt(o.set(0,0,0),T.fw,gd),T.q.setFromRotationMatrix(v),T.v>1&&T.q.multiply(E.setFromAxisAngle(o.set(0,0,1),Math.sin(e.t*3.1+T.i*1.7)*.006)),T.qi.copy(T.q).invert(),T.v2.copy(T.fw).multiplyScalar(T.v)},q={cars:[],get R(){return d},get ready(){return!!d},wrecks:()=>b,equip(T,H){d=T,y=H},get stock(){return y},get head(){return q.cars[0]},get tail(){return q.cars[q.cars.length-1]},dir(T){let H=q.cars.find(L)||q.cars[0];return T.copy(H.fw).setY(0).normalize()},start(T=!0){T&&(n.clear(),d.clean()),g&&n.drop(g),b=[],g=null,x=M=!1,m=0,A=0;let H=[...a().cars].map(G=>Rv[G]),B=d.end-nu;return q.cars=H.map((G,$)=>{$&&(B-=F({k:H[$-1]})+F({k:G})+.35);let ce={k:G,i:$,s:B,v:a().rail,car:!0,big:!0,p:j(),v2:j(),fw:j(),q:new It,qi:new It,aimq:new It,state:"fly",wound:0,flash:0,soot:0,gun:te(2,4),burst:0,seed:te(0,9),free:!1};return k(ce),ce}),e.togo=nu,q.cars},nearest(T){let H=null,B=1e9;for(let G of q.cars)if(L(G)){let $=G.p.distanceTo(T);$<B&&(B=$,H=G)}return H&&{f:H,r:B}},dist(T,H){c.copy(H).sub(T.p).applyQuaternion(T.qi);let B=F(T);return c.z-=Ee(c.z,-B,B),c.y-=Ee(c.y,0,4*Kt),c.length()},hurt(T,H,B){L(T)&&(T.flash=.5,T.wound+=H/(vd[T.k]*a().tough),T.soot=Ee(T.wound*.8),T.wound>.45&&!T.burning&&(T.burning=!0,e.score+=100,T.k==="loco"&&Ne.steam?.(c.copy(T.p).sub(t.p))),T.wound>=1&&q.kill(T))},kill(T){if(!L(T))return;T.state="gone",T.burst=0,e.free||e.left--,e.kills++,e.down++,e.run=e.t-(e.lastKill??-99)<9?(e.run||1)+1:1,e.lastKill=e.t,e.score+={loco:2500,fuel:1e3,box:800,flat:1200,flak:1e3}[T.k]*Math.min(e.run,5),Ne.down(),s.pulse(.9,160);let H=T.p.distanceTo(t.p),B=o.copy(T.p).add(j(0,3*Kt,0)).clone(),G=T.v2.clone().multiplyScalar(.5),$={fuel:4.4,box:3.6,loco:3.6,flat:2.6,flak:2.3}[T.k];if(H<700&&(T.k==="fuel"||T.k==="loco"||!e.left&&!e.free)&&(e.slow=Math.max(e.slow||0,e.left||e.free?.55:1.6)),n.boom(B,G,$),Ne.boom(c.copy(B).sub(t.p),T.k==="flak"?1.1:1.7),l(B,520),d.hole(T.p,6+$*2.4),p.push({p:T.p.clone(),t:70,n:0,k:T.k==="fuel"?1.8:1.1}),T.k==="fuel")for(let N=0;N<4;N++){let Z=B.clone().addScaledVector(T.fw,te(-15,15)).add(j(te(-8,8),te(4,24),te(-8,8)));u(.12+N*.13,()=>n.boom(Z,j(0,9,0),te(2,3.1)))}if(T.k==="box")for(let N=0;N<5;N++)u(.2+N*te(.16,.3),()=>{let Z=T.p.clone().add(j(te(-11,11),te(3,17),te(-11,11)));n.boom(Z,j(0,8,0),te(.8,1.5)),Ne.boom(c.copy(Z).sub(t.p),.7),n.spark(Z,j(0,20,0),8)});if(T.k==="loco")for(let N=0;N<16;N++)n.puff(B,j(te(-14,14),te(12,34),te(-14,14)),4,te(22,40),te(3,7),{c:[.62,.64,.66],a:.75,drag:1.1});let ce=(N,Z,O=0)=>{let C=Math.random()<.5?-1:1;b.push({k:N,p:T.p.clone().add(j(0,O,0)),q:T.q.clone(),v:T.v2.clone().multiplyScalar(.8).add(j(-T.fw.z,0,T.fw.x).multiplyScalar(C*te(2,6))).add(j(0,Z,0)),ax:T.fw.clone(),w:C*te(.8,2),rest:!1,h:(N==="gun"||N==="tiger"?.3:1.1)*Kt,t:0})};ce(T.k,T.k==="loco"?3.5:te(8,14)),T.k==="flat"&&ce("tiger",te(11,17),1.6*Kt),T.k==="flak"&&ce("gun",te(16,24),1.6*Kt);let Pe={fuel:.7,box:.5,loco:.25,flat:.15,flak:.2}[T.k];for(let N of q.cars)if(L(N)&&Math.abs(N.i-T.i)<=1){let Z=Math.min(Pe*(N.k==="loco"?.4:1),T.k==="fuel"?1:.92-N.wound)*vd[N.k]*a().tough;Z>0&&u(.28,()=>q.hurt(N,Z,T.p))}let se=q.cars[T.i+1];se&&(se.free=!0),T.k==="loco"?(e.free||(e.stopped=!0),q.halt=e.t,g&&(n.drop(g),g=null),s.shout(e.left||e.free?"\u05D4\u05E7\u05D8\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3! \u05D4\u05E8\u05DB\u05D1\u05EA \u05E0\u05E2\u05E6\u05E8\u05EA":"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!",2.4,"#ffd45e"),Ne.say("t_loco",!0)):(s.shout(!e.left&&!e.free?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!":{fuel:"\u05DE\u05DB\u05DC\u05D9\u05EA \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D4!",box:"\u05E7\u05E8\u05D5\u05DF \u05EA\u05D7\u05DE\u05D5\u05E9\u05EA \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!",flat:"\u05D8\u05E0\u05E7 \u05D4\u05D5\u05E9\u05DE\u05D3!",flak:"\u05EA\u05D5\u05EA\u05D7 \u05E0\u05F4\u05DE \u05D4\u05D5\u05E9\u05DE\u05D3!"}[T.k]+(e.free?"":` \u05E0\u05E9\u05D0\u05E8\u05D5 ${e.left}`),1.9,"#ffd45e"),e.left===1&&!e.free?Ne.say("t_last",!0):(e.left||e.free)&&Ne.say(T.k==="fuel"?"t_fuel":T.k==="flak"?"t_flak":m++%2?"t_hit2":"t_hit1")),e.run>1&&(e.left||e.free)&&u(.7,()=>s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][e.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.2,"#ff8a4a"))},update(T,H){I-=T;let B=q.cars[0];for(let G of q.cars){if(!L(G))continue;G.flash=Math.max(0,G.flash-T*5);let $=q.cars[G.i-1];G.i?!G.free&&L($)?(G.s=$.s-F($)-F(G)-.35,G.v=$.v):(G.v=Math.max(0,G.v-T*3.6),G.s+=G.v*T,G.v>2&&Math.random()<T*14&&n.puff(o.copy(G.p).add(j(te(-1.5,1.5),.3,te(-3,3))),j(te(-3,3),te(2,6),te(-3,3)),.35,.1,.3,{kind:3,c:[1,.6,.2],a:.8})):(G.v+=Ee(a().rail-G.v,-T*4,T*1.5),G.s+=G.v*T),(G.v||G.dirty!==!1)&&(k(G),G.dirty=G.v>0),G.burning&&Math.random()<T*16&&(o.set(te(-1,1)*Kt,3.2*Kt,te(-4,4)*Kt).applyQuaternion(G.q).add(G.p),n.puff(o,c.set(0,te(3,6),0).addScaledVector(G.v2,.7),1.6,4.5,te(.35,.6),{kind:1,a:1,drag:.3}),Math.random()<.4&&n.puff(o,c.set(1,6,0).addScaledVector(G.v2,.5),2,12,3.5,{a:.55})),G.k==="flak"&&U(G,T,H)}if(B&&L(B)){if(o.set(0,5.2*Kt,-9.9*Kt).applyQuaternion(B.q).add(B.p),!g&&(g=n.trail({w0:3.6,w1:56,life:28,a:1,c:[.04,.04,.043],gap:13}),g))for(let G=30;G>0;G--){let $=G*13/Math.max(B.v,5);d.spot(B.s+9.9*Kt-G*13,c),c.y+=7*Kt+$*4.6,n.lay(g,c),g.k[0].t=$}if(g){for(let G of g.k)G.p.y+=T*4.6,G.p.x+=T*.8;c.copy(o).y+=2+Math.sin(e.t*9)*.25,n.lay(g,c,.85+.15*Math.sin(e.t*9))}if((S-=T)<0){S=.22,n.puff(o,c.set(te(-1,1),11,te(-1,1)).addScaledVector(B.v2,.8),.9,te(6,9),1.9,{c:[.16,.16,.165],a:.6,drag:1.2});for(let G of[-1,1])Math.random()<.5&&n.puff(o.set(G*1.9*Kt,.9*Kt,-8*Kt).applyQuaternion(B.q).add(B.p),c.set(G*5,.8,0).applyQuaternion(B.q).addScaledVector(B.v2,.9),.5,3,.8,{c:[.7,.72,.74],a:.4,drag:1.6})}e.togo=Math.max(0,d.end-B.s)}if(e.mode==="fly"&&!e.closing&&!e.free&&(!x&&!e.stopped&&e.togo<nu/2&&(x=!0,Ne.say("t_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05EA\u05D7\u05E0\u05D4",1.8)),!M&&!e.stopped&&e.togo<1300&&(M=!0,Ne.say("t_near",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DB\u05DE\u05E2\u05D8 \u05D1\u05EA\u05D7\u05E0\u05D4!",2.2,"#ff9a7a"),Ne.whistle?.(c.copy(B.p).sub(t.p))),!e.stopped&&e.togo<=5?(Ne.say("t_lose",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D2\u05D9\u05E2\u05D4 \u05DC\u05EA\u05D7\u05E0\u05D4",3,"#ff9a7a"),i.finish(!1)):e.left<=0&&i.finish(!0)),H&&I<0){for(let G of q.cars)if(L(G)&&(c.copy(t.p).sub(G.p),c.y<22&&Math.hypot(c.x,c.z)<16)){I=9,e.score+=300,e.shake=Math.max(e.shake,.35),s.pulse(.8,180),s.shout("\u05DE\u05E2\u05D1\u05E8 \u05E0\u05DE\u05D5\u05DA! +300",1.2,"#7dffb0");break}}for(let G of b){if(G.t+=T,G.rest)continue;G.v.y-=9.8*1.3*T,G.p.addScaledVector(G.v,T),G.q.premultiply(E.setFromAxisAngle(G.ax,G.w*T));let $=r.h(G.p.x,G.p.z)+G.h;G.p.y<$?(G.p.y=$,G.v.y<-5?(n.puff(G.p,j(0,6,0),5,17,2.6,{c:[.24,.19,.14],a:.55}),G.v.y*=-.22,G.w*=.5):(G.v.y=0,G.w*=Math.exp(-T*5)),G.v.x*=Math.exp(-T*2.4),G.v.z*=Math.exp(-T*2.4),G.v.lengthSq()<.4&&G.t>2&&(G.rest=!0)):Math.random()<T*14&&n.puff(G.p,c.copy(G.v).multiplyScalar(.6),1.4,5,.5,{kind:1,a:.9})}},draw(T){if(d){if(d.begin(),y.begin(),q.cars.length)for(let H of q.cars){if(!L(H))continue;y.put(H.k,H.p,H.q,T,H,Kt),H.k==="flat"&&y.put("tiger",c.set(0,1.55*Kt,0).applyQuaternion(H.q).add(H.p),H.q,T,H,Kt),H.k==="flak"&&y.put("gun",c.set(0,1.5*Kt,0).applyQuaternion(H.q).add(H.p),H.aimq,T,H,Kt);let B=Math.atan2(H.fw.x,H.fw.z);f.copy(H.p),f.y-=.18,f.x+=1.6*Kt,f.z-=1.15*Kt,d.shadow(f,B,3.3*Kt,F(H)+.3,.62)}for(let H of b)y.put(H.k,H.p,H.q,T,{soot:1},Kt)}},last(){y?.end()},hide(){y&&(y.begin(),y.end())}},U=(T,H,B)=>{c.copy(t.p).sub(T.p);let G=c.length(),$=Math.atan2(-c.x,-c.z);if(E.setFromAxisAngle(gd,$),T.aimq.slerp(E,Qt(H,3.2)),T.gun-=H,T.flash>0&&(T.gun=Math.max(T.gun,1.6),T.burst=0),!B||e.calm>0||G>950||G<90||T.gun>0)return;if(!T.burst){if(e.guns>=(e.level>1?2:1)||e.rest>0)return;T.burst=Math.round(te(8,13))}e.guns++,T.gun=.075,--T.burst<=0&&(T.burst=0,T.gun=te(3,6),e.rest=[2.2,1.5,.8][e.level]);let ce=T.burst%2?1:-1;if(_.set(ce*.62,3.9+(T.burst%4>1?.4:0),-2.2).multiplyScalar(Kt).applyQuaternion(T.aimq).add(T.p),h(_,T.v2,640,a().aim*1.5,.55,"flak"),T.burst===1&&G<800&&t.p.y-T.p.y>90){o.copy(t.p).addScaledVector(t.vel,1.1).add(f.randomDirection().multiplyScalar(75));let Pe=o.clone();u(.8,()=>n.flak(Pe))}};return q}var yd=j(0,1,0),_d=cn||un,Ml={jeep:{hp:5,v:17,pts:300,k:.8},truck:{hp:9,v:12,pts:400,k:1.25},scout:{hp:11,v:15,pts:500,k:1},half:{hp:13,v:11,pts:600,k:1.2},panz:{hp:22,v:7,pts:1e3,k:1.6},post:{hp:12,v:0,pts:700,k:1.3}},bd=[["road",["jeep","jeep","jeep"]],["road",["scout","truck","truck","truck","half"]],["field",["panz","panz","panz"]],["road",["jeep","jeep"]],["road",["half","half","truck","truck"]],["stand",["post"]],["road",["panz","panz","panz","truck"]],["field",["half","panz","half"]],["road",["truck","truck","truck","truck"]],["stand",["post"]],["road",["jeep","scout","jeep"]]];function Md(i){let{G:e,me:t,fx:n,on:s,W:r,shake:a,after:l,shoot:u,fires:h}=i,p=j(),c=j(),o=j(),_=j(),f=new It,E=new Tt,v=null,d=null,y=null,b=[],g=[],x=0,M=2,m=0,S=0,I=10,A=[],D=N=>N[Math.floor(Math.random()*N.length)],L=N=>N.state==="fly",F=(N,Z,O)=>{let C=N.path,Y=C.length;if(Y){let ee=C[Y-1],V=Math.hypot(Z-ee.x,O-ee.z);if(V<.6)return;C.push({x:Z,z:O,s:ee.s+V})}else C.push({x:Z,z:O,s:0})},k=(N,Z,O)=>{let C=v.e[Z],Y=C.p;for(let ee=0;ee<Y.length;ee++){let V=Y[O?Y.length-1-ee:ee];F(N,V[0],V[1])}N.at=O?C.a:C.b,N.last=Z},q=N=>{let Z=N.path,O=Z[Z.length-1],C=Z[Math.max(0,Z.length-2)],Y=O.x-C.x,ee=O.z-C.z,V=Math.hypot(Y,ee)||1,X=null,re=-9;for(let _e of v.at[N.at]){if(_e===N.last)continue;let Le=v.e[_e],Ue=Le.b===N.at,ue=Ue?Le.p[Le.p.length-2]:Le.p[1],Ae=ue[0]-O.x,ke=ue[1]-O.z,De=(Ae*Y+ke*ee)/(Math.hypot(Ae,ke)||1)/V+te(0,.9)-v.h[_e]*.13;De>re&&(re=De,X=[_e,Ue])}if(!X){let _e=v.e[N.last];X=[N.last,_e.b===N.at]}k(N,...X)},U=(N,Z,O)=>{let C=N.path,Y=N.i||0;for(;Y>0&&C[Y].s>Z;)Y--;for(;Y<C.length-2&&C[Y+1].s<Z;)Y++;N.i=Y;let ee=C[Y],V=C[Math.min(C.length-1,Y+1)],X=V.s>ee.s?Ee((Z-ee.s)/(V.s-ee.s)):0;return O.x=ut(ee.x,V.x,X),O.z=ut(ee.z,V.z,X),O},T=(N,Z)=>Math.hypot(N-t.p.x,Z-t.p.z),H=(N,Z,O,C)=>{let Y=null,ee=1e9;for(let V=0;V<26;V++){let X=D(N),[re,_e]=Z(X),Le=T(re,_e),Ue=Le<O?(O-Le)*4:Le>C?Le-C:0;for(let ue of b)ue.men[0]&&(Ue+=Math.max(0,330-Math.hypot(ue.men[0].p.x-re,ue.men[0].p.z-_e)));Ue<ee&&(ee=Ue,Y=X)}return Y},B=(N,Z)=>{let[O,C]=bd[x++%bd.length],Y={kind:O,v:0,s:0,men:[],t:0,gap:0,quick:0,seed:te(0,9)};if(O==="road"){let ee=H(v.long,X=>v.e[X].p[0],N,Z);Y.path=[],k(Y,ee,Math.random()<.5),Y.gap=C[0]==="jeep"?19:25;let V=C.length*Y.gap+60;for(let X=0;X<40&&Y.path[Y.path.length-1].s<V;X++)q(Y);Y.s=C.length*Y.gap}else if(O==="field"){let ee=H(v.f,V=>V,N,Z);Y.f=ee,Y.len=Math.hypot(ee[2]-ee[0],ee[3]-ee[1]),Y.way=1,Y.s=te(.1,.6)*Y.len,Y.fw=j((ee[2]-ee[0])/Y.len,0,(ee[3]-ee[1])/Y.len)}else Y.c=H(v.s,ee=>ee,N,Z);Y.top=Math.min(...C.map(ee=>Ml[ee].v)),C.forEach((ee,V)=>{let X={k:ee,i:V,g:Y,car:!0,ground:!0,big:!1,p:j(),v:j(),v2:j(),fw:j(0,0,-1),q:new It,qi:new It,aimq:new It,state:"fly",wound:0,flash:0,soot:0,off:0,gun:te(1,5),burst:0,seed:te(0,9)};Y.men.push(X),e.foes.push(X)}),b.push(Y),Y.v=Y.top;for(let ee of Y.men)$(ee,1)},G=(N,Z)=>{let O=(wt[N.k].len||6)*.36;p.copy(N.p).addScaledVector(N.fw,O),p.y=r.h(p.x,p.z),c.copy(N.p).addScaledVector(N.fw,-O),c.y=r.h(c.x,c.z),N.p.y=(p.y+c.y)/2+.06+(y?.G.visible?.1:0),E.lookAt(o.set(0,0,0),_.copy(p).sub(c),yd),f.setFromRotationMatrix(E),N.q.slerp(f,Z),N.g.v>2&&N.q.multiply(f.setFromAxisAngle(o.set(1,0,0),Math.sin(e.t*9+N.seed)*.012)),N.qi.copy(N.q).invert()},$=(N,Z)=>{let O=N.g;if(O.kind==="road"){let C=O.s-N.i*O.gap;U(O,C+2.5,p);let Y=p.x,ee=p.z;U(O,C-2.5,p);let V=Y-p.x,X=ee-p.z,re=Math.hypot(V,X)||1;N.off=ut(N.off,1.9+(O.quick>0&&N.k==="jeep"?Math.sin(e.t*1.9+N.seed)*3.4:0),Qt(Z,2));let _e=(Y+p.x)/2-X/re*N.off,Le=(ee+p.z)/2+V/re*N.off;Z<1&&Z>0?(_.set(_e-N.p.x,0,Le-N.p.z),_.lengthSq()>1e-5&&N.fw.lerp(_.normalize(),Qt(Z,8)).normalize()):N.fw.set(V/re,0,X/re),N.p.x=_e,N.p.z=Le}else if(O.kind==="field"){let C=(N.i-(O.men.length-1)/2)*19;N.p.set(O.f[0]+O.fw.x*O.s-O.fw.z*C,0,O.f[1]+O.fw.z*O.s+O.fw.x*C),N.fw.lerp(_.copy(O.fw).multiplyScalar(O.way),Z>=1?1:Qt(Z,.9)),N.fw.lengthSq()<.01&&N.fw.set(-O.fw.z,0,O.fw.x),N.fw.normalize()}else N.p.set(O.c[0],0,O.c[1]);N.v2.copy(N.fw).multiplyScalar(O.kind==="stand"?0:O.v),N.v.copy(N.v2),G(N,Z>=1?1:Qt(Z,7))},ce={equip(N,Z,O){v=N,d=Z,y=O,v.at=v.n.map(()=>[]),v.e=v.e.map((C,Y)=>{let ee=[];for(let V=2;V<C.length;V+=2)ee.push([C[V],C[V+1]]);return v.at[C[0]].push(Y),v.at[C[1]].push(Y),{a:C[0],b:C[1],p:ee}}),v.long=v.e.map((C,Y)=>Y).filter(C=>v.e[C].p.reduce((Y,ee,V,X)=>V?Y+Math.hypot(ee[0]-X[V-1][0],ee[1]-X[V-1][1]):0,0)>90&&v.h[C]<3)},get ready(){return!!v},get groups(){return b},get hulks(){return g},start(){b=[],g=[],x=0,S=0,I=10,M=2,m=6,A=[];for(let N=0;N<(_d?9:11);N++)B(N<4?420:800,N<4?900:2300);for(let N=0;N<4;N++){let Z=H(v.s,O=>O,900,2600);h.push({p:j(Z[0],r.h(Z[0],Z[1])+2,Z[1]),t:1e9,n:te(0,1),k:te(.5,.9)})}},dist(N,Z){p.copy(Z).sub(N.p).applyQuaternion(N.qi);let O=wt[N.k].len/2;return p.z-=Ee(p.z,-O,O),p.y-=Ee(p.y,0,3),p.length()},hurt(N,Z){L(N)&&(N.flash=.5,N.wound+=Z/Ml[N.k].hp,N.soot=Ee(N.wound*.7),N.g.quick=7,N.wound>.5&&!N.burning&&(N.burning=!0),N.wound>=1&&ce.kill(N))},kill(N){if(!L(N))return;let Z=Ml[N.k];N.state="gone",e.kills++,e.down++,e.run=e.t-(e.lastKill??-99)<6?(e.run||1)+1:1,e.lastKill=e.t,e.score+=Z.pts*Math.min(e.run,8),Ne.down(),s.pulse(.9,140);let O=N.p.distanceTo(t.p),C=N.p.clone().add(j(0,2,0)),Y=N.v2.clone().multiplyScalar(.5);if(n.boom(C,Y,Z.k*1.5),Ne.boom(p.copy(C).sub(t.p),N.k==="panz"?1.6:1.2),a(C,260),y.hole(N.p,4+Z.k*3),h.push({p:N.p.clone(),t:40,n:0,k:.34*Z.k}),N.k==="truck"&&Math.random()<.6)for(let X=0;X<4;X++)l(.15+X*te(.12,.25),()=>{let re=N.p.clone().add(j(te(-5,5),te(2,9),te(-5,5)));n.boom(re,j(0,7,0),te(.6,1.3)),Ne.boom(p.copy(re).sub(t.p),.7)});O<420&&(N.k==="panz"||e.run===3)&&(e.slow=Math.max(e.slow||0,.4));let ee=Math.random()<.5?-1:1,V=N.k==="panz"?te(3,6):N.k==="post"?te(12,18):te(8,15);g.push({k:N.k,p:N.p.clone(),q:N.q.clone(),v:N.v2.clone().multiplyScalar(.9).add(j(-N.fw.z,0,N.fw.x).multiplyScalar(ee*te(1,5))).add(j(0,V,0)),ax:Math.random()<.6?N.fw.clone():j(-N.fw.z,0,N.fw.x),w:ee*te(1.4,3.4)*(N.k==="panz"?.3:1),rest:!1,t:0}),g.length>(_d?12:20)&&g.shift();for(let X of N.g.men)L(X)&&X.p.distanceTo(N.p)<13&&l(.2,()=>ce.hurt(X,Ml[N.k].k*4)),X.g.quick=9;e.run>1?s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][e.run]||`${e.run} \u05D1\u05E8\u05E6\u05E3!`,1.1,"#ff8a4a"):e.kills>=I&&(s.shout(`${I} \u05DE\u05D8\u05E8\u05D5\u05EA!`,1.8,"#ffd45e"),I+=I<50?10:25),m<0&&(m=7,Ne.say(N.k==="panz"?"f_tank":D(["f_hit1","f_hit2","f_hit3"])))},update(N,Z){m-=N;for(let O=b.length-1;O>=0;O--){let C=b[O],Y=C.men.filter(L);C.t+=N,C.quick-=N;let ee=Y[0]||C.men[0],V=T(ee.p.x,ee.p.z);if(!Y.length||V>3300&&C.t>10){for(let re of C.men)L(re)&&(re.state="gone");b.splice(O,1),B(750,1700);continue}V<460&&C.kind==="road"&&p.copy(ee.p).sub(t.p).dot(t.vel)>0&&(C.quick<0&&V<330&&m<0&&ee.k==="jeep"&&(m=9,Ne.say("f_run")),C.quick=Math.max(C.quick,2));let X=C.top*(C.quick>0&&C.kind==="road"?1.5:1);if(C.v+=Ee(X-C.v,-6*N,4*N),C.kind==="road"){C.s+=C.v*N;for(let re=0;re<6&&C.path[C.path.length-1].s<C.s+40;re++)q(C);C.path.length>900&&C.path[400].s<C.s-200&&(C.path.splice(0,400),C.i=0)}else C.kind==="field"&&(C.s+=C.v*C.way*N,C.s>C.len&&(C.way=-1),C.s<0&&(C.way=1));for(let re of Y){re.flash=Math.max(0,re.flash-N*5),$(re,N);let _e=re.p.distanceToSquared(t.p)<81e4;if(_e&&C.v>3&&C.kind!=="stand"&&Math.random()<N*(re.k==="panz"||C.quick>0?7:3)&&n.puff(c.copy(re.p).addScaledVector(re.fw,-wt[re.k].len*.45).add(j(te(-1,1),.5,te(-1,1))),j(te(-1,1),1.6,te(-1,1)),1.1,te(5,8),te(1.4,2.4),{c:[.34,.28,.2],a:.34,drag:1}),re.burning&&Math.random()<N*12&&n.puff(c.copy(re.p).add(j(te(-1,1),2.4,te(-1,1))),p.set(0,5,0).addScaledVector(re.v2,.6),1.1,3.4,.45,{kind:1,a:1,drag:.3}),re.k==="post")se(re,N,Z);else if(re.k==="panz"&&(re.gun-=N)<0&&C.kind==="field"&&(re.gun=te(4,9),p.set(0,3,-7.2).multiplyScalar(ei).applyQuaternion(re.q).add(re.p),_e||re.p.distanceToSquared(t.p)<4e6)){n.boom(p.clone(),re.fw.clone().multiplyScalar(14),.42),Ne.boom(c.copy(p).sub(t.p),.5);let Le=re.p.clone().addScaledVector(re.fw,te(300,420)).add(j(te(-50,50),0,te(-50,50)));l(.7,()=>Pe(Le,.8))}}}if((M-=N)<0){M=te(1.2,4);let O=H(v.s,C=>C,350,1500);Pe(j(O[0]+te(-20,20),0,O[1]+te(-20,20)),te(.8,1.4))}for(let O of g){if(O.t+=N,O.rest)continue;O.v.y-=13*N,O.p.addScaledVector(O.v,N),O.q.premultiply(f.setFromAxisAngle(O.ax,O.w*N));let C=r.h(O.p.x,O.p.z)+.3;O.p.y<C?(O.p.y=C,O.v.y<-5?(n.puff(O.p,j(0,5,0),3,11,2,{c:[.24,.19,.14],a:.5}),O.v.y*=-.25,O.w*=.5):(O.v.y=0,O.w*=Math.exp(-N*6)),O.v.x*=Math.exp(-N*2.4),O.v.z*=Math.exp(-N*2.4),O.v.lengthSq()<.4&&O.t>2&&(O.rest=!0)):Math.random()<N*14&&n.puff(O.p,p.copy(O.v).multiplyScalar(.6),1,3.6,.5,{kind:1,a:.9})}},draw(N,Z){let O=(C,Y,ee)=>{_.copy(C.p),_.y+=.12,_.x+=.9,_.z-=.65,y.shadow(_,Math.atan2(C.fw.x,C.fw.z),ee,Y,.6)};for(let C of b)for(let Y of C.men){if(!L(Y))continue;let ee=Y.p.distanceToSquared(N);ee>9e6||(Y.k==="post"?Z.put("gun",Y.p,Y.aimq,N,Y,ei):Y.k==="panz"?Z.put("tiger",Y.p,Y.q,N,Y,ei):d.put(Y.k,Y.p,Y.q,N,Y,ei),ee<17e5&&O(Y,wt[Y.k].len/2+.3,(Y.k==="panz"?2.4:1.7)*ei))}for(let C of g)C.k==="post"?Z.put("gun",C.p,C.q,N,{soot:1},ei):C.k==="panz"?Z.put("tiger",C.p,C.q,N,{soot:1},ei):d.put(C.k,C.p,C.q,N,{soot:1},ei)},begin(){d?.begin()},last(){d?.end()},hide(){b=[],g=[],d&&(d.begin(),d.end())}},Pe=(N,Z)=>{N.y=r.h(N.x,N.z)+1,n.boom(N,j(0,6,0),Z),Ne.boom(p.copy(N).sub(t.p),.6*Z),i.dirt(N,6,.7*Z),y.hole(N,4*Z)},se=(N,Z,O)=>{p.copy(t.p).sub(N.p);let C=p.length();if(f.setFromAxisAngle(yd,Math.atan2(-p.x,-p.z)),N.aimq.slerp(f,Qt(Z,3)),N.gun-=Z,!O||C>1300||C<70||N.gun>0)return;N.burst||(N.burst=Math.round(te(7,13))),N.gun=.085,--N.burst<=0&&(N.burst=0,N.gun=te(2.5,6));let Y=N.burst%2?1:-1;o.set(Y*.62,2.4+(N.burst%4>1?.4:0),-2.2).multiplyScalar(ei).applyQuaternion(N.aimq).add(N.p),u(o,j(),640,7,0,"flak")};return ce}var su=j(0,1,0);var Zt={hall:{h:[27,21.6,62],hp:130,pts:1500,k:3.4,name:"\u05D0\u05D5\u05DC\u05DD \u05D4\u05E8\u05DB\u05D1\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!"},shop:{h:[24,27,42],hp:110,pts:1200,k:3.2,name:"\u05D1\u05D9\u05EA \u05DE\u05DC\u05D0\u05DB\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!"},main:{h:[23,40,24],hp:160,pts:1800,k:3.6,name:"\u05D4\u05D1\u05E0\u05D9\u05D9\u05DF \u05D4\u05E8\u05D0\u05E9\u05D9 \u05E7\u05E8\u05E1!"},brick:{h:[10.5,27,31],hp:100,pts:1e3,k:3,name:"\u05DE\u05E4\u05E2\u05DC \u05D4\u05DC\u05D1\u05E0\u05D9\u05DD \u05E7\u05E8\u05E1!"},cool:{h:[24,58,24],hp:130,pts:1500,k:3.4,name:"\u05DE\u05D2\u05D3\u05DC \u05E7\u05D9\u05E8\u05D5\u05E8 \u05E7\u05E8\u05E1!"},stack:{h:[4,74,4],hp:55,pts:900,k:1.8,name:"\u05D0\u05E8\u05D5\u05D1\u05D4 \u05E0\u05D5\u05E4\u05DC\u05EA!"},silo:{h:[13,21,13],hp:50,pts:1e3,k:4.6,fuel:!0,name:"\u05DE\u05DB\u05DC \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},ball:{h:[17,18,10.7],hp:55,pts:1200,k:4.8,fuel:!0,name:"\u05DE\u05DB\u05DC\u05D9 \u05D2\u05D6 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D5!"},still:{h:[8,30,24],hp:90,pts:1200,k:3.4,fuel:!0,name:"\u05D1\u05D9\u05EA \u05D4\u05D6\u05D9\u05E7\u05D5\u05E7 \u05E2\u05D5\u05DC\u05D4 \u05D1\u05D0\u05E9!"},acid:{h:[5.5,22,12],hp:55,pts:900,k:3,fuel:!0,name:"\u05DE\u05DB\u05DC\u05D9 \u05D4\u05D7\u05D5\u05DE\u05E6\u05D4 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D5!"},nest:{h:[3,5,3.6],hp:30,pts:900,k:1.7,gun:[0,5.6,-3.5],name:"\u05EA\u05D5\u05EA\u05D7 \u05E0\u05F4\u05DE \u05D4\u05D5\u05E9\u05DE\u05D3!"},tank:{h:[2.8,4,6],hp:22,pts:600,k:1.7,extra:!0,name:"\u05D8\u05E0\u05E7 \u05D4\u05D5\u05E9\u05DE\u05D3!"},des:{h:[7,12,70],up:[5,27,22,-4],hp:210,pts:3e3,k:3.6,ship:!0,gun:[0,12,12],name:"\u05DE\u05E9\u05D7\u05EA\u05EA \u05D8\u05D5\u05D1\u05E2\u05EA!"},bism:{h:[17,14,118],up:[11,46,42,0],hp:400,pts:6e3,k:5,ship:!0,gun:[0,24,-20],name:"\u05D0\u05D5\u05E0\u05D9\u05D9\u05EA \u05D4\u05DE\u05E2\u05E8\u05DB\u05D4 \u05D8\u05D5\u05D1\u05E2\u05EA!"},trans:{h:[11.6,20,61],hp:150,pts:2e3,k:3.8,ship:!0,name:"\u05D0\u05D5\u05E0\u05D9\u05D9\u05EA \u05D7\u05D9\u05D9\u05DC\u05D9\u05DD \u05D8\u05D5\u05D1\u05E2\u05EA!"},land:{h:[8,9,23],hp:48,pts:900,k:2.4,ship:!0,name:"\u05E0\u05D7\u05EA\u05EA \u05D8\u05D5\u05D1\u05E2\u05EA!"},barge:{h:[8.6,9,30],hp:52,pts:1e3,k:2.8,ship:!0,name:"\u05D3\u05D5\u05D1\u05E8\u05EA \u05D8\u05E0\u05E7\u05D9\u05DD \u05D8\u05D5\u05D1\u05E2\u05EA!"},hang:{h:[27,21,31],hp:110,pts:1500,k:3.3,name:"\u05D4\u05D0\u05E0\u05D2\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3!"},hut:{h:[10,10,22],hp:50,pts:800,k:2.2,name:"\u05E6\u05E8\u05D9\u05E3 \u05D4\u05D5\u05E9\u05DE\u05D3!"},bunk:{h:[15,11,15],hp:90,pts:1500,k:2.7,gun:[0,9,0],name:"\u05D1\u05D5\u05E0\u05E7\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3!"},ctrl:{h:[15,25,11],hp:80,pts:1500,k:2.8,name:"\u05DE\u05D2\u05D3\u05DC \u05D4\u05E4\u05D9\u05E7\u05D5\u05D7 \u05E7\u05E8\u05E1!"},radar:{h:[16,29,16],hp:50,pts:1500,k:2.4,name:"\u05D4\u05DE\u05DB\u05F4\u05DD \u05D4\u05D5\u05E9\u05DE\u05D3!"},pk_he:{h:[20,8,16],hp:30,pts:900,k:2.3,fuel:!0,name:"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D7\u05D5\u05E0\u05D4 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},pk_ju:{h:[19,8,14],hp:30,pts:900,k:2.3,fuel:!0,name:"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D7\u05D5\u05E0\u05D4 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!"},pk_fw:{h:[8,6,7],hp:18,pts:700,k:1.6,name:"\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D7\u05D5\u05E0\u05D4 \u05D4\u05D5\u05E9\u05DE\u05D3!"},lorry:{h:[3.2,7,9],hp:12,pts:500,k:1.6,extra:!0,name:"\u05DE\u05E9\u05D0\u05D9\u05EA \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D4!"}},Sd=1.35;for(let i of["hall","shop","main","brick","cool","stack","silo","ball","still","acid"])Zt[i].h=Zt[i].h.map(e=>e*Sd);for(let i in Zt){let{h:e,up:t}=Zt[i];wt[i]={car:!0,site:!0,len:e[2]*2,span:Math.hypot(...e),mid:[0,e[1]*.5,0],hits:[[0,e[1]/2,0,e[0],e[1]/2,e[2],"body"],...t?[[0,t[1]/2,t[3],t[0],t[1]/2,t[2],"body"]]:[]]}}function Sl(i,e){let{G:t,me:n,fx:s,on:r,L:a,shake:l,after:u,shoot:h,fires:p}=i,c=j(),o=j(),_=j(),f=j(),E=new It,v=x=>x.state==="fly",d=0,y=0,b={cars:[],wrecks:[],get head(){return b.cars.find(v)||b.cars[0]},dir:x=>x.copy(e.way),nearest(x){let M=null,m=1e9;for(let S of b.cars)if(v(S)){let I=S.p.distanceTo(x);I<m&&(m=I,M=S)}return M&&{f:M,r:m}},make(x,M={}){let m={k:x,car:!0,big:!0,site:!0,extra:Zt[x].extra,p:j(),v2:j(),fw:j(0,0,-1),q:new It,qi:new It,aimq:new It,state:"fly",wound:0,flash:0,soot:0,gun:te(2,5),burst:0,seed:te(0,9),...M};return b.cars.push(m),m},dist(x,M){c.copy(M).sub(x.p).applyQuaternion(x.qi);let m=Zt[x.k].h;return c.x-=Ee(c.x,-m[0],m[0]),c.z-=Ee(c.z,-m[2],m[2]),c.y-=Ee(c.y,0,m[1]),c.length()},hurt(x,M,m){if(v(x)){if(x.flash=.35,x.wound+=M/(Zt[x.k].hp*Math.min(e.tough||9,a().tough)),x.soot=Ee(x.wound*.75),M>8&&m&&x.wound<1){let S=m.clone();u(.1,()=>s.boom(S,j(0,6,0),.8)),(x.burns||=[]).push(S.clone().sub(x.p).applyQuaternion(x.qi)),x.burns.length>4&&x.burns.shift()}x.wound>=1&&b.kill(x)}},kill(x){if(!v(x))return;let M=Zt[x.k];x.state="gone",x.burst=0,x.extra?t.tanks=(t.tanks||0)+1:t.left--,t.kills++,t.down++,t.run=t.t-(t.lastKill??-99)<9?(t.run||1)+1:1,t.lastKill=t.t,t.score+=M.pts*Math.min(t.run,5),Ne.down(),r.pulse(.9,160);let m=x.p.clone().add(j(0,M.h[1]*.45,0)),S=m.distanceTo(n.p);s.boom(m,j(0,6,0),M.k),Ne.boom(c.copy(m).sub(n.p),M.k>2.5?1.7:1.2),l(m,200+M.k*90),s.chunk(m,j(0,16,0),14,2.4,34),S<900&&M.k>3&&t.left%3===0&&(t.slow=Math.max(t.slow||0,.5)),!t.left&&!x.extra&&(t.slow=1.6);let I=(A,D,L,F,k=1)=>{for(let q=0;q<A;q++)u(L+q*F,()=>{let U=j(te(-.8,.8)*M.h[0],te(.1,k)*M.h[1],(q/Math.max(1,A-1)*2-1)*M.h[2]*.85).applyQuaternion(x.q).add(x.p);s.boom(U,j(0,7,0),D*te(.8,1.25)),Ne.boom(c.copy(U).sub(n.p),.8)})};if(M.fuel?I(5,2.3,.15,.14,1.8):M.h[2]>20&&I(M.ship?5:4,M.ship?1.9:1.7,.2,.24,.7),e.wreck(x,M,b),M.fuel){for(let A of b.cars)if(v(A)&&A!==x){let D=b.dist(A,x.p);D<42&&u(.45+D*.008,()=>b.hurt(A,Zt[A.k].hp*Math.min(e.tough||9,a().tough)*(Zt[A.k].fuel?1:.45),null))}}r.shout(!t.left&&!x.extra?e.all:M.name+(x.extra?"":` \u05E0\u05E9\u05D0\u05E8\u05D5 ${t.left}`),1.9,"#ffd45e"),t.left===1&&!x.extra?Ne.say(e.key+"_last",!0):t.left&&Ne.say(e.talk(x,d++)),t.run>1&&t.left&&u(.7,()=>r.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][t.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.2,"#ff8a4a"))},update(x,M){y-=x;for(let m of b.cars)if(v(m)){if(m.flash=Math.max(0,m.flash-x*5),e.move?.(m,x),m.burns)for(let S of m.burns)Math.random()<x*7&&(o.copy(S).applyQuaternion(m.q).add(m.p),s.puff(o,c.set(1,7,0).addScaledVector(m.v2,.6),2.2,7,te(.4,.7),{kind:1,a:1,drag:.3}),Math.random()<.3&&s.puff(o,c.set(2,9,0),3,17,3.5,{a:.55}));Zt[m.k].gun&&g(m,x,M)}if(e.live?.(x,M,b),t.mode==="fly"&&!t.closing&&t.left<=0&&i.finish(!0),M&&y<0){for(let m of b.cars)if(v(m)&&Zt[m.k].h[2]>18&&b.dist(m,n.p)<13){y=9,t.score+=300,t.shake=Math.max(t.shake,.35),r.pulse(.8,180),r.shout("\u05DE\u05E2\u05D1\u05E8 \u05E0\u05DE\u05D5\u05DA! +300",1.2,"#7dffb0");break}}}};Object.defineProperties(b,Object.getOwnPropertyDescriptors(e.own));let g=(x,M,m)=>{c.copy(n.p).sub(x.p);let S=c.length();if(E.setFromAxisAngle(su,Math.atan2(-c.x,-c.z)),x.aimq.slerp(E,Qt(M,3.2)),x.gun-=M,x.flash>0&&(x.gun=Math.max(x.gun,1.6),x.burst=0),!m||t.calm>0||S>1e3||S<90||x.gun>0)return;if(!x.burst){if(t.guns>=(t.level>1&&!t.soft?2:1)||t.rest>0)return;x.burst=Math.round(te(8,13))}t.guns++,x.gun=.075,--x.burst<=0&&(x.burst=0,x.gun=te(3,6),t.rest=[2.2,1.5,.8][t.level]);let I=Zt[x.k].gun;if(_.set(...I).applyQuaternion(Zt[x.k].ship?x.q:x.aimq).add(x.p),_.x+=x.burst%2?1:-1,h(_,x.v2,640,a().aim*1.5,.55,"flak"),x.burst===1&&S<850&&n.p.y-x.p.y>80){let A=o.copy(n.p).addScaledVector(n.vel,1.1).add(f.randomDirection().multiplyScalar(75)).clone();u(.8,()=>s.flak(A))}};return b}var xs=j(-2250,0,6775),Cv=[322,184],Pv=[["hall",-205,78,1],["hall",-205,-22,1],["shop",-52,78,1],["shop",-52,-22,1],["main",60,78,0],["brick",58,-18,1],["brick",122,82,0],["cool",246,118,0],["cool",246,34,0],["stack",118,-14,0],["stack",118,-40,0],["stack",118,-66,0],["still",172,82,0],["acid",172,14,0],["silo",168,-58,0],["silo",218,-58,0],["silo",168,-112,0],["silo",218,-112,0],["ball",278,-84,1]],Iv=[[-296,146],[60,-152],[296,160],[-130,-152],[286,-152],[4,150],[-296,-140]];function wd(i){let{G:e,me:t,fx:n,W:s,fires:r}=i,a=j(),l=new It,u=new It,h=null,p=null,c=null,o=null,_=[],f,E=0,v=(d,y,b,g)=>{d.p.set(xs.x+y,0,xs.z+b);let[x,,M]=Zt[d.k].h,m=g?M:x,S=g?x:M,I=1e9;for(let[A,D]of[[0,0],[-1,-1],[1,-1],[1,1],[-1,1]])I=Math.min(I,s.h(d.p.x+A*m,d.p.z+D*S));d.p.y=I,d.q.setFromAxisAngle(su,g*Math.PI/2+0),d.qi.copy(d.q).invert(),d.turned=g};return f=Sl(i,{way:j(1,0,.55).normalize(),key:"p",all:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E2\u05DC \u05D4\u05D5\u05E9\u05DE\u05D3!",talk:(d,y)=>d.k==="stack"?"p_stack":Zt[d.k].fuel?"p_tank":d.k==="nest"?"t_flak":["p_hit1","p_hit2"][y%2],wreck(d,y){let b=d.p,g=d.k==="nest"||d.k==="tank";if(h.hole(b,8+y.k*5),f.wrecks.push({k:d.k,p:b.clone(),q:d.q.clone(),t:0,side:Math.random()<.5?1:-1,ax:j(te(-1,1),0,te(-1,1)).normalize(),low:y.fuel?.16:.2,turned:d.turned}),r.length<8&&!g&&r.push({p:b.clone().add(j(0,4,0)),t:80,n:0,k:y.fuel?1.7:1.2}),!g)for(let x=0;x<12;x++)i.after(.2+x*.13,()=>{let M=j(te(-1,1)*y.h[0],2,te(-1,1)*y.h[2]).applyQuaternion(d.q).add(b);n.puff(M,j(te(-14,14),te(4,12),te(-14,14)),9,te(28,46),te(3,6),{c:[.42,.37,.31],a:.7,drag:1.1})})},live(d,y){for(let b of f.wrecks){if(b.k==="stack"&&b.t<3.1&&b.t+d>=3.1){for(let g=0;g<9;g++){let x=j(b.ax.z,0,-b.ax.x).multiplyScalar(-(g/8)*70).add(b.p);x.y=s.h(x.x,x.z)+2,n.puff(x,j(te(-9,9),te(3,9),te(-9,9)),6,te(20,32),te(3,5),{c:[.42,.36,.3],a:.7,drag:1.2})}Ne.boom(a.copy(b.p).sub(t.p),1.1),i.shake(b.p,420)}b.t+=d}if(E-=d,E<0){E=.5;for(let b of f.cars)b.state==="fly"&&(b.k==="stack"||b.k==="cool")&&n.puff(a.copy(b.p).add(j(0,Zt[b.k].h[1]+3,0)),j(4,7,2),b.k==="cool"?24:5,b.k==="cool"?60:34,9,b.k==="cool"?{c:[.8,.82,.84],a:.32,drag:.05}:{c:[.1,.095,.09],a:.55,drag:.05})}},own:{get R(){return h},get ready(){return!!h},equip(d,y,b,g){h=d,p=y,c=b,o=Lv(g,s,d)},start(){n.clear(),h.clean(),e.tanks=0,f.cars=[],f.wrecks=[];for(let[d,y,b,g]of Pv)v(f.make(d),y,b,g);for(let[d,y]of Iv.slice(0,[4,5,7][e.level]))v(f.make("nest"),d,y,0);for(let d=0;d<12;d++)v(f.make("tank"),-262+d*19,d%2?-92:-96,0);return e.togo=0,f.cars},get part(){let d=f.cars.filter(y=>!y.extra);return d.length?Math.round(d.filter(y=>y.state==="gone").length/d.length*100):0},show(d){o&&(o.visible=d)},begin(){},draw(d){if(!h)return;h.begin(),p.begin(),c.begin();let y=(b,g,x,M)=>b==="nest"?p.put("gun",g,M.aimq||x,d,M,2):b==="tank"?p.put("tiger",g,x,d,M,1.5):c.put(b,g,x,d,M,Sd);for(let b of f.cars){if(b.state!=="fly")continue;y(b.k,b.p,b.q,b);let[g,x,M]=Zt[b.k].h,m=b.turned;a.copy(b.p),a.y+=.7,a.x+=x*.42,a.z-=x*.3,h.shadow(a,0,(m?M:g)+x*.4,(m?g:M)+x*.28,.5)}for(let b of f.wrecks){let g=Ee(b.t/2.4),x=g*g;if(b.k==="stack"){let M=Ee(b.t/3.1);u.setFromAxisAngle(b.ax,M*M*M*1.54).multiply(b.q),y(b.k,b.p,u,{soot:.8})}else b.k==="nest"||b.k==="tank"?(l.setFromAxisAngle(b.ax,g*.5),y(b.k,b.p,u.copy(l).multiply(b.q),{soot:1})):(l.setFromAxisAngle(b.ax,x*.07*b.side),a.copy(b.p),a.y-=x*1.5,y(b.k,a,u.copy(l).multiply(b.q),{soot:ut(.6,1,g),sy:ut(1,b.low,x)}))}},last(){p?.end(),c?.end()},hide(){o&&(o.visible=!1),p&&(p.begin(),p.end()),c&&(c.begin(),c.end())}}}),f}function Lv(i,e,t){let n=new Rn,[s,r]=Cv,a=60,l=36,u=[],h=[],p=[];for(let _=0;_<=l;_++)for(let f=0;f<=a;f++){let E=(f/a*2-1)*s,v=(_/l*2-1)*r;u.push(xs.x+E,t.h(xs.x+E,xs.z+v)+.35,xs.z+v),h.push(E,v)}for(let _=0;_<l;_++)for(let f=0;f<a;f++){let E=_*(a+1)+f;p.push(E,E+a+1,E+1,E+1,E+a+1,E+a+2)}let c=new Yt;c.setAttribute("position",new St(u,3)),c.setAttribute("uv",new St(h,2)),c.setIndex(p);let o=new ht(c,Ft("varying vec2 vU;","vP=position-uO; vU=uv;",`vec2 p=vU; float n=ns(vec3(p*.06,1.)), n2=ns(vec3(p*.5,3.)), n3=ns(vec3(p*2.1,5.)); vec3 t=mix(vec3(.20,.19,.17),vec3(.32,.305,.275),n*.6+n2*.4)*(.84+.3*n3); vec2 q=abs(fract(p/7.5)-.5); float fw=max(fwidth(p.x),fwidth(p.y)); t*=1.-.22*smoothstep(.47,.5,max(q.x,q.y))*smoothstep(1.4,.2,fw); float road=max(smoothstep(8.,7.,abs(p.y-28.)),max(smoothstep(6.5,5.5,abs(p.x-7.)),max(smoothstep(6.5,5.5,abs(p.x-143.)),smoothstep(6.5,5.5,abs(p.y+122.))))); t=mix(t,vec3(.085,.083,.08)*(.8+.4*n2),road*.85); { float a1=abs(fract(p.x/5.)-.5), ln=smoothstep(.06,.02,a1)*step(-112.,p.y)*step(p.y,-78.)*step(p.x,-40.); t=mix(t,vec3(.5,.48,.4),ln*.35*smoothstep(1.2,.3,fw)); } t=mix(t,vec3(.05,.045,.04),smoothstep(.62,.85,ns(vec3(p*.045,9.)))*.55); vec2 e=vec2(${s}.,${r}.)-abs(p); float ed=min(e.x,e.y)+(n2-.5)*7.; al=smoothstep(0.,6.,ed); float gr=smoothstep(26.,8.,ed)*smoothstep(.4,.6,n2*.6+n*.4); t=mix(t,vec3(.085,.105,.045),gr*.8); c=t*(SC*uSun.y*.62+vec3(.36,.47,.66)*.9); c=air(c,vP);`,{blend:Sn,vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*1.006,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}));return o.frustumCulled=!1,o.renderOrder=-4.8,n.add(o),n.visible=!1,i.add(n),n}var iu=j(600,0,3300),ni=j(-.22,0,-.975).normalize(),ga=j().crossVectors(ni,su).normalize(),va=4700,Dv=[["bism",0,0],["des",-210,60],["des",210,90],["land",-95,190],["land",95,205],["barge",0,240],["trans",-200,330],["trans",200,350],["barge",-80,370],["land",60,395],["barge",130,500],["land",-30,510],["des",-300,480],["trans",0,640],["land",-140,570],["barge",260,600],["des",330,420],["land",90,760],["trans",-200,740],["barge",-90,840]];function Td(i){let{G:e,me:t,fx:n,on:s,W:r,L:a,fires:l}=i,u=j(),h=j(),p=new It,c=new Cn(0,0,0,"YXZ"),o=Math.atan2(-ni.x,-ni.z),_=null,f=null,E=null,v,d=0,y,b,g=null,x={hole(){},clean(){},begin(){},shadow(){},spot:(S,I)=>I.copy(iu).addScaledVector(ni,va),end:0},M=(S,I)=>{let A=e.t;S.p.copy(iu).addScaledVector(ni,d-S.back).addScaledVector(ga,S.off+Math.sin(A*.11+S.seed)*7);let D=Ee(60/Zt[S.k].h[2],.4,2.2);S.p.y=Math.sin(A*.7+S.seed)*.35*D,c.set(Math.sin(A*.62+S.seed)*.01*D,o+Math.sin(A*.11+S.seed+1.57)*-.03,Math.sin(A*.81+S.seed*2)*.018*D),S.q.setFromEuler(c),S.qi.copy(S.q).invert(),S.fw.copy(ni),S.v2.copy(ni).multiplyScalar(S.v)};v=Sl(i,{way:ni,key:"s",all:"\u05DB\u05DC \u05D4\u05E6\u05D9 \u05D4\u05D5\u05D8\u05D1\u05E2!",talk:(S,I)=>S.k==="bism"?"s_big":S.k==="land"||S.k==="barge"?"s_land":["s_hit1","s_hit2"][I%2],move:M,wreck(S,I){v.wrecks.push({f:S,k:S.k,p:S.p.clone(),q:S.q.clone(),v:S.v2.clone(),t:0,len:S.k==="bism"?30:I.h[2]>40?20:11,roll:te(.25,.8)*(Math.random()<.5?-1:1),nose:Math.random()<.5?1:-1}),S.k==="bism"&&(Ne.say("s_big",!0),e.slow=Math.max(e.slow||0,1.1))},live(S,I){let A=a().sea;e.mode==="fly"&&(d+=A*S),e.togo=Math.max(0,va-d);for(let L of v.cars)L.state==="fly"&&(L.v=A);let D=v.cars;for(let L of D)L.state!=="fly"||!["des","bism","trans"].includes(L.k)||Math.random()<S*2.2&&n.puff(h.set(0,L.k==="bism"?44:24,L.k==="des"?8:2).applyQuaternion(L.q).add(L.p),u.set(3,6,1).addScaledVector(L.v2,.4),4,te(20,32),6,{c:[.07,.068,.066],a:.42,drag:.12});for(let L of v.wrecks){L.t+=S;let F=Ee(L.t/L.len);if(L.t>L.len+6)continue;L.v.multiplyScalar(Math.exp(-S*.25)),L.p.addScaledVector(L.v,S);let k=Zt[L.k];if(Math.random()<S*9&&F<.85&&(h.set(te(-.6,.6)*k.h[0],k.h[1]*.7,te(-.7,.7)*k.h[2]).applyQuaternion(L.q).add(L.p),h.y-F*k.h[1]>0&&(h.y-=F*k.h[1],n.puff(h,u.set(1,9,0),4,13,te(.5,.9),{kind:1,a:1,drag:.3}),n.puff(h,u.set(4,12,2),6,40,6,{a:.6,drag:.1}))),Math.random()<S*8*F&&m(h.set(te(-1,1)*k.h[0],0,te(-1,1)*k.h[2]).applyQuaternion(L.q).add(L.p),.7),L.t<L.len*.75&&Math.random()<S*.5){let q=h.set(0,4,te(-.7,.7)*k.h[2]).applyQuaternion(L.q).add(L.p).clone();n.boom(q,j(0,6,0),te(1,1.9)),Ne.boom(u.copy(q).sub(t.p),.8)}}e.mode==="fly"&&!e.closing&&(!y&&d>va/2&&(y=!0,Ne.say("s_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D7\u05D5\u05E3",1.8)),!b&&e.togo<1e3&&(b=!0,Ne.say("s_near",!0),s.shout("\u05D4\u05E6\u05D9 \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D7\u05D5\u05E3!",2.2,"#ff9a7a")),e.togo<=5&&e.left>0&&(Ne.say("s_lose",!0),s.shout("\u05D4\u05E6\u05D9 \u05D4\u05D2\u05D9\u05E2 \u05DC\u05D7\u05D5\u05E3",3,"#ff9a7a"),i.finish(!1)))},own:{get R(){return x},get ready(){return!!_},equip(S,I,A){f=S,E=I,_=ru(A,r)},foam:(...S)=>m(...S),start(){n.clear(),e.tanks=0,v.cars=[],v.wrecks=[],d=0,y=b=!1;for(let[S,I,A]of Dv.slice(0,a().ships))M(v.make(S,{off:I,back:A,v:a().sea}),0);return e.togo=va,v.cars},get part(){return 0},show(S){if(_&&S!==_.G.visible){_.G.visible=S;for(let I of r.lands)I.visible=!S;r.noland=S,S?(g=r.h,r.h=_.h):r.h=g}},begin(){},draw(S){if(!_)return;f.begin(),E.begin(),_.begin(S);let I=(A,D,L,F)=>{if(A==="barge")for(let k of[-19,-5,8])f.put("tiger",u.set(0,3.5,k).applyQuaternion(L).add(D),L,S,F,1.35)};for(let A of v.cars)A.state==="fly"&&(E.put(A.k,A.p,A.q,S,A),I(A.k,A.p,A.q,A),_.wake(A.p,o,Zt[A.k].h[0],Zt[A.k].h[2],1));for(let A of v.wrecks){if(A.t>A.len){_.wake(A.p,o,Zt[A.k].h[0]*2.4,Zt[A.k].h[2]*.5,Ee(1-(A.t-A.len)/25)*-1);continue}let D=A.t/A.len,L=D*D,F=Zt[A.k];c.set(A.nose*L*(F.h[2]>40?.34:.6),0,A.roll*Math.min(1,D*1.4)*.8),p.setFromEuler(c),h.copy(A.p),h.y-=L*(F.h[1]*.9+F.h[2]*.5);let k=p.premultiply(A.q);E.put(A.k,h,k,S,{soot:Ee(.5+D)}),I(A.k,h,k,{soot:1}),_.wake(A.p,o,F.h[0]*(1+D),F.h[2],(1-D)*.8)}_.end()},last(){f?.end(),E?.end()},hide(){v.show(!1),f&&(f.begin(),f.end()),E&&(E.begin(),E.end())}}});let m=(S,I=1)=>{for(let A=0;A<4;A++)n.puff(u.set(S.x+te(-3,3)*I,.5,S.z+te(-3,3)*I),j(te(-4,4)*I,te(12,30)*I,te(-4,4)*I),2.4*I,te(9,15)*I,te(1,1.9),{c:[.75,.8,.84],a:.75,drag:1.5})};return v}function ru(i,e,t){let n=t||(x=>x),s=new Rn;s.visible=!1,i.add(s);let r=x=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${x},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`,a=[0,0,0],l=[],u=72,h=[40,120,350,1e3,3e3,9e3,27e3,85e3];for(let x of h)for(let M=0;M<u;M++){let m=M/u*6.28318;a.push(Math.cos(m)*x,0,Math.sin(m)*x)}for(let x=0;x<u;x++)l.push(0,1+(x+1)%u,1+x);for(let x=0;x<h.length-1;x++)for(let M=0;M<u;M++){let m=1+x*u+M,S=1+x*u+(M+1)%u;l.push(m,S,m+u,S,S+u,m+u)}let p=new Yt;p.setAttribute("position",new St(a,3)),p.setIndex(l);let c=new ht(p,Ft("","vP=vec3(position.x,-uO.y,position.z);",n(`vec2 w=vP.xz+uO.xz; float d=length(vP), t=uT; vec3 v=vP/d; float f1=smoothstep(2600.,300.,d), f2=smoothstep(700.,60.,d); float n0=ns(vec3(w*.0042,t*.03)), n1=ns(vec3(w*.021+vec2(t*.10,0.),t*.12)); vec2 s=vec2(0.); float ph=n1*5.; s+=vec2(.94,.34)*cos(dot(w,vec2(.94,.34))*.085+t*.95+ph)*.075; s+=vec2(.62,-.78)*cos(dot(w,vec2(.62,-.78))*.13+t*1.2+ph*1.4)*.06; s+=vec2(.99,-.1)*cos(dot(w,vec2(.99,-.1))*.29+t*1.8+ph*2.)*.055*f1; s+=vec2(.3,.95)*cos(dot(w,vec2(.3,.95))*.47+t*2.3+ph*2.6)*.05*f1; ${vr?"s+=(vec2(ns(vec3(w*.8+t*.6,1.)),ns(vec3(w*.8-t*.5,7.)))-.5)*.34*f2; s+=(vec2(ns(vec3(w*.24+t*.3,3.)),ns(vec3(w*.24-t*.25,5.)))-.5)*.22*f1;":"s+=(vec2(n1,ns(vec3(w*.33-t*.3,5.)))-.5)*.26*f1;"} s*=.65+.7*n0; vec3 n=normalize(vec3(-s.x,1.,-s.y)); float nv=max(.02,-dot(n,v)), rough=mix(.30,.12,f1); float F=.02+.98*pow(1.-nv,5.)*(1.-rough*.9); vec3 r=reflect(v,n); r.y=abs(r.y)+.02; vec3 deep=mix(vec3(.010,.050,.075),vec3(.018,.095,.105),n0)*1.25+vec3(.0,.05,.05)*max(0.,s.x*2.+.1)*f1; c=mix(deep,sky(normalize(r)),clamp(F,0.,1.)); float gl=max(dot(normalize(r),uSun),0.); c+=vec3(5.,4.3,3.2)*(pow(gl,mix(70.,420.,f1))*mix(.35,1.5,f1)); vec2 cw=vec2(dot(w,vec2(.94,.34)),dot(w,vec2(-.34,.94))); float cap=smoothstep(.66,1.0,ns(vec3(cw*vec2(.16,.045)+t*.09,t*.2)))*smoothstep(3000.,400.,d); if(cap>.01){ /* torn into strands: turned and bent, so no squares show */ vec2 e=cw*vec2(.42,.17)+vec2(n1,n0)*4.+s*5.; float k1=ns(vec3(e,t*.35)), k2=ns(vec3(mat2(.80,.60,-.60,.80)*e*2.3+k1*.8,t*.5)), k3=ns(vec3(mat2(.36,.93,-.93,.36)*e*5.1+k2*.7,t*.7)); float web=1.-abs(k1*.5+k2*.32+k3*.18-.5)*8.; cap*=mix(.35,smoothstep(0.,1.,web),smoothstep(900.,250.,d)); } c=mix(c,vec3(1.05,1.1,1.15),min(cap*.9,.6)); c=air(c,vP);`),{vend:r("1.0006")}));c.frustumCulled=!1,c.renderOrder=-5,s.add(c);let o=iu.clone().addScaledVector(ni,va+90),_=(x,M)=>{let m=(k,q)=>{let U=Math.sin(k*127.1+q*311.7)*43758.5453;return U-Math.floor(U)},S=Math.floor(x),I=Math.floor(M),A=x-S,D=M-I,L=A*A*(3-2*A),F=D*D*(3-2*D);return ut(ut(m(S,I),m(S+1,I),L),ut(m(S,I+1),m(S+1,I+1),L),F)},f=(x,M,m)=>{let S=Ee((m-x)/(M-x));return S*S*(3-2*S)},E=(x,M)=>{let m=(_(x*.0011+5,1)-.5)*520*f(250,1500,Math.abs(x)),S=M+m,I=f(500,1500,Math.abs(x));if(S<-60)return-8;let A=-2+f(-60,110,S)*6,D=f(ut(110,25,I),ut(420,70,I),S)*(16+34*I+_(x*.0016,M*.0016)*38);return A+D+f(300,2600,S)*_(x*7e-4+3,M*7e-4)*110},v=(x,M)=>{let m=x-o.x,S=M-o.z,I=m*ni.x+S*ni.z;return I<-400?0:Math.max(0,E(m*ga.x+S*ga.z,I))};if(!t){let x=[],M=[],m=[],S=[];for(let k=0;k<=46;k++)for(let q=0;q<=150;q++){let U=q/150*2-1,T=(U*.25+U*U*U*.75)*16e3,H=k/46,B=-380+H*900+H*H*H*9e3,G=E(T,B);x.push(o.x+ga.x*T+ni.x*B,G,o.z+ga.z*T+ni.z*B),M.push(.5+T/12288*.96,.5+(B-4e3)/12288*.96),m.push(T,B)}for(let k=0;k<46;k++)for(let q=0;q<150;q++){let U=k*151+q;S.push(U,U+1,U+150+1,U+1,U+150+2,U+150+1)}let D=new Yt;D.setAttribute("position",new St(x,3)),D.setAttribute("uv",new St(M,2)),D.setAttribute("k",new St(m,2)),D.setIndex(S),D.computeVertexNormals();let L=e.lands[0].material.uniforms.uA.value,F=new ht(D,Ft("varying vec2 vU,vK; varying vec3 vN;","vP=position-uO; vU=uv; vK=k; vN=normal;","vec3 w=vP+uO, n=normalize(vN); float d=length(vP), n1=ns(vec3(w.xz*.02,1.)), n2=ns(vec3(w.xz*.21,3.)); vec2 uu=abs(fract(vU*.5)*2.-1.); vec3 t=texture2D(uA,uu).rgb*vec3(1.,1.02,.95)*(.85+.3*n2); float y=w.y; vec3 sand=mix(vec3(.55,.46,.31),vec3(.66,.57,.41),n2)*(.85+.25*n1); sand*=mix(.55,1.,smoothstep(.2,2.2,y+n2)); t=mix(sand,t,smoothstep(4.5,8.,y+n1*3.)); t=mix(t,mix(vec3(.62,.60,.52),vec3(.42,.38,.29),n2),smoothstep(.86,.62,n.y)*.9); float nl=max(dot(n,uSun),0.); c=t*(vec3(.34,.42,.58)+SC*nl*.75); float surf=smoothstep(1.5,.0,abs(y-.4-.8*sin(uT*.5+n1*9.)))*smoothstep(.35,.6,n2+.2); c=mix(c,vec3(1.1,1.15,1.2),surf*.8); c=air(c,vP);",{side:Wt,vdef:"attribute vec2 k;",def:"uniform sampler2D uA;",u:{uA:{value:L}}}));F.frustumCulled=!1,F.renderOrder=-5.2,s.add(F)}let d=48,y=bi(d,{iA:4,iB:4}),b=new ht(y.g,Ft("varying vec2 vU; varying vec4 vB;","float W=iB.x*2.+iB.y*1.15, L=iB.y*3.6; vec2 q=vec2(position.x*2.*W,(position.y+.5)*L-iB.y*1.06); float s=sin(iA.w),k=cos(iA.w); vP=vec3(iA.x+q.x*k+q.y*s,.25,iA.z-q.x*s+q.y*k)-uO; vU=q; vB=iB;","float hx=vB.x, hz=vB.y, a=abs(vB.z), z=vU.y, x=abs(vU.x); vec3 w=vP+uO; float n=ns(vec3(w.xz*.22,uT*.5)), n2=ns(vec3(mat2(.80,.60,-.60,.80)*w.xz*.62+n*.8,uT*.9)); n2=n2*.65+.35*ns(vec3(mat2(.36,.93,-.93,.36)*w.xz*1.7+n2*.7,uT*1.3)); float f=0.; if(vB.z>0.){ float back=z+hz, arm=hx*.55+back*.30, wd=1.6+back*.05; f=smoothstep(wd*2.2,0.,abs(x-arm))*smoothstep(hz*3.6,hz*.2,back)*step(0.,back)*.95; float st=smoothstep(hx*(1.+max(0.,z-hz)*.012),hx*.3,x)*smoothstep(hz*.85,hz*1.02,z)*smoothstep(hz*2.5,hz*1.,z); f=max(f,st); f=max(f,smoothstep(hx*1.35,hx*.9,x)*step(-hz,z)*step(z,hz)*.55); } else { float r=length(vec2(vU.x/hx,(z)/hz)); f=smoothstep(1.,.2,r)*.8; } al=clamp(f*(.35+1.1*smoothstep(.3,.7,n*.6+n2*.4)),0.,1.)*a*.9; if(al<.01) discard; c=vec3(1.05,1.12,1.18); c=air(c,vP);",{blend:Sn,vdef:"attribute vec4 iA,iB;",side:Wt,vend:r(".9995")}));b.frustumCulled=!1,b.renderOrder=-4.9,s.add(b);let g=0;return{G:s,h:v,begin(){g=0},wake(x,M,m,S,I){g>=d||(y.iA.setXYZW(g,x.x,0,x.z,M),y.iB.setXYZW(g++,m,S,I,0))},end(){y.g.instanceCount=g,y.iA.needsUpdate=y.iB.needsUpdate=!0}}}var Nv=i=>!i.car&&!i.big,Ed=[{id:"jeep",n:3,name:"\u05D2\u05F3\u05D9\u05E4\u05D9\u05DD",t:"\u05DC\u05EA\u05E4\u05D5\u05E1 3 \u05D2\u05F3\u05D9\u05E4\u05D9\u05DD!",is:i=>i.k==="jeep"},{id:"truck",n:3,name:"\u05DE\u05E9\u05D0\u05D9\u05D5\u05EA",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05DE\u05E9\u05D0\u05D9\u05D5\u05EA!",is:i=>i.k==="truck"},{id:"panz",n:3,name:"\u05D8\u05E0\u05E7\u05D9\u05DD",t:"\u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 3 \u05D8\u05E0\u05E7\u05D9\u05DD!",is:i=>i.k==="panz"},{id:"rail",n:3,name:"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05E9\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA!",is:i=>i.car&&!i.ground&&!i.site},{id:"fight",n:2,name:"\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1",t:"\u05E7\u05E8\u05D1 \u05D0\u05D5\u05D5\u05D9\u05E8! \u05DC\u05D4\u05E4\u05D9\u05DC 2 \u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1!",is:Nv,air:1},{id:"bomb",n:2,name:"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",t:"\u05DC\u05D4\u05E4\u05D9\u05DC 2 \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD!",is:i=>i.big&&!i.car,air:2}],br=(...i)=>e=>i.includes(e.k),Uv=[{id:"gun",n:2,name:"\u05EA\u05D5\u05EA\u05D7\u05D9\u05DD",t:"\u05DC\u05D4\u05E9\u05EA\u05D9\u05E7 2 \u05EA\u05D5\u05EA\u05D7\u05D9\u05DD!",is:br("nest","bunk")},{id:"park",n:3,name:"\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD \u05D7\u05D5\u05E0\u05D9\u05DD",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05DE\u05D8\u05D5\u05E1\u05D9\u05DD \u05E2\u05DC \u05D4\u05E7\u05E8\u05E7\u05E2!",is:br("pk_he","pk_ju","pk_fw")},{id:"fuel",n:2,name:"\u05DE\u05DB\u05DC\u05D9 \u05D3\u05DC\u05E7",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 2 \u05DE\u05DB\u05DC\u05D9 \u05D3\u05DC\u05E7!",is:br("silo")},{id:"ship",n:2,name:"\u05D0\u05D5\u05E0\u05D9\u05D5\u05EA",t:"\u05DC\u05D4\u05D8\u05D1\u05D9\u05E2 2 \u05D0\u05D5\u05E0\u05D9\u05D5\u05EA!",is:br("land","barge","des","trans")},{id:"panz",n:3,name:"\u05D8\u05E0\u05E7\u05D9\u05DD",t:"\u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 3 \u05D8\u05E0\u05E7\u05D9\u05DD!",is:br("tank")},{id:"truck",n:3,name:"\u05DE\u05E9\u05D0\u05D9\u05D5\u05EA",t:"\u05DC\u05E4\u05D5\u05E6\u05E5 3 \u05DE\u05E9\u05D0\u05D9\u05D5\u05EA!",is:br("lorry")},Ed.find(i=>i.id==="fight")],wl={time:12,hit:2};function Ad({G:i,me:e,on:t,after:n,call:s}){let r=j(),a="",l=0,u=0,h=0,p=v=>v.state!=="gone"&&v.state!=="fall",c=v=>!!i.order&&i.order.is(v),o=()=>{i.power=1,i.heavy=wl.time,i.heat=0,i.jam=0,t.shout("\u05D0\u05E9 \u05DB\u05D1\u05D3\u05D4!",1.6,"#ffe28a"),Ne.power(!0),Ne.say("heavy",!0),t.pulse(1,220)},_=v=>{i.heavy>0||i.mode!=="fly"||(i.power=Ee((i.power||0)+v),i.power>=.999&&n(.9,()=>{!(i.heavy>0)&&i.mode==="fly"&&!i.falling&&o()}))},f=()=>{let v=b=>i.foes.filter(g=>p(g)&&b.is(g)&&g.p.distanceTo(e.p)<2600).length,d=(i.soft?Uv:Ed).filter(b=>b.id!==a&&(b.air||v(b)>=b.n)),y=d[Math.floor(Math.random()*d.length)];if(!y){l=3;return}a=y.id,u=0,i.order=y,i.got=0,h=6,y.air&&s(y.air),t.shout(y.t,2.6,"#7dffb0"),Ne.say("o_"+y.id,!0)},E=()=>{i.order=null,i.orders++,i.score+=2500,l=7,n(.8,()=>{t.shout("\u05D4\u05E4\u05E7\u05D5\u05D3\u05D4 \u05D1\u05D5\u05E6\u05E2\u05D4!",1.7,"#7dffb0"),Ne.say(i.orders%2?"o_done1":"o_done2",!0)}),i.power=0,n(2.6,()=>{(i.free||i.soft)&&i.mode==="fly"&&!i.closing&&!(i.heavy>0)&&o()})};return{want:c,charge:_,start(){Object.assign(i,{power:0,heavy:0,order:null,got:0,orders:0,top:0,dodged:-9}),l=9,u=0,a=""},count(){for(let v of i.foes)if(!v.told&&!p(v)&&v.wound>=1){if(v.told=!0,i.top=Math.max(i.top,i.run||1),c(v)&&(u=0,++i.got>=i.order.n)){E();continue}_(v.ground||v.extra?.1:v.big?.17:.25)}},dodge(){i.t-i.dodged<2||(i.dodged=i.t,i.score+=200,_(.15),t.shout("\u05D4\u05EA\u05D7\u05DE\u05E7\u05EA!",1,"#a9dcff"))},update(v,d){i.heavy>0&&(i.heavy-=v,i.power=Ee(i.heavy/wl.time),i.heat=0,i.heavy<=0&&(i.heavy=i.power=0,Ne.power(!1))),!(!(i.free||i.soft)||!d||i.closing)&&(i.order?(i.order.air&&(h-=v)<0&&(h=3,i.foes.some(y=>p(y)&&c(y)&&y.p.distanceTo(e.p)<2300)||s(i.order.air)),(u+=v)>75&&(i.order=null,l=0)):(l-=v)<0&&f())}}}var au=j(0,1,0),Mr=Math.PI,xa=cn||un,Fv=i=>i[Math.floor(Math.random()*i.length)],Mi=(i,e,t)=>{let n=Ee((t-i)/(e-i));return n*n*(3-2*n)},pn=j(600,0,1200),Tl=820,El=470,Al=[-610,-140],Rd=i=>1+.09*Math.sin(2*i+1)+.06*Math.sin(3*i+.5)+.035*Math.sin(5*i+2)+.018*Math.sin(9*i),Cd=`vec2 iq=(w-vec2(${pn.x.toFixed(1)},${pn.z.toFixed(1)}))/vec2(${Tl}.,${El}.); float ith=atan(iq.y,iq.x), ir=length(iq)/(1.+.09*sin(2.*ith+1.)+.06*sin(3.*ith+.5)+.035*sin(5.*ith+2.)+.018*sin(9.*ith));`,ou=(i,e)=>Math.hypot(i/Tl,e/El)/Rd(Math.atan2(e/El,i/Tl)),Sr=(i,e)=>{let t=(h,p)=>{let c=Math.sin(h*127.1+p*311.7)*43758.5453;return c-Math.floor(c)},n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,l=r*r*(3-2*r),u=a*a*(3-2*a);return ut(ut(t(n,s),t(n+1,s),l),ut(t(n,s+1),t(n+1,s+1),l),u)},ks=(i,e)=>{let t=ou(i,e);if(t>1)return-Mi(1,1.12,t)*9;let n=Math.hypot(i-Al[0],e-Al[1]),s=64*Mi(200,46,n+(Sr(i*.02,e*.02)-.5)*50*Mi(46,90,n))*Mi(1,.9,t),r=Mi(620,540,Math.abs(i))*Mi(320,270,Math.abs(e)),a=(Sr(i*.012+3,e*.012)*9+Sr(i*.04,e*.04+7)*3)*(1-r);return Mi(1,.86,t)*(6+a*Mi(.98,.8,t))+s},Os=(i,e)=>Math.max(0,ks(i-pn.x,e-pn.z)),Rl=[["hang",[3,3,3],[[-150,-165],[0,-165],[150,-165]]],["ctrl",[1,1,1],[[262,-140]]],["radar",[1,1,1],[Al]],["silo",[4,4,4],[[375,-115],[433,-115],[375,-172],[433,-172]]],["hut",[3,3,4],[[-265,-140],[-312,-140],[-359,-140],[-406,-140]]],["bunk",[2,2,3],[[-250,250],[215,252],[640,30]]],["pk_he",[2,2,3],[[-180,-82],[60,-82],[-60,-82]]],["pk_ju",[1,2,2],[[180,-82],[-300,-70]]],["pk_fw",[2,3,3],[[-245,62],[-205,62],[-165,62]]],["nest",[4,5,7],[[-60,112],[330,92],[-440,70],[525,-70],[130,112],[-215,-225],[470,150]]],["trans",[1,1,1],[[88,585]]]],Pd=[["land",1.3],["des",1.85],["barge",.95],["land",2.35],["land",5.6],["barge",3.6],["des",4.6],["land",.35],["barge",2.9],["des",5.9]],Id=[6,8,10],Ld=[0,1,2].map(i=>Rl.reduce((e,t)=>e+t[1][i],0)+Id[i]);function Dd(i){let{G:e,me:t,fx:n,on:s,W:r,L:a,fires:l,craft:u}=i,h=j(),p=j(),c=new It,o=new It,_=new Cn(0,0,0,"YXZ"),f=null,E=null,v=null,d=null,y=null,b=null,g,x=null,M={},m=0,S=!1,I={hole:(U,T)=>b?.hole(U,T),clean:()=>b?.clean(),begin(){},shadow:(...U)=>b?.shadow(...U),spot:(U,T)=>T.copy(pn),end:0},A=U=>U.startsWith("pk_")&&U.slice(3),D=U=>Zt[U.k].ship,L=(U,T,H)=>{U.p.set(pn.x+T,0,pn.z+H),U.p.y=D(U)?0:Os(U.p.x,U.p.z)+(A(U.k)?M[A(U.k)]:0),A(U.k)?_.set(0,Mr+T*7%5*.03,0):_.set(0,0,0),U.q.setFromEuler(_),U.qi.copy(U.q).invert()},F=U=>{let T=e.t,H=U.k==="des"?1240:1040,B=U.k==="des"?860:740,G=U.at+T*U.v/950;U.p.set(pn.x+Math.cos(G)*H,Math.sin(T*.7+U.seed)*.3,pn.z+Math.sin(G)*B),U.fw.set(-Math.sin(G)*H,0,Math.cos(G)*B).normalize(),U.yaw=Math.atan2(-U.fw.x,-U.fw.z),_.set(Math.sin(T*.62+U.seed)*.012,U.yaw,Math.sin(T*.8+U.seed*2)*.02),U.q.setFromEuler(_),U.qi.copy(U.q).invert(),U.v2.copy(U.fw).multiplyScalar(U.v)},k=U=>{let H=(U.s0+e.t*13)%1720,B=H>860;U.p.set(pn.x-410+(B?860*2-H:H),0,pn.z+(B?199:211)),U.p.y=Os(U.p.x,U.p.z)+.3,U.fw.set(B?-1:1,0,0),c.setFromAxisAngle(au,B?Mr/2:-Mr/2),U.q.copy(c),U.qi.copy(U.q).invert(),U.v2.copy(U.fw).multiplyScalar(13)},q=(U,T=1)=>{for(let H=0;H<4;H++)n.puff(h.set(U.x+te(-3,3)*T,.5,U.z+te(-3,3)*T),j(te(-4,4)*T,te(12,30)*T,te(-4,4)*T),2.4*T,te(9,15)*T,te(1,1.9),{c:[.75,.8,.84],a:.75,drag:1.5})};return g=Sl(i,{way:j(0,0,-1),key:"i",tough:1,all:"\u05DB\u05DC \u05D4\u05D0\u05D9 \u05E0\u05D5\u05E7\u05D4!",talk:(U,T)=>A(U.k)?"i_plane":Zt[U.k].ship?Fv(["i_ship","s_hit1"]):Zt[U.k].fuel?"p_tank":U.k==="nest"?"t_flak":["i_hit1","i_hit2","p_hit1"][T%3],move:U=>{U.at!==void 0?F(U):U.k==="lorry"&&k(U)},wreck(U,T){let H=U.p.clone(),B={k:U.k,p:H,q:U.q.clone(),v:U.v2.clone(),yaw:U.yaw||0,t:0,side:Math.random()<.5?1:-1,ax:j(te(-1,1),0,te(-1,1)).normalize(),low:T.fuel?.16:.25,len:T.h[2]>40?18:10,nose:Math.random()<.5?1:-1,ship:T.ship};if(g.wrecks.push(B),T.ship)return;I.hole(H,7+T.k*4.5);let G=T.h[0]>11;if(l.length<(xa?6:9)&&T.k>1.8&&l.push({p:H.clone().add(j(0,3,0)),t:80,n:0,k:T.fuel?1.7:G?1.1:.7}),G)for(let $=0;$<9;$++)i.after(.2+$*.13,()=>{let ce=j(te(-1,1)*T.h[0],2,te(-1,1)*T.h[2]).applyQuaternion(B.q).add(H);n.puff(ce,j(te(-14,14),te(4,12),te(-14,14)),8,te(22,38),te(3,5),{c:[.5,.44,.34],a:.65,drag:1.1})})},live(U,T){!S&&T&&e.left<=e.all/2&&(S=!0,Ne.say("i_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D0\u05D9 \u05E0\u05E7\u05D9!",1.8,"#7dffb0")),m+=U;for(let H of g.cars)H.state==="fly"&&H.k==="des"&&Math.random()<U*2&&n.puff(p.set(0,24,8).applyQuaternion(H.q).add(H.p),h.set(3,6,1),4,te(20,30),6,{c:[.07,.068,.066],a:.42,drag:.12});for(let H of g.wrecks){if(H.t+=U,!H.ship||H.t>H.len+6)continue;let B=Zt[H.k],G=Ee(H.t/H.len);if(H.v.multiplyScalar(Math.exp(-U*.25)),H.p.addScaledVector(H.v,U),p.set(te(-.6,.6)*B.h[0],B.h[1]*(.7-G),te(-.7,.7)*B.h[2]).applyQuaternion(H.q).add(H.p),p.y>0&&G<.85&&Math.random()<U*9&&(n.puff(p,h.set(1,9,0),4,13,te(.5,.9),{kind:1,a:1,drag:.3}),n.puff(p,h.set(4,12,2),6,38,6,{a:.6,drag:.1})),Math.random()<U*8*G&&q(p.setY(0),.7),G<.75&&Math.random()<U*.5){let $=p.clone().setY(5);n.boom($,j(0,6,0),te(1,1.7)),Ne.boom(h.copy($).sub(t.p),.8)}}},own:{get R(){return I},get ready(){return!!f},foam:q,core:pn,from:[1120,-140,215],strip:(U,T)=>{U.p.set(pn.x-330+T*70,0,pn.z+(T?9:-9)),U.p.y=Os(U.p.x,U.p.z)+5,U.v.set(1,0,0),U.sp=48,U.q.setFromAxisAngle(au,-Mr/2),U.state="roll",U.st=0,U.side=T?1:-1},equip(U,T,H,B,G){E=U,v=T,y=H,d=B;for(let $ of["he","ju","fw"]){let ce=_i($),Pe=ce.attributes.position,se=0;for(let N=0;N<Pe.count;N++)se=Math.min(se,Pe.getY(N));M[$]=-se*(wt[$].size||1)+.15}b=Ov(G),f=ru(G,r,$=>$.replace("c=mix(deep,sky",`${Cd} float sh=smoothstep(1.42,1.,ir+(n0-.5)*.16); deep=mix(deep,mix(vec3(.018,.155,.17),vec3(.10,.40,.36),sh*sh)*1.15,smoothstep(0.,.55,sh)); c=mix(deep,sky`).replace(/c=air\(c,vP\);$/,"{ float dm=(ir-1.)*560.; float wv=sin(dm*.17+t*.8+n1*5.)*.5+.5, fr=ns(vec3(w*.33,t*.3)); float su=smoothstep(.72,.98,wv)*smoothstep(62.,6.,dm)*smoothstep(.25,.6,fr)+smoothstep(9.,0.,dm+fr*5.-2.); c=mix(c,vec3(1.05,1.1,1.15),clamp(su,0.,1.)*.82); } c=air(c,vP);"))},start(){n.clear(),I.clean(),e.tanks=0,g.cars=[],g.wrecks=[],S=!1;let U=e.soft?0:e.level;for(let[T,H,B]of Rl)for(let[G,$]of B.slice(0,H[U]))L(g.make(T),G,$);for(let[T,H]of Pd.slice(0,Id[U]))F(g.make(T,{at:H,v:T==="des"?12:9}));for(let T=0;T<8;T++)L(g.make("tank"),-160+T*40,160+T%2*7);for(let T=0;T<5;T++)k(g.make("lorry",{s0:T<3?180+T*34:1050+T*34}));return e.togo=0,g.cars},get part(){let U=g.cars.filter(T=>!T.extra);return U.length?Math.round(U.filter(T=>T.state==="gone").length/U.length*100):0},show(U){if(!(!f||U===f.G.visible)){f.G.visible=b.G.visible=U;for(let T of r.lands)T.visible=!U;r.noland=U,U?(x=r.h,r.h=Os):r.h=x}},begin(){},draw(U){if(!f)return;E.begin(),v.begin(),y.begin(),d.begin(),b.begin(),f.begin(U);let T=(B,G,$)=>{for(let ce of[-19,-5,8])E.put("tiger",h.set(0,3.5,ce).applyQuaternion(G).add(B),G,U,$,1.35)},H=(B,G,$,ce)=>{let Pe=A(B);Pe?u.put(Pe,G,$,U,{soot:ce.soot,flash:ce.flash,dead:[!0,!0]}):B==="nest"?E.put("gun",G,ce.aimq||$,U,ce,2):B==="tank"?E.put("tiger",G,$,U,ce,1.5):B==="lorry"?d.put("truck",G,$,U,ce,ei*1.5):B==="silo"?v.put(B,G,$,U,ce,1.35):Zt[B].ship?(y.put(B,G,$,U,ce),B==="barge"&&T(G,$,ce)):b.put(B,G,$,U,ce)};b.put("pier",h.set(pn.x+60,0,pn.z+520).clone(),o.identity(),U,{});for(let B of g.cars){if(B.state!=="fly")continue;let G=Zt[B.k],[$,ce,Pe]=G.h;if(B.k==="radar"?(c.setFromAxisAngle(au,m*.5),H(B.k,B.p,c,B)):H(B.k,B.p,B.q,B),G.ship){f.wake(B.p,B.yaw||0,$,Pe,B.at===void 0?.35:1);continue}if(B.k==="radar")continue;if(p.copy(B.p),p.y=Os(B.p.x,B.p.z)+.45,p.x+=ce*.4,p.z-=ce*.28,A(B.k)){p.copy(B.p),p.y=Os(B.p.x,B.p.z)+.45,p.x+=1.5,p.z-=1,b.shadow(p,0,$*1.02,Pe*.26,.42),b.shadow(p,0,$*.13,Pe*.95,.42);continue}let se=B.k==="lorry";b.shadow(p,0,(se?Pe:$)+ce*.38,(se?$:Pe)+ce*.26,.5)}for(let B of g.wrecks){let G=Zt[B.k];if(B.ship){if(B.t>B.len){f.wake(B.p,B.yaw,G.h[0]*2.4,G.h[2]*.5,-Ee(1-(B.t-B.len)/25));continue}let Pe=B.t/B.len,se=Pe*Pe;_.set(B.nose*se*(G.h[2]>40?.34:.6),0,B.side*Math.min(1,Pe*1.4)*.5),c.setFromEuler(_),p.copy(B.p),p.y-=se*(G.h[1]*.9+G.h[2]*.5),H(B.k,p.clone(),c.premultiply(B.q).clone(),{soot:Ee(.5+Pe)}),f.wake(B.p,B.yaw,G.h[0]*(1+Pe),G.h[2],(1-Pe)*.8);continue}let $=Ee(B.t/2.2),ce=$*$;c.setFromAxisAngle(B.ax,B.k==="radar"||B.k==="ctrl"?ce*.5:G.h[0]<11?$*.35:ce*.07*B.side),p.copy(B.p),G.h[0]>=11&&(p.y-=ce*1.2),H(B.k,p.clone(),o.copy(c).multiply(B.q),{soot:ut(.7,1,$),sy:G.h[0]>=11||B.k==="hut"?ut(1,B.low,ce):1})}f.end(),b.end()},last(){for(let U of[E,v,y,d])U?.end()},hide(){g.show(!1);for(let U of[E,v,y,d])U&&(U.begin(),U.end())}}}),g}function Ov(i){let e=new Rn;e.visible=!1,i.add(e);let t=D=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${D},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`,n=(D,L)=>(D.frustumCulled=!1,D.renderOrder=L,e.add(D),D),s=(D,L)=>new St(L,D),r=11,a=()=>(r=r*16807%2147483647)/2147483647;{let D=xa?104:190,L=xa?66:120,F=[],k=[];for(let U=0;U<=L;U++)for(let T=0;T<=D;T++){let H=(T/D*2-1)*990,B=(U/L*2-1)*580;F.push(pn.x+H,ks(H,B),pn.z+B)}for(let U=0;U<L;U++)for(let T=0;T<D;T++){let H=U*(D+1)+T;Math.max(F[H*3+1],F[H*3+4],F[(H+D+1)*3+1],F[(H+D+2)*3+1])<-7||k.push(H,H+D+1,H+1,H+1,H+D+1,H+D+2)}let q=new Yt;q.setAttribute("position",s(3,F)),q.setIndex(k),q.computeVertexNormals(),n(new ht(q,Ft("varying vec3 vN;","vP=position-uO; vN=normal;",`vec3 w3=vP+uO, n=normalize(vN); vec2 w=w3.xz, p=w-vec2(${pn.x.toFixed(1)},${pn.z.toFixed(1)}); ${Cd} float d=length(vP), n1=ns(vec3(w*.017,1.)), n2=ns(vec3(w*.11,3.)), n3=ns(vec3(w*.7,5.)), nf=smoothstep(1400.,150.,d);
      vec3 sand=mix(vec3(.56,.47,.32),vec3(.70,.61,.45),n2)*(.88+.2*n1+.14*(n3-.5)*nf); sand*=mix(.58,1.,smoothstep(.1,1.6,w3.y+n2*.6)); vec3 dry=mix(vec3(.27,.26,.12),vec3(.40,.35,.19),n2*.6+n3*.4), green=mix(vec3(.075,.115,.035),vec3(.15,.185,.07),n3); float gr=smoothstep(.36,.62,n1*.6+n2*.4); vec3 t=mix(dry,green,gr*.85); t=mix(sand,t,smoothstep(.93,.80,ir+(n2-.5)*.10)); vec3 rock=mix(vec3(.30,.255,.205),vec3(.48,.42,.34),ns(vec3(w3.x*.06,w3.y*.35,w3.z*.06)))*(.75+.4*n3); t=mix(t,rock,smoothstep(.90,.72,n.y));
      float fw=max(fwidth(p.x),fwidth(p.y)); float apron=smoothstep(3.,0.,max(abs(p.x)-250.,abs(p.y+92.)-42.)+(n2-.5)*4.); float link=smoothstep(2.,0.,max(min(abs(p.x+240.),abs(p.x-240.))-11.,abs(p.y+40.)-40.)); apron=max(apron,link); apron=max(apron,smoothstep(3.,0.,max(abs(p.x+205.)-62.,abs(p.y-54.)-26.)+(n2-.5)*3.)); t=mix(t,mix(vec3(.33,.315,.28),vec3(.44,.42,.375),n2)*(.85+.25*n3),apron*.93); { vec2 q=abs(fract(p/12.)-.5); t*=1.-.2*apron*smoothstep(.48,.5,max(q.x,q.y))*smoothstep(1.8,.3,fw); }
      float run=smoothstep(1.5,0.,max(abs(p.x-80.)-480.,abs(p.y)-26.)); vec3 tar=mix(vec3(.105,.103,.10),vec3(.17,.165,.155),n2*.6+n3*.4)*(1.-.35*smoothstep(9.,2.,abs(abs(p.y)-5.))*n1); t=mix(t,tar,run); float ln=smoothstep(1.+fw,.6,abs(p.y))*step(.45,fract(p.x/44.))*step(abs(p.x-80.),415.); ln=max(ln,step(abs(abs(p.x-80.)-452.),16.)*step(.5,fract(p.y/6.5))*step(abs(p.y),23.)); ln=max(ln,smoothstep(.9+fw,.4,abs(abs(p.y)-24.5))); t=mix(t,vec3(.62,.60,.54),ln*run*.75*(.6+.5*n3)); 
      float road=smoothstep(1.5,0.,max(abs(p.y-205.)-11.,abs(p.x-20.)-450.)+(n3-.5)); road=max(road,smoothstep(1.5,0.,max(abs(p.x-60.)-7.,abs(p.y-320.)-125.)+(n3-.5))); road=max(road,smoothstep(1.5,0.,max(abs(p.x+480.)-6.,abs(p.y-30.)-180.)+(n3-.5))); road=max(road,smoothstep(1.5,0.,max(abs(p.y+125.)-6.,abs(p.x+440.)-130.)+(n3-.5))); t=mix(t,vec3(.47,.40,.28)*(.8+.35*n2),road*(1.-run)*.85);
      t*=1.-.55*smoothstep(1.,.2,length((p-vec2(404.,-143.))/62.)+(n2-.5)*.5)*.7; float nl=max(dot(n,uSun),0.); c=t*(vec3(.34,.42,.58)+SC*nl*.72); float su=smoothstep(1.1,.0,abs(w3.y-.35-.5*sin(uT*.5+n1*9.)))*smoothstep(.3,.6,n2+.15); c=mix(c,vec3(1.05,1.1,1.15),su*.8); c=air(c,vP);`,{vend:t("1.0015")})),-5.1)}let l=[...Rl.flatMap(D=>D[2]),...Array.from({length:8},(D,L)=>[-160+L*40,162])],u=(D,L)=>Math.abs(D-60)>45&&!(Math.abs(D)<600&&L>-245&&L<290)&&l.every(F=>Math.hypot(F[0]-D,F[1]-L)>(F===Al?75:95));{let D=[],L=[],F=[],k=($,ce,Pe,se,N)=>{D.push(...$,...ce,...Pe);for(let Z=0;Z<3;Z++)L.push(...se),F.push(...N)},q=$=>[$*$*.012,$,0],U=[.2,.155,.105];for(let $=0;$<3;$++)for(let ce=0;ce<5;ce++){let Pe=$*4,se=Pe+4,[N,Z]=[ce/5*6.283,(ce+1)/5*6.283],O=.52-$*.1,C=O-.1,Y=(V,X,re)=>{let _e=q(V);return[_e[0]+Math.cos(X)*re,_e[1],Math.sin(X)*re]},ee=[Math.cos((N+Z)/2),.1,Math.sin((N+Z)/2)];k(Y(Pe,N,O),Y(se,N,C),Y(se,Z,C),ee,U),k(Y(Pe,N,O),Y(se,Z,C),Y(Pe,Z,O),ee,U)}let T=q(12);for(let $=0;$<9;$++){let ce=$/9*6.283+$%2*.2,Pe=Math.cos(ce),se=Math.sin(ce),N=$%2?1.6:.7,Z=(V,X,re)=>[T[0]+Pe*V-se*re,T[1]+X,se*V+Pe*re],O=[.1,.155,.04],C=[.17,.22,.07],Y=[Z(0,0,0),Z(2.6,N,0),Z(5.4,N*.4-.8,0),Z(7,N*.1-3,0)],ee=[.15,1.15,.95,.1];for(let V=0;V<3;V++)for(let X of[-1,1]){let re=Y[V],_e=Y[V+1],Le=[2.6,5.4,7],Ue=Z([0,2.6,5.4][V],Y[V][1]-T[1]-ee[V]*.45,X*ee[V]),ue=Z(Le[V],Y[V+1][1]-T[1]-ee[V+1]*.45,X*ee[V+1]),Ae=[Pe*.2-se*X*.4,.9,se*.2+Pe*X*.4];k(re,_e,ue,Ae,V?C:O),k(re,ue,Ue,Ae,V?C:O)}}let H=[],B=xa?150:330;for(let $=0;$<9e3&&H.length<B*4;$++){let ce=(a()*2-1)*900,Pe=(a()*2-1)*520,se=ou(ce,Pe);if(se>.95||se<.5||!u(ce,Pe)||Sr(ce*.013+9,Pe*.013)<.42)continue;let N=ks(ce,Pe);Math.abs(ks(ce+6,Pe)-N)+Math.abs(ks(ce,Pe+6)-N)>5||H.push(pn.x+ce,N-.3,pn.z+Pe,Math.floor(a()*60)+.6+a()*.39)}let G=new On;G.setAttribute("position",s(3,D)),G.setAttribute("nor",s(3,L)),G.setAttribute("col",s(3,F)),G.setAttribute("iT",new vn(new Float32Array(H),4)),n(new ht(G,Ft("varying vec3 vN,vC;","float an=floor(iT.w)*.1047, z=fract(iT.w)*1.35, s=sin(an),k=cos(an); vec3 p=position; float sw=smoothstep(3.,13.,p.y); p.xz+=sw*vec2(sin(uT*1.1+iT.x),cos(uT*.9+iT.z))*.28; p*=z; mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*p+iT.xyz-uO; vN=R*nor; vC=col;","vec3 n=normalize(vN); float nl=abs(dot(n,uSun))*.75+.15; c=vC*(vec3(.40,.50,.62)*.8+SC*nl*.75); c=air(c,vP);",{side:Wt,vdef:"attribute vec3 nor,col; attribute vec4 iT;"})),-6)}{let D=new Yr(1,xa?1:2),L=[],F=D.attributes.position;for(let q=0;q<F.count;q++){let U=.72+.5*Sr(F.getX(q)*1.7+5,F.getY(q)*1.7+F.getZ(q)*1.3+9);F.setXYZ(q,F.getX(q)*U,F.getY(q)*U,F.getZ(q)*U)}D.computeVertexNormals();for(let q=0;q<26;q++){let U=2.3+a()*2.6,T=1+a()*.06,H=Rd(U)*T,B=Math.cos(U)*Tl*H,G=Math.sin(U)*El*H;L.push(pn.x+B,a()*2,pn.z+G,5+a()*13)}let k=new On;k.setAttribute("position",F),k.setAttribute("nor",D.attributes.normal),k.setAttribute("iT",new vn(new Float32Array(L),4)),n(new ht(k,Ft("varying vec3 vN;","float s=sin(iT.x),k=cos(iT.x); mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*(position*vec3(1.,.8,1.)*iT.w)+iT.xyz-uO; vN=R*nor;","vec3 w=vP+uO,n=normalize(vN); vec3 t=mix(vec3(.22,.19,.155),vec3(.45,.39,.31),ns(w*vec3(.1,.5,.1)))*(.7+.5*ns(w*.8)); t*=mix(.35,1.,smoothstep(.5,3.,w.y)); c=t*(vec3(.34,.42,.58)+SC*max(dot(n,uSun),0.)*.72); c=mix(c,vec3(1.05,1.1,1.15),smoothstep(1.3,.2,w.y+ns(w*.5+uT*.3)*1.2)*.8); c=air(c,vP);",{vdef:"attribute vec3 nor; attribute vec4 iT;"})),-6)}let h={},p=D=>{let L=[],F=[],k=[],q=j(),U=j(),T=(Pe,se,N=0,Z)=>{q.set(...Pe[1]).sub(U.set(...Pe[0]));let O=q.cross(j(...Pe[2]).sub(U)).normalize().toArray();for(let C of Pe.length===3?[0,1,2]:[0,1,2,0,2,3])L.push(...Pe[C]),F.push(...Z?Z[C]:O),k.push(...se,N)};D(T,(Pe,se,N,Z,O,C,Y,ee)=>{let[V,X,re,_e,Le,Ue]=[Pe-Z,Pe+Z,se,se+O,N-C,N+C];T([[V,re,Ue],[X,re,Ue],[X,_e,Ue],[V,_e,Ue]],Y,ee),T([[X,re,Le],[V,re,Le],[V,_e,Le],[X,_e,Le]],Y,ee),T([[X,re,Ue],[X,re,Le],[X,_e,Le],[X,_e,Ue]],Y,ee),T([[V,re,Le],[V,re,Ue],[V,_e,Ue],[V,_e,Le]],Y,ee),T([[V,_e,Ue],[X,_e,Ue],[X,_e,Le],[V,_e,Le]],Y,ee)});let B=new On,G=8,$={};B.setAttribute("position",s(3,L)),B.setAttribute("nor",s(3,F)),B.setAttribute("col",s(4,k));for(let Pe of["r0","r1","r2","dm"])$[Pe]=new vn(new Float32Array(G*4),4),$[Pe].setUsage(Hn),B.setAttribute(Pe,$[Pe]);B.instanceCount=0;let ce=n(new ht(B,c),-6);return{g:B,t:$,m:ce,n:0,M:G}},c=Ft("varying vec3 vN,vL; varying vec4 vC,vD;","mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor; vL=position; vC=col; vD=dm;","vec3 n=normalize(gl_FrontFacing?vN:-vN), t=vC.rgb; float k=vC.a, n1=ns(vL*.35), n2=ns(vL*vec3(1.6,.5,1.6)), f=fwidth(vL.z); t*=.72+.35*n1+.25*n2; float ro=.75; vec3 f0=vec3(.03); if(k>.2&&k<.4){ t*=1.-.30*smoothstep(.25,.5,abs(fract(vL.z/1.3)-.5))*smoothstep(.9,.15,f); t=mix(t,vec3(.23,.12,.06),smoothstep(.60,.82,ns(vL*vec3(.4,.9,.4)))*.55); ro=.55; } else if(k>.5&&k<.7){ t=vec3(.03,.05,.06); ro=.12; f0=vec3(.10); } t*=mix(.55,1.,smoothstep(0.,5.,vL.y)); t=mix(t,vec3(.012),clamp(vD.y*(.6+.4*n1),0.,.95)); c=lit(vP,n,t,ro,f0,1.,1.)+vec3(1.,.8,.5)*vD.z; c=air(c,vP);",{side:Wt,vdef:"attribute vec3 nor; attribute vec4 col,r0,r1,r2,dm;"}),o=[.3,.31,.24],_=[.5,.47,.4],f=[.035,.035,.035],E=(D,L,F,k,q,U,T)=>{let H=G=>{let $=G/q*Mr;return[-Math.cos($)*L,Math.sin($)**.8*F]},B=G=>{let $=G/q*Mr;return[-Math.cos($)*.8,Math.sin($),0]};for(let G=0;G<q;G++){let $=H(G),ce=H(G+1),Pe=B(G),se=B(G+1);D([[$[0],$[1],k],[ce[0],ce[1],k],[ce[0],ce[1],-k],[$[0],$[1],-k]],U,.3,[Pe,se,se,Pe]);for(let N of[k,-k])D([[$[0],0,N*.995],[ce[0],0,N*.995],[ce[0],ce[1],N*.995],[$[0],$[1],N*.995]],U.map(Z=>Z*.9),.3,Array(4).fill([0,0,Math.sign(N)]))}D([[-L*T[0],0,k],[L*T[0],0,k],[L*T[0],F*T[1],k],[-L*T[0],F*T[1],k]],f,0,Array(4).fill([0,0,1]))};h.hang=p((D,L)=>{E(D,27,21,30,16,o,[.72,.68]);for(let F of[-1,1])L(F*23.2,0,31,3.6,13,.6,[.36,.36,.28],.3);for(let F of[-10,0,10])L(F,0,30.2,.35,14.2,.3,[.2,.2,.16])}),h.hut=p((D,L)=>{E(D,10,10,22,10,[.36,.35,.27],[.22,.55]);for(let F of[-1,1])L(F*5.4,4,22,1.3,2.4,.25,f,.6)}),h.bunk=p((D,L)=>{let F=[.58,.55,.47],k=[[17,0],[14,6.5],[13,7.5]],q=(U,T)=>[[-U,T,U],[U,T,U],[U,T,-U],[-U,T,-U]];for(let U=0;U<2;U++){let T=q(...k[U]),H=q(...k[U+1]);for(let B=0;B<4;B++)D([T[B],T[(B+1)%4],H[(B+1)%4],H[B]],F)}D(q(13,7.5),F),L(0,7.5,-1,8,3.4,8,F);for(let[U,T,H,B]of[[0,7.2,6,1],[0,-9.2,6,1],[7.2,-1,1,6],[-7.2,-1,1,6]])L(U,8.4,T,H,1.3,B,f,.6);L(0,8.6,11,.5,.9,5.5,[.1,.1,.1])}),h.ctrl=p((D,L)=>{let F=[.62,.58,.48];L(0,0,0,15,9,11,F),L(0,9,0,15.6,.8,11.6,[.4,.38,.33]),L(0,9.8,0,7.5,9,7.5,F),L(0,18.8,0,9.4,5,9.4,f,.6),L(0,23.8,0,10.4,1.2,10.4,[.38,.36,.31]),L(4,25,4,.22,11,.22,[.5,.12,.08]);for(let k of[-10,-5,0,5,10])for(let q of[11.05,-11.05])L(k,3,q,1.4,3,.1,f,.6);L(0,18.2,0,11,.6,11,[.4,.38,.33])}),h.radar=p((D,L)=>{let F=[.16,.17,.13];L(0,0,0,6,5,6,[.52,.49,.42]),L(0,5,0,.9,6,.9,F);for(let k=0;k<=6;k++)L(-15+k*5,8,0,.3,21,.3,F);for(let k=0;k<=6;k++)L(0,8+k*3.4,0,15.3,.5,.3,F);for(let k=0;k<6;k++)for(let q of[0,1,2])L(-12.5+k*5,10+q*6.8,1.6,1.7,.3,.2,[.6,.58,.5])}),h.pier=p((D,L)=>{L(0,3.2,0,11,1.4,118,[.42,.36,.27],.3);for(let k=-110;k<=112;k+=18)for(let q of[-1,1])L(q*9,-6,k,.9,9.4,.9,[.16,.13,.1]);for(let[k,q]of[[-5,60],[-5,48],[-5.5,20],[-5,74]])L(k,4.6,q,3,4,4,[.33,.29,.17]);for(let k of[40,95])L(-7,4.6,k,1.2,17,1.2,[.15,.16,.15]),L(4,20,k,13,1,.7,[.15,.16,.15])});let v=90,d=new On,y=new yn(2,2),b=new vn(new Float32Array(v*4),4),g=new vn(new Float32Array(v*4),4);d.setIndex(y.index),d.setAttribute("position",y.attributes.position);for(let D of[b,g])D.setUsage(Hn);d.setAttribute("iA",b),d.setAttribute("iB",g);let x=n(new ht(d,Ft("varying vec2 vU; varying float vK;","vec2 f=vec2(sin(iB.x),cos(iB.x)); vP=iA.xyz-uO+vec3(f.x*position.y*iB.z+f.y*position.x*iB.y,0.,f.y*position.y*iB.z-f.x*position.x*iB.y); vU=position.xy; vK=iB.w; ","if(vK<0.){ vec3 w=vP+uO; float r=length(vU)+(ns(w*.45)-.5)*.5+(ns(w*1.6)-.5)*.2; al=smoothstep(.95,.35,r)*.92; c=mix(vec3(.012),vec3(.09,.066,.045),smoothstep(.30,.62,r)); c=air(c,vP)*al; } else { vec2 q=abs(vU); al=smoothstep(1.,.62,q.x)*smoothstep(1.,.72,q.y)*vK; c=vec3(0.); }",{side:Wt,blend:In,vdef:"attribute vec4 iA,iB;"})),-4),M=[],m=0,S=new Tt,I=j(1,1,1),A=j();return{G:e,hole(D,L){let F=Os(D.x,D.z);F<.8||(M.unshift([D.x,F+.5,D.z,Math.random()*6,L]),M.length=Math.min(M.length,30))},clean(){M.length=0},begin(){m=0;for(let D in h)h[D].n=0},shadow(D,L,F,k,q){m>=v||(b.setXYZW(m,D.x,D.y,D.z,0),g.setXYZW(m++,L,F,k,q))},put(D,L,F,k,q){let U=h[D];if(!U||U.n>=U.M)return;S.compose(A.copy(L).sub(k),F,I.set(1,q.sy??1,1));let T=S.elements,H=U.n++;U.t.r0.setXYZW(H,T[0],T[4],T[8],T[12]),U.t.r1.setXYZW(H,T[1],T[5],T[9],T[13]),U.t.r2.setXYZW(H,T[2],T[6],T[10],T[14]),U.t.dm.setXYZW(H,0,q.soot||0,q.flash||0,0)},end(){for(let D in h){let L=h[D];L.g.instanceCount=L.n,L.m.visible=L.n>0;for(let F in L.t)L.t[F].needsUpdate=!0}for(let D of M){if(m>=v)break;b.setXYZW(m,D[0],D[1],D[2],0),g.setXYZW(m++,D[3],D[4],D[4],-1)}d.instanceCount=m,x.visible=m>0,b.needsUpdate=g.needsUpdate=!0}}}function Nd(){let e=Object.assign(document.createElement("canvas"),{width:720,height:720}),t=e.getContext("2d"),n=t.createImageData(720,720),s=2150/720;for(let r=0;r<720;r++)for(let a=0;a<720;a++){let l=(a-360)*s,u=(r-720/2)*s,h=ou(l,u),p=ks(l,u),c=Sr(l*.02,u*.02)*20,o=(ks(l+9,u+9)-p)*5,_=(r*720+a)*4,f=h>1?[ut(150,88,Mi(1,1.4,h)),ut(180,122,Mi(1,1.4,h)),ut(168,130,Mi(1,1.4,h))]:h>.9?[226,211,166]:[142+c-o,140+c-o,98+c*.6-o];h<1&&Math.abs(u)<26&&Math.abs(l-80)<480?f=[74,72,68]:h<1&&Math.abs(l)<250&&Math.abs(u+92)<42&&(f=[178,170,150]),n.data.set([...f,255],_)}t.putImageData(n,0,0),t.fillStyle="#3f3a30";for(let[r,,a]of Rl)if(!["trans","nest"].includes(r))for(let[l,u]of a){let h=r==="hang"?20:11;t.fillRect(720/2+l/s-h/2,720/2+u/s-h/2,h,h)}t.fillRect(720/2+49/s,720/2+402/s,22/s,236/s),t.strokeStyle=t.fillStyle="#c3240f";for(let[r,a]of Pd.slice(0,7)){let l=360+Math.cos(a)*1010/s,u=720/2+Math.sin(a)*720/s;t.beginPath(),t.ellipse(l,u,r==="des"?24:14,8,Math.atan2(Math.cos(a)*.72,-Math.sin(a)),0,7),t.fill()}return t.lineWidth=10,t.beginPath(),t.ellipse(720/2,720/2,314,186,.03,.2,6.6),t.stroke(),{c:e,a:[720/2,720/2],b:[720/2,720/2],N:720}}var dn=j(0,1,0),wr=Math.PI/180,lu=2250,Bs=18370,Cl=j(12442,0,13517).normalize(),jt=Cl.clone(),Si=j(),zs=new It,Ud=830,Hs=i=>{jt.copy(i),Si.crossVectors(jt,dn).normalize(),zs.setFromAxisAngle(dn,Math.atan2(-jt.x,-jt.z))};Hs(Cl);var Tr=[{name:"\u05E7\u05DC",duel:[4,2],n:6,more:6,waves:4,pair:1,aim:3.4,hurt:.55,lives:4,help:5,need:[44,12],slow:66,cars:"LFBTPBBFPTBPBT",rail:15,ships:11,sea:10,tough:.75},{name:"\u05E8\u05D2\u05D9\u05DC",duel:[5,2],n:8,more:8,waves:4,pair:2,aim:2.5,hurt:.9,lives:3,help:4,need:[58,16],slow:72,cars:"LFBTPBFPBTBPBFBTP",rail:17,ships:15,sea:12,tough:1},{name:"\u05E7\u05E9\u05D4",duel:[6,3],n:9,more:9,waves:5,pair:2,aim:2.1,hurt:1,lives:3,help:2.8,need:[76,21],slow:77,cars:"LFBTPBFPBTPFBBTPFBTB",rail:20,ships:20,sea:14,tough:1.25}],kv=[[0,0,0],[-68,-6,58],[68,10,64],[-140,20,125],[140,-10,118],[-205,14,190],[205,2,184],[-72,40,180],[72,-26,188]];function Fd(i,e,t,n){let s=j(),r=j(),a=j(),l=j(),u=new It,h=new It,p=new Tt,c={p:j(),q:zs.clone(),v:130,vel:j(),roll:0,pit:0,yaw:0,thr:.75,pull:1,bank:0},o={mission:1,mode:"menu",kind:"p51",level:1,t:0,hull:100,heat:0,jam:0,rockets:6,lives:3,kills:0,down:0,left:0,togo:Bs,foes:[],score:0,shots:0,hits:0,mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,calm:0},_=!1,f=0,E=0,v=!1,d=0,y=0,b=0,g=[],x=[],M=[],m=[],S=[],I=0,A=0,D=0,L=0,F=0,k=j(),q=[],U,T,H=0,B=0,G=null,$=()=>o.mission>1,ce=()=>Tr[o.free||o.soft?0:o.level],Pe=()=>wt[o.kind],se=(w,ie)=>q.push([w,ie]),N=(w,ie)=>ie.set(0,0,-1).applyQuaternion(w),Z=()=>{g=[],x=[],o.stopped=!1,m=[],S.length=0,q=[],t.clear(),G=null,o.tips=null,o.slow=0,o.run=0,o.lastKill=-99,o.lever=0,o.tanks=0,o.duel=0,f=0,v=!1,di.start(),Object.assign(o,{falling:0,rest:4,foes:[],mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,heat:0,jam:0})},O=(w=1e3)=>{let ie=$()&&o.mode!=="menu";if(ie)o.free||Hs(xe.dir(s)),k.copy((xe.nearest(c.p)?.f||xe.head).p),Ze()?c.p.copy(k.copy(xe.core||(xe===at?xs:xe.head.p))).setY(i.h(k.x,k.z)).addScaledVector(jt,-(xe.from?.[0]||900)).addScaledVector(Si,xe.from?.[1]||-330).addScaledVector(dn,xe.from?.[2]||210):c.p.copy(k).addScaledVector(jt,-760).addScaledVector(Si,-430).addScaledVector(dn,175);else{let ge=w<=1e3;c.p.copy(k).addScaledVector(jt,ge?-470:-w).addScaledVector(dn,ge?-62:95)}c.q.copy(zs),!ie&&w<=1e3&&c.q.multiply(u.setFromAxisAngle(s.set(1,0,0),.1)),ie&&(p.lookAt(c.p,s.copy(k).add(j(0,30,0)),dn),c.q.setFromRotationMatrix(p)),c.v=150,c.roll=c.pit=c.yaw=0,o.hull=Pe().hull,o.rockets=Pe().rockets,o.heat=0,o.calm=3,G&&(t.drop(G),G=null)},C=w=>{let ie=w>2&&w<7?"ju":"he",ge=kv[w];return{k:ie,big:!0,slot:ge,p:j(),v:j(),q:zs.clone(),qi:new It,hp:{body:120,e0:27,e1:27,w0:62,w1:62},dead:[!1,!1],burn:[0,0],soot:0,flash:0,broken:0,seed:te(0,9),gun:te(1,4),trails:[null,null],state:"fly"}},Y=(w,ie)=>({k:w,big:!1,p:j().copy(c.p).setY(Math.max(c.p.y,i.h(c.p.x,c.p.z)+260)).addScaledVector(jt,1500+ie*120).addScaledVector(Si,(ie?1:-1)*190).addScaledVector(dn,130),v:jt.clone().multiplyScalar(-1),sp:150,q:new It().setFromAxisAngle(dn,Math.atan2(jt.x,jt.z)),qi:new It,hp:{body:wt[w].hp,wing:20},dead:[!1],burn:[0],soot:0,flash:0,broken:0,seed:te(0,9),gun:0,trails:[null],state:"come",st:0,side:ie?1:-1,bank:0}),ee=()=>{if(Z(),o.free=o.mission===9,o.soft=o.mission===5&&!!o.fun,ot(),We.R?.show($()&&!Rt()),Ze()&&xe.show(!0),o.free)return Le();if($())return V();Hs(Cl),xe.hide(),L=0,F=6,U=T=!1,B=0,k.copy(ji).addScaledVector(jt,-Bs).setY(lu),Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,togo:Bs,lives:ce().lives,won:!1,planes:1}),o.foes=Array.from({length:ce().n},(w,ie)=>C(ie)),o.left=o.all=ce().n+ce().more,y=ce().more,b=3.2,O(),oe(),He.n=0,se(1.2,()=>{Ne.say("start",!0),n.shout("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05EA \u05DB\u05D5\u05DC\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D2\u05E9\u05E8!",3.6)})},V=()=>{L=0,F=24,Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:ce().lives,won:!1,planes:1}),o.foes=[...xe.start()],o.left=o.all=o.foes.filter(w=>!w.extra).length,O(),o.calm=5,oe(),He.n=0,se(1.2,()=>{if(Ze()){Ne.say(xe===at?"p_start":xe===xt?"i_start":"s_start",!0),n.shout(xe===at?"\u05D4\u05DE\u05E4\u05E2\u05DC \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05EA \u05DB\u05D5\u05DC\u05D5!":xe===xt?o.soft?"\u05D4\u05D0\u05D9 \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!":"\u05D4\u05D0\u05D9 \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05E0\u05E7\u05D5\u05EA \u05D0\u05D5\u05EA\u05D5 \u05DE\u05DB\u05DC \u05D0\u05D5\u05D9\u05D1!":"\u05D4\u05E6\u05D9 \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05D8\u05D1\u05D9\u05E2 \u05D0\u05D5\u05EA\u05D5 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D7\u05D5\u05E3!",3.6);return}Ne.say("t_start",!0),n.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05D5\u05EA\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05EA\u05D7\u05E0\u05D4!",3.6),Ne.whistle?.(s.copy(xe.head.p).sub(c.p))})},X=j(),re=0,_e=0,Le=()=>{F=14,L=0,Object.assign(o,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:0,won:!1,planes:1,togo:0,left:0,all:0}),xe.start(),Hs(xe.dir(s)),o.foes=[...xe.cars],O(),$t.start(),re=5,_e=0,oe(),He.n=0,se(1.2,()=>{Ne.say("f_start",!0),n.shout("\u05D4\u05DB\u05D5\u05DC \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",3.6,"#7dffb0"),Ne.whistle?.(s.copy(xe.head.p).sub(c.p))})},Ue=w=>w.state!=="gone"&&w.state!=="fall",ue=(w,ie)=>{xe.update(w,ie),$t.update(w,ie);let ge=xe.cars.some(ne=>ne.state==="fly"),nt=xe.head;(!ge||o.togo<=5||nt.state==="gone"&&o.t-xe.halt>50&&nt.p.distanceTo(c.p)>1500)&&(_e+=w)>(ge?.1:14)&&(_e=0,o.foes=o.foes.filter(ne=>!xe.cars.includes(ne)),o.foes.push(...xe.start(!1)),Ne.whistle?.(s.copy(xe.head.p).sub(c.p)),n.shout("\u05E8\u05DB\u05D1\u05EA \u05D7\u05D3\u05E9\u05D4 \u05D9\u05E6\u05D0\u05D4 \u05DC\u05D3\u05E8\u05DA",1.8,"#ffd45e"));let Lt=o.foes.filter(ne=>ne.big&&!ne.car&&Ue(ne));if(Lt.length){if(k.addScaledVector(jt,62*w),k.distanceTo(c.p)>6500)for(let ne of Lt)ne.state="gone",ne.trails.forEach(lt=>t.drop(lt));re=22}else if((re-=w)<0&&ie){_&&(s.copy(N(c.q,r)).setY(0),s.lengthSq()>.05&&Hs(s.normalize().clone())),k.copy(c.p).addScaledVector(jt,_?1e3:1500).addScaledVector(Si,te(-200,200)).setY(i.h(c.p.x,c.p.z)+(_?380:520)),_=!1;for(let ne of[0,1,2]){let lt=C(ne);o.foes.push(lt),Xe(lt,.01)}n.shout("\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DE\u05E2\u05DC\u05D9\u05DA!",1.6,"#ffd45e")}if(!o.foes.filter(ne=>!ne.big&&!ne.car&&Ue(ne)).length&&ie&&(F-=w)<0){for(let ne=0;ne<2;ne++)o.foes.push(Y(ne?"bf":"fw",ne));F=16,n.shout("\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1! \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E8\u05D3\u05D5\u05E3 \u05D0\u05D7\u05E8\u05D9\u05D4\u05DD",1.8,"#ff9a7a")}o.foes=o.foes.filter(ne=>ne.state!=="gone"||xe.cars.includes(ne))},Ae=()=>{Z(),o.free=o.soft=!1,We.R?.show(!1),xe.hide(),xe=We,$t.hide(),Hs(Cl),k.copy(ji).addScaledVector(jt,-Bs).setY(lu),o.mode="menu",O(1500)},ke=()=>{let w=["kill1","kill2","kill3"][B++%3];Ne.say(w)},De=(w,ie)=>{if(!(w.state==="fall"||w.state==="gone")){if(w.how=ie,o.down+=w.big?1:0,o.kills++,o.run=o.t-(o.lastKill??-99)<11?(o.run||1)+1:1,o.lastKill=o.t,o.score+=(w.big?1e3:600)*o.run,Ne.down(),o.left===1&&w.big&&!o.free?o.slow=1.5:w.p.distanceTo(c.p)<420&&ie!=="fall"&&(o.slow=Math.max(o.slow||0,.5)),o.free?(n.shout(w.big?"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC!":"\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.8,"#ffd45e"),w.big?ke():Ne.say("fighter")):w.big?(o.left--,n.shout(o.left?`\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC! \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.left}`:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5!",2.2,"#ffd45e"),o.left===1?Ne.say("last",!0):o.left&&(ie==="wing"?Ne.say("wing"):ke())):(n.shout("\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.6,"#ffd45e"),Ne.say("fighter")),o.run>1&&(o.left||o.free)&&se(.75,()=>n.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][o.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.3,"#ff8a4a")),n.pulse(.7,120),ie==="blow"){t.boom(w.p,w.v2||w.v,w.big?3.3:1.6),Ne.boom(s.copy(w.p).sub(c.p),w.big?1.5:1),Qe(w.p,w.big?260:140);for(let ge of[1,2])m.push(qe(w,ge,w.big?40:28));if(w.state="gone",w.big)for(let ge of o.foes)ge!==w&&ge.big&&ge.state==="fly"&&ge.p.distanceTo(w.p)<62&&je(ge,"body",16,ge.p);w.trails.forEach(ge=>t.drop(ge));return}if(w.state="fall",w.ft=0,w.big)for(let ge=0,nt=2+Math.floor(te(0,3));ge<nt;ge++)se(.7+ge*.55+te(0,.4),()=>{w.state==="fall"&&t.jump(l.set(0,-1.5,1).applyQuaternion(w.q).add(w.p),w.vel)});if(w.spin=j(te(-.25,-.12),te(-.2,.2),te(.3,.9)*(Math.random()<.5?-1:1)),ie==="wing"){let ge=w.broken===1?1:2;m.push(qe(w,ge,9)),w.spin.z=(ge===1?1:-1)*te(2.2,3.4),w.spin.x=-.35,t.boom(a.set((ge===1?-1:1)*wt[w.k].span*.45,0,wt[w.k].eng[0][2]+2).applyQuaternion(w.q).add(w.p),w.v2||w.v,.75),Ne.boom(s.copy(w.p).sub(c.p),.9)}w.vel=(w.v2||w.v).clone(),w.trails[0]||(w.trails[0]=t.trail({w0:w.big?2.4:1.1,w1:w.big?26:13,life:13,a:.85}))}},qe=(w,ie,ge)=>({k:w.k,p:w.p.clone(),q:w.q.clone(),v:(w.v2||w.v).clone().multiplyScalar(.75).add(j((ie===1?-1:1)*ge,te(4,12),0).applyQuaternion(w.q)),a:j().randomDirection(),w:te(2,5),only:ie,t:9}),Qe=(w,ie)=>{let ge=Ee(1-w.distanceTo(c.p)/ie);o.shake=Math.max(o.shake,ge),o.flash=Math.max(o.flash,ge*1.4),ge>.1&&n.pulse(ge,200)},je=(w,ie,ge,nt)=>{if(w.car)return(w.ground?$t:xe).hurt(w,ge,nt);if(w.flash=.5,w.state==="fall"){w.extra=(w.extra||0)+ge,w.extra>(w.big?22:8)&&w.ft>.5&&(t.boom(w.p,w.vel,w.big?1.8:1),Ne.boom(s.copy(w.p).sub(c.p),1.2),Qe(w.p,200),o.score+=200,w.trails.forEach(Te=>t.drop(Te)),w.state="gone");return}let Lt=ge/ce().need[w.big?0:1];if(w.wound=(w.wound||0)+Lt,w.last=ie,w.big){let Te=ie==="e1"||ie==="w1"?1:ie==="e0"||ie==="w0"||Math.random()<.5?0:1;ie[0]==="e"&&(w.eng=(w.eng||0)+Lt),!w.trails[Te]&&w.wound>.22&&!w.trails[1-Te]&&(w.trails[Te]=t.trail({w0:1.2,w1:13,life:7,a:.55,c:[.3,.3,.3]})),!w.burn[0]&&!w.burn[1]&&(w.eng>.22||w.wound>.55)&&(w.dead[Te]=!0,w.burn[Te]=.01,w.soot=1,o.score+=150,t.boom(a.set(...wt[w.k].eng[Te]).applyQuaternion(w.q).add(w.p),w.v2,.42),Ne.boom(s.copy(w.p).sub(c.p),.55),t.drop(w.trails[Te]),w.trails[Te]=t.trail({w0:1.8,w1:20,life:10,a:.85}))}else!w.trails[0]&&w.wound>.3&&(w.trails[0]=t.trail({w0:.5,w1:6,life:5,a:.6,c:[.2,.2,.2]}),w.soot=.5);w.wound>=1&&K(w)},K=w=>{let ie=w.last||"body";ie[0]==="w"||Math.random()<.2?(w.broken=ie==="w0"?1:ie==="w1"?2:Math.random()<.5?1:2,De(w,"wing")):De(w,ie==="body"&&Math.random()<.65?"blow":"fall")},dt=(w,ie,ge,nt)=>{s.copy(ie).sub(w.p);let Lt=wt[w.k].span+4+nt;r.copy(ge).sub(ie);let Te=r.length(),ne=Ee(-s.dot(r)/(Te*Te));if(a.copy(s).addScaledVector(r,ne).lengthSq()>Lt*Lt)return null;s.applyQuaternion(w.qi),r.applyQuaternion(w.qi);let lt=null,$e=2;for(let Ot of wt[w.k].hits){let Et=0,pt=1;for(let en=0;en<3;en++){let nn=s.getComponent(en)-Ot[en],wn=r.getComponent(en),Ln=Ot[en+3]+nt;if(Math.abs(wn)<1e-6){Math.abs(nn)>Ln&&(Et=9);continue}let P=(-Ln-nn)/wn,Q=(Ln-nn)/wn;P>Q&&([P,Q]=[Q,P]),Et=Math.max(Et,P),pt=Math.min(pt,Q)}Et<=pt&&Et<$e&&!(Ot[6]==="w0"&&w.broken===1)&&!(Ot[6]==="w1"&&w.broken===2)&&($e=Et,lt=Ot[6])}return lt&&[lt,$e]},ft=(w,ie,ge="")=>{o.free||o.soft||o.calm>0||o.mode!=="fly"||o.falling||o.immune||(o.hull-=w*ce().hurt,(o.by??={})[ge]=(o.by[ge]||0)+w*ce().hurt,o.hurt=1,o.from=ie,o.shake=Math.max(o.shake,.28),Ne.clang(.6+w*.1),n.pulse(.8,70),Math.random()<.35&&n.hole(),o.hull<Pe().hull*.35&&!o.warned?(o.warned=!0,Ne.say("smoke",!0),n.shout("\u05D4\u05DE\u05D8\u05D5\u05E1 \u05E2\u05E9\u05DF! \u05DC\u05D4\u05EA\u05E8\u05D7\u05E7 \u05E8\u05D2\u05E2",2,"#ff9a7a")):o.hull<Pe().hull*.8&&!o.told&&(o.told=!0,Ne.say($()?"t_hurt":"hurt")),o.hull<=0&&yt())},yt=()=>{o.falling=.01,Ne.say("down",!0),n.shout("\u05E0\u05E4\u05D2\u05E2\u05EA!",2,"#ff8a6a"),t.boom(s.copy(c.p).addScaledVector(N(c.q,r),9).add(j(0,-2,0)),c.vel,.6),Ne.boom(j(0,-2,-9),1.2),o.shake=1},ze=()=>{if(o.falling=0,o.lives--,o.warned=o.told=!1,n.whole(),o.lives<=0){vt(!1,"\u05D0\u05D6\u05DC\u05D5 \u05D4\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD"),o.dark=1,O(1800);return}O(850),o.dark=1,o.calm=5,Ne.say("again",!0),n.shout(`\u05DE\u05D8\u05D5\u05E1 \u05D7\u05D3\u05E9. \u05E0\u05E9\u05D0\u05E8\u05D5 ${o.lives}`,2.4)},vt=(w,ie="")=>{if(o.mode==="end"||o.closing)return;o.closing=!0,o.won=w,o.why=ie;let ge=()=>{o.closing=!1,o.mode="end",w&&(o.score+=Math.round(o.togo/1e3)*250+o.lives*500);let nt="air-best-"+["","","t","p","s","i"][o.mission]+(o.soft?"f":o.level);o.stars=w?[!0,o.lives>=ce().lives,o.top>=3]:[!1,!1,!1];{let Lt="air-star-"+o.mission+(o.soft?"f":o.level),Te=o.stars.filter(Boolean).length;Te>+(localStorage.getItem(Lt)||0)&&localStorage.setItem(Lt,Te)}o.best=+(localStorage.getItem(nt)||0),o.record=o.score>o.best,o.record&&localStorage.setItem(nt,o.best=o.score),n.end()};w?(Ne.say(["","win","t_win","p_win","s_win","i_win"][o.mission],!0),se(5,ge)):se(ie?1.2:7,ge)},rt=()=>{o.bombed=!0,Ne.say("lose",!0),n.shout("\u05D4\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8",3,"#ff9a7a");let w=o.left;for(let ie=0;ie<4+w*3;ie++)se(2.2+ie*.28+te(0,.2),()=>{let ge=ji.clone().add(j(te(-190,190),0,te(-190,190)));ge.y=i.h(ge.x,ge.z)+6,t.boom(ge,j(),3.4),Ne.boom(s.copy(ge).sub(c.p),1.6),ie%3===0&&S.push({p:ge,t:50,n:0,k:2.4})});vt(!1)},Xe=(w,ie)=>{let ge=w.slot,nt=o.t*.5+w.seed;r.copy(k).addScaledVector(Si,ge[0]+Math.sin(nt*.9)*2.5).addScaledVector(dn,ge[1]+Math.sin(nt*1.3)*2).addScaledVector(jt,-ge[2]),w.v2===void 0&&(w.p.copy(r),w.v2=j(),w.lag=0);let Lt=(w.burn[0]>0)+(w.burn[1]>0);if(w.lag+=Lt*ie*5,r.addScaledVector(jt,-w.lag).addScaledVector(dn,-w.lag*.5),w.v2.copy(r).sub(w.p).divideScalar(Math.max(ie,.001)).clampLength(0,130),w.p.copy(r),u.setFromAxisAngle(s.set(0,0,1),Math.sin(nt*.7)*.035+(w.burn[0]>0?.13:0)-(w.burn[1]>0?.13:0)),w.q.copy(zs).multiply(u),w.qi.copy(w.q).invert(),w.trails.forEach((ne,lt)=>{ne&&!w.burn[lt]&&t.lay(ne,a.set(...wt[w.k].eng[lt]).applyQuaternion(w.q).add(w.p))}),w.burn.forEach((ne,lt)=>{if(!ne||w.state!=="fly")return;w.burn[lt]+=ie;let $e=wt[w.k].eng[lt];a.set(...$e).applyQuaternion(w.q).add(w.p),R(a,w.v2,4.4,ie),R(r.copy(a).addScaledVector(w.v2,-.06),w.v2,5.6,ie),t.lay(w.trails[lt],a),w.wound+=ie*.06,w.wound>=1&&w.state==="fly"&&(w.last=lt?"w1":"w0",K(w))}),w.state!=="fly"||o.mode!=="fly"||o.falling)return;let Te=w.p.distanceTo(c.p);if(w.gun-=ie,w.flash>0&&(w.gun=Math.max(w.gun,2.2),w.burst=0),w.gun<0&&Te<430&&(w.burst||o.guns<(o.level>1?2:1)&&o.rest<0)){o.guns++,w.burst=w.burst||Math.round(te(5,9)),w.gun=.1,--w.burst<=0&&(w.burst=0,w.gun=te(4,8),o.rest=[2.6,1.7,.9][o.level]);let ne=c.p.y>w.p.y,lt=wt[w.k].guns[ne?0:1];a.set(...lt).applyQuaternion(w.q).add(w.p),z(a,w.v2,720,ce().aim*1.7,.4)}},z=(w,ie,ge,nt,Lt,Te="gunner")=>{let ne=w.distanceTo(c.p),lt=ne/ge;r.copy(c.p).addScaledVector(c.vel,lt).addScaledVector(ie,-lt).sub(w).normalize();let $e=nt*wr*ut(1,.62,Ee(o.t/200));r.add(l.randomDirection().multiplyScalar($e*Math.sqrt(Math.random()))).normalize(),g.push({p:w.clone(),o:w.clone(),v:r.clone().multiplyScalar(ge).add(ie),t:1.15,foe:!0,dmg:Lt,by:Te}),t.glow(w,2.2,[1,.75,.4],.7,.05)},R=(w,ie,ge,nt)=>{Math.random()<nt*34&&t.puff(w,s.copy(ie).multiplyScalar(.82),ge*.9,ge*2.6,te(.22,.4),{kind:1,a:1,drag:.3})},ae=j(),Oe=j(),Se=j(),we=(w,ie)=>{w.st+=ie;let ge=Oe.copy(c.p).sub(w.p),nt=ge.length(),Lt=N(c.q,Se),Te=ae,ne=150,lt=.95,$e=-ge.dot(Lt)/Math.max(nt,1);if(w.state==="come"){Te.copy(ge).addScaledVector(c.vel,nt/700*.4).addScaledVector(dn,nt<420?26:0).addScaledVector(Si,nt<420?w.side*24:0).normalize(),ne=135;let pt=w.v.dot(ge)/nt;if(w.gun-=ie,nt<720&&nt>110&&pt>.985&&w.gun<0&&o.mode==="fly"&&!o.falling){w.gun=.075;for(let en of[-1,1])z(r.set(en*1.8,0,-3).applyQuaternion(w.q).add(w.p).clone(),s.copy(w.v).multiplyScalar(w.sp),780,ce().aim*1.05,1.1,"fighter")}(nt<120||$e<0||w.st>16)&&(w.state="over",w.st=0,nt<220&&Ne.pass(s.copy(w.p).sub(c.p)))}else if(w.state==="over"){Te.copy(c.p).addScaledVector(Lt,380).addScaledVector(r.set(1,0,0).applyQuaternion(c.q),w.side*90).addScaledVector(dn,25).sub(w.p);let pt=Te.length();Te.divideScalar(pt),ne=c.v+Ee(pt*.2,20,95),lt=2.3,$e>.86&&nt>190&&w.st>1.5&&(w.state="tease",w.st=0),w.st>3&&$e<-.2&&!o.six&&(o.six=1,Ne.say("six"))}else if(w.state==="tease"){let pt=w.st*1.15+w.seed;Te.copy(Lt).setY(Ee(Lt.y,-.35,.35)),Te.addScaledVector(r.set(1,0,0).applyQuaternion(c.q).setY(0),Math.sin(pt)*(.34+o.level*.08)).addScaledVector(dn,Math.sin(pt*.73)*.26),r.copy(c.p).addScaledVector(Lt,175).sub(w.p),Te.addScaledVector(r,.0022).normalize(),ne=c.v+Ee((175-nt)*.3,-28,60),lt=1.05,w.st>11+w.seed*.5&&(w.state="away",w.st=0)}else w.state==="roll"?(Te.set(1,w.st<1.6?0:.22,0).normalize(),ne=105,w.st>5.5&&(w.state=nt>400?"come":"over",w.st=0)):(Te.copy(jt).lerp(Lt,.5).addScaledVector(dn,.34).addScaledVector(Si,w.side*.3).normalize(),ne=c.v+85,lt=1.1,(nt>1e3||w.st>11)&&(w.state="come",w.st=0));w.p.y-i.h(w.p.x,w.p.z)<($()?120:350)&&w.state!=="roll"&&(Te.y=Math.max(Te.y,.35),Te.normalize()),w.sp+=Ee(ne-w.sp,-45*ie,60*ie);let Et=w.v.angleTo(Te);if(Et>1e-4){r.crossVectors(w.v,Te),r.lengthSq()<1e-8&&r.copy(dn),r.normalize();let pt=Math.min(Et,lt*ie);w.v.applyAxisAngle(r,pt).normalize();let en=r.dot(dn);w.bank=ut(w.bank,Ee(en*Math.min(Et*3,1.3)*1.15,-1.35,1.35),Qt(ie,3.4))}w.p.addScaledVector(w.v,w.sp*ie),w.v2=(w.v2||j()).copy(w.v).multiplyScalar(w.sp),p.lookAt(j(),w.v,dn),u.setFromRotationMatrix(p).multiply(h.setFromAxisAngle(s.set(0,0,1),w.bank)),w.q.slerp(u,Qt(ie,9)),w.qi.copy(w.q).invert(),w.trails[0]&&t.lay(w.trails[0],a.set(...wt[w.k].eng[0]).applyQuaternion(w.q).add(w.p))},He={p:j(),v:j(0,0,-1),v2:j(),q:zs.clone(),sp:130,bank:0,st:0,to:null,gun:0,got:0,n:0,k:"p51"},oe=()=>{He.k=o.kind==="p51"?"spit":"p51",He.p.copy(c.p).addScaledVector(jt,60).addScaledVector(Si,46),He.v.copy(jt),He.q.copy(zs),He.sp=c.v,He.to=null,He.st=0},le=w=>{let ie=He,ge=N(c.q,Se);if(ie.st+=w,ie.to&&(ie.to.state==="gone"||ie.to.state==="fall"||ie.st>13)&&(ie.to=null,ie.st=0),!ie.to&&ie.st>(ie.n?15:9)&&o.mode==="fly"&&!o.closing){let $e=o.foes.filter(Et=>!(o.free&&Et.car)&&Et.state!=="fall"&&Et.state!=="gone"&&(!Et.big||o.left>2||o.free)&&Et!==o.mark),Ot=$e.filter(Et=>!Et.big);ie.to=Ot[0]||$e[Math.floor(Math.random()*$e.length)]||null,ie.st=0,ie.n++,ie.to&&n.shout(ie.to.car?"\u05DE\u05E1\u05E4\u05E8 2 \u05EA\u05D5\u05E7\u05E3 \u05D0\u05D9\u05EA\u05DA!":ie.to.big?"\u05DE\u05E1\u05E4\u05E8 2 \u05EA\u05D5\u05E7\u05E3 \u05DE\u05E4\u05E6\u05D9\u05E5!":"\u05DE\u05E1\u05E4\u05E8 2 \u05E2\u05DC \u05DE\u05D8\u05D5\u05E1 \u05D4\u05E7\u05E8\u05D1!",1.6,"#a9dcff")}let nt,Lt=1.15;if(ie.to){let $e=ie.to,Ot=$e.p.distanceTo(ie.p);ae.copy($e.p).addScaledVector($e.v2||$e.v,Ot/830).sub(ie.p),$e.big&&Ot<190&&ae.addScaledVector(dn,100),ae.normalize(),nt=Ee(($e.v2||jt).length()+(Ot-150)*.3,80,190),Ot<520&&Ot>90&&ie.v.dot(ae)>.992&&(ie.gun-=w)<0&&(ie.gun=.07,ie.side=-(ie.side||1),g.push({p:r.set(ie.side*2.2,-.4,-2).applyQuaternion(ie.q).add(ie.p).clone(),o:j(),v:ae.clone().add(l.randomDirection().multiplyScalar(.012)).normalize().multiplyScalar(830).add(ie.v2),t:1.1,n:ie.n,mate:!0}),ie.n+=2)}else{Oe.copy(c.p).addScaledVector(c.vel,.9).addScaledVector(ge,34).addScaledVector(r.set(1,0,0).applyQuaternion(c.q).setY(0).normalize(),48).addScaledVector(dn,5),ae.copy(Oe).sub(ie.p);let $e=ae.length(),Ot=ae.dot(ge);ae.addScaledVector(ge,130).normalize(),nt=Ee(c.v+Ot*.35-c.v*.3,60,230),Lt=1.6+Ee($e/300),$e>2600&&oe()}ie.p.y-i.h(ie.p.x,ie.p.z)<($()?95:260)&&(ae.y=Math.max(ae.y,.3),ae.normalize()),s.copy(ie.p).sub(c.p);let ne=s.length();ne<24&&ae.addScaledVector(s.divideScalar(ne||1),1.2).normalize(),ie.sp+=Ee(nt-ie.sp,-40*w,45*w);let lt=ie.v.angleTo(ae);lt>1e-4&&(r.crossVectors(ie.v,ae),r.lengthSq()>1e-9&&(r.normalize(),ie.v.applyAxisAngle(r,Math.min(lt,Lt*w)).normalize(),ie.bank=ut(ie.bank,Ee(r.dot(dn)*Math.min(lt*3,1.2),-1.2,1.2),Qt(w,2.6)))),ie.p.addScaledVector(ie.v,ie.sp*w),ie.v2.copy(ie.v).multiplyScalar(ie.sp),p.lookAt(s.set(0,0,0),ie.v,dn),u.setFromRotationMatrix(p).multiply(h.setFromAxisAngle(s.set(0,0,1),ie.bank)),ie.q.slerp(u,Qt(w,7))},be=(w,ie)=>{if(w.ft+=ie,w.vel.y-=9.8*ie*(w.how==="wing"?1:.72),w.vel.multiplyScalar(Math.exp(-ie*.045)),w.p.addScaledVector(w.vel,ie),u.setFromAxisAngle(s.set(0,0,1),w.spin.z*ie),w.q.multiply(u),p.lookAt(j(),w.vel,dn),h.setFromRotationMatrix(p),w.how!=="wing")w.q.slerp(h,ie*.35);else{r.copy(w.vel).normalize();let Te=N(w.q,s);h.setFromUnitVectors(Te,r),w.q.premultiply(u.identity().slerp(h,ie*.6))}w.qi.copy(w.q).invert(),w.soot=1;let ge=w.big?4:1.7,nt=wt[w.k].eng[w.broken===2&&wt[w.k].eng[1]?1:0];a.set(...nt).applyQuaternion(w.q).add(w.p),R(a,w.vel,ge,ie),R(a,w.vel,ge,ie),t.lay(w.trails[0],a),w.trails[1]&&t.lay(w.trails[1],r.set(...wt[w.k].eng[1]||nt).applyQuaternion(w.q).add(w.p));let Lt=i.h(w.p.x,w.p.z);(w.p.y<Lt+3||w.ft>45)&&(w.p.y=Lt+4,t.boom(w.p,j(),w.big?3:1.8),Ne.boom(s.copy(w.p).sub(c.p),1.2),S.push({p:w.p.clone(),t:45,n:0,k:w.big?2:1.2}),w.trails.forEach(Te=>t.drop(Te)),w.state="gone")},tt=()=>{let w=null,ie=9,ge=N(c.q,a).clone();o.mark=null;for(let nt of o.foes){if(nt.state==="fall"||nt.state==="gone")continue;let Lt=wt[nt.k],Te=nt.big?[[...Lt.mid],...(Lt.eng||[]).filter((ne,lt)=>!nt.dead[lt])]:[Lt.mid];for(let ne of Te){let lt=l.set(...ne).applyQuaternion(nt.q).add(nt.p),$e=lt.distanceTo(c.p);if($e>1300)continue;let Ot=$e/Ud;r.copy(lt).addScaledVector(nt.v2||nt.v,Ot).addScaledVector(c.vel,-Ot).sub(c.p);let Et=r.clone().normalize(),pt=Et.angleTo(ge),en=pt/wr+$e*.0012+(ne===Te[0]&&nt.big?.25:0);pt<14*wr&&en<ie+8&&(!w||en<w.s)&&(w={f:nt,r:$e,an:pt,s:en,dir:Et,at:r.clone(),p:lt.clone()})}}return w?(o.mark=w.f,o.lead=w):o.lead=null,w},W=(w,ie)=>{let ge=tt(),nt=o.jam>0;if(o.firing=ie.fire&&!nt&&!o.falling,o.heat=o.free||o.soft?0:Ee(o.heat+(o.firing?w/7.5:-w/3.2)),o.heat>=1&&(o.jam=1.6,n.shout("\u05D4\u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \u05D4\u05EA\u05D7\u05DE\u05DE\u05D5",1.2,"#ffb08a")),o.jam-=w,I-=w,o.firing){for(o.flash=Math.max(o.flash,.16+Math.random()*.16),o.shake=Math.max(o.shake,.1);I<0;){I+=1/24,A=(A+1)%4;let Lt=Pe().guns[[0,3,1,2][A]],Te=s.set(...Lt).applyQuaternion(c.q).add(c.p).clone(),ne=N(c.q,r).clone(),lt=ne;if(ge&&ge.r<1100){let pt=ce().help*wr;lt=ge.an<=pt?ge.dir.clone():ne.clone().lerp(ge.dir,pt/ge.an*.9).normalize(),ge.an>pt*2.6&&(lt=ne)}let $e=ge&&lt!==ne?ge.r:420,Et=c.p.clone().addScaledVector(lt,$e).sub(Te).normalize().add(l.randomDirection().multiplyScalar(.0022)).normalize().multiplyScalar(Ud).add(c.vel);g.push({p:Te,o:Te.clone(),v:Et,t:1.25,n:o.shots++,k:o.heavy>0?wl.hit:1}),o.kick=1,A%2&&Ne.knock(),t.glow(Te.clone().addScaledVector(ne,1.2),te(.4,.85),[1,.6,.22],.8,.035),ve(Te,ne)}n.pulse(.45,24)}else I=Math.max(I,0);if(Ne.guns(o.firing),D-=w,ie.rocket&&D<0&&o.rockets>0&&!o.falling){D=o.free||o.soft||o.heavy>0?.24:$()?.3:.55,o.heavy>0||o.rockets--,o.rocketed=!0;let Lt=o.wing=-(o.wing||1),Te=s.set(Lt*3,-1.3,-1.5).applyQuaternion(c.q).add(c.p).clone();x.push({p:Te,v:c.vel.clone().addScaledVector(N(c.q,r),30),t:0,tr:t.trail({w0:.5,w1:5,life:4,a:.6,c:[.7,.7,.68],gap:10}),aim:ge&&ge.r<1200&&ge.an<9*wr?ge.f:null}),Ne.rocket(),Math.random()<.3&&Ne.say("rockets"),n.pulse(1,160),o.shake=Math.max(o.shake,.3)}o.rockets<Pe().rockets&&(o.load=(o.load||0)+w)>($()?4:14)&&(o.load=0,o.rockets++),(o.free||o.soft)&&(o.rockets=Pe().rockets)},ve=(w,ie)=>{let ge=t.L[t.L.length-1];ge&&ge.v.copy(c.vel)},Me=(w,ie)=>{let ge=Pe(),nt=s.set(1,0,0).applyQuaternion(c.q),Lt=nt.y,Te=r.set(0,1,0).applyQuaternion(c.q),ne=N(c.q,a),lt=Math.sqrt(1-Math.min(1,ne.y*ne.y));c.bank=Math.atan2(-Lt,Te.y);let $e,Ot=ie.y*ge.turn,Et=0;ie.free?($e=ie.x*ge.roll,Et=Math.sin(c.bank)*.28*lt):($e=Ee((ie.x*1.25-c.bank)*3,-ge.roll,ge.roll)*Ei(lt),Et=Math.sin(c.bank)*.62*ge.turn*lt*Ee(Math.abs(ie.x)*1.5+.15),!ie.aimed&&Math.abs(ie.y)<.06&&lt>.3&&!($()&&ne.y<0&&(o.lead||o.t<9)&&c.p.y-i.h(c.p.x,c.p.z)>90)&&(Ot=-Math.asin(Ee(ne.y,-1,1))*.32)),o.falling&&($e=Math.sin(o.falling*3)*.5,Ot=-.22,Et=.05);let pt=c.p.y-i.h(c.p.x,c.p.z);if(o.alt=pt,$()&&!o.falling){let Q=c.p.y+c.vel.y*1.15-i.h(c.p.x+c.vel.x*1.15,c.p.z+c.vel.z*1.15),pe=Ee((52-Math.min(Q,pt))/34);pe>0&&ne.y<.22&&(Ot=Math.max(Ot,pe*1.5*Ee((.22-ne.y)*4))),pt<13&&(c.p.y+=13-pt,ne.y<0&&(c.pit=Math.max(c.pit,1)),o.shake=Math.max(o.shake,.4),ft(w*14,null,"land"))}else if(pt<420&&!o.falling){let Q=Ee((420-pt)/260),pe=-ne.y;pe>-.2&&(Ot=Math.max(Ot,Q*(1.1*Ee(pe*3+.5)))),pt<45&&(c.p.y+=45-pt,ft(w*30,null,"land")),(!o.low||o.t-o.low>5)&&pt<300&&(o.low=o.t,n.shout("\u05DC\u05DE\u05E9\u05D5\u05DA \u05DC\u05DE\u05E2\u05DC\u05D4!",1.2,"#ff9a7a"))}o.spin=(o.spin??-9)-w,o.spin>0?($e=o.spinWay*6.283/.95,Ot*=.3,o.immune=!0):o.immune=!1;let en=Qt(w,6.5);c.roll+=($e-c.roll)*en,c.pit+=(Ot-c.pit)*en,c.yaw+=((ie.yaw||0)*.35-c.yaw)*en,u.setFromAxisAngle(s.set(0,0,1),-c.roll*w),c.q.multiply(u),u.setFromAxisAngle(s.set(1,0,0),c.pit*w),c.q.multiply(u),u.setFromAxisAngle(s.set(0,1,0),-c.yaw*w),c.q.multiply(u),u.setFromAxisAngle(dn,-Et*w),c.q.premultiply(u).normalize();let nn=ge.max*.8,wn=o.lead;{let Q=1e9,pe=ce().slow;for(let he of o.foes)he.big&&he.state==="fly"&&!(o.free&&he.car)&&(Q=Math.min(Q,he.p.distanceTo(c.p)));Q<1500&&(nn=Math.min(nn,pe+14+Ee((Q-180)/1300)*75)),wn&&wn.r<900&&wn.an<16*wr&&!o.falling&&(nn=Ee((wn.f.v2||c.vel).length()+(wn.r-(wn.f.big?190:150))*(wn.f.big?.11:.2),56,ge.max))}if(o.free)(!wn||wn.f.car)&&(nn=wn&&wn.r<1e3?Ee(60+(wn.r-220)*.06,60,105):105);else if($()&&!o.falling){let Q=We.nearest(c.p);Q&&(nn=s.copy(Q.f.p).sub(c.p).dot(N(c.q,r))/Q.r>.3?Ee(82+(Q.r-250)*.075,82,ge.max*.82):112)}let Ln=o.lever||0;Ln>0&&(nn=ut(nn,ge.max*1.08,Ln)),Ln<0&&(nn=ut(nn,50,-Ln)),ie.thr?o.lever=Ee(Ln+ie.thr*w*1.1,-1,1):Math.abs(Ln)<.12&&(o.lever=0),o.mode!=="fly"&&(nn=125),c.thr=ut(c.thr,Ee((nn-48)/(ge.max-48)+(nn-c.v)*.02),Qt(w,3)),c.v+=Ee((nn-c.v)*.9,-38,28)*w-9.8*ne.y*.55*w,c.v=Ee(c.v,48,ge.max*1.3),c.vel.copy(N(c.q,a)).multiplyScalar(c.v),c.p.addScaledVector(c.vel,w);let P=Math.hypot(c.pit,Et)*c.v/9.8+1;c.pull=ut(c.pull,P,Qt(w,5))},Fe=(w,ie,ge)=>{for(let nt=0;nt<ie;nt++)t.puff(w,j(te(-13,13)*ge,te(9,34)*ge,te(-13,13)*ge),2*ge,te(8,15)*ge,te(1.4,3),{c:[.17,.125,.085],a:.75,drag:1.4})},xe=xd({G:o,me:c,fx:t,on:n,W:i,L:ce,shake:Qe,after:se,shoot:(...w)=>z(...w),fires:S,finish:(...w)=>vt(...w)}),We=xe,at=wd({G:o,me:c,fx:t,on:n,W:i,L:ce,shake:Qe,after:se,shoot:(...w)=>z(...w),fires:S,finish:(...w)=>vt(...w)}),Ie=Td({G:o,me:c,fx:t,on:n,W:i,L:ce,shake:Qe,after:se,shoot:(...w)=>z(...w),fires:S,finish:(...w)=>vt(...w)}),xt=Dd({G:o,me:c,fx:t,on:n,W:i,L:ce,craft:e,shake:Qe,after:se,shoot:(...w)=>z(...w),fires:S,finish:(...w)=>vt(...w)}),ot=()=>{xe.hide(),xe=o.mission===3?at:o.mission===4?Ie:o.mission===5?xt:We},Ze=()=>xe!==We,Rt=w=>(xe===Ie||xe===xt&&(!w||i.h(w.x,w.z)<.6))&&o.mode!=="menu",$t=Md({G:o,me:c,fx:t,on:n,W:i,shake:Qe,after:se,dirt:Fe,shoot:(...w)=>z(...w),fires:S}),kn=w=>{if(v)return!1;let ie=o.foes.filter(ge=>!ge.big&&Ue(ge)).length;if(o.duel>0||(o.duel=1,f=0,E=ce().duel[0],o.gap=1.4,n.shout("\u05E7\u05E8\u05D1 \u05D0\u05D5\u05D5\u05D9\u05E8! \u05D4\u05DD \u05D1\u05D0\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA",2.4,"#ff9a7a"),Ne.say("duel",!0)),f+=w,E<=0&&!ie||f>80)return o.duel=0,v=!0,b=2.6,!1;if(E>0&&ie<ce().duel[1]&&(o.gap-=w)<0){let ge=Y(E%2?"fw":"bf",E%2);s.copy(N(c.q,r)).setY(0),s.lengthSq()<.05&&s.copy(jt),s.normalize(),ge.p.copy(c.p).addScaledVector(s,1250).addScaledVector(r.set(-s.z,0,s.x),ge.side*170).addScaledVector(dn,90),ge.v.copy(s).negate(),o.foes.push(ge),E--,o.gap=1.6}return!0},di=Ad({G:o,me:c,on:n,after:se,call:w=>{for(let ie of o.foes)!ie.car&&ie.big===(w===2)&&Ue(ie)&&ie.p.distanceTo(c.p)>1900&&(ie.state="gone",ie.trails.forEach(ge=>t.drop(ge)));w===1?(F=0,o.soft&&(L=0)):(re=0,_=!o.foes.some(ie=>ie.big&&!ie.car&&Ue(ie)))}}),Ei=w=>Ee((w-.15)/.4),Yn={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1};Ae();let Xn=w=>{let ie=o.foes.filter(ge=>!ge.big&&ge.state!=="gone"&&ge.state!=="fall").length;if(o.mode==="fly"&&!o.closing&&!ie&&!(o.duel>0)&&L<Math.min($()?3:9,ce().waves-($()?1:0))&&!(y&&o.left<=y)&&(F-=w)<0&&o.left>1){let ge=L++%2?"bf":"fw";for(let nt=0;nt<ce().pair;nt++){let Lt=Y(ge,nt);xe.strip?.(Lt,nt),o.foes.push(Lt)}F=$()?26:12,Ne.say(xe===xt?"i_up":"bandits",!0),n.shout(xe===xt?"\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DE\u05E8\u05D9\u05D0\u05D9\u05DD \u05DE\u05D4\u05D0\u05D9!":"\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DC\u05E4\u05E0\u05D9\u05DD!",1.8,"#ff9a7a")}};return{get T(){return xe},train:We,works:at,ships:Ie,island:xt,Fd:$t,L:ce,G:o,me:c,start:ee,menu:Ae,lead:k,H:jt,SIDE:Si,BRIDGE:ji,get shots(){return g},kill:De,hurt:je,ouch:ft,finish:vt,spin(w){return o.mode!=="fly"||o.falling||o.spin>-1.2?!1:(o.spin=.95,o.spinWay=w,!0)},update(w,ie){o.t+=w,t.begin();for(let Te=q.length-1;Te>=0;Te--)if((q[Te][0]-=w)<=0){let ne=q.splice(Te,1)[0][1];ne()}di.count();let ge=o.mode==="fly"&&!o.falling;ge||(ie={...Yn}),o.mode==="menu"&&(k.addScaledVector(jt,0),(c.p.distanceTo(ji)<5e3||c.p.z>2e3)&&c.p.copy(k).addScaledVector(jt,-1500),ie.x=Math.sin(o.t*.16)*.12),Me(w,ie),o.calm-=w,o.shake=Math.max(0,o.shake-w*2.4),o.bite=Math.max(0,(o.bite||0)-w*7),o.kick=Math.max(0,(o.kick||0)-w*16),o.rough=0;for(let Te of o.foes)if(Te.state==="fly"||Te.state==="tease"){s.copy(Te.p).sub(c.p);let ne=s.length(),lt=s.dot(N(c.q,r))/ne,$e=Te.big?210:100;ne<$e&&lt>.93&&(o.rough=Math.max(o.rough,(1-ne/$e)*(Te.big?1:.6)))}if(o.hurt=Math.max(0,o.hurt-w*1.6),o.flash=Math.max(0,o.flash-w*7),o.dark=Math.max(0,o.dark-w*.9),o.falling&&(o.falling+=w,o.dark=Ee((o.falling-1.7)/.8),o.falling>2.7&&ze()),o.free&&o.mode!=="menu")ue(w,ge);else if($()&&o.mode!=="menu")Hs(xe.dir(s)),xe.update(w,ge),k.copy(xe.head.p),Xn(w);else if(o.mode==="fly"||o.mode==="end"){if(o.duel>0||k.addScaledVector(jt,ce().slow*w),!o.closing&&o.mode==="fly"){if(o.togo=Math.max(0,Bs-k.distanceTo(s.copy(ji).addScaledVector(jt,-Bs).setY(lu))),o.togo<Bs/2&&!U&&(U=!0,Ne.say("half",!0),n.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D2\u05E9\u05E8",1.8)),o.togo<3600&&!T&&(T=!0,Ne.say("near",!0),n.shout("\u05D4\u05DD \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D2\u05E9\u05E8!",2.2,"#ff9a7a")),T&&Math.random()<w*3&&o.togo<3600&&t.flak(s.copy(k).addScaledVector(jt,te(60,300)).addScaledVector(Si,te(-200,200)).addScaledVector(dn,te(-90,60)).clone()),y&&!o.falling&&!o.foes.some(Te=>Te.big&&Te.state==="fly")&&!kn(w)&&(b-=w)<0){let Te=s.copy(c.p).sub(k).dot(jt);k.addScaledVector(jt,Math.max(0,Te+1050)),o.foes=o.foes.filter(ne=>!ne.big||ne.state==="fall");for(let ne=0;ne<y;ne++){let lt=C(ne);o.foes.push(lt),Xe(lt,.01)}y=0,n.shout("\u05E2\u05D5\u05D3 \u05DE\u05D1\u05E0\u05D4 \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA!",2.4,"#ffd45e"),Ne.say("bandits",!0)}o.left>0&&o.togo<300?rt():o.left<=0&&vt(!0)}Xn(w)}if(o.mode!=="menu"&&le(w),ge&&!o.closing){for(let Te of o.foes)if(Te.big&&!Te.car&&Te.state==="fly"){s.copy(c.p).sub(Te.p).applyQuaternion(Te.qi);let ne=Math.abs(s.z),lt=Math.hypot(Math.max(0,Math.abs(s.x)-18),s.y);Te.passT=(Te.passT||0)-w,ne<13&&lt<20&&c.v>ce().slow+22&&Te.passT<0&&(Te.passT=12,o.score+=300,o.slow=Math.max(o.slow||0,.45),o.shake=Math.max(o.shake,.35),Ne.pass(r.copy(Te.p).sub(c.p)),n.pulse(.8,180),n.shout("\u05DE\u05E2\u05D1\u05E8 \u05E6\u05DE\u05D5\u05D3! +300",1.2,"#7dffb0"))}}o.guns=0,o.rest=(o.rest??0)-w;for(let Te of o.foes)Te.burst&&o.guns++;for(let Te of o.foes)if(Te.flash=Math.max(0,Te.flash-w*5),Te.state!=="gone"&&(Te.car||(Te.state==="fall"?be(Te,w):Te.big?Xe(Te,w):we(Te,w)),ge&&Te.state!=="gone"&&Te.p.distanceToSquared(c.p)<(Te.site?(wt[Te.k].span+20)**2:900))){let ne=dt(Te,s.copy(c.p).clone(),r.copy(c.p).addScaledVector(c.vel,w).clone(),1.6);ne&&o.calm<0&&(ft(34/ce().hurt,Te.p,"ram"),o.mode==="fly"&&(o.calm=1.2),je(Te,ne[0],24,c.p),t.spark(s.copy(c.p).addScaledVector(N(c.q,r),5).clone(),c.vel,8),c.pit+=.5)}o.foes.length>14&&!o.free&&(o.foes=o.foes.filter(Te=>Te.state!=="gone"||Te.big)),o.mode==="fly"?W(w,ie):(o.firing=!1,o.lead=o.mark=null,Ne.guns(!1)),H-=w;for(let Te=g.length-1;Te>=0;Te--){let ne=g[Te];ne.t-=w,ne.o.copy(ne.p),ne.p.addScaledVector(ne.v,w);let lt=ne.t<0;if(ne.foe){s.copy(ne.p).sub(ne.o);let $e=s.length(),Ot=Ee(r.copy(c.p).sub(ne.o).dot(s)/($e*$e)),Et=r.copy(ne.o).addScaledVector(s,Ot).distanceTo(c.p);Et<2.3&&ge?(ft(ne.dmg*te(2.2,4),ne.o.clone().addScaledVector(ne.v,-1),ne.by),t.spark(s.copy(c.p).addScaledVector(N(c.q,r),3).add(j(te(-2,2),-.7,0).applyQuaternion(c.q)).clone(),c.vel,3),lt=!0):Et<9&&!ne.near&&(ne.near=!0,o.spin>0&&ge&&!o.free&&di.dodge(),Math.random()<.5&&Ne.whizz(r.sub(c.p)))}else for(let $e of o.foes){if($e.state==="gone")continue;let Ot=dt($e,ne.o,ne.p,$e.big?1.1:1.9);if(Ot&&ne.mate){t.spark(l.copy(ne.p).clone(),$e.v2||$e.vel||$e.v,1),(!$e.big||o.left>1||o.free)&&je($e,Ot[0],$e.big?.5:.9,ne.p),lt=!0;break}if(Ot){let Et=l.copy(ne.o).lerp(ne.p,Math.min(1,Ot[1])).clone();t.spark(Et,$e.v2||$e.vel||$e.v,2),o.bite=1,H<0&&(H=.075,Ne.bite(),Ne.hit(s.copy(Et).sub(c.p))),Math.random()<.16&&t.chunk(Et,$e.v2||$e.vel||$e.v,1,.5,12),o.hits++,o.score+=5,ne.k>1&&d<0&&(d=.13,t.boom(Et,($e.v2||$e.vel||$e.v).clone(),.24)),je($e,Ot[0],ne.k||1,Et),lt=!0;break}}if(lt){g.splice(Te,1);continue}if($()&&!ne.foe&&ne.p.y<i.h(ne.p.x,ne.p.z)){ne.p.y=i.h(ne.p.x,ne.p.z)+.5,ne.n%2?t.puff(ne.p,j(te(-2,2),te(5,11),te(-2,2)),.5,te(2.5,4.5),te(.5,.9),{c:Rt(ne.p)?[.75,.8,.84]:[.24,.19,.13],a:.6,drag:1.5}):t.glow(ne.p,1.6,[1,.7,.35],.7,.05),g.splice(Te,1);continue}(ne.foe||ne.n%2===0)&&t.tracer(ne.p,ne.v,ne.foe?.026:.022,ne.foe?[.55,1,.45]:ne.k>1?[1,.7,.26]:[1,.42,.1],ne.foe?1.1:ne.k>1?1.9:1)}for(let Te=x.length-1;Te>=0;Te--){let ne=x[Te];ne.t+=w;let lt=ne.v.length(),$e=ne.aim;$e&&$e.state!=="gone"&&$e.state!=="fall"&&(s.copy($e.p),$e.site&&(s.y+=wt[$e.k].mid[1]*.8),s.addScaledVector($e.v2||$e.v,$e.p.distanceTo(ne.p)/620).sub(ne.p).normalize(),ne.v.normalize().lerp(s,Qt(w,2.6)).normalize().multiplyScalar(lt)),ne.v.addScaledVector(r.copy(ne.v).normalize(),(lt<560?420:0)*w);let Ot=ne.p.clone();ne.p.addScaledVector(ne.v,w),t.lay(ne.tr,ne.p),t.puff(ne.p,s.copy(ne.v).multiplyScalar(.9),.6,1.1,.08,{kind:3,c:[1,.7,.35],a:.9});let Et=ne.t>3.2||ne.p.y<i.h(ne.p.x,ne.p.z);for(let pt of o.foes)if(pt.state!=="gone"&&dt(pt,Ot,ne.p,pt.car?1.2:5)){Et=!0;break}if(Et&&$()&&ne.p.y<i.h(ne.p.x,ne.p.z)+4&&(ne.p.y=i.h(ne.p.x,ne.p.z)+2,Rt(ne.p)?xe.foam(ne.p,1.6):(xe.R.hole(ne.p,7),Fe(ne.p,11,.8))),Et){t.boom(ne.p,s.copy(ne.v).multiplyScalar(.12).clone(),$()?1.9:1.25),Ne.boom(s.copy(ne.p).sub(c.p),$()?1.5:1.1),Qe(ne.p,$()?300:150);for(let pt of o.foes){if(pt.state==="gone"||pt.state==="fall")continue;if(pt.car){let nn=xe.dist(pt,ne.p);pt.ground?nn<14&&$t.hurt(pt,30*(1.15-nn/14)):nn<15&&xe.hurt(pt,52*(1.15-nn/15),ne.p);continue}let en=pt.p.distanceTo(ne.p)*(pt.big?.55:.75);if(en<26){let nn=s.copy(ne.p).sub(pt.p).applyQuaternion(pt.qi).x;pt.big?(je(pt,nn<0?"e0":"e1",30,ne.p),pt.state==="fly"&&je(pt,nn<0?"w0":"w1",26*(1.35-en/26),ne.p),pt.state==="fly"&&je(pt,"body",24,ne.p)):je(pt,"body",60,ne.p)}}t.drop(ne.tr),x.splice(Te,1)}}di.count(),di.update(w,ge),d-=w;for(let Te=m.length-1;Te>=0;Te--){let ne=m[Te];ne.t-=w,ne.v.y-=9.8*w,ne.v.multiplyScalar(Math.exp(-w*.35)),ne.p.addScaledVector(ne.v,w),ne.q.premultiply(u.setFromAxisAngle(ne.a,ne.w*w)),Math.random()<w*20&&R(ne.p,ne.v,1.2,.1),ne.t<0&&m.splice(Te,1)}for(let Te=S.length-1;Te>=0;Te--){let ne=S[Te];ne.t-=w,ne.n-=w,ne.n<0&&(ne.n=.75,t.puff(ne.p,j(6,17,3),16*ne.k,75*ne.k,15,{a:.6,drag:.03,c:[.05,.048,.046],hot:.6})),ne.t<0&&S.splice(Te,1)}let nt=o.mode==="fly"&&!o.falling&&c.pull>3.1;nt&&!o.tips&&(o.tips=[0,1].map(()=>t.trail({w0:.1,w1:1.1,life:1.5,a:.55,c:[.8,.82,.85],gap:6}))),o.tips&&(o.tips.forEach((Te,ne)=>{nt?t.lay(Te,s.set((ne?1:-1)*5.3,-.8,.3).applyQuaternion(c.q).add(c.p),Ee((c.pull-3.1)*.8)):t.drop(Te)}),nt||(o.tips=null));let Lt=1-o.hull/Pe().hull;o.mode==="fly"&&Lt>.62&&(G||(G=t.trail({w0:1,w1:8,life:5,a:.5})),t.lay(G,s.set(0,-.5,4).applyQuaternion(c.q).add(c.p)),Math.random()<w*22&&t.puff(s.set(te(-.4,.4),-.75,-3).applyQuaternion(c.q).add(c.p),r.copy(c.vel).multiplyScalar(.86),.5,1.8,.4,{a:.3*Lt,drag:0})),o.mode==="fly"&&(o.hull=Math.min(Pe().hull,o.hull+(o.hurt<=0?w*1.1:0)))},mate:He,fun:di,draw(){for(let w of o.foes)w.big&&!w.car&&w.state==="fly"&&w.v2&&wt[w.k].eng.forEach((ie,ge)=>{!w.burn[ge]&&!w.trails[ge]&&t.vapour(a.set(ie[0],ie[1],ie[2]+8).applyQuaternion(w.q).add(w.p),jt)});o.mode!=="menu"&&e.put(He.k,He.p,He.q,c.p,{}),$()&&o.mode!=="menu"&&($t.begin(),xe.draw(c.p),o.free&&$t.draw(c.p,xe.stock),xe.last(),$t.last());for(let w of o.foes)w.state!=="gone"&&!w.car&&e.put(w.k,w.p,w.q,c.p,w);for(let w of m)e.put(w.k,w.p,w.q,c.p,{only:w.only,soot:.7})}}}async function Od(i){let e=_i("glove"),t=await qn("glove.webp"),n=e.attributes.position,s=e.attributes.normal,r=n.count,a=.0082,l=[],u=h=>{let p=new Float32Array(r*3),c=j(),o=-3.4,_=8.1,f=3.15;for(let E=0;E<r;E++){let v=n.getX(E),d=n.getY(E),y=n.getZ(E),b=Ee((v-3.1)/1.3)*Ee((d+13)/3)*(d<1.4?1:0)*(d>-13?1:0);if(v>3.6+Math.max(0,(d+4)*.12)&&d<1.5&&d>-12.5&&h>0){let x=1.25*h*Ee((v-3.2)/1.6),M=v-3.2,m=y-_+.5,S=Math.cos(x),I=Math.sin(x);v=3.2+M*S-m*I*.4,y=_-.5+M*I+m*S,d=ut(d,d*.55-5.4,h*Ee((v-2.6)/1.4))}else if(d>o){let x=(d-o)*h,M=Math.min(3.3,x/f),m=_+f-y,S=o+Math.sin(M)*m,I=_+f-Math.cos(M)*m;d=h<.02?d:S,y=h<.02?y:I}p[E*3]=v,p[E*3+1]=d-o,p[E*3+2]=y-_-f}return p};for(let h of[!1,!0]){let p=new Yt,c=b=>{if(h)for(let g=0;g<b.length;g+=3)b[g]*=-1;return b},o=c(u(1)),_=c(u(.12));p.setAttribute("position",new an(o,3)),p.setAttribute("open",new an(_,3)),p.setAttribute("uv",e.attributes.uv);let f=e.index.array.slice();if(h)for(let b=0;b<f.length;b+=3)[f[b],f[b+1]]=[f[b+1],f[b]];p.setIndex(new an(f,1));{let b=new Map,g=[],x=new Int32Array(r);for(let A=0;A<r;A++){let D=[n.getX(A),n.getY(A),n.getZ(A)].map(F=>Math.round(F*200)).join(),L=b.get(D);L===void 0&&(b.set(D,L=g.length),g.push(j())),x[A]=L}let M=j(),m=j(),S=j();for(let A=0;A<f.length;A+=3){M.fromArray(o,f[A]*3),m.fromArray(o,f[A+1]*3).sub(M),S.fromArray(o,f[A+2]*3).sub(M),m.cross(S);for(let D=0;D<3;D++)g[x[f[A+D]]].add(m)}let I=new Float32Array(r*3);for(let A=0;A<r;A++)g[x[A]].clone().normalize().toArray(I,A*3);p.setAttribute("normal",new an(I,3))}let E={uH:{value:new Tt},uOp:{value:0},uA:{value:t},uM:{value:new Tt},u0:{value:j()},u1:{value:j()},u2:{value:j()}},v=new ht(p,Ft("varying vec3 vN; varying vec2 vU;",`vec3 p=mix(position,open,uOp)*${a}; vec4 w=uH*vec4(p,1.); vP=(uM*w).xyz; vN=mat3(uM)*mat3(uH)*normal; vU=uv;`,"vec3 t=texture2D(uA,vU).rgb; float l=dot(t,vec3(.3,.5,.2)), w=ns(vec3(vU*23.,1.)); t=mix(vec3(.10,.048,.02),vec3(.27,.145,.065),smoothstep(.0,.55,l+w*.16)); c=lit(vP,normalize(vN),t,.52,vec3(.04),.75,.8);",{vdef:"attribute vec3 open; uniform mat4 uH,uM; uniform float uOp;",def:"uniform sampler2D uA;",u:E}));v.frustumCulled=!1,i.add(v);let d=new As(1,1,1,18,34,!0),y=new ht(d,Ft("varying vec3 vN,vO;","float t=position.y+.5, a=atan(position.x,position.z); vec3 A=mix(u0,u1,t), B=mix(u1,u2,t); vec3 q=mix(A,B,t), T=normalize(mix(u1-u0,u2-u1,t)), X=normalize(cross(T,vec3(.01,1.,.02))), Y=cross(X,T); float r=mix(.043,.072,smoothstep(0.,.45,t)); r=mix(r,.086,smoothstep(.6,1.,t)); r*=1.+.055*sin(t*52.+sin(a*2.)*1.6)*(1.-t*.4)+.03*sin(t*31.-a*3.); r=mix(.05,r,smoothstep(0.,.045,t)); vec3 d=X*sin(a)+Y*cos(a); vP=(uM*vec4(q+d*r,1.)).xyz; vN=mat3(uM)*normalize(d-T*.16*cos(t*52.+sin(a*2.)*1.6)); vO=vec3(a,t,0.);","float w=ns(vec3(vO.x*3.,vO.y*26.,1.)), g=ns(vec3(vO.x*30.,vO.y*200.,4.)); vec3 ab=mix(vec3(.075,.036,.018),vec3(.20,.105,.048),w*.7+g*.3); if(vO.y<.13) ab=vec3(.05,.03,.018)*(.6+.8*step(.5,fract(vO.x*14.))); c=lit(vP,normalize(vN),ab,.5,vec3(.04),.7,.75);",{vdef:"uniform vec3 u0,u1,u2; uniform mat4 uM;",u:E,side:Wt}));y.frustumCulled=!1,i.add(y),l.push({left:h,hand:v,sleeve:y,u:E})}return l}var ii=(i,e)=>i.font=`${e}px Secular, sans-serif`;function kd(i){let e=[],t=new yn(2,2);for(let s=0;s<16;s++){let r=new ht(t,new _n({transparent:!0,depthTest:!1,depthWrite:!1,blending:Sn,uniforms:{v:{value:1},k:{value:0},col:{value:new Bt},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k,a,v; uniform vec3 col; varying vec2 u; float L(float d,float w){ float e=fwidth(d); return smoothstep(w+e,w-e,abs(d)); }
    void main(){ float r=length(u), x=0.; if(k<.5) x=max(L(r-.72,.055),smoothstep(.13,.09,r)); else if(k<1.5){ vec2 q=abs(u); float b=max(q.x,q.y); x=L(b-.86,.035)*step(.52,min(q.x,q.y)); } else if(k<2.5){ vec2 q=vec2(abs(u.x),u.y); float d=max(dot(q-vec2(0.,.8),normalize(vec2(1.,.62))),-(q.y+.55)-0.); float d2=dot(q-vec2(0.,.05),normalize(vec2(1.,.62))); x=smoothstep(.03,-.03,d)*smoothstep(-.03,.03,d2); } else if(k<3.5) x=smoothstep(.5,.4,abs(u.x)+abs(u.y)); else if(k<4.5) x=L(r-.6,.045); else if(k<5.5){ float an=atan(u.x,u.y)/6.2832+.5; x=max(L(r-.9,.05)*step(an,v),L(r-.9,.05)*.22); } else if(k<6.5){ vec2 q=abs(u); x=L(q.x-q.y,.075)*step(.45,q.x)*step(q.x,.95); } else if(k>7.5){ x=max(L(r-.82,.07),max(L(u.x,.045),L(u.y,.045))*step(.32,r)*step(r,.82)); x=max(x,smoothstep(.15,.10,r)); } else x=smoothstep(.09,.0,abs(r-.86))*smoothstep(.45,.15,abs(atan(u.x,u.y))); float s=x; if(s*a<.01) discard; gl_FragColor=vec4(col,s*a); }`}));r.renderOrder=20,r.frustumCulled=!1,r.visible=!1,i.add(r),e.push(r)}let n=0;return{begin(){n=0},put(s,r,a,l,u,h=1,p=0,c=40,o=1){if(n>=e.length)return;let _=e[n++];_.visible=!0,_.position.copy(r).multiplyScalar(c),_.scale.setScalar(a*c),_.quaternion.copy(u),p&&_.rotateZ(p),_.material.uniforms.k.value=s,_.material.uniforms.col.value.set(l),_.material.uniforms.a.value=h,_.material.uniforms.v.value=o},end(){for(let s=n;s<e.length;s++)e[s].visible=!1}}}var Hi=1600,Vs=1e3,Gs=[2.72,1.7];function Bd(){let i=xr(Gs[0],Gs[1],Hi),e=[];i.renderOrder=30;let t="menu",n="#26241c",s="#a8260f",r="rgba(38,36,28,.62)",a=(f,E,v,d,y,b=n,g="center")=>{ii(f,y),f.textAlign=g,f.fillStyle=b,f.fillText(E,v,d)},l=Object.assign(document.createElement("canvas"),{width:Hi,height:Vs});{let f=l.getContext("2d");f.fillStyle="#3b2c1d",f.beginPath(),f.roundRect(4,4,Hi-8,Vs-8,34),f.fill(),f.strokeStyle="#1f160d",f.lineWidth=8,f.stroke(),f.save(),f.shadowColor="rgba(0,0,0,.55)",f.shadowBlur=22,f.shadowOffsetY=6;let E=f.createLinearGradient(0,0,Hi,Vs);E.addColorStop(0,"#e6dabb"),E.addColorStop(.6,"#dccfab"),E.addColorStop(1,"#cdbd93"),f.fillStyle=E,f.fillRect(34,34,Hi-68,Vs-68),f.restore();for(let d=0;d<5200;d++)f.fillStyle=`rgba(${d%2?"90,70,35":"255,250,230"},${Math.random()*.11})`,f.fillRect(34+Math.random()*(Hi-70),34+Math.random()*(Vs-70),1+Math.random()*3,1+Math.random()*3);f.strokeStyle="rgba(90,65,30,.13)",f.lineWidth=3;for(let d of[Hi/3,Hi*2/3])f.beginPath(),f.moveTo(d,34),f.lineTo(d+3,Vs-34),f.stroke();let v=f.createLinearGradient(0,0,0,62);v.addColorStop(0,"#c9c6bb"),v.addColorStop(1,"#6f6c62"),f.fillStyle=v,f.beginPath(),f.roundRect(Hi/2-150,0,300,46,12),f.fill()}let u=(f,E,v,d,y,b,g,x)=>{e.push([E,v,d,y,b]),f.fillStyle=x?"rgba(255,252,238,.85)":g?"rgba(255,250,232,.6)":"rgba(255,250,232,.26)",f.fillRect(v,d,y,b),f.strokeStyle=x?n:"rgba(38,36,28,.45)",f.lineWidth=x?6:3,f.strokeRect(v,d,y,b),g&&(f.strokeStyle=s,f.lineWidth=8,f.lineJoin="round",f.beginPath(),f.moveTo(v-7,d-4),f.lineTo(v+y+5,d-7),f.lineTo(v+y+7,d+b+5),f.lineTo(v-5,d+b+7),f.lineTo(v-8,d-12),f.stroke(),b>200&&(f.lineWidth=11,f.lineCap="round",f.beginPath(),f.moveTo(v+22,d+36),f.lineTo(v+38,d+54),f.lineTo(v+70,d+14),f.stroke()))},h=(f,E,v,d,y,b,g,x,M)=>{e.push([E,v,d,y,b]),f.save(),f.shadowColor="rgba(0,0,0,.4)",f.shadowBlur=M?20:8,f.shadowOffsetY=5,f.fillStyle=M?"#c93217":s,f.beginPath(),f.roundRect(v,d,y,b,14),f.fill(),f.restore(),f.strokeStyle="rgba(255,240,205,.6)",f.lineWidth=4,f.beginPath(),f.roundRect(v+9,d+9,y-18,b-18,8),f.stroke(),a(f,g,v+y/2,d+b/2+4,x,"#fff4da")},p=(f,E,v,d)=>{f.save(),f.translate(E,v),f.transform(1,-.05,-.2,1,0,0),f.direction="ltr",f.lineJoin="round",ii(f,d),f.textAlign="right",f.strokeStyle=n,f.lineWidth=d*.17,f.strokeText("Mustang",0,0),f.fillStyle="#f0b429",f.fillText("Mustang",0,0),f.restore(),f.direction="rtl"},c=(f,E,v,d,y,b)=>{f.save(),f.translate(v,d),f.rotate(-.16),f.globalAlpha=.82,ii(f,y);let g=f.measureText(E).width+y*.9;f.strokeStyle=b,f.lineWidth=y*.09,f.strokeRect(-g/2,-y*.78,g,y*1.5),a(f,E,0,y*.05,y,b),f.restore()},o=(f,E,v,d,y)=>{f.beginPath();for(let b=0;b<10;b++){let g=b*Math.PI/5-Math.PI/2,x=b%2?d*.44:d;f.lineTo(E+Math.cos(g)*x,v+Math.sin(g)*x)}f.closePath(),f.fillStyle=y?"#e0a01e":"rgba(38,36,28,.10)",f.fill(),f.strokeStyle=y?n:"rgba(38,36,28,.35)",f.lineWidth=d*.1,f.stroke()},_=(f,E)=>+(localStorage.getItem("air-star-"+f+E)||0);return i.paint=(f,E,v)=>i.draw([t=v.mode,f.kind,f.level,E,v.flip,v.how,f.score,f.mission,v.wait,f.mission===9&&f.kills,f.mission===5&&f.fun].join(),(d,y,b)=>{e.length=0;let g=f.mission>1,x=f.mission===9;if(d.drawImage(l,0,0),t==="menu"){p(d,y-84,132,104),[["1","\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",910,146],["2","\u05D4\u05E8\u05DB\u05D1\u05EA",794,106],["3","\u05D4\u05DE\u05E4\u05E2\u05DC",678,106],["4","\u05D4\u05E6\u05D9",592,76],["5","\u05D4\u05D0\u05D9",506,76],["9","\u05D7\u05D5\u05E4\u05E9\u05D9",390,106]].forEach(([M,m,S,I])=>{u(d,"mission:"+M,S,66,I,78,f.mission===+M,E==="mission:"+M),a(d,m,S+I/2,107,32)});{let M={1:i.map,2:i.map2,3:i.map3,4:i.map4,5:i.map5,9:i.map2}[f.mission],m=f.mission===3,S=f.mission===4,I=f.mission===5;d.save(),d.translate(330,m||S||I||x?432:420),d.scale(.92,.92),d.rotate(-.028),d.shadowColor="rgba(0,0,0,.45)",d.shadowBlur=16,d.shadowOffsetY=6,d.fillStyle="#f7f2e2",d.fillRect(-258,-300,516,600),d.shadowColor="transparent";let A=484;if(M){d.drawImage(M.c,-A/2,-284,A,A);let D=q=>[q[0]/M.N*A-A/2,q[1]/M.N*A-284],L=(q,U,T)=>{ii(d,34);let H=d.measureText(q).width;d.fillStyle="rgba(247,242,226,.88)",d.fillRect(U-H/2-10,T-24,H+20,46),a(d,q,U,T+2,34,s)},F=D(M.a),k=D(M.b);m?L("\u05D4\u05DE\u05E4\u05E2\u05DC",k[0],k[1]+92):I?L("\u05D4\u05D0\u05D9",k[0],k[1]+160):S?(L("\u05D4\u05E6\u05D9",F[0],F[1]+62),L("\u05D7\u05D5\u05E3 \u05D4\u05E0\u05D7\u05D9\u05EA\u05D4",k[0],k[1]-34)):x?(L("\u05D2\u05F3\u05D9\u05E4\u05D9\u05DD \u05D5\u05D8\u05E0\u05E7\u05D9\u05DD",F[0]+130,F[1]+58),L("\u05E8\u05DB\u05D1\u05EA",k[0]-60,k[1]-40)):g?(L("\u05D4\u05E8\u05DB\u05D1\u05EA",F[0]+30,F[1]+52),L("\u05D4\u05EA\u05D7\u05E0\u05D4",k[0]-6,k[1]-62)):(L("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",F[0]+150,F[1]+6),L("\u05D4\u05D2\u05E9\u05E8",k[0]+6,k[1]+62))}a(d,m?"\u05DE\u05E4\u05E2\u05DC \u05D4\u05D8\u05E0\u05E7\u05D9\u05DD, 1944":S?"\u05D4\u05E6\u05D9 \u05D4\u05D2\u05E8\u05DE\u05E0\u05D9, 1944":I?"\u05D4\u05D0\u05D9 \u05D4\u05DE\u05D1\u05D5\u05E6\u05E8, 1944":x?"\u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1, 1944":g?"\u05D4\u05DE\u05E1\u05D9\u05DC\u05D4 \u05DC\u05E0\u05D5\u05D9\u05D1\u05D5\u05E8\u05D2, 1944":"\u05D4\u05D3\u05E0\u05D5\u05D1\u05D4, 1944",0,250,36,n),d.restore()}["p51","spit","f6f"].forEach((M,m)=>{let S=wt[M],I=292,A=y-70-(m+1)*I-m*22,D=200,L=f.kind===M;u(d,"kind:"+M,A,D,I,350,L,E==="kind:"+M),i.pics&&d.drawImage(i.pics[M],A+4,D+6,I-8,(I-8)*380/640),a(d,S.name,A+I/2,D+196,38),[["\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",S.max/190],["\u05D6\u05E8\u05D9\u05D6\u05D5\u05EA",(S.roll/2.25+S.turn/1.12)/2],["\u05D7\u05D5\u05D6\u05E7",S.hull/150]].forEach(([F,k],q)=>{let U=D+240+q*36;a(d,F,A+I-22,U,28,n,"right");for(let T=0;T<5;T++)d.beginPath(),d.arc(A+I-140-T*27,U-1,9,0,7),d.fillStyle=T<Math.round(k*5)?n:"rgba(38,36,28,.18)",d.fill()})}),x?(d.fillStyle="rgba(61,106,44,.13)",d.fillRect(y-70-920,592,920,92),a(d,"\u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA. \u05DC\u05E8\u05D3\u05D5\u05E3, \u05DC\u05D9\u05E8\u05D5\u05EA \u05D5\u05DC\u05D9\u05D4\u05E0\u05D5\u05EA",y-530,640,42,"#2f5520")):f.mission===5?[...Tr.map((M,m)=>[m,M.name,Ld[m]+" \u05DE\u05D8\u05E8\u05D5\u05EA"]),["f","\u05DB\u05D9\u05E3","\u05DC\u05D0 \u05E0\u05E4\u05D2\u05E2\u05D9\u05DD"]].forEach(([M,m,S],I)=>{let D=y-70-(I+1)*213-I*22.6,L=592,F=M==="f";if(u(d,"level:"+M,D,L,213,92,F?!!f.fun:!f.fun&&f.level===M,E==="level:"+M),a(d,m,D+213-20,L+33,40,F?"#2f5520":n,"right"),a(d,S,D+14,L+72,25,r,"left"),!F)for(let k=0;k<3;k++)o(d,D+213-28-k*27,L+72,11,k<_(5,M))}):Tr.forEach((M,m)=>{let I=y-70-(m+1)*292-m*22,A=592;u(d,"level:"+m,I,A,292,92,f.level===m,E==="level:"+m),a(d,M.name,I+292-24,A+36,42,n,"right");for(let D=0;D<3;D++)o(d,I+292-38-D*32,A+73,13,D<_(f.mission,m));a(d,f.mission===3?`${19+[4,5,7][m]} \u05DE\u05D8\u05E8\u05D5\u05EA`:f.mission===4?`${M.ships} \u05D0\u05D5\u05E0\u05D9\u05D5\u05EA`:g?`${M.cars.length} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA`:`${M.n+M.more} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD`,I+24,A+48,32,r,"left")}),h(d,"go",y-70-920,726,920,122,g&&v.wait?{2:"\u05D4\u05E8\u05DB\u05D1\u05EA \u05D1\u05D3\u05E8\u05DA\u2026",3:"\u05D4\u05DE\u05E4\u05E2\u05DC \u05D1\u05D3\u05E8\u05DA\u2026",4:"\u05D4\u05E6\u05D9 \u05D1\u05D3\u05E8\u05DA\u2026",5:"\u05D4\u05D0\u05D9 \u05D1\u05D3\u05E8\u05DA\u2026",9:"\u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1 \u05D1\u05D3\u05E8\u05DA\u2026"}[f.mission]:"\u05DC\u05D4\u05DE\u05E8\u05D9\u05D0",78,E==="go"),u(d,"flip",90,726,480,122,!1,E==="flip"),a(d,v.dev==="vr"?"\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D0\u05D2\u05D5\u05D3\u05DC \u05D0\u05DC\u05D9\u05DA:":"\u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D0\u05DC\u05D9\u05DA:",330,768,32,r),a(d,v.flip?"\u05D4\u05D0\u05E3 \u05D9\u05D5\u05E8\u05D3":"\u05D4\u05D0\u05E3 \u05E2\u05D5\u05DC\u05D4",330,814,40),a(d,v.how,y/2,912,34,n)}else{let M=t==="end";if(p(d,y-80,120,84),a(d,M?"\u05D3\u05D5\u05D7 \u05DE\u05E9\u05D9\u05DE\u05D4":"\u05D4\u05E4\u05E1\u05E7\u05D4",y/2-40,130,88,n),M?(a(d,f.mission===5?f.won?"\u05D4\u05D0\u05D9 \u05E0\u05E7\u05D9, \u05DC\u05D0 \u05E0\u05E9\u05D0\u05E8 \u05D0\u05E3 \u05D0\u05D5\u05D9\u05D1":f.why||`${f.left} \u05DE\u05D8\u05E8\u05D5\u05EA \u05E0\u05E9\u05D0\u05E8\u05D5`:f.mission===3?f.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E2\u05DC \u05D4\u05D5\u05E9\u05DE\u05D3":f.why||`${f.left} \u05DE\u05D8\u05E8\u05D5\u05EA \u05E0\u05E9\u05D0\u05E8\u05D5`:f.mission===4?f.won?"\u05DB\u05DC \u05D4\u05E6\u05D9 \u05D4\u05D5\u05D8\u05D1\u05E2, \u05D4\u05D7\u05D5\u05E3 \u05E0\u05D9\u05E6\u05DC":f.why||`${f.left} \u05D0\u05D5\u05E0\u05D9\u05D5\u05EA \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D7\u05D5\u05E3`:g?f.won?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4":f.why||`${f.left} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05EA\u05D7\u05E0\u05D4`:f.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5, \u05D4\u05D2\u05E9\u05E8 \u05E0\u05D9\u05E6\u05DC":f.why||`${f.left} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8`,y/2-40,214,44,r),[[f.mission===3||f.mission===5?"\u05DE\u05D8\u05E8\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DE\u05D3\u05D5":f.mission===4?"\u05D0\u05D5\u05E0\u05D9\u05D5\u05EA \u05E9\u05D4\u05D5\u05D8\u05D1\u05E2\u05D5":g?"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DE\u05D3\u05D5":"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",`${f.all-f.left} \u05DE\u05EA\u05D5\u05DA ${f.all}`],["\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",f.kills-(f.all-f.left)-(f.tanks||0)],["\u05E4\u05D2\u05D9\u05E2\u05D5\u05EA",f.shots?Math.round(f.hits/f.shots*100)+"%":"0%"],["\u05E0\u05D9\u05E7\u05D5\u05D3",f.score.toLocaleString("en")],["\u05E9\u05D9\u05D0",f.record?"\u05E9\u05D9\u05D0 \u05D7\u05D3\u05E9!":(f.best||0).toLocaleString("en")]].forEach(([m,S],I)=>{let A=312+I*82;a(d,m,y-190,A,46,n,"right"),a(d,String(S),640,A,50,I===4&&f.record?s:n,"left"),d.strokeStyle="rgba(38,36,28,.3)",d.lineWidth=2,d.beginPath(),d.moveTo(630,A+38),d.lineTo(y-180,A+38),d.stroke()}),["\u05E0\u05D9\u05E6\u05D7\u05D5\u05DF","\u05D1\u05DC\u05D9 \u05DC\u05D4\u05EA\u05E8\u05E1\u05E7","\u05E8\u05E6\u05E3 \u05E9\u05DC 3"].forEach((m,S)=>{let I=520-S*160;o(d,I,600,54,f.stars?.[S]),a(d,m,I,684,30,f.stars?.[S]?n:r)}),c(d,f.won?"\u05D4\u05D5\u05E9\u05DC\u05DE\u05D4":"\u05E0\u05DB\u05E9\u05DC\u05D4",360,420,96,f.won?"#3d6a2c":s)):[...v.help].forEach((m,S)=>{ii(d,44);let I=d.measureText(m).width;a(d,m,y/2,290+S*84,Math.min(44,44*(y-200)/I))}),M&&f.won){h(d,"next",y/2+180,760,480,130,f.mission<5?"\u05DC\u05DE\u05E9\u05D9\u05DE\u05D4 \u05D4\u05D1\u05D0\u05D4":"\u05DC\u05D8\u05D9\u05E1\u05D4 \u05D7\u05D5\u05E4\u05E9\u05D9\u05EA",58,E==="next"),u(d,"go",y/2-230,760,380,130,!1,E==="go"),a(d,"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD",y/2-40,828,52),u(d,"menu",y/2-660,760,400,130,!1,E==="menu"),a(d,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",y/2-460,828,52);return}h(d,M?"go":"on",y/2+20,760,640,130,M?"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD":"\u05DC\u05D4\u05DE\u05E9\u05D9\u05DA",68,E===(M?"go":"on")),u(d,"menu",y/2-660,760,640,130,!1,E==="menu"),a(d,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",y/2-340,828,56)}}),i.at=(f,E)=>{let v=(f/Gs[0]+.5)*Hi,d=(.5-E/Gs[1])*Vs;return e.find(([,y,b,g,x])=>v>y&&v<y+g&&d>b&&d<b+x)?.[0]||""},i.hot=e,i.next=(f,E,v)=>{let d=e.find(M=>M[0]===f);if(!d)return e.find(M=>M[0]==="go"||M[0]==="on")?.[0]||"";let y=d[1]+d[3]/2,b=d[2]+d[4]/2,g=f,x=1e9;for(let M of e){if(M===d)continue;let m=M[1]+M[3]/2-y,S=M[2]+M[4]/2-b,I=m*E+S*v,A=Math.abs(m*v)+Math.abs(S*E);if(I<40)continue;let D=I+A*1.6;D<x&&(x=D,g=M[0])}return g},i}var cu=i=>282*i+418*i*i*i,Bv=i=>{let e=Ee(i/700,-1,1);for(let t=0;t<7;t++)e-=(cu(e)-i)/(282+1254*e*e);return e},Er=(i,e,t)=>{let n=Ee((t-i)/(e-i));return n*n*(3-2*n)},zd=i=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${i},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`;async function Hd(i,e){let t=cn||un,n=await(await fs("rail.bin")).arrayBuffer(),s=new DataView(n).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s))),a=4+s,l=ue=>{let Ae=new Int16Array(n,a,ue);return a+=ue*2,Ae},u=ue=>{let Ae=new Uint8Array(n,a,ue);return a+=ue,Ae},{X0:h,X1:p,PIECES:c}=r,o=Float32Array.from(l(r.line),ue=>ue/4),_=Float32Array.from(l(r.route*2),ue=>ue/5),f=l(r.houses*6),E=l(r.trees*2),v=u(r.trees),d=u(r.trees*3),y=(p-h)/c,b=await Promise.all(Array.from({length:c},(ue,Ae)=>qn(`rail_${Ae}.webp`,{aniso:t?4:12,size:un?[1024,512]:0}))),g=new Rn;g.visible=!1,i.add(g);let x=(ue,Ae,ke)=>(ue.frustumCulled=!1,ue.renderOrder=Ae,ue.box=ke,g.add(ue),ue),M=e.h,m=r.line,S=ue=>{let Ae=Ee((ue-h)/(p-h)*(m-1),0,m-1.001),ke=Math.floor(Ae);return ut(o[ke],o[ke+1],Ae-ke)},I=Float32Array.from({length:m},(ue,Ae)=>M(h+Ae/(m-1)*(p-h),o[Ae])),A=I.map((ue,Ae)=>{let ke=0,De=0;for(let qe=-18;qe<=18;qe++){let Qe=Math.exp(-qe*qe/120);ke+=I[Ee(Ae+qe,0,m-1)]*Qe,De+=Qe}return ke/De}),D=ue=>{let Ae=Ee((ue-h)/(p-h)*(m-1),0,m-1.001),ke=Math.floor(Ae);return ut(A[ke],A[ke+1],Ae-ke)},L=(ue,Ae)=>{let ke=M(ue,Ae);if(ue<h||ue>p)return ke;let De=Math.abs(Ae-S(ue));return De>160?ke:ut(ke,D(ue),Er(160,14,De)*Er(h,h+200,ue)*Er(p,p-200,ue))},F=t?34:68,k=t?26:44;b.forEach((ue,Ae)=>{let ke=[],De=[],qe=[];for(let je=0;je<=k;je++)for(let K=0;K<=F;K++){let dt=h+(Ae+K/F)*y,ft=je/k*2-1,yt=S(dt)+cu(ft);ke.push(dt,L(dt,yt),yt),De.push(K/F,je/k)}for(let je=0;je<k;je++)for(let K=0;K<F;K++){let dt=je*(F+1)+K;qe.push(dt,dt+F+1,dt+1,dt+1,dt+F+1,dt+F+2)}let Qe=new Yt;Qe.setAttribute("position",new St(ke,3)),Qe.setAttribute("uv",new St(De,2)),Qe.setIndex(qe),x(new ht(Qe,Ft("varying vec2 vU;","vP=position-uO; vU=uv;",e.skin+(t?" c*=1.+(1.-smoothstep(60.,420.,d))*(ns(vec3(w.xz*2.3,5.))-.5)*.6;":"").concat(t?"":" { float q=1.-smoothstep(60.,420.,d); if(q>0.) c*=1.+q*((ns(vec3(w.xz*2.3,5.))-.5)*.5+(ns(vec3(w.xz*.9,2.))-.5)*.3); }")+` al=smoothstep(1.,.88,abs(vU.y*2.-1.))*smoothstep(${h}.,${h+160}.,w.x)*smoothstep(${p}.,${p-160}.,w.x);`,{blend:Sn,write:!0,def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:ue},uS:{value:e.shade},uW:{value:0}},vend:zd("1.012")})),-5,[j(h+(Ae+.5)*y,20,S(h+(Ae+.5)*y)),1e3])});let q=(r.route-1)*10,U=(ue,Ae)=>{let ke=Ee(ue/10,0,r.route-1.001),De=Math.floor(ke),qe=ke-De;return Ae.x=ut(_[De*2],_[De*2+2],qe),Ae.z=ut(_[De*2+1],_[De*2+3],qe),Ae.y=D(Ae.x)+.72*Kt,Ae};{let ue=[],Ae=[],ke=[],De=[[-4.6,-.6],[-2.5,.42],[2.5,.42],[4.6,-.6]],qe=j(),Qe=j();for(let K=0;K<r.route;K++){U(K*10-5,qe),U(K*10+5,Qe);let dt=Qe.x-qe.x,ft=Qe.z-qe.z,yt=Math.hypot(dt,ft)||1;U(K*10,qe);for(let[ze,vt]of De)ue.push(qe.x-ft/yt*ze*Kt,qe.y+(vt-.72)*Kt,qe.z+dt/yt*ze*Kt),Ae.push(ze,K*10);if(K)for(let ze=0;ze<3;ze++){let vt=(K-1)*4+ze;ke.push(vt,vt+4,vt+1,vt+1,vt+4,vt+5)}}let je=new Yt;je.setAttribute("position",new St(ue,3)),je.setAttribute("uv",new St(Ae,2)),je.setIndex(ke),x(new ht(je,Ft("varying vec2 vU;","vP=position-uO; vU=uv;","vec3 w=vP+uO; float d=length(vP), n=ns(w*3.1), n2=ns(w*.35); vec3 t=mix(vec3(.13,.115,.10),vec3(.25,.23,.205),n*.6+n2*.4); float fw=fwidth(vU.y), sl=smoothstep(.0,.06+fw,.21-abs(fract(vU.y/.72)-.5)*.72)*step(abs(vU.x),1.62); sl=mix(sl,.5*step(abs(vU.x),1.62),smoothstep(.25,.8,fw)); t=mix(t,vec3(.085,.062,.045)*(.7+.6*n),sl*.85); t=mix(t,vec3(.07,.055,.045),smoothstep(.5,.0,abs(abs(vU.x)-.9))*.45); float fx=fwidth(vU.x), r=smoothstep(.075+fx,.075-fx*.3,abs(abs(vU.x)-.9))*min(1.,.16/(fx+.001)); vec3 v=normalize(vP), rf=reflect(v,vec3(0.,1.,0.)); c=t*(SC*uSun.y*.62+vec3(.36,.47,.66)*.9); c=mix(c,vec3(.16,.15,.15)*SC*.5+sky(rf)*.55+SC*pow(max(dot(rf,uSun),0.),40.)*.8,r); c=air(c,vP);",{side:Wt,vend:zd("1.004")})),-5)}let T=new Map;for(let ue=0;ue<r.trees;ue++){let Ae=E[ue*2]/5,ke=E[ue*2+1]/5;if(Math.abs(Ae+2250)<345&&Math.abs(ke-6775)<205)continue;let De=Math.floor((Ae-h)/380)*2+(Math.abs(ke-S(Ae))>260?1:0);(T.get(De)||T.set(De,[]).get(De)).push(ue)}let H=await qn("trees.webp",{srgb:!1,aniso:4}),B="float id=fract(iT.x*.731+iT.z*.317), dark=dot(iC,vec3(.33)); float cone=step(.66-smoothstep(.34,.2,dark)*.3,id), two=step(.5,fract(id*17.)); float S=iT.w*mix(1.62,2.2,cone);",$=Ft("varying vec2 vU,vW; varying vec3 vC,vL; varying float vB,vF;",B+" vec3 m=iT.xyz+vec3(0.,S*mix(.86,.92,cone),0.)-uO, f=normalize(-m), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); float fl=fract(id*31.)<.5?-1.:1.; vP=m+(r*position.x*fl+o*position.y)*2.*S; vL=vec3(dot(uSun,r)*fl,dot(uSun,o),dot(uSun,f)); float e=degrees(asin(clamp(f.y,0.,1.))), row=e<33.?clamp((e-5.)/28.,0.,1.):1.+clamp((e-33.)/31.,0.,1.), a=min(floor(row),1.); vB=smoothstep(.35,.65,row-a+(fract(id*53.)-.5)*.3); vec2 u=vec2(position.x+.5,.5-position.y); u=u*.985+.0075; vU=(vec2(two+cone*2.,a)+u)/vec2(4.,3.); vW=vU+vec2(0.,1./3.); vF=length(m); vP=mix(m,vP,step(S*1.15,vF)); "+"vec2 su=iT.xz/36000.+.5; float sh=texture2D(uS,su).r; vC=pow(iC*(.86+.26*fract(id*7.3)),vec3(2.2))*vec3(1.20,1.,.52)*mix(vec3(.34,.42,.50),vec3(1.95,1.76,1.40),sh);","vec4 t=mix(texture2D(uA,vU),texture2D(uA,vW),vB); float cut=mix(.5,.30,smoothstep(150.,1200.,vF)); if(t.a<cut) discard; vec3 N=vec3(t.rg*2.-1.,0.); N.z=sqrt(max(0.,1.-dot(N.xy,N.xy))); float nl=clamp(dot(N,vL)*1.05+.06,0.,1.), b=t.b*1.3; c=vC*(vec3(.20,.24,.30)+nl*1.6)*(.10+1.25*b); c+=vC*pow(max(dot(normalize(vP),uSun),0.),4.)*.6*b; c=air(c,vP);",{side:Wt,vdef:"attribute vec4 iT; attribute vec3 iC; uniform sampler2D uS; uniform vec3 uSun;",def:"uniform sampler2D uA;",u:{uS:{value:e.shade},uA:{value:H}}}),ce=Ft("varying vec2 vU; varying float vA;",B+" vec2 d=-normalize(uSun.xz), s=vec2(-d.y,d.x); float L=S*mix(.62,.95,cone); vec2 q=d*(position.x*2.*L+L*.8)+s*position.y*2.*S*.62; vP=iT.xyz+vec3(q.x,.5,q.y)-uO; vU=position.xy*2.; vA=.62*texture2D(uS,iT.xz/36000.+.5).r*smoothstep(1500.,500.,length(vP));","float r=length(vU); if(r>1.) discard; al=vA*smoothstep(1.,.35,r); c=vec3(.012,.02,.03);",{blend:Sn,side:Wt,vdef:"attribute vec4 iT; attribute vec3 iC; uniform sampler2D uS; uniform vec3 uSun;",u:{uS:{value:e.shade}},vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*.985,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}),Pe=new yn(1,1),se=[];for(let ue of T.values()){let Ae=new Float32Array(ue.length*4),ke=new Uint8Array(ue.length*3),De=j();ue.forEach((K,dt)=>{let ft=E[K*2]/5,yt=E[K*2+1]/5;Ae.set([ft,L(ft,yt),yt,v[K]/16],dt*4),ke.set(d.subarray(K*3,K*3+3),dt*3),De.x+=ft/ue.length,De.z+=yt/ue.length});let qe=new vn(Ae,4),Qe=new vn(ke,3,!0),je=new On;je.setAttribute("position",Pe.attributes.position),je.setIndex(Pe.index),je.setAttribute("iT",qe),je.setAttribute("iC",Qe),se.push({c:De.setY(20),n:ue.length,g:je,m:x(new ht(je,$),-3),s:x(new ht(je,ce),-4.5)})}{let ue=Array.from({length:c},()=>({p:[],n:[],t:[],k:[],ix:[]})),Ae=j(),ke=j(),De=j();for(let qe=0;qe<r.houses;qe++){let[Qe,je,K,dt,ft,yt]=[f[qe*6]/5,f[qe*6+1]/5,f[qe*6+2]/20,f[qe*6+3]/20,f[qe*6+4]/1e3,f[qe*6+5]],ze=Ee(Math.floor((Qe-h)/y),0,c-1),vt=ue[ze],rt=Math.cos(ft),Xe=Math.sin(ft),z=L(Qe,je)-.4,R=qe*7919%101/101,ae=K*dt,Oe=yt===1?ae>2500?9:6.5:yt===2?9:ae<45?2.7:4.3+R*1.7,Se=yt===1?0:yt===2?dt*.75:Math.min(ae<45?1.2:6,dt*.42),we=(Me,Fe,xe)=>[Qe+Me*rt-xe*Xe,z+Fe,je+Me*Xe+xe*rt],He=([Me,,Fe])=>[(Me-h)/y-ze,(Bv(Fe-S(Me))+1)/2],oe=(Me,Fe,xe)=>{let We=vt.p.length/3;Ae.set(...Me[0]),ke.set(...Me[1]).sub(Ae),De.set(...Me[2]).sub(Ae),ke.cross(De).normalize(),Me.forEach((at,Ie)=>{vt.p.push(...at),vt.n.push(ke.x,ke.y,ke.z),vt.t.push(...xe?xe[Ie]:He(at)),vt.k.push(Fe)});for(let at=1;at+1<Me.length;at++)vt.ix.push(We,We+at,We+at+1)},le=K/2,be=dt/2,tt=yt===0?1+R*.98:2.05+R*.4,W=Oe+.4,ve=.5;if(oe([we(-le,0,be),we(le,0,be),we(le,W,be),we(-le,W,be)],tt,[[0,0],[K,0],[K,W],[0,W]]),oe([we(le,0,-be),we(-le,0,-be),we(-le,W,-be),we(le,W,-be)],tt,[[0,0],[K,0],[K,W],[0,W]]),Se){oe([we(le,0,be),we(le,0,-be),we(le,W,-be),we(le,W+Se,0),we(le,W,be)],tt,[[0,0],[dt,0],[dt,W],[be,W+Se],[0,W]]),oe([we(-le,0,-be),we(-le,0,be),we(-le,W,be),we(-le,W+Se,0),we(-le,W,-be)],tt,[[0,0],[dt,0],[dt,W],[be,W+Se],[0,W]]);let Me=Se/be*ve;oe([we(-le-ve,W-Me,be+ve),we(le+ve,W-Me,be+ve),we(le+ve,W+Se,0),we(-le-ve,W+Se,0)],0),oe([we(le+ve,W-Me,-be-ve),we(-le-ve,W-Me,-be-ve),we(-le-ve,W+Se,0),we(le+ve,W+Se,0)],0)}else oe([we(le,0,be),we(le,0,-be),we(le,W,-be),we(le,W,be)],tt,[[0,0],[dt,0],[dt,W],[0,W]]),oe([we(-le,0,-be),we(-le,0,be),we(-le,W,be),we(-le,W,-be)],tt,[[0,0],[dt,0],[dt,W],[0,W]]),oe([we(-le,W,be),we(le,W,be),we(le,W,-be),we(-le,W,-be)],0);if(yt===2){let Me=Math.min(3.4,be*.8),Fe=27,xe=-le+Me,We=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let at=0;at<4;at++){let[Ie,xt]=We[at],[ot,Ze]=We[(at+1)%4];oe([we(xe+Ie*Me,0,xt*Me),we(xe+ot*Me,0,Ze*Me),we(xe+ot*Me,Fe,Ze*Me),we(xe+Ie*Me,Fe,xt*Me)],2.1,[[0,0],[Me*2,0],[Me*2,Fe],[0,Fe]]),oe([we(xe+Ie*Me*1.12,Fe-.3,xt*Me*1.12),we(xe+ot*Me*1.12,Fe-.3,Ze*Me*1.12),we(xe,Fe+15,0)],3,[[0,0],[1,0],[.5,1]])}}}ue.forEach((qe,Qe)=>{if(!qe.ix.length)return;let je=new Yt;je.setAttribute("position",new St(qe.p,3)),je.setAttribute("nor",new St(qe.n,3)),je.setAttribute("uv",new St(qe.t,2)),je.setAttribute("k",new St(qe.k,1)),je.setIndex(qe.ix),x(new ht(je,Ft("varying vec2 vU; varying vec3 vN; varying float vK;","vP=position-uO; vU=uv; vN=nor; vK=k;","vec3 w=vP+uO, n=normalize(vN); float nl=max(dot(n,uSun),0.), sh=texture2D(uS,w.xz/36000.+.5).r; if(vK<.5){ c=texture2D(uA,vU).rgb*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*(.62+.62*nl)*(.86+.28*ns(w*vec3(1.7,5.,1.7))); } else if(vK>2.5){ c=vec3(.10,.115,.12)*(SC*nl*.8*sh+vec3(.36,.47,.66)); } else { float r=fract(vK); vec3 t=mix(vec3(.62,.56,.43),mix(vec3(.66,.63,.58),vec3(.55,.42,.27),step(.75,r)),step(.35,r)); t*=.84+.2*ns(w*.8)-.25*smoothstep(1.4,.2,vU.y); vec2 q=vec2(fract(vU.x/2.7),fract((vU.y-.55)/2.75)); float f=max(fwidth(vU.x),fwidth(vU.y)), e=.02+f*.35; float wi=smoothstep(.17-e,.17+e,.5-abs(q.x-.5)-.17)*smoothstep(-e,e,.24-abs(q.y-.5))*smoothstep(1.6,.4,f); if(vK>2.){ t=mix(vec3(.36,.35,.32),vec3(.55,.50,.40),step(.2,r))*(.8+.25*ns(w*.8))*(1.-.12*smoothstep(.0,.12,abs(fract(vU.x/1.2)-.5)-.40)*smoothstep(1.,.2,f)); wi=0.; } t=mix(t,vec3(.05,.06,.07),wi*.85); c=t*(SC*nl*.62*sh+vec3(.36,.47,.66)*.72+vec3(.05,.06,.035)); } c=air(c,vP);",{side:Wt,vdef:"attribute vec3 nor; attribute float k;",def:"uniform sampler2D uA,uS;",u:{uA:{value:b[Qe]},uS:{value:e.shade}}})),-6,[j(h+(Qe+.5)*y,10,S(h+(Qe+.5)*y)),1e3])})}{let ue=[[.16,8.4,.16,0,4.2],[2.3,.13,.13,0,7.9],[1.8,.13,.13,0,7.2]],Ae=[],ke=[];for(let[K,dt,ft,,yt]of ue){let ze=new Ni(K*1.3,dt,ft*1.3).toNonIndexed();ze.translate(0,yt,0),Ae.push(...ze.attributes.position.array),ke.push(...ze.attributes.normal.array)}let De=new On;De.setAttribute("position",new St(Ae,3)),De.setAttribute("nor",new St(ke,3));let qe=[],Qe=j(),je=j();for(let K=60;K<q-60;K+=52){U(K-4,Qe),U(K+4,je);let dt=Math.atan2(je.x-Qe.x,je.z-Qe.z);U(K,Qe);let ft=Qe.x-Math.cos(dt)*10,yt=Qe.z+Math.sin(dt)*10;qe.push(ft,L(ft,yt),yt,dt)}De.setAttribute("iT",new vn(new Float32Array(qe),4)),x(new ht(De,Ft("varying vec3 vN;","float s=sin(iT.w),k=cos(iT.w); mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*position+iT.xyz-uO; vN=R*nor;","c=vec3(.13,.10,.075)*(SC*max(dot(normalize(vN),uSun),0.)*.7+vec3(.36,.47,.66)*.8); c=air(c,vP);",{vdef:"attribute vec3 nor; attribute vec4 iT;"})),-6)}let N=110,Z=new On,O=new yn(2,2),C=new vn(new Float32Array(N*4),4),Y=new vn(new Float32Array(N*4),4);Z.setIndex(O.index),Z.setAttribute("position",O.attributes.position),C.setUsage(Hn),Y.setUsage(Hn),Z.setAttribute("iA",C),Z.setAttribute("iB",Y);let ee=x(new ht(Z,Ft("varying vec2 vU; varying float vK;","vec2 f=vec2(sin(iB.x),cos(iB.x)); vP=iA.xyz-uO+vec3(f.x*position.y*iB.z+f.y*position.x*iB.y,0.,f.y*position.y*iB.z-f.x*position.x*iB.y); vU=position.xy; vK=iB.w; ","if(vK<0.){ vec3 w=vP+uO; float r=length(vU)+(ns(w*.45)-.5)*.5+(ns(w*1.6)-.5)*.2; al=smoothstep(.95,.35,r)*.92; c=mix(vec3(.012),vec3(.09,.066,.045),smoothstep(.30,.62,r)); c=air(c,vP)*al; } else { vec2 q=abs(vU); al=smoothstep(1.,.62,q.x)*smoothstep(1.,.9,q.y)*vK; c=vec3(0.); }",{side:Wt,blend:In,vdef:"attribute vec4 iA,iB;",end:"gl_FragColor.rgb*=gl_FragColor.a>0.?1.:0.;"})),-4),V=[],X=0,re=ue=>{for(let Ae of e.lands){let ke=Ae.geometry.attributes.position,De=ke.array;if(Ae.flat0||=De.slice(),!ue)De.set(Ae.flat0);else for(let qe=0;qe<De.length;qe+=3){let Qe=De[qe],je=Math.abs(De[qe+2]-S(Qe));Qe>h+200&&Qe<p-200&&je<600&&(De[qe+1]-=45*Er(600,470,je)*Er(h+200,h+420,Qe)*Er(p-200,p-420,Qe))}ke.needsUpdate=!0}},_e=j(),Le=j();return{G:g,h:L,spot:U,mid:S,level:D,side:cu,LEN:q,end:r.end*10,maps:b,SUN:Ji,show(ue){ue!==g.visible&&re(ue),g.visible=ue,e.h=ue?L:M},get on(){return g.visible},hole(ue,Ae){V.unshift([ue.x,L(ue.x,ue.z)+.25,ue.z,Math.random()*6,Ae]),V.length=Math.min(V.length,26)},clean(){V.length=0},begin(){X=0},shadow(ue,Ae,ke,De,qe){X>=N||(C.setXYZW(X,ue.x,ue.y,ue.z,0),Y.setXYZW(X++,Ae,ke,De,qe))},update(ue,Ae){if(!g.visible)return;for(let De of V){if(X>=N)break;C.setXYZW(X,De[0],De[1],De[2],0),Y.setXYZW(X++,De[3],De[4],De[4],-1)}Z.instanceCount=X,ee.visible=X>0,C.needsUpdate=Y.needsUpdate=!0,Ae.getWorldDirection(Le);let ke=(De,qe)=>{_e.copy(De).sub(ue);let Qe=_e.length();return Qe<qe*1.6||_e.dot(Le)>Qe*.42-qe};for(let De of g.children)De.box&&(De.visible=ke(De.box[0],De.box[1]));for(let De of se){let qe=_e.copy(De.c).sub(ue).length(),Qe=qe<(t?4200:8e3)&&ke(De.c,420);De.m.visible=Qe,De.s.visible=Qe&&qe<(t?1100:1800),De.g.instanceCount=Math.ceil(De.n*(t?Ee(1.25-qe/3600,.4,1)*(.5+.5*e.share):1))}}}}var Il=1024,ya=704,Pl=(i,e)=>i.font=`${e}px Secular, sans-serif`,Ll=100,uu=700,hu=i=>Ee((i-Ll)/(uu-Ll),-.04,1.04)*300-150,zv=()=>{let i=Object.assign(document.createElement("canvas"),{width:Il,height:1024}),e=i.getContext("2d");e.textAlign="center",e.textBaseline="middle";let t=e.createLinearGradient(0,0,0,ya);t.addColorStop(0,"#33363a"),t.addColorStop(.5,"#1d1f22"),t.addColorStop(1,"#141517"),e.fillStyle=t,e.beginPath(),e.roundRect(4,4,262,ya-8,44),e.fill(),e.strokeStyle="#5b5f63",e.lineWidth=7,e.stroke(),e.fillStyle="#050506",e.beginPath(),e.roundRect(120,104,32,496,16),e.fill(),e.strokeStyle="#6d7176",e.lineWidth=4,e.stroke();for(let a=0;a<=10;a++){let l=152+a*40,u=a%5===0;e.strokeStyle=u?"#dfe6c4":"#7d8071",e.lineWidth=u?8:4;for(let h of[-1,1])e.beginPath(),e.moveTo(136+h*34,l),e.lineTo(136+h*(u?72:54),l),e.stroke()}e.fillStyle="#fff",Pl(e,64),e.fillText("\u05DE\u05D4\u05E8",136,58),e.fillText("\u05DC\u05D0\u05D8",136,650),e.save(),e.translate(660,352);let n=e.createLinearGradient(-300,-300,300,300);n.addColorStop(0,"#8b9094"),n.addColorStop(.45,"#33363a"),n.addColorStop(1,"#16181a"),e.fillStyle=n,e.beginPath(),e.arc(0,0,346,0,7),e.fill();let s=e.createRadialGradient(0,-70,30,0,0,320);s.addColorStop(0,"#1d2023"),s.addColorStop(1,"#08090a"),e.fillStyle=s,e.beginPath(),e.arc(0,0,316,0,7),e.fill(),e.strokeStyle=e.fillStyle="#eef2d8";for(let a=Ll;a<=uu;a+=20){let l=hu(a)*Math.PI/180,u=a%100===0;e.lineWidth=u?12:5,e.beginPath(),e.moveTo(Math.sin(l)*272,-Math.cos(l)*272),e.lineTo(Math.sin(l)*(u?232:252),-Math.cos(l)*(u?232:252)),e.stroke(),u&&a>Ll&&a<uu&&(Pl(e,62),e.fillText(a,Math.sin(l)*184,-Math.cos(l)*184+4))}Pl(e,36),e.fillStyle="#b8bda5",e.fillText("\u05E7\u05DE\u05F4\u05E9",0,262),e.restore(),e.fillStyle="#fff",Pl(e,150);for(let a=0;a<10;a++)e.fillText(a,50+a*100,790);let r=new Di(i);return r.flipY=!1,r.anisotropy=8,r};function Vd(i){let e={t:{value:zv()},n:{value:0},k:{value:0},tr:{value:0},b:{value:-9},d:{value:new fe},s:{value:0},lit:{value:0}},t=new ht(new yn(1,ya/Il),new _n({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 u; void main(){ u=vec2(uv.x*1024.,(1.-uv.y)*704.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D t; uniform float n,k,tr,b,s,lit; uniform vec3 d; varying vec2 u;
    void main(){ float w=fwidth(u.y)*.8+.5; vec4 c=texture2D(t,u/1024.); vec3 up=vec3(.35,1.,.42), dn=vec3(1.,.55,.16), go=tr>0.?up:dn; float g=min(1.,abs(tr)); vec2 p=u-vec2(660.,352.); float r=length(p);
      if(u.x<275.){ float on=u.y<100.?smoothstep(.1,.3,k):u.y>610.?smoothstep(.1,.3,-k):-1.; if(on>=0.) c.rgb=mix(c.rgb,mix(vec3(.72),(u.y<100.?up:dn)*1.15,on),smoothstep(.35,.7,c.r));
        float y=352.-k*200.; vec3 kc=k>.01?up:k<-.01?dn:vec3(.92); float in1=smoothstep(w,-w,abs(u.x-136.)-11.)*step(min(y,352.),u.y)*step(u.y,max(y,352.)); c.rgb=mix(c.rgb,kc,in1);
        vec2 q=abs(u-vec2(136.,y))-vec2(74.,16.); float e=length(max(q,0.))+min(max(q.x,q.y),0.)-20.; c.rgb*=1.-.6*smoothstep(26.,0.,e); float sh=clamp(.5-(u.y-y)/72.,0.,1.); vec3 kn=mix(vec3(.30,.02,.01),vec3(.95,.16,.09),sh)+.35*smoothstep(.72,.9,sh); kn=mix(kn,vec3(1.),.8*smoothstep(3.+w,3.,abs(u.y-y))); c.rgb=mix(c.rgb,kn,smoothstep(w,-w,e)); }
      else if(r<330.){ float a=atan(p.x,-p.y); float arc=smoothstep(w,-w,abs(r-294.)-15.); c.rgb=mix(c.rgb,vec3(.07),arc*step(abs(a),2.62)); c.rgb=mix(c.rgb,mix(vec3(.55,.80,.95),go,g),arc*step(-2.62,a)*step(a,n));
        if(b>-5.){ vec2 x=vec2(sin(b),-cos(b)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))); float z=max(ac-(al-262.)*.62,al-318.); c.rgb=mix(c.rgb,vec3(0.),smoothstep(6.+w,6.,z)); c.rgb=mix(c.rgb,vec3(1.,.79,.2),smoothstep(w,-w,z)); }
        vec2 q=p-vec2(0.,176.); float i=floor(q.x/74.+1.5); if(i>=0.&&i<3.&&abs(q.y)<56.){ float v=i<.5?d.x:i<1.5?d.y:d.z; vec2 f=vec2((q.x/74.+1.5-i)*100.,q.y/.74); c.rgb=mix(c.rgb,mix(vec3(1.),go,g*.8),textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).r*step(.5,textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).a)); }
        vec2 h=vec2(abs(p.x),(p.y+88.)*sign(tr)); float ch=0.; for(int j=0;j<3;j++){ float jj=float(j), z=abs(h.y+(jj-1.)*34.-h.x*.62+16.)-8.; ch=max(ch,smoothstep(w,-w,z)*step(h.x,52.)*(.35+.65*step(abs(mod(s,3.)-jj-.5),.5))); } c.rgb=mix(c.rgb,go,ch*smoothstep(.15,.5,g));
        vec2 x=vec2(sin(n),-cos(n)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))), nd=max(ac-mix(13.,4.,clamp(al/270.,0.,1.)),max(al-272.,-al-50.)); c.rgb*=1.-.5*smoothstep(16.,0.,nd); c.rgb=mix(c.rgb,vec3(1.,.36,.16),smoothstep(w,-w,nd)); c.rgb=mix(c.rgb,vec3(.13),smoothstep(w,-w,r-30.)); }
      c.rgb*=1.+.25*lit; if(c.a<.02) discard; gl_FragColor=c; }`}));t.renderOrder=4,t.frustumCulled=!1,i.add(t);let n=0,s=0,r=0,a=0,l=0,u=new fe,h=(p,c,o)=>(u.set(p/Il-.5,(.5-c/ya)*ya/Il,0).applyMatrix4(t.matrixWorld).project(o),[(u.x+1)/2*innerWidth,(1-u.y)/2*innerHeight]);return{mesh:t,u:e,finger(p,c,o){if(!t.visible)return 0;let[_,f]=h(136,20,o),[E,v]=h(136,684,o),d=Math.max(26,(v-f)*.26);return Math.abs(p-(_+E)/2)<d&&c>f-10&&c<v+10?(v-f)*400/664:0},draw(p,{v:c,mark:o,lever:_,moving:f,on:E,half:v,xr:d},y){if(t.visible=E,!E){n=c,s=0;return}let b=c*3.6;s=ut(s,(c-n)/Math.max(p,.004),Qt(p,5)),n=c,e.tr.value=Ee(s/7,-1,1)*(Math.abs(s)>.9?1:0),e.s.value=(e.s.value+p*7)%3,e.n.value=ut(e.n.value,hu(b)*Math.PI/180,Qt(p,12)),e.b.value=o?hu(o*3.6)*Math.PI/180:-9,e.k.value=_;let g=Math.round(Ee(b,0,999)/5)*5;e.d.value.set(Math.floor(g/100),Math.floor(g/10)%10,g%10);let x=Math.round(_*10);x!==a&&(a=x,y(x)),l=f?1.2:l-p,r=ut(r,l>0?1:0,Qt(p,9)),e.lit.value=r;let M=(d?.142:.176)*(1+.3*r),m=v*.43-M/2-.004,S=Ee((.25-m)/.06);t.scale.setScalar(M),d?t.position.set(-.215+.017*r,-.062+.016*r,-.43):t.position.set(-Math.min(.274+.016*r,m),-.106+.075*S+.028*r,-.43),t.rotation.set(-.2,.42,0,"YXZ")}}}var An=i=>document.getElementById(i),ln=new fl({antialias:!0,powerPreference:"high-performance"}),xn=new vi,mn=new Dn(68,innerWidth/innerHeight,.07,9e4),wi=new Rn,Ar=Math.PI/180;ln.toneMapping=li;ln.lightSky=new URLSearchParams(location.search).has("light");ln.outputColorSpace=Mn;ln.setPixelRatio(Math.min(devicePixelRatio,1.5));ln.xr.enabled=!0;ln.xr.setReferenceSpaceType("local-floor");ln.xr.setFoveation(1);document.body.prepend(ln.domElement);xn.add(wi);wi.add(mn);var du=()=>{if(ln.xr.isPresenting)return;let i=innerWidth/innerHeight;mn.aspect=i,mn.fov=i>1?68:90,mn.updateProjectionMatrix(),ln.setSize(innerWidth,innerHeight)};du();addEventListener("resize",du);var Dl=[],Ti=i=>{let e=String(i?.message||i).slice(0,300);if(Dl.length>3||Dl.includes(e))return;Dl.push(e),console.error(i);let t=An("fault")||An("page").appendChild(Object.assign(document.createElement("p"),{id:"fault",dir:"ltr"}));t.style.cssText="font:15px/1.4 monospace;color:#ffb0a0",t.textContent=Dl.join(" | ")};ln.debug.onShaderError=(i,e,t,n)=>Ti("shader: "+(i.getShaderInfoLog(t)||"")+(i.getShaderInfoLog(n)||"")+(i.getProgramInfoLog(e)||""));ln.domElement.addEventListener("webglcontextlost",()=>Ti("graphics memory lost"));addEventListener("error",i=>Ti(i.error||i.message));addEventListener("unhandledrejection",i=>Ti(i.reason));(async()=>{let i=0,e=()=>{An("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.min(99,Math.round(++i/17*100))}%`};await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]),await gl(),e();let[t,n,s,r,a]=await Promise.all([rd(xn,e,ln),od(xn,e),ld(xn,ln),cd(xn),Od(xn)]),l={mode:"menu",flip:localStorage.getItem("air-flip")==="1",how:"",help:[],paused:!1},u=kd(xn),h=Bd(),p=xr(3.2,.52,1280),c=xr(1,.3,256);xn.add(h,p,c),p.renderOrder=28,c.renderOrder=21;let o=1,_=0,f="go",E=()=>{},v=Vd(s.G),d={id:null,way:0,y:0,from:0},y=(J,de=1.8,Ce="#ffffff")=>{p.draw(J+Ce,(Ve,et,Nt)=>{Ve.shadowColor="rgba(0,0,0,.6)",Ve.shadowBlur=18,ii(Ve,118);let Ye=Ve.measureText(J).width;Ye>et*.94&&ii(Ve,118*et*.94/Ye),Ve.lineJoin="round",Ve.lineWidth=16,Ve.strokeStyle="rgba(8,12,18,.85)",Ve.strokeText(J,et/2,Nt/2),Ve.shadowBlur=0,Ve.fillStyle=Ce,Ve.fillText(J,et/2,Nt/2)}),_=o=de},b=Fd(t,n,r,{shout:y,pulse:(J,de)=>E(J,de),hole:()=>s.hole(),whole:()=>s.whole(),end:()=>{l.mode="end",f=g.won?"next":"go",M=.7,document.exitPointerLock?.()}}),g=b.G,x=b.me,M=0,m=null,S=()=>m||=vs(xn).catch(J=>{throw m=null,J}),I=null,A=()=>I||=(l.wait=!0,Promise.all([Hd(xn,t),S()]).then(([J,de])=>{b.train.equip(J,de),l.wait=!1,g.mission===9&&L()}).catch(J=>{I=null,l.wait=!1,l.lost=!0,Ti(J)})),D=null,L=()=>D||=(l.wait=!0,A().then(()=>Promise.all([fs("roads.json").then(J=>J.json()),vs(xn,"field.bin",{jeep:"jeep",truck:"truck",half:"half",scout:"scout"},["jeep","truck","half","scout"])])).then(([J,de])=>{b.Fd.equip(J,de,b.train.R),l.wait=!1}).catch(J=>{D=null,l.wait=!1,Ti(J)})),F=J=>Object.fromEntries(J.map(de=>[de,de])),k=["hall","shop","main","brick","cool","stack","silo","ball","still","acid"],q=["des","bism","trans","land","barge"],U=null,T=null,H=()=>U||=(l.wait=!0,A().then(()=>Promise.all([S(),vs(xn,"plant.bin",F(k),k,8,70)])).then(([J,de])=>{b.works.equip(b.train.R,J,de,xn),l.wait=!1}).catch(J=>{U=null,l.wait=!1,Ti(J)})),B=()=>T||=(l.wait=!0,Promise.all([S(),vs(xn,"fleet.bin",F(q),q,14,130)]).then(([J,de])=>{b.ships.equip(J,de,xn),l.wait=!1}).catch(J=>{T=null,l.wait=!1,Ti(J)})),G=null,ce={2:A,3:H,4:B,5:()=>G||=(l.wait=!0,Promise.all([S(),vs(xn,"plant.bin",{silo:"silo"},["silo"],6,70),vs(xn,"fleet.bin",F(["des","trans","land","barge"]),q,8,130),vs(xn,"field.bin",{truck:"truck"},["truck"],8)]).then(([J,de,Ce,Ve])=>{b.island.equip(J,de,Ce,Ve,xn),l.wait=!1}).catch(J=>{G=null,l.wait=!1,Ti(J)})),9:L},Pe=J=>({2:b.train.ready,3:b.works.ready,4:b.ships.ready,5:b.island.ready,9:b.Fd.ready})[J]??!0,se=J=>{g.kind=J,s.dress(J);for(let de in n.own)n.own[de].visible=de===J};se(localStorage.getItem("air-kind")in{p51:1,spit:1,f6f:1}?localStorage.getItem("air-kind"):"p51"),g.level=Ee(+(localStorage.getItem("air-level")??0),0,2);let N=J=>{g.mission=J,localStorage.setItem("air-mission",J),ce[J]?.()};g.fun=localStorage.getItem("air-fun")==="1",N([1,2,3,4,5,9].includes(+localStorage.getItem("air-mission"))?+localStorage.getItem("air-mission"):9);let Z=new ht(new yn(2,2),new _n({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{d:{value:0},h:{value:0},g:{value:0}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform float d,h,g; varying vec2 u; void main(){ float r=length(u); float p=h*smoothstep(.55,1.35,r)*.75, q=g*smoothstep(.45,1.2,r); float a=1.-(1.-d)*(1.-p)*(1.-q); gl_FragColor=vec4(vec3(.5,.02,.0)*p*(1.-d)/max(a,.001),a); }"}));Z.renderOrder=40,Z.frustumCulled=!1,xn.add(Z);let O=J=>{if(!J||M>0)return;Ne.switch(J!=="menu");let[de,Ce]=J.split(":");if(de==="next"){let Ve=g.mission<5?g.mission+1:9;O("menu"),N(Ve),bt(l.dev)}else if(de==="kind")se(Ce),localStorage.setItem("air-kind",Ce);else if(de==="mission")N(+Ce),bt(l.dev);else if(de==="level")g.mission===5&&(g.fun=Ce==="f",localStorage.setItem("air-fun",g.fun?1:0)),Ce!=="f"&&(g.level=+Ce,localStorage.setItem("air-level",Ce)),bt(l.dev);else if(de==="flip")l.flip=!l.flip,localStorage.setItem("air-flip",l.flip?1:0);else if(de==="go"){if(!Pe(g.mission)){ce[g.mission](),M=.3;return}bt(l.dev),l.mode="fly",l.paused=!1,s.whole(),b.start(),X.set(0,0,-1).applyQuaternion(x.q),Y(),M=.4}else de==="on"?(l.mode="fly",l.paused=!1,Ne.loud(),Y(),M=.3):de==="menu"&&(l.mode="menu",l.paused=!1,Ne.loud(),s.whole(),b.menu(),f="go",M=.3)},C=()=>{l.mode==="fly"&&(l.mode="pause",l.paused=!0,f="on",M=.3,Ne.guns(!1),document.exitPointerLock?.())},Y=()=>{V.on&&!un&&ln.domElement.requestPointerLock?.()?.catch?.(()=>{})},ee={},V={on:!1,fire:!1,rocket:!1,mx:0,my:0,look:0,x:0,y:0,held:!1},X=j(0,0,-1),re=new Kr,_e=j(),Le=new Kn;addEventListener("keydown",J=>{if(!J.repeat&&(ee[J.code]=!0,!!V.on)){if(J.code==="KeyP"&&(l.paused?O("on"):C()),l.mode==="fly"&&["KeyX","KeyE","Enter","NumpadEnter"].includes(J.code)&&(V.rkey=J.code),J.code==="KeyQ"){let de=ee.ArrowLeft||!ee.ArrowRight&&Xe.x<0?-1:1;b.spin(de)&&Ne.whizz(j(3*de,0,0))}if(l.mode!=="fly"){let de={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[J.code];de&&(f=h.next(f,...de)),(J.code==="Enter"||J.code==="Space")&&O(f)}}}),addEventListener("keyup",J=>{ee[J.code]=!1,J.code===V.rkey&&(V.rkey="")}),addEventListener("blur",()=>{for(let J in ee)ee[J]=!1;V.fire=V.rocket=!1,V.rkey=""});let Ue=ln.domElement;Ue.addEventListener("contextmenu",J=>J.preventDefault());let ue=(J,de)=>(re.setFromCamera({x:J/innerWidth*2-1,y:1-de/innerHeight*2},mn),Ae(re.ray)),Ae=J=>{if(h.updateMatrixWorld(!0),Le.setFromNormalAndCoplanarPoint(j(0,0,1).transformDirection(h.matrixWorld),j().setFromMatrixPosition(h.matrixWorld)),!J.intersectPlane(Le,_e))return null;let de=h.worldToLocal(_e.clone());return Math.abs(de.x)<Gs[0]/2&&Math.abs(de.y)<Gs[1]/2?h.at(de.x,de.y):null};Ue.addEventListener("mousemove",J=>{if(!un){if(document.pointerLockElement)V.mx+=J.movementX,V.my+=J.movementY;else if(l.mode!=="fly"){let de=ue(J.clientX,J.clientY);de&&de!==f&&Ne.hover(),de&&(f=de),Ue.style.cursor=de?"pointer":""}}}),Ue.addEventListener("mousedown",J=>{if(!(un||!V.on)){if(l.mode!=="fly"){let de=ue(J.clientX,J.clientY);de&&O(de);return}if(!document.pointerLockElement)return Y();J.button===2?V.rocket=!0:V.fire=!0}}),addEventListener("mouseup",J=>{J.button===2?V.rocket=!1:V.fire=!1}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&l.mode==="fly"&&V.on&&!un&&C()});let ke={id:null,x:0,y:0,sx:0,sy:0},De=An("pad");Ue.addEventListener("touchstart",J=>{J.preventDefault();for(let de of J.changedTouches)if(l.mode!=="fly"){let Ce=ue(de.clientX,de.clientY);Ce&&O(Ce)}else d.id===null&&(d.way=v.finger(de.clientX,de.clientY,mn))?Object.assign(d,{id:de.identifier,y:de.clientY,from:g.lever||0}):ke.id===null&&Object.assign(ke,{id:de.identifier,x:de.clientX,y:de.clientY,sx:0,sy:0})},{passive:!1});for(let J of["touchend","touchcancel"])Ue.addEventListener(J,de=>{for(let Ce of de.changedTouches)Ce.identifier===d.id&&(d.id=null)});Ue.addEventListener("touchmove",J=>{J.preventDefault();for(let de of J.changedTouches)if(de.identifier===d.id){let Ce=Ee(d.from+(d.y-de.clientY)/(d.way/2),-1,1);g.lever=Math.abs(Ce)<.12?0:Ce,ge("speed")}else if(de.identifier===ke.id){let Ce=Math.min(innerWidth,innerHeight)*.17;ke.sx=Ee((de.clientX-ke.x)/Ce,-1,1),ke.sy=Ee((de.clientY-ke.y)/Ce,-1,1)}},{passive:!1});for(let J of["touchend","touchcancel"])Ue.addEventListener(J,de=>{for(let Ce of de.changedTouches)Ce.identifier===ke.id&&(ke.id=null,ke.sx=ke.sy=0)});for(let[J,de]of[["bfire","fire"],["brock","rocket"]]){An(J).addEventListener("touchstart",Ce=>{Ce.preventDefault(),V[de]=!0},{passive:!1});for(let Ce of["touchend","touchcancel"])An(J).addEventListener(Ce,()=>{V[de]=!1})}An("broll").addEventListener("touchstart",J=>{J.preventDefault(),b.spin(ke.sx<0?-1:1)},{passive:!1}),An("bstop").addEventListener("touchstart",J=>{J.preventDefault(),C()},{passive:!1});let qe=J=>[0,1].map(de=>{let Ce=ln.xr[J](de);return Ce.addEventListener("connected",Ve=>{Ce.userData.side=Ve.data.handedness,Ce.userData.src=Ve.data}),Ce.addEventListener("disconnected",()=>{Ce.userData.side=Ce.userData.src=null}),wi.add(Ce),Ce}),Qe=qe("getControllerGrip"),je=qe("getController"),K=(J,de=Qe)=>de.find(Ce=>Ce.userData.side===J),dt=J=>K(J)?.userData.src?.gamepad;E=(J,de)=>{for(let Ce of["left","right"])dt(Ce)?.hapticActuators?.[0]?.pulse?.(Ee(J),de)};let ft=new ht(new As(.0025,.0025,1,6).rotateX(Math.PI/2).translate(0,0,-.5),new Es({color:"#ffd98a",transparent:!0,opacity:.75,depthTest:!1})),yt=new ht(new Xr(.016,20),new Es({color:"#ffffff",depthTest:!1}));ft.renderOrder=31,yt.renderOrder=32,ft.visible=yt.visible=!1,xn.add(ft,yt);let ze="right",vt={},rt=null,Xe={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1},z=new It,R=new It,ae=new It,Oe=new It,Se=new Tt,we=new Tt,He=new Tt,oe=j(),le=j(),be=j(),tt=j(1,1,1),W=new Cn(0,0,0,"YXZ"),ve=j(0,1,0),Me=J=>{let de=Ee((Math.abs(J)-.05)/.95);return Math.sign(J)*de*(.68+.32*de)},Fe=J=>Math.abs(J)<.12?0:(J-Math.sign(J)*.12)/.88,xe=0,We=(J,de)=>{Object.assign(Xe,{x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1});let Ce=0;if(de){let Ve=dt("left"),et=dt("right"),Nt=!!et?.buttons[4]?.pressed,Ye=!!et?.buttons[5]?.pressed,Be=!!Ve?.buttons[5]?.pressed,ye=!!Ve?.buttons[4]?.pressed,mt=(et?.buttons[0]?.value||0)>.5,Re=(Ve?.buttons[0]?.value||0)>.5,Ct=Fe(et?.axes[2]||0),At=Fe(et?.axes[3]||0),sn=Fe(Ve?.axes[2]||0),gt=Fe(Ve?.axes[3]||0),Mt=K("right"),Vt=!!rt;if((et?.buttons[1]?.value||0)>(rt?.3:.5)&&Mt&&l.mode==="fly"){rt||(rt={q:Mt.quaternion.clone().invert(),p:Mt.position.clone(),x:0,y:0});let Gt=Oe.setFromAxisAngle(ve,-(Et?.y||0));R.copy(rt.q).premultiply(Mt.quaternion),oe.set(0,1,0).applyQuaternion(R).applyQuaternion(Gt),le.copy(Mt.position).sub(rt.p).applyQuaternion(Gt);let Jt=Qt(J,22);rt.x=ut(rt.x,Me(le.x/.13+Math.atan2(oe.x,oe.y)/.75),Jt),rt.y=ut(rt.y,Me(le.z/.13+Math.atan2(oe.z,oe.y)/.7),Jt),Ct=rt.x,At=rt.y,ge("grab")}else rt=null;if(Vt!==!!rt&&E(rt?.6:.25,rt?35:20),l.mode==="fly"){Xe.x=Ct,Ce=At,Xe.yaw=sn,Xe.thr=-gt,Xe.fire=mt,Xe.rocket=Re||Nt||Ye;let Gt=ye;Gt&&!vt.k&&b.spin(Ct<0?-1:1)&&Ne.whizz(j(2,0,0)),vt.k=Gt,Be&&!vt.y&&C()}else{mt&&!vt.tr&&(ze==="right"?O(f):ze="right"),Re&&!vt.tl&&(ze==="left"?O(f):ze="left");let Gt=Math.abs(Ct)>Math.abs(sn)?Ct:sn,Jt=Math.abs(At)>Math.abs(gt)?At:gt,fn=Math.max(Math.abs(Gt),Math.abs(Jt))>.6;fn&&!vt.big&&(f=Math.abs(Gt)>Math.abs(Jt)?h.next(f,Math.sign(Gt),0):h.next(f,0,Math.sign(Jt)),vt.stick=3),vt.big=fn,Be&&!vt.y&&l.mode==="pause"&&O("on")}Object.assign(vt,{tr:mt,tl:Re,y:Be}),vt.stick=(vt.stick||0)-J}else if(V.on){Xe.thr=(ee.KeyW?1:0)-(ee.KeyS?1:0),Xe.yaw=(ee.KeyD?1:0)-(ee.KeyA?1:0),Xe.fire=V.fire||!!ee.Space,Xe.rocket=V.rocket||!!V.rkey;let Ve=(ee.ArrowRight?1:0)-(ee.ArrowLeft?1:0),et=(ee.ArrowDown?1:0)-(ee.ArrowUp?1:0);if(un)Xe.x=Math.sign(ke.sx)*Math.abs(ke.sx)**1.4,Ce=Math.sign(ke.sy)*Math.abs(ke.sy)**1.4;else if(Ve||et)V.kx=ut(V.kx||0,Ve,Qt(J,7)),V.ky=ut(V.ky||0,et,Qt(J,7)),Xe.x=V.kx,Ce=V.ky,X.set(0,0,-1).applyQuaternion(x.q);else{V.kx=V.ky=0;let Nt=oe.set(1,0,0).applyQuaternion(mn.getWorldQuaternion(z)),Ye=le.set(0,1,0).applyQuaternion(z),Be=.0021*(l.flip?-1:1);X.addScaledVector(Nt,V.mx*.0021).addScaledVector(Ye,-V.my*Be).normalize(),be.copy(X).applyQuaternion(ae.copy(x.q).invert()),Math.acos(Ee(-be.z,-1,1))>.62&&(be.set(be.x,be.y,0).normalize().multiplyScalar(Math.sin(.62)),be.z=-Math.cos(.62),X.copy(be).applyQuaternion(x.q));let mt=Math.atan2(be.x,-be.z),Re=Math.atan2(be.y,-be.z),Ct=Math.abs(mt)<.02?0:mt;Xe.x=Ee(Ct*3.4,-1,1),Xe.y=Ee(Re*4.2,-.8,1),Xe.yaw=Ee(mt*5,-1,1),Xe.aimed=!0}}V.mx=V.my=0,xe=Ce,Xe.aimed||(Xe.y=Ee(Ce*(l.flip&&!rt?-1:1),-1,1)),(M>0||l.mode!=="fly")&&(Xe.fire=Xe.rocket=!1)},at={right:new Tt().makeBasis(j(0,1,0),j(0,0,-1),j(-1,0,0)),left:new Tt().makeBasis(j(0,-1,0),j(0,0,-1),j(1,0,0)),flat:new Tt().makeBasis(j(-1,0,0),j(0,0,-1),j(0,-1,0))},Ie=[0,0],xt=j(),ot=j(),Ze=(J,de)=>{a.forEach((Ce,Ve)=>{let et=Ce.left?"left":"right",Nt=K(et),Ye=Ce.left?s.lever:s.stick.a.visible?s.stick.a:s.stick.b;Ye.updateMatrix(),we.copy(Ye.matrix).multiply(He.makeTranslation(...Ce.left?Rt.left:Rt.right)).multiply(He.makeRotationFromEuler(Ce.left?Rt.le:Rt.re)).multiply(Ce.left?at.flat:at.right),we.decompose(xt,z,be);let Be=0;de&&Nt?.visible&&Nt.position.lengthSq()>.001&&(Nt.updateMatrixWorld(!0),He.copy(Se).invert().multiply(Nt.matrixWorld).multiply(at[et]).decompose(ot,R,be),Be=!Ce.left&&rt?0:xt.distanceTo(ot)>(Ce.left?.4:.24)||l.mode!=="fly"?1:0),Ie[Ve]=ut(Ie[Ve],Be,Qt(J,9)),Ie[Ve]>.01&&(xt.lerp(ot,Ie[Ve]),z.slerp(R,Ie[Ve]));let ye=Ce.u;ye.uM.value=Se,ye.uH.value.compose(xt,z,tt),ye.uOp.value=Ie[Ve]*.6,ye.u0.value.set(0,-.116,-.025).applyMatrix4(ye.uH.value);let mt=Ce.left?-1:1;ye.u2.value.set(mt*.2,-.27,.1),ye.u1.value.copy(ye.u2.value).add(ye.u0.value).multiplyScalar(.5).add(oe.set(mt*.13,-.12,.05))})},Rt={right:j(0,.425,.031),left:j(.022,.15,0),re:new Cn(-.12,.25,0),le:new Cn(.25,0,0)},$t=J=>{let de=s.u.uN.value,Ce=x.v*3.6,Ve=Math.max(0,x.p.y-0),et=oe.set(0,0,-1).applyQuaternion(x.q),Nt=x.vel.y,Ye=Math.atan2(et.x,-et.z),Be=g.falling?1:0,ye=Qt(J,6),mt=(At,sn)=>{de[At].x+=(sn*Ar-de[At].x)*ye};mt(0,-150+300*Ee(Ce/800)),de[1].x=Ve%1e3/1e3*6.2832,de[1].y=Ve/1e4*6.2832,mt(3,Ee(Nt/40,-1,1)*170),mt(4,Ee(x.bank,-1,1)*26),de[4].y=ut(de[4].y,Ee(-x.yaw*.5,-.3,.3),ye),de[5].x=Ye,mt(6,-135+270*(.25+.62*x.thr)*(Be?.1:1)),mt(7,-135+270*(.42+.26*x.thr));let Re=1-g.hull/wt[g.kind].hull;mt(8,-135+270*(.66+Re*.3)),mt(9,-135+270*(.68-Re*.5)),mt(10,-135+270*(.86-g.t*4e-4));let Ct=new Date;de[11].x=Ct.getMinutes()/60*6.2832,de[11].y=(Ct.getHours()%12/12+Ct.getMinutes()/720)*6.2832,s.u.uAtt.value.set(Math.asin(Ee(et.y,-1,1)),x.bank),s.u.uWarn.value.set(Re>.62&&g.t%.6<.3?1:.04,g.rockets>0?1:.04)},kn=(J,de,Ce,Ve)=>{for(let et=0;et<de.n;et++)J.beginPath(),J.arc(Ce*.78+((de.n-1)/2-et)*78,Ve*.6,29,0,7),J.fillStyle=et<g.got?"#7dffb0":"rgba(125,255,176,.13)",J.fill(),J.strokeStyle="#7dffb0",J.lineWidth=5,J.stroke()},di=()=>{let J=wt[g.kind];if(g.mode==="menu"){s.words.forEach(Re=>{Re.visible=!1});return}s.words.forEach(Re=>{Re.visible=!0});let de=(Re,Ct,At)=>{let sn=Re.createLinearGradient(0,0,0,At);sn.addColorStop(0,"#26282a"),sn.addColorStop(1,"#121314"),Re.fillStyle=sn,Re.beginPath(),Re.roundRect(2,2,Ct-4,At-4,22),Re.fill(),Re.strokeStyle="#5e6058",Re.lineWidth=5,Re.stroke();for(let[gt,Mt]of[[20,20],[Ct-20,20],[20,At-20],[Ct-20,At-20]])Re.fillStyle="#8b887d",Re.beginPath(),Re.arc(gt,Mt,8,0,7),Re.fill(),Re.strokeStyle="#222",Re.lineWidth=3,Re.beginPath(),Re.moveTo(gt-5,Mt-4),Re.lineTo(gt+5,Mt+4),Re.stroke()},Ce="#e9e2c8",Ve=(Re,Ct,At,sn,gt,Mt=74,Vt=124)=>{let Gt=[...sn],Jt=Gt.reduce((si,ys)=>si+(ys==="."?24:Mt+6),0),fn=Ct-Jt/2;for(let si of Gt){if(si==="."){Re.fillStyle=Ce,Re.beginPath(),Re.arc(fn+11,At+Vt/2-12,7,0,7),Re.fill(),fn+=24;continue}let ys=Re.createLinearGradient(0,At-Vt/2,0,At+Vt/2);ys.addColorStop(0,"#77715c"),ys.addColorStop(.3,"#f3ecd2"),ys.addColorStop(.7,"#e6dcbb"),ys.addColorStop(1,"#6a6450"),Re.fillStyle=ys,Re.fillRect(fn,At-Vt/2,Mt,Vt),Re.fillStyle=gt,ii(Re,Vt*.86),Re.textAlign="center",Re.fillText(si,fn+Mt/2,At+5),fn+=Mt+6}},et=(g.togo/1e3).toFixed(1),Nt=g.togo<5e3,Ye=g.mission===3?b.works.part:g.mission===5?b.island.part:0;s.words[0].draw([et,g.left,Nt,g.mission,Ye,g.free&&g.kills,g.free&&g.score,g.order?.id,g.got].join(),(Re,Ct,At)=>{if(de(Re,Ct,At),Re.fillStyle=Ce,ii(Re,44),g.free){let gt=g.order;Re.fillText(gt?gt.name:"\u05DE\u05D8\u05E8\u05D5\u05EA",Ct*.78,At*.21),Re.fillText("\u05E0\u05D9\u05E7\u05D5\u05D3",Ct*.32,At*.21),gt?kn(Re,gt,Ct,At):Ve(Re,Ct*.78,At*.6,String(g.kills),"#1b1a16");let Mt=String(Math.round(g.score)),Vt=Mt.length>4?4.2/Mt.length:1;Ve(Re,Ct*.32,At*.6,Mt,"#1b1a16",74*Vt,124*Math.max(.6,Vt));return}let sn=g.mission;if(Re.fillText(g.soft&&g.order?g.order.name:["","\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD","\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA","\u05DE\u05D8\u05E8\u05D5\u05EA","\u05D0\u05D5\u05E0\u05D9\u05D5\u05EA","\u05DE\u05D8\u05E8\u05D5\u05EA"][sn],Ct*.78,At*.21),Re.fillText(["","\u05E7\u05F4\u05DE \u05DC\u05D2\u05E9\u05E8","\u05E7\u05F4\u05DE \u05DC\u05EA\u05D7\u05E0\u05D4","\u05D0\u05D7\u05D5\u05D6 \u05D4\u05E8\u05D5\u05E1","\u05E7\u05F4\u05DE \u05DC\u05D7\u05D5\u05E3","\u05D0\u05D7\u05D5\u05D6 \u05E0\u05E7\u05D9"][sn],Ct*.32,At*.21),sn===3||sn===5){g.soft&&g.order?kn(Re,g.order,Ct,At):Ve(Re,Ct*.78,At*.6,String(g.left),"#1b1a16"),Ve(Re,Ct*.32,At*.6,String(Ye),"#1b1a16");return}Ve(Re,Ct*.78,At*.6,String(g.left),"#1b1a16"),Ve(Re,Ct*.32,At*.6,et.padStart(4,"0"),Nt?"#b3220f":"#1b1a16")});let Be=Math.round(Ee(g.hull/J.hull)*24),ye=Math.round(g.heat*24),mt=Math.round((g.power||0)*24);s.words[1].draw([Be,ye,mt,g.heavy>0,g.rockets,g.lives,g.jam>0].join(),(Re,Ct,At)=>{de(Re,Ct,At);let sn=(gt,Mt,Vt,Gt)=>{Re.fillStyle=Ce,ii(Re,42),Re.textAlign="right",Re.fillText(gt,Ct-38,Mt);let Jt=40,fn=Ct-210;Re.fillStyle="#060707",Re.fillRect(Jt,Mt-19,fn,36);for(let si=0;si<24;si++)Re.fillStyle=si<Vt?Gt:"rgba(233,226,200,.10)",Re.fillRect(Jt+fn-(si+1)*fn/24+2,Mt-15,fn/24-4,28)};sn("\u05DE\u05D8\u05D5\u05E1",At*.16,Be,Be>14?"#b9cf8a":Be>7?"#f0b83f":"#f0573a"),sn("\u05D7\u05D5\u05DD",At*.36,ye,g.jam>0?"#ff4a2a":"#e9964a"),sn("\u05DB\u05D5\u05D7",At*.56,mt,g.heavy>0?"#fff3b0":"#6fc7ff"),Re.fillStyle=Ce,ii(Re,42),Re.textAlign="right",Re.fillText("\u05E8\u05E7\u05D8\u05D5\u05EA",Ct-38,At*.81);for(let gt=0;gt<J.rockets;gt++){let Mt=Ct-208-gt*34,Vt=At*.81;Re.fillStyle=gt<g.rockets?"#f0b83f":"rgba(233,226,200,.16)",Re.beginPath(),Re.moveTo(Mt,Vt-34),Re.quadraticCurveTo(Mt+11,Vt-20,Mt+10,Vt-6),Re.lineTo(Mt+10,Vt+18),Re.lineTo(Mt+15,Vt+32),Re.lineTo(Mt-15,Vt+32),Re.lineTo(Mt-10,Vt+18),Re.lineTo(Mt-10,Vt-6),Re.quadraticCurveTo(Mt-11,Vt-20,Mt,Vt-34),Re.fill()}for(let gt=0;gt<Math.max(0,g.lives);gt++){let Mt=52+gt*38,Vt=At*.81;Re.fillStyle=Ce,Re.fillRect(Mt-15,Vt-7,30,9),Re.fillRect(Mt-3,Vt-22,6,42),Re.fillRect(Mt-8,Vt+13,16,6)}Re.textAlign="center"})},Ei=j(),Yn=j(),Xn=j(),w=()=>{if(u.begin(),c.visible=!1,l.mode!=="fly"||g.falling)return u.end();z.copy(mn.getWorldQuaternion(R)),Xn.set(0,0,-1).applyQuaternion(x.q),Ei.set(1,0,0).applyQuaternion(x.q),Yn.set(0,1,0).applyQuaternion(x.q);let J=null,de=1e9,Ce=Be=>b.fun.want(Be)?.3:1,Ve=[];for(let Be of g.foes){if(Be.state==="fall"||Be.state==="gone")continue;oe.copy(Be.p).sub(x.p),Be.car&&(oe.y+=Be.ground?1.2:2.5);let ye=oe.length(),mt=oe.dot(Xn)/ye;if(Be.ground)mt>.5&&ye<1700&&g.mark!==Be&&ye>140&&Ve.push([ye*Ce(Be),oe.clone().addScaledVector(Yn,5+ye*.012).normalize(),b.fun.want(Be)?"#7dffb0":""]),g.mark===Be&&ye>120&&u.put(1,oe.clone().divideScalar(ye),Ee(5/ye,.012,.1),"#ffc94d",z,.95),ye*Ce(Be)*(mt>.7?1:2.2)<de&&(de=ye*Ce(Be)*(mt>.7?1:2.2),J={f:Be,d:ye,fr:mt,dir:oe.clone().divideScalar(ye)});else if(Be.site){oe.y+=wt[Be.k].mid[1],mt>.5&&g.mark!==Be&&ye>160&&Ve.push([(ye+(Be.extra?900:0))*Ce(Be),oe.clone().addScaledVector(Yn,wt[Be.k].mid[1]*1.25+4+ye*.008).normalize(),b.fun.want(Be)?"#7dffb0":Be.k==="nest"||Be.k==="des"||Be.k==="bunk"?"#ff6a4a":"#ffd45e"]),g.mark===Be&&ye>150&&u.put(1,oe.clone().normalize(),Ee(wt[Be.k].span*.62/ye,.014,.2),"#ffc94d",z,.95);let Re=(ye*(mt>.7?1:2.2)+(Be.extra?500:0))*Ce(Be);Re<de&&(de=Re,J={f:Be,d:ye,fr:mt,dir:oe.clone().normalize()})}else if(Be.car)mt>.2&&(g.mark===Be?ye>190:Be.k==="flak"?ye>150&&ye<1700:Be.k==="loco"&&ye>330)&&u.put(1,oe.clone().divideScalar(ye),Ee(9/ye,.009,.1),Be.k==="flak"?"#ff6a4a":"#ffc94d",z,g.mark===Be?.95:.6),ye*Ce(Be)<de&&(de=ye*Ce(Be),J={f:Be,d:ye,fr:mt,dir:oe.clone().divideScalar(ye)});else if(Be.big||ye<2500){let Re=Ee(wt[Be.k].span*1.25/ye,.01,.3);mt>.2&&(ye>330||g.mark===Be&&ye>190)&&u.put(1,oe.clone().divideScalar(ye),Re,Be.big?"#ffc94d":"#ff6a4a",z,g.mark===Be?.95:.55);let Ct=ye*Ce(Be)*(Be.big?1:.45)*(mt>.75?1:1.5);Ct<de&&(de=Ct,J={f:Be,d:ye,fr:mt,dir:oe.clone().divideScalar(ye)})}}if(g.free||g.mission>2)for(let[Be,ye,mt]of Ve.sort((Re,Ct)=>Re[0]-Ct[0]).slice(0,7))u.put(3,ye,.0075,mt||"#ffd45e",z,Ee(1.25-Be/1900,.4,.95));let et=g.lead;if(et&&et.r<1150&&u.put(0,et.dir,.016,et.an<b.L().help*Ar&&et.r<(et.f.big?1e3:480)?"#ff4a2a":"#ffffff",z,1),et&&et.r<1150){let Be=1-(et.f.wound||0);u.put(5,et.dir,.025,Be>.6?"#ffffff":Be>.3?"#ffc94d":"#ff5a3a",z,.9,0,40,Ee(Be)),g.bite>.05&&u.put(6,et.dir,.021+(1-g.bite)*.008,"#ffffff",z,g.bite)}if(g.hurt>.05&&g.from){le.copy(g.from).sub(x.p);let Be=le.dot(Ei),ye=le.dot(Yn);u.put(7,Xn,.23,"#ff3a22",x.q,g.hurt*.9,Math.atan2(-Be,ye))}if(J)if(J.fr<.86){let Be=J.dir.dot(Ei),ye=J.dir.dot(Yn),mt=Math.hypot(Be,ye)||1,Re=b.fun.want(J.f);(!g.mark||Re&&!b.fun.want(g.mark))&&u.put(2,oe.copy(Xn).addScaledVector(Ei,Be/mt*.21).addScaledVector(Yn,ye/mt*.21).normalize(),.036,Re?"#7dffb0":J.f.big?"#ffc94d":"#ff6a4a",x.q,.95,Math.atan2(-Be,ye))}else{let Be=g.mark?{dir:oe.copy(g.mark.p).sub(x.p).normalize().clone(),d:g.mark.p.distanceTo(x.p)}:J;if(Be.d>180){let ye=Be.d>950?(Be.d/1e3).toFixed(1)+" \u05E7\u05F4\u05DE":Math.round(Be.d/10)*10+" \u05DE\u05F3";c.draw(ye,(Re,Ct,At)=>{ii(Re,52),Re.lineWidth=9,Re.strokeStyle="rgba(8,12,18,.7)",Re.strokeText(ye,Ct/2,At/2),Re.fillStyle="#fff",Re.fillText(ye,Ct/2,At/2)}),c.visible=!0;let mt=Ee(wt[J.f.k].span*1.25/Be.d,.01,.3);c.position.copy(Be.dir).multiplyScalar(40).addScaledVector(le.set(0,1,0).applyQuaternion(z),-(mt+.014)*40),c.quaternion.copy(z),c.scale.setScalar(3.4)}}{oe.copy(b.mate.p).sub(x.p);let Be=oe.length();Be>60&&Be<1500&&oe.dot(Xn)/Be>.3&&u.put(3,oe.divideScalar(Be).clone().addScaledVector(Yn,.02),.007,"#8fd0ff",z,.75)}if(Xe.aimed&&!ln.xr.isPresenting&&u.put(4,X,.021,"#ffffff",z,.8),g.free||g.mission===3||g.mission===5)return u.end();let Nt=oe.copy((g.mission===2||g.mission===4)&&b.T.ready?b.T.R.spot(b.T.R.end,le):b.BRIDGE).sub(x.p),Ye=Nt.length();Nt.dot(Xn)/Ye>.3&&g.togo<12e3&&u.put(3,Nt.divideScalar(Ye).clone(),.012,"#6fd0ff",z,.9),u.end()},ie=new Set(JSON.parse(localStorage.getItem("air-told")||"[]")),ge=J=>{ie.has(J)||(ie.add(J),localStorage.setItem("air-told",JSON.stringify([...ie])))},nt=0,Lt=(J,de)=>{if(l.mode!=="fly"||g.falling)return;let Ce=(Nt,Ye,Be)=>de?Nt:un?Be:Ye;if(Math.abs(Xe.x)>.3&&ge("fly"),Xe.thr&&ge("speed"),g.shots>12&&ge("gun"),g.rocketed&&ge("rocket"),g.spin>0&&ge("roll"),(nt-=J)>0||_>-.6||g.t<5)return;let Ve=g.lead?.r??9999,et=[["grab",de,"\u05DC\u05EA\u05E4\u05D5\u05E1 \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7: \u05DC\u05DC\u05D7\u05D5\u05E5 \u05E2\u05DC \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D1\u05D9\u05D3 \u05D9\u05DE\u05D9\u05DF \u05D5\u05DC\u05D4\u05D6\u05D9\u05D6"],["same",de&&!!rt,"\u05D1\u05D0\u05D5\u05EA\u05D4 \u05D9\u05D3: \u05D4\u05D3\u05E7 \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 A \u05D0\u05D5 B \u05E8\u05E7\u05D8\u05D5\u05EA"],["fly",g.t>5,Ce("\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D4\u05D6\u05D9\u05D6 \u05D0\u05EA \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA")],["gun",Ve<800,Ce("\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05D0\u05E9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC")],["rocket",g.mission>1?Ve<1e3:Ve<420&&ie.has("gun"),Ce("A \u05D0\u05D5 B: \u05E8\u05E7\u05D8\u05D4","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D4","\u05E8\u05E7\u05D8\u05D4: \u05E4\u05D9\u05E6\u05D5\u05E5 \u05D2\u05D3\u05D5\u05DC")],["speed",g.t>16&&ie.has("gun"),Ce("\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","W \u05D5-S: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05EA \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA")],["roll",g.hurt>0&&ie.has("gun"),Ce("\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! X \u05D1\u05D9\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! Q: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! \u05D2\u05DC\u05D2\u05D5\u05DC: \u05DC\u05D4\u05EA\u05D7\u05DE\u05E7")]].find(([Nt,Ye])=>Ye&&!ie.has(Nt));et&&(et[0]==="same"&&ge("same"),y(et[2],et[0]==="grab"||et[0]==="same"?4:2.6,"#bfe6ff"),nt=7)},Te=0,ne=+(localStorage.getItem("air-scale")||1),lt=1,$e=1,Ot=0,Et=null,pt=0,en=0,nn=0,wn=0,Ln=0,P=0,Q=0,pe=j(),he=new URLSearchParams(location.search).has("fps");function me(J){let de=J-pt,Ce=Ee(de/1e3||.014,.001,.045);pt=J;let Ve=ln.xr.isPresenting;if(Ve&&(Ln++,(P+=de)>2e3)){let ye=Ln/P*1e3;he&&y(`${Math.round(ye)}`,1.2),ye<64&&l.mode==="fly"&&(t.share>.45?t.share-=.2:Te<1?Te=1:++Q>3&&(Q=0,localStorage.setItem("air-scale",Math.max(.7,ne-.1).toFixed(2)))),Ln=P=0}if(M-=Ce,We(Ce,Ve),!l.paused){if(en+=Ce,ui.uT.value=en,lt=g.slow>0?.34:1,g.slow=(g.slow||0)-Ce,lt<1&&$e>.95&&Ne.slow(),$e=ut($e,lt,Qt(Ce,lt<1?22:5)),g.lead&&!Xe.aimed&&g.lead.r<900&&g.lead.an<5*Ar){let ye=ut(.5,1,Ee(g.lead.an/(5*Ar)));Xe.x*=ye,Xe.y*=ye}if(b.update(Ce*$e,Xe),(g.mission===2||g.mission===9)&&b.T.ready&&l.mode==="fly"&&b.T.head){let ye=b.T.head;Ne.train(ye.state==="fly"?oe.copy(ye.p).sub(x.p):null,ye.v)}else Ne.train(null);r.wind(x.vel,l.mode==="fly"?Ee((x.v-60)/110):.4)}let et=g.shake*(Ve?.35:1)+g.rough*(Ve?.12:.35);if(pe.set(te(-1,1),te(-1,1),te(-1,1)).multiplyScalar(l.paused?0:et*.008+(x.pull>3?.001:3e-4)),l.paused||(pe.z+=g.kick*(Ve?.0035:.01),pe.y+=g.kick*.0016),Ve){!Et&&mn.position.lengthSq()>.001&&(oe.set(0,0,-1).applyQuaternion(mn.quaternion),Et={p:mn.position.clone(),y:Math.atan2(-oe.x,-oe.z)});let ye=Et||{p:j(0,1.6,0),y:0};z.setFromAxisAngle(ve,-ye.y),wi.quaternion.copy(x.q).multiply(z),wi.position.copy(ye.p).applyQuaternion(wi.quaternion).multiplyScalar(-1).add(pe)}else{wi.quaternion.copy(x.q),wi.position.copy(pe),mn.position.set(0,0,0),be.copy(X).applyQuaternion(ae.copy(x.q).invert());let ye=Xe.aimed&&l.mode==="fly"?Ee(Math.atan2(be.x,-be.z),-.6,.6)*.5:Xe.x*.1,mt=Xe.aimed&&l.mode==="fly"?Ee(Math.atan2(be.y,-be.z),-.6,.6)*.45:Xe.y*.06,Re=Qt(Ce,7);V.x=ut(V.x,l.mode==="fly"?-ye:0,Re),V.y=ut(V.y,l.mode==="fly"?mt:-.03,Re),mn.rotation.set(V.y-.045,V.x+pe.x*1.2,pe.y,"YXZ"),ee.KeyC&&(mn.rotation.y+=Math.PI*.8)}g.mission>1&&wi.position.addScaledVector(le.set(0,1,0).applyQuaternion(x.q),.05),wi.updateMatrixWorld(!0),mn.isXR=Ve,ui.uO.value.copy(x.p),Se.makeRotationFromQuaternion(x.q);let Nt=t.inside(x.p);ui.uWhite.value=Nt*Nt*.03,Nt>.3&&(g.shake=Math.max(g.shake,.14*Nt)),ui.uGlow.value.setRGB(1,.62,.3).multiplyScalar(Math.max(0,g.flash-.35)*.9),s.pose(Se,x.q,Xe.x,Xe.aimed?Xe.y:xe,.5+.5*(g.lever||0)),s.u.uFlash.value=Math.min(1.4,g.flash),s.sight.uHit.value=g.lead&&g.lead.an<b.L().help*Ar&&g.lead.r<(g.lead.f.big?1e3:480)?1:0,$t(Ce),di(),Ze(Ce,Ve);let Ye=n.own[g.kind],Be=wt[g.kind].eye;if(we.copy(Se).multiply(He.makeTranslation(-Be[0],-Be[1]-.06,-Be[2])),Ye.matrix.copy(we),Ye.matrixWorldNeedsUpdate=!0,Ye.material.uniforms.uSoot.value=Ee(1-g.hull/wt[g.kind].hull-.3),n.begin(),b.draw(),r.flush(),l.mode==="menu"&&(R.setFromAxisAngle(ve,.62+Math.sin(en*.35)*.22).premultiply(x.q).multiply(z.setFromAxisAngle(oe.set(0,0,1),.32+Math.sin(en*.5)*.12)),le.set(Math.sin(en*.4)*.6,6.1+Math.sin(en*.7)*.25,-19).applyQuaternion(x.q).add(x.p),oe.set(...wt[g.kind].props[0].slice(0,2),0).applyQuaternion(R),le.sub(oe),n.put(g.kind,le,R,x.p,{fine:!0})),n.spin(g.kind,we),n.end(),l.paused||r.update(Ce*$e,x.p,t.h),t.update(Ce,x.p,mn),b.train.ready&&b.train.R.update(x.p,mn),w(),h.visible=l.mode!=="fly",h.visible&&(h.paint(g,f,l),oe.set(0,l.mode==="menu"?-.12:.05,Ve?-2.5:-2.05).applyQuaternion(x.q),h.position.copy(oe),h.quaternion.copy(x.q),!Ve&&mn.aspect<1.62&&h.position.copy(oe.multiplyScalar(1.62/mn.aspect))),ft.visible=yt.visible=!1,Ve&&h.visible){let ye=K(ze,je);if(ye?.visible){ye.updateMatrixWorld(!0),re.ray.origin.setFromMatrixPosition(ye.matrixWorld),re.ray.direction.set(0,0,-1).transformDirection(ye.matrixWorld);let mt=Ae(re.ray);ft.position.copy(re.ray.origin),ft.quaternion.setFromRotationMatrix(ye.matrixWorld),ft.scale.z=mt===null?1.2:_e.distanceTo(re.ray.origin),ft.visible=!0,mt!==null&&(yt.visible=!0,yt.position.copy(_e),yt.quaternion.copy(h.quaternion),mt&&!(vt.stick>0)&&(mt!==f&&(E(.25,20),Ne.hover()),f=mt))}}if(l.paused||v.draw(Ce,{v:x.v,mark:g.mission>1?0:Tr[g.level].slow,lever:g.lever||0,moving:l.mode==="fly"&&(Xe.thr||d.id!==null),on:l.mode==="fly",xr:Ve,half:Math.tan(mn.fov*Ar/2)*mn.aspect},ye=>{l.mode==="fly"&&(Ne.hover(),E(ye===0||Math.abs(ye)===10?.7:.3,ye===0?45:18))}),Lt(Ce,Ve),_-=Ce,p.visible=_>0&&!h.visible,p.visible){p.position.set(0,Ve?1.15:.98,-4.4).applyQuaternion(x.q),p.quaternion.copy(x.q),p.material.uniforms.a.value=Ee(_*3);{let ye=o-_;p.scale.setScalar(1+.35*Math.exp(-ye*14)-.06*Math.exp(-ye*5))}}Z.material.uniforms.d.value=g.dark,Z.material.uniforms.h.value=g.hurt,Z.material.uniforms.g.value=Ee((x.pull-5)*.22,0,.7),Z.visible=g.dark>.002||g.hurt>.002||x.pull>5,Xn.set(0,0,-1).applyQuaternion(mn.getWorldQuaternion(z)),Yn.set(0,1,0).applyQuaternion(z),Ne.ears(Xn,Yn),Ne.air(l.mode==="fly"&&!l.paused?Math.max(g.rough*.8,Ee(g.shake)*.3,ui.uWhite.value>.004?.4:0):0,l.mode==="fly"&&!l.paused&&!g.falling&&g.hull<wt[g.kind].hull*.3),(Ot-=Ce)<0&&(Ot=.06,Ne.others(l.paused||l.mode!=="fly"?[]:g.foes.filter(ye=>ye.state!=="gone"&&!ye.car).map(ye=>({d:ye.p.distanceToSquared(x.p),f:ye})).sort((ye,mt)=>ye.d-mt.d).slice(0,3).filter(ye=>ye.d<49e4).map(({f:ye})=>({big:ye.big,p:ye.p.clone().sub(x.p),v:(ye.vel&&ye.state==="fall"?ye.vel:ye.v2||ye.v).clone().sub(x.vel)})))),Ne.fly(.45+x.thr*.5,x.thr,x.v,x.pull,l.mode==="fly"&&g.hull<wt[g.kind].hull*.38?1:0,l.paused?.15:g.falling?.5:1),Ve&&l.mode==="fly"&&Math.random()<.2&&E(.04+x.thr*.05,16),De&&(De.hidden=!(un&&V.on&&l.mode==="fly")),Ve||(Ue.style.cursor=l.mode==="fly"?"none":Ue.style.cursor==="none"?"":Ue.style.cursor),(!cn||nn++%(Te?5:2)===0)&&s.shade(x.q),ln.render(xn,mn)}let Ke=["\u05DC\u05D4\u05D7\u05D6\u05D9\u05E7 \u05D0\u05EA \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D1\u05D9\u05D3 \u05D9\u05DE\u05D9\u05DF: \u05EA\u05D5\u05E4\u05E1\u05D9\u05DD \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7. \u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05DC\u05D9\u05DA: \u05DC\u05DE\u05E2\u05DC\u05D4, \u05DC\u05D3\u05D7\u05D5\u05E3: \u05DC\u05DE\u05D8\u05D4","\u05D1\u05D0\u05D5\u05EA\u05D4 \u05D9\u05D3: \u05D4\u05D3\u05E7 \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 A \u05D0\u05D5 B \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 X \u05D1\u05D9\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05E7\u05D3\u05D9\u05DE\u05D4 \u05DE\u05D4\u05E8, \u05D0\u05D7\u05D5\u05E8\u05D4 \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],ct=["\u05D4\u05E2\u05DB\u05D1\u05E8: \u05DC\u05D0\u05DF \u05DC\u05D8\u05D5\u05E1 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA","W \u05DE\u05D4\u05E8, S \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 Q: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA \xB7 P: \u05D4\u05E4\u05E1\u05E7\u05D4","C: \u05DE\u05D1\u05D8 \u05DC\u05D0\u05D7\u05D5\u05E8 \xB7 \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05D7\u05E6\u05D9\u05DD, \u05E8\u05D5\u05D5\u05D7, \u05D5-X \u05D0\u05D5 Enter \u05DC\u05E8\u05E7\u05D8\u05D5\u05EA","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],Je=["\u05D0\u05E6\u05D1\u05E2 \u05D1\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA","\u05DE\u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \u05D5\u05E8\u05E7\u05D8\u05D5\u05EA \xB7 \u05DC\u05DE\u05E2\u05DC\u05D4 \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D2\u05DC\u05D2\u05D5\u05DC","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],it="\u05D4\u05E8\u05E7\u05D8\u05D5\u05EA \u05D4\u05DF \u05D4\u05E0\u05E9\u05E7 \u05D4\u05E2\u05D9\u05E7\u05E8\u05D9. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D7\u05D6\u05D9\u05E7 \u05D0\u05EA \u05D4\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D5\u05DC\u05D9\u05E8\u05D5\u05EA \u05DB\u05DE\u05D4 \u05D1\u05E8\u05E6\u05E3",_t=J=>[...J.slice(0,-1),it],bt=J=>{l.dev=J;let de=g.mission>1&&g.mission<9,Ce=g.mission===9||g.mission===5&&g.fun,Ve=J==="vr"?Ke:un?Je:ct;l.help=Ce?[...Ve.slice(0,-1),"\u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA. \u05DC\u05E8\u05D3\u05D5\u05E3, \u05DC\u05D9\u05E8\u05D5\u05EA \u05D5\u05DC\u05D9\u05D4\u05E0\u05D5\u05EA"]:de?_t(Ve):Ve,l.how=J==="vr"?"\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05EA\u05E4\u05D5\u05E1 \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \xB7 \u05D4\u05D3\u05E7: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 A \u05D0\u05D5 B: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 X \u05D1\u05D9\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D2\u05DC\u05D2\u05D5\u05DC \xB7 \u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA":un?"\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D9\u05E8\u05D9 \u05D5\u05E8\u05E7\u05D8\u05D5\u05EA":"\u05E2\u05DB\u05D1\u05E8: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC"};bt("pc"),h.pics=n.photos(ln),h.map=t.photo(),h.map2=t.photo2(),h.map3=t.photo3(),h.map4=t.photo4(),h.map5=Nd(),h.visible=p.visible=c.visible=!1,ln.setAnimationLoop(me),An("say").textContent="\u05D0\u05EA\u05D4 \u05D1\u05EA\u05D0 \u05D4\u05D8\u05D9\u05D9\u05E1. \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD, \u05E8\u05DB\u05D1\u05EA, \u05DE\u05E4\u05E2\u05DC, \u05E6\u05D9 \u05D1\u05D9\u05DD, \u05D0\u05D9 \u05DE\u05D1\u05D5\u05E6\u05E8, \u05D0\u05D5 \u05D8\u05D9\u05E1\u05D4 \u05D7\u05D5\u05E4\u05E9\u05D9\u05EA \u05DE\u05E2\u05DC \u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1.",An("pc").disabled=!1;for(let[J,de]of[["day",0],["eve",1]])An(J).classList.toggle("on",!!de===fa),An(J).onclick=()=>{if(!!de!==fa){try{localStorage.setItem("air-eve",de?"1":"0")}catch{}location.reload()}};let Ht=J=>{An("page").hidden=!J,An("page").style.display=J?"":"none"};An("pc").onclick=()=>{Ne.start(),V.on=!0,bt("pc"),Ht(!1),un&&document.documentElement.requestFullscreen?.()?.then?.(()=>screen.orientation?.lock?.("landscape")?.catch?.(()=>{}))?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(An("vr").hidden=!1,An("vr").disabled=!1,An("vr").onclick=async()=>{Ne.start();let J;try{J=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]})}catch(de){return Ti(de)}Ht(!1),V.on=!1,Et=null,bt("vr"),J.addEventListener("end",()=>{Ht(!0),du(),l.mode==="fly"&&C()}),J.addEventListener("visibilitychange",()=>{J.visibilityState==="hidden"&&C()}),ln.xr.setFramebufferScaleFactor(ne);try{await ln.xr.setSession(J),ln.xr.setFoveation(1)}catch(de){Ti(de),J.end().catch(()=>{});return}try{J.supportedFrameRates?.includes(72)&&J.updateTargetFrameRate(72)?.catch?.(()=>{})}catch{}ln.xr.getReferenceSpace()?.addEventListener?.("reset",()=>{Et=null})}),window.air={pick:N,TH:v,get R(){return b.train.R},sound:Ne,r:ln,scene:xn,cam:mn,rig:wi,W:t,C:s,F:b,G:g,me:x,S:l,fx:r,U:ui,pc:V,keys:ee,H:a,HOLD:Rt,B:h,inp:Xe,aim:X,press:O,pause:C,tick:me,dress:se,craft:n,V:j,home:()=>Et,over:()=>f}})().catch(i=>{An("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
