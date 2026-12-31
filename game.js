(()=>{var fu=0,Hl=1,pu=2;var Dr=1,mu=2,Ks=3,fi=0,cn=1,Ut=2,ms=0,_n=1,Vl=2,Gl=3,Wl=4,Sn=5;var gs=100,gu=101,vu=102,xu=103,yu=104,_u=200,Nr=201,Mu=202,bu=203,ql=204,Qs=205,Su=206,wu=207,Tu=208,Eu=209,Au=210,Ru=211,Cu=212,Pu=213,Iu=214,Ca=0,Pa=1,Ia=2,Ws=3,La=4,Da=5,Na=6,Ua=7,Xl=0,Lu=1,Du=2,Wn=0,Yl=1,Zl=2,Jl=3,$l=4,Kl=5,Ql=6,jl=7;var ec=300,Ci=301,Yi=302,Ur=303,Fr=304,qs=1e3,oi=1001,Fa=1002,Jt=1003,ro=1004;var tc=1005;var dn=1006,Nu=1007;var vs=1008;var wn=1009,nc=1010,ic=1011,js=1012,ao=1013,Nn=1014,Un=1015,Fn=1016,oo=1017,lo=1018,xs=1020,sc=35902,rc=35899,ac=1021,oc=1022,ei=1023,ci=1026,pi=1027,Or=1028,co=1029,Zi=1030,uo=1031;var ho=1033,Br=33776,kr=33777,zr=33778,Hr=33779,fo=35840,po=35841,mo=35842,go=35843,vo=36196,xo=37492,yo=37496,_o=37488,Mo=37489,Vr=37490,bo=37491,So=37808,wo=37809,To=37810,Eo=37811,Ao=37812,Ro=37813,Co=37814,Po=37815,Io=37816,Lo=37817,Do=37818,No=37819,Uo=37820,Fo=37821,Oo=36492,Bo=36494,ko=36495,zo=36283,Ho=36284,Gr=36285,Vo=36286;var gr=2300,Oa=2301,Aa=2302,Nl=2303,Ul=2400,Fl=2401,Ol=2402;var Uu=3200;var lc=0,Fu=1,Pi="",en="srgb",vr="srgb-linear",xr="linear",Lt="srgb";var Ra=7680;var Ou=519,Bu=512,ku=513,zu=514,Wr=515,Hu=516,Vu=517,cc=518,uc=519,Gu=35044,On=35048;var hc="300 es",Hn=2e3,yr=2001;function od(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ld={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ld.Float16Array=Float16Array);function cd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wu(){let i=_r("canvas");return i.style.display="block",i}var Hc={},Xs=null;function dc(...i){let e="THREE."+i.shift();Xs?Xs("log",e,...i):console.log(e,...i)}function qu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ht(...i){i=qu(i);let e="THREE."+i.shift();if(Xs)Xs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=qu(i);let e="THREE."+i.shift();if(Xs)Xs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function li(...i){let e=i.join(" ");e in Hc||(Hc[e]=!0,ht(...i))}function Xu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Yu={[Ca]:Ca,[Ia]:Na,[La]:La,[Ws]:Da,[Pa]:Pa,[Na]:Ia,[Ua]:Ua,[Da]:Ws},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hl=Math.PI/180,Ba=180/Math.PI;function qr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function ud(i,e){return(i%e+e)%e}function dl(i,e,t){return(1-t)*i+t*e}function Go(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function dd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=fc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var gt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_t=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,l){let u=n[s+0],h=n[s+1],d=n[s+2],c=n[s+3],a=r[o+0],x=r[o+1],y=r[o+2],_=r[o+3];if(c!==_||u!==a||h!==x||d!==y){let m=u*a+h*x+d*y+c*_;m<0&&(a=-a,x=-x,y=-y,_=-_,m=-m);let p=1-l;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);p=Math.sin(p*M)/T,l=Math.sin(l*M)/T,u=u*p+a*l,h=h*p+x*l,d=d*p+y*l,c=c*p+_*l}else{u=u*p+a*l,h=h*p+x*l,d=d*p+y*l,c=c*p+_*l;let M=1/Math.sqrt(u*u+h*h+d*d+c*c);u*=M,h*=M,d*=M,c*=M}}e[t]=u,e[t+1]=h,e[t+2]=d,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,o){let l=n[s],u=n[s+1],h=n[s+2],d=n[s+3],c=r[o],a=r[o+1],x=r[o+2],y=r[o+3];return e[t]=l*y+d*c+u*x-h*a,e[t+1]=u*y+d*a+h*c-l*x,e[t+2]=h*y+d*x+l*a-u*c,e[t+3]=d*y-l*c-u*a-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,l=Math.cos,u=Math.sin,h=l(n/2),d=l(s/2),c=l(r/2),a=u(n/2),x=u(s/2),y=u(r/2);switch(o){case"XYZ":this._x=a*d*c+h*x*y,this._y=h*x*c-a*d*y,this._z=h*d*y+a*x*c,this._w=h*d*c-a*x*y;break;case"YXZ":this._x=a*d*c+h*x*y,this._y=h*x*c-a*d*y,this._z=h*d*y-a*x*c,this._w=h*d*c+a*x*y;break;case"ZXY":this._x=a*d*c-h*x*y,this._y=h*x*c+a*d*y,this._z=h*d*y+a*x*c,this._w=h*d*c-a*x*y;break;case"ZYX":this._x=a*d*c-h*x*y,this._y=h*x*c+a*d*y,this._z=h*d*y-a*x*c,this._w=h*d*c+a*x*y;break;case"YZX":this._x=a*d*c+h*x*y,this._y=h*x*c+a*d*y,this._z=h*d*y-a*x*c,this._w=h*d*c-a*x*y;break;case"XZY":this._x=a*d*c-h*x*y,this._y=h*x*c-a*d*y,this._z=h*d*y+a*x*c,this._w=h*d*c+a*x*y;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],l=t[5],u=t[9],h=t[2],d=t[6],c=t[10],a=n+l+c;if(a>0){let x=.5/Math.sqrt(a+1);this._w=.25/x,this._x=(d-u)*x,this._y=(r-h)*x,this._z=(o-s)*x}else if(n>l&&n>c){let x=2*Math.sqrt(1+n-l-c);this._w=(d-u)/x,this._x=.25*x,this._y=(s+o)/x,this._z=(r+h)/x}else if(l>c){let x=2*Math.sqrt(1+l-n-c);this._w=(r-h)/x,this._x=(s+o)/x,this._y=.25*x,this._z=(u+d)/x}else{let x=2*Math.sqrt(1+c-n-l);this._w=(o-s)/x,this._x=(r+h)/x,this._y=(u+d)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=t._x,u=t._y,h=t._z,d=t._w;return this._x=n*d+o*l+s*h-r*u,this._y=s*d+o*u+r*l-n*h,this._z=r*d+o*h+n*u-s*l,this._w=o*d-n*l-s*u-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let u=1-t;if(l<.9995){let h=Math.acos(l),d=Math.sin(h);u=Math.sin(u*h)/d,t=Math.sin(t*h)/d,this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+o*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},le=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,l=e.z,u=e.w,h=2*(o*s-l*n),d=2*(l*t-r*s),c=2*(r*n-o*t);return this.x=t+u*h+o*c-l*d,this.y=n+u*d+l*h-r*c,this.z=s+u*c+r*d-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,l=t.y,u=t.z;return this.x=s*u-r*l,this.y=r*o-n*u,this.z=n*l-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fl.copy(this).projectOnVector(e),this.sub(fl)}reflect(e){return this.sub(fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new le,Vc=new _t,pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,l,u,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,u,h)}set(e,t,n,s,r,o,l,u,h){let d=this.elements;return d[0]=e,d[1]=s,d[2]=l,d[3]=t,d[4]=r,d[5]=u,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[3],u=n[6],h=n[1],d=n[4],c=n[7],a=n[2],x=n[5],y=n[8],_=s[0],m=s[3],p=s[6],M=s[1],T=s[4],g=s[7],S=s[2],b=s[5],f=s[8];return r[0]=o*_+l*M+u*S,r[3]=o*m+l*T+u*b,r[6]=o*p+l*g+u*f,r[1]=h*_+d*M+c*S,r[4]=h*m+d*T+c*b,r[7]=h*p+d*g+c*f,r[2]=a*_+x*M+y*S,r[5]=a*m+x*T+y*b,r[8]=a*p+x*g+y*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],u=e[6],h=e[7],d=e[8];return t*o*d-t*l*h-n*r*d+n*l*u+s*r*h-s*o*u}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],u=e[6],h=e[7],d=e[8],c=d*o-l*h,a=l*u-d*r,x=h*r-o*u,y=t*c+n*a+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/y;return e[0]=c*_,e[1]=(s*h-d*n)*_,e[2]=(l*n-s*o)*_,e[3]=a*_,e[4]=(d*t-s*u)*_,e[5]=(s*r-l*t)*_,e[6]=x*_,e[7]=(n*u-h*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,l){let u=Math.cos(r),h=Math.sin(r);return this.set(n*u,n*h,-n*(u*o+h*l)+o+e,-s*h,s*u,-s*(-h*o+u*l)+l+t,0,0,1),this}scale(e,t){return li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pl.makeScale(e,t)),this}rotate(e){return li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pl.makeRotation(-e)),this}translate(e,t){return li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pl=new pt,Gc=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fd(){let i={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Lt&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Lt&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pi?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vr]:{primaries:e,whitePoint:n,transfer:xr,toXYZ:Gc,fromXYZ:Wc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:Gc,fromXYZ:Wc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var bt=fd();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ps,ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ps===void 0&&(Ps=_r("canvas")),Ps.width=e.width,Ps.height=e.height;let s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pd=0,Ys=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=qr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(ml(s[o].image)):r.push(ml(s[o]))}else r=ml(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}var md=0,gl=new le,fn=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=oi,s=oi,r=dn,o=vs,l=ei,u=wn,h=i.DEFAULT_ANISOTROPY,d=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=qr(),this.name="",this.source=new Ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=u,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ht(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qs:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qs:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=ec;fn.DEFAULT_ANISOTROPY=1;var Ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,u=e.elements,h=u[0],d=u[4],c=u[8],a=u[1],x=u[5],y=u[9],_=u[2],m=u[6],p=u[10];if(Math.abs(d-a)<.01&&Math.abs(c-_)<.01&&Math.abs(y-m)<.01){if(Math.abs(d+a)<.1&&Math.abs(c+_)<.1&&Math.abs(y+m)<.1&&Math.abs(h+x+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(h+1)/2,g=(x+1)/2,S=(p+1)/2,b=(d+a)/4,f=(c+_)/4,w=(y+m)/4;return T>g&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=f/n):g>S?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=b/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=f/r,s=w/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-y)*(m-y)+(c-_)*(c-_)+(a-d)*(a-d));return Math.abs(M)<.001&&(M=1),this.x=(m-y)/M,this.y=(c-_)/M,this.z=(a-d)/M,this.w=Math.acos((h+x+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},za=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],u=l.images?l.images[0]:l.image;u.width=e,u.height=t,u.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=u.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ys(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mr=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,l,u,h,d,c,a,x,y,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,l,u,h,d,c,a,x,y,_,m)}set(e,t,n,s,r,o,l,u,h,d,c,a,x,y,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=l,p[13]=u,p[2]=h,p[6]=d,p[10]=c,p[14]=a,p[3]=x,p[7]=y,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Is.setFromMatrixColumn(e,0).length(),r=1/Is.setFromMatrixColumn(e,1).length(),o=1/Is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),l=Math.sin(n),u=Math.cos(s),h=Math.sin(s),d=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){let a=o*d,x=o*c,y=l*d,_=l*c;t[0]=u*d,t[4]=-u*c,t[8]=h,t[1]=x+y*h,t[5]=a-_*h,t[9]=-l*u,t[2]=_-a*h,t[6]=y+x*h,t[10]=o*u}else if(e.order==="YXZ"){let a=u*d,x=u*c,y=h*d,_=h*c;t[0]=a+_*l,t[4]=y*l-x,t[8]=o*h,t[1]=o*c,t[5]=o*d,t[9]=-l,t[2]=x*l-y,t[6]=_+a*l,t[10]=o*u}else if(e.order==="ZXY"){let a=u*d,x=u*c,y=h*d,_=h*c;t[0]=a-_*l,t[4]=-o*c,t[8]=y+x*l,t[1]=x+y*l,t[5]=o*d,t[9]=_-a*l,t[2]=-o*h,t[6]=l,t[10]=o*u}else if(e.order==="ZYX"){let a=o*d,x=o*c,y=l*d,_=l*c;t[0]=u*d,t[4]=y*h-x,t[8]=a*h+_,t[1]=u*c,t[5]=_*h+a,t[9]=x*h-y,t[2]=-h,t[6]=l*u,t[10]=o*u}else if(e.order==="YZX"){let a=o*u,x=o*h,y=l*u,_=l*h;t[0]=u*d,t[4]=_-a*c,t[8]=y*c+x,t[1]=c,t[5]=o*d,t[9]=-l*d,t[2]=-h*d,t[6]=x*c+y,t[10]=a-_*c}else if(e.order==="XZY"){let a=o*u,x=o*h,y=l*u,_=l*h;t[0]=u*d,t[4]=-c,t[8]=h*d,t[1]=a*c+_,t[5]=o*d,t[9]=x*c-y,t[2]=y*c-x,t[6]=l*d,t[10]=_*c+a}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gd,e,vd)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Oi.crossVectors(n,Cn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Oi.crossVectors(n,Cn)),Oi.normalize(),na.crossVectors(Cn,Oi),s[0]=Oi.x,s[4]=na.x,s[8]=Cn.x,s[1]=Oi.y,s[5]=na.y,s[9]=Cn.y,s[2]=Oi.z,s[6]=na.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],l=n[4],u=n[8],h=n[12],d=n[1],c=n[5],a=n[9],x=n[13],y=n[2],_=n[6],m=n[10],p=n[14],M=n[3],T=n[7],g=n[11],S=n[15],b=s[0],f=s[4],w=s[8],D=s[12],I=s[1],X=s[5],V=s[9],B=s[13],H=s[2],$=s[6],ue=s[10],C=s[14],F=s[3],ne=s[7],z=s[11],ge=s[15];return r[0]=o*b+l*I+u*H+h*F,r[4]=o*f+l*X+u*$+h*ne,r[8]=o*w+l*V+u*ue+h*z,r[12]=o*D+l*B+u*C+h*ge,r[1]=d*b+c*I+a*H+x*F,r[5]=d*f+c*X+a*$+x*ne,r[9]=d*w+c*V+a*ue+x*z,r[13]=d*D+c*B+a*C+x*ge,r[2]=y*b+_*I+m*H+p*F,r[6]=y*f+_*X+m*$+p*ne,r[10]=y*w+_*V+m*ue+p*z,r[14]=y*D+_*B+m*C+p*ge,r[3]=M*b+T*I+g*H+S*F,r[7]=M*f+T*X+g*$+S*ne,r[11]=M*w+T*V+g*ue+S*z,r[15]=M*D+T*B+g*C+S*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],l=e[5],u=e[9],h=e[13],d=e[2],c=e[6],a=e[10],x=e[14],y=e[3],_=e[7],m=e[11],p=e[15],M=u*x-h*a,T=l*x-h*c,g=l*a-u*c,S=o*x-h*d,b=o*a-u*d,f=o*c-l*d;return t*(_*M-m*T+p*g)-n*(y*M-m*S+p*b)+s*(y*T-_*S+p*f)-r*(y*g-_*b+m*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],l=e[9],u=e[2],h=e[6],d=e[10];return t*(o*d-l*h)-n*(r*d-l*u)+s*(r*h-o*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],l=e[5],u=e[6],h=e[7],d=e[8],c=e[9],a=e[10],x=e[11],y=e[12],_=e[13],m=e[14],p=e[15],M=t*l-n*o,T=t*u-s*o,g=t*h-r*o,S=n*u-s*l,b=n*h-r*l,f=s*h-r*u,w=d*_-c*y,D=d*m-a*y,I=d*p-x*y,X=c*m-a*_,V=c*p-x*_,B=a*p-x*m,H=M*B-T*V+g*X+S*I-b*D+f*w;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/H;return e[0]=(l*B-u*V+h*X)*$,e[1]=(s*V-n*B-r*X)*$,e[2]=(_*f-m*b+p*S)*$,e[3]=(a*b-c*f-x*S)*$,e[4]=(u*I-o*B-h*D)*$,e[5]=(t*B-s*I+r*D)*$,e[6]=(m*g-y*f-p*T)*$,e[7]=(d*f-a*g+x*T)*$,e[8]=(o*V-l*I+h*w)*$,e[9]=(n*I-t*V-r*w)*$,e[10]=(y*b-_*g+p*M)*$,e[11]=(c*g-d*b-x*M)*$,e[12]=(l*D-o*X-u*w)*$,e[13]=(t*X-n*D+s*w)*$,e[14]=(_*T-y*S-m*M)*$,e[15]=(d*S-c*T+a*M)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,l=e.y,u=e.z,h=r*o,d=r*l;return this.set(h*o+n,h*l-s*u,h*u+s*l,0,h*l+s*u,d*l+n,d*u-s*o,0,h*u-s*l,d*u+s*o,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,l=t._z,u=t._w,h=r+r,d=o+o,c=l+l,a=r*h,x=r*d,y=r*c,_=o*d,m=o*c,p=l*c,M=u*h,T=u*d,g=u*c,S=n.x,b=n.y,f=n.z;return s[0]=(1-(_+p))*S,s[1]=(x+g)*S,s[2]=(y-T)*S,s[3]=0,s[4]=(x-g)*b,s[5]=(1-(a+p))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(y+T)*f,s[9]=(m-M)*f,s[10]=(1-(a+_))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Is.set(s[0],s[1],s[2]).length(),l=Is.set(s[4],s[5],s[6]).length(),u=Is.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let h=1/o,d=1/l,c=1/u;return Zn.elements[0]*=h,Zn.elements[1]*=h,Zn.elements[2]*=h,Zn.elements[4]*=d,Zn.elements[5]*=d,Zn.elements[6]*=d,Zn.elements[8]*=c,Zn.elements[9]*=c,Zn.elements[10]*=c,t.setFromRotationMatrix(Zn),n.x=o,n.y=l,n.z=u,this}makePerspective(e,t,n,s,r,o,l=Hn,u=!1){let h=this.elements,d=2*r/(t-e),c=2*r/(n-s),a=(t+e)/(t-e),x=(n+s)/(n-s),y,_;if(u)y=r/(o-r),_=o*r/(o-r);else if(l===Hn)y=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===yr)y=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=a,h[12]=0,h[1]=0,h[5]=c,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=y,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,o,l=Hn,u=!1){let h=this.elements,d=2/(t-e),c=2/(n-s),a=-(t+e)/(t-e),x=-(n+s)/(n-s),y,_;if(u)y=1/(o-r),_=o/(o-r);else if(l===Hn)y=-2/(o-r),_=-(o+r)/(o-r);else if(l===yr)y=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=d,h[4]=0,h[8]=0,h[12]=a,h[1]=0,h[5]=c,h[9]=0,h[13]=x,h[2]=0,h[6]=0,h[10]=y,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Is=new le,Zn=new ot,gd=new le(0,0,0),vd=new le(1,1,1),Oi=new le,na=new le,Cn=new le,qc=new ot,Xc=new _t,En=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],l=s[8],u=s[1],h=s[5],d=s[9],c=s[2],a=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,x),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(a,h),this._z=0);break;case"YXZ":this._x=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,x),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(-c,x),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-St(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(a,x),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(St(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(l,x));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(a,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,x),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xc.setFromEuler(this),this.setFromQuaternion(Xc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xd=0,Yc=new le,Ls=new _t,bi=new ot,ia=new le,dr=new le,yd=new le,_d=new _t,Zc=new le(1,0,0),Jc=new le(0,1,0),$c=new le(0,0,1),Kc={type:"added"},Md={type:"removed"},Ds={type:"childadded",child:null},vl={type:"childremoved",child:null},xl=!0,yl=!0,Vn=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new le,t=new En,n=new _t,s=new le(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new pt}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=xl,this.matrixWorldAutoUpdate=yl,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(Zc,e)}rotateY(e){return this.rotateOnAxis(Jc,e)}rotateZ(e){return this.rotateOnAxis($c,e)}translateOnAxis(e,t){return Yc.copy(e).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zc,e)}translateY(e){return this.translateOnAxis(Jc,e)}translateZ(e){return this.translateOnAxis($c,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ia.copy(e):ia.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(dr,ia,this.up):bi.lookAt(ia,dr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(bi),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kc),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Md),vl.child=e,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kc),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,e,yd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,_d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let u=l.shapes;if(Array.isArray(u))for(let h=0,d=u.length;h<d;h++){let c=u[h];r(e.shapes,c)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let u=0,h=this.material.length;u<h;u++)l.push(r(e.materials,this.material[u]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let u=this.animations[l];s.animations.push(r(e.animations,u))}}if(t){let l=o(e.geometries),u=o(e.materials),h=o(e.textures),d=o(e.images),c=o(e.shapes),a=o(e.skeletons),x=o(e.animations),y=o(e.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),c.length>0&&(n.shapes=c),a.length>0&&(n.skeletons=a),x.length>0&&(n.animations=x),y.length>0&&(n.nodes=y)}return n.object=s,n;function o(l){let u=[];for(let h in l){let d=l[h];delete d.metadata,u.push(d)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yl=e}};Vn.DEFAULT_UP=new le(0,1,0);var Ln=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},bd={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,l=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(h,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let d=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],a=d.position.distanceTo(c.position),x=.02,y=.005;h.inputState.pinching&&a>x+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&a<=x-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ln;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},ss={h:0,s:0,l:0};function _l(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var vt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=ud(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=_l(o,r,e+1/3),this.g=_l(o,r,e),this.b=_l(o,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(r){r!==void 0&&parseFloat(r)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ht("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let n=Zu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return bt.workingToColorSpace(yn.copy(this),e),Math.round(St(yn.r*255,0,255))*65536+Math.round(St(yn.g*255,0,255))*256+Math.round(St(yn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),u,h,d=(l+o)/2;if(l===o)u=0,h=0;else{let c=o-l;switch(h=d<=.5?c/(o+l):c/(2-o-l),o){case n:u=(s-r)/c+(s<r?6:0);break;case s:u=(r-n)/c+2;break;case r:u=(n-s)/c+4;break}u/=6}return e.h=u,e.s=h,e.l=d,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=en){bt.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(ss),Jn.s===0&&(Jn.h=ss.h),ss.s===0&&(ss.h=Jn.h);let n=dl(Jn.h,ss.h,t),s=dl(Jn.s,ss.s,t),r=dl(Jn.l,ss.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new vt;vt.NAMES=Zu;var Qn=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new le,Si=new le,Ml=new le,wi=new le,Ns=new le,Us=new le,Qc=new le,bl=new le,Sl=new le,wl=new le,Tl=new Ot,El=new Ot,Al=new Ot,br=class i{constructor(e=new le,t=new le,n=new le){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),Si.subVectors(n,t),Ml.subVectors(e,t);let o=$n.dot($n),l=$n.dot(Si),u=$n.dot(Ml),h=Si.dot(Si),d=Si.dot(Ml),c=o*h-l*l;if(c===0)return r.set(0,0,0),null;let a=1/c,x=(h*u-l*d)*a,y=(o*d-l*u)*a;return r.set(1-x-y,y,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,n,s,r,o,l,u){return this.getBarycoord(e,t,n,s,wi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,wi.x),u.addScaledVector(o,wi.y),u.addScaledVector(l,wi.z),u)}static getInterpolatedAttribute(e,t,n,s,r,o){return Tl.setScalar(0),El.setScalar(0),Al.setScalar(0),Tl.fromBufferAttribute(e,t),El.fromBufferAttribute(e,n),Al.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Tl,r.x),o.addScaledVector(El,r.y),o.addScaledVector(Al,r.z),o}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),Si.subVectors(e,t),$n.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),$n.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,l;Ns.subVectors(s,n),Us.subVectors(r,n),bl.subVectors(e,n);let u=Ns.dot(bl),h=Us.dot(bl);if(u<=0&&h<=0)return t.copy(n);Sl.subVectors(e,s);let d=Ns.dot(Sl),c=Us.dot(Sl);if(d>=0&&c<=d)return t.copy(s);let a=u*c-d*h;if(a<=0&&u>=0&&d<=0&&u-d>0)return o=u/(u-d),t.copy(n).addScaledVector(Ns,o);wl.subVectors(e,r);let x=Ns.dot(wl),y=Us.dot(wl);if(y>=0&&x<=y)return t.copy(r);let _=x*h-u*y;if(_<=0&&h>=0&&y<=0)return l=h/(h-y),t.copy(n).addScaledVector(Us,l);let m=d*y-x*c;if(m<=0&&c-d>=0&&x-y>=0)return Qc.subVectors(r,s),l=(c-d)/(c-d+(x-y)),t.copy(s).addScaledVector(Qc,l);let p=1/(m+_+a);return o=_*p,l=a*p,t.copy(n).addScaledVector(Ns,o).addScaledVector(Us,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hi=class{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fr),ra.subVectors(this.max,fr),Fs.subVectors(e.a,fr),Os.subVectors(e.b,fr),Bs.subVectors(e.c,fr),!Rl(Sd,Fs,Os,Bs,ra)))return!1;Bi.subVectors(Os,Fs),ki.subVectors(Bs,Os),rs.subVectors(Fs,Bs);let t=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-rs.z,rs.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,rs.z,0,-rs.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-rs.y,rs.x,0];return Rl(t,Fs,Os,Bs,ra)?(aa.crossVectors(Bi,ki),t=[aa.x,aa.y,aa.z],Rl(t,Fs,Os,Bs,ra)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ti=[new le,new le,new le,new le,new le,new le,new le,new le],Kn=new le,sa=new Hi,Fs=new le,Os=new le,Bs=new le,Bi=new le,ki=new le,rs=new le,fr=new le,ra=new le,aa=new le,as=new le,Sd=[1,0,0,0,1,0,0,0,1];function Rl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){as.fromArray(i,r);let l=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),u=e.dot(as),h=t.dot(as),d=n.dot(as);if(Math.max(-Math.max(u,h,d),Math.min(u,h,d))>l)return!1}return!0}var jt=new le,oa=new gt,wd=0,Ft=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gu,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?fc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oa.fromBufferAttribute(this,t),oa.applyMatrix3(e),this.setXY(t,oa.x,oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):dd(e,this.array)}};var cs=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var us=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Td=new Hi,pr=new le,Cl=new le,Vi=class{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Td.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);let t=pr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(pr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(Cl)),this.expandByPoint(pr.copy(e.center).sub(Cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ed=0,zn=new ot,Pl=new Vn,ks=new le,Pn=new Hi,mr=new Hi,ri=new le,la=new le,ca=new le,Dt=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(od(e)?us:cs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return Pl.lookAt(e),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(la.addVectors(this.boundingBox.min,Pn.min),ca.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(la),this.boundingBox.expandByPoint(ca)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let l=t[r];mr.setFromBufferAttribute(l),this.morphTargetsRelative?(la.addVectors(Pn.min,mr.min),ca.addVectors(Pn.max,mr.max),Pn.expandByPoint(la),Pn.expandByPoint(ca)):(Pn.expandByPoint(mr.min),Pn.expandByPoint(mr.max))}Pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ri.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ri));if(t)for(let r=0,o=t.length;r<o;r++){let l=t[r],u=this.morphTargetsRelative;for(let h=0,d=l.count;h<d;h++)ri.fromBufferAttribute(l,h),u&&(ks.fromBufferAttribute(e,h),ri.add(ks)),s=Math.max(s,n.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ft(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],u=[],h=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new le,u[D]=new le;let d=new le,c=new le,a=new le,x=new gt,y=new gt,_=new gt,m=new le,p=new le;function M(D,I,X){h[D]=h[I]=h[X]=1,d.fromBufferAttribute(n,D),c.fromBufferAttribute(n,I),a.fromBufferAttribute(n,X),x.fromBufferAttribute(r,D),y.fromBufferAttribute(r,I),_.fromBufferAttribute(r,X),c.sub(d),a.sub(d),y.sub(x),_.sub(x);let V=1/(y.x*_.y-_.x*y.y);isFinite(V)&&(m.copy(c).multiplyScalar(_.y).addScaledVector(a,-y.y).multiplyScalar(V),p.copy(a).multiplyScalar(y.x).addScaledVector(c,-_.x).multiplyScalar(V),l[D].add(m),l[I].add(m),l[X].add(m),u[D].add(p),u[I].add(p),u[X].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,I=T.length;D<I;++D){let X=T[D],V=X.start,B=X.count;for(let H=V,$=Math.min(e.count,V+B);H<$;H+=3)M(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let g=new le,S=new le,b=new le,f=new le;function w(D){b.fromBufferAttribute(s,D),f.copy(b);let I=l[D];g.copy(I),g.sub(b.multiplyScalar(b.dot(I))).normalize(),g.lengthSq()===0&&(Math.abs(f.x)<.9?g.set(1,0,0):g.set(0,1,0),g.crossVectors(f,g).normalize()),S.crossVectors(f,I);let V=S.dot(u[D])<0?-1:1;o.setXYZW(D,g.x,g.y,g.z,V)}for(let D=0,I=n.count;D<I;++D)h[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let a=0,x=n.count;a<x;a++)n.setXYZ(a,0,0,0);let s=new le,r=new le,o=new le,l=new le,u=new le,h=new le,d=new le,c=new le;if(e)for(let a=0,x=e.count;a<x;a+=3){let y=e.getX(a+0),_=e.getX(a+1),m=e.getX(a+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),d.subVectors(o,r),c.subVectors(s,r),d.cross(c),l.fromBufferAttribute(n,y),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,m),l.add(d),u.add(d),h.add(d),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(_,u.x,u.y,u.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let a=0,x=t.count;a<x;a+=3)s.fromBufferAttribute(t,a+0),r.fromBufferAttribute(t,a+1),o.fromBufferAttribute(t,a+2),d.subVectors(o,r),c.subVectors(s,r),d.cross(c),n.setXYZ(a+0,d.x,d.y,d.z),n.setXYZ(a+1,d.x,d.y,d.z),n.setXYZ(a+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ri.fromBufferAttribute(e,t),ri.normalize(),e.setXYZ(t,ri.x,ri.y,ri.z)}toNonIndexed(){function e(l,u){let h=l.array,d=l.itemSize,c=l.normalized,a=new h.constructor(u.length*d),x=0,y=0;for(let _=0,m=u.length;_<m;_++){l.isInterleavedBufferAttribute?x=u[_]*l.data.stride+l.offset:x=u[_]*d;for(let p=0;p<d;p++)a[y++]=h[x++]}return new Ft(a,d,c)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let u=s[l],h=e(u,n);t.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,c=h.length;d<c;d++){let a=h[d],x=e(a,n);u.push(x)}t.morphAttributes[l]=u}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let h=n[u];e.data.attributes[u]=h.toJSON(e.data)}let s={},r=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],d=[];for(let c=0,a=h.length;c<a;c++){let x=h[c];d.push(x.toJSON(e.data))}d.length>0&&(s[u]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(t))}let r=e.morphAttributes;for(let h in r){let d=[],c=r[h];for(let a=0,x=c.length;a<x;a++)d.push(c[a].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,d=o.length;h<d;h++){let c=o[h];this.addGroup(c.start,c.count,c.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Il=new le,Ad=new le,Rd=new pt,In=class{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Il.subVectors(n,t).cross(Ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Il),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rd.getNormalMatrix(e),s=this.coplanarPoint(Il).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cd=0,hs=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=_n,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ql,this.blendDst=Qs,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ht(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let u=r[l];delete u.metadata,o.push(u)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new In().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new gt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ei=new le,Ll=new le,ua=new le,ha=new le,Sr=class{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ll.copy(e).add(t).multiplyScalar(.5),ua.copy(t).sub(e).normalize(),ha.copy(this.origin).sub(Ll);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ua),l=ha.dot(this.direction),u=-ha.dot(ua),h=ha.lengthSq(),d=Math.abs(1-o*o),c,a,x,y;if(d>0)if(c=o*u-l,a=o*l-u,y=r*d,c>=0)if(a>=-y)if(a<=y){let _=1/d;c*=_,a*=_,x=c*(c+o*a+2*l)+a*(o*c+a+2*u)+h}else a=r,c=Math.max(0,-(o*a+l)),x=-c*c+a*(a+2*u)+h;else a=-r,c=Math.max(0,-(o*a+l)),x=-c*c+a*(a+2*u)+h;else a<=-y?(c=Math.max(0,-(-o*r+l)),a=c>0?-r:Math.min(Math.max(-r,-u),r),x=-c*c+a*(a+2*u)+h):a<=y?(c=0,a=Math.min(Math.max(-r,-u),r),x=a*(a+2*u)+h):(c=Math.max(0,-(o*r+l)),a=c>0?r:Math.min(Math.max(-r,-u),r),x=-c*c+a*(a+2*u)+h);else a=o>0?-r:r,c=Math.max(0,-(o*a+l)),x=-c*c+a*(a+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Ll).addScaledVector(ua,a),x}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);let n=Ei.dot(this.direction),s=Ei.dot(Ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,u=n+o;return u<0?null:l<0?this.at(u,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,l,u,h=1/this.direction.x,d=1/this.direction.y,c=1/this.direction.z,a=this.origin;return h>=0?(n=(e.min.x-a.x)*h,s=(e.max.x-a.x)*h):(n=(e.max.x-a.x)*h,s=(e.min.x-a.x)*h),d>=0?(r=(e.min.y-a.y)*d,o=(e.max.y-a.y)*d):(r=(e.max.y-a.y)*d,o=(e.min.y-a.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),c>=0?(l=(e.min.z-a.z)*c,u=(e.max.z-a.z)*c):(l=(e.max.z-a.z)*c,u=(e.min.z-a.z)*c),n>u||l>s)||((l>n||n!==n)&&(n=l),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,l=this.direction,u=l.x,h=l.y,d=l.z,c=e.x-o.x,a=e.y-o.y,x=e.z-o.z,y=t.x-o.x,_=t.y-o.y,m=t.z-o.z,p=n.x-o.x,M=n.y-o.y,T=n.z-o.z,g=Math.abs(u),S=Math.abs(h),b=Math.abs(d),f,w,D,I,X,V,B,H,$,ue,C,F;if(g>=S&&g>=b?(D=u,V=c,$=y,F=p,u>=0?(f=h,w=d,I=a,X=x,B=_,H=m,ue=M,C=T):(f=d,w=h,I=x,X=a,B=m,H=_,ue=T,C=M)):S>=b?(D=h,V=a,$=_,F=M,h>=0?(f=d,w=u,I=x,X=c,B=m,H=y,ue=T,C=p):(f=u,w=d,I=c,X=x,B=y,H=m,ue=p,C=T)):(D=d,V=x,$=m,F=T,d>=0?(f=u,w=h,I=c,X=a,B=y,H=_,ue=p,C=M):(f=h,w=u,I=a,X=c,B=_,H=y,ue=M,C=p)),D===0)return null;let ne=f/D,z=w/D,ge=1/D,Ce=I-ne*V,oe=X-z*V,se=B-ne*$,P=H-z*$,k=ue-ne*F,Y=C-z*F,R=k*P-Y*se,Z=Ce*Y-oe*k,ce=se*oe-P*Ce;if(s){if(R<0||Z<0||ce<0)return null}else if((R<0||Z<0||ce<0)&&(R>0||Z>0||ce>0))return null;let j=R+Z+ce;if(j===0)return null;let Te=ge*(R*V+Z*$+ce*F);return(j>0?Te<0:Te>0)?null:this.at(Te/j,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ds=class extends hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jc=new ot,os=new Sr,da=new Vi,eu=new le,fa=new le,pa=new le,ma=new le,tu=new le,nu=new le,iu=new le,ga=new gt,va=new gt,xa=new gt,Dl=new Ot,ya=new Ot,su=new le,_a=new le,lt=class extends Vn{constructor(e=new Dt,t=new ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let u=this.morphTargetInfluences;if(o&&u){ya.setScalar(0);for(let h=0,d=o.length;h<d;h++){let c=u[h];c!==0&&(Dl.fromBufferAttribute(o[h],t),l?ya.addScaledVector(Dl,c):ya.addScaledVector(Dl.sub(n),c))}n.add(ya)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),os.copy(e.ray).recast(e.near),!(da.containsPoint(os.origin)===!1&&(os.intersectSphere(da,eu)===null||os.origin.distanceToSquared(eu)>(e.far-e.near)**2))&&(jc.copy(r).invert(),os.copy(e.ray).applyMatrix4(jc),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,l=r.index,u=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,c=r.attributes.normal,a=r.groups,x=r.drawRange;if(l!==null)if(Array.isArray(o))for(let y=0,_=a.length;y<_;y++){let m=a[y],p=o[m.materialIndex],M=Math.max(m.start,x.start),T=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let g=M,S=T;g<S;g+=3){let b=l.getX(g),f=l.getX(g+1),w=l.getX(g+2);s=Ma(this,p,e,n,h,d,c,b,f,w),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let y=Math.max(0,x.start),_=Math.min(l.count,x.start+x.count);for(let m=y,p=_;m<p;m+=3){let M=l.getX(m),T=l.getX(m+1),g=l.getX(m+2);s=Ma(this,o,e,n,h,d,c,M,T,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(o))for(let y=0,_=a.length;y<_;y++){let m=a[y],p=o[m.materialIndex],M=Math.max(m.start,x.start),T=Math.min(u.count,Math.min(m.start+m.count,x.start+x.count));for(let g=M,S=T;g<S;g+=3){let b=g,f=g+1,w=g+2;s=Ma(this,p,e,n,h,d,c,b,f,w),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let y=Math.max(0,x.start),_=Math.min(u.count,x.start+x.count);for(let m=y,p=_;m<p;m+=3){let M=m,T=m+1,g=m+2;s=Ma(this,o,e,n,h,d,c,M,T,g),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Pd(i,e,t,n,s,r,o,l){let u;if(e.side===cn?u=n.intersectTriangle(o,r,s,!0,l):u=n.intersectTriangle(s,r,o,e.side===fi,l),u===null)return null;_a.copy(l),_a.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(_a);return h<t.near||h>t.far?null:{distance:h,point:_a.clone(),object:i}}function Ma(i,e,t,n,s,r,o,l,u,h){i.getVertexAttribute("position",l,fa),i.getVertexAttribute("position",u,pa),i.getVertexAttribute("position",h,ma);let d=Pd(i,e,t,n,fa,pa,ma,su);if(d){let c=new le;br.getBarycoord(su,fa,pa,ma,c),s&&(i.getVertexAttribute("uv",l,ga),i.getVertexAttribute("uv",u,va),i.getVertexAttribute("uv",h,xa),d.uv=new gt().addScaledVector(ga,c.x).addScaledVector(va,c.y).addScaledVector(xa,c.z)),r&&(i.getVertexAttribute("uv1",l,ga),i.getVertexAttribute("uv1",u,va),i.getVertexAttribute("uv1",h,xa),d.uv1=new gt().addScaledVector(ga,c.x).addScaledVector(va,c.y).addScaledVector(xa,c.z)),o&&(i.getVertexAttribute("normal",l,tu),i.getVertexAttribute("normal",u,nu),i.getVertexAttribute("normal",h,iu),d.normal=new le().addScaledVector(tu,c.x).addScaledVector(nu,c.y).addScaledVector(iu,c.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let a={a:l,b:u,c:h,normal:new le,materialIndex:0};br.getNormal(fa,pa,ma,a.normal),d.face=a,d.barycoord=c}return d}var Va=class extends fn{constructor(e=null,t=1,n=1,s,r,o,l,u,h=Jt,d=Jt,c,a){super(null,o,l,u,h,d,s,r,c,a),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class extends Ft{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ls=new Vi,Id=new gt(.5,.5),ba=new le,Ri=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,o=new In){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){let s=this.planes,r=e.elements,o=r[0],l=r[1],u=r[2],h=r[3],d=r[4],c=r[5],a=r[6],x=r[7],y=r[8],_=r[9],m=r[10],p=r[11],M=r[12],T=r[13],g=r[14],S=r[15];if(s[0].setComponents(h-o,x-d,p-y,S-M).normalize(),s[1].setComponents(h+o,x+d,p+y,S+M).normalize(),s[2].setComponents(h+l,x+c,p+_,S+T).normalize(),s[3].setComponents(h-l,x-c,p-_,S-T).normalize(),n)s[4].setComponents(u,a,m,g).normalize(),s[5].setComponents(h-u,x-a,p-m,S-g).normalize();else if(s[4].setComponents(h-u,x-a,p-m,S-g).normalize(),t===Hn)s[5].setComponents(h+u,x+a,p+m,S+g).normalize();else if(t===yr)s[5].setComponents(u,a,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);let t=Id.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ba.x=s.normal.x>0?e.max.x:e.min.x,ba.y=s.normal.y>0?e.max.y:e.min.y,ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ru=new ot,Ga=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ri),n[s].setFromProjectionMatrix(ru,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ri),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wr=class extends fn{constructor(e=[],t=Ci,n,s,r,o,l,u,h,d){super(e,t,n,s,r,o,l,u,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hi=class extends fn{constructor(e,t,n,s,r,o,l,u,h){super(e,t,n,s,r,o,l,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends fn{constructor(e,t,n=Nn,s,r,o,l=Jt,u=Jt,h,d=ci,c=1){if(d!==ci&&d!==pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let a={width:e,height:t,depth:c};super(a,s,r,o,l,u,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Tr=class extends jn{constructor(e,t=Nn,n=Ci,s,r,o=Jt,l=Jt,u,h=ci){let d={width:e,height:e,depth:1},c=[d,d,d,d,d,d];super(e,e,t,n,s,r,o,l,u,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Er=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},di=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let u=[],h=[],d=[],c=[],a=0,x=0;y("z","y","x",-1,-1,n,t,e,o,r,0),y("z","y","x",1,-1,n,t,-e,o,r,1),y("x","z","y",1,1,e,n,t,s,o,2),y("x","z","y",1,-1,e,n,-t,s,o,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new dt(h,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(c,2));function y(_,m,p,M,T,g,S,b,f,w,D){let I=g/f,X=S/w,V=g/2,B=S/2,H=b/2,$=f+1,ue=w+1,C=0,F=0,ne=new le;for(let z=0;z<ue;z++){let ge=z*X-B;for(let Ce=0;Ce<$;Ce++){let oe=Ce*I-V;ne[_]=oe*M,ne[m]=ge*T,ne[p]=H,h.push(ne.x,ne.y,ne.z),ne[_]=0,ne[m]=0,ne[p]=b>0?1:-1,d.push(ne.x,ne.y,ne.z),c.push(Ce/f),c.push(1-z/w),C+=1}}for(let z=0;z<w;z++)for(let ge=0;ge<f;ge++){let Ce=a+ge+$*z,oe=a+ge+$*(z+1),se=a+(ge+1)+$*(z+1),P=a+(ge+1)+$*z;u.push(Ce,oe,P),u.push(oe,se,P),F+=6}l.addGroup(x,F,D),x+=F,a+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ar=class i extends Dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],u=[],h=[],d=t/2,c=Math.PI/2*e,a=t,x=2*c+a,y=n*2+r,_=s+1,m=new le,p=new le;for(let M=0;M<=y;M++){let T=0,g=0,S=0,b=0;if(M<=n){let D=M/n,I=D*Math.PI/2;g=-d-e*Math.cos(I),S=e*Math.sin(I),b=-e*Math.cos(I),T=D*c}else if(M<=n+r){let D=(M-n)/r;g=-d+D*t,S=e,b=0,T=c+D*a}else{let D=(M-n-r)/n,I=D*Math.PI/2;g=d+e*Math.sin(I),S=e*Math.cos(I),b=e*Math.sin(I),T=c+a+D*c}let f=Math.max(0,Math.min(1,T/x)),w=0;M===0?w=-.5/s:M===y&&(w=.5/s);for(let D=0;D<=s;D++){let I=D/s,X=I*Math.PI*2,V=Math.sin(X),B=Math.cos(X);p.x=-S*B,p.y=g,p.z=S*V,l.push(p.x,p.y,p.z),m.set(-S*B,b,S*V),m.normalize(),u.push(m.x,m.y,m.z),h.push(I+w,f)}if(M>0){let D=(M-1)*_;for(let I=0;I<s;I++){let X=D+I,V=D+I+1,B=M*_+I,H=M*_+I+1;o.push(X,V,B),o.push(V,H,B)}}}this.setIndex(o),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Rr=class i extends Dt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],l=[],u=[],h=new le,d=new gt;o.push(0,0,0),l.push(0,0,1),u.push(.5,.5);for(let c=0,a=3;c<=t;c++,a+=3){let x=n+c/t*s;h.x=e*Math.cos(x),h.y=e*Math.sin(x),o.push(h.x,h.y,h.z),l.push(0,0,1),d.x=(o[a]/e+1)/2,d.y=(o[a+1]/e+1)/2,u.push(d.x,d.y)}for(let c=1;c<=t;c++)r.push(c,c+1,0);this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},fs=class i extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,l=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:u};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],c=[],a=[],x=[],y=0,_=[],m=n/2,p=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(x,2));function M(){let g=new le,S=new le,b=0,f=(t-e)/n;for(let w=0;w<=r;w++){let D=[],I=w/r,X=I*(t-e)+e;for(let V=0;V<=s;V++){let B=V/s,H=B*u+l,$=Math.sin(H),ue=Math.cos(H);S.x=X*$,S.y=-I*n+m,S.z=X*ue,c.push(S.x,S.y,S.z),g.set($,f,ue).normalize(),a.push(g.x,g.y,g.z),x.push(B,1-I),D.push(y++)}_.push(D)}for(let w=0;w<s;w++)for(let D=0;D<r;D++){let I=_[D][w],X=_[D+1][w],V=_[D+1][w+1],B=_[D][w+1];(e>0||D!==0)&&(d.push(I,X,B),b+=3),(t>0||D!==r-1)&&(d.push(X,V,B),b+=3)}h.addGroup(p,b,0),p+=b}function T(g){let S=y,b=new gt,f=new le,w=0,D=g===!0?e:t,I=g===!0?1:-1;for(let V=1;V<=s;V++)c.push(0,m*I,0),a.push(0,I,0),x.push(.5,.5),y++;let X=y;for(let V=0;V<=s;V++){let H=V/s*u+l,$=Math.cos(H),ue=Math.sin(H);f.x=D*ue,f.y=m*I,f.z=D*$,c.push(f.x,f.y,f.z),a.push(0,I,0),b.x=$*.5+.5,b.y=ue*.5*I+.5,x.push(b.x,b.y),y++}for(let V=0;V<s;V++){let B=S+V,H=X+V;g===!0?d.push(H,H+1,B):d.push(H+1,H,B),w+=3}h.addGroup(p,w,g===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Wa=class i extends Dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];l(s),h(n),d(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let T=new le,g=new le,S=new le;for(let b=0;b<t.length;b+=3)x(t[b+0],T),x(t[b+1],g),x(t[b+2],S),u(T,g,S,M)}function u(M,T,g,S){let b=S+1,f=[];for(let w=0;w<=b;w++){f[w]=[];let D=M.clone().lerp(g,w/b),I=T.clone().lerp(g,w/b),X=b-w;for(let V=0;V<=X;V++)V===0&&w===b?f[w][V]=D:f[w][V]=D.clone().lerp(I,V/X)}for(let w=0;w<b;w++)for(let D=0;D<2*(b-w)-1;D++){let I=Math.floor(D/2);D%2===0?(a(f[w][I+1]),a(f[w+1][I]),a(f[w][I])):(a(f[w][I+1]),a(f[w+1][I+1]),a(f[w+1][I]))}}function h(M){let T=new le;for(let g=0;g<r.length;g+=3)T.x=r[g+0],T.y=r[g+1],T.z=r[g+2],T.normalize().multiplyScalar(M),r[g+0]=T.x,r[g+1]=T.y,r[g+2]=T.z}function d(){let M=new le;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let g=m(M)/2/Math.PI+.5,S=p(M)/Math.PI+.5;o.push(g,1-S)}y(),c()}function c(){for(let M=0;M<o.length;M+=6){let T=o[M+0],g=o[M+2],S=o[M+4],b=Math.max(T,g,S),f=Math.min(T,g,S);b>.9&&f<.1&&(T<.2&&(o[M+0]+=1),g<.2&&(o[M+2]+=1),S<.2&&(o[M+4]+=1))}}function a(M){r.push(M.x,M.y,M.z)}function x(M,T){let g=M*3;T.x=e[g+0],T.y=e[g+1],T.z=e[g+2]}function y(){let M=new le,T=new le,g=new le,S=new le,b=new gt,f=new gt,w=new gt;for(let D=0,I=0;D<r.length;D+=9,I+=6){M.set(r[D+0],r[D+1],r[D+2]),T.set(r[D+3],r[D+4],r[D+5]),g.set(r[D+6],r[D+7],r[D+8]),b.set(o[I+0],o[I+1]),f.set(o[I+2],o[I+3]),w.set(o[I+4],o[I+5]),S.copy(M).add(T).add(g).divideScalar(3);let X=m(S);_(b,I+0,M,X),_(f,I+2,T,X),_(w,I+4,g,X)}}function _(M,T,g,S){S<0&&M.x===1&&(o[T]=M.x-1),g.x===0&&g.z===0&&(o[T]=S/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Cr=class i extends Wa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ln=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,l=Math.floor(n),u=Math.floor(s),h=l+1,d=u+1,c=e/l,a=t/u,x=[],y=[],_=[],m=[];for(let p=0;p<d;p++){let M=p*a-o;for(let T=0;T<h;T++){let g=T*c-r;y.push(g,-M,0),_.push(0,0,1),m.push(T/l),m.push(1-p/u)}}for(let p=0;p<u;p++)for(let M=0;M<l;M++){let T=M+h*p,g=M+h*(p+1),S=M+1+h*(p+1),b=M+1+h*p;x.push(T,g,b),x.push(g,S,b)}this.setIndex(x),this.setAttribute("position",new dt(y,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Pr=class i extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(o+l,Math.PI),h=0,d=[],c=new le,a=new le,x=[],y=[],_=[],m=[];for(let p=0;p<=n;p++){let M=[],T=p/n,g=o+T*l,S=e*Math.cos(g),b=Math.sqrt(e*e-S*S),f=0;p===0&&o===0?f=.5/t:p===n&&u===Math.PI&&(f=-.5/t);for(let w=0;w<=t;w++){let D=w/t,I=s+D*r;c.x=-b*Math.cos(I),c.y=S,c.z=b*Math.sin(I),y.push(c.x,c.y,c.z),a.copy(c).normalize(),_.push(a.x,a.y,a.z),m.push(D+f,1-T),M.push(h++)}d.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let T=d[p][M+1],g=d[p][M],S=d[p+1][M],b=d[p+1][M+1];(p!==0||o>0)&&x.push(T,g,b),(p!==n-1||u<Math.PI)&&x.push(g,S,b)}this.setIndex(x),this.setAttribute("position",new dt(y,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(au(s))s.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(au(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=ys(i[t]);for(let s in n)e[s]=n[s]}return e}function au(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ld(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var Ju={clone:ys,merge:Mn},Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=Ld(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new le().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qa=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Xa=class extends hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ya=class extends hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Za=class extends Gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ul,endingEnd:Ul}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,l=s[r],u=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Fl:r=e,l=2*t-n;break;case Ol:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Fl:o=e,u=2*n-t;break;case Ol:o=1,u=n+s[1]-s[0];break;default:o=e-1,u=t}let h=(n-t)*.5,d=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(u-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,d=this._offsetPrev,c=this._offsetNext,a=this._weightPrev,x=this._weightNext,y=(n-t)/(s-t),_=y*y,m=_*y,p=-a*m+2*a*_-a*y,M=(1+a)*m+(-1.5-2*a)*_+(-.5+a)*y+1,T=(-1-x)*m+(1.5+x)*_+.5*y,g=x*m-x*_;for(let S=0;S!==l;++S)r[S]=p*o[d+S]+M*o[h+S]+T*o[u+S]+g*o[c+S];return r}},Ja=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,d=(n-t)/(s-t),c=1-d;for(let a=0;a!==l;++a)r[a]=o[h+a]*c+o[u+a]*d;return r}},$a=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ka=class extends Gi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=e*l,h=u-l,d=this.inTangents,c=this.outTangents;if(!d||!c){let y=(n-t)/(s-t),_=1-y;for(let m=0;m!==l;++m)r[m]=o[h+m]*_+o[u+m]*y;return r}let a=l*2,x=e-1;for(let y=0;y!==l;++y){let _=o[h+y],m=o[u+y],p=x*a+y*2,M=c[p],T=c[p+1],g=e*a+y*2,S=d[g],b=d[g+1],f=Fd(n,t,M,S,s);r[y]=$u(f,_,T,b,m)}return r}};function $u(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ud(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Fd(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let l=$u(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let u=Ud(r,e,t,n,s);if(Math.abs(u)<1e-10)break;r=Math.max(0,Math.min(1,r-l/u))}return r}var Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zs(t,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zs(e.times,Array),values:zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Sa(e.settings)&&(n.settings={inTangents:zs(e.settings.inTangents,Array),outTangents:zs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ka(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case Oa:t=this.InterpolantFactoryMethodLinear;break;case Aa:t=this.InterpolantFactoryMethodSmooth;break;case Nl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ht("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Aa;case this.InterpolantFactoryMethodBezier:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Sa(this.settings)&&(ou(this.settings.inTangents,e),ou(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Sa(this.settings)&&(lu(this.settings.inTangents,e),lu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==r;l++){let u=n[l];if(typeof u=="number"&&isNaN(u)){ct("KeyframeTrack: Time is not a valid number.",this,l,u),e=!1;break}if(o!==null&&o>u){ct("KeyframeTrack: Out of order keys.",this,l,u,o),e=!1;break}o=u}if(s!==void 0&&cd(s))for(let l=0,u=s.length;l!==u;++l){let h=s[l];if(isNaN(h)){ct("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Aa,r=e.length-1,o=1;for(let l=1;l<r;++l){let u=!1,h=e[l],d=e[l+1];if(h!==d&&(l!==1||h!==e[0]))if(s)u=!0;else{let c=l*n,a=c-n,x=c+n;for(let y=0;y!==n;++y){let _=t[c+y];if(_!==t[a+y]||_!==t[x+y]){u=!0;break}}}if(u){if(l!==o){e[o]=e[l];let c=l*n,a=o*n;for(let x=0;x!==n;++x)t[a+x]=t[c+x]}++o}}if(r>0){e[o]=e[r];for(let l=r*n,u=o*n,h=0;h!==n;++h)t[u+h]=t[l+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ou(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function lu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Oa;var Wi=class extends Dn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=gr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};Qa.prototype.ValueTypeName="color";var ja=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};ja.prototype.ValueTypeName="number";var eo=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,u=(n-t)/(s-t),h=e*l;for(let d=h+l;h!==d;h+=4)_t.slerpFlat(r,0,o,h-l,o,h,u);return r}},Ir=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new eo(this.times,this.values,this.getValueSize(),e)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Dn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=gr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Dn{constructor(e,t,n,s){super(e,t,n,s)}};to.prototype.ValueTypeName="vector";var no=class{constructor(e,t,n){let s=this,r=!1,o=0,l=0,u,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,l),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),u?u(d):d},this.setURLModifier=function(d){return u=d,this},this.addHandler=function(d,c){return h.push(d,c),this},this.removeHandler=function(d){let c=h.indexOf(d);return c!==-1&&h.splice(c,2),this},this.getHandler=function(d){for(let c=0,a=h.length;c<a;c+=2){let x=h[c],y=h[c+1];if(x.global&&(x.lastIndex=0),x.test(d))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ku=new no,io=class{constructor(e){this.manager=e!==void 0?e:Ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};io.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa=new le,Ta=new _t,ai=new le,ps=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wa,Ta,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ta,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wa,Ta,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ta,ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zi=new le,cu=new gt,uu=new gt,hn=class extends ps{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,cu,uu),t.subVectors(uu,cu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let u=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/u,t-=o.offsetY*n/h,s*=o.width/u,n*=o.height/h}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var $s=class extends ps{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,l=s+t,u=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,l-=d*this.view.offsetY,u=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Gn=class extends Dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Hs=-90,Vs=1,Xi=class extends Vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(Hs,Vs,e,t);s.layers=this.layers,this.add(s);let r=new hn(Hs,Vs,e,t);r.layers=this.layers,this.add(r);let o=new hn(Hs,Vs,e,t);o.layers=this.layers,this.add(o);let l=new hn(Hs,Vs,e,t);l.layers=this.layers,this.add(l);let u=new hn(Hs,Vs,e,t);u.layers=this.layers,this.add(u);let h=new hn(Hs,Vs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,l,u]=t;for(let h of t)this.remove(h);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,u,h,d]=this.children,c=e.getRenderTarget(),a=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(c,a,x),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},so=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var mc="\\[\\]\\.:\\/",Od=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",Bd="[^"+mc.replace("\\.","")+"]",kd=/((?:WC+[\/:])*)/.source.replace("WC",gc),zd=/(WCOD+)?/.source.replace("WCOD",Bd),Hd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),Vd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),Gd=new RegExp("^"+kd+zd+Hd+Vd+"$"),Wd=["material","materials","bones","map"],Ea=["__proto__","constructor","prototype"],Bl=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Od,"")}static parseTrackName(e){let t=Gd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Wd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===t||l.uuid===t)return l;let u=n(l.children);if(u)return u}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ea.includes(n)||Ea.includes(t.objectIndex)||Ea.includes(s)||Ea.includes(r)){ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}u=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(u=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Bl;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tv=new Float32Array(1);var hu=new ot,Lr=class{constructor(e,t,n=0,s=1/0){this.ray=new Sr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hu),this}intersectObject(e,t=!0,n=[]){return kl(e,this,n,t),n.sort(du),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)kl(e[s],this,n,t);return n.sort(du),n}};function du(i,e){return i.distance-e.distance}function kl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)kl(r[o],e,t,!0)}}var zl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function vc(i,e,t,n){let s=qd(n);switch(t){case ac:return i*e;case Or:return i*e/s.components*s.byteLength;case co:return i*e/s.components*s.byteLength;case Zi:return i*e*2/s.components*s.byteLength;case uo:return i*e*2/s.components*s.byteLength;case oc:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case ho:return i*e*4/s.components*s.byteLength;case Br:case kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zr:case Hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:case go:return Math.max(i,16)*Math.max(e,8)/4;case fo:case mo:return Math.max(i,8)*Math.max(e,8)/2;case vo:case xo:case _o:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yo:case Vr:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oo:case Bo:case ko:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zo:case Ho:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gr:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qd(i){switch(i){case wn:case nc:return{byteLength:1,components:1};case js:case ic:case Fn:return{byteLength:2,components:1};case oo:case lo:return{byteLength:2,components:4};case Nn:case ao:case Un:return{byteLength:4,components:1};case sc:case rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yh(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jd(i){let e=new WeakMap;function t(u,h){let d=u.array,c=u.usage,a=d.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,d,c),u.onUploadCallback();let y;if(d instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)y=i.HALF_FLOAT;else if(d instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=i.SHORT;else if(d instanceof Uint32Array)y=i.UNSIGNED_INT;else if(d instanceof Int32Array)y=i.INT;else if(d instanceof Int8Array)y=i.BYTE;else if(d instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:u.version,size:a}}function n(u,h,d){let c=h.array,a=h.updateRanges;if(i.bindBuffer(d,u),a.length===0)i.bufferSubData(d,0,c);else{a.sort(s);let x=0;for(let y=1;y<a.length;y++){let _=a[x],m=a[y];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++x,a[x]=m)}a.length=x+1;for(let y=0,_=a.length;y<_;y++){let m=a[y];i.bufferSubData(d,m.start*c.BYTES_PER_ELEMENT,c,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(u,h){return u.start-h.start}function r(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);let h=e.get(u);h&&(i.deleteBuffer(h.buffer),e.delete(u))}function l(u,h){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let c=e.get(u);(!c||c.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let d=e.get(u);if(d===void 0)e.set(u,t(u,h));else if(d.version<u.version){if(d.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,u,h),d.version=u.version}}return{get:r,remove:o,update:l}}var ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tf=`#ifdef USE_ALPHAHASH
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
#endif`,nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,of=`#ifdef USE_AOMAP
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
#endif`,lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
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
#endif`,uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pf=`#ifdef USE_IRIDESCENCE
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
#endif`,mf=`#ifdef USE_BUMPMAP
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wf=`#define PI 3.141592653589793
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
} // validated`,Tf=`vec3 transformedNormal = objectNormal;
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
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",If=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hf=`#ifdef USE_GRADIENTMAP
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
}`,Vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Xf=`#ifdef USE_ANISOTROPY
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
#endif`,Yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kf=`PhysicalMaterial material;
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
#endif`,Qf=`uniform sampler2D dfgLUT;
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
}`,jf=`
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,np=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,up=`#if defined( USE_POINTS_UV )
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
#endif`,hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pp=`#if defined( USE_MORPHCOLORS )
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
#endif`,mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`#ifdef USE_MORPHTARGETS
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
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sp=`#ifdef USE_NORMALMAP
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kp=`float getShadowMask() {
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
}`,zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tm=`uniform sampler2D t2D;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform float backgroundBlurriness;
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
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
}`,om=`#if DEPTH_PACKING == 3200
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
}`,lm=`#define DISTANCE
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
}`,cm=`#define DISTANCE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`uniform float scale;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 diffuse;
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
}`,gm=`#define LAMBERT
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
}`,vm=`#define LAMBERT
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
}`,xm=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,Mm=`#define NORMAL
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
}`,bm=`#define PHONG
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
}`,Sm=`#define PHONG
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
}`,wm=`#define STANDARD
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
}`,Tm=`#define STANDARD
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
}`,Em=`#define TOON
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
}`,Am=`#define TOON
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
}`,Rm=`uniform float size;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Im=`uniform vec3 color;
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
}`,Lm=`uniform float rotation;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:ef,alphahash_pars_fragment:tf,alphamap_fragment:nf,alphamap_pars_fragment:sf,alphatest_fragment:rf,alphatest_pars_fragment:af,aomap_fragment:of,aomap_pars_fragment:lf,batching_pars_vertex:cf,batching_vertex:uf,begin_vertex:hf,beginnormal_vertex:df,bsdfs:ff,iridescence_fragment:pf,bumpmap_pars_fragment:mf,clipping_planes_fragment:gf,clipping_planes_pars_fragment:vf,clipping_planes_pars_vertex:xf,clipping_planes_vertex:yf,color_fragment:_f,color_pars_fragment:Mf,color_pars_vertex:bf,color_vertex:Sf,common:wf,defaultnormal_vertex:Tf,displacementmap_pars_vertex:Ef,displacementmap_vertex:Af,emissivemap_fragment:Rf,emissivemap_pars_fragment:Cf,colorspace_fragment:Pf,colorspace_pars_fragment:If,envmap_fragment:Lf,envmap_common_pars_fragment:Df,envmap_pars_fragment:Nf,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:Xf,envmap_vertex:Ff,fog_vertex:Of,fog_pars_vertex:Bf,fog_fragment:kf,fog_pars_fragment:zf,gradientmap_pars_fragment:Hf,lightmap_pars_fragment:Vf,lights_lambert_fragment:Gf,lights_lambert_pars_fragment:Wf,lights_pars_begin:qf,lights_toon_fragment:Yf,lights_toon_pars_fragment:Zf,lights_phong_fragment:Jf,lights_phong_pars_fragment:$f,lights_physical_fragment:Kf,lights_physical_pars_fragment:Qf,lights_fragment_begin:jf,lights_fragment_maps:ep,lights_fragment_end:tp,lightprobes_pars_fragment:np,logdepthbuf_fragment:ip,logdepthbuf_pars_fragment:sp,logdepthbuf_pars_vertex:rp,logdepthbuf_vertex:ap,map_fragment:op,map_pars_fragment:lp,map_particle_fragment:cp,map_particle_pars_fragment:up,metalnessmap_fragment:hp,metalnessmap_pars_fragment:dp,morphinstance_vertex:fp,morphcolor_vertex:pp,morphnormal_vertex:mp,morphtarget_pars_vertex:gp,morphtarget_vertex:vp,normal_fragment_begin:xp,normal_fragment_maps:yp,normal_pars_fragment:_p,normal_pars_vertex:Mp,normal_vertex:bp,normalmap_pars_fragment:Sp,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Tp,clearcoat_pars_fragment:Ep,iridescence_pars_fragment:Ap,opaque_fragment:Rp,packing:Cp,premultiplied_alpha_fragment:Pp,project_vertex:Ip,dithering_fragment:Lp,dithering_pars_fragment:Dp,roughnessmap_fragment:Np,roughnessmap_pars_fragment:Up,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:Op,shadowmap_vertex:Bp,shadowmask_pars_fragment:kp,skinbase_vertex:zp,skinning_pars_vertex:Hp,skinning_vertex:Vp,skinnormal_vertex:Gp,specularmap_fragment:Wp,specularmap_pars_fragment:qp,tonemapping_fragment:Xp,tonemapping_pars_fragment:Yp,transmission_fragment:Zp,transmission_pars_fragment:Jp,uv_pars_fragment:$p,uv_pars_vertex:Kp,uv_vertex:Qp,worldpos_vertex:jp,background_vert:em,background_frag:tm,backgroundCube_vert:nm,backgroundCube_frag:im,cube_vert:sm,cube_frag:rm,depth_vert:am,depth_frag:om,distance_vert:lm,distance_frag:cm,equirect_vert:um,equirect_frag:hm,linedashed_vert:dm,linedashed_frag:fm,meshbasic_vert:pm,meshbasic_frag:mm,meshlambert_vert:gm,meshlambert_frag:vm,meshmatcap_vert:xm,meshmatcap_frag:ym,meshnormal_vert:_m,meshnormal_frag:Mm,meshphong_vert:bm,meshphong_frag:Sm,meshphysical_vert:wm,meshphysical_frag:Tm,meshtoon_vert:Em,meshtoon_frag:Am,points_vert:Rm,points_frag:Cm,shadow_vert:Pm,shadow_frag:Im,sprite_vert:Lm,sprite_frag:Dm},_s=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new di(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ms});r.uniforms.tEquirect.value=t;let o=new lt(s,r),l=t.minFilter;return t.minFilter===vs&&(t.minFilter=dn),new Xi(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Xo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xi(1,10,null),this._boxMesh=new lt(new di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ci||e.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yo(i,e,t){return new _s(i,{minFilter:vs,generateMipmaps:e,type:Fn,colorSpace:vr,depthBuffer:t})}function tr(i,e,t){return new Kt({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:cn,blending:ms,depthTest:!1,depthWrite:!1})}function Qu(i){return tr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ju(i){return tr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Nm=256,eh=256,Um=512,_c=class{constructor(e){this._cubeMapGenerator=new Xo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Go(6/r),16),Nm),l=Math.min(2*o,eh),u=2/l,h=2/o,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-u*u/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Yo(o,!1,!1),n.texture.minFilter=dn);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Fm());let a=this._blurMaterial.uniforms;return a.envMap.value=c.texture,a.falloff.value=-.5/(d*d),a.level.value=Math.log2(c.width/l),a.sourceSize.value=l,a.radius.value=o>16?Math.ceil(4*d/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ci||e.mapping===Yi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Go(s),eh),Um);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Fm(){return tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var $e={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},gi={basic:{uniforms:Mn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Mn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Mn([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Mn([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Mn([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new vt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Mn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Mn([$e.points,$e.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Mn([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Mn([$e.common,$e.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Mn([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Mn([$e.sprite,$e.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Mn([$e.common,$e.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Mn([$e.lights,$e.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};gi.physical={uniforms:Mn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var Wo={r:0,b:0,g:0},Om=new ot,_h=new pt;_h.set(-1,0,0,0,1,0,0,0,1);function Bm(i,e,t,n,s,r){let o=new vt(0),l=s===!0?0:1,u,h,d=null,c=0,a=null,x=new WeakMap,y=null;function _(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let f=b.mapping;(f===Ci||f===Yi||f===Ur||f===Fr)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(S):b=e.get(b)}return b}function m(S){let b=S.background,f=x.get(S);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},x.set(S,f));let w=S.backgroundBlurriness;if(f.texture!==b||f.version!==b.pmremVersion||f.blurriness!==w){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;y===null&&(y=new _c(i)),f.renderTarget=y.fromTexture(b,w,f.renderTarget),f.texture!==b&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),b.addEventListener("dispose",f.onTextureDispose),f.texture=b),f.version=b.pmremVersion,f.blurriness=w}return f.renderTarget.texture}function p(S){let b=!1,f=_(S);f===null?T(o,l):f&&f.isColor&&(T(f,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(S,b){let f=_(b);f&&f.isCubeTexture?(h===void 0&&(h=new lt(new di(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:ys(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=f,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(b.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(_h),h.material.toneMapped=bt.getTransfer(f.colorSpace)!==Lt,(d!==f||c!==f.version||a!==i.toneMapping)&&(h.material.needsUpdate=!0,d=f,c=f.version,a=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):f&&f.isTexture&&(u===void 0&&(u=new lt(new ln(2,2),new Kt({name:"BackgroundMaterial",uniforms:ys(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=f,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.toneMapped=bt.getTransfer(f.colorSpace)!==Lt,f.matrixAutoUpdate===!0&&f.updateMatrix(),u.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||c!==f.version||a!==i.toneMapping)&&(u.material.needsUpdate=!0,d=f,c=f.version,a=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null))}function T(S,b){S.getRGB(Wo,pc(i)),t.buffers.color.setClear(Wo.r,Wo.g,Wo.b,b,r)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),x=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),l=b,T(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,T(o,l)},render:p,addToRenderList:M,dispose:g}}function km(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=a(null),r=s,o=!1;function l(X,V,B,H,$){let ue=!1,C=c(X,H,B,V);r!==C&&(r=C,h(r.object)),ue=x(X,H,B,$),ue&&y(X,H,B,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(ue||o)&&(o=!1,g(X,V,B,H),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function u(){return i.createVertexArray()}function h(X){return i.bindVertexArray(X)}function d(X){return i.deleteVertexArray(X)}function c(X,V,B,H){let $=H.wireframe===!0,ue=n[V.id];ue===void 0&&(ue={},n[V.id]=ue);let C=X.isInstancedMesh===!0?X.id:0,F=ue[C];F===void 0&&(F={},ue[C]=F);let ne=F[B.id];ne===void 0&&(ne={},F[B.id]=ne);let z=ne[$];return z===void 0&&(z=a(u()),ne[$]=z),z}function a(X){let V=[],B=[],H=[];for(let $=0;$<t;$++)V[$]=0,B[$]=0,H[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:B,attributeDivisors:H,object:X,attributes:{},index:null}}function x(X,V,B,H){let $=r.attributes,ue=V.attributes,C=0,F=B.getAttributes();for(let ne in F)if(F[ne].location>=0){let ge=$[ne],Ce=ue[ne];if(Ce===void 0&&(ne==="instanceMatrix"&&X.instanceMatrix&&(Ce=X.instanceMatrix),ne==="instanceColor"&&X.instanceColor&&(Ce=X.instanceColor)),ge===void 0||ge.attribute!==Ce||Ce&&ge.data!==Ce.data)return!0;C++}return r.attributesNum!==C||r.index!==H}function y(X,V,B,H){let $={},ue=V.attributes,C=0,F=B.getAttributes();for(let ne in F)if(F[ne].location>=0){let ge=ue[ne];ge===void 0&&(ne==="instanceMatrix"&&X.instanceMatrix&&(ge=X.instanceMatrix),ne==="instanceColor"&&X.instanceColor&&(ge=X.instanceColor));let Ce={};Ce.attribute=ge,ge&&ge.data&&(Ce.data=ge.data),$[ne]=Ce,C++}r.attributes=$,r.attributesNum=C,r.index=H}function _(){let X=r.newAttributes;for(let V=0,B=X.length;V<B;V++)X[V]=0}function m(X){p(X,0)}function p(X,V){let B=r.newAttributes,H=r.enabledAttributes,$=r.attributeDivisors;B[X]=1,H[X]===0&&(i.enableVertexAttribArray(X),H[X]=1),$[X]!==V&&(i.vertexAttribDivisor(X,V),$[X]=V)}function M(){let X=r.newAttributes,V=r.enabledAttributes;for(let B=0,H=V.length;B<H;B++)V[B]!==X[B]&&(i.disableVertexAttribArray(B),V[B]=0)}function T(X,V,B,H,$,ue,C){C===!0?i.vertexAttribIPointer(X,V,B,$,ue):i.vertexAttribPointer(X,V,B,H,$,ue)}function g(X,V,B,H){_();let $=H.attributes,ue=B.getAttributes(),C=V.defaultAttributeValues;for(let F in ue){let ne=ue[F];if(ne.location>=0){let z=$[F];if(z===void 0&&(F==="instanceMatrix"&&X.instanceMatrix&&(z=X.instanceMatrix),F==="instanceColor"&&X.instanceColor&&(z=X.instanceColor)),z!==void 0){let ge=z.normalized,Ce=z.itemSize,oe=e.get(z);if(oe===void 0)continue;let se=oe.buffer,P=oe.type,k=oe.bytesPerElement,Y=P===i.INT||P===i.UNSIGNED_INT||z.gpuType===ao;if(z.isInterleavedBufferAttribute){let R=z.data,Z=R.isInterleavedBuffer===!0?R.stride:R.itemSize,ce=z.offset;if(R.isInstancedInterleavedBuffer||R.isInstancedBufferAttribute){for(let j=0;j<ne.locationSize;j++)p(ne.location+j,R.meshPerAttribute);X.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let j=0;j<ne.locationSize;j++)m(ne.location+j);i.bindBuffer(i.ARRAY_BUFFER,se);for(let j=0;j<ne.locationSize;j++)T(ne.location+j,Ce/ne.locationSize,P,ge,Z*k,(ce+Ce/ne.locationSize*j)*k,Y)}else{if(z.isInstancedBufferAttribute){for(let R=0;R<ne.locationSize;R++)p(ne.location+R,z.meshPerAttribute);X.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let R=0;R<ne.locationSize;R++)m(ne.location+R);i.bindBuffer(i.ARRAY_BUFFER,se);for(let R=0;R<ne.locationSize;R++)T(ne.location+R,Ce/ne.locationSize,P,ge,Ce*k,Ce/ne.locationSize*R*k,Y)}}else if(C!==void 0){let ge=C[F];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(ne.location,ge);break;case 3:i.vertexAttrib3fv(ne.location,ge);break;case 4:i.vertexAttrib4fv(ne.location,ge);break;default:i.vertexAttrib1fv(ne.location,ge)}}}}M()}function S(){D();for(let X in n){let V=n[X];for(let B in V){let H=V[B];for(let $ in H){let ue=H[$];for(let C in ue)d(ue[C].object),delete ue[C];delete H[$]}}delete n[X]}}function b(X){if(n[X.id]===void 0)return;let V=n[X.id];for(let B in V){let H=V[B];for(let $ in H){let ue=H[$];for(let C in ue)d(ue[C].object),delete ue[C];delete H[$]}}delete n[X.id]}function f(X){for(let V in n){let B=n[V];for(let H in B){let $=B[H];if($[X.id]===void 0)continue;let ue=$[X.id];for(let C in ue)d(ue[C].object),delete ue[C];delete $[X.id]}}}function w(X){for(let V in n){let B=n[V],H=X.isInstancedMesh===!0?X.id:0,$=B[H];if($!==void 0){for(let ue in $){let C=$[ue];for(let F in C)d(C[F].object),delete C[F];delete $[ue]}delete B[H],Object.keys(B).length===0&&delete n[V]}}}function D(){I(),o=!0,r!==s&&(r=s,h(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:I,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function zm(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function o(u,h,d){d!==0&&(i.drawArraysInstanced(n,u,h,d),t.update(h,n,d))}function l(u,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,d);let a=0;for(let x=0;x<d;x++)a+=h[x];t.update(a,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Hm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==ei&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let w=f===Fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==wn&&f!==Un&&!w&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",d=u(h);d!==h&&(ht("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),a=t.logarithmicDepthBuffer===!0&&c===!1;t.reversedDepthBuffer===!0&&c===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&c===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:o,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:a,reversedDepthBuffer:c,maxTextures:x,maxVertexTextures:y,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:g,maxSamples:S,samples:b}}function Vm(i){let e=this,t=null,n=0,s=!1,r=!1,o=new In,l=new pt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(c,a){let x=c.length!==0||a||n!==0||s;return s=a,n=c.length,x},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,a){t=d(c,a,0)},this.setState=function(c,a,x){let y=c.clippingPlanes,_=c.clipIntersection,m=c.clipShadows,p=i.get(c);if(!s||y===null||y.length===0||r&&!m)r?d(null):h();else{let M=r?0:n,T=M*4,g=p.clippingState||null;u.value=g,g=d(y,a,T,x);for(let S=0;S!==T;++S)g[S]=t[S];p.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(c,a,x,y){let _=c!==null?c.length:0,m=null;if(_!==0){if(m=u.value,y!==!0||m===null){let p=x+_*4,M=a.matrixWorldInverse;l.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,g=x;T!==_;++T,g+=4)o.copy(c[T]).applyMatrix4(M,l),o.normal.toArray(m,g),m[g+3]=o.constant}u.value=m,u.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var th=256,Gm=3,Wm=20,Mh=256,bh=16,qm=3,Xm=new le,Ym=new vt,Zo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:l=Xm}=r,u=this._renderer;this._setSize(o);let h=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let c=u.autoClear,a=u.autoClearColor,x=u.autoClearDepth,y=u.autoClearStencil,_=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,_===null&&(e.background=u.getClearColor(Ym));let m=new Xi(n,s,d);return m.position.copy(l),m.update(u,e),u.autoClear=c,u.autoClearColor=a,u.autoClearDepth=x,u.autoClearStencil=y,e.background=_,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(th,Go(e))}_fromTexture(e,t){e.mapping===Ci||e.mapping===Yi?this._setSize(e.image.length===0?th:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yo(e,!1,!1),n=Math.log2(e)-Gm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Zm(),this._integrationMaterial=Jm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bh);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-qm)r.roughness.value=l,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let u=l>0?Math.log2(t)+.5*Math.log2(6/(Mh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=u,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=$m());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Zm(){return tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mh}u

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
	`)}function Jm(){return tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bh}},`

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
	`)}function $m(){return tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wm}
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
	`)}function Km(i){let e=new WeakMap,t=new WeakMap,n=null;function s(a,x=!1){return a==null?null:x?o(a):r(a)}function r(a){if(a&&a.isTexture){let x=a.mapping;if(x===Ur||x===Fr)if(e.has(a)){let y=e.get(a).texture;return l(y,a.mapping)}else{let y=a.image;if(y&&y.height>0){let _=new _s(y.height);return _.fromEquirectangularTexture(i,a),e.set(a,_),a.addEventListener("dispose",h),l(_.texture,a.mapping)}else return null}}return a}function o(a){if(a&&a.isTexture&&a.isPMREMTexture!==!0){let x=a.mapping,y=x===Ur||x===Fr,_=x===Ci||x===Yi;if(y||_){let m=t.get(a),p=m!==void 0?m.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return n===null&&(n=new Zo(i)),m=y?n.fromEquirectangular(a,m):n.fromCubemap(a,m),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),m.texture;if(m!==void 0)return m.texture;{let M=a.image;return y&&M&&M.height>0||_&&M&&u(M)?(n===null&&(n=new Zo(i)),m=y?n.fromEquirectangular(a):n.fromCubemap(a),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),a.addEventListener("dispose",d),m.texture):null}}}return a}function l(a,x){return x===Ur?a.mapping=Ci:x===Fr&&(a.mapping=Yi),a}function u(a){let x=0,y=6;for(let _=0;_<y;_++)a[_]!==void 0&&x++;return x===y}function h(a){let x=a.target;x.removeEventListener("dispose",h);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function d(a){let x=a.target;x.removeEventListener("dispose",d);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function c(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:c}}function Qm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&li("WebGLRenderer: "+n+" extension not supported."),s}}}function jm(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(y=>delete s[y]);function l(y){u(y.target)}function u(y){y.index!==null&&e.remove(y.index);for(let m in y.attributes)e.remove(y.attributes[m]);y.removeEventListener("dispose",l),delete s[y.id],o.unregister(y);let _=r.get(y);_&&(e.remove(_),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function h(y,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function d(y){let _=y.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function c(y){let _=y.index,m=y.attributes.position,p=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,T=m.count>=65535?us:cs,g=new T(Math.ceil(M/3)*6,1),S=g.array;if(_!==null){let f=_.array;p=_.version;for(let w=0,D=0;w<M;w+=3){let I=f[w+0],X=f[w+1],V=f[w+2];S[D++]=I,S[D++]=X,S[D++]=X,S[D++]=V,S[D++]=V,S[D++]=I}}else{p=m.version;for(let f=0,w=0;f<M;f+=3){let D=f+0,I=f+1,X=f+2;S[w++]=D,S[w++]=I,S[w++]=I,S[w++]=X,S[w++]=X,S[w++]=D}}g.version=p;let b=r.get(y);b&&e.remove(b),r.set(y,g)}function a(y){let _=r.get(y);if(_){let m=y.index;m!==null&&_.version<m.version&&c(y)}else c(y);return r.get(y)}function x(){for(let y in s){let _=s[y].deref();_!==void 0&&u(_)}}return{get:h,update:d,getWireframeAttribute:a,dispose:x}}function e0(i,e,t){let n;function s(c){n=c}let r,o;function l(c){r=c.type,o=c.bytesPerElement}function u(c,a){i.drawElements(n,a,r,c*o),t.update(a,n,1)}function h(c,a,x){x!==0&&(i.drawElementsInstanced(n,a,r,c*o,x),t.update(a,n,x))}function d(c,a,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,a,0,r,c,0,x);let _=0;for(let m=0;m<x;m++)_+=a[m];t.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function t0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:ct("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function n0(i,e,t){let n=new WeakMap,s=new Ot;function r(o,l,u){let h=o.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,c=d!==void 0?d.length:0,a=n.get(l);if(a===void 0||a.count!==c){let D=function(){f.dispose(),n.delete(l),l.removeEventListener("dispose",D)};a!==void 0&&a.texture.dispose();let x=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],T=0;x===!0&&(T=1),y===!0&&(T=2),_===!0&&(T=3);let g=l.attributes.position.count*T,S=1;g>e.maxTextureSize&&(S=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let b=new Float32Array(g*S*4*c),f=new Mr(b,g,S,c);f.type=Un,f.needsUpdate=!0;let w=T*4;for(let I=0;I<c;I++){let X=m[I],V=p[I],B=M[I],H=g*S*4*I;for(let $=0;$<X.count;$++){let ue=$*w;x===!0&&(s.fromBufferAttribute(X,$),b[H+ue+0]=s.x,b[H+ue+1]=s.y,b[H+ue+2]=s.z,b[H+ue+3]=0),y===!0&&(s.fromBufferAttribute(V,$),b[H+ue+4]=s.x,b[H+ue+5]=s.y,b[H+ue+6]=s.z,b[H+ue+7]=0),_===!0&&(s.fromBufferAttribute(B,$),b[H+ue+8]=s.x,b[H+ue+9]=s.y,b[H+ue+10]=s.z,b[H+ue+11]=B.itemSize===4?s.w:1)}}a={count:c,texture:f,size:new gt(g,S)},n.set(l,a),l.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let x=0;for(let _=0;_<h.length;_++)x+=h[_];let y=l.morphTargetsRelative?1:1-x;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",a.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",a.size)}return{update:r}}function i0(i,e,t,n,s){let r=new WeakMap;function o(h){let d=s.render.frame,c=h.geometry,a=e.get(h,c);if(r.get(a)!==d&&(e.update(a),r.set(a,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),r.get(h)!==d&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let x=h.skeleton;r.get(x)!==d&&(x.update(),r.set(x,d))}return a}function l(){r=new WeakMap}function u(h){let d=h.target;d.removeEventListener("dispose",u),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:l}}var s0={[Yl]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[Jl]:"CINEON_TONE_MAPPING",[$l]:"ACES_FILMIC_TONE_MAPPING",[Ql]:"AGX_TONE_MAPPING",[jl]:"NEUTRAL_TONE_MAPPING",[Kl]:"CUSTOM_TONE_MAPPING"};function r0(i,e,t,n,s,r){let o=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,u=null,h=null,d=new Dt;d.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new dt([0,2,0,0,2,0],2));let c=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),a=new lt(d,c),x=new $s(-1,1,1,-1,0,1),y=null,_=null,m=!1,p,M=null,T=[],g=!1,S=performance.now();this.setSize=function(b,f){o.setSize(b,f),l!==null&&l.setSize(b,f),u!==null&&u.setSize(b,f);for(let w=0;w<T.length;w++){let D=T[w];D.setSize&&D.setSize(b,f)}},this.setEffects=function(b){T=b,g=T.length>0&&T[0].isRenderPass===!0;let f=o.width,w=o.height;T.length>0&&l===null&&(l=new pn(f,w,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),u=new pn(f,w,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&T.some(I=>I.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&h===null&&(h=new jn(f,w),r===!0&&(h.format=pi,h.type=xs)),o.dispose(),o.depthTexture=D?h:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let I=0;I<T.length;I++){let X=T[I];X.setSize&&X.setSize(f,w),D&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(h)}},this.begin=function(b,f){if(m||b.toneMapping===Wn&&T.length===0)return!1;if(M=f,f!==null){let w=f.width,D=f.height;(o.width!==w||o.height!==D)&&this.setSize(w,D)}return g===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=Wn,!0},this.hasRenderPass=function(){return g},this.end=function(b){b.toneMapping=p,m=!0;let f=performance.now(),w=(f-S)/1e3;S=f;let D=o,I=l;for(let X=0;X<T.length;X++){let V=T[X];V.enabled!==!1&&(V.render(b,I,D,w),V.needsSwap!==!1&&(D=I,I=I===l?u:l))}if(y!==b.outputColorSpace||_!==b.toneMapping){y=b.outputColorSpace,_=b.toneMapping,c.defines={},bt.getTransfer(y)===Lt&&(c.defines.SRGB_TRANSFER="");let X=s0[_];X&&(c.defines[X]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(M),b.render(a,x),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h!==null&&h.dispose(),d.dispose(),c.dispose()}}var Sh=new fn,wh=new jn(1,1),Th=new Tr(1),Eh=new Mr,Ah=new Ha,Rh=new wr,nh=[],ih=[],sh=new Float32Array(16),rh=new Float32Array(9),ah=new Float32Array(4);function nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=nh[s];if(r===void 0&&(r=new Float32Array(s),nh[s]=r),e!==0){n.toArray(r,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(r,l)}return r}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $o(i,e){let t=ih[e];t===void 0&&(t=new Int32Array(e),ih[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function a0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function o0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function l0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function u0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;ah.set(n),i.uniformMatrix2fv(this.addr,!1,ah),rn(t,n)}}function h0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;rh.set(n),i.uniformMatrix3fv(this.addr,!1,rh),rn(t,n)}}function d0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(sn(t,n))return;sh.set(n),i.uniformMatrix4fv(this.addr,!1,sh),rn(t,n)}}function f0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function m0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function g0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function v0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function x0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function _0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function Ko(i){return i.version===0&&(i.compareFunction=uc,i.needsUpdate=!0),i}function M0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ko(wh):r=Sh,t.setTexture2D(e||r,s)}function b0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ah,s)}function S0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ko(Th):r=Rh,t.setTextureCube(e||r,s)}function w0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Eh,s)}function T0(i){switch(i){case 5126:return a0;case 35664:return o0;case 35665:return l0;case 35666:return c0;case 35674:return u0;case 35675:return h0;case 35676:return d0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return v0;case 36294:return x0;case 36295:return y0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return M0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return w0}}function E0(i,e){i.uniform1fv(this.addr,e)}function A0(i,e){let t=nr(e,this.size,2);i.uniform2fv(this.addr,t)}function R0(i,e){let t=nr(e,this.size,3);i.uniform3fv(this.addr,t)}function C0(i,e){let t=nr(e,this.size,4);i.uniform4fv(this.addr,t)}function P0(i,e){let t=nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function I0(i,e){let t=nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function L0(i,e){let t=nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function D0(i,e){i.uniform1iv(this.addr,e)}function N0(i,e){i.uniform2iv(this.addr,e)}function U0(i,e){i.uniform3iv(this.addr,e)}function F0(i,e){i.uniform4iv(this.addr,e)}function O0(i,e){i.uniform1uiv(this.addr,e)}function B0(i,e){i.uniform2uiv(this.addr,e)}function k0(i,e){i.uniform3uiv(this.addr,e)}function z0(i,e){i.uniform4uiv(this.addr,e)}function H0(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ko(wh):o=Sh;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,r[l])}function V0(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ah,r[o])}function G0(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ko(Th):o=Rh;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,r[l])}function W0(i,e,t){let n=this.cache,s=e.length,r=$o(t,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Eh,r[o])}function q0(i){switch(i){case 5126:return E0;case 35664:return A0;case 35665:return R0;case 35666:return C0;case 35674:return P0;case 35675:return I0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return N0;case 35668:case 35672:return U0;case 35669:case 35673:return F0;case 5125:return O0;case 36294:return B0;case 36295:return k0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return W0}}var Mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=T0(t.type)}},bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q0(t.type)}},Sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},xc=/(\w+)(\])?(\[|\.)?/g;function oh(i,e){i.seq.push(e),i.map[e.id]=e}function X0(i,e,t){let n=i.name,s=n.length;for(xc.lastIndex=0;;){let r=xc.exec(n),o=xc.lastIndex,l=r[1],u=r[2]==="]",h=r[3];if(u&&(l=l|0),h===void 0||h==="["&&o+2===s){oh(t,h===void 0?new Mc(l,i,e):new bc(l,i,e));break}else{let c=t.map[l];c===void 0&&(c=new Sc(l),oh(t,c)),t=c}}}var er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=e.getActiveUniform(t,o),u=e.getUniformLocation(t,l.name);X0(l,u,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let l=t[r],u=n[l.id];u.needsUpdate!==!1&&l.setValue(e,u.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function lh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Y0=37297,Z0=0;function J0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var ch=new pt;function $0(i){bt._getMatrix(ch,bt.workingColorSpace,i);let e=`mat3( ${ch.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case xr:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function uh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+J0(i.getShaderSource(e),l)}else return r}function K0(i,e){let t=$0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Q0={[Yl]:"Linear",[Zl]:"Reinhard",[Jl]:"Cineon",[$l]:"ACESFilmic",[Ql]:"AgX",[jl]:"Neutral",[Kl]:"Custom"};function j0(i,e){let t=Q0[e];return t===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qo=new le;function eg(){bt.getLuminanceCoefficients(qo);let i=qo.x.toFixed(4),e=qo.y.toFixed(4),t=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function ng(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ig(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function Yr(i){return i!==""}function hh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(i){return i.replace(sg,rg)}function rg(i,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wc(t)}var ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(i){return i.replace(ag,og)}function og(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ph(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var lg={[Dr]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function cg(i){return lg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ug={[Yi]:"ENVMAP_MODE_REFRACTION"};function hg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ug[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dg={[Xl]:"ENVMAP_BLENDING_MULTIPLY",[Lu]:"ENVMAP_BLENDING_MIX",[Du]:"ENVMAP_BLENDING_ADD"};function fg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dg[i.combine]||"ENVMAP_BLENDING_NONE"}function pg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,l=t.fragmentShader,u=cg(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=hg(t),c=fg(t),a=tg(t),x=ng(r),y=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Yr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Yr).join(`
`),m.length>0&&(m+=`
`)):(_=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),m=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+c:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?xt.tonemapping_pars_fragment:"",t.toneMapping!==Wn?j0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,K0("linearToOutputTexel",t.outputColorSpace),eg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yr).join(`
`)),o=wc(o),o=hh(o,t),o=dh(o,t),l=wc(l),l=hh(l,t),l=dh(l,t),o=fh(o),l=fh(l),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[a,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+_+o,T=p+m+l,g=lh(s,s.VERTEX_SHADER,M),S=lh(s,s.FRAGMENT_SHADER,T);s.attachShader(y,g),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function b(I){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(y)||"",V=s.getShaderInfoLog(g)||"",B=s.getShaderInfoLog(S)||"",H=X.trim(),$=V.trim(),ue=B.trim(),C=!0,F=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,g,S);else{let ne=uh(s,g,"vertex"),z=uh(s,S,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+ne+`
`+z)}else H!==""?ht("WebGLProgram: Program Info Log:",H):($===""||ue==="")&&(F=!1);F&&(I.diagnostics={runnable:C,programLog:H,vertexShader:{log:$,prefix:_},fragmentShader:{log:ue,prefix:m}})}s.deleteShader(g),s.deleteShader(S),f=new er(s,y),w=ig(s,y)}let f;this.getUniforms=function(){return f===void 0&&b(this),f};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(y,Y0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Z0++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=g,this.fragmentShader=S,this}var mg=0,Tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ec(e),t.set(e,n)),n}},Ec=class{constructor(e){this.id=mg++,this.code=e,this.usedTimes=0}};function gg(i){return i===Zi||i===Vr||i===Gr}function vg(i,e,t,n,s,r){let o=new Zs,l=new Tc,u=new Set,h=[],d=new Map,c=n.logarithmicDepthBuffer,a={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return u.add(f),f===0?"uv":`uv${f}`}function y(f,w,D,I,X,V){let B=I.fog,H=X.geometry,$=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?I.environment:null,ue=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,C=e.get(f.envMap||$,ue),F=a[f.type],ne=n.precision;f.precision!==null&&(ne=n.getMaxPrecision(f.precision),ne!==f.precision&&ht("WebGLProgram.getParameters:",f.precision,"not supported, using",ne,"instead."));let z=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ge=z!==void 0?z.length:0,Ce=0;H.morphAttributes.position!==void 0&&(Ce=1),H.morphAttributes.normal!==void 0&&(Ce=2),H.morphAttributes.color!==void 0&&(Ce=3);let oe,se,P,k;if(F){let fe=gi[F];oe=fe.vertexShader,se=fe.fragmentShader}else{oe=f.vertexShader,se=f.fragmentShader;let fe=l.getVertexShaderStage(f),Ye=l.getFragmentShaderStage(f);l.update(f,fe,Ye),P=fe.id,k=Ye.id}let Y=i.getRenderTarget(),R=i.state.buffers.depth.getReversed(),Z=X.isInstancedMesh===!0,ce=X.isBatchedMesh===!0,j=!!f.map,Te=!!f.matcap,be=!!C,re=be&&C.isPMREMTexture===!0,ye=!!f.aoMap,Ee=!!f.lightMap,we=!!f.bumpMap&&f.wireframe===!1,de=!!f.normalMap,Ue=!!f.displacementMap,We=!!f.emissiveMap,Ke=!!f.metalnessMap,je=!!f.roughnessMap,ft=f.anisotropy>0,Q=f.clearcoat>0,Mt=f.diffuseRoughness>0,Xe=f.dispersion>0,rt=f.retroreflectivity>0,Fe=f.iridescence>0,Vt=f.sheen>0,st=f.transmission>0,et=ft&&!!f.anisotropyMap,N=Q&&!!f.clearcoatMap,A=Q&&!!f.clearcoatNormalMap,ee=Q&&!!f.clearcoatRoughnessMap,Le=Mt&&!!f.diffuseRoughnessMap,_e=Fe&&!!f.iridescenceMap,Se=Fe&&!!f.iridescenceThicknessMap,Re=Vt&&!!f.sheenColorMap,xe=Vt&&!!f.sheenRoughnessMap,ie=!!f.specularMap,Be=!!f.specularColorMap,De=!!f.specularIntensityMap,O=st&&!!f.transmissionMap,he=st&&!!f.thicknessMap,v=!!f.gradientMap,U=!!f.alphaMap,te=f.alphaTest>0,me=!!f.alphaHash,ze=!!f.extensions,q=Wn;f.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(q=i.toneMapping);let W=re?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,Ae={shaderID:F,shaderType:f.type,shaderName:f.name,vertexShader:oe,fragmentShader:se,defines:f.defines,customVertexShaderID:P,customFragmentShaderID:k,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:ne,batching:ce,batchingColor:ce&&X._colorsTexture!==null,instancing:Z,instancingColor:Z&&X.instanceColor!==null,instancingMorph:Z&&X.morphTexture!==null,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:j,matcap:Te,envMap:be,envMapMode:be&&C.mapping,envMapPMREM:re,envMapMaxLod:re?W.length-1:null,envMapSize:re?W[0].width:null,aoMap:ye,lightMap:Ee,bumpMap:we,normalMap:de,displacementMap:Ue,emissiveMap:We,normalMapObjectSpace:de&&f.normalMapType===Fu,normalMapTangentSpace:de&&f.normalMapType===lc,packedNormalMap:de&&f.normalMapType===lc&&gg(f.normalMap.format),metalnessMap:Ke,roughnessMap:je,anisotropy:ft,anisotropyMap:et,clearcoat:Q,clearcoatMap:N,clearcoatNormalMap:A,clearcoatRoughnessMap:ee,diffuseRoughness:Mt,diffuseRoughnessMap:Le,dispersion:Xe,retroreflection:rt,iridescence:Fe,iridescenceMap:_e,iridescenceThicknessMap:Se,sheen:Vt,sheenColorMap:Re,sheenRoughnessMap:xe,specularMap:ie,specularColorMap:Be,specularIntensityMap:De,transmission:st,transmissionMap:O,thicknessMap:he,gradientMap:v,opaque:f.transparent===!1&&f.blending===_n&&f.alphaToCoverage===!1,alphaMap:U,alphaTest:te,alphaHash:me,combine:f.combine,mapUv:j&&x(f.map.channel),aoMapUv:ye&&x(f.aoMap.channel),lightMapUv:Ee&&x(f.lightMap.channel),bumpMapUv:we&&x(f.bumpMap.channel),normalMapUv:de&&x(f.normalMap.channel),displacementMapUv:Ue&&x(f.displacementMap.channel),emissiveMapUv:We&&x(f.emissiveMap.channel),metalnessMapUv:Ke&&x(f.metalnessMap.channel),roughnessMapUv:je&&x(f.roughnessMap.channel),anisotropyMapUv:et&&x(f.anisotropyMap.channel),clearcoatMapUv:N&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:A&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&x(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Le&&x(f.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:xe&&x(f.sheenRoughnessMap.channel),specularMapUv:ie&&x(f.specularMap.channel),specularColorMapUv:Be&&x(f.specularColorMap.channel),specularIntensityMapUv:De&&x(f.specularIntensityMap.channel),transmissionMapUv:O&&x(f.transmissionMap.channel),thicknessMapUv:he&&x(f.thicknessMap.channel),alphaMapUv:U&&x(f.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(de||ft),vertexNormals:!!H.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!H.attributes.uv&&(j||U),fog:!!B,useFog:f.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||H.attributes.normal===void 0&&de===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:R,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Ce,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(fe=>fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:q,decodeVideoTexture:j&&f.map.isVideoTexture===!0&&bt.getTransfer(f.map.colorSpace)===Lt,decodeVideoTextureEmissive:We&&f.emissiveMap.isVideoTexture===!0&&bt.getTransfer(f.emissiveMap.colorSpace)===Lt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ut,flipSided:f.side===cn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ze&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&f.extensions.multiDraw===!0||ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ae.vertexUv1s=u.has(1),Ae.vertexUv2s=u.has(2),Ae.vertexUv3s=u.has(3),u.clear(),Ae}function _(f){let w=[];if(f.shaderID?w.push(f.shaderID):(w.push(f.customVertexShaderID),w.push(f.customFragmentShaderID)),f.defines!==void 0)for(let D in f.defines)w.push(D),w.push(f.defines[D]);return f.isRawShaderMaterial===!1&&(m(w,f),p(w,f)),w.push(f.customProgramCacheKey),w.join()}function m(f,w){f.push(w.precision),f.push(w.outputColorSpace),f.push(w.envMapMode),f.push(w.envMapPMREM),f.push(w.envMapMaxLod),f.push(w.envMapSize),f.push(w.mapUv),f.push(w.alphaMapUv),f.push(w.lightMapUv),f.push(w.aoMapUv),f.push(w.bumpMapUv),f.push(w.normalMapUv),f.push(w.displacementMapUv),f.push(w.emissiveMapUv),f.push(w.metalnessMapUv),f.push(w.roughnessMapUv),f.push(w.anisotropyMapUv),f.push(w.clearcoatMapUv),f.push(w.clearcoatNormalMapUv),f.push(w.clearcoatRoughnessMapUv),f.push(w.diffuseRoughnessMapUv),f.push(w.iridescenceMapUv),f.push(w.iridescenceThicknessMapUv),f.push(w.sheenColorMapUv),f.push(w.sheenRoughnessMapUv),f.push(w.specularMapUv),f.push(w.specularColorMapUv),f.push(w.specularIntensityMapUv),f.push(w.transmissionMapUv),f.push(w.thicknessMapUv),f.push(w.combine),f.push(w.fogExp2),f.push(w.sizeAttenuation),f.push(w.morphTargetsCount),f.push(w.numSunLights),f.push(w.numDirLights),f.push(w.numPointLights),f.push(w.numSpotLights),f.push(w.numSpotLightMaps),f.push(w.numHemiLights),f.push(w.numRectAreaLights),f.push(w.numSunLightShadows),f.push(w.numDirLightShadows),f.push(w.numPointLightShadows),f.push(w.numSpotLightShadows),f.push(w.numSpotLightShadowsWithMaps),f.push(w.numLightProbeGrids),f.push(w.shadowMapType),f.push(w.toneMapping),f.push(w.numClippingPlanes),f.push(w.numClipIntersection),f.push(w.depthPacking)}function p(f,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function M(f){let w=a[f.type],D;if(w){let I=gi[w];D=Ju.clone(I.uniforms)}else D=f.uniforms;return D}function T(f,w){let D=d.get(w);return D!==void 0?++D.usedTimes:(D=new pg(i,w,f,s),h.push(D),d.set(w,D)),D}function g(f){if(--f.usedTimes===0){let w=h.indexOf(f);h[w]=h[h.length-1],h.pop(),d.delete(f.cacheKey),f.destroy()}}function S(f){l.remove(f)}function b(){l.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:g,releaseShaderCache:S,programs:h,dispose:b}}function xg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,u){i.get(o)[l]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function yg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function mh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(a){let x=0;return a.isInstancedMesh&&(x+=2),a.isSkinnedMesh&&(x+=1),x}function l(a,x,y,_,m,p){let M=i[e];return M===void 0?(M={id:a.id,object:a,geometry:x,material:y,materialVariant:o(a),groupOrder:_,renderOrder:a.renderOrder,z:m,group:p},i[e]=M):(M.id=a.id,M.object=a,M.geometry=x,M.material=y,M.materialVariant=o(a),M.groupOrder=_,M.renderOrder=a.renderOrder,M.z=m,M.group=p),e++,M}function u(a,x,y,_,m,p,M){M.reversedDepth===!0&&(m=-m);let T=l(a,x,y,_,m,p);y.transmission>0?n.push(T):y.transparent===!0?s.push(T):t.push(T)}function h(a,x,y,_,m,p){let M=l(a,x,y,_,m,p);y.transmission>0?n.unshift(M):y.transparent===!0?s.unshift(M):t.unshift(M)}function d(a,x){t.length>1&&t.sort(a||yg),n.length>1&&n.sort(x||mh),s.length>1&&s.sort(x||mh)}function c(){for(let a=e,x=i.length;a<x;a++){let y=i[a];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:u,unshift:h,finish:c,sort:d}}function _g(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new gh,i.set(n,[o])):s>=r.length?(o=new gh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Mg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new le,color:new vt};break;case"SpotLight":t={position:new le,direction:new le,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new le,halfWidth:new le,halfHeight:new le};break}return i[e.id]=t,t}}}function bg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Sg=0;function wg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Tg(i){let e=new Mg,t=bg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new le,r=new ot,o=new ot;function l(h){let d=0,c=0,a=0,x=0,y=0,_=0,m=0,p=0,M=0,T=0,g=0,S=0,b=0,f=0,w=0,D=0;h.sort(wg);for(let X=0,V=h.length;X<V;X++){let B=h[X],H=B.color,$=B.intensity,ue=B.distance,C=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Zi?C=B.shadow.map.texture:C=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)d+=H.r*$,c+=H.g*$,a+=H.b*$;else if(B.isSunLight){let F=e.get(B);if(F.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ne=B.shadow,z=t.get(B);z.shadowIntensity=ne.intensity,z.shadowBias=ne.bias,z.shadowNormalBias=ne.normalBias,z.shadowRadius=ne.radius,z.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[y]=z,n.sunShadowMap[y]=C;let ge=ne.getViewportCount();for(let Ce=0;Ce<ge;Ce++)n.sunShadowMatrix[_+Ce]=ne.getMatrix(Ce),n.sunShadowCascade[_+Ce]=ne._cascadeData[Ce];_+=ge,y++}n.sun[x]=F,x++}else if(B.isDirectionalLight){let F=e.get(B);if(F.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ne=B.shadow,z=t.get(B);z.shadowIntensity=ne.intensity,z.shadowBias=ne.bias,z.shadowNormalBias=ne.normalBias,z.shadowRadius=ne.radius,z.shadowMapSize=ne.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=C,n.directionalShadowMatrix[m]=B.shadow.matrix,S++}n.directional[m]=F,m++}else if(B.isSpotLight){let F=e.get(B);F.position.setFromMatrixPosition(B.matrixWorld),F.color.copy(H).multiplyScalar($),F.distance=ue,F.coneCos=Math.cos(B.angle),F.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),F.decay=B.decay,n.spot[M]=F;let ne=B.shadow;if(B.map&&(n.spotLightMap[w]=B.map,w++,ne.updateMatrices(B),B.castShadow&&D++),n.spotLightMatrix[M]=ne.matrix,B.castShadow){let z=t.get(B);z.shadowIntensity=ne.intensity,z.shadowBias=ne.bias,z.shadowNormalBias=ne.normalBias,z.shadowRadius=ne.radius,z.shadowMapSize=ne.mapSize,n.spotShadow[M]=z,n.spotShadowMap[M]=C,f++}M++}else if(B.isRectAreaLight){let F=e.get(B);F.color.copy(H).multiplyScalar($),F.halfWidth.set(B.width*.5,0,0),F.halfHeight.set(0,B.height*.5,0),n.rectArea[T]=F,T++}else if(B.isPointLight){let F=e.get(B);if(F.color.copy(B.color).multiplyScalar(B.intensity),F.distance=B.distance,F.decay=B.decay,B.castShadow){let ne=B.shadow,z=t.get(B);z.shadowIntensity=ne.intensity,z.shadowBias=ne.bias,z.shadowNormalBias=ne.normalBias,z.shadowRadius=ne.radius,z.shadowMapSize=ne.mapSize,z.shadowCameraNear=ne.camera.near,z.shadowCameraFar=ne.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=C,n.pointShadowMatrix[p]=B.shadow.matrix,b++}n.point[p]=F,p++}else if(B.isHemisphereLight){let F=e.get(B);F.skyColor.copy(B.color).multiplyScalar($),F.groundColor.copy(B.groundColor).multiplyScalar($),n.hemi[g]=F,g++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=c,n.ambient[2]=a;let I=n.hash;(I.sunLength!==x||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==M||I.rectAreaLength!==T||I.hemiLength!==g||I.numSunShadows!==y||I.numDirectionalShadows!==S||I.numPointShadows!==b||I.numSpotShadows!==f||I.numSpotMaps!==w)&&(n.sun.length=x,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=p,n.hemi.length=g,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,I.sunLength=x,I.directionalLength=m,I.pointLength=p,I.spotLength=M,I.rectAreaLength=T,I.hemiLength=g,I.numSunShadows=y,I.numDirectionalShadows=S,I.numPointShadows=b,I.numSpotShadows=f,I.numSpotMaps=w,n.version=Sg++)}function u(h,d){let c=0,a=0,x=0,y=0,_=0,m=0,p=d.matrixWorldInverse;for(let M=0,T=h.length;M<T;M++){let g=h[M];if(g.isSunLight){let S=n.sun[c];S.direction.setFromMatrixPosition(g.matrixWorld),S.direction.transformDirection(p),c++}else if(g.isDirectionalLight){let S=n.directional[a];S.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),a++}else if(g.isSpotLight){let S=n.spot[y];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),y++}else if(g.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(g.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(g.width*.5,0,0),S.halfHeight.set(0,g.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(g.isPointLight){let S=n.point[x];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(p),x++}else if(g.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(g.matrixWorld),S.direction.transformDirection(p),m++}}}return{setup:l,setupView:u,state:n}}function vh(i){let e=new Tg(i),t=[],n=[],s=[];function r(c){d.camera=c,t.length=0,n.length=0,s.length=0}function o(c){c.isLightProbeGrid?s.push(c):t.push(c)}function l(c){n.push(c)}function u(){e.setup(t),s.sort((c,a)=>c.priority-a.priority||c.id-a.id)}function h(c){e.setupView(t,c)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:u,setupLightsView:h,pushLight:o,pushShadow:l}}function Eg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),l;return o===void 0?(l=new vh(i),e.set(s,[l])):r>=o.length?(l=new vh(i),o.push(l)):l=o[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rg=`uniform sampler2D shadow_pass;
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
}`,Cg=[new le(1,0,0),new le(-1,0,0),new le(0,1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1)],Pg=[new le(0,-1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1),new le(0,-1,0),new le(0,-1,0)],xh=new ot,Xr=new le,yc=new le;function Ig(i,e,t){let n=new Ri,s=new gt,r=new gt,o=new Ot,l=new Xa,u=new Ya,h={},d=t.maxTextureSize,c={[fi]:cn,[cn]:fi,[Ut]:Ut},a=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Ag,fragmentShader:Rg}),x=a.clone();x.defines.HORIZONTAL_PASS=1;let y=new Dt;y.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new lt(y,a),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let p=this.type;this.render=function(b,f,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===mu&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);let D=i.getRenderTarget(),I=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),V=i.state;V.setBlending(ms),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let B=p!==this.type;B&&f.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach($=>$.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,$=b.length;H<$;H++){let ue=b[H],C=ue.shadow;if(C===void 0){ht("WebGLShadowMap:",ue,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let F=C.getFrameExtents();s.multiply(F),r.copy(C.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/F.x),s.x=r.x*F.x,C.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/F.y),s.y=r.y*F.y,C.mapSize.y=r.y));let ne=i.state.buffers.depth.getReversed();if(C.camera._reversedDepth=ne,C.map===null||B===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Ks){if(ue.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new pn(s.x,s.y,{format:Zi,type:Fn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),C.map.texture.name=ue.name+".shadowMap",C.map.depthTexture=new jn(s.x,s.y,Un),C.map.depthTexture.name=ue.name+".shadowMapDepth",C.map.depthTexture.format=ci,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Jt,C.map.depthTexture.magFilter=Jt}else ue.isPointLight?(C.map=new _s(s.x),C.map.depthTexture=new Tr(s.x,Nn)):(C.map=new pn(s.x,s.y),C.map.depthTexture=new jn(s.x,s.y,Nn)),C.map.depthTexture.name=ue.name+".shadowMap",C.map.depthTexture.format=ci,this.type===Dr?(C.map.depthTexture.compareFunction=ne?cc:Wr,C.map.depthTexture.minFilter=dn,C.map.depthTexture.magFilter=dn):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Jt,C.map.depthTexture.magFilter=Jt);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);let z=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();ue.isPointLight!==!0&&C.updateMatrices(ue,w);let ge=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:w.layers;for(let Ce=0;Ce<z;Ce++){let oe=C.getCamera(Ce);if(ue.isPointLight){let se=C.camera,P=C.matrix,k=ue.distance||se.far;k!==se.far&&(se.far=k,se.updateProjectionMatrix()),Xr.setFromMatrixPosition(ue.matrixWorld),se.position.copy(Xr),yc.copy(se.position),yc.add(Cg[Ce]),se.up.copy(Pg[Ce]),se.lookAt(yc),se.updateMatrixWorld(),P.makeTranslation(-Xr.x,-Xr.y,-Xr.z),xh.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),C._frustum.setFromProjectionMatrix(xh,se.coordinateSystem,se.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)i.setRenderTarget(C.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(C.map),i.clear());let se=C.getViewport(Ce);o.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),V.viewport(o)}n=C.getFrustum(Ce),g(f,w,oe,ue,ge,this.type)}C.isPointLightShadow!==!0&&this.type===Ks&&M(C,w),C.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(D,I,X)};function M(b,f){let w=e.update(_);a.defines.VSM_SAMPLES!==b.blurSamples&&(a.defines.VSM_SAMPLES=b.blurSamples,x.defines.VSM_SAMPLES=b.blurSamples,a.needsUpdate=!0,x.needsUpdate=!0),b.mapPass===null?b.mapPass=new pn(s.x,s.y,{format:Zi,type:Fn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),a.uniforms.shadow_pass.value=b.map.depthTexture,a.uniforms.resolution.value.set(b.map.width,b.map.height),a.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(f,null,w,a,_,null),x.uniforms.shadow_pass.value=b.mapPass.texture,x.uniforms.resolution.value.set(b.map.width,b.map.height),x.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(f,null,w,x,_,null)}function T(b,f,w,D){let I=null,X=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(X!==void 0)I=X;else if(I=w.isPointLight===!0?u:l,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let V=I.uuid,B=f.uuid,H=h[V];H===void 0&&(H={},h[V]=H);let $=H[B];$===void 0&&($=I.clone(),H[B]=$,f.addEventListener("dispose",S)),I=$}if(I.visible=f.visible,I.wireframe=f.wireframe,D===Ks?I.side=f.shadowSide!==null?f.shadowSide:f.side:I.side=f.shadowSide!==null?f.shadowSide:c[f.side],I.alphaMap=f.alphaMap,I.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,I.map=f.map,I.clipShadows=f.clipShadows,I.clippingPlanes=f.clippingPlanes,I.clipIntersection=f.clipIntersection,I.displacementMap=f.displacementMap,I.displacementScale=f.displacementScale,I.displacementBias=f.displacementBias,I.wireframeLinewidth=f.wireframeLinewidth,I.linewidth=f.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let V=i.properties.get(I);V.light=w}return I}function g(b,f,w,D,I,X){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&X===Ks)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let H=e.update(b),$=b.material;if(Array.isArray($)){let ue=H.groups;for(let C=0,F=ue.length;C<F;C++){let ne=ue[C],z=$[ne.materialIndex];if(z&&z.visible){let ge=T(b,z,D,X);b.onBeforeShadow(i,b,f,w,H,ge,ne),i.renderBufferDirect(w,null,H,ge,b,ne),b.onAfterShadow(i,b,f,w,H,ge,ne)}}}else if($.visible){let ue=T(b,$,D,X);b.onBeforeShadow(i,b,f,w,H,ue,null),i.renderBufferDirect(w,null,H,ue,b,null),b.onAfterShadow(i,b,f,w,H,ue,null)}}let B=b.children;for(let H=0,$=B.length;H<$;H++)g(B[H],f,w,D,I,X)}function S(b){b.target.removeEventListener("dispose",S);for(let w in h){let D=h[w],I=b.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}function Lg(i,e){function t(){let O=!1,he=new Ot,v=null,U=new Ot(0,0,0,0);return{setMask:function(te){v!==te&&!O&&(i.colorMask(te,te,te,te),v=te)},setLocked:function(te){O=te},setClear:function(te,me,ze,q,W){W===!0&&(te*=q,me*=q,ze*=q),he.set(te,me,ze,q),U.equals(he)===!1&&(i.clearColor(te,me,ze,q),U.copy(he))},reset:function(){O=!1,v=null,U.set(-1,0,0,0)}}}function n(){let O=!1,he=!1,v=null,U=null,te=null;return{setReversed:function(me){if(he!==me){let ze=e.get("EXT_clip_control");me?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),he=me;let q=te;te=null,this.setClear(q)}},getReversed:function(){return he},setTest:function(me){me?R(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(me){v!==me&&!O&&(i.depthMask(me),v=me)},setFunc:function(me){if(he&&(me=Yu[me]),U!==me){switch(me){case Ca:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case Ia:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Da:i.depthFunc(i.GEQUAL);break;case Na:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}U=me}},setLocked:function(me){O=me},setClear:function(me){te!==me&&(te=me,he&&(me=1-me),i.clearDepth(me))},reset:function(){O=!1,v=null,U=null,te=null,he=!1}}}function s(){let O=!1,he=null,v=null,U=null,te=null,me=null,ze=null,q=null,W=null;return{setTest:function(Ae){O||(Ae?R(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(Ae){he!==Ae&&!O&&(i.stencilMask(Ae),he=Ae)},setFunc:function(Ae,fe,Ye){(v!==Ae||U!==fe||te!==Ye)&&(i.stencilFunc(Ae,fe,Ye),v=Ae,U=fe,te=Ye)},setOp:function(Ae,fe,Ye){(me!==Ae||ze!==fe||q!==Ye)&&(i.stencilOp(Ae,fe,Ye),me=Ae,ze=fe,q=Ye)},setLocked:function(Ae){O=Ae},setClear:function(Ae){W!==Ae&&(i.clearStencil(Ae),W=Ae)},reset:function(){O=!1,he=null,v=null,U=null,te=null,me=null,ze=null,q=null,W=null}}}let r=new t,o=new n,l=new s,u={},h=new WeakMap,d={},c={},a={},x=new WeakMap,y=[],_=null,m=!1,p=null,M=null,T=null,g=null,S=null,b=null,f=null,w=new vt(0,0,0),D=0,I=!1,X=null,V=null,B=null,H=null,$=null,ue=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,F=0,ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(ne)[1]),C=F>=1):ne.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),C=F>=2);let z=null,ge={},Ce=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),se=new Ot().fromArray(Ce),P=new Ot().fromArray(oe);function k(O,he,v,U){let te=new Uint8Array(4),me=i.createTexture();i.bindTexture(O,me),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<v;ze++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,U,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(he+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return me}let Y={};Y[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),R(i.DEPTH_TEST),o.setFunc(Ws),de(!1),Ue(Hl),R(i.CULL_FACE),Ee(ms);function R(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function Z(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function ce(O,he){return O===i.FRAMEBUFFER?a[i.DRAW_FRAMEBUFFER]===he&&a[i.READ_FRAMEBUFFER]===he?!1:(i.bindFramebuffer(i.FRAMEBUFFER,he),a[i.DRAW_FRAMEBUFFER]=he,a[i.READ_FRAMEBUFFER]=he,!0):a[O]===he?!1:(i.bindFramebuffer(O,he),a[O]=he,!0)}function j(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),a[O]||null}function Te(O,he){let v=y,U=!1;if(O){v=x.get(he),v===void 0&&(v=[],x.set(he,v));let te=O.textures;if(v.length!==te.length||v[0]!==i.COLOR_ATTACHMENT0){for(let me=0,ze=te.length;me<ze;me++)v[me]=i.COLOR_ATTACHMENT0+me;v.length=te.length,U=!0}}else v[0]!==i.BACK&&(v[0]=i.BACK,U=!0);U&&i.drawBuffers(v)}function be(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let re={[gs]:i.FUNC_ADD,[gu]:i.FUNC_SUBTRACT,[vu]:i.FUNC_REVERSE_SUBTRACT};re[xu]=i.MIN,re[yu]=i.MAX;let ye={[_u]:i.ZERO,[Nr]:i.ONE,[Mu]:i.SRC_COLOR,[ql]:i.SRC_ALPHA,[Au]:i.SRC_ALPHA_SATURATE,[Tu]:i.DST_COLOR,[Su]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[Qs]:i.ONE_MINUS_SRC_ALPHA,[Eu]:i.ONE_MINUS_DST_COLOR,[wu]:i.ONE_MINUS_DST_ALPHA,[Ru]:i.CONSTANT_COLOR,[Cu]:i.ONE_MINUS_CONSTANT_COLOR,[Pu]:i.CONSTANT_ALPHA,[Iu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ee(O,he,v,U,te,me,ze,q,W,Ae){if(O===ms){m===!0&&(Z(i.BLEND),m=!1);return}if(m===!1&&(R(i.BLEND),m=!0),O!==Sn){if(O!==p||Ae!==I){if((M!==gs||S!==gs)&&(i.blendEquation(i.FUNC_ADD),M=gs,S=gs),Ae)switch(O){case _n:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vl:i.blendFunc(i.ONE,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",O);break}else switch(O){case _n:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gl:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wl:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",O);break}T=null,g=null,b=null,f=null,w.set(0,0,0),D=0,p=O,I=Ae}return}te=te||he,me=me||v,ze=ze||U,(he!==M||te!==S)&&(i.blendEquationSeparate(re[he],re[te]),M=he,S=te),(v!==T||U!==g||me!==b||ze!==f)&&(i.blendFuncSeparate(ye[v],ye[U],ye[me],ye[ze]),T=v,g=U,b=me,f=ze),(q.equals(w)===!1||W!==D)&&(i.blendColor(q.r,q.g,q.b,W),w.copy(q),D=W),p=O,I=!1}function we(O,he){O.side===Ut?Z(i.CULL_FACE):R(i.CULL_FACE);let v=O.side===cn;he&&(v=!v),de(v),O.blending===_n&&O.transparent===!1?Ee(ms):Ee(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let U=O.stencilWrite;l.setTest(U),U&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ke(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?R(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(O){X!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),X=O)}function Ue(O){O!==fu?(R(i.CULL_FACE),O!==V&&(O===Hl?i.cullFace(i.BACK):O===pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),V=O}function We(O){O!==B&&(C&&i.lineWidth(O),B=O)}function Ke(O,he,v){O?(R(i.POLYGON_OFFSET_FILL),(H!==he||$!==v)&&(H=he,$=v,o.getReversed()&&(he=-he,v=-v),i.polygonOffset(he,v))):Z(i.POLYGON_OFFSET_FILL)}function je(O){O?R(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function ft(O){O===void 0&&(O=i.TEXTURE0+ue-1),z!==O&&(i.activeTexture(O),z=O)}function Q(O,he,v){v===void 0&&(z===null?v=i.TEXTURE0+ue-1:v=z);let U=ge[v];U===void 0&&(U={type:void 0,texture:void 0},ge[v]=U),(U.type!==O||U.texture!==he)&&(z!==v&&(i.activeTexture(v),z=v),i.bindTexture(O,he||Y[O]),U.type=O,U.texture=he)}function Mt(){let O=ge[z];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Xe(){try{i.compressedTexImage2D(...arguments)}catch(O){ct("WebGLState:",O)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(O){ct("WebGLState:",O)}}function Fe(){try{i.texSubImage2D(...arguments)}catch(O){ct("WebGLState:",O)}}function Vt(){try{i.texSubImage3D(...arguments)}catch(O){ct("WebGLState:",O)}}function st(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ct("WebGLState:",O)}}function et(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ct("WebGLState:",O)}}function N(){try{i.texStorage2D(...arguments)}catch(O){ct("WebGLState:",O)}}function A(){try{i.texStorage3D(...arguments)}catch(O){ct("WebGLState:",O)}}function ee(){try{i.texImage2D(...arguments)}catch(O){ct("WebGLState:",O)}}function Le(){try{i.texImage3D(...arguments)}catch(O){ct("WebGLState:",O)}}function _e(O){return c[O]!==void 0?c[O]:i.getParameter(O)}function Se(O,he){c[O]!==he&&(i.pixelStorei(O,he),c[O]=he)}function Re(O){se.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),se.copy(O))}function xe(O){P.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),P.copy(O))}function ie(O,he){let v=h.get(he);v===void 0&&(v=new WeakMap,h.set(he,v));let U=v.get(O);U===void 0&&(U=i.getUniformBlockIndex(he,O.name),i.uniformBlockBinding(he,U,U),v.set(O,U))}function Be(O,he,v){let te=h.get(he).get(O);u[te]!==v&&(i.bindBufferBase(i.UNIFORM_BUFFER,te,v),u[te]=v)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},c={},z=null,ge={},a={},u={},x=new WeakMap,y=[],_=null,m=!1,p=null,M=null,T=null,g=null,S=null,b=null,f=null,w=new vt(0,0,0),D=0,I=!1,X=null,V=null,B=null,H=null,$=null,se.set(0,0,i.canvas.width,i.canvas.height),P.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:R,disable:Z,bindFramebuffer:ce,getBoundFramebuffer:j,drawBuffers:Te,useProgram:be,setBlending:Ee,setMaterial:we,setFlipSided:de,setCullFace:Ue,setLineWidth:We,setPolygonOffset:Ke,setScissorTest:je,activeTexture:ft,bindTexture:Q,unbindTexture:Mt,compressedTexImage2D:Xe,compressedTexImage3D:rt,texImage2D:ee,texImage3D:Le,pixelStorei:Se,getParameter:_e,updateUBOMapping:ie,uniformBlockBinding:Be,texStorage2D:N,texStorage3D:A,texSubImage2D:Fe,texSubImage3D:Vt,compressedTexSubImage2D:st,compressedTexSubImage3D:et,scissor:Re,viewport:xe,reset:De}}function Dg(i,e,t,n,s,r,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new gt,d=new WeakMap,c=new Set,a,x=new WeakMap,y=new Set,_=new FinalizationRegistry(N=>y.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,A){return m?new OffscreenCanvas(N,A):_r("canvas")}function M(N,A,ee){let Le=1,_e=et(N);if((_e.width>ee||_e.height>ee)&&(Le=ee/Math.max(_e.width,_e.height)),Le<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Se=Math.floor(Le*_e.width),Re=Math.floor(Le*_e.height);a===void 0&&(a=p(Se,Re));let xe=A?p(Se,Re):a;return xe.width=Se,xe.height=Re,xe.getContext("2d").drawImage(N,0,0,Se,Re),ht("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Se+"x"+Re+")."),xe}else return"data"in N&&ht("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),N;return N}function T(N){return N.type===Un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function g(N){i.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(N,A,ee,Le,_e,Se=!1){if(N!==null){if(i[N]!==void 0)return i[N];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Re;Le&&(Re=e.get("EXT_texture_norm16"),Re||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let xe=A;if(A===i.RED&&(ee===i.FLOAT&&(xe=i.R32F),ee===i.HALF_FLOAT&&(xe=i.R16F),ee===i.UNSIGNED_BYTE&&(xe=i.R8),ee===i.UNSIGNED_SHORT&&Re&&(xe=Re.R16_EXT),ee===i.SHORT&&Re&&(xe=Re.R16_SNORM_EXT)),A===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(xe=i.R8UI),ee===i.UNSIGNED_SHORT&&(xe=i.R16UI),ee===i.UNSIGNED_INT&&(xe=i.R32UI),ee===i.BYTE&&(xe=i.R8I),ee===i.SHORT&&(xe=i.R16I),ee===i.INT&&(xe=i.R32I)),A===i.RG&&(ee===i.FLOAT&&(xe=i.RG32F),ee===i.HALF_FLOAT&&(xe=i.RG16F),ee===i.UNSIGNED_BYTE&&(xe=i.RG8),ee===i.UNSIGNED_SHORT&&Re&&(xe=Re.RG16_EXT),ee===i.SHORT&&Re&&(xe=Re.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(xe=i.RG8UI),ee===i.UNSIGNED_SHORT&&(xe=i.RG16UI),ee===i.UNSIGNED_INT&&(xe=i.RG32UI),ee===i.BYTE&&(xe=i.RG8I),ee===i.SHORT&&(xe=i.RG16I),ee===i.INT&&(xe=i.RG32I)),A===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(xe=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(xe=i.RGB16UI),ee===i.UNSIGNED_INT&&(xe=i.RGB32UI),ee===i.BYTE&&(xe=i.RGB8I),ee===i.SHORT&&(xe=i.RGB16I),ee===i.INT&&(xe=i.RGB32I)),A===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(xe=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(xe=i.RGBA16UI),ee===i.UNSIGNED_INT&&(xe=i.RGBA32UI),ee===i.BYTE&&(xe=i.RGBA8I),ee===i.SHORT&&(xe=i.RGBA16I),ee===i.INT&&(xe=i.RGBA32I)),A===i.RGB&&(ee===i.UNSIGNED_SHORT&&Re&&(xe=Re.RGB16_EXT),ee===i.SHORT&&Re&&(xe=Re.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(xe=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(xe=i.R11F_G11F_B10F)),A===i.RGBA){let ie=Se?xr:bt.getTransfer(_e);ee===i.FLOAT&&(xe=i.RGBA32F),ee===i.HALF_FLOAT&&(xe=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(xe=ie===Lt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Re&&(xe=Re.RGBA16_EXT),ee===i.SHORT&&Re&&(xe=Re.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(xe=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(xe=i.RGB5_A1)}return(xe===i.R16F||xe===i.R32F||xe===i.RG16F||xe===i.RG32F||xe===i.RGBA16F||xe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),xe}function f(N,A){let ee;return N?A===null||A===Nn||A===xs?ee=i.DEPTH24_STENCIL8:A===Un?ee=i.DEPTH32F_STENCIL8:A===js&&(ee=i.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Nn||A===xs?ee=i.DEPTH_COMPONENT24:A===Un?ee=i.DEPTH_COMPONENT32F:A===js&&(ee=i.DEPTH_COMPONENT16),ee}function w(N,A){return T(N)===!0||N.isFramebufferTexture&&N.minFilter!==Jt&&N.minFilter!==dn?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function D(N){let A=new WeakRef(N);n.get(N).__ref=A,y.add(A),_.register(N,A,A)}function I(N){let A=n.get(N).__ref;A!==void 0&&(y.delete(A),_.unregister(A))}function X(N){B(N.target)}function V(N){H(N.target)}function B(N){N.removeEventListener("dispose",X),I(N),ue(N),N.isVideoTexture&&d.delete(N),N.isHTMLTexture&&c.delete(N)}function H(N){N.removeEventListener("dispose",V),I(N),F(N)}function $(){for(let N of y){let A=N.deref();A!==void 0&&(A.isRenderTarget===!0?H(A):B(A))}y.clear(),c.clear()}function ue(N){let A=n.get(N);if(A.__webglInit===void 0)return;let ee=N.source,Le=x.get(ee);if(Le){let _e=Le[A.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&C(N),Object.keys(Le).length===0&&x.delete(ee)}n.remove(N)}function C(N){let A=n.get(N);i.deleteTexture(A.__webglTexture);let ee=N.source,Le=x.get(ee);delete Le[A.__cacheKey],o.memory.textures--}function F(N){let A=n.get(N);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ee=N.depthTexture;if(ee&&ee.renderTarget===N&&B(ee),N.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(A.__webglFramebuffer[_e]))for(let Se=0;Se<A.__webglFramebuffer[_e].length;Se++)i.deleteFramebuffer(A.__webglFramebuffer[_e][Se]);else i.deleteFramebuffer(A.__webglFramebuffer[_e]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[_e])}else{if(Array.isArray(A.__webglFramebuffer))for(let _e=0;_e<A.__webglFramebuffer.length;_e++)i.deleteFramebuffer(A.__webglFramebuffer[_e]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let _e=0;_e<A.__webglColorRenderbuffer.length;_e++)A.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[_e]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Le=N.textures;for(let _e=0,Se=Le.length;_e<Se;_e++){let Re=n.get(Le[_e]);Re.__webglTexture&&(i.deleteTexture(Re.__webglTexture),o.memory.textures--),n.remove(Le[_e])}n.remove(N)}let ne=0;function z(){ne=0}function ge(){return ne}function Ce(N){ne=N}function oe(){let N=ne;return N>=s.maxTextures&&ht("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),ne+=1,N}function se(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.mipmapsAutoUpdate),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function P(N,A){let ee=n.get(N);if(N.isVideoTexture&&Vt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&ee.__version!==N.version){let Le=N.image;if(Le===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(Le.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(ee,N,A);return}}else N.isExternalTexture&&(ee.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+A)}function k(N,A){let ee=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ee.__version!==N.version){Ee(ee,N,A);return}else N.isExternalTexture&&(ee.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+A)}function Y(N,A){let ee=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ee.__version!==N.version){Ee(ee,N,A);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+A)}function R(N,A){let ee=n.get(N);if(N.version>0&&ee.__version!==N.version){we(ee,N,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+A)}let Z={[qs]:i.REPEAT,[oi]:i.CLAMP_TO_EDGE,[Fa]:i.MIRRORED_REPEAT},ce={[Jt]:i.NEAREST,[ro]:i.NEAREST_MIPMAP_NEAREST,[tc]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Nu]:i.LINEAR_MIPMAP_NEAREST,[vs]:i.LINEAR_MIPMAP_LINEAR},j={[Bu]:i.NEVER,[uc]:i.ALWAYS,[ku]:i.LESS,[Wr]:i.LEQUAL,[zu]:i.EQUAL,[cc]:i.GEQUAL,[Hu]:i.GREATER,[Vu]:i.NOTEQUAL};function Te(N,A){let ee=A.magFilter,Le=A.minFilter;if(A.type===Un&&A.format!==ci&&A.format!==pi&&e.has("OES_texture_float_linear")===!1&&((ee!==Jt||Le!==Jt&&Le!==ro)&&li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=Jt,Le=Le!==Jt&&Le!==dn&&A.mipmaps.length>0?ro:Jt),i.texParameteri(N,i.TEXTURE_WRAP_S,Z[A.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Z[A.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Z[A.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,ce[ee]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,ce[Le]),A.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,j[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Jt||A.minFilter!==tc&&A.minFilter!==vs||A.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let _e=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function be(N,A){let ee=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",X),D(A));let Le=A.source,_e=x.get(Le);_e===void 0&&(_e={},x.set(Le,_e));let Se=se(A);if(Se!==N.__cacheKey){_e[Se]===void 0&&(_e[Se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),_e[Se].usedTimes++;let Re=_e[N.__cacheKey];Re!==void 0&&(_e[N.__cacheKey].usedTimes--,Re.usedTimes===0&&C(A)),N.__cacheKey=Se,N.__webglTexture=_e[Se].texture}return ee}function re(N,A,ee){return Math.floor(Math.floor(N/ee)/A)}function ye(N,A,ee,Le){let Se=N.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ee,Le,A.data);else{Se.sort((De,O)=>De.start-O.start);let Re=0;for(let De=1;De<Se.length;De++){let O=Se[Re],he=Se[De],v=O.start+O.count,U=re(he.start,A.width,4),te=re(O.start,A.width,4);he.start<=v+1&&U===te&&re(he.start+he.count-1,A.width,4)===U?O.count=Math.max(O.count,he.start+he.count-O.start):(++Re,Se[Re]=he)}Se.length=Re+1;let xe=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),Be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let De=0,O=Se.length;De<O;De++){let he=Se[De],v=Math.floor(he.start/4),U=Math.ceil(he.count/4),te=v%A.width,me=Math.floor(v/A.width),ze=U,q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,te,me,ze,q,ee,Le,A.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,xe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function Ee(N,A,ee){let Le=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Le=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Le=i.TEXTURE_3D);let _e=be(N,A),Se=A.source;t.bindTexture(Le,N.__webglTexture,i.TEXTURE0+ee);let Re=n.get(Se);if(Se.version!==Re.__version||_e===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let q=bt.getPrimaries(bt.workingColorSpace),W=A.colorSpace===Pi?null:bt.getPrimaries(A.colorSpace),Ae=A.colorSpace===Pi||q===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ie=M(A.image,!1,s.maxTextureSize);ie=st(A,ie);let Be=r.convert(A.format,A.colorSpace),De=r.convert(A.type),O=b(A.internalFormat,Be,De,A.normalized,A.colorSpace,A.isVideoTexture);Te(Le,A);let he,v=A.mipmaps,U=A.isVideoTexture!==!0,te=Re.__version===void 0||_e===!0,me=Se.dataReady,ze=w(A,ie);if(A.isDepthTexture)O=f(A.format===pi,A.type),te&&(U?t.texStorage2D(i.TEXTURE_2D,1,O,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,O,ie.width,ie.height,0,Be,De,null));else if(A.isDataTexture)if(v.length>0){U&&te&&t.texStorage2D(i.TEXTURE_2D,ze,O,v[0].width,v[0].height);for(let q=0,W=v.length;q<W;q++)he=v[q],U?me&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,he.width,he.height,Be,De,he.data):t.texImage2D(i.TEXTURE_2D,q,O,he.width,he.height,0,Be,De,he.data);A.generateMipmaps=!1}else U?(te&&t.texStorage2D(i.TEXTURE_2D,ze,O,ie.width,ie.height),me&&ye(A,ie,Be,De)):t.texImage2D(i.TEXTURE_2D,0,O,ie.width,ie.height,0,Be,De,ie.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){U&&te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,O,v[0].width,v[0].height,ie.depth);for(let q=0,W=v.length;q<W;q++)if(he=v[q],A.format!==ei)if(Be!==null)if(U){if(me)if(A.layerUpdates.size>0){let Ae=vc(he.width,he.height,A.format,A.type);for(let fe of A.layerUpdates){let Ye=he.data.subarray(fe*Ae/he.data.BYTES_PER_ELEMENT,(fe+1)*Ae/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,fe,he.width,he.height,1,Be,Ye)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,he.width,he.height,ie.depth,Be,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,O,he.width,he.height,ie.depth,0,he.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,he.width,he.height,ie.depth,Be,De,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,O,he.width,he.height,ie.depth,0,Be,De,he.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{U&&te&&t.texStorage2D(i.TEXTURE_2D,ze,O,v[0].width,v[0].height);for(let q=0,W=v.length;q<W;q++)he=v[q],A.format!==ei?Be!==null?U?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,he.width,he.height,Be,he.data):t.compressedTexImage2D(i.TEXTURE_2D,q,O,he.width,he.height,0,he.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?me&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,he.width,he.height,Be,De,he.data):t.texImage2D(i.TEXTURE_2D,q,O,he.width,he.height,0,Be,De,he.data)}else if(A.isDataArrayTexture)if(U){if(te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,O,ie.width,ie.height,ie.depth),me)if(A.layerUpdates.size>0){let q=vc(ie.width,ie.height,A.format,A.type);for(let W of A.layerUpdates){let Ae=ie.data.subarray(W*q/ie.data.BYTES_PER_ELEMENT,(W+1)*q/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,W,ie.width,ie.height,1,Be,De,Ae)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Be,De,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,ie.width,ie.height,ie.depth,0,Be,De,ie.data);else if(A.isData3DTexture)U?(te&&t.texStorage3D(i.TEXTURE_3D,ze,O,ie.width,ie.height,ie.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Be,De,ie.data)):t.texImage3D(i.TEXTURE_3D,0,O,ie.width,ie.height,ie.depth,0,Be,De,ie.data);else if(A.isFramebufferTexture){if(te)if(U)t.texStorage2D(i.TEXTURE_2D,ze,O,ie.width,ie.height);else{let q=ie.width,W=ie.height;for(let Ae=0;Ae<ze;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,O,q,W,0,Be,De,null),q>>=1,W>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let q=i.canvas;if(q.getAttribute("content")!=="drawable"&&q.setAttribute("content","drawable"),ie.hasAttribute("drawable")||ie.setAttribute("drawable",""),ie.parentNode!==q){q.appendChild(ie),c.add(A),q.onpaint=Ye=>{let Qe=Ye.changedElements;for(let nt of c)Qe.includes(nt.image)&&(nt.needsUpdate=!0)},q.requestPaint();return}let W;try{W=q.getElementImageDefaultSize(ie)}catch(Ye){if(Ye.name!=="InvalidStateError")throw Ye;q.requestPaint();return}let Ae=Math.ceil(W.width),fe=Math.ceil(W.height);if(Ae===0||fe===0)return;(te||N.__width!==Ae||N.__height!==fe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ae,fe,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Ae,N.__height=fe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ie,{width:Ae,height:fe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(v.length>0){if(U&&te){let q=et(v[0]);t.texStorage2D(i.TEXTURE_2D,ze,O,q.width,q.height)}for(let q=0,W=v.length;q<W;q++)he=v[q],U?me&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,Be,De,he):t.texImage2D(i.TEXTURE_2D,q,O,Be,De,he);A.generateMipmaps=!1}else if(U){if(te){let q=et(ie);t.texStorage2D(i.TEXTURE_2D,ze,O,q.width,q.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be,De,ie)}else t.texImage2D(i.TEXTURE_2D,0,O,Be,De,ie);T(A)&&A.mipmapsAutoUpdate===!0&&g(Le),Re.__version=Se.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function we(N,A,ee){if(A.image.length!==6)return;let Le=be(N,A),_e=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+ee);let Se=n.get(_e);if(_e.version!==Se.__version||Le===!0){t.activeTexture(i.TEXTURE0+ee);let Re=bt.getPrimaries(bt.workingColorSpace),xe=A.colorSpace===Pi?null:bt.getPrimaries(A.colorSpace),ie=A.colorSpace===Pi||Re===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Be=A.isCompressedTexture||A.image[0].isCompressedTexture,De=A.image[0]&&A.image[0].isDataTexture,O=[];for(let fe=0;fe<6;fe++)!Be&&!De?O[fe]=M(A.image[fe],!0,s.maxCubemapSize):O[fe]=De?A.image[fe].image:A.image[fe],O[fe]=st(A,O[fe]);let he=O[0],v=r.convert(A.format,A.colorSpace),U=r.convert(A.type),te=b(A.internalFormat,v,U,A.normalized,A.colorSpace),me=A.isVideoTexture!==!0,ze=Se.__version===void 0||Le===!0,q=_e.dataReady,W=w(A,he);Te(i.TEXTURE_CUBE_MAP,A);let Ae;if(A.isDepthTexture){if(te=f(A.format===pi,A.type),ze)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,te,he.width,he.height);else for(let fe=0;fe<6;fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,te,he.width,he.height,0,v,U,null)}else if(Be){me&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,W,te,he.width,he.height);for(let fe=0;fe<6;fe++){Ae=O[fe].mipmaps;for(let Ye=0;Ye<Ae.length;Ye++){let Qe=Ae[Ye];A.format!==ei?v!==null?me?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye,0,0,Qe.width,Qe.height,v,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye,te,Qe.width,Qe.height,0,Qe.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye,0,0,Qe.width,Qe.height,v,U,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye,te,Qe.width,Qe.height,0,v,U,Qe.data)}}}else{if(Ae=A.mipmaps,me&&ze){Ae.length>0&&W++;let fe=et(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,W,te,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(De){me?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,O[fe].width,O[fe].height,v,U,O[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,te,O[fe].width,O[fe].height,0,v,U,O[fe].data);for(let Ye=0;Ye<Ae.length;Ye++){let nt=Ae[Ye].image[fe].image;me?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye+1,0,0,nt.width,nt.height,v,U,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye+1,te,nt.width,nt.height,0,v,U,nt.data)}}else{me?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,v,U,O[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,te,v,U,O[fe]);for(let Ye=0;Ye<Ae.length;Ye++){let Qe=Ae[Ye];me?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye+1,0,0,v,U,Qe.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye+1,te,v,U,Qe.image[fe])}}}T(A)&&A.mipmapsAutoUpdate===!0&&g(i.TEXTURE_CUBE_MAP),Se.__version=_e.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function de(N,A,ee,Le,_e,Se){let Re=r.convert(ee.format,ee.colorSpace),xe=r.convert(ee.type),ie=b(ee.internalFormat,Re,xe,ee.normalized,ee.colorSpace),Be=n.get(A),De=n.get(ee);if(De.__renderTarget=A,!Be.__hasExternalTextures){let O=Math.max(1,A.width>>Se),he=Math.max(1,A.height>>Se);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,Se,ie,O,he,A.depth,0,Re,xe,null):t.texImage2D(_e,Se,ie,O,he,0,Re,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Fe(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,_e,De.__webglTexture,0,rt(A)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Le,_e,De.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(N,A,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,N),A.depthBuffer){let Le=A.depthTexture,_e=Le&&Le.isDepthTexture?Le.type:null,Se=f(A.stencilBuffer,_e),Re=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Fe(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(A),Se,A.width,A.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(A),Se,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Se,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,N)}else{let Le=A.textures;for(let _e=0;_e<Le.length;_e++){let Se=Le[_e],Re=r.convert(Se.format,Se.colorSpace),xe=r.convert(Se.type),ie=b(Se.internalFormat,Re,xe,Se.normalized,Se.colorSpace);Fe(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt(A),ie,A.width,A.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt(A),ie,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ie,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(N,A,ee){let Le=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=n.get(A.depthTexture);_e.__renderTarget=A;let Se=Le?A.depthTexture.image[0]:A.depthTexture.image;(!_e.__webglTexture||Se.width!==A.width||Se.height!==A.height)&&(Se.width=A.width,Se.height=A.height,A.depthTexture.needsUpdate=!0),Le?R(A.depthTexture,0):P(A.depthTexture,0);let Re=_e.__webglTexture,xe=rt(A),ie=Le?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,Be=A.depthTexture.format===pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===ci)Fe(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Be,ie,Re,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,Be,ie,Re,0);else if(A.depthTexture.format===pi)Fe(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Be,ie,Re,0,xe):i.framebufferTexture2D(i.FRAMEBUFFER,Be,ie,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(N){let A=n.get(N),ee=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let Le=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Le){let _e=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Le.removeEventListener("dispose",_e)};Le.addEventListener("dispose",_e),A.__depthDisposeCallback=_e}A.__boundDepthTexture=Le}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if(ee)for(let Le=0;Le<6;Le++)We(A.__webglFramebuffer[Le],N,Le);else N.texture.mipmaps.length>0?We(A.__webglFramebuffer[0],N,0):We(A.__webglFramebuffer,N,0);else if(ee){A.__webglDepthbuffer=[];for(let Le=0;Le<6;Le++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Le]),A.__webglDepthbuffer[Le]===void 0)A.__webglDepthbuffer[Le]=i.createRenderbuffer(),Ue(A.__webglDepthbuffer[Le],N,!1);else{let _e=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=A.__webglDepthbuffer[Le];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Se)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ue(A.__webglDepthbuffer,N,!1);else{let _e=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(N,A,ee){let Le=n.get(N);A!==void 0&&de(Le.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&Ke(N)}function ft(N){let A=N.texture,ee=n.get(N),Le=n.get(A);N.addEventListener("dispose",V),D(N);let _e=N.textures,Se=N.isWebGLCubeRenderTarget===!0,Re=_e.length>1;if(Re||(Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture()),Le.__version=A.version,o.memory.textures++),Se){ee.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(A.mipmaps.length>0){ee.__webglFramebuffer[xe]=[];for(let ie=0;ie<A.mipmaps.length;ie++)ee.__webglFramebuffer[xe][ie]=i.createFramebuffer()}else ee.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(A.mipmaps.length>0){ee.__webglFramebuffer=[];for(let xe=0;xe<A.mipmaps.length;xe++)ee.__webglFramebuffer[xe]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Re)for(let xe=0,ie=_e.length;xe<ie;xe++){let Be=n.get(_e[xe]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Fe(N)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let xe=0;xe<_e.length;xe++){let ie=_e[xe];ee.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[xe]);let Be=r.convert(ie.format,ie.colorSpace),De=r.convert(ie.type),O=b(ie.internalFormat,Be,De,ie.normalized,ie.colorSpace,N.isXRRenderTarget===!0),he=rt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,O,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,ee.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(ee.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,Le.__webglTexture),Te(i.TEXTURE_CUBE_MAP,A);for(let xe=0;xe<6;xe++)if(A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)de(ee.__webglFramebuffer[xe][ie],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ie);else de(ee.__webglFramebuffer[xe],N,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);T(A)?g(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let xe=0,ie=_e.length;xe<ie;xe++){let Be=_e[xe],De=n.get(Be),O=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(O=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,De.__webglTexture),Te(O,Be),de(ee.__webglFramebuffer,N,Be,i.COLOR_ATTACHMENT0+xe,O,0),T(Be)&&g(O)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(xe=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,Le.__webglTexture),Te(xe,A),A.mipmaps.length>0)for(let ie=0;ie<A.mipmaps.length;ie++)de(ee.__webglFramebuffer[ie],N,A,i.COLOR_ATTACHMENT0,xe,ie);else de(ee.__webglFramebuffer,N,A,i.COLOR_ATTACHMENT0,xe,0);T(A)?g(xe):A.mipmaps.length>0&&i.texParameteri(xe,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Ke(N)}function Q(N){let A=N.textures;for(let ee=0,Le=A.length;ee<Le;ee++){let _e=A[ee];if(T(_e)&&_e.mipmapsAutoUpdate===!0){let Se=S(N),Re=n.get(_e).__webglTexture;t.bindTexture(Se,Re),g(Se),t.unbindTexture()}}}let Mt=[];function Xe(N){if(N.samples>0){if(Fe(N)===!1){let A=N.textures,ee=N.width,Le=N.height,_e=i.COLOR_BUFFER_BIT,Se=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(N),xe=A.length>1;if(xe)for(let Be=0;Be<A.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Be=0;Be<A.length;Be++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Be]);let De=n.get(A[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,De,0)}i.blitFramebuffer(0,0,ee,Le,0,0,ee,Le,_e,i.NEAREST),u===!0&&(Mt.length=0,Mt.push(i.COLOR_ATTACHMENT0+Be),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Mt.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Be=0;Be<A.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Be]);let De=n.get(A[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,De,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&u){let A=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function rt(N){return Math.min(s.maxSamples,N.samples)}function Fe(N){let A=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Vt(N){let A=o.render.frame;d.get(N)!==A&&(d.set(N,A),N.update())}function st(N,A){let ee=N.colorSpace,Le=N.format,_e=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ee!==vr&&ee!==Pi&&(bt.getTransfer(ee)===Lt?(Le!==ei||_e!==wn)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",ee)),A}function et(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(h.width=N.naturalWidth||N.width,h.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(h.width=N.displayWidth,h.height=N.displayHeight):(h.width=N.width,h.height=N.height),h}this.allocateTextureUnit=oe,this.resetTextureUnits=z,this.getTextureUnits=ge,this.setTextureUnits=Ce,this.setTexture2D=P,this.setTexture2DArray=k,this.setTexture3D=Y,this.setTextureCube=R,this.rebindTextures=je,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Xe,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Fe,this.dispose=$}function Ng(i,e){function t(n,s=Pi){let r,o=bt.getTransfer(s);if(n===wn)return i.UNSIGNED_BYTE;if(n===oo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nc)return i.BYTE;if(n===ic)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===ao)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===ac)return i.ALPHA;if(n===oc)return i.RGB;if(n===ei)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===pi)return i.DEPTH_STENCIL;if(n===Or)return i.RED;if(n===co)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===uo)return i.RG_INTEGER;if(n===ho)return i.RGBA_INTEGER;if(n===Br||n===kr||n===zr||n===Hr)if(o===Lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===xo||n===yo||n===_o||n===Mo||n===Vr||n===bo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===xo)return o===Lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yo)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_o)return r.COMPRESSED_R11_EAC;if(n===Mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===bo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===So||n===wo||n===To||n===Eo||n===Ao||n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===So)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wo)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===To)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eo)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ro)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Co)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Po)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lo)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===No)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return o===Lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oo||n===Bo||n===ko)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oo)return o===Lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zo||n===Ho||n===Gr||n===Vo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fg=`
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

}`,Ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Er(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:Ug,fragmentShader:Fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rc=class extends ui{constructor(e,t){super();let n=this,s=null,r=1,o=null,l="local-floor",u=1,h=null,d=null,c=null,a=null,x=null,y=null,_=typeof XRWebGLBinding<"u",m=new Ac,p={},M=t.getContextAttributes(),T=null,g=null,S=[],b=[],f=new gt,w=null,D=null,I=new hn;I.viewport=new Ot;let X=new hn;X.viewport=new Ot;let V=[I,X],B=new so,H=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let P=S[se];return P===void 0&&(P=new Js,S[se]=P),P.getTargetRaySpace()},this.getControllerGrip=function(se){let P=S[se];return P===void 0&&(P=new Js,S[se]=P),P.getGripSpace()},this.getHand=function(se){let P=S[se];return P===void 0&&(P=new Js,S[se]=P),P.getHandSpace()};function ue(se){let P=b.indexOf(se.inputSource);if(P===-1)return;let k=S[P];k!==void 0&&(k.update(se.inputSource,se.frame,h||o),k.dispatchEvent({type:se.type,data:se.inputSource}))}function C(){s.removeEventListener("select",ue),s.removeEventListener("selectstart",ue),s.removeEventListener("selectend",ue),s.removeEventListener("squeeze",ue),s.removeEventListener("squeezestart",ue),s.removeEventListener("squeezeend",ue),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",F);for(let se=0;se<S.length;se++){let P=b[se];P!==null&&(b[se]=null,S[se].disconnect(P))}H=null,$=null,m.reset();for(let se in p)delete p[se];if(e.setRenderTarget(T),x=null,a=null,c=null,s=null,g=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(f.width,f.height,!1),D!==null){let se=D.camera;se.fov=D.fov,se.zoom=D.zoom,se.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){r=se,n.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){l=se,n.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(se){h=se},this.getBaseLayer=function(){return a!==null?a:x},this.getBinding=function(){return c===null&&_&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(se){if(s=se,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",ue),s.addEventListener("selectstart",ue),s.addEventListener("selectend",ue),s.addEventListener("squeeze",ue),s.addEventListener("squeezestart",ue),s.addEventListener("squeezeend",ue),s.addEventListener("end",C),s.addEventListener("inputsourceschange",F),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(f),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,Y=null,R=null;M.depth&&(R=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,k=M.stencil?pi:ci,Y=M.stencil?xs:Nn);let Z={colorFormat:t.RGBA8,depthFormat:R,scaleFactor:r};c=this.getBinding(),a=c.createProjectionLayer(Z),s.updateRenderState({layers:[a]}),e.setPixelRatio(1),e.setSize(a.textureWidth,a.textureHeight,!1),g=new pn(a.textureWidth,a.textureHeight,{format:ei,type:wn,depthTexture:new jn(a.textureWidth,a.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:a.ignoreDepthValues===!1,resolveStencilBuffer:a.ignoreDepthValues===!1,storeMultisampledDepthBuffer:a.ignoreDepthValues===!1,storeMultisampledStencilBuffer:a.ignoreDepthValues===!1})}else{let k={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,k),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),g=new pn(x.framebufferWidth,x.framebufferHeight,{format:ei,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(u),h=null,o=await s.requestReferenceSpace(l),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(se){for(let P=0;P<se.removed.length;P++){let k=se.removed[P],Y=b.indexOf(k);Y>=0&&(b[Y]=null,S[Y].disconnect(k))}for(let P=0;P<se.added.length;P++){let k=se.added[P],Y=b.indexOf(k);if(Y===-1){for(let Z=0;Z<S.length;Z++)if(Z>=b.length){b.push(k),Y=Z;break}else if(b[Z]===null){b[Z]=k,Y=Z;break}if(Y===-1)break}let R=S[Y];R&&R.connect(k)}}function ne(se,P){P===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(P.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(s===null)return;let P=se.near,k=se.far;m.texture!==null&&(m.depthNear>0&&(P=m.depthNear),m.depthFar>0&&(k=m.depthFar)),B.near=X.near=I.near=P,B.far=X.far=I.far=k,(H!==B.near||$!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),H=B.near,$=B.far),B.layers.mask=se.layers.mask|6,I.layers.mask=B.layers.mask&-5,X.layers.mask=B.layers.mask&-3;let Y=se.parent,R=B.cameras;ne(B,Y);for(let Z=0;Z<R.length;Z++)ne(R[Z],Y);B.projectionMatrix.copy(I.projectionMatrix),B.projectionMatrixInverse.copy(I.projectionMatrixInverse),D===null&&se.isPerspectiveCamera&&(D={camera:se,fov:se.fov,zoom:se.zoom}),z(se,B,Y)};function z(se,P,k){k===null?se.matrix.copy(P.matrixWorld):(se.matrix.copy(k.matrixWorld),se.matrix.invert(),se.matrix.multiply(P.matrixWorld)),se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(P.projectionMatrix),se.projectionMatrixInverse.copy(P.projectionMatrixInverse),se.isPerspectiveCamera&&(se.fov=Ba*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(a===null&&x===null))return u},this.setFoveation=function(se){u=se,a!==null&&(a.fixedFoveation=se),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=se)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(se){return p[se]};let ge=null;function Ce(se,P){if(d=P.getViewerPose(h||o),y=P,d!==null){let k=d.views;x!==null&&(e.setRenderTargetFramebuffer(g,x.framebuffer),e.setRenderTarget(g));let Y=!1;k.length!==B.cameras.length&&(B.cameras.length=0,Y=!0);for(let j=0;j<k.length;j++){let Te=k[j],be=null;if(x!==null)be=x.getViewport(Te);else{let ye=c.getViewSubImage(a,Te);be=ye.viewport,j===0&&(e.setRenderTargetTextures(g,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(g))}let re=V[j];re===void 0&&(re=new hn,re.layers.enable(j),re.viewport=new Ot,V[j]=re),re.matrix.fromArray(Te.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Te.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(be.x,be.y,be.width,be.height),j===0&&(B.matrix.copy(re.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Y===!0&&B.cameras.push(re)}let R=s.enabledFeatures;if(R&&R.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){c=n.getBinding();let j=c.getDepthInformation(k[0]);j&&j.isValid&&j.texture&&m.init(j,s.renderState)}if(R&&R.includes("camera-access")&&_){e.state.unbindTexture(),c=n.getBinding();for(let j=0;j<k.length;j++){let Te=k[j].camera;if(Te){let be=p[Te];be||(be=new Er,p[Te]=be);let re=c.getCameraImage(Te);be.sourceTexture=re}}}}for(let k=0;k<S.length;k++){let Y=b[k],R=S[k];Y!==null&&R!==void 0&&R.update(Y,P,h||o)}ge&&ge(se,P),P.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:P}),y=null}let oe=new yh;oe.setAnimationLoop(Ce),this.setAnimationLoop=function(se){ge=se},this.dispose=function(){}}},Og=new ot,Ch=new pt;Ch.set(-1,0,0,0,1,0,0,0,1);function Bg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,pc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,T,g){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),c(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),a(m,p),p.isMeshPhysicalMaterial&&x(m,p,g)):p.isMeshMatcapMaterial?(r(m,p),y(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?u(m,p,M,T):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),T=M.envMap,g=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Og.makeRotationFromEuler(g)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ch),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function u(m,p,M,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function c(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function a(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function x(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kg(i,e,t,n){let s={},r={};function o(M,T){let g=T.program;n.uniformBlockBinding(M,g,s[M.id])}function l(M,T){let g=s[M.id];g===void 0&&(y(M),g=u(M),s[M.id]=g,M.addEventListener("dispose",m));let S=T.program;n.updateUBOMapping(M,S);let b=e.render.frame;r[M.id]!==b&&(h(M),r[M.id]=b)}function u(M){let T=i.createBuffer(),g=M.__size,S=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,g,S),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function h(M){let T=s[M.id],g=M.uniforms,S=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,f=g.length;b<f;b++){let w=g[b];if(Array.isArray(w))for(let D=0,I=w.length;D<I;D++)d(w[D],b,D,S);else d(w,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,T,g,S){if(a(M,T,g,S)===!0){let b=M.__offset,f=M.value;if(Array.isArray(f)){let w=0;for(let D=0;D<f.length;D++){let I=f[D],X=_(I,!0);c(I,M.__data,w),w+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else c(f,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function c(M,T,g){typeof M=="number"||typeof M=="boolean"?T[g]=M:M.isMatrix3?(T[g]=M.elements[0],T[g+1]=M.elements[1],T[g+2]=M.elements[2],T[g+3]=0,T[g+4]=M.elements[3],T[g+5]=M.elements[4],T[g+6]=M.elements[5],T[g+7]=0,T[g+8]=M.elements[6],T[g+9]=M.elements[7],T[g+10]=M.elements[8],T[g+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-g),g):M.toArray(T,g)}function a(M,T,g,S){let b=M.value,f=T+"_"+g;if(Array.isArray(b)){S[f]===void 0&&(S[f]=[]);let w=S[f],D=!1;for(let I=0;I<b.length;I++)x(b[I],w,I)===!0&&(D=!0);return D}return x(b,S,f)}function x(M,T,g){if(T[g]===void 0)return typeof M=="number"||typeof M=="boolean"?T[g]=M:ArrayBuffer.isView(M)?T[g]=M.slice():T[g]=M.clone(),!0;{let S=T[g];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return T[g]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function y(M){let T=M.uniforms,g=0,S=16;for(let f=0,w=T.length;f<w;f++){let D=Array.isArray(T[f])?T[f]:[T[f]];for(let I=0,X=D.length;I<X;I++){let V=D[I],B=Array.isArray(V.value)?V.value:[V.value],H=Array.isArray(T[f])||Array.isArray(V.value),$=g;for(let C=0,F=B.length;C<F;C++){let ne=B[C],z=_(ne,H),ge=g%S,Ce=ge%z.boundary,oe=ge+Ce;g+=Ce,oe!==0&&S-oe<z.storage&&(g+=S-oe),C===0&&($=g),g+=z.storage}let ue=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new ue((g-$)/Float32Array.BYTES_PER_ELEMENT),V.__offset=$}}let b=g%S;return b>0&&(g+=S-b),M.__size=g,M.__cache={},this}function _(M,T){let g={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(g.boundary=4,g.storage=4):M.isVector2?(g.boundary=8,g.storage=8):M.isVector3||M.isColor?(g.boundary=16,g.storage=12):M.isVector4?(g.boundary=16,g.storage=16):M.isMatrix3?(g.boundary=16,g.storage=48):M.isMatrix4?(g.boundary=16,g.storage=64):M.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(g.boundary=16,g.storage=M.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function m(M){let T=M.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:l,dispose:p}}var zg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function Hg(){return mi===null&&(mi=new Va(zg,16,16,Zi,Fn),mi.name="DFG_LUT",mi.minFilter=dn,mi.magFilter=dn,mi.wrapS=oi,mi.wrapT=oi,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var Jo=class{constructor(e={}){let{canvas:t=Wu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:a=!1,outputBufferType:x=wn}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=o;let _=x,m=new Set([ho,uo,co]),p=new Set([wn,Nn,js,xs,oo,lo]),M=new Uint32Array(4),T=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,f=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,X=!1,V=null,B=null,H=null,$=null;this._outputColorSpace=en;let ue=0,C=0,F=null,ne=-1,z=null,ge=new Ot,Ce=new Ot,oe=null,se=new vt(0),P=0,k=t.width,Y=t.height,R=1,Z=null,ce=null,j=new Ot(0,0,k,Y),Te=new Ot(0,0,k,Y),be=!1,re=new Ri,ye=new Ga,Ee=!1,we=!1,de=new ot,Ue=new le,We=new Ot,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function ft(){return F===null?R:1}let Q=n;function Mt(E,G){return t.getContext(E,G)}let Xe,rt,Fe,Vt,st,et,N,A,ee,Le,_e,Se,Re,xe,ie,Be,De,O,he,v,U,te,me;try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",W,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",fe,!1),Q===null){let G="webgl2";if(Q=Mt(G,E),Q===null)throw Mt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(E){throw t.removeEventListener("webglcontextlost",W,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),ct("WebGLRenderer: "+E.message),E}function ze(){Xe=new Qm(Q),Xe.init(),U=new Ng(Q,Xe),rt=new Hm(Q,Xe,e,U),Fe=new Lg(Q,Xe),rt.reversedDepthBuffer&&a&&Fe.buffers.depth.setReversed(!0),B=Q.createFramebuffer(),H=Q.createFramebuffer(),$=Q.createFramebuffer(),Vt=new t0(Q),st=new xg,et=new Dg(Q,Xe,Fe,st,rt,U,Vt),N=new Km(I),A=new jd(Q),te=new km(Q,A),ee=new jm(Q,A,Vt,te),Le=new i0(Q,ee,A,te,Vt),O=new n0(Q,rt,et),ie=new Vm(st),_e=new vg(I,N,Xe,rt,te,ie),Se=new Bg(I,st),Re=new _g,xe=new Eg(Xe),De=new Bm(I,N,Fe,Le,y,u),Be=new Ig(I,Le,rt),me=new kg(Q,Vt,rt,Fe),he=new zm(Q,Xe,Vt),v=new e0(Q,Xe,Vt),Vt.programs=_e.programs,I.capabilities=rt,I.extensions=Xe,I.properties=st,I.renderLists=Re,I.shadowMap=Be,I.state=Fe,I.info=Vt}_!==wn&&(D=new r0(_,t.width,t.height,l,s,r));let q=new Rc(I,Q);this.xr=q,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let E=Xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(E){E===void 0||E===R||(R=E,this.setSize(k,Y,!1))},this.getSize=function(E){return E.set(k,Y)},this.setSize=function(E,G,K=!0){if(q.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,Y=G,t.width=Math.floor(E*R),t.height=Math.floor(G*R),K===!0&&(t.style.width=E+"px",t.style.height=G+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(k*R,Y*R).floor()},this.setDrawingBufferSize=function(E,G,K){k=E,Y=G,R=K,t.width=Math.floor(E*K),t.height=Math.floor(G*K),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(_===wn){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ge)},this.getViewport=function(E){return E.copy(j)},this.setViewport=function(E,G,K,J){E.isVector4?j.set(E.x,E.y,E.z,E.w):j.set(E,G,K,J),Fe.viewport(ge.copy(j).multiplyScalar(ft()).round())},this.getScissor=function(E){return E.copy(Te)},this.setScissor=function(E,G,K,J){E.isVector4?Te.set(E.x,E.y,E.z,E.w):Te.set(E,G,K,J),Fe.scissor(Ce.copy(Te).multiplyScalar(ft()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(E){Fe.setScissorTest(be=E)},this.setOpaqueSort=function(E){Z=E},this.setTransparentSort=function(E){ce=E},this.getClearColor=function(E){return E.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,K=!0){let J=0;if(E){let L=!1;if(F!==null){let ve=F.texture.format;L=m.has(ve)}if(L){let ve=F.texture.type,Pe=p.has(ve),Ne=De.getClearColor(),ke=De.getClearAlpha(),Ve=Ne.r,Je=Ne.g,ut=Ne.b;Pe?(M[0]=Ve,M[1]=Je,M[2]=ut,M[3]=ke,Q.clearBufferuiv(Q.COLOR,0,M)):(T[0]=Ve,T[1]=Je,T[2]=ut,T[3]=ke,Q.clearBufferiv(Q.COLOR,0,T))}else J|=Q.COLOR_BUFFER_BIT}G&&(J|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(J|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&Q.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),V=E},this.dispose=function(){t.removeEventListener("webglcontextlost",W,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),D!==null&&D.dispose(),De.dispose(),Re.dispose(),xe.dispose(),et.dispose(),st.dispose(),N.dispose(),Le.dispose(),ee.dispose(),te.dispose(),me.dispose(),_e.dispose(),q.dispose(),q.removeEventListener("sessionstart",un),q.removeEventListener("sessionend",Rn),Nt.stop()};function W(E){E.preventDefault(),dc("WebGLRenderer: Context Lost."),X=!0}function Ae(){dc("WebGLRenderer: Context Restored."),X=!1;let E=Vt.autoReset,G=Be.enabled,K=Be.autoUpdate,J=Be.needsUpdate,L=Be.type;ze(),Vt.autoReset=E,Be.enabled=G,Be.autoUpdate=K,Be.needsUpdate=J,Be.type=L}function fe(E){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ye(E){let G=E.target;G.removeEventListener("dispose",Ye),Qe(G)}function Qe(E){nt(E),st.remove(E)}function nt(E){let G=st.get(E).programs;G!==void 0&&(G.forEach(function(K){_e.releaseProgram(K)}),(E.isShaderMaterial||E.isNodeMaterial)&&_e.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,K,J,L,ve){G===null&&(G=Ke);let Pe=L.isMesh&&L.matrixWorld.determinantAffine()<0,Ne=Me(E,G,K,J,L);Fe.setMaterial(J,Pe);let ke=K.index,Ve=1;if(J.wireframe===!0){if(ke=ee.getWireframeAttribute(K),ke===void 0)return;Ve=2}let Je=K.drawRange,ut=K.attributes.position,tt=Je.start*Ve,at=(Je.start+Je.count)*Ve;ve!==null&&(tt=Math.max(tt,ve.start*Ve),at=Math.min(at,(ve.start+ve.count)*Ve)),ke!==null?(tt=Math.max(tt,0),at=Math.min(at,ke.count)):ut!=null&&(tt=Math.max(tt,0),at=Math.min(at,ut.count));let Et=at-tt;if(Et<0||Et===1/0)return;te.setup(L,J,Ne,K,ke);let wt,kt=he;if(ke!==null&&(wt=A.get(ke),kt=v,kt.setIndex(wt)),L.isMesh)J.wireframe===!0?(Fe.setLineWidth(J.wireframeLinewidth*ft()),kt.setMode(Q.LINES)):kt.setMode(Q.TRIANGLES);else if(L.isLine){let gn=J.linewidth;gn===void 0&&(gn=1),Fe.setLineWidth(gn*ft()),L.isLineSegments?kt.setMode(Q.LINES):L.isLineLoop?kt.setMode(Q.LINE_LOOP):kt.setMode(Q.LINE_STRIP)}else L.isPoints?kt.setMode(Q.POINTS):L.isSprite&&kt.setMode(Q.TRIANGLES);if(L.isBatchedMesh)if(Xe.get("WEBGL_multi_draw"))kt.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let gn=L._multiDrawStarts,it=L._multiDrawCounts,bn=L._multiDrawCount,It=ke?A.get(ke).bytesPerElement:1,ns=st.get(J).currentProgram.getUniforms();for(let vn=0;vn<bn;vn++)ns.setValue(Q,"_gl_DrawID",vn),kt.render(gn[vn]/It,it[vn])}else if(L.isInstancedMesh)kt.renderInstances(tt,Et,L.count);else if(K.isInstancedBufferGeometry){let gn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,it=Math.min(K.instanceCount,gn);kt.renderInstances(tt,Et,it)}else kt.render(tt,Et)};function Ct(E,G,K,J){V!==null&&E.isNodeMaterial&&V.setObject(J,E),Ee===!0&&ie.setState(E,K,!1),E.transparent===!0&&E.side===Ut&&E.forceSinglePass===!1?(E.side=cn,E.needsUpdate=!0,ts(E,G,J),E.side=fi,E.needsUpdate=!0,ts(E,G,J),E.side=Ut):ts(E,G,J)}this.compile=function(E,G,K=null){K===null&&(K=E),V!==null&&V.renderStart(E,G,K),b=xe.get(K),b.init(G),w.push(b),K.traverseVisible(function(L){L.isLight&&L.layers.test(G.layers)&&(b.pushLight(L),L.castShadow&&b.pushShadow(L))}),E!==K&&E.traverseVisible(function(L){L.isLight&&L.layers.test(G.layers)&&(b.pushLight(L),L.castShadow&&b.pushShadow(L))}),b.setupLights(),V!==null&&V.updateLights(b.state.lightsArray),we=this.localClippingEnabled,Ee=ie.init(this.clippingPlanes,we),Ee===!0&&ie.setGlobalState(this.clippingPlanes,G),V!==null&&Be.render(b.state.shadowsArray,K,G);let J=new Set;return E.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let ve=L.material;if(ve)if(Array.isArray(ve))for(let Pe=0;Pe<ve.length;Pe++){let Ne=ve[Pe];Ct(Ne,K,G,L),J.add(Ne)}else Ct(ve,K,G,L),J.add(ve)}),b=w.pop(),V!==null&&V.renderEnd(),J},this.compileAsync=function(E,G,K=null){let J=this.compile(E,G,K);return new Promise(L=>{function ve(){if(J.forEach(function(Pe){let ke=st.get(Pe).currentProgram;(ke===void 0||ke.isReady())&&J.delete(Pe)}),J.size===0){L(E);return}setTimeout(ve,10)}Xe.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Pt=null;function tn(E){Pt&&Pt(E)}function un(){Nt.stop()}function Rn(){Nt.start()}let Nt=new yh;Nt.setAnimationLoop(tn),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(E){Pt=E,q.setAnimationLoop(E),E===null?Nt.stop():Nt.start()},q.addEventListener("sessionstart",un),q.addEventListener("sessionend",Rn),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;V!==null&&V.renderStart(E,G);let K=q.enabled===!0&&q.isPresenting===!0,J=D!==null&&(F===null||K)&&D.begin(I,F);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(G),G=q.getCamera()),E.isScene===!0&&E.onBeforeRender(I,E,G,F),b=xe.get(E,w.length),b.init(G),b.state.textureUnits=et.getTextureUnits(),w.push(b),de.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ye.setFromArrayCamera(G):re.setFromProjectionMatrix(de,Hn,G.reversedDepth),we=this.localClippingEnabled,Ee=ie.init(this.clippingPlanes,we),S=Re.get(E,f.length),S.init(),f.push(S),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){let Pe=I.xr.getDepthSensingMesh();Pe!==null&&Qt(Pe,G,-1/0,I.sortObjects)}Qt(E,G,0,I.sortObjects),S.finish(),V!==null&&V.updateLights(b.state.lightsArray),I.sortObjects===!0&&S.sort(Z,ce),je=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,je&&De.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&ie.beginShadows();let L=b.state.shadowsArray;if(Be.render(L,E,G),Ee===!0&&ie.endShadows(),(J&&D.hasRenderPass())===!1){let Pe=S.opaque,Ne=S.transmissive;if(b.setupLights(),G.isArrayCamera){let ke=G.cameras;if(Ne.length>0)for(let Ve=0,Je=ke.length;Ve<Je;Ve++){let ut=ke[Ve];hr(Pe,Ne,E,ut)}je&&De.render(E);for(let Ve=0,Je=ke.length;Ve<Je;Ve++){let ut=ke[Ve];Mi(S,E,ut,ut.viewport)}}else Ne.length>0&&hr(Pe,Ne,E,G),je&&De.render(E),Mi(S,E,G)}F!==null&&C===0&&(et.updateMultisampleRenderTarget(F),et.updateRenderTargetMipmap(F)),J&&D.end(I),E.isScene===!0&&E.onAfterRender(I,E,G),te.resetDefaultState(),ne=-1,z=null,w.pop(),w.length>0?(b=w[w.length-1],et.setTextureUnits(b.state.textureUnits),Ee===!0&&ie.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,f.pop(),f.length>0?S=f[f.length-1]:S=null,V!==null&&V.renderEnd()};function Qt(E,G,K,J){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let Pe=G.isArrayCamera?ye:re;if(!E.frustumCulled||E.intersectsFrustum(Pe)){J&&We.setFromMatrixPosition(E.matrixWorld).applyMatrix4(de);let Ne=Le.update(E),ke=E.material;ke.visible&&S.push(E,Ne,ke,K,We.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let Pe=G.isArrayCamera?ye:re;if(!E.frustumCulled||E.intersectsFrustum(Pe)){let Ne=Le.update(E),ke=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),We.copy(E.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),We.copy(Ne.boundingSphere.center)),We.applyMatrix4(E.matrixWorld).applyMatrix4(de)),Array.isArray(ke)){let Ve=Ne.groups;for(let Je=0,ut=Ve.length;Je<ut;Je++){let tt=Ve[Je],at=ke[tt.materialIndex];at&&at.visible&&S.push(E,Ne,at,K,We.z,tt,G)}}else ke.visible&&S.push(E,Ne,ke,K,We.z,null,G)}}}let ve=E.children;for(let Pe=0,Ne=ve.length;Pe<Ne;Pe++)Qt(ve[Pe],G,K,J)}function Mi(E,G,K,J){let{opaque:L,transmissive:ve,transparent:Pe}=E;b.setupLightsView(K),Ee===!0&&ie.setGlobalState(I.clippingPlanes,K),J&&Fe.viewport(ge.copy(J)),L.length>0&&Rs(L,G,K),ve.length>0&&Rs(ve,G,K),Pe.length>0&&Rs(Pe,G,K),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function hr(E,G,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let tt=Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new pn(1,1,{generateMipmaps:!0,type:tt?Fn:wn,minFilter:vs,samples:Math.max(4,rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let ve=b.state.transmissionRenderTarget[J.id],Pe=J.viewport||ge;ve.setSize(Pe.z*I.transmissionResolutionScale,Pe.w*I.transmissionResolutionScale);let Ne=I.getRenderTarget(),ke=I.getActiveCubeFace(),Ve=I.getActiveMipmapLevel();I.setRenderTarget(ve),I.getClearColor(se),P=I.getClearAlpha(),P<1&&I.setClearColor(16777215,.5),I.clear(),je&&De.render(K);let Je=I.toneMapping;I.toneMapping=Wn;let ut=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),Ee===!0&&ie.setGlobalState(I.clippingPlanes,J),Rs(E,K,J),et.updateMultisampleRenderTarget(ve),et.updateRenderTargetMipmap(ve),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let at=0,Et=G.length;at<Et;at++){let wt=G[at],{object:kt,geometry:gn,material:it,group:bn}=wt;if(it.side===Ut&&kt.layers.test(J.layers)){let It=it.side;it.side=cn,it.needsUpdate=!0,jr(kt,K,J,gn,it,bn),it.side=It,it.needsUpdate=!0,tt=!0}}tt===!0&&(et.updateMultisampleRenderTarget(ve),et.updateRenderTargetMipmap(ve))}I.setRenderTarget(Ne,ke,Ve),I.setClearColor(se,P),ut!==void 0&&(J.viewport=ut),I.toneMapping=Je}function Rs(E,G,K){let J=G.isScene===!0?G.overrideMaterial:null;for(let L=0,ve=E.length;L<ve;L++){let Pe=E[L],{object:Ne,geometry:ke,group:Ve}=Pe,Je=Pe.material;Je.allowOverride===!0&&J!==null&&(Je=J),Ne.layers.test(K.layers)&&jr(Ne,G,K,ke,Je,Ve)}}function jr(E,G,K,J,L,ve){V!==null&&L.isNodeMaterial&&V.setObject(E,L),E.onBeforeRender(I,G,K,J,L,ve),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),L.onBeforeRender(I,G,K,J,E,ve),L.transparent===!0&&L.side===Ut&&L.forceSinglePass===!1?(L.side=cn,L.needsUpdate=!0,I.renderBufferDirect(K,G,J,L,E,ve),L.side=fi,L.needsUpdate=!0,I.renderBufferDirect(K,G,J,L,E,ve),L.side=Ut):I.renderBufferDirect(K,G,J,L,E,ve),E.onAfterRender(I,G,K,J,L,ve)}function ea(E){let G=0;for(let K of E)K.texture!==null&&G++;return G}function ts(E,G,K){G.isScene!==!0&&(G=Ke);let J=st.get(E),L=b.state.lights,ve=b.state.shadowsArray,Pe=L.state.version,Ne=_e.getParameters(E,L.state,ve,G,K,b.state.lightProbeGridArray),ke=_e.getProgramCacheKey(Ne),Ve=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,J.fog=G.fog;let Je=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=N.get(E.envMap||J.environment,Je),J.envMapRotation=J.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Ve===void 0&&(E.addEventListener("dispose",Ye),Ve=new Map,J.programs=Ve,J.programVariants=new Map);let ut=Ve.get(ke);if(ut!==void 0){if(J.currentProgram===ut&&J.lightsStateVersion===Pe)return Cs(E,Ne),ut}else Ne.uniforms=_e.getUniforms(E),V!==null&&E.isNodeMaterial&&V.build(E,K,Ne),E.onBeforeCompile(Ne,I),ut=_e.acquireProgram(Ne,ke),Ve.set(ke,ut),J.uniforms=Ne.uniforms;let tt=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(tt.clippingPlanes=ie.uniform),Cs(E,Ne),J.needsLights=qe(E),J.lightsStateVersion=Pe,J.needsLights&&(tt.ambientLightColor.value=L.state.ambient,tt.sunLights.value=L.state.sun,tt.sunLightShadows.value=L.state.sunShadow,tt.directionalLights.value=L.state.directional,tt.directionalLightShadows.value=L.state.directionalShadow,tt.spotLights.value=L.state.spot,tt.spotLightShadows.value=L.state.spotShadow,tt.rectAreaLights.value=L.state.rectArea,tt.ltc_1.value=L.state.rectAreaLTC1,tt.ltc_2.value=L.state.rectAreaLTC2,tt.pointLights.value=L.state.point,tt.pointLightShadows.value=L.state.pointShadow,tt.hemisphereLights.value=L.state.hemi,tt.sunShadowMatrix.value=L.state.sunShadowMatrix,tt.sunShadowCascade.value=L.state.sunShadowCascade,tt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,tt.spotLightMatrix.value=L.state.spotLightMatrix,tt.spotLightMap.value=L.state.spotLightMap,tt.pointShadowMatrix.value=L.state.pointShadowMatrix),J.numLightProbeGrids=ea(b.state.lightProbeGridArray),J.currentProgram=ut,J.uniformsList=null,ut}function ul(E,G,K,J,L){let ve=st.get(E),Pe=ve.currentProgram.id+","+J+","+L,Ne=ve.programVariants.get(Pe);return Ne===void 0?(Ne=ts(E,G,K),ve.programVariants.set(Pe,Ne)):(ve.currentProgram=Ne,ve.uniformsList=null,ve.outputColorSpace=J,ve.toneMapping=L),Ne}function Ui(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=er.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Cs(E,G){let K=st.get(E);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function Me(E,G,K,J,L){G.isScene!==!0&&(G=Ke),et.resetTextureUnits();let ve=G.fog,Pe=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?G.environment:null,Ne=F===null?I.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:bt.workingColorSpace,ke=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ve=N.get(J.envMap||Pe,ke),Je=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ut=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),tt=!!K.morphAttributes.position,at=!!K.morphAttributes.normal,Et=!!K.morphAttributes.color,wt=Wn;J.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(wt=I.toneMapping);let kt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,gn=kt!==void 0?kt.length:0,it=st.get(J),bn=b.state.lights;if(Ee===!0&&(we===!0||E!==z)){let Wt=E===z&&J.id===ne;ie.setState(J,E,Wt)}let It=!1,ns=!1;J.version===it.__version?it.needsLights&&it.lightsStateVersion!==bn.state.version||L.isBatchedMesh&&it.batching===!1||!L.isBatchedMesh&&it.batching===!0||L.isBatchedMesh&&it.batchingColor===!0&&L._colorsTexture===null||L.isBatchedMesh&&it.batchingColor===!1&&L._colorsTexture!==null||L.isInstancedMesh&&it.instancing===!1||!L.isInstancedMesh&&it.instancing===!0||L.isSkinnedMesh&&it.skinning===!1||!L.isSkinnedMesh&&it.skinning===!0||L.isInstancedMesh&&it.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&it.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&it.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&it.instancingMorph===!1&&L.morphTexture!==null||it.envMap!==Ve||J.fog===!0&&it.fog!==ve||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==ie.numPlanes||it.numIntersection!==ie.numIntersection)||it.vertexAlphas!==Je||it.vertexTangents!==ut||it.morphTargets!==tt||it.morphNormals!==at||it.morphColors!==Et||it.morphTargetsCount!==gn||it.numLightProbeGrids!==ea(b.state.lightProbeGridArray)?It=!0:(it.outputColorSpace!==Ne||it.toneMapping!==wt)&&(ns=!0):(It=!0,it.__version=J.version);let vn=it.currentProgram;(It===!0||ns===!0)&&(vn=ns===!0?ul(J,G,L,Ne,wt):ts(J,G,L),V&&J.isNodeMaterial&&V.onUpdateProgram(J,vn,it));let ta=!1,Fi=!1,is=!1,Tt=vn.getUniforms(),an=it.uniforms;if(Fe.useProgram(vn.program)&&(ta=!0,Fi=!0,is=!0),J.id!==ne&&(ne=J.id,Fi=!0),ta||z!==E){Fe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Tt.setValue(Q,"projectionMatrix",E.projectionMatrix),Tt.setValue(Q,"viewMatrix",E.matrixWorldInverse);let nn=Tt.map.cameraPosition;nn!==void 0&&nn.setValue(Q,Ue.setFromMatrixPosition(E.matrixWorld)),rt.logarithmicDepthBuffer&&Tt.setValue(Q,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Tt.setValue(Q,"isOrthographic",E.isOrthographicCamera===!0),z!==E&&(z=E,Fi=!0,is=!0)}if(it.needsLights&&(bn.state.sunShadowMap.length>0&&Tt.setValue(Q,"sunShadowMap",bn.state.sunShadowMap,et),bn.state.directionalShadowMap.length>0&&Tt.setValue(Q,"directionalShadowMap",bn.state.directionalShadowMap,et),bn.state.spotShadowMap.length>0&&Tt.setValue(Q,"spotShadowMap",bn.state.spotShadowMap,et),bn.state.pointShadowMap.length>0&&Tt.setValue(Q,"pointShadowMap",bn.state.pointShadowMap,et)),L.isSkinnedMesh){Tt.setOptional(Q,L,"bindMatrix"),Tt.setOptional(Q,L,"bindMatrixInverse");let Wt=L.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Tt.setValue(Q,"boneTexture",Wt.boneTexture,et))}L.isBatchedMesh&&(Tt.setOptional(Q,L,"batchingTexture"),Tt.setValue(Q,"batchingTexture",L._matricesTexture,et),Tt.setOptional(Q,L,"batchingIdTexture"),Tt.setValue(Q,"batchingIdTexture",L._indirectTexture,et),Tt.setOptional(Q,L,"batchingColorTexture"),L._colorsTexture!==null&&Tt.setValue(Q,"batchingColorTexture",L._colorsTexture,et));let Yn=K.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&O.update(L,K,vn),(Fi||it.receiveShadow!==L.receiveShadow)&&(it.receiveShadow=L.receiveShadow,Tt.setValue(Q,"receiveShadow",L.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&G.environment!==null&&(an.envMapIntensity.value=G.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Hg()),Fi){if(Tt.setValue(Q,"toneMappingExposure",I.toneMappingExposure),it.needsLights&&Oe(an,is),ve&&J.fog===!0&&Se.refreshFogUniforms(an,ve),Se.refreshMaterialUniforms(an,J,R,Y,b.state.transmissionRenderTarget[E.id]),it.needsLights&&it.numLightProbeGrids>0){let Wt=g,nn=0;for(let si of b.state.lightProbeGridArray)si.texture!==null&&(Wt.textures[nn]=si.texture,Wt.min[nn]=si.boundingBox.min,Wt.max[nn]=si.boundingBox.max,Wt.resolution[nn]=si.resolution,Wt.intensity[nn]=si.intensity,nn++);for(let si in Wt)Wt[si].length=nn;an.probesSH.value=Wt.textures,an.probesMin.value=Wt.min,an.probesMax.value=Wt.max,an.probesResolution.value=Wt.resolution,an.probesIntensity.value=Wt.intensity}er.upload(Q,Ui(it),an,et)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(er.upload(Q,Ui(it),an,et),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Tt.setValue(Q,"center",L.center),Tt.setValue(Q,"modelViewMatrix",L.modelViewMatrix),Tt.setValue(Q,"normalMatrix",L.normalMatrix),Tt.setValue(Q,"modelMatrix",L.matrixWorld),J.uniformsGroups!==void 0){let Wt=J.uniformsGroups;for(let nn=0,si=Wt.length;nn<si;nn++){let zc=Wt[nn];me.update(zc,vn),me.bind(zc,vn)}}return vn}function Oe(E,G){E.ambientLightColor.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function qe(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(E,G,K){let J=st.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),st.get(E.texture).__webglTexture=G,st.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:K,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let K=st.get(E);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,K=0){F=E,ue=G,C=K;let J=null,L=!1,ve=!1;if(E){let Ne=st.get(E);if(Ne.__useDefaultFramebuffer!==void 0){Fe.bindFramebuffer(Q.FRAMEBUFFER,Ne.__webglFramebuffer),ge.copy(E.viewport),Ce.copy(E.scissor),oe=E.scissorTest,Fe.viewport(ge),Fe.scissor(Ce),Fe.setScissorTest(oe),ne=-1;return}else if(Ne.__webglFramebuffer===void 0)et.setupRenderTarget(E);else if(Ne.__hasExternalTextures)et.rebindTextures(E,st.get(E.texture).__webglTexture,st.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Je=E.depthTexture;if(Ne.__boundDepthTexture!==Je){if(Je!==null&&st.has(Je)&&(E.width!==Je.image.width||E.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(E)}}let ke=E.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ve=!0);let Ve=st.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?J=Ve[G][K]:J=Ve[G],L=!0):E.samples>0&&et.useMultisampledRTT(E)===!1?J=st.get(E).__webglMultisampledFramebuffer:Array.isArray(Ve)?J=Ve[K]:J=Ve,ge.copy(E.viewport),Ce.copy(E.scissor),oe=E.scissorTest}else ge.copy(j).multiplyScalar(R).round(),Ce.copy(Te).multiplyScalar(R).round(),oe=be;if(K!==0&&(J=B),Fe.bindFramebuffer(Q.FRAMEBUFFER,J)&&Fe.drawBuffers(E,J),Fe.viewport(ge),Fe.scissor(Ce),Fe.setScissorTest(oe),L){let Ne=st.get(E.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ne.__webglTexture,K)}else if(ve){let Ne=G;for(let ke=0;ke<E.textures.length;ke++){let Ve=st.get(E.textures[ke]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+ke,Ve.__webglTexture,K,Ne)}}else if(E!==null&&K!==0){let Ne=st.get(E.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ne.__webglTexture,K)}ne=-1};function Ze(E){let G=st.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=rt.textureFormatReadable(E.format),G.__typeReadable=rt.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,K,J,L,ve,Pe,Ne=0){if(!(E&&E.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=st.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pe!==void 0&&(ke=ke[Pe]),Array.isArray(ke)&&(ke=ke[0]),ke){let Ve=Fe.getBoundFramebuffer(Q.READ_FRAMEBUFFER);Fe.bindFramebuffer(Q.READ_FRAMEBUFFER,ke);try{let Je=E.textures[Ne],ut=Je.format,tt=Je.type;E.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ne);let at=Ze(Je);if(at.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-J&&K>=0&&K<=E.height-L&&Q.readPixels(G,K,J,L,U.convert(ut),U.convert(tt),ve)}finally{Fe.bindFramebuffer(Q.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(E,G,K,J,L,ve,Pe,Ne=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=st.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Pe!==void 0&&(ke=ke[Pe]),Array.isArray(ke)&&(ke=ke[0]),ke)if(G>=0&&G<=E.width-J&&K>=0&&K<=E.height-L){let Ve=Fe.getBoundFramebuffer(Q.READ_FRAMEBUFFER);Fe.bindFramebuffer(Q.READ_FRAMEBUFFER,ke);let Je=E.textures[Ne],ut=Je.format,tt=Je.type;E.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ne);let at=Ze(Je);if(at.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Et=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Et),Q.bufferData(Q.PIXEL_PACK_BUFFER,ve.byteLength,Q.STREAM_READ),Q.readPixels(G,K,J,L,U.convert(ut),U.convert(tt),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Fe.bindFramebuffer(Q.READ_FRAMEBUFFER,Ve);let wt=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await Xu(Q,wt,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Et),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,ve),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(Et),Q.deleteSync(wt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,K=0){let J=Math.pow(2,-K),L=Math.floor(E.image.width*J),ve=Math.floor(E.image.height*J),Pe=G!==null?G.x:0,Ne=G!==null?G.y:0;et.setTexture2D(E,0),Fe.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,K,0,0,Pe,Ne,L,ve),Fe.unbindTexture()},this.copyTextureToTexture=function(E,G,K=null,J=null,L=0,ve=0){let Pe,Ne,ke,Ve,Je,ut,tt,at,Et,wt=E.isCompressedTexture?E.mipmaps[ve]:E.image;if(K!==null)Pe=K.max.x-K.min.x,Ne=K.max.y-K.min.y,ke=K.isBox3?K.max.z-K.min.z:1,Ve=K.min.x,Je=K.min.y,ut=K.isBox3?K.min.z:0;else{let Tt=Math.pow(2,-L);Pe=Math.floor(E.width*Tt),Ne=Math.floor(E.height*Tt),E.isDataArrayTexture?ke=wt.depth:E.isData3DTexture?ke=Math.floor(wt.depth*Tt):ke=1,Ve=0,Je=0,ut=0}J!==null?(tt=J.x,at=J.y,Et=J.z):(tt=0,at=0,Et=0);let kt=U.convert(G.format),gn=U.convert(G.type),it;G.isData3DTexture?(et.setTexture3D(G,0),it=Q.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(et.setTexture2DArray(G,0),it=Q.TEXTURE_2D_ARRAY):(et.setTexture2D(G,0),it=Q.TEXTURE_2D),Fe.activeTexture(Q.TEXTURE0),Fe.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,G.flipY),Fe.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Fe.pixelStorei(Q.UNPACK_ALIGNMENT,G.unpackAlignment);let bn=Fe.getParameter(Q.UNPACK_ROW_LENGTH),It=Fe.getParameter(Q.UNPACK_IMAGE_HEIGHT),ns=Fe.getParameter(Q.UNPACK_SKIP_PIXELS),vn=Fe.getParameter(Q.UNPACK_SKIP_ROWS),ta=Fe.getParameter(Q.UNPACK_SKIP_IMAGES);Fe.pixelStorei(Q.UNPACK_ROW_LENGTH,wt.width),Fe.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,wt.height),Fe.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ve),Fe.pixelStorei(Q.UNPACK_SKIP_ROWS,Je),Fe.pixelStorei(Q.UNPACK_SKIP_IMAGES,ut);let Fi=E.isDataArrayTexture||E.isData3DTexture,is=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let Tt=st.get(E),an=st.get(G),Yn=st.get(Tt.__renderTarget),Wt=st.get(an.__renderTarget);Fe.bindFramebuffer(Q.READ_FRAMEBUFFER,Yn.__webglFramebuffer),Fe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let nn=0;nn<ke;nn++)Fi&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,st.get(E).__webglTexture,L,ut+nn),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,st.get(G).__webglTexture,ve,Et+nn)),Q.blitFramebuffer(Ve,Je,Ve+Pe,Je+Ne,tt,at,tt+Pe,at+Ne,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Fe.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(L!==0||E.isRenderTargetTexture||st.has(E)){let Tt=st.get(E),an=st.get(G);Fe.bindFramebuffer(Q.READ_FRAMEBUFFER,H),Fe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,$);for(let Yn=0;Yn<ke;Yn++)Fi?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Tt.__webglTexture,L,ut+Yn):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Tt.__webglTexture,L),is?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,an.__webglTexture,ve,Et+Yn):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,an.__webglTexture,ve),L!==0?Q.blitFramebuffer(Ve,Je,Ve+Pe,Je+Ne,tt,at,tt+Pe,at+Ne,Q.COLOR_BUFFER_BIT,Q.NEAREST):is?Q.copyTexSubImage3D(it,ve,tt,at,Et+Yn,Ve,Je,Pe,Ne):Q.copyTexSubImage2D(it,ve,tt,at,Ve,Je,Pe,Ne);Fe.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else is?E.isDataTexture||E.isData3DTexture?Q.texSubImage3D(it,ve,tt,at,Et,Pe,Ne,ke,kt,gn,wt.data):G.isCompressedArrayTexture?Q.compressedTexSubImage3D(it,ve,tt,at,Et,wt.width,wt.height,ke,kt,wt.data):Q.texSubImage3D(it,ve,tt,at,Et,Pe,Ne,ke,kt,gn,wt):E.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,ve,tt,at,Pe,Ne,kt,gn,wt.data):E.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,ve,tt,at,wt.width,wt.height,kt,wt.data):Q.texSubImage2D(Q.TEXTURE_2D,ve,tt,at,Pe,Ne,kt,gn,wt);Fe.pixelStorei(Q.UNPACK_ROW_LENGTH,bn),Fe.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,It),Fe.pixelStorei(Q.UNPACK_SKIP_PIXELS,ns),Fe.pixelStorei(Q.UNPACK_SKIP_ROWS,vn),Fe.pixelStorei(Q.UNPACK_SKIP_IMAGES,ta),ve===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&Q.generateMipmap(it),Fe.unbindTexture()},this.initRenderTarget=function(E){st.get(E).__webglFramebuffer===void 0&&et.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?et.setTextureCube(E,0):E.isData3DTexture?et.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?et.setTexture2DArray(E,0):et.setTexture2D(E,0),Fe.unbindTexture()},this.resetState=function(){ue=0,C=0,F=null,Fe.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Ph=`vec3 film(vec3 c){ c*=${.8.toFixed(2)}; c=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956)*c; c=mat3(.856627,.137319,.111898,.0951212,.761242,.0767994,.0482516,.101439,.811302)*c; c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.); vec3 a=c*c,b=a*a; c=15.5*b*a-40.14*b*c+31.96*b-6.868*a*c+.4298*a+.1191*c-.00232; c=mat3(1.1271006,-.1413298,-.14132977,-.11060664,1.1578237,-.11060664,-.016493939,-.016493939,1.2519364)*c; c=pow(max(vec3(0.),c),vec3(2.2)); c=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187)*c; c=clamp(c,0.,1.); c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c)); c=mix(c,c*c*(3.-2.*c),.38); float l=dot(c,vec3(.3,.59,.11)); return clamp(mix(vec3(l),c,1.16),0.,1.); }
`;xt.common+=`
`+Ph;xt.colorspace_fragment="gl_FragColor=vec4(film(gl_FragColor.rgb),gl_FragColor.a);";var ae=(i=0,e=0,t=0)=>new le(i,e,t),Ie=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),mt=(i,e,t)=>i+(e-i)*t,pe=(i=0,e=1)=>i+Math.random()*(e-i),Bt=(i,e)=>1-Math.exp(-i*e),Xt=/OculusBrowser|Quest|Pico/i.test(navigator.userAgent),Yt=!Xt&&matchMedia("(pointer: coarse)").matches,ir=!Xt&&!Yt,Vg={Float32Array,Int8Array,Uint8Array,Uint16Array,Uint32Array},Ih={},Ji=async i=>{let e=await fetch("assets/"+i);if(!e.ok)throw Error(i);return e},Qo=async(i="shapes.bin")=>{let e=await Ji(i),t=await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),n=new DataView(t).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=4+n+(4-n%4)%4;for(let o in s)Ih[o]={...s[o],buf:t,start:r}},Zr=(i,e)=>{let t=Ih[i],n=t[e];return new Vg[n[0]](t.buf,t.start+n[1],n[2])},Ii=(i,e)=>{let t=e?new Gn:new Dt;return t.setAttribute("position",new Ft(Zr(i,"pos"),3)),t.setAttribute("nor",new Ft(Zr(i,"nor"),4,!0)),t.setAttribute("mat",new Ft(Zr(i,"mat"),4,!0)),t.setAttribute("uv",new Ft(Zr(i,"uv"),2)),t.setIndex(new Ft(Zr(i,"idx"),1)),t},An=async(i,{srgb:e=!0,repeat:t=!1,size:n=0,aniso:s=8}={})=>{let r=await(await Ji(i)).blob(),o={colorSpaceConversion:"none",premultiplyAlpha:"none"};n&&Object.assign(o,{resizeWidth:n[0]||n,resizeHeight:n[1]||n,resizeQuality:"high"});let l=new fn(await createImageBitmap(r,o));return l.flipY=!1,e&&(l.colorSpace=en),t&&(l.wrapS=l.wrapT=qs),l.anisotropy=s,l.needsUpdate=!0,l},Li=ae(-.5,.52,.36).normalize(),qn={uSun:{value:Li},uO:{value:ae()},uT:{value:0},uWhite:{value:0},uGlow:{value:new vt(0,0,0)}},Gg=`uniform vec3 uSun,uO,uGlow; uniform float uT,uWhite;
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
`,At=(i,e,t,n={})=>new Kt({side:n.side??fi,transparent:!!n.blend,depthWrite:n.write??!n.blend,depthTest:n.test??!0,blending:n.blend||_n,...n.blend===Sn?{blendSrc:Nr,blendDst:Qs,blendSrcAlpha:Nr,blendDstAlpha:Qs}:{},uniforms:{...qn,...n.u},vertexShader:`uniform vec3 uO; uniform float uT; varying vec3 vP; ${i} ${n.vdef||""} void main(){ ${e} gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); ${n.vend||""} }`,fragmentShader:`${n.prec||""}${Gg} varying vec3 vP; ${i}
#include <common>
${n.def||""}
void main(){ vec3 c=vec3(0.); float al=1.; ${t} gl_FragColor=vec4(c,al);
${n.data?"":"#include <colorspace_fragment>"}
${n.end||""} }`}),$i=(i,e)=>{let t=new Gn,n=new ln(1,1),s={g:t};t.index=n.index,t.setAttribute("position",n.attributes.position);for(let[r,o]of Object.entries(e))s[r]=new on(new Float32Array(i*o),o),s[r].setUsage(On),t.setAttribute(r,s[r]);return t.instanceCount=0,s},Ki="gl_FragColor.rgb*=gl_FragColor.a;";var Di=ae(3226,8,3533),Wg=1500;async function Lh(i,e,t){let n=await(await Ji("land.bin")).arrayBuffer(),s=new Int16Array(n,0,257*257),r=new Int16Array(n,257*257*2,16641),o=24576,l=98304;e();let u=(k,Y,R,Z,ce)=>{let j=Ie((Z/R+.5)*(Y-1),0,Y-1.001),Te=Ie((ce/R+.5)*(Y-1),0,Y-1.001),be=Math.floor(j),re=Math.floor(Te),ye=j-be,Ee=Te-re,we=re*Y+be;return((k[we]*(1-ye)+k[we+1]*ye)*(1-Ee)+(k[we+Y]*(1-ye)+k[we+Y+1]*ye)*Ee)/10},h=(k,Y)=>Math.abs(k)<o/2&&Math.abs(Y)<o/2?u(s,257,o,k,Y):u(r,129,l,k,Y),d=new lt(new Pr(1,48,32),At("","vP=position*100.;","vec3 d=normalize(vP); c=sky(d); float s=dot(d,uSun); c+=vec3(1.,.9,.72)*(smoothstep(.99955,.9998,s)*26.+pow(max(s,0.),900.)*2.2+pow(max(s,0.),120.)*.35); if(d.y>.02){ vec2 q=d.xz/(d.y+.16); float n=ns(vec3(q*vec2(1.1,3.2)+vec2(4.,1.),1.))*.55+ns(vec3(q*vec2(2.7,8.)+7.,4.))*.3+ns(vec3(q*vec2(6.,19.)+3.,2.))*.15; float w=smoothstep(.52,.86,n+.16*ns(vec3(q*.55,9.)))*smoothstep(.03,.3,d.y)*.42; c=mix(c,vec3(1.05,1.05,1.06)+vec3(.5,.35,.2)*pow(max(s,0.),6.),w); } c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:cn,write:!1,data:!ir||t.lightSky,vend:"gl_Position.z=gl_Position.w*.99999;"}));if(d.renderOrder=-4,d.frustumCulled=!1,i.add(d),!ir||t.lightSky){let k=new _s(1024,{type:Fn}),Y=new Qn,R=new Xi(1,1e3,k),Z=d.material;Y.add(d),R.update(t,Y),i.add(d),Z.dispose(),d.material=At("","vP=position*100.;","vec3 d=normalize(vP); c=textureCube(uC,d).rgb; float s=dot(d,uSun); c+=vec3(1.,.9,.72)*smoothstep(.99955,.9998,s)*26.; c=mix(c,vec3(.86,.89,.93),1.-exp(-uWhite*900.));",{side:cn,write:!1,vend:"gl_Position.z=gl_Position.w*.99999;",def:"uniform samplerCube uC;",u:{uC:{value:k.texture}}})}let c=(()=>{let k=77;return()=>(k=k*16807%2147483647)/2147483647})(),a=[],x=(k,Y,R,Z)=>{let ce=Wg+(c()-.5)*180;for(let j=0;j<Z;j++){let Te=c()*6.28,be=j?R*(.35+.5*c()):0,re=R*(j?.62+.5*c():1.15);a.push({x:k+Math.cos(Te)*be,z:Y+Math.sin(Te)*be,y:ce+re*.23,s:re,id:Math.floor(c()*8),m:c()<.5?-1:1})}},y=Xt||Yt?52:84;for(let k=0;k<y;k++){let Y=c(),R=mt(-10500,5200,Y)+(c()-.5)*13e3,Z=mt(-11200,5600,Y)+(c()-.5)*13e3,ce=Math.abs((R+9200)*.7-(Z+9900)*.62);x(R,Z,420+c()*780*(ce<700?.55:1),Xt?2+Math.floor(c()*2):3+Math.floor(c()*3))}for(let k=0;k<(ir?130:70);k++){let Y=c()*6.28,R=15e3+c()*26e3;x(Math.cos(Y)*R-2e3,Math.sin(Y)*R-2e3,1100+c()*2100,1+(c()<.4))}let _=36e3,m=document.createElement("canvas");m.width=m.height=1024;let p=m.getContext("2d");p.fillStyle="#fff",p.fillRect(0,0,1024,1024);for(let k of a){let Y=(k.y-60)/Li.y,R=((k.x-Li.x*Y)/_+.5)*1024,Z=((k.z-Li.z*Y)/_+.5)*1024,ce=k.s*.4/_*1024,j=p.createRadialGradient(R,Z,ce*.25,R,Z,ce);j.addColorStop(0,"rgba(0,0,0,.62)"),j.addColorStop(.7,"rgba(0,0,0,.38)"),j.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=j,p.fillRect(R-ce,Z-ce,ce*2,ce*2)}let M=new hi(m);M.flipY=!1;let T=Xt||Yt,g=(k,Y)=>An("land_"+k+".webp",{size:Y,aniso:T?4:12}).then(R=>(e(),R)),[S,b,f,w,D,I]=await Promise.all([g("nw",Yt?2048:0),g("se",Yt?2048:0),g("ne",0),g("sw",T?2048:0),g("far",T?1024:0),g("mid",T?2048:0)]),X=`vec3 w=vP+uO; vec3 t=texture2D(uA,vU).rgb; float d=length(vP); float n1=ns(vec3(w.xz*.09,1.)), n2=ns(vec3(w.xz*.41,3.)); float k=1.-smoothstep(400.,3200.,d); t*=1.+k*((n1-.5)*.34+(n2-.5)*.42); float sh=mix(1.,texture2D(uS,w.xz/${_}.+.5).r,step(abs(w.x),${_/2}.)*step(abs(w.z),${_/2}.)); float l=dot(t,vec3(.3,.5,.2)); float water=smoothstep(.0,.03,t.b-t.r*1.1)*smoothstep(.14,.05,l)*uW*.16; { float fo=smoothstep(.0,.03,t.b-t.r*1.05)*smoothstep(.17,.07,l); t=mix(t,vec3(l)*vec3(.62,1.08,.50),fo*.75); } vec3 r=reflect(normalize(vP),vec3(0.,1.,0.)); c=t*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*1.08; c=mix(c,vec3(.02,.05,.07)+sky(r)*(.12+.88*pow(1.-max(r.y,0.),5.))+vec3(5.,4.3,3.2)*pow(max(dot(r,uSun),0.),260.)*sh,water*.8); c=air(c,vP);`,V=[],B=(k,Y,R,Z,ce,j,Te,be=1)=>{let re=[],ye=[],Ee=[];for(let Ue=0;Ue<=ce;Ue++)for(let We=0;We<=ce;We++){let Ke=Y+We/ce*Z,je=R+Ue/ce*Z;re.push(Ke,j(Ke,je),je),ye.push(We/ce,Ue/ce)}for(let Ue=0;Ue<ce;Ue++)for(let We=0;We<ce;We++){let Ke=Y+(We+.5)/ce*Z,je=R+(Ue+.5)/ce*Z;if(Te&&Math.abs(Ke)<Te&&Math.abs(je)<Te)continue;let ft=Ue*(ce+1)+We;Ee.push(ft,ft+ce+1,ft+1,ft+1,ft+ce+1,ft+ce+2)}let we=new Dt;we.setAttribute("position",new dt(re,3)),we.setAttribute("uv",new dt(ye,2)),we.setIndex(Ee);let de=new lt(we,At("varying vec2 vU;","vP=position-uO; vU=uv;",X,{def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:k},uS:{value:M},uW:{value:be}},vend:"{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*1.1,1.); gl_Position.z=q.z/q.w*gl_Position.w; }"}));return de.frustumCulled=!1,de.renderOrder=-5,de.box=[ae(Y+Z/2,60,R+Z/2),Z*.72],i.add(de),V.push(de),de},H=o/2,$=T?48:96,ue=[B(S,-H,-H,H,$,h),B(f,0,-H,H,$,h),B(w,-H,0,H,$,h),B(b,0,0,H,$,h),B(I,-o,-o,o*2,64,(k,Y)=>h(k,Y)-(Math.abs(k)<=H+10&&Math.abs(Y)<=H+10?4:0),H,0),B(D,-l/2,-l/2,l,64,(k,Y)=>h(k,Y)-(Math.abs(k)<=o+10&&Math.abs(Y)<=o+10?9:0),o,0)],[C,F]=await Promise.all([An("clouds_a.webp",{srgb:!1}),An("clouds_b.webp",{srgb:!1})]);e();let ne=$i(a.length,{iP:4,iD:2}),z=new lt(ne.g,At("varying vec2 vU,vS; varying vec3 vL; varying float vA;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,0.),f)), o=cross(f,r); vP=q+(r*position.x+o*position.y)*iP.w; vec2 u=position.xy*vec2(iD.y,-1.)*.985+.5; vU=(vec2(mod(iD.x,4.),floor(iD.x/4.))+u)/vec2(4.,2.); vL=vec3(dot(uSun,r)*iD.y,dot(uSun,o),dot(uSun,f)); float d=length(q); vA=smoothstep(iP.w*.10,iP.w*.55,d);","vec4 a=texture2D(uA,vU); al=a.a*vA; if(al<.006) discard; vec3 b=texture2D(uB,vU).rgb; vec3 w=vL*vL; float s=w.x*(vL.x>0.?a.r:a.g)+w.y*(vL.y>0.?a.b:b.r)+w.z*(vL.z>0.?b.g:b.b); vec3 d=normalize(vP); float fw=pow(max(dot(d,uSun),0.),6.); c=vec3(1.62,1.46,1.24)*s*(1.+fw*.8*(1.-a.a))+vec3(.30,.38,.52)*(a.b*.75+.25)+vec3(.13,.14,.11)*b.r; c=air(c,vP);",{blend:Sn,vdef:"attribute vec4 iP; attribute vec2 iD; uniform vec3 uSun;",def:"uniform sampler2D uA,uB;",u:{uA:{value:C},uB:{value:F}},end:Ki}));z.frustumCulled=!1,z.renderOrder=2,i.add(z);let ge=0,Ce=new Ri,oe=new ot,se=new Vi,P={lands:V,h,C:a,skin:X,shade:M,photo2(){let ce=Object.assign(document.createElement("canvas"),{width:720,height:720}),j=ce.getContext("2d"),Te=(we,de)=>[(we- -6200)/10600*720,(de-700)/10600*720],be=H/10600*720;for(let[we,de,Ue]of[[w,-H,0],[b,0,0]])j.drawImage(we.image,...Te(de,Ue),be+1,be+1);j.globalCompositeOperation="saturation",j.fillStyle="#777",j.globalAlpha=.75,j.fillRect(0,0,720,720),j.globalAlpha=.55,j.globalCompositeOperation="soft-light",j.fillStyle="#ffe9b8",j.fillRect(0,0,720,720),j.globalAlpha=.26,j.globalCompositeOperation="screen",j.fillStyle="#e8d6a8",j.fillRect(0,0,720,720),j.globalAlpha=1,j.globalCompositeOperation="source-over";let re=[[-3700,6190],[-3157,6096],[-2550,6319],[1160,6266],[2172,5461],[2870,4895]].map(we=>Te(...we));j.strokeStyle="#c3240f",j.lineWidth=9,j.lineCap="round",j.setLineDash([24,17]),j.beginPath(),re.forEach((we,de)=>de?j.lineTo(...we):j.moveTo(...we)),j.stroke(),j.setLineDash([]);let ye=re[0],Ee=re[5];j.lineWidth=10,j.beginPath(),j.ellipse(Ee[0]+14,Ee[1]-12,40,36,.3,.2,6.6),j.stroke(),j.fillStyle="#c3240f";for(let we=0;we<4;we++)j.fillRect(ye[0]-26-we*36,ye[1]-15-(we===0?8:0),30,30+(we===0?8:0));return{c:ce,a:[ye[0]-20,ye[1]],b:Ee,N:720}},share:1,clouds:z,photo(){let ce=Object.assign(document.createElement("canvas"),{width:720,height:720}),j=ce.getContext("2d"),Te=(Ee,we)=>[(Ee- -11200)/17200*720,(we- -11600)/17200*720],be=H/17200*720;for(let[Ee,we,de]of[[S,-H,-H],[f,0,-H],[w,-H,0],[b,0,0]])j.drawImage(Ee.image,...Te(we,de),be+1,be+1);j.globalCompositeOperation="saturation",j.fillStyle="#777",j.globalAlpha=.75,j.fillRect(0,0,720,720),j.globalAlpha=.55,j.globalCompositeOperation="soft-light",j.fillStyle="#ffe9b8",j.fillRect(0,0,720,720),j.globalAlpha=.26,j.globalCompositeOperation="screen",j.fillStyle="#e8d6a8",j.fillRect(0,0,720,720),j.globalAlpha=1,j.globalCompositeOperation="source-over";let re=Te(-9200,-9900),ye=Te(Di.x,Di.z);return j.strokeStyle="#c3240f",j.lineWidth=9,j.lineCap="round",j.setLineDash([26,20]),j.beginPath(),j.moveTo(...re),j.lineTo(ye[0]-40,ye[1]-43),j.stroke(),j.setLineDash([]),j.lineWidth=10,j.beginPath(),j.ellipse(ye[0],ye[1],50,44,.3,.2,6.6),j.stroke(),j.save(),j.translate(re[0]+30,re[1]+32),j.rotate(Math.atan2(ye[1]-re[1],ye[0]-re[0])),j.fillStyle="#c3240f",j.fillRect(-9,-48,18,96),j.fillRect(-44,-8,84,16),j.fillRect(-46,-20,13,40),j.restore(),{c:ce,a:re,b:ye,N:720}},inside(k){let Y=0;for(let R of a){let Z=k.x-R.x,ce=k.z-R.z,j=R.s*.33;if(Math.abs(Z)>j||Math.abs(ce)>j)continue;let Te=(k.y-R.y+R.s*.02)*1.35,be=Math.hypot(Z,Te,ce)/j;be<1&&(Y=Math.max(Y,Math.min(1,(1-be)*2.6)))}return Y},update(k,Y,R){oe.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),Ce.setFromProjectionMatrix(oe);for(let ce of ue)se.center.copy(ce.box[0]).sub(Y),se.radius=ce.box[1],ce.visible=R.isXR?!0:Ce.intersectsSphere(se);if(d.position.set(0,0,0),ge-- >0)return;ge=6;for(let ce of a)ce.d=(ce.x-Y.x)**2+(ce.y-Y.y)**2+(ce.z-Y.z)**2;a.sort((ce,j)=>j.d-ce.d);let Z=0;for(let ce of a)P.share<1&&(ce.id*37+Math.round(ce.s))%100>P.share*100||(ne.iP.setXYZW(Z,ce.x,ce.y,ce.z,ce.s),ne.iD.setXY(Z++,ce.id,ce.m));ne.g.instanceCount=Z,ne.iP.needsUpdate=ne.iD.needsUpdate=!0}};return P}var yt={loco:{car:!0,name:"\u05D4\u05E7\u05D8\u05E8",len:28.4,span:15,mid:[0,3,-3],hits:[[0,2.9,-4.4,1.6,2,9.3,"body"],[0,2.4,9.3,1.75,2,4.7,"body"]]},box:{car:!0,len:13,span:7,mid:[0,2.7,0],hits:[[0,2.5,0,1.75,2.2,6.1,"body"]]},fuel:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.7,0,1.6,2,6.1,"body"]]},flat:{car:!0,len:13,span:7,mid:[0,2.9,0],hits:[[0,2.5,0,1.9,2,6.1,"body"]]},flak:{car:!0,len:13,span:7,mid:[0,3,0],hits:[[0,2.5,0,1.8,2.2,6.1,"body"]]},jeep:{car:!0,len:5.2,span:3,mid:[0,1.2,0],hits:[[0,1.1,0,1.2,1.2,2.6,"body"]]},truck:{car:!0,len:9.4,span:5,mid:[0,1.9,0],hits:[[0,2,0,1.6,2.1,4.7,"body"]]},half:{car:!0,len:8.2,span:4.5,mid:[0,1.5,0],hits:[[0,1.5,0,1.6,1.6,4.1,"body"]]},scout:{car:!0,len:6.6,span:4,mid:[0,1.5,0],hits:[[0,1.4,0,1.5,1.5,3.3,"body"]]},panz:{car:!0,len:8,span:5,mid:[0,1.6,0],hits:[[0,1.5,0,1.9,1.6,3.9,"body"]]},post:{car:!0,len:4,span:3,mid:[0,1.4,0],hits:[[0,1.5,0,1.6,1.6,2,"body"]]},p51:{props:[[0,-.2,-2.91,1.42]],eye:[0,.52,.7],name:"\u05DE\u05D5\u05E1\u05D8\u05E0\u05D2 P-51",max:190,roll:1.75,turn:.92,hull:100,rockets:6,guns:[[-2.45,-.95,-1.2],[-2.2,-.95,-1.2],[2.2,-.95,-1.2],[2.45,-.95,-1.2]],note:"\u05D4\u05DE\u05D4\u05D9\u05E8 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#16181a"},spit:{props:[[0,2.03,-4.33,1.55]],eye:[0,2.72,.02],name:"\u05E1\u05E4\u05D9\u05D8\u05E4\u05D9\u05D9\u05E8",max:172,roll:2.25,turn:1.12,hull:85,rockets:4,guns:[[-2.1,-.95,-2.2],[2.1,-.95,-2.2],[-3.1,-.9,-1.4],[3.1,-.9,-1.4]],note:"\u05D4\u05D6\u05E8\u05D9\u05D6 \u05D1\u05D9\u05D5\u05EA\u05E8",blade:"#1a1613"},f6f:{props:[[0,2.43,-3.68,1.98]],eye:[0,3.6,.16],name:"\u05D4\u05DC\u05E7\u05D8 F6F",max:160,roll:1.5,turn:.86,hull:150,rockets:8,guns:[[-2.6,-1.35,-1.4],[-2.3,-1.35,-1.4],[2.3,-1.35,-1.4],[2.6,-1.35,-1.4]],note:"\u05D4\u05D7\u05D6\u05E7 \u05D1\u05D9\u05D5\u05EA\u05E8, 8 \u05E8\u05E7\u05D8\u05D5\u05EA",blade:"#121314"},fw:{props:[[0,.19,-2.55,1.65]],eng:[[0,.2,-2]],span:5.25,len:[-2.6,5],hits:[[0,.35,.9,.75,.85,3.6,"body"],[0,-.1,-.2,5.1,.4,1.1,"wing"]],mid:[0,.2,.5],hp:28},bf:{props:[[0,1.87,-3.47,1.5]],eng:[[0,1.9,-2.6]],span:4.96,len:[-3.8,4.9],hits:[[0,2,.2,.7,.85,4,"body"],[0,1.65,-.7,4.9,.4,1.1,"wing"]],mid:[0,1.9,0],hp:24},he:{props:[[-2.71,-.46,-7.72,1.68],[2.63,-.46,-7.72,1.68]],eng:[[-2.7,-.4,-6],[2.65,-.4,-6]],span:11.3,len:[-8.8,8.2],hits:[[-2.7,-.4,-5.6,.95,.95,2.1,"e0"],[2.65,-.4,-5.6,.95,.95,2.1,"e1"],[0,.5,0,1.05,1.35,8.3,"body"],[-6.2,.1,-3.6,5.2,.5,1.9,"w0"],[6.2,.1,-3.6,5.2,.5,1.9,"w1"]],mid:[0,.2,0],guns:[[0,2.1,-.4],[0,-1.3,0]]},ju:{props:[[-2.69,-.2,-5.98,1.84],[2.69,-.2,-5.98,1.84]],eng:[[-2.7,-.1,-4.6],[2.7,-.1,-4.6]],span:10,len:[-6.7,7.8],hits:[[-2.7,-.15,-4,.95,.95,2.2,"e0"],[2.7,-.15,-4,.95,.95,2.2,"e1"],[0,.3,.5,1,1.2,7.2,"body"],[-5.8,.2,-1.6,4.6,.5,2,"w0"],[5.8,.2,-1.6,4.6,.5,2,"w1"]],mid:[0,.2,0],guns:[[0,1.4,-3],[0,-1,-3]]}},Rt=1.6,ti=1.35;for(let i in yt){let e=yt[i],t=["loco","box","fuel","flat","flak"].includes(i)?Rt:e.car?ti:1;t!==1&&(e.len*=t,e.span*=t,e.mid=e.mid.map(n=>n*t),e.hits=e.hits.map(n=>n.map(s=>typeof s=="number"?s*t:s)))}var jo=i=>`vec4 q=texture2D(uA,vU); vec3 t=q.rgb; vec3 n=normalize(gl_FrontFacing?vN:-vN); float g=vM.y, n1=ns(vL*3.1), n2=ns(vL*vec3(21.,21.,7.)); t*=.90+.2*n1; t=mix(t,t*.72,smoothstep(.62,.9,n2)*.5); float soot=vD.y*smoothstep(1.4,.2,abs(vS))*(.55+.45*n1); t=mix(t,vec3(.012),clamp(soot,0.,.93)); float bright=dot(t,vec3(.33)); ${i?"float olive=smoothstep(.25,.5,vD.w+uUp)*smoothstep(.42,.36,abs(vL.x))*step(vL.z,uZ); t=mix(t,vec3(.062,.068,.034)*(.75+.5*n1),olive*.96);":""} float ro=mix(${i?".42,.55":".40,.52"},n2); vec3 f0=vec3(.045)+t*smoothstep(.45,.75,bright)*.25; if(g>.5){ t=vec3(.02,.03,.035); ro=.08; f0=vec3(.16); } c=lit(vP,n,t,ro,f0,vA,1.)+vec3(1.,.8,.5)*vD.z; ${i?"":"c=air(c,vP);"}`;async function Dh(i,e){let t=Object.keys(yt).filter(M=>!yt[M].car),n={},s={};await Promise.all(t.map(async M=>{n[M]=await An(M+".webp",{size:Xt&&M in{p51:1,spit:1,f6f:1}?1024:0}),e()}));let r="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; float part=floor(mat.x*255.+.5); vM=vec2(part,mat.y); vD=dm; vS=uE.y>.5?min(abs(position.x-uE.x),abs(position.x+uE.x))+max(0.,uE.z-position.z)*.2:position.x*1.5;",o="float br=floor(dm.x+.5); bool off=dm.w>.5?abs(part-dm.w)>.5:((part>.5&&part<1.5&&mod(br,2.)>.5)||(part>1.5&&br>1.5)); if(off) gl_Position=vec4(2.,2.,2.,0.);",l={};for(let M of t){let T=yt[M],g={uA:{value:n[M]},uE:{value:ae(T.eng?.length===2?2.7:0,T.eng?.length===2?1:0,T.eng?.[0][2]||0)}};l[M]=["","_low"].map(S=>{let b=Ii(M+S,!0),f=14,w={};for(let I of["r0","r1","r2","dm"])w[I]=new on(new Float32Array(f*4),4),w[I].setUsage(On),b.setAttribute(I,w[I]);b.instanceCount=0;let D=new lt(b,At("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",r,jo(!1),{side:Ut,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm; uniform vec3 uE;",def:"uniform sampler2D uA;",u:g,vend:o}));return D.frustumCulled=!1,D.renderOrder=-6,i.add(D),{g:b,t:w,m:D,n:0,N:f}})}let u=$i(48,{r0:4,r1:4,r2:4,col:4}),h=new lt(u.g,At("varying vec2 vU; varying vec4 vC;","mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position*2.,1.)).xyz; vU=position.xy*2.; vC=col;","float r=length(vU); if(r>1.||r<.07) discard; float a=atan(vU.y,vU.x); float b=.5+.5*cos(a*3.+vC.w); float w=mix(.075,.26,pow(b,3.)*(.5+.5*sin(uT*2.1+vC.w))); w*=smoothstep(1.,.96,r)*(.55+.45*smoothstep(.95,.2,r)); vec3 v=normalize(vP); c=mix(vC.rgb,vec3(.85,.62,.06),smoothstep(.90,.92,r)); c=c*(vec3(.5,.6,.75)+SC*.5)+SC*.35*pow(abs(sin(a+uT*.7)),40.)*.35; al=w; c=air(c,vP);",{blend:_n,side:Ut,vdef:"attribute vec4 r0,r1,r2,col;"}));h.frustumCulled=!1,h.renderOrder=4,i.add(h);let d=0,c=new ot,a=ae(1,1,1),x=ae(),y=new ot,_=(M,T,g)=>{let S=g.elements;M.r0.setXYZW(T,S[0],S[4],S[8],S[12]),M.r1.setXYZW(T,S[1],S[5],S[9],S[13]),M.r2.setXYZW(T,S[2],S[6],S[10],S[14])},m=new vt("#1a1a1a"),p={};for(let M of["p51","spit","f6f"]){let T=new lt(Ii(M+"_own"),At("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=vec4(0.,uSoot*smoothstep(1.2,-2.5,position.z),0.,nor.y); vS=position.x*.8;",jo(!0),{vdef:"attribute vec4 nor,mat; uniform float uSoot;",def:"uniform sampler2D uA; uniform float uUp,uZ;",u:{uA:{value:n[M]},uSoot:{value:0},uUp:{value:0},uZ:{value:M==="p51"?0:-99}}}));T.frustumCulled=!1,T.visible=!1,T.matrixAutoUpdate=!1,T.renderOrder=-19,i.add(T),p[M]=T}return{own:p,map:n,photos(M){let T={},b=new pn(640,380,{samples:4}),f=new Qn,w=new hn(17,640/380,1,200),D=new Uint8Array(640*380*4),I=new vt,X=M.getClearAlpha();M.getClearColor(I);let V=ae(),B=new _t().setFromEuler(new En(.85,-2.45,.12,"YXZ")),H=qn.uO.value.clone();qn.uO.value.set(0,0,0);for(let $ of["p51","spit","f6f"]){let ue=ae(...yt[$].props[0].slice(0,2),.8).applyQuaternion(B);this.begin(),this.put($,ae(0,0,$==="f6f"?-29:-26).sub(ue),B,V,{fine:!0}),this.end();let C=[l[$][0].m,h];for(let ge of C)f.add(ge);M.setRenderTarget(b),M.setClearColor(0,0),M.clear(),M.render(f,w),M.readRenderTargetPixels(b,0,0,640,380,D);for(let ge of C)i.add(ge);let F=Object.assign(document.createElement("canvas"),{width:640,height:380}),ne=F.getContext("2d"),z=ne.createImageData(640,380);for(let ge=0;ge<380;ge++)z.data.set(D.subarray((379-ge)*640*4,(380-ge)*640*4),ge*640*4);for(let ge=0;ge<z.data.length;ge++)ge%4<3&&(z.data[ge]=255*(z.data[ge]/255)**.72);ne.putImageData(z,0,0),T[$]=F}return M.setRenderTarget(null),M.setClearColor(I,X),qn.uO.value.copy(H),b.dispose(),T},begin(){for(let M in l)for(let T of l[M])T.n=0;d=0},put(M,T,g,S,b={}){x.copy(T).sub(S);let f=x.length(),w=l[M][f<(Xt?260:480)||b.fine?0:1];w.n>=w.N||(c.compose(x,g,a),_(w.t,w.n,c),w.t.dm.setXYZW(w.n++,b.broken||0,b.soot||0,b.flash||0,b.only||0),b.only||yt[M].props.forEach((D,I)=>{b.dead?.[I]||d>=48||(y.makeScale(D[3],D[3],D[3]).setPosition(D[0],D[1],D[2]).premultiply(c),_(u,d,y),u.col.setXYZW(d++,.03,.03,.03,(T.x*.01+I*2)%6))}))},spin(M,T){let g=yt[M].props[0];y.makeScale(g[3],g[3],g[3]).setPosition(g[0],g[1],g[2]-.02).premultiply(T),d<48&&(_(u,d,y),u.col.setXYZW(d++,.02,.02,.02,1))},end(){for(let M in l)for(let T of l[M]){T.g.instanceCount=T.n,T.m.visible=T.n>0;for(let g in T.t)T.t[g].needsUpdate=!0}u.g.instanceCount=d;for(let M of["r0","r1","r2","col"])u[M].needsUpdate=!0}}}var Qi=(i,e,t="")=>i.font=`${t} ${e}px Secular, sans-serif`,qg=()=>{let i=document.createElement("canvas");i.width=i.height=2048;let e=i.getContext("2d"),t=512;e.fillStyle="#0b0c0d",e.fillRect(0,0,2048,2048),e.textAlign="center",e.textBaseline="middle";let n="#dfe6c4",s=(o,l)=>{let u=o%4*t+t/2,h=Math.floor(o/4)*t+t/2;e.save(),e.translate(u,h);let d=e.createRadialGradient(0,-60,30,0,0,260);d.addColorStop(0,"#1b1d1f"),d.addColorStop(1,"#0a0b0c"),e.fillStyle=d,e.beginPath(),e.arc(0,0,254,0,7),e.fill();let{a0:c=-135,a1:a=135,n:x=10,sub:y=5,from:_=0,by:m=1,size:p=52,bands:M=[],name:T="",unit:g=""}=l;for(let[S,b,f]of M){e.strokeStyle=f,e.lineWidth=14,e.beginPath();let w=D=>(c+(a-c)*D-90)*Math.PI/180;e.arc(0,0,238,w(S),w(b)),e.stroke()}e.strokeStyle=n;for(let S=0;S<=x*y&&!(l.full&&S===x*y);S++){let b=(c+(a-c)*S/(x*y))*Math.PI/180,f=S%y===0;e.lineWidth=f?9:4,e.beginPath(),e.moveTo(Math.sin(b)*244,-Math.cos(b)*244),e.lineTo(Math.sin(b)*(f?204:222),-Math.cos(b)*(f?204:222)),e.stroke(),f&&!(l.skip&&S/y%2)&&(e.fillStyle=n,Qi(e,p),e.fillText(String(Math.round((_+m*S/y)*10)/10),Math.sin(b)*160,-Math.cos(b)*160+4))}e.fillStyle="#b8bda5",Qi(e,32),e.fillText(T,0,l.ny??78),Qi(e,25),e.fillText(g,0,(l.ny??78)+36),l.more?.(),e.restore()};s(0,{a0:-150,a1:150,n:8,from:0,by:100,size:46,name:"\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",unit:"\u05E7\u05DE\u05F4\u05E9",bands:[[.75,1,"#a5281c"],[.2,.6,"#3f7d46"]]}),s(1,{a0:0,a1:360,n:10,sub:5,full:1,name:"\u05D2\u05D5\u05D1\u05D4",unit:"\xD7100 \u05DE\u05F3",ny:66}),s(3,{a0:-170,a1:170,n:8,sub:4,from:-40,by:10,size:40,name:"\u05D8\u05D9\u05E4\u05D5\u05E1",unit:"\u05DE\u05F3 \u05DC\u05E9\u05E0\u05D9\u05D9\u05D4",ny:56}),s(4,{a0:-40,a1:40,n:2,sub:2,from:0,by:0,size:1,name:"",more(){e.fillStyle="#d9dcc8",e.strokeStyle="#d9dcc8",e.lineWidth=6,e.strokeRect(-120,96,240,50),Qi(e,40),e.fillText("L",-170,-60),e.fillText("R",170,-60),Qi(e,28),e.fillText("\u05E4\u05E0\u05D9\u05D9\u05D4",0,30)}}),s(6,{n:6,from:10,by:10,name:"\u05DC\u05D7\u05E5",unit:"\u05D0\u05D9\u05E0\u05E5\u05F3",bands:[[.55,.8,"#3f7d46"],[.9,1,"#a5281c"]]}),s(7,{n:5,from:0,by:10,name:"\u05E1\u05DC\u05F4\u05D3",unit:"\xD7100",bands:[[.4,.6,"#3f7d46"]]}),s(8,{n:4,from:0,by:40,size:62,name:"\u05DE\u05D9\u05DD",unit:"\xB0C",bands:[[.6,.78,"#3f7d46"],[.85,1,"#a5281c"]]}),s(9,{n:4,from:0,by:25,size:62,name:"\u05E9\u05DE\u05DF",unit:"",bands:[[.5,.8,"#3f7d46"]]}),s(10,{n:4,sub:2,from:0,by:25,size:62,name:"\u05D3\u05DC\u05E7",unit:"%"}),s(11,{a0:0,a1:360,n:12,full:1,skip:1,size:58,name:"",unit:""});{e.save(),e.translate(t*1.5,t*1.5),e.fillStyle="#101214",e.beginPath(),e.arc(0,0,254,0,7),e.fill(),e.strokeStyle=e.fillStyle=n;for(let o=0;o<72;o++){let l=o*5*Math.PI/180;e.save(),e.rotate(l),e.lineWidth=o%2?4:7,e.beginPath(),e.moveTo(0,-244),e.lineTo(0,o%2?-226:-212),e.stroke(),o%6===0&&(Qi(e,o%18?46:66),e.fillText(["N","3","6","E","12","15","S","21","24","W","30","33"][o/6],0,-172)),e.restore()}e.restore()}["GUNS","SIGHT","PITOT","FUEL","LIGHTS","RADIO","PUMP","ROCKETS"].forEach((o,l)=>{e.fillStyle="#111",e.fillRect(1024+l%4*256,1536+Math.floor(l/4)*64,256,64),e.fillStyle="#d6d2bd",Qi(e,44),e.fillText(o,1152+l%4*256,1570+Math.floor(l/4)*64)}),["THROTTLE","ELECTRIC"].forEach((o,l)=>{let u=1024+l*512;e.fillStyle="#16171a",e.fillRect(u,1664,512,128),e.strokeStyle="#8d897d",e.lineWidth=5,e.strokeRect(u+12,1676,488,104),e.fillStyle="#d6d2bd",Qi(e,62),e.fillText(o,u+256,1732)});let r=new hi(i);return r.flipY=!1,r.colorSpace=en,r.anisotropy=8,r},sr=(i,e,t,n={})=>{let s=Object.assign(document.createElement("canvas"),{width:t,height:Math.round(t*e/i)}),r=s.getContext("2d"),o=new hi(s);o.colorSpace=en,o.anisotropy=8;let l=new lt(new ln(i,e),new Kt({transparent:!0,depthTest:n.test??!1,depthWrite:!1,uniforms:{t:{value:o},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D t; uniform float a; varying vec2 u; void main(){ vec4 c=texture2D(t,u); c.rgb=mix(c.rgb*12.92,1.055*pow(c.rgb,vec3(.41667))-.055,step(.0031308,c.rgb)); gl_FragColor=vec4(c.rgb,c.a*a); }"})),u="";return l.draw=(h,d)=>{h=String(h),h!==u&&(u=h,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,s.width,s.height),r.direction="rtl",r.textAlign="center",r.textBaseline="middle",d(r,s.width,s.height),o.needsUpdate=!0)},l.cv=s,l},el={p51:{in:"#5d6a3c",out:"#aeb2ae"},spit:{in:"#6d7f68",out:"#54452f"},f6f:{in:"#4d5b3a",out:"#22344a"}};async function Nh(i,e){let t=new Ln;t.matrixAutoUpdate=!1,i.add(t);let n=qg(),s=Xt?1024:2048,r=new pn(s,s,{depthBuffer:!0,format:Or,type:wn});r.depthTexture=new jn(s,s,Nn),r.depthTexture.compareFunction=Wr,r.depthTexture.magFilter=r.depthTexture.minFilter=dn;let o={uM:{value:new ot},uSh:{value:r.depthTexture},uShM:{value:new ot},uF:{value:n},uN:{value:Array.from({length:12},()=>new gt)},uAtt:{value:new gt},uIn:{value:new vt(el.p51.in)},uOut:{value:new vt(el.p51.out)},uFlash:{value:0},uWarn:{value:new gt}},l="varying vec3 vN,vL; varying vec2 vU; varying vec4 vM; varying float vA;",u="vec4 l=modelMatrix*vec4(position,1.); vL=l.xyz; vP=(uM*l).xyz; vN=mat3(uM)*mat3(modelMatrix)*nor.xyz; vU=uv; vM=mat; vA=nor.w;",h=`vec3 n=normalize(gl_FrontFacing?vN:-vN); float k=floor(vM.a*255.+.5); vec3 t=vM.rgb*vM.rgb; float ro=.6; vec3 f0=vec3(.035); float g1=ns(vL*17.), g2=ns(vL*90.), g3=${Xt?"fract(sin(dot(floor(vL.xy*420.),vec2(12.9,78.2)))*43758.5)*.4+.3":"ns(vL*420.)"};
    if(k==5.) { t=uIn*(.86+.24*g1); ro=.62; } if(k==7.) { t=uOut*(.8+.24*g1); ro=.5; }
    if(k==0.||k==5.||k==7.){ float w=smoothstep(.70,.86,g2*.55+g1*.5)*.75; t=mix(t,vec3(.34,.34,.32),w); ro=mix(ro,.36,w); f0=mix(f0,vec3(.4),w); t*=.93+.12*g3; }
    if(k==1.){ ${Xt?"n=normalize(n+(vec3(g2,g3,g1)-.5)*.2);":"n=normalize(n+(vec3(ns(vL*900.),ns(vL*900.+7.),ns(vL*900.+13.))-.5)*.35);"} t*=.85+.4*g2; ro=.55; f0=vec3(.04); } if(k==2.){ f0=t*.85; t*=.25; ro=.30+.2*g2; } if(k==3.){ t*=.7+.55*g1*g2+.2*g3; ro=.5+.2*g1; }
    vec3 em=vec3(0.); if(k==6.){ float on=vM.r>vM.g?uWarn.x:uWarn.y; em=t*on*4.; ro=.15; }
    vec4 q=uShM*vec4(vL,1.); vec3 s=q.xyz*.5+.5; float nl=dot(n,uSun), sh=1.; if(s.x>.001&&s.x<.999&&s.y>.001&&s.y<.999&&s.z<1.){ float b=.0016+.0022*(1.-clamp(nl,0.,1.)), e=${(1.1/(Xt?1024:2048)).toFixed(6)}; sh=(texture(uSh,vec3(s.xy+vec2(-e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,-e),s.z-b))+texture(uSh,vec3(s.xy+vec2(-e,e),s.z-b))+texture(uSh,vec3(s.xy+vec2(e,e),s.z-b)))*.25; }
    if(k==4.){ vec2 u2=vU; vec2 cell=floor(vU*4.); float id=cell.y*4.+cell.x; vec2 p=(fract(vU*4.)*2.-1.)*vec2(1.,-1.); float r=length(p); vec3 lum=vec3(.86,.88,.72);
      if(cell.y<2.5){ if(id==5.){ float a=-uN[5].x, cs=cos(a), sn=sin(a); vec2 w=mat2(cs,sn,-sn,cs)*p; u2=(cell+(w*vec2(1.,-1.)*.5+.5))*.25; } t=textureGrad(uF,u2,dFdx(vU),dFdy(vU)).rgb;
        if(id==2.){ float cs=cos(uAtt.y), sn=sin(uAtt.y); vec2 w=mat2(cs,-sn,sn,cs)*p; float y=w.y+uAtt.x*.95; float aa=fwidth(y); t=mix(vec3(.13,.075,.035),vec3(.10,.24,.42),smoothstep(-aa,aa,y)); t=mix(t,lum,smoothstep(.016+aa,.016,abs(y))); for(int i=-2;i<3;i++) if(i!=0) t=mix(t,lum,smoothstep(.01+aa,.01,abs(y-float(i)*.22))*step(abs(w.x),.24)); t=mix(t,vec3(1.,.72,.1),smoothstep(.03,.02,abs(p.y))*step(.12,abs(p.x))*step(abs(p.x),.55)); t=mix(t,vec3(1.,.72,.1),smoothstep(.055,.045,r)); t*=smoothstep(1.,.93,r); }
        else { vec2 N; for(int i=0;i<12;i++) if(float(i)==id) N=uN[i]; float aa=fwidth(p.x)*1.2; if(id==5.){ t=mix(t,vec3(1.,.72,.1),smoothstep(.03+aa,.03,abs(p.x))*step(.35,p.y)); } else { vec2 d=vec2(sin(N.x),cos(N.x)); float al2=dot(p,d), w=abs(dot(p,vec2(d.y,-d.x))); float wd=mix(.055,.014,clamp(al2/.86,0.,1.)); if(id==1.||id==11.){ vec2 e=vec2(sin(N.y),cos(N.y)); float a2=dot(p,e), w2=abs(dot(p,vec2(e.y,-e.x))); t=mix(t,lum,smoothstep(.07+aa,.07,w2)*step(0.,a2)*step(a2,.5)); } float nd=smoothstep(wd+aa,wd,w)*step(-.2,al2)*step(al2,.88); t*=1.-.5*smoothstep(wd*2.+.05,wd,abs(dot(p-vec2(.03,-.04),vec2(d.y,-d.x))))*step(-.2,al2)*step(al2,.88); t=mix(t,lum,nd); t=mix(t,vec3(.02),smoothstep(.095+aa,.095,r)); if(id==4.){ vec2 bq=p-vec2(N.y,-.47+N.y*N.y*.3); t=mix(t,vec3(.03),smoothstep(.09,.08,length(bq))); t+=.3*smoothstep(.04,.0,length(bq-vec2(-.02,.03))); } } }
        em=t*.10; ro=.06; f0=vec3(.05); t*=.8; } else { t=texture2D(uF,vU).rgb; ro=.5; } }
    c=lit(vP,n,t,ro,f0*(k==4.?1.:vA*vA),vA*.72,sh*smoothstep(-.02,.12,nl))+em+t*vec3(1.,.62,.25)*uFlash*smoothstep(.2,-.9,vL.z)*max(0.,n.y*.5+.6)*1.6; c=mix(c,vec3(dot(c,vec3(.3,.55,.15)))*vec3(1.08,1.,.86),smoothstep(-.34,-.75,vL.y)*(k==5.?.25:.8));`,d=At(l,u,h,{side:Ut,prec:`precision highp sampler2DShadow; uniform sampler2DShadow uSh;
`,vdef:"attribute vec4 nor,mat; uniform mat4 uM;",def:"uniform sampler2D uF; uniform mat4 uShM; uniform vec2 uN[12]; uniform vec2 uAtt,uWarn; uniform vec3 uIn,uOut; uniform float uFlash;",u:o}),c=C=>{let F=new lt(Ii(C),d);return F.frustumCulled=!1,F.visible=!0,F.renderOrder=-20,i.add(F),F},a=c("cab"),x={p51:c("cab_p51"),spit:c("cab_spit"),f6f:c("cab_f6f")},y={a:c("cab_stick"),b:c("cab_spade")},_=c("cab_lever");_.position.set(-.327,-.56,-.36);for(let C in y)y[C].position.set(0,-.93,-.3);let m=new Kt({side:Ut,uniforms:{m:o.uShM},vertexShader:"uniform mat4 m; void main(){ gl_Position=m*modelMatrix*vec4(position,1.); }",fragmentShader:"void main(){ gl_FragColor=vec4(1.); }"}),p=new Qn,M=[a,x.p51,x.spit,x.f6f,y.a,y.b,_].map(C=>{let F=new lt(C.geometry,m);return F.frustumCulled=!1,F.matrixAutoUpdate=!1,p.add(F),[C,F]}),T=new $s(-1.05,1.05,1.05,-1.05,.1,4),g=ae(),S=new _t,b=new ps,f=new Dt;{let C=[-.13,-.262,-1.06],F=[.13,-.262,-1.06],ne=[.13,.165,-.66],z=[-.13,.165,-.66],ge=[-.372,-.36,-.5],Ce=[.372,-.36,-.5],oe=[-.2,.2,-.5],se=[.2,.2,-.5],P=[[C,F,ne],[C,ne,z],[ge,C,z],[ge,z,oe],[F,Ce,se],[F,se,ne]];f.setAttribute("position",new dt(P.flat(2),3)),f.computeVertexNormals()}let w=Array.from({length:6},()=>new Ot(0,0,0,0)),D=new lt(f,At("varying vec3 vN,vL;","vL=position; vP=(uM*vec4(position,1.)).xyz; vN=mat3(uM)*normal;","vec3 v=normalize(vP), n=normalize(vN); if(dot(n,v)>0.) n=-n; float s=max(dot(v,uSun),0.); float f=.02+.4*pow(1.-abs(dot(n,v)),4.); float scr=smoothstep(.80,.98,ns(vL*vec3(240.,14.,14.)))*pow(s,3.)*.5+pow(s,24.)*.10*(.6+.8*ns(vL*60.)); c=sky(reflect(v,n))*f+SC*scr*.5; al=f*.5+scr*.10; for(int i=0;i<6;i++){ vec4 h=uH[i]; if(h.w<.5) continue; vec2 q=(vL-h.xyz).xy*vec2(1.,1.35); float r=length(q), a=atan(q.y,q.x); float ray=pow(abs(sin(a*4.5+h.w*7.+sin(r*90.+h.w)*.10)),26.)*smoothstep(.075,.01,r)+pow(abs(sin(a*7.+h.w*3.)),40.)*smoothstep(.045,.01,r); float ring=smoothstep(.0016,.0,abs(r-.020-.004*sin(a*5.+h.w)))*.7; float hole=smoothstep(.0085,.0065,r), rim=smoothstep(.016,.008,r); float k=clamp(ray*.5+ring+rim*.8,0.,1.); c=mix(c,vec3(.75,.85,.95)*(.5+s),k); al=max(al,k*.75); c=mix(c,vec3(.02),hole); al=mix(al,.35,hole); }",{side:Ut,blend:Sn,vdef:"uniform mat4 uM;",def:"uniform vec4 uH[6];",u:{uM:o.uM,uH:{value:w}},end:Ki}));D.frustumCulled=!1,D.renderOrder=8,i.add(D);let I=0,X={uM:o.uM,uI:{value:new ot},uOn:{value:1},uHit:{value:0}},V=new lt(new ln(.118,.135),At("varying vec3 vL; varying vec2 vU;","vL=(modelMatrix*vec4(position,1.)).xyz; vP=(uM*vec4(vL,1.)).xyz; vU=uv;","vec3 e=(uI*vec4(cameraPosition,1.)).xyz, d=normalize(vL-e); vec2 q=d.xy/-d.z; float r=length(q), w=fwidth(q.x)*.9+.0004; float a=atan(q.y,q.x); float k=smoothstep(w,0.,abs(r-.052))*step(.18,abs(sin(a*2.)))+smoothstep(w*1.9+.0008,w*.6,r)+smoothstep(w,0.,abs(q.y))*step(.058,abs(q.x))*step(abs(q.x),.074)+smoothstep(w,0.,abs(q.x))*step(-.074,q.y)*step(q.y,-.058); vec3 am=mix(vec3(3.4,1.35,.18),vec3(4.,.25,.1),uHit); vec2 b=abs(vU-.5)*2.; float edge=smoothstep(.93,1.,max(b.x,b.y)); c=am*k*1.5+am*exp(-r*r*520.)*.03+vec3(.5,.6,.62)*edge*.5+sky(vec3(d.x,abs(d.y),d.z))*.03; al=clamp(k,0.,1.)*.5+edge*.35+.05;",{side:Ut,blend:Sn,vdef:"uniform mat4 uM;",def:"uniform mat4 uI; uniform float uHit;",u:X,end:Ki}));V.position.set(0,-.083,-.655),V.rotation.x=-.6,V.frustumCulled=!1,V.renderOrder=9,i.add(V);let B=[-1,1].map(C=>{let F=sr(.152,.068,640,{test:!0});return F.position.set(C*.205,-.2025,-.6495),F.rotation.set(-.12,-C*.22,0,"YXZ"),F.renderOrder=3,t.add(F),F}),H="p51",$=new ot,ue={u:o,cab:a,fr:x,stick:y,lever:_,words:B,glass:D,sight:X,G:t,get kind(){return H},dress(C){H=C;for(let F in x)x[F].visible=F===C;y.a.visible=C!=="spit",y.b.visible=C==="spit",o.uIn.value.set(el[C].in),o.uOut.value.set(el[C].out)},hole(){let C=w[I++%6],F=Math.random(),ne=(Math.random()-.5)*.22;C.set(ne,mt(-.24,.14,F),mt(-1.06,-.66,F),1+Math.random()*5)},whole(){for(let C of w)C.w=0;I=0},pose(C,F,ne,z,ge){o.uM.value.copy(C),X.uI.value.copy(C).invert(),t.matrix.copy(C),t.matrixWorldNeedsUpdate=!0;for(let Ce in y)y[Ce].rotation.set(z*.24,0,-ne*.3);_.rotation.x=mt(.55,-.6,ge)},shade(C){S.copy(C).invert(),g.copy(Li).applyQuaternion(S),T.position.copy(g).multiplyScalar(2).add(ae(0,-.35,-.25)),T.up.set(Math.abs(g.y)>.9?1:0,Math.abs(g.y)>.9?0:1,0),T.lookAt(0,-.35,-.25),T.updateMatrixWorld(!0),o.uShM.value.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse);for(let[z,ge]of M)ge.visible=z.visible,z.updateMatrixWorld(),ge.matrix.copy(z.matrixWorld),ge.matrixWorldNeedsUpdate=!0;let F=e.getRenderTarget(),ne=e.xr.enabled;e.xr.enabled=!1,e.setRenderTarget(r),e.clear(),e.render(p,b),e.setRenderTarget(F),e.xr.enabled=ne}};return ue.dress("p51"),ue}async function Uh(i){let e=await An("boom.webp",{srgb:!1,aniso:2}),t=Xt||Yt,n=160,s=$i(n,{a0:3,a1:3,tc:4}),r=new lt(s.g,At("varying vec2 vU; varying vec4 vC;","vec3 a=a0-uO,b=a1-uO, m=mix(a,b,position.y+.5), d=normalize(b-a), s=normalize(cross(d,-normalize(m))); float w=tc.w*(.020+length(m)*.0013); vP=m+s*position.x*w*2.+d*(position.y*w*.5); vU=position.xy*2.; vC=tc;","float x=abs(vU.x), y=vU.y*.5+.5; float core=smoothstep(.34,.06,x), glow=exp(-x*x*5.)*.35; float k=(core+glow)*smoothstep(0.,.35,y)*smoothstep(1.,.93,y)*smoothstep(5.,40.,length(vP)); c=mix(vC.rgb,vec3(1.,.95,.8),core*.65)*k*5.; al=k*.35;",{blend:Sn,vdef:"attribute vec3 a0,a1; attribute vec4 tc;",end:Ki.replace("gl_FragColor.a","1.")}));r.frustumCulled=!1,r.renderOrder=7,i.add(r);let o=t?210:420,l=$i(o,{iP:4,iD:4,iC:4}),u=new lt(l.g,At("varying vec2 vU; varying vec4 vD,vC; varying vec3 vL;","vec3 q=iP.xyz-uO, f=normalize(-q), r=normalize(cross(vec3(0.,1.,.001),f)), o=cross(f,r); float cs=cos(iD.y),sn=sin(iD.y); vec2 p=mat2(cs,sn,-sn,cs)*position.xy; vP=q+(r*p.x+o*p.y)*iP.w; vU=position.xy*2.; vD=iD; vC=iC; vL=vec3(dot(uSun,r*cs+o*sn),dot(uSun,-r*sn+o*cs),dot(uSun,f));",`float l=length(vU); if(l>1.4||(vD.w<1.5&&l>1.)) discard;
    if(vD.w>2.5){ float g=max(0.,exp(-l*l*4.5)-.011); float k=pow(g,7.); c=(vC.rgb*g*g*1.1+mix(vC.rgb,vec3(1.,.95,.8),.6)*k*7.)*vD.z; al=0.; } else if(vD.w>1.5){ float f=clamp(vD.x,0.,.999)*63., i=floor(f); vec2 u=vec2(vU.x,-vU.y)*.49+.5; vec4 a=texture2D(uB,(vec2(mod(i,8.),floor(i/8.+.001))+u)*.125), b=texture2D(uB,(vec2(mod(i+1.,8.),floor((i+1.)/8.+.001))+u)*.125), t=mix(a,b,f-i); if(t.a<.01) discard; float g=t.g; c=mix(vec3(.05,.042,.036),vec3(.16,.15,.14),smoothstep(.2,.9,vD.x))*(SC*pow(t.r,1.35)*.62+vec3(.36,.47,.66)*t.b*.8)+vec3(pow(g,1.5)*11.,pow(g,2.1)*6.4,pow(g,3.8)*3.); al=t.a*vD.z; c=air(c,vP); }
    else { float n=ns(vec3(vU*1.9+vD.y*7.,vD.x*2.+vD.y))*.62+ns(vec3(vU*4.7+vD.y*3.,vD.x*3.))*.38; if(vD.w>.5){ float y=l; al=smoothstep(.12,.8,(1.-l)*1.1+(n-.5)*1.5)*vD.z; vec3 h=mix(vec3(3.2,.42,.04),vec3(9.,4.6,1.3),smoothstep(.35,.95,al*(1.2-vD.x*.8))); c=h*al; al*=.55; c/=max(al,.01); }
      else { al=smoothstep(.10,.78,(1.-l)*1.15+(n-.5)*1.05)*vD.z; if(al<.008) discard; vec3 nn=normalize(vec3(vU*1.1+(n-.5)*1.3,sqrt(max(0.,1.-l*l))+.25)); float d=clamp(dot(nn,vL)*.6+.45,0.,1.); c=vC.rgb*(SC*d*.55+vec3(.36,.47,.66)*.8)+vec3(1.4,.4,.08)*vC.a*smoothstep(.45,.0,l)*n; } c=air(c,vP); }`,{blend:Sn,vdef:"attribute vec4 iP,iD,iC; uniform vec3 uSun;",def:"uniform sampler2D uB;",u:{uB:{value:e}},end:"gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(1.))*(vD.w>2.5?1.:gl_FragColor.a);"}));u.frustumCulled=!1,u.renderOrder=6,i.add(u);let h=[],d=t?70:140,c=new Gn,a=new di(1,.06,.6).toNonIndexed();c.setAttribute("position",a.attributes.position),c.setAttribute("nor",a.attributes.normal);let x={};for(let oe of["r0","r1","r2"])x[oe]=new on(new Float32Array(d*4),4),x[oe].setUsage(On),c.setAttribute(oe,x[oe]);c.instanceCount=0;let y=new lt(c,At("varying vec3 vN;","vec4 q=vec4(position,1.); vP=vec3(dot(r0,q),dot(r1,q),dot(r2,q)); vN=vec3(dot(r0.xyz,nor),dot(r1.xyz,nor),dot(r2.xyz,nor));","c=air(lit(vP,normalize(vN),vec3(.07,.075,.07),.4,vec3(.25),1.,1.),vP);",{vdef:"attribute vec3 nor; attribute vec4 r0,r1,r2;"}));y.frustumCulled=!1,i.add(y);let _=Array.from({length:d},()=>({t:0,p:ae(),v:ae(),q:new _t,a:ae(),w:0,s:1,hot:0})),m=0,p=t?12:22,M=t?40:64,T=new Dt,g=new Ft(new Float32Array(p*M*2*3),3),S=new Ft(new Float32Array(p*M*2*3),3),b=new Ft(new Float32Array(p*M*2*4),4),f=new Ft(new Float32Array(p*M*2*3),3),w=[];for(let oe=0;oe<p;oe++)for(let se=0;se+1<M;se++){let P=(oe*M+se)*2;w.push(P,P+1,P+2,P+2,P+1,P+3)}for(let[oe,se]of[["position",g],["dir",S],["rd",b],["rc",f]])se.setUsage(On),T.setAttribute(oe,se);T.setIndex(w);let D=new lt(T,At("varying vec4 vD; varying vec3 vC;","vec3 q=position-uO; vec3 s=cross(normalize(dir),-normalize(q)); s/=max(length(s),.12); vP=q+s*rd.x*rd.y; vD=rd; vC=rc;","float n=ns(vec3(vD.x*1.6,vD.w*.09,1.))*.6+ns(vec3(vD.x*3.7,vD.w*.23,5.))*.4; float e=1.-abs(vD.x); al=smoothstep(.02,.75,e+(n-.5)*.95)*vD.z*smoothstep(5.,45.,length(vP)); if(al<.006) discard; float d=clamp(.55-vD.x*.0+(n-.5)*.7,0.,1.); c=vC*(SC*d*.6+vec3(.36,.47,.66)*.75); c=air(c,vP);",{side:Ut,blend:Sn,vdef:"attribute vec3 dir,rc; attribute vec4 rd;",end:Ki}));D.frustumCulled=!1,D.renderOrder=5,i.add(D);let I=Array.from({length:p},()=>({on:!1,k:[],used:!1,age:0})),X=t?34:60,V=$i(X,{iS:4}),B={uV:{value:ae()},uK:{value:0}},H=new lt(V.g,At("varying vec2 vU; varying float vA;","vec3 o=mod(iS.xyz*90.-uO,90.)-45.; vec3 d=normalize(uV+vec3(0.,0.,.001)); float L=length(uV)*.028; vec3 s=normalize(cross(d,-normalize(o+d*.01))); vP=o+d*(position.y*L)+s*position.x*(.010+.0011*length(o)); vU=position.xy*2.; float r=length(o); vA=smoothstep(4.,11.,r)*smoothstep(44.,26.,r)*iS.w*uK;","al=vA*(1.-vU.x*vU.x)*(1.-abs(vU.y)); if(al<.004) discard; c=vec3(.95,.97,1.);",{blend:_n,vdef:"attribute vec4 iS; uniform vec3 uV; uniform float uK;",u:B}));for(let oe=0;oe<X;oe++)V.iS.setXYZW(oe,Math.random(),Math.random(),Math.random(),pe(.15,.5));V.g.instanceCount=X,H.frustumCulled=!1,H.renderOrder=4,i.add(H);let $=[];{let oe=[],se=[],P=[],k=(Te,be,re,ye,Ee)=>{let we=ae().crossVectors(ae().subVectors(be,Te),ae().subVectors(re,Te)).normalize();for(let de of[Te,be,re])oe.push(de.x,de.y,de.z),se.push(we.x,we.y,we.z),P.push(...ye)},R=(Te,be)=>{let re=Te/18*6.2832,ye=Math.sin(be*1.5)*3.7*(1-.05*Math.abs(Math.sin(re*18/2))*be),Ee=Math.cos(be*1.5)*2.7+5.4;return ae(Math.cos(re)*ye,Ee,Math.sin(re)*ye)};for(let Te=0;Te<18;Te++)for(let be=0;be<5;be++){let re=Te%3?[.78,.76,.68]:[.66,.64,.56],ye=R(Te,be/5+.02),Ee=R(Te+1,be/5+.02),we=R(Te,(be+1)/5),de=R(Te+1,(be+1)/5);k(ye,Ee,we,re),k(Ee,de,we,re)}for(let Te=0;Te<18;Te+=2){let be=R(Te,1),re=ae(-be.z,0,be.x).normalize().multiplyScalar(.018);k(be.clone().add(re),be.clone().sub(re),ae(Te<18/2?.16:-.16,.55,0),[.6,.58,.5])}let Z=[[.21,.62,.15,0,0,0,.1],[.13,.15,.13,0,.44,0,0],[.08,.5,.09,-.12,-.52,.02,.12],[.08,.5,.09,.12,-.52,.05,-.1],[.07,.46,.07,-.23,.34,0,.35],[.07,.46,.07,.23,.34,0,-.35]];for(let[Te,be,re,ye,Ee,we,de]of Z){let Ue=new Ar(Te*.8,be,3,8).rotateZ(de).translate(ye,Ee,we).toNonIndexed(),We=Ue.attributes.position;for(let Ke=0;Ke<We.count;Ke+=3)k(...[0,1,2].map(je=>ae(We.getX(Ke+je),We.getY(Ke+je),We.getZ(Ke+je))),Ee>.4&&Te>.1?[.12,.08,.05]:[.13,.13,.11])}let ce=new Dt;ce.setAttribute("position",new dt(oe,3)),ce.setAttribute("nor",new dt(se,3)),ce.setAttribute("col",new dt(P,3));let j=At("varying vec3 vN,vC;","vP=(modelMatrix*vec4(position,1.)).xyz; vN=mat3(modelMatrix)*nor; vC=col;","vec3 n=normalize(gl_FrontFacing?vN:-vN); c=lit(vP,n,vC,.8,vec3(.03),1.,1.); c+=vC*SC*max(0.,-dot(n,uSun))*.28; c=air(c,vP);",{side:Ut,vdef:"attribute vec3 nor,col;"});for(let Te=0;Te<8;Te++){let be=new lt(ce,j);be.visible=!1,be.frustumCulled=!1,i.add(be),$.push({o:be,t:0,p:ae(),v:ae(),s:0})}}let ue=new Vn,C=ae(),F=ae(),ne=new _t,z=new ot,ge=0,Ce={begin(){ge=0},wind(oe,se){B.uV.value.copy(oe),B.uK.value=se},tracer(oe,se,P,k,Y=1){ge>=n||(s.a0.setXYZ(ge,oe.x-se.x*P,oe.y-se.y*P,oe.z-se.z*P),s.a1.setXYZ(ge,oe.x,oe.y,oe.z),s.tc.setXYZW(ge++,k[0],k[1],k[2],Y))},puff(oe,se,P,k,Y,R={}){h.length>=o-1&&h.shift(),h.push({p:oe.clone(),v:se?se.clone():ae(),s0:P,s1:k,life:Y,t:0,a:R.a??.6,r:pe(0,6.28),k:R.kind||0,c:R.c||[.05,.047,.045],hot:R.hot||0,up:R.up||0,drag:R.drag??.8,fix:R.fix})},glow(oe,se,P,k=1,Y=.07){Ce.puff(oe,null,se,se*.6,Y,{kind:3,c:P,a:k})},chunk(oe,se,P,k=.4,Y=18){for(let R=0;R<P;R++){let Z=_[m++%d];Z.t=pe(2,5),Z.p.copy(oe),Z.v.copy(se).multiplyScalar(pe(.7,1)).add(C.randomDirection().multiplyScalar(pe(.2,1)*Y)),Z.a.randomDirection(),Z.w=pe(4,16),Z.s=k*pe(.35,1.4),Z.hot=Math.random()<.2?1:0}},spark(oe,se,P=3){for(let k=0;k<P;k++)Ce.puff(oe,C.randomDirection().multiplyScalar(pe(8,26)).add(se),pe(.5,1),.15,pe(.1,.28),{kind:3,c:[1,.62,.2],a:.8,drag:2});Ce.glow(oe,pe(2,3.4),[1,.72,.32],.9,.06),Math.random()<.5&&Ce.puff(oe,se,.5,pe(2,3.4),.5,{c:[.16,.16,.16],a:.4})},boom(oe,se,P=1){let k=F.copy(se).multiplyScalar(.45).clone();Ce.puff(oe,k,17*P,30*P,2.6+P*.5,{kind:2,a:1,drag:.9}),Ce.puff(oe,k,11*P,20*P,1.8,{kind:2,a:1,drag:1}),Ce.L[Ce.L.length-1].p.add(C.randomDirection().multiplyScalar(5*P)),Ce.glow(oe,95*P,[1,.66,.32],1,.16),Ce.glow(oe,34*P,[1,.9,.7],1,.11);for(let Y=0;Y<6*P;Y++)Ce.puff(oe,C.randomDirection().multiplyScalar(pe(12,34)*P).add(k),pe(2,4)*P,pe(8,15)*P,pe(2,4.2),{c:[.045,.042,.04],a:.7,hot:1,drag:1.3});for(let Y=0;Y<9*P;Y++)Ce.puff(oe,C.randomDirection().multiplyScalar(pe(30,75)*P).add(k),pe(.45,.95),.2,pe(.5,1.3),{kind:3,c:[1,.55,.15],a:.7,drag:1});Ce.chunk(oe,se,Math.round(12*P),.9*P,34)},flak(oe){Ce.puff(oe,null,5,10,.5,{kind:1,a:.9}),Ce.glow(oe,40,[1,.7,.4],.8,.09);for(let se=0;se<3;se++)Ce.puff(oe,C.randomDirection().multiplyScalar(7),6,pe(16,24),pe(5,8),{c:[.03,.03,.032],a:.8})},trail(oe={}){let se=I.find(P=>!P.on);return se||(se=I.filter(P=>!P.used).sort((P,k)=>k.age-P.age)[0]),se?(Object.assign(se,{on:!0,used:!0,k:[],age:0,w0:oe.w0??.7,w1:oe.w1??9,life:oe.life??9,a:oe.a??.8,c:oe.c||[.04,.038,.037],gap:oe.gap??14,id:Math.random()*90,len:0}),se):null},lay(oe,se,P=1){if(!oe)return;let k=oe.k[0];(!k||k.p.distanceTo(se)>oe.gap)&&(k&&(oe.len+=oe.gap),oe.k.unshift({p:se.clone(),t:0,s:oe.len,a:P}),oe.k.length>M-1&&oe.k.pop()),oe.tip=(oe.tip||ae()).copy(se),oe.now=P},drop(oe){oe&&(oe.used=!1)},jump(oe,se){let P=$.find(k=>k.t<=0);P&&(P.t=45,P.p.copy(oe),P.v.copy(se),P.s=0,P.a=pe(0,6))},clear(){for(let oe of $)oe.t=0;h.length=0;for(let oe of I)oe.on=oe.used=!1,oe.k.length=0;for(let oe of _)oe.t=0},L:h,update(oe,se,P){s.g.instanceCount=ge,r.visible=ge>0,s.a0.needsUpdate=s.a1.needsUpdate=s.tc.needsUpdate=!0;for(let R=h.length-1;R>=0;R--){let Z=h[R];if(Z.t+=oe/Z.life,Z.t>=1){h.splice(R,1);continue}Z.v.multiplyScalar(Math.exp(-Z.drag*oe)),Z.v.y+=Z.up*oe,Z.p.addScaledVector(Z.v,oe),Z.fix&&Z.p.add(Z.fix),Z.z=Z.p.distanceToSquared(se)}h.sort((R,Z)=>Z.z-R.z);let k=0;for(let R of h){let Z=R.k===2?mt(R.s0,R.s1,R.t):mt(R.s0,R.s1,1-(1-R.t)**2.2),ce=R.k===3?Ie((Math.sqrt(R.z)-Z*.9)/(Z*(R.life>.4?60:3)+1)):Ie((Math.sqrt(R.z)-Z*.15)/(Z*.6));l.iP.setXYZW(k,R.p.x,R.p.y,R.p.z,Z),l.iD.setXYZW(k,R.t,R.r,R.a*ce*(R.k===2?Math.min(1,(1-R.t)*4):R.k===3?1-R.t:Math.min(1,R.t*9)*Math.min(1,(1-R.t)*1.6)),R.k),l.iC.setXYZW(k++,R.c[0],R.c[1],R.c[2],R.hot*Math.max(0,1-R.t*3))}l.g.instanceCount=k,u.visible=k>0,l.iP.needsUpdate=l.iD.needsUpdate=l.iC.needsUpdate=!0,k=0;for(let R of _){if(R.t<=0)continue;R.t-=oe,R.v.y-=9.8*oe,R.v.multiplyScalar(1-.35*oe),R.p.addScaledVector(R.v,oe),R.q.premultiply(ne.setFromAxisAngle(R.a,R.w*oe)),R.hot&&Math.random()<.3&&Ce.puff(R.p,null,.7,2.4,.8,{a:.4}),z.compose(C.copy(R.p).sub(se),R.q,F.set(R.s,R.s,R.s));let Z=z.elements;x.r0.setXYZW(k,Z[0],Z[4],Z[8],Z[12]),x.r1.setXYZW(k,Z[1],Z[5],Z[9],Z[13]),x.r2.setXYZW(k++,Z[2],Z[6],Z[10],Z[14])}c.instanceCount=k,y.visible=k>0;for(let R in x)x[R].needsUpdate=!0;for(let R of $){if(R.o.visible=R.t>0,R.t<=0)continue;R.t-=oe;let Z=Ie((45-R.t-.9)/.9);R.v.y-=9.8*oe,R.v.multiplyScalar(Math.exp(-oe*mt(.25,1.7,Z))),R.p.addScaledVector(R.v,oe),R.p.y<P(R.p.x,R.p.z)&&(R.t=0);let ce=Math.sin(R.t*1.3+R.a)*.16,j=mt(.12,1,Z);R.o.position.copy(R.p).sub(se),R.o.rotation.set(ce,R.a,ce*.7),R.o.scale.set(j,1,j)}let Y=!1;I.forEach((R,Z)=>{if(!R.on){if(R.shown){for(let j=0;j<M*2;j++)b.setXYZW(Z*M*2+j,0,0,0,0);R.shown=!1,Y=!0}return}R.age+=oe;for(let j of R.k)j.t+=oe;for(;R.k.length&&R.k[R.k.length-1].t>R.life;)R.k.pop();if(!R.k.length&&!R.used){R.on=!1;return}Y=R.shown=!0;let ce=R.k.length;for(let j=0;j<M;j++){let Te=(Z*M+j)*2,be=j===0&&R.used&&R.tip?{p:R.tip,t:0,s:R.len+(R.k[0]?R.k[0].p.distanceTo(R.tip):0),a:R.now}:R.k[Math.min(ce-1,R.used?j-1:j)];if(!be){b.setXYZW(Te,0,0,0,0),b.setXYZW(Te+1,0,0,0,0);continue}let re=R.k[Math.min(ce-1,(R.used?j-1:j)+1)]||be,ye=R.k[Math.max(0,(R.used?j-1:j)-1)]||be;C.copy(ye.p).sub(re.p),C.lengthSq()<.01&&C.copy(be.p).sub(re.p),C.lengthSq()<.01&&C.set(0,1,0);let Ee=be.t/R.life,we=mt(R.w0,R.w1,Math.sqrt(Ee)),de=j>=ce?0:R.a*be.a*Math.min(1,(1-Ee)*1.5)*(j===ce-1?0:1);for(let Ue of[0,1])g.setXYZ(Te+Ue,be.p.x,be.p.y,be.p.z),S.setXYZ(Te+Ue,C.x,C.y,C.z),b.setXYZW(Te+Ue,Ue*2-1,we,de,be.s+R.id),f.setXYZ(Te+Ue,R.c[0],R.c[1],R.c[2])}}),D.visible=I.some(R=>R.on),Y&&(g.needsUpdate=S.needsUpdate=b.needsUpdate=f.needsUpdate=!0)}};return Ce}var Xg=["engine","cabin","fire","gun","guntail","rocket","boom1","boom2","boom3"],Yg=["start","bandits","six","kill1","kill2","kill3","wing","fighter","half","near","last","hurt","smoke","win","lose","down","again","rockets","t_start","t_half","t_near","t_last","t_hurt","t_loco","t_fuel","t_hit1","t_hit2","t_flak","t_win","t_lose","f_start","f_hit1","f_hit2","f_hit3","f_tank","f_run"],Zg=[...Xg,...Yg.map(i=>"radio/"+i)].map(i=>[i,fetch(`assets/${i}.mp3`).then(e=>e.ok?e.arrayBuffer():null).catch(()=>null)]),vi,Fh=0,Jr,tl,nl=[],Oh=0,Bh=0,Cc,ni,He,zt,$r,Ss,xi={},il,Pc,Ic,kh,rr,zh=0,Hh=null,Lc=0,Ms,Ni=(i,e,t,n,s=zt)=>{let r=He.createBufferSource(),o=He.createBiquadFilter(),l=He.createGain();return r.buffer=i,r.loop=!0,t&&(r.loopStart=e,r.loopEnd=t),o.type="lowpass",o.frequency.value=6e3,l.gain.value=n,r.connect(o).connect(l).connect(s),r.start(0,e),{s:r,g:l.gain,f:o.frequency,r:r.playbackRate,stop(){try{r.stop()}catch{}}}},ar=(i,e=30)=>{let t=He.createPanner();return t.panningModel="equalpower",t.distanceModel="inverse",t.refDistance=e,t.rolloffFactor=1,t.positionX.value=i.x,t.positionY.value=i.y,t.positionZ.value=i.z,t.connect(zt),t},ji=(i,e,t=1,n=zt,s=0,r=0,o)=>{let l=xi[i];if(!He||!l||Lc>26)return null;let u=He.createBufferSource(),h=He.createGain();if(u.buffer=l,u.playbackRate.value=t,h.gain.value=e,s){let d=He.createBiquadFilter();d.type="lowpass",d.frequency.value=s,u.connect(d).connect(h)}else u.connect(h);return h.connect(n),Lc++,u.onended=()=>{Lc--,h.disconnect()},u.start(0,r,o),u},bs=(i,e=70,t=28,n=.3)=>{let s=He.currentTime,r=He.createOscillator(),o=He.createGain();r.frequency.setValueAtTime(e,s),r.frequency.exponentialRampToValueAtTime(t,s+n),o.gain.setValueAtTime(i,s),o.gain.exponentialRampToValueAtTime(.001,s+n),r.connect(o).connect(zt),r.start(s),r.stop(s+n)},Xn=(i,e,t,n,s,r="bandpass")=>{let o=He.currentTime,l=He.createBufferSource(),u=He.createBiquadFilter(),h=He.createGain();l.buffer=Ss,u.type=r,u.frequency.setValueAtTime(e,o),u.frequency.exponentialRampToValueAtTime(t,o+n),h.gain.setValueAtTime(s,o),h.gain.exponentialRampToValueAtTime(.001,o+n),l.connect(u).connect(h).connect(i),l.start(o,Math.random()*2),l.stop(o+n)},Jg=()=>{let e=He.createBuffer(1,8192,He.sampleRate),t=e.getChannelData(0),n=0;for(let s=0;s<12;s++){let r=(s+pe(-.05,.05))/12*8192,o=[1,.72,.9,.68,.95,.75,1,.66,.86,.74,.93,.7][s];for(let l=0;l<8192*.3;l++){let u=l/682.6666666666666;t[Math.floor(r+l+8192)%8192]+=o*(Math.exp(-u*2.4)*Math.sin(u*5.6+Math.exp(-u*4)*2.5)+.3*Math.exp(-u*5)*(Math.random()*2-1))}}for(let s of t)n=Math.max(n,Math.abs(s));for(let s=0;s<8192;s++)t[s]/=n;return e},Ge={get tap(){return{X:He,out:zt,end:He&&Ge.last}},async start(){if(He)return He.resume();He=new AudioContext;let i=He.createDynamicsCompressor(),e=He.createDynamicsCompressor(),t=He.createGain();i.threshold.value=-12,i.ratio.value=2.5,i.attack.value=.012,i.release.value=.18,e.threshold.value=-5,e.knee.value=0,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,t.gain.value=.72,zt=He.createGain(),zt.gain.value=.9,zt.connect(i).connect(e).connect(t).connect(He.destination),Ge.last=t;let n=(u,h,d,c=0)=>{let a=Math.floor(He.sampleRate*u),x=He.createBuffer(2,a,He.sampleRate),y=He.createConvolver(),_=He.createGain();for(let m of[0,1]){let p=x.getChannelData(m),M=0;for(let T=0;T<a;T++){let g=T/a;M+=(Math.random()*2-1-M)*(1-h*(.4+g*.6)),p[T]=T<c*He.sampleRate?0:M*(1-g)**3}}return y.buffer=x,_.gain.value=d,_.connect(y).connect(zt),_};Jr=n(.22,.35,.5),tl=n(2.6,.93,1.1,.05),$r=He.createGain(),$r.connect(e),Ss=He.createBuffer(1,He.sampleRate*3,He.sampleRate);let s=Ss.getChannelData(0);for(let u=0;u<s.length;u++)s[u]=Math.random()*2-1;Ms=He.createGain(),Ms.connect(zt),Cc=Ni(Ss,0,0,0),Cc.f.value=90,ni=(u,h,d,c="sine",a=0,x=zt,y)=>{let _=He.currentTime+a,m=He.createOscillator(),p=He.createGain();m.type=c,m.frequency.setValueAtTime(u,_),y&&m.frequency.exponentialRampToValueAtTime(y,_+h),p.gain.setValueAtTime(1e-4,_),p.gain.linearRampToValueAtTime(d,_+.004),p.gain.exponentialRampToValueAtTime(1e-4,_+h),m.connect(p).connect(x),m.start(_),m.stop(_+h+.02)},Ic=Ni(Ss,0,0,0);let r=He.createWaveShaper(),o=new Float32Array(257);for(let u=0;u<257;u++)o[u]=Math.tanh((u/128-1)*1.8);r.curve=o;let l=He.createGain();l.gain.value=.55,r.connect(l).connect(Ms),il=Ni(Jg(),0,0,0,r);for(let[u,h]of Zg)h.then(d=>d&&He.decodeAudioData(d.slice(0)).then(c=>{xi[u]=c,u==="cabin"&&(Pc=Ni(c,.1,9.1,0,Ms)),u==="engine"&&(Ge.rec=Ni(c,.1,6.9,0,Ms)),u==="fire"&&(kh=Ni(c,.1,6.1,0))},()=>{}))},ears(i,e){if(!He)return;let t=He.listener;t.forwardX?(t.forwardX.value=i.x,t.forwardY.value=i.y,t.forwardZ.value=i.z,t.upX.value=e.x,t.upY.value=e.y,t.upZ.value=e.z):t.setOrientation(i.x,i.y,i.z,e.x,e.y,e.z)},fly(i,e,t,n,s,r=1){if(!He)return;let o=He.currentTime,l=.12;if(il.r.setTargetAtTime((1500+i*1500)/120*8192/He.sampleRate,o,l),il.g.setTargetAtTime(r*(.055+e*.085),o,l),il.f.setTargetAtTime(700+e*2600+i*700,o,l),Ge.rec?.g.setTargetAtTime(r*(.055+e*.055),o,l),Ge.rec?.f.setTargetAtTime(2500+e*5e3,o,l),Ge.rec?.r.setTargetAtTime(.72+i*.42,o,l),Pc?.g.setTargetAtTime(r*.13,o,l),Pc?.r.setTargetAtTime(.8+i*.35,o,l),Ic.g.setTargetAtTime(r*Ie((t-60)/160)**1.6*.1+r*Ie(Math.abs(n)-1.5,0,5)*.03,o,.1),Ic.f.setTargetAtTime(420+t*9,o,.1),kh?.g.setTargetAtTime(s*.22,o,.2),r===1&&Math.abs(n)>3.4&&o>Bh){Bh=o+pe(.35,1.1);let u=pe(95,210);ni(u,pe(.12,.3),.05,"sawtooth",0,Jr,u*pe(.8,1.3))}},air(i,e){if(!He)return;let t=He.currentTime;if(Cc?.g.setTargetAtTime(i*1.5,t,.05),e&&t>Oh){Oh=t+.85;for(let n of[0,.16])ni(720,.1,.05,"square",n)}},others(i){if(!He||!xi.engine)return;for(;nl.length<3;){let t=He.createPanner();t.panningModel="HRTF",t.distanceModel="inverse",t.refDistance=38,t.rolloffFactor=1.25,t.connect(zt);let n=Ni(xi.engine,.1+nl.length*.4,6.9,0,t);nl.push({n:t,l:n})}let e=He.currentTime;nl.forEach(({n:t,l:n},s)=>{let r=i[s];if(n.g.setTargetAtTime(r?.75:0,e,.15),!r)return;let o=Math.hypot(r.p.x,r.p.y,r.p.z)||1;t.positionX.setTargetAtTime(r.p.x,e,.03),t.positionY.setTargetAtTime(r.p.y,e,.03),t.positionZ.setTargetAtTime(r.p.z,e,.03);let l=-(r.v.x*r.p.x+r.v.y*r.p.y+r.v.z*r.p.z)/o;n.r.setTargetAtTime((r.big?.82:1.15)*Ie(340/(340-Ie(l,-220,220)),.6,2.2),e,.06),n.f.setTargetAtTime(Ie(7e3-o*12,700,7e3),e,.1)})},guns(i){if(!(!He||!xi.gun)){if(i&&!rr)rr=[[1.12,1],[1.27,.8],[.81,.9]].map(([e,t],n)=>{let s=He.createBiquadFilter();s.type="highshelf",s.frequency.value=2600,s.gain.value=n===2?0:11,s.connect(zt);let r=Ni(xi.gun,.0035,.4575,0,s);return r.g.setValueAtTime(t*.92,He.currentTime),r.r.value=e,r.f.value=n===2?1500:15e3,r}),ji("gun",.9,1,Jr,0,0,.3),bs(1.1,120,42,.16);else if(!i&&rr){for(let e of rr)e.g.setTargetAtTime(0,He.currentTime,.012),setTimeout(()=>e.stop(),120);rr=null,ji("guntail",1.3,1),ji("guntail",.7,.8,tl);for(let e=0;e<5;e++)ni(pe(2600,5200),.07,.022,"triangle",.08+e*pe(.03,.07),Jr)}rr?Ms.gain.setTargetAtTime(.35,He.currentTime,.03):Ms.gain.setTargetAtTime(1,He.currentTime,.3)}},knock(){He&&(bs(.85,130,48,.06),Xn(Jr,5200,1800,.03,.5))},bite(){He&&(ni(1500,.035,.13,"triangle",0,zt,700),Xn(zt,5200,2600,.03,.28))},down(){He&&(bs(1.2,105,24,.7),ni(392,.5,.05,"triangle",.05),ni(587,.8,.05,"triangle",.16))},switch(i=!0){He&&(Xn(zt,i?4200:3e3,1500,.022,.5),ni(i?340:260,.045,.12,"square",.004,zt,120))},hover(){He&&Xn(zt,3e3,2200,.014,.13)},slow(){He&&(ni(150,1.1,.16,"sine",0,zt,38),Xn(zt,900,120,.9,.25,"lowpass"))},train(i,e=0){if(!He||!Ss)return;if(!vi){let n=He.createPanner();n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=55,n.rolloffFactor=1.3,n.connect(zt),vi={n,l:Ni(Ss,0,0,0,n)},vi.l.f.value=900}let t=He.currentTime;if(!i||Math.hypot(i.x,i.y,i.z)>1500)return void vi.l.g.setTargetAtTime(0,t,.2);vi.n.positionX.setTargetAtTime(i.x,t,.03),vi.n.positionY.setTargetAtTime(i.y,t,.03),vi.n.positionZ.setTargetAtTime(i.z,t,.03),t>Fh&&(Fh=t+Ie(3.2/Math.max(e,1),.16,1),vi.l.g.cancelScheduledValues(t),vi.l.g.setTargetAtTime(1.5,t,.012),vi.l.g.setTargetAtTime(.22,t+.06,.05))},whistle(i){if(!He)return;let e=ar(i.clone().setLength(Math.min(i.length(),260)),120);for(let[t,n]of[[0,.5],[.75,1.5]])for(let s of[415,523,622])ni(s,n,.22,"triangle",t,e,s*.97),ni(s*2,n,.05,"sine",t,e,s*1.94)},steam(i){He&&Xn(ar(i,90),5200,2400,1.8,1.1,"highpass")},hit(i){if(!He)return;let e=ar(i,90);Xn(e,3400,1300,.07,.7)},clang(i=1){if(He){Xn(zt,2600,500,.16,.9*i),bs(.8*i,160,60,.16);for(let e of[830,1270,2110]){let t=He.currentTime,n=He.createOscillator(),s=He.createGain();n.type="triangle",n.frequency.value=e*pe(.9,1.1),s.gain.setValueAtTime(.1*i,t),s.gain.exponentialRampToValueAtTime(.001,t+.28),n.connect(s).connect(zt),n.start(t),n.stop(t+.3)}}},whizz(i){He&&Xn(ar(i,6),2600,700,.16,.8)},rocket(){He&&(ji("rocket",1.9,.8),ji("rocket",.8,.6,tl),bs(1.2,150,36,.35),Xn(zt,1800,260,.9,.7,"lowpass"),bs(.7,90,34,.3))},boom(i,e=1){if(!He)return;let t=Math.hypot(i.x,i.y,i.z),n=Ie(9e3-t*6,700,9e3),s=ar(i,130*e);setTimeout(()=>{ji(t<500?"boom3":"boom1",1.9*e,pe(.72,.92),s,n),ji("boom2",1.5,pe(.9,1.15),s,n);let r=He.createGain();r.gain.value=Ie(1.1-t/1100,.15,1),r.connect(tl),ji("boom1",.8*e,pe(.6,.75),r),t<260&&Xn(s,7e3,900,.12,1.6*e,"highpass"),t<450&&bs((1-t/450)*1.2,62,22,.8)},Math.min(900,t/700*1e3))},pass(i){if(!He||!xi.engine)return;let e=ar(i,45),t=He.createBufferSource(),n=He.createGain(),s=He.currentTime;t.buffer=xi.engine,t.playbackRate.setValueAtTime(1.75,s),t.playbackRate.exponentialRampToValueAtTime(1.05,s+.8),n.gain.setValueAtTime(.01,s),n.gain.linearRampToValueAtTime(2.2,s+.3),n.gain.exponentialRampToValueAtTime(.001,s+1.7),t.connect(n).connect(e),t.start(s,.5),t.stop(s+1.8)},say(i,e){if(!He||!xi["radio/"+i])return;let t=He.currentTime;if(t<zh&&!e)return;try{e&&Hh?.stop()}catch{}let n=xi["radio/"+i],s=He.createBufferSource();s.buffer=n,s.connect($r),$r.gain.value=1,Xn($r,2400,1900,.05,.35),s.start(t+.05),zh=t+n.duration+1.2,Hh=s,zt.gain.setTargetAtTime(.62,t,.05),zt.gain.setTargetAtTime(.9,t+n.duration,.2)},beep(i=880,e=.09,t=.16){if(!He)return;let n=He.currentTime,s=He.createOscillator(),r=He.createGain();s.frequency.value=i,r.gain.setValueAtTime(t,n),r.gain.exponentialRampToValueAtTime(.001,n+e),s.connect(r).connect(zt),s.start(n),s.stop(n+e)},quiet(){He?.suspend()},loud(){He?.resume()}};var Vh=ae(0,1,0),$g={loco:"loco",tiger:"tiger",box:"cars",fuel:"cars",flat:"cars",flak:"cars",gun:"cars"};async function Nc(i,e="train.bin",t=$g,n=["loco","tiger","gun"],s=24){await Qo(e);let r={};await Promise.all([...new Set(Object.values(t))].map(async c=>{r[c]=await An(c+".webp")}));let o="mat4 M=mat4(vec4(r0.x,r1.x,r2.x,0.),vec4(r0.y,r1.y,r2.y,0.),vec4(r0.z,r1.z,r2.z,0.),vec4(r0.w,r1.w,r2.w,1.)); vP=(M*vec4(position,1.)).xyz; vN=mat3(M)*nor.xyz; vL=position; vU=uv; vA=nor.w; vM=vec2(0.,mat.y); vD=dm; vS=0.;",l={},u=new ot,h=ae(1,1,1),d=ae();for(let c in t)l[c]=(n.includes(c)?["","_low"]:[""]).map(a=>{let x=Ii(c+a,!0),y={};for(let m of["r0","r1","r2","dm"])y[m]=new on(new Float32Array(s*4),4),y[m].setUsage(On),x.setAttribute(m,y[m]);x.instanceCount=0;let _=new lt(x,At("varying vec3 vN,vL; varying vec2 vU,vM; varying vec4 vD; varying float vA,vS;",o,jo(!1),{side:Ut,vdef:"attribute vec4 nor,mat,r0,r1,r2,dm;",def:"uniform sampler2D uA;",u:{uA:{value:r[t[c]]}}}));return _.frustumCulled=!1,_.renderOrder=-6,_.visible=!1,i.add(_),{g:x,t:y,m:_,n:0,N:s}});return{begin(){for(let c in l)for(let a of l[c])a.n=0},put(c,a,x,y,_={},m=1){d.copy(a).sub(y),h.setScalar(m);let p=d.length()/m,M=l[c],T=M[p<(Xt?230:480)?0:M.length-1];if(T.n>=T.N)return;u.compose(d,x,h);let g=u.elements,S=T.n++;T.t.r0.setXYZW(S,g[0],g[4],g[8],g[12]),T.t.r1.setXYZW(S,g[1],g[5],g[9],g[13]),T.t.r2.setXYZW(S,g[2],g[6],g[10],g[14]),T.t.dm.setXYZW(S,0,_.soot||0,_.flash||0,0)},end(){for(let c in l)for(let a of l[c])if(a.g.instanceCount=a.n,a.m.visible=a.n>0,a.n)for(let x in a.t)a.t[x].needsUpdate=!0}}}var Gh={loco:120,flak:30,box:38,fuel:22,flat:48},Kg={L:"loco",F:"flak",B:"box",T:"fuel",P:"flat"},Dc=6400;function Wh(i){let{G:e,me:t,fx:n,on:s,W:r,L:o,shake:l,after:u,shoot:h,fires:d}=i,c=ae(),a=ae(),x=ae(),y=ae(),_=new _t,m=new ot,p=null,M=null,T=[],g=null,S=!1,b=!1,f=0,w=0,D=0,I=0,X=()=>$.cars,V=C=>C.state==="fly",B=C=>yt[C.k].len/2,H=C=>{let F=B(C)*.62;p.spot(C.s+F,c),p.spot(C.s-F,a),C.p.copy(c).add(a).multiplyScalar(.5),C.fw.copy(c).sub(a).normalize(),m.lookAt(a.set(0,0,0),C.fw,Vh),C.q.setFromRotationMatrix(m),C.v>1&&C.q.multiply(_.setFromAxisAngle(a.set(0,0,1),Math.sin(e.t*3.1+C.i*1.7)*.006)),C.qi.copy(C.q).invert(),C.v2.copy(C.fw).multiplyScalar(C.v)},$={cars:[],get R(){return p},get ready(){return!!p},wrecks:()=>T,equip(C,F){p=C,M=F},get stock(){return M},get head(){return $.cars[0]},get tail(){return $.cars[$.cars.length-1]},dir(C){let F=$.cars.find(V)||$.cars[0];return C.copy(F.fw).setY(0).normalize()},start(C=!0){C&&(n.clear(),p.clean()),g&&n.drop(g),T=[],g=null,S=b=!1,f=0,I=0;let F=[...o().cars].map(z=>Kg[z]),ne=p.end-Dc;return $.cars=F.map((z,ge)=>{ge&&(ne-=B({k:F[ge-1]})+B({k:z})+.35);let Ce={k:z,i:ge,s:ne,v:o().rail,car:!0,big:!0,p:ae(),v2:ae(),fw:ae(),q:new _t,qi:new _t,aimq:new _t,state:"fly",wound:0,flash:0,soot:0,gun:pe(2,4),burst:0,seed:pe(0,9),free:!1};return H(Ce),Ce}),e.togo=Dc,$.cars},nearest(C){let F=null,ne=1e9;for(let z of $.cars)if(V(z)){let ge=z.p.distanceTo(C);ge<ne&&(ne=ge,F=z)}return F&&{f:F,r:ne}},dist(C,F){c.copy(F).sub(C.p).applyQuaternion(C.qi);let ne=B(C);return c.z-=Ie(c.z,-ne,ne),c.y-=Ie(c.y,0,4*Rt),c.length()},hurt(C,F,ne){V(C)&&(C.flash=.5,C.wound+=F/(Gh[C.k]*o().tough),C.soot=Ie(C.wound*.8),C.wound>.45&&!C.burning&&(C.burning=!0,e.score+=100,C.k==="loco"&&Ge.steam?.(c.copy(C.p).sub(t.p))),C.wound>=1&&$.kill(C))},kill(C){if(!V(C))return;C.state="gone",C.burst=0,e.free||e.left--,e.kills++,e.down++,e.run=e.t-(e.lastKill??-99)<9?(e.run||1)+1:1,e.lastKill=e.t,e.score+={loco:2500,fuel:1e3,box:800,flat:1200,flak:1e3}[C.k]*Math.min(e.run,5),Ge.down(),s.pulse(.9,160);let F=C.p.distanceTo(t.p),ne=a.copy(C.p).add(ae(0,3*Rt,0)).clone(),z=C.v2.clone().multiplyScalar(.5),ge={fuel:4.4,box:3.6,loco:3.6,flat:2.6,flak:2.3}[C.k];if(F<700&&(C.k==="fuel"||C.k==="loco"||!e.left&&!e.free)&&(e.slow=Math.max(e.slow||0,e.left||e.free?.55:1.6)),n.boom(ne,z,ge),Ge.boom(c.copy(ne).sub(t.p),C.k==="flak"?1.1:1.7),l(ne,520),p.hole(C.p,6+ge*2.4),d.push({p:C.p.clone(),t:70,n:0,k:C.k==="fuel"?1.8:1.1}),C.k==="fuel")for(let P=0;P<4;P++){let k=ne.clone().addScaledVector(C.fw,pe(-15,15)).add(ae(pe(-8,8),pe(4,24),pe(-8,8)));u(.12+P*.13,()=>n.boom(k,ae(0,9,0),pe(2,3.1)))}if(C.k==="box")for(let P=0;P<5;P++)u(.2+P*pe(.16,.3),()=>{let k=C.p.clone().add(ae(pe(-11,11),pe(3,17),pe(-11,11)));n.boom(k,ae(0,8,0),pe(.8,1.5)),Ge.boom(c.copy(k).sub(t.p),.7),n.spark(k,ae(0,20,0),8)});if(C.k==="loco")for(let P=0;P<16;P++)n.puff(ne,ae(pe(-14,14),pe(12,34),pe(-14,14)),4,pe(22,40),pe(3,7),{c:[.62,.64,.66],a:.75,drag:1.1});let Ce=(P,k,Y=0)=>{let R=Math.random()<.5?-1:1;T.push({k:P,p:C.p.clone().add(ae(0,Y,0)),q:C.q.clone(),v:C.v2.clone().multiplyScalar(.8).add(ae(-C.fw.z,0,C.fw.x).multiplyScalar(R*pe(2,6))).add(ae(0,k,0)),ax:C.fw.clone(),w:R*pe(.8,2),rest:!1,h:(P==="gun"||P==="tiger"?.3:1.1)*Rt,t:0})};Ce(C.k,C.k==="loco"?3.5:pe(8,14)),C.k==="flat"&&Ce("tiger",pe(11,17),1.6*Rt),C.k==="flak"&&Ce("gun",pe(16,24),1.6*Rt);let oe={fuel:.7,box:.5,loco:.25,flat:.15,flak:.2}[C.k];for(let P of $.cars)if(V(P)&&Math.abs(P.i-C.i)<=1){let k=Math.min(oe*(P.k==="loco"?.4:1),C.k==="fuel"?1:.92-P.wound)*Gh[P.k]*o().tough;k>0&&u(.28,()=>$.hurt(P,k,C.p))}let se=$.cars[C.i+1];se&&(se.free=!0),C.k==="loco"?(e.free||(e.stopped=!0),$.halt=e.t,g&&(n.drop(g),g=null),s.shout(e.left||e.free?"\u05D4\u05E7\u05D8\u05E8 \u05D4\u05D5\u05E9\u05DE\u05D3! \u05D4\u05E8\u05DB\u05D1\u05EA \u05E0\u05E2\u05E6\u05E8\u05EA":"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!",2.4,"#ffd45e"),Ge.say("t_loco",!0)):(s.shout(!e.left&&!e.free?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4!":{fuel:"\u05DE\u05DB\u05DC\u05D9\u05EA \u05D3\u05DC\u05E7 \u05D4\u05EA\u05E4\u05D5\u05E6\u05E6\u05D4!",box:"\u05E7\u05E8\u05D5\u05DF \u05EA\u05D7\u05DE\u05D5\u05E9\u05EA \u05D4\u05EA\u05E4\u05D5\u05E6\u05E5!",flat:"\u05D8\u05E0\u05E7 \u05D4\u05D5\u05E9\u05DE\u05D3!",flak:"\u05EA\u05D5\u05EA\u05D7 \u05E0\u05F4\u05DE \u05D4\u05D5\u05E9\u05DE\u05D3!"}[C.k]+(e.free?"":` \u05E0\u05E9\u05D0\u05E8\u05D5 ${e.left}`),1.9,"#ffd45e"),e.left===1&&!e.free?Ge.say("t_last",!0):(e.left||e.free)&&Ge.say(C.k==="fuel"?"t_fuel":C.k==="flak"?"t_flak":f++%2?"t_hit2":"t_hit1")),e.run>1&&(e.left||e.free)&&u(.7,()=>s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][e.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.2,"#ff8a4a"))},update(C,F){D-=C;let ne=$.cars[0];for(let z of $.cars){if(!V(z))continue;z.flash=Math.max(0,z.flash-C*5);let ge=$.cars[z.i-1];z.i?!z.free&&V(ge)?(z.s=ge.s-B(ge)-B(z)-.35,z.v=ge.v):(z.v=Math.max(0,z.v-C*3.6),z.s+=z.v*C,z.v>2&&Math.random()<C*14&&n.puff(a.copy(z.p).add(ae(pe(-1.5,1.5),.3,pe(-3,3))),ae(pe(-3,3),pe(2,6),pe(-3,3)),.35,.1,.3,{kind:3,c:[1,.6,.2],a:.8})):(z.v+=Ie(o().rail-z.v,-C*4,C*1.5),z.s+=z.v*C),(z.v||z.dirty!==!1)&&(H(z),z.dirty=z.v>0),z.burning&&Math.random()<C*16&&(a.set(pe(-1,1)*Rt,3.2*Rt,pe(-4,4)*Rt).applyQuaternion(z.q).add(z.p),n.puff(a,c.set(0,pe(3,6),0).addScaledVector(z.v2,.7),1.6,4.5,pe(.35,.6),{kind:1,a:1,drag:.3}),Math.random()<.4&&n.puff(a,c.set(1,6,0).addScaledVector(z.v2,.5),2,12,3.5,{a:.55})),z.k==="flak"&&ue(z,C,F)}if(ne&&V(ne)){if(a.set(0,5.2*Rt,-9.9*Rt).applyQuaternion(ne.q).add(ne.p),!g&&(g=n.trail({w0:3.6,w1:56,life:28,a:1,c:[.04,.04,.043],gap:13}),g))for(let z=30;z>0;z--){let ge=z*13/Math.max(ne.v,5);p.spot(ne.s+9.9*Rt-z*13,c),c.y+=7*Rt+ge*4.6,n.lay(g,c),g.k[0].t=ge}if(g){for(let z of g.k)z.p.y+=C*4.6,z.p.x+=C*.8;c.copy(a).y+=2+Math.sin(e.t*9)*.25,n.lay(g,c,.85+.15*Math.sin(e.t*9))}if((w-=C)<0){w=.22,n.puff(a,c.set(pe(-1,1),11,pe(-1,1)).addScaledVector(ne.v2,.8),.9,pe(6,9),1.9,{c:[.16,.16,.165],a:.6,drag:1.2});for(let z of[-1,1])Math.random()<.5&&n.puff(a.set(z*1.9*Rt,.9*Rt,-8*Rt).applyQuaternion(ne.q).add(ne.p),c.set(z*5,.8,0).applyQuaternion(ne.q).addScaledVector(ne.v2,.9),.5,3,.8,{c:[.7,.72,.74],a:.4,drag:1.6})}e.togo=Math.max(0,p.end-ne.s)}if(e.mode==="fly"&&!e.closing&&!e.free&&(!S&&!e.stopped&&e.togo<Dc/2&&(S=!0,Ge.say("t_half",!0),s.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05EA\u05D7\u05E0\u05D4",1.8)),!b&&!e.stopped&&e.togo<1300&&(b=!0,Ge.say("t_near",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DB\u05DE\u05E2\u05D8 \u05D1\u05EA\u05D7\u05E0\u05D4!",2.2,"#ff9a7a"),Ge.whistle?.(c.copy(ne.p).sub(t.p))),!e.stopped&&e.togo<=5?(Ge.say("t_lose",!0),s.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D2\u05D9\u05E2\u05D4 \u05DC\u05EA\u05D7\u05E0\u05D4",3,"#ff9a7a"),i.finish(!1)):e.left<=0&&i.finish(!0)),F&&D<0){for(let z of $.cars)if(V(z)&&(c.copy(t.p).sub(z.p),c.y<22&&Math.hypot(c.x,c.z)<16)){D=9,e.score+=300,e.shake=Math.max(e.shake,.35),s.pulse(.8,180),s.shout("\u05DE\u05E2\u05D1\u05E8 \u05E0\u05DE\u05D5\u05DA! +300",1.2,"#7dffb0");break}}for(let z of T){if(z.t+=C,z.rest)continue;z.v.y-=9.8*1.3*C,z.p.addScaledVector(z.v,C),z.q.premultiply(_.setFromAxisAngle(z.ax,z.w*C));let ge=r.h(z.p.x,z.p.z)+z.h;z.p.y<ge?(z.p.y=ge,z.v.y<-5?(n.puff(z.p,ae(0,6,0),5,17,2.6,{c:[.24,.19,.14],a:.55}),z.v.y*=-.22,z.w*=.5):(z.v.y=0,z.w*=Math.exp(-C*5)),z.v.x*=Math.exp(-C*2.4),z.v.z*=Math.exp(-C*2.4),z.v.lengthSq()<.4&&z.t>2&&(z.rest=!0)):Math.random()<C*14&&n.puff(z.p,c.copy(z.v).multiplyScalar(.6),1.4,5,.5,{kind:1,a:.9})}},draw(C){if(p){if(p.begin(),M.begin(),$.cars.length)for(let F of $.cars){if(!V(F))continue;M.put(F.k,F.p,F.q,C,F,Rt),F.k==="flat"&&M.put("tiger",c.set(0,1.55*Rt,0).applyQuaternion(F.q).add(F.p),F.q,C,F,Rt),F.k==="flak"&&M.put("gun",c.set(0,1.5*Rt,0).applyQuaternion(F.q).add(F.p),F.aimq,C,F,Rt);let ne=Math.atan2(F.fw.x,F.fw.z);y.copy(F.p),y.y-=.18,y.x+=1.6*Rt,y.z-=1.15*Rt,p.shadow(y,ne,3.3*Rt,B(F)+.3,.62)}for(let F of T)M.put(F.k,F.p,F.q,C,{soot:1},Rt)}},last(){M?.end()},hide(){M&&(M.begin(),M.end())}},ue=(C,F,ne)=>{c.copy(t.p).sub(C.p);let z=c.length(),ge=Math.atan2(-c.x,-c.z);if(_.setFromAxisAngle(Vh,ge),C.aimq.slerp(_,Bt(F,3.2)),C.gun-=F,C.flash>0&&(C.gun=Math.max(C.gun,1.6),C.burst=0),!ne||e.calm>0||z>950||z<90||C.gun>0)return;if(!C.burst){if(e.guns>=(e.level>1?2:1)||e.rest>0)return;C.burst=Math.round(pe(8,13))}e.guns++,C.gun=.075,--C.burst<=0&&(C.burst=0,C.gun=pe(3,6),e.rest=[2.2,1.5,.8][e.level]);let Ce=C.burst%2?1:-1;if(x.set(Ce*.62,3.9+(C.burst%4>1?.4:0),-2.2).multiplyScalar(Rt).applyQuaternion(C.aimq).add(C.p),h(x,C.v2,640,o().aim*1.5,.55,"flak"),C.burst===1&&z<800&&t.p.y-C.p.y>90){a.copy(t.p).addScaledVector(t.vel,1.1).add(y.randomDirection().multiplyScalar(75));let oe=a.clone();u(.8,()=>n.flak(oe))}};return $}var qh=ae(0,1,0),Xh=Xt||Yt,sl={jeep:{hp:5,v:17,pts:300,k:.8},truck:{hp:9,v:12,pts:400,k:1.25},scout:{hp:11,v:15,pts:500,k:1},half:{hp:13,v:11,pts:600,k:1.2},panz:{hp:22,v:7,pts:1e3,k:1.6},post:{hp:12,v:0,pts:700,k:1.3}},Yh=[["road",["jeep","jeep","jeep"]],["road",["scout","truck","truck","truck","half"]],["field",["panz","panz","panz"]],["road",["jeep","jeep"]],["road",["half","half","truck","truck"]],["stand",["post"]],["road",["panz","panz","panz","truck"]],["field",["half","panz","half"]],["road",["truck","truck","truck","truck"]],["stand",["post"]],["road",["jeep","scout","jeep"]]];function Zh(i){let{G:e,me:t,fx:n,on:s,W:r,shake:o,after:l,shoot:u,fires:h}=i,d=ae(),c=ae(),a=ae(),x=ae(),y=new _t,_=new ot,m=null,p=null,M=null,T=[],g=[],S=0,b=2,f=0,w=0,D=10,I=[],X=P=>P[Math.floor(Math.random()*P.length)],V=P=>P.state==="fly",B=(P,k,Y)=>{let R=P.path,Z=R.length;if(Z){let ce=R[Z-1],j=Math.hypot(k-ce.x,Y-ce.z);if(j<.6)return;R.push({x:k,z:Y,s:ce.s+j})}else R.push({x:k,z:Y,s:0})},H=(P,k,Y)=>{let R=m.e[k],Z=R.p;for(let ce=0;ce<Z.length;ce++){let j=Z[Y?Z.length-1-ce:ce];B(P,j[0],j[1])}P.at=Y?R.a:R.b,P.last=k},$=P=>{let k=P.path,Y=k[k.length-1],R=k[Math.max(0,k.length-2)],Z=Y.x-R.x,ce=Y.z-R.z,j=Math.hypot(Z,ce)||1,Te=null,be=-9;for(let re of m.at[P.at]){if(re===P.last)continue;let ye=m.e[re],Ee=ye.b===P.at,we=Ee?ye.p[ye.p.length-2]:ye.p[1],de=we[0]-Y.x,Ue=we[1]-Y.z,We=(de*Z+Ue*ce)/(Math.hypot(de,Ue)||1)/j+pe(0,.9)-m.h[re]*.13;We>be&&(be=We,Te=[re,Ee])}if(!Te){let re=m.e[P.last];Te=[P.last,re.b===P.at]}H(P,...Te)},ue=(P,k,Y)=>{let R=P.path,Z=P.i||0;for(;Z>0&&R[Z].s>k;)Z--;for(;Z<R.length-2&&R[Z+1].s<k;)Z++;P.i=Z;let ce=R[Z],j=R[Math.min(R.length-1,Z+1)],Te=j.s>ce.s?Ie((k-ce.s)/(j.s-ce.s)):0;return Y.x=mt(ce.x,j.x,Te),Y.z=mt(ce.z,j.z,Te),Y},C=(P,k)=>Math.hypot(P-t.p.x,k-t.p.z),F=(P,k,Y,R)=>{let Z=null,ce=1e9;for(let j=0;j<26;j++){let Te=X(P),[be,re]=k(Te),ye=C(be,re),Ee=ye<Y?(Y-ye)*4:ye>R?ye-R:0;for(let we of T)we.men[0]&&(Ee+=Math.max(0,330-Math.hypot(we.men[0].p.x-be,we.men[0].p.z-re)));Ee<ce&&(ce=Ee,Z=Te)}return Z},ne=(P,k)=>{let[Y,R]=Yh[S++%Yh.length],Z={kind:Y,v:0,s:0,men:[],t:0,gap:0,quick:0,seed:pe(0,9)};if(Y==="road"){let ce=F(m.long,Te=>m.e[Te].p[0],P,k);Z.path=[],H(Z,ce,Math.random()<.5),Z.gap=R[0]==="jeep"?19:25;let j=R.length*Z.gap+60;for(let Te=0;Te<40&&Z.path[Z.path.length-1].s<j;Te++)$(Z);Z.s=R.length*Z.gap}else if(Y==="field"){let ce=F(m.f,j=>j,P,k);Z.f=ce,Z.len=Math.hypot(ce[2]-ce[0],ce[3]-ce[1]),Z.way=1,Z.s=pe(.1,.6)*Z.len,Z.fw=ae((ce[2]-ce[0])/Z.len,0,(ce[3]-ce[1])/Z.len)}else Z.c=F(m.s,ce=>ce,P,k);Z.top=Math.min(...R.map(ce=>sl[ce].v)),R.forEach((ce,j)=>{let Te={k:ce,i:j,g:Z,car:!0,ground:!0,big:!1,p:ae(),v:ae(),v2:ae(),fw:ae(0,0,-1),q:new _t,qi:new _t,aimq:new _t,state:"fly",wound:0,flash:0,soot:0,off:0,gun:pe(1,5),burst:0,seed:pe(0,9)};Z.men.push(Te),e.foes.push(Te)}),T.push(Z),Z.v=Z.top;for(let ce of Z.men)ge(ce,1)},z=(P,k)=>{let Y=(yt[P.k].len||6)*.36;d.copy(P.p).addScaledVector(P.fw,Y),d.y=r.h(d.x,d.z),c.copy(P.p).addScaledVector(P.fw,-Y),c.y=r.h(c.x,c.z),P.p.y=(d.y+c.y)/2+.06+(M?.G.visible?.1:0),_.lookAt(a.set(0,0,0),x.copy(d).sub(c),qh),y.setFromRotationMatrix(_),P.q.slerp(y,k),P.g.v>2&&P.q.multiply(y.setFromAxisAngle(a.set(1,0,0),Math.sin(e.t*9+P.seed)*.012)),P.qi.copy(P.q).invert()},ge=(P,k)=>{let Y=P.g;if(Y.kind==="road"){let R=Y.s-P.i*Y.gap;ue(Y,R+2.5,d);let Z=d.x,ce=d.z;ue(Y,R-2.5,d);let j=Z-d.x,Te=ce-d.z,be=Math.hypot(j,Te)||1;P.off=mt(P.off,1.9+(Y.quick>0&&P.k==="jeep"?Math.sin(e.t*1.9+P.seed)*3.4:0),Bt(k,2));let re=(Z+d.x)/2-Te/be*P.off,ye=(ce+d.z)/2+j/be*P.off;k<1&&k>0?(x.set(re-P.p.x,0,ye-P.p.z),x.lengthSq()>1e-5&&P.fw.lerp(x.normalize(),Bt(k,8)).normalize()):P.fw.set(j/be,0,Te/be),P.p.x=re,P.p.z=ye}else if(Y.kind==="field"){let R=(P.i-(Y.men.length-1)/2)*19;P.p.set(Y.f[0]+Y.fw.x*Y.s-Y.fw.z*R,0,Y.f[1]+Y.fw.z*Y.s+Y.fw.x*R),P.fw.lerp(x.copy(Y.fw).multiplyScalar(Y.way),k>=1?1:Bt(k,.9)),P.fw.lengthSq()<.01&&P.fw.set(-Y.fw.z,0,Y.fw.x),P.fw.normalize()}else P.p.set(Y.c[0],0,Y.c[1]);P.v2.copy(P.fw).multiplyScalar(Y.kind==="stand"?0:Y.v),P.v.copy(P.v2),z(P,k>=1?1:Bt(k,7))},Ce={equip(P,k,Y){m=P,p=k,M=Y,m.at=m.n.map(()=>[]),m.e=m.e.map((R,Z)=>{let ce=[];for(let j=2;j<R.length;j+=2)ce.push([R[j],R[j+1]]);return m.at[R[0]].push(Z),m.at[R[1]].push(Z),{a:R[0],b:R[1],p:ce}}),m.long=m.e.map((R,Z)=>Z).filter(R=>m.e[R].p.reduce((Z,ce,j,Te)=>j?Z+Math.hypot(ce[0]-Te[j-1][0],ce[1]-Te[j-1][1]):0,0)>90&&m.h[R]<3)},get ready(){return!!m},get groups(){return T},get hulks(){return g},start(){T=[],g=[],S=0,w=0,D=10,b=2,f=6,I=[];for(let P=0;P<(Xh?9:11);P++)ne(P<4?420:800,P<4?900:2300);for(let P=0;P<4;P++){let k=F(m.s,Y=>Y,900,2600);h.push({p:ae(k[0],r.h(k[0],k[1])+2,k[1]),t:1e9,n:pe(0,1),k:pe(.5,.9)})}},dist(P,k){d.copy(k).sub(P.p).applyQuaternion(P.qi);let Y=yt[P.k].len/2;return d.z-=Ie(d.z,-Y,Y),d.y-=Ie(d.y,0,3),d.length()},hurt(P,k){V(P)&&(P.flash=.5,P.wound+=k/sl[P.k].hp,P.soot=Ie(P.wound*.7),P.g.quick=7,P.wound>.5&&!P.burning&&(P.burning=!0),P.wound>=1&&Ce.kill(P))},kill(P){if(!V(P))return;let k=sl[P.k];P.state="gone",e.kills++,e.down++,e.run=e.t-(e.lastKill??-99)<6?(e.run||1)+1:1,e.lastKill=e.t,e.score+=k.pts*Math.min(e.run,8),Ge.down(),s.pulse(.9,140);let Y=P.p.distanceTo(t.p),R=P.p.clone().add(ae(0,2,0)),Z=P.v2.clone().multiplyScalar(.5);if(n.boom(R,Z,k.k*1.5),Ge.boom(d.copy(R).sub(t.p),P.k==="panz"?1.6:1.2),o(R,260),M.hole(P.p,4+k.k*3),h.push({p:P.p.clone(),t:40,n:0,k:.34*k.k}),P.k==="truck"&&Math.random()<.6)for(let Te=0;Te<4;Te++)l(.15+Te*pe(.12,.25),()=>{let be=P.p.clone().add(ae(pe(-5,5),pe(2,9),pe(-5,5)));n.boom(be,ae(0,7,0),pe(.6,1.3)),Ge.boom(d.copy(be).sub(t.p),.7)});Y<420&&(P.k==="panz"||e.run===3)&&(e.slow=Math.max(e.slow||0,.4));let ce=Math.random()<.5?-1:1,j=P.k==="panz"?pe(3,6):P.k==="post"?pe(12,18):pe(8,15);g.push({k:P.k,p:P.p.clone(),q:P.q.clone(),v:P.v2.clone().multiplyScalar(.9).add(ae(-P.fw.z,0,P.fw.x).multiplyScalar(ce*pe(1,5))).add(ae(0,j,0)),ax:Math.random()<.6?P.fw.clone():ae(-P.fw.z,0,P.fw.x),w:ce*pe(1.4,3.4)*(P.k==="panz"?.3:1),rest:!1,t:0}),g.length>(Xh?12:20)&&g.shift();for(let Te of P.g.men)V(Te)&&Te.p.distanceTo(P.p)<13&&l(.2,()=>Ce.hurt(Te,sl[P.k].k*4)),Te.g.quick=9;e.run>1?s.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][e.run]||`${e.run} \u05D1\u05E8\u05E6\u05E3!`,1.1,"#ff8a4a"):e.kills>=D&&(s.shout(`${D} \u05DE\u05D8\u05E8\u05D5\u05EA!`,1.8,"#ffd45e"),D+=D<50?10:25),f<0&&(f=7,Ge.say(P.k==="panz"?"f_tank":X(["f_hit1","f_hit2","f_hit3"])))},update(P,k){f-=P;for(let Y=T.length-1;Y>=0;Y--){let R=T[Y],Z=R.men.filter(V);R.t+=P,R.quick-=P;let ce=Z[0]||R.men[0],j=C(ce.p.x,ce.p.z);if(!Z.length||j>3300&&R.t>10){for(let be of R.men)V(be)&&(be.state="gone");T.splice(Y,1),ne(1100,2500);continue}j<460&&R.kind==="road"&&d.copy(ce.p).sub(t.p).dot(t.vel)>0&&(R.quick<0&&j<330&&f<0&&ce.k==="jeep"&&(f=9,Ge.say("f_run")),R.quick=Math.max(R.quick,2));let Te=R.top*(R.quick>0&&R.kind==="road"?1.5:1);if(R.v+=Ie(Te-R.v,-6*P,4*P),R.kind==="road"){R.s+=R.v*P;for(let be=0;be<6&&R.path[R.path.length-1].s<R.s+40;be++)$(R);R.path.length>900&&R.path[400].s<R.s-200&&(R.path.splice(0,400),R.i=0)}else R.kind==="field"&&(R.s+=R.v*R.way*P,R.s>R.len&&(R.way=-1),R.s<0&&(R.way=1));for(let be of Z){be.flash=Math.max(0,be.flash-P*5),ge(be,P);let re=be.p.distanceToSquared(t.p)<81e4;if(re&&R.v>3&&R.kind!=="stand"&&Math.random()<P*(be.k==="panz"||R.quick>0?7:3)&&n.puff(c.copy(be.p).addScaledVector(be.fw,-yt[be.k].len*.45).add(ae(pe(-1,1),.5,pe(-1,1))),ae(pe(-1,1),1.6,pe(-1,1)),1.1,pe(5,8),pe(1.4,2.4),{c:[.34,.28,.2],a:.34,drag:1}),be.burning&&Math.random()<P*12&&n.puff(c.copy(be.p).add(ae(pe(-1,1),2.4,pe(-1,1))),d.set(0,5,0).addScaledVector(be.v2,.6),1.1,3.4,.45,{kind:1,a:1,drag:.3}),be.k==="post")se(be,P,k);else if(be.k==="panz"&&(be.gun-=P)<0&&R.kind==="field"&&(be.gun=pe(4,9),d.set(0,3,-7.2).multiplyScalar(ti).applyQuaternion(be.q).add(be.p),re||be.p.distanceToSquared(t.p)<4e6)){n.boom(d.clone(),be.fw.clone().multiplyScalar(14),.42),Ge.boom(c.copy(d).sub(t.p),.5);let ye=be.p.clone().addScaledVector(be.fw,pe(300,420)).add(ae(pe(-50,50),0,pe(-50,50)));l(.7,()=>oe(ye,.8))}}}if((b-=P)<0){b=pe(1.2,4);let Y=F(m.s,R=>R,350,1500);oe(ae(Y[0]+pe(-20,20),0,Y[1]+pe(-20,20)),pe(.8,1.4))}for(let Y of g){if(Y.t+=P,Y.rest)continue;Y.v.y-=13*P,Y.p.addScaledVector(Y.v,P),Y.q.premultiply(y.setFromAxisAngle(Y.ax,Y.w*P));let R=r.h(Y.p.x,Y.p.z)+.3;Y.p.y<R?(Y.p.y=R,Y.v.y<-5?(n.puff(Y.p,ae(0,5,0),3,11,2,{c:[.24,.19,.14],a:.5}),Y.v.y*=-.25,Y.w*=.5):(Y.v.y=0,Y.w*=Math.exp(-P*6)),Y.v.x*=Math.exp(-P*2.4),Y.v.z*=Math.exp(-P*2.4),Y.v.lengthSq()<.4&&Y.t>2&&(Y.rest=!0)):Math.random()<P*14&&n.puff(Y.p,d.copy(Y.v).multiplyScalar(.6),1,3.6,.5,{kind:1,a:.9})}},draw(P,k){let Y=(R,Z,ce)=>{x.copy(R.p),x.y+=.12,x.x+=.9,x.z-=.65,M.shadow(x,Math.atan2(R.fw.x,R.fw.z),ce,Z,.6)};for(let R of T)for(let Z of R.men){if(!V(Z))continue;let ce=Z.p.distanceToSquared(P);ce>9e6||(Z.k==="post"?k.put("gun",Z.p,Z.aimq,P,Z,ti):Z.k==="panz"?k.put("tiger",Z.p,Z.q,P,Z,ti):p.put(Z.k,Z.p,Z.q,P,Z,ti),ce<17e5&&Y(Z,yt[Z.k].len/2+.3,(Z.k==="panz"?2.4:1.7)*ti))}for(let R of g)R.k==="post"?k.put("gun",R.p,R.q,P,{soot:1},ti):R.k==="panz"?k.put("tiger",R.p,R.q,P,{soot:1},ti):p.put(R.k,R.p,R.q,P,{soot:1},ti)},begin(){p?.begin()},last(){p?.end()},hide(){T=[],g=[],p&&(p.begin(),p.end())}},oe=(P,k)=>{P.y=r.h(P.x,P.z)+1,n.boom(P,ae(0,6,0),k),Ge.boom(d.copy(P).sub(t.p),.6*k),i.dirt(P,6,.7*k),M.hole(P,4*k)},se=(P,k,Y)=>{d.copy(t.p).sub(P.p);let R=d.length();if(y.setFromAxisAngle(qh,Math.atan2(-d.x,-d.z)),P.aimq.slerp(y,Bt(k,3)),P.gun-=k,!Y||R>1300||R<70||P.gun>0)return;P.burst||(P.burst=Math.round(pe(7,13))),P.gun=.085,--P.burst<=0&&(P.burst=0,P.gun=pe(2.5,6));let Z=P.burst%2?1:-1;a.set(Z*.62,2.4+(P.burst%4>1?.4:0),-2.2).multiplyScalar(ti).applyQuaternion(P.aimq).add(P.p),u(a,ae(),640,7,0,"flak")};return Ce}var $t=ae(0,1,0),or=Math.PI/180,Uc=2250,ws=18370,rl=ae(12442,0,13517).normalize(),Gt=rl.clone(),yi=ae(),Ts=new _t,Jh=830,lr=i=>{Gt.copy(i),yi.crossVectors(Gt,$t).normalize(),Ts.setFromAxisAngle($t,Math.atan2(-Gt.x,-Gt.z))};lr(rl);var Kr=[{name:"\u05E7\u05DC",n:6,waves:4,pair:1,aim:3.4,hurt:.55,lives:4,help:5,need:[44,12],slow:66,cars:"LFBTPBBFPTBPBT",rail:15,tough:.75},{name:"\u05E8\u05D2\u05D9\u05DC",n:8,waves:4,pair:2,aim:2.5,hurt:.9,lives:3,help:4,need:[58,16],slow:72,cars:"LFBTPBFPBTBPBFBTP",rail:17,tough:1},{name:"\u05E7\u05E9\u05D4",n:9,waves:5,pair:2,aim:2.1,hurt:1,lives:3,help:2.8,need:[76,21],slow:77,cars:"LFBTPBFPBTPFBBTPFBTB",rail:20,tough:1.25}],Qg=[[0,0,0],[-42,-5,36],[42,6,40],[-96,14,84],[96,-12,78],[-140,9,126],[140,-6,122],[-54,22,118],[54,-20,124]];function $h(i,e,t,n){let s=ae(),r=ae(),o=ae(),l=ae(),u=new _t,h=new _t,d=new ot,c={p:ae(),q:Ts.clone(),v:130,vel:ae(),roll:0,pit:0,yaw:0,thr:.75,pull:1,bank:0},a={mission:1,mode:"menu",kind:"p51",level:1,t:0,hull:100,heat:0,jam:0,rockets:6,lives:3,kills:0,down:0,left:0,togo:ws,foes:[],score:0,shots:0,hits:0,mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,calm:0},x=[],y=[],_=[],m=[],p=[],M=0,T=0,g=0,S=0,b=0,f=ae(),w=[],D,I,X=0,V=0,B=null,H=()=>a.mission>1,$=()=>Kr[a.free?0:a.level],ue=()=>yt[a.kind],C=(v,U)=>w.push([v,U]),F=(v,U)=>U.set(0,0,-1).applyQuaternion(v),ne=()=>{x=[],y=[],a.stopped=!1,m=[],p.length=0,w=[],t.clear(),B=null,a.tips=null,a.slow=0,a.run=0,a.lastKill=-99,a.lever=0,Object.assign(a,{falling:0,rest:4,foes:[],mark:null,lead:null,dark:0,shake:0,hurt:0,flash:0,heat:0,jam:0})},z=(v=1e3)=>{H()?(a.free||lr(ie.dir(s)),f.copy((ie.nearest(c.p)?.f||ie.head).p),c.p.copy(f).addScaledVector(Gt,-760).addScaledVector(yi,-430).addScaledVector($t,175)):c.p.copy(f).addScaledVector(Gt,-v).addScaledVector($t,95),c.q.copy(Ts),H()&&(d.lookAt(c.p,s.copy(f).add(ae(0,30,0)),$t),c.q.setFromRotationMatrix(d)),c.v=150,c.roll=c.pit=c.yaw=0,a.hull=ue().hull,a.rockets=ue().rockets,a.heat=0,a.calm=3,B&&(t.drop(B),B=null)},ge=v=>{let U=v>2&&v<7?"ju":"he",te=Qg[v];return{k:U,big:!0,slot:te,p:ae(),v:ae(),q:Ts.clone(),qi:new _t,hp:{body:120,e0:27,e1:27,w0:62,w1:62},dead:[!1,!1],burn:[0,0],soot:0,flash:0,broken:0,seed:pe(0,9),gun:pe(1,4),trails:[null,null],state:"fly"}},Ce=(v,U)=>({k:v,big:!1,p:ae().copy(c.p).setY(Math.max(c.p.y,i.h(c.p.x,c.p.z)+260)).addScaledVector(Gt,1500+U*120).addScaledVector(yi,(U?1:-1)*190).addScaledVector($t,130),v:Gt.clone().multiplyScalar(-1),sp:150,q:new _t().setFromAxisAngle($t,Math.atan2(Gt.x,Gt.z)),qi:new _t,hp:{body:yt[v].hp,wing:20},dead:[!1],burn:[0],soot:0,flash:0,broken:0,seed:pe(0,9),gun:0,trails:[null],state:"come",st:0,side:U?1:-1,bank:0}),oe=()=>{if(ne(),a.free=a.mission===9,ie.R?.show(H()),a.free)return R();if(H())return se();lr(rl),ie.hide(),S=0,b=6,D=I=!1,V=0,f.copy(Di).addScaledVector(Gt,-ws).setY(Uc),Object.assign(a,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,togo:ws,lives:$().lives,won:!1,planes:1}),a.foes=Array.from({length:$().n},(v,U)=>ge(U)),a.left=a.all=$().n,z(),N(),et.n=0,C(1.2,()=>{Ge.say("start",!0),n.shout("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E4\u05D9\u05DC \u05D0\u05EA \u05DB\u05D5\u05DC\u05DD \u05DC\u05E4\u05E0\u05D9 \u05D4\u05D2\u05E9\u05E8!",3.6)})},se=()=>{S=0,b=24,Object.assign(a,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:$().lives,won:!1,planes:1}),a.foes=[...ie.start()],a.left=a.all=a.foes.length,z(),a.calm=5,N(),et.n=0,C(1.2,()=>{Ge.say("t_start",!0),n.shout("\u05D4\u05E8\u05DB\u05D1\u05EA \u05DC\u05E4\u05E0\u05D9\u05DA. \u05DC\u05D4\u05E9\u05DE\u05D9\u05D3 \u05D0\u05D5\u05EA\u05D4 \u05DC\u05E4\u05E0\u05D9 \u05D4\u05EA\u05D7\u05E0\u05D4!",3.6),Ge.whistle?.(s.copy(ie.head.p).sub(c.p))})},P=ae(),k=0,Y=0,R=()=>{b=14,S=0,Object.assign(a,{mode:"fly",t:0,kills:0,down:0,score:0,shots:0,hits:0,lives:0,won:!1,planes:1,togo:0,left:0,all:0}),ie.start(),lr(ie.dir(s)),a.foes=[...ie.cars],z(),De.start(),k=5,Y=0,N(),et.n=0,C(1.2,()=>{Ge.say("f_start",!0),n.shout("\u05D4\u05DB\u05D5\u05DC \u05E9\u05DC\u05DA. \u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA!",3.6,"#7dffb0"),Ge.whistle?.(s.copy(ie.head.p).sub(c.p))})},Z=v=>v.state!=="gone"&&v.state!=="fall",ce=(v,U)=>{ie.update(v,U),De.update(v,U);let te=ie.cars.some(W=>W.state==="fly"),me=ie.head;(!te||a.togo<=5||me.state==="gone"&&a.t-ie.halt>50&&me.p.distanceTo(c.p)>1500)&&(Y+=v)>(te?.1:14)&&(Y=0,a.foes=a.foes.filter(W=>!ie.cars.includes(W)),a.foes.push(...ie.start(!1)),Ge.whistle?.(s.copy(ie.head.p).sub(c.p)),n.shout("\u05E8\u05DB\u05D1\u05EA \u05D7\u05D3\u05E9\u05D4 \u05D9\u05E6\u05D0\u05D4 \u05DC\u05D3\u05E8\u05DA",1.8,"#ffd45e"));let ze=a.foes.filter(W=>W.big&&!W.car&&Z(W));if(ze.length){if(f.addScaledVector(Gt,62*v),f.distanceTo(c.p)>6500)for(let W of ze)W.state="gone",W.trails.forEach(Ae=>t.drop(Ae));k=22}else if((k-=v)<0&&U){f.copy(c.p).addScaledVector(Gt,1500).addScaledVector(yi,pe(-200,200)).setY(i.h(c.p.x,c.p.z)+520);for(let W of[0,1,2]){let Ae=ge(W);a.foes.push(Ae),Q(Ae,.01)}n.shout("\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05DE\u05E2\u05DC\u05D9\u05DA!",1.6,"#ffd45e")}if(!a.foes.filter(W=>!W.big&&!W.car&&Z(W)).length&&U&&(b-=v)<0){for(let W=0;W<2;W++)a.foes.push(Ce(W?"bf":"fw",W));b=16,n.shout("\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1! \u05D0\u05E4\u05E9\u05E8 \u05DC\u05E8\u05D3\u05D5\u05E3 \u05D0\u05D7\u05E8\u05D9\u05D4\u05DD",1.8,"#ff9a7a")}a.foes=a.foes.filter(W=>W.state!=="gone"||ie.cars.includes(W))},j=()=>{ne(),a.free=!1,ie.R?.show(!1),ie.hide(),De.hide(),lr(rl),f.copy(Di).addScaledVector(Gt,-ws).setY(Uc),a.mode="menu",z(1500)},Te=()=>{let v=["kill1","kill2","kill3"][V++%3];Ge.say(v)},be=(v,U)=>{if(!(v.state==="fall"||v.state==="gone")){if(v.how=U,a.down+=v.big?1:0,a.kills++,a.run=a.t-(a.lastKill??-99)<11?(a.run||1)+1:1,a.lastKill=a.t,a.score+=(v.big?1e3:600)*a.run,Ge.down(),a.left===1&&v.big&&!a.free?a.slow=1.5:v.p.distanceTo(c.p)<320&&U!=="fall"&&(a.slow=Math.max(a.slow||0,.5)),a.free?(n.shout(v.big?"\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC!":"\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.8,"#ffd45e"),v.big?Te():Ge.say("fighter")):v.big?(a.left--,n.shout(a.left?`\u05DE\u05E4\u05E6\u05D9\u05E5 \u05D4\u05D5\u05E4\u05DC! \u05E0\u05E9\u05D0\u05E8\u05D5 ${a.left}`:"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5!",2.2,"#ffd45e"),a.left===1?Ge.say("last",!0):a.left&&(U==="wing"?Ge.say("wing"):Te())):(n.shout("\u05DE\u05D8\u05D5\u05E1 \u05E7\u05E8\u05D1 \u05D4\u05D5\u05E4\u05DC!",1.6,"#ffd45e"),Ge.say("fighter")),a.run>1&&(a.left||a.free)&&C(.75,()=>n.shout(["","","\u05DB\u05E4\u05D5\u05DC!","\u05DE\u05E9\u05D5\u05DC\u05E9!","\u05DE\u05E8\u05D5\u05D1\u05E2!"][a.run]||"\u05D1\u05DC\u05EA\u05D9 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E2\u05E6\u05D9\u05E8\u05D4!",1.3,"#ff8a4a")),n.pulse(.7,120),U==="blow"){t.boom(v.p,v.v2||v.v,v.big?2.1:1.1),Ge.boom(s.copy(v.p).sub(c.p),v.big?1.5:1),ye(v.p,v.big?260:140);for(let te of[1,2])m.push(re(v,te,26));if(v.state="gone",v.big)for(let te of a.foes)te!==v&&te.big&&te.state==="fly"&&te.p.distanceTo(v.p)<34&&Ee(te,"body",16,te.p);v.trails.forEach(te=>t.drop(te));return}if(v.state="fall",v.ft=0,v.big)for(let te=0,me=2+Math.floor(pe(0,3));te<me;te++)C(.7+te*.55+pe(0,.4),()=>{v.state==="fall"&&t.jump(l.set(0,-1.5,1).applyQuaternion(v.q).add(v.p),v.vel)});if(v.spin=ae(pe(-.25,-.12),pe(-.2,.2),pe(.3,.9)*(Math.random()<.5?-1:1)),U==="wing"){let te=v.broken===1?1:2;m.push(re(v,te,9)),v.spin.z=(te===1?1:-1)*pe(2.2,3.4),v.spin.x=-.35,t.boom(o.set((te===1?-1:1)*yt[v.k].span*.45,0,yt[v.k].eng[0][2]+2).applyQuaternion(v.q).add(v.p),v.v2||v.v,.75),Ge.boom(s.copy(v.p).sub(c.p),.9)}v.vel=(v.v2||v.v).clone(),v.trails[0]||(v.trails[0]=t.trail({w0:v.big?1.3:.8,w1:v.big?17:10,life:13,a:.85}))}},re=(v,U,te)=>({k:v.k,p:v.p.clone(),q:v.q.clone(),v:(v.v2||v.v).clone().multiplyScalar(.75).add(ae((U===1?-1:1)*te,pe(4,12),0).applyQuaternion(v.q)),a:ae().randomDirection(),w:pe(2,5),only:U,t:9}),ye=(v,U)=>{let te=Ie(1-v.distanceTo(c.p)/U);a.shake=Math.max(a.shake,te),a.flash=Math.max(a.flash,te*1.4),te>.1&&n.pulse(te,200)},Ee=(v,U,te,me)=>{if(v.car)return(v.ground?De:ie).hurt(v,te,me);if(v.flash=.5,v.state==="fall"){v.extra=(v.extra||0)+te,v.extra>(v.big?22:8)&&v.ft>.5&&(t.boom(v.p,v.vel,v.big?1.8:1),Ge.boom(s.copy(v.p).sub(c.p),1.2),ye(v.p,200),a.score+=200,v.trails.forEach(q=>t.drop(q)),v.state="gone");return}let ze=te/$().need[v.big?0:1];if(v.wound=(v.wound||0)+ze,v.last=U,v.big){let q=U==="e1"||U==="w1"?1:U==="e0"||U==="w0"||Math.random()<.5?0:1;U[0]==="e"&&(v.eng=(v.eng||0)+ze),!v.trails[q]&&v.wound>.22&&!v.trails[1-q]&&(v.trails[q]=t.trail({w0:.7,w1:8,life:7,a:.55,c:[.3,.3,.3]})),!v.burn[0]&&!v.burn[1]&&(v.eng>.22||v.wound>.55)&&(v.dead[q]=!0,v.burn[q]=.01,v.soot=1,a.score+=150,t.boom(o.set(...yt[v.k].eng[q]).applyQuaternion(v.q).add(v.p),v.v2,.42),Ge.boom(s.copy(v.p).sub(c.p),.55),t.drop(v.trails[q]),v.trails[q]=t.trail({w0:1,w1:13,life:10,a:.8}))}else!v.trails[0]&&v.wound>.3&&(v.trails[0]=t.trail({w0:.5,w1:6,life:5,a:.6,c:[.2,.2,.2]}),v.soot=.5);v.wound>=1&&we(v)},we=v=>{let U=v.last||"body";U[0]==="w"||Math.random()<.2?(v.broken=U==="w0"?1:U==="w1"?2:Math.random()<.5?1:2,be(v,"wing")):be(v,U==="body"&&Math.random()<.65?"blow":"fall")},de=(v,U,te,me)=>{s.copy(U).sub(v.p);let ze=yt[v.k].span+4+me;r.copy(te).sub(U);let q=r.length(),W=Ie(-s.dot(r)/(q*q));if(o.copy(s).addScaledVector(r,W).lengthSq()>ze*ze)return null;s.applyQuaternion(v.qi),r.applyQuaternion(v.qi);let Ae=null,fe=2;for(let Ye of yt[v.k].hits){let Qe=0,nt=1;for(let Ct=0;Ct<3;Ct++){let Pt=s.getComponent(Ct)-Ye[Ct],tn=r.getComponent(Ct),un=Ye[Ct+3]+me;if(Math.abs(tn)<1e-6){Math.abs(Pt)>un&&(Qe=9);continue}let Rn=(-un-Pt)/tn,Nt=(un-Pt)/tn;Rn>Nt&&([Rn,Nt]=[Nt,Rn]),Qe=Math.max(Qe,Rn),nt=Math.min(nt,Nt)}Qe<=nt&&Qe<fe&&!(Ye[6]==="w0"&&v.broken===1)&&!(Ye[6]==="w1"&&v.broken===2)&&(fe=Qe,Ae=Ye[6])}return Ae&&[Ae,fe]},Ue=(v,U,te="")=>{a.free||a.calm>0||a.mode!=="fly"||a.falling||a.immune||(a.hull-=v*$().hurt,(a.by??={})[te]=(a.by[te]||0)+v*$().hurt,a.hurt=1,a.from=U,a.shake=Math.max(a.shake,.28),Ge.clang(.6+v*.1),n.pulse(.8,70),Math.random()<.35&&n.hole(),a.hull<ue().hull*.35&&!a.warned?(a.warned=!0,Ge.say("smoke",!0),n.shout("\u05D4\u05DE\u05D8\u05D5\u05E1 \u05E2\u05E9\u05DF! \u05DC\u05D4\u05EA\u05E8\u05D7\u05E7 \u05E8\u05D2\u05E2",2,"#ff9a7a")):a.hull<ue().hull*.8&&!a.told&&(a.told=!0,Ge.say(H()?"t_hurt":"hurt")),a.hull<=0&&We())},We=()=>{a.falling=.01,Ge.say("down",!0),n.shout("\u05E0\u05E4\u05D2\u05E2\u05EA!",2,"#ff8a6a"),t.boom(s.copy(c.p).addScaledVector(F(c.q,r),9).add(ae(0,-2,0)),c.vel,.6),Ge.boom(ae(0,-2,-9),1.2),a.shake=1},Ke=()=>{if(a.falling=0,a.lives--,a.warned=a.told=!1,n.whole(),a.lives<=0){je(!1,"\u05D0\u05D6\u05DC\u05D5 \u05D4\u05DE\u05D8\u05D5\u05E1\u05D9\u05DD"),a.dark=1,z(1800);return}z(850),a.dark=1,a.calm=5,Ge.say("again",!0),n.shout(`\u05DE\u05D8\u05D5\u05E1 \u05D7\u05D3\u05E9. \u05E0\u05E9\u05D0\u05E8\u05D5 ${a.lives}`,2.4)},je=(v,U="")=>{if(a.mode==="end"||a.closing)return;a.closing=!0,a.won=v,a.why=U;let te=()=>{a.closing=!1,a.mode="end",v&&(a.score+=Math.round(a.togo/1e3)*250+a.lives*500);let me="air-best-"+(H()?"t":"")+a.level;a.best=+(localStorage.getItem(me)||0),a.record=a.score>a.best,a.record&&localStorage.setItem(me,a.best=a.score),n.end()};v?(Ge.say(H()?"t_win":"win",!0),C(5,te)):C(U?1.2:7,te)},ft=()=>{a.bombed=!0,Ge.say("lose",!0),n.shout("\u05D4\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8",3,"#ff9a7a");let v=a.left;for(let U=0;U<4+v*3;U++)C(2.2+U*.28+pe(0,.2),()=>{let te=Di.clone().add(ae(pe(-190,190),0,pe(-190,190)));te.y=i.h(te.x,te.z)+6,t.boom(te,ae(),3.4),Ge.boom(s.copy(te).sub(c.p),1.6),U%3===0&&p.push({p:te,t:50,n:0,k:2.4})});je(!1)},Q=(v,U)=>{let te=v.slot,me=a.t*.5+v.seed;r.copy(f).addScaledVector(yi,te[0]+Math.sin(me*.9)*2.5).addScaledVector($t,te[1]+Math.sin(me*1.3)*2).addScaledVector(Gt,-te[2]),v.v2===void 0&&(v.p.copy(r),v.v2=ae(),v.lag=0);let ze=(v.burn[0]>0)+(v.burn[1]>0);if(v.lag+=ze*U*5,r.addScaledVector(Gt,-v.lag).addScaledVector($t,-v.lag*.5),v.v2.copy(r).sub(v.p).divideScalar(Math.max(U,.001)).clampLength(0,130),v.p.copy(r),u.setFromAxisAngle(s.set(0,0,1),Math.sin(me*.7)*.035+(v.burn[0]>0?.13:0)-(v.burn[1]>0?.13:0)),v.q.copy(Ts).multiply(u),v.qi.copy(v.q).invert(),v.trails.forEach((W,Ae)=>{W&&!v.burn[Ae]&&t.lay(W,o.set(...yt[v.k].eng[Ae]).applyQuaternion(v.q).add(v.p))}),v.burn.forEach((W,Ae)=>{if(!W||v.state!=="fly")return;v.burn[Ae]+=U;let fe=yt[v.k].eng[Ae];o.set(...fe).applyQuaternion(v.q).add(v.p),Xe(o,v.v2,2.5,U),Xe(r.copy(o).addScaledVector(v.v2,-.035),v.v2,3.1,U),t.lay(v.trails[Ae],o),v.wound+=U*.06,v.wound>=1&&v.state==="fly"&&(v.last=Ae?"w1":"w0",we(v))}),v.state!=="fly"||a.mode!=="fly"||a.falling)return;let q=v.p.distanceTo(c.p);if(v.gun-=U,v.flash>0&&(v.gun=Math.max(v.gun,2.2),v.burst=0),v.gun<0&&q<430&&(v.burst||a.guns<(a.level>1?2:1)&&a.rest<0)){a.guns++,v.burst=v.burst||Math.round(pe(5,9)),v.gun=.1,--v.burst<=0&&(v.burst=0,v.gun=pe(4,8),a.rest=[2.6,1.7,.9][a.level]);let W=c.p.y>v.p.y,Ae=yt[v.k].guns[W?0:1];o.set(...Ae).applyQuaternion(v.q).add(v.p),Mt(o,v.v2,720,$().aim*1.7,.4)}},Mt=(v,U,te,me,ze,q="gunner")=>{let W=v.distanceTo(c.p),Ae=W/te;r.copy(c.p).addScaledVector(c.vel,Ae).addScaledVector(U,-Ae).sub(v).normalize();let fe=me*or*mt(1,.62,Ie(a.t/200));r.add(l.randomDirection().multiplyScalar(fe*Math.sqrt(Math.random()))).normalize(),x.push({p:v.clone(),o:v.clone(),v:r.clone().multiplyScalar(te).add(U),t:1.15,foe:!0,dmg:ze,by:q}),t.glow(v,2.2,[1,.75,.4],.7,.05)},Xe=(v,U,te,me)=>{Math.random()<me*34&&t.puff(v,s.copy(U).multiplyScalar(.82),te*.9,te*2.6,pe(.22,.4),{kind:1,a:1,drag:.3})},rt=ae(),Fe=ae(),Vt=ae(),st=(v,U)=>{v.st+=U;let te=Fe.copy(c.p).sub(v.p),me=te.length(),ze=F(c.q,Vt),q=rt,W=150,Ae=.95,fe=-te.dot(ze)/Math.max(me,1);if(v.state==="come"){q.copy(te).addScaledVector(c.vel,me/700*.4).addScaledVector($t,me<420?26:0).addScaledVector(yi,me<420?v.side*24:0).normalize(),W=135;let nt=v.v.dot(te)/me;if(v.gun-=U,me<720&&me>110&&nt>.985&&v.gun<0&&a.mode==="fly"&&!a.falling){v.gun=.075;for(let Ct of[-1,1])Mt(r.set(Ct*1.8,0,-3).applyQuaternion(v.q).add(v.p).clone(),s.copy(v.v).multiplyScalar(v.sp),780,$().aim*1.05,1.1,"fighter")}(me<120||fe<0||v.st>16)&&(v.state="over",v.st=0,me<220&&Ge.pass(s.copy(v.p).sub(c.p)))}else if(v.state==="over"){q.copy(c.p).addScaledVector(ze,380).addScaledVector(r.set(1,0,0).applyQuaternion(c.q),v.side*90).addScaledVector($t,25).sub(v.p);let nt=q.length();q.divideScalar(nt),W=c.v+Ie(nt*.2,20,95),Ae=2.3,fe>.86&&me>190&&v.st>1.5&&(v.state="tease",v.st=0),v.st>3&&fe<-.2&&!a.six&&(a.six=1,Ge.say("six"))}else if(v.state==="tease"){let nt=v.st*1.15+v.seed;q.copy(ze).setY(Ie(ze.y,-.35,.35)),q.addScaledVector(r.set(1,0,0).applyQuaternion(c.q).setY(0),Math.sin(nt)*(.34+a.level*.08)).addScaledVector($t,Math.sin(nt*.73)*.26),r.copy(c.p).addScaledVector(ze,175).sub(v.p),q.addScaledVector(r,.0022).normalize(),W=c.v+Ie((175-me)*.3,-28,60),Ae=1.05,v.st>11+v.seed*.5&&(v.state="away",v.st=0)}else q.copy(Gt).lerp(ze,.5).addScaledVector($t,.34).addScaledVector(yi,v.side*.3).normalize(),W=c.v+85,Ae=1.1,(me>1e3||v.st>11)&&(v.state="come",v.st=0);v.p.y-i.h(v.p.x,v.p.z)<(H()?120:350)&&(q.y=Math.max(q.y,.35),q.normalize()),v.sp+=Ie(W-v.sp,-45*U,60*U);let Qe=v.v.angleTo(q);if(Qe>1e-4){r.crossVectors(v.v,q),r.lengthSq()<1e-8&&r.copy($t),r.normalize();let nt=Math.min(Qe,Ae*U);v.v.applyAxisAngle(r,nt).normalize();let Ct=r.dot($t);v.bank=mt(v.bank,Ie(Ct*Math.min(Qe*3,1.3)*1.15,-1.35,1.35),Bt(U,3.4))}v.p.addScaledVector(v.v,v.sp*U),v.v2=(v.v2||ae()).copy(v.v).multiplyScalar(v.sp),d.lookAt(ae(),v.v,$t),u.setFromRotationMatrix(d).multiply(h.setFromAxisAngle(s.set(0,0,1),v.bank)),v.q.slerp(u,Bt(U,9)),v.qi.copy(v.q).invert(),v.trails[0]&&t.lay(v.trails[0],o.set(...yt[v.k].eng[0]).applyQuaternion(v.q).add(v.p))},et={p:ae(),v:ae(0,0,-1),v2:ae(),q:Ts.clone(),sp:130,bank:0,st:0,to:null,gun:0,got:0,n:0,k:"p51"},N=()=>{et.k=a.kind==="p51"?"spit":"p51",et.p.copy(c.p).addScaledVector(Gt,60).addScaledVector(yi,46),et.v.copy(Gt),et.q.copy(Ts),et.sp=c.v,et.to=null,et.st=0},A=v=>{let U=et,te=F(c.q,Vt);if(U.st+=v,U.to&&(U.to.state==="gone"||U.to.state==="fall"||U.st>13)&&(U.to=null,U.st=0),!U.to&&U.st>(U.n?15:9)&&a.mode==="fly"&&!a.closing){let fe=a.foes.filter(Qe=>!(a.free&&Qe.car)&&Qe.state!=="fall"&&Qe.state!=="gone"&&(!Qe.big||a.left>2||a.free)&&Qe!==a.mark),Ye=fe.filter(Qe=>!Qe.big);U.to=Ye[0]||fe[Math.floor(Math.random()*fe.length)]||null,U.st=0,U.n++,U.to&&n.shout(U.to.big?"\u05DE\u05E1\u05E4\u05E8 2 \u05EA\u05D5\u05E7\u05E3 \u05DE\u05E4\u05E6\u05D9\u05E5!":"\u05DE\u05E1\u05E4\u05E8 2 \u05E2\u05DC \u05DE\u05D8\u05D5\u05E1 \u05D4\u05E7\u05E8\u05D1!",1.6,"#a9dcff")}let me,ze=1.15;if(U.to){let fe=U.to,Ye=fe.p.distanceTo(U.p);rt.copy(fe.p).addScaledVector(fe.v2||fe.v,Ye/830).sub(U.p),fe.big&&Ye<120&&rt.addScaledVector($t,70),rt.normalize(),me=Ie((fe.v2||Gt).length()+(Ye-150)*.3,80,190),Ye<520&&Ye>90&&U.v.dot(rt)>.992&&(U.gun-=v)<0&&(U.gun=.07,U.side=-(U.side||1),x.push({p:r.set(U.side*2.2,-.4,-2).applyQuaternion(U.q).add(U.p).clone(),o:ae(),v:rt.clone().add(l.randomDirection().multiplyScalar(.012)).normalize().multiplyScalar(830).add(U.v2),t:1.1,n:U.n,mate:!0}),U.n+=2)}else{Fe.copy(c.p).addScaledVector(c.vel,.9).addScaledVector(te,34).addScaledVector(r.set(1,0,0).applyQuaternion(c.q).setY(0).normalize(),48).addScaledVector($t,5),rt.copy(Fe).sub(U.p);let fe=rt.length(),Ye=rt.dot(te);rt.addScaledVector(te,130).normalize(),me=Ie(c.v+Ye*.35-c.v*.3,60,230),ze=1.6+Ie(fe/300),fe>2600&&N()}U.p.y-i.h(U.p.x,U.p.z)<(H()?95:260)&&(rt.y=Math.max(rt.y,.3),rt.normalize()),s.copy(U.p).sub(c.p);let W=s.length();W<24&&rt.addScaledVector(s.divideScalar(W||1),1.2).normalize(),U.sp+=Ie(me-U.sp,-40*v,45*v);let Ae=U.v.angleTo(rt);Ae>1e-4&&(r.crossVectors(U.v,rt),r.lengthSq()>1e-9&&(r.normalize(),U.v.applyAxisAngle(r,Math.min(Ae,ze*v)).normalize(),U.bank=mt(U.bank,Ie(r.dot($t)*Math.min(Ae*3,1.2),-1.2,1.2),Bt(v,2.6)))),U.p.addScaledVector(U.v,U.sp*v),U.v2.copy(U.v).multiplyScalar(U.sp),d.lookAt(s.set(0,0,0),U.v,$t),u.setFromRotationMatrix(d).multiply(h.setFromAxisAngle(s.set(0,0,1),U.bank)),U.q.slerp(u,Bt(v,7))},ee=(v,U)=>{if(v.ft+=U,v.vel.y-=9.8*U*(v.how==="wing"?1:.72),v.vel.multiplyScalar(Math.exp(-U*.045)),v.p.addScaledVector(v.vel,U),u.setFromAxisAngle(s.set(0,0,1),v.spin.z*U),v.q.multiply(u),d.lookAt(ae(),v.vel,$t),h.setFromRotationMatrix(d),v.how!=="wing")v.q.slerp(h,U*.35);else{r.copy(v.vel).normalize();let q=F(v.q,s);h.setFromUnitVectors(q,r),v.q.premultiply(u.identity().slerp(h,U*.6))}v.qi.copy(v.q).invert(),v.soot=1;let te=v.big?2.1:1.2,me=yt[v.k].eng[v.broken===2&&yt[v.k].eng[1]?1:0];o.set(...me).applyQuaternion(v.q).add(v.p),Xe(o,v.vel,te,U),Xe(o,v.vel,te,U),t.lay(v.trails[0],o),v.trails[1]&&t.lay(v.trails[1],r.set(...yt[v.k].eng[1]||me).applyQuaternion(v.q).add(v.p));let ze=i.h(v.p.x,v.p.z);(v.p.y<ze+3||v.ft>45)&&(v.p.y=ze+4,t.boom(v.p,ae(),v.big?3:1.8),Ge.boom(s.copy(v.p).sub(c.p),1.2),p.push({p:v.p.clone(),t:45,n:0,k:v.big?2:1.2}),v.trails.forEach(q=>t.drop(q)),v.state="gone")},Le=()=>{let v=null,U=9,te=F(c.q,o).clone();a.mark=null;for(let me of a.foes){if(me.state==="fall"||me.state==="gone")continue;let ze=yt[me.k],q=me.big?[[...ze.mid],...(ze.eng||[]).filter((W,Ae)=>!me.dead[Ae])]:[ze.mid];for(let W of q){let Ae=l.set(...W).applyQuaternion(me.q).add(me.p),fe=Ae.distanceTo(c.p);if(fe>1300)continue;let Ye=fe/Jh;r.copy(Ae).addScaledVector(me.v2||me.v,Ye).addScaledVector(c.vel,-Ye).sub(c.p);let Qe=r.clone().normalize(),nt=Qe.angleTo(te),Ct=nt/or+fe*.0012+(W===q[0]&&me.big?.25:0);nt<14*or&&Ct<U+8&&(!v||Ct<v.s)&&(v={f:me,r:fe,an:nt,s:Ct,dir:Qe,at:r.clone(),p:Ae.clone()})}}return v?(a.mark=v.f,a.lead=v):a.lead=null,v},_e=(v,U)=>{let te=Le(),me=a.jam>0;if(a.firing=U.fire&&!me&&!a.falling,a.heat=a.free?0:Ie(a.heat+(a.firing?v/7.5:-v/3.2)),a.heat>=1&&(a.jam=1.6,n.shout("\u05D4\u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \u05D4\u05EA\u05D7\u05DE\u05DE\u05D5",1.2,"#ffb08a")),a.jam-=v,M-=v,a.firing){for(a.flash=Math.max(a.flash,.16+Math.random()*.16),a.shake=Math.max(a.shake,.1);M<0;){M+=1/24,T=(T+1)%4;let ze=ue().guns[[0,3,1,2][T]],q=s.set(...ze).applyQuaternion(c.q).add(c.p).clone(),W=F(c.q,r).clone(),Ae=W;if(te&&te.r<1100){let nt=$().help*or;Ae=te.an<=nt?te.dir.clone():W.clone().lerp(te.dir,nt/te.an*.9).normalize(),te.an>nt*2.6&&(Ae=W)}let fe=te&&Ae!==W?te.r:420,Qe=c.p.clone().addScaledVector(Ae,fe).sub(q).normalize().add(l.randomDirection().multiplyScalar(.0022)).normalize().multiplyScalar(Jh).add(c.vel);x.push({p:q,o:q.clone(),v:Qe,t:1.25,n:a.shots++}),a.kick=1,T%2&&Ge.knock(),t.glow(q.clone().addScaledVector(W,1.2),pe(.4,.85),[1,.6,.22],.8,.035),Se(q,W)}n.pulse(.45,24)}else M=Math.max(M,0);if(Ge.guns(a.firing),g-=v,U.rocket&&g<0&&a.rockets>0&&!a.falling){g=a.free?.24:H()?.3:.55,a.rockets--,a.rocketed=!0;let ze=a.wing=-(a.wing||1),q=s.set(ze*3,-1.3,-1.5).applyQuaternion(c.q).add(c.p).clone();y.push({p:q,v:c.vel.clone().addScaledVector(F(c.q,r),30),t:0,tr:t.trail({w0:.5,w1:5,life:4,a:.6,c:[.7,.7,.68],gap:10}),aim:te&&te.r<1200&&te.an<9*or?te.f:null}),Ge.rocket(),Math.random()<.3&&Ge.say("rockets"),n.pulse(1,160),a.shake=Math.max(a.shake,.3)}a.rockets<ue().rockets&&(a.load=(a.load||0)+v)>(H()?4:14)&&(a.load=0,a.rockets++),a.free&&(a.rockets=ue().rockets)},Se=(v,U)=>{let te=t.L[t.L.length-1];te&&te.v.copy(c.vel)},Re=(v,U)=>{let te=ue(),me=s.set(1,0,0).applyQuaternion(c.q),ze=me.y,q=r.set(0,1,0).applyQuaternion(c.q),W=F(c.q,o),Ae=Math.sqrt(1-Math.min(1,W.y*W.y));c.bank=Math.atan2(-ze,q.y);let fe,Ye=U.y*te.turn,Qe=0;U.free?(fe=U.x*te.roll,Qe=Math.sin(c.bank)*.28*Ae):(fe=Ie((U.x*1.25-c.bank)*3,-te.roll,te.roll)*O(Ae),Qe=Math.sin(c.bank)*.62*te.turn*Ae*Ie(Math.abs(U.x)*1.5+.15),!U.aimed&&Math.abs(U.y)<.06&&Ae>.3&&!(H()&&W.y<0&&(a.lead||a.t<9)&&c.p.y-i.h(c.p.x,c.p.z)>90)&&(Ye=-Math.asin(Ie(W.y,-1,1))*.32)),a.falling&&(fe=Math.sin(a.falling*3)*.5,Ye=-.22,Qe=.05);let nt=c.p.y-i.h(c.p.x,c.p.z);if(a.alt=nt,H()&&!a.falling){let Nt=c.p.y+c.vel.y*1.15-i.h(c.p.x+c.vel.x*1.15,c.p.z+c.vel.z*1.15),Qt=Ie((52-Math.min(Nt,nt))/34);Qt>0&&W.y<.22&&(Ye=Math.max(Ye,Qt*1.5*Ie((.22-W.y)*4))),nt<13&&(c.p.y+=13-nt,W.y<0&&(c.pit=Math.max(c.pit,1)),a.shake=Math.max(a.shake,.4),Ue(v*14,null,"land"))}else if(nt<420&&!a.falling){let Nt=Ie((420-nt)/260),Qt=-W.y;Qt>-.2&&(Ye=Math.max(Ye,Nt*(1.1*Ie(Qt*3+.5)))),nt<45&&(c.p.y+=45-nt,Ue(v*30,null,"land")),(!a.low||a.t-a.low>5)&&nt<300&&(a.low=a.t,n.shout("\u05DC\u05DE\u05E9\u05D5\u05DA \u05DC\u05DE\u05E2\u05DC\u05D4!",1.2,"#ff9a7a"))}a.spin=(a.spin??-9)-v,a.spin>0?(fe=a.spinWay*6.283/.95,Ye*=.3,a.immune=!0):a.immune=!1;let Ct=Bt(v,6.5);c.roll+=(fe-c.roll)*Ct,c.pit+=(Ye-c.pit)*Ct,c.yaw+=((U.yaw||0)*.35-c.yaw)*Ct,u.setFromAxisAngle(s.set(0,0,1),-c.roll*v),c.q.multiply(u),u.setFromAxisAngle(s.set(1,0,0),c.pit*v),c.q.multiply(u),u.setFromAxisAngle(s.set(0,1,0),-c.yaw*v),c.q.multiply(u),u.setFromAxisAngle($t,-Qe*v),c.q.premultiply(u).normalize();let Pt=te.max*.8,tn=a.lead;{let Nt=1e9,Qt=$().slow;for(let Mi of a.foes)Mi.big&&Mi.state==="fly"&&!(a.free&&Mi.car)&&(Nt=Math.min(Nt,Mi.p.distanceTo(c.p)));Nt<1500&&(Pt=Math.min(Pt,Qt+14+Ie((Nt-180)/1300)*75)),tn&&tn.r<900&&tn.an<16*or&&!a.falling&&(Pt=Ie((tn.f.v2||c.vel).length()+(tn.r-(tn.f.big?125:130))*(tn.f.big?.11:.2),56,te.max))}if(a.free)(!tn||tn.f.car)&&(Pt=tn&&tn.r<1e3?Ie(60+(tn.r-220)*.06,60,105):105);else if(H()&&!a.falling){let Nt=Be.nearest(c.p);Nt&&(Pt=s.copy(Nt.f.p).sub(c.p).dot(F(c.q,r))/Nt.r>.3?Ie(82+(Nt.r-250)*.075,82,te.max*.82):112)}let un=a.lever||0;un>0&&(Pt=mt(Pt,te.max*1.08,un)),un<0&&(Pt=mt(Pt,50,-un)),U.thr?a.lever=Ie(un+U.thr*v*1.1,-1,1):Math.abs(un)<.12&&(a.lever=0),a.mode!=="fly"&&(Pt=125),c.thr=mt(c.thr,Ie((Pt-48)/(te.max-48)+(Pt-c.v)*.02),Bt(v,3)),c.v+=Ie((Pt-c.v)*.9,-38,28)*v-9.8*W.y*.55*v,c.v=Ie(c.v,48,te.max*1.3),c.vel.copy(F(c.q,o)).multiplyScalar(c.v),c.p.addScaledVector(c.vel,v);let Rn=Math.hypot(c.pit,Qe)*c.v/9.8+1;c.pull=mt(c.pull,Rn,Bt(v,5))},xe=(v,U,te)=>{for(let me=0;me<U;me++)t.puff(v,ae(pe(-13,13)*te,pe(9,34)*te,pe(-13,13)*te),2*te,pe(8,15)*te,pe(1.4,3),{c:[.17,.125,.085],a:.75,drag:1.4})},ie=Wh({G:a,me:c,fx:t,on:n,W:i,L:$,shake:ye,after:C,shoot:(...v)=>Mt(...v),fires:p,finish:(...v)=>je(...v)}),Be=ie,De=Zh({G:a,me:c,fx:t,on:n,W:i,shake:ye,after:C,dirt:xe,shoot:(...v)=>Mt(...v),fires:p}),O=v=>Ie((v-.15)/.4),he={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1};return j(),{T:ie,Fd:De,L:$,G:a,me:c,start:oe,menu:j,lead:f,H:Gt,SIDE:yi,BRIDGE:Di,get shots(){return x},kill:be,hurt:Ee,ouch:Ue,finish:je,spin(v){return a.mode!=="fly"||a.falling||a.spin>-1.2?!1:(a.spin=.95,a.spinWay=v,!0)},update(v,U){a.t+=v,t.begin();for(let q=w.length-1;q>=0;q--)if((w[q][0]-=v)<=0){let W=w.splice(q,1)[0][1];W()}let te=a.mode==="fly"&&!a.falling;te||(U={...he}),a.mode==="menu"&&(f.addScaledVector(Gt,0),(c.p.distanceTo(Di)<5e3||c.p.z>2e3)&&c.p.copy(f).addScaledVector(Gt,-1500),U.x=Math.sin(a.t*.16)*.12),Re(v,U),a.calm-=v,a.shake=Math.max(0,a.shake-v*2.4),a.bite=Math.max(0,(a.bite||0)-v*7),a.kick=Math.max(0,(a.kick||0)-v*16),a.rough=0;for(let q of a.foes)if(q.state==="fly"||q.state==="tease"){s.copy(q.p).sub(c.p);let W=s.length(),Ae=s.dot(F(c.q,r))/W,fe=q.big?150:90;W<fe&&Ae>.93&&(a.rough=Math.max(a.rough,(1-W/fe)*(q.big?1:.6)))}if(a.hurt=Math.max(0,a.hurt-v*1.6),a.flash=Math.max(0,a.flash-v*7),a.dark=Math.max(0,a.dark-v*.9),a.falling&&(a.falling+=v,a.dark=Ie((a.falling-1.7)/.8),a.falling>2.7&&Ke()),a.free&&a.mode!=="menu")ce(v,te);else if(H()&&a.mode!=="menu")lr(ie.dir(s)),ie.update(v,te),f.copy(ie.head.p);else if(a.mode==="fly"||a.mode==="end"){f.addScaledVector(Gt,$().slow*v),!a.closing&&a.mode==="fly"&&(a.togo=Math.max(0,ws-f.distanceTo(s.copy(Di).addScaledVector(Gt,-ws).setY(Uc))),a.togo<ws/2&&!D&&(D=!0,Ge.say("half",!0),n.shout("\u05D7\u05E6\u05D9 \u05D4\u05D3\u05E8\u05DA \u05DC\u05D2\u05E9\u05E8",1.8)),a.togo<3600&&!I&&(I=!0,Ge.say("near",!0),n.shout("\u05D4\u05DD \u05DB\u05DE\u05E2\u05D8 \u05D1\u05D2\u05E9\u05E8!",2.2,"#ff9a7a")),I&&Math.random()<v*3&&a.togo<3600&&t.flak(s.copy(f).addScaledVector(Gt,pe(60,300)).addScaledVector(yi,pe(-200,200)).addScaledVector($t,pe(-90,60)).clone()),a.left>0&&a.togo<300?ft():a.left<=0&&je(!0));let q=a.foes.filter(W=>!W.big&&W.state!=="gone"&&W.state!=="fall").length;if(a.mode==="fly"&&!a.closing&&!q&&S<$().waves-(H()?1:0)&&(b-=v)<0&&a.left>1){let W=S++%2?"bf":"fw";for(let Ae=0;Ae<$().pair;Ae++)a.foes.push(Ce(W,Ae));b=H()?26:12,Ge.say("bandits",!0),n.shout("\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05DE\u05DC\u05E4\u05E0\u05D9\u05DD!",1.8,"#ff9a7a")}}if(a.mode!=="menu"&&A(v),te&&!a.closing){for(let q of a.foes)if(q.big&&!q.car&&q.state==="fly"){s.copy(c.p).sub(q.p).applyQuaternion(q.qi);let W=Math.abs(s.z),Ae=Math.hypot(Math.max(0,Math.abs(s.x)-9),s.y);q.passT=(q.passT||0)-v,W<7&&Ae<17&&c.v>$().slow+22&&q.passT<0&&(q.passT=12,a.score+=300,a.slow=Math.max(a.slow||0,.45),a.shake=Math.max(a.shake,.35),Ge.pass(r.copy(q.p).sub(c.p)),n.pulse(.8,180),n.shout("\u05DE\u05E2\u05D1\u05E8 \u05E6\u05DE\u05D5\u05D3! +300",1.2,"#7dffb0"))}}a.guns=0,a.rest=(a.rest??0)-v;for(let q of a.foes)q.burst&&a.guns++;for(let q of a.foes)if(q.flash=Math.max(0,q.flash-v*5),q.state!=="gone"&&(q.car||(q.state==="fall"?ee(q,v):q.big?Q(q,v):st(q,v)),te&&q.state!=="gone"&&q.p.distanceToSquared(c.p)<900)){let W=de(q,s.copy(c.p).clone(),r.copy(c.p).addScaledVector(c.vel,v).clone(),1.6);W&&a.calm<0&&(Ue(34/$().hurt,q.p,"ram"),a.mode==="fly"&&(a.calm=1.2),Ee(q,W[0],24,c.p),t.spark(s.copy(c.p).addScaledVector(F(c.q,r),5).clone(),c.vel,8),c.pit+=.5)}a.foes.length>14&&!a.free&&(a.foes=a.foes.filter(q=>q.state!=="gone"||q.big)),a.mode==="fly"?_e(v,U):(a.firing=!1,a.lead=a.mark=null,Ge.guns(!1)),X-=v;for(let q=x.length-1;q>=0;q--){let W=x[q];W.t-=v,W.o.copy(W.p),W.p.addScaledVector(W.v,v);let Ae=W.t<0;if(W.foe){s.copy(W.p).sub(W.o);let fe=s.length(),Ye=Ie(r.copy(c.p).sub(W.o).dot(s)/(fe*fe)),Qe=r.copy(W.o).addScaledVector(s,Ye).distanceTo(c.p);Qe<2.3&&te?(Ue(W.dmg*pe(2.2,4),W.o.clone().addScaledVector(W.v,-1),W.by),t.spark(s.copy(c.p).addScaledVector(F(c.q,r),3).add(ae(pe(-2,2),-.7,0).applyQuaternion(c.q)).clone(),c.vel,3),Ae=!0):Qe<9&&!W.near&&(W.near=!0,Math.random()<.5&&Ge.whizz(r.sub(c.p)))}else for(let fe of a.foes){if(fe.state==="gone")continue;let Ye=de(fe,W.o,W.p,fe.big?1.1:1.9);if(Ye&&W.mate){t.spark(l.copy(W.p).clone(),fe.v2||fe.vel||fe.v,1),(!fe.big||a.left>1||a.free)&&Ee(fe,Ye[0],fe.big?.5:.9,W.p),Ae=!0;break}if(Ye){let Qe=l.copy(W.o).lerp(W.p,Math.min(1,Ye[1])).clone();t.spark(Qe,fe.v2||fe.vel||fe.v,2),a.bite=1,X<0&&(X=.075,Ge.bite(),Ge.hit(s.copy(Qe).sub(c.p))),Math.random()<.16&&t.chunk(Qe,fe.v2||fe.vel||fe.v,1,.5,12),a.hits++,a.score+=5,Ee(fe,Ye[0],1,Qe),Ae=!0;break}}if(Ae){x.splice(q,1);continue}if(H()&&!W.foe&&W.p.y<i.h(W.p.x,W.p.z)){W.p.y=i.h(W.p.x,W.p.z)+.5,W.n%2?t.puff(W.p,ae(pe(-2,2),pe(5,11),pe(-2,2)),.5,pe(2.5,4.5),pe(.5,.9),{c:[.24,.19,.13],a:.6,drag:1.5}):t.glow(W.p,1.6,[1,.7,.35],.7,.05),x.splice(q,1);continue}(W.foe||W.n%2===0)&&t.tracer(W.p,W.v,W.foe?.026:.022,W.foe?[.55,1,.45]:[1,.42,.1],W.foe?1.1:1)}for(let q=y.length-1;q>=0;q--){let W=y[q];W.t+=v;let Ae=W.v.length(),fe=W.aim;fe&&fe.state!=="gone"&&fe.state!=="fall"&&(s.copy(fe.p).addScaledVector(fe.v2||fe.v,fe.p.distanceTo(W.p)/620).sub(W.p).normalize(),W.v.normalize().lerp(s,Bt(v,2.6)).normalize().multiplyScalar(Ae)),W.v.addScaledVector(r.copy(W.v).normalize(),(Ae<560?420:0)*v);let Ye=W.p.clone();W.p.addScaledVector(W.v,v),t.lay(W.tr,W.p),t.puff(W.p,s.copy(W.v).multiplyScalar(.9),.6,1.1,.08,{kind:3,c:[1,.7,.35],a:.9});let Qe=W.t>3.2||W.p.y<i.h(W.p.x,W.p.z);for(let nt of a.foes)if(nt.state!=="gone"&&de(nt,Ye,W.p,nt.car?1.2:5)){Qe=!0;break}if(Qe&&H()&&W.p.y<i.h(W.p.x,W.p.z)+4&&(W.p.y=i.h(W.p.x,W.p.z)+2,ie.R.hole(W.p,7),xe(W.p,11,.8)),Qe){t.boom(W.p,s.copy(W.v).multiplyScalar(.12).clone(),H()?1.9:1.25),Ge.boom(s.copy(W.p).sub(c.p),H()?1.5:1.1),ye(W.p,H()?300:150);for(let nt of a.foes){if(nt.state==="gone"||nt.state==="fall")continue;if(nt.car){let Pt=ie.dist(nt,W.p);nt.ground?Pt<14&&De.hurt(nt,30*(1.15-Pt/14)):Pt<15&&ie.hurt(nt,52*(1.15-Pt/15),W.p);continue}let Ct=nt.p.distanceTo(W.p);if(Ct<26){let Pt=s.copy(W.p).sub(nt.p).applyQuaternion(nt.qi).x;nt.big?(Ee(nt,Pt<0?"e0":"e1",30,W.p),nt.state==="fly"&&Ee(nt,Pt<0?"w0":"w1",26*(1.35-Ct/26),W.p),nt.state==="fly"&&Ee(nt,"body",24,W.p)):Ee(nt,"body",60,W.p)}}t.drop(W.tr),y.splice(q,1)}}for(let q=m.length-1;q>=0;q--){let W=m[q];W.t-=v,W.v.y-=9.8*v,W.v.multiplyScalar(Math.exp(-v*.35)),W.p.addScaledVector(W.v,v),W.q.premultiply(u.setFromAxisAngle(W.a,W.w*v)),Math.random()<v*20&&Xe(W.p,W.v,1.2,.1),W.t<0&&m.splice(q,1)}for(let q=p.length-1;q>=0;q--){let W=p[q];W.t-=v,W.n-=v,W.n<0&&(W.n=.75,t.puff(W.p,ae(6,17,3),16*W.k,75*W.k,15,{a:.6,drag:.03,c:[.05,.048,.046],hot:.6})),W.t<0&&p.splice(q,1)}let me=a.mode==="fly"&&!a.falling&&c.pull>3.1;me&&!a.tips&&(a.tips=[0,1].map(()=>t.trail({w0:.1,w1:1.1,life:1.5,a:.55,c:[.8,.82,.85],gap:6}))),a.tips&&(a.tips.forEach((q,W)=>{me?t.lay(q,s.set((W?1:-1)*5.3,-.8,.3).applyQuaternion(c.q).add(c.p),Ie((c.pull-3.1)*.8)):t.drop(q)}),me||(a.tips=null));let ze=1-a.hull/ue().hull;a.mode==="fly"&&ze>.62&&(B||(B=t.trail({w0:1,w1:8,life:5,a:.5})),t.lay(B,s.set(0,-.5,4).applyQuaternion(c.q).add(c.p)),Math.random()<v*22&&t.puff(s.set(pe(-.4,.4),-.75,-3).applyQuaternion(c.q).add(c.p),r.copy(c.vel).multiplyScalar(.86),.5,1.8,.4,{a:.3*ze,drag:0})),a.mode==="fly"&&(a.hull=Math.min(ue().hull,a.hull+(a.hurt<=0?v*1.1:0)))},mate:et,draw(){a.mode!=="menu"&&e.put(et.k,et.p,et.q,c.p,{}),H()&&a.mode!=="menu"&&(De.begin(),ie.draw(c.p),a.free&&De.draw(c.p,ie.stock),ie.last(),De.last());for(let v of a.foes)v.state!=="gone"&&!v.car&&e.put(v.k,v.p,v.q,c.p,v);for(let v of m)e.put(v.k,v.p,v.q,c.p,{only:v.only,soot:.7})}}}async function Kh(i){let e=Ii("glove"),t=await An("glove.webp"),n=e.attributes.position,s=e.attributes.normal,r=n.count,o=.0082,l=[],u=h=>{let d=new Float32Array(r*3),c=ae(),a=-3.4,x=8.1,y=3.15;for(let _=0;_<r;_++){let m=n.getX(_),p=n.getY(_),M=n.getZ(_),T=Ie((m-3.1)/1.3)*Ie((p+13)/3)*(p<1.4?1:0)*(p>-13?1:0);if(m>3.6+Math.max(0,(p+4)*.12)&&p<1.5&&p>-12.5&&h>0){let S=1.25*h*Ie((m-3.2)/1.6),b=m-3.2,f=M-x+.5,w=Math.cos(S),D=Math.sin(S);m=3.2+b*w-f*D*.4,M=x-.5+b*D+f*w,p=mt(p,p*.55-5.4,h*Ie((m-2.6)/1.4))}else if(p>a){let S=(p-a)*h,b=Math.min(3.3,S/y),f=x+y-M,w=a+Math.sin(b)*f,D=x+y-Math.cos(b)*f;p=h<.02?p:w,M=h<.02?M:D}d[_*3]=m,d[_*3+1]=p-a,d[_*3+2]=M-x-y}return d};for(let h of[!1,!0]){let d=new Dt,c=T=>{if(h)for(let g=0;g<T.length;g+=3)T[g]*=-1;return T},a=c(u(1)),x=c(u(.12));d.setAttribute("position",new Ft(a,3)),d.setAttribute("open",new Ft(x,3)),d.setAttribute("uv",e.attributes.uv);let y=e.index.array.slice();if(h)for(let T=0;T<y.length;T+=3)[y[T],y[T+1]]=[y[T+1],y[T]];d.setIndex(new Ft(y,1));{let T=new Map,g=[],S=new Int32Array(r);for(let I=0;I<r;I++){let X=[n.getX(I),n.getY(I),n.getZ(I)].map(B=>Math.round(B*200)).join(),V=T.get(X);V===void 0&&(T.set(X,V=g.length),g.push(ae())),S[I]=V}let b=ae(),f=ae(),w=ae();for(let I=0;I<y.length;I+=3){b.fromArray(a,y[I]*3),f.fromArray(a,y[I+1]*3).sub(b),w.fromArray(a,y[I+2]*3).sub(b),f.cross(w);for(let X=0;X<3;X++)g[S[y[I+X]]].add(f)}let D=new Float32Array(r*3);for(let I=0;I<r;I++)g[S[I]].clone().normalize().toArray(D,I*3);d.setAttribute("normal",new Ft(D,3))}let _={uH:{value:new ot},uOp:{value:0},uA:{value:t},uM:{value:new ot},u0:{value:ae()},u1:{value:ae()},u2:{value:ae()}},m=new lt(d,At("varying vec3 vN; varying vec2 vU;",`vec3 p=mix(position,open,uOp)*${o}; vec4 w=uH*vec4(p,1.); vP=(uM*w).xyz; vN=mat3(uM)*mat3(uH)*normal; vU=uv;`,"vec3 t=texture2D(uA,vU).rgb; float l=dot(t,vec3(.3,.5,.2)), w=ns(vec3(vU*23.,1.)); t=mix(vec3(.10,.048,.02),vec3(.27,.145,.065),smoothstep(.0,.55,l+w*.16)); c=lit(vP,normalize(vN),t,.52,vec3(.04),.75,.8);",{vdef:"attribute vec3 open; uniform mat4 uH,uM; uniform float uOp;",def:"uniform sampler2D uA;",u:_}));m.frustumCulled=!1,i.add(m);let p=new fs(1,1,1,18,34,!0),M=new lt(p,At("varying vec3 vN,vO;","float t=position.y+.5, a=atan(position.x,position.z); vec3 A=mix(u0,u1,t), B=mix(u1,u2,t); vec3 q=mix(A,B,t), T=normalize(mix(u1-u0,u2-u1,t)), X=normalize(cross(T,vec3(.01,1.,.02))), Y=cross(X,T); float r=mix(.043,.072,smoothstep(0.,.45,t)); r=mix(r,.086,smoothstep(.6,1.,t)); r*=1.+.055*sin(t*52.+sin(a*2.)*1.6)*(1.-t*.4)+.03*sin(t*31.-a*3.); r=mix(.05,r,smoothstep(0.,.045,t)); vec3 d=X*sin(a)+Y*cos(a); vP=(uM*vec4(q+d*r,1.)).xyz; vN=mat3(uM)*normalize(d-T*.16*cos(t*52.+sin(a*2.)*1.6)); vO=vec3(a,t,0.);","float w=ns(vec3(vO.x*3.,vO.y*26.,1.)), g=ns(vec3(vO.x*30.,vO.y*200.,4.)); vec3 ab=mix(vec3(.075,.036,.018),vec3(.20,.105,.048),w*.7+g*.3); if(vO.y<.13) ab=vec3(.05,.03,.018)*(.6+.8*step(.5,fract(vO.x*14.))); c=lit(vP,normalize(vN),ab,.5,vec3(.04),.7,.75);",{vdef:"uniform vec3 u0,u1,u2; uniform mat4 uM;",u:_,side:Ut}));M.frustumCulled=!1,i.add(M),l.push({left:h,hand:m,sleeve:M,u:_})}return l}var kn=(i,e)=>i.font=`${e}px Secular, sans-serif`;function Qh(i){let e=[],t=new ln(2,2);for(let s=0;s<16;s++){let r=new lt(t,new Kt({transparent:!0,depthTest:!1,depthWrite:!1,blending:_n,uniforms:{v:{value:1},k:{value:0},col:{value:new vt},a:{value:1}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform float k,a,v; uniform vec3 col; varying vec2 u; float L(float d,float w){ float e=fwidth(d); return smoothstep(w+e,w-e,abs(d)); }
    void main(){ float r=length(u), x=0.; if(k<.5) x=max(L(r-.72,.055),smoothstep(.13,.09,r)); else if(k<1.5){ vec2 q=abs(u); float b=max(q.x,q.y); x=L(b-.86,.035)*step(.52,min(q.x,q.y)); } else if(k<2.5){ vec2 q=vec2(abs(u.x),u.y); float d=max(dot(q-vec2(0.,.8),normalize(vec2(1.,.62))),-(q.y+.55)-0.); float d2=dot(q-vec2(0.,.05),normalize(vec2(1.,.62))); x=smoothstep(.03,-.03,d)*smoothstep(-.03,.03,d2); } else if(k<3.5) x=smoothstep(.5,.4,abs(u.x)+abs(u.y)); else if(k<4.5) x=L(r-.6,.045); else if(k<5.5){ float an=atan(u.x,u.y)/6.2832+.5; x=max(L(r-.9,.05)*step(an,v),L(r-.9,.05)*.22); } else if(k<6.5){ vec2 q=abs(u); x=L(q.x-q.y,.075)*step(.45,q.x)*step(q.x,.95); } else if(k>7.5){ x=max(L(r-.82,.07),max(L(u.x,.045),L(u.y,.045))*step(.32,r)*step(r,.82)); x=max(x,smoothstep(.15,.10,r)); } else x=smoothstep(.09,.0,abs(r-.86))*smoothstep(.45,.15,abs(atan(u.x,u.y))); float s=x; if(s*a<.01) discard; gl_FragColor=vec4(col,s*a); }`}));r.renderOrder=20,r.frustumCulled=!1,r.visible=!1,i.add(r),e.push(r)}let n=0;return{begin(){n=0},put(s,r,o,l,u,h=1,d=0,c=40,a=1){if(n>=e.length)return;let x=e[n++];x.visible=!0,x.position.copy(r).multiplyScalar(c),x.scale.setScalar(o*c),x.quaternion.copy(u),d&&x.rotateZ(d),x.material.uniforms.k.value=s,x.material.uniforms.col.value.set(l),x.material.uniforms.a.value=h,x.material.uniforms.v.value=a},end(){for(let s=n;s<e.length;s++)e[s].visible=!1}}}var _i=1600,Es=1e3,As=[2.72,1.7];function jh(){let i=sr(As[0],As[1],_i),e=[];i.renderOrder=30;let t="menu",n="#26241c",s="#a8260f",r="rgba(38,36,28,.62)",o=(a,x,y,_,m,p=n,M="center")=>{kn(a,m),a.textAlign=M,a.fillStyle=p,a.fillText(x,y,_)},l=Object.assign(document.createElement("canvas"),{width:_i,height:Es});{let a=l.getContext("2d");a.fillStyle="#3b2c1d",a.beginPath(),a.roundRect(4,4,_i-8,Es-8,34),a.fill(),a.strokeStyle="#1f160d",a.lineWidth=8,a.stroke(),a.save(),a.shadowColor="rgba(0,0,0,.55)",a.shadowBlur=22,a.shadowOffsetY=6;let x=a.createLinearGradient(0,0,_i,Es);x.addColorStop(0,"#e6dabb"),x.addColorStop(.6,"#dccfab"),x.addColorStop(1,"#cdbd93"),a.fillStyle=x,a.fillRect(34,34,_i-68,Es-68),a.restore();for(let _=0;_<5200;_++)a.fillStyle=`rgba(${_%2?"90,70,35":"255,250,230"},${Math.random()*.11})`,a.fillRect(34+Math.random()*(_i-70),34+Math.random()*(Es-70),1+Math.random()*3,1+Math.random()*3);a.strokeStyle="rgba(90,65,30,.13)",a.lineWidth=3;for(let _ of[_i/3,_i*2/3])a.beginPath(),a.moveTo(_,34),a.lineTo(_+3,Es-34),a.stroke();let y=a.createLinearGradient(0,0,0,62);y.addColorStop(0,"#c9c6bb"),y.addColorStop(1,"#6f6c62"),a.fillStyle=y,a.beginPath(),a.roundRect(_i/2-150,0,300,46,12),a.fill()}let u=(a,x,y,_,m,p,M,T)=>{e.push([x,y,_,m,p]),a.fillStyle=T?"rgba(255,252,238,.85)":M?"rgba(255,250,232,.6)":"rgba(255,250,232,.26)",a.fillRect(y,_,m,p),a.strokeStyle=T?n:"rgba(38,36,28,.45)",a.lineWidth=T?6:3,a.strokeRect(y,_,m,p),M&&(a.strokeStyle=s,a.lineWidth=8,a.lineJoin="round",a.beginPath(),a.moveTo(y-7,_-4),a.lineTo(y+m+5,_-7),a.lineTo(y+m+7,_+p+5),a.lineTo(y-5,_+p+7),a.lineTo(y-8,_-12),a.stroke(),p>200&&(a.lineWidth=11,a.lineCap="round",a.beginPath(),a.moveTo(y+22,_+36),a.lineTo(y+38,_+54),a.lineTo(y+70,_+14),a.stroke()))},h=(a,x,y,_,m,p,M,T,g)=>{e.push([x,y,_,m,p]),a.save(),a.shadowColor="rgba(0,0,0,.4)",a.shadowBlur=g?20:8,a.shadowOffsetY=5,a.fillStyle=g?"#c93217":s,a.beginPath(),a.roundRect(y,_,m,p,14),a.fill(),a.restore(),a.strokeStyle="rgba(255,240,205,.6)",a.lineWidth=4,a.beginPath(),a.roundRect(y+9,_+9,m-18,p-18,8),a.stroke(),o(a,M,y+m/2,_+p/2+4,T,"#fff4da")},d=(a,x,y,_)=>{a.save(),a.translate(x,y),a.transform(1,-.05,-.2,1,0,0),a.direction="ltr",a.lineJoin="round",kn(a,_),a.textAlign="right",a.strokeStyle=n,a.lineWidth=_*.17,a.strokeText("Mustang",0,0),a.fillStyle="#f0b429",a.fillText("Mustang",0,0),a.restore(),a.direction="rtl"},c=(a,x,y,_,m,p)=>{a.save(),a.translate(y,_),a.rotate(-.16),a.globalAlpha=.82,kn(a,m);let M=a.measureText(x).width+m*.9;a.strokeStyle=p,a.lineWidth=m*.09,a.strokeRect(-M/2,-m*.78,M,m*1.5),o(a,x,0,m*.05,m,p),a.restore()};return i.paint=(a,x,y)=>i.draw([t=y.mode,a.kind,a.level,x,y.flip,y.how,a.score,a.mission,y.wait,a.mission===9&&a.kills].join(),(_,m,p)=>{e.length=0;let M=a.mission>1,T=a.mission===9;if(_.drawImage(l,0,0),t==="menu"){d(_,m-84,132,104),[["1","\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",896,160],["2","\u05D4\u05E8\u05DB\u05D1\u05EA",750,132],["9","\u05D7\u05D5\u05E4\u05E9\u05D9",604,132]].forEach(([g,S,b,f])=>{u(_,"mission:"+g,b,66,f,78,a.mission===+g,x==="mission:"+g),o(_,S,b+f/2,107,34)}),o(_,"\u05D1\u05E7\u05E8\u05D5\u05D1: \u05D4\u05DE\u05E4\u05E2\u05DC, \u05D4\u05D0\u05E8\u05DE\u05D3\u05D4",830,172,25,r);{let g=M?i.map2:i.map;_.save(),_.translate(330,392),_.rotate(-.028),_.shadowColor="rgba(0,0,0,.45)",_.shadowBlur=16,_.shadowOffsetY=6,_.fillStyle="#f7f2e2",_.fillRect(-258,-300,516,600),_.shadowColor="transparent";let S=484;if(g){_.drawImage(g.c,-S/2,-284,S,S);let b=I=>[I[0]/g.N*S-S/2,I[1]/g.N*S-284],f=(I,X,V)=>{kn(_,34);let B=_.measureText(I).width;_.fillStyle="rgba(247,242,226,.88)",_.fillRect(X-B/2-10,V-24,B+20,46),o(_,I,X,V+2,34,s)},w=b(g.a),D=b(g.b);T?(f("\u05D2\u05F3\u05D9\u05E4\u05D9\u05DD \u05D5\u05D8\u05E0\u05E7\u05D9\u05DD",w[0]+130,w[1]+58),f("\u05E8\u05DB\u05D1\u05EA",D[0]-60,D[1]-40)):M?(f("\u05D4\u05E8\u05DB\u05D1\u05EA",w[0]+30,w[1]+52),f("\u05D4\u05EA\u05D7\u05E0\u05D4",D[0]-6,D[1]-62)):(f("\u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",w[0]+150,w[1]+6),f("\u05D4\u05D2\u05E9\u05E8",D[0]+6,D[1]+62))}o(_,T?"\u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1, 1944":M?"\u05D4\u05DE\u05E1\u05D9\u05DC\u05D4 \u05DC\u05E0\u05D5\u05D9\u05D1\u05D5\u05E8\u05D2, 1944":"\u05D4\u05D3\u05E0\u05D5\u05D1\u05D4, 1944",0,250,36,n),_.restore()}["p51","spit","f6f"].forEach((g,S)=>{let b=yt[g],f=292,w=m-70-(S+1)*f-S*22,D=200,I=a.kind===g;u(_,"kind:"+g,w,D,f,350,I,x==="kind:"+g),i.pics&&_.drawImage(i.pics[g],w+4,D+6,f-8,(f-8)*380/640),o(_,b.name,w+f/2,D+196,38),[["\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA",b.max/190],["\u05D6\u05E8\u05D9\u05D6\u05D5\u05EA",(b.roll/2.25+b.turn/1.12)/2],["\u05D7\u05D5\u05D6\u05E7",b.hull/150]].forEach(([X,V],B)=>{let H=D+240+B*36;o(_,X,w+f-22,H,28,n,"right");for(let $=0;$<5;$++)_.beginPath(),_.arc(w+f-140-$*27,H-1,9,0,7),_.fillStyle=$<Math.round(V*5)?n:"rgba(38,36,28,.18)",_.fill()})}),T?(_.fillStyle="rgba(61,106,44,.13)",_.fillRect(m-70-920,592,920,92),o(_,"\u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA. \u05DC\u05E8\u05D3\u05D5\u05E3, \u05DC\u05D9\u05E8\u05D5\u05EA \u05D5\u05DC\u05D9\u05D4\u05E0\u05D5\u05EA",m-530,640,42,"#2f5520")):Kr.forEach((g,S)=>{let f=m-70-(S+1)*292-S*22,w=592;u(_,"level:"+S,f,w,292,92,a.level===S,x==="level:"+S),o(_,g.name,f+292-24,w+48,46,n,"right"),o(_,M?`${g.cars.length} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA`:`${g.n} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD`,f+24,w+48,32,r,"left")}),h(_,"go",m-70-920,726,920,122,M&&y.wait?T?"\u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1 \u05D1\u05D3\u05E8\u05DA\u2026":"\u05D4\u05E8\u05DB\u05D1\u05EA \u05D1\u05D3\u05E8\u05DA\u2026":"\u05DC\u05D4\u05DE\u05E8\u05D9\u05D0",78,x==="go"),u(_,"flip",90,726,480,122,!1,x==="flip"),o(_,"\u05DC\u05DE\u05E9\u05D5\u05DA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D0\u05DC\u05D9\u05DA:",330,768,32,r),o(_,y.flip?"\u05D4\u05D0\u05E3 \u05D9\u05D5\u05E8\u05D3":"\u05D4\u05D0\u05E3 \u05E2\u05D5\u05DC\u05D4",330,814,40),o(_,y.how,m/2,912,34,n)}else{let g=t==="end";d(_,m-80,120,84),o(_,g?"\u05D3\u05D5\u05D7 \u05DE\u05E9\u05D9\u05DE\u05D4":"\u05D4\u05E4\u05E1\u05E7\u05D4",m/2-40,130,88,n),g?(o(_,M?a.won?"\u05DB\u05DC \u05D4\u05E8\u05DB\u05D1\u05EA \u05D4\u05D5\u05E9\u05DE\u05D3\u05D4":a.why||`${a.left} \u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05EA\u05D7\u05E0\u05D4`:a.won?"\u05DB\u05DC \u05D4\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D5\u05E4\u05DC\u05D5, \u05D4\u05D2\u05E9\u05E8 \u05E0\u05D9\u05E6\u05DC":a.why||`${a.left} \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05D4\u05D2\u05D9\u05E2\u05D5 \u05DC\u05D2\u05E9\u05E8`,m/2-40,214,44,r),[[M?"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA \u05E9\u05D4\u05D5\u05E9\u05DE\u05D3\u05D5":"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",`${a.all-a.left} \u05DE\u05EA\u05D5\u05DA ${a.all}`],["\u05DE\u05D8\u05D5\u05E1\u05D9 \u05E7\u05E8\u05D1 \u05E9\u05D4\u05D5\u05E4\u05DC\u05D5",a.kills-(a.all-a.left)],["\u05E4\u05D2\u05D9\u05E2\u05D5\u05EA",a.shots?Math.round(a.hits/a.shots*100)+"%":"0%"],["\u05E0\u05D9\u05E7\u05D5\u05D3",a.score.toLocaleString("en")],["\u05E9\u05D9\u05D0",a.record?"\u05E9\u05D9\u05D0 \u05D7\u05D3\u05E9!":(a.best||0).toLocaleString("en")]].forEach(([S,b],f)=>{let w=312+f*82;o(_,S,m-190,w,46,n,"right"),o(_,String(b),640,w,50,f===4&&a.record?s:n,"left"),_.strokeStyle="rgba(38,36,28,.3)",_.lineWidth=2,_.beginPath(),_.moveTo(630,w+38),_.lineTo(m-180,w+38),_.stroke()}),c(_,a.won?"\u05D4\u05D5\u05E9\u05DC\u05DE\u05D4":"\u05E0\u05DB\u05E9\u05DC\u05D4",360,470,104,a.won?"#3d6a2c":s)):[...y.help].forEach((S,b)=>{kn(_,44);let f=_.measureText(S).width;o(_,S,m/2,290+b*84,Math.min(44,44*(m-200)/f))}),h(_,g?"go":"on",m/2+20,760,640,130,g?"\u05E2\u05D5\u05D3 \u05E4\u05E2\u05DD":"\u05DC\u05D4\u05DE\u05E9\u05D9\u05DA",68,x===(g?"go":"on")),u(_,"menu",m/2-660,760,640,130,!1,x==="menu"),o(_,"\u05DC\u05D1\u05D7\u05D5\u05E8 \u05DE\u05D8\u05D5\u05E1",m/2-340,828,56)}}),i.at=(a,x)=>{let y=(a/As[0]+.5)*_i,_=(.5-x/As[1])*Es;return e.find(([,m,p,M,T])=>y>m&&y<m+M&&_>p&&_<p+T)?.[0]||""},i.hot=e,i.next=(a,x,y)=>{let _=e.find(g=>g[0]===a);if(!_)return e.find(g=>g[0]==="go"||g[0]==="on")?.[0]||"";let m=_[1]+_[3]/2,p=_[2]+_[4]/2,M=a,T=1e9;for(let g of e){if(g===_)continue;let S=g[1]+g[3]/2-m,b=g[2]+g[4]/2-p,f=S*x+b*y,w=Math.abs(S*y)+Math.abs(b*x);if(f<40)continue;let D=f+w*1.6;D<T&&(T=D,M=g[0])}return M},i}var nd=new Float64Array(1),ed=new Int32Array(nd.buffer);function id(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let b of n)s+=b.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,l=e*.5,u=Math.pow(10,Math.log10(1/e)),h=l*u,d=new Float64Array(r*s),c=0;for(let b of n){let f=b.itemSize;for(let w=0;w<r;w++)for(let D=0;D<f;D++){let I=Math.trunc(b.getComponent(w,D)*u+h)+0;d[w*s+c+D]=I===I?I:.5}c+=f}let a=1;for(;a<r*2;)a<<=1;let x=a-1,y=new Uint32Array(a).fill(4294967295),_=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),p=new Uint32Array(o),M=0;for(let b=0;b<o;b++){let f=t?t.getX(b):b,w=_[f];if(w===4294967295){let D=f*s,I=-2128831035;for(let V=0;V<s;V++)nd[0]=d[D+V],I^=ed[0]^ed[1],I=Math.imul(I,2654435761),I^=I>>>16;I=Math.imul(I,2246822507),I^=I>>>13,I=Math.imul(I,3266489909),I^=I>>>16;let X=I&x;for(;;){let V=y[X];if(V===4294967295){m[M]=f,w=M++,y[X]=f;break}let B=V*s,H=!0;for(let $=0;$<s;$++)if(d[B+$]!==d[D+$]){H=!1;break}if(H){w=_[V];break}X=X+1&x}_[f]=w}p[b]=w}let T=m.subarray(0,M),g=new Map,S=i.clone();for(let b in i.attributes)S.setAttribute(b,td(i.attributes[b],T,g));for(let b in i.morphAttributes)S.morphAttributes[b]=i.morphAttributes[b].map(f=>td(f,T,g));return S.setIndex(M>65535?new us(p.buffer,1):new cs(p,1)),S}function td(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let u=new s.array.constructor(e.length*r);for(let h=0;h<e.length;h++)for(let d=0;d<r;d++)u[h*r+d]=s.array[e[h]*r+d];o=n?new s.constructor(u,r,s.meshPerAttribute):new i.constructor(u,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let l=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return l.name=i.name,n||(l.gpuType=i.gpuType),l}var Fc=i=>282*i+418*i*i*i,jg=i=>{let e=Ie(i/700,-1,1);for(let t=0;t<7;t++)e-=(Fc(e)-i)/(282+1254*e*e);return e},cr=(i,e,t)=>{let n=Ie((t-i)/(e-i));return n*n*(3-2*n)},sd=i=>`{ vec4 q=projectionMatrix*viewMatrix*vec4(vP*${i},1.); gl_Position.z=q.z/q.w*gl_Position.w; }`;async function rd(i,e){let t=Xt||Yt,n=await(await Ji("rail.bin")).arrayBuffer(),s=new DataView(n).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(n,4,s))),o=4+s,l=re=>{let ye=new Int16Array(n,o,re);return o+=re*2,ye},u=re=>{let ye=new Uint8Array(n,o,re);return o+=re,ye},{X0:h,X1:d,PIECES:c}=r,a=Float32Array.from(l(r.line),re=>re/4),x=Float32Array.from(l(r.route*2),re=>re/5),y=l(r.houses*6),_=l(r.trees*2),m=u(r.trees),p=u(r.trees*3),M=(d-h)/c,T=await Promise.all(Array.from({length:c},(re,ye)=>An(`rail_${ye}.webp`,{aniso:t?4:12,size:Yt?[1024,512]:0}))),g=new Ln;g.visible=!1,i.add(g);let S=(re,ye,Ee)=>(re.frustumCulled=!1,re.renderOrder=ye,re.box=Ee,g.add(re),re),b=e.h,f=r.line,w=re=>{let ye=Ie((re-h)/(d-h)*(f-1),0,f-1.001),Ee=Math.floor(ye);return mt(a[Ee],a[Ee+1],ye-Ee)},D=Float32Array.from({length:f},(re,ye)=>b(h+ye/(f-1)*(d-h),a[ye])),I=D.map((re,ye)=>{let Ee=0,we=0;for(let de=-18;de<=18;de++){let Ue=Math.exp(-de*de/120);Ee+=D[Ie(ye+de,0,f-1)]*Ue,we+=Ue}return Ee/we}),X=re=>{let ye=Ie((re-h)/(d-h)*(f-1),0,f-1.001),Ee=Math.floor(ye);return mt(I[Ee],I[Ee+1],ye-Ee)},V=(re,ye)=>{let Ee=b(re,ye);if(re<h||re>d)return Ee;let we=Math.abs(ye-w(re));return we>160?Ee:mt(Ee,X(re),cr(160,14,we)*cr(h,h+200,re)*cr(d,d-200,re))},B=t?34:68,H=t?26:44;T.forEach((re,ye)=>{let Ee=[],we=[],de=[];for(let We=0;We<=H;We++)for(let Ke=0;Ke<=B;Ke++){let je=h+(ye+Ke/B)*M,ft=We/H*2-1,Q=w(je)+Fc(ft);Ee.push(je,V(je,Q),Q),we.push(Ke/B,We/H)}for(let We=0;We<H;We++)for(let Ke=0;Ke<B;Ke++){let je=We*(B+1)+Ke;de.push(je,je+B+1,je+1,je+1,je+B+1,je+B+2)}let Ue=new Dt;Ue.setAttribute("position",new dt(Ee,3)),Ue.setAttribute("uv",new dt(we,2)),Ue.setIndex(de),S(new lt(Ue,At("varying vec2 vU;","vP=position-uO; vU=uv;",e.skin+(t?" c*=1.+(1.-smoothstep(60.,420.,d))*(ns(vec3(w.xz*2.3,5.))-.5)*.6;":"").concat(t?"":" { float q=1.-smoothstep(60.,420.,d); if(q>0.) c*=1.+q*((ns(vec3(w.xz*2.3,5.))-.5)*.5+(ns(vec3(w.xz*.9,2.))-.5)*.3); }")+` al=smoothstep(1.,.88,abs(vU.y*2.-1.))*smoothstep(${h}.,${h+160}.,w.x)*smoothstep(${d}.,${d-160}.,w.x);`,{blend:_n,write:!0,def:"uniform sampler2D uA,uS; uniform float uW;",u:{uA:{value:re},uS:{value:e.shade},uW:{value:0}},vend:sd("1.012")})),-5,[ae(h+(ye+.5)*M,20,w(h+(ye+.5)*M)),1e3])});let $=(r.route-1)*10,ue=(re,ye)=>{let Ee=Ie(re/10,0,r.route-1.001),we=Math.floor(Ee),de=Ee-we;return ye.x=mt(x[we*2],x[we*2+2],de),ye.z=mt(x[we*2+1],x[we*2+3],de),ye.y=X(ye.x)+.72*Rt,ye};{let re=[],ye=[],Ee=[],we=[[-4.6,-.6],[-2.5,.42],[2.5,.42],[4.6,-.6]],de=ae(),Ue=ae();for(let Ke=0;Ke<r.route;Ke++){ue(Ke*10-5,de),ue(Ke*10+5,Ue);let je=Ue.x-de.x,ft=Ue.z-de.z,Q=Math.hypot(je,ft)||1;ue(Ke*10,de);for(let[Mt,Xe]of we)re.push(de.x-ft/Q*Mt*Rt,de.y+(Xe-.72)*Rt,de.z+je/Q*Mt*Rt),ye.push(Mt,Ke*10);if(Ke)for(let Mt=0;Mt<3;Mt++){let Xe=(Ke-1)*4+Mt;Ee.push(Xe,Xe+4,Xe+1,Xe+1,Xe+4,Xe+5)}}let We=new Dt;We.setAttribute("position",new dt(re,3)),We.setAttribute("uv",new dt(ye,2)),We.setIndex(Ee),S(new lt(We,At("varying vec2 vU;","vP=position-uO; vU=uv;","vec3 w=vP+uO; float d=length(vP), n=ns(w*3.1), n2=ns(w*.35); vec3 t=mix(vec3(.13,.115,.10),vec3(.25,.23,.205),n*.6+n2*.4); float fw=fwidth(vU.y), sl=smoothstep(.0,.06+fw,.21-abs(fract(vU.y/.72)-.5)*.72)*step(abs(vU.x),1.62); sl=mix(sl,.5*step(abs(vU.x),1.62),smoothstep(.25,.8,fw)); t=mix(t,vec3(.085,.062,.045)*(.7+.6*n),sl*.85); t=mix(t,vec3(.07,.055,.045),smoothstep(.5,.0,abs(abs(vU.x)-.9))*.45); float fx=fwidth(vU.x), r=smoothstep(.075+fx,.075-fx*.3,abs(abs(vU.x)-.9))*min(1.,.16/(fx+.001)); vec3 v=normalize(vP), rf=reflect(v,vec3(0.,1.,0.)); c=t*(SC*uSun.y*.62+vec3(.36,.47,.66)*.9); c=mix(c,vec3(.16,.15,.15)*SC*.5+sky(rf)*.55+SC*pow(max(dot(rf,uSun),0.),40.)*.8,r); c=air(c,vP);",{side:Ut,vend:sd("1.004")})),-5)}let C=new Map,F=re=>{let ye=new Cr(1,re);return ye.deleteAttribute("normal"),ye.deleteAttribute("uv"),id(ye,.001)},ne=ir?[F(2),F(1),F(0)]:[F(1),F(0)];for(let re=0;re<r.trees;re++){let ye=_[re*2]/5,Ee=_[re*2+1]/5,we=Math.floor((ye-h)/380)*2+(Math.abs(Ee-w(ye))>260?1:0);(C.get(we)||C.set(we,[]).get(we)).push(re)}let z=At("varying vec3 vN,vC,vL; varying float vH;","float id=fract(iT.x*.731+iT.z*.317), dark=dot(iC,vec3(.33)); float cone=step(.66-smoothstep(.34,.2,dark)*.3,id); vec3 p=position; float k=.72+.56*ns(p*2.3+iT.xzy*.7); p*=k; float t=clamp(p.y*.5+.5,0.,1.); vec3 q=mix(vec3(p.x*1.04,p.y*1.12+1.02,p.z*1.04),vec3(p.x*mix(1.0,.16,t),t*3.7,p.z*mix(1.0,.16,t)),cone); vP=vec3(iT.x,iT.y,iT.z)+q*iT.w-uO; vN=normalize(mix(position,vec3(position.x,.45,position.z),cone)); vL=position*2.+id*9.; vH=mix(p.y*.5+.5,t*.8+.2,cone); vec2 su=(iT.xz)/36000.+.5; float sh=texture2D(uS,su).r; vC=pow(iC*(.86+.26*fract(id*7.3)),vec3(2.2))*vec3(1.04,1.,.72)*mix(vec3(.34,.42,.50),vec3(1.95,1.76,1.40),sh);",(t?"float n=smoothstep(.2,.8,ns(vL*3.6)); vec3 N=normalize(normalize(vN)+(n-.5)*.8); float nl=clamp(dot(N,uSun)*.7+.30,0.,1.); c=vC*(.18+1.25*nl)*(.22+.85*clamp(vH,0.,1.))*(.45+.92*n);":"float far=smoothstep(160.,700.,length(vP)); float n=ns(vL*2.4)*.45+ns(vL*6.3)*.35+ns(vL*15.)*.2; n=mix(smoothstep(.22,.78,n),.5,far*.5); vec3 N=normalize(normalize(vN)+(vec3(ns(vL*4.),ns(vL*4.+7.),ns(vL*4.+13.))-.5)*1.3); float nl=clamp(dot(N,uSun)*.7+.30,0.,1.); c=vC*(.16+1.25*nl)*(.22+.85*clamp(vH,0.,1.))*(.38+1.05*n); ")+"c+=vC*pow(max(dot(normalize(vP),uSun),0.),4.)*.5; c=air(c,vP);",{vdef:"attribute vec4 iT; attribute vec3 iC; uniform sampler2D uS; float h2(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); } float ns(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h2(i),h2(i+vec3(1,0,0)),f.x),mix(h2(i+vec3(0,1,0)),h2(i+vec3(1,1,0)),f.x),f.y),mix(mix(h2(i+vec3(0,0,1)),h2(i+vec3(1,0,1)),f.x),mix(h2(i+vec3(0,1,1)),h2(i+vec3(1,1,1)),f.x),f.y),f.z); }",u:{uS:{value:e.shade}}}),ge=[];for(let re of C.values()){let ye=new Float32Array(re.length*4),Ee=new Uint8Array(re.length*3),we=ae();re.forEach((We,Ke)=>{let je=_[We*2]/5,ft=_[We*2+1]/5;ye.set([je,V(je,ft),ft,m[We]/16*(t?1.24:1)],Ke*4),Ee.set(p.subarray(We*3,We*3+3),Ke*3),we.x+=je/re.length,we.z+=ft/re.length});let de=new on(ye,4),Ue=new on(Ee,3,!0);ge.push({c:we.setY(20),n:re.length,m:ne.map(We=>{let Ke=new Gn;return Ke.setAttribute("position",We.attributes.position),Ke.setIndex(We.index),Ke.setAttribute("iT",de),Ke.setAttribute("iC",Ue),S(new lt(Ke,z),-6)})})}{let re=Array.from({length:c},()=>({p:[],n:[],t:[],k:[],ix:[]})),ye=ae(),Ee=ae(),we=ae();for(let de=0;de<r.houses;de++){let[Ue,We,Ke,je,ft,Q]=[y[de*6]/5,y[de*6+1]/5,y[de*6+2]/20,y[de*6+3]/20,y[de*6+4]/1e3,y[de*6+5]],Mt=Ie(Math.floor((Ue-h)/M),0,c-1),Xe=re[Mt],rt=Math.cos(ft),Fe=Math.sin(ft),Vt=V(Ue,We)-.4,st=de*7919%101/101,et=Ke*je,N=Q===1?et>2500?9:6.5:Q===2?9:et<45?2.7:4.3+st*1.7,A=Q===1?0:Q===2?je*.75:Math.min(et<45?1.2:6,je*.42),ee=(De,O,he)=>[Ue+De*rt-he*Fe,Vt+O,We+De*Fe+he*rt],Le=([De,,O])=>[(De-h)/M-Mt,(jg(O-w(De))+1)/2],_e=(De,O,he)=>{let v=Xe.p.length/3;ye.set(...De[0]),Ee.set(...De[1]).sub(ye),we.set(...De[2]).sub(ye),Ee.cross(we).normalize(),De.forEach((U,te)=>{Xe.p.push(...U),Xe.n.push(Ee.x,Ee.y,Ee.z),Xe.t.push(...he?he[te]:Le(U)),Xe.k.push(O)});for(let U=1;U+1<De.length;U++)Xe.ix.push(v,v+U,v+U+1)},Se=Ke/2,Re=je/2,xe=Q===0?1+st*.98:2.05+st*.4,ie=N+.4,Be=.5;if(_e([ee(-Se,0,Re),ee(Se,0,Re),ee(Se,ie,Re),ee(-Se,ie,Re)],xe,[[0,0],[Ke,0],[Ke,ie],[0,ie]]),_e([ee(Se,0,-Re),ee(-Se,0,-Re),ee(-Se,ie,-Re),ee(Se,ie,-Re)],xe,[[0,0],[Ke,0],[Ke,ie],[0,ie]]),A){_e([ee(Se,0,Re),ee(Se,0,-Re),ee(Se,ie,-Re),ee(Se,ie+A,0),ee(Se,ie,Re)],xe,[[0,0],[je,0],[je,ie],[Re,ie+A],[0,ie]]),_e([ee(-Se,0,-Re),ee(-Se,0,Re),ee(-Se,ie,Re),ee(-Se,ie+A,0),ee(-Se,ie,-Re)],xe,[[0,0],[je,0],[je,ie],[Re,ie+A],[0,ie]]);let De=A/Re*Be;_e([ee(-Se-Be,ie-De,Re+Be),ee(Se+Be,ie-De,Re+Be),ee(Se+Be,ie+A,0),ee(-Se-Be,ie+A,0)],0),_e([ee(Se+Be,ie-De,-Re-Be),ee(-Se-Be,ie-De,-Re-Be),ee(-Se-Be,ie+A,0),ee(Se+Be,ie+A,0)],0)}else _e([ee(Se,0,Re),ee(Se,0,-Re),ee(Se,ie,-Re),ee(Se,ie,Re)],xe,[[0,0],[je,0],[je,ie],[0,ie]]),_e([ee(-Se,0,-Re),ee(-Se,0,Re),ee(-Se,ie,Re),ee(-Se,ie,-Re)],xe,[[0,0],[je,0],[je,ie],[0,ie]]),_e([ee(-Se,ie,Re),ee(Se,ie,Re),ee(Se,ie,-Re),ee(-Se,ie,-Re)],0);if(Q===2){let De=Math.min(3.4,Re*.8),O=27,he=-Se+De,v=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let U=0;U<4;U++){let[te,me]=v[U],[ze,q]=v[(U+1)%4];_e([ee(he+te*De,0,me*De),ee(he+ze*De,0,q*De),ee(he+ze*De,O,q*De),ee(he+te*De,O,me*De)],2.1,[[0,0],[De*2,0],[De*2,O],[0,O]]),_e([ee(he+te*De*1.12,O-.3,me*De*1.12),ee(he+ze*De*1.12,O-.3,q*De*1.12),ee(he,O+15,0)],3,[[0,0],[1,0],[.5,1]])}}}re.forEach((de,Ue)=>{if(!de.ix.length)return;let We=new Dt;We.setAttribute("position",new dt(de.p,3)),We.setAttribute("nor",new dt(de.n,3)),We.setAttribute("uv",new dt(de.t,2)),We.setAttribute("k",new dt(de.k,1)),We.setIndex(de.ix),S(new lt(We,At("varying vec2 vU; varying vec3 vN; varying float vK;","vP=position-uO; vU=uv; vN=nor; vK=k;","vec3 w=vP+uO, n=normalize(vN); float nl=max(dot(n,uSun),0.), sh=texture2D(uS,w.xz/36000.+.5).r; if(vK<.5){ c=texture2D(uA,vU).rgb*mix(vec3(.34,.42,.58),vec3(1.95,1.76,1.46),sh)*(.62+.62*nl)*(.86+.28*ns(w*vec3(1.7,5.,1.7))); } else if(vK>2.5){ c=vec3(.10,.115,.12)*(SC*nl*.8*sh+vec3(.36,.47,.66)); } else { float r=fract(vK); vec3 t=mix(vec3(.62,.56,.43),mix(vec3(.66,.63,.58),vec3(.55,.42,.27),step(.75,r)),step(.35,r)); t*=.84+.2*ns(w*.8)-.25*smoothstep(1.4,.2,vU.y); vec2 q=vec2(fract(vU.x/2.7),fract((vU.y-.55)/2.75)); float f=max(fwidth(vU.x),fwidth(vU.y)), e=.02+f*.35; float wi=smoothstep(.17-e,.17+e,.5-abs(q.x-.5)-.17)*smoothstep(-e,e,.24-abs(q.y-.5))*smoothstep(1.6,.4,f); if(vK>2.){ t=mix(vec3(.36,.35,.32),vec3(.55,.50,.40),step(.2,r))*(.8+.25*ns(w*.8))*(1.-.12*smoothstep(.0,.12,abs(fract(vU.x/1.2)-.5)-.40)*smoothstep(1.,.2,f)); wi=0.; } t=mix(t,vec3(.05,.06,.07),wi*.85); c=t*(SC*nl*.62*sh+vec3(.36,.47,.66)*.72+vec3(.05,.06,.035)); } c=air(c,vP);",{side:Ut,vdef:"attribute vec3 nor; attribute float k;",def:"uniform sampler2D uA,uS;",u:{uA:{value:T[Ue]},uS:{value:e.shade}}})),-6,[ae(h+(Ue+.5)*M,10,w(h+(Ue+.5)*M)),1e3])})}{let re=[[.16,8.4,.16,0,4.2],[2.3,.13,.13,0,7.9],[1.8,.13,.13,0,7.2]],ye=[],Ee=[];for(let[Ke,je,ft,,Q]of re){let Mt=new di(Ke*1.3,je,ft*1.3).toNonIndexed();Mt.translate(0,Q,0),ye.push(...Mt.attributes.position.array),Ee.push(...Mt.attributes.normal.array)}let we=new Gn;we.setAttribute("position",new dt(ye,3)),we.setAttribute("nor",new dt(Ee,3));let de=[],Ue=ae(),We=ae();for(let Ke=60;Ke<$-60;Ke+=52){ue(Ke-4,Ue),ue(Ke+4,We);let je=Math.atan2(We.x-Ue.x,We.z-Ue.z);ue(Ke,Ue);let ft=Ue.x-Math.cos(je)*10,Q=Ue.z+Math.sin(je)*10;de.push(ft,V(ft,Q),Q,je)}we.setAttribute("iT",new on(new Float32Array(de),4)),S(new lt(we,At("varying vec3 vN;","float s=sin(iT.w),k=cos(iT.w); mat3 R=mat3(k,0.,-s,0.,1.,0.,s,0.,k); vP=R*position+iT.xyz-uO; vN=R*nor;","c=vec3(.13,.10,.075)*(SC*max(dot(normalize(vN),uSun),0.)*.7+vec3(.36,.47,.66)*.8); c=air(c,vP);",{vdef:"attribute vec3 nor; attribute vec4 iT;"})),-6)}let Ce=110,oe=new Gn,se=new ln(2,2),P=new on(new Float32Array(Ce*4),4),k=new on(new Float32Array(Ce*4),4);oe.setIndex(se.index),oe.setAttribute("position",se.attributes.position),P.setUsage(On),k.setUsage(On),oe.setAttribute("iA",P),oe.setAttribute("iB",k);let Y=S(new lt(oe,At("varying vec2 vU; varying float vK;","vec2 f=vec2(sin(iB.x),cos(iB.x)); vP=iA.xyz-uO+vec3(f.x*position.y*iB.z+f.y*position.x*iB.y,0.,f.y*position.y*iB.z-f.x*position.x*iB.y); vU=position.xy; vK=iB.w; ","if(vK<0.){ vec3 w=vP+uO; float r=length(vU)+(ns(w*.45)-.5)*.5+(ns(w*1.6)-.5)*.2; al=smoothstep(.95,.35,r)*.92; c=mix(vec3(.012),vec3(.09,.066,.045),smoothstep(.30,.62,r)); c=air(c,vP)*al; } else { vec2 q=abs(vU); al=smoothstep(1.,.62,q.x)*smoothstep(1.,.9,q.y)*vK; c=vec3(0.); }",{side:Ut,blend:Sn,vdef:"attribute vec4 iA,iB;",end:"gl_FragColor.rgb*=gl_FragColor.a>0.?1.:0.;"})),-4),R=[],Z=0,ce=re=>{for(let ye of e.lands){let Ee=ye.geometry.attributes.position,we=Ee.array;if(ye.flat0||=we.slice(),!re)we.set(ye.flat0);else for(let de=0;de<we.length;de+=3){let Ue=we[de],We=Math.abs(we[de+2]-w(Ue));Ue>h+200&&Ue<d-200&&We<600&&(we[de+1]-=45*cr(600,470,We)*cr(h+200,h+420,Ue)*cr(d-200,d-420,Ue))}Ee.needsUpdate=!0}},j=ae(),Te=ae();return{G:g,h:V,spot:ue,mid:w,level:X,side:Fc,LEN:$,end:r.end*10,maps:T,SUN:Li,show(re){re!==g.visible&&ce(re),g.visible=re,e.h=re?V:b},get on(){return g.visible},hole(re,ye){R.unshift([re.x,V(re.x,re.z)+.25,re.z,Math.random()*6,ye]),R.length=Math.min(R.length,26)},clean(){R.length=0},begin(){Z=0},shadow(re,ye,Ee,we,de){Z>=Ce||(P.setXYZW(Z,re.x,re.y,re.z,0),k.setXYZW(Z++,ye,Ee,we,de))},update(re,ye){if(!g.visible)return;for(let we of R){if(Z>=Ce)break;P.setXYZW(Z,we[0],we[1],we[2],0),k.setXYZW(Z++,we[3],we[4],we[4],-1)}oe.instanceCount=Z,Y.visible=Z>0,P.needsUpdate=k.needsUpdate=!0,ye.getWorldDirection(Te);let Ee=(we,de)=>{j.copy(we).sub(re);let Ue=j.length();return Ue<de*1.6||j.dot(Te)>Ue*.42-de};for(let we of g.children)we.box&&(we.visible=Ee(we.box[0],we.box[1]));for(let we of ge){let de=j.copy(we.c).sub(re).length(),Ue=de<(t?2700:6e3)&&Ee(we.c,420),We=t?de<400?0:1:de<430?0:de<1300?1:2,Ke=t?Ie(1.02-de/2600,.3,.62)*(.45+.55*e.share):1;we.m.forEach((je,ft)=>{je.visible=Ue&&ft===We,je.geometry.instanceCount=Math.ceil(we.n*Ke)})}}}}var ol=1024,Qr=704,al=(i,e)=>i.font=`${e}px Secular, sans-serif`,ll=100,Oc=700,Bc=i=>Ie((i-ll)/(Oc-ll),-.04,1.04)*300-150,ev=()=>{let i=Object.assign(document.createElement("canvas"),{width:ol,height:1024}),e=i.getContext("2d");e.textAlign="center",e.textBaseline="middle";let t=e.createLinearGradient(0,0,0,Qr);t.addColorStop(0,"#33363a"),t.addColorStop(.5,"#1d1f22"),t.addColorStop(1,"#141517"),e.fillStyle=t,e.beginPath(),e.roundRect(4,4,262,Qr-8,44),e.fill(),e.strokeStyle="#5b5f63",e.lineWidth=7,e.stroke(),e.fillStyle="#050506",e.beginPath(),e.roundRect(120,104,32,496,16),e.fill(),e.strokeStyle="#6d7176",e.lineWidth=4,e.stroke();for(let o=0;o<=10;o++){let l=152+o*40,u=o%5===0;e.strokeStyle=u?"#dfe6c4":"#7d8071",e.lineWidth=u?8:4;for(let h of[-1,1])e.beginPath(),e.moveTo(136+h*34,l),e.lineTo(136+h*(u?72:54),l),e.stroke()}e.fillStyle="#fff",al(e,64),e.fillText("\u05DE\u05D4\u05E8",136,58),e.fillText("\u05DC\u05D0\u05D8",136,650),e.save(),e.translate(660,352);let n=e.createLinearGradient(-300,-300,300,300);n.addColorStop(0,"#8b9094"),n.addColorStop(.45,"#33363a"),n.addColorStop(1,"#16181a"),e.fillStyle=n,e.beginPath(),e.arc(0,0,346,0,7),e.fill();let s=e.createRadialGradient(0,-70,30,0,0,320);s.addColorStop(0,"#1d2023"),s.addColorStop(1,"#08090a"),e.fillStyle=s,e.beginPath(),e.arc(0,0,316,0,7),e.fill(),e.strokeStyle=e.fillStyle="#eef2d8";for(let o=ll;o<=Oc;o+=20){let l=Bc(o)*Math.PI/180,u=o%100===0;e.lineWidth=u?12:5,e.beginPath(),e.moveTo(Math.sin(l)*272,-Math.cos(l)*272),e.lineTo(Math.sin(l)*(u?232:252),-Math.cos(l)*(u?232:252)),e.stroke(),u&&o>ll&&o<Oc&&(al(e,62),e.fillText(o,Math.sin(l)*184,-Math.cos(l)*184+4))}al(e,36),e.fillStyle="#b8bda5",e.fillText("\u05E7\u05DE\u05F4\u05E9",0,262),e.restore(),e.fillStyle="#fff",al(e,150);for(let o=0;o<10;o++)e.fillText(o,50+o*100,790);let r=new hi(i);return r.flipY=!1,r.anisotropy=8,r};function ad(i){let e={t:{value:ev()},n:{value:0},k:{value:0},tr:{value:0},b:{value:-9},d:{value:new le},s:{value:0},lit:{value:0}},t=new lt(new ln(1,Qr/ol),new Kt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 u; void main(){ u=vec2(uv.x*1024.,(1.-uv.y)*704.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D t; uniform float n,k,tr,b,s,lit; uniform vec3 d; varying vec2 u;
    void main(){ float w=fwidth(u.y)*.8+.5; vec4 c=texture2D(t,u/1024.); vec3 up=vec3(.35,1.,.42), dn=vec3(1.,.55,.16), go=tr>0.?up:dn; float g=min(1.,abs(tr)); vec2 p=u-vec2(660.,352.); float r=length(p);
      if(u.x<275.){ float on=u.y<100.?smoothstep(.1,.3,k):u.y>610.?smoothstep(.1,.3,-k):-1.; if(on>=0.) c.rgb=mix(c.rgb,mix(vec3(.72),(u.y<100.?up:dn)*1.15,on),smoothstep(.35,.7,c.r));
        float y=352.-k*200.; vec3 kc=k>.01?up:k<-.01?dn:vec3(.92); float in1=smoothstep(w,-w,abs(u.x-136.)-11.)*step(min(y,352.),u.y)*step(u.y,max(y,352.)); c.rgb=mix(c.rgb,kc,in1);
        vec2 q=abs(u-vec2(136.,y))-vec2(74.,16.); float e=length(max(q,0.))+min(max(q.x,q.y),0.)-20.; c.rgb*=1.-.6*smoothstep(26.,0.,e); float sh=clamp(.5-(u.y-y)/72.,0.,1.); vec3 kn=mix(vec3(.30,.02,.01),vec3(.95,.16,.09),sh)+.35*smoothstep(.72,.9,sh); kn=mix(kn,vec3(1.),.8*smoothstep(3.+w,3.,abs(u.y-y))); c.rgb=mix(c.rgb,kn,smoothstep(w,-w,e)); }
      else if(r<330.){ float a=atan(p.x,-p.y); float arc=smoothstep(w,-w,abs(r-294.)-15.); c.rgb=mix(c.rgb,vec3(.07),arc*step(abs(a),2.62)); c.rgb=mix(c.rgb,mix(vec3(.55,.80,.95),go,g),arc*step(-2.62,a)*step(a,n));
        if(b>-5.){ vec2 x=vec2(sin(b),-cos(b)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))); float z=max(ac-(al-262.)*.62,al-318.); c.rgb=mix(c.rgb,vec3(0.),smoothstep(6.+w,6.,z)); c.rgb=mix(c.rgb,vec3(1.,.79,.2),smoothstep(w,-w,z)); }
        vec2 q=p-vec2(0.,176.); float i=floor(q.x/74.+1.5); if(i>=0.&&i<3.&&abs(q.y)<56.){ float v=i<.5?d.x:i<1.5?d.y:d.z; vec2 f=vec2((q.x/74.+1.5-i)*100.,q.y/.74); c.rgb=mix(c.rgb,mix(vec3(1.),go,g*.8),textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).r*step(.5,textureGrad(t,vec2(v*100.+f.x,790.+f.y)/1024.,dFdx(u)/758.,dFdy(u)/758.).a)); }
        vec2 h=vec2(abs(p.x),(p.y+88.)*sign(tr)); float ch=0.; for(int j=0;j<3;j++){ float jj=float(j), z=abs(h.y+(jj-1.)*34.-h.x*.62+16.)-8.; ch=max(ch,smoothstep(w,-w,z)*step(h.x,52.)*(.35+.65*step(abs(mod(s,3.)-jj-.5),.5))); } c.rgb=mix(c.rgb,go,ch*smoothstep(.15,.5,g));
        vec2 x=vec2(sin(n),-cos(n)); float al=dot(p,x), ac=abs(dot(p,vec2(x.y,-x.x))), nd=max(ac-mix(13.,4.,clamp(al/270.,0.,1.)),max(al-272.,-al-50.)); c.rgb*=1.-.5*smoothstep(16.,0.,nd); c.rgb=mix(c.rgb,vec3(1.,.36,.16),smoothstep(w,-w,nd)); c.rgb=mix(c.rgb,vec3(.13),smoothstep(w,-w,r-30.)); }
      c.rgb*=1.+.25*lit; if(c.a<.02) discard; gl_FragColor=c; }`}));t.renderOrder=4,t.frustumCulled=!1,i.add(t);let n=0,s=0,r=0,o=0,l=0,u=new le,h=(d,c,a)=>(u.set(d/ol-.5,(.5-c/Qr)*Qr/ol,0).applyMatrix4(t.matrixWorld).project(a),[(u.x+1)/2*innerWidth,(1-u.y)/2*innerHeight]);return{mesh:t,u:e,finger(d,c,a){if(!t.visible)return 0;let[x,y]=h(136,20,a),[_,m]=h(136,684,a),p=Math.max(26,(m-y)*.26);return Math.abs(d-(x+_)/2)<p&&c>y-10&&c<m+10?(m-y)*400/664:0},draw(d,{v:c,mark:a,lever:x,moving:y,on:_,half:m,xr:p},M){if(t.visible=_,!_){n=c,s=0;return}let T=c*3.6;s=mt(s,(c-n)/Math.max(d,.004),Bt(d,5)),n=c,e.tr.value=Ie(s/7,-1,1)*(Math.abs(s)>.9?1:0),e.s.value=(e.s.value+d*7)%3,e.n.value=mt(e.n.value,Bc(T)*Math.PI/180,Bt(d,12)),e.b.value=a?Bc(a*3.6)*Math.PI/180:-9,e.k.value=x;let g=Math.round(Ie(T,0,999)/5)*5;e.d.value.set(Math.floor(g/100),Math.floor(g/10)%10,g%10);let S=Math.round(x*10);S!==o&&(o=S,M(S)),l=y?1.2:l-d,r=mt(r,l>0?1:0,Bt(d,9)),e.lit.value=r;let b=(p?.142:.176)*(1+.3*r),f=m*.43-b/2-.004,w=Ie((.25-f)/.06);t.scale.setScalar(b),p?t.position.set(-.215+.017*r,-.062+.016*r,-.43):t.position.set(-Math.min(.274+.016*r,f),-.106+.075*w+.028*r,-.43),t.rotation.set(-.2,.42,0,"YXZ")}}}var mn=i=>document.getElementById(i),Ht=new Jo({antialias:!0,powerPreference:"high-performance"}),Tn=new Qn,Zt=new hn(68,innerWidth/innerHeight,.07,9e4),ii=new Ln,ur=Math.PI/180;Ht.toneMapping=Wn;Ht.lightSky=new URLSearchParams(location.search).has("light");Ht.outputColorSpace=en;Ht.setPixelRatio(Math.min(devicePixelRatio,1.5));Ht.xr.enabled=!0;Ht.xr.setReferenceSpaceType("local-floor");Ht.xr.setFoveation(1);document.body.prepend(Ht.domElement);Tn.add(ii);ii.add(Zt);var kc=()=>{if(Ht.xr.isPresenting)return;let i=innerWidth/innerHeight;Zt.aspect=i,Zt.fov=i>1?68:90,Zt.updateProjectionMatrix(),Ht.setSize(innerWidth,innerHeight)};kc();addEventListener("resize",kc);var cl=[],es=i=>{let e=String(i?.message||i).slice(0,300);if(cl.length>3||cl.includes(e))return;cl.push(e),console.error(i);let t=mn("fault")||mn("page").appendChild(Object.assign(document.createElement("p"),{id:"fault",dir:"ltr"}));t.style.cssText="font:15px/1.4 monospace;color:#ffb0a0",t.textContent=cl.join(" | ")};Ht.debug.onShaderError=(i,e,t,n)=>es("shader: "+(i.getShaderInfoLog(t)||"")+(i.getShaderInfoLog(n)||"")+(i.getProgramInfoLog(e)||""));Ht.domElement.addEventListener("webglcontextlost",()=>es("graphics memory lost"));addEventListener("error",i=>es(i.error||i.message));addEventListener("unhandledrejection",i=>es(i.reason));(async()=>{let i=0,e=()=>{mn("say").textContent=`\u05D8\u05D5\u05E2\u05DF\u2026 ${Math.min(99,Math.round(++i/17*100))}%`};await Promise.all([document.fonts.load("40px Secular","\u05D0"),document.fonts.load("40px Secular","0")]),await Qo(),e();let[t,n,s,r,o]=await Promise.all([Lh(Tn,e,Ht),Dh(Tn,e),Nh(Tn,Ht),Uh(Tn),Kh(Tn)]),l={mode:"menu",flip:localStorage.getItem("air-flip")==="1",how:"",help:[],paused:!1},u=Qh(Tn),h=jh(),d=sr(3.2,.52,1280),c=sr(1,.3,256);Tn.add(h,d,c),d.renderOrder=28,c.renderOrder=21;let a=1,x=0,y="go",_=()=>{},m=ad(s.G),p={id:null,way:0,y:0,from:0},M=(Me,Oe=1.8,qe="#ffffff")=>{d.draw(Me+qe,(Ze,E,G)=>{Ze.shadowColor="rgba(0,0,0,.6)",Ze.shadowBlur=18,kn(Ze,118);let K=Ze.measureText(Me).width;K>E*.94&&kn(Ze,118*E*.94/K),Ze.lineJoin="round",Ze.lineWidth=16,Ze.strokeStyle="rgba(8,12,18,.85)",Ze.strokeText(Me,E/2,G/2),Ze.shadowBlur=0,Ze.fillStyle=qe,Ze.fillText(Me,E/2,G/2)}),x=a=Oe},T=$h(t,n,r,{shout:M,pulse:(Me,Oe)=>_(Me,Oe),hole:()=>s.hole(),whole:()=>s.whole(),end:()=>{l.mode="end",y="go",b=.7,document.exitPointerLock?.()}}),g=T.G,S=T.me,b=0,f=null,w=()=>f||=(l.wait=!0,Promise.all([rd(Tn,t),Nc(Tn)]).then(([Me,Oe])=>{T.T.equip(Me,Oe),l.wait=!1,g.mission===9&&I()}).catch(Me=>{f=null,l.wait=!1,l.lost=!0,es(Me)})),D=null,I=()=>D||=(l.wait=!0,w().then(()=>Promise.all([Ji("roads.json").then(Me=>Me.json()),Nc(Tn,"field.bin",{jeep:"jeep",truck:"truck",half:"half",scout:"scout"},["jeep","truck","half","scout"])])).then(([Me,Oe])=>{T.Fd.equip(Me,Oe,T.T.R),l.wait=!1}).catch(Me=>{D=null,l.wait=!1,es(Me)})),X=Me=>{g.kind=Me,s.dress(Me);for(let Oe in n.own)n.own[Oe].visible=Oe===Me};X(localStorage.getItem("air-kind")in{p51:1,spit:1,f6f:1}?localStorage.getItem("air-kind"):"p51"),g.level=Ie(+(localStorage.getItem("air-level")??0),0,2);let V=Me=>{g.mission=Me,localStorage.setItem("air-mission",Me),Me===2&&w(),Me===9&&I()};V([1,2,9].includes(+localStorage.getItem("air-mission"))?+localStorage.getItem("air-mission"):9);let B=new lt(new ln(2,2),new Kt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{d:{value:0},h:{value:0},g:{value:0}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:"uniform float d,h,g; varying vec2 u; void main(){ float r=length(u); float p=h*smoothstep(.55,1.35,r)*.75, q=g*smoothstep(.45,1.2,r); float a=1.-(1.-d)*(1.-p)*(1.-q); gl_FragColor=vec4(vec3(.5,.02,.0)*p*(1.-d)/max(a,.001),a); }"}));B.renderOrder=40,B.frustumCulled=!1,Tn.add(B);let H=Me=>{if(!Me||b>0)return;Ge.switch(Me!=="menu");let[Oe,qe]=Me.split(":");if(Oe==="kind")X(qe),localStorage.setItem("air-kind",qe);else if(Oe==="mission")V(+qe),Ui(l.dev);else if(Oe==="level")g.level=+qe,localStorage.setItem("air-level",qe);else if(Oe==="flip")l.flip=!l.flip,localStorage.setItem("air-flip",l.flip?1:0);else if(Oe==="go"){if(g.mission===2&&!T.T.ready){w(),b=.3;return}if(g.mission===9&&!T.Fd.ready){I(),b=.3;return}Ui(l.dev),l.mode="fly",l.paused=!1,s.whole(),T.start(),ne.set(0,0,-1).applyQuaternion(S.q),ue(),b=.4}else Oe==="on"?(l.mode="fly",l.paused=!1,Ge.loud(),ue(),b=.3):Oe==="menu"&&(l.mode="menu",l.paused=!1,Ge.loud(),s.whole(),T.menu(),y="go",b=.3)},$=()=>{l.mode==="fly"&&(l.mode="pause",l.paused=!0,y="on",b=.3,Ge.guns(!1),document.exitPointerLock?.())},ue=()=>{F.on&&!Yt&&Ht.domElement.requestPointerLock?.()?.catch?.(()=>{})},C={},F={on:!1,fire:!1,rocket:!1,mx:0,my:0,look:0,x:0,y:0,held:!1},ne=ae(0,0,-1),z=new Lr,ge=ae(),Ce=new In;addEventListener("keydown",Me=>{if(!Me.repeat&&(C[Me.code]=!0,!!F.on&&(Me.code==="KeyP"&&(l.paused?H("on"):$()),Me.code==="KeyQ"&&T.spin(-1)&&Ge.whizz(ae(-3,0,0)),Me.code==="KeyE"&&T.spin(1)&&Ge.whizz(ae(3,0,0)),l.mode!=="fly"))){let Oe={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[Me.code];Oe&&(y=h.next(y,...Oe)),(Me.code==="Enter"||Me.code==="Space")&&H(y)}}),addEventListener("keyup",Me=>{C[Me.code]=!1}),addEventListener("blur",()=>{for(let Me in C)C[Me]=!1;F.fire=F.rocket=!1});let oe=Ht.domElement;oe.addEventListener("contextmenu",Me=>Me.preventDefault());let se=(Me,Oe)=>(z.setFromCamera({x:Me/innerWidth*2-1,y:1-Oe/innerHeight*2},Zt),P(z.ray)),P=Me=>{if(h.updateMatrixWorld(!0),Ce.setFromNormalAndCoplanarPoint(ae(0,0,1).transformDirection(h.matrixWorld),ae().setFromMatrixPosition(h.matrixWorld)),!Me.intersectPlane(Ce,ge))return null;let Oe=h.worldToLocal(ge.clone());return Math.abs(Oe.x)<As[0]/2&&Math.abs(Oe.y)<As[1]/2?h.at(Oe.x,Oe.y):null};oe.addEventListener("mousemove",Me=>{if(!Yt){if(document.pointerLockElement)F.mx+=Me.movementX,F.my+=Me.movementY;else if(l.mode!=="fly"){let Oe=se(Me.clientX,Me.clientY);Oe&&Oe!==y&&Ge.hover(),Oe&&(y=Oe),oe.style.cursor=Oe?"pointer":""}}}),oe.addEventListener("mousedown",Me=>{if(!(Yt||!F.on)){if(l.mode!=="fly"){let Oe=se(Me.clientX,Me.clientY);Oe&&H(Oe);return}if(!document.pointerLockElement)return ue();Me.button===2?F.rocket=!0:F.fire=!0}}),addEventListener("mouseup",Me=>{Me.button===2?F.rocket=!1:F.fire=!1}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&l.mode==="fly"&&F.on&&!Yt&&$()});let k={id:null,x:0,y:0,sx:0,sy:0},Y=mn("pad");oe.addEventListener("touchstart",Me=>{Me.preventDefault();for(let Oe of Me.changedTouches)if(l.mode!=="fly"){let qe=se(Oe.clientX,Oe.clientY);qe&&H(qe)}else p.id===null&&(p.way=m.finger(Oe.clientX,Oe.clientY,Zt))?Object.assign(p,{id:Oe.identifier,y:Oe.clientY,from:g.lever||0}):k.id===null&&Object.assign(k,{id:Oe.identifier,x:Oe.clientX,y:Oe.clientY,sx:0,sy:0})},{passive:!1});for(let Me of["touchend","touchcancel"])oe.addEventListener(Me,Oe=>{for(let qe of Oe.changedTouches)qe.identifier===p.id&&(p.id=null)});oe.addEventListener("touchmove",Me=>{Me.preventDefault();for(let Oe of Me.changedTouches)if(Oe.identifier===p.id){let qe=Ie(p.from+(p.y-Oe.clientY)/(p.way/2),-1,1);g.lever=Math.abs(qe)<.12?0:qe,te("speed")}else if(Oe.identifier===k.id){let qe=Math.min(innerWidth,innerHeight)*.17;k.sx=Ie((Oe.clientX-k.x)/qe,-1,1),k.sy=Ie((Oe.clientY-k.y)/qe,-1,1)}},{passive:!1});for(let Me of["touchend","touchcancel"])oe.addEventListener(Me,Oe=>{for(let qe of Oe.changedTouches)qe.identifier===k.id&&(k.id=null,k.sx=k.sy=0)});for(let[Me,Oe]of[["bfire","fire"],["brock","rocket"]]){mn(Me).addEventListener("touchstart",qe=>{qe.preventDefault(),F[Oe]=!0},{passive:!1});for(let qe of["touchend","touchcancel"])mn(Me).addEventListener(qe,()=>{F[Oe]=!1})}mn("broll").addEventListener("touchstart",Me=>{Me.preventDefault(),T.spin(k.sx<0?-1:1)},{passive:!1}),mn("bstop").addEventListener("touchstart",Me=>{Me.preventDefault(),$()},{passive:!1});let R=Me=>[0,1].map(Oe=>{let qe=Ht.xr[Me](Oe);return qe.addEventListener("connected",Ze=>{qe.userData.side=Ze.data.handedness,qe.userData.src=Ze.data}),qe.addEventListener("disconnected",()=>{qe.userData.side=qe.userData.src=null}),ii.add(qe),qe}),Z=R("getControllerGrip"),ce=R("getController"),j=(Me,Oe=Z)=>Oe.find(qe=>qe.userData.side===Me),Te=Me=>j(Me)?.userData.src?.gamepad;_=(Me,Oe)=>{for(let qe of["left","right"])Te(qe)?.hapticActuators?.[0]?.pulse?.(Ie(Me),Oe)};let be=new lt(new fs(.0025,.0025,1,6).rotateX(Math.PI/2).translate(0,0,-.5),new ds({color:"#ffd98a",transparent:!0,opacity:.75,depthTest:!1})),re=new lt(new Rr(.016,20),new ds({color:"#ffffff",depthTest:!1}));be.renderOrder=31,re.renderOrder=32,be.visible=re.visible=!1,Tn.add(be,re);let ye="right",Ee={},we=null,de={x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1},Ue=new _t,We=new _t,Ke=new _t,je=new _t,ft=new ot,Q=new ot,Mt=new ot,Xe=ae(),rt=ae(),Fe=ae(),Vt=ae(1,1,1),st=new En(0,0,0,"YXZ"),et=ae(0,1,0),N=Me=>Math.abs(Me)<.12?0:(Me-Math.sign(Me)*.12)/.88,A=(Me,Oe)=>{Object.assign(de,{x:0,y:0,yaw:0,thr:0,fire:!1,rocket:!1,aimed:!1});let qe=0;if(Oe){let Ze=Te("left"),E=Te("right"),G=!!E?.buttons[4]?.pressed,K=!!E?.buttons[5]?.pressed,J=!!Ze?.buttons[5]?.pressed||!!Ze?.buttons[4]?.pressed,L=(E?.buttons[0]?.value||0)>.5,ve=(Ze?.buttons[0]?.value||0)>.5,Pe=N(E?.axes[2]||0),Ne=N(E?.axes[3]||0),ke=N(Ze?.axes[2]||0),Ve=N(Ze?.axes[3]||0),Je=j("right");if((E?.buttons[1]?.value||0)>.5&&Je&&l.mode==="fly"?(Ue.copy(Je.quaternion),we||(we=Ue.clone().invert()),We.copy(we).premultiply(Ue),Xe.set(0,1,0).applyQuaternion(We),Qe&&Xe.applyQuaternion(je.setFromAxisAngle(et,-Qe.y)),Pe=Ie(Math.atan2(Xe.x,Xe.y)/.55,-1,1),Ne=Ie(Math.atan2(Xe.z,Xe.y)/.45,-1,1),Math.abs(Pe)<.07&&(Pe=0),Math.abs(Ne)<.07&&(Ne=0)):we=null,l.mode==="fly"){de.x=Pe,qe=Ne,de.yaw=ke,de.thr=-Ve,de.fire=L,de.rocket=ve;let ut=!!E?.buttons[3]?.pressed||G||K;ut&&!Ee.k&&T.spin(Pe<0||K&&!G?-1:1)&&Ge.whizz(ae(2,0,0)),Ee.k=ut,J&&!Ee.y&&$()}else{L&&!Ee.tr&&(ye==="right"?H(y):ye="right"),ve&&!Ee.tl&&(ye==="left"?H(y):ye="left");let ut=Math.abs(Pe)>Math.abs(ke)?Pe:ke,tt=Math.abs(Ne)>Math.abs(Ve)?Ne:Ve,at=Math.max(Math.abs(ut),Math.abs(tt))>.6;at&&!Ee.big&&(y=Math.abs(ut)>Math.abs(tt)?h.next(y,Math.sign(ut),0):h.next(y,0,Math.sign(tt)),Ee.stick=3),Ee.big=at,J&&!Ee.y&&l.mode==="pause"&&H("on")}Object.assign(Ee,{tr:L,tl:ve,y:J}),Ee.stick=(Ee.stick||0)-Me}else if(F.on){de.thr=(C.KeyW?1:0)-(C.KeyS?1:0),de.yaw=(C.KeyD?1:0)-(C.KeyA?1:0),de.fire=F.fire||!!C.Space,de.rocket=F.rocket||!!C.KeyX;let Ze=(C.ArrowRight?1:0)-(C.ArrowLeft?1:0),E=(C.ArrowDown?1:0)-(C.ArrowUp?1:0);if(Yt)de.x=Math.sign(k.sx)*Math.abs(k.sx)**1.4,qe=Math.sign(k.sy)*Math.abs(k.sy)**1.4;else if(Ze||E)F.kx=mt(F.kx||0,Ze,Bt(Me,7)),F.ky=mt(F.ky||0,E,Bt(Me,7)),de.x=F.kx,qe=F.ky,ne.set(0,0,-1).applyQuaternion(S.q);else{F.kx=F.ky=0;let G=Xe.set(1,0,0).applyQuaternion(Zt.getWorldQuaternion(Ue)),K=rt.set(0,1,0).applyQuaternion(Ue),J=.0021*(l.flip?-1:1);ne.addScaledVector(G,F.mx*.0021).addScaledVector(K,-F.my*J).normalize(),Fe.copy(ne).applyQuaternion(Ke.copy(S.q).invert()),Math.acos(Ie(-Fe.z,-1,1))>.62&&(Fe.set(Fe.x,Fe.y,0).normalize().multiplyScalar(Math.sin(.62)),Fe.z=-Math.cos(.62),ne.copy(Fe).applyQuaternion(S.q));let ve=Math.atan2(Fe.x,-Fe.z),Pe=Math.atan2(Fe.y,-Fe.z),Ne=Math.abs(ve)<.02?0:ve;de.x=Ie(Ne*3.4,-1,1),de.y=Ie(Pe*4.2,-.8,1),de.yaw=Ie(ve*5,-1,1),de.aimed=!0}}F.mx=F.my=0,de.aimed||(de.y=Ie(qe*(l.flip?-1:1),-1,1)),(b>0||l.mode!=="fly")&&(de.fire=de.rocket=!1)},ee={right:new ot().makeBasis(ae(0,1,0),ae(0,0,-1),ae(-1,0,0)),left:new ot().makeBasis(ae(0,-1,0),ae(0,0,-1),ae(1,0,0)),flat:new ot().makeBasis(ae(-1,0,0),ae(0,0,-1),ae(0,-1,0))},Le=[0,0],_e=ae(),Se=ae(),Re=(Me,Oe)=>{o.forEach((qe,Ze)=>{let E=qe.left?"left":"right",G=j(E),K=qe.left?s.lever:s.stick.a.visible?s.stick.a:s.stick.b;K.updateMatrix(),Q.copy(K.matrix).multiply(Mt.makeTranslation(...qe.left?xe.left:xe.right)).multiply(Mt.makeRotationFromEuler(qe.left?xe.le:xe.re)).multiply(qe.left?ee.flat:ee.right),Q.decompose(_e,Ue,Fe);let J=0;Oe&&G?.visible&&G.position.lengthSq()>.001&&(G.updateMatrixWorld(!0),Mt.copy(ft).invert().multiply(G.matrixWorld).multiply(ee[E]).decompose(Se,We,Fe),J=_e.distanceTo(Se)>.4||l.mode!=="fly"?1:0),Le[Ze]=mt(Le[Ze],J,Bt(Me,9)),Le[Ze]>.01&&(_e.lerp(Se,Le[Ze]),Ue.slerp(We,Le[Ze]));let L=qe.u;L.uM.value=ft,L.uH.value.compose(_e,Ue,Vt),L.uOp.value=Le[Ze]*.6,L.u0.value.set(0,-.116,-.025).applyMatrix4(L.uH.value);let ve=qe.left?-1:1;L.u2.value.set(ve*.2,-.27,.1),L.u1.value.copy(L.u2.value).add(L.u0.value).multiplyScalar(.5).add(Xe.set(ve*.13,-.12,.05))})},xe={right:ae(0,.425,.031),left:ae(.022,.15,0),re:new En(-.12,.25,0),le:new En(.25,0,0)},ie=Me=>{let Oe=s.u.uN.value,qe=S.v*3.6,Ze=Math.max(0,S.p.y-0),E=Xe.set(0,0,-1).applyQuaternion(S.q),G=S.vel.y,K=Math.atan2(E.x,-E.z),J=g.falling?1:0,L=Bt(Me,6),ve=(ke,Ve)=>{Oe[ke].x+=(Ve*ur-Oe[ke].x)*L};ve(0,-150+300*Ie(qe/800)),Oe[1].x=Ze%1e3/1e3*6.2832,Oe[1].y=Ze/1e4*6.2832,ve(3,Ie(G/40,-1,1)*170),ve(4,Ie(S.bank,-1,1)*26),Oe[4].y=mt(Oe[4].y,Ie(-S.yaw*.5,-.3,.3),L),Oe[5].x=K,ve(6,-135+270*(.25+.62*S.thr)*(J?.1:1)),ve(7,-135+270*(.42+.26*S.thr));let Pe=1-g.hull/yt[g.kind].hull;ve(8,-135+270*(.66+Pe*.3)),ve(9,-135+270*(.68-Pe*.5)),ve(10,-135+270*(.86-g.t*4e-4));let Ne=new Date;Oe[11].x=Ne.getMinutes()/60*6.2832,Oe[11].y=(Ne.getHours()%12/12+Ne.getMinutes()/720)*6.2832,s.u.uAtt.value.set(Math.asin(Ie(E.y,-1,1)),S.bank),s.u.uWarn.value.set(Pe>.62&&g.t%.6<.3?1:.04,g.rockets>0?1:.04)},Be=()=>{let Me=yt[g.kind];if(g.mode==="menu"){s.words.forEach(L=>{L.visible=!1});return}s.words.forEach(L=>{L.visible=!0});let Oe=(L,ve,Pe)=>{let Ne=L.createLinearGradient(0,0,0,Pe);Ne.addColorStop(0,"#26282a"),Ne.addColorStop(1,"#121314"),L.fillStyle=Ne,L.beginPath(),L.roundRect(2,2,ve-4,Pe-4,22),L.fill(),L.strokeStyle="#5e6058",L.lineWidth=5,L.stroke();for(let[ke,Ve]of[[20,20],[ve-20,20],[20,Pe-20],[ve-20,Pe-20]])L.fillStyle="#8b887d",L.beginPath(),L.arc(ke,Ve,8,0,7),L.fill(),L.strokeStyle="#222",L.lineWidth=3,L.beginPath(),L.moveTo(ke-5,Ve-4),L.lineTo(ke+5,Ve+4),L.stroke()},qe="#e9e2c8",Ze=(L,ve,Pe,Ne,ke,Ve=74,Je=124)=>{let ut=[...Ne],tt=ut.reduce((Et,wt)=>Et+(wt==="."?24:Ve+6),0),at=ve-tt/2;for(let Et of ut){if(Et==="."){L.fillStyle=qe,L.beginPath(),L.arc(at+11,Pe+Je/2-12,7,0,7),L.fill(),at+=24;continue}let wt=L.createLinearGradient(0,Pe-Je/2,0,Pe+Je/2);wt.addColorStop(0,"#77715c"),wt.addColorStop(.3,"#f3ecd2"),wt.addColorStop(.7,"#e6dcbb"),wt.addColorStop(1,"#6a6450"),L.fillStyle=wt,L.fillRect(at,Pe-Je/2,Ve,Je),L.fillStyle=ke,kn(L,Je*.86),L.textAlign="center",L.fillText(Et,at+Ve/2,Pe+5),at+=Ve+6}},E=(g.togo/1e3).toFixed(1),G=g.togo<5e3;s.words[0].draw([E,g.left,G,g.mission,g.free&&g.kills,g.free&&g.score].join(),(L,ve,Pe)=>{if(Oe(L,ve,Pe),L.fillStyle=qe,kn(L,44),g.free){L.fillText("\u05DE\u05D8\u05E8\u05D5\u05EA",ve*.78,Pe*.21),L.fillText("\u05E0\u05D9\u05E7\u05D5\u05D3",ve*.32,Pe*.21),Ze(L,ve*.78,Pe*.6,String(g.kills),"#1b1a16");let ke=String(Math.round(g.score)),Ve=ke.length>4?4.2/ke.length:1;Ze(L,ve*.32,Pe*.6,ke,"#1b1a16",74*Ve,124*Math.max(.6,Ve));return}let Ne=g.mission===2;L.fillText(Ne?"\u05E7\u05E8\u05D5\u05E0\u05D5\u05EA":"\u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD",ve*.78,Pe*.21),L.fillText(Ne?"\u05E7\u05F4\u05DE \u05DC\u05EA\u05D7\u05E0\u05D4":"\u05E7\u05F4\u05DE \u05DC\u05D2\u05E9\u05E8",ve*.32,Pe*.21),Ze(L,ve*.78,Pe*.6,String(g.left),"#1b1a16"),Ze(L,ve*.32,Pe*.6,E.padStart(4,"0"),G?"#b3220f":"#1b1a16")});let K=Math.round(Ie(g.hull/Me.hull)*24),J=Math.round(g.heat*24);s.words[1].draw([K,J,g.rockets,g.lives,g.jam>0].join(),(L,ve,Pe)=>{Oe(L,ve,Pe);let Ne=(ke,Ve,Je,ut)=>{L.fillStyle=qe,kn(L,42),L.textAlign="right",L.fillText(ke,ve-38,Ve);let tt=40,at=ve-210;L.fillStyle="#060707",L.fillRect(tt,Ve-19,at,36);for(let Et=0;Et<24;Et++)L.fillStyle=Et<Je?ut:"rgba(233,226,200,.10)",L.fillRect(tt+at-(Et+1)*at/24+2,Ve-15,at/24-4,28)};Ne("\u05DE\u05D8\u05D5\u05E1",Pe*.21,K,K>14?"#b9cf8a":K>7?"#f0b83f":"#f0573a"),Ne("\u05D7\u05D5\u05DD",Pe*.43,J,g.jam>0?"#ff4a2a":"#e9964a"),L.fillStyle=qe,kn(L,42),L.textAlign="right",L.fillText("\u05E8\u05E7\u05D8\u05D5\u05EA",ve-38,Pe*.72);for(let ke=0;ke<Me.rockets;ke++){let Ve=ve-208-ke*34,Je=Pe*.71;L.fillStyle=ke<g.rockets?"#f0b83f":"rgba(233,226,200,.16)",L.beginPath(),L.moveTo(Ve,Je-34),L.quadraticCurveTo(Ve+11,Je-20,Ve+10,Je-6),L.lineTo(Ve+10,Je+18),L.lineTo(Ve+15,Je+32),L.lineTo(Ve-15,Je+32),L.lineTo(Ve-10,Je+18),L.lineTo(Ve-10,Je-6),L.quadraticCurveTo(Ve-11,Je-20,Ve,Je-34),L.fill()}for(let ke=0;ke<Math.max(0,g.lives);ke++){let Ve=52+ke*38,Je=Pe*.71;L.fillStyle=qe,L.fillRect(Ve-15,Je-7,30,9),L.fillRect(Ve-3,Je-22,6,42),L.fillRect(Ve-8,Je+13,16,6)}L.textAlign="center"})},De=ae(),O=ae(),he=ae(),v=()=>{if(u.begin(),c.visible=!1,l.mode!=="fly"||g.falling)return u.end();Ue.copy(Zt.getWorldQuaternion(We)),he.set(0,0,-1).applyQuaternion(S.q),De.set(1,0,0).applyQuaternion(S.q),O.set(0,1,0).applyQuaternion(S.q);let Me=null,Oe=1e9,qe=[];for(let K of g.foes){if(K.state==="fall"||K.state==="gone")continue;Xe.copy(K.p).sub(S.p),K.car&&(Xe.y+=K.ground?1.2:2.5);let J=Xe.length(),L=Xe.dot(he)/J;if(K.ground)L>.5&&J<1700&&g.mark!==K&&J>140&&qe.push([J,Xe.clone().addScaledVector(O,5+J*.012).normalize()]),g.mark===K&&J>120&&u.put(1,Xe.clone().divideScalar(J),Ie(5/J,.012,.1),"#ffc94d",Ue,.95),J*(L>.7?1:2.2)<Oe&&(Oe=J*(L>.7?1:2.2),Me={f:K,d:J,fr:L,dir:Xe.clone().divideScalar(J)});else if(K.car)L>.2&&(g.mark===K?J>190:K.k==="flak"?J>150&&J<1700:K.k==="loco"&&J>330)&&u.put(1,Xe.clone().divideScalar(J),Ie(9/J,.009,.1),K.k==="flak"?"#ff6a4a":"#ffc94d",Ue,g.mark===K?.95:.6),J<Oe&&(Oe=J,Me={f:K,d:J,fr:L,dir:Xe.clone().divideScalar(J)});else if(K.big||J<2500){let ve=Ie(yt[K.k].span*1.25/J,.01,.3);L>.2&&(J>330||g.mark===K&&J>190)&&u.put(1,Xe.clone().divideScalar(J),ve,K.big?"#ffc94d":"#ff6a4a",Ue,g.mark===K?.95:.55);let Pe=J*(K.big?1:.45)*(L>.75?1:1.5);Pe<Oe&&(Oe=Pe,Me={f:K,d:J,fr:L,dir:Xe.clone().divideScalar(J)})}}if(g.free)for(let[K,J]of qe.sort((L,ve)=>L[0]-ve[0]).slice(0,7))u.put(3,J,.0075,"#ffd45e",Ue,Ie(1.25-K/1900,.3,.95));let Ze=g.lead;if(Ze&&Ze.r<1150&&u.put(0,Ze.dir,.016,Ze.an<T.L().help*ur&&Ze.r<(Ze.f.big?1e3:480)?"#ff4a2a":"#ffffff",Ue,1),Ze&&Ze.r<1150){let K=1-(Ze.f.wound||0);u.put(5,Ze.dir,.025,K>.6?"#ffffff":K>.3?"#ffc94d":"#ff5a3a",Ue,.9,0,40,Ie(K)),g.bite>.05&&u.put(6,Ze.dir,.021+(1-g.bite)*.008,"#ffffff",Ue,g.bite)}if(g.hurt>.05&&g.from){rt.copy(g.from).sub(S.p);let K=rt.dot(De),J=rt.dot(O);u.put(7,he,.23,"#ff3a22",S.q,g.hurt*.9,Math.atan2(-K,J))}if(Me)if(Me.fr<.86){let K=Me.dir.dot(De),J=Me.dir.dot(O),L=Math.hypot(K,J)||1;g.mark||u.put(2,Xe.copy(he).addScaledVector(De,K/L*.21).addScaledVector(O,J/L*.21).normalize(),.036,Me.f.big?"#ffc94d":"#ff6a4a",S.q,.95,Math.atan2(-K,J))}else{let K=g.mark?{dir:Xe.copy(g.mark.p).sub(S.p).normalize().clone(),d:g.mark.p.distanceTo(S.p)}:Me;if(K.d>180){let J=K.d>950?(K.d/1e3).toFixed(1)+" \u05E7\u05F4\u05DE":Math.round(K.d/10)*10+" \u05DE\u05F3";c.draw(J,(ve,Pe,Ne)=>{kn(ve,52),ve.lineWidth=9,ve.strokeStyle="rgba(8,12,18,.7)",ve.strokeText(J,Pe/2,Ne/2),ve.fillStyle="#fff",ve.fillText(J,Pe/2,Ne/2)}),c.visible=!0;let L=Ie(yt[Me.f.k].span*1.25/K.d,.01,.3);c.position.copy(K.dir).multiplyScalar(40).addScaledVector(rt.set(0,1,0).applyQuaternion(Ue),-(L+.014)*40),c.quaternion.copy(Ue),c.scale.setScalar(3.4)}}{Xe.copy(T.mate.p).sub(S.p);let K=Xe.length();K>60&&K<1500&&Xe.dot(he)/K>.3&&u.put(3,Xe.divideScalar(K).clone().addScaledVector(O,.02),.007,"#8fd0ff",Ue,.75)}if(de.aimed&&!Ht.xr.isPresenting&&u.put(4,ne,.021,"#ffffff",Ue,.8),g.free)return u.end();let E=Xe.copy(g.mission===2&&T.T.ready?T.T.R.spot(T.T.R.end,rt):T.BRIDGE).sub(S.p),G=E.length();E.dot(he)/G>.3&&g.togo<12e3&&u.put(3,E.divideScalar(G).clone(),.012,"#6fd0ff",Ue,.9),u.end()},U=new Set(JSON.parse(localStorage.getItem("air-told")||"[]")),te=Me=>{U.has(Me)||(U.add(Me),localStorage.setItem("air-told",JSON.stringify([...U])))},me=0,ze=(Me,Oe)=>{if(l.mode!=="fly"||g.falling)return;let qe=(G,K,J)=>Oe?G:Yt?J:K;if(Math.abs(de.x)>.3&&te("fly"),de.thr&&te("speed"),g.shots>12&&te("gun"),g.rocketed&&te("rocket"),g.spin>0&&te("roll"),(me-=Me)>0||x>-.6||g.t<5)return;let Ze=g.lead?.r??9999,E=[["fly",g.t>5,qe("\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D4\u05D6\u05D9\u05D6 \u05D0\u05EA \u05D4\u05E2\u05DB\u05D1\u05E8 \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2 \u05DE\u05E9\u05DE\u05D0\u05DC \u05DB\u05D3\u05D9 \u05DC\u05E4\u05E0\u05D5\u05EA")],["gun",Ze<800,qe("\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC","\u05D0\u05E9: \u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC")],["rocket",g.mission>1?Ze<1e3:Ze<420&&U.has("gun"),qe("\u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D4","\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D4","\u05E8\u05E7\u05D8\u05D4: \u05E4\u05D9\u05E6\u05D5\u05E5 \u05D2\u05D3\u05D5\u05DC")],["speed",g.t>16&&U.has("gun"),qe("\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","W \u05D5-S: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA. \u05E0\u05E9\u05D0\u05E8\u05EA \u05D0\u05D9\u05E4\u05D4 \u05E9\u05E9\u05DE\u05EA","\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05EA \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA")],["roll",g.hurt>0&&U.has("gun"),qe("\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! A: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05D9\u05D5\u05E8\u05D9\u05DD \u05E2\u05DC\u05D9\u05DA! \u05D2\u05DC\u05D2\u05D5\u05DC: \u05DC\u05D4\u05EA\u05D7\u05DE\u05E7")]].find(([G,K])=>K&&!U.has(G));E&&(M(E[2],2.6,"#bfe6ff"),me=7)},q=0,W=+(localStorage.getItem("air-scale")||1),Ae=1,fe=1,Ye=0,Qe=null,nt=0,Ct=0,Pt=0,tn=0,un=0,Rn=0,Nt=0,Qt=ae(),Mi=new URLSearchParams(location.search).has("fps");function hr(Me){let Oe=Me-nt,qe=Ie(Oe/1e3||.014,.001,.045);nt=Me;let Ze=Ht.xr.isPresenting;if(Ze&&(un++,(Rn+=Oe)>2e3)){let L=un/Rn*1e3;Mi&&M(`${Math.round(L)}`,1.2),L<64&&l.mode==="fly"&&(t.share>.45?t.share-=.2:q<1?q=1:++Nt>3&&(Nt=0,localStorage.setItem("air-scale",Math.max(.7,W-.1).toFixed(2)))),un=Rn=0}if(b-=qe,A(qe,Ze),!l.paused){if(Ct+=qe,qn.uT.value=Ct,Ae=g.slow>0?.34:1,g.slow=(g.slow||0)-qe,Ae<1&&fe>.95&&Ge.slow(),fe=mt(fe,Ae,Bt(qe,Ae<1?22:5)),g.lead&&!de.aimed&&g.lead.r<900&&g.lead.an<5*ur){let L=mt(.5,1,Ie(g.lead.an/(5*ur)));de.x*=L,de.y*=L}if(T.update(qe*fe,de),g.mission>1&&T.T.ready&&l.mode==="fly"&&T.T.head){let L=T.T.head;Ge.train(L.state==="fly"?Xe.copy(L.p).sub(S.p):null,L.v)}else Ge.train(null);r.wind(S.vel,l.mode==="fly"?Ie((S.v-60)/110):.4)}let E=g.shake*(Ze?.35:1)+g.rough*(Ze?.12:.35);if(Qt.set(pe(-1,1),pe(-1,1),pe(-1,1)).multiplyScalar(l.paused?0:E*.008+(S.pull>3?.001:3e-4)),l.paused||(Qt.z+=g.kick*(Ze?.0035:.01),Qt.y+=g.kick*.0016),Ze){!Qe&&Zt.position.lengthSq()>.001&&(Xe.set(0,0,-1).applyQuaternion(Zt.quaternion),Qe={p:Zt.position.clone(),y:Math.atan2(-Xe.x,-Xe.z)});let L=Qe||{p:ae(0,1.6,0),y:0};Ue.setFromAxisAngle(et,-L.y),ii.quaternion.copy(S.q).multiply(Ue),ii.position.copy(L.p).applyQuaternion(ii.quaternion).multiplyScalar(-1).add(Qt)}else{ii.quaternion.copy(S.q),ii.position.copy(Qt),Zt.position.set(0,0,0),Fe.copy(ne).applyQuaternion(Ke.copy(S.q).invert());let L=de.aimed&&l.mode==="fly"?Ie(Math.atan2(Fe.x,-Fe.z),-.6,.6)*.5:de.x*.1,ve=de.aimed&&l.mode==="fly"?Ie(Math.atan2(Fe.y,-Fe.z),-.6,.6)*.45:de.y*.06,Pe=Bt(qe,7);F.x=mt(F.x,l.mode==="fly"?-L:0,Pe),F.y=mt(F.y,l.mode==="fly"?ve:-.03,Pe),Zt.rotation.set(F.y-.045,F.x+Qt.x*1.2,Qt.y,"YXZ"),C.KeyC&&(Zt.rotation.y+=Math.PI*.8)}g.mission>1&&ii.position.addScaledVector(rt.set(0,1,0).applyQuaternion(S.q),.05),ii.updateMatrixWorld(!0),Zt.isXR=Ze,qn.uO.value.copy(S.p),ft.makeRotationFromQuaternion(S.q);let G=t.inside(S.p);qn.uWhite.value=G*G*.03,G>.3&&(g.shake=Math.max(g.shake,.14*G)),qn.uGlow.value.setRGB(1,.62,.3).multiplyScalar(Math.max(0,g.flash-.35)*.9),s.pose(ft,S.q,de.x,(de.aimed,de.y),.5+.5*(g.lever||0)),s.u.uFlash.value=Math.min(1.4,g.flash),s.sight.uHit.value=g.lead&&g.lead.an<T.L().help*ur&&g.lead.r<(g.lead.f.big?1e3:480)?1:0,ie(qe),Be(),Re(qe,Ze);let K=n.own[g.kind],J=yt[g.kind].eye;if(Q.copy(ft).multiply(Mt.makeTranslation(-J[0],-J[1]-.06,-J[2])),K.matrix.copy(Q),K.matrixWorldNeedsUpdate=!0,K.material.uniforms.uSoot.value=Ie(1-g.hull/yt[g.kind].hull-.3),n.begin(),T.draw(),l.mode==="menu"&&(We.setFromAxisAngle(et,.62+Math.sin(Ct*.35)*.22).premultiply(S.q).multiply(Ue.setFromAxisAngle(Xe.set(0,0,1),.32+Math.sin(Ct*.5)*.12)),rt.set(Math.sin(Ct*.4)*.6,6.1+Math.sin(Ct*.7)*.25,-19).applyQuaternion(S.q).add(S.p),Xe.set(...yt[g.kind].props[0].slice(0,2),0).applyQuaternion(We),rt.sub(Xe),n.put(g.kind,rt,We,S.p,{fine:!0})),n.spin(g.kind,Q),n.end(),l.paused||r.update(qe*fe,S.p,t.h),t.update(qe,S.p,Zt),T.T.ready&&T.T.R.update(S.p,Zt),v(),h.visible=l.mode!=="fly",h.visible&&(h.paint(g,y,l),Xe.set(0,l.mode==="menu"?-.12:.05,Ze?-2.5:-2.05).applyQuaternion(S.q),h.position.copy(Xe),h.quaternion.copy(S.q),!Ze&&Zt.aspect<1.62&&h.position.copy(Xe.multiplyScalar(1.62/Zt.aspect))),be.visible=re.visible=!1,Ze&&h.visible){let L=j(ye,ce);if(L?.visible){L.updateMatrixWorld(!0),z.ray.origin.setFromMatrixPosition(L.matrixWorld),z.ray.direction.set(0,0,-1).transformDirection(L.matrixWorld);let ve=P(z.ray);be.position.copy(z.ray.origin),be.quaternion.setFromRotationMatrix(L.matrixWorld),be.scale.z=ve===null?1.2:ge.distanceTo(z.ray.origin),be.visible=!0,ve!==null&&(re.visible=!0,re.position.copy(ge),re.quaternion.copy(h.quaternion),ve&&!(Ee.stick>0)&&(ve!==y&&(_(.25,20),Ge.hover()),y=ve))}}if(l.paused||m.draw(qe,{v:S.v,mark:g.mission>1?0:Kr[g.level].slow,lever:g.lever||0,moving:l.mode==="fly"&&(de.thr||p.id!==null),on:l.mode==="fly",xr:Ze,half:Math.tan(Zt.fov*ur/2)*Zt.aspect},L=>{l.mode==="fly"&&(Ge.hover(),_(L===0||Math.abs(L)===10?.7:.3,L===0?45:18))}),ze(qe,Ze),x-=qe,d.visible=x>0&&!h.visible,d.visible){d.position.set(0,Ze?1.15:.98,-4.4).applyQuaternion(S.q),d.quaternion.copy(S.q),d.material.uniforms.a.value=Ie(x*3);{let L=a-x;d.scale.setScalar(1+.35*Math.exp(-L*14)-.06*Math.exp(-L*5))}}B.material.uniforms.d.value=g.dark,B.material.uniforms.h.value=g.hurt,B.material.uniforms.g.value=Ie((S.pull-5)*.22,0,.7),B.visible=g.dark>.002||g.hurt>.002||S.pull>5,he.set(0,0,-1).applyQuaternion(Zt.getWorldQuaternion(Ue)),O.set(0,1,0).applyQuaternion(Ue),Ge.ears(he,O),Ge.air(l.mode==="fly"&&!l.paused?Math.max(g.rough*.8,Ie(g.shake)*.3,qn.uWhite.value>.004?.4:0):0,l.mode==="fly"&&!l.paused&&!g.falling&&g.hull<yt[g.kind].hull*.3),(Ye-=qe)<0&&(Ye=.06,Ge.others(l.paused||l.mode!=="fly"?[]:g.foes.filter(L=>L.state!=="gone"&&!L.car).map(L=>({d:L.p.distanceToSquared(S.p),f:L})).sort((L,ve)=>L.d-ve.d).slice(0,3).filter(L=>L.d<49e4).map(({f:L})=>({big:L.big,p:L.p.clone().sub(S.p),v:(L.vel&&L.state==="fall"?L.vel:L.v2||L.v).clone().sub(S.vel)})))),Ge.fly(.45+S.thr*.5,S.thr,S.v,S.pull,l.mode==="fly"&&g.hull<yt[g.kind].hull*.38?1:0,l.paused?.15:g.falling?.5:1),Ze&&l.mode==="fly"&&Math.random()<.2&&_(.04+S.thr*.05,16),Y&&(Y.hidden=!(Yt&&F.on&&l.mode==="fly")),Ze||(oe.style.cursor=l.mode==="fly"?"none":oe.style.cursor==="none"?"":oe.style.cursor),(!Xt||Pt++%(q?5:2)===0)&&s.shade(S.q),Ht.render(Tn,Zt)}let Rs=["\u05D4\u05E1\u05D8\u05D9\u05E7 \u05D4\u05D9\u05DE\u05E0\u05D9: \u05D4\u05D9\u05D2\u05D5\u05D9. \u05D0\u05D5 \u05DC\u05DC\u05D7\u05D5\u05E5 \u05E2\u05DC \u05D4\u05D0\u05D7\u05D9\u05D6\u05D4 \u05D4\u05D9\u05DE\u05E0\u05D9\u05EA \u05D5\u05DC\u05D4\u05D8\u05D5\u05EA \u05D0\u05EA \u05D4\u05D9\u05D3 \u05DB\u05DE\u05D5 \u05E1\u05D8\u05D9\u05E7 \u05D0\u05DE\u05D9\u05EA\u05D9","\u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA","\u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05E7\u05D3\u05D9\u05DE\u05D4 \u05DE\u05D4\u05E8, \u05D0\u05D7\u05D5\u05E8\u05D4 \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 A \u05D0\u05D5 B: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],jr=["\u05D4\u05E2\u05DB\u05D1\u05E8: \u05DC\u05D0\u05DF \u05DC\u05D8\u05D5\u05E1 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA","W \u05DE\u05D4\u05E8, S \u05DC\u05D0\u05D8, \u05D5\u05E0\u05E9\u05D0\u05E8 \u05DB\u05DB\u05D4 \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC \u05D4\u05EA\u05D7\u05DE\u05E7\u05D5\u05EA \xB7 P: \u05D4\u05E4\u05E1\u05E7\u05D4","C: \u05DE\u05D1\u05D8 \u05DC\u05D0\u05D7\u05D5\u05E8 \xB7 \u05D0\u05E4\u05E9\u05E8 \u05D2\u05DD \u05D7\u05E6\u05D9\u05DD, \u05E8\u05D5\u05D5\u05D7 \u05D5-X","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],ea=["\u05D0\u05E6\u05D1\u05E2 \u05D1\u05E6\u05D3 \u05E9\u05DE\u05D0\u05DC: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05D4\u05D9\u05D3\u05D9\u05EA \u05D4\u05D0\u05D3\u05D5\u05DE\u05D4: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA","\u05D4\u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD, \u05E8\u05E7\u05D8\u05D5\u05EA \u05D5\u05D2\u05DC\u05D2\u05D5\u05DC","\u05DC\u05D9\u05E8\u05D5\u05EA \u05DC\u05EA\u05D5\u05DA \u05D4\u05E2\u05D9\u05D2\u05D5\u05DC. \u05DB\u05E9\u05D4\u05D5\u05D0 \u05D0\u05D3\u05D5\u05DD, \u05E4\u05D5\u05D2\u05E2\u05D9\u05DD"],ts="\u05E8\u05E7\u05D8\u05D4 \u05DE\u05E4\u05D5\u05E6\u05E6\u05EA \u05E7\u05E8\u05D5\u05DF. \u05D0\u05E4\u05E9\u05E8 \u05DC\u05D4\u05D7\u05D6\u05D9\u05E7 \u05D0\u05EA \u05D4\u05DB\u05E4\u05EA\u05D5\u05E8 \u05D5\u05DC\u05D9\u05E8\u05D5\u05EA \u05DB\u05DE\u05D4 \u05D1\u05E8\u05E6\u05E3",ul=Me=>[...Me.slice(0,-1),ts],Ui=Me=>{l.dev=Me;let Oe=g.mission===2,qe=g.mission===9,Ze=Me==="vr"?Rs:Yt?ea:jr;l.help=qe?[...Ze.slice(0,-1),"\u05E9\u05D5\u05DD \u05D3\u05D1\u05E8 \u05DC\u05D0 \u05E4\u05D5\u05D2\u05E2 \u05D1\u05DA. \u05DC\u05E8\u05D3\u05D5\u05E3, \u05DC\u05D9\u05E8\u05D5\u05EA \u05D5\u05DC\u05D9\u05D4\u05E0\u05D5\u05EA"]:Oe?ul(Ze):Ze,l.how=Me==="vr"?"\u05E1\u05D8\u05D9\u05E7 \u05D9\u05DE\u05E0\u05D9: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E1\u05D8\u05D9\u05E7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \xB7 \u05D4\u05D3\u05E7 \u05D9\u05DE\u05D9\u05DF: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D4\u05D3\u05E7 \u05E9\u05DE\u05D0\u05DC: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 A: \u05D2\u05DC\u05D2\u05D5\u05DC":Yt?"\u05DC\u05D2\u05E8\u05D5\u05E8 \u05D0\u05E6\u05D1\u05E2: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05DB\u05E4\u05EA\u05D5\u05E8\u05D9\u05DD \u05DE\u05D9\u05DE\u05D9\u05DF: \u05D9\u05E8\u05D9 \u05D5\u05E8\u05E7\u05D8\u05D5\u05EA":"\u05E2\u05DB\u05D1\u05E8: \u05D4\u05D9\u05D2\u05D5\u05D9 \xB7 \u05E9\u05DE\u05D0\u05DC\u05D9: \u05DE\u05E7\u05DC\u05E2\u05D9\u05DD \xB7 \u05D9\u05DE\u05E0\u05D9: \u05E8\u05E7\u05D8\u05D5\u05EA \xB7 Q \u05D5-E: \u05D2\u05DC\u05D2\u05D5\u05DC"};Ui("pc"),h.pics=n.photos(Ht),h.map=t.photo(),h.map2=t.photo2(),h.visible=d.visible=c.visible=!1,Ht.setAnimationLoop(hr),mn("say").textContent="\u05D0\u05EA\u05D4 \u05D1\u05EA\u05D0 \u05D4\u05D8\u05D9\u05D9\u05E1. \u05DE\u05E4\u05E6\u05D9\u05E6\u05D9\u05DD, \u05E8\u05DB\u05D1\u05EA, \u05D0\u05D5 \u05D8\u05D9\u05E1\u05D4 \u05D7\u05D5\u05E4\u05E9\u05D9\u05EA \u05DE\u05E2\u05DC \u05E9\u05D3\u05D4 \u05D4\u05E7\u05E8\u05D1.",mn("pc").disabled=!1;let Cs=Me=>{mn("page").hidden=!Me,mn("page").style.display=Me?"":"none"};mn("pc").onclick=()=>{Ge.start(),F.on=!0,Ui("pc"),Cs(!1),Yt&&document.documentElement.requestFullscreen?.()?.then?.(()=>screen.orientation?.lock?.("landscape")?.catch?.(()=>{}))?.catch?.(()=>{})},navigator.xr&&await navigator.xr.isSessionSupported("immersive-vr").catch(()=>!1)&&(mn("vr").hidden=!1,mn("vr").disabled=!1,mn("vr").onclick=async()=>{Ge.start();let Me;try{Me=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]})}catch(Oe){return es(Oe)}Cs(!1),F.on=!1,Qe=null,Ui("vr"),Me.addEventListener("end",()=>{Cs(!0),kc(),l.mode==="fly"&&$()}),Me.addEventListener("visibilitychange",()=>{Me.visibilityState==="hidden"&&$()}),Ht.xr.setFramebufferScaleFactor(W);try{await Ht.xr.setSession(Me),Ht.xr.setFoveation(1)}catch(Oe){es(Oe),Me.end().catch(()=>{});return}try{Me.supportedFrameRates?.includes(72)&&Me.updateTargetFrameRate(72)?.catch?.(()=>{})}catch{}Ht.xr.getReferenceSpace()?.addEventListener?.("reset",()=>{Qe=null})}),window.air={pick:V,TH:m,get R(){return T.T.R},sound:Ge,r:Ht,scene:Tn,cam:Zt,rig:ii,W:t,C:s,F:T,G:g,me:S,S:l,fx:r,U:qn,pc:F,keys:C,H:o,HOLD:xe,B:h,inp:de,aim:ne,press:H,pause:$,tick:hr,dress:X,craft:n,V:ae,home:()=>Qe,over:()=>y}})().catch(i=>{mn("say").textContent="\u05D4\u05DE\u05E9\u05D7\u05E7 \u05DC\u05D0 \u05E0\u05D8\u05E2\u05DF. \u05D1\u05D3\u05D5\u05E7 \u05D0\u05EA \u05D4\u05D7\u05D9\u05D1\u05D5\u05E8 \u05D5\u05E0\u05E1\u05D4 \u05DC\u05E8\u05E2\u05E0\u05DF.",console.error(i)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
